# PROJECT-PLAN.md — 机场指南（jingangpromax.cloud）全阶段旗舰工程实施计划

## 架构决策
- **框架**：Astro 5（Static Output）+ TypeScript Strict + React 19 交互岛 + Markdown Content Collections + Pagefind 本地全文检索 + `@astrojs/sitemap`。
- **静态部署目标**：Apache 静态服务器（`dist/` + `.htaccess`，支持目录索引、规范 HTTPS/尾部斜杠路由、自定义 404、WASM MIME、Gzip/Brotli 压缩与缓存策略）。
- **核心数据库**：`src/data/` 下分离存储 `brands.json`、`coupons.json`、`plans.json`、`entities.json`、`evidence.json`、`faq.json`、`rankings.json`，外加 `scripts/research-recalculate.mjs` 生成的只读派生指标 `src/data/generated/metrics.json`。

## 阶段规划（Phase 00 – Phase 13）
- **Phase 00**：工程审计、初始化 Astro 工程、输出 `DATA-AUDIT.md`、`SITE-DNA.md`、`PROJECT-PLAN.md`、`DECISIONS.md`、`CROSS-SITE-AUDIT.md`。
- **Phase 01**：原创视觉系统（CSS Design Tokens、SVG Logo、Header/Mobile Drawer、Footer、卡片与表格组件、Breadcrumb、JSON-LD 注入器）。
- **Phase 02**：旗舰级 12 屏首页（原创 Hero + 今日优惠精选 + 热门品牌推荐 + 优惠码速查表 + 交互式套餐比较预览 + 排行榜入口 + 品牌深评 + 教程矩阵 + 最新优惠资讯 + FAQ + 知识专题 + 页脚）。
- **Phase 03–04**：21 家品牌数据库 + 独立机场优惠码数据库 + 9 维度筛选器 + 一键复制 + 失效反馈本地记录 + 特殊核验品牌专区。
- **Phase 05**：21 个独立品牌详情页（含 `/brands/xinyun/` 可信云 S+ 深度专题、17 项必含模块、价格版本冲突披露、独立优惠卡片），以及 `/brands/compare/` 与 `/brands/plans-compare/`。
- **Phase 06**：透明客观的机场排行榜体系（综合推荐榜、性价比榜、专线机场榜、低价机场榜、大流量机场榜）及评分算法公开。
- **Phase 07–08**：S++ / S+ 旗舰支柱专题与全层级二级/三级页面（2026 机场推荐排行榜及选购指南、机场优惠码深度指南、机场怎么选完整指南、机场评测体系、便宜/性价比/IEPL/IPLC/稳定/学生党推荐、年付/月付套餐比较、8 个客户端教程 + 客户端选择指南、6 个网络技术百科、使用指南与 FAQ）。
- **Phase 09**：5 个纯本地浏览器计算交互工具（优惠码查询器、优惠比较器、套餐比较器、流量计算器、需求匹配器）与完整边界测试。
- **Phase 10–11**：全站逐页 SEO/GEO/AEO 矩阵、5,000+ 候选关键词引擎、100+ 意图聚类、智能语义内链图谱、正文有效汉字统计与去重指纹检测、隐私审计、每周搜索增长流水线与 GSC/Bing CSV 导入模板。
- **Phase 12–13**：生产构建、Pagefind 索引构建与中文检索测试、多视口（360/375/390/430/768/1280/1440px）浏览器实测截图、`ACCEPTANCE.md` 与 `HANDOFF.md` 真实交付。
