import React from 'react';
import { Target, Award, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FinancialGoals({ goals = [], scaleFactor = 1 }) {
  if (goals.length === 0) return null;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 180, damping: 20 } }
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
          {Target ? <Target className="w-4.5 h-4.5 text-axion-purple" /> : null}
          Metas e Objetivos Financeiros
        </h4>
        <span className="text-[10px] text-slate-500 font-bold block mt-0.5">Acompanhamento do progresso de faturamento e margens operacionais</span>
      </div>

      <div className="space-y-4">
        {goals.map((g) => {
          // Scale values if not a percentage margin
          const isMargin = g.type === 'margin';
          const current = isMargin ? g.current : g.current * scaleFactor;
          const target = isMargin ? g.target : g.target * scaleFactor;
          
          const completion = Math.min(100, Math.round((current / target) * 100));

          // Set bar color based on completion percentage
          let progressColor = 'bg-rose-500';
          let textColor = 'text-rose-400';
          if (completion >= 80) {
            progressColor = 'bg-emerald-500';
            textColor = 'text-emerald-400';
          } else if (completion >= 50) {
            progressColor = 'bg-amber-500';
            textColor = 'text-amber-400';
          }

          return (
            <motion.div key={g.id} variants={item} className="space-y-2 text-left">
              <div className="flex items-center justify-between text-xs">
                <div className="min-w-0 pr-2">
                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-slate-900 border border-slate-850 text-slate-400 uppercase mr-2 select-none shrink-0">
                    {g.period}
                  </span>
                  <span className="font-bold text-slate-200 truncate">{g.title}</span>
                </div>
                
                <span className={`font-black shrink-0 ${textColor}`}>{completion}%</span>
              </div>

              {/* Progress bar background */}
              <div className="w-full h-2 bg-slate-900 border border-slate-850 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${completion}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-full rounded-full ${progressColor}`}
                />
              </div>

              {/* Current vs Target */}
              <div className="flex items-center justify-between text-[9px] font-bold text-slate-500 uppercase tracking-wider select-none">
                <span>Realizado: {isMargin ? `${current}%` : `R$ ${current.toLocaleString('pt-BR')}`}</span>
                <span>Objetivo: {isMargin ? `${target}%` : `R$ ${target.toLocaleString('pt-BR')}`}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
