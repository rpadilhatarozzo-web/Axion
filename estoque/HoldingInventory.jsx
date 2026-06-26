import React from 'react';
import { ToggleLeft, ToggleRight, Building2, Layers, CheckCircle2, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HoldingInventory({
  isConsolidated,
  onToggle,
  selectedCompanyName = 'Axion Holding'
}) {
  return (
    <div className="bg-gradient-to-r from-[#0B1020] via-slate-900/60 to-[#0B1020] border border-slate-850 p-5 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative overflow-hidden text-left">
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-axion-blue/5 to-transparent pointer-events-none" />
      
      {/* Icon & Title */}
      <div className="flex items-start gap-3.5 max-w-xl">
        <div className="p-3 bg-axion-blue/10 border border-axion-blue/20 rounded-xl text-axion-blue shrink-0 mt-0.5">
          <Building2 className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-black text-white uppercase tracking-wider">
              Consolidação Multiempresa (Holding)
            </h3>
            <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${
              isConsolidated
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-slate-900 text-slate-500 border border-slate-800'
            }`}>
              {isConsolidated ? 'Consolidado Holding Ativo' : 'Visualização Local'}
            </span>
          </div>
          <p className="text-[10px] leading-relaxed text-slate-450">
            {isConsolidated
              ? 'Exibindo dados agregados de estoque, saldos físicos e valor comercial consolidados do grupo Axion (Matriz + Filiais). Valores escalados em 2.5x.'
              : 'Exibindo estoque referente apenas à unidade operacional ativa selecionada no cabeçalho.'}
          </p>
        </div>
      </div>

      {/* Control Switcher and Branch Breakdown */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
        
        {/* Toggle switch button */}
        <button
          onClick={() => onToggle(!isConsolidated)}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border font-bold text-xs transition-all cursor-pointer ${
            isConsolidated
              ? 'bg-axion-blue text-white border-transparent shadow-lg shadow-axion-blue/10'
              : 'bg-slate-950 text-slate-400 border-slate-850 hover:border-slate-750 hover:text-slate-200'
          }`}
        >
          {isConsolidated ? (
            <>
              <ToggleRight className="w-5 h-5 shrink-0 text-emerald-400" />
              <span>Holding Ativada</span>
            </>
          ) : (
            <>
              <ToggleLeft className="w-5 h-5 shrink-0 text-slate-600" />
              <span>Consolidar Grupo</span>
            </>
          )}
        </button>

        {/* Visual Branch distribution (only if consolidated) */}
        <AnimatePresence>
          {isConsolidated && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-3 bg-slate-950/70 border border-slate-850 rounded-xl space-y-2 min-w-[200px]"
            >
              <div className="flex justify-between items-center text-[9px] font-bold text-slate-450 uppercase">
                <span>Distribuição de Estoque</span>
                <span className="text-emerald-400">3 Filiais</span>
              </div>

              {/* Progress composition bar */}
              <div className="h-2 bg-slate-900 rounded-full overflow-hidden flex">
                <div className="h-full bg-blue-500" style={{ width: '55%' }} title="Matriz São Paulo: 55%" />
                <div className="h-full bg-purple-500" style={{ width: '30%' }} title="Filial Rio de Janeiro: 30%" />
                <div className="h-full bg-emerald-500" style={{ width: '15%' }} title="Filial Belo Horizonte: 15%" />
              </div>

              {/* Labels details */}
              <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                <span className="text-blue-400">SP (55%)</span>
                <span className="text-purple-400">RJ (30%)</span>
                <span className="text-emerald-400">BH (15%)</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
