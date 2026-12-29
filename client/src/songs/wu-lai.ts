// 《無賴》鄭中基 (2005, 《Before After》, 李峻一詞曲) — 粤语歌配置。
// 时间戳来自 LRCLIB 同步歌词（244 秒专辑版），结合波形人声能量与多段实听核对，
// 整体推后 +0.35 秒（TIME_OFFSET）对齐本地音频（244.11 秒）。
// 粤拼为标准 Jyutping，带声调数字；慢读为预生成的香港粤语音频（Edge TTS zh-HK，
// 语速 -10%），逐句打包在 assets/tts-wu-lai/。

import audioUrl from "../assets/wu-lai.mp3";
import a1Slow from "../assets/tts-wu-lai/a1.mp3";
import a2Slow from "../assets/tts-wu-lai/a2.mp3";
import a3Slow from "../assets/tts-wu-lai/a3.mp3";
import a4Slow from "../assets/tts-wu-lai/a4.mp3";
import a5Slow from "../assets/tts-wu-lai/a5.mp3";
import a6Slow from "../assets/tts-wu-lai/a6.mp3";
import a7Slow from "../assets/tts-wu-lai/a7.mp3";
import a8Slow from "../assets/tts-wu-lai/a8.mp3";
import b1Slow from "../assets/tts-wu-lai/b1.mp3";
import b2Slow from "../assets/tts-wu-lai/b2.mp3";
import b3Slow from "../assets/tts-wu-lai/b3.mp3";
import b4Slow from "../assets/tts-wu-lai/b4.mp3";
import c1Slow from "../assets/tts-wu-lai/c1.mp3";
import c2Slow from "../assets/tts-wu-lai/c2.mp3";
import c3Slow from "../assets/tts-wu-lai/c3.mp3";
import c4Slow from "../assets/tts-wu-lai/c4.mp3";
import c5Slow from "../assets/tts-wu-lai/c5.mp3";
import c6Slow from "../assets/tts-wu-lai/c6.mp3";
import c7Slow from "../assets/tts-wu-lai/c7.mp3";
import c8Slow from "../assets/tts-wu-lai/c8.mp3";
import d1Slow from "../assets/tts-wu-lai/d1.mp3";
import d2Slow from "../assets/tts-wu-lai/d2.mp3";
import d3Slow from "../assets/tts-wu-lai/d3.mp3";
import d4Slow from "../assets/tts-wu-lai/d4.mp3";
import d5Slow from "../assets/tts-wu-lai/d5.mp3";
import e1Slow from "../assets/tts-wu-lai/e1.mp3";
import e2Slow from "../assets/tts-wu-lai/e2.mp3";
import e3Slow from "../assets/tts-wu-lai/e3.mp3";
import e4Slow from "../assets/tts-wu-lai/e4.mp3";

import type { SongConfig, SongLine } from "./types";

/** 相对 LRCLIB 原始时间戳的整体校准偏移（秒）。 */
const TIME_OFFSET = 0.35;

const L = (phraseId: string, start: number, end: number): SongLine => ({
  phraseId,
  start: Math.max(0, start + TIME_OFFSET),
  end: end + TIME_OFFSET,
});

