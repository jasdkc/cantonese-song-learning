// 本地偏好持久化（localStorage）：上次选的歌、收藏置顶、最近学过、
// 电脑端侧边栏展开状态、歌单视图模式。全部做容错处理，隐私模式不报错。

const KEYS = {
  lastSong: "cantonese-song-learning:last-song:v1",
  favorites: "cantonese-song-learning:favorites:v1",
  recents: "cantonese-song-learning:recents:v1",
  sidebarOpen: "cantonese-song-learning:sidebar-open:v1",
  sortMode: "cantonese-song-learning:sort-mode:v1",
} as const;

export type SongSortMode = "default" | "artist" | "recent";
export type SongStatusFilter = "all" | "favorite" | "learning" | "done";

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // 忽略隐私模式或配额限制
  }
}

function readStringArray(key: string): string[] {
  const raw = safeGet(key);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

/** 初始选中歌曲：URL #hash 优先 → localStorage 上次歌曲 → 默认第一首。 */
export function getInitialSongId(validIds: readonly string[]): string {
  const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
  if (hashId && validIds.includes(hashId)) return hashId;
  const saved = safeGet(KEYS.lastSong);
  if (saved && validIds.includes(saved)) return saved;
  return validIds[0] ?? "";
}

export function saveLastSongId(songId: string): void {
  safeSet(KEYS.lastSong, songId);
  try {
    const nextHash = `#${encodeURIComponent(songId)}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", nextHash);
    }
  } catch {
    // ignore
  }
}

export function readFavorites(): string[] {
  return readStringArray(KEYS.favorites);
}

export function saveFavorites(ids: readonly string[]): void {
  safeSet(KEYS.favorites, JSON.stringify([...ids]));
}

export function readRecents(): string[] {
  return readStringArray(KEYS.recents);
}

export function pushRecentSong(prev: readonly string[], songId: string): string[] {
  const next = [songId, ...prev.filter((id) => id !== songId)].slice(0, 30);
  safeSet(KEYS.recents, JSON.stringify(next));
  return next;
}

export function readSidebarOpen(): boolean {
  const raw = safeGet(KEYS.sidebarOpen);
  if (raw === null) return true;
  return raw === "1";
}

export function saveSidebarOpen(open: boolean): void {
  safeSet(KEYS.sidebarOpen, open ? "1" : "0");
}

export function readSortMode(): SongSortMode {
  const raw = safeGet(KEYS.sortMode);
  if (raw === "artist" || raw === "recent" || raw === "default") return raw;
  return "default";
}

export function saveSortMode(mode: SongSortMode): void {
  safeSet(KEYS.sortMode, mode);
}
