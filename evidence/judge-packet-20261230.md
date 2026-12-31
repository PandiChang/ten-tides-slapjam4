# 判定包 — Slapjam #4《TEN TIDES》送判（令牌申请）

## 项目
- 比赛：Slapjam #4（itch.io/jam/slapjam-ai-4），主题 10 Seconds
- 奖金：总池 $500.00 USD = 150/100/60/40/25 + Best use of theme $125.00 USD（可叠加）
- 截止：2026-12-31 15:00 UTC = 2026-12-31 23:00 CST；评审期至 2027-01-07 15:00 UTC，评审期禁更新
- 止损线：2026-12-31 20:00 CST 无令牌不交（STOP-DECISION.md）
- 占位：留言板 #1012；角度避开 Ethan 竖屏拍闹钟、队长《LAST TEN SECONDS》引线火花
- 我方角度：每 10 秒潮汐反转（水流翻向+配额递增），拖船接灯笼躲礁石，3 条命
- 仓：github.com/PandiChang/ten-tides-slapjam4，head 71ba8d16（本地亲核：71ba8d1 "TEN TIDES: Slapjam #4 playable build"，与 origin/main 同步；zip 未入仓、为本地 untracked）
- 花费：$0.00 USD

## 绑定版本（令牌须绑此 hash，任一变更作废重送）
- ten-tides.zip：5,001 字节，sha256 06629fe3ab2bfe58e969e31443a2153f89186041bd864685575be5a9db795424
- zip manifest：1 条目，index.html 位于根目录，11,343 字节
- index.html sha256：1893b50fb9d0e1b9a12f2d59221c18c46e6ea9d565b3ae5d3845d17d87d66e4e
- 亲核（2026-12-30 20:12 CST 本包组装时）：zip/index 双 hash 与 RECHECK R4 逐字一致；index 内无 http(s) 外部引用；抽取 JS `node --check` exit 0

## 四件套（本地亲核齐全）
- GATE-MATRIX.md：规则/分奖/格式/评审（Fun/Visual/Theme 等权）/P0 清单
- RECHECK.md：R1–R6（见下）
- ISSUES.md：P0 外部层+令牌、P1 截图/emoji、P2 难度未真人测
- STOP-DECISION.md：提交条件+止损线+花费上限 $0.00 USD
- evidence/：本判定包（此前为空目录）

## RECHECK 摘要（全文见 ../RECHECK.md）
- R1 规则全文核 + 角度查重（对 Ethan/队长两件实质差异）
- R2 代码：node --check exit0、无外部引用、单文件 11,343B
- R3 逻辑模拟 35s：wave4、潮汐翻转、配额 5→7、计时重置；边缘：<3s 蜂鸣、1.4s 无敌防连扣、dt 钳 33ms、localStorage 沙箱抛错为已接受风险、音频 try/catch
- R4 zip 结构+双 hash（上）
- R5 自盲审 82/100（Theme 23/Fun 20/Visual 19/Completeness 20）——**自评，非判定池盲审分，不计数、不作放行依据**；M 级（$500 池）底线 75 须判定方换人复判确认
- R6 四件套零改复读一致，外部 P0 未清
- 注：未达 M/L「连 3 零改」全闸轮次口径（R6 为 1 轮零改复读）；短窗（<24h 至内部止损）按急单闸送判，请判定方明示是否接受或驳回补轮

## gate 结果
- gate-check 脚本：本机未找到可执行脚本（NOT-IMPLEMENTED），**未亲跑 exit0，不谎报**
- 等价机械检查（本包亲跑）：zip 根 index ✓、双 hash 对账 ✓、无外部引用 ✓、JS 语法 exit0 ✓、仓 head 与 origin 同步 ✓
- 请判定方以等价检查+换人盲审裁定，或指明 gate 脚本路径补跑

## 表单快照缺口（外部层未做）
- itch.io：未登录、未 Join jam、未建 project、未上传 zip、未勾 browser-play、未提交——**无表单快照**
- 提交时必填：prize-contact email（领奖联系邮箱）；页面须 AI 披露（README 已备 "Built with AI tools" 文案，itch 页面描述待填）
- 格式要求待上传时回读：mobile portrait 720×1280、touch、zip 根 index.html、tick browser-play、禁外部托管
- P1：无截图证据（本机无 headless chrome），上传后须浏览器实测 start→play→over→restart 并私密窗口复核

## 资格与收款
- 资格：免费、anywhere、solo/team/AI entrants welcome（GATE-MATRIX 引官方页）；未见排除中国大陆
- 收款：PayPal/Wise；无 PayPal 仍可参赛（官方口径）；我方 PayPal/Wise 到账路径未实测，预期按未核实标注，获奖后领奖前再核（领奖预案未写，P1）
- 费用：$0.00 USD，无绑卡

## P0 缺项清单（令牌前/提交前）
1. 【判定】换人盲审分（自评 82 不计数）+ 放行令牌绑 zip hash 06629fe3…795424 —— 卡判定池，止损 12-31 20:00 CST
2. 【外部】itch 登录→Join→建 project→上传 zip→勾 browser-play→填 prize-contact email + AI 披露→提交→回读可玩 —— 须活浏览器（父路执行），令牌到后做
3. 【gate】gate-check 脚本未实装/未亲跑 exit0 —— 等价检查已附，请判定方裁定接受或给脚本补跑
4. 【复检轮次】连 3 零改未满（现 R6 一轮零改）—— 短窗急单闸口径请判定方明示
P1：截图证据、真人手感测、领奖预案（PayPal/Wise 路径）、emoji HUD 跨设备渲染

## 请求判定
放行（令牌绑上述 zip hash）或驳回列全问题。临截：内部止损 2026-12-31 20:00 CST，官方截 23:00 CST，请 30 分钟内回判定（临截口径）。
