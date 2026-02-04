import { InjuryClaimResult, InjuryClaimInput } from '../logic/injuryClaimCalculations';
interface Props { result: InjuryClaimResult; inputs: InjuryClaimInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const severityLabels: Record<string, string> = { minor: 'Minor', moderate: 'Moderate', severe: 'Severe', catastrophic: 'Catastrophic' };
    const faultLabels: Record<string, string> = { clear: 'Clear Liability', disputed: 'Disputed' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Injury Severity</td><td style={{ textAlign: 'right' }}>{severityLabels[inputs.injurySeverity]}</td></tr>
                <tr><td>Fault Status</td><td style={{ textAlign: 'right' }}>{faultLabels[inputs.faultClarity]}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Medical Costs (Avg)</td><td style={{ textAlign: 'right' }}>{fmt(result.medicalComponent)}</td></tr>
                <tr><td>Lost Wages</td><td style={{ textAlign: 'right' }}>{fmt(result.lostWagesComponent)}</td></tr>
                <tr><td>Pain & Suffering Range</td><td style={{ textAlign: 'right' }}>{fmt(result.painSufferingLow)} – {fmt(result.painSufferingHigh)}</td></tr>
                <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Estimated Claim Range</td><td style={{ textAlign: 'right' }}>{fmt(result.claimValueLow)} – {fmt(result.claimValueHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
