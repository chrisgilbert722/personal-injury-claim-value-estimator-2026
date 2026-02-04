import { InjuryClaimInput } from '../logic/injuryClaimCalculations';
interface Props { inputs: InjuryClaimInput; setInputs: React.Dispatch<React.SetStateAction<InjuryClaimInput>>; }
export default function InputCard({ inputs, setInputs }: Props) {
    const update = <K extends keyof InjuryClaimInput>(key: K, value: InjuryClaimInput[K]) => setInputs(prev => ({ ...prev, [key]: value }));
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Injury Severity</label><select value={inputs.injurySeverity} onChange={e => update('injurySeverity', e.target.value as InjuryClaimInput['injurySeverity'])}><option value="minor">Minor</option><option value="moderate">Moderate</option><option value="severe">Severe</option><option value="catastrophic">Catastrophic</option></select></div>
                <div className="input-group"><label>Medical Cost Range</label><select value={inputs.medicalCostRange} onChange={e => update('medicalCostRange', e.target.value as InjuryClaimInput['medicalCostRange'])}><option value="low">Low ($2K-$10K)</option><option value="medium">Medium ($10K-$50K)</option><option value="high">High ($50K-$250K)</option></select></div>
                <div className="input-group"><label>Lost Wages Duration</label><select value={inputs.lostWagesDuration} onChange={e => update('lostWagesDuration', e.target.value as InjuryClaimInput['lostWagesDuration'])}><option value="none">None</option><option value="weeks">Weeks</option><option value="months">Months</option><option value="permanent">Permanent</option></select></div>
                <div className="input-group"><label>Fault Clarity</label><select value={inputs.faultClarity} onChange={e => update('faultClarity', e.target.value as InjuryClaimInput['faultClarity'])}><option value="clear">Clear Liability</option><option value="disputed">Disputed</option></select></div>
                <div className="input-group"><label>State Litigation Climate</label><select value={inputs.stateLitigationClimate} onChange={e => update('stateLitigationClimate', e.target.value as InjuryClaimInput['stateLitigationClimate'])}><option value="conservative">Conservative</option><option value="moderate">Moderate</option><option value="plaintiff-friendly">Plaintiff-Friendly</option></select></div>
            </div>
        </div>
    );
}
