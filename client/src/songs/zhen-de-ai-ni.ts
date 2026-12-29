// 《真的愛妳》Beyond (1989, 《Beyond IV》, 黃家駒作曲 · 小美填詞) — 粤语歌配置。
// 时间戳来自 LRCLIB 同步歌词（280 秒专辑版），已逐段试听核对与本地原唱音频
// （279.75 秒）对齐，并修正同步歌词中的两处笔误（暖透、始終、內疚）。
// 粤拼为标准 Jyutping，带声调数字；慢读为预生成的香港粤语音频（Edge TTS zh-HK，
// 语速 -10%），逐句打包在 assets/tts-zhen-de-ai-ni/。

import audioUrl from "../assets/zhen-de-ai-ni.mp3";
import a1Slow from "../assets/tts-zhen-de-ai-ni/a1.mp3";
import a2Slow from "../assets/tts-zhen-de-ai-ni/a2.mp3";
import a3Slow from "../assets/tts-zhen-de-ai-ni/a3.mp3";
import a4Slow from "../assets/tts-zhen-de-ai-ni/a4.mp3";
import a5Slow from "../assets/tts-zhen-de-ai-ni/a5.mp3";
import a6Slow from "../assets/tts-zhen-de-ai-ni/a6.mp3";
import b1Slow from "../assets/tts-zhen-de-ai-ni/b1.mp3";
import b2Slow from "../assets/tts-zhen-de-ai-ni/b2.mp3";
import c1Slow from "../assets/tts-zhen-de-ai-ni/c1.mp3";
import c2Slow from "../assets/tts-zhen-de-ai-ni/c2.mp3";
import c3Slow from "../assets/tts-zhen-de-ai-ni/c3.mp3";
import c4Slow from "../assets/tts-zhen-de-ai-ni/c4.mp3";
import c5Slow from "../assets/tts-zhen-de-ai-ni/c5.mp3";
import c6Slow from "../assets/tts-zhen-de-ai-ni/c6.mp3";
import d1Slow from "../assets/tts-zhen-de-ai-ni/d1.mp3";
import d2Slow from "../assets/tts-zhen-de-ai-ni/d2.mp3";
import d3Slow from "../assets/tts-zhen-de-ai-ni/d3.mp3";

import type { SongConfig, SongLine } from "./types";

const L = (phraseId: string, start: number, end: number): SongLine => ({
  phraseId,
  start,
  end,
});

