export interface NavItem {
  label: string;
  href: string;
  children?: Array<{ label: string; href: string; desc: string }>;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/find/',
    children: [
      { label: '2027 机场推荐总榜', href: '/find/best/', desc: '万字旗舰决策指南' },
      { label: '便宜与学生党机场', href: '/find/cheap/', desc: '低预算月付与年付筛选' },
      { label: '稳定办公机场', href: '/find/stable/', desc: '高可靠与多设备方案' },
      { label: 'IEPL 专线机场', href: '/find/iepl/', desc: '企业级以太网专线解析' },
      { label: 'IPLC 专线机场', href: '/find/iplc/', desc: '低延迟国际专线专题' },
      { label: '学生党专享指南', href: '/find/student/', desc: '年付百元内方案研究' },
      { label: '流媒体解锁机场', href: '/find/streaming/', desc: 'Netflix / Disney+ 核查' },
      { label: 'AI 工具办公机场', href: '/find/ai/', desc: 'ChatGPT / Claude / Gemini' },
    ],
  },
  {
    label: '机场排行榜',
    href: '/ranking/',
    children: [
      { label: '双轨综合排行榜', href: '/ranking/overall/', desc: '商业推荐与客观评价分离' },
      { label: '性价比排行榜', href: '/ranking/value/', desc: '按名义每 GB 成本排序' },
      { label: '低价入门榜', href: '/ranking/cheap/', desc: '月付 ¥25 以内真实档位' },
      { label: '专线高阶榜', href: '/ranking/premium/', desc: 'IEPL / IPLC 架构筛选' },
      { label: '大流量排行', href: '/ranking/traffic/', desc: '600GB–2TB 重度方案' },
      { label: '年付与不限时榜', href: '/ranking/annual/', desc: '年付小包与永久流量包' },
    ],
  },
  {
    label: '机场品牌库',
    href: '/brands/',
    children: [
      { label: '全部 34 家机场品牌', href: '/brands/', desc: '完整档案、筛选与检索' },
      { label: '可信云（第一商业主推）', href: '/brands/trusted-cloud/', desc: 'IEPL 全节点 1x 深度评测' },
      { label: '暮光加速深度评测', href: '/brands/muwang/', desc: 'BGP 智能调度与优惠核验' },
      { label: '微风网络深度评测', href: '/brands/weifeng/', desc: 'IEPL + VLESS 套餐研究' },
      { label: '飞猫云深度评测', href: '/brands/feimao/', desc: '专属客户端与多档流量' },
      { label: '大佬云深度评测', href: '/brands/dalaoyun/', desc: 'IEPL 1x 起步档与核验' },
    ],
  },
  {
    label: '套餐比较',
    href: '/compare/',
    children: [
      { label: '交互式套餐比较器', href: '/compare/', desc: '多品牌横向对比与计算' },
      { label: '套餐总览与价格研究', href: '/plans/', desc: '246 档真实套餐数据库' },
      { label: '月付套餐专题', href: '/plans/monthly/', desc: '低试错门槛月付分析' },
      { label: '年付套餐专题', href: '/plans/annual/', desc: '首付总价与折算月价' },
      { label: '大流量套餐专题', href: '/plans/traffic/', desc: '高用量与倍率核算' },
      { label: '一次性不限时包', href: '/plans/lifetime/', desc: '备用流量包成本模型' },
    ],
  },
  {
    label: '优惠活动',
    href: '/coupons/',
    children: [
      { label: '全站优惠码数据库', href: '/coupons/', desc: '一键复制与冲突核验' },
      { label: '可信云优惠码专区', href: '/coupons/trusted-cloud/', desc: 'kexin888 规则与冲突说明' },
      { label: '34 品牌折扣汇总', href: '/coupons/brands/', desc: '78折 / 8折 / 9折条件清单' },
    ],
  },
  {
    label: '机场指南',
    href: '/guides/',
    children: [
      { label: '新手机场入门指南', href: '/guides/beginner/', desc: '从选品到首次连接全流程' },
      { label: '机场选购方法论', href: '/guides/selection/', desc: '9 维透明评估框架' },
      { label: '优惠码使用与避坑', href: '/guides/coupons/', desc: '排除条款与历史码识别' },
      { label: '流量需求评估指南', href: '/guides/traffic/', desc: '按场景反推真实月用量' },
      { label: '流量倍率完全解析', href: '/guides/multiplier/', desc: 'x1 / x2 / x5 计费逻辑' },
      { label: '6 款消费决策工具箱', href: '/tools/', desc: '预算/比较/流量/性价比' },
    ],
  },
  {
    label: '客户端教程',
    href: '/clients/',
    children: [
      { label: '28 款客户端大全', href: '/clients/', desc: '6 大平台官方入口索引' },
      { label: 'Windows 客户端指南', href: '/clients/windows/', desc: 'Clash Verge Rev / v2rayN' },
      { label: 'macOS 客户端指南', href: '/clients/macos/', desc: 'Apple Silicon / Intel' },
      { label: 'Android 客户端指南', href: '/clients/android/', desc: 'v2rayNG / FlClash / CMFA' },
      { label: 'iOS 客户端指南', href: '/clients/ios/', desc: 'Shadowrocket / Stash / Surge' },
      { label: 'Clash Verge Rev 教程', href: '/clients/clash-verge/', desc: 'Mihomo 内核与 TUN 模式' },
      { label: 'Shadowrocket 教程', href: '/clients/shadowrocket/', desc: '小火箭分流与订阅管理' },
      { label: 'v2rayN / v2rayNG 教程', href: '/clients/v2rayn/', desc: 'Xray 与多核心切换' },
    ],
  },
  {
    label: '网络知识',
    href: '/network/',
    children: [
      { label: 'IEPL 专线原理', href: '/network/iepl/', desc: '以太网专线与路由机制' },
      { label: 'IPLC 专线解析', href: '/network/iplc/', desc: '国际专线与 IEPL 区别' },
      { label: 'BGP 多线智能调度', href: '/network/bgp/', desc: '三网优化与入口路由' },
      { label: '代理协议百科', href: '/network/protocols/', desc: 'VLESS / Trojan / Hysteria 2' },
      { label: '流量倍率技术原理', href: '/network/traffic-multiplier/', desc: '计费计量与结算规则' },
      { label: '网络延迟与抖动', href: '/network/latency/', desc: 'RTT、丢包与晚高峰观察' },
      { label: '原创数据研究体系', href: '/research/', desc: '9 项公开研究与口径说明' },
    ],
  },
  { label: '关于本站', href: '/about/' },
];

