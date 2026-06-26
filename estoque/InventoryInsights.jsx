import React from 'react';
import { Sparkles, AlertTriangle, TrendingUp, HelpCircle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InventoryInsights({ insights = [] }) {
  const getInsightIcon = (type) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-orange-400" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-rose-400" />;
      case 'success':
        return <TrendingUp className="w-4 h-4 text-emerald-450" />;
      case 'info':
        return <Lightbulb className="w-4 h-4 text-cyan-400" />;
      default:
        return <HelpCircle className="w-4 h-4 text-slate-400" />;
    }
  };

  const getInsightBorder = (type) => {
    switch (type) {
      case 'warning':
        return 'border-orange-500/15 bg-orange-500/5';
      case 'error':
        return 'border-rose-500/15 bg-rose-500/5';
      case 'success':
        return 'border-emerald-500/15 bg-emerald-500/5';
      case 'info':
        return 'border-cyan-500/15 bg-cyan-500/5';
      default:
        return 'border-slate-800 bg-slate-900/40';
    }
  };

  return (
    <div className="bg-axion-secondary border border-slate-850 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-850 pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-axion-purple animate-pulse" />
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider text-left">IA Copilot — Insights de Estoque</h3>
        </div>
        <span className="text-[8px] bg-axion-purple/10 border border-axion-purple/20 text-axion-purple font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
          Análise Preditiva
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, idx) => (
          <motion.div
            key={insight.id || idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className={`p-4 border rounded-xl flex items-start gap-3.5 transition-all hover:border-slate-700 ${getInsightBorder(insight.type)}`}
          >
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-850 shrink-0">
              {getInsightIcon(insight.type)}
            </div>

            <div className="space-y-1.5 text-left">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-100">
                {insight.title}
              </span>
              <p className="text-[10.5px] leading-relaxed text-slate-350 font-medium">
                {insight.description}
              </p>
            </div>
          </motion.div>
        ))}

        {insights.length === 0 && (
          <div className="col-span-full py-10 text-center text-[10px] text-slate-655 font-bold uppercase tracking-wider">
            Nenhum insight preditivo gerado no momento.
          </div>
        )}
      </div>
    </div>
  );
}
