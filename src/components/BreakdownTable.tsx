import { OOPResult, OOPInput } from '../logic/oopCalculations';

interface BreakdownTableProps {
    result: OOPResult;
    inputs: OOPInput;
}

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const planLabels = {
        bronze: 'Bronze',
        silver: 'Silver',
        gold: 'Gold',
        platinum: 'Platinum'
    };

    const usageLabels = {
        low: 'Low Usage',
        moderate: 'Moderate Usage',
        high: 'High Usage'
    };

    const majorServicesLabels = {
        0: 'None',
        1: '1 Major Service',
        2: '2+ Major Services'
    };

    const effectiveDeductible = inputs.coverageType === 'family' ? inputs.annualDeductible * 2 : inputs.annualDeductible;
    const effectiveOOPMax = inputs.coverageType === 'family' ? inputs.oopMaximum * 2 : inputs.oopMaximum;

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Component</th>
                        <th style={{ textAlign: 'right' }}>Value</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Plan Level</td>
                        <td style={{ textAlign: 'right' }}>{planLabels[inputs.planLevel]}</td>
                    </tr>
                    <tr>
                        <td>Coverage Type</td>
                        <td style={{ textAlign: 'right' }}>{inputs.coverageType === 'family' ? 'Family' : 'Individual'}</td>
                    </tr>
                    <tr>
                        <td>Expected Usage</td>
                        <td style={{ textAlign: 'right' }}>{usageLabels[inputs.usageLevel]}</td>
                    </tr>
                    <tr>
                        <td>Major Services</td>
                        <td style={{ textAlign: 'right' }}>{majorServicesLabels[inputs.majorServices]}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Annual Deductible{inputs.coverageType === 'family' ? ' (Family)' : ''}</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(effectiveDeductible)}</td>
                    </tr>
                    <tr>
                        <td>Coinsurance Rate</td>
                        <td style={{ textAlign: 'right' }}>{inputs.coinsuranceRate}%</td>
                    </tr>
                    <tr>
                        <td>Out-of-Pocket Maximum{inputs.coverageType === 'family' ? ' (Family)' : ''}</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(effectiveOOPMax)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Estimated Total Medical Costs</td>
                        <td style={{ textAlign: 'right' }}>
                            {formatCurrency(result.totalMedicalCostsLow)} – {formatCurrency(result.totalMedicalCostsHigh)}
                        </td>
                    </tr>
                    <tr>
                        <td>Amount Toward Deductible</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.deductiblePaid)}</td>
                    </tr>
                    <tr>
                        <td>Coinsurance Costs</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.coinsurancePaid)}</td>
                    </tr>
                    <tr style={{
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: result.oopMaxReached ? 'var(--color-negative)' : 'var(--color-positive)'
                    }}>
                        <td>Your Estimated Cost</td>
                        <td style={{ textAlign: 'right' }}>
                            {formatCurrency(result.estimatedCostLow)} – {formatCurrency(result.estimatedCostHigh)}
                        </td>
                    </tr>
                    <tr style={{ color: 'var(--color-positive)' }}>
                        <td>Insurance Pays</td>
                        <td style={{ textAlign: 'right' }}>
                            {formatCurrency(result.insurancePaysLow)} – {formatCurrency(result.insurancePaysHigh)}
                        </td>
                    </tr>
                    <tr>
                        <td>OOP Max Reached?</td>
                        <td style={{
                            textAlign: 'right',
                            color: result.oopMaxReached ? 'var(--color-negative)' : 'var(--color-positive)'
                        }}>
                            {result.oopMaxReached ? 'Yes - capped at maximum' : 'No - below maximum'}
                        </td>
                    </tr>
                    <tr>
                        <td>Worst-Case Annual Spend</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.worstCaseSpend)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
