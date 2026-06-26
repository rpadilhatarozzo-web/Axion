import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, AreaChart, Area } from 'recharts';
import { Folder, CheckCircle, AlertTriangle, ListTodo, ClipboardCheck, Zap, TrendingUp } from 'lucide-react';

const COLORS = ['#3B82F6', '#8B5CF6', '#F59E0B', '#10B981', '#64748B'];

export default function ProjectDashboard({ projects = [], tasks = [] }) {
  // CountUp Safe Import Interop
  const CountUpComponent = (typeof CountUp === 'function' || typeof CountUp === 'string') 
    ? CountUp 
    : (CountUp?.default || null);

  // Stats Calculations
  const today = '2026-06-23'; // Base local system mock date

  const activeProjects = projects.filter(p => !p.arquivado && p.status !== 'Concluído').length;
  const completedProjects = projects.filter(p => p.status === 'Concluído').length;
  const delayedProjects = projects.filter(p => p.status !== 'Concluído' && p.endDate < today).length;
  
  const pendingTasks = tasks.filter(t => t.status !== 'Concluído').length;
  const completedTasks = tasks.filter(t => t.status === 'Concluído').length;
  
  const totalTasks = tasks.length;
  const productivity = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Chart 1: Status Distribution
  const statusCounts = projects.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});

  const chartStatusData = Object.keys(statusCounts).map(status => ({
    name: status,
    value: statusCounts[status]
  }));

  // Chart 2: Tasks by Priority
  const priorityCounts = tasks.reduce((acc, t) => {
    acc[t.priority] = (acc[t.priority] || 0) + 1;
    return acc;
  }, { 'Baixa': 0, 'Média': 0, 'Alta': 0, 'Crítica': 0 });

  const chartPriorityData = Object.keys(priorityCounts).map(priority => ({
    name: priority,
    'Tarefas': priorityCounts[priority]
  }));

  // Chart 3: Weekly Activity (Simulated completions and creations over the past days)
  const chartTimelineData = [
    { name: '17/06', 'Criadas': 2, 'Concluídas': 1 },
    { name: '18/06', 'Criadas': 4, 'Concluídas': 2 },
    { name: '19/06', 'Criadas': 1, 'Concluídas': 3 },
    { name: '20/06', 'Criadas': 3, 'Concluídas': 4 },
    { name: '21/06', 'Criadas': 2, 'Concluídas': 2 },
    { name: '22/06', 'Criadas': 5, 'Concluídas': 3 },
    { name: '23/06', 'Criadas': 1, 'Concluídas': completedTasks } // reative simulation
  ];

  const kpis = [
    {
      id: 'active-proj',
      title: 'Projetos Ativos',
      value: activeProjects,
      icon: Folder,
      color: 'text-axion-blue bg-axion-blue/10 border-axion-blue/20'
    },
    {
      id: 'comp-proj',
      title: 'Projetos Concluídos',
      value: completedProjects,
      icon: CheckCircle,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    },
    {
      id: 'late-proj',
      title: 'Projetos Atrasados',
      value: delayedProjects,
      icon: AlertTriangle,
      color: delayedProjects > 0 
        ? 'text-rose-400 bg-rose-500/10 border-rose-500/20 animate-pulse' 
        : 'text-slate-400 bg-slate-800/20 border-slate-700/30'
    },
    {
      id: 'pend-tasks',
      title: 'Tarefas Pendentes',
      value: pendingTasks,
      icon: ListTodo,
      color: 'text-axion-purple bg-axion-purple/10 border-axion-purple/20'
    },
    {
      id: 'comp-tasks',
      title: 'Tarefas Concluídas',
      value: completedTasks,
      icon: ClipboardCheck,
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
    },
    {
      id: 'prod-perc',
      title: 'Produtividade Média',
      value: productivity,
      suffix: '%',
      icon: Zap,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20'
    }
  ];

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-axion-secondary border border-slate-850 rounded-2xl p-4 flex flex-col justify-between space-y-3 relative overflow-hidden shadow-md"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{kpi.title}</span>
                <div className={`p-1.5 rounded-lg border ${kpi.color}`}>
                  {Icon ? <Icon className="w-3.5 h-3.5" /> : null}
                </div>
              </div>

              <div>
                <span className="text-xl font-extrabold text-slate-100 tracking-tight">
                  {CountUpComponent ? (
                    <CountUpComponent start={0} end={kpi.value} duration={1.5} separator="." decimals={0} />
                  ) : (
                    kpi.value
                  )}
                  {kpi.suffix || ''}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Productivity Flow */}
        <div className="lg:col-span-2 bg-axion-secondary border border-slate-800/80 rounded-2xl p-5 space-y-4 shadow-xl">
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <h4 className="font-extrabold text-xs text-slate-200 uppercase tracking-wide">Fluxo de Atividades</h4>
              <p className="text-[10px] text-slate-500">Tarefas criadas vs. concluídas nos últimos 7 dias</p>
            </div>
            <TrendingUp className="w-4 h-4 text-axion-blue" />
          </div>

          <div className="h-64 w-full text-slate-400 text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartTimelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCriadas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorConcluidas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#475569" strokeWidth={0.5} tickLine={false} />
                <YAxis stroke="#475569" strokeWidth={0.5} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#1F2937', borderRadius: '12px' }}
                  labelStyle={{ color: '#94A3B8', fontWeight: 'bold' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="Criadas" stroke="#3B82F6" strokeWidth={1.5} fillOpacity={1} fill="url(#colorCriadas)" />
                <Area type="monotone" dataKey="Concluídas" stroke="#10B981" strokeWidth={1.5} fillOpacity={1} fill="url(#colorConcluidas)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Status Donut Chart */}
        <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl p-5 space-y-4 shadow-xl">
          <div className="space-y-1">
            <h4 className="font-extrabold text-xs text-slate-200 uppercase tracking-wide">Status dos Projetos</h4>
            <p className="text-[10px] text-slate-500">Distribuição geral dos projetos por fase</p>
          </div>

          <div className="h-64 w-full flex items-center justify-center text-xs">
            {chartStatusData.length === 0 ? (
              <span className="text-[10px] text-slate-600">Sem dados cadastrados</span>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartStatusData}
                    cx="50%"
                    cy="45%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {chartStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111827', borderColor: '#1F2937', borderRadius: '12px' }}
                  />
                  <Legend iconType="circle" layout="horizontal" align="center" verticalAlign="bottom" wrapperStyle={{ fontSize: '9px' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Tasks by Priority Column Chart */}
        <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl p-5 space-y-4 shadow-xl lg:col-span-3">
          <div className="space-y-1">
            <h4 className="font-extrabold text-xs text-slate-200 uppercase tracking-wide">Volume de Tarefas por Prioridade</h4>
            <p className="text-[10px] text-slate-500">Distribuição de carga de tarefas por severidade</p>
          </div>

          <div className="h-48 w-full text-slate-400 text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartPriorityData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#475569" strokeWidth={0.5} tickLine={false} />
                <YAxis stroke="#475569" strokeWidth={0.5} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(30, 41, 59, 0.3)' }}
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#1F2937', borderRadius: '12px' }}
                />
                <Bar dataKey="Tarefas" radius={[8, 8, 0, 0]}>
                  {chartPriorityData.map((entry, index) => {
                    const priorityColor = 
                      entry.name === 'Crítica' ? '#EF4444' :
                      entry.name === 'Alta' ? '#F97316' :
                      entry.name === 'Média' ? '#F59E0B' :
                      '#64748B';
                    return <Cell key={`cell-${index}`} fill={priorityColor} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
