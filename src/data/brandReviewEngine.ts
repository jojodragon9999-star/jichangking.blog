import type { BrandRecord, ConflictRecord, CouponRecord, PlanRecord } from '../types/data';
import { FEATURED_BRAND_ESSAYS } from './featuredBrandEssays';

export interface BrandReviewContent {
  metaDescription: string;
  answerFirst: string;
  introParagraphs: string[];
  operationParagraphs: string[];
  pricingParagraphs: string[];
  networkParagraphs: string[];
  clientParagraphs: string[];
  prosConsParagraphs: string[];
  audienceParagraphs: string[];
  buyingParagraphs: string[];
  comparisonParagraphs: string[];
  faqs: Array<{ question: string; answer: string }>;
}

function stableHash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function pick<T>(arr: T[], seed: number, salt = 0): T {
  return arr[(seed + salt) % arr.length];
}

export function buildBrandReviewSections(
  brand: BrandRecord,
  brandPlans: PlanRecord[],
  brandCoupons: CouponRecord[],
  brandConflicts: ConflictRecord[],
  peers: BrandRecord[]
): BrandReviewContent {
  const custom = FEATURED_BRAND_ESSAYS[brand.brandId];
  const monthly = [...brandPlans]
    .filter((p) => p.billingCycle === 'monthly' && p.price !== null)
    .sort((a, b) => (a.price ?? 999) - (b.price ?? 999));
  const annual = [...brandPlans]
    .filter((p) => (p.billingCycle === 'annual' || p.billingCycle === 'quarterly') && p.price !== null)
    .sort((a, b) => (a.price ?? 999) - (b.price ?? 999));
  const oneTime = [...brandPlans]
    .filter((p) => p.billingCycle === 'one_time' && p.price !== null)
    .sort((a, b) => (a.price ?? 999) - (b.price ?? 999));

  const cheapestMonthly = monthly[0];
  const topMonthly = monthly[monthly.length - 1];
  const bestValueMonthly = [...monthly]
    .filter((p) => p.nominalCnyPerGb !== null)
    .sort((a, b) => (a.nominalCnyPerGb ?? 99) - (b.nominalCnyPerGb ?? 99))[0];
  const cheapestAnnual = annual[0];
  const cheapestOneTime = oneTime[0];
  const seed = stableHash(brand.brandId);

  const metaDescription = `${brand.brandName}2027深度评测与完整资料核验：整理${brand.planCount}档套餐价格（${
    brand.minMonthlyPrice ? `月付¥${brand.minMonthlyPrice}起` : '价格待核实'
  }${brand.minAnnualPrice ? `、年付¥${brand.minAnnualPrice}起` : ''}）、${brand.routeType}、${
    brand.couponCode ? `优惠码${brand.couponCode}` : '优惠状态'
  }与同价位竞品对比。`;

  const answerFirst =
    custom?.answerFirst ??
    `${brand.brandName}在机场King 客观资料评价中得 ${brand.objectiveEvaluation.score}/90 分（${brand.objectiveEvaluation.grade}，商业权重 = 0），线路标注「${brand.routeType}」，共入库 ${brand.planCount} 档套餐${
      cheapestMonthly ? `（月付「${cheapestMonthly.planName}」¥${cheapestMonthly.price}/${cheapestMonthly.trafficRaw} 起）` : ''
    }${cheapestAnnual ? `，含长期档「${cheapestAnnual.planName}」¥${cheapestAnnual.price}` : ''}${
      cheapestOneTime ? `及一次性包「${cheapestOneTime.planName}」¥${cheapestOneTime.price}/${cheapestOneTime.trafficRaw}` : ''
    }。${
      brand.supportsThirdPartySub === false
        ? '核心约束：采用专属客户端，不提供第三方通用订阅 URL。'
        : `客户端说明为「${brand.clientSupport}」。`
    }`;

  if (custom) {
    return {
      metaDescription,
      answerFirst,
      ...custom.sections,
      faqs: custom.faqs,
    };
  }

  // Brand-unique quantitative metrics & peer comparisons (low boilerplate, high entity specificity)
  const planNamesList = brandPlans.map((p) => `${p.planName}(${p.price !== null ? `¥${p.price}` : p.priceRaw}/${p.trafficRaw})`).join('、');
  const primaryCoupon = brandCoupons[0];
  const discountRate = primaryCoupon?.discountRate ?? null;
  const discountedEntry =
    cheapestMonthly?.price && discountRate ? (cheapestMonthly.price * discountRate).toFixed(2) : null;

  const peerComparisons = peers.map((pb) => {
    const priceDiff =
      brand.minMonthlyPrice !== null && pb.minMonthlyPrice !== null
        ? brand.minMonthlyPrice - pb.minMonthlyPrice
        : null;
    const diffLabel =
      priceDiff === null
        ? '月付价差待核'
        : priceDiff === 0
        ? '月付起价持平'
        : priceDiff < 0
        ? `比 ${pb.brandName} 低 ¥${Math.abs(priceDiff).toFixed(2)}`
        : `比 ${pb.brandName} 高 ¥${priceDiff.toFixed(2)}`;
    return `${pb.brandName}（${pb.routeType}，${pb.objectiveEvaluation.grade}，${diffLabel}，${
      pb.bestMonthlyCnyPerGb ? `最优月单价 ¥${pb.bestMonthlyCnyPerGb.toFixed(3)}/GB` : '单价待核'
    }）`;
  });

  const isDedicated = /IEPL|IPLC/.test(brand.routeType);
  const introLead = pick(
    [
      `${brand.brandName}（检索别名：${brand.aliases.join(' / ')}）归类于机场King「${brand.routeType}」档案库，聚焦 ${brand.scenarios.slice(0, 4).join('、') || '基础跨境连接'} 使用场景。`,
      `作为独立建档条目，${brand.brandName}（又名 ${brand.aliases.join('、')}）主打 ${brand.routeType} 架构，当前完整收录 ${brand.planCount} 档价格规格。`,
      `在 34 家入库品牌中，${brand.brandName}（别名：${brand.aliases.join('、')}）以「${brand.routeType}」与 ${brand.objectiveEvaluation.grade}（${brand.objectiveEvaluation.score}/90）资料完整度形成自身定位。`,
    ],
    seed,
    1
  );

  const introParagraphs = [
    `${introLead} 本档案覆盖的完整档位序列为：${planNamesList}。`,
    `从产品矩阵结构观察，${brand.brandName} 提供 ${monthly.length} 档月付、${annual.length} 档年/季付以及 ${oneTime.length} 档一次性不限时包；${
      brand.advantages[0] ? `资料中最突出的卖点是「${brand.advantages[0]}」` : '主打常规周期订阅'
    }，而主要需注意的边界在于「${brand.limitations[0] || '缺少公开三网实测样本'}」。`,
  ];

  const operationParagraphs = [
    brand.foundedYear
      ? `${brand.brandName} 在《推广机场品牌清单 V2.2》中记录始于 ${brand.foundedYear} 年，支付支持 ${brand.paymentMethods}，退款说明为「${brand.refundPolicy}」。`
      : `${brand.brandName} 未公开确切开业年份（数据库保留 null），支付渠道记录为 ${brand.paymentMethods}，售后退款政策写为「${brand.refundPolicy}」。`,
    brand.refundPolicy.includes('不接受') || brand.refundPolicy.includes('不支持')
      ? `鉴于 ${brand.brandName} 明确标注不支持退款，建议以「${cheapestMonthly ? `${cheapestMonthly.planName} ¥${cheapestMonthly.price}` : '最低月付档'}」做首月小额试错，完整评估流程详见新手购前指南（/guides/beginner/）。`
      : `由于售后条款尚未公开细化扣费细则，下单 ${brand.brandName} 前请先在结账页确认条款，避免首次直接投入长期高额预付。`,
  ];

  const pricingParagraphs = [
    cheapestMonthly
      ? `${brand.brandName} 月付梯度从「${cheapestMonthly.planName}」（¥${cheapestMonthly.price} / ${cheapestMonthly.trafficRaw}${
          cheapestMonthly.nominalCnyPerGb ? `，约 ¥${cheapestMonthly.nominalCnyPerGb.toFixed(4)}/GB` : ''
        }）延伸至「${topMonthly?.planName}」（¥${topMonthly?.price} / ${topMonthly?.trafficRaw}）${
          bestValueMonthly && bestValueMonthly.planId !== cheapestMonthly.planId
            ? `；其中单 GB 边际成本最优的是「${bestValueMonthly.planName}」（¥${bestValueMonthly.nominalCnyPerGb?.toFixed(4)}/GB），相比入门档每 GB 节省约 ${(
                ((cheapestMonthly.nominalCnyPerGb ?? 0) - (bestValueMonthly.nominalCnyPerGb ?? 0)) /
                Math.max(0.0001, cheapestMonthly.nominalCnyPerGb ?? 1) *
                100
              ).toFixed(1)}%`
            : ''
        }。${
          discountedEntry && primaryCoupon?.code
            ? ` 若结账页成功核验 ${primaryCoupon.code}（${primaryCoupon.discountLabel}），入门月付参考折后约 ¥${discountedEntry}（以官网实付为准）。`
            : ''
        }`
      : `${brand.brandName} 月付档位价格当前存在待核实项，请以官网商店页实时报价为准。`,
    `${
      cheapestAnnual
        ? `长周期方面，「${cheapestAnnual.planName}」实付 ¥${cheapestAnnual.price}（折合月均 ¥${cheapestAnnual.monthlyEquivalentCny ?? '待算'}/月，${cheapestAnnual.trafficRaw}），适合已验证本地网络体验后的低频用户。`
        : `${brand.brandName} 当前未收录百元级年付小包。`
    } ${
      cheapestOneTime
        ? `备用流量池方面，一次性不限时档「${cheapestOneTime.planName}」售价 ¥${cheapestOneTime.price}（总计 ${cheapestOneTime.trafficRaw}，单 GB ¥${cheapestOneTime.nominalCnyPerGb?.toFixed(4)}），严格按总流量计价、不折算虚假月均成本。`
        : `目前资料未含永久不限时流量包，需要备用池可前往 /plans/lifetime/ 横向筛选。`
    }`,
  ];

  const networkParagraphs = [
    `${brand.brandName} 原始线路标注为「${brand.routeRaw}」，协议记载「${
      brand.protocols.length ? brand.protocols.join(' / ') : brand.protocolsRaw
    }」，标称速率「${brand.speedClaim}」，IP 属性「${brand.ipType}」。${
      isDedicated
        ? `尽管标注为 ${brand.routeType}，仍需区分官方峰值带宽与晚高峰个人实际吞吐（技术原理见 /network/iepl/）。`
        : `由于当前线路属于「${brand.routeType}」，晚高峰跨境抖动与出口质量建议通过月付档在本地电信/联通/移动宽带亲自核验。`
    }`,
    `地区覆盖记录为：${
      brand.regions.length ? `${brand.regions.join('、')}（共 ${brand.regions.length} 个主要地区标注）` : '原始截图未列出具体地区清单'
    }${brand.nodeScale ? `，节点规模标注 ${brand.nodeScale}` : ''}；流量倍率标注「${brand.trafficMultiplierLabel}」。${
      brand.trafficMultiplier === 1
        ? `若后台全节点严格执行 1x 计费，${cheapestMonthly?.traffic ? `入门档 ${cheapestMonthly.traffic}GB` : '套餐额度'}即等于实际可用上限，无隐性翻倍扣量。`
        : `未明确全部节点是否 1x 时，建议结合流量倍率计算器（/tools/）核查高倍率节点占比。`
    }`,
  ];

  const clientParagraphs = [
    `${brand.brandName} 客户端政策记载为「${brand.clientSupport}」，并发限制「${brand.deviceLimit}」。${
      brand.supportsThirdPartySub === false
        ? `因为 ${brand.brandName} 限定专属客户端登录，开箱体验省心，但无法导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由；重度规则分流用户请优先对比开放通用订阅的品牌。`
        : brand.supportsThirdPartySub === true
        ? `开放第三方订阅意味着可将 ${brand.brandName} 接入 Clash Verge Rev、Shadowrocket、v2rayN 等客户端（配置步骤见 /clients/），方便与备用机场组合分流。`
        : `购前建议向 ${brand.brandName} 官网确认目标套餐是否提供标准 Clash/Shadowrocket 订阅链接，避免设备生态不兼容。`
    }`,
  ];

  const prosConsParagraphs = [
    `围绕 ${brand.brandName} 自身特征归纳：优势侧集中在「${brand.advantages.join('；')}」；局限侧需留意「${brand.limitations.join('；')}」。${
      brandConflicts.length
        ? `本品牌已登记冲突项 ${brandConflicts.map((c) => `${c.conflictId}（${c.field}）`).join('、')}，已在页首红框列明差异版本。`
        : `现有入库资料内部未检出价格或优惠码冲突，但仍属 vendor_reported 口径（独立测速 NOT_RUN）。`
    }`,
  ];

  const audienceParagraphs = [
    `${brand.brandName} 最契合的需求画像是：${brand.suitableUsers.join('；')}。反之，若您属于「${brand.unsuitableUsers.join('；')}」，则建议在 /compare/ 比较器中筛选更匹配的替代方案。`,
  ];

  const buyingParagraphs = [
    primaryCoupon && primaryCoupon.code
      ? `${brand.brandName} 当前收录优惠码 <code>${primaryCoupon.code}</code>（${primaryCoupon.discountLabel}，适用：${primaryCoupon.applicablePlans}${
          primaryCoupon.excludedPlans.length ? `；排除：${primaryCoupon.excludedPlans.join('、')}` : ''
        }）。开户选档后请粘贴优惠码并点击验证按钮核对实付；完整防坑步骤见 /guides/coupons/。`
      : primaryCoupon?.status === 'CONFLICT'
      ? `${brand.brandName} 原始优惠码截图存在 OCR 字符冲突（已禁复制），请登录官网控制台公告确认最新有效码后再结算。`
      : `${brand.brandName} 当前无长期公开优惠码，注册后可直接关注后台节日活动，首次建议以最低月付档验证。`,
  ];

  const comparisonParagraphs = [
    `同价位最接近的 4 家参考品牌对比：${peerComparisons.join('；')}。若您希望同时拥有全节点 1x、6 档透明价目及 Clash/Shadowrocket 通用订阅，可点击对比本站第一商业主推可信云（/brands/trusted-cloud/），或前往 /compare/ 同屏核算。`,
  ];

  const faqs = [
    {
      question: `${brand.brandName}在机场King 的客观评级与核心特点是什么？`,
      answer: `${brand.brandName} 客观资料评级为 ${brand.objectiveEvaluation.grade}（${brand.objectiveEvaluation.score}/90，商业权重 = 0），线路标注 ${brand.routeType}，收录 ${brand.planCount} 档套餐，突出特点为「${brand.advantages[0] || brand.routeType}」。`,
    },
    {
      question: `${brand.brandName}最便宜和性价比最高的套餐分别是哪两档？`,
      answer: `${
        cheapestMonthly ? `月付起步为「${cheapestMonthly.planName}」（¥${cheapestMonthly.price}/${cheapestMonthly.trafficRaw}）` : '月付起价待核实'
      }${
        bestValueMonthly ? `，月付单 GB 成本最优为「${bestValueMonthly.planName}」（¥${bestValueMonthly.nominalCnyPerGb?.toFixed(4)}/GB）` : ''
      }${cheapestAnnual ? `；长期低预算可选年付「${cheapestAnnual.planName}」（¥${cheapestAnnual.price}）` : ''}。`,
    },
    {
      question: `${brand.brandName}的优惠码与排除条款有哪些？`,
      answer: primaryCoupon?.code
        ? `当前登记码为 ${primaryCoupon.code}（${primaryCoupon.discountLabel}），适用「${primaryCoupon.applicablePlans}」${
            primaryCoupon.excludedPlans.length ? `，不适用：${primaryCoupon.excludedPlans.join('、')}` : ''
          }。`
        : `${brand.brandName} 截至 ${brand.checkedAt} 暂无已核验公开优惠码${
            brand.couponStatus === 'CONFLICT' ? '（存在原始截图识别冲突，待核实）' : ''
          }。`,
    },
    {
      question: `${brand.brandName}能否导入 Clash Verge Rev 或 Shadowrocket？`,
      answer: `资料记载客户端为「${brand.clientSupport}」，并发限制「${brand.deviceLimit}」。${
        brand.supportsThirdPartySub === false
          ? '因采用专属客户端且未提供通用订阅链接，不支持直接导入第三方客户端。'
          : '建议购前向官网确认目标档位对应的订阅格式。'
      }`,
    },
  ];

  return {
    metaDescription,
    answerFirst,
    introParagraphs,
    operationParagraphs,
    pricingParagraphs,
    networkParagraphs,
    clientParagraphs,
    prosConsParagraphs,
    audienceParagraphs,
    buyingParagraphs,
    comparisonParagraphs,
    faqs,
  };
}
