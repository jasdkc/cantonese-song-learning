// 《一生所愛》盧冠廷 · 莫文蔚 (1995, 《大話西遊之大聖娶親》插曲, 盧冠廷曲 · 唐書琛詞) — 粤语歌配置。
// 注：LRCLIB 多数条目为 320 秒加长间奏版，与本地 273.7 秒原声版间奏长度不同，
// 本配置全部 20 句时间戳均按本地原唱音频逐句实听校准，确保点击跳转与跟唱高亮精确。
// 主歌二穿插莫文蔚女声和声（消散的情緣 / 願來日再續 / 只願 / 為你 / 守候 / 期待），
// 歌词卡片聚焦卢冠廷主唱脉络，全曲仅 12 句不重复歌词。

import audioUrl from "../assets/yi-sheng-suo-ai.mp3";
import a1Slow from "../assets/tts-yi-sheng-suo-ai/a1.mp3";
import a2Slow from "../assets/tts-yi-sheng-suo-ai/a2.mp3";
import a3Slow from "../assets/tts-yi-sheng-suo-ai/a3.mp3";
import a4Slow from "../assets/tts-yi-sheng-suo-ai/a4.mp3";
import b1Slow from "../assets/tts-yi-sheng-suo-ai/b1.mp3";
import b2Slow from "../assets/tts-yi-sheng-suo-ai/b2.mp3";
import b3Slow from "../assets/tts-yi-sheng-suo-ai/b3.mp3";
import b4Slow from "../assets/tts-yi-sheng-suo-ai/b4.mp3";
import c1Slow from "../assets/tts-yi-sheng-suo-ai/c1.mp3";
import c2Slow from "../assets/tts-yi-sheng-suo-ai/c2.mp3";
import c3Slow from "../assets/tts-yi-sheng-suo-ai/c3.mp3";
import c4Slow from "../assets/tts-yi-sheng-suo-ai/c4.mp3";

import type { SongConfig, SongLine } from "./types";

const L = (phraseId: string, start: number, end: number): SongLine => ({
  phraseId,
  start,
  end,
});

