# 交互教材怎样让差别看得见

查看日期为 2026 年 12 月 8 日。下面记录原站呈现了什么，以及观察的依据。

| 来源 | 实际查看 | 值得观察的做法 |
| --- | --- | --- |
| [Flexbox Froggy](https://flexboxfroggy.com/) | 在 Edge 实际操作了英文第一关。先让青蛙居中，再让它靠到行的末端。 | 青蛙居中时，读者能看见目标荷叶仍在右边。改变对齐方式后两者重合，便可进入下一关。正确与否能用画面检验。 |
| [web.dev 的盒模型课](https://web.dev/learn/css/box-model) | 阅读了正文、尺寸示例和嵌入演示的操作说明。 | 给同一个元素加内边距和边框，就能解释它为何比预想更宽。用实际尺寸把示意图和页面行为连起来。 |
| [Josh W. Comeau 的 CSS 过渡课](https://www.joshwcomeau.com/animation/css-transitions/) | 查看了匀速与缓动部分的时间轴、播放入口、位置残影及配文。 | 相同时间间隔内的位移可以不同。读者除了看一遍播放，还能停在中途比较位置。 |
| [Carbon Design System 的加载模式](https://www.carbondesignsystem.com/building-blocks/core/patterns/loading) | 阅读了骨架占位和加载指示两节的文档。 | 在结果出现前，可以预先表示内容的位置，也可以只表示系统正在工作。两种反馈告诉读者的信息不同。 |
| [W3C 的模态对话框示例](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/dialog/) | 查看了示例、焦点管理说明与键盘操作表。 | 检查对话框时，要观察打开后焦点到了哪里、背景是否仍可操作，以及退出后怎样继续。 |

## 与本站的练习对照

- [卡片间距](../../site/examples/card-spacing/index.html#box-model)给滑杆配了一道可以自己检查的题。读者要同时达到“两卡间隔 24 像素”和“卡片保持原高度”两个可见条件。
- [归架动效](../../site/examples/motion-timing/index.html#easing)把两个书封停在同一时刻。示例采用一条特定的减速曲线，所以时间过半时下方书封走完 75%；这个数值仅适用于本例。
- [书单状态](../../site/examples/list-states/index.html)允许停住等待画面，再切换文字提示与骨架。查到零本和读取失败各有不同的下一步。
- [取消预约](../../site/examples/cancel-booking/index.html)让读者在同一张票上试两次，看到“先确认”与“可撤销”分别在哪一步改变预约。

书店场景、需求例句、CSS 图形和归架动图均为本站自制。后续试学可以换成新场景，请读者解释哪段空白要变、为什么该提供重试，以及关闭对话框后应该回到哪里。

## 表单反馈、滚动与图片占位

2026 年 12 月 9 日查阅以下资料。

| 来源 | 实际查看 | 对应实验 |
| --- | --- | --- |
| [W3C 表单反馈教程](https://www.w3.org/WAI/tutorials/forms/notifications/) | 阅读总览提示、字段旁提示和焦点处理的文字说明。 | [报名表](../../site/examples/booking-form/index.html)让同一处错误出现在表单顶部或输入框旁。 |
| [MDN 粘性定位说明](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position#sticky) | 阅读定位的定义与滚动祖先、容器边界的说明。 | [分组书单](../../site/examples/sticky-reading/index.html)沿书单的滚动内框定位标题，并逐组换标题。 |
| [web.dev 布局偏移指南](https://web.dev/articles/optimize-cls) | 阅读图片缺少尺寸与预留空间的说明，以及 CLS 的指标定义。 | [封面对照](../../site/examples/cover-shift/index.html)显示按钮在单次模拟加载中的位移。 |
| [Carbon Design System 的标签指南](https://www.carbondesignsystem.com/building-blocks/core/components/tag/guidelines) | 阅读标签用途与分类、筛选的文字说明。 | [书单筛选](../../site/examples/filter-books/index.html#chip)用小标签列出正在生效的条件。 |
| [GOV.UK Design System 的分页指南](https://design-system.service.gov.uk/components/pagination/) | 阅读使用条件、当前页标记、窄屏页码和前后页的示例代码。 | [长书单对照](../../site/examples/browse-booklist/index.html#pagination)用三页书展示页码跳转，并加上本站自制的另一种追加列表。 |

## 同一任务贯穿课程

2026 年 12 月 9 日查阅以下资料。

- 阅读 Diátaxis 对教程目标、可见结果和连贯学习步骤的说明。本站围绕同一张报名页安排五次练习，每次留下下一课或最终需求可用的结果。[Diátaxis 教程设计](https://diataxis.fr/tutorials/)
- 阅读 MDN 对原生展开和模态框的说明，重点查阅摘要控件、键盘操作以及模态框打开后的行为。示例文字、结构和交互设计为本站自编。[MDN 展开控件](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details) · [MDN 对话框](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)

## 草稿与常见控件

2026 年 12 月 9 日查阅以下资料。

- 阅读 MDN 对本地存储、存储受限和文件地址行为的说明，用于第 5 课的草稿及下载退路。[MDN 本地存储](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- 查阅鼠标移到控件或键盘获得焦点时出现的短提示，重点看怎样继续阅读和收起。本站为同一份书单制作原创练习。[W3C 悬停或聚焦内容](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)
- 查阅标签页、当前面板和键盘移动规则，对照同一本书上的真实操作。[W3C 标签页](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
- 阅读任务完成进度和可访问名称的代码示例。报名练习分别显示当前步骤、已完成步骤和独立的待取书数量。[MDN 进度元素](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress)

## 布局、书单加载与浏览器机制

2026 年 12 月 9 日查阅以下资料。

- 阅读弹性布局中的换行、定位参照和对比度门槛。[活动排版](../../site/examples/layout-board/index.html)使用可换行的按钮、可滚动的小窗口和重新计算对比度的两组文字。[MDN 弹性布局](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts) · [MDN 定位](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position) · [W3C 文字对比度](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- 阅读浏览器复用缓存、过期后核对版本和跨源读取时的许可规则。[长书单加载](../../site/examples/list-loading/index.html)用本地数据展现请求和读取结果，页面会注明模拟环节。[MDN HTTP 缓存](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) · [MDN 跨源资源共享](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- 阅读页面区域、事件传播路径以及 Android WebView 的宿主通信文档。[浏览器基础](../../site/examples/browser-basics/index.html)切换真实标签并记录一次点击的处理顺序，App 提供借阅码的情境用本地状态模拟。[W3C 网页区域](https://www.w3.org/WAI/tutorials/page-structure/regions/) · [MDN 事件冒泡](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling) · [Android WebView](https://developer.android.com/develop/ui/views/layout/webapps/webview#BindingJavaScript)

## 移动网页的尺寸、触点与外壳

2026 年 12 月 9 日查阅以下资料。

- 阅读设备宽度、屏幕安全边距和物理像素比的定义。教学画框用可调的尺寸说明视口，把模型里的安全区和像素比例写在预览旁。[MDN 视口设置](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport) · [MDN 安全区变量](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env) · [MDN 设备像素比](https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio)
- 阅读点击目标的尺寸与间隔例外、触摸和鼠标共用的指针事件，以及滚动到边界后的行为。票夹保留可以用键盘执行的入口。[W3C 点击目标最小尺寸](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [MDN 指针事件](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) · [MDN 滚动边缘行为](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overscroll-behavior)
- 阅读 CSS 视口横竖的判断、振动支持、离线缓存与回退，以及 Open Graph 的标题、配图和网址字段。本站用本地窗口验证排版变化，触感、平台卡片和网络切换用模拟行为讲解。[MDN 视口朝向](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/orientation) · [MDN 振动 API](https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API) · [MDN 离线工作指南](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation) · [Open Graph 协议](https://ogp.me/)

## 动作反馈与视觉对照

2026 年 12 月 9 日查阅以下资料。

- 阅读系统“减少动态效果”的检测方法、交互动效的无障碍要求，以及网页视图切换的工作方式。本站练习可以反复观察操作和结果，操作结果用文字或可查看的终态保留。[MDN 减少动态效果](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) · [W3C 交互动效](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) · [MDN 视图切换](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
- 阅读字重、投影和背景模糊的属性说明。练习同一段文案的一次一项调整，便于观察大小、浓淡、距离感和文字可读性的影响。[MDN 字重](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-weight) · [MDN 投影](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-shadow) · [MDN 背景滤镜](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter)

## 微信小程序页面与服务

2026 年 12 月 9 日查阅微信开放文档和 CloudBase 文档。例子使用本站原创的通用预览和本地模拟数据，浏览器里的操作结果可以核对。平台实际渲染、授权与消息交付需要在小程序环境中验证。

- 阅读打开下一级页面、返回上一级、加载和显示回调的说明。活动模型显示走过的页面、保留的筛选和触发的事件。[微信开放文档 · 页面路由](https://developers.weixin.qq.com/miniprogram/dev/framework/app-service/route.html) · [微信开放文档 · Page](https://developers.weixin.qq.com/miniprogram/dev/reference/api/Page.html)
- 阅读分包配置、组件结构和自定义导航样式。用首次和再次进入导览作比较，再观察活动卡传入的数据，以及导航标题旁为系统按钮安排的位置。[微信开放文档 · 分包](https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages/basic.html) · [微信开放文档 · 组件](https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/) · [微信开放文档 · 页面配置](https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/page.html)
- 阅读分享内容、登录临时凭证、小程序码入口和订阅结果。模型让读者试出进入的场次以及同意或跳过提醒后的报名记录。[微信开放文档 · 分享回调](https://developers.weixin.qq.com/miniprogram/dev/reference/api/Page.html#onShareAppMessage-Object-object) · [微信开放文档 · 小程序登录](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/login.html) · [微信开放文档 · 获取小程序码](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/qr-code.html) · [微信开放文档 · 订阅消息](https://developers.weixin.qq.com/miniprogram/dev/api/open-api/subscribe-message/wx.requestSubscribeMessage.html)
- 阅读数据库事务的说明。共享余位练习让两台示意设备尝试同一个名额，用确认结果和余位对照请求前后。[CloudBase · 数据库事务](https://docs.cloudbase.net/database/transaction)
