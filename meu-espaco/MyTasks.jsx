import React, { useState } from 'react';
import { List, CheckSquare, Calendar as CalendarIcon, Search, Plus, Trash2, Edit2, CheckCircle2, Circle, AlertTriangle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['Trabalho', 'Pessoal', 'Financeiro', 'Saúde'];
const PRIORITIES = ['Alta', 'Média', 'Baixa'];
const STATUSES = ['A Fazer', 'Em Andamento', 'Concluído'];

export default function MyTasks({
  tasks = [],
  onAddTask,
  onUpdateTask,
  onDeleteTask
}) {
  const [viewTab, setViewTab] = useState('list'); // 'list' | 'kanban' | 'calendar'
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState('Todos');
  const [filterCategory, setFilterCategory] = useState('Todos');

  // Quick add states
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Trabalho');
  const [newPriority, setNewPriority] = useState('Média');
  const [newDueDate, setNewDueDate] = useState(() => new Date().toISOString().substring(0, 10));

  // Edit task state
  const [editingTask, setEditingTask] = useState(null);

  // Filtered tasks
  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
                          (t.description || '').toLowerCase().includes(search.toLowerCase());
    const matchesPriority = filterPriority === 'Todos' || t.priority === filterPriority;
    const matchesCategory = filterCategory === 'Todos' || t.category === filterCategory;
    return matchesSearch && matchesPriority && matchesCategory;
  });

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddTask({
      id: Date.now(),
      title: newTitle.trim(),
      category: newCategory,
      priority: newPriority,
      dueDate: newDueDate,
      status: 'A Fazer',
      description: ''
    });

    setNewTitle('');
  };

  const handleToggleComplete = (task) => {
    onUpdateTask({
      ...task,
      status: task.status === 'Concluído' ? 'A Fazer' : 'Concluído'
    });
  };

  const handleAdvanceStatus = (task) => {
    const currentIndex = STATUSES.indexOf(task.status);
    if (currentIndex !== -1 && currentIndex < STATUSES.length - 1) {
      onUpdateTask({
        ...task,
        status: STATUSES[currentIndex + 1]
      });
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Alta': return 'bg-rose-500/10 border-rose-500/20 text-rose-400';
      case 'Média': return 'bg-amber-500/10 border-amber-500/20 text-amber-400';
      case 'Baixa': return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
      default: return 'bg-slate-900 text-slate-500 border-slate-800';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Trabalho': return 'bg-blue-500/10 border-blue-500/20 text-axion-blue';
      case 'Pessoal': return 'bg-purple-500/10 border-purple-500/20 text-axion-purple';
      case 'Financeiro': return 'bg-violet-500/10 border-violet-500/20 text-violet-400';
      case 'Saúde': return 'bg-cyan-500/10 border-cyan-500/20 text-axion-cyan';
      default: return 'bg-slate-900 text-slate-500';
    }
  };

  // Simple monthly calendar generation
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const calendarDays = [];

  for (let i = 0; i < firstDayIndex; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= totalDays; i++) {
    calendarDays.push(i);
  }

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  return (
    <div className="bg-axion-secondary border border-slate-850 rounded-2xl p-5 shadow-lg space-y-4 text-left">
      
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-850 pb-3">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-4 h-4 text-axion-blue" />
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Tarefas Pessoais e Trabalho</h3>
        </div>

        {/* View Switches */}
        <div className="flex bg-slate-950 p-1 border border-slate-850 rounded-xl shrink-0">
          <button
            onClick={() => setViewTab('list')}
            className={`px-3 py-1 rounded-lg text-[9px] font-extrabold uppercase tracking-wide transition-all cursor-pointer flex items-center gap-1 ${
              viewTab === 'list' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-350'
            }`}
          >
            <List className="w-3 h-3" />
            <span>Lista</span>
          </button>
          <button
            onClick={() => setViewTab('kanban')}
            className={`px-3 py-1 rounded-lg text-[9px] font-extrabold uppercase tracking-wide transition-all cursor-pointer flex items-center gap-1 ${
              viewTab === 'kanban' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-350'
            }`}
          >
            <CheckSquare className="w-3 h-3" />
            <span>Kanban</span>
          </button>
          <button
            onClick={() => setViewTab('calendar')}
            className={`px-3 py-1 rounded-lg text-[9px] font-extrabold uppercase tracking-wide transition-all cursor-pointer flex items-center gap-1 ${
              viewTab === 'calendar' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-350'
            }`}
          >
            <CalendarIcon className="w-3 h-3" />
            <span>Calendário</span>
          </button>
        </div>
      </div>

      {/* Quick Add Form */}
      <form onSubmit={handleCreateTask} className="grid grid-cols-1 sm:grid-cols-4 gap-2 bg-slate-950/45 p-3 border border-slate-850 rounded-xl">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Adicionar nova tarefa..."
          className="sm:col-span-2 px-3 py-1.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700"
        />
        <div className="grid grid-cols-3 gap-1 sm:col-span-2">
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="px-2 py-1.5 bg-slate-900 border border-slate-800 text-[10px] font-bold uppercase rounded-xl text-slate-200 cursor-pointer focus:outline-none"
          >
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
            className="px-2 py-1.5 bg-slate-900 border border-slate-800 text-[10px] font-bold uppercase rounded-xl text-slate-200 cursor-pointer focus:outline-none"
          >
            {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
          <button
            type="submit"
            className="bg-axion-blue hover:bg-blue-600 text-white text-[10px] font-extrabold uppercase rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Criar</span>
          </button>
        </div>
      </form>

      {/* Search and Filters Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/30 border border-slate-850 p-3.5 rounded-xl">
        <div className="relative flex-1 text-left min-w-[150px]">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por termo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 focus:border-axion-blue text-xs rounded-xl pl-9 pr-3 py-1.5 text-slate-200 outline-none transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Priority filter */}
          <div className="flex items-center gap-1 bg-slate-950 border border-slate-850 rounded-xl px-2.5 py-1 text-[10px] text-slate-450 font-bold uppercase">
            <span className="text-slate-500">Prioridade:</span>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="bg-transparent border-none text-slate-250 outline-none cursor-pointer"
            >
              <option value="Todos">Todas</option>
              {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          {/* Category filter */}
          <div className="flex items-center gap-1 bg-slate-950 border border-slate-850 rounded-xl px-2.5 py-1 text-[10px] text-slate-450 font-bold uppercase">
            <span className="text-slate-500">Categoria:</span>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-transparent border-none text-slate-250 outline-none cursor-pointer"
            >
              <option value="Todos">Todas</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Main Switch Layout Panels */}
      <AnimatePresence mode="wait">
        {viewTab === 'list' && (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2 max-h-[300px] overflow-y-auto pr-1"
          >
            {filteredTasks.map((t) => {
              const isCompleted = t.status === 'Concluído';

              return (
                <div
                  key={t.id}
                  className="flex items-center justify-between p-3 bg-slate-950/45 border border-slate-850 rounded-xl hover:border-slate-750 transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      onClick={() => handleToggleComplete(t)}
                      className="text-slate-500 hover:text-axion-blue transition-colors cursor-pointer shrink-0"
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-500/10" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>

                    <div className="min-w-0 text-left">
                      <span className={`text-xs font-bold block truncate ${isCompleted ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                        {t.title}
                      </span>
                      <span className="text-[9px] text-slate-500 font-mono tracking-wider">
                        Prazo: {new Date(t.dueDate + 'T12:00:00').toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold border uppercase tracking-wider ${getCategoryColor(t.category)}`}>
                      {t.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold border uppercase tracking-wider ${getPriorityColor(t.priority)}`}>
                      {t.priority}
                    </span>
                    
                    <button
                      onClick={() => onDeleteTask(t.id)}
                      className="p-1 rounded text-slate-600 hover:text-rose-455 transition-colors cursor-pointer"
                      title="Excluir"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}

            {filteredTasks.length === 0 && (
              <div className="text-center py-10 text-[10px] text-slate-655 font-bold uppercase tracking-wider">
                Nenhuma tarefa pendente nesta visualização.
              </div>
            )}
          </motion.div>
        )}

        {viewTab === 'kanban' && (
          <motion.div
            key="kanban"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
          >
            {STATUSES.map((status) => {
              const statusTasks = filteredTasks.filter(t => t.status === status);

              return (
                <div key={status} className="bg-slate-950/40 border border-slate-850 p-3 rounded-xl space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-2">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">{status}</span>
                    <span className="px-1.5 py-0.5 bg-slate-900 border border-slate-850 rounded text-[9px] font-bold text-slate-500 font-mono">
                      {statusTasks.length}
                    </span>
                  </div>

                  <div className="space-y-2.5 max-h-[250px] overflow-y-auto pr-1">
                    {statusTasks.map((t) => (
                      <div
                        key={t.id}
                        className="bg-slate-900/60 border border-slate-850/80 p-3 rounded-lg hover:border-slate-700 transition-colors text-left space-y-2 relative group"
                      >
                        <div className="space-y-1">
                          <span className={`text-[11px] font-bold block ${status === 'Concluído' ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                            {t.title}
                          </span>
                          <span className="block text-[8px] font-mono text-slate-500">
                            Até: {new Date(t.dueDate + 'T12:00:00').toLocaleDateString('pt-BR')}
                          </span>
                        </div>

                        <div className="flex justify-between items-center pt-1.5 border-t border-slate-850/40">
                          <div className="flex items-center gap-1">
                            <span className={`px-1.5 py-0.5 rounded text-[7px] font-extrabold uppercase border ${getCategoryColor(t.category)}`}>
                              {t.category}
                            </span>
                          </div>

                          {status !== 'Concluído' ? (
                            <button
                              onClick={() => handleAdvanceStatus(t)}
                              className="p-1 rounded bg-slate-950 hover:bg-slate-800 border border-slate-850 text-slate-400 hover:text-white transition-colors cursor-pointer"
                              title="Avançar status"
                            >
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          ) : (
                            <span className="text-[8px] font-extrabold text-emerald-450 uppercase">Ok</span>
                          )}
                        </div>
                      </div>
                    ))}

                    {statusTasks.length === 0 && (
                      <div className="text-center py-6 text-[9px] text-slate-655 font-bold uppercase tracking-wider">
                        Vazio
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}

        {viewTab === 'calendar' && (
          <motion.div
            key="calendar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Header of month */}
            <div className="text-xs font-extrabold text-white text-center uppercase tracking-wider">
              {monthNames[month]} {year}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 bg-slate-950/45 p-2 border border-slate-850 rounded-xl text-[9px] font-mono font-bold text-slate-500 uppercase text-center select-none">
              <div>Dom</div><div>Seg</div><div>Ter</div><div>Qua</div><div>Qui</div><div>Sex</div><div>Sáb</div>
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {calendarDays.map((day, idx) => {
                if (day === null) {
                  return <div key={`empty-${idx}`} className="aspect-square bg-slate-950/10 rounded-lg" />;
                }

                // Check tasks due on this day
                const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const dayTasks = tasks.filter(t => t.dueDate === dayStr);

                return (
                  <div
                    key={`day-${day}`}
                    className="aspect-square bg-slate-900 border border-slate-850/60 hover:border-slate-700 rounded-lg p-1.5 flex flex-col justify-between items-center relative transition-colors"
                  >
                    <span className="text-[10px] font-bold text-slate-400">{day}</span>
                    {dayTasks.length > 0 && (
                      <span className="w-2 h-2 rounded-full bg-axion-blue animate-pulse" title={`${dayTasks.length} tarefas pendentes`} />
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
