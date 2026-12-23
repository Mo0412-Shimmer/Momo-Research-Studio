<div align="center">

# Momo’s Research Studio

**从一段高亮，到一份有出处的文献综述。**<br>
A quiet workspace for reading papers, tracing evidence and outlining a review.

[**进入冬日书房 · Live demo**](https://mo0412-shimmer.github.io/Momo-Research-Studio/)　·　[研究首页 · Workspace](https://mo0412-shimmer.github.io/Momo-Research-Studio/#reader)

无需注册 · 中文界面 · 电脑与手机可用<br>
No sign-up · Chinese interface · Desktop and mobile

</div>

[![冬日书房，点击进入在线演示 · Open the winter study](screenshots/winter-1440.png)](https://mo0412-shimmer.github.io/Momo-Research-Studio/)

## 一分钟体验 · A one-minute tour

读完几篇论文，往往还记得作者的观点，却想不起是哪一页、哪句话支撑了它。Momo 把原文、批注和跨篇比较放进同一个工作台，让写作时的每一次回查都有起点。

When a claim makes it into a review, can you still find the passage behind it? Momo keeps the route back to the PDF visible as you move from reading to synthesis.

1. **进入书房 · Enter** — 点击桌上的书或按 Enter，在研究首页选择「打开示例文献」。Open *The Social Life of a Bench*, a fictional two-page sample.
2. **留下证据 · Annotate** — 点击「试试高亮」，在笔记里分别写下原文证据和自己的理解。Highlight a passage and separate the observation from your interpretation.
3. **回到原文 · Revisit** — 从「批注中心」找到刚刚的摘录，跳回 PDF 核对上下文。Follow the annotation back to its source.
4. **比较文献 · Compare** — 在「研究综合」选择文献，填写比较维度并关联原文。Add a second paper to compare methods, findings and disagreements.

![PDF 阅读器与笔记面板 · PDF reader and notes](screenshots/focus-1440-reader.png)

## 从阅读到写作 · Research workflow

| 阶段 | 工作台中的操作 | What you can do |
| --- | --- | --- |
| 收集 Discover | 检索 OpenAlex、Crossref，导入 PDF，整理资料库 | Search public indexes and organize papers |
| 精读 Read | 选区高亮、分栏笔记、全文检索、原文定位 | Annotate text and revisit passages in context |
| 组织 Connect | 用项目关联文献、灵感和收藏素材 | Group papers, ideas and resources by project |
| 综合 Synthesize | 用文献矩阵比较研究，记录支持、分歧与反例，整理综述提纲 | Compare studies, track counterexamples and draft an outline |
| 导出 Export | 矩阵支持 CSV、Markdown 和 XLSX | Take the evidence into a spreadsheet or writing tool |

![研究综合的文献矩阵 · Literature comparison matrix](screenshots/matrix-1440.png)

## 专注时光 · Dreamweaver

从某篇论文或研究项目开启计时，捕梦网的金线会随有效专注时间从外向内点亮。暂停时编织停下，回到阅读器后迷你钟继续计时。沉浸模式可以隐藏数字，只看丝线变化。

Start a timer from a paper or project. Each thread lights up as focused time accumulates. Hide the digits for a quieter session, or return to the PDF with a floating timer.

![捕梦网完成四分之三的编织 · Dreamweaver at 75 percent](screenshots/focus-1440-75.png)

## 设计与实现 · Design and engineering

- **把氛围留给入口。** 冬日书房使用像素插画和 Canvas 动画。进入阅读器后，装饰退到工具栏与页边，PDF 保持原始渲染。The artwork frames the reading experience without tinting the paper.
- **让证据可以复查。** PDF.js 提供页面与文本层，摘录保留原文定位。扫描件暂不支持 OCR。Text-based PDFs support passage selection and source navigation.
- **让时间跟着任务走。** 计时基于时间戳和有效时段，通过 IndexedDB 事务协调同源标签页。后台提醒仍受浏览器限制。Timestamp-based sessions survive refreshes and exclude pauses.
- **技术栈 · Stack** — React · TypeScript · Vite · PDF.js · IndexedDB · Canvas 2D · Web Audio · GitHub Pages

## 公开版说明 · Public demo

此仓库包含静态发布文件与演示截图。研究资料保存在当前浏览器，清除站点数据会丢失记录。同一浏览器配置下的访客可能共享数据。体验时建议使用示例论文。主动在线检索会向对应服务发送查询。猫头鹰助手可在本地提取原文要点，公开版关闭了远程大模型调用。

This repository hosts the static build and screenshots. Data stays in the current browser profile and does not sync across devices. Clearing site data removes local records. Online searches send queries to the chosen provider. Local extractive summaries are available. Remote language models are disabled.

## 下一步 · Roadmap

计划优先改善移动端长文阅读、跨设备备份与恢复体验，并探索扫描文献的文字识别。<br>
Planned work includes better long-form reading on phones, portable backups and OCR for scanned papers.
