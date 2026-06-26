import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRightLeft, FileText, CheckCircle, PlusCircle } from 'lucide-react';

const TIMELINE_CONFIG = {
  system: {
    icon: PlusCircle,
    colorClass: 'text-blue-400 bg-blue-500/10 border-blue-500/20'
  },
  stage_move: {
    icon: ArrowRightLeft,
    colorClass: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
  },
  activity: {
    icon: CheckCircle,
    colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
  },
  proposal: {
    icon: FileText,
    colorClass: 'text-amber-400 bg-amber-500/10 border-amber-500/20'
  }
};

export default function ContactTimeline({ timeline = [] }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } }
  };

  if (timeline.length === 0) {
    return (
      <div className="py-6 text-center border border-dashed border-slate-800 rounded-xl bg-slate-900/10 select-none">
        <Clock className="w-5 h-5 text-slate-650 mx-auto mb-2" />
        <p className="text-xs font-semibold text-slate-500">Nenhum evento registrado para este contato.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-left select-none">
      <h4 className="text-[10px] font-bold text-slate-450 uppercase tracking-widest border-b border-slate-850 pb-1.5 flex items-center gap-1.5">
        {Clock ? <Clock className="w-3.5 h-3.5 text-axion-purple" /> : null}
        Histórico e Auditoria
      </h4>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative pl-5 space-y-4 border-l border-slate-800 ml-2 py-1"
      >
        {timeline.map((event, index) => {
          const config = TIMELINE_CONFIG[event.type] || TIMELINE_CONFIG.system;
          const Icon = config.icon;

          return (
            <motion.div
              key={event.id || index}
              variants={itemVariants}
              className="relative group/timeline-item flex items-start justify-between gap-3 text-[11px] text-slate-350"
            >
              {/* Timeline dot icon marker */}
              <div className={`absolute -left-[30px] top-0.5 w-5 h-5 rounded-md border flex items-center justify-center shadow-md ${config.colorClass} z-10 transition-transform duration-200 group-hover/timeline-item:scale-105`}>
                {Icon ? <Icon className="w-3 h-3" /> : null}
              </div>

              {/* Event message text */}
              <div className="flex-1 min-w-0 pr-2">
                <span className="font-semibold text-slate-200 group-hover/timeline-item:text-white transition-colors leading-relaxed">
                  {event.text}
                </span>
              </div>

              {/* Event Time */}
              <span className="text-[9px] font-extrabold text-slate-500 uppercase tracking-wider shrink-0 select-none text-right">
                {event.time}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
