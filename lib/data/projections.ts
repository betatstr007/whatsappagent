// ============================================================
// ViralSpike — Revenue Projection Calculations
// ============================================================

import { Plan, planPricing } from './mock-data';

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export interface PlanMix {
  Starter: number;   // percentage (0-100)
  Growth: number;
  Pro: number;
  Enterprise: number;
}

export interface MonthlyProjection {
  month: number;
  label: string;
  clients: number;
  mrr: number;
  arr: number;
  cumRevenue: number;
  newClients: number;
  churnedClients: number;
  agents: number;
}

export interface GrowthScenario {
  name: string;
  description: string;
  monthlyGrowthRate: number;
  churnRate: number;
  startClients: number;
  startMrr: number;
  agentGrowthPerMonth: number;
  projections: MonthlyProjection[];
  summary: {
    month6Mrr: number;
    month12Mrr: number;
    month24Mrr: number;
    month6Clients: number;
    month12Clients: number;
    month24Clients: number;
    totalRevenue12m: number;
    totalRevenue24m: number;
    breakEvenMonth: number;
    totalAgents12m: number;
  };
}

export interface PunjabPenetrationResult {
  totalAddressableMarket: number;
  reachableBusinesses: number;
  projectedClients: number;
  projectedMrr: number;
  projectedArr: number;
  citiesCovered: number;
  marketSharePercent: number;
  agentsNeeded: number;
}

export interface AgentRevenueResult {
  agentId: string;
  conversions: number;
  avgPlanMrr: number;
  totalMrr: number;
  commissionRate: number;
  monthlyCommission: number;
  annualCommission: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Diamond';
  tierBonusPercent: number;
  totalEarnings: number;
}

// ─────────────────────────────────────────────
// Helper: Month label
// ─────────────────────────────────────────────

function getMonthLabel(monthOffset: number): string {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  return `${months[target.getMonth()]} ${target.getFullYear().toString().slice(2)}`;
}

// ─────────────────────────────────────────────
// calculateMRR
// ─────────────────────────────────────────────

/**
 * Calculate blended MRR given a client count and plan distribution mix.
 * planMix values should sum to 100.
 */
export function calculateMRR(clientCount: number, planMix: PlanMix): number {
  const totalPercent = planMix.Starter + planMix.Growth + planMix.Pro + planMix.Enterprise;
  if (totalPercent === 0 || clientCount === 0) return 0;

  const normalize = 100 / totalPercent;

  const starterClients = Math.round(clientCount * (planMix.Starter * normalize) / 100);
  const growthClients = Math.round(clientCount * (planMix.Growth * normalize) / 100);
  const proClients = Math.round(clientCount * (planMix.Pro * normalize) / 100);
  const enterpriseClients = clientCount - starterClients - growthClients - proClients;

  const mrr =
    starterClients * planPricing.Starter.monthly +
    growthClients * planPricing.Growth.monthly +
    proClients * planPricing.Pro.monthly +
    Math.max(0, enterpriseClients) * planPricing.Enterprise.monthly;

  return mrr;
}

/**
 * Calculate average MRR per user given a plan mix.
 */
export function calculateARPU(planMix: PlanMix): number {
  const totalPercent = planMix.Starter + planMix.Growth + planMix.Pro + planMix.Enterprise;
  if (totalPercent === 0) return 0;
  const normalize = 100 / totalPercent;

  return (
    (planMix.Starter * normalize / 100) * planPricing.Starter.monthly +
    (planMix.Growth * normalize / 100) * planPricing.Growth.monthly +
    (planMix.Pro * normalize / 100) * planPricing.Pro.monthly +
    (planMix.Enterprise * normalize / 100) * planPricing.Enterprise.monthly
  );
}

// ─────────────────────────────────────────────
// projectGrowth
// ─────────────────────────────────────────────

/**
 * Project monthly MRR and client growth over N months.
 * @param months          Number of months to project
 * @param startClients    Current active clients
 * @param growthRate      Monthly growth rate as decimal (e.g. 0.25 for 25%)
 * @param churnRate       Monthly churn rate as decimal (e.g. 0.02 for 2%)
 * @param planMix         Distribution of plans among clients
 * @param startAgents     Starting number of agents
 * @param agentGrowth     New agents added per month
 */
export function projectGrowth(
  months: number,
  startClients: number,
  growthRate: number,
  churnRate: number,
  planMix: PlanMix,
  startAgents: number = 10,
  agentGrowth: number = 2,
): MonthlyProjection[] {
  const projections: MonthlyProjection[] = [];
  let currentClients = startClients;
  let cumRevenue = 0;

  for (let m = 1; m <= months; m++) {
    const newClients = Math.round(currentClients * growthRate);
    const churnedClients = Math.max(0, Math.round(currentClients * churnRate));
    currentClients = currentClients + newClients - churnedClients;

    const mrr = calculateMRR(currentClients, planMix);
    cumRevenue += mrr;

    projections.push({
      month: m,
      label: getMonthLabel(m),
      clients: currentClients,
      mrr,
      arr: mrr * 12,
      cumRevenue,
      newClients,
      churnedClients,
      agents: startAgents + Math.floor(m * agentGrowth),
    });
  }

  return projections;
}

