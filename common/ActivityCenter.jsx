import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckSquare, Calendar, RefreshCw, ChevronRight, Play, Check } from 'lucide-react';

const INITIAL_TASKS = [
  { id: 1, title: 'Revisar faturamento Filial Norte', done: false, type: 'finance' },
  { id: 2, title: 'Responder ticket Ryan Ventures', done: false, type: 'crm' },
  { id: 3, title: 'Aprovar orçamento licenças AWS', done: true, type: 'system' },
];

const UPCOMING_EVENTS = [
  { id: 1, title: 'Daily Scrum - Dev Team', time: '09:00 - 09:30', tag: 'Reunião' },
  { id: 2, title: 'Planejamento Financeiro Q3', time: '14:00 - 15:00', tag: 'Estratégico' }
];

export default function ActivityCenter() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [activeSubTab, setActiveSubTab] = useState('tasks');

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <div className="p-5 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
            {CheckSquare ? <CheckSquare className="w-4.5 h-4.5 text-axion-blue" /> : null}
            Centro de Atividades
          </h3>
          <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-0.5 shrink-0 select-none">
            <button
              onClick={() => setActiveSubTab('tasks')}
              className={`px-2.5 py-1 rounded text-[9px] font-bold transition-all cursor-pointer ${
                activeSubTab === 'tasks' ? 'bg-axion-card text-white border border-slate-800 shadow' : 'text-slate-500'
              }`}
            >
              Tarefas
            </button>
            <button
              onClick={() => setActiveSubTab('events')}
              className={`px-2.5 py-1 rounded text-[9px] font-bold transition-all cursor-pointer ${
                activeSubTab === 'events' ? 'bg-axion-card text-white border border-slate-800 shadow' : 'text-slate-500'
              }`}
            >
              Agenda
            </button>
          </div>
        </div>

        {/* Tab contents */}
        <AnimatePresence mode="wait">
          {activeSubTab === 'tasks' ? (
            <motion.div
              key="tasks-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="space-y-2.5"
            >
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-axion-card/50 border border-slate-850 hover:border-slate-800 transition-all text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Circle checkbox */}
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`w-4.5 h-4.5 rounded-full border transition-all cursor-pointer flex items-center justify-center shrink-0 ${
                        task.done
                          ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                          : 'border-slate-700 hover:border-axion-blue'
                      }`}
                    >
                      {task.done && Check && <Check className="w-3 h-3" />}
                    </button>
                    <span className={`font-semibold truncate transition-all ${
                      task.done ? 'text-slate-550 line-through' : 'text-slate-200'
                    }`}>
                      {task.title}
                    </span>
                  </div>

                  {/* Task category type badge */}
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold border uppercase shrink-0 ${
                    task.type === 'finance'
                      ? 'bg-rose-500/10 border-rose-500/20 text-rose-450'
                      : task.type === 'crm'
                      ? 'bg-axion-blue/10 border-axion-blue/20 text-axion-blue'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}>
                    {task.type}
                  </span>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="events-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="space-y-2.5"
            >
              {UPCOMING_EVENTS.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-axion-card/50 border border-slate-850 hover:border-slate-800 transition-all text-xs"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 bg-slate-900 border border-slate-850 text-axion-purple rounded-lg shrink-0">
                      {Calendar ? <Calendar className="w-4 h-4" /> : null}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-200 truncate">{event.title}</p>
                      <span className="text-[9px] text-slate-500 mt-0.5 block">{event.time}</span>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded-full text-[8px] font-extrabold bg-axion-purple/10 border border-axion-purple/20 text-axion-purple shrink-0 uppercase tracking-wider">
                    {event.tag}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
