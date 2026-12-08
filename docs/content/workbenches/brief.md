# 跟着写一份可检查的工作台规格

“我已经知道要做售后工单台，怎么让 AI 画出可以办事的页面？”**规格说明（Spec）**用文字约定使用者、数据、页面和动作。下面用虚构的共享工坊做一次完整练习，全部数量均为演示值。

## 一、先写打开时有用的那句话

> 值班员早班打开页面，先看到“还有 3 张工单待派，最早的一张来自昨天”。点“查看待派”后，只列出这 3 张。

把“3”和“昨天”圈出来。谁写入了计算它们所需的数据？上游将来源分为**人手填写、系统自动写入、外部系统传入、从已有记录计算**四种。同一条记录可以同时包含不同来源的字段。

| 首屏需要什么 | 谁提供 | 数据不齐时怎样显示 |
| --- | --- | --- |
| 工单内容、联系人 | 报修人提交表单 | 表单内提示补齐需要的信息。 |
| 创建时间 | 系统在提交成功时写入 | 旧记录缺时间时标注“时间待补”，仍可打开。 |
| 处理状态、指派对象 | 值班员确认派单，系统记录这次动作 | 刚创建为“待派”，负责人显示“尚未指派”。 |
| 设备编号 | 工坊设备目录提供；也可由报修人选已有设备 | 目录未接通时允许记录故障描述，设备一栏注明待关联。 |
| 待派数与最早时间 | 统计待派记录，再取最早的有效时间 | 第一次启用显示“还没有工单，登记第一张”；已有历史但全部派完则显示“待派已清空”。 |

## 二、把要办的事排进页面

| 层级 | 页面 | 读者可以在纸上演的动作 |
| --- | --- | --- |
| 一级入口（L1） | 早班工作台 | 看待派数量，点“查看待派”。 |
| 二级列表（L2） | 待派工单队列 | 按创建时间排列，点一行进入详情。 |
| 三级详情（L3） | 工单与指派记录 | 选维修员并确认。返回列表，刚才的工单已移出待派。 |

上游把模块按用途分成六类。在这项练习里，“今日待派”是**今日任务（Today）**，“登记工单”是**录入（Record）**，“每周处理情况”是**回顾（Review）**。其余三类可按实际需要出现：**工具（Tool）**可估算所需工时，**知识（Knowledge）**可查维修指南，**外部入口（Outward）**可打开已有的备件采购系统。同班值班员要连续处理多张单，清晰的返回路径比再加一张总览图更有用。

## 三、把角色和关联写清楚

一条工单可以关联一台设备和一名维修员，可以有多条处理记录。值班员能指派新单；维修员能补充自己所接工单的处理结果。把“能看到什么”“能改什么”分别写下。用“尚未指派”和“已经指派”两个例子，走一遍不同角色的界面。

**第一次打开的检查。** 准备一张空白纸，当作空数据库。只按页面提供的入口操作，看能否登记第一张单。再试一次外部设备目录暂时不可用时的路径。这样能分辨页面需要改文案，还是缺少供它工作的数据。

## 四、写给 AI，再检查它画出来的东西

> 为共享工坊设计一个售后工单台。值班员从早班总览进入待派队列，点进一张单，选维修员并确认。派单后返回原筛选列表，同时更新总数。请列出每屏字段和来源，分别画出首次启用、所有单都已派完、派单失败三个状态。维修员打开同一张单时，给出写处理记录的入口。第一版先覆盖登记、派单和处理记录。

**验收练习。** 新建两张工单，指派第一张。返回后应只剩一张待派；再回到第一张，应能说出是谁在何时接单。模拟保存失败，应能看见仍待确认的修改，并有一个可重试的入口。

## 九份上游参考资料

| 想进一步研究 | 参考资料 |
| --- | --- |
| 和需求提出者聊哪些实际经历 | [需求发现](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/skills/finesse-brief/references/discovery.md) |
| 怎样组合页面的主要部分 | [工作台组成与频道](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/skills/finesse-brief/references/grammar.md) |
| 怎样根据任务选择结构 | [结构分类](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/skills/finesse-brief/references/workbench-types.md) |
| 个人场景怎么起步 | [个人模板](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/skills/finesse-brief/references/starters.md) |
| 怎样为首页的每一句话找到数据 | [数据依据与空状态](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/skills/finesse-brief/references/hook-engineering.md) |
| 多人操作的角色、模块和记录 | [业务系统](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/skills/finesse-brief/references/system-domain.md) |
| 第二次打开的价值、空后台等问题 | [使用中断原因与检查](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/skills/finesse-brief/references/day-two.md) |
| 需要收费时怎样评估它和任务的关系 | [商业化选项](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/skills/finesse-brief/references/monetization.md) |
| 把完整规格交给设计人员或 AI | [规格结构与交接](https://github.com/mouse-lin/finesse-brief/blob/d1f45618b605587b882a20d72eb0d8ec666990bd/skills/finesse-brief/references/handoff.md) |

[返回工作台入口](README.md) · [来源与许可](../SOURCES.md)
