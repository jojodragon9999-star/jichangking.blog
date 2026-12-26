---
title: "OpenWrt 软路由机场客户端指南：OpenClash、PassWall2、Nikki 与 HomeProxy"
h1: "OpenWrt 软路由代理插件指南（2027）：四大插件对比、固件依赖核查与回滚清单"
description: "详解 OpenWrt / ImmortalWrt 平台 OpenClash、PassWall2、Nikki 与 HomeProxy 四大插件定位、订阅前提、firewall4 兼容检查与配置备份。"
section: "clients"
slug: "openwrt"
contentGrade: "A"
topicLevel: "L2"
pillarId: "PILLAR-CLIENTS"
primaryKeyword: "OpenWrt软路由客户端"
secondaryKeywords:
  - "OpenClash教程"
  - "PassWall2"
  - "Nikki"
  - "HomeProxy"
primaryIntent: "指导拥有家庭软路由的用户安全核查并选择 OpenWrt 透明代理插件"
answerFirst: "在 OpenWrt 软路由部署全家透明代理前，第一铁律是确认您购买的机场开放标准第三方订阅链接（仅限专属客户端的品牌无法直接接入软路由）。四大主流插件分工明确：OpenClash 侧重完整 Mihomo/Clash 规则生态；PassWall2 侧重 LuCI 多核心（Xray/sing-box）与访问控制；Nikki 与 HomeProxy 分别面向现代 nftables/firewall4 环境下的 Mihomo 与 sing-box 生态。部署前务必核对固件版本、CPU 架构、剩余闪存空间并做好完整备份。"
updatedAt: "2026-12-25"
accentTheme: "indigo"
evidenceIds: ["EV-03"]
relatedLinks:
  - label: "28 款代理客户端官方仓库总表"
    href: "/clients/"
    desc: "核对 OpenClash / PassWall2 / Nikki / HomeProxy 真实 GitHub 地址"
  - label: "大流量套餐推荐（家庭多终端）"
    href: "/plans/traffic/"
    desc: "家庭软路由通常需要 300GB–1TB+ 月流量池"
faqs:
  - question: "为什么 OpenWrt 装好了插件却无法正常上网或连后台都进不去？"
    answer: "插件包、代理内核、CPU 架构、firewall3/firewall4 防火墙规则与 DNS 劫持设置彼此耦合，任何一项不匹配都会导致断网。切忌盲目执行未知一键脚本，应先备份原始配置并通过系统日志逐项定位。"
  - question: "PassWall2 和旧版 PassWall 是同一个安装包吗？"
    answer: "不是。两者为不同项目分支与包名，配置结构与核心支持存在差异，安装与迁移前须分别查阅官方文档。"
---

## 一、四大 OpenWrt 代理插件官方定位对比

| 插件名称 | 核心生态 | 官方仓库 | 核查重点 |
| --- | --- | --- | --- |
| **OpenClash** | Mihomo / Clash YAML | `github.com/vernesong/OpenClash` | 规则生态最全，注意内存与闪存占用及 DNS 设置 |
| **PassWall2** | Xray / sing-box 多核心 | `github.com/Openwrt-Passwall/openwrt-passwall2` | 精细分流与局域网设备访问控制 |
| **Nikki** | Mihomo（面向现代固件） | 见官方项目页 | 核查 nftables / firewall4 兼容性 |
| **HomeProxy** | sing-box（ImmortalWrt） | 见官方项目页 | 需核实具体固件版本与依赖要求 |

## 二、软路由部署前“四必查”原则

1. **查机场订阅开放性**：如选择 [可信云](/brands/trusted-cloud/) 等开放第三方订阅的品牌，确认 Clash YAML 或通用订阅正常拉取。
2. **查硬件算力与剩余空间**：避免在 16MB 闪存老旧硬路由上硬塞复杂规则集。
3. **查防火墙代际**：明确当前固件是 `iptables (fw3)` 还是 `nftables (fw4)`。
4. **先备份再操作**：在 LuCI「系统 → 备份与升级」下载完整配置备份包，保留断网物理直连恢复方案。
