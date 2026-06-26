import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Clock, Calendar, Users, ShieldAlert, Check } from 'lucide-react';

export default function ProjectAlerts({ projects = [], tasks = [], milestones = [] }) {
  const today = '2026-06-23'; // Base local system date

  // 1. Delayed Projects
  const delayedProjectsList = projects.filter(
    (p) => !p.arquivado && p.status !== 'Concluído' && p.endDate < today
  );

  // 2. Overdue Tasks
  const overdueTasksList = tasks.filter(
    (t) => t.status !== 'Concluído' && t.dueDate < today
  );

  // 3. Approaching Milestones (Next 5 days)
  const approachingMilestonesList = milestones.filter((m) => {
    if (m.completed) return false;
    const diffTime = new Date(m.dueDate).getTime() - new Date(today).getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 5;
  });

  // 4. Overloaded Team Members (Assigned 3 or more active tasks)
  const activeTasksCount = tasks.reduce((acc, t) => {
    if (t.status !== 'Concluído' && t.responsible) {
      acc[t.responsible] = (acc[t.responsible] || 0) + 1;
    }
    return acc;
  }, {});

  const overloadedList = Object.keys(activeTasksCount)
    .filter((name) => activeTasksCount[name] >= 3)
    .map((name) => ({
      name,
      tasksCount: activeTasksCount[name]
    }));

  const hasAlerts = 
    delayedProjectsList.length > 0 ||
    overdueTasksList.length > 0 ||
    approachingMilestonesList.length > 0 ||
    overloadedList.length > 0;

  return (
    <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl p-5 space-y-5 shadow-xl">
      <div className="space-y-1">
        <h4 className="font-extrabold text-xs text-slate-200 uppercase tracking-wide">Alertas de Atenção Operacional</h4>
        <p className="text-[10px] text-slate-500">Eventos críticos de prazos, alocação e entregas sob risco</p>
      </div>

      <div className="space-y-3.5">
        {!hasAlerts ? (
          <div className="flex flex-col items-center justify-center p-8 border border-dashed border-emerald-950/40 rounded-xl bg-emerald-500/5 text-center space-y-2">
            <Check className="w-6 h-6 text-emerald-400" />
            <h5 className="font-bold text-xs text-emerald-400">Operação em Dia</h5>
            <p className="text-[10px] text-slate-500">Sem projetos atrasados, tarefas vencidas ou membros sobrecarregados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {/* Delayed Projects */}
              {delayedProjectsList.map((p) => (
                <motion.div
                  key={`delay-proj-${p.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-3 p-3.5 bg-rose-500/5 border border-rose-500/15 rounded-xl shadow-sm text-xs relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-rose-500 animate-pulse" />
                  <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20 shrink-0">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-extrabold text-slate-250">Projeto Atrasado</h5>
                    <p className="text-slate-400 leading-normal">
                      O projeto <strong className="text-white">"{p.name}"</strong> ultrapassou o prazo limite ({p.endDate.split('-').reverse().join('/')}) e permanece pendente.
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Overdue Tasks */}
              {overdueTasksList.map((t) => (
                <motion.div
                  key={`overdue-task-${t.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-3 p-3.5 bg-orange-500/5 border border-orange-500/15 rounded-xl shadow-sm text-xs relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500" />
                  <div className="p-1.5 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-extrabold text-slate-250">Tarefa Vencida</h5>
                    <p className="text-slate-400 leading-normal">
                      A tarefa <strong className="text-white">"{t.title}"</strong> sob responsabilidade de <span className="text-slate-300 font-semibold">{t.responsible}</span> está atrasada desde {t.dueDate.split('-').reverse().slice(0, 2).join('/')}.
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Approaching Milestones */}
              {approachingMilestonesList.map((m) => (
                <motion.div
                  key={`milestone-${m.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-3 p-3.5 bg-amber-500/5 border border-amber-500/15 rounded-xl shadow-sm text-xs relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500" />
                  <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-extrabold text-slate-250">Marco Próximo</h5>
                    <p className="text-slate-400 leading-normal">
                      O marco de entrega <strong className="text-white">"{m.title}"</strong> expira em breve ({m.dueDate.split('-').reverse().join('/')}).
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Overloaded Members */}
              {overloadedList.map((m) => (
                <motion.div
                  key={`overload-${m.name}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-3 p-3.5 bg-purple-500/5 border border-purple-500/15 rounded-xl shadow-sm text-xs relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500" />
                  <div className="p-1.5 rounded-lg bg-purple-500/10 text-axion-purple border border-purple-500/20 shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="font-extrabold text-slate-250">Sobrecarga de Equipe</h5>
                    <p className="text-slate-400 leading-normal">
                      <strong className="text-white">{m.name}</strong> está com carga de trabalho crítica com <span className="text-axion-purple font-extrabold">{m.tasksCount} tarefas ativas</span> pendentes de conclusão.
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
