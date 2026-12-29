# AGENTS.md — 仓库规则

粤语/闽南语学唱页。交接背景、红线与回报格式见 `HANDOFF.md`，
先读它再动手。工作日志见 `AGENT_WORKLOG.md`，每轮工作、关键决策与
验证结果必须追加进去。

## 红线（摘要，详见 HANDOFF.md）

- 粤语慢读只用 Microsoft Edge TTS 具名香港语音预生成；禁用
  speechSynthesis 和不支持粤语的 TTS；交付前逐条核对读音内容。
- 闽南语绝不用普通话/粤语冒充；无可靠合成时用原唱慢放并标注。
- 音频文件未随仓库推送，克隆后按 README 路径放置。
- 交互不回退：点歌词跳原唱跟唱、卡片分演唱/读音两大点击区、
  顶部紧凑吸顶、进页面缓存音频、选歌面板可搜索/筛选。

## 结构

- 歌曲配置在 `client/src/songs/`，加歌只加配置并在 `index.ts` 注册，
  不改播放器组件（步骤见 `client/src/songs/README.md`）。
- 通用播放器在 `client/src/player/`，不认识具体歌曲和语言。
- 本项目原为 Muse TypeScript web artifact（`space.json`），依赖
  `@hatch/space-sdk`；构建方式与音频放置路径见 `README.md`。
  不要手改构建产物目录。

## 协作开发模式（Jason 2026-12-29 定，适用于全部项目）

本仓库由多个 Agent（Muse、Antigravity 等）协作开发。每个 Agent
干完活必须留下记录，让下一个 Agent 随时知道「已经干了什么、
还需要干什么」；所有 Agent 采用同一套方式。

- **开工前**：先读 `AGENTS.md`、`AGENT_WORKLOG.md` 最新条目、
  `HANDOFF.md`（如有），并 pull / 同步远端最新代码；确认工作区
  干净、与远端同步，避免重复劳动或覆盖他人改动。
- **先看待办再动手**：接手时先看 `AGENT_WORKLOG.md` 与
  `HANDOFF.md` 里的待办/遗留事项，确认状态后再开始新工作。
- **每轮结束必须留痕**：向 `AGENT_WORKLOG.md` 末尾追加一条
  （不删除、不改写旧记录），写清：日期、Agent 名称、本轮做了
  什么、关键决策及理由、验证结果（构建/测试/实测）、提交号、
  遗留问题与下一步待办。只读调研、没改代码也要简短记录；
  需要纠正时追加「更正」，不删历史。
- **待办状态写明确**：未开始 / 进行中 / 阻塞（写清原因）/
  待 Jason 验收，不要让下一个 Agent 靠猜。
- **交接时更新 `HANDOFF.md`**：背景、现状、待办、红线、
  回报格式保持最新。
- **提交规范**：commit message 写清做了什么；不要强推
  （force push）；push 被拒先 fetch 并合并/变基解决冲突再推。
