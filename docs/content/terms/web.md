# 通用网页术语（57 条）

[返回术语索引](README.md)

从网页上能点到、看到的东西学起。先找出按钮或面板，再观察它在输入、等待、成功和失败时怎么变。

词库来自西瓜同学的 finesse-term。中文解释经过选编，下文的需求和检查是本教材为练习编写的示例。[本类上游数据](https://github.com/mouse-lin/finesse-term/blob/e5abc56382ab0c393aa11f9d877c6db91d9956c0/skills/finesse-term/data/web.json) · [来源与许可](../SOURCES.md)

## 本页词条

- **操作与反馈**　[悬停态](#term-hover-state)、[按下态](#term-active-state)、[撤销](#term-undo)、[无限滚动](#term-infinite-scroll)、[乐观更新](#term-optimistic-update)、[搜索与筛选](#term-search)
- **无障碍**　[焦点态](#term-focus-visible)、[对比度](#term-contrast-ratio)、[键盘顺序](#term-tab-order)、[无障碍标注](#term-a11y-label)
- **页面状态**　[禁用态](#term-disabled-state)、[空状态](#term-empty-state)、[加载态](#term-loading-state)、[骨架屏](#term-skeleton)、[错误态](#term-error-state)、[重试](#term-retry)
- **组件**　[文字提示](#term-tooltip)、[气泡卡片](#term-popover)、[模态框](#term-modal)、[抽屉](#term-drawer)、[轻提示](#term-toast)、[二次确认](#term-confirm-dialog)、[下拉菜单](#term-dropdown)、[分段控件](#term-segmented)、[标签页](#term-tabs)、[步骤条](#term-stepper)、[面包屑](#term-breadcrumb)、[分页](#term-pagination)、[标签块](#term-chip)、[角标](#term-badge)、[进度指示](#term-progress)、[透明顶栏](#term-transparent-nav)、[当前项展开文字](#term-expanding-tab)、[图标轨](#term-icon-rail)、[快捷操作](#term-quick-actions)、[横向图库](#term-horizontal-gallery)
- **性能与加载**　[虚拟列表](#term-virtual-list)、[防抖 / 节流](#term-debounce-throttle)、[懒加载](#term-lazy-load)、[布局偏移](#term-cls)
- **布局**　[文本省略](#term-truncate)、[粘性定位](#term-sticky)、[断点](#term-responsive-breakpoint)、[栅格](#term-grid-layout)、[宽高比容器](#term-aspect-ratio)、[层级](#term-z-index-layer)、[主从布局](#term-master-detail)、[主次布局](#term-hero-module)、[通栏横带](#term-stacked-bands)、[全幅画布](#term-full-bleed-canvas)、[看板分列](#term-kanban-columns)、[时间轴泳道](#term-timeline-swimlanes)、[右侧竖轨菜单](#term-right-rail)、[页面大标题](#term-page-title)、[便当盒布局](#term-bento-grid)
- **表单**　[表单校验](#term-form-validation)、[内联提示](#term-inline-message)

<a name="term-hover-state"></a>

## 悬停态（Hover State）

指针停在一个元素上方时出现的外观变化。仅靠指尖操作时通常没有悬停这一步。

**你可能会说**　“鼠标放上去”、“鼠标移上去”、“指上去”、“经过的时候变”、“悬浮变色”、“滑过变”

**相关叫法与检索词**　hover、鼠标经过、移上去的样子

**可以这样对 AI 说**

> 鼠标移到“下载目录”时让按钮底色加深，移走后恢复。

**怎样检查**　只移动鼠标不点击，按钮要有变化，下载尚未开始。

**一起看**　[按下态](#term-active-state)、[焦点态](#term-focus-visible)、[过渡](motion.md#term-transition)

[打开交互词典中的这一条](../examples/terms.html#hover-state)

<a name="term-active-state"></a>

## 按下态（Active / Pressed State）

鼠标或手指按住控件时出现的短时反馈，可以提示本次按压已被识别。

**你可能会说**　“点下去有反馈”、“按下去”、“点一下有反应”、“按着的时候”、“点了没反应”

**相关叫法与检索词**　active、pressed、点下去的反馈、按压态

**可以这样对 AI 说**

> 按住“查看详情”时按钮稍微压低，松手后恢复，再进入详情。

**怎样检查**　分别用鼠标按住和手指按住，看按下与松开是否有可辨认的反馈。

**一起看**　[悬停态](#term-hover-state)、[点击热区](h5.md#term-touch-target)、[缩放反馈](motion.md#term-scale-feedback)

[打开交互词典中的这一条](../examples/terms.html#active-state)

<a name="term-focus-visible"></a>

## 焦点态（Focus Ring / :focus-visible）

键盘等输入方式把焦点移到一个控件时，页面用可见标记告诉用户下一步将操作哪里。常见做法是描边。

**你可能会说**　“那个蓝框好丑”、“点完有个框”、“去掉描边”、“Tab 键”、“键盘操作”

**相关叫法与检索词**　focus、焦点环、键盘选中的框、蓝框

**可以这样对 AI 说**

> 用键盘走到“申请样机”时，按钮外圈显示清晰的边线。

**怎样检查**　连续按 Tab，在无须移动鼠标的情况下指出下一次按回车会激活哪个控件。

**容易混淆的地方**　浏览器会结合输入方式和控件类型判断是否应显示焦点。文本输入框即使由鼠标点击也可能需要可见标记。[MDN 对焦点标记的说明](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible)

**一起看**　[悬停态](#term-hover-state)、[对比度](#term-contrast-ratio)、[键盘顺序](#term-tab-order)

[打开交互词典中的这一条](../examples/terms.html#focus-visible)

<a name="term-disabled-state"></a>

## 禁用态（Disabled State）

控件当前暂时不可操作，可以用外观和文字说明还差什么条件。

**你可能会说**　“变灰”、“点不了”、“不能点”、“先不让点”、“灰色的按钮”

**相关叫法与检索词**　disabled、灰掉、不能点、置灰

**可以这样对 AI 说**

> 预约需要先选日期。还没有选时，把原因写在预约按钮旁边；选好以后可以提交。

**怎样检查**　从空白表单开始填，确认哪个动作让按钮变为可用。

**一起看**　[表单校验](#term-form-validation)、[空状态](#term-empty-state)、[对比度](#term-contrast-ratio)

[打开交互词典中的这一条](../examples/terms.html#disabled-state)

<a name="term-empty-state"></a>

## 空状态（Empty State）

列表还没有任何内容、筛选没有匹配项或收藏被清空时，需要说明当前原因及可以做什么。

**你可能会说**　“没有数据的时候”、“一条都没有”、“新用户打开”、“空空的”、“什么都没有时”

**相关叫法与检索词**　缺省页、没有数据的样子、零数据、冷启动页

**可以这样对 AI 说**

> 首次打开“我的收藏”时，说明收藏的产品会出现在这里，再给一个“去看产品”入口。

**怎样检查**　清空收藏，沿入口收藏一款产品，回来检查提示是否被该产品替换。

**一起看**　[骨架屏](#term-skeleton)、[错误态](#term-error-state)、[加载态](#term-loading-state)

[打开交互词典中的这一条](../examples/terms.html#empty-state)

<a name="term-loading-state"></a>

## 加载态（Loading State）

界面正在等待数据或操作完成时的表现，帮助访客判断刚才的动作是否已开始处理。

**你可能会说**　“转圈”、“加载中”、“等数据的时候”、“loading”、“在读取”

**相关叫法与检索词**　转圈、loading、正在加载

**可以这样对 AI 说**

> 提交询价后把按钮改成“正在发送”，这时保留已填内容，收到结果后再显示回执。

**怎样检查**　连续点两次提交，观察等待提示和最终回执是否对应同一次提交。

**一起看**　[骨架屏](#term-skeleton)、[乐观更新](#term-optimistic-update)、[空状态](#term-empty-state)

[打开交互词典中的这一条](../examples/terms.html#loading-state)

<a name="term-skeleton"></a>

## 骨架屏（Skeleton Screen）

加载时先摆一堆和真实内容同样形状的灰块，等数据到了原地替换。

**你可能会说**　“先显示灰块”、“占位”、“假的框先撑着”、“别让页面跳”

**相关叫法与检索词**　占位块、灰条、内容占位

**可以这样对 AI 说**

> 产品列表加载时，用与真实图片、型号和说明大致等大的占位块。

**怎样检查**　在慢速网络下观察占位块换成产品卡片时，标题有没有突然往下跳。

**一起看**　[加载态](#term-loading-state)、[布局偏移](#term-cls)、[微光](motion.md#term-shimmer)

[打开交互词典中的这一条](../examples/terms.html#skeleton)

<a name="term-error-state"></a>

## 错误态（Error State）

请求挂了、网断了、权限不够时这块地方的样子。

**你可能会说**　“加载失败”、“报错的时候”、“网断了”、“接口挂了怎么显示”

**相关叫法与检索词**　报错页、失败提示、加载失败

**可以这样对 AI 说**

> 目录暂时读不到时，在原先的列表位置说明问题、提供重试，保留客户刚选的条件。

**怎样检查**　让请求失败，再恢复网络重试，检查筛选条件和结果。

**一起看**　[空状态](#term-empty-state)、[轻提示](#term-toast)、[重试](#term-retry)

[打开交互词典中的这一条](../examples/terms.html#error-state)

<a name="term-tooltip"></a>

## 文字提示（Tooltip）

鼠标停住或键盘聚焦时冒出来的一小行说明，纯文字，不能点。

**你可能会说**　“加个小提示”、“放上去出现说明”、“鼠标停住显示文字”、“解释一下这个图标”

**相关叫法与检索词**　提示气泡、小黑条、hover 提示

**可以这样对 AI 说**

> 鼠标悬停或键盘焦点到达星形按钮时显示“收藏产品”，让人能认出这枚图标。

**怎样检查**　依次用鼠标和键盘找到图标，两次都应能读到解释。

**容易混淆的地方**　触摸设备上的用户可能看不到悬停提示。会影响操作决定的信息，宜同时给出可直接看到的说明。

**一起看**　[气泡卡片](#term-popover)、[悬停态](#term-hover-state)、[焦点态](#term-focus-visible)、[图标轨](#term-icon-rail)

[打开交互词典中的这一条](../examples/terms.html#tooltip)

<a name="term-popover"></a>

## 气泡卡片（Popover）

点击后从某个元素旁边弹出的小面板，里面可以放按钮、链接、表单。

**你可能会说**　“点一下弹个小框”、“旁边弹出来”、“冒出一个面板”

**相关叫法与检索词**　浮层卡片、点开的小面板、弹出气泡

**可以这样对 AI 说**

> 点型号旁的“适用条件”就在按钮下方打开小面板，里面可以点选条件，按 Esc 收起。

**怎样检查**　打开后选一项，再收起面板，确认按钮附近能看见选择结果。

**容易混淆的地方**　区分“告诉我这个图标叫什么”和“让我在附近选择几个条件”。后者要求面板内的选项可以被点击或用键盘操作。

**一起看**　[文字提示](#term-tooltip)、[下拉菜单](#term-dropdown)、[模态框](#term-modal)

[打开交互词典中的这一条](../examples/terms.html#popover)

<a name="term-modal"></a>

## 模态框（Modal / Dialog）

模态对话框出现后，访客需先处理或关闭它，才能继续操作背后的页面。常用遮罩提示这一层关系。

**你可能会说**　“弹个窗”、“中间弹出来”、“盖住整页”、“弹出对话框”

**相关叫法与检索词**　弹窗、对话框、中间弹出来的框、dialog

**可以这样对 AI 说**

> 点“清空选型清单”时先说明影响。用户在对话框里确认或取消后，才能继续操作列表。

**怎样检查**　用键盘打开对话框，按 Tab 不应跳到背后的列表；取消后回到清空按钮。

**容易混淆的地方**　有暗色遮罩只能说明视觉层次。还要用键盘和鼠标检查，打开时焦点进入了哪里、背景能否继续操作，关闭后回到哪里。

**一起看**　[抽屉](#term-drawer)、[二次确认](#term-confirm-dialog)、[滚动穿透](h5.md#term-scroll-lock)、[底部弹层](h5.md#term-bottom-sheet)

[打开交互词典中的这一条](../examples/terms.html#modal)

<a name="term-drawer"></a>

## 抽屉（Drawer / Side Panel）

从屏幕某一边推出来的面板，常用来放详情或筛选，不打断主列表。

**你可能会说**　“从旁边推出来”、“右边滑出”、“侧边弹出面板”、“别跳走看详情”

**相关叫法与检索词**　侧边栏弹出、侧滑面板、右侧划出来

**可以这样对 AI 说**

> 产品列表每行放“看参数”，点后从右边滑出这个型号的参数，关闭后继续看刚才那一行。

**怎样检查**　先滚到第三款再查看、关闭，确认型号正确、第三款仍在原位置。

**容易混淆的地方**　抽屉说明面板从边缘出现；“模态”说明焦点和操作被限制在面板中。一个抽屉也可以是模态的，是否允许操作背景需要另说清。

**一起看**　[模态框](#term-modal)、[底部弹层](h5.md#term-bottom-sheet)、[主从布局](#term-master-detail)

[打开交互词典中的这一条](../examples/terms.html#drawer)

<a name="term-toast"></a>

## 轻提示（Toast / Snackbar）

操作成功或失败后飘一下就自己消失的一条提示，不挡路、不用点。

**你可能会说**　“提示一下就消失”、“飘个提示”、“弹个成功”、“一闪而过”

**相关叫法与检索词**　snackbar、小提示条、一闪而过的提示、浮动提示

**可以这样对 AI 说**

> 点“复制型号”成功后短暂显示“已复制”，访客可以继续比较其他型号。

**怎样检查**　复制型号后立即操作下一行，提示应自己消失，输入焦点不应被抢走。

**容易混淆的地方**　错误原因、待完成的下一步或关键回执需要能再次找到，短暂消失的提示只承担提醒作用。

**一起看**　[二次确认](#term-confirm-dialog)、[错误态](#term-error-state)、[内联提示](#term-inline-message)

[打开交互词典中的这一条](../examples/terms.html#toast)

<a name="term-confirm-dialog"></a>

## 二次确认（Confirmation Dialog）

做不可撤销的事之前拦一道，让用户再点一次。

**你可能会说**　“删除前问一下”、“再确认一次”、“怕误删”、“你确定吗”

**相关叫法与检索词**　确认弹窗、再问一遍、你确定吗

**可以这样对 AI 说**

> 移除共享文件前，把文件名和影响写进确认框，按钮分别写“保留文件”和“移除”。

**怎样检查**　先取消，核对文件还在；再确认，核对移除的是刚才那份文件。

**一起看**　[模态框](#term-modal)、[撤销](#term-undo)、[轻提示](#term-toast)

[打开交互词典中的这一条](../examples/terms.html#confirm-dialog)

<a name="term-undo"></a>

## 撤销（Undo）

先把事做了，同时给一条「点这里撤销」的提示，几秒内可反悔。

**你可能会说**　“能反悔吗”、“撤回”、“删错了怎么办”、“恢复一下”

**相关叫法与检索词**　反悔、撤回、恢复刚才的操作

**可以这样对 AI 说**

> 把型号从对比清单移走后提供“撤销”，点击后恢复原来的型号与排序。

**怎样检查**　记住第二行的型号，移除后撤销，查看它是否回到第二行。

**一起看**　[二次确认](#term-confirm-dialog)、[轻提示](#term-toast)、[乐观更新](#term-optimistic-update)

[打开交互词典中的这一条](../examples/terms.html#undo)

<a name="term-dropdown"></a>

## 下拉菜单（Dropdown Menu）

点一下展开一列可选项，选完收起。

**你可能会说**　“点开一列”、“下拉选”、“收进菜单里”、“三个点那个”

**相关叫法与检索词**　下拉框、菜单、点开一列选项

**可以这样对 AI 说**

> 在文件行尾放“更多”，展开后显示重命名、移动和归档，选中操作后收起菜单。

**怎样检查**　打开第二行的菜单并重命名，核对只有第二个文件受到影响。

**一起看**　[气泡卡片](#term-popover)、[分段控件](#term-segmented)、[动作面板](h5.md#term-action-sheet)

[打开交互词典中的这一条](../examples/terms.html#dropdown)

<a name="term-segmented"></a>

## 分段控件（Segmented Control）

把几个互斥选项并排展示，一个选中项对应一种显示状态，例如列表与网格。

**你可能会说**　“并排切换”、“几个选项挨着”、“点一个亮一个”

**相关叫法与检索词**　切换按钮组、并排的几个选项、tab 式切换

**可以这样对 AI 说**

> 把“全部、待处理、已完成”三个状态并排显示，一次只选一个，列表跟着切换。

**怎样检查**　从“全部”切换到“已完成”，比较选中标记和列表中的记录。

**一起看**　[标签页](#term-tabs)、[下拉菜单](#term-dropdown)、[标签块](#term-chip)

[打开交互词典中的这一条](../examples/terms.html#segmented)

<a name="term-tabs"></a>

## 标签页（Tabs）

把同一层级的几块内容并列，一次显示一块。

**你可能会说**　“分几个页签”、“上面切换”、“分类看”、“几栏切换”

**相关叫法与检索词**　选项卡、标签切换、上面那排

**可以这样对 AI 说**

> 产品详情用“概览、参数、资料”三个标签。点资料只替换正文，产品名仍在原处。

**怎样检查**　依次切换三个标签，核对每次高亮的标签和当前内容是否一致。

**一起看**　[分段控件](#term-segmented)、[底部标签栏](h5.md#term-tab-bar)、[步骤条](#term-stepper)

[打开交互词典中的这一条](../examples/terms.html#tabs)

<a name="term-stepper"></a>

## 步骤条（Stepper / Wizard）

把一件长任务切成有顺序的几步，显示现在在第几步、还剩几步。

**你可能会说**　“分几步”、“一步一步来”、“第一步第二步”、“填完再下一步”

**相关叫法与检索词**　流程条、分步骤、第几步

**可以这样对 AI 说**

> 安装预约分为“选产品、选时间、确认”三步，显示当前位置，返回上一步时保留填写内容。

**怎样检查**　从确认页退回选时间，核对原日期，再继续到确认页。

**一起看**　[标签页](#term-tabs)、[进度指示](#term-progress)、[表单校验](#term-form-validation)

[打开交互词典中的这一条](../examples/terms.html#stepper)

<a name="term-breadcrumb"></a>

## 面包屑（Breadcrumb）

按层级列出当前位置，例如“首页 › 客户 › 某位客户”。通常可以点击祖先栏目，去浏览与当前页相关的内容。

**你可能会说**　“知道自己在哪”、“上面显示路径”、“怎么退回去”

**相关叫法与检索词**　路径导航、上面那行小字、层级路径

**可以这样对 AI 说**

> 型号详情上方显示“产品中心 › 位移测量 › L20”，点“位移测量”回到该分类。

**怎样检查**　从站外直接打开详情，试着只靠面包屑找到同类的其他型号。

**一起看**　[标签页](#term-tabs)、[主从布局](#term-master-detail)、[转场](motion.md#term-page-transition)

[打开交互词典中的这一条](../examples/terms.html#breadcrumb)

<a name="term-pagination"></a>

## 分页（Pagination）

把长列表切成一页页，底部给页码。

**你可能会说**　“翻页”、“分页显示”、“太多了分开”、“页码”

**相关叫法与检索词**　翻页、页码、第几页

**可以这样对 AI 说**

> 每页显示二十个型号，列出总量和当前页；回到产品列表时记住刚浏览的页码。

**怎样检查**　到第三页点进一个型号，再返回，检查能否继续读第三页。

**一起看**　[无限滚动](#term-infinite-scroll)、[虚拟列表](#term-virtual-list)、[上拉加载](h5.md#term-load-more)

[打开交互词典中的这一条](../examples/terms.html#pagination)

<a name="term-infinite-scroll"></a>

## 无限滚动（Infinite Scroll）

滚到接近底部时自动请求下一批，不用点。

**你可能会说**　“滚到底自动加载”、“一直往下滑”、“不用点加载更多”

**相关叫法与检索词**　滚到底自动加载、一直往下刷、自动加载更多

**可以这样对 AI 说**

> 案例列表接近底部时补下一批，最后一批之后显示“全部案例已显示”。

**怎样检查**　滚动经过两批的交界处，确认没有重复案例，再一直滚到最后。

**一起看**　[上拉加载](h5.md#term-load-more)、[分页](#term-pagination)、[虚拟列表](#term-virtual-list)

[打开交互词典中的这一条](../examples/terms.html#infinite-scroll)

<a name="term-virtual-list"></a>

## 虚拟列表（Virtualized List）

当列表很长时，只在页面里实际绘制当前可见和附近的行，滑动时替换这些行，以减少渲染工作。

**你可能会说**　“几万条卡”、“列表太长卡顿”、“数据量大滚不动”

**相关叫法与检索词**　长列表优化、只渲染可见的、虚拟滚动

**可以这样对 AI 说**

> 型号库很长，希望滑到很后面仍然流畅；屏幕外的行可以暂时不画，当前选择要保留。

**怎样检查**　在很长的清单中选中一行，滚远再回来，检查行内容和选中状态。

**一起看**　[无限滚动](#term-infinite-scroll)、[懒加载](#term-lazy-load)、[布局偏移](#term-cls)

[打开交互词典中的这一条](../examples/terms.html#virtual-list)

<a name="term-truncate"></a>

## 文本省略（Truncation / Line Clamp）

文字太长时截断并显示「…」，限定只占一行或几行。

**你可能会说**　“太长了省略”、“显示不下”、“只显示两行”、“加个点点点”

**相关叫法与检索词**　省略号、超出隐藏、显示两行、line-clamp

**可以这样对 AI 说**

> 卡片里的长型号描述最多占两行，客户可以点“查看完整说明”读到余下内容。

**怎样检查**　找一个结尾不同的长型号，沿入口读完整名字，避免认错型号。

**一起看**　[文字提示](#term-tooltip)、[宽高比容器](#term-aspect-ratio)、[栅格](#term-grid-layout)

[打开交互词典中的这一条](../examples/terms.html#truncate)

<a name="term-sticky"></a>

## 粘性定位（Sticky Positioning）

元素跟着页面滚，滚到某个位置就贴住不动了。表头、筛选栏常用。

**你可能会说**　“滚动时固定”、“吸顶”、“表头别滚走”、“一直在上面”、“一滚下去提醒就没了”、“往下滚它别动”

**相关叫法与检索词**　吸顶、滚动时固定住、跟着滚到顶就停、侧栏固定

**可以这样对 AI 说**

> 规格表向上滚时，把列名留在表格上沿；离开这张表后让列名一起离开。

**怎样检查**　从表格开头滚到下一段正文，分别检查列名何时吸住、何时离开。

**一起看**　[层级](#term-z-index-layer)、[安全区](h5.md#term-safe-area)、[底部标签栏](h5.md#term-tab-bar)

[打开交互词典中的这一条](../examples/terms.html#sticky)

<a name="term-responsive-breakpoint"></a>

## 断点（Breakpoint）

屏幕宽度到某个数值时，布局换一套规则（三列变一列）。

**你可能会说**　“手机上也要能看”、“屏幕小的时候”、“自适应”、“缩小窗口”

**相关叫法与检索词**　响应式、自适应、屏幕变小怎么办

**可以这样对 AI 说**

> 产品卡片在宽屏并排；当一张卡片窄到型号难读时减少列数，窄屏改为一列。

**怎样检查**　逐步缩窄窗口，在发生换列的前后各检查一次最长的型号。

**一起看**　[栅格](#term-grid-layout)、[视口设置](h5.md#term-viewport-meta)、[尺寸适配](h5.md#term-rem-vw-adapt)

[打开交互词典中的这一条](../examples/terms.html#responsive-breakpoint)

<a name="term-grid-layout"></a>

## 栅格（Grid）

把页面横向切成若干等宽列，所有元素按列对齐，看起来才齐整。

**你可能会说**　“排整齐”、“分成几列”、“对不齐”、“看着乱”

**相关叫法与检索词**　网格布局、分几列、对齐用的格子

**可以这样对 AI 说**

> 让案例标题、产品图片和下方参数表共用左右对齐线。

**怎样检查**　在页面上下移动视线，看看几个区块的左边缘是否落在同一条线上。

**一起看**　[断点](#term-responsive-breakpoint)、[留白](motion.md#term-whitespace)、[宽高比容器](#term-aspect-ratio)

[打开交互词典中的这一条](../examples/terms.html#grid-layout)

<a name="term-aspect-ratio"></a>

## 宽高比容器（Aspect Ratio Box）

先给图片留一个固定比例的坑，图还没加载完位置就已经占住了。

**你可能会说**　“图片加载完页面跳”、“先占住位置”、“图比例不一样”

**相关叫法与检索词**　图片占位、固定比例、16:9 的框

**可以这样对 AI 说**

> 案例封面统一按横图比例预留位置，图片到达前标题就放在最终位置。

**怎样检查**　在图片尚未显示时记住标题高度，图片出来后比较一次。

**一起看**　[布局偏移](#term-cls)、[懒加载](#term-lazy-load)、[骨架屏](#term-skeleton)

[打开交互词典中的这一条](../examples/terms.html#aspect-ratio)

<a name="term-z-index-layer"></a>

## 层级（Stacking Order / z-index）

哪个元素盖在哪个上面。弹窗盖内容，Toast 盖弹窗。

**你可能会说**　“被盖住了”、“显示不出来”、“在底下”、“被挡住”

**相关叫法与检索词**　盖住、谁在上面、遮挡关系

**可以这样对 AI 说**

> 打开筛选面板时让它覆盖吸顶表头，面板自己的选项菜单显示在面板上方。

**怎样检查**　先滚动出现吸顶表头，再打开面板和菜单，核对文字和按钮都能点到。

**容易混淆的地方**　在不同堆叠上下文中，单个元素的层级数值不能简单跨组比较。描述需求时可以直接说出谁盖住谁、谁能接收点击。

**一起看**　[粘性定位](#term-sticky)、[模态框](#term-modal)、[轻提示](#term-toast)

[打开交互词典中的这一条](../examples/terms.html#z-index-layer)

<a name="term-optimistic-update"></a>

## 乐观更新（Optimistic Update）

点了赞界面立刻变红，请求在后台悄悄发；万一失败再变回去并提示。

**你可能会说**　“点了马上变”、“别等接口”、“秒响应”、“不要转圈”

**相关叫法与检索词**　先改界面再请求、秒响应、不等接口

**可以这样对 AI 说**

> 点收藏立即点亮星标；如果服务器保存失败，恢复原来的星标并说明原因。

**怎样检查**　在网络请求失败的情况下点星标，确认界面的最终状态与实际保存结果一致。

**容易混淆的地方**　服务端拒绝操作时，需要恢复或标记未保存；等待期间又点了一次时，也要约定哪一次代表用户的最终选择。

**一起看**　[撤销](#term-undo)、[错误态](#term-error-state)、[加载态](#term-loading-state)

[打开交互词典中的这一条](../examples/terms.html#optimistic-update)

<a name="term-debounce-throttle"></a>

## 防抖 / 节流（Debounce / Throttle）

防抖 = 手停下来再执行（搜索框）；节流 = 固定间隔最多执行一次（滚动监听）。

**你可能会说**　“打一个字请求一次”、“别请求那么频繁”、“输入完再搜”、“太卡了”

**相关叫法与检索词**　别一直请求、输入停了再搜、限制频率

**可以这样对 AI 说**

> 输入型号时等用户停一下再搜索；拖滚动条时适度更新当前位置提示。

**怎样检查**　连打完整型号只应在停顿后开始搜索，连续滚动时位置提示仍会更新。

**一起看**　[加载态](#term-loading-state)、[虚拟列表](#term-virtual-list)、[搜索与筛选](#term-search)

[打开交互词典中的这一条](../examples/terms.html#debounce-throttle)

<a name="term-lazy-load"></a>

## 懒加载（Lazy Loading）

屏幕外的图片和模块先不加载，快滚到了再去拿。

**你可能会说**　“图片太多加载慢”、“滚到了再加载”、“打开好慢”

**相关叫法与检索词**　延迟加载、滚到了再加载、按需加载

**可以这样对 AI 说**

> 首屏的产品主图先加载，下方安装案例图等接近可见范围再加载。

**怎样检查**　在较慢的网络下打开详情，先看主图，再往下滚看案例图何时出现。

**一起看**　[宽高比容器](#term-aspect-ratio)、[布局偏移](#term-cls)、[虚拟列表](#term-virtual-list)

[打开交互词典中的这一条](../examples/terms.html#lazy-load)

<a name="term-cls"></a>

## 布局偏移（Layout Shift (CLS)）

图片、字体或迟到的模块可能意外挤动已经显示的内容。「累积布局偏移」（CLS）是衡量这类视觉稳定性的指标。

**你可能会说**　“页面往下跳”、“内容往下窜”、“点歪了”、“刚要点就跑了”、“加载完位置变了”

**相关叫法与检索词**　页面跳动、内容乱跳、点歪了

**可以这样对 AI 说**

> 给异步出现的图片和通知预留空间，让客户即将点下的按钮留在原位。

**怎样检查**　在图片加载期间盯着一个按钮，检查它会不会被新内容推走。

**容易混淆的地方**　不要把每次移动都记为问题。重点观察页面在用户没有要求它移动时，是否突然把已显示内容挤开。

**一起看**　[宽高比容器](#term-aspect-ratio)、[骨架屏](#term-skeleton)、[懒加载](#term-lazy-load)

[打开交互词典中的这一条](../examples/terms.html#cls)

<a name="term-contrast-ratio"></a>

## 对比度（Contrast Ratio）

对比度描述两种颜色的相对明暗差。相同字号的字换个背景，阅读难度也可能变化。

**你可能会说**　“字太浅”、“看不清”、“灰得看不见”、“颜色淡一点”

**相关叫法与检索词**　看不清、颜色太浅、灰字

**可以这样对 AI 说**

> 让产品参数和图标在各自背景上清楚可辨，浅色和深色主题都要检查。

**怎样检查**　测量最浅的一段关键文字与背景的对比度，再换主题检查同一位置。

**容易混淆的地方**　WCAG 对普通文字与大字有不同要求。了解对比阈值时，还要区分文字、界面控件、标志和装饰图案。[W3C 文字对比度说明](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

**一起看**　[焦点态](#term-focus-visible)、[字阶](motion.md#term-type-scale)、[禁用态](#term-disabled-state)

[打开交互词典中的这一条](../examples/terms.html#contrast-ratio)

<a name="term-form-validation"></a>

## 表单校验（Form Validation）

判断用户填的对不对，以及什么时候告诉他。

**你可能会说**　“填错了提示”、“必填项”、“格式检查”、“没填完不让提交”

**相关叫法与检索词**　填错提示、必填、格式不对

**可以这样对 AI 说**

> 邮箱填错时在输入框附近提醒；提交时把客户带到第一个需要修改的地方，保留其他内容。

**怎样检查**　先填错邮箱并提交，再修正，核对提示是否更新且已填信息仍然保留。

**一起看**　[禁用态](#term-disabled-state)、[内联提示](#term-inline-message)、[焦点态](#term-focus-visible)

[打开交互词典中的这一条](../examples/terms.html#form-validation)

<a name="term-inline-message"></a>

## 内联提示（Inline Message）

把提示放在出问题的那个字段旁边，而不是页面顶部或弹窗里。

**你可能会说**　“提示放旁边”、“哪错了看不出来”、“输入框下面提示”

**相关叫法与检索词**　就地提示、输入框下面那行红字、字段级提示

**可以这样对 AI 说**

> 在“产品型号”输入框下面说明应填完整型号，填写出错时也在这里指出缺项。

**怎样检查**　提交一个缺型号的表单，看看能否一眼找到问题和要改的输入框。

**一起看**　[表单校验](#term-form-validation)、[轻提示](#term-toast)、[错误态](#term-error-state)

[打开交互词典中的这一条](../examples/terms.html#inline-message)

<a name="term-search"></a>

## 搜索与筛选（Search & Filter）

搜索是打字找，筛选是按条件收窄。两者常同时存在。

**你可能会说**　“加个搜索”、“能筛选吗”、“找不到东西”、“按条件过滤”

**相关叫法与检索词**　搜索框、筛选器、过滤、找东西

**可以这样对 AI 说**

> 用关键词找型号，再用“接口”缩小范围，显示所有生效条件并允许单独移除。

**怎样检查**　输入关键词、选接口，再只清除接口，检查关键词是否仍然生效。

**一起看**　[标签块](#term-chip)、[空状态](#term-empty-state)、[防抖 / 节流](#term-debounce-throttle)

[打开交互词典中的这一条](../examples/terms.html#search)

<a name="term-chip"></a>

## 标签块（Chip / Tag）

一小块圆角的文字块，用来表示一个已选条件、一个分类或一个属性。

**你可能会说**　“加标签”、“小方块显示分类”、“选中的显示出来”

**相关叫法与检索词**　标签、小圆角块、可删除的标签

**可以这样对 AI 说**

> 把已选的“室外使用”和“模拟输出”各显示成一个小标签，能单独点叉移除。

**怎样检查**　只移除“模拟输出”，核对另一个条件还在，列表也重新计算。

**一起看**　[角标](#term-badge)、[搜索与筛选](#term-search)、[分段控件](#term-segmented)

[打开交互词典中的这一条](../examples/terms.html#chip)

<a name="term-badge"></a>

## 角标（Badge）

挂在图标或按钮角上的小圆点或数字，表示有新东西。

**你可能会说**　“加个红点”、“显示未读数”、“有新消息提醒”、“右上角数字”

**相关叫法与检索词**　红点、小圆点、数字提醒、未读数

**可以这样对 AI 说**

> “资料更新”图标右上角显示未读数，读完所有更新后角标消失。

**怎样检查**　新增两条更新、读掉一条、再读完，确认数字和消失时机。

**一起看**　[标签块](#term-chip)、[底部标签栏](h5.md#term-tab-bar)、[空状态](#term-empty-state)

[打开交互词典中的这一条](../examples/terms.html#badge)

<a name="term-progress"></a>

## 进度指示（Progress Indicator）

知道总量时用进度条（确定型），不知道时用转圈（不确定型）。

**你可能会说**　“显示进度”、“进度条”、“还要多久”、“百分之多少”

**相关叫法与检索词**　进度条、百分比、还剩多久

**可以这样对 AI 说**

> 上传尺寸图时显示已传百分比，上传结束后单独说明服务器正在处理。

**怎样检查**　选一个大文件，区分上传完成和处理完成，需要等待的阶段都应有反馈。

**一起看**　[加载态](#term-loading-state)、[步骤条](#term-stepper)、[骨架屏](#term-skeleton)

[打开交互词典中的这一条](../examples/terms.html#progress)

<a name="term-master-detail"></a>

## 主从布局（Master-Detail）

左边一列列表，右边一块详情，点左边右边跟着换，列表不消失。

**你可能会说**　“左边列表右边详情”、“点一条右边显示”、“两栏”

**相关叫法与检索词**　左列表右详情、两栏、点左边右边变

**可以这样对 AI 说**

> 在电脑上把工单列表放左边，选中后右侧更新详情，保留左侧刚才的滚动位置。

**怎样检查**　先向下翻到一张工单，打开它再点下一张，核对是否需要重新找行。

**容易混淆的地方**　在窄屏上，可以先看完整列表，选中一项再进入详情。检查返回时是否保留搜索条件、选中行和滚动位置。

**一起看**　[抽屉](#term-drawer)、[断点](#term-responsive-breakpoint)、[标签页](#term-tabs)

[打开交互词典中的这一条](../examples/terms.html#master-detail)

<a name="term-hero-module"></a>

## 主次布局（Hero Module）

同一页里的某个内容模块承担主要任务，面积、位置或层级比其他模块更突出。这里也包括工作台里的核心模块。

**你可能会说**　“页面没有重点”、“每块都一样大”、“不知道先看哪”、“最重要的那张图放大”、“后台满屏都是格子”

**相关叫法与检索词**　一大带多小、主模块、首屏主卡、Bento 主格、Dashboard 主次

**可以这样对 AI 说**

> 让本周待处理询价成为工作台上最醒目的模块，其他统计留在它旁边。

**怎样检查**　给新同事看三秒，让他指出最该先处理的事，再看页面能否带他去做。

**容易混淆的地方**　首页开头介绍主打产品的大片区域常叫 Hero。工作台里最重要的指标模块也可能处于主导位置，二者承担的任务要分清。

**一起看**　[栅格](#term-grid-layout)、[留白](motion.md#term-whitespace)、[断点](#term-responsive-breakpoint)

[打开交互词典中的这一条](../examples/terms.html#hero-module)

<a name="term-stacked-bands"></a>

## 通栏横带（Stacked Bands）

Dashboard 整页从上到下切成几条横着铺满的区域，一条只放一类内容。

**你可能会说**　“模块东一块西一块”、“从上到下分几层”、“每一行都铺满”、“上面数字下面图表”、“后台排得很散”

**相关叫法与检索词**　横带分层、横向分层、全宽分区、一条一条往下排、Dashboard 分层

**可以这样对 AI 说**

> 经营页从上到下分成概览、趋势、近期订单三条横向区域，每段由一个标题带起。

**怎样检查**　快速下滑后停在任一段，看看能否说出这一段回答的是什么问题。

**一起看**　[栅格](#term-grid-layout)、[留白](motion.md#term-whitespace)、[粘性定位](#term-sticky)

[打开交互词典中的这一条](../examples/terms.html#stacked-bands)

<a name="term-full-bleed-canvas"></a>

## 全幅画布（Full-bleed Canvas）

Dashboard 主区用一张大图或地图铺满当底，数字和列表做成小面板浮在它上面。

**你可能会说**　“图和数字各占一半”、“地图铺满整个页面”、“面板浮在图上面”、“大图当背景”、“图被挤得很小”

**相关叫法与检索词**　画布铺满、浮动面板、Floating Panels、地图铺底、大图做底

**可以这样对 AI 说**

> 把设备分布图铺满主区域，筛选和告警浮在边缘，保留中央区域用于查看设备。

**怎样检查**　展开所有浮动面板后，检查地图中心的设备是否仍能辨认和选择。

**一起看**　[层级](#term-z-index-layer)、[对比度](#term-contrast-ratio)、[宽高比容器](#term-aspect-ratio)

[打开交互词典中的这一条](../examples/terms.html#full-bleed-canvas)

<a name="term-kanban-columns"></a>

## 看板分列（Kanban Columns）

Dashboard 里把事情按进行到哪一步分成几列并排，每件事是列里的一小块。

**你可能会说**　“不知道进行到哪一步”、“按状态分成几列”、“待办进行中已完成”、“一列一列并排”、“拖到下一列”

**相关叫法与检索词**　看板、Kanban、按状态分列、任务看板、Dashboard 看板

**可以这样对 AI 说**

> 将工单按“待诊断、处理中、已完成”分列，移动一张工单后更新两列数量。

**怎样检查**　记录两列原来的数量，移一张工单，再检查卡片位置和计数。

**一起看**　[空状态](#term-empty-state)、[文本省略](#term-truncate)、[虚拟列表](#term-virtual-list)

[打开交互词典中的这一条](../examples/terms.html#kanban-columns)

<a name="term-timeline-swimlanes"></a>

## 时间轴泳道（Timeline Swimlanes）

Dashboard 顶上一条时间刻度，下面一行一个人或一类事，每件事按开始和结束时间画成一根横条。

**你可能会说**　“看不出谁和谁撞了”、“谁在忙谁空着”、“按时间排成横条”、“排期一眼看不清”、“什么时候开始什么时候结束”

**相关叫法与检索词**　泳道图、甘特图、Gantt、排期图、Dashboard 排期

**可以这样对 AI 说**

> 给每间会议室一条时间横线，把预约铺在对应时段；撞期的预约分行显示。

**怎样检查**　做两个部分重叠的预约，观察是否能看出时间重叠和涉及哪间房。

**一起看**　[粘性定位](#term-sticky)、[文本省略](#term-truncate)、[文字提示](#term-tooltip)

[打开交互词典中的这一条](../examples/terms.html#timeline-swimlanes)

<a name="term-transparent-nav"></a>

## 透明顶栏（Transparent Nav）

顶部那排菜单不要自己的底色和分隔线，字直接落在页面背景上，只给当前选中的那一项垫一小块半透明的底。

**你可能会说**　“顶部菜单去掉底色”、“菜单融进背景里”、“顶上那条分隔线不要”、“首屏被顶栏切了一刀”、“菜单直接压在大图上”

**相关叫法与检索词**　透明导航栏、Transparent Navbar、Transparent Header、顶栏无底色、Dashboard 顶部菜单

**可以这样对 AI 说**

> 首屏封面允许透出顶栏背景；滑到白色正文时仍要看清导航文字。

**怎样检查**　让深图、浅图和正文依次经过顶栏，逐处检查文字对比。

**容易混淆的地方**　透明效果会让底色随内容改变。导航在首屏清晰，还要向下滚过不同背景再看一遍。

**一起看**　[对比度](#term-contrast-ratio)、[粘性定位](#term-sticky)、[毛玻璃](motion.md#term-glassmorphism)

[打开交互词典中的这一条](../examples/terms.html#transparent-nav)

<a name="term-right-rail"></a>

## 右侧竖轨菜单（Right Rail）

把主菜单从左边挪到页面最右边，收成一条从上到下的窄图标条，左边整块都留给内容。

**你可能会说**　“菜单挪到右边”、“导航放最右边竖着一条”、“左边整块留给内容”、“菜单不想放左边”、“右边一条窄窄的图标”、“菜单放到页面右边竖着排”

**相关叫法与检索词**　右侧导航轨、Right Navigation Rail、菜单放右边、右侧图标栏、Dashboard 右侧菜单

**可以这样对 AI 说**

> 把工作区常用入口放到右侧窄栏，打开详情时保留切换工作区的办法。

**怎样检查**　在右侧选择一个模块，再打开详情，检查还能不能找到其他入口。

**一起看**　[图标轨](#term-icon-rail)、[抽屉](#term-drawer)、[文字提示](#term-tooltip)

[打开交互词典中的这一条](../examples/terms.html#right-rail)

<a name="term-expanding-tab"></a>

## 当前项展开文字（Expanding Tab）

一排菜单平时只有图标，选中哪一个，哪一个就拉长成带文字的长条，其余的保持紧凑。

**你可能会说**　“选中的那个才显示文字”、“选中哪个哪个变长”、“其余只留图标”、“顶栏写不下那么多字”、“入口太多一排放不下”

**相关叫法与检索词**　展开式标签、Expandable Tabs、选中项展开、图标组导航、Dashboard 顶部图标组

**可以这样对 AI 说**

> 底部栏目平时只显示图标，选中项展开文字；未选中项仍有可读名称。

**怎样检查**　轮流选每个栏目，再用读屏软件找到未选中的“资料”。

**一起看**　[文字提示](#term-tooltip)、[无障碍标注](#term-a11y-label)、[弹簧动效](motion.md#term-spring)

[打开交互词典中的这一条](../examples/terms.html#expanding-tab)

<a name="term-page-title"></a>

## 页面大标题（Page Title）

菜单只剩图标的时候，把当前这一页的名字放大写在内容区左上角，一眼知道自己在哪。

**你可能会说**　“菜单全是图标不知道点到哪了”、“菜单不写字分不清当前页”、“页面名放大放左上角”、“点图标上面的名字跟着换”、“当前页的名字太小”

**相关叫法与检索词**　大标题、Large Title、Page Heading、页面名放大、Dashboard 页面标题

**可以这样对 AI 说**

> 每次进入一个栏目，主内容区顶部显示当前页面的名字，与导航中的名称一致。

**怎样检查**　从“订单”切到“退货”，同时核对菜单选中项和主标题。

**一起看**　[图标轨](#term-icon-rail)、[字阶](motion.md#term-type-scale)、[文本省略](#term-truncate)

[打开交互词典中的这一条](../examples/terms.html#page-title)

<a name="term-icon-rail"></a>

## 图标轨（Icon Rail）

侧边栏不写字，只竖着排一列图标，窄窄一条，把横向的地方让给内容。

**你可能会说**　“侧边栏只留图标”、“侧边栏太占地方”、“菜单收成一列小图标”、“图标看不懂是干嘛的”、“屏幕窄菜单放不下”、“图标菜单鼠标停上去弹出文字”

**相关叫法与检索词**　导航轨、Navigation Rail、Mini Sidebar、收起的侧边栏、Dashboard 图标菜单

**可以这样对 AI 说**

> 把桌面侧栏收成一列图标，鼠标停留或键盘焦点移入时都能读到栏目名。

**怎样检查**　收起侧栏后放开鼠标，用 Tab 找到“资料库”。

**一起看**　[文字提示](#term-tooltip)、[无障碍标注](#term-a11y-label)、[焦点态](#term-focus-visible)

[打开交互词典中的这一条](../examples/terms.html#icon-rail)

<a name="term-quick-actions"></a>

## 快捷操作（Quick Actions）

把每天都要点的那几个动作从页面里拿出来，单独排在菜单旁边，点一下直接做，不用先进某一页再找。

**你可能会说**　“常用的按钮放在菜单旁边”、“每次都要点进去找按钮”、“新建导出天天要点”、“菜单边上一列圆形按钮”、“最常用的动作放外面”

**相关叫法与检索词**　快捷按钮、常用操作、Action Rail、快捷入口、Dashboard 快捷操作

**可以这样对 AI 说**

> 把“新建工单”放在常用位置，点击直接打开新建表单，保留当前工单列表。

**怎样检查**　从两个不同栏目尝试新建，检查动作是否容易找到、结果是否一致。

**一起看**　[文字提示](#term-tooltip)、[无障碍标注](#term-a11y-label)、[强调色占比](motion.md#term-accent-ratio)

[打开交互词典中的这一条](../examples/terms.html#quick-actions)

<a name="term-tab-order"></a>

## 键盘顺序（Tab Order）

用 Tab 键逐个移动焦点时，交互控件的先后顺序。合理的顺序能让人沿着阅读和任务步骤前进。

**你可能会说**　“键盘能用吗”、“Tab 键乱跳”、“无障碍”

**相关叫法与检索词**　Tab 键顺序、键盘走位、焦点顺序

**可以这样对 AI 说**

> 用 Tab 操作报价表单时，依次经过型号、数量、邮箱、提交。

**怎样检查**　从第一个字段开始只用键盘完成表单，注意焦点有无突然跳到页尾。

**容易混淆的地方**　模态对话框内的 Tab 应在当前可用控件之间移动；非模态浮层则可能允许用户回到外部。这取决于该界面承诺的操作方式。

**一起看**　[焦点态](#term-focus-visible)、[模态框](#term-modal)、[无障碍标注](#term-a11y-label)

[打开交互词典中的这一条](../examples/terms.html#tab-order)

<a name="term-a11y-label"></a>

## 无障碍标注（Accessible Label）

给纯图标按钮和图片补一段读屏软件能念出来的文字。

**你可能会说**　“读屏”、“无障碍”、“盲人能用吗”、“图标没文字”

**相关叫法与检索词**　读屏、alt、aria-label、语义标签

**可以这样对 AI 说**

> 给只有打印机图案的按钮一个可读名称“打印参数表”，让读屏用户也知道用途。

**怎样检查**　使用读屏软件移到按钮，核对读出的是具体动作和对象。

**一起看**　[键盘顺序](#term-tab-order)、[焦点态](#term-focus-visible)、[对比度](#term-contrast-ratio)

[打开交互词典中的这一条](../examples/terms.html#a11y-label)

<a name="term-retry"></a>

## 重试（Retry）

请求失败后给用户一个明确的「再来一次」的入口，或者自动退避重试。

**你可能会说**　“失败了能重试吗”、“再试一次”、“自动重连”

**相关叫法与检索词**　再试一次、刷新一下、失败重连

**可以这样对 AI 说**

> 下载资料失败时显示重试按钮。重试应沿用上次的型号和文件，成功后去掉错误信息。

**怎样检查**　暂时断网触发失败，恢复网络后只点一次重试，核对文件名。

**容易混淆的地方**　对下载等读取操作，重试通常容易理解；发送订单或询价时要先确认上一次有没有成功，避免产生两份记录。

**一起看**　[错误态](#term-error-state)、[轻提示](#term-toast)、[加载态](#term-loading-state)

[打开交互词典中的这一条](../examples/terms.html#retry)

<a name="term-bento-grid"></a>

## 便当盒布局（Bento Grid）

把大小不同的卡片排在同一组网格里，让重要内容占更大的位置。

**你可能会说**　“卡片像便当盒一样大小错落”、“大卡片旁边放几张小卡片”、“主卡跨两行”、“不要每个格子都一样大”

**相关叫法与检索词**　Bento、大小卡片组合、便当盒网格

**可以这样对 AI 说**

> 用一张较大的卡片呈现本季新品，其余产品按内容大小组合，窄屏上按阅读顺序排列。

**怎样检查**　把最长标题填进去，检查各卡片在电脑和手机上能否完整阅读。

**一起看**　[断点](#term-responsive-breakpoint)

[打开交互词典中的这一条](../examples/terms.html#bento-grid)

<a name="term-horizontal-gallery"></a>

## 横向图库（Horizontal Gallery）

把一组图片横着排，让人向左右浏览，必要时展开看细节。

**你可能会说**　“横向图库可以拖动也可以点按钮”、“图片横着浏览”、“关掉大图回到刚才那张”、“照片左右滑着看”

**相关叫法与检索词**　横向画廊、图片横滑、横向图片浏览

**可以这样对 AI 说**

> 安装案例放在横向图库里，支持拖动、左右按钮和键盘，关闭大图后回到刚才那张。

**怎样检查**　只用键盘看第三张、打开大图再关闭，核对焦点和图片位置。

**一起看**　[焦点态](#term-focus-visible)、[宽高比容器](#term-aspect-ratio)

[打开交互词典中的这一条](../examples/terms.html#horizontal-gallery)
