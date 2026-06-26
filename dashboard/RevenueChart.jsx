import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const chartData = [
  { name: 'Jan', receita: 75000, despesas: 58000, lucro: 17000 },
  { name: 'Fev', receita: 82000, despesas: 60000, lucro: 22000 },
  { name: 'Mar', receita: 90000, despesas: 65000, lucro: 25000 },
  { name: 'Abr', receita: 88000, despesas: 64000, lucro: 24000 },
  { name: 'Mai', receita: 95000, despesas: 70000, lucro: 25000 },
  { name: 'Jun', receita: 102000, despesas: 75000, lucro: 27000 },
  { name: 'Jul', receita: 110000, despesas: 82000, lucro: 28000 },
  { name: 'Ago', receita: 105000, despesas: 80000, lucro: 25000 },
  { name: 'Set', receita: 115000, despesas: 84000, lucro: 31000 },
  { name: 'Out', receita: 121000, despesas: 89000, lucro: 32000 },
  { name: 'Nov', receita: 125000, despesas: 91000, lucro: 34000 },
  { name: 'Dez', receita: 127540, despesas: 89290, lucro: 38250 },
];

export default function RevenueChart() {
  const formatCurrency = (val) => {
    return `R$ ${(val / 1000).toFixed(0)}k`;
  };

  const formatTooltipValue = (val) => {
    return `R$ ${val.toLocaleString('pt-BR')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="p-6 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full flex flex-col justify-between"
    >
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight">Análise Financeira Consolidada</h3>
          <p className="text-xs text-slate-400">Histórico de faturamento, custos operacionais e margem de lucro líquido</p>
        </div>
        <div className="flex items-center gap-2 bg-axion-card/80 border border-slate-800 rounded-xl p-1 shrink-0 self-start">
          <button className="px-3 py-1.5 rounded-lg bg-axion-secondary text-xs font-semibold text-white shadow-sm border border-slate-800">
            Anual
          </button>
          <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white transition-colors">
            Mensal
          </button>
        </div>
      </div>

      {/* Chart Body */}
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="glowReceita" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.01}/>
              </linearGradient>
              <linearGradient id="glowDespesas" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#F43F5E" stopOpacity={0.01}/>
              </linearGradient>
              <linearGradient id="glowLucro" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.01}/>
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#1F2937" strokeDasharray="3 3" vertical={false} />
            
            <XAxis
              dataKey="name"
              stroke="#64748B"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            
            <YAxis
              stroke="#64748B"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatCurrency}
              dx={-10}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#111827',
                border: '1px solid #374151',
                borderRadius: '16px',
                fontSize: '11px',
                color: '#F3F4F6',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
              }}
              formatter={(value) => [formatTooltipValue(value), undefined]}
              labelStyle={{ fontWeight: 'bold', color: '#FFFFFF', marginBottom: '4px' }}
            />

            <Legend
              verticalAlign="top"
              height={36}
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '11px', fontWeight: 'semibold', paddingBottom: '16px' }}
            />

            <Area
              name="Receita"
              type="monotone"
              dataKey="receita"
              stroke="#3B82F6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#glowReceita)"
            />

            <Area
              name="Despesas"
              type="monotone"
              dataKey="despesas"
              stroke="#F43F5E"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#glowDespesas)"
            />

            <Area
              name="Lucro Líquido"
              type="monotone"
              dataKey="lucro"
              stroke="#8B5CF6"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#glowLucro)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