// ─────────────────────────────────────────────
// getPunjabPenetration
// ─────────────────────────────────────────────

/**
 * Calculate projected market penetration across Punjab cities.
 * @param agentCount         Number of active agents
 * @param citiesCovered      Number of cities currently active
 * @param conversionRate     Decimal fraction of reached businesses that convert (e.g. 0.002 = 0.2%)
 * @param avgPlanMrr         Average plan MRR (use calculateARPU for this)
 * @param reachPerAgent      Businesses each agent can reach per month
 */
export function getPunjabPenetration(
  agentCount: number,
  citiesCovered: number,
  conversionRate: number,
  avgPlanMrr: number,
  reachPerAgent: number = 200,
): PunjabPenetrationResult {
  // Punjab total addressable market: estimated 1.2M SMBs
  const totalAddressableMarket = 1_200_000;
  const reachableBusinesses = agentCount * reachPerAgent * citiesCovered;
  const projectedClients = Math.round(reachableBusinesses * conversionRate);
  const projectedMrr = projectedClients * avgPlanMrr;
  const projectedArr = projectedMrr * 12;
  const marketSharePercent = parseFloat(((projectedClients / totalAddressableMarket) * 100).toFixed(4));
  const agentsNeeded = Math.ceil(totalAddressableMarket * conversionRate / reachPerAgent);

  return {
    totalAddressableMarket,
    reachableBusinesses: Math.min(reachableBusinesses, totalAddressableMarket),
    projectedClients,
    projectedMrr,
    projectedArr,
    citiesCovered,
    marketSharePercent,
    agentsNeeded,
  };
}

// ─────────────────────────────────────────────
// getAgentRevenue
// ─────────────────────────────────────────────

/**
 * Calculate agent commission and earnings based on conversions and avg plan.
 * Commission tiers:
 *   Bronze  (1–5 clients):   15% of first month MRR
 *   Silver  (6–15 clients):  20% + 5% recurring for 3 months
 *   Gold    (16–30 clients): 25% + 10% recurring for 6 months
 *   Diamond (31+ clients):   30% + 15% recurring for 12 months
 */
export function getAgentRevenue(
  agentId: string,
  conversions: number,
  avgPlanMrr: number,
): AgentRevenueResult {
  let commissionRate: number;
  let tierBonusPercent: number;
  let tier: 'Bronze' | 'Silver' | 'Gold' | 'Diamond';
  let recurringMonths: number;

  if (conversions >= 31) {
    tier = 'Diamond';
    commissionRate = 0.30;
    tierBonusPercent = 15;
    recurringMonths = 12;
  } else if (conversions >= 16) {
    tier = 'Gold';
    commissionRate = 0.25;
    tierBonusPercent = 10;
    recurringMonths = 6;
  } else if (conversions >= 6) {
    tier = 'Silver';
    commissionRate = 0.20;
    tierBonusPercent = 5;
    recurringMonths = 3;
  } else {
    tier = 'Bronze';
    commissionRate = 0.15;
    tierBonusPercent = 0;
    recurringMonths = 0;
  }

  const totalMrr = conversions * avgPlanMrr;
  // First month commission on all active clients
  const monthlyCommission = Math.round(totalMrr * commissionRate);
  // Recurring bonus on top of base commission
  const recurringBonus = recurringMonths > 0
    ? Math.round(totalMrr * (tierBonusPercent / 100) * recurringMonths)
    : 0;
  const annualCommission = monthlyCommission * 12 + recurringBonus;
  const totalEarnings = annualCommission;

  return {
    agentId,
    conversions,
    avgPlanMrr,
    totalMrr,
    commissionRate,
    monthlyCommission,
    annualCommission,
    tier,
    tierBonusPercent,
    totalEarnings,
  };
}

// ─────────────────────────────────────────────
// buildScenario — helper
// ─────────────────────────────────────────────

function buildScenario(
  name: string,
  description: string,
  monthlyGrowthRate: number,
  churnRate: number,
  startClients: number,
  planMix: PlanMix,
  startAgents: number,
  agentGrowthPerMonth: number,
): GrowthScenario {
  const startMrr = calculateMRR(startClients, planMix);
  const projections = projectGrowth(
    24,
    startClients,
    monthlyGrowthRate,
    churnRate,
    planMix,
    startAgents,
    agentGrowthPerMonth,
  );

  const month6 = projections[5];
  const month12 = projections[11];
  const month24 = projections[23];

  const totalRevenue12m = projections.slice(0, 12).reduce((sum, p) => sum + p.mrr, 0);
  const totalRevenue24m = projections.reduce((sum, p) => sum + p.mrr, 0);

  // Estimate break-even at PKR 500,000 monthly expenses
  const monthlyExpenses = 500_000;
  const breakEvenMonth = projections.findIndex(p => p.mrr >= monthlyExpenses) + 1;

  return {
    name,
    description,
    monthlyGrowthRate,
    churnRate,
    startClients,
    startMrr,
    agentGrowthPerMonth,
    projections,
    summary: {
      month6Mrr: month6.mrr,
      month12Mrr: month12.mrr,
      month24Mrr: month24.mrr,
      month6Clients: month6.clients,
      month12Clients: month12.clients,
      month24Clients: month24.clients,
      totalRevenue12m,
      totalRevenue24m,
      breakEvenMonth: breakEvenMonth > 0 ? breakEvenMonth : 1,
      totalAgents12m: month12.agents,
    },
  };
}

