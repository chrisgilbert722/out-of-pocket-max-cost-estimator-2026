export type CoverageType = 'individual' | 'family';
export type PlanLevel = 'bronze' | 'silver' | 'gold' | 'platinum';
export type UsageLevel = 'low' | 'moderate' | 'high';
export type MajorServices = 0 | 1 | 2;
export type StateCostTier = 'low' | 'average' | 'high';

export interface OOPInput {
    coverageType: CoverageType;
    planLevel: PlanLevel;
    annualDeductible: number;
    coinsuranceRate: number;
    oopMaximum: number;
    usageLevel: UsageLevel;
    majorServices: MajorServices;
    stateCostTier: StateCostTier;
}

export interface OOPResult {
    estimatedCostLow: number;
    estimatedCostHigh: number;
    deductiblePaid: number;
    coinsurancePaid: number;
    oopMaxReached: boolean;
    worstCaseSpend: number;
    totalMedicalCostsLow: number;
    totalMedicalCostsHigh: number;
    insurancePaysLow: number;
    insurancePaysHigh: number;
}

export const defaultValues: OOPInput = {
    coverageType: 'individual',
    planLevel: 'silver',
    annualDeductible: 2000,
    coinsuranceRate: 20,
    oopMaximum: 8000,
    usageLevel: 'moderate',
    majorServices: 1,
    stateCostTier: 'average'
};

// Base medical usage cost assumptions
const usageCosts: Record<UsageLevel, { low: number; high: number }> = {
    low: { low: 1500, high: 3000 },
    moderate: { low: 6000, high: 10000 },
    high: { low: 15000, high: 30000 }
};

// Major service cost additions
const majorServiceCost = 8000; // Per major service (surgery, hospitalization, etc.)

// Plan level adjustments
const planAdjustments: Record<PlanLevel, number> = {
    bronze: 0.15,
    silver: 0,
    gold: -0.10,
    platinum: -0.20
};

// State cost tier multipliers
const stateMultipliers: Record<StateCostTier, number> = {
    low: 0.85,
    average: 1.0,
    high: 1.25
};

// Coverage type multiplier for costs
const coverageMultipliers: Record<CoverageType, number> = {
    individual: 1.0,
    family: 2.2
};

function calculatePatientCost(
    totalMedicalCost: number,
    deductible: number,
    coinsuranceRate: number,
    oopMax: number
): { patientPays: number; deductiblePaid: number; coinsurancePaid: number; oopMaxReached: boolean } {
    let remaining = totalMedicalCost;
    let patientPays = 0;
    let deductiblePaid = 0;
    let coinsurancePaid = 0;

    // Step 1: Apply deductible
    if (remaining > 0) {
        deductiblePaid = Math.min(remaining, deductible);
        patientPays += deductiblePaid;
        remaining -= deductiblePaid;
    }

    // Step 2: Apply coinsurance to remaining
    if (remaining > 0) {
        coinsurancePaid = remaining * (coinsuranceRate / 100);
        patientPays += coinsurancePaid;
    }

    // Step 3: Cap at OOP max
    const oopMaxReached = patientPays >= oopMax;
    patientPays = Math.min(patientPays, oopMax);

    return {
        patientPays: Math.round(patientPays),
        deductiblePaid: Math.round(deductiblePaid),
        coinsurancePaid: Math.round(Math.min(coinsurancePaid, oopMax - deductiblePaid)),
        oopMaxReached
    };
}

export function calculateOOPCost(input: OOPInput): OOPResult {
    const {
        coverageType,
        planLevel,
        annualDeductible,
        coinsuranceRate,
        oopMaximum,
        usageLevel,
        majorServices,
        stateCostTier
    } = input;

    // Get base medical costs
    const baseCostsLow = usageCosts[usageLevel].low;
    const baseCostsHigh = usageCosts[usageLevel].high;

    // Add major service costs
    const majorServiceTotal = majorServices * majorServiceCost;

    // Apply coverage type multiplier
    const coverageMultiplier = coverageMultipliers[coverageType];

    // Apply state multiplier
    const stateMultiplier = stateMultipliers[stateCostTier];

    // Calculate total medical costs (what providers charge)
    const totalMedicalCostsLow = Math.round((baseCostsLow + majorServiceTotal) * coverageMultiplier * stateMultiplier);
    const totalMedicalCostsHigh = Math.round((baseCostsHigh + majorServiceTotal) * coverageMultiplier * stateMultiplier);

    // Adjust deductible and OOP max for family coverage
    const effectiveDeductible = coverageType === 'family' ? annualDeductible * 2 : annualDeductible;
    const effectiveOOPMax = coverageType === 'family' ? oopMaximum * 2 : oopMaximum;

    // Calculate patient costs for low and high scenarios
    const lowResult = calculatePatientCost(totalMedicalCostsLow, effectiveDeductible, coinsuranceRate, effectiveOOPMax);
    const highResult = calculatePatientCost(totalMedicalCostsHigh, effectiveDeductible, coinsuranceRate, effectiveOOPMax);

    // Apply plan level adjustment
    const planAdjustment = planAdjustments[planLevel];
    let estimatedCostLow = Math.round(lowResult.patientPays * (1 + planAdjustment));
    let estimatedCostHigh = Math.round(highResult.patientPays * (1 + planAdjustment));

    // Ensure we don't exceed OOP max even with adjustments
    estimatedCostLow = Math.min(estimatedCostLow, effectiveOOPMax);
    estimatedCostHigh = Math.min(estimatedCostHigh, effectiveOOPMax);

    // Calculate what insurance pays
    const insurancePaysLow = totalMedicalCostsLow - estimatedCostLow;
    const insurancePaysHigh = totalMedicalCostsHigh - estimatedCostHigh;

    return {
        estimatedCostLow,
        estimatedCostHigh,
        deductiblePaid: Math.min(highResult.deductiblePaid, effectiveDeductible),
        coinsurancePaid: highResult.coinsurancePaid,
        oopMaxReached: highResult.oopMaxReached,
        worstCaseSpend: effectiveOOPMax,
        totalMedicalCostsLow,
        totalMedicalCostsHigh,
        insurancePaysLow: Math.max(0, insurancePaysLow),
        insurancePaysHigh: Math.max(0, insurancePaysHigh)
    };
}
