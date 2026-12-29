// 轻量简繁归一 + 拼音/首字母/歌词多维匹配，无需引入重型词库。
// 让大陆简体用户输入「陈奕迅」「无条件」「真的爱你」「浪子回头」「wtj」「zdan」
// 或歌词关键词（「苦海」「海阔天空」）都能瞬间命中繁体歌名/歌手。

import type { SongConfig } from "./songs";

// 空格分隔的「繁简」字对，避免长字符串错位；覆盖常见港台歌名、歌手与歌词用字。
const T2S_TOKENS = `
愛爱 惡恶 礙碍 襖袄 罷罢 擺摆 辦办 幫帮 綁绑 飽饱 寶宝 報报 備备 貝贝 輩辈
筆笔 畢毕 閉闭 邊边 編编 變变 辯辩 標标 補补 財财 參参 殘残 燦灿 艙舱 側侧
層层 產产 長长 場场 廠厂 暢唱 車车 徹彻 塵尘 襯衬 稱称 誠诚 馳驰 齒齿 衝冲
蟲虫 籌筹 醜丑 儲储 處处 觸触 傳传 創创 詞词 辭辞 聰聪 從从 叢丛 錯错 達达
帶带 擔担 單单 黨党 導导 燈灯 敵敌 遞递 點点 電电 墊垫 訂订 丟丢 東东 動动
鬥斗 獨独 讀读 賭赌 斷断 隊队 對对 頓顿 奪夺 額额 兒儿 爾尔 發发 罰罚 煩烦
範范 販贩 訪访 飛飞 廢废 費费 紛纷 墳坟 奮奋 風风 鳳凤 膚肤 輔辅 複复 負负
婦妇 該该 蓋盖 幹干 趕赶 綱纲 鋼钢 個个 給给 貢贡 溝沟 購购 構构 顧顾 關关
觀观 貫贯 廣广 規规 歸归 龜龟 貴贵 國国 過过 還还 漢汉 號号 闔阖 賀贺 鶴鹤
紅红 鴻鸿 後后 護护 畫画 劃划 懷怀 壞坏 歡欢 環环 緩缓 換换 喚唤 黃黄 輝辉
毀毁 彙汇 會会 繪绘 渾浑 獲获 貨货 擊击 機机 積积 雞鸡 極极 輯辑 幾几 紀纪
記记 繼继 際际 劑剂 濟济 價价 駕驾 堅坚 間间 艱艰 監监 箋笺 減减 檢检 簡简
見见 劍剑 艦舰 漸渐 薦荐 將将 獎奖 講讲 蔣蒋 醬酱 膠胶 澆浇 驕骄 嬌娇 繳缴
腳脚 覺觉 節节 潔洁 結结 傑杰 屆届 進进 盡尽 緊紧 錦锦 僅仅 謹谨 經经 驚惊
競竞 鏡镜 舊旧 舉举 據据 劇剧 離离 捲卷 決决 訣诀 絕绝 軍军 開开 凱凯 顆颗
殼壳 課课 墾垦 懇恳 誇夸 塊块 寬宽 礦矿 虧亏 擴扩 闊阔 蠟蜡 來来 賴赖 蘭兰
攔拦 欄栏 藍蓝 覽览 懶懒 爛烂 撈捞 勞劳 樂乐 淚泪 類类 禮礼 麗丽 勵励 歷历
曆历 聯联 憐怜 簾帘 蓮莲 連连 戀恋 練练 煉炼 糧粮 兩两 輛辆 療疗 遼辽 獵猎
鄰邻 臨临 靈灵 嶺岭 領领 劉刘 瀏浏 龍龙 籠笼 樓楼 盧卢 蘆芦 爐炉 魯鲁 陸陆
錄录 祿禄 慮虑 濾滤 綠绿 論论 羅罗 邏逻 媽妈 瑪玛 碼码 買买 賣卖 邁迈 麥麦
滿满 瞞瞒 貓猫 貿贸 麼么 沒没 悶闷 門门 們们 夢梦 彌弥 謎谜 綿绵 緬缅 麵面
廟庙 滅灭 鳴鸣 銘铭 鬧闹 內内 擬拟 妳你 釀酿 鳥鸟 聶聂 寧宁 農农 濃浓 歐欧
盤盘 龐庞 賠赔 噴喷 鵬鹏 蘋苹 評评 憑凭 潑泼 撲扑 僕仆 譜谱 淒凄 齊齐 騎骑
豈岂 啟启 氣气 棄弃 簽签 謙谦 潛潜 淺浅 槍枪 牆墙 搶抢 喬乔 橋桥 翹翘 竅窍
親亲 輕轻 傾倾 慶庆 窮穷 驅驱 趨趋 區区 權权 勸劝 卻却 確确 讓让 饒饶 擾扰
熱热 認认 榮荣 銳锐 潤润 灑洒 賽赛 傘伞 喪丧 掃扫 澀涩 殺杀 紗纱 傷伤 賞赏
燒烧 設设 攝摄 紳绅 審审 滲渗 聲声 繩绳 勝胜 聖圣 師师 詩诗 濕湿 時时 實实
識识 駛驶 勢势 視视 飾饰 試试 壽寿 獸兽 書书 輸输 贖赎 術术 樹树 數数 帥帅
雙双 誰谁 稅税 順顺 說说 碩硕 絲丝 飼饲 鬆松 蘇苏 訴诉 肅肃 雖虽 隨随 歲岁
孫孙 損损 縮缩 鎖锁 臺台 態态 壇坛 談谈 譚谭 嘆叹 湯汤 燙烫 濤涛 討讨 騰腾
體体 條条 調调 貼贴 鐵铁 廳厅 聽听 銅铜 統统 頭头 圖图 塗涂 團团 頹颓 脫脱
襪袜 彎弯 灣湾 頑顽 萬万 網网 衛卫 為为 爲为 僞伪 偽伪 韋韦 違违 維维 偉伟
緯纬 謂谓 溫温 聞闻 紋纹 穩稳 問问 窩窝 烏乌 無无 蕪芜 吳吴 霧雾 誤误 犧牺
錫锡 習习 襲袭 係系 細细 戲戏 蝦虾 峽峡 狹狭 廈厦 嚇吓 鮮鲜 纖纤 賢贤 閑闲
閒闲 顯显 險险 縣县 現现 獻献 線线 憲宪 鄉乡 響响 項项 蕭萧 銷销 曉晓 嘯啸
協协 脅胁 寫写 瀉泻 謝谢 興兴 鏽锈 繡绣 虛虚 許许 緒绪 續续 軒轩 懸悬 選选
學学 尋寻 訊讯 訓训 壓压 鴉鸦 啞哑 亞亚 訝讶 煙烟 嚴严 顏颜 鹽盐 艷艳 豔艳
厭厌 驗验 養养 樣样 搖摇 遙遥 藥药 爺爷 葉叶 頁页 業业 醫医 儀仪 遺遗 億亿
憶忆 藝艺 議议 譯译 異异 陰阴 銀银 飲饮 隱隐 應应 鷹鹰 營营 瑩莹 蠅蝇 贏赢
擁拥 詠咏 優优 憂忧 郵邮 猶犹 遊游 誘诱 與与 語语 禦御 願愿 約约 閱阅 悅悦
躍跃 雲云 勻匀 韻韵 運运 蘊蕴 雜杂 災灾 載载 暫暂 讚赞 贊赞 臟脏 髒脏 鑿凿
責责 擇择 澤泽 贈赠 閘闸 詐诈 張张 漲涨 帳帐 賬账 趙赵 這这 貞真 針针 偵侦
診诊 鎮镇 陣阵 掙挣 睜睁 證证 織织 職职 執执 紙纸 誌志 製制 質质 鍾钟 鐘钟
終终 種种 腫肿 眾众 軸轴 晝昼 皺皱 豬猪 諸诸 築筑 燭烛 矚瞩 貯贮 駐驻 專专
磚砖 轉转 賺赚 裝装 壯壮 狀状 準准 濁浊 總总 縱纵 鄒邹 組组 鑽钻 陳陈 鄭郑
鄧邓 謝谢 楊杨 駒驹 強强 裡里 裏里 著着 閩闽 粵粤 嫻娴 鳳凤
`.trim().split(/\s+/);

