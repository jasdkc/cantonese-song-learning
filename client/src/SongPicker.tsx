// 可扩展选歌体系（面向 10 → 100+ 首歌）：
// - SongLibraryPanel：核心歌单面板，同时复用于电脑端可折叠左侧边栏与手机端全高抽屉。
//   支持简繁通搜 + 拼音/首字母 + 歌词关键词找歌、语言筛选（带实时计数）、学习状态筛选
//   （全部 / 收藏 / 未学完 / 已学会）、收藏置顶、按歌手分组 / 最近学过排序、上一首/下一首。
// - SongTopBar：嵌在播放器吸顶栏顶部的紧凑单行换歌条（手机端常显、电脑端侧边栏收起时显示），
//   滑到歌词任何位置都能一键换歌、收藏或切上下首，不回退「歌词占首屏大头」原则。
// - SongDrawer：手机/窄屏全高左侧滑出抽屉，支持点遮罩或按 Esc 关闭。

import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "./api";
import type { SongConfig } from "./songs";
import type { SongSortMode, SongStatusFilter } from "./songPrefs";
import {
  buildSongSearchIndex,
  matchSongQuery,
  normalizeForSearch,
  primaryArtistOf,
  type SearchMatchKind,
} from "./songSearch";

export interface SongLibraryPanelProps {
  songs: SongConfig[];
  current: SongConfig;
  favorites: ReadonlySet<string>;
  recents: readonly string[];
  sortMode: SongSortMode;
  onSortModeChange: (mode: SongSortMode) => void;
  onToggleFavorite: (songId: string) => void;
  onSelect: (songId: string) => void;
  /** 右上角收起/关闭按钮（电脑侧边栏传「收起」，手机抽屉传「关闭」）。 */
  closeLabel: string;
  onClose: () => void;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
  /** 面板重新打开时递增，用于把当前歌滚到可视区。 */
  openTick?: number;
}

interface EnrichedSong {
  song: SongConfig;
  done: number;
  total: number;
  isFavorite: boolean;
  isComplete: boolean;
  matchKind: SearchMatchKind;
}