// ─────────────────────────────────────────────
// Current plan mix (actual ViralSpike mix as of Jul 2026)
// ─────────────────────────────────────────────

export const currentPlanMix: PlanMix = {
  Starter: 25,   // 25% of clients on Starter
  Growth: 45,    // 45% on Growth
  Pro: 20,       // 20% on Pro
  Enterprise: 10, // 10% on Enterprise
};

// ─────────────────────────────────────────────
// SCENARIOS
// ─────────────────────────────────────────────

/**
 * Conservative Scenario: 15% monthly growth, 3% churn
 * Assumes slow agent recruitment, word-of-mouth only
 */
export const conservativeScenario: GrowthScenario = buildScenario(
  'Conservative',
  '15% monthly growth via organic word-of-mouth. Slow agent expansion, minimal paid marketing.',
  0.15,
  0.03,
  30,
  currentPlanMix,
  10,
  1,
);

/**
 * Moderate Scenario: 25% monthly growth, 2% churn
 * Realistic with active agent network of 20+ agents across Punjab
 */
export const moderateScenario: GrowthScenario = buildScenario(
  'Moderate',
  '25% monthly growth with structured agent network across major Punjab cities and referral programs.',
  0.25,
  0.02,
  30,
  currentPlanMix,
  10,
  3,
);

/**
 * Aggressive Scenario: 40% monthly growth, 1.5% churn
 * With paid ads, agent incentives, trade expo presence, and Punjab-wide coverage
 */
export const aggressiveScenario: GrowthScenario = buildScenario(
  'Aggressive',
  '40% monthly growth with heavy marketing, 50+ agents, trade expos, and city-by-city penetration strategy.',
  0.40,
  0.015,
  30,
  currentPlanMix,
  10,
  5,
);

// ─────────────────────────────────────────────
// All scenarios for easy mapping
// ─────────────────────────────────────────────

export const allScenarios: GrowthScenario[] = [
  conservativeScenario,
  moderateScenario,
  aggressiveScenario,
];

// ─────────────────────────────────────────────
// Punjab penetration snapshots
// ─────────────────────────────────────────────

const arpu = calculateARPU(currentPlanMix);

export const punjabPenetrationNow: PunjabPenetrationResult = getPunjabPenetration(10, 10, 0.002, arpu, 200);
export const punjabPenetration6m: PunjabPenetrationResult = getPunjabPenetration(25, 18, 0.003, arpu, 200);
export const punjabPenetration12m: PunjabPenetrationResult = getPunjabPenetration(50, 25, 0.004, arpu, 200);

// ─────────────────────────────────────────────
// Revenue milestones
// ─────────────────────────────────────────────

export interface RevenueMilestone {
  label: string;
  mrr: number;
  arr: number;
  description: string;
  estimatedMonth: Record<'conservative' | 'moderate' | 'aggressive', number | null>;
}

export const revenueMilestones: RevenueMilestone[] = [
  {
    label: '1M MRR',
    mrr: 1_000_000,
    arr: 12_000_000,
    description: 'First million PKR monthly recurring revenue — ~70 clients',
    estimatedMonth: {
      conservative: conservativeScenario.projections.findIndex(p => p.mrr >= 1_000_000) + 1 || null,
      moderate: moderateScenario.projections.findIndex(p => p.mrr >= 1_000_000) + 1 || null,
      aggressive: aggressiveScenario.projections.findIndex(p => p.mrr >= 1_000_000) + 1 || null,
    },
  },
  {
    label: '5M MRR',
    mrr: 5_000_000,
    arr: 60_000_000,
    description: 'Five million PKR monthly — ~347 clients, major Punjab presence',
    estimatedMonth: {
      conservative: conservativeScenario.projections.findIndex(p => p.mrr >= 5_000_000) + 1 || null,
      moderate: moderateScenario.projections.findIndex(p => p.mrr >= 5_000_000) + 1 || null,
      aggressive: aggressiveScenario.projections.findIndex(p => p.mrr >= 5_000_000) + 1 || null,
    },
  },
  {
    label: '10M MRR',
    mrr: 10_000_000,
    arr: 120_000_000,
    description: 'Ten million PKR monthly — market leader in Punjab B2B SaaS',
    estimatedMonth: {
      conservative: conservativeScenario.projections.findIndex(p => p.mrr >= 10_000_000) + 1 || null,
      moderate: moderateScenario.projections.findIndex(p => p.mrr >= 10_000_000) + 1 || null,
      aggressive: aggressiveScenario.projections.findIndex(p => p.mrr >= 10_000_000) + 1 || null,
    },
  },
];
