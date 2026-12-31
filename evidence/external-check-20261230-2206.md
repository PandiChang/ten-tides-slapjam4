# 外部层清障核验 — Slapjam #4《TEN TIDES》（2026-12-30 22:06 CST 闲置自查派活）

范围：只读公开页 + 本地静态核验。未登录、未 Join、未上传、未提交、未发帖、未发留言板、未花钱（$0.00 USD）。令牌仍为 0，禁交不变。本文件非提交证据，没证据不计数。

## 1) itch.io 官方 jam 页公开核（browser.search/open 只读，页抓取 2026-12-30 14:08 UTC）
来源：https://itch.io/jam/slapjam-ai-4

- 主题：10 Seconds。原文要点：一轮/一条命/一关或整局 10 秒，或每 10 秒发生大事；移动竖屏浏览器游戏、须用 AI 工具。
- 时间（原文时区 UTC）：Starts December 29 at 15:00 UTC；**Submissions close: December 31 at 15:00 UTC**（= 2026-12-31 23:00 CST）；Results 在七天评审期后，评审至 January 7 at 15:00 UTC。
- 奖金分配原文：**$500 USD cash prize pool**；1st $150、2nd $100、3rd $60、4th $40、5th $25；Best use of the theme $125（Theme Following 最高分，可与名次奖叠加）。名次按 itch.io Overall 排名，并列平分共享名次奖金，现金以 USD 支付。无 PayPal 也可参赛（原文 Enter without PayPal? Yes）；具体付款通道（Wise 等）公开页**未写，未核实**。
- 提交形式原文：移动竖屏、目标 720×1280、触控、itch.io 浏览器可玩；上传 HTML5 .zip、index.html 在顶层、勾选 "This file will be played in the browser"，再用私密窗口打开游戏页确认能跑；经 jam 页在截止前提交；不收纯 zip 提交、不收外部托管的可玩版本。评审期禁更新构建（含修致命 bug）。
- 是否须 Join jam：公开页正文**未明文写**必须先 Join 才能提交（只写 Submit through this jam page）；itch 平台流程上提交入口通常要求已 Join，**未登录未核实**，明早登录后以页面实际按钮为准，不得假设已 Join。
- 页面字段：公开页正文未列提交表单字段清单。仅见赞助条提到提交时 tools checklist 可勾 FinalForge；本地判定包所记 prize-contact email 必填、AI 披露填法，今晚公开页**未核实**，须登录后看表单原文再填。英文描述/说明为推荐（非强制）。
- 投票/评审原文：只有 jam hosts 与 approved judges 能评 Fun / Visual Appeal / Theme Following，三项等权；Overall 为三项等权平均计算、非单独投票；分数按该 jam 每款游戏评分中位数调整（itch.io 机制）。Judging closes January 7, 2027 at 15:00 UTC。
- 资格：solo / teams / autonomous AI entrants welcome；可交多款；游戏本体须在 48 小时窗内做，自有通用代码/美术可复用。公开页未见排除中国大陆字样（未写 ≠ 已核实收款路径）。