export const zhenDeAiNi: SongConfig = {
  id: "zhen-de-ai-ni",
  title: "真的愛妳",
  titleRomanization: "zan1 dik1 oi3 nei5",
  artist: "Beyond",
  albumInfo: "1989《Beyond IV》· 黃家駒曲 · 小美詞",
  language: "cantonese",
  languageLabel: "粤语",
  romanizationLabel: "粤拼",
  slowMode: "tts",
  audioUrl,
  durationHint: 280,
  phrases: {
    a1: { id: "a1", text: "無法可修飾的一對手", romanization: "mou4 faat3 ho2 sau1 sik1 dik1 jat1 deoi3 sau2", slowAudioUrl: a1Slow },
    a2: { id: "a2", text: "帶出溫暖永遠在背後", romanization: "daai3 ceot1 wan1 nyun5 wing5 jyun5 zoi6 bui3 hau6", slowAudioUrl: a2Slow },
    a3: { id: "a3", text: "縱使囉嗦始終關注 不懂珍惜太內疚", romanization: "zung3 si2 lo1 so1 ci2 zung1 gwaan1 zyu3 bat1 dung2 zan1 sik1 taai3 noi6 gau3", slowAudioUrl: a3Slow },
    a4: { id: "a4", text: "沉醉於音階她不讚賞", romanization: "cam4 zeoi3 jyu1 jam1 gaai1 taa1 bat1 zaan3 soeng2", slowAudioUrl: a4Slow },
    a5: { id: "a5", text: "母親的愛卻永未退讓", romanization: "mou5 can1 dik1 oi3 koek3 wing5 mei6 teoi3 joeng6", slowAudioUrl: a5Slow },
    a6: { id: "a6", text: "決心衝開心中掙扎 親恩終可報答", romanization: "kyut3 sam1 cung1 hoi1 sam1 zung1 zang1 zaat3 can1 jan1 zung1 ho2 bou3 daap3", slowAudioUrl: a6Slow },
    b1: { id: "b1", text: "春風化雨暖透我的心", romanization: "ceon1 fung1 faa3 jyu5 nyun5 tau3 ngo5 dik1 sam1", slowAudioUrl: b1Slow },
    b2: { id: "b2", text: "一生眷顧無言地送贈", romanization: "jat1 sang1 gyun3 gu3 mou4 jin4 dei6 sung3 zang6", slowAudioUrl: b2Slow },
    c1: { id: "c1", text: "是妳多麼溫馨的目光", romanization: "si6 nei5 do1 mo1 wan1 hing1 dik1 muk6 gwong1", slowAudioUrl: c1Slow },
    c2: { id: "c2", text: "教我堅毅望著前路", romanization: "gaau3 ngo5 gin1 ngai6 mong6 zoek6 cin4 lou6", slowAudioUrl: c2Slow },
    c3: { id: "c3", text: "叮囑我跌倒不應放棄", romanization: "ding1 zuk1 ngo5 dit3 dou2 bat1 jing1 fong3 hei3", slowAudioUrl: c3Slow },
    c4: { id: "c4", text: "沒法解釋怎可報盡親恩", romanization: "mut6 faat3 gaai2 sik1 zam2 ho2 bou3 zeon6 can1 jan1", slowAudioUrl: c4Slow },
    c5: { id: "c5", text: "愛意寬大是無限", romanization: "oi3 ji3 fun1 daai6 si6 mou4 haan6", slowAudioUrl: c5Slow },
    c6: { id: "c6", text: "請准我說聲真的愛妳", romanization: "cing2 zeon2 ngo5 syut3 sing1 zan1 dik1 oi3 nei5", slowAudioUrl: c6Slow },
    d1: { id: "d1", text: "仍記起溫馨的一對手", romanization: "jing4 gei3 hei2 wan1 hing1 dik1 jat1 deoi3 sau2", slowAudioUrl: d1Slow },
    d2: { id: "d2", text: "始終給我照顧未變樣", romanization: "ci2 zung1 kap1 ngo5 ziu3 gu3 mei6 bin3 joeng6", slowAudioUrl: d2Slow },
    d3: { id: "d3", text: "理想今天終於等到 分享光輝盼做到", romanization: "lei5 soeng2 gam1 tin1 zung1 jyu1 dang2 dou3 fan1 hoeng2 gwong1 fai1 paan3 zou6 dou3", slowAudioUrl: d3Slow },
  },
  sections: [
    {
      id: "verse1",
      title: "主歌一",
      note: "前奏约 25 秒，人声从这里进",
      lines: [
        L("a1", 24.9, 28.7),
        L("a2", 28.7, 31.83),
        L("a3", 31.83, 37.4),
        L("a4", 37.4, 41.32),
        L("a5", 41.32, 44.33),
        L("a6", 44.33, 49.94),
      ],
    },
    {
      id: "pre1",
      title: "預副歌一",
      lines: [
        L("b1", 49.94, 53.34),
        L("b2", 53.34, 57.91),
      ],
    },
    {
      id: "chorus1",
      title: "副歌一",
      lines: [
        L("c1", 57.91, 61.56),
        L("c2", 61.56, 64.68),
        L("c3", 64.68, 70.26),
        L("c4", 70.26, 74.09),
        L("c5", 74.09, 77.28),
        L("c6", 77.28, 83.2),
      ],
    },
    {
      id: "verse2",
      title: "主歌二",
      lines: [
        L("a1", 95.65, 99.08),
        L("a2", 99.08, 102.14),
        L("a3", 102.14, 107.52),
        L("d1", 107.52, 111.42),
        L("d2", 111.42, 114.68),
        L("d3", 114.68, 120.67),
      ],
    },
    {
      id: "pre2",
      title: "預副歌二",
      lines: [
        L("b1", 120.67, 123.74),
        L("b2", 123.74, 128.46),
      ],
    },
    {
      id: "chorus2",
      title: "副歌二",
      note: "唱完有约 25 秒经典吉他 Solo 间奏",
      lines: [
        L("c1", 128.46, 131.46),
        L("c2", 131.46, 134.64),
        L("c3", 134.64, 140.5),
        L("c4", 140.5, 144.06),
        L("c5", 144.06, 147.21),
        L("c6", 147.21, 153.5),
      ],
    },
    {
      id: "pre3",
      title: "預副歌三",
      lines: [
        L("b1", 178.37, 181.43),
        L("b2", 181.43, 186.08),
      ],
    },
    {
      id: "chorus3",
      title: "副歌三 · 大合唱",
      note: "副歌连续两遍大合唱，全曲仅 17 句不重复歌词，非常容易上手",
      lines: [
        L("c1", 186.08, 189.21),
        L("c2", 189.21, 192.24),
        L("c3", 192.24, 197.52),
        L("c4", 197.52, 201.71),
        L("c5", 201.71, 204.66),
        L("c6", 204.66, 211.16),
        L("c1", 211.16, 214.15),
        L("c2", 214.15, 217.31),
        L("c3", 217.31, 223.07),
        L("c4", 223.07, 226.82),
        L("c5", 226.82, 229.99),
        L("c6", 229.99, 237.2),
      ],
    },
  ],
  guide: {
    title: "粤拼声调速览与本曲易错字",
    lines: [
      "1 高平 · 2 高升 · 3 中平 · 4 低降 · 5 低升 · 6 低平（例：真 zan1、的 dik1、愛 oi3、妳 nei5）。",
      "入声短促收尾（-p / -t / -k）：法 faat3、飾 sik1、惜 sik1、扎 zaat3、答 daap3、囑 zuk1、跌 dit3、給 kap1。",
      "闭唇音（-m 结尾）：心 sam1、沉 cam4、音 jam1、怎 zam2、今 gam1，唱到尾音要自然闭口。",
      "本曲易错字：暖 nyun5、請 cing2（唱歌读文读音，不读口语 ceng2）、毅 ngai6（带 ng- 鼻音）、眷 gyun3、始 ci2（始終 ci2 zung1）。",
    ],
  },
  footerNotes: [
    "歌词与时间轴按 1989《Beyond IV》专辑版整理（同步歌词来源 LRCLIB，已逐段试听核对），粤拼为标准 Jyutping；慢读为香港粤语合成语音（zh-HK）。原唱取自本地音频，仅供个人学习。",
  ],
};
