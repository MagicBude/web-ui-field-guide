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
