# 动效与视觉术语（35 条）

[返回术语索引](README.md)

先指出哪个对象动了、怎样停下，再比较排版、材质和层级。阅读时可以只改一个条件来观察差别。

词库来自西瓜同学的 finesse-term。中文解释经过选编，下文的需求和检查是本教材为练习编写的示例。[本类上游数据](https://github.com/mouse-lin/finesse-term/blob/e5abc56382ab0c393aa11f9d877c6db91d9956c0/skills/finesse-term/data/motion.json) · [来源与许可](../SOURCES.md)

## 本页词条

- **运动**　[过渡](#term-transition)、[动效时长](#term-duration)、[缓动曲线](#term-easing)、[弹簧动效](#term-spring)、[微交互](#term-micro-interaction)、[缩放反馈](#term-scale-feedback)、[转场](#term-page-transition)、[元素接续](#term-shared-element)、[错峰入场](#term-stagger)、[滚动揭示](#term-scroll-reveal)、[视差](#term-parallax)、[微光](#term-shimmer)、[按压回弹](#term-press-rebound)、[弹性开关](#term-elastic-toggle)、[水波按钮](#term-tap-ripple)、[点击爆散](#term-like-burst)、[成功勾选](#term-checkmark-draw)、[液态滑块](#term-synced-slider)、[数字滚动](#term-number-roll)、[骨架落位](#term-skeleton-handoff)、[卡片翻面](#term-card-flip-3d)、[图标变形](#term-icon-morph)、[卡片抽走](#term-card-stack-swipe)、[底部抽屉停留](#term-sheet-hold)
- **无障碍**　[减弱动效](#term-reduced-motion)
- **视觉样式**　[字阶](#term-type-scale)、[字重张力](#term-font-weight)、[留白](#term-whitespace)、[高度层级](#term-elevation)、[毛玻璃](#term-glassmorphism)、[噪点](#term-grain)、[暗角](#term-vignette)、[强调色占比](#term-accent-ratio)、[圆角一致性](#term-radius-consistency)、[表面明度层级](#term-surface-hierarchy)

<a name="term-transition"></a>

## 过渡（Transition）

状态变化时不是瞬间跳到新样子，而是用一小段时间平滑过去。

**你可能会说**　“变化太生硬”、“别一下子跳”、“平滑一点”、“加个渐变”

**相关叫法与检索词**　渐变过去、别硬切、平滑变化

**可以这样对 AI 说**

> 让“收藏”按钮从浅色平滑变为选中色，状态变化立即开始，文字仍然清楚。

**怎样检查**　连续切换几次，比较起点、终点及快速反向操作时的表现。

**一起看**　[缓动曲线](#term-easing)、[动效时长](#term-duration)、[悬停态](web.md#term-hover-state)

[打开交互词典中的这一条](../examples/terms.html#transition)

<a name="term-duration"></a>

## 动效时长（Duration）

动画从起点走到终点花的时间。距离和用途不同，同样的时长可能让人感觉太慢或来不及看清。

**你可能会说**　“太慢了”、“太快看不清”、“动画时间”、“有点拖”

**相关叫法与检索词**　快慢、多久、太慢了

**可以这样对 AI 说**

> 按钮反馈快速完成，较大面板的移入给人看清来源的时间，两种动作都能及时继续操作。

**怎样检查**　先开关一次，再连续操作几次，留意有没有等待动画播完才能做下一步。

**一起看**　[过渡](#term-transition)、[缓动曲线](#term-easing)、[减弱动效](#term-reduced-motion)

[打开交互词典中的这一条](../examples/terms.html#duration)

<a name="term-easing"></a>

## 缓动曲线（Easing）

同样的起点、终点与时长，途中仍可能匀速、加速、减速或先快后慢。这种速度随时间的变化叫缓动。

**你可能会说**　“看着有点土”、“很机械”、“不自然”、“像 PPT”

**相关叫法与检索词**　先快后慢、ease、曲线、机械感

**可以这样对 AI 说**

> 把参数面板做成刚开始移动较快、接近停止时逐渐减速，最后停在固定位置。

**怎样检查**　在同样的距离和时长下比较匀速版和减速版，指出哪一段快慢不同。

**容易混淆的地方**　匀速适合表达恒定速度，例如传送带的运动示意。界面的面板停稳时使用减速，能帮助人辨认终点。

**一起看**　[过渡](#term-transition)、[动效时长](#term-duration)、[弹簧动效](#term-spring)

[打开交互词典中的这一条](../examples/terms.html#easing)

<a name="term-spring"></a>

## 弹簧动效（Spring Animation）

用类似弹簧的运动表现拉伸和回落。有些设置会越过终点再弹回，也可以调到平稳停下。

**你可能会说**　“弹一下”、“Q 弹”、“有弹性”、“回弹效果”

**相关叫法与检索词**　回弹、弹一下、Q 弹

**可以这样对 AI 说**

> 让选中的卡片略微越过目标位置，再回到原位，不要让文字一直晃动。

**怎样检查**　连续切换多张卡片，检查每次最后都落在同一位置。

**一起看**　[缓动曲线](#term-easing)、[缩放反馈](#term-scale-feedback)、[底部弹层](h5.md#term-bottom-sheet)、[按压回弹](#term-press-rebound)

[打开交互词典中的这一条](../examples/terms.html#spring)

<a name="term-micro-interaction"></a>

## 微交互（Micro-interaction）

一个操作对应的一点点即时反应：勾选打勾、点赞跳一下、切换滑过去。

**你可能会说**　“点了有反应”、“加点小动效”、“细节生动一点”、“太死板”

**相关叫法与检索词**　小动效、细节动画、点了有反应

**可以这样对 AI 说**

> 勾选一个筛选条件时立即显示勾选标记，旁边的已选数也随之更新。

**怎样检查**　只改一个选项，观察控件反馈和列表变化各是什么。

**一起看**　[过渡](#term-transition)、[缩放反馈](#term-scale-feedback)、[触感反馈](h5.md#term-haptic)、[按下态](web.md#term-active-state)

[打开交互词典中的这一条](../examples/terms.html#micro-interaction)

<a name="term-scale-feedback"></a>

## 缩放反馈（Scale Feedback）

按下时元素轻微缩小，松手弹回原尺寸，模拟被按下去的手感。

**你可能会说**　“按下去缩小”、“有按压感”、“点了变小一点”

**相关叫法与检索词**　按下去缩小、点了变小、按压感

**可以这样对 AI 说**

> 按住“保存”时让按钮略缩小，松手恢复原大小，不挤动旁边的按钮。

**怎样检查**　在按钮边缘按住、松手，看视觉尺寸与可点击区域是否仍好用。

**一起看**　[按下态](web.md#term-active-state)、[微交互](#term-micro-interaction)、[触感反馈](h5.md#term-haptic)、[弹簧动效](#term-spring)、[按压回弹](#term-press-rebound)、[水波按钮](#term-tap-ripple)、[点击爆散](#term-like-burst)

[打开交互词典中的这一条](../examples/terms.html#scale-feedback)

<a name="term-page-transition"></a>

## 转场（Page Transition）

从一个页面到另一个页面时的动作，用方向告诉用户「进去了」还是「退回来了」。

**你可能会说**　“切换页面生硬”、“跳转动画”、“页面切换”、“换页效果”

**相关叫法与检索词**　页面切换动画、跳转动效、换页

**可以这样对 AI 说**

> 从产品列表进入详情时向前展开，返回时给出相反方向的提示，并找回原来那行。

**怎样检查**　点进第三款再返回，注意方向和列表位置是否帮助你认路。

**一起看**　[元素接续](#term-shared-element)、[动效时长](#term-duration)、[缓动曲线](#term-easing)

[打开交互词典中的这一条](../examples/terms.html#page-transition)

<a name="term-shared-element"></a>

## 元素接续（Shared Element Transition）

点列表里的图，那张图直接「飞」到详情页的位置放大，而不是整页切换。

**你可能会说**　“图片飞过去”、“点开放大”、“连贯一点”、“从列表展开”

**相关叫法与检索词**　图片飞过去、接续动画、从列表放大到详情

**可以这样对 AI 说**

> 点案例封面时，让这张图从卡片的位置移动到详情页主图的位置，便于认出是同一案例。

**怎样检查**　记住小图上的一个明显细节，观察过渡中是否还能追踪到它。

**容易混淆的地方**　两端的宽高比不同也能做接续，但需要决定如何缩放或裁切，避免中途把图像拉扁。

**一起看**　[转场](#term-page-transition)、[宽高比容器](web.md#term-aspect-ratio)、[动效时长](#term-duration)

[打开交互词典中的这一条](../examples/terms.html#shared-element)

<a name="term-stagger"></a>

## 错峰入场（Stagger）

一组元素不是同时出现，而是每个晚一点点，形成一道流。

**你可能会说**　“一个一个出来”、“依次显示”、“错开出现”、“有节奏地出现”

**相关叫法与检索词**　一个一个出现、依次出现、错开

**可以这样对 AI 说**

> 案例首次出现时，前几张卡片轻微错开入场；快速浏览的人仍能立即选中案例。

**怎样检查**　打开一次列表，再快速向下滑，看看后排内容是否被无谓地推迟。

**一起看**　[滚动揭示](#term-scroll-reveal)、[动效时长](#term-duration)、[骨架屏](web.md#term-skeleton)

[打开交互词典中的这一条](../examples/terms.html#stagger)

<a name="term-scroll-reveal"></a>

## 滚动揭示（Scroll Reveal）

元素滚进视口时淡入并轻微上移，落地页常用。

**你可能会说**　“滚到出现”、“往下滑淡入”、“滚动的时候动一下”

**相关叫法与检索词**　滚到才出现、淡入、滚动动画

**可以这样对 AI 说**

> 向下滚到应用场景时，让标题和图片出现一次；返回这一段时直接读已经出现的内容。

**怎样检查**　先滚过该区块再向上返回，看标题是否重复隐藏。

**一起看**　[错峰入场](#term-stagger)、[视差](#term-parallax)、[减弱动效](#term-reduced-motion)

[打开交互词典中的这一条](../examples/terms.html#scroll-reveal)

<a name="term-parallax"></a>

## 视差（Parallax）

滚动时背景比前景走得慢，制造纵深。

**你可能会说**　“背景滚得慢”、“有层次感”、“纵深”、“视差效果”

**相关叫法与检索词**　背景滚得慢、分层滚动、纵深感

**可以这样对 AI 说**

> 给展览封面加轻微纵深，滚动时近处标题与远处背景移动速度不同。

**怎样检查**　跟踪背景和文字相对位置，减弱动态效果时仍应能读全标题。

**一起看**　[滚动揭示](#term-scroll-reveal)、[减弱动效](#term-reduced-motion)、[沉浸式](h5.md#term-immersive)

[打开交互词典中的这一条](../examples/terms.html#parallax)

<a name="term-shimmer"></a>

## 微光（Shimmer）

骨架屏上那道缓慢扫过的高光，表示「还在动，没死」。

**你可能会说**　“灰块闪一下”、“有个光扫过”、“骨架屏动一下”

**相关叫法与检索词**　骨架屏流光、灰块闪一下、扫光

**可以这样对 AI 说**

> 加载案例时，在占位卡片上显示缓慢且克制的亮带，数据到达后立刻停止。

**怎样检查**　在慢网络下等待，再等到真实内容出现，观察高光是否及时消失。

**一起看**　[骨架屏](web.md#term-skeleton)、[加载态](web.md#term-loading-state)、[动效时长](#term-duration)、[骨架落位](#term-skeleton-handoff)

[打开交互词典中的这一条](../examples/terms.html#shimmer)

<a name="term-reduced-motion"></a>

## 减弱动效（Reduced Motion）

系统里开了「减少动态效果」的用户，页面要自动收敛动效。

**你可能会说**　“有人会晕”、“关掉动画”、“动效太多”、“无障碍动效”

**相关叫法与检索词**　关掉动画、晕动症、prefers-reduced-motion

**可以这样对 AI 说**

> 当设备开启“减少动态效果”时，直接显示目标状态，继续保留完成标记和文字说明。

**怎样检查**　切换系统偏好，各做一次收藏并打开详情，确认两种条件下都能读懂结果。

**容易混淆的地方**　减少运动仍可用文字、形状和选中状态传达结果。也要留意自动播放和滚动时触发的位移。

**一起看**　[视差](#term-parallax)、[滚动揭示](#term-scroll-reveal)、[动效时长](#term-duration)

[打开交互词典中的这一条](../examples/terms.html#reduced-motion)

<a name="term-type-scale"></a>

## 字阶（Type Scale）

用一组有规律的字号区分标题、正文和辅助信息，让阅读顺序清楚。

**你可能会说**　“标题不突出”、“看着一团”、“分不清主次”、“字号乱”

**相关叫法与检索词**　字号层级、标题大小、字体大小的规律

**可以这样对 AI 说**

> 用可辨认的字号区别产品名称、段落标题、说明和图注，手机上也能分清层级。

**怎样检查**　换成长型号并把系统字体调大，检查标题换行后与正文的关系。

**一起看**　[留白](#term-whitespace)、[字重张力](#term-font-weight)、[对比度](web.md#term-contrast-ratio)

[打开交互词典中的这一条](../examples/terms.html#type-scale)

<a name="term-font-weight"></a>

## 字重张力（Weight Contrast）

字体笔画的粗细可以用来区别重点、正文和辅助信息。实际效果要结合字号、字体和背景判断。

**你可能会说**　“加粗一点”、“不够醒目”、“太粗了”、“重点不明显”

**相关叫法与检索词**　加粗、字太粗、粗细对比

**可以这样对 AI 说**

> 把标题与结论加重，正文保持适合长时间阅读的粗细；相同含义的文字采用一致字重。

**怎样检查**　快速扫一遍参数页，观察最先看到的词是否真是最重要的信息。

**一起看**　[字阶](#term-type-scale)、[对比度](web.md#term-contrast-ratio)、[留白](#term-whitespace)

[打开交互词典中的这一条](../examples/terms.html#font-weight)

<a name="term-whitespace"></a>

## 留白（Whitespace）

元素之间的空。分组靠的是「组内近、组间远」，不是靠画线。

**你可能会说**　“太挤了”、“空一点”、“不透气”、“松一点”、“间距不舒服”、“横向紧一点纵向松一点”、“卡片之间和里面的空隙分开调”

**相关叫法与检索词**　空一点、太挤了、间距、透气

**可以这样对 AI 说**

> 把“型号”和对应参数放近一点，在不同参数组之间留出较大空白。

**怎样检查**　先遮住小标题，看能否仅凭距离判断哪些数据属于一组。

**一起看**　[栅格](web.md#term-grid-layout)、[细边框](h5.md#term-hairline)、[字阶](#term-type-scale)

[打开交互词典中的这一条](../examples/terms.html#whitespace)

<a name="term-elevation"></a>

## 高度层级（Elevation / Shadow）

用阴影表示元素离页面有多高。越高的东西阴影越大越散。

**你可能会说**　“加个阴影”、“浮起来”、“立体一点”、“阴影难看”

**相关叫法与检索词**　投影、阴影、浮起来、立体感

**可以这样对 AI 说**

> 下拉菜单展开时用边缘和投影把它与下面的参数分开，普通卡片保持安静。

**怎样检查**　在浅色和深色背景上分别打开菜单，观察它的边界是否清楚。

**一起看**　[层级](web.md#term-z-index-layer)、[毛玻璃](#term-glassmorphism)、[噪点](#term-grain)、[卡片抽走](#term-card-stack-swipe)

[打开交互词典中的这一条](../examples/terms.html#elevation)

<a name="term-glassmorphism"></a>

## 毛玻璃（Glassmorphism / Backdrop Blur）

用半透明表面和背景模糊表现类似磨砂玻璃的效果，常出现在浮层或顶栏。

**你可能会说**　“磨砂效果”、“半透明模糊”、“透出下面”、“能看见底下但看不清”

**相关叫法与检索词**　磨砂、半透明模糊、背景虚化

**可以这样对 AI 说**

> 滚动图片经过顶栏时，顶栏能略透出背景颜色，同时保证栏目名清晰；模糊不可用时给它底色。

**怎样检查**　用明暗差别很大的两张图经过顶栏，比较菜单文字的可读性。

**一起看**　[高度层级](#term-elevation)、[粘性定位](web.md#term-sticky)、[噪点](#term-grain)

[打开交互词典中的这一条](../examples/terms.html#glassmorphism)

<a name="term-grain"></a>

## 噪点（Grain / Noise）

在大面积纯色或渐变上叠一层极淡的颗粒，消除数字化的死板感。

**你可能会说**　“太平了”、“颗粒感”、“有点假”、“太干净了没质感”

**相关叫法与检索词**　颗粒感、磨砂质感、纹理

**可以这样对 AI 说**

> 给海报背景加很淡的颗粒，保留标题和产品轮廓的清晰度。

**怎样检查**　查看有、无颗粒的同一张背景，并在手机上读小字号文字。

**一起看**　[暗角](#term-vignette)、[高度层级](#term-elevation)、[毛玻璃](#term-glassmorphism)

[打开交互词典中的这一条](../examples/terms.html#grain)

<a name="term-vignette"></a>

## 暗角（Vignette）

画面四周轻微压暗，把视线收拢到中间。

**你可能会说**　“四周暗一点”、“聚焦中间”、“边缘压暗”

**相关叫法与检索词**　四周压暗、边缘变暗、聚焦中间

**可以这样对 AI 说**

> 稍微压暗案例封面边缘，把注意力留给中央工件，同时保留边缘上的信息。

**怎样检查**　把效果开关各看一次，检查角落的型号文字是否还能读清。

**一起看**　[噪点](#term-grain)、[沉浸式](h5.md#term-immersive)、[高度层级](#term-elevation)

[打开交互词典中的这一条](../examples/terms.html#vignette)

<a name="term-accent-ratio"></a>

## 强调色占比（Accent Ratio）

强调色在页面中的覆盖范围和出现位置，影响访客会先注意哪个入口或状态。

**你可能会说**　“太花了”、“颜色太多”、“五颜六色”、“主色用哪”、“看着乱”

**相关叫法与检索词**　主色用多少、太花了、强调色

**可以这样对 AI 说**

> 让“提交询价”成为这页最容易找到的动作，把其他入口保留为次要样式。

**怎样检查**　让第一次来的人指出下一步入口，再换成灰度检查按钮仍否好找。

**一起看**　[对比度](web.md#term-contrast-ratio)、[高度层级](#term-elevation)、[留白](#term-whitespace)

[打开交互词典中的这一条](../examples/terms.html#accent-ratio)

<a name="term-radius-consistency"></a>

## 圆角一致性（Radius Consistency）

让用途相近的组件使用协调的圆角。外框包住内图时，还需要考虑边框厚度和两者之间的距离。

**你可能会说**　“圆角不统一”、“有的圆有的方”、“边角怪怪的”、“倒角”、“卡片里面和外面的圆角要协调”、“图片和卡片的边角不顺”

**相关叫法与检索词**　圆角大小、有的圆有的方、倒角

**可以这样对 AI 说**

> 让同一类按钮采用一致圆角，嵌在卡片内的图片圆角要顺着外框。

**怎样检查**　逐张检查有无内层图片在外框转角处露出突兀的尖角。

**一起看**　[高度层级](#term-elevation)、[留白](#term-whitespace)、[宽高比容器](web.md#term-aspect-ratio)

[打开交互词典中的这一条](../examples/terms.html#radius-consistency)

<a name="term-press-rebound"></a>

## 按压回弹（Overshoot Press）

控件按下时缩小或下沉，松手时越过静止尺寸，再回到原位，像按键释放后的回弹。

**你可能会说**　“按下去没有分量”、“点了没质感”、“回弹一下更带劲”、“按钮按着没手感”

**相关叫法与检索词**　压过头再弹回来、回弹按压、按压反馈

**可以这样对 AI 说**

> 按钮按下时压缩，松手略微回弹再停稳，文字和旁边的控件保持原位置。

**怎样检查**　重复按压两次，看回弹是否结束、按钮是否仍能及时响应。

**一起看**　[弹簧动效](#term-spring)、[缩放反馈](#term-scale-feedback)、[动效时长](#term-duration)

[打开交互词典中的这一条](../examples/terms.html#press-rebound)

<a name="term-elastic-toggle"></a>

## 弹性开关（Squash Toggle）

开关切换时滑钮先横向变长再压回原宽，用尺寸变化而不是缩放表达弹性。

**你可能会说**　“开关切换太生硬”、“滑块要有弹性感”、“切换没有质感”、“开关按钮死板”

**相关叫法与检索词**　滑钮拉伸、开关有弹性、squash & stretch

**可以这样对 AI 说**

> 开关滑钮从左滑到右时短暂拉长，停稳后恢复圆形，并同步更新“已开启”。

**怎样检查**　快速开关几次，观察滑钮位置、文字和最终设置是否一致。

**一起看**　[过渡](#term-transition)、[动效时长](#term-duration)

[打开交互词典中的这一条](../examples/terms.html#elastic-toggle)

<a name="term-tap-ripple"></a>

## 水波按钮（Tap Ripple）

点击反馈不是从控件中心散开，而是从手指实际按下的那一点散开，被控件形状「关住」。

**你可能会说**　“点哪波从哪散”、“按钮要有水波纹”、“点击涟漪效果”、“按下去有扩散反馈”

**相关叫法与检索词**　点击涟漪、水波纹效果、触点扩散

**可以这样对 AI 说**

> 在按钮的实际触点产生向外扩展的波纹，并让波纹止于按钮边界。

**怎样检查**　分别点按钮左端和右端，查看两次波纹的起点。

**一起看**　[微交互](#term-micro-interaction)、[缩放反馈](#term-scale-feedback)

[打开交互词典中的这一条](../examples/terms.html#tap-ripple)

<a name="term-like-burst"></a>

## 点击爆散（Like Burst）

点赞一类的关键操作，图标先弹大再回落，同时几颗粒子晚一点起步向外飞散。

**你可能会说**　“点赞要有爆炸感”、“点了要飞出小点”、“双击点赞动效”、“点击要有惊喜感”

**相关叫法与检索词**　点赞动效、爆炸反馈、粒子飞散

**可以这样对 AI 说**

> 收藏时先点亮星标，再出现少量装饰粒子；动画结束后星标继续表示已收藏。

**怎样检查**　关掉动态效果重新收藏，确认仍能判断当前状态。

**一起看**　[缩放反馈](#term-scale-feedback)、[微交互](#term-micro-interaction)

[打开交互词典中的这一条](../examples/terms.html#like-burst)

<a name="term-checkmark-draw"></a>

## 成功勾选（Checkmark Draw）

成功状态不是啪地出现，而是圆先描边画完，勾再接着画出来，靠先后顺序表达「过程」。

**你可能会说**　“打勾要画出来”、“成功状态要有过程”、“对勾动画”、“提交成功的动效”

**相关叫法与检索词**　描边画出来、对勾动画、打勾动效

**可以这样对 AI 说**

> 上传完成后先画圆环再画勾，同时显示“文件已上传”；失败时给独立的错误提示。

**怎样检查**　比较成功和失败两种结果，动作结束后依然能读出状态。

**一起看**　[过渡](#term-transition)、[动效时长](#term-duration)

[打开交互词典中的这一条](../examples/terms.html#checkmark-draw)

<a name="term-synced-slider"></a>

## 液态滑块（Synced Slider）

滑块的轨道填充、滑钮位置、数值气泡是三条动画，必须共用同一时长和缓动才像同一个东西在动。

**你可能会说**　“滑块数值要跟着走”、“拖动滑块要联动显示”、“滑块和气泡不同步”、“进度条数字对不上”

**相关叫法与检索词**　滑块联动、轨道滑钮同步、拖动数值气泡

**可以这样对 AI 说**

> 拖温度滑块时，滑钮、轨道颜色和上方数值跟随同一位置更新。

**怎样检查**　把手指停在刻度 50 再反向拖回，观察数字和滑钮有无落后。

**一起看**　[过渡](#term-transition)、[动效时长](#term-duration)、[缓动曲线](#term-easing)

[打开交互词典中的这一条](../examples/terms.html#synced-slider)

<a name="term-number-roll"></a>

## 数字滚动（Number Roll-up）

数字从 0 滚到目标值时逐渐减速，越接近最终值滚得越慢，不是匀速滚完突然刹住。

**你可能会说**　“数字要滚动增长”、“数据要跳着涨”、“统计数字动画”、“计数器效果”

**相关叫法与检索词**　计数器动画、数字跳动、统计数字滚动

**可以这样对 AI 说**

> 统计数更新时可以平滑滚到新值，停稳后完整显示真实数值。

**怎样检查**　先让数值增加，再让它变小，核对最终数字和单位。

**一起看**　[缓动曲线](#term-easing)、[动效时长](#term-duration)

[打开交互词典中的这一条](../examples/terms.html#number-roll)

<a name="term-skeleton-handoff"></a>

## 骨架落位（Skeleton Handoff）

骨架屏的每一块高度和形状必须提前对齐真实内容，内容到达那一刻才不会让页面跳一下。

**你可能会说**　“加载完内容跳一下”、“骨架屏切真实内容会抖”、“数据来了页面跳动”、“加载完成瞬间布局变了”

**相关叫法与检索词**　骨架屏切换不跳、内容到达不抖动、占位块对齐

**可以这样对 AI 说**

> 让案例卡片的占位图与真实封面比例一致，文字到达后也尽量在原处替换。

**怎样检查**　慢速加载带长标题的案例，盯着下一张卡片是否被推开。

**一起看**　[微光](#term-shimmer)、[骨架屏](web.md#term-skeleton)、[加载态](web.md#term-loading-state)

[打开交互词典中的这一条](../examples/terms.html#skeleton-handoff)

<a name="term-card-flip-3d"></a>

## 卡片翻面（3D Card Flip）

卡片绕竖轴翻转到背面，正反两面各自把背对镜头的那一刻藏起来，翻转途中不会看见对面穿帮。

**你可能会说**　“卡片要翻面”、“点了翻到背面”、“3D 翻转卡片”、“卡片正反面切换”

**相关叫法与检索词**　翻转卡片、正反面切换、3D 翻面

**可以这样对 AI 说**

> 点学习卡片显示背面的答案，再点可回到题面；只显示当前这一面的文字。

**怎样检查**　在翻到一半时留意背面的字有无透出，再用键盘翻回。

**一起看**　[过渡](#term-transition)、[动效时长](#term-duration)

[打开交互词典中的这一条](../examples/terms.html#card-flip-3d)

<a name="term-icon-morph"></a>

## 图标变形（Icon Morph）

一个图标变成另一个图标时，用同一组线条连续形变过去，不是切换成另一张图。

**你可能会说**　“汉堡菜单变叉”、“图标切换要过渡”、“菜单按钮点了变个样”、“图标之间要有动画”

**相关叫法与检索词**　汉堡变叉、图标形变、菜单图标动画

**可以这样对 AI 说**

> 点菜单后让三条线逐渐变成关闭符号，同时把按钮名称更新为“关闭菜单”。

**怎样检查**　在过渡前后分别检查图标和可读名称，再次点击应收起菜单。

**一起看**　[过渡](#term-transition)、[动效时长](#term-duration)

[打开交互词典中的这一条](../examples/terms.html#icon-morph)

<a name="term-card-stack-swipe"></a>

## 卡片抽走（Card Stack Swipe）

顶层卡片划走或点掉时，后面压着的卡片必须提前露出一点边、深一点投影，堆叠关系才成立。

**你可能会说**　“卡片划走要看到后面的”、“堆叠卡片抽走一张”、“滑走展示下一张”、“卡片堆叠效果”

**相关叫法与检索词**　卡片堆叠划走、堆叠卡片切换、划走露出下一张

**可以这样对 AI 说**

> 拖走上层的案例卡片时，下层卡片逐步抬到前面；轻轻拖后松手能放回原卡片。

**怎样检查**　先短拖松手，再完整拖走，核对前后顺序和下一张的身份。

**一起看**　[高度层级](#term-elevation)、[过渡](#term-transition)

[打开交互词典中的这一条](../examples/terms.html#card-stack-swipe)

<a name="term-sheet-hold"></a>

## 底部抽屉停留（Sheet Hold）

在演示底部面板时，将出现、停留、退出分成可辨认的阶段。真实表单或详情应给人足够时间，并提供主动关闭的方式。

**你可能会说**　“弹出的抽屉一晃就收回去了”、“底部面板停留时间”、“弹出来太快看不清”、“面板一闪而过”

**相关叫法与检索词**　面板停顿、弹出后停住、底部面板节奏

**可以这样对 AI 说**

> 教程动图中的底部说明面板先滑入、停住供阅读、再退出；正式页面由读者自己关闭。

**怎样检查**　暂停在停留阶段，逐字读完说明，再比较可操作页面的关闭方式。

**容易混淆的地方**　短视频可以设计固定停留时长。需读完内容或填写数据的交互面板，应由使用者决定何时退出。

**一起看**　[底部弹层](h5.md#term-bottom-sheet)、[动效时长](#term-duration)

[打开交互词典中的这一条](../examples/terms.html#sheet-hold)

<a name="term-surface-hierarchy"></a>

## 表面明度层级（Surface Hierarchy）

通过背景和卡片的明暗差分出层次，不必每一层都加阴影。

**你可能会说**　“白底灰卡，黑底深卡”、“不用阴影也能分层”、“卡片和背景混在一起”、“用深浅灰区分层次”

**相关叫法与检索词**　白底灰卡、黑底深卡、中性表面层级

**可以这样对 AI 说**

> 让背景、卡片和浮层在明暗上有清楚区分，并让上面的文字始终容易读。

**怎样检查**　打开浮层后指出哪一层当前可操作，再切换主题重新检查。

**一起看**　[对比度](web.md#term-contrast-ratio)

[打开交互词典中的这一条](../examples/terms.html#surface-hierarchy)
