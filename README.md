# 网页表达课 · Web UI Field Guide

写给第一次用 AI 做网站的人。你可以从一句“我想让它这样动”开始，认识眼前的网页效果，再把它讲给 AI 听。

比如，你想让客户浏览型号时点一下“看参数”，右边滑出一块面板，关掉后还能接着看刚才那一行。这块面板常叫**抽屉（Drawer）**。知道名字之后，还有几个决定要由你来做：面板里放什么？手机上从哪里展开？关掉之后，客户回到哪里？这些决定会直接影响网站用起来的感觉。

## 想在这里学到什么

- **看懂页面。** 指出标题、主视觉、导航、卡片各自在做什么，也能解释为什么有的页面第一眼就能找到入口。
- **选对交互。** 把同一份内容放进抽屉、折叠面板或独立页面，对比访客分别要做哪些操作。
- **讲清需求。** 说清谁在什么页面、想完成什么事、点哪里、会看到什么。
- **检查结果。** 拿着自己的描述，在电脑和手机上从头做一遍，找出 AI 理解对了哪些、还差哪些。

## 从这里阅读

下载仓库后，用浏览器打开[网页表达课首页](site/index.html)，点“从零开始”查看[五课入门路线](site/learn/index.html)。五课围绕同一张书店读书会报名页，从页面草图、信息顺序，到操作和状态。第五课把每一步的决定合成一份可复制的[AI 建站需求](site/learn/write-brief/index.html)，并用[验收练习](site/learn/write-brief/verify.html)逐项检查成品。

![书店活动页的区域标注，左侧选中了主视觉，右侧显示它的用途和给 AI 的需求示例](docs/design/page-anatomy-preview.png)

想单独练一个效果，可以去[看示例](site/examples/index.html)。只知道“点一下从右边滑出来”时，可以去[站内搜索](site/search/index.html)用日常说法查找。静态页面、样式、交互和词典数据都随 `site/` 提供。

跟着自己的项目继续学时，可以[操作四种完整页面案例](site/learn/interface-cases/index.html)、[写一份工作台规格](site/learn/workbench-spec/index.html)，或者[把一段视频动效拆成分镜](site/learn/video-storyboard/index.html)。

比如，拖动[卡片间距的两根滑杆](site/examples/card-spacing/index.html)能看见文字、边框和下一张卡各自怎样变化。打开[响应式书架](site/examples/responsive-shelf/index.html)，把宽度从 540 调到 539 像素，就能看见第三本书换到下一行。

术语选题与设计参考见[关于与致谢](site/about/index.html)。早期资料和阅读版归档在[项目文档](docs/README.md)中。

## 用 GitHub Pages 托管

1. **把本地版本推到 GitHub。** 如果使用 GitHub Desktop，打开本仓库，确认 **Current branch** 显示 `main`，在 **Changes** 中确认网站、工具和[发布工作流](.github/workflows/pages.yml)都已选中。填写提交说明，点 **Commit to main**，再点 **Push origin**。
2. **选择发布方式。** 打开仓库的 **Settings → Pages**，在 **Build and deployment → Source** 选择 **GitHub Actions**。分支发布只提供仓库根目录和 `/docs` 两种目录，选择 `main /docs` 时展示的是调研阅读版。[GitHub Pages 发布源说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. **运行第一次发布。** 切换发布方式后，网址会继续显示上一次发布的内容，直到新工作流部署成功。打开仓库的 **Actions**，在左侧选择 **发布网页表达课**，点 **Run workflow**，选择 `main`。打开这次运行记录，等 `build` 和 `deploy` 都显示绿色对勾。
4. **检查访客看到的首页。** 从 **Settings → Pages → Visit site** 进入，点“看示例”，打开“同一排书，手机上怎么摆？”。切换发布方式后网址保持不变。[网页表达课的 Pages 地址](https://magicbude.github.io/web-ui-field-guide/)

文件管理器里双击打开的 `site/index.html` 读取的是本地改动。公网网址显示最近一次成功发布的版本。以后将网站更新推到 `main`，工作流会自动生成搜索索引、检查站内链接，并把 `site/` 的内容发布到同一个网址。

## 项目进度

| 想了解什么 | 从这里开始 |
| --- | --- |
| 正式网站的首页、课程、示例和搜索准备怎么设计 | [网站设计方案与页面示意](docs/design/README.md) |
| 项目目前在研究哪些问题 | [文档导览](docs/README.md) |
| 准备怎样组织课程、怎样选第一批例子 | [课程设计草案](docs/curriculum/README.md) |
| 四个设计 Skill 各能提供什么参考 | [Finesse 系列调研](docs/research/finesse.md) |
| 短视频选题能怎样变成动手练习 | [西瓜同学的作品调研](docs/research/xigua.md) |

参与整理或编写前，请先读[仓库协作约定](AGENTS.md)。
