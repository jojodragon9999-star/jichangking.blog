# SEARCH-GROWTH-REPORT.md — 机场指南主动搜索增长与周度维护报告

- **运行时间**：2026-12-25
- **运行模式**：本地可重复执行流水线（`npm run growth:weekly`）
- **外部搜索平台接入状态**：
  - Google Search Console：`NOT_CONNECTED`（标准导入模板已生成：`data/search-imports/gsc-queries-template.csv`）
  - Bing Webmaster Tools：`NOT_CONNECTED`（标准导入模板已生成：`data/search-imports/bing-webmaster-template.csv`）

## 核心资产现状（全量真实统计，绝无虚构流量或排名）

| 维度 | 当前统计值 | 证据文件路径 |
| --- | --- | --- |
| 静态 HTML 可索引页面总数 | 80 页 | `PAGE-DEPTH-MANIFEST.json` |
| 候选关键词资产总量 | 5151 词（人工种子 48 + 多维发现 5103） | `KEYWORD-MASTER.csv` |
| 有效搜索意图集群数 | 322 个 | `TOPIC-CLUSTERS.json` |
| 关键词意图内耗冲突数 | 0 处 | `KEYWORD-OWNERSHIP.csv` |
| 实际静态 HTML 提取唯一内链边数 | 5100 条 | `INTERNAL-LINK-GRAPH.json` |
| 站内失效链接数 | 0 条 | `INTERNAL-LINK-GRAPH.json` |
| 孤立页面数 | 0 页 | `INTERNAL-LINK-GRAPH.json` |

## 下周期优先执行队列（P0 / P1 / P2）

- **P0（发布前必须）：** 完成真人编辑复核（`NEEDS_HUMAN_REVIEW`），并在获得部署授权后接入 GSC / Bing 真实查询导入。
- **P1（高价值深化）：** 逐家核验暮光加速、微风网络、飞猫云、大佬云等品牌的官网套餐价目表与优惠码实际折扣系数，消除 `PENDING` 缺口。
- **P2（长期拓展）：** 待具备获授权三网测试环境后，启动 28/90 天晚高峰延迟与丢包自动化研究日志（当前状态 `NOT_RUN`）。
