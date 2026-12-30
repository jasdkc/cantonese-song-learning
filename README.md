# 粤语歌曲学习（Cantonese Song Learning）

逐句学唱粤语 / 闽南语歌曲的互动页面。每句歌词配拼音
（粤语用粤拼 Jyutping，闽南语用台罗拼音），点歌词主体跳到原唱该句跟唱，
点右侧「读音/慢放」区听慢读；可单句循环、段落定位、标记「已会」进度，
进页面后台缓存音频到本地。

当前歌单（共 11 首：9 首粤语 + 2 首闽南语）：

| 歌曲 | 语言 | 拼音 | 慢读方式 |
| --- | --- | --- | --- |
| 敢愛敢做（林子祥） | 粤语 | 粤拼 | 预生成香港粤语合成慢读 |
| 皇后大道東（羅大佑 · 蔣志光） | 粤语 | 粤拼 | 预生成香港粤语合成慢读 |
| 首都（羅大佑） | 粤语 | 粤拼 | 预生成香港粤语合成慢读 |
| 火車（羅大佑） | 闽南语（台语） | 台罗拼音 | 原唱该句降速慢放（无可靠闽南语 TTS） |
| 真的愛妳（Beyond） | 粤语 | 粤拼 | 预生成香港粤语合成慢读 |
| 月半小夜曲（李克勤） | 粤语 | 粤拼 | 预生成香港粤语合成慢读 |
| 一生所愛（盧冠廷 · 莫文蔚） | 粤语 | 粤拼 | 预生成香港粤语合成慢读 |
| 無賴（鄭中基） | 粤语 | 粤拼 | 预生成香港粤语合成慢读 |
| 無條件（陳奕迅） | 粤语 | 粤拼 | 预生成香港粤语合成慢读 |
| 我們的天空（黃藝明） | 粤语 | 粤拼 | 预生成香港粤语合成慢读 |
| 浪子回頭（茄子蛋） | 闽南语（台语） | 台罗拼音 | 原唱该句降速慢放（无可靠闽南语 TTS） |

## 文档索引

- `HANDOFF.md` — 交接文档（背景、现状、红线、待验收、回报格式），接手先读
- `AGENTS.md` — 仓库规则
- `AGENT_WORKLOG.md` — 工作日志（每轮工作与验证结果）
- `client/src/songs/README.md` — 加新歌步骤

## 模块化结构

- `client/src/songs/` — 每首歌一份 `SongConfig` 配置（歌词、拼音、时间戳、
  语言声明），类型见 `types.ts`，加新歌步骤见该目录 `README.md`。
  在 `songs/index.ts` 的 `SONGS` 数组注册后，选歌面板、已会进度、本地缓存
  自动适配，无需改 UI。
- `client/src/player/` — 通用播放器组件（`SongLearner`、`LyricsList`、
  `PlayerBar`、`useSongPlayer`），不认识具体歌曲和语言。
- `client/src/SongPicker.tsx` — 选歌面板（搜索、按语言筛选、每首已会进度）。
- `server/src/` — 「已会」进度存储（按歌曲 id 隔离）。
- `drizzle/` — 数据库迁移。

## 音频文件（不入仓库，本地自行放置）

原唱与慢读均为二进制音频文件，未随仓库推送
（`.gitignore` 已忽略）。克隆后需把音频放回以下位置才能构建运行：

原唱（`client/src/assets/`）：

- `client/src/assets/gan-ai-gan-zuo.m4a` — 《敢愛敢做》原唱
- `client/src/assets/huanghou-dadao-dong.mp3` — 《皇后大道東》原唱
- `client/src/assets/shou-du.mp3` — 《首都》原唱
- `client/src/assets/huo-che.mp3` — 《火車》原唱
- `client/src/assets/zhen-de-ai-ni.mp3` — 《真的愛妳》原唱
- `client/src/assets/yue-ban-xiao-ye-qu.mp3` — 《月半小夜曲》原唱
- `client/src/assets/yi-sheng-suo-ai.mp3` — 《一生所愛》原唱
- `client/src/assets/wu-lai.mp3` — 《無賴》原唱
- `client/src/assets/wu-tiao-jian.mp3` — 《無條件》原唱
- `client/src/assets/wo-men-de-tian-kong.mp3` — 《我們的天空》原唱
- `client/src/assets/lang-zi-hui-tou.mp3` — 《浪子回頭》原唱

粤语慢读（每句一个 mp3，文件名与歌词 phrase id 对应，共 216 句）：

- `client/src/assets/tts/` — 《敢愛敢做》35 句（a1–a7、b1–b6、c1–c9、d1–d8、e1–e5）
- `client/src/assets/tts-huanghou/` — 《皇后大道東》26 句（a1–a8、b1–b6、c1–c4、d1–d2、e1–e6）
- `client/src/assets/tts-shoudu/` — 《首都》29 句（a1–a4、b1–b8、c0–c6、d1–d8、i1–i2）
- `client/src/assets/tts-zhen-de-ai-ni/` — 《真的愛妳》17 句（a1–a6、b1–b2、c1–c6、d1–d3）
- `client/src/assets/tts-yue-ban-xiao-ye-qu/` — 《月半小夜曲》14 句（a1–a8、b1–b2、c1–c4）
- `client/src/assets/tts-yi-sheng-suo-ai/` — 《一生所愛》12 句（a1–a4、b1–b4、c1–c4）
- `client/src/assets/tts-wu-lai/` — 《無賴》29 句（a1–a8、b1–b4、c1–c8、d1–d5、e1–e4）
- `client/src/assets/tts-wu-tiao-jian/` — 《無條件》33 句（a1–a7、b1–b7、c1–c5、d1–d7、e1–e7）
- `client/src/assets/tts-wo-men-de-tian-kong/` — 《我們的天空》21 句（a1–a8、b1–b4、c1–c6、d1–d3）

慢读可用 Edge TTS 香港粤语语音（如 `zh-HK-HiuGaaiNeural`）逐句重新生成；
不要用设备端 speechSynthesis——没有粤语语音包的设备会回退成普通话。

## 本地运行

本项目是 Muse 的 TypeScript web artifact（`space.json`），依赖
`@hatch/space-sdk`（见 `package.json`，file: 指向 Muse 运行时），
在 Muse 环境内构建运行：

```sh
bun install
bun run build   # build:server + build:client
bun run typecheck
```

脱离 Muse 运行时单独部署需要自行替换 space-sdk 的服务端/存储层；
前端播放器与歌曲配置本身是标准 React + TypeScript，可独立移植。

姊妹站：[粤语拼音发音教学](https://jasdkc.github.io/cantonese-jyutping-learning/)（先学粤拼拼读再跟唱），站内歌单面板与顶栏有互链。
