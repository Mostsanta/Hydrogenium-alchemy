
import React from 'react';
import { TransmutationResult } from '../types';

interface MoleculeDisplayProps {
  result: TransmutationResult;
  onDownload: () => void;
}

const MoleculeDisplay: React.FC<MoleculeDisplayProps> = ({ result, onDownload }) => {
  const { data, imageUrl } = result;

  return (
    <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-fadeIn">
      {/* Visual Part */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-white/10 rounded-lg opacity-50"></div>
        <div className="relative bg-black rounded-lg overflow-hidden shadow-2xl border border-white/20">
          <img 
            src={imageUrl} 
            alt={data.name} 
            className="w-full h-auto aspect-square object-contain bg-black p-4"
          />
          <div className="absolute top-4 left-4">
            <span className="px-2 py-1 bg-black/60 border border-white/20 text-white font-mono text-[10px] uppercase tracking-widest backdrop-blur-sm">
              Plate No. {result.id.toUpperCase().slice(0,4)}
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-gray-400 font-mono text-xs uppercase tracking-widest">Textbook Schematic</span>
                <h3 className="text-2xl font-bold text-white mt-1 font-mono">{data.formula}</h3>
              </div>
              <button 
                onClick={onDownload}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-none transition-colors border border-white/20"
                title="Archive Synthesis"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Data Part */}
      <div className="space-y-6">
        <div className="glass p-8 rounded-lg border border-white/10 space-y-6">
          <header>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-mono rounded">ARCHIVE ENTRY</span>
              <span className="text-gray-500 text-[10px] font-mono tracking-tighter">HYDROGENIUM ALCHEMY PROJECT</span>
            </div>
            <h2 className="text-4xl font-bold text-white tracking-tight font-serif italic">{data.name}</h2>
            <div className="h-px w-full bg-gradient-to-r from-white/20 to-transparent mt-4"></div>
            <p className="text-gray-300 mt-4 leading-relaxed font-mono text-sm">
              {data.description}
            </p>
          </header>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black/40 p-4 rounded border border-white/5">
              <span className="block text-gray-500 text-[10px] font-mono uppercase tracking-widest mb-1">Atomic Weight</span>
              <span className="text-xl text-white font-mono">{data.molecularMass.toFixed(2)} <span className="text-xs text-gray-600">AMU</span></span>
            </div>
            <div className="bg-black/40 p-4 rounded border border-white/5">
              <span className="block text-gray-500 text-[10px] font-mono uppercase tracking-widest mb-1">Valence Shell</span>
              <span className="text-xl text-white font-mono">{data.valence}</span>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-white/5">
            <PropertyGauge label="Reaction Prob." value={data.activityProbability} color="blue" />
            <PropertyGauge label="Aggression Index" value={data.aggressiveness} color="red" />
            <PropertyGauge label="Inertness Ratio" value={data.inertness} color="green" />
          </div>
        </div>

        <div className="bg-black/60 p-6 rounded-lg border border-white/5 border-dashed">
          <h4 className="text-[10px] font-mono text-gray-600 uppercase tracking-[0.3em] mb-4">Laboratory Notes</h4>
          <div className="space-y-2 text-[11px] font-mono text-gray-500 leading-tight">
            <p>• OBSERVED ATOM COLORS: WHITE (H), VARYING PRIMARY TINTS (EXOTIC)</p>
            <p>• STRUCTURAL GEOMETRY VALIDATED VIA 80S TEXTBOOK HEURISTICS</p>
            <p>• STABILITY VARIES BASED ON HYDROGEN DISPERSION</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const PropertyGauge: React.FC<{ label: string; value: number; color: 'blue' | 'red' | 'green' }> = ({ label, value, color }) => {
  const colors = {
    blue: 'bg-blue-600',
    red: 'bg-red-700',
    green: 'bg-green-700'
  };

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[10px] font-mono">
        <span className="text-gray-500 uppercase tracking-widest">{label}</span>
        <span className="text-gray-300">{value}%</span>
      </div>
      <div className="h-2 w-full bg-white/5 rounded-none overflow-hidden border border-white/10">
        <div 
          className={`h-full ${colors[color]} transition-all duration-700 ease-in-out`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
};

export default MoleculeDisplay;
