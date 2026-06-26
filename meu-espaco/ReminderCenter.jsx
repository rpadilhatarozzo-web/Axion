import React, { useState } from 'react';
import { BellRing, Plus, Trash2, CheckCircle2, Circle, Clock, Save, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ReminderCenter({
  reminders = [],
  onAddReminder,
  onToggleReminder,
  onDeleteReminder
}) {
  const [filter, setFilter] = useState('Pendente'); // 'Pendente' | 'Concluído' | 'Todos'
  const [newText, setNewText] = useState('');
  const [newTime, setNewTime] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!newText.trim()) return;

    onAddReminder({
      id: Date.now(),
      text: newText.trim(),
      completed: false,
      time: newTime.trim() || 'Sem prazo'
    });

    setNewText('');
    setNewTime('');
  };

  const filteredReminders = reminders.filter(r => {
    if (filter === 'Pendente') return !r.completed;
    if (filter === 'Concluído') return r.completed;
    return true; // 'Todos'
  });

  return (
    <div className="bg-axion-secondary border border-slate-850 rounded-2xl p-5 shadow-lg space-y-4 text-left h-full flex flex-col justify-between">
      
      <div className="space-y-4 flex-1">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-850 pb-3">
          <div className="flex items-center gap-2">
            <BellRing className="w-4 h-4 text-axion-blue animate-bounce-slow" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Lembretes Rápidos</h3>
          </div>

          {/* Tab Filter buttons */}
          <div className="flex bg-slate-950 p-1 border border-slate-850 rounded-xl select-none">
            {['Pendente', 'Concluído', 'Todos'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-wide transition-all cursor-pointer ${
                  filter === f ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-350'
                }`}
              >
                {f}s
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-1">
          {filteredReminders.map((r, idx) => (
            <motion.div
              key={r.id || idx}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="flex items-center justify-between p-2.5 bg-slate-950/45 border border-slate-850 rounded-xl hover:border-slate-750 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <button
                  onClick={() => onToggleReminder(r.id)}
                  className="text-slate-500 hover:text-axion-blue transition-colors cursor-pointer shrink-0"
                >
                  {r.completed ? (
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 fill-emerald-500/10" />
                  ) : (
                    <Circle className="w-4.5 h-4.5" />
                  )}
                </button>

                <div className="min-w-0 text-left">
                  <span className={`text-[11px] font-bold block truncate leading-normal ${r.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                    {r.text}
                  </span>
                  <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-3 h-3 text-slate-600" />
                    {r.time}
                  </span>
                </div>
              </div>

              <button
                onClick={() => onDeleteReminder(r.id)}
                className="p-1 rounded text-slate-600 hover:text-rose-455 transition-colors cursor-pointer shrink-0"
                title="Excluir"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}

          {filteredReminders.length === 0 && (
            <div className="text-center py-10 text-[9px] text-slate-655 font-bold uppercase tracking-wider">
              Nenhum lembrete nesta aba.
            </div>
          )}
        </div>
      </div>

      {/* Quick Reminder Form */}
      <form onSubmit={handleSubmit} className="pt-3 border-t border-slate-850/60 grid grid-cols-1 sm:grid-cols-3 gap-2">
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="Novo lembrete..."
          className="sm:col-span-2 px-3 py-1.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none"
        />
        <div className="flex gap-1.5 sm:col-span-1">
          <input
            type="text"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            placeholder="Hoje, 15:30"
            className="w-full px-2 py-1.5 bg-slate-900 border border-slate-800 text-[10px] font-bold uppercase rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none"
          />
          <button
            type="submit"
            className="px-3 bg-axion-blue hover:bg-blue-600 text-white rounded-xl flex items-center justify-center cursor-pointer transition-colors border-none"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>

    </div>
  );
}
