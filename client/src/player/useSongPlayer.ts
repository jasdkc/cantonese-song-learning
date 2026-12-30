// 通用歌曲学习播放器逻辑：与具体歌曲解耦，只吃一份 SongConfig。
//
// 交互模型（跟唱与点选合一，不再有互相切换的模式）：
// - 点任意一句歌词 / 段落 / 上一句 / 下一句 = 原唱跳到那一句继续播放，
//   高亮随播放逐句推进；可以从任意一句开始跟唱，不必从前奏听起。
// - 慢读是独立动作：点每句卡片右侧的「读音/慢放」区。粤语歌播预生成的
//   香港粤语合成读音并暂停原唱；闽南语歌没有可靠的合成语音，改把原唱
//   该句降速慢放、句末自动停（slowMode 由歌曲配置声明，见 songs/types.ts）。
// - 单句循环打开时，当前句唱完自动跳回句首重复，适合死磕一句。
// - 连续读音打开时，一句慢读/慢放结束自动接下一句，像原唱一样一直往下读
//   （句间停顿约 0.35 秒，高亮与滚动随之推进；点正在读的句子或关掉开关即停）。
//
// 读音可靠性（电脑端点读音无声的修复）：
// - 慢读用页面内常驻的 <audio> 元素播放，不再每次点击新建游离的 Audio
//   对象——游离元素在部分桌面 webview 里会被自动播放策略/回收拦下，
//   且每次现拉 mp3，网络一抖就无声，失败还被静默吞掉。
// - 进入页面后后台预加载全部慢读音频（及原唱）到内存 blob 缓存，
//   点读优先用缓存，不依赖点击那一刻的网络；缓存进度在顶部可见。
// - 播放失败不再静默：自动换直链重试一次，仍失败在状态栏明确提示；
//   只有真正在播时再点同一句才是停止，加载中/失败后点同一句是重试，
//   不会陷入「点了没声、再点被当成停止」的陷阱。

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  flattenSong,
  sectionStartIndex,
  type FlatLine,
  type SongConfig,
} from "../songs";

/** 当前句变化的原因：advance=播放自然推进，navigate=用户主动跳转。 */
export type LineFocusReason = "advance" | "navigate";

export interface AudioCacheState {
  /** 已缓存的慢读句数 / 总句数 / 缓存失败句数。 */
  done: number;
  total: number;
  failed: number;
  /** 原唱缓存状态。 */
  original: "pending" | "caching" | "done" | "failed";
}

interface UseSongPlayerOptions {
  /** 当前句变化时回调，组件据此决定是否滚动歌词列表。 */
  onLineFocus?: (index: number, reason: LineFocusReason) => void;
}

