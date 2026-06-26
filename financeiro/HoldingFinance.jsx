import React from 'react';
import { Building, Layers, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HoldingFinance({
  isConsolidated = false,
  onToggle,
  selectedCompanyName = 'Axion Holding'
}) {
  return (
    <div className="p-4 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 select-none">
      
      {/* Description text */}
      <div className="flex items-center gap-3 text-left">
        <div className={`p-2.5 rounded-xl border shrink-0 ${
          isConsolidated 
            ? 'text-axion-purple bg-axion-purple/10 border-axion-purple/20' 
            : 'text-axion-blue bg-axion-blue/10 border-axion-blue/20'
        }`}>
          {isConsolidated ? <Layers className="w-5 h-5" /> : <Building className="w-5 h-5" />}
        </div>
        <div>
          <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
            {isConsolidated ? 'Holding Consolidada' : `Escopo: ${selectedCompanyName}`}
          </h4>
          <p className="text-[10px] text-slate-500 font-bold block mt-0.5">
            {isConsolidated 
              ? 'Exibindo faturamento, custos e demonstrativos agregados de todas as empresas do grupo.' 
              : `Exibindo informações contábeis exclusivas da unidade operacional ativa.`
            }
          </p>
        </div>
      </div>

      {/* Switcher Buttons toggle */}
      <div className="flex items-center gap-1 bg-axion-card/85 border border-slate-800 rounded-xl p-1 shrink-0 self-start md:self-center">
        <button
          onClick={() => onToggle(false)}
          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            !isConsolidated
              ? 'bg-axion-secondary text-white border border-slate-800 shadow'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          {Building ? <Building className="w-3.5 h-3.5" /> : null}
          <span>Unidade Individual</span>
        </button>

        <button
          onClick={() => onToggle(true)}
          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            isConsolidated
              ? 'bg-axion-secondary text-white border border-slate-800 shadow'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          {Layers ? <Layers className="w-3.5 h-3.5" /> : null}
          <span>Consolidado Grupo</span>
        </button>
      </div>

    </div>
  );
}
