import React, { useState } from 'react';
import { ResponsiveContainer, ComposedChart, Bar, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function CashFlowChart({ periodsData = {} }) {
  const [period, setPeriod] = useState('Mensal');

  const chartData = periodsData[period] || [];

  const formatCurrency = (val) => {
    if (Math.abs(val) >= 1000) {
      return `R$ ${(val / 1000).toFixed(0)}k`;
    }
    return `R$ ${val}`;
  };

  const formatTooltipValue = (val) => {
    return `R$ ${val.toLocaleString('pt-BR')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-5 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full flex flex-col justify-between"
    >
      {/* Header with Switcher Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 select-none">
        <div>
          <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4.5 h-4.5 text-axion-blue" />
            Demonstrativo de Fluxo de Caixa
          </h4>
          <span className="text-[10px] text-slate-500 font-bold block mt-0.5">Visão consolidada de entradas, saídas e saldos de caixa</span>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center gap-1 bg-axion-card/80 border border-slate-800 rounded-xl p-1 shrink-0 self-start">
          {['Diário', 'Semanal', 'Mensal', 'Anual'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                period === p
                  ? 'bg-axion-secondary text-white border border-slate-800 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="w-full h-72 text-[10px]">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="glowSaldo" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.01} />
                </linearGradient>
              </defs>

              <CartesianGrid stroke="#1F2937" strokeDasharray="3 3" vertical={false} />
              
              <XAxis
                dataKey="name"
                stroke="#64748B"
                fontSize={9}
                fontWeight="bold"
                tickLine={false}
                axisLine={false}
                dy={6}
              />
              
              <YAxis
                stroke="#64748B"
                fontSize={9}
                tickLine={false}
                axisLine={false}
                tickFormatter={formatCurrency}
                dx={-6}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: '#111827',
                  border: '1px solid #374151',
                  borderRadius: '12px',
                  fontSize: '10px',
                  color: '#FFFFFF'
                }}
                formatter={(value) => [formatTooltipValue(value), undefined]}
              />

              <Legend
                verticalAlign="top"
                height={32}
                iconType="circle"
                iconSize={6}
                wrapperStyle={{ fontSize: '9px', fontWeight: 'bold', paddingBottom: '12px' }}
              />

              <Bar
                name="Entradas"
                dataKey="entradas"
                fill="#3B82F6"
                radius={[4, 4, 0, 0]}
                maxBarSize={16}
              />

              <Bar
                name="Saídas"
                dataKey="saidas"
                fill="#F43F5E"
                radius={[4, 4, 0, 0]}
                maxBarSize={16}
              />

              <Area
                name="Saldo Líquido"
                type="monotone"
                dataKey="saldo"
                stroke="#8B5CF6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#glowSaldo)"
              />
            </ComposedChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center italic text-slate-500">
            Nenhum dado financeiro disponível para este período.
          </div>
        )}
      </div>
    </motion.div>
  );
}