const T2S_MAP = new Map<string, string>();
for (const pair of T2S_TOKENS) {
  if (pair.length === 2) T2S_MAP.set(pair[0], pair[1]);
}

/** 归一化文本：繁体转简体、转小写、去掉声调符号。 */
export function normalizeForSearch(input: string): string {
  const folded = input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  let out = "";
  for (const ch of folded) {
    out += T2S_MAP.get(ch) ?? ch;
  }
  return out;
}

/** 提取空白/连字符分隔词的首字母（如 "wu-tiao-jian" -> "wtj"）。 */
function initialsOf(slugOrRoman: string): string {
  return slugOrRoman
    .toLowerCase()
    .replace(/[0-9]/g, "")
    .split(/[\s\-·.,!?/]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("");
}

export interface SongSearchIndex {
  /** 主索引：歌名、歌手、拼音/粤拼/台罗、首字母、语言、专辑信息。 */
  primary: string;
  /** 紧凑无空格主索引（支持连打拼音如 wutiaojian / zhendeaini / wtj）。 */
  compact: string;
  /** 次级索引：全部不重复歌词（支持凭一句歌词找歌）。 */
  lyrics: string;
}

export function buildSongSearchIndex(song: SongConfig): SongSearchIndex {
  const slugWords = song.id.replace(/-/g, " ");
  const slugNoDash = song.id.replace(/-/g, "");
  const slugInitials = initialsOf(song.id);
  const romanPlain = normalizeForSearch(song.titleRomanization ?? "").replace(/[0-9]/g, "");
  const romanInitials = initialsOf(romanPlain);

  const primaryParts = [
    song.title,
    normalizeForSearch(song.title),
    song.artist,
    normalizeForSearch(song.artist),
    song.albumInfo ?? "",
    normalizeForSearch(song.albumInfo ?? ""),
    song.languageLabel,
    normalizeForSearch(song.languageLabel),
    song.romanizationLabel,
    slugWords,
    slugNoDash,
    slugInitials,
    romanPlain,
    romanPlain.replace(/\s+/g, ""),
    romanInitials,
  ];
  const primary = primaryParts.join(" ").toLowerCase();
  const compact = primary.replace(/[\s\-·《》()（）]/g, "");

  const lyrics = normalizeForSearch(
    Object.values(song.phrases)
      .map((p) => p.text)
      .join(" "),
  );

  return { primary, compact, lyrics };
}

export type SearchMatchKind = "none" | "primary" | "lyric";

/**
 * 判断一首歌是否命中搜索词（支持空格分词 AND 匹配、简繁通搜、拼音/首字母、歌词兜底）。
 */
export function matchSongQuery(
  index: SongSearchIndex,
  rawQuery: string,
): SearchMatchKind {
  const q = normalizeForSearch(rawQuery).trim();
  if (!q) return "primary";
  const tokens = q.split(/\s+/).filter(Boolean);

  const hitPrimary = tokens.every((tok) => {
    const cleanTok = tok.replace(/[\s\-·《》()（）]/g, "");
    return index.primary.includes(tok) || (cleanTok.length > 0 && index.compact.includes(cleanTok));
  });
  if (hitPrimary) return "primary";

  const hitLyrics = tokens.every((tok) => index.lyrics.includes(tok));
  if (hitLyrics) return "lyric";

  return "none";
}

/** 提取用于「按歌手分组」的主歌手名（如「羅大佑 · 蔣志光」归入「羅大佑」）。 */
export function primaryArtistOf(song: SongConfig): string {
  return song.artist.split(/\s*[·・/、&,]\s*/)[0]?.trim() || song.artist;
}
