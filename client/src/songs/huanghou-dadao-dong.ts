// 《皇后大道東》羅大佑/蔣志光 (1991, 同名合辑《皇后大道東》) — 粤语歌配置。
// 时间戳来自 LRCLIB 同步歌词（252 秒版）；用户上传的原唱音频时长 251.25 秒，
// 转写抽查确认是本曲且时间轴对齐（副歌在约 1:10 处）。粤拼为标准 Jyutping，
// 带声调数字；慢读为预生成的香港粤语音频（Microsoft Edge TTS
// zh-HK-HiuGaaiNeural，语速 -10%），逐句打包在 assets/tts-huanghou/。
// 同一句歌词重复出现时共用 phraseId，「已会」标记一次全曲生效。

import audioUrl from "../assets/huanghou-dadao-dong.mp3";
import a1Slow from "../assets/tts-huanghou/a1.mp3";
import a2Slow from "../assets/tts-huanghou/a2.mp3";
import a3Slow from "../assets/tts-huanghou/a3.mp3";
import a4Slow from "../assets/tts-huanghou/a4.mp3";
import a5Slow from "../assets/tts-huanghou/a5.mp3";
import a6Slow from "../assets/tts-huanghou/a6.mp3";
import a7Slow from "../assets/tts-huanghou/a7.mp3";
import a8Slow from "../assets/tts-huanghou/a8.mp3";
import b1Slow from "../assets/tts-huanghou/b1.mp3";
import b2Slow from "../assets/tts-huanghou/b2.mp3";
import b3Slow from "../assets/tts-huanghou/b3.mp3";
import b4Slow from "../assets/tts-huanghou/b4.mp3";
import b5Slow from "../assets/tts-huanghou/b5.mp3";
import b6Slow from "../assets/tts-huanghou/b6.mp3";
import c1Slow from "../assets/tts-huanghou/c1.mp3";
import c2Slow from "../assets/tts-huanghou/c2.mp3";
import c3Slow from "../assets/tts-huanghou/c3.mp3";
import c4Slow from "../assets/tts-huanghou/c4.mp3";
import d1Slow from "../assets/tts-huanghou/d1.mp3";
import d2Slow from "../assets/tts-huanghou/d2.mp3";
import e1Slow from "../assets/tts-huanghou/e1.mp3";
import e2Slow from "../assets/tts-huanghou/e2.mp3";
import e3Slow from "../assets/tts-huanghou/e3.mp3";
import e4Slow from "../assets/tts-huanghou/e4.mp3";
import e5Slow from "../assets/tts-huanghou/e5.mp3";
import e6Slow from "../assets/tts-huanghou/e6.mp3";

import type { SongConfig, SongLine } from "./types";

const L = (phraseId: string, start: number, end: number): SongLine => ({
  phraseId,
  start,
  end,
});

