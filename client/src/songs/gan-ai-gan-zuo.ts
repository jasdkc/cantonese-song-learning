// 《敢愛敢做》林子祥 (1987, 《花街70號》) — 本曲的歌曲配置。
// 时间戳来自 LRCLIB 同步歌词（专辑版 296 秒）；用户上传的本地原唱音频时长
// 296.17 秒，与时间戳对齐（前奏约 0.9 秒起，人声 22.7 秒进）。
// 粤拼为标准 Jyutping，带声调数字；慢读为预生成的香港粤语音频
// （Microsoft Edge TTS zh-HK-HiuMaanNeural，语速 -10%），逐句打包在 assets/tts/。
// 同一句歌词在歌中重复出现时共用 phraseId，「已会」标记一次全曲生效。
//
// 新增一首歌时照此文件再写一份配置，并在 songs/index.ts 注册即可，
// 播放器与歌词列表组件不需要改动。详见 songs/README.md。

import audioUrl from "../assets/gan-ai-gan-zuo.m4a";
import a1Slow from "../assets/tts/a1.mp3";
import a2Slow from "../assets/tts/a2.mp3";
import a3Slow from "../assets/tts/a3.mp3";
import a4Slow from "../assets/tts/a4.mp3";
import a5Slow from "../assets/tts/a5.mp3";
import a6Slow from "../assets/tts/a6.mp3";
import a7Slow from "../assets/tts/a7.mp3";
import b1Slow from "../assets/tts/b1.mp3";
import b2Slow from "../assets/tts/b2.mp3";
import b3Slow from "../assets/tts/b3.mp3";
import b4Slow from "../assets/tts/b4.mp3";
import b5Slow from "../assets/tts/b5.mp3";
import b6Slow from "../assets/tts/b6.mp3";
import c1Slow from "../assets/tts/c1.mp3";
import c2Slow from "../assets/tts/c2.mp3";
import c3Slow from "../assets/tts/c3.mp3";
import c4Slow from "../assets/tts/c4.mp3";
import c5Slow from "../assets/tts/c5.mp3";
import c6Slow from "../assets/tts/c6.mp3";
import c7Slow from "../assets/tts/c7.mp3";
import c8Slow from "../assets/tts/c8.mp3";
import c9Slow from "../assets/tts/c9.mp3";
import d1Slow from "../assets/tts/d1.mp3";
import d2Slow from "../assets/tts/d2.mp3";
import d3Slow from "../assets/tts/d3.mp3";
import d4Slow from "../assets/tts/d4.mp3";
import d5Slow from "../assets/tts/d5.mp3";
import d6Slow from "../assets/tts/d6.mp3";
import d7Slow from "../assets/tts/d7.mp3";
import d8Slow from "../assets/tts/d8.mp3";
import e1Slow from "../assets/tts/e1.mp3";
import e2Slow from "../assets/tts/e2.mp3";
import e3Slow from "../assets/tts/e3.mp3";
import e4Slow from "../assets/tts/e4.mp3";
import e5Slow from "../assets/tts/e5.mp3";

import type { SongConfig, SongLine } from "./types";

const L = (phraseId: string, start: number, end: number): SongLine => ({
  phraseId,
  start,
  end,
});

