export interface InjuryClaimInput {
    injurySeverity: 'minor' | 'moderate' | 'severe' | 'catastrophic';
    medicalCostRange: 'low' | 'medium' | 'high';
    lostWagesDuration: 'none' | 'weeks' | 'months' | 'permanent';
    faultClarity: 'clear' | 'disputed';
    stateLitigationClimate: 'conservative' | 'moderate' | 'plaintiff-friendly';
}

export interface InjuryClaimResult {
    claimValueLow: number;
    claimValueHigh: number;
    medicalComponent: number;
    lostWagesComponent: number;
    painSufferingLow: number;
    painSufferingHigh: number;
    avgClaimValue: number;
}

export function calculateInjuryClaim(input: InjuryClaimInput): InjuryClaimResult {
    // Medical cost bases
    const medicalCostBases: Record<string, { low: number; high: number }> = {
        low: { low: 2000, high: 10000 },
        medium: { low: 10000, high: 50000 },
        high: { low: 50000, high: 250000 }
    };

    // Injury severity multipliers for pain and suffering
    const severityMultipliers: Record<string, { low: number; high: number }> = {
        minor: { low: 1.0, high: 2.0 },
        moderate: { low: 2.0, high: 4.0 },
        severe: { low: 4.0, high: 7.0 },
        catastrophic: { low: 7.0, high: 10.0 }
    };

    // Lost wages calculation
    const lostWagesMultipliers: Record<string, { low: number; high: number }> = {
        none: { low: 0, high: 0 },
        weeks: { low: 2000, high: 8000 },
        months: { low: 10000, high: 50000 },
        permanent: { low: 100000, high: 500000 }
    };

    // Fault clarity impact
    const faultMultipliers: Record<string, number> = {
        clear: 1.0,
        disputed: 0.65
    };

    // State litigation climate
    const stateMultipliers: Record<string, number> = {
        'conservative': 0.75,
        'moderate': 1.0,
        'plaintiff-friendly': 1.40
    };

    const medicalBase = medicalCostBases[input.medicalCostRange];
    const severityMult = severityMultipliers[input.injurySeverity];
    const lostWages = lostWagesMultipliers[input.lostWagesDuration];
    const faultMult = faultMultipliers[input.faultClarity];
    const stateMult = stateMultipliers[input.stateLitigationClimate];

    // Medical component (average of range)
    const medicalComponent = Math.round((medicalBase.low + medicalBase.high) / 2);

    // Lost wages component
    const lostWagesComponent = Math.round((lostWages.low + lostWages.high) / 2 * stateMult);

    // Pain and suffering (multiplier of medical costs)
    const painSufferingLow = Math.round(medicalBase.low * severityMult.low * faultMult * stateMult);
    const painSufferingHigh = Math.round(medicalBase.high * severityMult.high * faultMult * stateMult);

    // Total claim value
    const claimValueLow = Math.round((medicalBase.low + lostWages.low + painSufferingLow) * faultMult);
    const claimValueHigh = Math.round((medicalBase.high + lostWages.high + painSufferingHigh) * faultMult);

    return {
        claimValueLow,
        claimValueHigh,
        medicalComponent,
        lostWagesComponent,
        painSufferingLow,
        painSufferingHigh,
        avgClaimValue: Math.round((claimValueLow + claimValueHigh) / 2)
    };
}
