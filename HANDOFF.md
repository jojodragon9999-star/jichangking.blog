# HANDOFF.md — 机场King（jichangking.blog）运维、更新与 Apache 部署手册

## 1. 本地开发、预览与构建命令
```powershell
$env:PATH = "C:\Users\USER\AppData\Local\Programs\nodejs;" + $env:PATH
Set-Location "c:\Users\USER\Desktop\jingangpromax.cloud"

# 本地开发（127.0.0.1:4321）
npm run dev

# 私有预览构建（自动注入 noindex, nofollow + Pagefind）
npm run build:preview

# 生产静态构建（生成 dist/ + sitemap-index.xml + Pagefind + .htaccess）
npm run build:production

# 本地静态预览（127.0.0.1:4388，如端口占用自动顺延）
npm run preview

# 全套发布前质量验收（数据、单测、关键词、字数、内链、SEO、隐私）
npm run release:check

# 周度搜索增长维护流水线
npm run growth:weekly
```

## 2. 统一数据库维护指南
- 所有品牌、套餐、优惠码与客户端均由 `src/data/` 统一驱动：
  - `src/data/brands/index.json`（同步 `BRAND-REGISTRY.json`）
  - `src/data/plans/index.json`（同步 `PLAN-REGISTRY.json`）
  - `src/data/coupons/index.json`（同步 `COUPON-REGISTRY.json`）
  - `src/data/clients/index.json`、`src/data/regions/index.json`、`src/data/sources/index.json`
- 若原始 9 份资料有更新，可运行 `node scripts/extract-source-databases.mjs` 重新提取并随后执行 `npm run data:validate`。

## 3. Apache 静态站上线清单（需人工确认授权后执行）
1. 完成真人编辑终审，运行 `npm run build:production` 与 `npm run release:check`。
2. 上传 `dist/` 目录全部产物（含隐藏文件 `.htaccess`、`robots.txt`、`sitemap-index.xml`、`pagefind/`）至 Apache 站点根目录。
3. 确认 Apache 开启 `mod_rewrite`、`mod_mime`、`mod_deflate`、`mod_expires`、`mod_headers` 与 `AllowOverride All`。
