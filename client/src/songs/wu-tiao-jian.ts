// 《無條件》陳奕迅 (2015, 《準備中》, Eric Kwok 曲 · 袁兩半詞) — 粤语歌配置。
// 时间戳来自 LRCLIB 同步歌词（229 秒专辑版），经波形人声能量分析与多段实听核对，
// 本地 24bit/96kHz 母带转码音频（228.88 秒）人声进入点比 LRCLIB 整体晚 0.8 秒，
// 故加 TIME_OFFSET = +0.8，并修正副歌二第 3 句原始 LRC 的时间戳笔误（3:06.85 → 3:11.35）。
// 粤拼为标准 Jyutping，带声调数字；慢读为预生成的香港粤语音频（Edge TTS zh-HK，
// 语速 -10%），逐句打包在 assets/tts-wu-tiao-jian/。

import audioUrl from "../assets/wu-tiao-jian.mp3";
import a1Slow from "../assets/tts-wu-tiao-jian/a1.mp3";
import a2Slow from "../assets/tts-wu-tiao-jian/a2.mp3";
import a3Slow from "../assets/tts-wu-tiao-jian/a3.mp3";
import a4Slow from "../assets/tts-wu-tiao-jian/a4.mp3";
import a5Slow from "../assets/tts-wu-tiao-jian/a5.mp3";
import a6Slow from "../assets/tts-wu-tiao-jian/a6.mp3";
import a7Slow from "../assets/tts-wu-tiao-jian/a7.mp3";
import b1Slow from "../assets/tts-wu-tiao-jian/b1.mp3";
import b2Slow from "../assets/tts-wu-tiao-jian/b2.mp3";
import b3Slow from "../assets/tts-wu-tiao-jian/b3.mp3";
import b4Slow from "../assets/tts-wu-tiao-jian/b4.mp3";
import b5Slow from "../assets/tts-wu-tiao-jian/b5.mp3";
import b6Slow from "../assets/tts-wu-tiao-jian/b6.mp3";
import b7Slow from "../assets/tts-wu-tiao-jian/b7.mp3";
import c1Slow from "../assets/tts-wu-tiao-jian/c1.mp3";
import c2Slow from "../assets/tts-wu-tiao-jian/c2.mp3";
import c3Slow from "../assets/tts-wu-tiao-jian/c3.mp3";
import c4Slow from "../assets/tts-wu-tiao-jian/c4.mp3";
import c5Slow from "../assets/tts-wu-tiao-jian/c5.mp3";
import d1Slow from "../assets/tts-wu-tiao-jian/d1.mp3";
import d2Slow from "../assets/tts-wu-tiao-jian/d2.mp3";
import d3Slow from "../assets/tts-wu-tiao-jian/d3.mp3";
import d4Slow from "../assets/tts-wu-tiao-jian/d4.mp3";
import d5Slow from "../assets/tts-wu-tiao-jian/d5.mp3";
import d6Slow from "../assets/tts-wu-tiao-jian/d6.mp3";
import d7Slow from "../assets/tts-wu-tiao-jian/d7.mp3";
import e1Slow from "../assets/tts-wu-tiao-jian/e1.mp3";
import e2Slow from "../assets/tts-wu-tiao-jian/e2.mp3";
import e3Slow from "../assets/tts-wu-tiao-jian/e3.mp3";
import e4Slow from "../assets/tts-wu-tiao-jian/e4.mp3";
import e5Slow from "../assets/tts-wu-tiao-jian/e5.mp3";
import e6Slow from "../assets/tts-wu-tiao-jian/e6.mp3";
import e7Slow from "../assets/tts-wu-tiao-jian/e7.mp3";

import type { SongConfig, SongLine } from "./types";

/** 相对 LRCLIB 原始时间戳的整体校准偏移（秒，正数=推后）。 */
const TIME_OFFSET = 0.8;

const L = (phraseId: string, start: number, end: number): SongLine => ({
  phraseId,
  start: Math.max(0, start + TIME_OFFSET),
  end: end + TIME_OFFSET,
});

