import React from 'react';
import { motion } from 'framer-motion';
import { Users, BarChart3, TrendingUp, DollarSign, Target, Landmark, Compass, Award } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';
import CountUp from 'react-countup';

// Safe CountUp resolver
const CountUpComponent = (typeof CountUp === 'function' || typeof CountUp === 'string')
  ? CountUp
  : (CountUp?.default || null);

export default function CRMDashboard({ leads = [] }) {
  // 1. KPI Calculations
  const totalLeads = leads.length;
  
  // Leads created in June (Jun)
  const leadsThisMonth = leads.filter(l => 
    l.timeline && l.timeline.some(t => t.time.includes('Jun'))
  ).length;

  const wonLeads = leads.filter(l => l.status === 'Fechado Ganho');
  const lostLeads = leads.filter(l => l.status === 'Fechado Perdido');
  const conversionRate = Math.round((wonLeads.length / Math.max(1, wonLeads.length + lostLeads.length)) * 100);

  const openDeals = leads.filter(l => l.status !== 'Fechado Ganho' && l.status !== 'Fechado Perdido');
  const totalOpenDealsCount = openDeals.length;

  // Expected (weighted) Revenue: Sum of (Value * Probability / 100) for open deals
  const expectedRevenue = openDeals.reduce((sum, l) => 
    sum + Math.round((l.value * (l.probability || 0)) / 100), 0
  );

  // Closed Revenue: Sum of Won deals values
  const closedRevenue = wonLeads.reduce((sum, l) => sum + l.value, 0);

  // 2. Chart Data: Monthly Leads (Mocked over the last months, ending with current count)
  const monthlyLeadsData = [
    { name: 'Jan', leads: 12 },
    { name: 'Fev', leads: 18 },
    { name: 'Mar', leads: 24 },
    { name: 'Abr', leads: 20 },
    { name: 'Mai', leads: 32 },
    { name: 'Jun', leads: totalLeads } // Ends with actual current leads count
  ];

  // 3. Chart Data: Source Distribution
  const sourceCounts = leads.reduce((acc, lead) => {
    const src = lead.source || 'Outro';
    acc[src] = (acc[src] || 0) + 1;
    return acc;
  }, {});

  const sourceData = Object.entries(sourceCounts).map(([name, count]) => ({
    name,
    value: Math.round((count / totalLeads) * 100)
  }));

  const COLORS = ['#3B82F6', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B'];

  // 4. Chart Data: Expected Revenue by Source
  const revenueBySource = leads.reduce((acc, lead) => {
    const src = lead.source || 'Outro';
    acc[src] = (acc[src] || 0) + lead.value;
    return acc;
  }, {});

  const expectedRevenueSourceData = Object.entries(revenueBySource).map(([name, valor]) => ({
    name,
    valor
  }));

  // 5. Chart Data: Funnel Stages
  const stageOrder = ['Novo Lead', 'Qualificação', 'Contato', 'Proposta', 'Negociação', 'Fechado Ganho', 'Fechado Perdido'];
  const funnelData = stageOrder.map((stage) => ({
    name: stage,
    count: leads.filter(l => l.status === stage).length
  }));

  const kpis = [
    { title: 'Total de Leads', value: totalLeads, isCurrency: false, icon: Users, color: 'text-blue-400 border-blue-500/20 bg-blue-500/5' },
    { title: 'Leads do Mês', value: leadsThisMonth, isCurrency: false, icon: BarChart3, color: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/5' },
    { title: 'Conversão Comercial', value: conversionRate, isCurrency: false, isPercentage: true, icon: TrendingUp, color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' },
    { title: 'Negócios Abertos', value: totalOpenDealsCount, isCurrency: false, icon: Target, color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5' },
    { title: 'Receita Prevista (Pond.)', value: expectedRevenue, isCurrency: true, icon: Landmark, color: 'text-amber-400 border-amber-500/20 bg-amber-500/5' },
    { title: 'Receita Fechada', value: closedRevenue, isCurrency: true, icon: DollarSign, color: 'text-purple-400 border-purple-500/20 bg-purple-500/5' }
  ];

  return (
    <div className="space-y-6">
      
      {/* KPIs Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className={`p-4 rounded-2xl border ${kpi.color} shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[110px] select-none`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-slate-455 uppercase tracking-wider">
                  {kpi.title}
                </span>
                <div className="p-1.5 rounded-lg bg-slate-950/40 border border-slate-800 text-inherit">
                  {Icon ? <Icon className="w-3.5 h-3.5" /> : null}
                </div>
              </div>

              <div className="mt-2.5 flex items-baseline">
                {kpi.isCurrency && <span className="text-xs font-bold text-slate-500 mr-0.5">R$</span>}
                <span className="text-xl font-black text-white tracking-tight">
                  {CountUpComponent ? (
                    <CountUpComponent end={kpi.value} separator="." duration={1.2} />
                  ) : (
                    kpi.value.toLocaleString('pt-BR')
                  )}
                </span>
                {kpi.isPercentage && <span className="text-xs font-bold text-slate-400 ml-0.5">%</span>}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recharts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 select-none">
        
        {/* Leads por Mês */}
        <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl p-5 shadow-xl flex flex-col h-[280px]">
          <div className="border-b border-slate-850 pb-2 mb-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4 text-axion-blue" />
              Entrada Mensal de Leads
            </h4>
          </div>
          
          <div className="flex-1 w-full text-[10px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyLeadsData} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={9} fontWeight="bold" tickLine={false} axisLine={false} dy={5} />
                <YAxis stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} dx={-5} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px', fontSize: '10px' }}
                />
                <Bar dataKey="leads" name="Leads" fill="#3B82F6" radius={[4, 4, 0, 0]} maxBarSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribuição por Origem */}
        <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl p-5 shadow-xl flex flex-col h-[280px]">
          <div className="border-b border-slate-850 pb-2 mb-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <Compass className="w-4 h-4 text-axion-cyan" />
              Distribuição por Origem (%)
            </h4>
          </div>

          <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-4 text-[10px] min-h-0">
            <div className="w-36 h-36 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={60}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[9px] font-bold">
              {sourceData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                  <span className="truncate">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Previsão por Origem */}
        <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl p-5 shadow-xl flex flex-col h-[280px]">
          <div className="border-b border-slate-850 pb-2 mb-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <Landmark className="w-4 h-4 text-axion-purple" />
              Previsão de Receita por Origem
            </h4>
          </div>

          <div className="flex-1 w-full text-[10px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expectedRevenueSourceData} margin={{ top: 10, right: 5, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={9} fontWeight="bold" tickLine={false} axisLine={false} dy={5} />
                <YAxis stroke="#64748b" fontSize={9} tickFormatter={(v) => `R$ ${v/1000}k`} tickLine={false} axisLine={false} dx={-5} />
                <Tooltip
                  formatter={(v) => [`R$ ${v.toLocaleString('pt-BR')}`, 'Receita']}
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px', fontSize: '10px' }}
                />
                <Bar dataKey="valor" fill="#8B5CF6" radius={[4, 4, 0, 0]} maxBarSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Funil de Vendas */}
        <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl p-5 shadow-xl flex flex-col h-[280px]">
          <div className="border-b border-slate-850 pb-2 mb-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-405" />
              Volume no Funil de Vendas
            </h4>
          </div>

          <div className="flex-1 w-full text-[10px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ top: 5, right: 10, left: 15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={9} tickLine={false} axisLine={false} dy={4} />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={9} fontWeight="bold" tickLine={false} axisLine={false} dx={-5} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px', fontSize: '10px' }}
                />
                <Bar dataKey="count" name="Leads" fill="#10B981" radius={[0, 4, 4, 0]} maxBarSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
