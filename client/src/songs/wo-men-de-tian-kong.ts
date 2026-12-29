// 《我們的天空》黃藝明 (致敬 Beyond 黃家駒, Samuel 詞曲) — 粤语歌配置。
// 副歌串联了《灰色軌跡》《真的愛妳》《歲月無聲》《再見理想》《冷雨夜》《可知道》
// 《喜歡妳》《不再猶豫》《海闊天空》《情人》《遙望》《祝妳愉快》《無悔這一生》
// 《和平與愛》《大地》等十余首 Beyond 经典歌名。
// 本地原唱音频时长 349.49 秒，前 54 秒为海浪声与黄艺明粤语口白致敬家驹，
// 全部 37 句时间戳均按本地音频逐句实听校准。
// 粤拼为标准 Jyutping，带声调数字；慢读为预生成的香港粤语音频（Edge TTS zh-HK，
// 语速 -10%），逐句打包在 assets/tts-wo-men-de-tian-kong/。

import audioUrl from "../assets/wo-men-de-tian-kong.mp3";
import a1Slow from "../assets/tts-wo-men-de-tian-kong/a1.mp3";
import a2Slow from "../assets/tts-wo-men-de-tian-kong/a2.mp3";
import a3Slow from "../assets/tts-wo-men-de-tian-kong/a3.mp3";
import a4Slow from "../assets/tts-wo-men-de-tian-kong/a4.mp3";
import a5Slow from "../assets/tts-wo-men-de-tian-kong/a5.mp3";
import a6Slow from "../assets/tts-wo-men-de-tian-kong/a6.mp3";
import a7Slow from "../assets/tts-wo-men-de-tian-kong/a7.mp3";
import a8Slow from "../assets/tts-wo-men-de-tian-kong/a8.mp3";
import b1Slow from "../assets/tts-wo-men-de-tian-kong/b1.mp3";
import b2Slow from "../assets/tts-wo-men-de-tian-kong/b2.mp3";
import b3Slow from "../assets/tts-wo-men-de-tian-kong/b3.mp3";
import b4Slow from "../assets/tts-wo-men-de-tian-kong/b4.mp3";
import c1Slow from "../assets/tts-wo-men-de-tian-kong/c1.mp3";
import c2Slow from "../assets/tts-wo-men-de-tian-kong/c2.mp3";
import c3Slow from "../assets/tts-wo-men-de-tian-kong/c3.mp3";
import c4Slow from "../assets/tts-wo-men-de-tian-kong/c4.mp3";
import c5Slow from "../assets/tts-wo-men-de-tian-kong/c5.mp3";
import c6Slow from "../assets/tts-wo-men-de-tian-kong/c6.mp3";
import d1Slow from "../assets/tts-wo-men-de-tian-kong/d1.mp3";
import d2Slow from "../assets/tts-wo-men-de-tian-kong/d2.mp3";
import d3Slow from "../assets/tts-wo-men-de-tian-kong/d3.mp3";

import type { SongConfig, SongLine } from "./types";

const L = (phraseId: string, start: number, end: number): SongLine => ({
  phraseId,
  start,
  end,
});

