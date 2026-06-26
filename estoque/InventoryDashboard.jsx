import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { Package, DollarSign, TrendingUp, AlertTriangle, RefreshCw, BarChart2 } from 'lucide-react';

const COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4', '#EC4899'];

export default function InventoryDashboard({
  products = [],
  movements = [],
  categories = []
}) {
  const CountUpComponent = (typeof CountUp === 'function' || typeof CountUp === 'string') 
    ? CountUp 
    : (CountUp?.default || null);

  // Filter out archived products for KPIs
  const activeProducts = products.filter(p => !p.arquivado);

  // Calculations
  const totalProducts = activeProducts.length;
  const totalUnits = activeProducts.reduce((acc, p) => acc + p.estoqueAtual, 0);
  const totalCostValue = activeProducts.reduce((acc, p) => acc + (p.estoqueAtual * p.precoCusto), 0);
  const totalSaleValue = activeProducts.reduce((acc, p) => acc + (p.estoqueAtual * p.precoVenda), 0);
  
  const lowStockProducts = activeProducts.filter(p => p.estoqueAtual < p.estoqueMinimo || p.estoqueAtual === 0).length;
  const noTurnoverProducts = activeProducts.filter(p => p.semGiroDias >= 90).length;

  const totalEntries = movements.filter(m => m.type === 'Entrada').reduce((acc, m) => acc + m.quantity, 0);
  const totalExits = movements.filter(m => m.type === 'Saída').reduce((acc, m) => acc + m.quantity, 0);

  // 1. Value by Category (Pie Chart Data)
  const categoryValues = {};
  categories.forEach(cat => {
    categoryValues[cat] = 0;
  });
  activeProducts.forEach(p => {
    const value = p.estoqueAtual * p.precoVenda;
    categoryValues[p.categoria] = (categoryValues[p.categoria] || 0) + value;
  });
  
  const pieData = Object.entries(categoryValues)
    .map(([name, value]) => ({ name, value }))
    .filter(item => item.value > 0);

  // 2. Entries vs Exits Trend (Area Chart Data)
  const movementDates = {};
  movements.forEach(m => {
    const dateFormatted = m.date;
    if (!movementDates[dateFormatted]) {
      movementDates[dateFormatted] = { date: dateFormatted, entradas: 0, saidas: 0 };
    }
    if (m.type === 'Entrada') {
      movementDates[dateFormatted].entradas += m.quantity;
    } else if (m.type === 'Saída') {
      movementDates[dateFormatted].saidas += m.quantity;
    }
  });

  const areaData = Object.values(movementDates)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map(item => ({
      ...item,
      // Format date for chart display e.g. "01/06"
      displayDate: (() => {
        const parts = item.date.split('-');
        if (parts.length === 3) return `${parts[2]}/${parts[1]}`;
        return item.date;
      })()
    }));

  // 3. Stock Levels vs Minimum limits (Horizontal Bar Chart Data)
  const barData = activeProducts
    .slice(0, 8) // Limit to top 8 items for visual quality
    .map(p => ({
      name: p.name.length > 15 ? p.name.substring(0, 15) + '...' : p.name,
      'Estoque Atual': p.estoqueAtual,
      'Estoque Mínimo': p.estoqueMinimo
    }));

  const renderKPI = (title, value, sub, icon, colorClass, isCurrency = false) => {
    return (
      <motion.div
        whileHover={{ y: -3 }}
        className="bg-axion-secondary border border-slate-850 hover:border-slate-750 p-5 rounded-2xl flex flex-col justify-between min-h-[110px] transition-all relative overflow-hidden text-left"
      >
        <div className="absolute -right-6 -bottom-6 w-20 h-20 rounded-full bg-slate-900/10 filter blur-xl opacity-20" />
        <div className="flex items-center justify-between shrink-0">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{title}</span>
          <div className={`p-1.5 rounded-lg border bg-slate-900/60 ${colorClass}`}>
            {icon}
          </div>
        </div>

        <div className="mt-3">
          <div className="text-xl font-black text-white tracking-tight flex items-baseline">
            {isCurrency && <span className="text-xs font-bold text-slate-400 mr-1">R$</span>}
            {CountUpComponent ? (
              <CountUpComponent
                end={value}
                duration={1.2}
                separator="."
                decimal=","
                decimals={isCurrency ? 2 : 0}
              />
            ) : (
              <span>{isCurrency ? value.toLocaleString('pt-BR') : value}</span>
            )}
          </div>
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wide mt-1 block">{sub}</span>
        </div>
      </motion.div>
    );
  };

  const formatCurrencyTooltip = (value) => {
    return [`R$ ${Number(value).toLocaleString('pt-BR')}`, 'Valor Comercial'];
  };

  return (
    <div className="space-y-6">
      {/* KPIs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {renderKPI(
          'Total de Itens',
          totalProducts,
          `${totalUnits} unidades físicas`,
          <Package className="w-4 h-4 text-axion-blue" />,
          'border-blue-500/25 text-axion-blue'
        )}
        {renderKPI(
          'Valor a Preço de Custo',
          totalCostValue,
          'Capital Imobilizado',
          <DollarSign className="w-4 h-4 text-emerald-450" />,
          'border-emerald-500/25 text-emerald-450',
          true
        )}
        {renderKPI(
          'Valor a Preço de Venda',
          totalSaleValue,
          'Retorno Projetado',
          <TrendingUp className="w-4 h-4 text-violet-400" />,
          'border-violet-500/25 text-violet-400',
          true
        )}
        {renderKPI(
          'Estoque Crítico / Baixo',
          lowStockProducts,
          'Reposição Necessária',
          <AlertTriangle className="w-4 h-4 text-rose-400" />,
          'border-rose-500/25 text-rose-400 shadow-rose-500/5'
        )}
        {renderKPI(
          'Giro Mensal',
          totalEntries,
          `+${totalEntries} entradas | -${totalExits} saídas`,
          <RefreshCw className="w-4 h-4 text-amber-400" />,
          'border-amber-500/25 text-amber-400'
        )}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart 1: Entries vs Exits Trend */}
        <div className="lg:col-span-2 bg-axion-secondary border border-slate-850 p-5 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-850 pb-3">
            <BarChart2 className="w-4 h-4 text-axion-blue" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider text-left">Giro e Fluxo de Mercadorias (Entradas vs Saídas)</h3>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorEntradas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorSaidas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" opacity={0.5} />
                <XAxis dataKey="displayDate" stroke="#9CA3AF" fontSize={9} tickLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={9} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0B1020', border: '1px solid #374151', borderRadius: '12px' }}
                  labelClassName="text-slate-400 text-[10px] font-bold font-mono"
                  itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                />
                <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="entradas" stroke="#10B981" name="Entradas (Qtd)" fillOpacity={1} fill="url(#colorEntradas)" strokeWidth={2} />
                <Area type="monotone" dataKey="saidas" stroke="#EF4444" name="Saídas (Qtd)" fillOpacity={1} fill="url(#colorSaidas)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Value by Category (Pie Chart) */}
        <div className="lg:col-span-1 bg-axion-secondary border border-slate-850 p-5 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-850 pb-3">
            <DollarSign className="w-4 h-4 text-axion-blue" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider text-left">Valor Comercial por Categoria</h3>
          </div>

          <div className="h-64 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={formatCurrencyTooltip}
                  contentStyle={{ backgroundColor: '#0B1020', border: '1px solid #374151', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Custom overlay centered label for Pie Chart */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Valor Geral</span>
              <span className="text-[12px] font-black text-white">R$ {(totalSaleValue / 1000).toFixed(1)}k</span>
            </div>
          </div>

          {/* Pie Chart Custom Legend */}
          <div className="flex flex-wrap gap-2 justify-center pt-2 max-h-[80px] overflow-y-auto">
            {pieData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Physical levels comparison */}
        <div className="lg:col-span-3 bg-axion-secondary border border-slate-850 p-5 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-850 pb-3">
            <Package className="w-4 h-4 text-axion-blue" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider text-left">Comparativo de Níveis Físicos vs Limites de Segurança (Primeiros 8 Produtos)</h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" opacity={0.5} />
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={9} tickLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={9} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0B1020', border: '1px solid #374151', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                />
                <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', paddingTop: '10px' }} />
                <Bar dataKey="Estoque Atual" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Estoque Mínimo" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
