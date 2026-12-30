// 通用播放器控制条（吸顶，紧凑一行）：上一句/播放/下一句、进度条、
// 时间与当前句状态。次要控件（从第一句跟唱、停止、单句循环、跟随滚动、
// 拼音开关、慢读/慢放语速、高亮微调）收进「更多」折叠区，默认不占高度，
// 让歌词列表占屏幕绝大部分。与具体歌曲解耦，只依赖 useSongPlayer。

import { useState, type ReactNode } from "react";
import { fmtTime, type SongConfig } from "../songs";
import type { SongPlayer } from "./useSongPlayer";

interface PlayerBarProps {
  song: SongConfig;
  player: SongPlayer;
  /** 可选顶部槽位（如吸顶换歌条），由外层注入以保持播放器与歌单解耦。 */
  topBar?: ReactNode;
  showRomanization: boolean;
  onShowRomanizationChange: (show: boolean) => void;
  followScroll: boolean;
  onFollowScrollChange: (follow: boolean) => void;
}

export function PlayerBar({
  song,
  player,
  topBar,
  showRomanization,
  onShowRomanizationChange,
  followScroll,
  onFollowScrollChange,
}: PlayerBarProps) {
  const [expanded, setExpanded] = useState(false);
  const {
    flat,
    isPlaying,
    currentTime,
    duration,
    activeLine,
    speakingPhraseId,
    speakError,
    cache,
    loopLine,
    offset,
  } = player;

  const firstLineStart = flat[0]?.start ?? 0;
  const slowWord = song.slowMode === "original-slow" ? "慢放" : "读音";
  const status = speakError
    ? speakError
    : speakingPhraseId
      ? song.slowMode === "original-slow"
        ? player.continuousSpeak
          ? "原唱连续慢放中…点正在慢放的句子停止"
          : "原唱慢放中…点歌词回到原速跟唱"
        : player.continuousSpeak
          ? `${song.languageLabel}连续读音中…点正在读的句子停止`
          : `${song.languageLabel}读音中…点歌词回到原唱跟唱`
      : activeLine
        ? `♪ ${activeLine.sectionTitle} · ${activeLine.phrase.text}`
        : isPlaying && currentTime < firstLineStart
          ? "前奏中…点任意一句歌词直接跳过去"
          : isPlaying
            ? "间奏中…"
            : `点歌词跟唱，点右侧「${slowWord}」${
                song.slowMode === "original-slow" ? "降速听原唱" : "听发音"
              }`;

  // 本地缓存进度：读音全部缓存完可离线点读；失败给出重试入口，
  // 失败期间点读自动降级走网络直链，不会没声。
  const cacheFailed = cache.failed > 0 || cache.original === "failed";
  // 原唱慢放的歌没有合成读音要缓存（total=0），只报原唱缓存状态。
  const cacheLabel =
    cache.total === 0
      ? cache.original === "done"
        ? "原唱已缓存，可离线跟唱与慢放"
        : cache.original === "failed"
          ? "原唱缓存失败（跟唱走网络）"
          : "原唱缓存中…"
      : cache.done + cache.failed < cache.total
        ? `读音缓存中 ${cache.done}/${cache.total}…`
        : cache.failed > 0
          ? `读音缓存 ${cache.done}/${cache.total}，${cache.failed} 句失败（点读走网络）`
          : cache.original === "caching" || cache.original === "pending"
            ? `读音已缓存 ${cache.done}/${cache.total}，可离线点读 · 原唱缓存中…`
            : cache.original === "failed"
              ? `读音已缓存 ${cache.done}/${cache.total}，可离线点读 · 原唱缓存失败（跟唱走网络）`
              : `读音与原唱已缓存 ${cache.done}/${cache.total}，可离线点读`;

  const chipClass =
    "flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3 py-1.5 text-sm";

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/95 pt-safe backdrop-blur">
      <audio
        ref={player.audioRef}
        src={song.audioUrl}
        preload="metadata"
        {...player.audioHandlers}
      />
      {/* 慢读常驻元素：不要改回每次点击新建游离 Audio，桌面端会无声 */}
      <audio ref={player.ttsRef} preload="auto" {...player.ttsHandlers} />
      {topBar}
      <div className="mx-auto max-w-3xl px-3">
        {/* 紧凑主栏：一行控制 + 一行状态 */}
        <div className="flex items-center gap-1.5 pt-1.5">
          <button
            type="button"
            onClick={player.playPrevLine}
            disabled={!player.hasPrev}
            aria-label="上一句"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-base disabled:opacity-40"
          >
            ⏮
          </button>
          <button
            type="button"
            onClick={player.togglePlay}
            aria-label={isPlaying ? "暂停原唱" : "播放原唱"}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-base text-[var(--on-accent)]"
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button
            type="button"
            onClick={player.playNextLine}
            disabled={!player.hasNext}
            aria-label="下一句"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-base disabled:opacity-40"
          >
            ⏭
          </button>
          <input
            type="range"
            aria-label="原唱进度"
            min={0}
            max={duration}
            step={0.1}
            value={Math.min(currentTime, duration)}
            onChange={(e) => player.seekTo(Number(e.target.value))}
            className="min-w-0 flex-1 accent-[var(--accent)]"
          />
          <span className="jyutping-font shrink-0 text-xs text-[var(--dim)]">
            {fmtTime(currentTime)}/{fmtTime(duration)}
          </span>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={expanded ? "收起更多控制" : "展开更多控制"}
            className="shrink-0 rounded-full bg-[var(--surface)] px-3 text-sm"
          >
            更多 {expanded ? "▴" : "▾"}
          </button>
        </div>
        <p
          className={`lyric-font truncate text-center text-xs ${
            speakError ? "font-medium text-[var(--red)]" : "text-[var(--dim)]"
          }`}
          role={speakError ? "alert" : undefined}
        >
          {status}
        </p>
        <p className="flex items-center justify-center gap-2 pb-1.5 text-center text-[11px] leading-tight text-[var(--dim)]">
          <span>{cacheLabel}</span>
          {cacheFailed && (
            <button
              type="button"
              onClick={player.retryCache}
              className="min-h-0 shrink-0 rounded-full bg-[var(--surface)] px-2 py-0.5 font-medium text-[var(--accent)]"
            >
              重试缓存
            </button>
          )}
        </p>

        {/* 次要控件：默认折叠，展开才占高度 */}
        {expanded && (
          <div className="flex flex-wrap items-center gap-1.5 pb-2.5">
            <button
              type="button"
              onClick={player.playFromFirstLine}
              className="rounded-full bg-[var(--accent)] px-4 font-medium text-[var(--on-accent)]"
            >
              ▶ 从第一句跟唱
            </button>
            <button
              type="button"
              onClick={player.startContinuousSpeak}
              className="rounded-full bg-[var(--green)] px-4 font-medium text-white"
            >
              ▶ 从第一句连{slowWord}
            </button>
            <button
              type="button"
              onClick={player.stopAll}
              className="rounded-full bg-[var(--surface)] px-4"
            >
              停止
            </button>
            <label className={chipClass}>
              <input
                type="checkbox"
                checked={loopLine}
                onChange={(e) => player.setLoopLine(e.target.checked)}
                className="h-5 w-5 accent-[var(--accent)]"
              />
              单句循环
            </label>
            <label className={chipClass}>
              <input
                type="checkbox"
                checked={player.continuousSpeak}
                onChange={(e) => player.setContinuousSpeak(e.target.checked)}
                className="h-5 w-5 accent-[var(--accent)]"
              />
              连续{slowWord}
            </label>
            <label className={chipClass}>
              <input
                type="checkbox"
                checked={followScroll}
                onChange={(e) => onFollowScrollChange(e.target.checked)}
                className="h-5 w-5 accent-[var(--accent)]"
              />
              跟随滚动
            </label>
            <label className={chipClass}>
              <input
                type="checkbox"
                checked={showRomanization}
                onChange={(e) => onShowRomanizationChange(e.target.checked)}
                className="h-5 w-5 accent-[var(--accent)]"
              />
              显示{song.romanizationLabel}
            </label>
            <label className={chipClass}>
              {song.slowMode === "original-slow" ? "慢放速度" : "慢读语速"}
              <select
                aria-label={
                  song.slowMode === "original-slow" ? "慢放速度" : "慢读语速"
                }
                value={player.slowRate}
                onChange={(e) => player.setSlowRate(Number(e.target.value))}
                className="bg-transparent"
              >
                {song.slowMode === "original-slow" ? (
                  <>
                    <option value={0.5}>0.5 倍</option>
                    <option value={0.65}>0.65 倍</option>
                    <option value={0.8}>0.8 倍</option>
                  </>
                ) : (
                  <>
                    <option value={0.65}>很慢</option>
                    <option value={0.8}>慢</option>
                    <option value={1}>正常</option>
                  </>
                )}
              </select>
            </label>
            <span className="flex items-center gap-1.5 text-sm text-[var(--dim)]">
              高亮微调
              <button
                type="button"
                aria-label="高亮提前一秒"
                onClick={() => player.adjustOffset(-1)}
                className="rounded-full bg-[var(--surface)] px-3"
              >
                −1秒
              </button>
              <button
                type="button"
                aria-label="高亮延后一秒"
                onClick={() => player.adjustOffset(1)}
                className="rounded-full bg-[var(--surface)] px-3"
              >
                +1秒
              </button>
              <span>
                当前 {offset > 0 ? `+${offset}` : offset} 秒
              </span>
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
