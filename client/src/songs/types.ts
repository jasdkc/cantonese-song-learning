// 歌曲配置的类型定义 —— 与具体歌曲、具体语言解耦的通用学习播放器契约。
//
// 一首歌 = 一份 SongConfig：元信息 + 语言/拼音系统/慢读方式 + 原唱音频
// + 逐句歌词/拼音/慢读音频 + 分段的时间轴。播放器（player/）只依赖这里的
// 类型，不认识任何具体歌曲；新增歌曲只需在 songs/ 下加一份配置并在
// songs/index.ts 注册。粤语歌与闽南语歌的差异全部收在配置里：
// - 粤语：拼音是粤拼 Jyutping，慢读是预生成的香港粤语 TTS（slowMode:"tts"）
// - 闽南语：拼音是台罗拼音，慢读是原唱该句降速播放（slowMode:"original-slow"），
//   因为没有可靠的闽南语 TTS，绝不用普通话/粤语冒充闽南语读音。

export type SongLanguage = "cantonese" | "hokkien";

/** 慢读方式：预生成合成读音，或原唱片段降速慢放。 */
export type SlowMode = "tts" | "original-slow";

/** 一句不重复的歌词。重复出现的句子共用同一个 phrase，「已会」一次全曲生效。 */
export interface SongPhrase {
  /** 曲内唯一 id，如 "a1"。进度存储时自动加歌曲 id 前缀，不会跨歌冲突。 */
  id: string;
  /** 歌词原文（粤语歌用繁体，闽南语歌用台语汉字）。 */
  text: string;
  /** 本曲拼音系统的标注：粤语歌是粤拼（如 "gaai1 bin1"），闽南语歌是台罗拼音（如 "hué-tshia"）。 */
  romanization: string;
  /** 预生成的慢读音频 URL（slowMode:"tts" 时）；original-slow 模式不用填。 */
  slowAudioUrl?: string;
}

/** 某句歌词在原唱音频中的一次出现（同一 phrase 可出现多次）。 */
export interface SongLine {
  phraseId: string;
  /** 音频内起始秒。 */
  start: number;
  /** 音频内结束秒。 */
  end: number;
}

/** 一个段落（主歌/副歌/桥段…），用于章节快速定位。 */
export interface SongSection {
  id: string;
  title: string;
  note?: string;
  lines: SongLine[];
}

export interface SongConfig {
  /** 全局唯一 id（kebab-case），用作进度存储的命名空间。 */
  id: string;
  title: string;
  /** 歌名的拼音标注（粤拼/台罗，与本曲拼音系统一致）。 */
  titleRomanization?: string;
  artist: string;
  /** 专辑/年份/填词等一行说明。 */
  albumInfo?: string;
  language: SongLanguage;
  /** 语言显示名，如「粤语」「闽南语（台语）」。 */
  languageLabel: string;
  /** 拼音系统显示名，如「粤拼」「台罗拼音」。 */
  romanizationLabel: string;
  slowMode: SlowMode;
  /** 原唱音频 URL（打包进页面的本地文件）。 */
  audioUrl: string;
  /** 音频时长（秒），元数据加载前先用它显示进度条总长。 */
  durationHint?: number;
  phrases: Record<string, SongPhrase>;
  sections: SongSection[];
  /** 拼音/声调速览（折叠区），按本曲拼音系统写。 */
  guide?: { title: string; lines: string[] };
  /** 页脚的来源/版本说明。 */
  footerNotes?: string[];
  reference?: { label: string; url: string };
}

/** 把分段时间轴摊平成一条按时间排序的句子序列，供播放器定位/上下句使用。 */
export interface FlatLine {
  /** 全曲序号（0 起），播放器以它标识当前句。 */
  index: number;
  sectionId: string;
  sectionTitle: string;
  sectionIndex: number;
  phrase: SongPhrase;
  start: number;
  end: number;
}

export function flattenSong(song: SongConfig): FlatLine[] {
  const flat: FlatLine[] = [];
  song.sections.forEach((section, sectionIndex) => {
    for (const line of section.lines) {
      const phrase = song.phrases[line.phraseId];
      if (!phrase) continue;
      flat.push({
        index: flat.length,
        sectionId: section.id,
        sectionTitle: section.title,
        sectionIndex,
        phrase,
        start: line.start,
        end: line.end,
      });
    }
  });
  return flat;
}

/** 某段落在摊平序列中的第一句序号（章节跳转目标）；段落为空时返回 null。 */
export function sectionStartIndex(
  flat: FlatLine[],
  sectionId: string,
): number | null {
  const found = flat.find((line) => line.sectionId === sectionId);
  return found ? found.index : null;
}

export function fmtTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
