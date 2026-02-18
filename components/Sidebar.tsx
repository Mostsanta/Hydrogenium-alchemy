
import React from 'react';
import { TransmutationResult } from '../types';

interface SidebarProps {
  history: TransmutationResult[];
  onSelect: (result: TransmutationResult) => void;
  activeId?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ history, onSelect, activeId }) => {
  return (
    <aside className="w-full md:w-80 border-b md:border-b-0 md:border-r border-white/5 bg-[#080808] flex flex-col h-screen md:h-auto overflow-hidden">
      <div className="p-6 border-b border-white/5 bg-[#0a0a0a]">
        <h2 className="text-sm font-mono text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Synthesis Logs
        </h2>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {history.length === 0 ? (
          <div className="p-12 text-center text-xs text-gray-600 font-mono italic">
            No history recorded...
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {history.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelect(item)}
                className={`
                  w-full p-4 flex gap-4 text-left transition-all duration-200 group
                  ${activeId === item.id ? 'bg-blue-500/10' : 'hover:bg-white/5'}
                `}
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-white/10 flex-shrink-0">
                  <img src={item.imageUrl} alt={item.data.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className={`text-sm font-semibold truncate ${activeId === item.id ? 'text-blue-400' : 'text-gray-200'}`}>
                      {item.data.name}
                    </h3>
                    <span className="text-[9px] text-gray-600 font-mono">{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <p className="text-[10px] text-gray-500 font-mono mt-1 font-bold">{item.data.formula}</p>
                  <div className="mt-2 flex gap-1">
                    <div className="h-0.5 flex-1 bg-white/5">
                      <div className="h-full bg-blue-400" style={{ width: `${item.data.activityProbability}%` }} />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-white/5 bg-black/40">
        <p className="text-[10px] font-mono text-gray-600 uppercase text-center">
          Records preserved in Local Vault
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
