export interface BrandLogo {
  type: 'monogram_svg';
  initials: string;
  accent: string;
  source: string;
}

export interface ObjectiveDimensions {
  valueScore: number;
  routeTransparency: number;
  trafficConfig: number;
  billingFlexibility: number;
  clientCompatibility: number;
  regionTransparency: number;
  operationInfo: number;
  scenarioSupport: number;
  liveTestEvidence: number;
}

export interface ObjectiveEvaluation {
  score: number;
  maxVerifiableScore: number;
  grade: 'S级' | 'A级' | 'B级' | '待核实';
  dimensions: ObjectiveDimensions;
  commissionWeight: number;
  liveTestStatus: 'NOT_RUN';
  rubricVersion: string;
}

export interface BrandRecord {
  brandId: string;
  brandName: string;
  aliases: string[];
  slug: string;
  logo: BrandLogo;
  commercialTier: 'lead' | 'featured' | 'standard';
  commercialRank: number | null;
  foundedYear: number | null;
  description: string;
  registrationUrl: string | null;
  affiliateUrl: string | null;
  couponCode: string | null;
  couponDiscountRate: number | null;
  couponDiscountLabel: string | null;
  couponConditions: string | null;
  couponExcluded: string[];
  couponStatus: string;
  routeType: string;
  routeRaw: string;
  protocols: string[];
  protocolsRaw: string;
  trafficMultiplier: number | null;
  trafficMultiplierLabel: string;
  speedClaim: string;
  ipType: string;
  regions: string[];
  regionRaw: string;
  nodeScale: string | null;
  deviceLimit: string;
  clientSupport: string;
  clientMode: string;
  supportsThirdPartySub: boolean | null;
  refundPolicy: string;
  paymentMethods: string;
  minMonthlyPrice: number | null;
  minAnnualPrice: number | null;
  maxMonthlyTraffic: number | null;
  bestMonthlyCnyPerGb: number | null;
  hasOneTimePlan: boolean;
  planCount: number;
  planIds: string[];
  scenarios: string[];
  advantages: string[];
  limitations: string[];
  suitableUsers: string[];
  unsuitableUsers: string[];
  objectiveEvaluation: ObjectiveEvaluation;
  sourceIds: string[];
  checkedAt: string;
  evidenceStatus: string;
  testStatus: string;
  lastUpdated: string;
}

export interface PlanRecord {
  planId: string;
  brandId: string;
  brandName: string;
  planName: string;
  price: number | null;
  priceRaw: string;
  currency: 'CNY';
  billingCycle: 'monthly' | 'annual' | 'quarterly' | 'one_time' | 'custom';
  billingLabel: string;
  traffic: number | null;
  trafficUnit: string;
  trafficRaw: string;
  trafficReset: string;
  validity: string;
  multiplier: number | null;
  deviceLimit: string;
  monthlyEquivalentCny: number | null;
  nominalCnyPerGb: number | null;
  features: string[];
  couponEligibility: string;
  needsVerification: boolean;
  source: string;
  checkedAt: string;
}

export interface CouponRecord {
  couponId: string;
  brandId: string;
  brandName: string;
  code: string | null;
  alternateCodes: string[];
  discountRate: number | null;
  discountLabel: string;
  applicablePlans: string;
  excludedPlans: string[];
  activityWindow: string;
  status: 'ACTIVE_REPORTED' | 'PENDING' | 'CONFLICT' | 'EXPIRED';
  conflictNote: string | null;
  sourceId: string;
  checkedAt: string;
}

export interface ClientRecord {
  clientId: string;
  name: string;
  aliases: string[];
  platforms: string[];
  platformRaw: string;
  officialUrl: string | null;
  checkedAt: string;
  facts: string | null;
  focus: string | null;
  answerFirst: string | null;
  faqs: Array<{ question: string; answer: string }>;
  sourceId: string;
  evidenceStatus: string;
}

export interface RegionRecord {
  region: string;
  brandCount: number;
  brandIds: string[];
}

export interface SourceRecord {
  sourceId: string;
  title: string;
  fileName: string;
  version: string;
  date: string;
  category: string;
  publicPermission: string;
  role: string;
  bytes: number;
  lines: number;
  auditStatus: string;
}

export interface ConflictRecord {
  conflictId: string;
  brandId: string;
  brandName: string;
  field: string;
  versionA: string;
  versionB: string;
  resolution: string;
}

export interface EvidenceRecord {
  evidenceId: string;
  title: string;
  sourceType: string;
  sourceId: string;
  observedAt: string | null;
  verifiedStatus: string;
  scope: string;
  limitations: string;
}