export const yiShengSuoAi: SongConfig = {
  id: "yi-sheng-suo-ai",
  title: "一生所愛",
  titleRomanization: "jat1 sang1 so2 oi3",
  artist: "盧冠廷 · 莫文蔚",
  albumInfo: "1995《大話西遊》原聲 · 盧冠廷曲 · 唐書琛詞",
  language: "cantonese",
  languageLabel: "粤语",
  romanizationLabel: "粤拼",
  slowMode: "tts",
  audioUrl,
  durationHint: 274,
  phrases: {
    a1: { id: "a1", text: "從前現在過去了再不來", romanization: "cung4 cin4 jin6 zoi6 gwo3 heoi3 liu5 zoi3 bat1 loi4", slowAudioUrl: a1Slow },
    a2: { id: "a2", text: "紅紅落葉長埋塵土內", romanization: "hung4 hung4 lok6 jip6 coeng4 maai4 can4 tou2 noi6", slowAudioUrl: a2Slow },
    a3: { id: "a3", text: "開始終結總是沒變改", romanization: "hoi1 ci2 zung1 git3 zung2 si6 mut6 bin3 goi2", slowAudioUrl: a3Slow },
    a4: { id: "a4", text: "天邊的你飄泊白雲外", romanization: "tin1 bin1 dik1 nei5 piu1 bok6 baak6 wan4 ngoi6", slowAudioUrl: a4Slow },
    c1: { id: "c1", text: "苦海翻起愛恨", romanization: "fu2 hoi2 faan1 hei2 oi3 han6", slowAudioUrl: c1Slow },
    c2: { id: "c2", text: "在世間難逃避命運", romanization: "zoi6 sai3 gaan1 naan4 tou4 bei6 ming6 wan6", slowAudioUrl: c2Slow },
    c3: { id: "c3", text: "相親竟不可接近", romanization: "soeng1 can1 ging2 bat1 ho2 zip3 gan6", slowAudioUrl: c3Slow },
    c4: { id: "c4", text: "或我應該相信是緣分", romanization: "waak6 ngo5 jing1 goi1 soeng1 seon3 si6 jyun4 fan6", slowAudioUrl: c4Slow },
    b1: { id: "b1", text: "情人別後永遠再不來", romanization: "cing4 jan4 bit6 hau6 wing5 jyun5 zoi3 bat1 loi4", slowAudioUrl: b1Slow },
    b2: { id: "b2", text: "無言獨坐放眼塵世外", romanization: "mou4 jin4 duk6 zo6 fong3 ngaan5 can4 sai3 ngoi6", slowAudioUrl: b2Slow },
    b3: { id: "b3", text: "鮮花雖會凋謝 但會再開", romanization: "sin1 faa1 seoi1 wui5 diu1 ze6 daan6 wui5 zoi3 hoi1", slowAudioUrl: b3Slow },
    b4: { id: "b4", text: "一生所愛隱約 在白雲外", romanization: "jat1 sang1 so2 oi3 jan2 joek3 zoi6 baak6 wan4 ngoi6", slowAudioUrl: b4Slow },
  },
  sections: [
    {
      id: "verse1",
      title: "主歌一",
      note: "大漠风声与吉他前奏约 38 秒，人声从这里进",
      lines: [
        L("a1", 38.2, 45.8),
        L("a2", 47.5, 54.8),
        L("a3", 56.0, 64.2),
        L("a4", 65.2, 73.2),
      ],
    },
    {
      id: "chorus1",
      title: "副歌一",
      note: "唱完有约 38 秒间奏",
      lines: [
        L("c1", 75.2, 83.2),
        L("c2", 84.0, 92.6),
        L("c3", 93.5, 101.6),
        L("c4", 102.5, 110.8),
      ],
    },
    {
      id: "verse2",
      title: "主歌二 · 和聲對唱",
      note: "句尾穿插莫文蔚女声和声：消散的情緣 / 願來日再續 / 只願·為你 / 守候·期待",
      lines: [
        L("b1", 149.2, 158.0),
        L("b2", 158.5, 166.2),
        L("b3", 166.5, 174.8),
        L("b4", 175.5, 183.8),
      ],
    },
    {
      id: "chorus2",
      title: "副歌二",
      lines: [
        L("c1", 185.5, 193.6),
        L("c2", 194.5, 203.2),
        L("c3", 204.0, 212.2),
        L("c4", 213.0, 220.8),
      ],
    },
    {
      id: "outro",
      title: "尾段副歌",
      note: "全曲仅 12 句不重复歌词，慢板深情，非常适合初学者打基础",
      lines: [
        L("c1", 222.5, 230.6),
        L("c2", 231.5, 240.2),
        L("c3", 241.0, 249.2),
        L("c4", 250.0, 258.5),
      ],
    },
  ],
  guide: {
    title: "粤拼声调速览与本曲易错字",
    lines: [
      "1 高平 · 2 高升 · 3 中平 · 4 低降 · 5 低升 · 6 低平（例：一 jat1、生 sang1、所 so2、愛 oi3）。",
      "全曲节奏舒缓，最适合体会入声短促收尾：落 lok6、葉 jip6、結 git3、沒 mut6、泊 bok6、白 baak6、接 zip3、或 waak6、別 bit6、獨 duk6、約 joek3。",
      "本曲易错读音：飄泊 piu1 bok6（泊读 bok6）、緣分 jyun4 fan6（分读 6 声不读 fan1）、外 ngoi6 与 眼 ngaan5 都带 ng- 声母。",
      "注意字义分辨：長埋 coeng4 maai4（长久掩埋，長读 coeng4）；白雲外原唱直接唱作「天邊的你飄泊白雲外」。",
    ],
  },
  footerNotes: [
    "歌词按 1995《大話西遊》粤语原声版整理，全部时间轴均按本地 4:33 原唱音频逐句实听对齐，粤拼为标准 Jyutping；慢读为香港粤语合成语音（zh-HK）。原唱取自本地音频，仅供个人学习。",
  ],
};
