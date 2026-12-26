/**
 * Extract & normalize ALL 9 core source documents into structured JSON registries
 * for 机场King (jichangking.blog / Airport King).
 * Zero fabricated data: every field traces to a verified sourceId, with explicit conflicts & null for unknowns.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC_DIR = 'c:\\Users\\USER\\Desktop\\机场文件';

const FILES = {
  matrix: path.join(SRC_DIR, '通用全站内容矩阵生产系统_V3.1.txt'),
  brands: path.join(SRC_DIR, '推广机场品牌清单 SEOGEOAEO 全品牌增强版 V2.2.txt'),
  lead: path.join(SRC_DIR, '主推可信云品牌信息.txt'),
  clients: path.join(SRC_DIR, '通用机场代理客户端大全与SEO_GEO_AEO知识库_V2_0.txt'),
  charts: path.join(SRC_DIR, '机场品牌图表样式 (6).txt'),
  aiTools: path.join(SRC_DIR, '通用AI工具大全与SEO_GEO_AEO知识库_V1.0.txt'),
  freeRes: path.join(SRC_DIR, '通用免费资源分享大全与SEO_GEO_AEO知识库_V1.0.txt'),
  software: path.join(SRC_DIR, '通用软件工具与实用教程大全及SEO_GEO_AEO知识库_V1_0.txt'),
  shortDrama: path.join(SRC_DIR, '通用AI短剧与AI漫剧制作大全及SEO_GEO_AEO知识库_V1_0.txt'),
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeJson(relPath, data) {
  const full = path.join(ROOT, relPath);
  ensureDir(path.dirname(full));
  fs.writeFileSync(full, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

// 1. Source registry for all 9 documents
const sources = [
  {
    sourceId: 'SRC-01',
    title: '通用全站内容矩阵生产系统 V3.1',
    fileName: '通用全站内容矩阵生产系统_V3.1.txt',
    version: 'V3.1',
    date: '2026-12-22',
    category: 'architecture_spec',
    publicPermission: 'internal_spec',
    role: '全站内容矩阵、数据治理、SEO/GEO/AEO 生产总规范',
  },
  {
    sourceId: 'SRC-02',
    title: '推广机场品牌清单 SEO/GEO/AEO 全品牌增强版 V2.2',
    fileName: '推广机场品牌清单 SEOGEOAEO 全品牌增强版 V2.2.txt',
    version: 'V2.2',
    date: '2026-12-25',
    category: 'brand_catalog',
    publicPermission: 'authorized_structured_extract',
    role: '34 家机场品牌注册链接、套餐价格、线路、节点与优惠码主数据源',
  },
  {
    sourceId: 'SRC-03',
    title: '主推可信云品牌信息',
    fileName: '主推可信云品牌信息.txt',
    version: 'V1.0',
    date: '2026-12-25',
    category: 'lead_brand_dossier',
    publicPermission: 'authorized_structured_extract',
    role: '第一商业主推品牌可信云的补充介绍、历史价格(¥20)与优惠码冲突记录',
  },
  {
    sourceId: 'SRC-04',
    title: '通用机场代理客户端大全与 SEO/GEO/AEO 知识库 V2.0',
    fileName: '通用机场代理客户端大全与SEO_GEO_AEO知识库_V2_0.txt',
    version: 'V2.0',
    date: '2026-12-09',
    category: 'client_kb',
    publicPermission: 'authorized_structured_extract',
    role: '6 大平台、28 款第三方通用客户端官方入口与配置知识库',
  },
  {
    sourceId: 'SRC-05',
    title: '通用机场品牌视觉图表与网络数据可视化建设规范 V2.0',
    fileName: '机场品牌图表样式 (6).txt',
    version: 'V2.0',
    date: '2026-12-25',
    category: 'visualization_spec',
    publicPermission: 'internal_spec',
    role: '12 类专业网络数据图表与真实证据展示口径规范',
  },
  {
    sourceId: 'SRC-06',
    title: '通用AI工具大全与 SEO/GEO/AEO 知识库 V1.0',
    fileName: '通用AI工具大全与SEO_GEO_AEO知识库_V1.0.txt',
    version: 'V1.0',
    date: '2026-12-09',
    category: 'ai_tools_kb',
    publicPermission: 'authorized_selective_extract',
    role: '8 大分类 45 款 AI 工具研究档案（选择性融入 AI 场景专题）',
  },
  {
    sourceId: 'SRC-07',
    title: '通用免费资源分享大全与 SEO/GEO/AEO 知识库 V1.0',
    fileName: '通用免费资源分享大全与SEO_GEO_AEO知识库_V1.0.txt',
    version: 'V1.0',
    date: '2026-12-09',
    category: 'free_resources_kb',
    publicPermission: 'authorized_selective_extract',
    role: '8 大分类 48 项免费网络/SEO/开发/开源资源档案',
  },
  {
    sourceId: 'SRC-08',
    title: '通用软件工具与实用教程大全及 SEO/GEO/AEO 知识库 V1.0',
    fileName: '通用软件工具与实用教程大全及SEO_GEO_AEO知识库_V1_0.txt',
    version: 'V1.0',
    date: '2026-12-22',
    category: 'software_tutorials_kb',
    publicPermission: 'authorized_selective_extract',
    role: '10 大领域 50 项实用软件任务与故障诊断知识库',
  },
  {
    sourceId: 'SRC-09',
    title: '通用AI短剧与AI漫剧制作大全及 SEO/GEO/AEO 知识库 V1.0',
    fileName: '通用AI短剧与AI漫剧制作大全及SEO_GEO_AEO知识库_V1_0.txt',
    version: 'V1.0',
    date: '2026-12-11',
    category: 'ai_short_drama_kb',
    publicPermission: 'authorized_selective_extract',
    role: '6 大环节 40 款 AI 短剧/漫剧制作工具与版权成本治理知识库',
  },
];

// Check all 9 files exist and record exact byte size & line count
for (const s of sources) {
  const f = path.join(SRC_DIR, s.fileName);
  const stat = fs.statSync(f);
  const text = fs.readFileSync(f, 'utf8');
  s.bytes = stat.size;
  s.lines = text.split(/\r?\n/).length;
  s.auditStatus = 'READ_AND_INDEXED';
}

// 2. Canonical brand slug & commercial tier mapping for all 34 brands in V2.2
const BRAND_META = {
  '可信云': { brandId: 'trusted-cloud', slug: 'trusted-cloud', aliases: ['KexinCloud', 'Xinyun', '可信云机场'], commercialTier: 'lead', commercialRank: 1, accent: '#38BDF8', foundedYear: 2024 },
  '暮光加速': { brandId: 'muwang', slug: 'muwang', aliases: ['Twilight', '暮光机场'], commercialTier: 'featured', commercialRank: 2, accent: '#818CF8', foundedYear: null },
  '微风网络': { brandId: 'weifeng', slug: 'weifeng', aliases: ['BreezeNet', '微风机场'], commercialTier: 'featured', commercialRank: 3, accent: '#34D399', foundedYear: null },
  '飞猫云': { brandId: 'feimao', slug: 'feimao', aliases: ['FlyCat', '飞猫机场'], commercialTier: 'featured', commercialRank: 4, accent: '#F59E0B', foundedYear: null },
  '大佬云': { brandId: 'dalaoyun', slug: 'dalaoyun', aliases: ['Dalaoyun', '大佬机场'], commercialTier: 'featured', commercialRank: 5, accent: '#A78BFA', foundedYear: null },
  'Firefly': { brandId: 'firefly', slug: 'firefly', aliases: ['萤火虫机场', 'Firefly机场'], commercialTier: 'standard', commercialRank: null, accent: '#38BDF8', foundedYear: null },
  '无忧链接': { brandId: 'wuyou', slug: 'wuyou', aliases: ['WorryFree', '无忧机场'], commercialTier: 'standard', commercialRank: null, accent: '#60A5FA', foundedYear: null },
  '闪跃': { brandId: 'shanyue', slug: 'shanyue', aliases: ['FlashLeap', '闪跃机场'], commercialTier: 'standard', commercialRank: null, accent: '#22D3EE', foundedYear: null },
  '灵猫网络': { brandId: 'lingmao', slug: 'lingmao', aliases: ['灵猫', 'Civet'], commercialTier: 'standard', commercialRank: null, accent: '#818CF8', foundedYear: null },
  '跨界云': { brandId: 'kuajie', slug: 'kuajie', aliases: ['KuajieCloud'], commercialTier: 'standard', commercialRank: null, accent: '#6366F1', foundedYear: null },
  '唯兔云': { brandId: 'weitu', slug: 'weitu', aliases: ['唯免云(OCR误识)', 'V2Yun', 'Rabbit'], commercialTier: 'standard', commercialRank: null, accent: '#EC4899', foundedYear: null },
  'U1S1': { brandId: 'u1s1', slug: 'u1s1', aliases: ['U1S1机场'], commercialTier: 'standard', commercialRank: null, accent: '#14B8A6', foundedYear: 2025 },
  '光速云': { brandId: 'lightspeed', slug: 'lightspeed', aliases: ['LightSpeed', 'GSY'], commercialTier: 'standard', commercialRank: null, accent: '#0EA5E9', foundedYear: null },
  'Sogo云': { brandId: 'sogoyun', slug: 'sogoyun', aliases: ['SogoCloud', '搜狗云(别名)'], commercialTier: 'standard', commercialRank: null, accent: '#8B5CF6', foundedYear: null },
  '星岛梦': { brandId: 'xingdaomeng', slug: 'xingdaomeng', aliases: ['Xingdaomeng'], commercialTier: 'standard', commercialRank: null, accent: '#6366F1', foundedYear: null },
  '二猫云': { brandId: 'ermaoyun', slug: 'ermaoyun', aliases: ['2maoyun'], commercialTier: 'standard', commercialRank: null, accent: '#F97316', foundedYear: null },
  '一翻云': { brandId: 'yifanyun', slug: 'yifanyun', aliases: ['1FlyYun'], commercialTier: 'standard', commercialRank: null, accent: '#06B6D4', foundedYear: null },
  '全球云': { brandId: 'quanqiuyun', slug: 'quanqiuyun', aliases: ['GlobalCloud'], commercialTier: 'standard', commercialRank: null, accent: '#3B82F6', foundedYear: null },
  '隐形人': { brandId: 'yinxingren', slug: 'yinxingren', aliases: ['Invisible'], commercialTier: 'standard', commercialRank: null, accent: '#64748B', foundedYear: null },
  '快狸': { brandId: 'kuaili', slug: 'kuaili', aliases: ['KuailiCloud'], commercialTier: 'standard', commercialRank: null, accent: '#10B981', foundedYear: null },
  '榴莲云': { brandId: 'liulianyun', slug: 'liulianyun', aliases: ['DurianCloud'], commercialTier: 'standard', commercialRank: null, accent: '#EAB308', foundedYear: null },
  '闪电鼠': { brandId: 'shandianshu', slug: 'shandianshu', aliases: ['FlashMouse'], commercialTier: 'standard', commercialRank: null, accent: '#F59E0B', foundedYear: null },
  '环球梯': { brandId: 'huanqiuti', slug: 'huanqiuti', aliases: ['GlobalLadder'], commercialTier: 'standard', commercialRank: null, accent: '#2563EB', foundedYear: null },
  '神行': { brandId: 'shenxing', slug: 'shenxing', aliases: ['Shenxing'], commercialTier: 'standard', commercialRank: null, accent: '#0284C7', foundedYear: null },
  '云界线': { brandId: 'yunjiexian', slug: 'yunjiexian', aliases: ['CloudBorder'], commercialTier: 'standard', commercialRank: null, accent: '#7C3AED', foundedYear: null },
  '宇宙云': { brandId: 'yuzhouyun', slug: 'yuzhouyun', aliases: ['CosmosCloud', 'YuzhouCloud'], commercialTier: 'standard', commercialRank: null, accent: '#4F46E5', foundedYear: null },
  '飞V': { brandId: 'feiv', slug: 'feiv', aliases: ['FlyV'], commercialTier: 'standard', commercialRank: null, accent: '#0EA5E9', foundedYear: null },
  '梯子云': { brandId: 'tiziyun', slug: 'tiziyun', aliases: ['LadderCloud'], commercialTier: 'standard', commercialRank: null, accent: '#06B6D4', foundedYear: null },
  '灵动云': { brandId: 'lingdongyun', slug: 'lingdongyun', aliases: ['LingdongCloud'], commercialTier: 'standard', commercialRank: null, accent: '#14B8A6', foundedYear: null },
  '速界': { brandId: 'sujie', slug: 'sujie', aliases: ['SpeedWorld'], commercialTier: 'standard', commercialRank: null, accent: '#3B82F6', foundedYear: null },
  '光年梯': { brandId: 'guangnianti', slug: 'guangnianti', aliases: ['LightYearLadder'], commercialTier: 'standard', commercialRank: null, accent: '#6366F1', foundedYear: null },
  '浪网': { brandId: 'langwang', slug: 'langwang', aliases: ['WaveNet'], commercialTier: 'standard', commercialRank: null, accent: '#0284C7', foundedYear: null },
  '边缘节点': { brandId: 'bianyuan', slug: 'bianyuan', aliases: ['EdgeNode', 'Lonka'], commercialTier: 'standard', commercialRank: null, accent: '#8B5CF6', foundedYear: null },
  '极连云': { brandId: 'jilianyun', slug: 'jilianyun', aliases: ['JilianCloud'], commercialTier: 'standard', commercialRank: null, accent: '#2563EB', foundedYear: null },
};

// Parse V2.2 brand list into structured blocks
const rawBrandsText = fs.readFileSync(FILES.brands, 'utf8').replace(/\r\n/g, '\n');

// Split by registration link markers while preserving header line before each link
const lines = rawBrandsText.split('\n');
const brandIndices = [];
for (let i = 0; i < lines.length; i++) {
  if (/^注册链接：https?:\/\//.test(lines[i].trim())) {
    // Look 1-3 lines above for the brand title
    let titleLineIdx = i - 1;
    while (titleLineIdx >= 0 && lines[titleLineIdx].trim() === '') titleLineIdx--;
    brandIndices.push({ titleLineIdx, urlLineIdx: i });
  }
}

const parsedBrands = [];
const allPlans = [];
const allCoupons = [];
const dataConflicts = [];

function parsePriceNumber(str) {
  const m = str.match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : null;
}

function parseTrafficGb(str) {
  if (!str) return { traffic: null, unit: null, raw: str };
  const tb = str.match(/(\d+(?:\.\d+)?)\s*TB/i);
  if (tb) return { traffic: Math.round(Number(tb[1]) * 1000), unit: 'GB', raw: str };
  const gb = str.match(/(\d+(?:\.\d+)?)\s*G(?:B)?/i);
  if (gb) return { traffic: Number(gb[1]), unit: 'GB', raw: str };
  return { traffic: null, unit: null, raw: str };
}

function classifyBillingCycle(raw) {
  const t = raw || '';
  if (t.includes('一次性') || t.includes('永久')) return { billingCycle: 'one_time', label: '一次性不限时' };
  if (t.includes('年付') || t.includes('年')) return { billingCycle: 'annual', label: '年付' };
  if (t.includes('季付')) return { billingCycle: 'quarterly', label: '季付' };
  if (t.includes('定制') && t.includes('企业')) return { billingCycle: 'custom', label: '企业定制' };
  if (t.includes('月付')) return { billingCycle: 'monthly', label: '月付' };
  return { billingCycle: 'monthly', label: t || '月付' };
}

function classifyRouteCategory(routeStr) {
  if (!routeStr || routeStr.includes('未明确')) return '待核实';
  const s = routeStr.toUpperCase();
  const hasIEPL = s.includes('IEPL');
  const hasIPLC = s.includes('IPLC');
  const hasBGP = s.includes('BGP');
  const hasTransit = s.includes('中转') || s.includes('隧道');
  if (hasIEPL && hasIPLC) return 'IEPL/IPLC专线';
  if (hasIEPL && hasBGP) return 'BGP+IEPL专线';
  if (hasIEPL) return 'IEPL专线';
  if (hasIPLC) return 'IPLC专线';
  if (hasBGP) return 'BGP优化线路';
  if (hasTransit) return '中转优化线路';
  if (s.includes('专线')) return '专线网络';
  return '待核实';
}

function parseProtocols(protoStr) {
  if (!protoStr || protoStr.includes('未明确')) return [];
  const list = [];
  if (/VLESS-Reality/i.test(protoStr)) list.push('VLESS-Reality');
  else if (/VLESS/i.test(protoStr)) list.push('VLESS');
  if (/Trojan/i.test(protoStr)) list.push('Trojan');
  if (/Shadowsocks/i.test(protoStr)) list.push('Shadowsocks');
  if (/Hysteria\s*2/i.test(protoStr)) list.push('Hysteria 2');
  return list;
}

function parseRegions(regionText) {
  const known = ['香港', '台湾', '日本', '新加坡', '美国', '马来西亚', '韩国', '泰国', '德国', '法国', '英国', '土耳其', '欧洲', '东南亚', '亚太', '欧美'];
  const found = [];
  for (const r of known) {
    if (regionText.includes(r)) found.push(r);
  }
  return found;
}

function extractMultiplier(multStr) {
  if (!multStr) return { value: null, label: '待核实' };
  if (multStr.includes('x1') || multStr.includes('1倍') || multStr.includes('无倍率')) {
    return { value: 1, label: '全节点 1x 倍率（资料描述）' };
  }
  return { value: null, label: multStr.includes('未明确') ? '待核实' : multStr };
}

function extractClientMode(clientStr) {
  if (!clientStr || clientStr.includes('未明确')) return { mode: 'unknown', label: '待核实（资料未明确）', supportsThirdPartySub: null };
  if (clientStr.includes('不提供订阅链接') || clientStr.includes('不需要配置订阅') || clientStr.includes('专属客户端') || clientStr.includes('自带客户端') || clientStr.includes('自研客户端') || clientStr.includes('独家定制客户端')) {
    const noSub = clientStr.includes('不提供订阅链接') || clientStr.includes('不需要配置订阅');
    return {
      mode: noSub ? 'proprietary_only' : 'proprietary_client',
      label: clientStr,
      supportsThirdPartySub: noSub ? false : null,
    };
  }
  return { mode: 'hybrid', label: clientStr, supportsThirdPartySub: true };
}

for (let idx = 0; idx < brandIndices.length; idx++) {
  const start = brandIndices[idx].titleLineIdx;
  const end = idx + 1 < brandIndices.length ? brandIndices[idx + 1].titleLineIdx : lines.length;
  const blockLines = lines.slice(start, end);
  // Trim trailing database suggestion section on the last brand
  const cleanBlock = [];
  for (const l of blockLines) {
    if (l.startsWith('数据库字段建议')) break;
    cleanBlock.push(l);
  }
  const block = cleanBlock.join('\n');

  // Identify brand name
  let rawTitle = cleanBlock[0].replace(/^#\s*/, '').trim();
  let brandName = rawTitle.split(/\s+/)[0].trim();
  if (rawTitle.startsWith('可信云')) brandName = '可信云';
  if (rawTitle.startsWith('Sogo云')) brandName = 'Sogo云';
  if (rawTitle.startsWith('边缘节点')) brandName = '边缘节点';

  const meta = BRAND_META[brandName];
  if (!meta) {
    throw new Error(`Unmapped brand in V2.2: "${brandName}" (rawTitle="${rawTitle}")`);
  }

  const urlMatch = block.match(/注册链接：(https?:\/\/\S+)/);
  const affiliateUrl = urlMatch ? urlMatch[1].trim() : null;

  const getField = (label) => {
    const re = new RegExp(`(?:-\\s*${label}：|\\|\\s*${label}\\s*\\|)\\s*([^\\n|]+)`);
    const m = block.match(re);
    return m ? m[1].trim() : null;
  };

  let routeRaw = getField('线路类型');
  let protoRaw = getField('协议');
  let multRaw = getField('流量倍率') || getField('节点倍率');
  let speedRaw = getField('速度') || getField('最高线路速率');
  let ipRaw = getField('IP 类型') || getField('IP类型');
  let deviceRaw = getField('设备限制');
  let clientRaw = getField('客户端');
  let refundRaw = getField('退款政策');
  let paymentRaw = getField('支付方式');
  let nodeScaleRaw = getField('节点规模') || getField('节点数量');

  // Extract region section
  const regionSectionMatch = block.match(/四、节点地区\n([\s\S]*?)(?=\n五、|$)/);
  const regionText = regionSectionMatch ? regionSectionMatch[1].trim() : '';
  const regions = parseRegions(regionText);

  // Extract selling points
  const sellingMatch = block.match(/五、品牌核心卖点\n([\s\S]*?)(?=\n(?:六、|优惠信息：)|$)/);
  const sellingPoints = sellingMatch
    ? sellingMatch[1]
        .split('\n')
        .map((l) => l.replace(/^\d+\.\s*/, '').trim())
        .filter((l) => l.length > 0 && !l.startsWith('优惠信息'))
    : [];

  // Extract plans from TSV or Markdown table
  const planRows = [];
  const planSectionMatch = block.match(/(?:二、套餐价格|# 二、套餐价格及流量配置)\n([\s\S]*?)(?=\n(?:三、|# 三、)|$)/);
  if (planSectionMatch) {
    const pLines = planSectionMatch[1].split('\n').map((l) => l.trim()).filter(Boolean);
    for (const pl of pLines) {
      if (pl.startsWith('套餐') || pl.startsWith('| 套餐') || pl.startsWith('|---') || pl.startsWith('注：') || pl.startsWith('截图介绍')) continue;
      if (pl.includes('\t')) {
        const cols = pl.split('\t').map((c) => c.trim());
        if (cols.length >= 4) {
          planRows.push({ name: cols[0], priceRaw: cols[1], trafficRaw: cols[2], cycleRaw: cols[3] });
        }
      } else if (pl.startsWith('|') && pl.endsWith('|')) {
        const cols = pl.slice(1, -1).split('|').map((c) => c.trim());
        if (cols.length >= 4) {
          planRows.push({ name: cols[0], priceRaw: cols[1], trafficRaw: cols[2], cycleRaw: cols[3] });
        }
      }
    }
  }

  // Handle 大佬云 special case (starting plan in prose, no full table)
  if (meta.brandId === 'dalaoyun' && planRows.length === 0) {
    planRows.push({
      name: '起步档（资料介绍）',
      priceRaw: '约¥19.99',
      trafficRaw: '150GB/月',
      cycleRaw: '月付（其余档位待核实）',
    });
  }

  const brandPlans = [];
  planRows.forEach((pr, pIdx) => {
    const price = parsePriceNumber(pr.priceRaw);
    const { traffic, unit } = parseTrafficGb(pr.trafficRaw);
    const { billingCycle, label: billingLabel } = classifyBillingCycle(pr.cycleRaw);
    const needsVerification =
      pr.priceRaw.includes('疑似') ||
      pr.priceRaw.includes('起') ||
      pr.priceRaw.includes('约') ||
      pr.trafficRaw.includes('约') ||
      pr.trafficRaw.includes('待复核') ||
      pr.cycleRaw.includes('待复核') ||
      pr.cycleRaw.includes('待核实') ||
      pr.name.includes('识别不清');

    // Compute honest unit metrics strictly separating recurring vs one-time
    let monthlyEquivalentCny = null;
    let nominalCnyPerGb = null;
    if (price !== null && traffic !== null && traffic > 0) {
      if (billingCycle === 'monthly') {
        monthlyEquivalentCny = Number(price.toFixed(2));
        nominalCnyPerGb = Number((price / traffic).toFixed(4));
      } else if (billingCycle === 'annual') {
        monthlyEquivalentCny = Number((price / 12).toFixed(2));
        nominalCnyPerGb = Number((price / (traffic * 12)).toFixed(4));
      } else if (billingCycle === 'quarterly') {
        monthlyEquivalentCny = Number((price / 3).toFixed(2));
        nominalCnyPerGb = Number((price / (traffic * 3)).toFixed(4));
      } else if (billingCycle === 'one_time') {
        monthlyEquivalentCny = null; // Strictly NOT divided by months
        nominalCnyPerGb = Number((price / traffic).toFixed(4));
      }
    }

    const planId = `${meta.brandId}-plan-${String(pIdx + 1).padStart(2, '0')}`;
    const planObj = {
      planId,
      brandId: meta.brandId,
      brandName,
      planName: pr.name,
      price,
      priceRaw: pr.priceRaw,
      currency: 'CNY',
      billingCycle,
      billingLabel,
      traffic,
      trafficUnit: unit || 'GB',
      trafficRaw: pr.trafficRaw,
      trafficReset: billingCycle === 'one_time' ? '一次性不重置' : '按月重置（以官网周期为准）',
      validity: billingCycle === 'one_time' ? '一次性有效（用完为止）' : billingLabel,
      multiplier: extractMultiplier(multRaw).value,
      deviceLimit: deviceRaw || '待核实',
      monthlyEquivalentCny,
      nominalCnyPerGb,
      features: sellingPoints.slice(0, 4),
      couponEligibility: '以对应品牌优惠条款为准',
      needsVerification,
      source: 'SRC-02',
      checkedAt: '2026-12-25',
    };
    brandPlans.push(planObj);
    allPlans.push(planObj);
  });

  // Extract coupon info
  const couponLineMatch = block.match(/优惠信息：([^\n]+)/);
  let couponCode = null;
  let couponDiscountRate = null;
  let couponDiscountLabel = null;
  let couponConditions = null;
  let couponExcluded = [];
  let couponStatus = 'NONE';

  if (meta.brandId === 'trusted-cloud') {
    couponCode = 'kexin888';
    couponDiscountRate = null;
    couponDiscountLabel = '实时折扣以结账页核验为准（资料未写死固定折数）';
    couponConditions = '轻量不限时包不参与活动；另在《主推可信云品牌信息》中曾出现新人优惠码 xinyun888，存在新旧版本冲突，当前优先以 kexin888 核验';
    couponExcluded = ['轻量不限时包'];
    couponStatus = 'CONFLICT_CHECK';
    allCoupons.push({
      couponId: 'CPN-trusted-cloud-01',
      brandId: 'trusted-cloud',
      brandName: '可信云',
      code: 'kexin888',
      alternateCodes: ['xinyun888'],
      discountRate: null,
      discountLabel: '以官网结账页实时核验为准',
      applicablePlans: '周期套餐（年费小礼包/基础/标准/专业/旗舰，以结账页实时提示为准）',
      excludedPlans: ['轻量不限时包'],
      activityWindow: '资料提及元旦优惠活动，具体截止时间待核实',
      status: 'PENDING',
      conflictNote: '《主推可信云品牌信息》同时出现 kexin888（元旦优惠卷）与 xinyun888（新人优惠码）；主指令与清单 V2.2 统一标注 kexin888，均未标注固定折数，禁止虚构折数。',
      sourceId: 'SRC-02,SRC-03',
      checkedAt: '2026-12-25',
    });
    dataConflicts.push({
      conflictId: 'CONF-01',
      brandId: 'trusted-cloud',
      brandName: '可信云',
      field: '基础版价格',
      versionA: '¥20/月（《主推可信云品牌信息》价格表）',
      versionB: '¥25/月（《主推可信云品牌信息》介绍正文、《品牌清单 V2.2》及项目总指令）',
      resolution: '主表按最新清单 V2.2 展示 ¥25/月，同时显式标注 ¥20/¥25 版本冲突并提示结账页核对。',
    });
    dataConflicts.push({
      conflictId: 'CONF-02',
      brandId: 'trusted-cloud',
      brandName: '可信云',
      field: '优惠码版本与折扣比例',
      versionA: 'kexin888（元旦优惠卷，清单 V2.2 及总指令）',
      versionB: 'xinyun888（《主推可信云品牌信息》末尾新人优惠码）',
      resolution: '主展示 kexin888，conflictNote 保留 xinyun888，折扣率置 null 不虚构。',
    });
  } else if (meta.brandId === 'bianyuan') {
    couponCode = 'by668 / xk808';
    couponDiscountRate = 0.78;
    couponDiscountLabel = '78折（by668 限标准套餐）/ 8折（xk808 适用专享至极限及限时年付）';
    couponConditions = '不同套餐对应不同优惠码：极界·标准套餐使用 by668（78折）；专享/进阶/高级/极限及限时年付小包使用 xk808（8折）；限时体验月付小包暂无优惠';
    couponExcluded = ['限时体验月付小包'];
    couponStatus = 'VERIFIED_FROM_SOURCE';
    allCoupons.push({
      couponId: 'CPN-bianyuan-01',
      brandId: 'bianyuan',
      brandName: '边缘节点',
      code: 'by668',
      alternateCodes: [],
      discountRate: 0.78,
      discountLabel: '78折（截图资料标注）',
      applicablePlans: '极界·标准套餐（120GB/月）',
      excludedPlans: ['限时体验月付小包', '极界·专享及以上档位'],
      activityWindow: '截图资料未注明截止日期',
      status: 'ACTIVE_REPORTED',
      conflictNote: null,
      sourceId: 'SRC-02',
      checkedAt: '2026-12-25',
    });
    allCoupons.push({
      couponId: 'CPN-bianyuan-02',
      brandId: 'bianyuan',
      brandName: '边缘节点',
      code: 'xk808',
      alternateCodes: [],
      discountRate: 0.8,
      discountLabel: '8折（截图资料标注）',
      applicablePlans: '极界·专享/进阶/高级/极限套餐及限时年付小包',
      excludedPlans: ['限时体验月付小包', '极界·标准套餐'],
      activityWindow: '截图资料未注明截止日期',
      status: 'ACTIVE_REPORTED',
      conflictNote: null,
      sourceId: 'SRC-02',
      checkedAt: '2026-12-25',
    });
  } else if (couponLineMatch) {
    const rawC = couponLineMatch[1].trim();
    if (meta.brandId === 'sogoyun') {
      couponCode = null;
      couponDiscountRate = 0.9;
      couponDiscountLabel = '截图标注9折（优惠码字符待复核）';
      couponConditions = '截图优惠码字段存在两种显示，未核实前不展示猜测代码';
      couponStatus = 'CONFLICT';
      allCoupons.push({
        couponId: 'CPN-sogoyun-01',
        brandId: 'sogoyun',
        brandName: 'Sogo云',
        code: null,
        alternateCodes: [],
        discountRate: 0.9,
        discountLabel: '9折（优惠码字符识别冲突，待复核）',
        applicablePlans: '待核实',
        excludedPlans: [],
        activityWindow: '待核实',
        status: 'CONFLICT',
        conflictNote: '原始截图优惠码字段存在两种识别结果，严禁猜测，待人工进入官网核实后启用。',
        sourceId: 'SRC-02',
        checkedAt: '2026-12-25',
      });
      dataConflicts.push({
        conflictId: 'CONF-03',
        brandId: 'sogoyun',
        brandName: 'Sogo云',
        field: '优惠码字符串',
        versionA: '截图识别结果 A',
        versionB: '截图识别结果 B',
        resolution: '优惠码设为 null，状态标 CONFLICT，暂不提供一键复制。',
      });
    } else if (meta.brandId === 'lightspeed') {
      couponCode = 'AMM';
      couponDiscountRate = null;
      couponDiscountLabel = '待核实（仅记录 AMM 字样）';
      couponConditions = '原始资料仅出现 AMM 字样，具体折数、适用套餐与有效期均待核实';
      couponStatus = 'PENDING';
      allCoupons.push({
        couponId: 'CPN-lightspeed-01',
        brandId: 'lightspeed',
        brandName: '光速云',
        code: 'AMM',
        alternateCodes: [],
        discountRate: null,
        discountLabel: '待核实（原始资料仅出现 AMM）',
        applicablePlans: '待核实',
        excludedPlans: [],
        activityWindow: '待核实',
        status: 'PENDING',
        conflictNote: '无法确认 AMM 是否为完整有效优惠码及折数，已标待核实。',
        sourceId: 'SRC-02',
        checkedAt: '2026-12-25',
      });
    } else {
      const codeM = rawC.match(/优惠码\s*([A-Za-z0-9_-]+)/);
      const rateM = rawC.match(/(\d+(?:\.\d+)?)折/);
      couponCode = codeM ? codeM[1] : null;
      const rateVal = rateM ? Number(rateM[1]) : null;
      couponDiscountRate = rateVal ? (rateVal > 10 ? rateVal / 100 : rateVal / 10) : null;
      couponDiscountLabel = rateM ? `${rateM[1]}折（资料标注）` : '以结账页核验为准';
      couponConditions = rawC;
      const excl = [];
      if (rawC.includes('年付') && rawC.includes('不适用')) excl.push('年付特惠小包');
      if (rawC.includes('年包不适用')) excl.push('年付套餐');
      couponExcluded = excl;
      couponStatus = 'ACTIVE_REPORTED';
      if (couponCode) {
        let sharedNote = null;
        if (meta.brandId === 'shenxing' || meta.brandId === 'yunjiexian') {
          sharedNote = '神行与云界线在原始资料中均标注优惠码 yjx888，两家品牌已独立建档，使用时请按各自后台提示复核。';
        }
        allCoupons.push({
          couponId: `CPN-${meta.brandId}-01`,
          brandId: meta.brandId,
          brandName,
          code: couponCode,
          alternateCodes: [],
          discountRate: couponDiscountRate,
          discountLabel: couponDiscountLabel,
          applicablePlans: excl.length ? `常规周期套餐（排除：${excl.join('、')}）` : '以官网结账页适用范围为准',
          excludedPlans: excl,
          activityWindow: '截图资料未写明截止时间，建议结账前核对',
          status: 'ACTIVE_REPORTED',
          conflictNote: sharedNote,
          sourceId: 'SRC-02',
          checkedAt: '2026-12-25',
        });
      }
    }
  }

  // Extract additional brand details
  const routeCategory = classifyRouteCategory(routeRaw);
  const protocols = parseProtocols(protoRaw);
  const multiplierObj = extractMultiplier(multRaw);
  const clientInfo = extractClientMode(clientRaw);

  // Special enhancement for 可信云 from SRC-03 (主推可信云品牌信息)
  let protocolsFinal = protocols;
  let clientInfoFinal = clientInfo;
  if (meta.brandId === 'trusted-cloud') {
    protocolsFinal = ['VLESS'];
    clientInfoFinal = {
      mode: 'hybrid',
      label: '提供自研客户端，并支持 Clash、Shadowrocket 等第三方客户端订阅（来源：主推可信云品牌信息）',
      supportsThirdPartySub: true,
    };
    paymentRaw = '支付宝 / 微信 / USDT';
  }

  // Flag OCR price/traffic conflicts for dataConflicts
  if (meta.brandId === 'wuyou') {
    dataConflicts.push({
      conflictId: 'CONF-04',
      brandId: 'wuyou',
      brandName: '无忧链接',
      field: '中高流量月付档价格',
      versionA: '随心链接疑似 ¥61、忘忧链接疑似 ¥77',
      versionB: '截图识别不清晰',
      resolution: '两档已标记 needsVerification: true，待官网价格页人工复核。',
    });
  }
  if (meta.brandId === 'dalaoyun') {
    dataConflicts.push({
      conflictId: 'CONF-05',
      brandId: 'dalaoyun',
      brandName: '大佬云',
      field: '完整套餐价格表',
      versionA: '起步档约 ¥19.99/月（150GB/月）',
      versionB: '其余档位本轮截图未完整提供',
      resolution: '仅收录有依据的起步档，其余档位保持待核实，绝不虚构。',
    });
  }
  if (meta.brandId === 'shenxing') {
    dataConflicts.push({
      conflictId: 'CONF-06',
      brandId: 'shenxing',
      brandName: '神行 / 云界线',
      field: '跨品牌相同优惠码字符串',
      versionA: '神行：yjx888（8折）',
      versionB: '云界线：yjx888（8折）',
      resolution: '两家品牌分别独立建档并记录交叉提示，使用前以各自官网结账页为准。',
    });
  }

  // Compute lowest recurring monthly price and lowest annual price
  const monthlyPlans = brandPlans.filter((p) => p.billingCycle === 'monthly' && p.price !== null);
  const annualPlans = brandPlans.filter((p) => p.billingCycle === 'annual' && p.price !== null);
  const oneTimePlans = brandPlans.filter((p) => p.billingCycle === 'one_time' && p.price !== null);
  const minMonthlyPrice = monthlyPlans.length ? Math.min(...monthlyPlans.map((p) => p.price)) : null;
  const minAnnualPrice = annualPlans.length ? Math.min(...annualPlans.map((p) => p.price)) : null;
  const maxMonthlyTraffic = monthlyPlans.filter((p) => p.traffic).length ? Math.max(...monthlyPlans.filter((p) => p.traffic).map((p) => p.traffic)) : null;

  // Transparent Objective Data Evaluation Score (commissionWeight = 0)
  // Evaluates verifiable documentation completeness & structural product attributes ONLY (NO fake speedtest score!)
  const hasDedicatedLine = /IEPL|IPLC/.test(routeCategory);
  const hasPlans = brandPlans.length >= 4;
  const hasOneTime = oneTimePlans.length > 0;
  const hasAnnual = annualPlans.length > 0;
  const hasRegions = regions.length >= 4;
  const hasMultiplier1x = multiplierObj.value === 1;
  const hasUnlimitedDevice = /不限|多设备/.test(deviceRaw || '');
  const hasThirdPartyClient = clientInfoFinal.supportsThirdPartySub === true;
  const hasExplicitCoupon = couponCode !== null && couponStatus !== 'CONFLICT';
  const hasRefundDisclosure = Boolean(refundRaw && !refundRaw.includes('未明确'));
  const bestUnitCost = brandPlans
    .filter((p) => p.nominalCnyPerGb !== null && p.billingCycle === 'monthly')
    .reduce((min, p) => (min === null || p.nominalCnyPerGb < min ? p.nominalCnyPerGb : min), null);

  // Transparent 9-dimension rubric (8 verifiable dimensions max 90 pts + live speedtest dimension 10 pts currently NOT_RUN = 0)
  const dims = {
    valueScore: bestUnitCost !== null ? (bestUnitCost <= 0.14 ? 15 : bestUnitCost <= 0.18 ? 13 : bestUnitCost <= 0.22 ? 10 : 8) : 4, // max 15
    routeTransparency: hasDedicatedLine ? 14 : routeCategory !== '待核实' ? 9 : 4, // max 15
    trafficConfig: maxMonthlyTraffic && maxMonthlyTraffic >= 1000 ? 12 : maxMonthlyTraffic && maxMonthlyTraffic >= 300 ? 9 : 5, // max 12
    billingFlexibility: (monthlyPlans.length > 0 ? 4 : 0) + (hasAnnual ? 4 : 0) + (hasOneTime ? 4 : 0), // max 12
    clientCompatibility: hasThirdPartyClient ? 12 : clientInfoFinal.mode.startsWith('proprietary') ? 7 : 4, // max 12
    regionTransparency: regions.length >= 6 ? 10 : regions.length >= 4 ? 8 : regions.length >= 2 ? 5 : 2, // max 10
    operationInfo: (meta.foundedYear ? 4 : 1) + (hasRefundDisclosure ? 3 : 0) + (paymentRaw ? 2 : 0) + (protocolsFinal.length > 0 ? 2 : 0), // max 11 (capped 8)
    scenarioSupport: sellingPoints.length >= 5 ? 6 : 4, // max 6
    liveTestEvidence: 0, // Strictly NOT_RUN = 0 (never fabricated!)
  };
  dims.operationInfo = Math.min(8, dims.operationInfo);
  const objectiveTotal =
    dims.valueScore +
    dims.routeTransparency +
    dims.trafficConfig +
    dims.billingFlexibility +
    dims.clientCompatibility +
    dims.regionTransparency +
    dims.operationInfo +
    dims.scenarioSupport;

  // Transparent tier mapping (max possible without live tests is 90)
  let objectiveGrade = '待核实';
  if (brandPlans.length < 2) {
    objectiveGrade = '待核实';
  } else if (objectiveTotal >= 72) {
    objectiveGrade = 'S级';
  } else if (objectiveTotal >= 58) {
    objectiveGrade = 'A级';
  } else {
    objectiveGrade = 'B级';
  }

  // Scenarios
  const scenarios = [];
  if (hasDedicatedLine) scenarios.push('专线稳定');
  if (minAnnualPrice !== null && minAnnualPrice <= 99) scenarios.push('学生低预算');
  if (minMonthlyPrice !== null && minMonthlyPrice <= 20) scenarios.push('高性价比月付');
  if (hasOneTime) scenarios.push('备用不限时');
  if (block.includes('ChatGPT') || block.includes('Claude') || block.includes('Gemini')) scenarios.push('AI工具场景');
  if (block.includes('Netflix') || block.includes('Disney+')) scenarios.push('流媒体场景');
  if (hasUnlimitedDevice) scenarios.push('多设备家庭');
  if (maxMonthlyTraffic && maxMonthlyTraffic >= 1000) scenarios.push('大流量重度');

  // Advantages & limitations
  const advantages = sellingPoints.slice(0, 5);
  const limitations = [];
  if (clientInfoFinal.supportsThirdPartySub === false) {
    limitations.push('资料显示采用专属客户端且不提供通用订阅链接，无法直接导入 Clash / Shadowrocket / v2rayN 等第三方客户端');
  } else if (clientInfoFinal.supportsThirdPartySub === null) {
    limitations.push('第三方客户端（Clash / Shadowrocket）通用订阅支持情况尚待官网实测核验');
  }
  if (!protocolsFinal.length) limitations.push('原始资料未明确公开具体传输协议，建议购买前向客服核实');
  if (!hasRefundDisclosure) limitations.push('退款与售后细则尚未在公开资料中完整披露，建议优先选择月付体验');
  else if ((refundRaw || '').includes('不接受退款') || (refundRaw || '').includes('不支持退款')) {
    limitations.push(`资料明确标注：${refundRaw}，首次购买请先用最低档试水`);
  }
  if (!hasRegions) limitations.push('完整节点地区与具体节点数量尚未完整公示，需在后台列表复核');
  limitations.push('本站尚未在独立三网环境下完成晚高峰测速，所有速率与解锁能力均为品牌资料声明');

  const suitableUsers = [];
  if (minAnnualPrice && minAnnualPrice <= 99) suitableUsers.push('预算敏感、月流量在 45–60GB 左右的轻度或学生用户');
  if (hasDedicatedLine) suitableUsers.push('看重 IEPL/IPLC 专线架构、追求低延迟与晚高峰稳定潜力的办公/跨境用户');
  if (hasOneTime) suitableUsers.push('作为主机场之外的备用不限时流量池用户');
  if (clientInfoFinal.supportsThirdPartySub === false) suitableUsers.push('不愿手动折腾 Clash 规则、偏好下载专属 App 登录即用的新手');
  if (clientInfoFinal.supportsThirdPartySub === true) suitableUsers.push('同时需要自研客户端与 Clash / Shadowrocket 第三方灵活分流规则的用户');

  const unsuitableUsers = [];
  if (clientInfoFinal.supportsThirdPartySub === false) unsuitableUsers.push('必须在软路由（OpenWrt）、Clash Verge Rev 或 Shadowrocket 中导入订阅链接的高阶分流玩家');
  if (brandPlans.length < 2) unsuitableUsers.push('需要购买前对比全套价目表与续费细则的严谨比价型消费者（当前资料待补齐）');
  unsuitableUsers.push('依赖“100% 永久流媒体解锁”或“零门槛全额退款保证”的绝对化需求用户');

  parsedBrands.push({
    brandId: meta.brandId,
    brandName,
    aliases: meta.aliases,
    slug: meta.slug,
    logo: {
      type: 'monogram_svg',
      initials: brandName.slice(0, 2).toUpperCase(),
      accent: meta.accent,
      source: 'site_generated_emblem',
    },
    commercialTier: meta.commercialTier,
    commercialRank: meta.commercialRank,
    foundedYear: meta.foundedYear,
    description: `${brandName}收录于机场King品牌数据库，资料标注线路为「${routeCategory}」，${minMonthlyPrice ? `月付起步 ¥${minMonthlyPrice}` : '月付价格待核实'}${minAnnualPrice ? `，年付小包 ¥${minAnnualPrice}/年` : ''}，共整理 ${brandPlans.length} 档公开套餐资料。`,
    registrationUrl: affiliateUrl,
    affiliateUrl,
    couponCode,
    couponDiscountRate,
    couponDiscountLabel,
    couponConditions,
    couponExcluded,
    couponStatus,
    routeType: routeCategory,
    routeRaw: routeRaw || '待核实',
    protocols: protocolsFinal,
    protocolsRaw: protoRaw || '待核实',
    trafficMultiplier: multiplierObj.value,
    trafficMultiplierLabel: multiplierObj.label,
    speedClaim: speedRaw || '待核实',
    ipType: ipRaw || '待核实',
    regions,
    regionRaw: regionText || '待核实',
    nodeScale: nodeScaleRaw || (regionText.includes('60+') ? '60+节点（资料描述）' : regionText.includes('70+') ? '70+节点（资料描述）' : null),
    deviceLimit: deviceRaw || '待核实',
    clientSupport: clientInfoFinal.label,
    clientMode: clientInfoFinal.mode,
    supportsThirdPartySub: clientInfoFinal.supportsThirdPartySub,
    refundPolicy: refundRaw || '待核实',
    paymentMethods: paymentRaw || '待核实（常见支持支付宝/微信，以结账页为准）',
    minMonthlyPrice,
    minAnnualPrice,
    maxMonthlyTraffic,
    bestMonthlyCnyPerGb: bestUnitCost,
    hasOneTimePlan: hasOneTime,
    planCount: brandPlans.length,
    planIds: brandPlans.map((p) => p.planId),
    scenarios,
    advantages,
    limitations,
    suitableUsers,
    unsuitableUsers,
    objectiveEvaluation: {
      score: objectiveTotal,
      maxVerifiableScore: 90,
      grade: objectiveGrade,
      dimensions: dims,
      commissionWeight: 0,
      liveTestStatus: 'NOT_RUN',
      rubricVersion: 'AK-RUBRIC-2.0',
    },
    sourceIds: meta.brandId === 'trusted-cloud' ? ['SRC-02', 'SRC-03'] : ['SRC-02'],
    checkedAt: '2026-12-25',
    evidenceStatus: 'vendor_reported_only',
    testStatus: 'not_tested',
    lastUpdated: '2026-12-25',
  });
}

// Sort brands: commercial lead first, then featured, then remaining in V2.2 order
parsedBrands.sort((a, b) => {
  const rankA = a.commercialRank ?? 999;
  const rankB = b.commercialRank ?? 999;
  if (rankA !== rankB) return rankA - rankB;
  return 0;
});

// 3. Extract all 28 clients from SRC-04
const rawClients = fs.readFileSync(FILES.clients, 'utf8').replace(/\r\n/g, '\n');
const clientBlocks = rawClients.split(/={20,}\n04\.\d+｜/);
const clients = [];
for (let i = 1; i < clientBlocks.length; i++) {
  const blk = clientBlocks[i];
  const nameLine = blk.split('\n')[0].trim();
  const getC = (k) => {
    const m = blk.match(new RegExp(`${k}：([^\\n]+)`));
    return m ? m[1].trim() : null;
  };
  const clientId = getC('客户端ID');
  if (!clientId) continue;
  const aliasesStr = getC('名称/别名') || nameLine;
  const platformsStr = getC('平台范围') || '';
  const platforms = [];
  if (/Windows/i.test(platformsStr)) platforms.push('Windows');
  if (/macOS/i.test(platformsStr)) platforms.push('macOS');
  if (/Android/i.test(platformsStr)) platforms.push('Android');
  if (/iOS|iPadOS/i.test(platformsStr)) platforms.push('iOS/iPadOS');
  if (/Linux/i.test(platformsStr)) platforms.push('Linux');
  if (/OpenWrt/i.test(platformsStr)) platforms.push('OpenWrt');

  const qa1 = blk.match(/AEO问答一：([^\n]+)\n答：([^\n]+)/);
  const qa2 = blk.match(/AEO问答二：([^\n]+)\n答：([^\n]+)/);
  const qa3 = blk.match(/AEO问答三：([^\n]+)\n答：([^\n]+)/);

  clients.push({
    clientId,
    name: nameLine,
    aliases: aliasesStr.split('、').map((s) => s.trim()),
    platforms,
    platformRaw: platformsStr,
    officialUrl: getC('官方项目/产品入口'),
    checkedAt: '2026-12-09',
    facts: getC('功能事实与更新'),
    focus: getC('独立研究方向'),
    answerFirst: getC('Answer-First介绍'),
    faqs: [qa1, qa2, qa3].filter(Boolean).map((m) => ({ question: m[1].trim(), answer: m[2].trim() })),
    sourceId: 'SRC-04',
    evidenceStatus: 'source_checked_untested',
  });
}

// 4. Build regions index from brand data
const regionMap = new Map();
for (const b of parsedBrands) {
  for (const r of b.regions) {
    if (!regionMap.has(r)) regionMap.set(r, { region: r, brandCount: 0, brandIds: [] });
    const rec = regionMap.get(r);
    rec.brandCount += 1;
    rec.brandIds.push(b.brandId);
  }
}
const regionsIndex = Array.from(regionMap.values()).sort((a, b) => b.brandCount - a.brandCount);

// 5. Selectively extract summary catalogs from SRC-06 (AI Tools), SRC-07 (Free Resources), SRC-08 (Software Tasks), SRC-09 (Short Drama)
const rawAi = fs.readFileSync(FILES.aiTools, 'utf8').replace(/\r\n/g, '\n');
const aiItems = [];
for (const blk of rawAi.split(/=====\s*AI-\d+｜/).slice(1)) {
  const name = blk.split('=====')[0].trim();
  const cat = (blk.match(/分类：([^\n]+)/) || [])[1]?.trim() || '其他';
  const id = (blk.match(/实体ID：([^\n]+)/) || [])[1]?.trim() || '';
  const provider = (blk.match(/提供方：([^\n]+)/) || [])[1]?.trim() || '';
  const url = (blk.match(/入口：(https?:\/\/[^\s\n]+)/) || [])[1]?.trim() || null;
  const status = (blk.match(/状态：([^\n]+)/) || [])[1]?.trim() || '待核验';
  const desc = (blk.match(/Description：([^\n]+)/) || [])[1]?.trim() || '';
  if (id) aiItems.push({ id, name, category: cat, provider, officialUrl: url, status, summary: desc, sourceId: 'SRC-06' });
}

const rawFree = fs.readFileSync(FILES.freeRes, 'utf8').replace(/\r\n/g, '\n');
const freeItems = [];
for (const blk of rawFree.split(/###\s*FR-\d+｜/).slice(1)) {
  const name = blk.split('\n')[0].trim();
  const idM = blk.match(/资源ID：([^；\n]+)/);
  const provM = blk.match(/提供方：([^；\n]+)/);
  const catM = blk.match(/所属分类：([^；\n]+)/);
  const urlM = blk.match(/官方入口：(https?:\/\/[^\s\n]+)/);
  const typeM = blk.match(/免费类型：([^\n]+)/);
  const introM = blk.match(/Answer-First介绍：([^\n]+)/);
  const limitM = blk.match(/使用条件与限制：([^\n]+)/);
  if (idM) {
    freeItems.push({
      id: idM[1].trim(),
      name,
      provider: provM ? provM[1].trim() : '',
      category: catM ? catM[1].trim() : '',
      officialUrl: urlM ? urlM[1].trim() : null,
      freeType: typeM ? typeM[1].trim() : '',
      summary: introM ? introM[1].trim() : '',
      limitations: limitM ? limitM[1].trim() : '',
      sourceId: 'SRC-07',
    });
  }
}

const rawSw = fs.readFileSync(FILES.software, 'utf8').replace(/\r\n/g, '\n');
const swItems = [];
for (const blk of rawSw.split(/=====\s*SW-/).slice(1)) {
  const head = blk.split('=====')[0].trim();
  const [taskCode, toolName] = head.split('｜').map((s) => s.trim());
  const domainM = blk.match(/领域：([^｜\n]+)/);
  const h1M = blk.match(/H1：([^\n]+)/);
  const sumM = blk.match(/摘要：([^\n]+)/);
  if (taskCode && h1M) {
    swItems.push({
      taskId: `SW-${taskCode}`,
      toolName: toolName || '',
      domain: domainM ? domainM[1].trim() : '',
      question: h1M[1].trim(),
      directAnswer: sumM ? sumM[1].trim() : '',
      sourceId: 'SRC-08',
    });
  }
}

const rawSd = fs.readFileSync(FILES.shortDrama, 'utf8').replace(/\r\n/g, '\n');
const sdItems = [];
for (const blk of rawSd.split(/={20,}\nSD-\d+｜/).slice(1)) {
  const name = blk.split('\n')[0].trim();
  const idM = blk.match(/实体ID：([^\s（\n]+)/);
  const catM = blk.match(/分类：([^；\n]+)/);
  const typeM = blk.match(/产品类型：([^\n]+)/);
  const urlM = blk.match(/官方或候选入口：(https?:\/\/[^\s\n]+)/);
  const posM = blk.match(/核心定位：([^\n]+)/);
  if (idM) {
    sdItems.push({
      id: idM[1].trim(),
      name,
      category: catM ? catM[1].trim() : '',
      productType: typeM ? typeM[1].trim() : '',
      officialUrl: urlM ? urlM[1].trim() : null,
      summary: posM ? posM[1].trim() : '',
      sourceId: 'SRC-09',
    });
  }
}

// 6. Build dual rankings (Commercial vs Objective)
const commercialRanking = parsedBrands
  .filter((b) => b.commercialRank !== null)
  .sort((a, b) => a.commercialRank - b.commercialRank)
  .map((b) => ({
    rank: b.commercialRank,
    brandId: b.brandId,
    brandName: b.brandName,
    slug: b.slug,
    tier: b.commercialTier,
    disclosure: b.commercialRank === 1 ? '本站第一商业主推品牌（与客观资料评价榜分离）' : '本站重点商业合作品牌（与客观资料评价榜分离）',
  }));

const objectiveRanking = [...parsedBrands]
  .sort((a, b) => b.objectiveEvaluation.score - a.objectiveEvaluation.score || (a.minMonthlyPrice ?? 999) - (b.minMonthlyPrice ?? 999))
  .map((b, i) => ({
    rank: i + 1,
    brandId: b.brandId,
    brandName: b.brandName,
    slug: b.slug,
    score: b.objectiveEvaluation.score,
    maxVerifiableScore: 90,
    grade: b.objectiveEvaluation.grade,
    routeType: b.routeType,
    minMonthlyPrice: b.minMonthlyPrice,
    minAnnualPrice: b.minAnnualPrice,
    bestMonthlyCnyPerGb: b.bestMonthlyCnyPerGb,
    liveTestStatus: 'NOT_RUN',
  }));

// 7. Build Evidence Registry & Entity Graph
const evidence = [
  {
    evidenceId: 'EV-01',
    title: '推广机场品牌清单 V2.2 结构化摘录（34 家品牌）',
    sourceType: 'vendor_reported',
    sourceId: 'SRC-02',
    observedAt: '2026-12-25',
    verifiedStatus: 'extracted_with_conflicts_logged',
    scope: '涵盖 34 家机场品牌注册链接、套餐价格、流量、周期、线路与优惠码标注',
    limitations: '来源于品牌套餐页截图与文字资料整理，不含本站独立三网晚高峰实测',
  },
  {
    evidenceId: 'EV-02',
    title: '可信云主推品牌专题资料与冲突核验记录',
    sourceType: 'vendor_reported',
    sourceId: 'SRC-03',
    observedAt: '2026-12-25',
    verifiedStatus: 'conflict_flagged',
    scope: '记录可信云 2024 年运营资料、IEPL/VLESS/自研+第三方客户端说明，以及基础版 ¥20/¥25 与 kexin888/xinyun888 冲突',
    limitations: '折扣比例未明确标注，结账实付需以官网实时核验为准',
  },
  {
    evidenceId: 'EV-03',
    title: '通用机场代理客户端 V2.0 官方入口核验（28 款）',
    sourceType: 'official_docs_checked',
    sourceId: 'SRC-04',
    observedAt: '2026-12-09',
    verifiedStatus: 'url_checked_untested',
    scope: 'Windows/macOS/Android/iOS/Linux/OpenWrt 6 大平台 28 款代理软件项目页或应用商店入口',
    limitations: '核对项目页与商店入口，未逐一执行安装包签名校验或功能实测',
  },
  {
    evidenceId: 'EV-04',
    title: '跨品牌周期与一次性套餐单价复算数据集',
    sourceType: 'calculated_from_db',
    sourceId: 'SRC-02',
    observedAt: '2026-12-25',
    verifiedStatus: 'formula_verified',
    scope: '对 34 家品牌全部有效套餐按月付/年付/一次性严格分离计算名义每 GB 成本',
    limitations: '名义成本按标称总流量计算，未考虑未用完清零损耗及非 1x 节点倍率',
  },
  {
    evidenceId: 'EV-05',
    title: '三网晚高峰独立网络性能实测（占位追踪）',
    sourceType: 'independent_test',
    sourceId: 'INTERNAL-LAB',
    observedAt: null,
    verifiedStatus: 'NOT_RUN',
    scope: '电信/联通/移动晚高峰延迟、抖动、丢包率与多节点吞吐量研究',
    limitations: '当前尚未部署授权三网监测节点，严禁展示模拟测速曲线或虚构分数',
  },
];

// Write all databases to src/data/... AND root delivery registries
writeJson('src/data/brands/index.json', parsedBrands);
writeJson('src/data/plans/index.json', allPlans);
writeJson('src/data/coupons/index.json', allCoupons);
writeJson('src/data/regions/index.json', regionsIndex);
writeJson('src/data/clients/index.json', clients);
writeJson('src/data/sources/index.json', sources);
writeJson('src/data/conflicts.json', dataConflicts);
writeJson('src/data/evidence.json', evidence);
writeJson('src/data/rankings.json', {
  updatedAt: '2026-12-25',
  rubricVersion: 'AK-RUBRIC-2.0',
  commissionWeightInObjective: 0,
  liveSpeedtestStatus: 'NOT_RUN',
  commercialRanking,
  objectiveRanking,
});
writeJson('src/data/knowledge-extensions/index.json', {
  updatedAt: '2026-12-25',
  counts: {
    aiTools: aiItems.length,
    freeResources: freeItems.length,
    softwareTasks: swItems.length,
    shortDramaTools: sdItems.length,
  },
  aiTools: aiItems,
  freeResources: freeItems,
  softwareTasks: swItems,
  shortDramaTools: sdItems,
});

// Root registry files required by Section 20
writeJson('BRAND-REGISTRY.json', {
  site: 'jichangking.blog',
  brand: '机场King',
  updatedAt: '2026-12-25',
  totalBrands: parsedBrands.length,
  commercialLead: 'trusted-cloud',
  brands: parsedBrands,
});
writeJson('PLAN-REGISTRY.json', {
  site: 'jichangking.blog',
  brand: '机场King',
  updatedAt: '2026-12-25',
  totalPlans: allPlans.length,
  recurringCount: allPlans.filter((p) => p.billingCycle !== 'one_time').length,
  oneTimeCount: allPlans.filter((p) => p.billingCycle === 'one_time').length,
  plans: allPlans,
});
writeJson('COUPON-REGISTRY.json', {
  site: 'jichangking.blog',
  brand: '机场King',
  updatedAt: '2026-12-25',
  totalCoupons: allCoupons.length,
  coupons: allCoupons,
});
writeJson('EVIDENCE-REGISTRY.json', {
  site: 'jichangking.blog',
  updatedAt: '2026-12-25',
  evidence,
  conflicts: dataConflicts,
});

console.log('=== EXTRACTION COMPLETE ===');
console.log(`Sources: ${sources.length}`);
console.log(`Brands: ${parsedBrands.length}`);
console.log(`Plans: ${allPlans.length}`);
console.log(`Coupons: ${allCoupons.length}`);
console.log(`Clients: ${clients.length}`);
console.log(`Regions: ${regionsIndex.length}`);
console.log(`Conflicts logged: ${dataConflicts.length}`);
console.log(`Extensions: AI=${aiItems.length}, FreeRes=${freeItems.length}, Software=${swItems.length}, ShortDrama=${sdItems.length}`);
