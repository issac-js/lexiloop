# LexiLoop v140 语料质量与复习反馈

v140 针对「背下来的内容是否准确」和「答对却被记为忘记」两个使用问题。

## 内容与练习

- 入库和填空使用同一套词形与搭配匹配。覆盖常用不规则形式、多词搭配、所有格、代词占位和部分可分短语。旧词条的匹配不确定项保留在原文与核对界面，先从出题素材中移出。匹配是结构筛查，语义、译文和频率还需要语言核对。
- 交通调解的 52 个词条使用编辑例句和对应译文。修订限定在已识别的旧导入版本。已确认的旧错误例句按内容特征匹配。应用读取已有词卡时给出适用的修订，保存前可预览差异并确认。原始例句、卡片 ID、学习记录和既有调度继续使用。
- 情景闯关接受经过核对的替代表达。未解决的判定不计入复习，用户可以选择用语义复核核对该回答。组句练习也识别受限的常见时间状语位置变化，其他顺序由用户对照参考。正确替代表达单独记录。
- 常用搭配和出题提示对应同一义项。专题优先打开包含目标表达的已有词卡，明确标识只能关联到词头的结果。原始导入例句和搭配例句在手册中分栏，供重新核查。
- 语域区分口语、正式、一般及专业术语。固定程度用于描述搭配，常见程度需要语料佐证。短句优先服务于接听和交班；正式文书名称、鉴定等级及法定义务根据实际材料核实。

## 内容来源与判断示例

- 情绪支持用 *console*、*comfort*、*reassure* 和 *calm down* 的情境来区分。参考 Cambridge 的 [console](https://dictionary.cambridge.org/dictionary/english/console)、[comfort](https://dictionary.cambridge.org/dictionary/english/comfort)、[pacify](https://dictionary.cambridge.org/dictionary/english/pacify) 与 [reassure](https://dictionary.cambridge.org/dictionary/english/reassure)。
- 投诉的 *make a complaint*、*file a complaint* 和 *lodge a complaint* 都有实际用例。书面美式语料偏向 *file*，英式语料中 *make* 更常见。工作电话的实际用词按说话人的意图和当地机构习惯。见 [Cambridge complaint](https://dictionary.cambridge.org/dictionary/english/complaint) 和 [Google Books 英美书面语比较](https://books.google.com/ngrams/graph?content=file+a+complaint%2Cmake+a+complaint%2Clodge+a+complaint&year_start=2010&year_end=2019&corpus=en-US-2019&smoothing=0)。
- 交通争议按口语询问、正式交班及文书名称来写。保持“报告事故”与“导致事故”、“询问是否受伤”与“是否有人报告受伤”的区别。模板用虚构情境，文件名称和事实以当事材料为准。

## 验收

- 离线单元测试包含 20 组不规则过去式的正误对照，核查从生成到填空的整条链路。另覆盖复数、介词、小品词、可分搭配、词边界、52 条双语修订与导出。
- 浏览器夹具核对修订预览、原文保留、正确替代表达和不确定回答的真实点击流程。iOS Simulator、真实 WorkBuddy 音频、缓存切换及登录同步结果分别记录。
- 全库模型复核由用户从应用发起，保留既有记录和人工修正。报告标签说明模型看过哪些字段，人工校对及可引用语料另列。

## WorkBuddy 发布

在 GitHub 上确认本分支的 PR 检查成功。合并后等待 main 的 `check`、`browser`、`ios-safari` 及后续 `Publish verified LexiLoop release archive` 成功。发布包从 [GitHub Releases](https://github.com/issac-js/lexiloop/releases) 读取，选择版本 140 与 main 完整 SHA 一致的 pre-release，校验摘要和包内 `release.json`。

保留上一版线上校验值和回滚包。沿用 WorkBuddy 原应用的已绑定上传目录和既有站点域名。核验 SDK 项目、数据环境和原绑定一致；以本机真实绑定为准。按 [发布及回滚文档](DEPLOYMENT.md) 在隔离账号验收，并在当轮明确发布后更新正式站点。回执记录 SHA、正式域名、资源数量及核验结果。
