# 网页基础术语（10 条）

[返回术语索引](README.md)

从看得见的现象入手，理解浏览器如何排版、加载资源和保留状态，方便你把一个问题讲给开发者或 AI。

词库来自西瓜同学的 finesse-term。中文解释经过选编，下文的需求和检查是本教材为练习编写的示例。[本类上游数据](https://github.com/mouse-lin/finesse-term/blob/e5abc56382ab0c393aa11f9d877c6db91d9956c0/skills/finesse-term/data/base.json) · [来源与许可](../SOURCES.md)

## 本页词条

- **布局**　[盒模型](#term-box-model)、[Flex 布局](#term-flexbox)、[定位方式](#term-position-types)
- **操作与反馈**　[事件冒泡](#term-event-bubbling)
- **运行环境**　[跨域](#term-cors)、[H5 与 Native 通信](#term-jsbridge)
- **性能与加载**　[强缓存与协商缓存](#term-http-cache)、[首屏时间 / 白屏](#term-first-screen)
- **无障碍**　[语义化标签](#term-semantic-html)
- **页面状态**　[本地存储](#term-storage)

<a name="term-box-model"></a>

## 盒模型（Box Model）

元素占用的空间可以分成内容、内边距、边框和外边距。写了同一个宽度，内边距是否包含在内取决于盒模型设置。

**你可能会说**　“宽度对不上”、“加了内边距就撑破了”、“设了 100% 还是超出去”、“border-box 是什么”

**相关叫法与检索词**　content-box、border-box、padding、margin

**可以这样对 AI 说**

> 三张报价卡片宽度一致，卡片内部文字离边框远一点，加大内边距后仍排得进原来那一行。

**怎样检查**　比较加内边距前后卡片外沿的位置，留意左右两端是否仍对齐。

**一起看**　[Flex 布局](#term-flexbox)、[宽高比容器](web.md#term-aspect-ratio)

[打开交互词典中的这一条](../examples/terms.html#box-model)

<a name="term-flexbox"></a>

## Flex 布局（Flexbox）

把几个元素放进同一个容器，沿着一个方向排列，再决定对齐、分配空隙和换行的方式。

**你可能会说**　“横向排列不齐”、“垂直居中怎么弄”、“float 布局乱了”、“flex 居中”

**相关叫法与检索词**　display:flex、justify-content、align-items

**可以这样对 AI 说**

> 把三个筛选按钮横着排，图标和文字上下居中。窗口窄到放不下时，把完整的按钮移到下一行。

**怎样检查**　逐渐收窄窗口，看按钮有没有互相覆盖或挤断文字。

**一起看**　[盒模型](#term-box-model)、[栅格](web.md#term-grid-layout)

[打开交互词典中的这一条](../examples/terms.html#flexbox)

<a name="term-position-types"></a>

## 定位方式（CSS Position）

页面能按正常顺序排内容，也能让角标相对商品图片定位，或让工具栏相对可见窗口定位。描述时先交代它跟着谁走。

**你可能会说**　“absolute 定位跑偏了”、“元素飞到别的地方去了”、“relative 和 absolute 区别”

**相关叫法与检索词**　relative、absolute、fixed、position

**可以这样对 AI 说**

> 把“新品”角标固定在每张商品图片的右上角，翻页时随图片一起移动。

**怎样检查**　给第一张图片上方插入一行介绍。角标应该仍贴着那张图。

**容易混淆的地方**　说“固定在右上角”时先说清是谁的右上角。随着产品图一起移动与一直停在屏幕角落，是两个不同需求。

**一起看**　[层级](web.md#term-z-index-layer)、[粘性定位](web.md#term-sticky)

[打开交互词典中的这一条](../examples/terms.html#position-types)

<a name="term-event-bubbling"></a>

## 事件冒泡（Event Bubbling）

点一个元素，这个点击事件不会只停在它身上，会一层层往外层父元素传，直到最外层，这个过程就是冒泡。

**你可能会说**　“点了子元素外层也触发了”、“点哪都关闭弹窗”、“点一下触发了两次”、“stopPropagation”

**相关叫法与检索词**　stopPropagation、事件委托、捕获与冒泡

**可以这样对 AI 说**

> 点订单行可以进详情，点行内的“收藏”只改变收藏状态，仍然留在列表。

**怎样检查**　分别点行里的一段文字和收藏按钮，比较有没有发生两次动作。

**容易混淆的地方**　父元素统一接收内部点击也可用来处理列表操作。只在不希望外层响应的动作上改变传播方式。

**一起看**　[点击穿透](h5.md#term-click-penetration)、[模态框](web.md#term-modal)

[打开交互词典中的这一条](../examples/terms.html#event-bubbling)

<a name="term-cors"></a>

## 跨域（CORS）

浏览器用“源”区分页面和服务。协议、主机或端口任一项不同，页面脚本读取对方的接口响应时，就涉及跨源资源共享（CORS）。

**你可能会说**　“接口报跨域错误”、“CORS 报错”、“No Access-Control-Allow-Origin”

**相关叫法与检索词**　Access-Control-Allow-Origin、同源策略、预检请求

**可以这样对 AI 说**

> 官网需要读取另一个已授权服务的公开产品目录。请让服务端只允许约定的网站来源访问，并在无法读取时显示重试入口。

**怎样检查**　从正式官网地址打开页面，确认能看到目录；单独打开接口地址能看到数据，不能代替这一步。

**容易混淆的地方**　能在浏览器地址栏访问一个网址，与另一个网站的脚本能读取它的响应，是两个独立检查项。

**一起看**　[强缓存与协商缓存](#term-http-cache)、[云开发](mp.md#term-mp-cloud)

[打开交互词典中的这一条](../examples/terms.html#cors)

<a name="term-http-cache"></a>

## 强缓存与协商缓存（HTTP Cache）

强缓存命中时浏览器直接用本地文件，连请求都不发；协商缓存会发个请求问服务器「变了吗」，没变就回 304，还是不用重新下载。

**你可能会说**　“更新了但用户看到的还是旧版本”、“接口每次都重新请求”、“怎么用缓存”

**相关叫法与检索词**　Cache-Control、ETag、304、强缓存

**可以这样对 AI 说**

> 带版本号的产品图可以重复使用，价格表更新后访客刷新就应该读到新价格。

**怎样检查**　保持浏览器缓存开启，从旧版页面刷新，确认价格已更新；再看没有变化的图片是否被重复下载。

**一起看**　[跨域](#term-cors)、[首屏时间 / 白屏](#term-first-screen)

[打开交互词典中的这一条](../examples/terms.html#http-cache)

<a name="term-first-screen"></a>

## 首屏时间 / 白屏（First Screen / White Screen）

从打开页面，到可见区域出现关键内容，需要等待一段时间。白屏通常指其中仍看不到正文或界面的阶段。

**你可能会说**　“打开是一片白”、“首屏加载慢”、“白屏时间太长”

**相关叫法与检索词**　FCP、白屏时间、首屏加载

**可以这样对 AI 说**

> 首页打开时先显示产品名称与“查看型号”，页面底部的新闻稍后再来。

**怎样检查**　在慢网络下重新打开页面，观察最早能读到的产品信息，以及第一次可操作的时间。

**容易混淆的地方**　“首屏”描述范围，“何时看见第一段内容”描述时间，“首次绘制内容”还可能只是标志。选指标前先说客户最急着看到什么。

**一起看**　[骨架屏](web.md#term-skeleton)、[强缓存与协商缓存](#term-http-cache)

[打开交互词典中的这一条](../examples/terms.html#first-screen)

<a name="term-jsbridge"></a>

## H5 与 Native 通信（JSBridge）

H5 页面跑在 App 内嵌的容器里，想调用拍照、支付、扫码这些手机原生能力，得通过一座「桥」把 JS 调用转成原生代码去执行，再把结果传回来。

**你可能会说**　“H5 怎么调用拍照”、“网页里唤起 App 功能”、“JSBridge”

**相关叫法与检索词**　JSBridge、H5 调 App、原生桥接

**可以这样对 AI 说**

> 在我们的 App 里点“扫一扫”调起扫码，在普通浏览器里打开同一页则提供手动输入编号。

**怎样检查**　同一链接分别从 App 和浏览器打开，两种情况下都应能完成查编号。

**一起看**　[WebView 容器](h5.md#term-webview)、[云开发](mp.md#term-mp-cloud)

[打开交互词典中的这一条](../examples/terms.html#jsbridge)

<a name="term-semantic-html"></a>

## 语义化标签（Semantic HTML）

用能表明用途的网页元素组织内容。例如导航是一组入口，正文有自己的区域，提交表单用按钮。

**你可能会说**　“读屏软件读不出结构”、“SEO 抓取不到重点”、“div 太多了怎么办”

**相关叫法与检索词**　header、nav、main、article、div 滥用

**可以这样对 AI 说**

> 让使用读屏软件的客户能直接找到主导航、正文、产品列表和“下载手册”按钮。

**怎样检查**　用读屏软件按区域浏览，再按控件浏览，听到的用途应与看到的一致。

**一起看**　[无障碍标注](web.md#term-a11y-label)、[键盘顺序](web.md#term-tab-order)

[打开交互词典中的这一条](../examples/terms.html#semantic-html)

<a name="term-storage"></a>

## 本地存储（Cookie / LocalStorage）

浏览器可以按站点保存少量数据。Cookie 在满足条件的请求中会发给服务器；本地存储可在同一浏览器下保留偏好，会话存储适合当前标签页内的临时内容。

**你可能会说**　“记住用户的设置”、“刷新页面数据没了”、“localStorage 和 Cookie 区别”

**相关叫法与检索词**　localStorage、sessionStorage、Cookie

**可以这样对 AI 说**

> 在本机记住访客选择的列表密度，下次打开还用这个样式，并提供恢复默认的入口。

**怎样检查**　关闭浏览器再打开页面，检查密度；恢复默认并刷新，再检查一次。

**容易混淆的地方**　浏览器可能清理本地数据。偏好、草稿、账户登录、需要跨设备同步的正式记录，应分别约定存放位置和保留时间。

**一起看**　[断网态](h5.md#term-offline-state)、[强缓存与协商缓存](#term-http-cache)

[打开交互词典中的这一条](../examples/terms.html#storage)