export const FOOTER_COLUMNS = [
  {
    title: '核心推荐与排行',
    links: [
      { label: '2027 机场推荐指南', href: '/find/best/' },
      { label: '双轨机场排行榜', href: '/ranking/overall/' },
      { label: '全部 34 家机场品牌', href: '/brands/' },
      { label: '可信云深度评测', href: '/brands/trusted-cloud/' },
      { label: '套餐横向比较器', href: '/compare/' },
      { label: '全站优惠码库', href: '/coupons/' },
    ],
  },
  {
    title: '客户端与网络技术',
    links: [
      { label: '28 款客户端大全', href: '/clients/' },
      { label: 'Clash Verge Rev 教程', href: '/clients/clash-verge/' },
      { label: 'Shadowrocket 指南', href: '/clients/shadowrocket/' },
      { label: 'IEPL vs IPLC 专线', href: '/network/iepl/' },
      { label: '代理协议深度百科', href: '/network/protocols/' },
      { label: '流量倍率与延迟分析', href: '/network/traffic-multiplier/' },
    ],
  },
  {
    title: '工具与扩展知识',
    links: [
      { label: '6 款消费决策工具箱', href: '/tools/' },
      { label: '原创数据研究体系', href: '/research/' },
      { label: 'AI 工具网络指南（45款）', href: '/ai/' },
      { label: 'AI 短剧工具图谱（40款）', href: '/ai/short-drama/' },
      { label: '免费网络与建站资源（48项）', href: '/resources/' },
      { label: '实用软件任务百科（50项）', href: '/software/' },
    ],
  },
  {
    title: '站点治理与透明披露',
    links: [
      { label: '关于机场King', href: '/about/' },
      { label: '评测与客观计分方法', href: '/guides/selection/' },
      { label: '隐私与商业披露政策', href: '/privacy/' },
      { label: '数据与内容更新日志', href: '/changelog/' },
      { label: 'HTML 网站地图', href: '/sitemap-html/' },
    ],
  },
];
