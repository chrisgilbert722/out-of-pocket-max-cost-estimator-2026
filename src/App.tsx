import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import AdContainer from './components/AdContainer';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import Footer from './components/Footer';
import { calculateOOPCost, defaultValues, OOPInput } from './logic/oopCalculations';

export default function App() {
    const [inputs, setInputs] = useState<OOPInput>(defaultValues);
    const result = calculateOOPCost(inputs);

    const handleInputChange = <K extends keyof OOPInput>(name: K, value: OOPInput[K]) => {
        setInputs(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="container">
            <Header />
            <InputCard inputs={inputs} onInputChange={handleInputChange} />
            <ResultsPanel result={result} inputs={inputs} />
            <AdContainer slot="native-1" format="fluid" />
            <BreakdownTable result={result} inputs={inputs} />
            <SEOText />
            <Footer />
            <AdContainer slot="sticky-1" format="display" sticky />
        </div>
    );
}
