// 《月半小夜曲》李克勤 (1987, 《命運符號》, 河合奈保子曲 · 向雪懷詞) — 粤语歌配置。
// 时间戳来自 LRCLIB 同步歌词（293 秒专辑版），已逐段试听核对与本地原唱音频
// （293.20 秒）对齐，并修正主歌二首句时间戳（2:19.42 → 2:21.40）。
// 粤拼为标准 Jyutping，带声调数字；慢读为预生成的香港粤语音频（Edge TTS zh-HK，
// 语速 -10%），逐句打包在 assets/tts-yue-ban-xiao-ye-qu/。

import audioUrl from "../assets/yue-ban-xiao-ye-qu.mp3";
import a1Slow from "../assets/tts-yue-ban-xiao-ye-qu/a1.mp3";
import a2Slow from "../assets/tts-yue-ban-xiao-ye-qu/a2.mp3";
import a3Slow from "../assets/tts-yue-ban-xiao-ye-qu/a3.mp3";
import a4Slow from "../assets/tts-yue-ban-xiao-ye-qu/a4.mp3";
import a5Slow from "../assets/tts-yue-ban-xiao-ye-qu/a5.mp3";
import a6Slow from "../assets/tts-yue-ban-xiao-ye-qu/a6.mp3";
import a7Slow from "../assets/tts-yue-ban-xiao-ye-qu/a7.mp3";
import a8Slow from "../assets/tts-yue-ban-xiao-ye-qu/a8.mp3";
import b1Slow from "../assets/tts-yue-ban-xiao-ye-qu/b1.mp3";
import b2Slow from "../assets/tts-yue-ban-xiao-ye-qu/b2.mp3";
import c1Slow from "../assets/tts-yue-ban-xiao-ye-qu/c1.mp3";
import c2Slow from "../assets/tts-yue-ban-xiao-ye-qu/c2.mp3";
import c3Slow from "../assets/tts-yue-ban-xiao-ye-qu/c3.mp3";
import c4Slow from "../assets/tts-yue-ban-xiao-ye-qu/c4.mp3";

import type { SongConfig, SongLine } from "./types";

const L = (phraseId: string, start: number, end: number): SongLine => ({
  phraseId,
  start,
  end,
});

