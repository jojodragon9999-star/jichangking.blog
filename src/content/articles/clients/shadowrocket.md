---
title: "Shadowrocket（小火箭）使用教程（2027）：官方核对、订阅导入与规则分流"
h1: "Shadowrocket（小火箭）完整配置指南：从官方下载核验到智能分流设置"
description: "详述 iOS Shadowrocket（App Store ID: 932747118）官方入口核对、通用订阅导入、全局路由配置模式、自动更新订阅与防锁机安全边界。"
section: "clients"
slug: "shadowrocket"
contentGrade: "S"
topicLevel: "L2"
pillarId: "PILLAR-CLIENTS"
primaryKeyword: "Shadowrocket教程"
secondaryKeywords:
  - "小火箭使用教程"
  - "Shadowrocket下载"
  - "小火箭分流配置"
primaryIntent: "指导 iOS 用户安全获取并正确配置 Shadowrocket 代理客户端"
answerFirst: "Shadowrocket（俗称小火箭）是 iOS/iPadOS 平台普及度最高的通用网络配置工具，官方美区 App Store 入口为 id932747118（软件本身不含任何节点服务，须另配支持通用订阅的机场，如可信云）。配置核心只有三步：粘贴机场通用订阅 URL 导入节点 → 将「全局路由」设为「配置（Config）」实现国内外智能分流 → 打开顶部连接开关并授予系统 VPN 权限。严禁在 iCloud 登录共享 Apple ID！"
updatedAt: "2026-12-25"
accentTheme: "violet"
evidenceIds: ["EV-03"]
relatedLinks:
  - label: "iOS 苹果客户端大全与对比"
    href: "/clients/ios/"
    desc: "横向对比 Shadowrocket、Stash、Quantumult X 与 Surge 5"
  - label: "可信云深度评测（支持小火箭订阅）"
    href: "/brands/trusted-cloud/"
    desc: "明确支持 Clash 与 Shadowrocket 第三方通用订阅"
faqs:
  - question: "Shadowrocket 全局路由里的「配置」「代理」「直连」「场景」怎么选？"
    answer: "日常使用一律选「配置（Config）」，让国内应用直连、海外应用走代理；「代理（Proxy）」等于全局转发，会拖慢国内软件并白耗流量；「直连（Direct）」仅用于临时测试；「场景（Scene）」适合按不同 Wi-Fi/蜂窝网络自动切换策略。"
  - question: "为什么小火箭更新订阅失败或节点全部显示超时？"
    answer: "先确认订阅是否过期或流量耗尽；其次到「设置 → 订阅」关闭或核对代理更新选项，或尝试从机场后台复制备用订阅链接重新添加。"
---

## 一、下载前安全核对（防山寨与防锁机）

- **核对真实商店 ID**：仅认准 `https://apps.apple.com/us/app/shadowrocket/id932747118`，商店中存在大量名称高度雷同的山寨订阅软件，切勿误付高额周订阅费。
- **软件与机场服务边界**：购买 Shadowrocket 是一次性向开发者支付软件费，不含任何代理流量；购买机场套餐前也请务必确认该品牌提供通用订阅链接（不提供订阅的专属客户端品牌无法导入小火箭）。

## 二、四步标准配置教程

1. **导入订阅链接**：打开 Shadowrocket → 点击右上角 `+` → 「类型」选择 **Subscribe（订阅）** → 在 URL 栏粘贴机场后台复制的通用订阅链接 → 备注栏填写品牌名（如“可信云”）→ 点击右上角「完成」。
2. **开启自动更新订阅**：进入底部「设置 → 订阅」，开启「打开时更新」与「自动后台更新」，保持节点与机场同步。
3. **设置智能分流（核心）**：回到首页，点击「全局路由」，选择 **「配置（Config）」**。若需进阶分流规则，可在底部「配置」栏核对默认规则或使用可靠来源的远程规则配置。
4. **测速选节点并连网**：点击首页「连通性测试」，勾选延迟较低且可用的香港、日本或新加坡节点，打开顶部蓝色开关并按 iOS 系统提示输入锁屏密码允许添加 VPN 配置。

## 三、常见问题排查

- **使用 ChatGPT / Claude 时提示地区不支持**：在节点列表切换到日本、新加坡、台湾或美国节点（避开香港落地），并在分流规则中确保对应 AI 域名走代理。
- **蜂窝数据与 Wi-Fi 切换时短暂停顿**：进入「设置 → 按需连接」按需调整重连策略，同时关闭手机里其他冲突的 VPN 工具。
