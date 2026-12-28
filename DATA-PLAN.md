# Data Plan

## Context provenance
- `能够清晰地看到每一句歌词和对应的乐拼。点击歌词可以有对应的粤语发音…如果能把原歌曲的对应片段也支持点击发音，那就更好了` (verbatim request; 乐拼按粤拼 Jyutping 理解，逐句列表 + 点句慢读 + 原唱片段定位)
- `https://www.bilibili.com/video/BV1ZhaJ6vE3b/?spm_id_from=333.337.search-card.all.click&vd_source=bf1fb28e939eb4af541a41c824c87a6d 可以使用这个视频，把它音频版本缓存下来` (verbatim request; 不抽取/缓存版权音频，改用 B 站官方嵌入播放器按时间戳定位片段，效果等同且不侵权)
- Jason 粤语能日常交流但自认较差、不懂粤拼，讲解用普通话/简体中文 (standing context; 界面简体中文，粤拼带声调数字并附声调速览)

## Tested sources
### Bilibili 官方嵌入播放器 (用户提供的视频 BV1ZhaJ6vE3b)
**Used by**: client iframe (player.bilibili.com/player.html?bvid=BV1ZhaJ6vE3b&page=1&danmaku=0&t=<秒>&autoplay=1)
**Test command**: browser.open 用户原链接；web_artifacts.view_reference 嵌入地址及 t=62 版本
**Sample output**: 标题「林子祥《敢爱敢做》百万豪装录音棚大声听」，时长 04:57；t=62 截图显示副歌字幕，证明 t 参数定位有效且与歌词时间轴对齐（误差约 1 秒内）
**Processing**: 每句原唱按钮重载 iframe 到该句起始秒（提前 0.3s）自动播放，句末定时切回暂停态；保留原视频外链作兜底。自动播放可能静音开播，页面提示点播放器恢复音量。

### LRCLIB 同步歌词 (lrclib.net 免费免 key API)
**Used by**: build-time 固化逐句时间戳到 client 数据文件
**Test command**: `curl -s 'https://lrclib.net/api/search?track_name=敢爱敢做&artist_name=林子祥'`
**Sample output**: 专辑《花街70号》条目 duration=296s（视频 297s，吻合），syncedLyrics 99 行带 [mm:ss.xx] 时间戳，首句人声 00:22.73，副歌 01:02.56
**Processing**: 按句拆分（长句拆为两个短句并按字数比例分配句内时间），生成 start/end；重复段落（副歌尾段多次重复）逐次保留独立时间戳。

### 粤拼 Jyutping 对照
**Used by**: build-time 固化每句粤拼
**Test command**: browser.search「敢爱敢做 林子祥 歌词 粤拼 Jyutping」→ browser.open https://cantonese-culture.pages.dev/songs/dare-to-love-george-lam/
**Sample output**: 逐句繁体歌词 + Jyutping（如 gaai1 bin1 ziu1 gap1 dik1 ngo5），含主歌/预副歌/副歌；KKBOX 条目核对歌词版本差异
**Processing**: 采用与 LRCLIB 时间轴一致的专辑版歌词结构；该站未覆盖的第二段主歌与桥段粤拼按标准 Jyutping 逐字标注；歌词以繁体呈现（Jason 能流利读繁体，粤语歌词惯例），界面简体。

### 粤语慢读发音
**Used by**: client speechSynthesis (lang yue-Hant-HK / zh-HK，优先挑选粤语语音，语速可调)
**Test command**: `/opt/hatch/bin/tts speak --language yue` 探针
**Sample output**: 返回 zh_cn 普通话语音变体（avocado_v2:MAI_03_zh_cn），即内置 TTS 不支持粤语、会用普通话读错，不可用
**Processing**: 改用设备端粤语语音慢读（小米安卓 Google TTS 支持粤语）；若设备无粤语语音，页面明确提示并引导用原唱片段，不用普通话冒充。

## Long-term data behavior
- **Refresh policy**: 无外部数据刷新；歌词/粤拼/时间戳 build-time 固化，原唱经 B 站播放器实时播放
- **Growth**: 仅用户「已会」标记按句存入 DB (line_progress)，不增长内容
- **Ordering**: 按歌曲时间顺序分段（主歌/预副歌/副歌/第二段/桥段/尾段重复）
- **Time semantics**: 时间戳为视频内秒数，显示 mm:ss

## Rejected approaches
- **Tried**: 按用户说法把 B 站视频音频缓存下来嵌入页面
  **Why rejected**: 抽取并分发版权录音不合适；官方嵌入播放器 + t 参数定位可实现同样的逐句原唱片段播放
- **Tried**: 内置 TTS 预录每句发音
  **Why rejected**: 探针证明只会用普通话语音读粤语歌词，发音错误会误导学习；设备粤语语音 + 原唱对照更准

