import React from 'react';
import { Calendar, User, DollarSign, Target, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DealCard({ deal, onEdit }) {
  // Determine probability color
  const getProbabilityColor = (prob) => {
    if (prob >= 70) return 'bg-emerald-500 text-emerald-400 border-emerald-500/20';
    if (prob >= 40) return 'bg-amber-500 text-amber-400 border-amber-500/20';
    return 'bg-rose-500 text-rose-400 border-rose-500/20';
  };

  const probColor = getProbabilityColor(deal.probability || 0);

  // Expected Value calculated by multiplying value by probability percentage
  const weightedValue = Math.round((deal.value * (deal.probability || 0)) / 100);

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="bg-axion-secondary border border-slate-800/80 hover:border-slate-700/80 rounded-2xl p-4 space-y-4 select-none shadow-md relative overflow-hidden group flex flex-col justify-between"
    >
      {/* Decorative vertical line */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${probColor.split(' ')[0]}`} />

      {/* Header Info */}
      <div className="flex justify-between items-start gap-2">
        <div className="min-w-0">
          <h5 className="font-extrabold text-xs text-slate-200 group-hover:text-white transition-colors truncate">
            {deal.interest || `${deal.company} - Deal`}
          </h5>
          <span className="text-[10px] text-slate-500 font-bold block mt-1">{deal.company}</span>
        </div>
        
        <span className="text-[8px] bg-slate-900 border border-slate-850 text-slate-400 font-bold px-2 py-0.5 rounded uppercase tracking-wider shrink-0 select-none">
          {deal.status}
        </span>
      </div>

      {/* Probability Gauge */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-slate-550">
          <span className="flex items-center gap-1">
            {Target ? <Target className="w-3 h-3 text-axion-purple" /> : null}
            Probabilidade
          </span>
          <span className={probColor.split(' ')[1]}>{deal.probability || 0}%</span>
        </div>
        
        {/* Progress Bar background */}
        <div className="w-full h-1.5 bg-slate-900 border border-slate-850 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${probColor.split(' ')[0]}`}
            style={{ width: `${deal.probability || 0}%` }}
          />
        </div>
      </div>

      {/* Weighted and estimated values row */}
      <div className="grid grid-cols-2 gap-2 text-[10px] pt-1">
        <div>
          <span className="text-[8px] text-slate-500 font-bold uppercase">Valor Esperado</span>
          <p className="font-extrabold text-slate-350 mt-0.5">R$ {weightedValue.toLocaleString('pt-BR')}</p>
        </div>
        <div>
          <span className="text-[8px] text-slate-500 font-bold uppercase">Valor Total</span>
          <p className="font-black text-white mt-0.5">R$ {deal.value.toLocaleString('pt-BR')}</p>
        </div>
      </div>

      {/* Card Footer */}
      <div className="flex justify-between items-center text-[10px] pt-3 border-t border-slate-850/60 shrink-0">
        <div className="flex items-center gap-1 text-slate-450 truncate">
          {Calendar ? <Calendar className="w-3.5 h-3.5 text-axion-blue shrink-0" /> : null}
          <span className="truncate">Data: {deal.expectedDate || 'N/I'}</span>
        </div>
        
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 text-slate-450 truncate">
            {User ? <User className="w-3 h-3 text-slate-550 shrink-0" /> : null}
            <span className="truncate max-w-[60px]">{deal.responsible}</span>
          </div>
          
          {onEdit && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(deal);
              }}
              className="text-[9px] font-bold text-axion-blue hover:text-blue-400 cursor-pointer transition-colors border-l border-slate-800 pl-1.5"
            >
              Editar
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
