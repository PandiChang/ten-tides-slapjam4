# 换人独立复判 R8 — Slapjam #4《TEN TIDES》（2026-12-31）

评审性质：换人独立复判（非建造者自评、非判定池判定、不发令牌；令牌仍为 0，禁交不变）。
未登录、未提交、未发留言板、未花钱（$0.00 USD）。
方法：静态通读 index.html 全文 + 双 hash 亲核 + 对照上一版独立复判
`evidence/blind-review-independent-20261231.md`（80/100，绑 R7 版）。
本轮未运行游戏、未开浏览器、无截图/真人手感证据，相关扣分如实保留。

## 绑定版本亲核

- index.html 11,873 B，sha256
  `0316d3829844c18b2b84b64cb2aa5c01bc55885943c9addea85434f0ff44fb5f`
- ten-tides.zip 5,138 B，sha256
  `ee5fb74e7460bd002e94edaccf8fc3d33c3901966959734c5761b296681c55e1`
- 两者与派单给定值逐字一致。index 内无 http(s)/src/href 外部引用（静态通读确认），
  单文件自包含。zip 内部条目本轮未解包复核，只认 zip 本体 hash 与派单一致。

## 本轮三处 P1 修复静态复核（均成立）

1. **panel 行距不压按钮**：`panel()` 标题 y=382，正文首行 yy=456、行距 36，
   title/over 两屏均为 6 行，末行基线 456+5×36=636（循环后 yy=672）；
   按钮 `rr(190,724,340,92,46)` 顶边 724、底边 816，面板底边 860。
   末行文字（29px，半高约 15）下沿约 651，与按钮顶边净距约 73px，不压；
   按钮文字基线 771 ≈ 按钮中心 770，居中成立。修复成立。
2. **pointer/touch 条件注册防双触发**：touchstart/touchmove 仅在
   `if(!window.PointerEvent)` 时注册；支持 PointerEvent 的浏览器只走 pointer 路，
   上一版「同手势 pointer+touch 双触发靠状态机兜底」的问题已消除。修复成立。
3. **setPointerCapture + activePointer**：pointerdown 记录 `activePointer=e.pointerId`
   并 try/catch 包 `setPointerCapture`；pointermove 对触控笔/手指只认
   `e.pointerId===activePointer`（mouse 恒认，悬停即转向，属桌面设计）；
   pointerup/pointercancel 清空 activePointer。拖出 canvas 仍能收到 move、
   松手不粘连，静态成立。残留边缘见问题清单 P2-2。

上一版已修项未回退（静态复核）：localStorage 初始化 try/catch IIFE +
`Math.max(0,parseInt(...)||0)`、结算 setItem 包 try/catch、beep() 内
AudioContext suspended 时 resume 且吞拒绝、reset() 内 spawnT=0，均仍在。

## 四维评分表（逐项扣分）

### Working 27/30
满分依据：title→play→over→restart 闭环完整（按钮热区 x150–570/y680–860 大于
绘制区 190–530/724–816，键盘空格/回车亦可重开）；10 秒环+数字+<3s 变红蜂鸣常显；
配额/命数/波次/潮向 HUD 齐；触控+指针+键盘三路且本轮消除双触发、拖出不丢跟踪；
dt 钳 33ms、切后台 rAF 停摆即暂停计时；1.4s 无敌防连扣（无敌期礁石被吃掉不扣命，
宽容）；存储抛错不致命、音频可 resume、best 无 NaN、restart 首刷确定；
panel 正文与按钮不再相压，两屏文案完整可读。
- −2：无活浏览器实测、无截图、无真人手感证据，itch 沙箱 iframe 实机行为未验；
  评审期禁更新，提交后无补救窗（外部层 P0，见问题清单 2）。
- −1：首潮配额与难度曲线未经真人验证：生成间隔约 0.685s、落速约 231–316px/s，
  首个 10 秒内可抵船面的灯笼期望约 7 个、配额 5，静态推算可达但余量靠手感；
  未达成仅无奖励不致命，挫败感未测。临截不盲调。

（上一版 Working 26 中「pointer/touch 双触发」−1 本轮修复，予以恢复；
panel 修复上一版未扣分，本轮不重复加分。）

### Innovation 18/25（与上一版相同，未改玩法）
满分依据：主题非贴皮——每 10 秒潮汐反转（存量物品横向冲量翻向、持续漂移项
tide*(26+wave*4) 翻向、水纹与流向箭头翻向、配额递增、环+蜂鸣常显压力），
Best theme $125.00 USD 有真实竞争力；角度与 Ethan 竖屏拍闹钟、
队长《LAST TEN SECONDS》引线火花实质不同。
- −4：底层仍是通用「拖动接物躲障碍」，同类 jam 作品密集，新意主要在主题包装层。
- −3：反转不推船、配额未达成零惩罚（仅无 bonus+文案/蜂鸣信号），
  熟练玩家可纯躲礁续命，玩家侧压力弱于题面承诺。临截不改（改必换 hash 重走复判）。

### Market 15/20（与上一版相同）
满分依据：竖屏 720×1280 即开即玩、规则一屏讲清、单局短适合评审快速打分；
Fun/Visual/Theme 等权下 Theme 项占优；免费无门槛；英文文案完整。
- −2：无截图/商店页素材，itch 页面描述与 AI 披露未填，首屏转化未验。
- −2：通用玩法在 Overall 名次奖（$150/$100/$60/$40/$25.00 USD）辨识度有限，
  主要指望主题奖叠加。
- −1：HUD emoji（🏮/⛵）及 ▶/↻/→/← 跨设备字形不一致，评审机可能掉字/变样。

