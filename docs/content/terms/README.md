# 按现象找网页术语

看到一个效果却不知道叫什么？在本页用浏览器查找（Ctrl+F，macOS 用 ⌘F），输入一句可能说出口的话，例如“按钮被挡住”“变化太生硬”或“宽度对不上”。点进词条，先看它是什么意思，再拿需求例句和检查方法去试自己的页面。

## 按使用场景浏览

| 分类 | 条数 | 可以先看 |
| --- | ---: | --- |
| [通用网页](web.md) | 57 | 从网页上能点到、看到的东西学起。先找出按钮或面板，再观察它在输入、等待、成功和失败时怎么变。 |
| [移动网页](h5.md) | 30 | 拿起手机，留意手指、屏幕边缘、键盘和浏览器工具栏。H5 在这里指能在移动浏览器或应用内打开的网页。 |
| [动效与视觉](motion.md) | 35 | 先指出哪个对象动了、怎样停下，再比较排版、材质和层级。阅读时可以只改一个条件来观察差别。 |
| [微信小程序](mp.md) | 10 | 本页讨论微信小程序的页面、分享、通知和云服务。准备制作时，平台接口、配额与审核条件应查对应功能的当前文档。 |
| [网页基础](base.md) | 10 | 从看得见的现象入手，理解浏览器如何排版、加载资源和保留状态，方便你把一个问题讲给开发者或 AI。 |

五类共 **142 条**。每条保留了上游词库的中英文名、常见说法、别名和关联词。需求举例与操作检查按本教材的阅读场景编写。词条中的交互词典链接可在本地浏览器打开；从 GitHub 阅读 Markdown 时，HTML 链接可能先进入源码页。

词库改编自西瓜同学的 finesse-term。详见[来源与许可](../SOURCES.md)。

## 听起来像哪一种

每行列出这个词条收录的日常说法；如果搜不到整句，可以换成较短的关键词，例如“滑”“键盘”“筛选”。

### 通用网页