export function SongLibraryPanel({
  songs,
  current,
  favorites,
  recents,
  sortMode,
  onSortModeChange,
  onToggleFavorite,
  onSelect,
  closeLabel,
  onClose,
  searchInputRef,
  openTick = 0,
}: SongLibraryPanelProps) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<SongStatusFilter>("all");
  const activeItemRef = useRef<HTMLButtonElement | null>(null);

  const progress = useQuery({
    queryKey: ["progress"],
    queryFn: () => api.getProgress({}),
  });
  const masteredKeys = useMemo(
    () => new Set(progress.data?.mastered ?? []),
    [progress.data],
  );

  // 为所有歌曲建一次搜索索引（歌单来自静态注册表，换歌不会重建）。
  const searchIndexes = useMemo(
    () => new Map(songs.map((s) => [s.id, buildSongSearchIndex(s)])),
    [songs],
  );

  // 语言筛选项及计数由 SONGS 注册表自动生成，加新语言无需改 UI。
  const languages = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();
    for (const s of songs) {
      const prev = counts.get(s.language);
      if (prev) prev.count += 1;
      else counts.set(s.language, { label: s.languageLabel, count: 1 });
    }
    return [...counts.entries()].map(([value, info]) => ({
      value,
      label: info.label,
      count: info.count,
    }));
  }, [songs]);

  const enrichedAll = useMemo<EnrichedSong[]>(() => {
    return songs.map((song) => {
      const ids = Object.keys(song.phrases);
      const done = ids.filter((id) =>
        masteredKeys.has(`${song.id}:${id}`),
      ).length;
      const total = ids.length;
      const idx = searchIndexes.get(song.id);
      const matchKind = idx ? matchSongQuery(idx, query) : "primary";
      return {
        song,
        done,
        total,
        isFavorite: favorites.has(song.id),
        isComplete: total > 0 && done === total,
        matchKind,
      };
    });
  }, [songs, masteredKeys, searchIndexes, query, favorites]);

  const favoriteCount = useMemo(
    () => enrichedAll.filter((item) => item.isFavorite).length,
    [enrichedAll],
  );

  const filtered = useMemo(() => {
    const recentOrder = new Map(recents.map((id, i) => [id, i]));
    const list = enrichedAll.filter((item) => {
      if (language !== "all" && item.song.language !== language) return false;
      if (statusFilter === "favorite" && !item.isFavorite) return false;
      if (statusFilter === "learning" && item.isComplete) return false;
      if (statusFilter === "done" && !item.isComplete) return false;
      return item.matchKind !== "none";
    });

    // 有搜索词时：歌名/歌手/拼音命中排在歌词兜底命中前面。
    const hasQuery = query.trim().length > 0;
    return [...list].sort((a, b) => {
      if (hasQuery && a.matchKind !== b.matchKind) {
        return a.matchKind === "primary" ? -1 : 1;
      }
      if (sortMode === "recent") {
        const ra = recentOrder.get(a.song.id) ?? 9999;
        const rb = recentOrder.get(b.song.id) ?? 9999;
        if (ra !== rb) return ra - rb;
      } else if (sortMode === "default") {
        // 默认视图里已收藏歌曲自动置顶，方便常练曲目一点即达。
        if (a.isFavorite !== b.isFavorite) return a.isFavorite ? -1 : 1;
      }
      return 0;
    });
  }, [enrichedAll, language, statusFilter, query, sortMode, recents]);

  // 按歌手分组视图（繁简归一后合并同一歌手，按该歌手曲目数降序排列）。
  const artistGroups = useMemo(() => {
    if (sortMode !== "artist") return null;
    const map = new Map<string, { label: string; items: EnrichedSong[] }>();
    for (const item of filtered) {
      const displayArtist = primaryArtistOf(item.song);
      const key = normalizeForSearch(displayArtist);
      const group = map.get(key);
      if (group) group.items.push(item);
      else map.set(key, { label: displayArtist, items: [item] });
    }
    return [...map.values()].sort(
      (a, b) => b.items.length - a.items.length || a.label.localeCompare(b.label, "zh-Hans-CN"),
    );
  }, [filtered, sortMode]);

  // 面板打开时把当前正在学的歌滚进视野。
  useEffect(() => {
    activeItemRef.current?.scrollIntoView({ block: "nearest" });
  }, [openTick, current.id]);

  // 上一首 / 下一首：在当前筛选列表内循环（若筛选后不足 2 首则回退全库）。
  const navPool = filtered.length >= 2 ? filtered.map((x) => x.song) : songs;
  const currentNavIdx = navPool.findIndex((s) => s.id === current.id);
  const goNeighbor = (delta: -1 | 1) => {
    if (navPool.length < 2) return;
    const nextIdx =
      currentNavIdx < 0
        ? 0
        : (currentNavIdx + delta + navPool.length) % navPool.length;
    const target = navPool[nextIdx];
    if (target) onSelect(target.id);
  };

  const isFiltered =
    query.trim().length > 0 || language !== "all" || statusFilter !== "all";

  const renderRow = (item: EnrichedSong) => {
    const { song, done, total, isFavorite, isComplete, matchKind } = item;
    const isCurrent = song.id === current.id;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return (
      <li key={song.id}>
        <div
          className={`group flex items-stretch gap-1 rounded-xl border transition-colors ${
            isCurrent
              ? "border-[var(--accent)]/40 bg-[var(--accent-soft)]"
              : "border-transparent hover:bg-[var(--surface2)]/70"
          }`}
        >
          <button
            ref={isCurrent ? activeItemRef : undefined}
            type="button"
            role="option"
            aria-selected={isCurrent}
            onClick={() => onSelect(song.id)}
            aria-label={`切换到《${song.title}》（${song.languageLabel}，${song.artist}，已会 ${done}/${total} 句）`}
            className="min-w-0 flex-1 px-2.5 py-2 text-left"
          >
            <div className="flex items-center gap-1.5">
              <span
                className={`min-w-0 flex-1 truncate text-[15px] leading-snug ${
                  isCurrent ? "font-semibold text-[var(--text)]" : ""
                }`}
              >
                {song.title}
              </span>
              {matchKind === "lyric" && query.trim() && (
                <span className="shrink-0 rounded bg-[var(--surface2)] px-1.5 py-0.5 text-[10px] text-[var(--dim)]">
                  歌词命中
                </span>
              )}
              <span className="shrink-0 rounded-full bg-[var(--surface2)] px-1.5 py-0.5 text-[11px] text-[var(--dim)]">
                {song.language === "hokkien" ? "台语" : song.languageLabel}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2 text-xs text-[var(--dim)]">
              <span className="min-w-0 flex-1 truncate">
                {song.artist}
                {isCurrent && (
                  <span className="ml-1.5 font-medium text-[var(--accent)]">
                    · 正在学
                  </span>
                )}
              </span>
              <span className="shrink-0 whitespace-nowrap">
                {isComplete ? "✓ 已学完" : `${done}/${total} 句`}
              </span>
            </div>
            <div
              className="mt-1.5 h-1 overflow-hidden rounded-full bg-[var(--surface2)]"
              aria-hidden
            >
              <div
                className="h-full rounded-full bg-[var(--green)] transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(song.id);
            }}
            aria-label={
              isFavorite ? `取消收藏《${song.title}》` : `收藏置顶《${song.title}》`
            }
            aria-pressed={isFavorite}
            title={isFavorite ? "取消收藏" : "收藏置顶"}
            className={`mr-1 flex w-8 min-h-0 shrink-0 items-center justify-center self-center rounded-lg py-2 text-base transition-colors ${
              isFavorite
                ? "text-[var(--accent)]"
                : "text-[var(--dim)]/50 hover:text-[var(--accent)]"
            }`}
          >
            {isFavorite ? "★" : "☆"}
          </button>
        </div>
      </li>
    );
  };

  return (
    <div className="flex h-full flex-col bg-[var(--surface)] text-[var(--text)]">
      {/* 顶部标题与收起/关闭按钮 */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] px-3 py-2.5">
        <div className="flex items-baseline gap-2">
          <h2 className="text-base font-semibold">歌单</h2>
          <span className="text-xs text-[var(--dim)]">
            {isFiltered
              ? `命中 ${filtered.length} / 共 ${songs.length} 首`
              : `共 ${songs.length} 首`}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="min-h-0 rounded-full bg-[var(--surface2)] px-2.5 py-1 text-xs text-[var(--dim)] hover:text-[var(--text)]"
        >
          {closeLabel}
        </button>
      </div>

      {/* 搜索 + 多维筛选区 */}
      <div className="space-y-2 border-b border-[var(--border)] p-2.5">
        <div className="relative">
          <input
            ref={searchInputRef}
            type="text"
            role="searchbox"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && filtered.length > 0) {
                onSelect(filtered[0].song.id);
              }
            }}
            placeholder="搜歌名 / 歌手 / 拼音 / 歌词"
            aria-label="搜歌名、歌手、拼音或歌词"
            className="w-full rounded-xl bg-[var(--surface2)] py-2 pl-3 pr-8 text-sm text-[var(--text)] outline-none ring-[var(--accent)]/50 placeholder:text-[var(--dim)] focus:ring-2"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="清空搜索"
              className="absolute right-1.5 top-1/2 flex h-7 min-h-0 w-7 -translate-y-1/2 items-center justify-center rounded-full text-xs text-[var(--dim)] hover:bg-[var(--surface)]"
            >
              ✕
            </button>
          ) : (
            <span
              aria-hidden
              className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-[var(--border)] px-1 text-[10px] text-[var(--dim)] lg:inline"
            >
              /
            </span>
          )}
        </div>

        {/* 语言筛选（带曲目数） */}
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="按语言筛选"
        >
          {[
            { value: "all", label: "全部", count: songs.length },
            ...languages,
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setLanguage(opt.value)}
              aria-pressed={language === opt.value}
              className={`min-h-0 rounded-full px-2.5 py-1 text-xs ${
                language === opt.value
                  ? "bg-[var(--accent)] font-medium text-[var(--on-accent)]"
                  : "bg-[var(--surface2)] text-[var(--text)]"
              }`}
            >
              {opt.value === "hokkien" ? "闽南语" : opt.label}{" "}
              <span className="opacity-75">{opt.count}</span>
            </button>
          ))}
        </div>

        {/* 状态筛选 + 排序/分组切换 */}
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div
            className="flex flex-wrap items-center gap-1"
            role="group"
            aria-label="按学习状态筛选"
          >
            {(
              [
                { value: "all", label: "全部" },
                {
                  value: "favorite",
                  label: favoriteCount > 0 ? `★ ${favoriteCount}` : "★ 收藏",
                },
                { value: "learning", label: "未学完" },
                { value: "done", label: "已学会" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatusFilter(opt.value)}
                aria-pressed={statusFilter === opt.value}
                className={`min-h-0 rounded-lg px-2 py-1 text-xs ${
                  statusFilter === opt.value
                    ? "bg-[var(--accent-soft)] font-medium text-[var(--accent)]"
                    : "text-[var(--dim)] hover:bg-[var(--surface2)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <select
            aria-label="歌单排序或分组方式"
            value={sortMode}
            onChange={(e) => onSortModeChange(e.target.value as SongSortMode)}
            className="min-h-0 rounded-lg bg-[var(--surface2)] px-2 py-1 text-xs text-[var(--text)] outline-none"
          >
            <option value="default">收藏优先</option>
            <option value="artist">按歌手分组</option>
            <option value="recent">最近学过</option>
          </select>
        </div>
      </div>

      {/* 歌曲列表区 */}
      <div
        role="listbox"
        aria-label="歌曲列表"
        className="flex-1 overflow-y-auto p-2"
      >
        {filtered.length === 0 ? (
          <div className="px-3 py-8 text-center text-sm text-[var(--dim)]">
            <p>没有符合的歌曲。</p>
            {isFiltered && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setLanguage("all");
                  setStatusFilter("all");
                }}
                className="mt-2 min-h-0 rounded-full bg-[var(--surface2)] px-3 py-1 text-xs font-medium text-[var(--accent)]"
              >
                重置筛选
              </button>
            )}
          </div>
        ) : artistGroups ? (
          <div className="space-y-3">
            {artistGroups.map((group) => (
              <div key={group.label}>
                <div className="sticky top-0 z-10 flex items-center justify-between bg-[var(--surface)]/95 px-2 py-1 text-xs font-medium text-[var(--dim)] backdrop-blur">
                  <span>{group.label}</span>
                  <span>{group.items.length} 首</span>
                </div>
                <ul className="space-y-1">{group.items.map(renderRow)}</ul>
              </div>
            ))}
          </div>
        ) : (
          <ul className="space-y-1">{filtered.map(renderRow)}</ul>
        )}
      </div>

      {/* 底部快速切歌条 + 姊妹站入口 */}
      <div className="space-y-1.5 border-t border-[var(--border)] p-2">
        {songs.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goNeighbor(-1)}
              aria-label="上一首歌"
              className="min-h-0 flex-1 rounded-xl bg-[var(--surface2)] py-1.5 text-xs font-medium hover:opacity-85"
            >
              ← 上一首
            </button>
            <button
              type="button"
              onClick={() => goNeighbor(1)}
              aria-label="下一首歌"
              className="min-h-0 flex-1 rounded-xl bg-[var(--surface2)] py-1.5 text-xs font-medium hover:opacity-85"
            >
              下一首 →
            </button>
          </div>
        )}
        <a
          href="https://jasdkc.github.io/cantonese-jyutping-learning/"
          target="_blank"
          rel="noopener noreferrer"
          title="新标签页打开「粤语拼音发音教学」"
          className="flex items-center justify-between gap-2 rounded-xl bg-[var(--accent-soft)]/70 px-3 py-2 text-left transition-colors hover:bg-[var(--accent-soft)]"
        >
          <span className="min-w-0">
            <span className="block truncate text-xs font-semibold text-[var(--accent)]">
              📖 粤语拼音发音教学
            </span>
            <span className="block truncate text-[11px] text-[var(--dim)]">
              声母 · 韵母 · 六声调速查
            </span>
          </span>
          <span
            aria-hidden
            className="shrink-0 text-xs font-medium text-[var(--accent)]"
          >
            ↗
          </span>
        </a>
      </div>
    </div>
  );
}

interface SongTopBarProps {
  songs: SongConfig[];
  current: SongConfig;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onOpenList: () => void;
  onPrevSong: () => void;
  onNextSong: () => void;
  /** 电脑端侧边栏展开时隐藏顶部的换歌条，避免重复占高度。 */
  hideOnDesktop?: boolean;
}

/** 嵌在吸顶播放器顶部的紧凑单行换歌栏：任意滚动位置都能 1 秒换歌。 */
export function SongTopBar({
  songs,
  current,
  isFavorite,
  onToggleFavorite,
  onOpenList,
  onPrevSong,
  onNextSong,
  hideOnDesktop = false,
}: SongTopBarProps) {
  const progress = useQuery({
    queryKey: ["progress"],
    queryFn: () => api.getProgress({}),
  });
  const { done, total } = useMemo(() => {
    const keys = new Set(progress.data?.mastered ?? []);
    const ids = Object.keys(current.phrases);
    return {
      done: ids.filter((id) => keys.has(`${current.id}:${id}`)).length,
      total: ids.length,
    };
  }, [progress.data, current]);

  return (
    <div
      className={`border-b border-[var(--border)]/70 ${
        hideOnDesktop ? "lg:hidden" : ""
      }`}
    >
      <div className="mx-auto flex max-w-3xl items-center gap-1 px-3 py-1">
        <button
          type="button"
          onClick={onOpenList}
          aria-label={`打开歌单（当前《${current.title}》，共 ${songs.length} 首）`}
          className="flex min-h-0 min-w-0 flex-1 items-center gap-1.5 rounded-xl bg-[var(--surface)] px-2.5 py-1.5 text-left active:opacity-80"
        >
          <span aria-hidden className="shrink-0 text-sm text-[var(--accent)]">
            ☰
          </span>
          <span className="min-w-0 flex-1 truncate text-sm">
            <span className="font-semibold">《{current.title}》</span>
            <span className="ml-1 text-xs text-[var(--dim)]">
              {current.artist}
            </span>
          </span>
          <span className="hidden shrink-0 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] sm:inline">
            {current.language === "hokkien" ? "台语" : current.languageLabel}
          </span>
          <span className="shrink-0 text-xs text-[var(--dim)]">
            {done}/{total}
          </span>
          <span className="shrink-0 text-xs font-medium text-[var(--accent)]">
            歌单({songs.length})
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={isFavorite ? "取消收藏当前歌曲" : "收藏当前歌曲"}
          aria-pressed={isFavorite}
          title={isFavorite ? "取消收藏" : "收藏置顶"}
          className={`flex h-8 min-h-0 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-sm ${
            isFavorite ? "text-[var(--accent)]" : "text-[var(--dim)]"
          }`}
        >
          {isFavorite ? "★" : "☆"}
        </button>
        <button
          type="button"
          onClick={onPrevSong}
          aria-label="上一首歌"
          title="上一首"
          className="flex h-8 min-h-0 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-sm text-[var(--dim)]"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={onNextSong}
          aria-label="下一首歌"
          title="下一首"
          className="flex h-8 min-h-0 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-sm text-[var(--dim)]"
        >
          ›
        </button>
      </div>
    </div>
  );
}

interface SongDrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

/** 手机/窄屏全高滑出抽屉：大屏好滑、不遮挡搜索键盘、点遮罩或按 Esc 关闭。 */
export function SongDrawer({ open, onClose, children }: SongDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="选择歌曲"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative z-10 flex h-full w-[86vw] max-w-[360px] flex-col shadow-2xl pt-safe">
        {children}
      </div>
    </div>
  );
}
