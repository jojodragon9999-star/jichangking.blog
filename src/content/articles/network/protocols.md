---
title: "代理协议百科（2027）：VLESS、VLESS-Reality、Trojan、Shadowsocks 与 Hysteria 2"
h1: "主流机场代理协议完全对比：VLESS、Trojan、Shadowsocks 与 Hysteria 2 怎么选？"
description: "拆解五大主流代理传输协议的加密特点、TCP/UDP 底层差异、客户端内核要求，澄清“协议先进 ≠ 线路更快”的核心技术边界。"
section: "network"
slug: "protocols"
contentGrade: "S"
topicLevel: "L2"
pillarId: "PILLAR-NET-IEPL"
primaryKeyword: "机场代理协议"
secondaryKeywords:
  - "VLESS协议"
  - "Trojan协议"
  - "Hysteria 2"
  - "VLESS Reality"
primaryIntent: "理解主流代理协议的技术特点与客户端内核兼容性"
answerFirst: "VLESS（含 Reality）、Trojan、Shadowsocks 与 Hysteria 2 负责的是终端设备与代理节点之间的加密封装与传输效率，与底层物理线路（IEPL/IPLC/公网）属于不同层级。总体而言：VLESS 与 Trojan 基于 TCP/TLS，在企业内网、校园网与主流三网环境下兼容性最稳健；Hysteria 2 基于 UDP/QUIC，在丢包公网上抗丢包加速能力突出，但容易在移动宽带或校园网遭遇 UDP QoS 限速。选择协议前务必同步核对客户端与内核（Mihomo / Xray / sing-box）版本支持。"
updatedAt: "2026-12-25"
accentTheme: "indigo"
evidenceIds: ["EV-01", "EV-03"]
relatedLinks:
  - label: "28 款代理客户端与内核大全"
    href: "/clients/"
    desc: "核对不同客户端支持的内核与协议版本"
  - label: "IEPL / IPLC 专线架构解析"
    href: "/network/iepl/"
    desc: "理清物理专线与传输协议的分工边界"
faqs:
  - question: "支持 VLESS 或 Hysteria 2 的客户端是不是就一定能导入所有对应机场？"
    answer: "不一定。除了协议支持外，还必须同时核对：第一，机场是否开放第三方通用订阅链接；第二，订阅配置格式（Clash YAML / sing-box JSON / URI）与您当前客户端版本是否完全匹配。"
---

## 一、五大主流代理协议横向技术对比

| 协议名称 | 底层传输 | 技术特点与适用环境 | 常见兼容内核 |
| --- | --- | --- | --- |
| **VLESS / VLESS-Reality** | TCP / TLS（Reality 免自建证书） | 轻量化零冗余加密开销、握手快、生态普及度极高 | Xray、Mihomo、sing-box |
| **Trojan** | TCP / TLS 443 | 伪装标准 HTTPS 流量，在严格防火墙与校园网下稳健 | Mihomo、Xray、sing-box |
| **Shadowsocks (2022)** | TCP / UDP | 经典轻量协议，专线内网场景下极低 CPU 消耗 | 几乎全系客户端支持 |
| **Hysteria 2** | UDP / QUIC | 弱网与高丢包公网吞吐爆发力强，但怕运营商 UDP QoS | Mihomo、sing-box |
| **VMess（历史存量）** | TCP / WS / gRPC | 依赖精确系统时间同步，正逐步向 VLESS 过渡 | Xray、Mihomo、sing-box |

## 二、数据库内明确披露协议的代表品牌

- **VLESS 协议**：[可信云](/brands/trusted-cloud/)、[微风网络](/brands/weifeng/)、[Sogo云](/brands/sogoyun/)、[二猫云](/brands/ermaoyun/)、[神行](/brands/shenxing/)；
- **Trojan 协议**：[星岛梦](/brands/xingdaomeng/)、[唯兔云](/brands/weitu/)、[全球云](/brands/quanqiuyun/)（Trojan + Shadowsocks）；
- **多协议组合**：[一翻云](/brands/yifanyun/)（同时明确标注 Hysteria 2 + VLESS-Reality + Shadowsocks 三协议，适合需要多协议抗干扰切换的环境）。