export const woMenDeTianKong: SongConfig = {
  id: "wo-men-de-tian-kong",
  title: "我們的天空",
  titleRomanization: "ngo5 mun4 dik1 tin1 hung1",
  artist: "黃藝明",
  albumInfo: "致敬 Beyond 黃家駒 · Samuel 詞曲",
  language: "cantonese",
  languageLabel: "粤语",
  romanizationLabel: "粤拼",
  slowMode: "tts",
  audioUrl,
  durationHint: 349,
  phrases: {
    a1: { id: "a1", text: "這一些 傳頌著經典的歌", romanization: "ze2 jat1 se1 cyun4 zung6 zoek6 ging1 din2 dik1 go1", slowAudioUrl: a1Slow },
    a2: { id: "a2", text: "藏著了 太多太多寄望", romanization: "cong4 zoek6 liu5 taai3 do1 taai3 do1 gei3 mong6", slowAudioUrl: a2Slow },
    a3: { id: "a3", text: "你一生 為理想無懼爭鬥", romanization: "nei5 jat1 sang1 wai6 lei5 soeng2 mou4 geoi6 zang1 dau3", slowAudioUrl: a3Slow },
    a4: { id: "a4", text: "感動我 一生每天去想你", romanization: "gam2 dung6 ngo5 jat1 sang1 mui5 tin1 heoi3 soeng2 nei5", slowAudioUrl: a4Slow },
    a5: { id: "a5", text: "每一天 在路上艱苦奔波", romanization: "mui5 jat1 tin1 zoi6 lou6 soeng6 gaan1 fu2 ban1 bo1", slowAudioUrl: a5Slow },
    a6: { id: "a6", text: "留下了 許多許多血汗", romanization: "lau4 haa6 liu5 heoi2 do1 heoi2 do1 hyut3 hon6", slowAudioUrl: a6Slow },
    a7: { id: "a7", text: "在這刻 迷途在遠方他鄉", romanization: "zoi6 ze2 hak1 mai4 tou4 zoi6 jyun5 fong1 taa1 hoeng1", slowAudioUrl: a7Slow },
    a8: { id: "a8", text: "感謝你 歌聲裡伴我跨過", romanization: "gam2 ze6 nei5 go1 sing1 leoi5 bun6 ngo5 kwaa3 gwo3", slowAudioUrl: a8Slow },
    b1: { id: "b1", text: "朋友 與你分隔天共地", romanization: "pang4 jau5 jyu5 nei5 fan1 gaak3 tin1 gung6 dei6", slowAudioUrl: b1Slow },
    b2: { id: "b2", text: "緣分 讓我跟你相識過", romanization: "jyun4 fan6 joeng6 ngo5 gan1 nei5 soeng1 sik1 gwo3", slowAudioUrl: b2Slow },
    b3: { id: "b3", text: "朋友 與我在這天空裡", romanization: "pang4 jau5 jyu5 ngo5 zoi6 ze2 tin1 hung1 leoi5", slowAudioUrl: b3Slow },
    b4: { id: "b4", text: "在這空間高歌歌唱熱愛的歌", romanization: "zoi6 ze2 hung1 gaan1 gou1 go1 go1 coeng3 jit6 oi3 dik1 go1", slowAudioUrl: b4Slow },
    c1: { id: "c1", text: "每首相依的心 灰色軌跡 真的愛你 歲月無聲", romanization: "mui5 sau2 soeng1 ji1 dik1 sam1 fui1 sik1 gwai2 zik1 zan1 dik1 oi3 nei5 seoi3 jyut6 mou4 sing1", slowAudioUrl: c1Slow },
    c2: { id: "c2", text: "再見理想 冷雨夜 可知道 喜歡你", romanization: "zoi3 gin3 lei5 soeng2 laang5 jyu5 je6 ho2 zi1 dou3 hei2 fun1 nei5", slowAudioUrl: c2Slow },
    c3: { id: "c3", text: "登入了 每天我們的天空裡", romanization: "dang1 jap6 liu5 mui5 tin1 ngo5 mun4 dik1 tin1 hung1 leoi5", slowAudioUrl: c3Slow },
    c4: { id: "c4", text: "唱出聲音 不再猶豫 海闊天空 想你", romanization: "coeng3 ceot1 sing1 jam1 bat1 zoi3 jau4 jyu6 hoi2 fut3 tin1 hung1 soeng2 nei5", slowAudioUrl: c4Slow },
    c5: { id: "c5", text: "唱出聲音 不再猶豫 海闊天空", romanization: "coeng3 ceot1 sing1 jam1 bat1 zoi3 jau4 jyu6 hoi2 fut3 tin1 hung1", slowAudioUrl: c5Slow },
    c6: { id: "c6", text: "真的想你", romanization: "zan1 dik1 soeng2 nei5", slowAudioUrl: c6Slow },
    d1: { id: "d1", text: "情人遙望祝你愉快", romanization: "cing4 jan4 jiu4 mong6 zuk1 nei5 jyu4 faai3", slowAudioUrl: d1Slow },
    d2: { id: "d2", text: "無悔這一生", romanization: "mou4 fui3 ze2 jat1 sang1", slowAudioUrl: d2Slow },
    d3: { id: "d3", text: "和平與愛 大地", romanization: "wo4 ping4 jyu5 oi3 daai6 dei6", slowAudioUrl: d3Slow },
  },
  sections: [
    {
      id: "verse1",
      title: "主歌一",
      note: "开头 54 秒为海浪声与粤语口白致敬家驹，点任意句可直接跳过口白开唱",
      lines: [
        L("a1", 54.5, 60.2),
        L("a2", 60.2, 66.2),
        L("a3", 66.2, 72.0),
        L("a4", 72.0, 78.5),
        L("a5", 78.5, 84.2),
        L("a6", 84.2, 90.2),
        L("a7", 90.2, 96.2),
        L("a8", 96.2, 102.5),
      ],
    },
    {
      id: "pre1",
      title: "預副歌一",
      lines: [
        L("b1", 102.5, 108.5),
        L("b2", 108.5, 114.5),
        L("b3", 114.5, 120.5),
        L("b4", 120.5, 126.2),
      ],
    },
    {
      id: "chorus1",
      title: "副歌一 · Beyond 歌名串燒",
      lines: [
        L("c1", 126.2, 133.0),
        L("c2", 133.0, 138.8),
        L("c3", 138.8, 144.8),
        L("c4", 144.8, 153.5),
      ],
    },
    {
      id: "verse2",
      title: "主歌二",
      lines: [
        L("a1", 156.8, 162.5),
        L("a2", 162.5, 168.5),
        L("a7", 168.5, 174.5),
        L("a8", 174.5, 180.5),
      ],
    },
    {
      id: "pre2",
      title: "預副歌二",
      lines: [
        L("b1", 180.5, 186.5),
        L("b2", 186.5, 192.5),
        L("b3", 192.5, 198.5),
        L("b4", 198.5, 204.5),
      ],
    },
    {
      id: "chorus2",
      title: "副歌二",
      lines: [
        L("c1", 204.5, 211.2),
        L("c2", 211.2, 217.0),
        L("c3", 217.0, 223.0),
        L("c4", 223.0, 231.5),
      ],
    },
    {
      id: "bridge",
      title: "橋段",
      note: "串联《情人》《遙望》《祝你愉快》《無悔這一生》《和平與愛》《大地》",
      lines: [
        L("d1", 232.2, 237.8),
        L("d2", 237.8, 241.0),
        L("d3", 241.0, 249.5),
      ],
    },
    {
      id: "chorus3",
      title: "副歌三 · 尾段大合唱",
      note: "副歌再连唱两遍，最后以「真的想你」收尾",
      lines: [
        L("c1", 249.5, 256.2),
        L("c2", 256.2, 262.0),
        L("c3", 262.0, 268.0),
        L("c4", 268.0, 276.2),
        L("c1", 276.5, 283.0),
        L("c2", 283.0, 288.8),
        L("c3", 288.8, 294.8),
        L("c5", 294.8, 300.8),
        L("c6", 308.5, 315.5),
      ],
    },
  ],
  guide: {
    title: "粤拼声调速览与本曲亮点",
    lines: [
      "1 高平 · 2 高升 · 3 中平 · 4 低降 · 5 低升 · 6 低平（例：我 ngo5、們 mun4、的 dik1、天 tin1、空 hung1）。",
      "这首把十余首 Beyond 经典歌名写进副歌和桥段，学会这首等于一口气记住一串港乐名曲的粤语读法。",
      "本曲易错读音：猶豫 jau4 jyu6（豫读 6 声）、愉快 jyu4 faai3（愉读 4 声）、相依 soeng1 ji1、緣分 jyun4 fan6、跨過 kwaa3 gwo3。",
      "入声短促收尾：血 hyut3、刻 hak1、隔 gaak3、識 sik1、熱 jit6、跡 zik1、入 jap6、闊 fut3、祝 zuk1。",
    ],
  },
  footerNotes: [
    "歌词与全部 37 句时间轴按本地 5:49 原唱音频逐句实听对齐整理，粤拼为标准 Jyutping；慢读为香港粤语合成语音（zh-HK）。原唱取自本地音频，仅供个人学习。",
  ],
};
