import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { CheckSquare, ListTodo, Calendar, Target, TrendingUp, Award } from 'lucide-react';

const COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#06B6D4'];

export default function PersonalDashboard({
  tasks = [],
  events = [],
  goals = []
}) {
  const CountUpComponent = (typeof CountUp === 'function' || typeof CountUp === 'string') 
    ? CountUp 
    : (CountUp?.default || null);

  // KPIs
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Concluído').length;
  const pendingTasks = totalTasks - completedTasks;
  const weeklyEventsCount = events.length; // Active calendar events count
  const activeGoalsCount = goals.filter(g => g.currentValue < g.targetValue).length;

  const productivityRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Chart 1: Tasks by Category (Pie Chart Data)
  const categoriesCount = { Trabalho: 0, Pessoal: 0, Financeiro: 0, Saúde: 0 };
  tasks.forEach(t => {
    if (categoriesCount[t.category] !== undefined) {
      categoriesCount[t.category]++;
    }
  });

  const pieData = Object.entries(categoriesCount)
    .map(([name, value]) => ({ name, value }))
    .filter(item => item.value > 0);

  // Chart 2: Weekly productivity trend (Area Chart Data)
  // Let's create a base trend and inject the live completed count into today
  const weekdaysMap = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const todayIndex = new Date().getDay(); // 0-6
  
  const weeklyData = [
    { name: 'Seg', entregas: 2 },
    { name: 'Ter', entregas: 4 },
    { name: 'Qua', entregas: 3 },
    { name: 'Qui', entregas: 5 },
    { name: 'Sex', entregas: 3 },
    { name: 'Sáb', entregas: 1 },
    { name: 'Dom', entregas: 0 }
  ];

  // Adjust today's data in the trend dynamically using completed tasks
  const todayName = weekdaysMap[todayIndex];
  const todayDataIndex = weeklyData.findIndex(d => d.name === todayName);
  if (todayDataIndex !== -1) {
    weeklyData[todayDataIndex].entregas = completedTasks;
  }

  const renderKPI = (title, value, sub, icon, colorClass, isPercentage = false) => {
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
            {CountUpComponent ? (
              <CountUpComponent
                end={value}
                duration={1.2}
                separator="."
                decimal=","
              />
            ) : (
              <span>{value}</span>
            )}
            {isPercentage && <span className="text-xs font-bold text-slate-450 ml-0.5">%</span>}
          </div>
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wide mt-1 block">{sub}</span>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      {/* KPIs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {renderKPI(
          'Tarefas Concluídas',
          completedTasks,
          'Foco no progresso',
          <CheckSquare className="w-4 h-4 text-emerald-450" />,
          'border-emerald-500/25 text-emerald-450'
        )}
        {renderKPI(
          'Tarefas Pendentes',
          pendingTasks,
          'Aguardando ação',
          <ListTodo className="w-4 h-4 text-axion-blue" />,
          'border-blue-500/25 text-axion-blue'
        )}
        {renderKPI(
          'Compromissos',
          weeklyEventsCount,
          'Total na Agenda',
          <Calendar className="w-4 h-4 text-violet-400" />,
          'border-violet-500/25 text-violet-400'
        )}
        {renderKPI(
          'Metas Ativas',
          activeGoalsCount,
          'Em andamento',
          <Target className="w-4 h-4 text-amber-400" />,
          'border-amber-500/25 text-amber-400'
        )}
        {renderKPI(
          'Produtividade Geral',
          productivityRate,
          'Média Conclusão',
          <TrendingUp className="w-4 h-4 text-cyan-400" />,
          'border-cyan-500/25 text-cyan-400',
          true
        )}
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Area Chart */}
        <div className="lg:col-span-2 bg-axion-secondary border border-slate-850 p-5 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-850 pb-3">
            <TrendingUp className="w-4 h-4 text-axion-blue" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider text-left">Frequência Semanal de Entregas</h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorEntregas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" opacity={0.5} />
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={9} tickLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={9} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0B1020', border: '1px solid #374151', borderRadius: '12px' }}
                  labelClassName="text-slate-400 text-[10px] font-bold font-mono"
                  itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="entregas" stroke="#3B82F6" name="Entregas (Qtd)" fillOpacity={1} fill="url(#colorEntregas)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Pie Chart */}
        <div className="lg:col-span-1 bg-axion-secondary border border-slate-850 p-5 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-850 pb-3">
            <ListTodo className="w-4 h-4 text-axion-blue" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider text-left">Distribuição de Tarefas</h3>
          </div>

          <div className="h-64 w-full flex items-center justify-center relative">
            {pieData.length > 0 ? (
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
                    contentStyle={{ backgroundColor: '#0B1020', border: '1px solid #374151', borderRadius: '12px' }}
                    itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <span className="text-[10px] text-slate-655 font-bold uppercase select-none">Sem dados cadastrados</span>
            )}

            {/* Custom centered label */}
            <div className="absolute flex flex-col items-center justify-center select-none">
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Total</span>
              <span className="text-sm font-black text-white">{totalTasks}</span>
            </div>
          </div>

          {/* Pie Chart Custom Legend */}
          <div className="flex flex-wrap gap-2 justify-center pt-2 max-h-[80px] overflow-y-auto select-none">
            {pieData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
