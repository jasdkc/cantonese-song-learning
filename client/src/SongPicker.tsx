// 选歌入口 + 歌曲列表面板（可扩展选歌 UI）。
//
// 歌变多后顶部一排芯片放不下，改为一行紧凑的「当前歌曲」入口
// （歌名 + 语言标签 + 已会进度 + 展开箭头），点开是下拉面板：
// 支持按歌名/歌手搜索、按语言筛选，每首显示语言标签与「已会 x/y」。
// 列表完全由 songs/ 注册表（SONGS）生成，新增歌曲注册后自动出现，
// 不用改这里。面板是浮层，选完收起，不占歌词区高度；进度与学习页
// 共用 ["progress"] 查询缓存，标记「已会」后列表数字实时更新。

import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "./api";
import type { SongConfig } from "./songs";

interface SongPickerProps {
  songs: SongConfig[];
  current: SongConfig;
  onSelect: (songId: string) => void;
}

export function SongPicker({ songs, current, onSelect }: SongPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<string>("all");
  const rootRef = useRef<HTMLDivElement>(null);

  const progress = useQuery({
    queryKey: ["progress"],
    queryFn: () => api.getProgress({}),
  });
  const masteredKeys = useMemo(
    () => new Set(progress.data?.mastered ?? []),
    [progress.data],
  );
  const progressOf = (song: SongConfig) => {
    const ids = Object.keys(song.phrases);
    const done = ids.filter((id) =>
      masteredKeys.has(`${song.id}:${id}`),
    ).length;
    return { done, total: ids.length };
  };

  // 语言筛选项从注册表自动生成（粤语/闽南语…），加新语言不用改 UI。
  const languages = useMemo(() => {
    const seen = new Map<string, string>();
    for (const s of songs) seen.set(s.language, s.languageLabel);
    return [...seen.entries()].map(([value, label]) => ({ value, label }));
  }, [songs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return songs.filter((s) => {
      if (language !== "all" && s.language !== language) return false;
      if (!q) return true;
      return [s.title, s.artist, s.titleRomanization ?? ""].some((field) =>
        field.toLowerCase().includes(q),
      );
    });
  }, [songs, query, language]);

  // 点面板外或按 Esc 收起。
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const currentProgress = progressOf(current);

  const select = (songId: string) => {
    onSelect(songId);
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={rootRef} className="relative mx-auto max-w-3xl">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`当前歌曲《${current.title}》（${current.languageLabel}），点开换歌`}
        className="flex w-full items-center gap-2 rounded-[var(--radius)] bg-[var(--surface)] px-3 py-2 text-left"
      >
        <span className="min-w-0 flex-1 truncate text-base">
          <span className="font-medium">《{current.title}》</span>
          <span className="ml-2 text-sm text-[var(--dim)]">
            {current.artist}
          </span>
        </span>
        <span className="shrink-0 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-xs text-[var(--text)]">
          {current.languageLabel}
        </span>
        <span className="shrink-0 text-xs text-[var(--dim)]">
          已会 {currentProgress.done}/{currentProgress.total}
        </span>
        <span className="shrink-0 text-sm text-[var(--dim)]" aria-hidden>
          换歌 {open ? "▴" : "▾"}
        </span>
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-50 mt-1.5 overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] shadow-lg">
          <div className="border-b border-[var(--border)] p-2.5">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜歌名或歌手"
              aria-label="搜歌名或歌手"
              className="w-full rounded-lg bg-[var(--surface2)] px-3 py-2 text-base text-[var(--text)] outline-none placeholder:text-[var(--dim)]"
            />
            <div
              className="mt-2 flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="按语言筛选"
            >
              {[{ value: "all", label: "全部" }, ...languages].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setLanguage(opt.value)}
                  aria-pressed={language === opt.value}
                  className={`rounded-full px-3 py-1 text-sm ${
                    language === opt.value
                      ? "bg-[var(--accent)] font-medium text-[var(--on-accent)]"
                      : "bg-[var(--surface2)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
              <span className="ml-auto text-xs text-[var(--dim)]">
                共 {songs.length} 首
              </span>
            </div>
          </div>

          <ul
            role="listbox"
            aria-label="歌曲列表"
            className="max-h-[55vh] overflow-y-auto p-1.5"
          >
            {filtered.map((song) => {
              const p = progressOf(song);
              const isCurrent = song.id === current.id;
              return (
                <li key={song.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isCurrent}
                    onClick={() => select(song.id)}
                    aria-label={`切换到《${song.title}》（${song.languageLabel}，${song.artist}，已会 ${p.done}/${p.total} 句）`}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left ${
                      isCurrent ? "bg-[var(--accent-soft)]" : ""
                    }`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-base">
                        <span className={isCurrent ? "font-medium" : ""}>
                          《{song.title}》
                        </span>
                        <span className="ml-2 text-sm text-[var(--dim)]">
                          {song.artist}
                        </span>
                        {isCurrent && (
                          <span className="ml-2 text-xs text-[var(--dim)]">
                            正在学
                          </span>
                        )}
                      </span>
                      <span
                        className="mt-1 block h-1 overflow-hidden rounded-full bg-[var(--surface2)]"
                        aria-hidden
                      >
                        <span
                          className="block h-full rounded-full bg-[var(--green)]"
                          style={{
                            width: `${p.total ? Math.round((p.done / p.total) * 100) : 0}%`,
                          }}
                        />
                      </span>
                    </span>
                    <span className="shrink-0 rounded-full bg-[var(--surface2)] px-2 py-0.5 text-xs">
                      {song.languageLabel}
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-right text-xs text-[var(--dim)]">
                      已会 {p.done}/{p.total} 句
                    </span>
                  </button>
                </li>
              );
            })}
            {filtered.length === 0 && (
              <li className="px-3 py-6 text-center text-sm text-[var(--dim)]">
                没有符合的歌曲，换个关键词或语言试试。
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
