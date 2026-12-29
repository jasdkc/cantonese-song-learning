# AGENTS.md — 仓库规则

粤语/闽南语学唱页，私有自用。交接背景、红线与回报格式见 `HANDOFF.md`，
先读它再动手。工作日志见 `AGENT_WORKLOG.md`，每轮工作、关键决策与
验证结果必须追加进去。

## 红线（摘要，详见 HANDOFF.md）

- 粤语慢读只用 Microsoft Edge TTS 具名香港语音预生成；禁用
  speechSynthesis 和不支持粤语的 TTS；交付前逐条核对读音内容。
- 闽南语绝不用普通话/粤语冒充；无可靠合成时用原唱慢放并标注。
- 原唱音频不进仓库、不公开；仓库保持私有，不开 Pages。
- 交互不回退：点歌词跳原唱跟唱、卡片分演唱/读音两大点击区、
  顶部紧凑吸顶、进页面缓存音频、选歌面板可搜索/筛选。

## 结构

- 歌曲配置在 `client/src/songs/`，加歌只加配置并在 `index.ts` 注册，
  不改播放器组件（步骤见 `client/src/songs/README.md`）。
- 通用播放器在 `client/src/player/`，不认识具体歌曲和语言。
- 本项目原为 Muse TypeScript web artifact（`space.json`），依赖
  `@hatch/space-sdk`；构建方式与音频放置路径见 `README.md`。
  不要手改构建产物目录。
