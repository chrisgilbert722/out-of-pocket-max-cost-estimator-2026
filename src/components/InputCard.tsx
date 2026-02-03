import { OOPInput, CoverageType, PlanLevel, UsageLevel, MajorServices, StateCostTier } from '../logic/oopCalculations';

interface InputCardProps {
    inputs: OOPInput;
    onInputChange: <K extends keyof OOPInput>(name: K, value: OOPInput[K]) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-group">
                <label htmlFor="coverageType">Coverage Type</label>
                <select
                    id="coverageType"
                    value={inputs.coverageType}
                    onChange={(e) => onInputChange('coverageType', e.target.value as CoverageType)}
                >
                    <option value="individual">Individual</option>
                    <option value="family">Family</option>
                </select>
                <div className="input-hint">Individual or family coverage</div>
            </div>
            <div className="input-group">
                <label htmlFor="planLevel">Plan Level</label>
                <select
                    id="planLevel"
                    value={inputs.planLevel}
                    onChange={(e) => onInputChange('planLevel', e.target.value as PlanLevel)}
                >
                    <option value="bronze">Bronze (high deductible, low premium)</option>
                    <option value="silver">Silver (moderate deductible and premium)</option>
                    <option value="gold">Gold (low deductible, higher premium)</option>
                    <option value="platinum">Platinum (lowest deductible, highest premium)</option>
                </select>
                <div className="input-hint">Metal tier affects cost structure</div>
            </div>
            <div className="input-group">
                <label htmlFor="annualDeductible">Annual Deductible ($)</label>
                <input
                    type="number"
                    id="annualDeductible"
                    value={inputs.annualDeductible || ''}
                    onChange={(e) => onInputChange('annualDeductible', parseFloat(e.target.value) || 0)}
                    placeholder="2000"
                />
                <div className="input-hint">Amount you pay before insurance kicks in</div>
            </div>
            <div className="input-group">
                <label htmlFor="coinsuranceRate">Coinsurance Rate (%)</label>
                <input
                    type="number"
                    id="coinsuranceRate"
                    value={inputs.coinsuranceRate || ''}
                    onChange={(e) => onInputChange('coinsuranceRate', parseFloat(e.target.value) || 0)}
                    placeholder="20"
                    min="0"
                    max="100"
                />
                <div className="input-hint">Your share of costs after deductible (e.g., 20%)</div>
            </div>
            <div className="input-group">
                <label htmlFor="oopMaximum">Out-of-Pocket Maximum ($)</label>
                <input
                    type="number"
                    id="oopMaximum"
                    value={inputs.oopMaximum || ''}
                    onChange={(e) => onInputChange('oopMaximum', parseFloat(e.target.value) || 0)}
                    placeholder="8000"
                />
                <div className="input-hint">Maximum you pay in a year (per your plan)</div>
            </div>
            <div className="input-group">
                <label htmlFor="usageLevel">Expected Annual Medical Usage</label>
                <select
                    id="usageLevel"
                    value={inputs.usageLevel}
                    onChange={(e) => onInputChange('usageLevel', e.target.value as UsageLevel)}
                >
                    <option value="low">Low (preventive care, occasional visits)</option>
                    <option value="moderate">Moderate (regular care, some prescriptions)</option>
                    <option value="high">High (chronic conditions, frequent care)</option>
                </select>
                <div className="input-hint">How much healthcare you expect to use</div>
            </div>
            <div className="input-group">
                <label htmlFor="majorServices">Number of Major Services Expected</label>
                <select
                    id="majorServices"
                    value={inputs.majorServices}
                    onChange={(e) => onInputChange('majorServices', parseInt(e.target.value) as MajorServices)}
                >
                    <option value={0}>0 (no surgeries, hospitalizations)</option>
                    <option value={1}>1 (one major procedure or hospitalization)</option>
                    <option value={2}>2+ (multiple major services)</option>
                </select>
                <div className="input-hint">Surgeries, hospital stays, or major procedures</div>
            </div>
            <div className="input-group">
                <label htmlFor="stateCostTier">State Cost Tier</label>
                <select
                    id="stateCostTier"
                    value={inputs.stateCostTier}
                    onChange={(e) => onInputChange('stateCostTier', e.target.value as StateCostTier)}
                >
                    <option value="low">Low-Cost State (Midwest, South)</option>
                    <option value="average">Average Cost State</option>
                    <option value="high">High-Cost State (CA, NY, Northeast)</option>
                </select>
                <div className="input-hint">Healthcare costs vary by location</div>
            </div>
        </div>
    );
}
