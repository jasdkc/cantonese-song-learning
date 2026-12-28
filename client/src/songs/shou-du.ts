// 《首都》羅大佑 (1992, 同名粤语专辑《首都》, 林夕填词) — 粤语歌配置。
// 时间戳来自 LRCLIB 同步歌词（331 秒版）；用户上传的原唱音频时长 339.2 秒
// （开头约 1.3 秒静音、尾部约 11 秒静音），波形对齐分析显示人声进入点比
// LRCLIB 时间戳晚约 1.1 秒，故全部时间戳整体推后 1.1 秒（TIME_OFFSET），
// 点击定位/跟唱高亮/单句循环走同一时间轴。粤拼为标准 Jyutping，带声调
// 数字；慢读为预生成的香港粤语音频（Microsoft Edge TTS zh-HK，语速 -10%），
// 逐句打包在 assets/tts-shoudu/。同一句歌词重复出现时共用 phraseId，
// 「已会」标记一次全曲生效。
// 注：开头与结尾两句合唱原唱是普通话（北京合唱团），慢读按粤语读法给出，
// 方便对照粤拼学习；capital 一词双关「首都/资本」。

import audioUrl from "../assets/shou-du.mp3";
import i1Slow from "../assets/tts-shoudu/i1.mp3";
import i2Slow from "../assets/tts-shoudu/i2.mp3";
import c0Slow from "../assets/tts-shoudu/c0.mp3";
import a1Slow from "../assets/tts-shoudu/a1.mp3";
import a2Slow from "../assets/tts-shoudu/a2.mp3";
import a3Slow from "../assets/tts-shoudu/a3.mp3";
import a4Slow from "../assets/tts-shoudu/a4.mp3";
import b1Slow from "../assets/tts-shoudu/b1.mp3";
import b2Slow from "../assets/tts-shoudu/b2.mp3";
import b3Slow from "../assets/tts-shoudu/b3.mp3";
import b4Slow from "../assets/tts-shoudu/b4.mp3";
import b5Slow from "../assets/tts-shoudu/b5.mp3";
import b6Slow from "../assets/tts-shoudu/b6.mp3";
import b7Slow from "../assets/tts-shoudu/b7.mp3";
import b8Slow from "../assets/tts-shoudu/b8.mp3";
import c1Slow from "../assets/tts-shoudu/c1.mp3";
import c2Slow from "../assets/tts-shoudu/c2.mp3";
import c3Slow from "../assets/tts-shoudu/c3.mp3";
import c4Slow from "../assets/tts-shoudu/c4.mp3";
import c5Slow from "../assets/tts-shoudu/c5.mp3";
import c6Slow from "../assets/tts-shoudu/c6.mp3";
import d1Slow from "../assets/tts-shoudu/d1.mp3";
import d2Slow from "../assets/tts-shoudu/d2.mp3";
import d3Slow from "../assets/tts-shoudu/d3.mp3";
import d4Slow from "../assets/tts-shoudu/d4.mp3";
import d5Slow from "../assets/tts-shoudu/d5.mp3";
import d6Slow from "../assets/tts-shoudu/d6.mp3";
import d7Slow from "../assets/tts-shoudu/d7.mp3";
import d8Slow from "../assets/tts-shoudu/d8.mp3";

import type { SongConfig, SongLine } from "./types";

/** 相对 LRCLIB 原始时间戳的整体校准偏移（秒，正数=推后）。 */
const TIME_OFFSET = 1.1;

const L = (phraseId: string, start: number, end: number): SongLine => ({
  phraseId,
  start: Math.max(0, start + TIME_OFFSET),
  end: end + TIME_OFFSET,
});

