
import React, { useState, useCallback } from 'react';
import { generateMoleculeData, generateMoleculeImage } from './services/geminiService';
import { TransmutationResult } from './types';
import MoleculeDisplay from './components/MoleculeDisplay';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [results, setResults] = useState<TransmutationResult[]>([]);
  const [currentResult, setCurrentResult] = useState<TransmutationResult | null>(null);
  const [isTransmuting, setIsTransmuting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const transmute = useCallback(async () => {
    setIsTransmuting(true);
    setError(null);
    try {
      const data = await generateMoleculeData();
      const imageUrl = await generateMoleculeImage(data.visualPrompt);
      
      const newResult: TransmutationResult = {
        id: Math.random().toString(36).substr(2, 9),
        data,
        imageUrl,
        timestamp: Date.now()
      };

      setResults(prev => [newResult, ...prev]);
      setCurrentResult(newResult);
    } catch (err) {
      console.error(err);
      setError("The Alchemical process failed. Attempting to stabilize the reactor...");
    } finally {
      setIsTransmuting(false);
    }
  }, []);

  const downloadResult = (result: TransmutationResult) => {
    const link = document.createElement('a');
    link.href = result.imageUrl;
    link.download = `${result.data.name}_Synthesis.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Also download text description
    const textData = `
HYDRONGENIUM ALCHEMY REPORT
---------------------------
Compound Name: ${result.data.name}
Formula: ${result.data.formula}
Molecular Mass: ${result.data.molecularMass} amu
Valence: ${result.data.valence}

PROPERTIES:
Activity: ${result.data.activityProbability}%
Aggressiveness: ${result.data.aggressiveness}%
Inertness: ${result.data.inertness}%

DESCRIPTION:
${result.data.description}

Generated at: ${new Date(result.timestamp).toLocaleString()}
    `;
    const blob = new Blob([textData], { type: 'text/plain' });
    const textLink = document.createElement('a');
    textLink.href = URL.createObjectURL(blob);
    textLink.download = `${result.data.name}_Data.txt`;
    document.body.appendChild(textLink);
    textLink.click();
    document.body.removeChild(textLink);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden bg-[#0a0a0a]">
      {/* Sidebar - History */}
      <Sidebar 
        history={results} 
        onSelect={setCurrentResult} 
        activeId={currentResult?.id} 
      />

      {/* Main Lab Area */}
      <main className="flex-1 relative flex flex-col items-center justify-center p-4 md:p-12 overflow-y-auto">
        <header className="absolute top-8 left-0 right-0 px-8 flex justify-between items-center z-10">
          <div>
            <h1 className="text-2xl font-bold tracking-tighter text-blue-400 font-mono">
              HYDROGENIUM ALCHEMY <span className="text-white opacity-20 text-sm ml-2">v3.0.1-LAB</span>
            </h1>
            <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mt-1">Experimental Molecular Synthesis</p>
          </div>
          <button 
            onClick={transmute}
            disabled={isTransmuting}
            className={`
              px-6 py-3 rounded-full font-mono text-sm tracking-widest transition-all duration-300
              ${isTransmuting 
                ? 'bg-blue-900/50 text-blue-300 cursor-not-allowed border border-blue-800' 
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 active:scale-95'}
            `}
          >
            {isTransmuting ? 'TRANSMUTING...' : 'INITIATE SYNTHESIS'}
          </button>
        </header>

        {error && (
          <div className="bg-red-900/20 border border-red-500/50 text-red-200 p-4 rounded-lg mb-8 font-mono text-sm">
            [ERROR]: {error}
          </div>
        )}

        {currentResult ? (
          <MoleculeDisplay 
            result={currentResult} 
            onDownload={() => downloadResult(currentResult)} 
          />
        ) : !isTransmuting ? (
          <div className="text-center space-y-4 max-w-md opacity-50">
            <div className="w-24 h-24 border-2 border-dashed border-blue-500/30 rounded-full mx-auto flex items-center justify-center animate-pulse">
              <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.628.283a2 2 0 01-1.186.13l-2.46-.445a2 2 0 00-2.07 1.47l-.811 3.13a2 2 0 00.79 2.15l1.369.913a2 2 0 002.321-.115l2.42-1.746a2 2 0 011.527-.355l2.425.437a2 2 0 001.996-1.469l.812-3.13z" />
              </svg>
            </div>
            <h2 className="text-xl font-mono text-white">Chamber Ready</h2>
            <p className="text-sm text-gray-400">Initialize the reactor to begin synthesis of non-existent Hydrogen-based compounds.</p>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-6">
            <div className="w-48 h-48 relative">
              <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full animate-ping"></div>
              <div className="absolute inset-2 border-4 border-blue-400/40 rounded-full animate-pulse"></div>
              <div className="absolute inset-4 border-4 border-blue-300 rounded-full"></div>
            </div>
            <div className="font-mono text-blue-400 text-sm animate-pulse">
              ALCHEMICAL SYNTHESIS IN PROGRESS...
            </div>
          </div>
        )}

        <footer className="absolute bottom-8 left-0 right-0 px-8 flex justify-between items-center opacity-30 pointer-events-none">
          <div className="text-[10px] font-mono uppercase tracking-[0.3em]">H-Flux Reactor Status: Stable</div>
          <div className="text-[10px] font-mono uppercase tracking-[0.3em]">Isotope Alignment: 98.4%</div>
        </footer>
      </main>
    </div>
  );
};

export default App;