export const wuTiaoJian: SongConfig = {
  id: "wu-tiao-jian",
  title: "無條件",
  titleRomanization: "mou4 tiu4 gin2",
  artist: "陳奕迅",
  albumInfo: "2015《準備中》· Eric Kwok 曲 · 袁兩半詞",
  language: "cantonese",
  languageLabel: "粤语",
  romanizationLabel: "粤拼",
  slowMode: "tts",
  audioUrl,
  durationHint: 229,
  phrases: {
    a1: { id: "a1", text: "你何以始終不說話", romanization: "nei5 ho4 ji5 ci2 zung1 bat1 syut3 waa6", slowAudioUrl: a1Slow },
    a2: { id: "a2", text: "儘管講出不快吧", romanization: "zeon2 gun2 gong2 ceot1 bat1 faai3 baa6", slowAudioUrl: a2Slow },
    a3: { id: "a3", text: "事與冀盼有落差", romanization: "si6 jyu5 kei3 paan3 jau5 lok6 caa1", slowAudioUrl: a3Slow },
    a4: { id: "a4", text: "請不必驚怕", romanization: "cing2 bat1 bit1 geng1 paa3", slowAudioUrl: a4Slow },
    a5: { id: "a5", text: "我仍然會冷靜聆聽", romanization: "ngo5 jing4 jin4 wui5 laang5 zing6 ling4 ting1", slowAudioUrl: a5Slow },
    a6: { id: "a6", text: "仍然緊守於身邊", romanization: "jing4 jin4 gan2 sau2 jyu1 san1 bin1", slowAudioUrl: a6Slow },
    a7: { id: "a7", text: "與你進退也共鳴", romanization: "jyu5 nei5 zeon3 teoi3 jaa5 gung6 ming4", slowAudioUrl: a7Slow },
    b1: { id: "b1", text: "時日會蔓延再蔓延", romanization: "si4 jat6 wui5 maan6 jin4 zoi3 maan6 jin4", slowAudioUrl: b1Slow },
    b2: { id: "b2", text: "某些不可改變的改變", romanization: "mau5 se1 bat1 ho2 goi2 bin3 dik1 goi2 bin3", slowAudioUrl: b2Slow },
    b3: { id: "b3", text: "與一些不要發現的發現", romanization: "jyu5 jat1 se1 bat1 jiu3 faat3 jin6 dik1 faat3 jin6", slowAudioUrl: b3Slow },
    b4: { id: "b4", text: "就這麼放大了缺點", romanization: "zau6 ze2 mo1 fong3 daai6 liu5 kyut3 dim2", slowAudioUrl: b4Slow },
    b5: { id: "b5", text: "來讓我問誰可決定", romanization: "loi4 joeng6 ngo5 man6 seoi4 ho2 kyut3 ding6", slowAudioUrl: b5Slow },
    b6: { id: "b6", text: "那些東西叫作完美至善", romanization: "naa5 se1 dung1 sai1 giu3 zok3 jyun4 mei5 zi3 sin6", slowAudioUrl: b6Slow },
    b7: { id: "b7", text: "我只懂得 愛你在每天", romanization: "ngo5 zi2 dung2 dak1 oi3 nei5 zoi6 mui5 tin1", slowAudioUrl: b7Slow },
    c1: { id: "c1", text: "當潮流愛新鮮 當旁人愛標籤", romanization: "dong1 ciu4 lau4 oi3 san1 sin1 dong1 pong4 jan4 oi3 biu1 cim1", slowAudioUrl: c1Slow },
    c2: { id: "c2", text: "幸得伴著你我 是窩心的自然", romanization: "hang6 dak1 bun6 zoek6 nei5 ngo5 si6 wo1 sam1 dik1 zi6 jin4", slowAudioUrl: c2Slow },
    c3: { id: "c3", text: "當閒言再尖酸 給他妒忌多點", romanization: "dong1 haan4 jin4 zoi3 zim1 syun1 kap1 taa1 dou3 gei6 do1 dim2", slowAudioUrl: c3Slow },
    c4: { id: "c4", text: "因世上的至愛 是不計較條件", romanization: "jan1 sai3 soeng6 dik1 zi3 oi3 si6 bat1 gai3 gaau3 tiu4 gin2", slowAudioUrl: c4Slow },
    c5: { id: "c5", text: "誰又可清楚看見", romanization: "seoi4 jau6 ho2 cing1 co2 hon3 gin3", slowAudioUrl: c5Slow },
    d1: { id: "d1", text: "你難免總有些缺憾", romanization: "nei5 naan4 min5 zung2 jau5 se1 kyut3 ham6", slowAudioUrl: d1Slow },
    d2: { id: "d2", text: "若果不甘心去問", romanization: "joek6 gwo2 bat1 gam1 sam1 heoi3 man6", slowAudioUrl: d2Slow },
    d3: { id: "d3", text: "問到最尾叫內心", romanization: "man6 dou3 zeoi3 mei5 giu3 noi6 sam1", slowAudioUrl: d3Slow },
    d4: { id: "d4", text: "也長出裂痕", romanization: "jaa5 zoeng2 ceot1 lit6 han4", slowAudioUrl: d4Slow },
    d5: { id: "d5", text: "笑何妨與你又重溫", romanization: "siu3 ho4 fong4 jyu5 nei5 jau6 cung4 wan1", slowAudioUrl: d5Slow },
    d6: { id: "d6", text: "仍然我說我慶幸", romanization: "jing4 jin4 ngo5 syut3 ngo5 hing3 hang6", slowAudioUrl: d6Slow },
    d7: { id: "d7", text: "你永遠勝過別人", romanization: "nei5 wing5 jyun5 sing3 gwo3 bit6 jan4", slowAudioUrl: d7Slow },
    e1: { id: "e1", text: "期待你沒完愛沒完", romanization: "kei4 doi6 nei5 mut6 jyun4 oi3 mut6 jyun4", slowAudioUrl: e1Slow },
    e2: { id: "e2", text: "放開不必打算的打算", romanization: "fong3 hoi1 bat1 bit1 daa2 syun3 dik1 daa2 syun3", slowAudioUrl: e2Slow },
    e3: { id: "e3", text: "作一些可以約定的約定", romanization: "zok3 jat1 se1 ho2 ji5 joek3 ding6 dik1 joek3 ding6", slowAudioUrl: e3Slow },
    e4: { id: "e4", text: "就抱緊以後每一天", romanization: "zau6 pou5 gan2 ji5 hau6 mui5 jat1 tin1", slowAudioUrl: e4Slow },
    e5: { id: "e5", text: "其實你定然都發現", romanization: "kei4 sat6 nei5 ding6 jin4 dou1 faat3 jin6", slowAudioUrl: e5Slow },
    e6: { id: "e6", text: "我有很多未達完美事情", romanization: "ngo5 jau5 han2 do1 mei6 daat6 jyun4 mei5 si6 cing4", slowAudioUrl: e6Slow },
    e7: { id: "e7", text: "我只懂得 再努力每天", romanization: "ngo5 zi2 dung2 dak1 zoi3 nou5 lik6 mui5 tin1", slowAudioUrl: e7Slow },
  },
  sections: [
    {
      id: "verse1",
      title: "主歌一",
      note: "钢琴前奏约 16 秒，人声从这里进",
      lines: [
        L("a1", 15.4, 21.4),
        L("a2", 21.4, 24.91),
        L("a3", 24.91, 27.9),
        L("a4", 27.9, 30.15),
        L("a5", 30.15, 36.15),
        L("a6", 36.15, 39.65),
        L("a7", 39.65, 43.9),
      ],
    },
    {
      id: "pre1",
      title: "預副歌一",
      lines: [
        L("b1", 43.9, 48.15),
        L("b2", 48.15, 51.9),
        L("b3", 51.9, 55.4),
        L("b4", 55.4, 58.9),
        L("b5", 58.9, 62.9),
        L("b6", 62.9, 66.4),
        L("b7", 66.4, 73.15),
      ],
    },
    {
      id: "chorus1",
      title: "副歌一",
      lines: [
        L("c1", 73.15, 80.55),
        L("c2", 80.55, 88.05),
        L("c3", 88.05, 95.05),
        L("c4", 95.05, 102.55),
        L("c5", 102.55, 108.5),
      ],
    },
    {
      id: "verse2",
      title: "主歌二",
      lines: [
        L("d1", 118.8, 124.8),
        L("d2", 124.8, 128.56),
        L("d3", 128.56, 131.2),
        L("d4", 131.2, 133.45),
        L("d5", 133.45, 139.45),
        L("d6", 139.45, 143.2),
        L("d7", 143.2, 147.45),
      ],
    },
    {
      id: "pre2",
      title: "預副歌二",
      lines: [
        L("e1", 147.45, 151.7),
        L("e2", 151.7, 155.2),
        L("e3", 155.2, 158.7),
        L("e4", 158.7, 162.61),
        L("e5", 162.61, 166.1),
        L("e6", 166.1, 169.86),
        L("e7", 169.86, 176.6),
      ],
    },
    {
      id: "chorus2",
      title: "副歌二 · 尾段",
      lines: [
        L("c1", 176.6, 183.85),
        L("c2", 183.85, 191.35),
        L("c3", 191.35, 198.6),
        L("c4", 198.6, 206.1),
        L("c5", 206.1, 213.8),
      ],
    },
  ],
  guide: {
    title: "粤拼声调速览与本曲易错字",
    lines: [
      "1 高平 · 2 高升 · 3 中平 · 4 低降 · 5 低升 · 6 低平（歌名「無條件」香港惯读 mou4 tiu4 gin2，件字变读第 2 声）。",
      "这首咬字极清晰、语速适中，非常适合精听模仿陈奕迅的粤语语感与气声。",
      "本曲易错读音：長出 zoeng2 ceot1（生长读 zoeng2 不读 coeng4）、重溫 cung4 wan1（重复读 cung4）、最尾 zeoi3 mei5（尾读 5 声）、窩心 wo1 sam1（港语意为暖心/贴心）。",
      "入声短促收尾：說 syut3、落 lok6、缺 kyut3、決 kyut3、作 zok3、裂 lit6、約 joek3、達 daat6。",
    ],
  },
  footerNotes: [
    "歌词与时间轴按 2015《準備中》专辑版整理（同步歌词来源 LRCLIB，整体校准 +0.8 秒并修正副歌二单句偏移），粤拼为标准 Jyutping；慢读为香港粤语合成语音（zh-HK）。原唱取自本地音频，仅供个人学习。",
  ],
};
