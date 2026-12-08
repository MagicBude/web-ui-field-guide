# 带着成品回来，怎样指给 AI 看

“翻页的意思是对的，但字还没读完就换镜头了。”这句已经能指导修改：先调整显示时间，保留纸张和翻页动作。拿片子的起始帧、中间帧、结束帧各看一眼，接着连续播放一遍。“停下来看到什么”和“连续看起来怎样”回答的是两个问题。

## 从看到的问题找到改动

| 看到或听到的现象 | 提给 AI 的修改 | 怎么复查 |
| --- | --- | --- |
| 图、标题和说明一起往上飘，眼睛不知道跟谁。 | “封面先翻开，停住之后才出现纸名和编号；把正文两行一起呈现。” | 遮住声音，仍然能说出先看封面再看编号。 |
| 盒子停下时像突然撞墙。 | “在靠近目标角度时逐渐减速。允许轻轻超过目标再回到正面。”这里说的减速过程是缓动（easing），短暂越过目标叫过冲（overshoot）。 | 用半速播放，检查末尾是否自然落到能读字的正面。 |
| 前一张图消失得很突兀。 | “沿着叠起的纸边把上一张收回，下一张从那条边接上。” | 在交接点暂停，仍能认出两张图的关系。 |
| 结尾停在半空，拿来做封面读不出型号。 | “让最后一次翻页做完再停，封面取纸名完全显示的一帧。” | 对照封面和实际视频结尾，两处都能独立表达意思。 |
| 手机里小字被按钮压住。 | “把纸名从右下移到主体附近，留出平台按钮的位置，长字幕按句切换。” | 在准备发布的播放器里预览，确认纸名、编号和字幕完整。 |
| 有翻纸声，封面却还没动。 | “用同一个翻页开始时间作为画面和轻掠声的起点。” | 记录动作开始的那一帧，再检查声音的起音。 |
| 一段旁白听不清。 | “说纸名时压低配乐，说完再恢复，保留翻页声但让它比人声轻。”这个过程叫配乐闪避（ducking）。 | 开扬声器正常听一遍，能听清每个编号，再静音检查字幕。 |
| 循环播放时，纸样突然跳回去。 | “将最后的位置、大小和朝向对回第一帧，连播两遍检查接缝。” | 连看两轮；如果这是一条有结尾的介绍片，也可选择只播放一次。 |

**一次对照只改一个变量。** 把同一段导出成两份，保留镜头、内容、配乐。A 版用原来的停留，B 版只给型号多一秒。交给还没看过的人，问他记住哪个型号，以及在哪一版看清了。这个测试检验观看结果，比规定所有文字必须停几秒更有意义。

## 已安装技能时，可以怎样说

下列词是 Frame Smith v0.1.0 在 AI 对话中约定的任务名称。可以把自然语言放在后面，例如“beats，给样纸编号多一秒，其他镜头按原顺序”。真正制作视频还需要能预览和导出的运行环境。[技能指令原文](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/SKILL.md)

| 你想做的事 | 对应任务 | 本课示例 |
| --- | --- | --- |
| 新做一条片，或检查制作条件 | `craft`、`env` | 给六张自有纸样图写拍表；先确认当前项目可用的视频制作环境。 |
| 改主动作、改节拍、改出入场、改声音 | `engine`、`beats`、`reveals`、`sound` | 分别表示换成立方体、延长读字、调整标题的出现次序、移动翻纸声。 |
| 现有片子提质或调速度 | `restage`、`slower`、`faster` | 保留原镜头安排；降低开场切换速度，或压缩两次翻页之间的空等。 |
| 改画幅或检查成品 | `register`、`audit` | 从横屏改成竖屏时重排图和字；让 AI 列出可见缺陷和出现时间。 |

## 制作交付时还要看什么

**环境和交付物。** 上游配合 HyperFrame 或 Remotion 制作视频，也说明了如何识别已有的 Remotion 工程。Remotion 是按时间绘制每一幅画面、再生成视频的一种工具。技能约定分别交付主合成、封面定格和总帧数，登记实际宽、高、帧率和时长。只看到预览工具里多了一个片名，还不能确认视频正确。打开实际预览或导出，检查中途确实翻了页，最后能读到纸名。[环境说明](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/environment.md) · [登记与预览](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/registration.md)

**素材、配音和多设备。** 记下每张图片、字体和音频的来源。将横屏图片放到竖屏时，检查裁切有没有挡住纸边上的编号。只有音效表达“完成”的场景，需要补上可见反馈；网页读者选择减少动态效果时，也应有直接展示终态的方式。[素材说明](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/assets.md) · [声音分层和同步](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/sound-design.md)

**分层诊断。** 上游评分把主效果、节奏、出入场和声音分开，并检查它们的配合。可以先写一句“观众哪里没看懂”，再回到对应一层。例如一排字只显示半秒，更换配乐解决不了读字时间。工程检查还包括分辨率、遮挡、资源加载、能否预览出运动；这些都满足后，仍可请新读者说说他注意到的第一件事。[审片方法](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/showcraft.md) · [常见问题](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/anti-cheap-motion.md) · [交付检查](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/preflight.md)

## 想追溯某种方法的原文

阅读效果名字可查[原始菜单](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/effects-menu.md)，动效引擎有[四套配方](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/effect-catalog.md)，上游还提供[四个成品参考及说明](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/examples/EXAMPLES.md)。涉及速度和节拍可查[通用制作约定](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/motion-floor.md)与[节拍表](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/beat-structure.md)，涉及文字和卡片出现的先后可查[入场与退场](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/reveals.md)。想看一份具体合成如何组织，可以阅读上游提供的[海报立方体模板](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/templates/PosterCubeTumble.tsx)。

[回到动效目录](README.md) · [来源与许可](../SOURCES.md)