export const huanghouDadaoDong: SongConfig = {
  id: "huanghou-dadao-dong",
  title: "皇后大道東",
  titleRomanization: "wong4 hau6 daai6 dou6 dung1",
  artist: "羅大佑 · 蔣志光",
  albumInfo: "1991《皇后大道東》· 林夕填词",
  language: "cantonese",
  languageLabel: "粤语",
  romanizationLabel: "粤拼",
  slowMode: "tts",
  audioUrl,
  durationHint: 251,
  phrases: {
    c1: { id: "c1", text: "皇后大道西又皇后大道東", romanization: "wong4 hau6 daai6 dou6 sai1 jau6 wong4 hau6 daai6 dou6 dung1", slowAudioUrl: c1Slow },
    c2: { id: "c2", text: "皇后大道東轉皇后大道中", romanization: "wong4 hau6 daai6 dou6 dung1 zyun2 wong4 hau6 daai6 dou6 zung1", slowAudioUrl: c2Slow },
    c3: { id: "c3", text: "皇后大道東上為何無皇宮", romanization: "wong4 hau6 daai6 dou6 dung1 soeng6 wai4 ho4 mou4 wong4 gung1", slowAudioUrl: c3Slow },
    c4: { id: "c4", text: "皇后大道中人民如潮湧", romanization: "wong4 hau6 daai6 dou6 zung1 jan4 man4 jyu4 ciu4 jung2", slowAudioUrl: c4Slow },
    a1: { id: "a1", text: "有個貴族朋友在硬幣背後", romanization: "jau5 go3 gwai3 zuk6 pang4 jau5 zoi6 ngaang6 bai6 bui3 hau6", slowAudioUrl: a1Slow },
    a2: { id: "a2", text: "青春不變名字叫做皇后", romanization: "cing1 ceon1 bat1 bin3 ming4 zi6 giu3 zou6 wong4 hau6", slowAudioUrl: a2Slow },
    a3: { id: "a3", text: "每次買賣隨我到處去奔走", romanization: "mui5 ci3 maai5 maai6 ceoi4 ngo5 dou3 cyu3 heoi3 ban1 zau2", slowAudioUrl: a3Slow },
    a4: { id: "a4", text: "面上沒有表情卻匯聚成就", romanization: "min6 soeng6 mut6 jau5 biu2 cing4 koek3 wui6 zeoi6 sing4 zau6", slowAudioUrl: a4Slow },
    a5: { id: "a5", text: "知己一聲拜拜遠去這都市", romanization: "zi1 gei2 jat1 sing1 baai3 baai3 jyun5 heoi3 ze2 dou1 si5", slowAudioUrl: a5Slow },
    a6: { id: "a6", text: "要靠偉大同志搞搞新意思", romanization: "jiu3 kaau3 wai5 daai6 tung4 zi3 gaau2 gaau2 san1 ji3 si1", slowAudioUrl: a6Slow },
    a7: { id: "a7", text: "照買照賣樓花處處有單位", romanization: "ziu3 maai5 ziu3 maai6 lau4 faa1 cyu3 cyu3 jau5 daan1 wai2", slowAudioUrl: a7Slow },
    a8: { id: "a8", text: "但是旺角可能要換換名字", romanization: "daan6 si6 wong6 gok3 ho2 nang4 jiu3 wun6 wun6 ming4 zi6", slowAudioUrl: a8Slow },
    b1: { id: "b1", text: "這個正義朋友面善又友善", romanization: "ze2 go3 zing3 ji6 pang4 jau5 min6 sin6 jau6 jau5 sin6", slowAudioUrl: b1Slow },
    b2: { id: "b2", text: "因此批準馬匹一週跑兩天", romanization: "jan1 ci2 pai1 zeon2 maa5 pat1 jat1 zau1 paau2 loeng5 tin1", slowAudioUrl: b2Slow },
    b3: { id: "b3", text: "百姓也自然要鬥快過終點", romanization: "baak3 sing3 jaa5 zi6 jin4 jiu3 dau3 faai3 gwo3 zung1 dim2", slowAudioUrl: b3Slow },
    b4: { id: "b4", text: "若做大國公民祇須身有錢", romanization: "joek6 zou6 daai6 gwok3 gung1 man4 zi2 seoi1 san1 jau5 cin4", slowAudioUrl: b4Slow },
    b5: { id: "b5", text: "冷暖氣候同樣影響這都市", romanization: "laang5 nyun5 hei3 hau6 tung4 joeng6 jing2 hoeng2 ze2 dou1 si5", slowAudioUrl: b5Slow },
    b6: { id: "b6", text: "但是換季可能靠特異人士", romanization: "daan6 si6 wun6 gwai3 ho2 nang4 kaau3 dak6 ji6 jan4 si6", slowAudioUrl: b6Slow },
    d1: { id: "d1", text: "空即是色 色即是空", romanization: "hung1 zik1 si6 sik1 sik1 zik1 si6 hung1", slowAudioUrl: d1Slow },
    d2: { id: "d2", text: "空即是色即是色即是空", romanization: "hung1 zik1 si6 sik1 zik1 si6 sik1 zik1 si6 hung1", slowAudioUrl: d2Slow },
    e1: { id: "e1", text: "這個漂亮朋友道別亦漂亮", romanization: "ze2 go3 piu3 loeng6 pang4 jau5 dou6 bit6 jik6 piu3 loeng6", slowAudioUrl: e1Slow },
    e2: { id: "e2", text: "夜夜電視螢幕繼續舊形象", romanization: "je6 je6 din6 si6 jing4 mok6 gai3 zuk6 gau6 jing4 zoeng6", slowAudioUrl: e2Slow },
    e3: { id: "e3", text: "到了那日同慶個個要鼓掌", romanization: "dou3 liu5 naa5 jat6 tung4 hing3 go3 go3 jiu3 gu2 zoeng2", slowAudioUrl: e3Slow },
    e4: { id: "e4", text: "硬幣上那尊容變烈士銅像", romanization: "ngaang6 bai6 soeng6 naa5 zyun1 jung4 bin3 lit6 si6 tung4 zoeng6", slowAudioUrl: e4Slow },
    e5: { id: "e5", text: "會有鐵路城巴也會有的士", romanization: "wui5 jau5 tit3 lou6 sing4 baa1 jaa5 wui5 jau5 dik1 si6", slowAudioUrl: e5Slow },
    e6: { id: "e6", text: "但是路線可能要問問何事", romanization: "daan6 si6 lou6 sin3 ho2 nang4 jiu3 man6 man6 ho4 si6", slowAudioUrl: e6Slow },
  },
  sections: [
    {
      id: "chorus1",
      title: "副歌一",
      note: "前奏约 21 秒，人声从这里进",
      lines: [
        L("c1", 21.1, 24.9),
        L("c2", 24.9, 29.1),
        L("c3", 29.1, 32.9),
        L("c4", 32.9, 37.2),
      ],
    },
    {
      id: "verse1",
      title: "主歌一",
      lines: [
        L("a1", 37.2, 41.2),
        L("a2", 41.2, 44.9),
        L("a3", 44.9, 48.4),
        L("a4", 48.4, 53.2),
        L("a5", 53.2, 57.2),
        L("a6", 57.2, 61.4),
        L("a7", 61.4, 65.5),
        L("a8", 65.5, 69.9),
      ],
    },
    {
      id: "chorus2",
      title: "副歌二",
      lines: [
        L("c1", 69.9, 74.0),
        L("c2", 74.0, 77.5),
        L("c3", 77.5, 81.8),
        L("c4", 81.8, 85.9),
      ],
    },
    {
      id: "verse2",
      title: "主歌二",
      lines: [
        L("b1", 85.9, 89.7),
        L("b2", 89.7, 93.7),
        L("b3", 93.7, 97.7),
        L("b4", 97.7, 101.9),
        L("a5", 101.9, 106.4),
        L("a6", 106.4, 110.6),
        L("b5", 110.6, 114.3),
        L("b6", 114.3, 118.5),
      ],
    },
    {
      id: "chant",
      title: "念白",
      note: "「空即是色」反复念，练入声收尾",
      lines: [
        L("d1", 118.5, 121.0),
        L("d2", 121.0, 124.9),
        L("d1", 124.9, 126.3),
        L("d1", 126.3, 128.6),
        L("d1", 128.6, 130.5),
        L("d1", 130.5, 132.9),
        L("d1", 132.9, 134.9),
      ],
    },
    {
      id: "chorus3",
      title: "副歌三",
      lines: [
        L("c1", 134.9, 138.7),
        L("c2", 138.7, 142.8),
        L("c3", 142.8, 147.3),
        L("c4", 147.3, 150.8),
      ],
    },
    {
      id: "verse3",
      title: "主歌三",
      lines: [
        L("e1", 150.8, 155.0),
        L("e2", 155.0, 158.9),
        L("e3", 158.9, 163.2),
        L("e4", 163.2, 167.7),
        L("a5", 167.7, 171.7),
        L("a6", 171.7, 175.1),
        L("e5", 175.1, 179.5),
        L("e6", 179.5, 183.6),
      ],
    },
    {
      id: "outro",
      title: "尾段副歌 · 反复",
      note: "副歌连唱四遍收尾，练熟一遍就等于练熟尾段",
      lines: [
        L("c1", 183.6, 188.0),
        L("c2", 188.0, 191.8),
        L("c3", 191.8, 195.9),
        L("c4", 195.9, 200.0),
        L("c1", 200.0, 203.9),
        L("c2", 203.9, 207.9),
        L("c3", 207.9, 211.9),
        L("c4", 211.9, 216.5),
        L("c1", 216.5, 220.4),
        L("c2", 220.4, 224.2),
        L("c3", 224.2, 228.6),
        L("c4", 228.6, 232.7),
        L("c1", 232.7, 236.5),
        L("c2", 236.5, 240.5),
        L("c3", 240.5, 246.9),
      ],
    },
  ],
  guide: {
    title: "粤拼声调速览（数字是声调）",
    lines: [
      "1 高平 · 2 高升 · 3 中平 · 4 低降 · 5 低升 · 6 低平",
      "本曲副歌就是声调练习：皇 wong4、后 hau6、大 daai6、道 dou6、西 sai1、東 dung1、中 zung1，四个方向字声调各不同。",
      "以 -p / -t / -k 结尾的是入声，短促收尾：色 sik1、即 zik1、角 gok3、別 bit6。",
      "几个易错字：硬 ngaang6（带 ng- 鼻音）、我 ngo5、換 wun6、湧 jung2、祇 zi2。",
    ],
  },
  footerNotes: [
    "歌词与时间轴按 1991 合辑版整理（同步歌词来源 LRCLIB），粤拼为标准 Jyutping；慢读为香港粤语合成语音（zh-HK）。原唱为你上传的本地音频，仅供个人学习。",
  ],
};
