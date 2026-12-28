# 如何添加一首新歌（粤语 / 闽南语）

播放器与歌词列表是通用组件（`client/src/player/`），不认识任何具体歌曲，
也不认识具体语言。一首歌就是 `client/src/songs/` 下的一份 `SongConfig`
配置（类型见 `types.ts`），语言差异全部在配置里声明：

| | 粤语歌 | 闽南语（台语）歌 |
| --- | --- | --- |
| `language` | `"cantonese"` | `"hokkien"` |
| 拼音 `romanization` | 粤拼 Jyutping（声调数字） | 台罗拼音（声调符号） |
| `slowMode` | `"tts"`：预生成香港粤语合成慢读 | `"original-slow"`：原唱该句降速慢放 |
| 参考配置 | `gan-ai-gan-zuo.ts`、`huanghou-dadao-dong.ts`、`shou-du.ts` | `huo-che.ts` |

闽南语为什么不用合成慢读：可用的 TTS（Edge TTS 等）没有闽南语语音，
用普通话/粤语读闽南语歌词是错的。右侧「慢放」区把原唱该句降速
（默认 0.65 倍，可调 0.5/0.65/0.8），句末自动停，听原唱咬字。

## 步骤

1. **准备原唱音频**：把音频文件放进 `client/src/assets/`（如 `xxx.mp3`），
   在配置里 `import audioUrl from "../assets/xxx.mp3"`。
   先核对音频内容与歌名对应（抽听/转写片段、时长与同步歌词版本比对），
   确认音频版本与歌词时间戳是同一版本（专辑版/现场版时长不同会对不齐）。

2. **声明语言**：填 `language`、`languageLabel`（如「粤语」「闽南语（台语）」）、
   `romanizationLabel`（「粤拼」/「台罗拼音」）、`slowMode`。
   顶部歌单、标题标签、拼音开关、慢读区文案都会按这些字段自动适配。

3. **逐句歌词 + 拼音**：把不重复的句子写进 `phrases`，每句一个 id（如 `a1`、`b1`），
   含歌词 `text`（粤语用繁体，闽南语用台语汉字）和本曲拼音系统的 `romanization`。
   重复出现的句子共用同一个 id，「已会」标记一次全曲生效。
   闽南语用字/台罗可参考臺語歌真正正字歌詞網（taigilyrics.kiantiong.com）。

4. **慢读**（仅粤语歌）：用香港粤语语音（如 Edge TTS `zh-HK-HiuGaaiNeural`）
   逐句预生成 mp3，放进 `client/src/assets/tts-<歌名>/`，在 phrase 上填 `slowAudioUrl`。
   不要用设备端 speechSynthesis——没有粤语语音包的手机会回退成普通话。
   闽南语歌跳过这步，`slowMode: "original-slow"` 即可，不用填 `slowAudioUrl`。

5. **分段时间轴**：`sections` 按主歌/预副歌/副歌/桥段分段，每行
   `L("a1", 起始秒, 结束秒)` 是该句在原唱音频中的一次出现。
   同步歌词时间戳可从 LRCLIB 等来源取，再按音频实际时长核对偏移。

6. **拼音速览**（推荐）：在 `guide` 里写本曲拼音系统的速览（折叠区展示），
   如粤拼声调数字、台罗声调符号与易错词。

7. **注册**：在 `songs/index.ts` 的 `SONGS` 数组里加上新配置。
   顶部选歌面板自动出现这首歌（带语言标签与已会进度，可搜索/按语言筛选）；「已会」进度按歌曲 id 自动隔离
   （存储键为 `<songId>:<phraseId>`），本地缓存按歌加载，都不用改服务端。

## 配置字段

见 `types.ts` 中 `SongConfig` 的注释：`id`（kebab-case，全局唯一）、
`title`/`titleRomanization`/`artist`/`albumInfo`、`language`/`languageLabel`/
`romanizationLabel`/`slowMode`、`audioUrl`、`durationHint`、`phrases`、
`sections`，以及可选的 `guide`、页脚来源说明 `footerNotes` / `reference`。