| 我可能会这样说 | 看这个词 |
| --- | --- |
| 鼠标放上去、鼠标移上去、指上去、经过的时候变、悬浮变色、滑过变 | [悬停态](web.md#term-hover-state) |
| 点下去有反馈、按下去、点一下有反应、按着的时候、点了没反应 | [按下态](web.md#term-active-state) |
| 那个蓝框好丑、点完有个框、去掉描边、Tab 键、键盘操作 | [焦点态](web.md#term-focus-visible) |
| 变灰、点不了、不能点、先不让点、灰色的按钮 | [禁用态](web.md#term-disabled-state) |
| 没有数据的时候、一条都没有、新用户打开、空空的、什么都没有时 | [空状态](web.md#term-empty-state) |
| 转圈、加载中、等数据的时候、loading、在读取 | [加载态](web.md#term-loading-state) |
| 先显示灰块、占位、假的框先撑着、别让页面跳 | [骨架屏](web.md#term-skeleton) |
| 加载失败、报错的时候、网断了、接口挂了怎么显示 | [错误态](web.md#term-error-state) |
| 加个小提示、放上去出现说明、鼠标停住显示文字、解释一下这个图标 | [文字提示](web.md#term-tooltip) |
| 点一下弹个小框、旁边弹出来、冒出一个面板 | [气泡卡片](web.md#term-popover) |
| 弹个窗、中间弹出来、盖住整页、弹出对话框 | [模态框](web.md#term-modal) |
| 从旁边推出来、右边滑出、侧边弹出面板、别跳走看详情 | [抽屉](web.md#term-drawer) |
| 提示一下就消失、飘个提示、弹个成功、一闪而过 | [轻提示](web.md#term-toast) |
| 删除前问一下、再确认一次、怕误删、你确定吗 | [二次确认](web.md#term-confirm-dialog) |
| 能反悔吗、撤回、删错了怎么办、恢复一下 | [撤销](web.md#term-undo) |
| 点开一列、下拉选、收进菜单里、三个点那个 | [下拉菜单](web.md#term-dropdown) |
| 并排切换、几个选项挨着、点一个亮一个 | [分段控件](web.md#term-segmented) |
| 分几个页签、上面切换、分类看、几栏切换 | [标签页](web.md#term-tabs) |
| 分几步、一步一步来、第一步第二步、填完再下一步 | [步骤条](web.md#term-stepper) |
| 知道自己在哪、上面显示路径、怎么退回去 | [面包屑](web.md#term-breadcrumb) |
| 翻页、分页显示、太多了分开、页码 | [分页](web.md#term-pagination) |
| 滚到底自动加载、一直往下滑、不用点加载更多 | [无限滚动](web.md#term-infinite-scroll) |
| 几万条卡、列表太长卡顿、数据量大滚不动 | [虚拟列表](web.md#term-virtual-list) |
| 太长了省略、显示不下、只显示两行、加个点点点 | [文本省略](web.md#term-truncate) |
| 滚动时固定、吸顶、表头别滚走、一直在上面、一滚下去提醒就没了、往下滚它别动 | [粘性定位](web.md#term-sticky) |
| 手机上也要能看、屏幕小的时候、自适应、缩小窗口 | [断点](web.md#term-responsive-breakpoint) |
| 排整齐、分成几列、对不齐、看着乱 | [栅格](web.md#term-grid-layout) |
| 图片加载完页面跳、先占住位置、图比例不一样 | [宽高比容器](web.md#term-aspect-ratio) |
| 被盖住了、显示不出来、在底下、被挡住 | [层级](web.md#term-z-index-layer) |
| 点了马上变、别等接口、秒响应、不要转圈 | [乐观更新](web.md#term-optimistic-update) |
| 打一个字请求一次、别请求那么频繁、输入完再搜、太卡了 | [防抖 / 节流](web.md#term-debounce-throttle) |
| 图片太多加载慢、滚到了再加载、打开好慢 | [懒加载](web.md#term-lazy-load) |
| 页面往下跳、内容往下窜、点歪了、刚要点就跑了、加载完位置变了 | [布局偏移](web.md#term-cls) |
| 字太浅、看不清、灰得看不见、颜色淡一点 | [对比度](web.md#term-contrast-ratio) |
| 填错了提示、必填项、格式检查、没填完不让提交 | [表单校验](web.md#term-form-validation) |
| 提示放旁边、哪错了看不出来、输入框下面提示 | [内联提示](web.md#term-inline-message) |
| 加个搜索、能筛选吗、找不到东西、按条件过滤 | [搜索与筛选](web.md#term-search) |
| 加标签、小方块显示分类、选中的显示出来 | [标签块](web.md#term-chip) |
| 加个红点、显示未读数、有新消息提醒、右上角数字 | [角标](web.md#term-badge) |
| 显示进度、进度条、还要多久、百分之多少 | [进度指示](web.md#term-progress) |
| 左边列表右边详情、点一条右边显示、两栏 | [主从布局](web.md#term-master-detail) |
| 页面没有重点、每块都一样大、不知道先看哪、最重要的那张图放大、后台满屏都是格子 | [主次布局](web.md#term-hero-module) |
| 模块东一块西一块、从上到下分几层、每一行都铺满、上面数字下面图表、后台排得很散 | [通栏横带](web.md#term-stacked-bands) |
| 图和数字各占一半、地图铺满整个页面、面板浮在图上面、大图当背景、图被挤得很小 | [全幅画布](web.md#term-full-bleed-canvas) |
| 不知道进行到哪一步、按状态分成几列、待办进行中已完成、一列一列并排、拖到下一列 | [看板分列](web.md#term-kanban-columns) |
| 看不出谁和谁撞了、谁在忙谁空着、按时间排成横条、排期一眼看不清、什么时候开始什么时候结束 | [时间轴泳道](web.md#term-timeline-swimlanes) |
| 顶部菜单去掉底色、菜单融进背景里、顶上那条分隔线不要、首屏被顶栏切了一刀、菜单直接压在大图上 | [透明顶栏](web.md#term-transparent-nav) |
| 菜单挪到右边、导航放最右边竖着一条、左边整块留给内容、菜单不想放左边、右边一条窄窄的图标、菜单放到页面右边竖着排 | [右侧竖轨菜单](web.md#term-right-rail) |
| 选中的那个才显示文字、选中哪个哪个变长、其余只留图标、顶栏写不下那么多字、入口太多一排放不下 | [当前项展开文字](web.md#term-expanding-tab) |
| 菜单全是图标不知道点到哪了、菜单不写字分不清当前页、页面名放大放左上角、点图标上面的名字跟着换、当前页的名字太小 | [页面大标题](web.md#term-page-title) |
| 侧边栏只留图标、侧边栏太占地方、菜单收成一列小图标、图标看不懂是干嘛的、屏幕窄菜单放不下、图标菜单鼠标停上去弹出文字 | [图标轨](web.md#term-icon-rail) |
| 常用的按钮放在菜单旁边、每次都要点进去找按钮、新建导出天天要点、菜单边上一列圆形按钮、最常用的动作放外面 | [快捷操作](web.md#term-quick-actions) |
| 键盘能用吗、Tab 键乱跳、无障碍 | [键盘顺序](web.md#term-tab-order) |
| 读屏、无障碍、盲人能用吗、图标没文字 | [无障碍标注](web.md#term-a11y-label) |
| 失败了能重试吗、再试一次、自动重连 | [重试](web.md#term-retry) |
| 卡片像便当盒一样大小错落、大卡片旁边放几张小卡片、主卡跨两行、不要每个格子都一样大 | [便当盒布局](web.md#term-bento-grid) |
| 横向图库可以拖动也可以点按钮、图片横着浏览、关掉大图回到刚才那张、照片左右滑着看 | [横向图库](web.md#term-horizontal-gallery) |

### 移动网页

| 我可能会这样说 | 看这个词 |
| --- | --- |
| 按钮被挡住、下面那条黑杠、iPhone 上盖住了、底部按钮太靠下、刘海挡住了 | [安全区](h5.md#term-safe-area) |
| 页面缩得很小、手机上显示不正常、字特别小、能捏合缩放 | [视口设置](h5.md#term-viewport-meta) |
| 不同手机大小不一样、小屏幕错位、按设计稿等比、iPhone SE 上乱了 | [尺寸适配](h5.md#term-rem-vw-adapt) |
| 线太粗、分割线难看、边框发虚、1px | [细边框](h5.md#term-hairline) |
| 图片糊、图标模糊、不清晰、二倍图 | [像素比](h5.md#term-dpr) |
| 头部会跟着滚、固定不住、滚动的时候抖、底部栏乱跑 | [滚动容器](h5.md#term-scroll-container) |
| 弹窗底下还能滑、背景跟着动、关掉弹窗回到顶部、穿透 | [滚动穿透](h5.md#term-scroll-lock) |
| 拉到底还能拽、回弹、露出白边、橡皮筋 | [橡皮筋滚动](h5.md#term-rubber-band) |
| 键盘挡住输入框、打字时看不见、输入法弹出来乱了、底部按钮被键盘遮住 | [键盘顶起](h5.md#term-keyboard-push) |
| 关掉弹窗底下也点了、点一次跳两下、莫名其妙跳转 | [点击穿透](h5.md#term-click-penetration) |
| 点了一片灰、有个蓝框闪、点击变色难看 | [点击高亮](h5.md#term-tap-highlight) |
| 点不准、太小了、老点错、手指点不到 | [点击热区](h5.md#term-touch-target) |
| 够不到、单手不好点、按钮太靠上、手机太大 | [拇指区](h5.md#term-thumb-zone) |
| 底部固定按钮、一直在下面、最后一条看不见、按钮盖住内容 | [吸底操作栏](h5.md#term-sticky-footer) |
| 底部导航、下面那排、几个大入口、切换板块 | [底部标签栏](h5.md#term-tab-bar) |
| 从下面弹出来、半个屏幕的弹窗、上拉面板、底部选择 | [底部弹层](h5.md#term-bottom-sheet) |
| 点更多弹一列、底部选项、分享菜单、长按弹菜单 | [动作面板](h5.md#term-action-sheet) |
| 往下拉刷新、下拉更新、拉一下加载 | [下拉刷新](h5.md#term-pull-to-refresh) |
| 滑到底加载更多、自动加载下一页、一直往下刷 | [上拉加载](h5.md#term-load-more) |
| 左滑删除、滑动出按钮、横着划、滑一下操作 | [滑动手势](h5.md#term-swipe-gesture) |
| 按住不放、按久一点弹出、按住选择、按着不松手 | [长按](h5.md#term-long-press) |
| 点击有延迟、反应慢半拍、点两下放大了、误缩放 | [双击缩放](h5.md#term-double-tap-zoom) |
| 微信里打不开、App 里显示不对、内嵌浏览器、在微信打开 | [WebView 容器](h5.md#term-webview) |
| 顶部两条、时间挡住了、有两个返回按钮、顶上那条 | [状态栏与导航栏](h5.md#term-status-bar) |
| 顶到最上面、全屏铺满、通栏背景、不要留白边 | [沉浸式](h5.md#term-immersive) |
| 震一下、有点手感、震动反馈 | [触感反馈](h5.md#term-haptic) |
| 横过来乱了、转屏、横屏怎么办 | [横竖屏](h5.md#term-orientation) |
| 电脑上打开很怪、宽屏拉满了、PC 上看很丑 | [桌面手机画框](h5.md#term-desktop-frame) |
| 转发出去没图、分享的样子、发给朋友显示 | [分享卡片](h5.md#term-share-preview) |
| 没网的时候、地铁里打不开、弱网、断网提示 | [断网态](h5.md#term-offline-state) |

### 动效与视觉

| 我可能会这样说 | 看这个词 |
| --- | --- |
| 变化太生硬、别一下子跳、平滑一点、加个渐变 | [过渡](motion.md#term-transition) |
| 太慢了、太快看不清、动画时间、有点拖 | [动效时长](motion.md#term-duration) |
| 看着有点土、很机械、不自然、像 PPT | [缓动曲线](motion.md#term-easing) |
| 弹一下、Q 弹、有弹性、回弹效果 | [弹簧动效](motion.md#term-spring) |
| 点了有反应、加点小动效、细节生动一点、太死板 | [微交互](motion.md#term-micro-interaction) |
| 按下去缩小、有按压感、点了变小一点 | [缩放反馈](motion.md#term-scale-feedback) |
| 切换页面生硬、跳转动画、页面切换、换页效果 | [转场](motion.md#term-page-transition) |
| 图片飞过去、点开放大、连贯一点、从列表展开 | [元素接续](motion.md#term-shared-element) |
| 一个一个出来、依次显示、错开出现、有节奏地出现 | [错峰入场](motion.md#term-stagger) |
| 滚到出现、往下滑淡入、滚动的时候动一下 | [滚动揭示](motion.md#term-scroll-reveal) |
| 背景滚得慢、有层次感、纵深、视差效果 | [视差](motion.md#term-parallax) |
| 灰块闪一下、有个光扫过、骨架屏动一下 | [微光](motion.md#term-shimmer) |
| 有人会晕、关掉动画、动效太多、无障碍动效 | [减弱动效](motion.md#term-reduced-motion) |
| 标题不突出、看着一团、分不清主次、字号乱 | [字阶](motion.md#term-type-scale) |
| 加粗一点、不够醒目、太粗了、重点不明显 | [字重张力](motion.md#term-font-weight) |
| 太挤了、空一点、不透气、松一点、间距不舒服、横向紧一点纵向松一点、卡片之间和里面的空隙分开调 | [留白](motion.md#term-whitespace) |
| 加个阴影、浮起来、立体一点、阴影难看 | [高度层级](motion.md#term-elevation) |
| 磨砂效果、半透明模糊、透出下面、能看见底下但看不清 | [毛玻璃](motion.md#term-glassmorphism) |
| 太平了、颗粒感、有点假、太干净了没质感 | [噪点](motion.md#term-grain) |
| 四周暗一点、聚焦中间、边缘压暗 | [暗角](motion.md#term-vignette) |
| 太花了、颜色太多、五颜六色、主色用哪、看着乱 | [强调色占比](motion.md#term-accent-ratio) |
| 圆角不统一、有的圆有的方、边角怪怪的、倒角、卡片里面和外面的圆角要协调、图片和卡片的边角不顺 | [圆角一致性](motion.md#term-radius-consistency) |
| 按下去没有分量、点了没质感、回弹一下更带劲、按钮按着没手感 | [按压回弹](motion.md#term-press-rebound) |
| 开关切换太生硬、滑块要有弹性感、切换没有质感、开关按钮死板 | [弹性开关](motion.md#term-elastic-toggle) |
| 点哪波从哪散、按钮要有水波纹、点击涟漪效果、按下去有扩散反馈 | [水波按钮](motion.md#term-tap-ripple) |
| 点赞要有爆炸感、点了要飞出小点、双击点赞动效、点击要有惊喜感 | [点击爆散](motion.md#term-like-burst) |
| 打勾要画出来、成功状态要有过程、对勾动画、提交成功的动效 | [成功勾选](motion.md#term-checkmark-draw) |
| 滑块数值要跟着走、拖动滑块要联动显示、滑块和气泡不同步、进度条数字对不上 | [液态滑块](motion.md#term-synced-slider) |
| 数字要滚动增长、数据要跳着涨、统计数字动画、计数器效果 | [数字滚动](motion.md#term-number-roll) |
| 加载完内容跳一下、骨架屏切真实内容会抖、数据来了页面跳动、加载完成瞬间布局变了 | [骨架落位](motion.md#term-skeleton-handoff) |
| 卡片要翻面、点了翻到背面、3D 翻转卡片、卡片正反面切换 | [卡片翻面](motion.md#term-card-flip-3d) |
| 汉堡菜单变叉、图标切换要过渡、菜单按钮点了变个样、图标之间要有动画 | [图标变形](motion.md#term-icon-morph) |
| 卡片划走要看到后面的、堆叠卡片抽走一张、滑走展示下一张、卡片堆叠效果 | [卡片抽走](motion.md#term-card-stack-swipe) |
| 弹出的抽屉一晃就收回去了、底部面板停留时间、弹出来太快看不清、面板一闪而过 | [底部抽屉停留](motion.md#term-sheet-hold) |
| 白底灰卡，黑底深卡、不用阴影也能分层、卡片和背景混在一起、用深浅灰区分层次 | [表面明度层级](motion.md#term-surface-hierarchy) |

### 微信小程序

| 我可能会这样说 | 看这个词 |
| --- | --- |
| 小程序太大了、首页打开慢、包体积超限、分包 | [分包加载](mp.md#term-mp-subpackage) |
| 跳转失败、页面栈溢出、返回要点好多次、navigateTo 报错 | [页面栈](mp.md#term-mp-page-stack) |
| 切回来又请求了一次、页面数据没刷新、定时器没清掉、onLoad 和 onShow 区别 | [小程序生命周期](mp.md#term-mp-lifecycle) |
| 每个页面复制一样的代码、改样式要改好几个地方、怎么封装组件 | [自定义组件](mp.md#term-mp-custom-component) |
| 标题被右上角按钮挡住、自定义导航栏怎么对齐、胶囊按钮 | [胶囊按钮 / 自定义导航栏](mp.md#term-mp-capsule) |
| 转发出去的卡片不对、分享标题是默认的、怎么自定义转发内容 | [转发分享](mp.md#term-mp-share) |
| 一进来就要求授权、登录卡住了、openid 和 unionid 区别 | [授权登录](mp.md#term-mp-login) |
| 生成小程序码、扫码进指定页面、scene 参数太长 | [小程序码](mp.md#term-mp-code) |
| 消息发不出去、怎么提醒用户、小程序能推送吗 | [订阅消息](mp.md#term-mp-subscribe-msg) |
| 不想自己搭后端、云函数、小程序怎么存数据 | [云开发](mp.md#term-mp-cloud) |

### 网页基础

| 我可能会这样说 | 看这个词 |
| --- | --- |
| 宽度对不上、加了内边距就撑破了、设了 100% 还是超出去、border-box 是什么 | [盒模型](base.md#term-box-model) |
| 横向排列不齐、垂直居中怎么弄、float 布局乱了、flex 居中 | [Flex 布局](base.md#term-flexbox) |
| absolute 定位跑偏了、元素飞到别的地方去了、relative 和 absolute 区别 | [定位方式](base.md#term-position-types) |
| 点了子元素外层也触发了、点哪都关闭弹窗、点一下触发了两次、stopPropagation | [事件冒泡](base.md#term-event-bubbling) |
| 接口报跨域错误、CORS 报错、No Access-Control-Allow-Origin | [跨域](base.md#term-cors) |
| 更新了但用户看到的还是旧版本、接口每次都重新请求、怎么用缓存 | [强缓存与协商缓存](base.md#term-http-cache) |
| 打开是一片白、首屏加载慢、白屏时间太长 | [首屏时间 / 白屏](base.md#term-first-screen) |
| H5 怎么调用拍照、网页里唤起 App 功能、JSBridge | [H5 与 Native 通信](base.md#term-jsbridge) |
| 读屏软件读不出结构、SEO 抓取不到重点、div 太多了怎么办 | [语义化标签](base.md#term-semantic-html) |
| 记住用户的设置、刷新页面数据没了、localStorage 和 Cookie 区别 | [本地存储](base.md#term-storage) |
