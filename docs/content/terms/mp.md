# 微信小程序术语（10 条）

[返回术语索引](README.md)

本页讨论微信小程序的页面、分享、通知和云服务。准备制作时，平台接口、配额与审核条件应查对应功能的当前文档。

词库来自西瓜同学的 finesse-term。中文解释经过选编，下文的需求和检查是本教材为练习编写的示例。[本类上游数据](https://github.com/mouse-lin/finesse-term/blob/e5abc56382ab0c393aa11f9d877c6db91d9956c0/skills/finesse-term/data/mp.json) · [来源与许可](../SOURCES.md)

## 本页词条

- **性能与加载**　[分包加载](#term-mp-subpackage)
- **布局**　[页面栈](#term-mp-page-stack)、[胶囊按钮 / 自定义导航栏](#term-mp-capsule)
- **页面状态**　[小程序生命周期](#term-mp-lifecycle)
- **组件**　[自定义组件](#term-mp-custom-component)、[小程序码](#term-mp-code)
- **操作与反馈**　[转发分享](#term-mp-share)、[授权登录](#term-mp-login)、[订阅消息](#term-mp-subscribe-msg)
- **运行环境**　[云开发](#term-mp-cloud)

<a name="term-mp-subpackage"></a>

## 分包加载（Subpackage Loading）

把小程序拆成一个主包加多个分包，用户先下载小包的主包能进首页，进到哪个模块才下载对应分包。

**你可能会说**　“小程序太大了”、“首页打开慢”、“包体积超限”、“分包”

**相关叫法与检索词**　分包、主包、subpackages

**可以这样对 AI 说**

> 微信小程序先打开首页，点进安装指南时才加载指南所需资源。

**怎样检查**　从首次打开开始，分别记录主页和指南何时可用。

**容易混淆的地方**　主包、独立分包与普通分包的依赖规则不同。体积限制会随平台规则变化，发布时按官方文档核对。[微信小程序分包说明](https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages/basic.html)

**一起看**　[页面栈](#term-mp-page-stack)、[首屏时间 / 白屏](base.md#term-first-screen)

[打开交互词典中的这一条](../examples/terms.html#mp-subpackage)

<a name="term-mp-page-stack"></a>

## 页面栈（Page Stack）

小程序会记录进入页面的先后顺序。新页面可以入栈，返回时前一页重新出现；也可以替换当前页或重设返回路径。

**你可能会说**　“跳转失败”、“页面栈溢出”、“返回要点好多次”、“navigateTo 报错”

**相关叫法与检索词**　navigateTo、redirectTo、页面层级

**可以这样对 AI 说**

> 从产品列表点开详情后允许返回原行，预约完成则回到订单页，避免返回后重复确认。

**怎样检查**　走完预约后连续返回，看看回退路径是否和用户的任务一致。

**一起看**　[分包加载](#term-mp-subpackage)、[转场](motion.md#term-page-transition)

[打开交互词典中的这一条](../examples/terms.html#mp-page-stack)

<a name="term-mp-lifecycle"></a>

## 小程序生命周期（Mini Program Lifecycle）

小程序和页面各自有一套生命周期钩子：App 级的 onLaunch/onShow/onHide，页面级的 onLoad/onShow/onHide/onUnload。

**你可能会说**　“切回来又请求了一次”、“页面数据没刷新”、“定时器没清掉”、“onLoad 和 onShow 区别”

**相关叫法与检索词**　onLoad、onShow、onHide、onUnload

**可以这样对 AI 说**

> 打开咨询列表时取数据，从详情回来只更新可能改变的记录，并保留浏览位置。

**怎样检查**　滚到第三条进入详情、修改再返回，检查数据和滚动位置。

**一起看**　[页面栈](#term-mp-page-stack)、[自定义组件](#term-mp-custom-component)

[打开交互词典中的这一条](../examples/terms.html#mp-lifecycle)

<a name="term-mp-custom-component"></a>

## 自定义组件（Custom Component）

小程序可以把图片、标题和操作组合成一个可复用的组件，通过约定的输入输出，在不同页面呈现不同内容。

**你可能会说**　“每个页面复制一样的代码”、“改样式要改好几个地方”、“怎么封装组件”

**相关叫法与检索词**　Component()、wxml、wxss

**可以这样对 AI 说**

> 让首页和收藏页共用同一种产品卡片，两处的规格字段和收藏动作表现一致。

**怎样检查**　在首页收藏一个型号，再从收藏页取消，核对两处按钮及数据。

**一起看**　[小程序生命周期](#term-mp-lifecycle)、[表单校验](web.md#term-form-validation)

[打开交互词典中的这一条](../examples/terms.html#mp-custom-component)

<a name="term-mp-capsule"></a>

## 胶囊按钮 / 自定义导航栏（Capsule Button / Custom Nav Bar）

微信小程序右上角的系统胶囊按钮承载菜单和关闭等操作。使用自定义导航栏时要预留它占用的区域。

**你可能会说**　“标题被右上角按钮挡住”、“自定义导航栏怎么对齐”、“胶囊按钮”

**相关叫法与检索词**　胶囊、navigationStyle:custom

**可以这样对 AI 说**

> 自定义页眉留开微信右上角胶囊的位置，让型号标题、返回入口和系统菜单都能点到。

**怎样检查**　换一台屏幕尺寸不同的手机，检查右上角与长标题有没有重叠。

**一起看**　[状态栏与导航栏](h5.md#term-status-bar)、[安全区](h5.md#term-safe-area)

[打开交互词典中的这一条](../examples/terms.html#mp-capsule)

<a name="term-mp-share"></a>

## 转发分享（Share / Forward）

微信小程序可配置分享时的标题、配图和打开后的内容，好友聊天和朋友圈各有自己的接口和可用字段。

**你可能会说**　“转发出去的卡片不对”、“分享标题是默认的”、“怎么自定义转发内容”

**相关叫法与检索词**　onShareAppMessage、分享朋友圈、转发卡片

**可以这样对 AI 说**

> 从不同产品页分享给好友时使用各自的标题和封面；分享到朋友圈也应能落到对应内容。

**怎样检查**　分别分享两个型号，用分享入口打开，确认访问的是对应型号。

**容易混淆的地方**　好友转发和朋友圈分享支持的字段不同。落地路径、查询参数、配图需要分别核实。[微信页面配置](https://developers.weixin.qq.com/miniprogram/dev/reference/api/Page.html)

**一起看**　[分享卡片](h5.md#term-share-preview)、[小程序码](#term-mp-code)

[打开交互词典中的这一条](../examples/terms.html#mp-share)

<a name="term-mp-login"></a>

## 授权登录（WeChat Login / Authorization）

小程序拿不到微信账号密码，只能靠 wx.login 换一个临时 code，后端拿这个 code 换 openid 来识别是哪个用户，跟用户主动授权头像昵称是两回事。

**你可能会说**　“一进来就要求授权”、“登录卡住了”、“openid 和 unionid 区别”

**相关叫法与检索词**　wx.login、openid、静默登录

**可以这样对 AI 说**

> 允许访客先看目录；需要保存“我的询价”时再识别身份，需要显示昵称时另行说明用途。

**怎样检查**　分别试访客浏览、进入询价以及不填写昵称，检查各步骤能否继续。

**容易混淆的地方**　识别用户、允许读取某类资料、设置公开头像与昵称各解决不同问题。只有实际用到时才需要相关交互。

**一起看**　[转发分享](#term-mp-share)、[订阅消息](#term-mp-subscribe-msg)

[打开交互词典中的这一条](../examples/terms.html#mp-login)

<a name="term-mp-code"></a>

## 小程序码（Mini Program Code）

微信小程序码是可用微信识别并进入小程序的图形标记。用不同场景参数，可以让不同展品对应到不同落地内容。

**你可能会说**　“生成小程序码”、“扫码进指定页面”、“scene 参数太长”

**相关叫法与检索词**　小程序二维码、太阳码、scene 参数

**可以这样对 AI 说**

> 让展台上每个产品的小程序码直接进入对应详情页；过期展品给出可理解的说明。

**怎样检查**　扫两个不同展品的码，核对落地的型号，再检查已下架展品的反馈。

**一起看**　[转发分享](#term-mp-share)、[页面栈](#term-mp-page-stack)

[打开交互词典中的这一条](../examples/terms.html#mp-code)

<a name="term-mp-subscribe-msg"></a>

## 订阅消息（Subscribe Message）

用户在相关操作中选择接收某类服务提醒后，小程序可以按平台允许的类型和次数发送，例如预约结果或到货通知。

**你可能会说**　“消息发不出去”、“怎么提醒用户”、“小程序能推送吗”

**相关叫法与检索词**　模板消息、一次性订阅

**可以这样对 AI 说**

> 访客主动点“到货时提醒我”之后再发起微信订阅；拒绝订阅也能继续看产品。

**怎样检查**　分别同意和拒绝一次，检查页面准确显示当前请求的结果。

**一起看**　[授权登录](#term-mp-login)、[断网态](h5.md#term-offline-state)

[打开交互词典中的这一条](../examples/terms.html#mp-subscribe-msg)

<a name="term-mp-cloud"></a>

## 云开发（CloudBase / Serverless）

小程序可以使用托管的云函数、数据库和文件存储来提供后端功能，仍需要为数据设计访问权限。

**你可能会说**　“不想自己搭后端”、“云函数”、“小程序怎么存数据”

**相关叫法与检索词**　云函数、云数据库、云存储

**可以这样对 AI 说**

> 用小程序的云服务保存预约，并只向预约人显示自己的记录。

**怎样检查**　使用两个测试账号分别发起预约，各自能查看自己的预约状态。

**一起看**　[授权登录](#term-mp-login)、[跨域](base.md#term-cors)

[打开交互词典中的这一条](../examples/terms.html#mp-cloud)