export const shouDu: SongConfig = {
  id: "shou-du",
  title: "首都",
  titleRomanization: "sau2 dou1",
  artist: "羅大佑",
  albumInfo: "1992《首都》· 林夕填词",
  language: "cantonese",
  languageLabel: "粤语",
  romanizationLabel: "粤拼",
  slowMode: "tts",
  audioUrl,
  durationHint: 339,
  phrases: {
    i1: { id: "i1", text: "首都 萬里河山千代人物", romanization: "sau2 dou1 maan6 lei5 ho4 saan1 cin1 doi6 jan4 mat6", slowAudioUrl: i1Slow },
    i2: { id: "i2", text: "首都 萬世乾坤青雲路", romanization: "sau2 dou1 maan6 sai3 kin4 kwan1 cing1 wan4 lou6", slowAudioUrl: i2Slow },
    c0: { id: "c0", text: "首都 Capital", romanization: "sau2 dou1", slowAudioUrl: c0Slow },
    a1: { id: "a1", text: "皇天一朝解放 股票數字任飛舞", romanization: "wong4 tin1 jat1 ziu1 gaai2 fong3 gu2 piu3 sou3 zi6 jam6 fei1 mou5", slowAudioUrl: a1Slow },
    a2: { id: "a2", text: "后土改做地盤 段段劃成黃金路", romanization: "hau6 tou2 goi2 zou6 dei6 pun4 dyun6 dyun6 waak6 sing4 wong4 gam1 lou6", slowAudioUrl: a2Slow },
    a3: { id: "a3", text: "皇天一朝解放 高幹大樓在擁抱", romanization: "wong4 tin1 jat1 ziu1 gaai2 fong3 gou1 gon3 daai6 lau4 zoi6 jung2 pou5", slowAudioUrl: a3Slow },
    a4: { id: "a4", text: "后土改做地盤 段段是繁榮跑道", romanization: "hau6 tou2 goi2 zou6 dei6 pun4 dyun6 dyun6 si6 faan4 wing4 paau2 dou6", slowAudioUrl: a4Slow },
    b1: { id: "b1", text: "春秋亂世京師特區 滿城是血路", romanization: "ceon1 cau1 lyun6 sai3 ging1 si1 dak6 keoi1 mun5 sing4 si6 hyut3 lou6", slowAudioUrl: b1Slow },
    b2: { id: "b2", text: "到星空世紀 京都大開旅遊有得做", romanization: "dou3 sing1 hung1 sai3 gei2 ging1 dou1 daai6 hoi1 leoi5 jau4 jau5 dak1 zou6", slowAudioUrl: b2Slow },
    b3: { id: "b3", text: "天方大國首都集資去籌備建造", romanization: "tin1 fong1 daai6 gwok3 sau2 dou1 zaap6 zi1 heoi3 cau4 bei6 gin3 zou6", slowAudioUrl: b3Slow },
    b4: { id: "b4", text: "要東邊鬥爭 西邊和解 將數字檢討", romanization: "jiu3 dung1 bin1 dau3 zang1 sai1 bin1 wo4 gaai2 zoeng1 sou3 zi6 gim2 tou2", slowAudioUrl: b4Slow },
    b5: { id: "b5", text: "一講匯報抓緊共識 串連萬里路", romanization: "jat1 gong2 wui6 bou3 zaa2 gan2 gung6 sik1 cyun3 lin4 maan6 lei5 lou6", slowAudioUrl: b5Slow },
    b6: { id: "b6", text: "再空講退休出位巨星 告別有騷做", romanization: "zoi3 hung1 gong2 teoi3 jau1 ceot1 wai2 geoi6 sing1 gou3 bit6 jau5 sou1 zou6", slowAudioUrl: b6Slow },
    b7: { id: "b7", text: "三講時勢草根代表 帶頭做幹部", romanization: "saam1 gong2 si4 sai3 cou2 gan1 doi6 biu2 daai3 tau4 zou6 gon3 bou6", slowAudioUrl: b7Slow },
    b8: { id: "b8", text: "四聽講最好生根聚寶 不理是孤島", romanization: "sei3 teng1 gong2 zeoi3 hou2 saang1 gan1 zeoi6 bou2 bat1 lei5 si6 gu1 dou2", slowAudioUrl: b8Slow },
    c1: { id: "c1", text: "太上皇踏泰山 欲看盡帝王路", romanization: "taai3 soeng6 wong4 daap6 taai3 saan1 juk6 hon3 zeon6 dai3 wong4 lou6", slowAudioUrl: c1Slow },
    c2: { id: "c2", text: "但是人造衛星 看得更真更早", romanization: "daan6 si6 jan4 zou6 wai6 sing1 hon3 dak1 gang3 zan1 gang3 zou2", slowAudioUrl: c2Slow },
    c3: { id: "c3", text: "故夢留在故宮 未見大宋旗號", romanization: "gu3 mung6 lau4 zoi6 gu3 gung1 mei6 gin3 daai6 sung3 kei4 hou6", slowAudioUrl: c3Slow },
    c4: { id: "c4", text: "大華銀行月租 比山海關更高", romanization: "daai6 waa4 ngan4 hong4 jyut6 zou1 bei2 saan1 hoi2 gwaan1 gang3 gou1", slowAudioUrl: c4Slow },
    c5: { id: "c5", text: "何地才是樂土 用競爭做指數", romanization: "ho4 dei6 coi4 si6 lok6 tou2 jung6 ging6 zang1 zou6 zi2 sou3", slowAudioUrl: c5Slow },
    c6: { id: "c6", text: "北海珠海滄海 哪一處出國寶", romanization: "bak1 hoi2 zyu1 hoi2 cong1 hoi2 naa5 jat1 cyu3 ceot1 gwok3 bou2", slowAudioUrl: c6Slow },
    d1: { id: "d1", text: "無論城南漠北 用眼光探門路", romanization: "mou4 leon6 sing4 naam4 mok6 bak1 jung6 ngaan5 gwong1 taam3 mun4 lou6", slowAudioUrl: d1Slow },
    d2: { id: "d2", text: "創造時代形勢 姓資姓社都好", romanization: "cong3 zou6 si4 doi6 jing4 sai3 sing3 zi1 sing3 se5 dou1 hou2", slowAudioUrl: d2Slow },
    d3: { id: "d3", text: "家家出口號 政客也跳槽", romanization: "gaa1 gaa1 ceot1 hau2 hou6 zing3 haak3 jaa5 tiu3 cou4", slowAudioUrl: d3Slow },
    d4: { id: "d4", text: "自創樂園是法寶", romanization: "zi6 cong3 lok6 jyun4 si6 faat3 bou2", slowAudioUrl: d4Slow },
    d5: { id: "d5", text: "風花雪月 溶合江山多美好", romanization: "fung1 faa1 syut3 jyut6 jung4 hap6 gong1 saan1 do1 mei5 hou2", slowAudioUrl: d5Slow },
    d6: { id: "d6", text: "首都萬世驕傲", romanization: "sau2 dou1 maan6 sai3 giu1 ngou6", slowAudioUrl: d6Slow },
    d7: { id: "d7", text: "開天再闢地 競選也競投", romanization: "hoi1 tin1 zoi3 pik1 dei6 ging6 syun2 jaa5 ging6 tau4", slowAudioUrl: d7Slow },
    d8: { id: "d8", text: "首都寸金尺土", romanization: "sau2 dou1 cyun3 gam1 cek3 tou2", slowAudioUrl: d8Slow },
  },
  sections: [
    {
      id: "intro",
      title: "開頭合唱",
      note: "前奏约 24 秒；这两句原唱是普通话合唱，慢读给的是粤语读法",
      lines: [
        L("i1", 22.6, 30.5),
        L("i2", 30.5, 38.68),
      ],
    },
    {
      id: "capital",
      title: "首都 Capital",
      note: "capital 双关：首都，也是资本",
      lines: [
        L("c0", 45.87, 47.77),
        L("c0", 47.77, 49.84),
        L("c0", 49.84, 51.72),
        L("c0", 51.72, 53.87),
      ],
    },
    {
      id: "verse1",
      title: "主歌一",
      lines: [
        L("a1", 53.87, 61.21),
        L("a2", 61.21, 69.02),
        L("a3", 69.02, 76.74),
        L("a4", 76.74, 84.64),
      ],
    },
    {
      id: "rap1",
      title: "快板一",
      note: "节奏加密，句尾有和声喊「首都 / capital」",
      lines: [
        L("b1", 84.64, 88.11),
        L("b2", 88.11, 92.26),
        L("b3", 92.26, 95.98),
        L("b4", 95.98, 99.93),
        L("b5", 99.93, 103.76),
        L("b6", 103.76, 107.75),
        L("b7", 107.75, 111.59),
        L("b8", 111.59, 115.72),
      ],
    },
    {
      id: "bridge1",
      title: "段落一",
      lines: [
        L("c1", 115.72, 119.46),
        L("c2", 119.46, 123.27),
        L("c3", 123.27, 127.15),
        L("c4", 127.15, 131.17),
        L("c5", 131.17, 134.8),
        L("c6", 134.8, 138.78),
      ],
    },
    {
      id: "chorus1",
      title: "副歌一",
      lines: [
        L("d1", 138.78, 142.63),
        L("d2", 142.63, 146.5),
        L("d3", 146.5, 150.48),
        L("d4", 150.48, 154.15),
        L("d5", 154.15, 158.12),
        L("d6", 158.12, 161.9),
        L("d7", 161.9, 165.75),
        L("d8", 165.75, 170.63),
      ],
    },
    {
      id: "verse2",
      title: "主歌二 · 快板二",
      note: "间奏后主歌只唱两句，直接接快板后半",
      lines: [
        L("a1", 177.31, 185.17),
        L("a2", 185.17, 192.61),
        L("b5", 192.61, 196.56),
        L("b6", 196.56, 200.48),
        L("b7", 200.48, 204.29),
        L("b8", 204.29, 208.37),
      ],
    },
    {
      id: "chorus2",
      title: "副歌二",
      lines: [
        L("d1", 208.37, 212.21),
        L("d2", 212.21, 215.94),
        L("d3", 215.94, 219.81),
        L("d4", 219.81, 223.81),
        L("d5", 223.81, 227.58),
        L("d6", 227.58, 231.4),
        L("d7", 231.4, 235.35),
        L("d8", 235.35, 239.15),
      ],
    },
    {
      id: "chorus3",
      title: "副歌三 · 反复",
      note: "副歌连唱，练熟一遍就等于练熟后半首",
      lines: [
        L("d1", 239.15, 243.15),
        L("d2", 243.15, 247.06),
        L("d3", 247.06, 250.98),
        L("d4", 250.98, 254.72),
        L("d5", 254.72, 258.43),
        L("d6", 258.43, 262.54),
        L("d7", 262.54, 266.38),
        L("d8", 266.38, 270.33),
      ],
    },
    {
      id: "bridge2",
      title: "尾段",
      lines: [
        L("c1", 270.33, 274.0),
        L("c2", 274.0, 277.93),
        L("c3", 277.93, 281.64),
        L("c4", 281.64, 285.58),
        L("c5", 285.58, 289.48),
        L("c6", 289.48, 293.45),
        L("c5", 293.45, 297.09),
        L("c6", 297.09, 301.24),
      ],
    },
    {
      id: "outro",
      title: "結尾合唱",
      note: "与开头呼应，原唱仍是普通话合唱",
      lines: [
        L("i1", 301.24, 308.77),
        L("i2", 308.77, 316.36),
      ],
    },
  ],
  guide: {
    title: "粤拼声调速览（数字是声调）",
    lines: [
      "1 高平 · 2 高升 · 3 中平 · 4 低降 · 5 低升 · 6 低平",
      "歌名就是练习：首 sau2（高升）、都 dou1（高平）；capital 双关「首都/资本」。",
      "以 -p / -t / -k 结尾的是入声，短促收尾：國 gwok3、血 hyut3、集 zaap6、別 bit6、法 faat3、尺 cek3、闢 pik1、漠 mok6。",
      "几个易错字：眼 ngaan5、銀 ngan4、傲 ngou6（都带 ng- 鼻音）、劃 waak6、擁 jung2、姓 sing3（姓資姓社）。",
      "开头结尾两句合唱原唱是普通话，慢读按粤语读法，方便对照粤拼。",
    ],
  },
  footerNotes: [
    "歌词与时间轴按 1992 专辑版整理（同步歌词来源 LRCLIB，整体校准 +1.1 秒对齐你的音频），粤拼为标准 Jyutping；慢读为香港粤语合成语音（zh-HK）。原唱为你上传的本地音频，仅供个人学习。",
  ],
};
