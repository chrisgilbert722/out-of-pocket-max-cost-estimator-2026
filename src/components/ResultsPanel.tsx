import { OOPResult, OOPInput } from '../logic/oopCalculations';

interface ResultsPanelProps {
    result: OOPResult;
    inputs: OOPInput;
}

export default function ResultsPanel({ result, inputs }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const bgColor = result.oopMaxReached ? 'var(--color-negative)' : 'var(--color-primary)';

    return (
        <div className="results-panel" style={{ background: bgColor }}>
            <h2>Estimated Annual Out-of-Pocket Cost</h2>
            <div className="hero-number">
                {formatCurrency(result.estimatedCostLow)} – {formatCurrency(result.estimatedCostHigh)}
            </div>
            <div className="hero-label">
                {result.oopMaxReached
                    ? 'Likely to reach OOP maximum'
                    : 'Below OOP maximum'}
                {inputs.coverageType === 'family' ? ' (Family coverage)' : ''}
            </div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.worstCaseSpend)}</div>
                    <div className="stat-label">Worst-Case Spend</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{result.oopMaxReached ? 'Yes' : 'No'}</div>
                    <div className="stat-label">OOP Max Reached?</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.insurancePaysHigh)}</div>
                    <div className="stat-label">Insurance Pays (Est.)</div>
                </div>
            </div>
        </div>
    );
}
