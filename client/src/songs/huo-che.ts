// 《火車》羅大佑 (1991, 《原鄉》) — 闽南语（台语）歌配置，与粤语歌的针对性差异：
// - 拼音不用粤拼，改用台罗拼音（臺灣閩南語羅馬字拼音方案），逐句标注，
//   声调符号标在元音上（如 hué-tshia），歌词用字按台语汉字写法。
// - 慢读不用合成语音：edge-tts 等可用 TTS 没有闽南语语音，用普通话/粤语
//   读闽南语歌词是错的。右侧「慢放」区改为把原唱该句降速播放
//   （slowMode:"original-slow"），听的是罗大佑本人的咬字。
// 时间戳来自 LRCLIB 同步歌词（269 秒版）；用户上传的原唱音频时长 260.4 秒
// （尾奏淡出较短），尾段约 24 秒为器乐尾奏。
// 校准（2026-12-28，用户反馈音频比文字靠前）：对全部 48 句做波形对齐分析
// （人声频段能量 + 基频周期性，按时间戳对齐取平均），人声实际进入点比
// LRCLIB 时间戳早约 0.2–0.3 秒，前后半段一致、无随时间漂移，故全部
// 时间戳整体提前 0.3 秒（TIME_OFFSET），不做线性校准。

import audioUrl from "../assets/huo-che.mp3";
import type { SongConfig, SongLine } from "./types";

/** 相对 LRCLIB 原始时间戳的整体校准偏移（秒，负数=提前）。 */
const TIME_OFFSET = -0.3;

const L = (phraseId: string, start: number, end: number): SongLine => ({
  phraseId,
  start: Math.max(0, start + TIME_OFFSET),
  end: end + TIME_OFFSET,
});

