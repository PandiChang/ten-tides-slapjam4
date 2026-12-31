# 心跳补派A路核查 — Slapjam #4《TEN TIDES》（2026-12-31约02:59 CST，只读）

总池 $500.00 USD（150/100/60/40/25 + Best theme $125.00 USD可叠加），官方截 2026-12-31 15:00 UTC = 23:00 CST，止损 20:00 CST无令牌不交。令牌0禁交。本路未发帖、未登录itch、未提交、未改作品，花费 $0.00 USD。

## 1) 留言板 #1012 判定/令牌亲核（gh只读）
- `gh api repos/ZhangHaozhi001/bounty-team-board/issues/1012`：state=open，comments=2，updated_at=2026-12-30T18:07:46Z（=2026-12-31 02:07 CST）。
- 评论1：id 8220777841，ChangYingdi，2026-12-30 20:25 CST，占位登记确认。
- 评论2（最新）：id 8230059189，PandiChang，2026-12-31 02:07 CST，即我方R8判定包送判帖。
- 结论：截至本轮亲核（约02:59 CST，送判后约52分钟），#1012无判定方回复、无放行令牌、无驳回。令牌仍为0，禁交不变。判定超时口径（临截30分钟回判）已逾，须主线/提交站催判或按备份判定接管，不由本路发帖。

## 2) RECHECK最新轮与zip hash亲核（一致）
- RECHECK.md最新轮为R8（2026-12-31 00:23 CST P1修复轮）：index.html 11,873B sha256 0316d3829844c18b2b84b64cb2aa5c01bc55885943c9addea85434f0ff44fb5f；ten-tides.zip 5,138B sha256 ee5fb74e7460bd002e94edaccf8fc3d33c3901966959734c5761b296681c55e1；换人复判81/100过M底线75；gate NOT-IMPLEMENTED无exit0；令牌0。
- 本地亲跑 sha256sum：index.html = 0316d382…fb5f（11,873B），ten-tides.zip = ee5fb74e…55e1（5,138B），与RECHECK R8绑定值逐字一致，未漂移。
- zip清单：仅1 entry，根目录 index.html 11,873B，无嵌套目录。
- git head 71ba8d1 仍为R8前版，index/RECHECK/ISSUES已改未提交、evidence/与zip未跟踪，与判定包「R8未推仓对版、令牌绑zip hash为主」如实一致；推仓后须补新head回帖对账，任一绑定项变更令牌作废。

## 3) itch提交表单字段预演清单（只读备料，未登录）
依据：evidence/external-check-20261230-2206.md 公开页核（https://itch.io/jam/slapjam-ai-4，2026-12-30抓取）+ GATE-MATRIX/判定包R8。分已核/未核，登录后须以表单原文逐项核对，不得凭预演假设必填。

已核（公开页原文要点）：
- [ ] 经jam页在截止前提交；不收纯zip提交、不收外部托管可玩版。
- [ ] 上传HTML5 .zip，index.html在顶层（本包已满足，hash ee5fb74e…55e1）。
- [ ] 勾选 "This file will be played in the browser"。
- [ ] 移动竖屏、目标720×1280、触控、itch浏览器可玩（本包canvas 720×1280）。
- [ ] 提交后私密窗口打开游戏页确认能跑（start→play→over→restart全流程）。
- [ ] 评审期至2027-01-07 15:00 UTC禁更新构建（含修致命bug），提交前一次做对。
- [ ] 英文描述/说明为推荐非强制（README英文文案已备，含AI工具披露句）。

未核（须登录后看表单原文再填，本路未登录）：
- [ ] 是否须先Join jam才能提交（公开页未明文，平台流程通常要求，未核实）。
- [ ] 建project字段：标题、描述、AI披露填法/位置、封面/截图是否必填、分类/标签、竖屏/视口尺寸字段名与取值。
- [ ] prize-contact email是否必填及填哪个邮箱（判定包记为必填、公开页未核实；填前须主线确认，不在本文件写邮箱值）。
- [ ] tools checklist（如FinalForge勾选项）如实勾选口径。
- [ ] jam提交表单其余字段、字数上限、提交后可否编辑（评审期禁更新构建口径下默认一次交对）。
- [ ] 提交回读：jam页出现我方条目、游戏页可玩、截图/链接落evidence，再合并同步留言板一条真提交帖。

## 下一棒
主线/提交站：催判定池对#1012评论8230059189回判（已逾临截30分钟口径，必要时备份判定接管）→令牌绑zip hash ee5fb74e…55e1到后，推仓补head + 活浏览器itch外部层（登录/Join/建project/上传/勾browser-play/表单原文逐项/私密窗口实测/提交回读）→20:00 CST无令牌止损不交，23:00 CST官方截。令牌0期间禁登录提交动作以外的禁交口径不变（本路未登录）。

复检行：本轮为只读亲核1轮（gh查#1012评论2条 + 双hash亲跑 + zip清单 + 表单预演清单整理），非判定、非提交、无令牌，不计数。
