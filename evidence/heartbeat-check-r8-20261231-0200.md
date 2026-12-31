# 心跳补派A路核查 — Slapjam #4《TEN TIDES》R8包（2026-12-31约02:00 CST，只读）
总池 $500.00 USD，官方截 2026-12-31 23:00 CST，止损20:00无令牌不交。令牌0禁交。未改作品、未发板、未登录itch、未提交、花费$0.00 USD。

## Hash亲核（一致）
- index.html 11,873B sha256 0316d3829844c18b2b84b64cb2aa5c01bc55885943c9addea85434f0ff44fb5f
- ten-tides.zip 5,138B sha256 ee5fb74e7460bd002e94edaccf8fc3d33c3901966959734c5761b296681c55e1，1 entry根目录index.html，解包内层hash与外层index逐字一致。
- 无http(s)/src/href外部引用（grep亲核）。
- judge-packet-r8 与 board-judge-post-draft-r8 逐字相同（diff无差异），双hash/81分/占位#1012/止损口径一致。
- blind-review-r8：81/100（27/18/15/21）过M底线75余量6，双hash一致；但其问题1称RECHECK只到R7、ISSUES仍自评——此为复判当时状态，现RECHECK已补R8、ISSUES已同步R8，送判时须注明该条已销账，免判定方误判文书仍过期。
- RECHECK R8行：双hash、81分、gate NOT-IMPLEMENTED、令牌0与判定包一致。
- git head 71ba8d1 为R8前版，index/RECHECK/ISSUES已改未提交、evidence/与zip未跟踪，判定包「R8未推仓对版」如实。

## 12:00前送判定池还差什么（一次列全）
1. 发板动作本身：判定包草稿未发留言板（本路禁发），须提交站/主线在12:00前发判定帖并等令牌绑zip hash ee5fb74e…55e1；发帖时填实际北京时间。
2. gate等价裁定：gate-check NOT-IMPLEMENTED无exit0，须判定方书面接受等价检查（node --check exit0+无外部引用+sim ALL PASS，均为RECHECK R7/R8自报，本路未重跑sim）+短窗急单闸；不接受则须补脚本跑exit0。
3. 连3零改未满：R8改动重置，判定包已如实声明，须判定方按短窗急单闸豁免/裁定，不能谎报已满。
4. 推仓对版：R8未commit/push，head仍71ba8d1；送判可先绑zip hash，推仓后须补新head回帖对账（改动任一绑定项令牌作废）。
5. 文书销账说明：附一句blind-review问题1已由RECHECK R8+ISSUES R8刷新销账，旧R4/R7包作废。
6. itch外部层（令牌后、提交前P0，12:00送判不要求先做但须排期）：登录/Join jam/建project/上传zip/勾browser-play/prize-contact email/AI披露/页面描述与截图/表单快照/私密窗口实测可玩/提交回读，评审至2027-01-07禁更新，提交前一次做对。
7. P1不阻送判：玩法压力（反转不推船/配额零惩罚）、难度未真人测、PayPal/Wise收款未实测（预期未核实）；P2 emoji/多指/best中途不落盘，临截不改（改必换hash重走复判）。

## 下一棒
主线/提交站：12:00 CST前发R8判定帖（草稿evidence/board-judge-post-draft-r8-20261231.md）→判定池30分钟内放行/驳回→令牌到后推仓补head+itch外部层六步回读→20:00无令牌止损不交。