export function useSongPlayer(song: SongConfig, options: UseSongPlayerOptions = {}) {
  const flat = useMemo(() => flattenSong(song), [song]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(song.durationHint ?? 0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [speakingPhraseId, setSpeakingPhraseId] = useState<string | null>(null);
  // 慢读/慢放针对的是哪一次出现（同一句重复出现时只高亮点的那一行）。
  const [speakingLineIndex, setSpeakingLineIndex] = useState<number | null>(null);
  const [speakError, setSpeakError] = useState<string | null>(null);
  const [loopLine, setLoopLine] = useState(false);
  // 连续读音开关（全局偏好，跨歌保留）：一句读完自动接下一句。
  const [continuousSpeak, setContinuousSpeakState] = useState<boolean>(() => {
    try {
      return localStorage.getItem("song-continuous-speak") === "1";
    } catch {
      return false;
    }
  });
  const [offset, setOffset] = useState(0);
  // 合成慢读默认 0.8 倍；原唱慢放默认 0.65 倍（唱的本来就快，降多一点）。
  const [slowRate, setSlowRateState] = useState(
    song.slowMode === "original-slow" ? 0.65 : 0.8,
  );
  const [cache, setCache] = useState<AudioCacheState>({
    done: 0,
    total: 0,
    failed: 0,
    original: "pending",
  });
  // 手动重试缓存时递增，触发预加载 effect 重跑（已缓存的跳过）。
  const [cacheRetryTick, setCacheRetryTick] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ttsRef = useRef<HTMLAudioElement | null>(null);
  const activeRef = useRef<number | null>(null);
  activeRef.current = activeIndex;
  const speakingRef = useRef<string | null>(null);
  speakingRef.current = speakingPhraseId;
  const speakingLineRef = useRef<number | null>(null);
  speakingLineRef.current = speakingLineIndex;
  // 原唱慢放的句末秒数：播放时钟越过它就暂停并恢复原速。null = 没在慢放。
  const slowSegmentEndRef = useRef<number | null>(null);
  const loopRef = useRef(false);
  loopRef.current = loopLine;
  const continuousRef = useRef(false);
  continuousRef.current = continuousSpeak;
  // 连读推进定时器（句间停顿）；取消连读/切歌/卸载时清掉。
  const advanceTimerRef = useRef<number | null>(null);
  const offsetRef = useRef(0);
  offsetRef.current = offset;
  const onLineFocusRef = useRef(options.onLineFocus);
  onLineFocusRef.current = options.onLineFocus;
  // 主动跳转后短暂冻结自动高亮计算，避免 seek 未生效时高亮闪回上一句。
  const navGuardUntilRef = useRef(0);
  // 内存缓存：phraseId -> blob URL；原唱 blob URL（下载完后在静止时换上）。
  const slowBlobUrlsRef = useRef(new Map<string, string>());
  const originalBlobUrlRef = useRef<string | null>(null);
  const originalSwappedRef = useRef(false);

  const findActiveIndex = useCallback(
    (time: number, offsetSec: number): number | null => {
      const elapsed = time + offsetSec;
      let found: number | null = null;
      for (const line of flat) {
        if (elapsed >= line.start && elapsed < line.end + 0.6) {
          found = line.index;
        }
      }
      return found;
    },
    [flat],
  );

  const cancelAdvance = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    cancelAdvance();
    ttsRef.current?.pause();
    // 原唱慢放中被打断：恢复原速，免得之后的跟唱也变慢。
    if (slowSegmentEndRef.current !== null) {
      slowSegmentEndRef.current = null;
      if (audioRef.current) audioRef.current.playbackRate = 1;
    }
    setSpeakingPhraseId(null);
    setSpeakingLineIndex(null);
  }, [cancelAdvance]);

  /**
   * 慢读/慢放一句。真正在播时再点同一行 = 停止；其余情况（没播、加载中、
   * 上次失败）点同一行 = 重新播放。
   * - slowMode "tts"（粤语歌）：播预生成的合成读音，暂停原唱（位置保留）。
   * - slowMode "original-slow"（闽南语歌）：原唱跳到该句降速播放，
   *   句末由播放时钟自动暂停并恢复原速。
   */
  const speakInternal = useCallback(
    (line: FlatLine, fromAdvance = false) => {
      const { phrase } = line;
      if (song.slowMode === "original-slow") {
        const audio = audioRef.current;
        if (!audio) return;
        if (
          !fromAdvance &&
          speakingLineRef.current === line.index &&
          slowSegmentEndRef.current !== null &&
          !audio.paused
        ) {
          audio.pause();
          stopSpeaking();
          return;
        }
        ttsRef.current?.pause();
        setSpeakError(null);
        const seekTo = Math.max(0, line.start - 0.1);
        audio.currentTime = seekTo;
        setCurrentTime(seekTo);
        setActiveIndex(line.index);
        navGuardUntilRef.current = Date.now() + 700;
        audio.playbackRate = slowRate;
        slowSegmentEndRef.current = line.end + 0.3;
        setSpeakingPhraseId(phrase.id);
        setSpeakingLineIndex(line.index);
        if (fromAdvance) onLineFocusRef.current?.(line.index, "advance");
        void audio.play().catch(() => {
          slowSegmentEndRef.current = null;
          audio.playbackRate = 1;
          if (speakingLineRef.current === line.index) {
            setSpeakingPhraseId(null);
            setSpeakingLineIndex(null);
          }
          setSpeakError("慢放没播出来，请再点一次「慢放」重试");
        });
        return;
      }
      const el = ttsRef.current;
      if (!el || !phrase.slowAudioUrl) return;
      if (
        !fromAdvance &&
        speakingLineRef.current === line.index &&
        !el.paused &&
        !el.ended
      ) {
        stopSpeaking();
        return;
      }
      audioRef.current?.pause();
      setSpeakError(null);
      const cachedUrl = slowBlobUrlsRef.current.get(phrase.id);
      const playFrom = (url: string, isRetry: boolean) => {
        if (el.dataset.srcKey !== url) {
          el.src = url;
          el.dataset.srcKey = url;
        }
        el.playbackRate = slowRate;
        try {
          el.currentTime = 0;
        } catch {
          // 元数据未加载时个别浏览器会抛错，忽略即可，play 后从头播。
        }
        setSpeakingPhraseId(phrase.id);
        setSpeakingLineIndex(line.index);
        if (fromAdvance) {
          setActiveIndex(line.index);
          onLineFocusRef.current?.(line.index, "advance");
        }
        el.play().catch(() => {
          // 缓存 blob 播不出来时换直链重试一次；直链也失败就明确提示，
          // 不再静默无声。
          if (!isRetry && cachedUrl && phrase.slowAudioUrl) {
            playFrom(phrase.slowAudioUrl, true);
            return;
          }
          if (speakingLineRef.current === line.index) {
            setSpeakingPhraseId(null);
            setSpeakingLineIndex(null);
          }
          setSpeakError("读音没播出来，请再点一次「读音」重试");
        });
      };
      playFrom(cachedUrl ?? phrase.slowAudioUrl, false);
    },
    [slowRate, song.slowMode, stopSpeaking],
  );

  /** 连读：一句结束后停顿约 0.35 秒，自动接下一句可读的歌词；到尾停。 */
  const scheduleAdvance = useCallback(
    (fromIndex: number) => {
      if (!continuousRef.current) return false;
      const next = flat.find(
        (l) =>
          l.index > fromIndex &&
          (song.slowMode === "original-slow" || l.phrase.slowAudioUrl),
      );
      if (!next) return false;
      cancelAdvance();
      advanceTimerRef.current = window.setTimeout(() => {
        advanceTimerRef.current = null;
        if (continuousRef.current) speakInternal(next, true);
      }, 350);
      return true;
    },
    [cancelAdvance, flat, song.slowMode, speakInternal],
  );
  const scheduleAdvanceRef = useRef(scheduleAdvance);
  scheduleAdvanceRef.current = scheduleAdvance;

  /** 点右侧「读音/慢放」：连读开关开时从这句开始一直往下读。 */
  const speak = useCallback(
    (line: FlatLine) => {
      cancelAdvance();
      speakInternal(line);
    },
    [cancelAdvance, speakInternal],
  );

  const setContinuousSpeak = useCallback(
    (on: boolean) => {
      setContinuousSpeakState(on);
      continuousRef.current = on;
      try {
        localStorage.setItem("song-continuous-speak", on ? "1" : "0");
      } catch {
        // 忽略存储失败，开关在本次会话内仍生效。
      }
      if (!on) cancelAdvance();
    },
    [cancelAdvance],
  );

  /** 从第一句开始连读（自动打开连读开关）。 */
  const startContinuousSpeak = useCallback(() => {
    const first = flat.find(
      (l) => song.slowMode === "original-slow" || l.phrase.slowAudioUrl,
    );
    if (!first) return;
    setContinuousSpeak(true);
    cancelAdvance();
    speakInternal(first);
    onLineFocusRef.current?.(first.index, "navigate");
  }, [cancelAdvance, flat, setContinuousSpeak, song.slowMode, speakInternal]);

  const setSlowRate = useCallback((rate: number) => {
    setSlowRateState(rate);
    if (ttsRef.current) ttsRef.current.playbackRate = rate;
    // 原唱慢放中改速度，立即作用到正在慢放的片段。
    if (slowSegmentEndRef.current !== null && audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, []);

  // 原唱 blob 已缓存且播放器静止在开头时，把 src 换成本地缓存，
  // 之后跟唱/seek 都不走网络。播放中不换，避免打断。
  const maybeSwapOriginalToCache = useCallback(() => {
    const audio = audioRef.current;
    const blobUrl = originalBlobUrlRef.current;
    if (!audio || !blobUrl || originalSwappedRef.current) return;
    if (!audio.paused || audio.currentTime > 0.1) return;
    audio.src = blobUrl;
    originalSwappedRef.current = true;
  }, []);

  /** 跳到某一句并从那里继续跟唱（点歌词、上下句、段落跳转都走这里）。 */
  const playFromLine = useCallback(
    (index: number) => {
      const line: FlatLine | undefined = flat[index];
      const audio = audioRef.current;
      if (!line || !audio) return;
      stopSpeaking();
      setSpeakError(null);
      const seekTo = Math.max(0, line.start - 0.15);
      audio.currentTime = seekTo;
      setCurrentTime(seekTo);
      setActiveIndex(index);
      navGuardUntilRef.current = Date.now() + 700;
      onLineFocusRef.current?.(index, "navigate");
      void audio.play().catch(() => {
        setSpeakError("原唱没播出来，请再点一次歌词重试");
      });
    },
    [flat, stopSpeaking],
  );

  const playFromFirstLine = useCallback(() => playFromLine(0), [playFromLine]);

  const playFromSection = useCallback(
    (sectionId: string) => {
      const index = sectionStartIndex(flat, sectionId);
      if (index !== null) playFromLine(index);
    },
    [flat, playFromLine],
  );

  // 上一句：正在唱某句时回到它前一句；间奏/尾奏里回到刚唱完的那句。
  const prevTargetIndex = useCallback((): number | null => {
    if (activeIndex !== null) return activeIndex > 0 ? activeIndex - 1 : null;
    const elapsed = currentTime + offset;
    let lastStarted: number | null = null;
    for (const line of flat) {
      if (line.start <= elapsed) lastStarted = line.index;
    }
    return lastStarted;
  }, [activeIndex, currentTime, flat, offset]);

  // 下一句：正在唱某句时跳到它后一句；前奏/间奏里跳到即将唱的那句。
  const nextTargetIndex = useCallback((): number | null => {
    if (activeIndex !== null) {
      return activeIndex + 1 < flat.length ? activeIndex + 1 : null;
    }
    const elapsed = currentTime + offset;
    const upcoming = flat.find((line) => line.start > elapsed);
    return upcoming ? upcoming.index : null;
  }, [activeIndex, currentTime, flat, offset]);

  const playPrevLine = useCallback(() => {
    const target = prevTargetIndex();
    if (target !== null) playFromLine(target);
  }, [playFromLine, prevTargetIndex]);

  const playNextLine = useCallback(() => {
    const target = nextTargetIndex();
    if (target !== null) playFromLine(target);
  }, [nextTargetIndex, playFromLine]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    stopSpeaking();
    setSpeakError(null);
    // 已播完再按播放，从第一句重新跟唱。
    if (duration > 0 && audio.currentTime >= duration - 0.3) {
      playFromLine(0);
      return;
    }
    void audio.play().catch(() => {
      setSpeakError("原唱没播出来，请再点一次播放重试");
    });
  }, [duration, playFromLine, stopSpeaking]);

  const stopAll = useCallback(() => {
    stopSpeaking();
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setCurrentTime(0);
    setActiveIndex(null);
    maybeSwapOriginalToCache();
  }, [maybeSwapOriginalToCache, stopSpeaking]);

  /** 拖动进度条：只定位不改变播放/暂停状态，高亮立即同步到新位置。 */
  const seekTo = useCallback(
    (time: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      stopSpeaking();
      audio.currentTime = time;
      setCurrentTime(time);
      setActiveIndex(findActiveIndex(time, offsetRef.current));
      navGuardUntilRef.current = Date.now() + 500;
    },
    [findActiveIndex, stopSpeaking],
  );

  /** 跟唱高亮与原唱对不齐时的秒级微调（只影响高亮判定，不动音频）。 */
  const adjustOffset = useCallback(
    (delta: number) => {
      setOffset((prev) => {
        const next = prev + delta;
        const audio = audioRef.current;
        if (audio) setActiveIndex(findActiveIndex(audio.currentTime, next));
        return next;
      });
    },
    [findActiveIndex],
  );

  // 后台预加载缓存：全部慢读音频（小文件，并发 4）+ 原唱（大文件，
  // 慢读缓存完再拉，不抢首屏和点读的带宽）。不阻塞渲染；失败自动
  // 重试一次，仍失败计数并在顶部给出重试入口，点读时降级走直链。
  useEffect(() => {
    const phrases = Object.values(song.phrases).filter((p) => p.slowAudioUrl);
    const controller = new AbortController();
    let cancelled = false;

    const fetchBlobUrl = async (url: string): Promise<string> => {
      let lastError: unknown = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const res = await fetch(url, { signal: controller.signal });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const blob = await res.blob();
          if (blob.size === 0) throw new Error("empty audio");
          return URL.createObjectURL(blob);
        } catch (err) {
          lastError = err;
          if (controller.signal.aborted) throw err;
          await new Promise((r) => setTimeout(r, 800));
        }
      }
      throw lastError;
    };

    setCache((prev) => ({
      done: phrases.filter((p) => slowBlobUrlsRef.current.has(p.id)).length,
      total: phrases.length,
      failed: 0,
      original: originalBlobUrlRef.current ? "done" : prev.original,
    }));

    const queue = phrases.filter((p) => !slowBlobUrlsRef.current.has(p.id));
    const worker = async () => {
      for (;;) {
        const phrase = queue.shift();
        if (!phrase || cancelled) return;
        try {
          const blobUrl = await fetchBlobUrl(phrase.slowAudioUrl as string);
          if (cancelled) {
            URL.revokeObjectURL(blobUrl);
            return;
          }
          slowBlobUrlsRef.current.set(phrase.id, blobUrl);
          setCache((prev) => ({ ...prev, done: prev.done + 1 }));
        } catch {
          if (!cancelled) {
            setCache((prev) => ({ ...prev, failed: prev.failed + 1 }));
          }
        }
      }
    };

    void (async () => {
      await Promise.all([worker(), worker(), worker(), worker()]);
      if (cancelled || originalBlobUrlRef.current) return;
      setCache((prev) => ({ ...prev, original: "caching" }));
      try {
        const blobUrl = await fetchBlobUrl(song.audioUrl);
        if (cancelled) {
          URL.revokeObjectURL(blobUrl);
          return;
        }
        originalBlobUrlRef.current = blobUrl;
        setCache((prev) => ({ ...prev, original: "done" }));
        maybeSwapOriginalToCache();
      } catch {
        if (!cancelled) {
          setCache((prev) => ({ ...prev, original: "failed" }));
        }
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [song, cacheRetryTick, maybeSwapOriginalToCache]);

  const retryCache = useCallback(() => {
    setCacheRetryTick((t) => t + 1);
  }, []);

  // 播放时钟：推进当前句高亮；单句循环时在句末跳回句首。
  useEffect(() => {
    const id = window.setInterval(() => {
      const audio = audioRef.current;
      if (!audio) return;
      setCurrentTime(audio.currentTime);
      if (audio.paused) return;
      const t = audio.currentTime;
      // 原唱慢放：越过句末就暂停并恢复原速，停在这一句方便跟读。
      if (slowSegmentEndRef.current !== null && t >= slowSegmentEndRef.current) {
        slowSegmentEndRef.current = null;
        audio.pause();
        audio.playbackRate = 1;
        const finishedIndex = speakingLineRef.current;
        if (
          finishedIndex === null ||
          !scheduleAdvanceRef.current(finishedIndex)
        ) {
          setSpeakingPhraseId(null);
          setSpeakingLineIndex(null);
        }
        return;
      }
      if (
        slowSegmentEndRef.current === null &&
        loopRef.current &&
        activeRef.current !== null
      ) {
        const line: FlatLine | undefined = flat[activeRef.current];
        if (line && t >= line.end + 0.35) {
          const seekTo = Math.max(0, line.start - 0.15);
          audio.currentTime = seekTo;
          setCurrentTime(seekTo);
          navGuardUntilRef.current = Date.now() + 700;
          return;
        }
      }
      if (Date.now() < navGuardUntilRef.current) return;
      const index = findActiveIndex(t, offsetRef.current);
      if (index !== activeRef.current) {
        setActiveIndex(index);
        if (index !== null) onLineFocusRef.current?.(index, "advance");
      }
    }, 120);
    return () => window.clearInterval(id);
  }, [findActiveIndex, flat]);

  // 切歌/卸载时停掉慢读并释放缓存 blob（原唱 <audio> 随组件卸载自动停）。
  useEffect(() => {
    const slowBlobUrls = slowBlobUrlsRef.current;
    return () => {
      cancelAdvance();
      ttsRef.current?.pause();
      for (const url of slowBlobUrls.values()) URL.revokeObjectURL(url);
      slowBlobUrls.clear();
      if (originalBlobUrlRef.current) {
        URL.revokeObjectURL(originalBlobUrlRef.current);
        originalBlobUrlRef.current = null;
      }
      originalSwappedRef.current = false;
    };
  }, [song, cancelAdvance]);

  const activeLine: FlatLine | null =
    activeIndex !== null ? (flat[activeIndex] ?? null) : null;

  return {
    flat,
    audioRef,
    ttsRef,
    isPlaying,
    currentTime,
    duration,
    activeIndex,
    activeLine,
    speakingPhraseId,
    speakingLineIndex,
    speakError,
    cache,
    retryCache,
    loopLine,
    setLoopLine,
    continuousSpeak,
    setContinuousSpeak,
    startContinuousSpeak,
    offset,
    adjustOffset,
    slowRate,
    setSlowRate,
    hasPrev: prevTargetIndex() !== null,
    hasNext: nextTargetIndex() !== null,
    playFromLine,
    playFromFirstLine,
    playFromSection,
    playPrevLine,
    playNextLine,
    togglePlay,
    stopAll,
    seekTo,
    speak,
    /** 挂到原唱 <audio> 元素上的事件处理。 */
    audioHandlers: {
      onPlay: () => setIsPlaying(true),
      onPause: () => setIsPlaying(false),
      onLoadedMetadata: (e: React.SyntheticEvent<HTMLAudioElement>) =>
        setDuration(e.currentTarget.duration || song.durationHint || 0),
      onEnded: () => {
        setIsPlaying(false);
        setActiveIndex(null);
        maybeSwapOriginalToCache();
      },
    },
    /** 挂到慢读 <audio> 元素上的事件处理。 */
    ttsHandlers: {
      onEnded: () => {
        const finishedIndex = speakingLineRef.current;
        if (
          finishedIndex === null ||
          !scheduleAdvanceRef.current(finishedIndex)
        ) {
          setSpeakingPhraseId(null);
          setSpeakingLineIndex(null);
        }
      },
      onError: () => {
        if (speakingRef.current) {
          setSpeakingPhraseId(null);
          setSpeakingLineIndex(null);
          setSpeakError("读音没播出来，请再点一次「读音」重试");
        }
      },
    },
  };
}

export type SongPlayer = ReturnType<typeof useSongPlayer>;