export const yueBanXiaoYeQu: SongConfig = {
  id: "yue-ban-xiao-ye-qu",
  title: "月半小夜曲",
  titleRomanization: "jyut6 bun3 siu2 je6 kuk1",
  artist: "李克勤",
  albumInfo: "1987《命運符號》· 河合奈保子曲 · 向雪懷詞",
  language: "cantonese",
  languageLabel: "粤语",
  romanizationLabel: "粤拼",
  slowMode: "tts",
  audioUrl,
  durationHint: 293,
  phrases: {
    a1: { id: "a1", text: "仍然倚在失眠夜 望天邊星宿", romanization: "jing4 jin4 ji2 zoi6 sat1 min4 je6 mong6 tin1 bin1 sing1 sau3", slowAudioUrl: a1Slow },
    a2: { id: "a2", text: "仍然聽見小提琴 如泣似訴再挑逗", romanization: "jing4 jin4 teng1 gin3 siu2 tai4 kam4 jyu4 jap1 ci5 sou3 zoi3 tiu1 dau6", slowAudioUrl: a2Slow },
    a3: { id: "a3", text: "為何只剩一彎月 留在我的天空", romanization: "wai4 ho4 zi2 sing6 jat1 waan1 jyut6 lau4 zoi6 ngo5 dik1 tin1 hung1", slowAudioUrl: a3Slow },
    a4: { id: "a4", text: "這晚以後音訊隔絕", romanization: "ze2 maan5 ji5 hau6 jam1 seon3 gaak3 zyut6", slowAudioUrl: a4Slow },
    a5: { id: "a5", text: "人如天上的明月 是不可擁有", romanization: "jan4 jyu4 tin1 soeng6 dik1 ming4 jyut6 si6 bat1 ho2 jung2 jau5", slowAudioUrl: a5Slow },
    a6: { id: "a6", text: "情如曲過只遺留 無可挽救再分別", romanization: "cing4 jyu4 kuk1 gwo3 zi2 wai4 lau4 mou4 ho2 waan5 gau3 zoi3 fan1 bit6", slowAudioUrl: a6Slow },
    a7: { id: "a7", text: "為何只是失望 填密我的空虛", romanization: "wai4 ho4 zi2 si6 sat1 mong6 tin4 mat6 ngo5 dik1 hung1 heoi1", slowAudioUrl: a7Slow },
    a8: { id: "a8", text: "這晚夜沒有吻別", romanization: "ze2 maan5 je6 mut6 jau5 man5 bit6", slowAudioUrl: a8Slow },
    b1: { id: "b1", text: "仍在說永久 想不到是藉口", romanization: "jing4 zoi6 syut3 wing5 gau2 soeng2 bat1 dou3 si6 ze3 hau2", slowAudioUrl: b1Slow },
    b2: { id: "b2", text: "從未意會要分手", romanization: "cung4 mei6 ji3 wui6 jiu3 fan1 sau2", slowAudioUrl: b2Slow },
    c1: { id: "c1", text: "但我的心每分每刻 仍然被她佔有", romanization: "daan6 ngo5 dik1 sam1 mui5 fan1 mui5 hak1 jing4 jin4 bei6 taa1 zim3 jau5", slowAudioUrl: c1Slow },
    c2: { id: "c2", text: "她似這月兒 仍然是不開口", romanization: "taa1 ci5 ze2 jyut6 ji4 jing4 jin4 si6 bat1 hoi1 hau2", slowAudioUrl: c2Slow },
    c3: { id: "c3", text: "提琴獨奏獨奏著 明月半倚深秋", romanization: "tai4 kam4 duk6 zau3 duk6 zau3 zoek6 ming4 jyut6 bun3 ji2 sam1 cau1", slowAudioUrl: c3Slow },
    c4: { id: "c4", text: "我的牽掛我的渴望 直至以後", romanization: "ngo5 dik1 hin1 gwaa3 ngo5 dik1 hot3 mong6 zik6 zi3 ji5 hau6", slowAudioUrl: c4Slow },
  },
  sections: [
    {
      id: "verse1",
      title: "主歌一",
      note: "经典小提琴前奏约 25 秒，人声从这里进",
      lines: [
        L("a1", 24.86, 31.39),
        L("a2", 31.39, 36.57),
        L("a3", 36.57, 43.09),
        L("a4", 43.09, 48.64),
        L("a5", 48.64, 54.7),
        L("a6", 54.7, 60.51),
        L("a7", 60.51, 67.19),
        L("a8", 67.19, 72.41),
      ],
    },
    {
      id: "pre1",
      title: "預副歌一",
      lines: [
        L("b1", 72.41, 78.53),
        L("b2", 78.53, 87.3),
      ],
    },
    {
      id: "chorus1",
      title: "副歌一",
      note: "唱完有约 28 秒小提琴间奏",
      lines: [
        L("c1", 87.3, 94.33),
        L("c2", 94.33, 99.35),
        L("c3", 99.35, 105.7),
        L("c4", 105.7, 113.43),
      ],
    },
    {
      id: "verse2",
      title: "主歌二",
      note: "整段与主歌一完全相同，全曲仅 14 句不重复歌词",
      lines: [
        L("a1", 141.4, 147.42),
        L("a2", 147.42, 153.16),
        L("a3", 153.16, 159.92),
        L("a4", 159.92, 165.16),
        L("a5", 165.16, 171.1),
        L("a6", 171.1, 177.09),
        L("a7", 177.09, 183.95),
        L("a8", 183.95, 189.18),
      ],
    },
    {
      id: "pre2",
      title: "預副歌二",
      lines: [
        L("b1", 189.18, 195.49),
        L("b2", 195.49, 204.25),
      ],
    },
    {
      id: "chorus2",
      title: "副歌二",
      lines: [
        L("c1", 204.25, 211.24),
        L("c2", 211.24, 216.14),
        L("c3", 216.14, 222.54),
        L("c4", 222.54, 228.04),
      ],
    },
    {
      id: "outro",
      title: "尾段副歌",
      note: "情感推至最高点，再唱一遍预副歌与副歌",
      lines: [
        L("b1", 228.04, 234.08),
        L("b2", 234.08, 243.04),
        L("c1", 243.04, 250.21),
        L("c2", 250.21, 254.97),
        L("c3", 254.97, 261.12),
        L("c4", 261.12, 269.5),
      ],
    },
  ],
  guide: {
    title: "粤拼声调速览与本曲易错字",
    lines: [
      "1 高平 · 2 高升 · 3 中平 · 4 低降 · 5 低升 · 6 低平（例：月 jyut6、半 bun3、小 siu2、夜 je6、曲 kuk1）。",
      "全曲高频入声字（-p / -t / -k 短促收尾）：失 sat1、泣 jap1、隔 gaak3、絕 zyut6、曲 kuk1、別 bit6、密 mat6、刻 hak1、獨 duk6、渴 hot3、直 zik6。",
      "本曲必纠易错读音：星宿 sing1 sau3（宿读 sau3 不读 suk1）、藉口 ze3 hau2（藉读 ze3 不读 zik6）、為何 wai4 ho4（為表疑问读阳平 4 声）。",
      "文雅字词发音：倚 ji2、牽掛 hin1 gwaa3、音訊 jam1 seon3、遺留 wai4 lau4、佔有 zim3 jau5。",
    ],
  },
  footerNotes: [
    "歌词与时间轴按 1987 专辑版整理（同步歌词来源 LRCLIB，并按本地音频实测微调主歌二首句），粤拼为标准 Jyutping；慢读为香港粤语合成语音（zh-HK）。原唱取自本地音频，仅供个人学习。",
  ],
};
