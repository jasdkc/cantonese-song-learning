// 入口：从歌曲注册表（songs/index.ts）取歌，交给通用学习页渲染。
// 选歌交互采用「电脑端左侧可折叠歌单栏 + 手机端吸顶入口与全高抽屉」双形态：
// - 电脑宽屏（>=1024px）：左侧常驻可收起歌单边栏，一键切歌，支持 Ctrl+K / / 秒搜；
// - 手机/窄屏或侧边栏收起时：播放器吸顶栏内置紧凑单行「歌单/收藏/上下首」入口，
//   滑到歌词任意位置都能随时换歌；
// - 记住上次学习的歌曲（localStorage + URL #hash），切歌同步更新页面标题。
// 切歌时 SongLearner 以 song.id 为 key 整体重挂：播放器、缓存、慢读状态
// 都按新歌重新初始化，「已会」进度按歌曲 id 命名空间隔离。

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SONGS } from "./songs";
import { SongLearner, type RomanizationLink } from "./player/SongLearner";
import { SongDrawer, SongLibraryPanel, SongTopBar } from "./SongPicker";

const JYUTPING_ROMANIZATION_LINK: RomanizationLink = {
  label: "学粤拼",
  url: "https://jasdkc.github.io/cantonese-jyutping-learning/",
  title: "新标签页打开「粤语拼音发音教学」",
  guidePrompt: "想系统学粤拼声母、韵母和六声调？",
  guideLinkLabel: "粤语拼音发音教学",
};
import {
  getInitialSongId,
  pushRecentSong,
  readFavorites,
  readRecents,
  readSidebarOpen,
  readSortMode,
  saveFavorites,
  saveLastSongId,
  saveSidebarOpen,
  saveSortMode,
  type SongSortMode,
} from "./songPrefs";

export function App() {
  const validIds = useMemo(() => SONGS.map((s) => s.id), []);
  const [songId, setSongId] = useState(() => getInitialSongId(validIds));
  const [favoritesList, setFavoritesList] = useState<string[]>(() =>
    readFavorites(),
  );
  const [recents, setRecents] = useState<string[]>(() => readRecents());
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    readSidebarOpen(),
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sortMode, setSortMode] = useState<SongSortMode>(() => readSortMode());
  const [openTick, setOpenTick] = useState(0);

  const desktopSearchRef = useRef<HTMLInputElement | null>(null);
  const drawerSearchRef = useRef<HTMLInputElement | null>(null);

  const song = SONGS.find((s) => s.id === songId) ?? SONGS[0];
  const favorites = useMemo(() => new Set(favoritesList), [favoritesList]);

  // 记住当前歌曲 + 同步 URL #hash + 同步页面标题 + 写入最近学过。
  useEffect(() => {
    if (!song) return;
    saveLastSongId(song.id);
    setRecents((prev) => pushRecentSong(prev, song.id));
    document.title = `《${song.title}》· ${song.languageLabel}学唱`;
  }, [song]);

  // 响应浏览器前进/后退或手动改 #hash。
  useEffect(() => {
    const onHashChange = () => {
      const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (hashId && validIds.includes(hashId)) {
        setSongId(hashId);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [validIds]);

  const handleSelectSong = useCallback((nextId: string) => {
    setSongId(nextId);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const handleToggleFavorite = useCallback((targetId: string) => {
    setFavoritesList((prev) => {
      const next = prev.includes(targetId)
        ? prev.filter((id) => id !== targetId)
        : [targetId, ...prev];
      saveFavorites(next);
      return next;
    });
  }, []);

  const handleSidebarOpenChange = useCallback((open: boolean) => {
    setSidebarOpen(open);
    saveSidebarOpen(open);
    if (open) setOpenTick((t) => t + 1);
  }, []);

  const handleSortModeChange = useCallback((mode: SongSortMode) => {
    setSortMode(mode);
    saveSortMode(mode);
  }, []);

  const openPickerForCurrentViewport = useCallback(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      handleSidebarOpenChange(true);
      window.setTimeout(() => desktopSearchRef.current?.focus(), 0);
    } else {
      setDrawerOpen(true);
      setOpenTick((t) => t + 1);
      window.setTimeout(() => drawerSearchRef.current?.focus(), 0);
    }
  }, [handleSidebarOpenChange]);

  // 全局快捷键：Ctrl+K / Cmd+K 或 / 快速打开歌单并聚焦搜索框。
  useEffect(() => {
    if (SONGS.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inEditable =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        e.stopPropagation();
        openPickerForCurrentViewport();
      } else if (
        !inEditable &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        (e.key === "/" || (e.code === "Slash" && !e.shiftKey))
      ) {
        e.preventDefault();
        e.stopPropagation();
        openPickerForCurrentViewport();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [openPickerForCurrentViewport]);

  if (!song) return null;

  const currentIdx = SONGS.findIndex((s) => s.id === song.id);
  const stepSong = (delta: -1 | 1) => {
    if (SONGS.length < 2) return;
    const next = SONGS[(currentIdx + delta + SONGS.length) % SONGS.length];
    if (next) handleSelectSong(next.id);
  };

  const topBar =
    SONGS.length > 1 ? (
      <SongTopBar
        songs={SONGS}
        current={song}
        isFavorite={favorites.has(song.id)}
        onToggleFavorite={() => handleToggleFavorite(song.id)}
        onOpenList={openPickerForCurrentViewport}
        onPrevSong={() => stepSong(-1)}
        onNextSong={() => stepSong(1)}
        hideOnDesktop={sidebarOpen}
      />
    ) : undefined;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] lg:flex">
      {SONGS.length > 1 && sidebarOpen && (
        <aside
          aria-label="歌单侧边栏"
          className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-80 lg:shrink-0 lg:flex-col lg:border-r lg:border-[var(--border)] xl:w-[340px]"
        >
          <SongLibraryPanel
            songs={SONGS}
            current={song}
            favorites={favorites}
            recents={recents}
            sortMode={sortMode}
            onSortModeChange={handleSortModeChange}
            onToggleFavorite={handleToggleFavorite}
            onSelect={handleSelectSong}
            closeLabel="收起 ◀"
            onClose={() => handleSidebarOpenChange(false)}
            searchInputRef={desktopSearchRef}
            openTick={openTick}
          />
        </aside>
      )}

      {SONGS.length > 1 && (
        <SongDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <SongLibraryPanel
            songs={SONGS}
            current={song}
            favorites={favorites}
            recents={recents}
            sortMode={sortMode}
            onSortModeChange={handleSortModeChange}
            onToggleFavorite={handleToggleFavorite}
            onSelect={handleSelectSong}
            closeLabel="关闭 ✕"
            onClose={() => setDrawerOpen(false)}
            searchInputRef={drawerSearchRef}
            openTick={openTick}
          />
        </SongDrawer>
      )}

      <div className="min-w-0 flex-1">
        <SongLearner
          key={song.id}
          song={song}
          topBar={topBar}
          romanizationLink={
            song.language === "cantonese"
              ? JYUTPING_ROMANIZATION_LINK
              : undefined
          }
        />
      </div>
    </div>
  );
}
