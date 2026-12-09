# 四个 Finesse 项目能教给我们什么

调研日期为 2026 年 12 月 8 日。下面的链接固定到这次查阅的 Git 提交，便于日后对照上游更新。本次阅读了说明、技能定义及选取的数据或示例，对工具生成效果的描述限于仓库材料。

| 仓库 | 解决的问题 | 对课程最有价值的部分 |
| --- | --- | --- |
| [finesse-term](https://github.com/mouse-lin/finesse-term/tree/e5abc56382ab0c393aa11f9d877c6db91d9956c0) | 把开发对话里的口语描述对应到术语 | 给每个词收集读者会说的原话，支持按现象查找。 |
| [finesse-skill](https://github.com/mouse-lin/finesse-skill/tree/c7a91448baf6e98fecf542915cdb7e3155bddc45) | 根据页面用途指导 AI 设计界面 | 用同一份内容对比两种排法，说出哪一种更适合当前任务。 |
| [finesse-brief](https://github.com/mouse-lin/finesse-brief/tree/d1f45618b605587b882a20d72eb0d8ec666990bd) | 把一个工作台想法整理成规格 | 从“谁来用、每天做什么”推导页面、数据和空状态。 |
| [frame-smith](https://github.com/mouse-lin/frame-smith/tree/44b7e716971b46ab801f302d3ba34c5b61442e9f) | 把宣传片构想组织成可制作的分镜和节拍 | 为短暂的运动设计能暂停、能比较的教学画面。 |

## finesse-term：让读者用自己的话找到名字

词条包含用户可能说的原话、可交给 AI 的描述以及常见理解偏差。例如，“弹出面板之后，后面的页面还在滚”指向的是背景滚动锁定。这个问题里有两个对象：眼前的面板和底下的页面。把两者说清，比只告诉读者一个英文名更有用。[中文说明](https://github.com/mouse-lin/finesse-term/blob/e5abc56382ab0c393aa11f9d877c6db91d9956c0/README.md) · [技能定义](https://github.com/mouse-lin/finesse-term/blob/e5abc56382ab0c393aa11f9d877c6db91d9956c0/skills/finesse-term/SKILL.md)

这个版本的五份数据合计 142 条，分别为通用网页 57、移动网页 30、动效 35、小程序 10、基础 10。数量按数据文件中的词条核对。它提供了选题线索，初学者的学习顺序还要看词条之间的先后关系。[词条数据目录](https://github.com/mouse-lin/finesse-term/tree/e5abc56382ab0c393aa11f9d877c6db91d9956c0/skills/finesse-term/data)

**可以怎样教。** 给读者两张看起来一样的规格表，在相同的阅读位置打开参数面板，让他分别滚动并关闭。先请他指出“到底哪块跟着动了”，再补上中文名、英文名和关闭后应回到哪里。收集读者第一次说出口的词，用来设计检索入口。

2026 年 12 月 9 日复核安装版的误区字段与配套规则。正式站逐条重写了上游 142 条的常见误区，为本站另外 13 条也补上同类说明。选取底部入口与安全区、弹层与背景滚动、表单与键盘、封面与占位、固定栏与滚动范围五组问题，从对应词条直接进入既有练习。浏览器能核对入口和模拟结果，真实手机上的系统手势区、输入法和应用内体验仍待读者用目标设备试过。[正式词典](../../site/terms/index.html) · [上游配套说明](https://github.com/mouse-lin/finesse-term/blob/e5abc56382ab0c393aa11f9d877c6db91d9956c0/skills/finesse-term/SKILL.md)

## finesse-skill：把审美偏好变成看得见的改动

仓库里的技能名为 `finesse-ui`。使用清单面向缺少设计经验的人，从网站用途和期望的样子切入。技能按品牌展示、办事工具、电商等情境安排界面设计，也考虑手机容器。同一种排法是否合适，取决于读者来这里有什么事要做。[中文使用清单](https://github.com/mouse-lin/finesse-skill/blob/c7a91448baf6e98fecf542915cdb7e3155bddc45/USAGE.md) · [技能定义](https://github.com/mouse-lin/finesse-skill/blob/c7a91448baf6e98fecf542915cdb7e3155bddc45/skills/finesse-ui/SKILL.md)

**可以怎样教。** 用相同的三款产品做两张草图。第一张面向刚接触产品的人，优先交代用途；第二张面向手里已有选型条件的人，优先显示量程和接口。请读者说出“我希望第一眼看到什么”，然后只改一处，观察对找到型号这件事有没有帮助。作者针对特定风格选择的排版与参数，适合做对照样例。

## finesse-brief：从访客的任务推导页面

这项技能区分个人日常工具和围绕业务对象组织的工作台。文档以 CRM 等场景说明怎样澄清角色和日常任务，再输出包含首屏、模块、层级和数据的 `.workbench/spec.md`。页面里谁来填数据、第一次打开时显示什么，也会改变界面的设计。[项目说明](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/README.md) · [技能定义](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/skills/finesse-brief/SKILL.md)

**可以怎样教。** 设想一个售后工单台：刚启用时没有工单，接到第一条请求后，工程师需要打开详情并留下处理结果。先让读者讲这三步，再画每步需要看见的信息。这类练习适合放到多页面应用的进阶部分；只做产品介绍页的读者可以先学访客目标和主要入口。

## frame-smith：把一个转瞬即逝的变化拆开看

它把视频简报组织成节拍、元素出入场、镜头和声音，并面向 Remotion 编写合成。仓库的分镜资料用胶囊形遮罩演示由亮到暗的变化，能沿时间顺序追踪主角和背景分别发生了什么。[技能定义](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/SKILL.md) · [节拍与分镜案例](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/beat-structure.md)

**可以怎样教。** 录制一个原创筛选抽屉的演示，把它停在手指点下按钮、面板移入一半、最终停稳三个时刻。标出谁在动、谁留在原位，让静音观看的人也能理解。关闭面板之后焦点回到哪个按钮，则适合由读者在可操作示例中亲手检查。具体视频制作工具待样章确定后再选。

2026 年 12 月 9 日补读了竖屏留边、分句字幕与片尾定格的参考说明。正式教材沿用“山岚纸样”，绘制了教学用的播放界面，便于读者比较控件出现前后，字幕和片尾提示是否还能读全。练习中的边界是可观察的示意。发布前应拿成片在目标平台的当前版本中，无声检查开场、字幕和片尾。[竖屏字幕练习](../../site/learn/vertical-video/index.html) · [竖屏版面参考](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/skills/frame-smith/references/motion-floor.md)

## 来源和素材

四个快照的仓库根目录都附有 MIT 许可证，署名为“西瓜同学”。其中 UI 仓库给 Apple 示例另列了素材说明，指出图像和商标的权利归属。课程可链接上游示例供对照，公开练习优先采用自行撰写的介绍和制作的图像。[UI 许可](https://github.com/mouse-lin/finesse-skill/blob/c7a91448baf6e98fecf542915cdb7e3155bddc45/LICENSE) · [工作台许可](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/LICENSE) · [视频许可](https://github.com/mouse-lin/frame-smith/blob/44b7e716971b46ab801f302d3ba34c5b61442e9f/LICENSE) · [术语许可](https://github.com/mouse-lin/finesse-term/blob/e5abc56382ab0c393aa11f9d877c6db91d9956c0/LICENSE) · [Apple 示例素材说明](https://github.com/mouse-lin/finesse-skill/blob/c7a91448baf6e98fecf542915cdb7e3155bddc45/skills/finesse-ui/examples/apple/ASSETS.md)
