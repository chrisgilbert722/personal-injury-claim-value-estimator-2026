import { InjuryClaimResult } from '../logic/injuryClaimCalculations';
interface Props { result: InjuryClaimResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (
        <div className="results-panel">
            <h2>Estimated Claim Value Range</h2>
            <div className="hero-number">{fmt(result.claimValueLow)} – {fmt(result.claimValueHigh)}</div>
            <div className="hero-label">Informational estimate only – not legal advice</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.medicalComponent)}</div><div className="stat-label">Medical (Avg)</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.lostWagesComponent)}</div><div className="stat-label">Lost Wages</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.painSufferingHigh)}</div><div className="stat-label">Pain/Suffering</div></div>
            </div>
        </div>
    );
}
