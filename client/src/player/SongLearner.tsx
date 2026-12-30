// 一首歌的学习页：把通用播放器（PlayerBar + LyricsList + useSongPlayer）
// 与一份 SongConfig 组装起来，并接上「已会」进度存储。
// 进度键按 `<songId>:<phraseId>` 命名空间隔离，多首歌互不干扰。

import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { api } from "../api";
import { fmtTime, type SongConfig } from "../songs";
import { LyricsList } from "./LyricsList";
import { PlayerBar } from "./PlayerBar";
import { useSongPlayer, type LineFocusReason } from "./useSongPlayer";

export interface RomanizationLink {
  label: string;
  url: string;
  title?: string;
  guidePrompt?: string;
  guideLinkLabel?: string;
}

export function SongLearner({
  song,
  topBar,
  romanizationLink,
}: {
  song: SongConfig;
  topBar?: ReactNode;
  romanizationLink?: RomanizationLink;
}) {
  const queryClient = useQueryClient();
  const progress = useQuery({
    queryKey: ["progress"],
    queryFn: () => api.getProgress({}),
  });
  const masteredPhraseIds = useMemo(() => {
    const keys = new Set(progress.data?.mastered ?? []);
    return new Set(
      Object.keys(song.phrases).filter((phraseId) =>
        keys.has(`${song.id}:${phraseId}`),
      ),
    );
  }, [progress.data, song]);
  const setMastered = useMutation({
    mutationFn: (args: { phraseId: string; mastered: boolean }) =>
      api.setMastered(args),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["progress"] }),
    onError: () => {},
  });

  const [showRomanization, setShowRomanization] = useState(true);
  const [followScroll, setFollowScroll] = useState(true);
  const followRef = useRef(true);
  followRef.current = followScroll;
  const rowRefs = useRef(new Map<number, HTMLLIElement>());
  // 点歌词本身跳转时那句已在眼前，不用再滚动页面；上下句/段落跳转才滚动定位。
  const suppressNavigateScrollRef = useRef(false);

  const handleLineFocus = useCallback((index: number, reason: LineFocusReason) => {
    if (reason === "navigate" && suppressNavigateScrollRef.current) {
      suppressNavigateScrollRef.current = false;
      return;
    }
    if (reason === "advance" && !followRef.current) return;
    rowRefs.current
      .get(index)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const player = useSongPlayer(song, { onLineFocus: handleLineFocus });
  const totalPhrases = Object.keys(song.phrases).length;

  const handleLineClick = useCallback(
    (index: number) => {
      suppressNavigateScrollRef.current = true;
      player.playFromLine(index);
    },
    [player],
  );

  const registerRow = useCallback((index: number, el: HTMLLIElement | null) => {
    if (el) rowRefs.current.set(index, el);
    else rowRefs.current.delete(index);
  }, []);

  const sectionStartTime = (sectionId: string): number | null => {
    const line = player.flat.find((l) => l.sectionId === sectionId);
    return line ? line.start : null;
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <PlayerBar
        song={song}
        player={player}
        topBar={topBar}
        showRomanization={showRomanization}
        onShowRomanizationChange={setShowRomanization}
        followScroll={followScroll}
        onFollowScrollChange={setFollowScroll}
      />

      <main className="mx-auto max-w-3xl px-3 pb-10">
        <div className="pt-2.5">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <h1 className="lyric-font text-xl font-bold">
              {song.title}{" "}
              {song.titleRomanization && (
                <span className="jyutping-font text-sm font-normal text-[var(--dim)]">
                  {song.titleRomanization}
                </span>
              )}
            </h1>
            <span className="text-sm text-[var(--dim)]">
              {song.artist}
              {song.albumInfo ? ` · ${song.albumInfo}` : ""}
            </span>
            <span className="rounded-full bg-[var(--surface2)] px-2 py-0.5 text-xs font-medium">
              {song.languageLabel} · {song.romanizationLabel}
            </span>
            {romanizationLink && (
              <a
                href={romanizationLink.url}
                target="_blank"
                rel="noopener noreferrer"
                title={romanizationLink.title}
                className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
              >
                {romanizationLink.label} ↗
              </a>
            )}
          </div>
          <p className="mt-0.5 text-xs text-[var(--dim)]">
            {song.slowMode === "original-slow"
              ? `点歌词 = 原唱跟唱；顶部 🐢 = 连续慢放；右侧「慢放」= 单句降速听原唱（没有可靠的${song.languageLabel}合成语音，不用普通话/粤语冒充）；小圈打勾 = 已会。`
              : `点歌词 = 原唱跟唱；顶部 🔊 = ${song.languageLabel}连续慢读；右侧「读音」= 单句慢读；小圈打勾 = 已会（重复句一次全算）。`}
          </p>

          <div className="mt-2 flex items-center gap-2">
            <div
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--surface2)]"
              role="progressbar"
              aria-label="学习进度"
              aria-valuenow={masteredPhraseIds.size}
              aria-valuemax={totalPhrases}
            >
              <div
                className="h-full rounded-full bg-[var(--green)] transition-all"
                style={{
                  width: `${Math.round((masteredPhraseIds.size / totalPhrases) * 100)}%`,
                }}
              />
            </div>
            <span className="shrink-0 text-xs text-[var(--dim)]">
              已会 {masteredPhraseIds.size} / {totalPhrases} 句
            </span>
          </div>
          {progress.isError && (
            <p className="mt-1 text-sm text-[var(--red)]">
              进度读取失败，「已会」标记可能存不上，稍后刷新再试。
            </p>
          )}
          {setMastered.isError && (
            <p className="mt-1 text-sm text-[var(--red)]">
              刚才的标记没存上，请再点一次。
            </p>
          )}

          <nav
            aria-label="段落快速定位"
            className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto pb-0.5"
          >
            {song.sections.map((section) => {
              const start = sectionStartTime(section.id);
              const isSpeakingSection =
                player.speakingLine?.sectionId === section.id;
              const isActiveSection =
                !player.speakingLine &&
                player.activeLine?.sectionId === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => player.playFromSection(section.id)}
                  aria-label={`跳到${section.title}跟唱`}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 text-sm ${
                    isSpeakingSection
                      ? "bg-[var(--green)] font-medium text-[var(--on-green)]"
                      : isActiveSection
                        ? "bg-[var(--accent)] font-medium text-[var(--on-accent)]"
                        : "bg-[var(--surface)]"
                  }`}
                >
                  {section.title}
                  {start !== null && (
                    <span className="jyutping-font ml-1 text-xs opacity-70">
                      {fmtTime(start)}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <LyricsList
          song={song}
          flat={player.flat}
          activeIndex={player.activeIndex}
          speakingLineIndex={player.speakingLineIndex}
          isContinuousSession={player.isContinuousSession}
          masteredPhraseIds={masteredPhraseIds}
          showRomanization={showRomanization}
          registerRow={registerRow}
          onLineClick={handleLineClick}
          onSpeak={player.speak}
          onToggleMastered={(phraseId) =>
            setMastered.mutate({
              phraseId: `${song.id}:${phraseId}`,
              mastered: !masteredPhraseIds.has(phraseId),
            })
          }
        />

        {song.guide && (
          <details className="mt-4 rounded-[var(--radius)] bg-[var(--surface)] px-4 py-3">
            <summary className="cursor-pointer font-medium">
              {song.guide.title}
            </summary>
            <div className="mt-2 space-y-1.5 text-sm leading-relaxed">
              {song.guide.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {romanizationLink && (
                <p className="pt-1 text-xs text-[var(--dim)]">
                  {romanizationLink.guidePrompt ?? "想系统学发音规则？"}
                  <a
                    href={romanizationLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 font-medium text-[var(--accent)] underline underline-offset-2"
                  >
                    {romanizationLink.guideLinkLabel ?? romanizationLink.label} ↗
                  </a>
                </p>
              )}
            </div>
          </details>
        )}

        <details className="mt-3 rounded-[var(--radius)] bg-[var(--surface)] px-4 py-3">
          <summary className="cursor-pointer font-medium">
            如何添加下一首歌
          </summary>
          <div className="mt-2 space-y-1 text-sm leading-relaxed text-[var(--dim)]">
            <p>
              这个页面是模块化的：播放器、歌词列表、跟唱高亮都是通用组件，一首歌只是一份配置（语言、拼音系统、慢读方式、歌词、每句时间戳、原唱文件）：粤语歌用粤拼+合成慢读，闽南语歌用台罗拼音+原唱慢放。
            </p>
            <p>
              想学下一首时，把歌名和原唱音频文件发给我，我按同样方式生成配置加进来，顶部歌单里选歌，每首歌的「已会」进度各自独立。开发说明在代码的 client/src/songs/README.md。
            </p>
          </div>
        </details>

        <footer className="mt-4 space-y-1 text-xs leading-relaxed text-[var(--dim)]">
          {song.footerNotes?.map((note) => <p key={note}>{note}</p>)}
          {song.reference && (
            <p>
              参考：
              <a
                href={song.reference.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {song.reference.label}
              </a>
              。歌词版权归词曲作者及唱片公司所有，本页仅供个人学习。
            </p>
          )}
        </footer>
      </main>
    </div>
  );
}
