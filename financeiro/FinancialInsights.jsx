import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight, ArrowDownRight, Compass, DollarSign, Lightbulb } from 'lucide-react';
import { MOCK_FINANCIAL_INSIGHTS } from '../../data/financeiro';

export default function FinancialInsights({ insights = MOCK_FINANCIAL_INSIGHTS }) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 140, damping: 18 } }
  };

  const getInsightColor = (type) => {
    switch (type) {
      case 'danger':
        return 'border-rose-500/20 text-rose-455 bg-rose-500/5 shadow-rose-500/2';
      case 'warning':
        return 'border-amber-500/20 text-amber-400 bg-amber-500/5 shadow-amber-500/2';
      case 'success':
        return 'border-emerald-500/20 text-emerald-400 bg-emerald-500/5 shadow-emerald-500/2';
      default:
        return 'border-blue-500/20 text-blue-400 bg-blue-500/5 shadow-blue-500/2';
    }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="p-5 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full flex flex-col justify-between"
    >
      <div className="border-b border-slate-850 pb-2.5 mb-4 select-none">
        <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
          {Sparkles ? <Sparkles className="w-4.5 h-4.5 text-axion-cyan animate-pulse" /> : null}
          Insights Financeiros por IA
        </h4>
        <span className="text-[10px] text-slate-500 font-bold block mt-0.5">Sugestões automatizadas de otimização de caixa e custos operacionais</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((ins) => {
          const colorClass = getInsightColor(ins.type);
          
          return (
            <motion.div
              key={ins.id}
              variants={item}
              whileHover={{ y: -2 }}
              className={`p-4 rounded-xl border ${colorClass} shadow-md flex flex-col justify-between text-xs min-h-[120px] relative overflow-hidden`}
            >
              <div className="space-y-1.5 text-left">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded bg-slate-950/40 border border-slate-850 text-inherit">
                    {Lightbulb ? <Lightbulb className="w-3.5 h-3.5" /> : null}
                  </div>
                  <h5 className="font-extrabold text-slate-200 tracking-wide">{ins.title}</h5>
                </div>
                
                <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                  {ins.description}
                </p>
              </div>

              <div className="text-[8px] font-bold uppercase tracking-widest text-slate-550 flex items-center gap-1.5 mt-3 select-none">
                {Compass ? <Compass className="w-3.5 h-3.5 text-slate-655" /> : null}
                <span>Análise de Padrões Ativa</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
