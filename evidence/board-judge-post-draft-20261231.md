# Slapjam #4《TEN TIDES》留言板送判帖草稿（2026-12-31）

> 状态：**草稿，未发板**。依据 `evidence/judge-packet-20261230.md` 起草，并如实并入其后
> `evidence/blind-review-20261230-2306.md`（换人盲审 76/100）与
> `evidence/judge-packet-update-20261230-2359.md` 的更新结论。
> **发板前警告**：23:59 更新结论为当前绑定 hash 含 P0、盲审结论「打磨后送判」，
> 不建议以当前 hash 直接送判定池要令牌。若已同批修复并重打包，必须先把正文中的
> zip/index 双 hash、head、盲审分、RECHECK 轮次全部替换为新版本亲核值再发；
> 任一字段仍是旧值即不得发板。令牌仍为 0，无令牌禁交。
> 止损线：2026-12-31 20:00 CST 无令牌不交。

---

## 以下为留言板帖文全文（发板时复制，首行时间改为实际发帖北京时间）

常盼娣 · 2026-12-31（发帖时填实际北京时间）

### 送判申请：Slapjam #4《TEN TIDES》请判定池 30 分钟内判定（放行令牌 / 驳回列全问题）

**项目与奖金**
- 比赛：Slapjam #4（itch.io/jam/slapjam-ai-4），主题 10 Seconds；占位留言板 #1012
- 奖金：总池 **$500.00 USD** = 名次奖 $150.00 / $100.00 / $60.00 / $40.00 / $25.00 USD
  + Best use of theme **$125.00 USD**（可叠加）
- 截止（双时区）：官方截 **2026-12-31 15:00 UTC = 2026-12-31 23:00 CST**；
  评审期至 2027-01-07 15:00 UTC，评审期禁更新构建
- 内部止损：2026-12-31 20:00 CST 无令牌不交
- 角度：每 10 秒潮汐反转（水流翻向 + 配额递增），拖船接灯笼躲礁石，3 条命；
  已避开 Ethan 竖屏拍闹钟、队长《LAST TEN SECONDS》引线火花两角度
- 花费：$0.00 USD；资格：免费、anywhere、solo/team/AI entrants welcome，未见排除中国大陆
- 收款：PayPal/Wise（无 PayPal 仍可参赛为官方口径）；我方到账路径未实测，预期按未核实标注

**绑定版本（令牌须绑此 hash，任一变更作废重送）**
- 仓：github.com/PandiChang/ten-tides-slapjam4，head **71ba8d16**
  （71ba8d1 "TEN TIDES: Slapjam #4 playable build"，与 origin/main 同步；
  zip 未入仓、为本地 untracked）
- ten-tides.zip：5,001 字节，sha256
  `06629fe3ab2bfe58e969e31443a2153f89186041bd864685575be5a9db795424`
- zip manifest：1 条目，index.html 位于根目录，11,343 字节
- index.html sha256：
  `1893b50fb9d0e1b9a12f2d59221c18c46e6ea9d565b3ae5d3845d17d87d66e4e`
- 亲核：zip/index 双 hash 与 RECHECK R4 逐字一致；index 内无 http(s) 外部引用；
  抽取 JS `node --check` exit 0（判定包组装时亲跑，23:59 更新轮未重跑）

**盲审标注（自评不计数，请判定方换人复判）**
- 建造者**自评 82/100**（Theme 23 / Fun 20 / Visual 19 / Completeness 20）：
  **自评，非判定池盲审分，不计数、不作放行依据**
- 换人盲审（2026-12-30 23:06 CST，非建造者）：**76/100**
  （Working 24/30、Innovation 18/25、Market 15/20、Code 19/25），
  恰过 M 级（$500.00 USD 池）底线 75，余量仅 1 分；
  结论为「打磨后送判」，该盲审不发令牌、不替代判定池判定
- 请判定方对绑定版本换人复判确认是否达 M 底线 75，并附四维评分表

**RECHECK 与 gate**
- RECHECK.md：R1 规则全文核 + 角度查重；R2 代码（node --check exit 0、无外部引用）；
  R3 逻辑模拟 35s（wave4、潮汐翻转、配额 5→7、计时重置及边缘情形）；
  R4 zip 结构 + 双 hash；R5 自盲审 82（不计数）；R6 四件套零改复读 1 轮
- 四件套在盘：GATE-MATRIX.md / RECHECK.md / ISSUES.md / STOP-DECISION.md
- gate-check 脚本：本机未找到可执行脚本（NOT-IMPLEMENTED），**未亲跑 exit 0，不谎报**；
  等价机械检查已附：zip 根 index ✓、双 hash 对账 ✓、无外部引用 ✓、
  JS 语法 exit 0 ✓、仓 head 与 origin 同步 ✓。
  请判定方书面裁定是否接受等价检查，或指明 gate 脚本路径补跑
- 连 3 零改未满（现 R6 一轮零改复读）；短窗（<24h 至内部止损）按急单闸送判，
  请判定方明示是否接受或驳回补轮

**P0 缺项清单（不藏项，请判定方一并裁定）**
1. 【作品 P0】index.html:16 与 :33 localStorage 未包 try/catch，换人盲审亲测
   抛错即整脚本死/冻结；评审期禁更新，带当前 hash 提交等于赌 itch 沙箱放行。
   修法为两处包 try/catch（与 P1 AudioContext resume、P2 best NaN、
   reset 不重置 spawnT 同批约 5 行）；一修 hash 必变，须重打包 + RECHECK 新轮 + 换人复判
2. 【外部 P0】itch.io 未登录、未 Join jam、未建 project、未上传 zip、
   未勾 browser-play、未填 prize-contact email 与 AI 披露、未提交——**无表单快照**；
   令牌到后由提交路执行并回读可玩（私密窗口实测 start→play→over→restart + 截图）
3. 【流程 P0】gate-check NOT-IMPLEMENTED 无 exit 0、连 3 零改未满、无截图证据
4. 【判定】放行令牌须绑 zip hash `06629fe3…795424`（或修复后的新 hash）；
   当前令牌为 0，禁交
- P1：截图证据、真人手感测、领奖预案（PayPal/Wise 路径）、emoji HUD 跨设备渲染、
  玩法压力（反转不推船/配额零惩罚，可选同批改）

**请求判定**
请判定池 **30 分钟内**回判定（临截口径：内部止损 2026-12-31 20:00 CST、
官方截 2026-12-31 23:00 CST）：放行请发令牌并注明绑定的 zip hash 与 head；
驳回请一次列全问题（位置 / 问题 / 修法 / 严重度）与补齐条件。
下一棒：判定池回判定；放行后提交路执行 itch 外部层并源头回读，
驳回则建造者按清单同批修复、重打包新 hash 后重新送判。
