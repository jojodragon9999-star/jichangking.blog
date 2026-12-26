# BUILD-REPORT.md — 机场King（jichangking.blog）工程构建与自动化检查报告

- **构建日期**：2026-12-25
- **运行环境**：Windows / Node.js `v22.14.0` / npm `10.9.2` / Astro `5.18.2` / React `19.0.0` / Pagefind `1.6.0`
- **构建产物目录**：`dist/`（Apache 静态托管兼容）

## 1. 实际执行命令与结果（V2.1 可信云矩阵深化后）

| 命令 | 退出码 | 核心输出 |
| --- | --- | --- |
| `npx tsc --noEmit` | `0` | TypeScript Strict 类型检查 0 报错 |
| `npm run build:production` | `0` | 生成 **100 个静态 HTML 页面**（99 可索引 + `404.html`），`sitemap-index.xml`、`robots.txt`、`.htaccess` 就绪；Pagefind 索引 **99 页 / 26,140+ 词**（`zh-cn`） |
| `npm run data:validate` | `0` | 34 品牌、246 套餐、22 优惠、28 客户端、9 份原始资料 100% 通过校验，`commissionWeight = 0` |
| `npm run test:tools` | `0` | 10 项边界与公式断言全过（含 `10GB × 2x = 20GB`、防重复乘倍率、一次性包不折算月均价） |
| `npm run keywords:discover` | `0` | 生成 **5,800 条**去重候选关键词与 **153 个**意图集群（0 意图冲突，含 4 组可信云 1v1 商业对比集群） |
| `npm run content:audit` | `0` | 全站 100 页静态正文有效汉字 **227,650+ 字**（`/find/best/` S++ = 13,623 字；`/brands/trusted-cloud/` S++ = 10,000+ 字） |
| `npm run links:audit` | `0` | 静态 HTML 实提 **6,717 条**唯一内链边，**0 断链**、**0 孤立页** |
| `npm run seo:audit` | `0` | 100 页唯一 Title / 单 H1 / 绝对 Canonical (`https://jichangking.blog/...`) / **417 块合法 JSON-LD** / **211 处 100% 合规推广外链** |
| `npm run privacy:audit` | `0` | 扫描 `dist/` 共 **122 个文件**，0 私密泄露、0 旧域名残留 |
