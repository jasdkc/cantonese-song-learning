// 歌曲注册表：页面从这里取歌。新增一首歌 = 在 songs/ 下加一份
// SongConfig 配置文件，再把 import 加进下面的 SONGS 数组，
// 播放器/歌词列表/进度存储都不用改（进度按歌曲 id 自动隔离）。
// 语言差异（粤语粤拼+合成慢读 / 闽南语台罗+原唱慢放）都在配置里声明。
// 步骤详见同目录 README.md。

import { ganAiGanZuo } from "./gan-ai-gan-zuo";
import { huanghouDadaoDong } from "./huanghou-dadao-dong";
import { huoChe } from "./huo-che";
import { langZiHuiTou } from "./lang-zi-hui-tou";
import { shouDu } from "./shou-du";
import { woMenDeTianKong } from "./wo-men-de-tian-kong";
import { wuLai } from "./wu-lai";
import { wuTiaoJian } from "./wu-tiao-jian";
import { yiShengSuoAi } from "./yi-sheng-suo-ai";
import { yueBanXiaoYeQu } from "./yue-ban-xiao-ye-qu";
import { zhenDeAiNi } from "./zhen-de-ai-ni";
import type { SongConfig } from "./types";

export const SONGS: SongConfig[] = [
  ganAiGanZuo,
  huanghouDadaoDong,
  huoChe,
  shouDu,
  zhenDeAiNi,
  yueBanXiaoYeQu,
  yiShengSuoAi,
  wuLai,
  wuTiaoJian,
  woMenDeTianKong,
  langZiHuiTou,
];

export type {
  FlatLine,
  SlowMode,
  SongConfig,
  SongLanguage,
  SongLine,
  SongPhrase,
  SongSection,
} from "./types";
export { flattenSong, fmtTime, sectionStartIndex } from "./types";
