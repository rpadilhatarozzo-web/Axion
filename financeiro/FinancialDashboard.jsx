import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ArrowUpRight, ArrowDownRight, Wallet, Landmark, Percent, Receipt } from 'lucide-react';
import CountUp from 'react-countup';

// Safe CountUp resolver
const CountUpComponent = (typeof CountUp === 'function' || typeof CountUp === 'string')
  ? CountUp
  : (CountUp?.default || null);

export default function FinancialDashboard({
  receivables = [],
  payables = [],
  scaleFactor = 1 // 1 for individual, e.g. 2.5 for consolidated holding
}) {
  // 1. Calculations
  const receivedItems = receivables.filter(r => r.status === 'Recebido');
  const paidItems = payables.filter(p => p.status === 'Pago');

  const totalRevenue = receivedItems.reduce((sum, r) => sum + r.valor, 0) * scaleFactor;
  const totalExpenses = paidItems.reduce((sum, p) => sum + p.valor, 0) * scaleFactor;
  const netProfit = totalRevenue - totalExpenses;
  const averageTicket = receivedItems.length > 0 ? (totalRevenue / receivedItems.length) : 0;
  const profitMargin = totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 0;

  const kpis = [
    {
      id: 'fin-kpi-1',
      title: 'Receita Total',
      value: totalRevenue,
      isCurrency: true,
      icon: Wallet,
      colorClass: 'text-blue-400 border-blue-500/20 bg-blue-500/5',
      trend: 'up',
      change: '+15.2%'
    },
    {
      id: 'fin-kpi-2',
      title: 'Despesas Totais',
      value: totalExpenses,
      isCurrency: true,
      icon: Receipt,
      colorClass: 'text-rose-455 border-rose-500/20 bg-rose-500/5',
      trend: 'down',
      change: '-4.8%'
    },
    {
      id: 'fin-kpi-3',
      title: 'Lucro Líquido',
      value: netProfit,
      isCurrency: true,
      icon: Landmark,
      colorClass: netProfit >= 0 ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' : 'text-rose-400 border-rose-500/20 bg-rose-500/5',
      trend: netProfit >= 0 ? 'up' : 'down',
      change: netProfit >= 0 ? '+12.4%' : '-2.1%'
    },
    {
      id: 'fin-kpi-4',
      title: 'Ticket Médio',
      value: averageTicket,
      isCurrency: true,
      icon: DollarSign,
      colorClass: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5',
      trend: 'up',
      change: '+3.5%'
    },
    {
      id: 'fin-kpi-5',
      title: 'Margem de Lucro',
      value: profitMargin,
      isCurrency: false,
      isPercentage: true,
      icon: Percent,
      colorClass: 'text-purple-400 border-purple-500/20 bg-purple-500/5',
      trend: 'up',
      change: '+2.8%'
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 150, damping: 20 } }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 lg:grid-cols-5 gap-4 select-none"
    >
      {kpis.map((kpi) => {
        const Icon = kpi.icon;
        const isUp = kpi.trend === 'up';

        return (
          <motion.div
            key={kpi.id}
            variants={item}
            whileHover={{ y: -3 }}
            className={`p-4 rounded-2xl border ${kpi.colorClass} shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[110px]`}
          >
            {/* Inner decorative light glow */}
            <div className="absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-inherit filter blur-2xl opacity-15" />

            <div className="flex items-center justify-between shrink-0">
              <span className="text-[9px] font-bold text-slate-455 uppercase tracking-wider">
                {kpi.title}
              </span>
              <div className="p-1.5 rounded-lg bg-slate-950/40 border border-slate-800 text-inherit shrink-0">
                {Icon ? <Icon className="w-3.5 h-3.5" /> : null}
              </div>
            </div>

            <div className="mt-2.5 flex flex-col">
              <div className="flex items-baseline text-white">
                {kpi.isCurrency && <span className="text-[10px] font-bold text-slate-500 mr-0.5">R$</span>}
                <span className="text-xl font-black tracking-tight">
                  {CountUpComponent ? (
                    <CountUpComponent
                      end={kpi.value}
                      decimals={0}
                      separator="."
                      duration={1.2}
                    />
                  ) : (
                    kpi.value.toLocaleString('pt-BR')
                  )}
                </span>
                {kpi.isPercentage && <span className="text-xs font-bold text-slate-400 ml-0.5">%</span>}
              </div>

              {/* micro status sub-badge */}
              <div className="flex items-center gap-1.5 mt-1">
                <span className={`text-[8px] font-bold flex items-center gap-0.5 ${
                  isUp ? 'text-emerald-400' : 'text-rose-455'
                }`}>
                  {isUp ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                  {kpi.change}
                </span>
                <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider">vs mês ant.</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