## 2) 本地包完整性（静态核，未运行游戏代码）
- 文件：index.html 11,343 B，sha256 1893b50fb9d0e1b9a12f2d59221c18c46e6ea9d565b3ae5d3845d17d87d66e4e；ten-tides.zip 5,001 B，sha256 06629fe3ab2bfe58e969e31443a2153f89186041bd864685575be5a9db795424。双 hash 与 RECHECK R4、判定包绑定值逐字一致，版本未漂移。
- zip 清单：仅 1 条目 index.html（根目录，11,343 B，压缩 4,831 B），符合官方 zip 根 index 要求；无多余文件、无嵌套目录。
- 单文件静态核：canvas 720×1280、viewport meta 在；1 个 script、0 link、0 img、0 个 src/href 引用、0 个 http(s) 外部引用 → 无外链、无缺失外部资源，离线自包含成立。触控/指针/键盘处理在（touchstart/touchmove/pointerdown/pointermove/keydown）；title→SET SAIL、over→SAIL AGAIN 面板文案在；10 秒 timer、tide 反转、quota 5→最高 9、lives 3 逻辑文本在。
- 风险点（静态可见）：localStorage getItem（初始化行）与 setItem（结束行）均未包 try/catch；itch 沙箱 iframe 若禁 localStorage 会抛错中断脚本。RECHECK R3 已记为「已接受风险」，但未实测；这是提交前最值得先在浏览器实测的一项，若抛错须改包→hash 变→重送判。emoji HUD（🏮）跨设备渲染差异为已知 P1。
- 与 GATE-MATRIX 逐项对照：官方时间/分奖/格式/评审口径与今晚公开页一致 ✓；角度避开 Ethan 拍闹钟、队长《LAST TEN SECONDS》✓（潮汐反转+配额）；P0 本地项（可玩流程/触控/计时环/配额/命数/zip 根 index/无外链）静态成立、实机未验；AI 披露文案 README 已备、itch 页面未填 ✗；外部层（账号/Join/建 project/上传/勾 browser-play/提交/回读）全未做 ✗；截图证据无 ✗。
- gate 脚本：本包目录无 gate 脚本，goal hidden_files 仅见 gate 相关 .md、无可执行 gate-check → **NOT-IMPLEMENTED，未亲跑 exit0，不谎报**。等价机械检查今晚亲跑：zip 根 index ✓、双 hash 对账 ✓、无外部引用 ✓、尺寸/触控/流程文案静态 ✓。JS 语法 node --check exit0 为 RECHECK R2 / 判定包既有记录，今晚未重跑。

## 3) 送判包清单（判定方需要什么、还缺什么）
已有：判定包 evidence/judge-packet-20261230.md（项目/分奖/双时区截止/绑定双 hash/四件套齐全声明/RECHECK R1–R6 摘要/gate NOT-IMPLEMENTED+等价检查/表单快照缺口/资格收款/止损 2026-12-31 20:00 CST）；GATE-MATRIX / RECHECK / ISSUES / STOP-DECISION 四件套齐。
还缺：
1. 【P0 判定】换人盲审四维表——现有 82/100（Theme 23/Fun 20/Visual 19/Completeness 20）是自评，非判定池分，不计数；M 级底线 75 须判定方换人复判。
2. 【P0 判定】放行令牌绑 zip hash 06629fe3…795424；令牌现为 0。
3. 【P0 gate】gate exit0 无（脚本未实装），须判定方书面接受等价检查或给脚本路径补跑。
4. 【P0 复检轮次】连 3 零改未满（R6 仅 1 轮零改复读），短窗急单闸口径须判定方明示接受/驳回。
5. 【P0 外部】itch 登录态、Join 状态、表单字段原文（prize-contact email / tools checklist / AI 披露填法）、上传后 browser-play 勾选、私密窗口实测（含 localStorage 沙箱风险）、提交回读——全未做，无表单快照。
6. 【P1】截图证据、真人手感、领奖预案（PayPal/Wise 到账路径未实测，公开页只保证无 PayPal 可参、付款方式未写）。

## 明早清外部最短步骤序（令牌到后执行；无令牌只做只读步）
1. 先催判定：判定包已备，临截 30 分钟回判口径；止损线 2026-12-31 20:00 CST 无令牌不交。
2. 活浏览器登录 itch（保险库凭据，不弹新卡）→ 打开 jam 页确认 Join 状态/按钮原文，未 Join 则 Join（免费）→ 回读。
3. 建 project（草稿）：填标题/英文描述+AI 披露（README 文案）→ 上传 ten-tides.zip（hash 先对 06629fe3…）→ 勾 "This file will be played in the browser" → 720×1280 竖屏设置按页面字段原文填。
4. 私密窗口实测：start→play→over→restart 全流程 + 触控 + localStorage 是否抛错；截图留 evidence。若抛错/不可玩：停，改包后 hash 变更须重送判，不许带病提交。
5. 经 jam 页提交：表单字段逐项按原文填（prize-contact email 用注册邮箱、tools checklist 如实勾）→ 提交后源头回读（jam 页出现我方条目、游戏页可玩）→ 截图/链接落 evidence。
6. 合并同步留言板一条真提交帖（奖金/截止/链接/角度）；21:00 前完成，赶在 20:00 CST 止损线与 23:00 CST 官方截之前。

复检行：本轮为外部层只读核验（公开页 1 次全文读 + 本地静态核 1 轮），非提交、非判定、无令牌，不计数；作品仍卡 itch 外部层+判定令牌。
