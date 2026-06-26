import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { Sparkles, TrendingUp, Compass, Landmark, Users } from 'lucide-react';
import { MOCK_CRM_CHARTS } from '../../data/crm';

export default function CRMCharts() {
  const { leadsPorMes, conversaoOrigem, receitaPrevistaOrigem, pipelineEtapas } = MOCK_CRM_CHARTS;

  const COLORS = ['#3B82F6', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B'];

  // Custom tooltips
  const TooltipSimple = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-axion-secondary border border-axion-card rounded-xl p-3 shadow-2xl text-xs select-none">
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-0.5">{label}</p>
          <p className="text-sm font-extrabold text-white">
            {payload[0].value} {payload[0].name === 'leads' ? 'Leads' : 'Contatos'}
          </p>
        </div>
      );
    }
    return null;
  };

  const TooltipRevenue = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-axion-secondary border border-axion-card rounded-xl p-3 shadow-2xl text-xs select-none">
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-0.5">{label}</p>
          <p className="text-sm font-extrabold text-axion-blue">
            R$ {payload[0].value.toLocaleString('pt-BR')}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 select-none">
      
      {/* Leads por Mês (BarChart) */}
      <div className="bg-axion-card/45 border border-axion-card/50 rounded-2xl p-5 shadow-xl flex flex-col h-[280px]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-xs font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-axion-blue" />
              Leads por Mês
            </h4>
            <span className="text-[9px] text-slate-500 font-semibold block mt-0.5">Novos cadastros mensais</span>
          </div>
        </div>
        <div className="flex-1 w-full text-[10px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={leadsPorMes} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={9} fontWeight="600" tickLine={false} axisLine={false} dy={6} />
              <YAxis stroke="#64748b" fontSize={9} fontWeight="500" tickLine={false} axisLine={false} dx={-6} />
              <Tooltip content={<TooltipSimple />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
              <Bar dataKey="leads" fill="#3B82F6" radius={[4, 4, 0, 0]} maxBarSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Conversão por Origem (PieChart) */}
      <div className="bg-axion-card/45 border border-axion-card/50 rounded-2xl p-5 shadow-xl flex flex-col h-[280px]">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h4 className="text-xs font-bold text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-axion-cyan" />
              Distribuição por Origem
            </h4>
            <span className="text-[9px] text-slate-500 font-semibold block mt-0.5">Leads ativos por canal</span>
          </div>
        </div>
        
        <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-4 text-[10px]">
          <div className="w-40 h-40 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={conversaoOrigem}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {conversaoOrigem.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Custom legends grid */}
          <div className="grid grid-cols-2 gap-3 self-center">
            {conversaoOrigem.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="truncate">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Receita Prevista por Origem (BarChart) */}
      <div className="bg-axion-card/45 border border-axion-card/50 rounded-2xl p-5 shadow-xl flex flex-col h-[280px]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-xs font-bold text-white flex items-center gap-2">
              <Landmark className="w-4 h-4 text-axion-purple" />
              Previsão de Receita por Origem
            </h4>
            <span className="text-[9px] text-slate-500 font-semibold block mt-0.5">Soma de valores previstos</span>
          </div>
        </div>
        <div className="flex-1 w-full text-[10px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={receitaPrevistaOrigem} margin={{ top: 10, right: 5, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={9} fontWeight="600" tickLine={false} axisLine={false} dy={6} />
              <YAxis stroke="#64748b" fontSize={9} fontWeight="500" tickLine={false} axisLine={false} tickFormatter={(v) => `R$ ${v/1000}k`} dx={-6} />
              <Tooltip content={<TooltipRevenue />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
              <Bar dataKey="valor" fill="#8B5CF6" radius={[4, 4, 0, 0]} maxBarSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pipeline por Etapa (BarChart) */}
      <div className="bg-axion-card/45 border border-axion-card/50 rounded-2xl p-5 shadow-xl flex flex-col h-[280px]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-xs font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              Volume no Funil de Vendas
            </h4>
            <span className="text-[9px] text-slate-500 font-semibold block mt-0.5">Número de leads por estágio</span>
          </div>
        </div>
        <div className="flex-1 w-full text-[10px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={pipelineEtapas} layout="vertical" margin={{ top: 5, right: 10, left: 15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" horizontal={false} />
              <XAxis type="number" stroke="#64748b" fontSize={9} fontWeight="500" tickLine={false} axisLine={false} dy={4} />
              <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={9} fontWeight="600" tickLine={false} axisLine={false} dx={-6} />
              <Tooltip content={<TooltipSimple />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
              <Bar dataKey="count" fill="#10B981" radius={[0, 4, 4, 0]} maxBarSize={15} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