## 2026-12-28 修订：本地原唱 + 预生成粤语慢读
- 用户上传本地原唱音频 `~/workspace/user/files/upload.m4a`，称已购买版权、页面仅自己使用；已打包为 `client/src/assets/gan-ai-gan-zuo.m4a`，HTML5 audio 按句定位播放（可循环），跟唱高亮由本地音频 currentTime 驱动。页面保持私有，未发布公开链接。
- 时长核对：ffprobe 显示 296.17 秒，与 LRCLIB 专辑版 296 秒时间戳对齐；silencedetect 显示前奏约 0.88 秒起、尾部静音自 294.53 秒，无需校准偏移。
- 慢读 bug 修复：原设备 speechSynthesis 在无粤语语音包时回退普通话。已移除 speechSynthesis，改用 edge-tts 预生成 35 句粤语音频（Microsoft zh-HK-HiuMaanNeural 香港粤语语音，rate -10%），打包于 `client/src/assets/tts/<phraseId>.mp3`，点歌词播放对应文件，语速用 playbackRate（0.65/0.8/1）。生成后逐个 ffprobe 核对时长 2.0–3.7 秒、非静音。
- B 站嵌入播放器已移除。

## 2026-12-28 修订二：跟唱与点选合一 + 模块化
- 交互合并：取消「跟唱/慢读」模式切换。点任意一句歌词 = 原唱跳到该句继续跟唱高亮（跟唱中点上一句即跳回）；慢读改为每句独立的「🔊 慢读」按钮。新增上一句/下一句、段落芯片点击跳段跟唱（带起始时间）、从第一句跟唱（跳过前奏）、单句循环、跟随滚动开关；进度条拖动后高亮立即同步（暂停时也同步）。
- 模块化：歌曲数据抽为 `client/src/songs/` 下的 SongConfig 配置（types.ts 定义契约，gan-ai-gan-zuo.ts 为本曲配置含慢读音频引用，index.ts 为注册表，README.md 为加歌说明）；播放器逻辑/控制条/歌词列表/学习页为 `client/src/player/` 通用组件，与具体歌曲解耦。注册表多于一首时自动出现选歌下拉框。
- 进度存储：line_progress.phrase_id 改为 `<songId>:<phraseId>` 命名空间（migration 0003 把旧的裸 phraseId 迁移为 gan-ai-gan-zuo: 前缀，已有「已会」标记保留）；setMastered 的 phraseId 上限放宽到 64。
- 保留：35 句粤拼、预生成粤语慢读、本地原唱音频、已会进度、页面私有。无新增外部数据源。

## 2026-12-28 修订三：卡片分割点击区 + 顶部瘦身
- 每句卡片分割为两个大点击区：主体区（歌词+粤拼，约 3/4）点击原唱跳句跟唱，右侧约 1/4 整块「读音」区（竖线分隔、绿色底）点击粤语慢读；演唱中/慢读中分别高亮对应区。原每句小「慢读」按钮移除；「已会」缩为时间戳下方小勾选圈。
- 顶部控制压缩为紧凑吸顶栏（一行：上一句/播放/下一句/进度条/时间/「更多」，加一行状态）；从第一句跟唱、停止、单句循环、跟随滚动、粤拼开关、慢读语速、高亮微调收进「更多」折叠区默认不占高度。标题/说明/进度/段落芯片同步压缩为单行，歌词区占屏幕绝大部分。
- 保留模块化结构、35 句粤拼、粤语慢读、本地原唱、已会进度、页面私有。无新增外部数据源。

## 2026-12-28 修订四：读音无声修复 + 本地缓存
- 用户反馈：点「读音」有时无声，电脑端尤其明显。排查：mp3 文件格式/音量正常（24kHz 单声道、峰值约 -6dB），页面无控制台报错。根因在播放方式：每次点击新建游离 `new Audio()` 现拉 mp3，游离元素在部分桌面 webview 会被自动播放策略/回收拦下，网络抖动也直接无声；且 play() 失败被静默吞掉，状态还停在「读音中」，再点同一句被当成停止，形成无声陷阱。
- 修复：慢读改用页面内常驻 `<audio>` 元素；播放失败自动换直链重试一次，仍失败在顶部状态栏明确提示；只有真正在播时再点同一句才是停止，加载中/失败后点同一句是重试。原唱 play() 失败同样给出提示。
- 本地缓存（用户补充建议）：页面加载后后台预加载全部 35 句读音 mp3 到内存 blob 缓存（并发 4、失败自动重试一次），之后再缓存原唱音频（静止时把播放器 src 换成本地 blob，播放中不打断）；点读优先用缓存，不依赖点击时网络。不阻塞首屏；顶部显示「读音缓存中 x/35」→「读音与原唱已缓存，可离线点读」，缓存失败显示失败句数与「重试缓存」按钮，期间点读降级走网络直链。
- 保留模块化结构、35 句粤拼、本地原唱、已会进度、页面私有。无新增外部数据源。

