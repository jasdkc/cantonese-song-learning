// 通用歌词列表：按段落分组，每句一张卡片，卡片分割成两个大点击区：
// - 主体区（歌词+拼音，占约 3/4）点击 = 原唱跳到这一句继续跟唱。
// - 右侧慢读区（约 1/4 整块，竖线分隔、不同底色）点击 = 慢读/慢放：
//   粤语歌是合成「读音」，闽南语歌是原唱降速「慢放」（按 song.slowMode）。
// 两个区都够大好点，不再堆小按钮；演唱中高亮主体区，慢读中高亮读音区。
// 「已会」缩成时间戳下方的小勾选圈，不抢点击区。

import { useMemo } from "react";
import { fmtTime, type FlatLine, type SongConfig } from "../songs";

interface LyricsListProps {
  song: SongConfig;
  flat: FlatLine[];
  activeIndex: number | null;
  speakingLineIndex: number | null;
  isContinuousSession: boolean;
  /** 本曲内已标记学会的 phraseId 集合。 */
  masteredPhraseIds: ReadonlySet<string>;
  showRomanization: boolean;
  registerRow: (index: number, el: HTMLLIElement | null) => void;
  onLineClick: (index: number) => void;
  onSpeak: (line: FlatLine) => void;
  onToggleMastered: (phraseId: string) => void;
}

const SECTION_DOT_COLORS = ["var(--red)", "var(--accent)", "var(--green)"];

export function LyricsList({
  song,
  flat,
  activeIndex,
  speakingLineIndex,
  isContinuousSession,
  masteredPhraseIds,
  showRomanization,
  registerRow,
  onLineClick,
  onSpeak,
  onToggleMastered,
}: LyricsListProps) {
  const linesBySection = useMemo(() => {
    const map = new Map<string, FlatLine[]>();
    for (const line of flat) {
      const arr = map.get(line.sectionId) ?? [];
      arr.push(line);
      map.set(line.sectionId, arr);
    }
    return map;
  }, [flat]);

  return (
    <>
      {song.sections.map((section, si) => (
        <section
          key={section.id}
          id={`section-${section.id}`}
          className="scroll-mt-24 py-2"
        >
          <h2 className="flex items-baseline gap-2 text-base font-semibold">
            <span
              aria-hidden
              className="inline-block h-2.5 w-2.5 shrink-0 translate-y-0.5 rounded-full"
              style={{
                background: SECTION_DOT_COLORS[si % SECTION_DOT_COLORS.length],
              }}
            />
            {section.title}
            {section.note && (
              <span className="text-sm font-normal text-[var(--dim)]">
                {section.note}
              </span>
            )}
          </h2>
          <ul className="mt-1.5 divide-y divide-[var(--border)] overflow-hidden rounded-[var(--radius)] bg-[var(--surface)]">
            {(linesBySection.get(section.id) ?? []).map((line) => {
              const { phrase } = line;
              const isActive = activeIndex === line.index;
              const isMastered = masteredPhraseIds.has(phrase.id);
              const isSpeaking = speakingLineIndex === line.index;
              return (
                <li
                  key={line.index}
                  ref={(el) => registerRow(line.index, el)}
                  className="flex items-stretch"
                >
                  {/* 主体区：时间戳 + 已会小勾 + 歌词拼音，点击原唱跟唱 */}
                  <div
                    className={`flex min-w-0 flex-1 items-stretch transition-colors ${
                      isSpeaking
                        ? "bg-[var(--green-soft)]/55"
                        : isActive
                          ? speakingLineIndex !== null
                            ? "bg-[var(--accent-soft)]/45"
                            : "bg-[var(--accent-soft)]"
                          : ""
                    }`}
                  >
                    <div className="flex w-11 shrink-0 flex-col items-center gap-1 py-2 pl-1">
                      <span
                        className={`jyutping-font text-xs ${
                          isSpeaking
                            ? "font-bold text-[var(--green)]"
                            : isActive
                              ? "font-bold text-[var(--accent)]"
                              : "text-[var(--dim)]"
                        }`}
                      >
                        {fmtTime(line.start)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleMastered(phrase.id)}
                        aria-label={`${isMastered ? "取消已会" : "标记已会"}：${phrase.text}`}
                        aria-pressed={isMastered}
                        title="已会"
                        className={`flex h-8 min-h-0 w-8 items-center justify-center rounded-full text-xs ${
                          isMastered
                            ? "bg-[var(--accent)] font-bold text-[var(--on-accent)]"
                            : "border border-[var(--border)] text-transparent"
                        }`}
                      >
                        ✓
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onLineClick(line.index)}
                      aria-label={`跟唱跳转：${phrase.text}（原唱 ${fmtTime(line.start)}）`}
                      aria-current={isActive ? "true" : undefined}
                      className="min-w-0 flex-1 px-1 py-2.5 pr-2 text-left active:bg-[var(--surface2)]"
                    >
                      <span
                        className={`lyric-font block text-xl leading-snug ${
                          isMastered && !isActive && !isSpeaking
                            ? "text-[var(--dim)]"
                            : ""
                        } ${isActive || isSpeaking ? "font-bold" : ""}`}
                      >
                        {isActive && !isSpeaking && <span aria-hidden>▶ </span>}
                        {phrase.text}
                      </span>
                      {showRomanization && (
                        <span className="jyutping-font block text-sm text-[var(--dim)]">
                          {phrase.romanization}
                        </span>
                      )}
                    </button>
                  </div>

                  {/* 慢读区：右侧整块。合成读音需有慢读音频；原唱慢放每句都有 */}
                  {song.slowMode === "original-slow" || phrase.slowAudioUrl ? (
                    <button
                      type="button"
                      onClick={() => onSpeak(line)}
                      aria-label={`${
                        song.slowMode === "original-slow"
                          ? "原唱慢放"
                          : `${song.languageLabel}慢读`
                      }：${phrase.text}`}
                      aria-pressed={isSpeaking}
                      className={`flex w-[21%] min-w-16 shrink-0 flex-col items-center justify-center gap-0.5 border-l border-[var(--border)] px-1 py-2 transition-colors ${
                        isSpeaking
                          ? "bg-[var(--green)] text-[var(--on-green)]"
                          : "bg-[var(--green-soft)] text-[var(--green)] active:opacity-70"
                      }`}
                    >
                      <span aria-hidden className="text-lg leading-none">
                        {song.slowMode === "original-slow" ? "🐢" : "🔊"}
                      </span>
                      <span className="text-xs font-medium leading-none">
                        {song.slowMode === "original-slow"
                          ? isSpeaking
                            ? isContinuousSession
                              ? "连慢放"
                              : "慢放中"
                            : "慢放"
                          : isSpeaking
                            ? isContinuousSession
                              ? "连读中"
                              : "读音中"
                            : "读音"}
                      </span>
                    </button>
                  ) : (
                    <div
                      aria-hidden
                      className="w-[21%] min-w-16 shrink-0 border-l border-[var(--border)]"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
