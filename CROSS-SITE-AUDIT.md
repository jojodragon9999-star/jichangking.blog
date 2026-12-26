# CROSS-SITE-AUDIT.md — 跨站对比与同源风险审计

- **审计状态**：`NOT_RUN`
- **原因说明**：本项目严格遵守“未获授权的跨站源码、正文、日志不读取，不得操作无关工程”规范，当前未提供获授权的跨站对比样本。
- **本站独立性保障**：
  1. 本站（`jingangpromax.cloud` / 机场指南）全部源码、样式系统、组件结构、JSON 数据模型及 Markdown 正文均从零原创构建，未复制任何第三方或旧站模板。
  2. 通过 `scripts/content-audit.mjs` 内置的站内正文指纹相似度检测（`CONTENT-FINGERPRINTS.json`），确保本站各品牌详情页与多级专题之间不存在模板化机械重复。
