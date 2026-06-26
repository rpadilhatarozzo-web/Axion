import React from 'react';
import { Landmark, ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AccountCard({ accounts = [] }) {
  if (accounts.length === 0) return null;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 150, damping: 20 } }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none"
    >
      {accounts.map((acc) => {
        const isUp = acc.trend === 'up';

        return (
          <motion.div
            key={acc.id}
            variants={item}
            whileHover={{ y: -3 }}
            className="p-4 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl flex flex-col justify-between min-h-[110px] relative overflow-hidden group"
          >
            {/* Background circular blur glow */}
            <div className="absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-slate-900 filter blur-xl opacity-40" />

            <div className="flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <h5 className="font-extrabold text-[10px] text-slate-500 uppercase tracking-wider truncate">
                  {acc.name}
                </h5>
                <span className="text-[9px] text-slate-400 block mt-0.5 truncate">{acc.bank}</span>
              </div>
              
              <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-850 text-slate-450 shrink-0">
                {acc.name.includes('Caixa') ? <Wallet className="w-3.5 h-3.5" /> : <Landmark className="w-3.5 h-3.5" />}
              </div>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-1.5">
              <div className="flex items-baseline text-white">
                <span className="text-[10px] font-bold text-slate-500 mr-0.5">R$</span>
                <span className="text-base font-black tracking-tight">{acc.balance.toLocaleString('pt-BR')}</span>
              </div>

              {/* Trend indicator */}
              <div className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold border flex items-center gap-0.5 select-none ${
                isUp
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                  : 'bg-rose-500/10 border-rose-500/20 text-rose-455'
              }`}>
                {isUp ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                <span>{acc.change}</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
