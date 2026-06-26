import React from 'react';
import { motion } from 'framer-motion';
import { Clock, PlusCircle, MinusCircle, CheckCircle, Award, Calendar } from 'lucide-react';

const EVENT_STYLES = {
  'Receita registrada': {
    icon: PlusCircle,
    colorClass: 'text-blue-400 bg-blue-500/10 border-blue-500/20'
  },
  'Despesa criada': {
    icon: MinusCircle,
    colorClass: 'text-rose-455 bg-rose-500/10 border-rose-500/20'
  },
  'Conta paga': {
    icon: CheckCircle,
    colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
  },
  'Conta recebida': {
    icon: CheckCircle,
    colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
  },
  'Meta atingida': {
    icon: Award,
    colorClass: 'text-purple-400 bg-purple-500/10 border-purple-500/20 animate-bounce'
  }
};

const DEFAULT_STYLE = {
  icon: Clock,
  colorClass: 'text-slate-400 bg-slate-800 border-slate-700'
};

export default function FinancialTimeline({ events = [] }) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 200, damping: 20 } }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-5 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full flex flex-col justify-between"
    >
      <div className="border-b border-slate-850 pb-2.5 mb-4 select-none">
        <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
          {Calendar ? <Calendar className="w-4.5 h-4.5 text-axion-blue" /> : null}
          Trilha de Auditoria Financeira
        </h4>
        <span className="text-[10px] text-slate-500 font-bold block mt-0.5">Logs e registros das movimentações contábeis executadas</span>
      </div>

      <div className="relative pl-5 space-y-4 border-l border-slate-800 ml-2 py-1 text-left">
        {events.length === 0 ? (
          <p className="text-xs text-slate-550 italic text-center py-4 select-none">Nenhuma transação financeira registrada na trilha.</p>
        ) : (
          events.map((e, index) => {
            const config = EVENT_STYLES[e.type] || DEFAULT_STYLE;
            const Icon = config.icon;
            const initials = e.user ? e.user.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'AX';

            return (
              <motion.div
                key={e.id || index}
                variants={item}
                className="relative group/timeline flex items-start justify-between gap-3 text-[11px] text-slate-350"
              >
                {/* Marker icon */}
                <div className={`absolute -left-[30px] top-0.5 w-5 h-5 rounded-md border flex items-center justify-center shadow-md ${config.colorClass} z-10 transition-transform duration-200 group-hover/timeline:scale-105`}>
                  {Icon ? <Icon className="w-3.5 h-3.5" /> : null}
                </div>

                {/* Event text & User initials badge */}
                <div className="flex-1 min-w-0 flex gap-2">
                  <div className="w-5 h-5 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-[7px] font-extrabold text-slate-500 shrink-0 select-none shadow">
                    {initials}
                  </div>
                  
                  <div className="min-w-0">
                    <span className="font-semibold text-slate-200 group-hover/timeline:text-white transition-colors leading-relaxed">
                      {e.description}
                    </span>
                    {e.user && (
                      <span className="text-[8px] text-slate-550 font-bold uppercase tracking-wider block mt-0.5">
                        Por {e.user}
                      </span>
                    )}
                  </div>
                </div>

                {/* Timestamps */}
                <div className="text-right shrink-0 flex flex-col items-end gap-0.5 select-none pl-1">
                  <span className="text-[9px] font-extrabold text-slate-300">{e.time}</span>
                  <span className="text-[7px] font-bold text-slate-500 uppercase tracking-wider">{e.date}</span>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
}
