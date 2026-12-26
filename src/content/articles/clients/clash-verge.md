---
title: "Clash Verge Rev 下载与使用教程（2027）：Mihomo 内核、分流规则与 TUN 模式"
h1: "Clash Verge Rev 完整配置指南：从官方安装、订阅导入到系统代理与 TUN 实战"
description: "详解 Clash Verge Rev 官方仓库（clash-verge-rev/clash-verge-rev）、Mihomo 内核原理、规则模式设置、系统代理与 TUN 区别及常见连接失败排查。"
section: "clients"
slug: "clash-verge"
contentGrade: "S"
topicLevel: "L2"
pillarId: "PILLAR-CLIENTS"
primaryKeyword: "Clash Verge Rev使用教程"
secondaryKeywords:
  - "Clash Verge Rev下载"
  - "Clash使用教程"
  - "Mihomo内核"
  - "Clash TUN模式"
primaryIntent: "手把手教会用户安装、导入订阅并正确配置 Clash Verge Rev"
answerFirst: "Clash Verge Rev 是目前 Windows、macOS 与 Linux 三大桌面平台最活跃的 Mihomo（原 Clash Meta）图形客户端之一，官方项目页为 github.com/clash-verge-rev/clash-verge-rev。核心使用原则是：仅配合提供 Clash YAML 通用订阅的机场使用（如可信云），日常保持「规则（Rule）」分流模式，浏览器上网开「系统代理」，需要接管命令行 Git/Docker/AI CLI 时再按需开启「TUN 模式」。"
updatedAt: "2026-12-25"
accentTheme: "glacier"
evidenceIds: ["EV-03"]
relatedLinks:
  - label: "Windows 代理客户端选型"
    href: "/clients/windows/"
    desc: "对比 Clash Verge Rev、v2rayN 与 FlClash"
  - label: "可信云深度评测（支持 Clash 订阅）"
    href: "/brands/trusted-cloud/"
    desc: "支持自研与 Clash/Shadowrocket 第三方通用订阅"
  - label: "AI 编程工具与终端代理配置"
    href: "/find/ai/"
    desc: "用 TUN 模式让 Cursor / Claude Code / Codex 稳定连网"
faqs:
  - question: "开启系统代理是不是就等于开启了 TUN 模式？"
    answer: "不是！系统代理仅通知操作系统和浏览器把 HTTP/SOCKS 流量交给本地代理端口，很多命令行工具与游戏客户端会忽略它；TUN 模式则是创建一块虚拟网卡在网络层接管全局流量，两者机制与所需系统权限完全不同。"
  - question: "Clash Verge Rev 能够使用所有机场套餐吗？"
    answer: "不能保证。首先要确认您购买的机场开放了第三方通用订阅链接（目前有十余家品牌仅限专属 App 登录，无法导入 Clash Verge Rev）；其次需核对机场下发的 YAML 格式与当前 Mihomo 内核版本兼容。"
---

## 一、理清三个高频概念：Clash、Mihomo 与 Clash Verge Rev

- **Clash（历史内核名称）**：最早普及 YAML 规则分流语法的开源核心项目，已停止维护；
- **Mihomo（现行核心）**：原 Clash.Meta 演进而来的现代活跃内核，支持 VLESS、Reality、Hysteria 2、Trojan 等新一代协议；
- **Clash Verge Rev（桌面图形界面）**：封装了 Mihomo 内核的跨平台桌面应用，负责界面交互、订阅更新、代理组切换与系统代理/TUN 开关。

## 二、标准五步配置流程

1. **核实官方仓库下载**：访问 `https://github.com/clash-verge-rev/clash-verge-rev` 的 Releases 页面，Windows 选 `x64-setup.exe`，macOS 区分 `aarch64.dmg`（M 芯片）与 `x64.dmg`（Intel）。
2. **导入机场 Clash 订阅**：在机场后台复制「Clash 订阅链接」→ 打开 Clash Verge Rev 左侧「订阅（Profiles）」→ 粘贴至顶部输入框点「导入」→ 单击新生成的配置卡片使其高亮激活。
3. **设置规则模式与策略组**：切到左侧「代理（Proxies）」，确认顶部选中 **「规则（Rule）」**；在各策略组（如“节点选择”“AI 平台”“流媒体”）中按地区选定合适节点，可点击延迟测试按钮核对连通性。
4. **开启系统代理或 TUN 模式**：切到「设置（Settings）」打开 **系统代理**。如果您的工作流包含终端 `git`、`npm`、`docker` 或 AI CLI 工具，可先安装服务模式（Service Mode）后再开启 **TUN 模式**。
5. **配置定期自动更新订阅与覆写备份**：在订阅卡片右键菜单设置合理的更新间隔（如 24 小时），切勿在公开网络分享包含您订阅 Token 的完整 YAML 文件。

## 三、常见故障排查三板斧

- **订阅导入报 403 / 超时**：检查是否被本地网络拦截官网订阅域名，尝试复制机场后台提供的备用订阅链接，或在设置中核对 User-Agent。
- **开启 TUN 模式后所有网页断网**：检查是否与电脑上其他 VPN、加速器或杀毒软件虚拟网卡产生路由冲突，先关闭其他代理程序并重启 Mihomo 内核。
- **日志导出求助规范**：按《软件工具知识库 SW-C2》规范，需要导出 Mihomo 日志排查问题时，务必先脱敏隐藏真实订阅域名、服务器 IP 与账户 Token。
