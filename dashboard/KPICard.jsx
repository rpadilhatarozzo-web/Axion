import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export default function KPICard({ title, value, change, trend, iconName, color, isCurrency, isPercentage }) {
  // Dynamically resolve icon component if provided
  const Icon = LucideIcons[iconName] || LucideIcons.HelpCircle;

  // Visual classes based on color token
  const colorMap = {
    blue: 'from-blue-500/10 to-indigo-600/5 border-blue-500/20 text-axion-blue shadow-blue-500/5',
    purple: 'from-purple-500/10 to-pink-600/5 border-purple-500/20 text-axion-purple shadow-purple-500/5',
    cyan: 'from-cyan-500/10 to-blue-600/5 border-cyan-500/20 text-axion-cyan shadow-cyan-500/5',
    rose: 'from-rose-500/10 to-red-600/5 border-rose-500/20 text-rose-400 shadow-rose-500/5',
    amber: 'from-amber-500/10 to-orange-600/5 border-amber-500/20 text-amber-400 shadow-amber-500/5',
  };

  const selectedColor = colorMap[color] || colorMap.blue;

  // Trend Badge styles
  const isPositive = trend === 'up';
  const isNegative = trend === 'down';

  const CountUpComponent = (typeof CountUp === 'function' || typeof CountUp === 'string') 
    ? CountUp 
    : (CountUp?.default || null);

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`p-5 rounded-2xl bg-gradient-to-tr ${selectedColor} border shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[128px]`}
    >
      {/* Background radial glow */}
      <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-inherit filter blur-2xl opacity-15" />

      {/* Header Info */}
      <div className="flex items-center justify-between shrink-0">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          {title}
        </span>
        <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-inherit">
          {Icon ? <Icon className="w-4 h-4" /> : <span className="w-4 h-4" />}
        </div>
      </div>

      {/* Value & Growth indicator */}
      <div className="mt-3 flex items-baseline justify-between gap-2">
        <div className="text-2xl font-extrabold text-white tracking-tight flex items-baseline">
          {isCurrency && <span className="text-sm font-semibold text-slate-400 mr-1">R$</span>}
          
          {CountUpComponent ? (
            <CountUpComponent
              end={value}
              decimals={isPercentage ? 1 : 0}
              decimal=","
              separator="."
              duration={1.5}
            />
          ) : (
            <span>{isCurrency ? value.toLocaleString('pt-BR') : value}</span>
          )}
          
          {isPercentage && <span className="text-sm font-semibold text-slate-400 ml-0.5">%</span>}
        </div>

        {/* Growth badge */}
        <div className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 ${
          isPositive
            ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
            : isNegative
            ? 'bg-rose-500/10 border-rose-500/25 text-rose-400'
            : 'bg-slate-500/10 border-slate-500/25 text-slate-400'
        }`}>
          {isPositive && TrendingUp ? (
            <TrendingUp className="w-3 h-3" />
          ) : isNegative && TrendingDown ? (
            <TrendingDown className="w-3 h-3" />
          ) : Minus ? (
            <Minus className="w-3 h-3" />
          ) : null}
          <span>{change}</span>
        </div>
      </div>
    </motion.div>
  );
}
