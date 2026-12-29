// 《浪子回頭》茄子蛋 (2017, 《卡通人物》, 黃奇斌詞曲) — 闽南语（台语）歌配置，
// 与《火車》采用相同的闽南语处理方式：
// - 歌词按台湾教育部推荐台语正字书写（如 薰、焦、一工、𤆬某囝、緣投、糞埽、佇、橫直、敢若、干焦、鬥陣、跋），
//   拼音采用标准台罗拼音（臺灣閩南語羅馬字拼音方案），声调符号标在元音上。
// - 慢读绝不用普通话/粤语合成语音冒充，采用 slowMode: "original-slow"，点右侧「慢放」
//   直接降速播放黄奇斌原唱该句，句末自动暂停。
// 时间戳来自 LRCLIB 同步歌词（259.42 秒版），经全曲实听核对与本地原唱音频
// （259.42 秒）严丝合缝对齐（0.0 秒偏移）。

import audioUrl from "../assets/lang-zi-hui-tou.mp3";
import type { SongConfig, SongLine } from "./types";

const L = (phraseId: string, start: number, end: number): SongLine => ({
  phraseId,
  start,
  end,
});

export const langZiHuiTou: SongConfig = {
  id: "lang-zi-hui-tou",
  title: "浪子回頭",
  titleRomanization: "lōng-tsú huê-thâu",
  artist: "茄子蛋",
  albumInfo: "2017《卡通人物》· 黃奇斌詞曲",
  language: "hokkien",
  languageLabel: "闽南语（台语）",
  romanizationLabel: "台罗拼音",
  slowMode: "original-slow",
  audioUrl,
  durationHint: 259,
  phrases: {
    a1: { id: "a1", text: "薰一支一支一支咧點", romanization: "hun tsi̍t-ki tsi̍t-ki tsi̍t-ki leh tiám" },
    a2: { id: "a2", text: "酒一杯一杯一杯咧焦", romanization: "tsiú tsi̍t-pue tsi̍t-pue tsi̍t-pue leh ta" },
    a3: { id: "a3", text: "請你愛體諒我", romanization: "tshiánn lí ài thé-liōng guá" },
    a4: { id: "a4", text: "我酒量無好 莫共我創空", romanization: "guá tsiú-liōng bô hó, mài kā guá tshòng-khang" },
    a5: { id: "a5", text: "時間一工一工一工咧走", romanization: "sî-kan tsi̍t-kang tsi̍t-kang tsi̍t-kang leh tsáu" },
    a6: { id: "a6", text: "汗一滴一滴一滴咧流", romanization: "kuānn tsi̍t-tih tsi̍t-tih tsi̍t-tih leh lâu" },
    a7: { id: "a7", text: "有一工 咱攏老 𤆬某囝鬥陣", romanization: "ū tsi̍t-kang, lán lóng lāu, tshuā bóo-kiánn tàu-tīn" },
    a8: { id: "a8", text: "浪子回頭", romanization: "lōng-tsú huê-thâu" },
    b1: { id: "b1", text: "親愛的 可愛的 緣投的朋友", romanization: "tshin-ài--ê, khó-ài--ê, iân-tâu--ê, pîng-iú" },
    b2: { id: "b2", text: "糞埽的 無品的 無路用的朋友", romanization: "pùn-sò--ê, bô-phín--ê, bô-lōo-iōng--ê, pîng-iú" },
    c1: { id: "c1", text: "佇坎坷的路 騎我兩光摩托車", romanization: "tī khám-khia̍t ê lōo, khiâ guá lióng-kong oo-tóo-bái" },
    c2: { id: "c2", text: "橫直我的人生 敢若狗屎", romanization: "huâinn-ti̍t guá ê jîn-sing, kán-ná káu-sái" },
    c3: { id: "c3", text: "我無錢無某無囝 干焦一條命", romanization: "guá bô tsînn bô bóo bô kiánn, kan-na tsi̍t tiâu miā" },
    c4: { id: "c4", text: "朋友啊 鬥陣來跋", romanization: "pîng-iú--ah, tàu-tīn lâi pua̍h" },
    d1: { id: "d1", text: "𤆬某囝鬥陣", romanization: "tshuā bóo-kiánn tàu-tīn" },
  },
  sections: [
    {
      id: "verse1",
      title: "主歌一 · 鋼琴清唱",
      note: "几乎无前奏，0:00.5 直接进人声；唱完后有约 40 秒电吉他间奏",
      lines: [
        L("a1", 0.54, 4.47),
        L("a2", 4.47, 8.47),
        L("a3", 8.47, 12.48),
        L("a4", 12.48, 16.43),
        L("a5", 16.43, 20.43),
        L("a6", 20.43, 24.48),
        L("a7", 24.48, 34.5),
        L("a8", 34.96, 38.8),
      ],
    },
    {
      id: "pre",
      title: "朋友段",
      lines: [
        L("b1", 78.42, 85.97),
        L("b2", 85.97, 92.72),
      ],
    },
    {
      id: "chorus1",
      title: "副歌一",
      lines: [
        L("c1", 92.72, 96.56),
        L("c2", 96.56, 100.21),
        L("c3", 100.21, 103.77),
        L("c4", 103.77, 111.13),
      ],
    },
    {
      id: "verse2",
      title: "主歌二 · 全樂團",
      note: "唱完后有约 27 秒吉他 Solo",
      lines: [
        L("a1", 111.13, 114.76),
        L("a2", 114.76, 118.56),
        L("a3", 118.56, 122.41),
        L("a4", 122.41, 125.79),
        L("a5", 125.79, 129.64),
        L("a6", 129.64, 133.32),
        L("a7", 133.32, 140.17),
        L("a8", 140.17, 143.5),
      ],
    },
    {
      id: "chorus2",
      title: "副歌二",
      lines: [
        L("c1", 170.52, 173.83),
        L("c2", 173.83, 177.85),
        L("c3", 177.85, 181.24),
        L("c4", 181.24, 188.59),
      ],
    },
    {
      id: "outro",
      title: "尾段 · 齊唱收尾",
      note: "全曲仅 15 句不重复歌词，结尾连唱三遍「𤆬某囝鬥陣」后接钢琴尾奏",
      lines: [
        L("a1", 188.59, 192.39),
        L("a2", 192.39, 196.19),
        L("a3", 196.19, 199.96),
        L("a4", 199.96, 203.56),
        L("a5", 203.56, 207.23),
        L("a6", 207.23, 210.64),
        L("a7", 210.64, 217.8),
        L("d1", 218.24, 221.8),
        L("d1", 222.02, 225.2),
      ],
    },
  ],
  guide: {
    title: "台罗拼音速览与本曲台语词汇",
    lines: [
      "台罗拼音用符号标在元音上：á 高升、à 低降、â 高降、ā 中平、a̍ 入声短促，无符号为高平；-nn 为鼻化音（請 tshiánn、汗 kuānn、囝 kiánn）。",
      "常见台语口语词：薰 hun＝香烟、咧 leh＝正在、焦 ta＝喝干/干杯（原唱唱 ta，通俗字幕常写「乾」）、莫共我創空 mài kā guá tshòng-khang＝别整我/别给我挖坑。",
      "更多本曲高频词：一工 tsi̍t-kang＝一天、咱 lán＝咱们、𤆬某囝 tshuā bóo-kiánn＝带着老婆孩子、鬥陣 tàu-tīn＝一起、緣投 iân-tâu＝帅气、糞埽 pùn-sò＝垃圾。",
      "副歌地道词：佇 tī＝在、兩光 lióng-kong＝不靠谱/破旧、摩托車读日式借词 oo-tóo-bái、橫直 huâinn-ti̍t＝反正、敢若 kán-ná＝好像、干焦 kan-na＝仅仅/只有、跋 pua̍h＝赌一把/拼命。",
      "这首不设合成读音（绝不用普通话或粤语 TTS 冒充闽南语），右侧「慢放」为黄奇斌原唱降速慢放，跟着原唱咬字学最准确。",
    ],
  },
  footerNotes: [
    "歌词按台语推荐正字与台罗拼音整理，时间轴来自 LRCLIB 259 秒专辑版并已全曲实听对齐；「慢放」为原唱降速，不是合成读音。原唱取自本地音频，仅供个人学习。",
  ],
};