## 2026-12-28 修订五：新增《皇后大道東》（粤语）+《火車》（闽南语）
- 用户上传两首罗大佑音频。核对发现文件与任务标注相反：`-.mp3`（251.25 秒）实为《皇后大道東》（faster-whisper 转写副歌句式/「正义朋友」等词对上，LRCLIB 同步歌词 252 秒版时间轴吻合）；`____Lo_Da-Yu____Official_Music_Video_...mp3`（260.4 秒）实为《火車》（转写首段句式与 LRCLIB 时间轴逐句对齐，首句 15.7 秒，尾段约 24 秒器乐尾奏）。按实际内容入歌单，页面保持私有。
- 《皇后大道東》：繁体歌词+粤拼（标准 Jyutping 逐字标注）+ LRCLIB 时间戳；26 句慢读用 Edge TTS 香港粤语 zh-HK-HiuGaaiNeural（HiuMaan 当日服务关连接，换同为 zh-HK 的 HiuGaai，rate -10%）预生成于 assets/tts-huanghou/，逐个核对时长 3.7–4.7 秒并抽查转写。
- 《火車》闽南语针对性调整：拼音改台罗拼音（臺灣閩南語羅馬字拼音方案），歌词用台语汉字，逐句标注经臺語歌真正正字歌詞網 https://taigilyrics.kiantiong.com/song/53 核对（軁落塗跤、毋通放袂記、歇佇、佮人、盤山等正字）；edge-tts 语音列表确认无 nan/闽南语语音，故慢读不用合成语音（绝不用普通话/粤语冒充），右侧改为「慢放」：原唱该句降速播放（默认 0.65 倍，可调 0.5/0.65/0.8），句末自动停并恢复原速，页面明确标注是原唱慢放。
- 模块化：SongConfig 新增 language/languageLabel/romanizationLabel/slowMode/guide，phrase.jyutping 改为通用 romanization；播放器按 slowMode 分流（tts 合成读音 / original-slow 原唱慢放），歌单切换带语言标签，每首歌已会进度隔离、缓存按歌加载（慢放歌只缓存原唱）。

## 2026-12-28 修订六：《火車》时间戳整体校准 -0.3 秒
- 用户反馈《火車》定位有问题：整体音频比文字（高亮/点击定位）稍微靠前。
- 核对：配置时间戳来自 LRCLIB 269 秒版同步歌词，用户音频 260.4 秒（尾奏淡出较短，音乐 0 秒即起、非前奏裁剪）。对全部 48 句做波形对齐分析（人声频段 350–3200Hz 能量 + 基频自相关周期性，按句首时间戳对齐取平均，并抽查首句/副歌一/主歌三/副歌二/尾段副歌）：人声能量在时间戳前 0.4–0.2 秒探底、约 -0.2 秒起爬升至 +0.2 秒平台，即实际人声进入点比时间戳早约 0.2–0.3 秒；前后半段曲线一致，无随时间漂移，不需线性校准。对照组《皇后大道東》同法分析上升点不早于时间戳，未动。
- 修复：huo-che.ts 加 TIME_OFFSET = -0.3，全部句 start/end 整体提前 0.3 秒（LRCLIB 原始值保留在配置中，偏移显式可调）；点击定位、高亮、慢放、单句循环都走同一时间轴，一并对齐。其他两首歌与播放器微调功能未动。无新增外部数据源。

## 2026-12-28 修订七：新增《首都》（粤语，第四首）
- 用户上传音频 `~/workspace/user/files/-____7633769520863120660.mp3`（339.2 秒），转写与歌词核对确认是罗大佑《首都》（1992 同名粤语专辑，林夕填词），粤语歌，走现有粤语模块。打包为 `client/src/assets/shou-du.mp3`，页面保持私有。
- 歌词/时间戳：LRCLIB 同步歌词 331 秒版（多条目时间戳一致），异文（生根聚寶/串連/城南漠北/用競爭做指數）经歌词站核对；29 句不重复歌词、64 次出现，繁体+标准 Jyutping 逐字标注。
- 时间对齐：音频开头约 1.3 秒静音、尾部约 11 秒静音。波形人声能量对齐（首句人声进入约 23.8–24.0 秒 vs 时间戳 22.6）+ faster-whisper 转写锚点（副歌/尾段多句）一致显示人声比 LRCLIB 时间戳晚约 1.0–1.2 秒，无明显漂移；配置加 TIME_OFFSET = +1.1 整体推后，点击定位/高亮/单句循环同一时间轴。
- 慢读：29 句 Edge TTS 香港粤语 zh-HK-HiuGaaiNeural（rate -10%）预生成于 assets/tts-shoudu/，逐个 ffprobe 核对时长 2.4–6.2 秒、峰值约 -4~5.5dB 非静音。开头/结尾合唱原唱为普通话，慢读按粤语读法并在页面注明。
- 注册进 songs/index.ts 歌单第四首（粤语标签），已会进度按 shou-du 命名空间隔离，缓存按歌加载；现有三首与播放器交互未改。无新增外部数据源（LRCLIB/Edge TTS 同前）。
- 选歌 UI 重做（用户追加：歌会变多、芯片行不合适）：顶部改为一行「当前歌曲」入口（歌名+歌手+语言标签+已会进度+换歌箭头），点开下拉面板支持搜歌名/歌手、按语言筛选（筛选项由注册表自动生成）、每首显示语言标签与已会 x/y 及进度条；浮层不占歌词区，选完/Esc/点外面收起。列表由 SONGS 注册表生成，加歌无需改 UI。