### Code 21/25（与上一版相同）
满分依据：单文件结构清晰、状态机简单；碰撞/生成/难度有界（礁石率封顶 38%、
配额封顶 9、生成间隔下限 0.34s）；音频与存储双 try/catch；resize 自适应、
pos 坐标映射正确；本轮 pointer 条件注册+capture+activePointer 写法干净、
异常路径有兜底。
- −1：版本证据漂移未清且加重：RECHECK.md 只记到 R7（绑旧 hash 2d6fc977…/54b331d8…），
  本轮 R8 新版双 hash 未入 RECHECK；送判草稿绑更旧的 R4 hash；ISSUES.md 仍写
  「blind review is self-review only」。换人须靠派单才能对齐版本（见问题清单 1）。
- −1：sim 脚本在 evidence/ 不在 zip 内、且未覆盖本轮 pointer/panel 改动，
  复检一键复跑性仍弱。
- −1：物品 vx 每潮累加 tide*rnd(60,150)、仅靠撞墙 ×0.7 衰减，
  长局横向速度随机游走无上限钳制。
- −1：魔法数字遍布（碰撞半径 it.r+52、难度系数、配额公式），无注释说明调参依据；
  多指触控第二指 pointerdown 会覆盖 activePointer 并跳 tx（见 P2-2）。

### 总分 81/100（27+18+15+21）
**过 M 级底线 75，余量 6 分。** 较上一版 80 高 1 分，唯一来源是 Working 双触发
扣分恢复；panel 修复不重复加分，未改项（玩法压力、emoji、无实机证据、
证据漂移）扣分全部保留，未放水。建造者自评不采信。
本分是换人复判分，不是判定池判定，不发令牌。

## 问题清单（位置 / 问题 / 修法 / 严重度）

1. **送判文书绑定三代过期**：`evidence/board-judge-post-draft-20261231.md` 绑 R4
   双 hash（1893b50f…/06629fe3…）且正文仍称 localStorage P0 未修；
   `RECHECK.md` 只到 R7（2d6fc977…/54b331d8…），R8 三处修复与新双 hash 未入册；
   `ISSUES.md` 仍写盲审只有自评。照任一旧文书送判，令牌将绑到已被取代的 build。
   修法：送判前刷新判定包——绑定本轮双 hash（index 0316d382…44fb5f /
   zip ee5fb74e…55e1）、RECHECK 补 R8 轮（本复判三修复核可引）、附本复判 81/100、
   ISSUES 同步现状、旧包作废声明。均为文书动作，不动作品代码、不换 zip hash。
   严重度：**P0（送判包层面，作品本身无 P0）**。
2. **外部层全未做**：itch 登录/Join/建 project/上传 zip/勾 browser-play/
   prize-contact email/AI 披露/表单字段原文/提交回读/私密窗口实测/截图，全无证据。
   修法：令牌到后按既定六步序执行并回读截图。严重度：**P0（提交前置）**。
3. **gate/复检轮次**：gate-check 脚本 NOT-IMPLEMENTED、无 exit0；
   连 3 零改被 R8 改动重置、未满。修法：新版判定包明请判定方书面接受
   等价检查+短窗急单闸口径，或给脚本路径补跑 exit0；不许谎报。
   严重度：**P0（流程闸，卡令牌）**。
4. **玩法压力（tideTurn/update）**：反转不推船、配额零惩罚。
   修法（可选）：反转给船横向冲量或配额未达成扣奖励。
   严重度：P1，临截不建议改（换 hash 重走复判）。
5. **首潮配额/难度无真人测**：见 Working −1。修法：真人试玩后调参；临截无测不盲调。
   严重度：P1。
6. **收款路径未实测**：PayPal/Wise 到账未核，领奖预案未写。
   严重度：P1，获奖后领奖前核，预期标注未核实。
7. **emoji HUD 跨设备**：🏮/⛵ 改 canvas 小图标或纯文字。严重度：P2，不阻送判。
8. **多指/起步边缘（pointer 路）**：第二指 pointerdown 覆盖 activePointer 并
   立即 press 跳 tx，第一指随后 move 被忽略、up 不清 activePointer；
   标题/结算屏点按钮开局时同一指针 move 会把船拉向点击 x。
   单指评审场景无害。修法：activePointer 非空时忽略新 pointerdown，
   或开局后首帧锁定 tx=boat.x。严重度：P2，临截不建议为此换 hash。
9. **细节打磨项**：best 仅 game over 时落盘（中途关页丢高分）；
   over 屏物品冻结在面板后；键盘 a/d 不认大写、方向键未 preventDefault
   （overflow:hidden 下无实际滚动）；canvas 未按 devicePixelRatio 放大，
   大屏竖屏下略糊；按钮热区（y680–860）明显大于绘制区（724–816），
   点面板下沿空白也会开局（宽容设计，可接受）。严重度：P2。

## 结论：作品可送判，现有文书不可原样发

- 作品本体 **81/100 ≥ M 底线 75（余量 6）**，R8 三处 P1 修复静态成立、
  上一版修复未回退，作品层无 P0，值得送判定池要令牌。
- 但送判草稿/RECHECK/ISSUES 分别绑 R4/R7/自评口径：**原样发 = P0 证据错误，不可发**。
  先做问题 1 的文书刷新（新版判定包绑 zip
  `ee5fb74e7460bd002e94edaccf8fc3d33c3901966959734c5761b296681c55e1`、
  RECHECK 补 R8、附本复判、明请 gate 等价+短窗口径裁定），刷新后即可送判。
- 送判后仍须：判定池令牌绑新 zip hash → itch 外部层六步+回读截图 → 才许提交。
  止损线不变：2026-12-31 20:00 CST 无令牌不交，官方截 23:00 CST。
  本复判不发令牌、不替代判定池判定、无令牌禁交。