export const wuLai: SongConfig = {
  id: "wu-lai",
  title: "無賴",
  titleRomanization: "mou4 laai6",
  artist: "鄭中基",
  albumInfo: "2005《Before After》· 李峻一詞曲",
  language: "cantonese",
  languageLabel: "粤语",
  romanizationLabel: "粤拼",
  slowMode: "tts",
  audioUrl,
  durationHint: 244,
  phrases: {
    a1: { id: "a1", text: "我間中飲醉酒 很喜歡自由", romanization: "ngo5 gaan3 zung1 jam2 zeoi3 zau2 han2 hei2 fun1 zi6 jau4", slowAudioUrl: a1Slow },
    a2: { id: "a2", text: "常犯錯愛說謊 但總會內疚", romanization: "soeng4 faan6 co3 oi3 syut3 fong1 daan6 zung2 wui5 noi6 gau3", slowAudioUrl: a2Slow },
    a3: { id: "a3", text: "遇過很多的損友 學到貪新厭舊", romanization: "jyu6 gwo3 han2 do1 dik1 syun2 jau5 hok6 dou3 taam1 san1 jim3 gau6", slowAudioUrl: a3Slow },
    a4: { id: "a4", text: "亦欠過很多女人", romanization: "jik6 him3 gwo3 han2 do1 neoi5 jan4", slowAudioUrl: a4Slow },
    a5: { id: "a5", text: "怕結婚只會守 三分鐘諾言", romanization: "paa3 git3 fan1 zi2 wui5 sau2 saam1 fan1 zung1 nok6 jin4", slowAudioUrl: a5Slow },
    a6: { id: "a6", text: "曾話過要戒煙 但講了就算", romanization: "cang4 waa6 gwo3 jiu3 gaai3 jin1 daan6 gong2 liu5 zau6 syun3", slowAudioUrl: a6Slow },
    a7: { id: "a7", text: "夢與想丟低很遠 但對返工厭倦", romanization: "mung6 jyu5 soeng2 diu1 dai1 han2 jyun5 daan6 deoi3 faan1 gung1 jim3 gyun6", slowAudioUrl: a7Slow },
    a8: { id: "a8", text: "自小不會打算", romanization: "zi6 siu2 bat1 wui5 daa2 syun3", slowAudioUrl: a8Slow },
    b1: { id: "b1", text: "但是仍唯獨你愛我這廢人", romanization: "daan6 si6 jing4 wai4 duk6 nei5 oi3 ngo5 ze2 fai3 jan4", slowAudioUrl: b1Slow },
    b2: { id: "b2", text: "出錯你都肯去忍", romanization: "ceot1 co3 nei5 dou1 hang2 heoi3 jan2", slowAudioUrl: b2Slow },
    b3: { id: "b3", text: "然而誰亦早知不會合襯", romanization: "jin4 ji4 seoi4 jik6 zou2 zi1 bat1 wui5 hap6 can3", slowAudioUrl: b3Slow },
    b4: { id: "b4", text: "偏偏你願意等", romanization: "pin1 pin1 nei5 jyun6 ji3 dang2", slowAudioUrl: b4Slow },
    c1: { id: "c1", text: "為何還喜歡我 我這種無賴", romanization: "wai4 ho4 waan4 hei2 fun1 ngo5 ngo5 ze2 zung2 mou4 laai6", slowAudioUrl: c1Slow },
    c2: { id: "c2", text: "是話你蠢還是很偉大", romanization: "si6 waa6 nei5 ceon2 waan4 si6 han2 wai5 daai6", slowAudioUrl: c2Slow },
    c3: { id: "c3", text: "在座每位都將我踩 口碑有多壞", romanization: "zoi6 zo6 mui5 wai2 dou1 zoeng1 ngo5 caai2 hau2 bei1 jau5 do1 waai6", slowAudioUrl: c3Slow },
    c4: { id: "c4", text: "但你亦永遠不見怪", romanization: "daan6 nei5 jik6 wing5 jyun5 bat1 gin3 gwaai3", slowAudioUrl: c4Slow },
    c5: { id: "c5", text: "何必跟我 我這種無賴", romanization: "ho4 bit1 gan1 ngo5 ngo5 ze2 zung2 mou4 laai6", slowAudioUrl: c5Slow },
    c6: { id: "c6", text: "活大半生還是很失敗", romanization: "wut6 daai6 bun3 sang1 waan4 si6 han2 sat1 baai6", slowAudioUrl: c6Slow },
    c7: { id: "c7", text: "但是你死都不變心 跟我笑著捱", romanization: "daan6 si6 nei5 sei2 dou1 bat1 bin3 sam1 gan1 ngo5 siu3 zoek6 ngaai4", slowAudioUrl: c7Slow },
    c8: { id: "c8", text: "就算壞 我也不忍心 偷偷作怪", romanization: "zau6 syun3 waai6 ngo5 jaa5 bat1 jan2 sam1 tau1 tau1 zok3 gwaai3", slowAudioUrl: c8Slow },
    d1: { id: "d1", text: "沒有根的野草 飄忽的命途", romanization: "mut6 jau5 gan1 dik1 je5 cou2 piu1 fat1 dik1 ming6 tou4", slowAudioUrl: d1Slow },
    d2: { id: "d2", text: "誰像你當我寶 什麼也做到", romanization: "seoi4 zoeng6 nei5 dong3 ngo5 bou2 sam6 mo1 jaa5 zou6 dou3", slowAudioUrl: d2Slow },
    d3: { id: "d3", text: "舊愛數足一匹布 在這刻寫句號", romanization: "gau6 oi3 sou2 zuk1 jat1 pat1 bou3 zoi6 ze2 hak1 se2 geoi3 hou6", slowAudioUrl: d3Slow },
    d4: { id: "d4", text: "只想跟你終老", romanization: "zi2 soeng2 gan1 nei5 zung1 lou5", slowAudioUrl: d4Slow },
    d5: { id: "d5", text: "在地球唯獨你愛我這廢人", romanization: "zoi6 dei6 kau4 wai4 duk6 nei5 oi3 ngo5 ze2 fai3 jan4", slowAudioUrl: d5Slow },
    e1: { id: "e1", text: "就算壞 我也不忍心", romanization: "zau6 syun3 waai6 ngo5 jaa5 bat1 jan2 sam1", slowAudioUrl: e1Slow },
    e2: { id: "e2", text: "還喜歡我 我這種無賴", romanization: "waan4 hei2 fun1 ngo5 ngo5 ze2 zung2 mou4 laai6", slowAudioUrl: e2Slow },
    e3: { id: "e3", text: "但是你死都不變心 跟我拼命捱", romanization: "daan6 si6 nei5 sei2 dou1 bat1 bin3 sam1 gan1 ngo5 ping3 ming6 ngaai4", slowAudioUrl: e3Slow },
    e4: { id: "e4", text: "換轉別個 也不忍心 偷偷作怪", romanization: "wun6 zyun2 bit6 go3 jaa5 bat1 jan2 sam1 tau1 tau1 zok3 gwaai3", slowAudioUrl: e4Slow },
  },
  sections: [
    {
      id: "verse1",
      title: "主歌一",
      note: "钢琴前奏约 16 秒，人声从这里进",
      lines: [
        L("a1", 15.5, 19.94),
        L("a2", 19.94, 24.16),
        L("a3", 24.16, 29.12),
        L("a4", 29.12, 32.86),
        L("a5", 32.86, 37.58),
        L("a6", 37.58, 41.56),
        L("a7", 41.56, 46.35),
        L("a8", 46.35, 50.73),
      ],
    },
    {
      id: "pre1",
      title: "預副歌一",
      lines: [
        L("b1", 50.73, 54.75),
        L("b2", 54.75, 59.2),
        L("b3", 59.2, 63.28),
        L("b4", 63.28, 66.45),
      ],
    },
    {
      id: "chorus1",
      title: "副歌一",
      note: "唱完有约 20 秒间奏",
      lines: [
        L("c1", 66.45, 71.5),
        L("c2", 71.5, 75.84),
        L("c3", 75.84, 80.99),
        L("c4", 80.99, 84.71),
        L("c5", 84.71, 88.46),
        L("c6", 88.46, 93.15),
        L("c7", 93.15, 97.87),
        L("c8", 97.87, 104.5),
      ],
    },
    {
      id: "verse2",
      title: "主歌二",
      lines: [
        L("d1", 123.93, 127.95),
        L("d2", 127.95, 132.34),
        L("d3", 132.34, 136.63),
        L("d4", 136.63, 141.05),
      ],
    },
    {
      id: "pre2",
      title: "預副歌二",
      lines: [
        L("d5", 141.05, 145.7),
        L("b2", 145.7, 150.0),
        L("b3", 150.0, 154.22),
        L("b4", 154.22, 157.32),
      ],
    },
    {
      id: "chorus2",
      title: "副歌二",
      lines: [
        L("c1", 157.32, 162.04),
        L("c2", 162.04, 166.49),
        L("c3", 166.49, 171.29),
        L("c4", 171.29, 175.38),
        L("c5", 175.38, 179.86),
        L("c6", 179.86, 184.0),
        L("c7", 184.0, 188.73),
        L("e1", 188.73, 192.85),
      ],
    },
    {
      id: "outro",
      title: "尾段副歌",
      note: "升调接尾段，最后两句变为「拼命捱」「換轉別個」",
      lines: [
        L("e2", 192.85, 196.86),
        L("c2", 196.86, 201.3),
        L("c3", 201.3, 206.28),
        L("c4", 206.28, 209.9),
        L("c5", 209.9, 214.3),
        L("c6", 214.3, 218.76),
        L("e3", 218.76, 223.54),
        L("e4", 223.54, 232.5),
      ],
    },
  ],
  guide: {
    title: "粤拼声调速览与本曲粤语口语词",
    lines: [
      "1 高平 · 2 高升 · 3 中平 · 4 低降 · 5 低升 · 6 低平（歌名「無賴」唱作 mou4 laai6，与偉大、多壞、失敗押韵）。",
      "这首用了大量地道港式口语词：間中 gaan3 zung1（偶尔）、話 waa6（说）、丟低 diu1 dai1（丢下）、返工 faan1 gung1（上班）、踩 caai2（贬低）、捱 ngaai4（熬/撑）、換轉 wun6 zyun2（换作）。",
      "本曲易错多音字：當我寶 dong3（把…当成，读 3 声不读 dong1）、數足 sou2 zuk1（数起来，动词读 2 声）、每位 mui5 wai2（读 2 声）、為何 wai4 ho4。",
      "闭唇音（-m）：飲 jam2、貪 taam1、厭 jim3、欠 him3、三 saam1、心 sam1、忍心 jan2 sam1。",
    ],
  },
  footerNotes: [
    "歌词与时间轴按 2005《Before After》专辑版整理（同步歌词来源 LRCLIB，整体校准 +0.35 秒对齐本地音频），粤拼为标准 Jyutping；慢读为香港粤语合成语音（zh-HK）。原唱取自本地音频，仅供个人学习。",
  ],
};
