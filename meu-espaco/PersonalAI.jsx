import React from 'react';
import { Sparkles, Calendar, Target, AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PersonalAI({
  tasks = [],
  events = [],
  goals = []
}) {
  // Generate smart insights dynamically from current states!
  const insights = [];

  const highPriorityPending = tasks.filter(t => t.priority === 'Alta' && t.status !== 'Concluído');
  const todayStr = new Date().toISOString().substring(0, 10);
  const overdueTasks = tasks.filter(t => t.dueDate < todayStr && t.status !== 'Concluído');
  const upcomingMeetings = events.filter(ev => ev.startDateTime.startsWith(todayStr));
  const closeGoals = goals.filter(g => {
    const percent = (g.currentValue / g.targetValue) * 100;
    return percent >= 80 && percent < 100;
  });

  // 1. Overdue Alert
  if (overdueTasks.length > 0) {
    insights.push({
      id: 'ai-overdue',
      type: 'warning',
      title: 'Tarefa Atrasada Identificada',
      text: `A tarefa "${overdueTasks[0].title}" está com prazo expirado (venceu em ${new Date(overdueTasks[0].dueDate + 'T12:00:00').toLocaleDateString('pt-BR')}).`,
      icon: <AlertTriangle className="w-4 h-4 text-rose-455" />
    });
  }

  // 2. High priority focus
  if (highPriorityPending.length > 0) {
    insights.push({
      id: 'ai-high',
      type: 'focus',
      title: 'Prioridade Alta Hoje',
      text: `Foco total necessário: Você possui a tarefa "${highPriorityPending[0].title}" pendente com prioridade máxima.`,
      icon: <Sparkles className="w-4 h-4 text-axion-cyan animate-pulse" />
    });
  }

  // 3. Upcoming Meetings today
  if (upcomingMeetings.length > 0) {
    const meetTime = new Date(upcomingMeetings[0].startDateTime).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    insights.push({
      id: 'ai-meeting',
      type: 'meeting',
      title: 'Compromisso Próximo',
      text: `A reunião "${upcomingMeetings[0].title}" está agendada para hoje às ${meetTime} (${upcomingMeetings[0].location}).`,
      icon: <Calendar className="w-4 h-4 text-axion-blue" />
    });
  }

  // 4. Goals near completion
  if (closeGoals.length > 0) {
    const pct = Math.round((closeGoals[0].currentValue / closeGoals[0].targetValue) * 100);
    insights.push({
      id: 'ai-goal',
      type: 'goal',
      title: 'Meta Próxima da Conclusão',
      text: `A meta "${closeGoals[0].title}" atingiu ${pct}% de progresso. Faltam poucos aportes / ações!`,
      icon: <Target className="w-4 h-4 text-emerald-450" />
    });
  }

  // Fallbacks if no live triggers exist
  if (insights.length === 0) {
    insights.push({
      id: 'ai-fallback-1',
      type: 'focus',
      title: 'Dia Organizado',
      text: 'Parabéns, você não possui nenhuma tarefa atrasada ou pendência urgente listada no assistente IA.',
      icon: <ShieldCheck className="w-4 h-4 text-emerald-450" />
    });
    insights.push({
      id: 'ai-fallback-2',
      type: 'goal',
      title: 'Planejamento Pessoal',
      text: 'Mantenha suas metas semanais atualizadas. Registrar progresso ajuda o IA Copilot a calibrar insights de produtividade.',
      icon: <Target className="w-4 h-4 text-axion-purple" />
    });
  }

  const getInsightColor = (type) => {
    switch (type) {
      case 'warning': return 'border-rose-500/15 bg-rose-500/5 hover:border-rose-500/30';
      case 'focus': return 'border-cyan-500/15 bg-cyan-500/5 hover:border-cyan-500/30';
      case 'meeting': return 'border-blue-500/15 bg-blue-500/5 hover:border-blue-500/30';
      case 'goal': return 'border-emerald-500/15 bg-emerald-500/5 hover:border-emerald-500/30';
      default: return 'border-slate-800 bg-slate-900/40 hover:border-slate-700';
    }
  };

  return (
    <div className="bg-axion-secondary border border-slate-855 rounded-2xl p-5 shadow-lg space-y-4 text-left h-full flex flex-col justify-between">
      
      <div className="space-y-4 flex-1">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-850 pb-3 select-none">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-axion-cyan animate-pulse" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">IA Pessoal — Assistente de Produtividade</h3>
          </div>
          <span className="text-[8px] bg-axion-cyan/10 border border-axion-cyan/20 text-axion-cyan font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
            Smart Agent
          </span>
        </div>

        {/* AI Recommendations Cards list */}
        <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
          {insights.map((insight, idx) => (
            <motion.div
              key={insight.id || idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`p-3.5 border rounded-xl flex items-start gap-3.5 transition-all ${getInsightColor(insight.type)}`}
            >
              <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-850 shrink-0">
                {insight.icon}
              </div>

              <div className="space-y-1 text-left min-w-0">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-100 block">
                  {insight.title}
                </span>
                <p className="text-[10.5px] leading-relaxed text-slate-350 font-medium select-text">
                  {insight.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