export const ganAiGanZuo: SongConfig = {
  id: "gan-ai-gan-zuo",
  title: "敢愛敢做",
  titleRomanization: "gam2 oi3 gam2 zou6",
  artist: "林子祥",
  albumInfo: "1987《花街70号》· 潘伟源填词",
  language: "cantonese",
  languageLabel: "粤语",
  romanizationLabel: "粤拼",
  slowMode: "tts",
  audioUrl,
  durationHint: 296,
  phrases: {
    a1: { id: "a1", text: "街邊焦急的我", romanization: "gaai1 bin1 ziu1 gap1 dik1 ngo5", slowAudioUrl: a1Slow },
    a2: { id: "a2", text: "餐廳憂鬱的你", romanization: "caan1 teng1 jau1 wat1 dik1 nei5", slowAudioUrl: a2Slow },
    a3: { id: "a3", text: "隔片沙玻璃", romanization: "gaak3 pin3 saa1 bo1 lei1", slowAudioUrl: a3Slow },
    a4: { id: "a4", text: "兩眼帶些傷悲", romanization: "loeng5 ngaan5 daai3 se1 soeng1 bei1", slowAudioUrl: a4Slow },
    a5: { id: "a5", text: "交通燈邊的我", romanization: "gaau1 tung1 dang1 bin1 dik1 ngo5", slowAudioUrl: a5Slow },
    a6: { id: "a6", text: "緊抱深愛的你", romanization: "gan2 pou5 sam1 oi3 dik1 nei5", slowAudioUrl: a6Slow },
    a7: { id: "a7", text: "聽呼吸聲確已急速到死", romanization: "ting1 fu1 kap1 sing1 kok3 ji5 gap1 cuk1 dou3 sei2", slowAudioUrl: a7Slow },
    b1: { id: "b1", text: "冷雨撲向我", romanization: "laang5 jyu5 pok3 hoeng3 ngo5", slowAudioUrl: b1Slow },
    b2: { id: "b2", text: "點點紛飛", romanization: "dim2 dim2 fan1 fei1", slowAudioUrl: b2Slow },
    b3: { id: "b3", text: "千噸高溫波濤由你湧起", romanization: "cin1 deon1 gou1 wan1 bo1 tou4 jau4 nei5 jung2 hei2", slowAudioUrl: b3Slow },
    b4: { id: "b4", text: "個個說我太狂", romanization: "go3 go3 syut3 ngo5 taai3 kwong4", slowAudioUrl: b4Slow },
    b5: { id: "b5", text: "笑我不羈", romanization: "siu3 ngo5 bat1 gei1", slowAudioUrl: b5Slow },
    b6: { id: "b6", text: "敢於交出真情哪算可鄙", romanization: "gam2 jyu1 gaau1 ceot1 zan1 cing4 naa5 syun3 ho2 pei2", slowAudioUrl: b6Slow },
    c1: { id: "c1", text: "狂抱擁", romanization: "kwong4 pou5 jung2", slowAudioUrl: c1Slow },
    c2: { id: "c2", text: "不需休息的吻", romanization: "bat1 seoi1 jau1 sik1 dik1 man5", slowAudioUrl: c2Slow },
    c3: { id: "c3", text: "不需呼吸空氣", romanization: "bat1 seoi1 fu1 kap1 hung1 hei3", slowAudioUrl: c3Slow },
    c4: { id: "c4", text: "不須街邊觀眾遠離", romanization: "bat1 seoi1 gaai1 bin1 gun1 zung3 jyun5 lei4", slowAudioUrl: c4Slow },
    c5: { id: "c5", text: "微雨中", romanization: "mei4 jyu5 zung1", slowAudioUrl: c5Slow },
    c6: { id: "c6", text: "身邊車輛飛過", romanization: "san1 bin1 ce1 loeng2 fei1 gwo3", slowAudioUrl: c6Slow },
    c7: { id: "c7", text: "街裡路人走過", romanization: "gaai1 leoi5 lou6 jan4 zau2 gwo3", slowAudioUrl: c7Slow },
    c8: { id: "c8", text: "交通燈催促過", romanization: "gaau1 tung1 dang1 ceoi1 cuk1 gwo3", slowAudioUrl: c8Slow },
    c9: { id: "c9", text: "剩下獨是我跟你", romanization: "sing6 haa6 duk6 si6 ngo5 gan1 nei5", slowAudioUrl: c9Slow },
    d1: { id: "d1", text: "收緊一雙手臂", romanization: "sau1 gan2 jat1 soeng1 sau2 bei3", slowAudioUrl: d1Slow },
    d2: { id: "d2", text: "箍緊身邊的你", romanization: "ku1 gan2 san1 bin1 dik1 nei5", slowAudioUrl: d2Slow },
    d3: { id: "d3", text: "透過濕恤衫", romanization: "tau3 gwo3 sap1 seot1 saam1", slowAudioUrl: d3Slow },
    d4: { id: "d4", text: "貼向你的膚肌", romanization: "tip3 hoeng3 nei5 dik1 fu1 gei1", slowAudioUrl: d4Slow },
    d5: { id: "d5", text: "身邊多少指責", romanization: "san1 bin1 do1 siu2 zi2 zaak3", slowAudioUrl: d5Slow },
    d6: { id: "d6", text: "都已一概不理", romanization: "dou1 ji5 jat1 koi3 bat1 lei5", slowAudioUrl: d6Slow },
    d7: { id: "d7", text: "愛得真心", romanization: "oi3 dak1 zan1 sam1", slowAudioUrl: d7Slow },
    d8: { id: "d8", text: "我倆應該吻死", romanization: "ngo5 loeng5 jing1 goi1 man5 sei2", slowAudioUrl: d8Slow },
    e1: { id: "e1", text: "就讓宇宙塌下", romanization: "zau6 joeng6 jyu5 zau6 taap3 haa6", slowAudioUrl: e1Slow },
    e2: { id: "e2", text: "世界變了荒地", romanization: "sai3 gaai3 bin3 liu5 fong1 dei6", slowAudioUrl: e2Slow },
    e3: { id: "e3", text: "日月碎做殞石", romanization: "jat6 jyut6 seoi3 zou6 wan5 sek6", slowAudioUrl: e3Slow },
    e4: { id: "e4", text: "我倆也吻著", romanization: "ngo5 loeng5 jaa5 man5 zoek6", slowAudioUrl: e4Slow },
    e5: { id: "e5", text: "到每個世紀", romanization: "dou3 mui5 go3 sai3 gei2", slowAudioUrl: e5Slow },
  },
  sections: [
    {
      id: "verse1",
      title: "主歌一",
      note: "前奏约 22 秒，人声从这里进",
      lines: [
        L("a1", 22.7, 25.0),
        L("a2", 25.0, 27.3),
        L("a3", 27.3, 29.5),
        L("a4", 29.5, 32.4),
        L("a5", 32.4, 34.8),
        L("a6", 34.8, 37.1),
        L("a7", 37.1, 41.7),
      ],
    },
    {
      id: "pre1",
      title: "预副歌",
      lines: [
        L("b1", 42.6, 45.1),
        L("b2", 45.1, 47.7),
        L("b3", 47.7, 52.5),
        L("b4", 52.5, 54.9),
        L("b5", 54.9, 57.3),
        L("b6", 57.3, 61.1),
      ],
    },
    {
      id: "chorus1",
      title: "副歌一",
      lines: [
        L("c1", 62.5, 64.1),
        L("c2", 64.1, 66.3),
        L("c3", 66.3, 68.7),
        L("c4", 68.7, 72.6),
        L("c5", 72.6, 73.7),
        L("c6", 73.7, 76.1),
        L("c7", 76.1, 78.4),
        L("c8", 78.4, 81.3),
        L("c9", 81.3, 86.1),
      ],
    },
    {
      id: "verse2",
      title: "主歌二",
      lines: [
        L("d1", 88.4, 90.7),
        L("d2", 90.7, 93.1),
        L("d3", 93.1, 95.3),
        L("d4", 95.3, 98.3),
        L("d5", 98.3, 100.6),
        L("d6", 100.6, 102.9),
        L("d7", 102.9, 105.0),
        L("d8", 105.0, 107.5),
      ],
    },
    {
      id: "pre2",
      title: "预副歌 · 再来",
      lines: [
        L("b1", 108.5, 111.0),
        L("b2", 111.0, 113.2),
        L("b3", 113.2, 118.2),
        L("b4", 118.2, 120.6),
        L("b5", 120.6, 122.8),
        L("b6", 122.8, 127.3),
      ],
    },
    {
      id: "chorus2",
      title: "副歌二",
      lines: [
        L("c1", 128.3, 129.9),
        L("c2", 129.9, 132.1),
        L("c3", 132.1, 134.5),
        L("c4", 134.5, 138.4),
        L("c5", 138.4, 139.7),
        L("c6", 139.7, 142.2),
        L("c7", 142.2, 144.5),
        L("c8", 144.5, 147.2),
        L("c9", 147.2, 151.2),
      ],
    },
    {
      id: "bridge",
      title: "桥段",
      note: "唱完有约 18 秒间奏，之后副歌反复收尾",
      lines: [
        L("e1", 152.2, 157.0),
        L("e2", 157.0, 162.0),
        L("e3", 162.0, 166.8),
        L("e4", 166.8, 169.2),
        L("e5", 169.2, 171.6),
      ],
    },
    {
      id: "outro",
      title: "尾段副歌 · 反复",
      note: "同一组副歌连唱四遍，练熟一遍就等于练熟尾段",
      lines: [
        L("c1", 190.0, 191.6),
        L("c2", 191.6, 193.8),
        L("c3", 193.8, 196.4),
        L("c4", 196.4, 200.0),
        L("c5", 200.0, 201.3),
        L("c6", 201.3, 203.6),
        L("c7", 203.6, 205.9),
        L("c8", 205.9, 208.8),
        L("c9", 208.8, 211.2),
        L("c2", 211.2, 213.4),
        L("c3", 213.4, 215.8),
        L("c4", 215.8, 219.6),
        L("c5", 219.6, 220.8),
        L("c6", 220.8, 223.0),
        L("c7", 223.0, 225.5),
        L("c8", 225.5, 228.4),
        L("c9", 228.4, 230.7),
        L("c2", 230.7, 232.8),
        L("c3", 232.8, 235.3),
        L("c4", 235.3, 238.8),
        L("c5", 238.8, 240.2),
        L("c6", 240.2, 242.4),
        L("c7", 242.4, 245.1),
        L("c8", 245.1, 247.9),
        L("c9", 247.9, 250.1),
        L("c2", 250.1, 252.4),
        L("c3", 252.4, 254.7),
        L("c4", 254.7, 258.5),
        L("c5", 258.5, 259.9),
        L("c6", 259.9, 262.0),
        L("c7", 262.0, 264.4),
        L("c8", 264.4, 267.3),
        L("c9", 267.3, 274.2),
      ],
    },
  ],
  guide: {
    title: "粤拼声调速览（数字是声调）",
    lines: [
      "1 高平 · 2 高升 · 3 中平 · 4 低降 · 5 低升 · 6 低平",
      "例：詩 si1、史 si2、試 si3、時 si4、市 si5、是 si6。唱歌时声调会被旋律带走，先把每个字的本调读准，再跟原唱贴旋律。",
      "以 -p / -t / -k 结尾的是入声，短促收尾：急 gap1、確 kok3、獨 duk6。-m 结尾要闭唇：心 sam1、吻 man5。",
      "几个易错字：我 ngo5（带 ng- 鼻音）、你 nei5、愛 oi3、街 gaai1、車 ce1、燈 dang1。",
    ],
  },
  footerNotes: [
    "歌词版本与时间轴按 1987 专辑版整理（同步歌词来源 LRCLIB），粤拼为标准 Jyutping；个别字词在不同版本（电影版/现场版）略有出入，以原唱咬字为准。慢读为香港粤语合成语音（zh-HK）。",
  ],
  reference: {
    label: "Cantopop Lyrics Translated & Explained",
    url: "https://cantonese-culture.pages.dev/songs/dare-to-love-george-lam/",
  },
};