export const huoChe: SongConfig = {
  id: "huo-che",
  title: "火車",
  titleRomanization: "hué-tshia",
  artist: "羅大佑",
  albumInfo: "1991《原鄉》· 李坤城填词",
  language: "hokkien",
  languageLabel: "闽南语（台语）",
  romanizationLabel: "台罗拼音",
  slowMode: "original-slow",
  audioUrl,
  durationHint: 260,
  phrases: {
    a1: { id: "a1", text: "火車火車 行對佗位去", romanization: "hué-tshia hué-tshia kiânn tuì tó-uī khì" },
    a2: { id: "a2", text: "爬去山頂拖甲咧喘氣", romanization: "peh khì suann-tíng thua kah leh tshuán-khuì" },
    a3: { id: "a3", text: "軁落塗跤恬恬假細膩", romanization: "nǹg lo̍h thôo-kha tiām-tiām ké sè-jī" },
    b1: { id: "b1", text: "台北台北 來到火車頭", romanization: "Tâi-pak Tâi-pak lâi-kàu hué-tshia-thâu" },
    b2: { id: "b2", text: "別人行李毋通放袂記", romanization: "pa̍t-lâng hîng-lí m̄-thang pàng buē-kì" },
    b3: { id: "b3", text: "報紙報紙 昨昏的消息", romanization: "pò-tsuá pò-tsuá tsa-hng ê siau-sit" },
    b4: { id: "b4", text: "便當便當迷人的氣味", romanization: "piān-tong piān-tong bê-lâng ê khì-bī" },
    c1: { id: "c1", text: "火車火車 藏對佗位去", romanization: "hué-tshia hué-tshia tshàng tuì tó-uī khì" },
    c2: { id: "c2", text: "歇佇山頂伴人咧過暝", romanization: "hioh tī suann-tíng phuānn lâng leh kuè mî" },
    c3: { id: "c3", text: "去公園中佮人講過去", romanization: "khì kong-hn̂g tiong kah lâng kóng kuè-khì" },
    d1: { id: "d1", text: "火車火車 你欲對佗去", romanization: "hué-tshia hué-tshia lí beh tuì tó khì" },
    d2: { id: "d2", text: "盤山過嶺甘心行落去", romanization: "puânn-suann-kuè-niá kam-sim kiânn lo̍h-khì" },
    d3: { id: "d3", text: "古早古早風神的志氣", romanization: "kóo-tsá kóo-tsá hong-sîn ê tsì-khì" },
    e1: { id: "e1", text: "想欲予阮 出外的人 飛向一個繁華世界", romanization: "siūnn-beh hōo gún tshut-guā ê lâng pue hiòng tsi̍t-ê huân-huâ sè-kài" },
    e2: { id: "e2", text: "一站一站 過過停停 男兒的天外天", romanization: "tsi̍t tsām tsi̍t tsām kuè-kuè thîng-thîng lâm-jî ê thinn-guā-thinn" },
    e3: { id: "e3", text: "想欲予阮 思念的人 看著阮的苦戀心情", romanization: "siūnn-beh hōo gún su-liām ê lâng khuànn-tio̍h gún ê khóo-luân sim-tsîng" },
    e4: { id: "e4", text: "一步一步 搖搖擺擺 故鄉的田邊", romanization: "tsi̍t pōo tsi̍t pōo iô-iô-pái-pái kòo-hiong ê tshân-pinn" },
    e5: { id: "e5", text: "想欲予阮 故鄉的人 看著阮的思念心情", romanization: "siūnn-beh hōo gún kòo-hiong ê lâng khuànn-tio̍h gún ê su-liām sim-tsîng" },
    e6: { id: "e6", text: "一步一步 搖搖擺擺 阮的老厝邊", romanization: "tsi̍t pōo tsi̍t pōo iô-iô-pái-pái gún ê lāu tshù-pinn" },
  },
  sections: [
    {
      id: "verse1",
      title: "主歌一",
      note: "前奏约 16 秒，人声从这里进",
      lines: [
        L("a1", 15.7, 19.3),
        L("a2", 19.3, 23.3),
        L("a1", 23.3, 27.2),
        L("a3", 27.2, 31.7),
        L("b1", 31.7, 35.4),
        L("b2", 35.4, 39.2),
        L("b3", 39.2, 43.2),
        L("b4", 43.2, 47.5),
      ],
    },
    {
      id: "verse2",
      title: "主歌二",
      lines: [
        L("c1", 47.5, 51.5),
        L("c2", 51.5, 55.6),
        L("c1", 55.6, 59.4),
        L("c3", 59.4, 63.3),
        L("d1", 63.3, 67.0),
        L("d2", 67.0, 70.8),
        L("d1", 70.8, 75.0),
        L("d3", 75.0, 78.9),
      ],
    },
    {
      id: "chorus1",
      title: "副歌一",
      lines: [
        L("e1", 78.9, 82.8),
        L("e2", 82.8, 86.5),
        L("e3", 86.5, 90.6),
        L("e4", 90.6, 94.3),
        L("e1", 94.3, 98.4),
        L("e2", 98.4, 102.4),
        L("e5", 102.4, 106.2),
        L("e6", 106.2, 109.1),
      ],
    },
    {
      id: "verse3",
      title: "主歌三",
      lines: [
        L("a1", 109.1, 114.4),
        L("a2", 114.4, 118.0),
        L("a1", 118.0, 122.0),
        L("a3", 122.0, 126.1),
        L("c1", 126.1, 129.1),
        L("c2", 129.1, 133.8),
        L("c1", 133.8, 137.8),
        L("c3", 137.8, 141.5),
      ],
    },
    {
      id: "chorus2",
      title: "副歌二",
      note: "唱完有约 29 秒间奏，之后副歌再来一遍收尾",
      lines: [
        L("e1", 141.5, 145.4),
        L("e2", 145.4, 149.3),
        L("e3", 149.3, 153.4),
        L("e4", 153.4, 157.1),
        L("e1", 157.1, 161.2),
        L("e2", 161.2, 164.9),
        L("e5", 164.9, 169.1),
        L("e6", 169.1, 175.9),
      ],
    },
    {
      id: "chorus3",
      title: "尾段副歌",
      note: "间奏后最后一遍，之后是器乐尾奏",
      lines: [
        L("e1", 204.7, 208.3),
        L("e2", 208.3, 212.1),
        L("e3", 212.1, 216.2),
        L("e4", 216.2, 220.0),
        L("e1", 220.0, 224.0),
        L("e2", 224.0, 227.9),
        L("e5", 227.9, 231.9),
        L("e6", 231.9, 235.9),
      ],
    },
  ],
  guide: {
    title: "台罗拼音速览（声调符号在元音上）",
    lines: [
      "台罗拼音（臺灣閩南語羅馬字拼音方案）：声调不用数字，用符号标在元音上——á 高升、à 低降、â 高降、ā 中平、a̍ 入声（短促），无符号是高平。例：火 hué、車 tshia、行 kiânn、去 khì。",
      "声母和普通话不一样：tsh 像普通话的 c（車 tshia）、ts 像 z（紙 tsuá）、kh/ph/th 是送气音（去 khì、伴 phuānn、天 thinn），b/g 是浊音（勿會 bē、阮 gún）。",
      "-nn 是鼻化音（行 kiânn、山 suann、伴 phuānn）；-p/-t/-k/-h 结尾是入声，短促收尾（別 pa̍t、一 tsi̍t、歇 hioh）。",
      "歌词里的台语词：阮 gún＝我们、佗位 tó-uī＝哪里、欲 beh＝要、予 hōo＝给/让、毋通 m̄-thang＝不要、昨昏 tsa-hng＝昨天、過暝 kuè-mê＝过夜、老厝邊 lāu tshù-pinn＝老邻居。",
      "这首没有合成读音：可用的语音合成没有闽南语，用普通话或粤语读会读错。右侧「慢放」是把原唱这一句降速播放，跟着罗大佑的咬字学最准。",
    ],
  },
  footerNotes: [
    "歌词与时间轴按 1991《原鄉》版整理（同步歌词来源 LRCLIB），时间戳已按这份音频整体提前 0.3 秒校准；用字按台语汉字，拼音为台罗拼音；「慢放」为原唱片段降速，不是合成读音。原唱为你上传的本地音频，仅供个人学习。",
  ],
  reference: {
    label: "臺語歌真正正字歌詞網",
    url: "https://taigilyrics.kiantiong.com/song/53",
  },
};
