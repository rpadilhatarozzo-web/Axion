import React, { useState } from 'react';
import { Calendar, Clock, Plus, Phone, Mail, Award, MessageSquare, MapPin, CheckSquare, Square, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ACTIVITY_ICONS = {
  Ligação: Phone,
  WhatsApp: MessageSquare,
  Email: Mail,
  Reunião: Award,
  Visita: MapPin
};

const ICON_COLORS = {
  Ligação: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  WhatsApp: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  Email: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  Reunião: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  Visita: 'text-rose-455 bg-rose-500/10 border-rose-500/20'
};

export default function ActivityManager({
  activities = [],
  onAddActivity,
  onToggleActivityDone,
  onDeleteActivity
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Ligação');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) return;

    onAddActivity({
      id: `act-${Date.now()}`,
      type,
      title: title.trim(),
      date,
      time: time || '12:00',
      done: false
    });

    // Reset Form
    setTitle('');
    setType('Ligação');
    setDate('');
    setTime('');
    setShowAddForm(false);
  };

  const pending = activities.filter(a => !a.done);
  const completed = activities.filter(a => a.done);

  return (
    <div className="space-y-4 text-left select-none">
      
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-slate-850 pb-2">
        <h4 className="text-[10px] font-bold text-slate-455 uppercase tracking-widest flex items-center gap-1.5">
          {Calendar ? <Calendar className="w-3.5 h-3.5 text-axion-purple" /> : null}
          Tarefas e Atividades ({pending.length} pendentes)
        </h4>

        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="text-[9px] font-extrabold text-axion-blue hover:text-blue-400 flex items-center gap-1 transition-colors cursor-pointer"
          >
            {Plus ? <Plus className="w-3 h-3" /> : null}
            <span>Nova Atividade</span>
          </button>
        )}
      </div>

      {/* Inline schedule form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleCreate}
            className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-3 overflow-hidden text-xs"
          >
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Título da Atividade *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Telefonar para fechar proposta"
                className="w-full bg-axion-card border border-slate-800 rounded-lg py-1.5 px-2.5 text-slate-200 placeholder-slate-655 focus:outline-none focus:border-slate-700"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase">Tipo</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-axion-card border border-slate-800 rounded-lg py-1.5 px-2.5 text-slate-350 focus:outline-none focus:border-slate-700 cursor-pointer"
                >
                  <option value="Ligação">Ligação</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Email">Email</option>
                  <option value="Reunião">Reunião</option>
                  <option value="Visita">Visita</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase">Data *</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-axion-card border border-slate-800 rounded-lg py-1 px-2 text-slate-200 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase">Horário</label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-axion-card border border-slate-800 rounded-lg py-1 px-2 text-slate-200 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-2.5 py-1 bg-axion-card hover:bg-slate-800 border border-slate-800 text-[10px] font-bold text-slate-400 rounded-lg transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-2.5 py-1 bg-axion-blue hover:bg-blue-600 text-[10px] font-bold text-white rounded-lg transition-colors cursor-pointer"
              >
                Agendar
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Activities list */}
      <div className="space-y-2">
        {activities.length === 0 ? (
          <p className="text-[10px] text-slate-500 italic bg-slate-900/10 p-3 border border-dashed border-slate-800 rounded-xl text-center">
            Nenhuma atividade ou tarefa registrada.
          </p>
        ) : (
          [...pending, ...completed].map((act) => {
            const Icon = ACTIVITY_ICONS[act.type] || Phone;
            const badgeClass = ICON_COLORS[act.type] || 'text-slate-400 bg-slate-850';

            return (
              <div
                key={act.id}
                className={`p-3 border rounded-xl flex items-center justify-between gap-3 text-xs transition-colors duration-200 ${
                  act.done
                    ? 'bg-slate-900/30 border-slate-900 text-slate-500'
                    : 'bg-axion-card/50 border-slate-800 text-slate-250 hover:bg-axion-card'
                }`}
              >
                <div className="min-w-0 flex-1 flex items-start gap-3">
                  
                  {/* Toggles status checkbox */}
                  <button
                    onClick={() => onToggleActivityDone(act.id)}
                    className="p-0.5 text-slate-500 hover:text-white transition-colors cursor-pointer shrink-0 mt-0.5"
                  >
                    {act.done ? (
                      <CheckSquare className="w-4.5 h-4.5 text-emerald-500" />
                    ) : (
                      <Square className="w-4.5 h-4.5" />
                    )}
                  </button>

                  <div className="min-w-0">
                    <h5 className={`font-bold truncate ${act.done ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                      {act.title}
                    </h5>
                    
                    <div className="flex items-center flex-wrap gap-2 text-[9px] text-slate-500 font-semibold mt-1">
                      {/* Colored type tag */}
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold border uppercase ${badgeClass}`}>
                        {act.type}
                      </span>
                      
                      <span className="flex items-center gap-1">
                        {Clock ? <Clock className="w-3 h-3 text-slate-500" /> : null}
                        {new Date(act.date).toLocaleDateString('pt-BR')} às {act.time}
                      </span>
                    </div>
                  </div>
                </div>

                {onDeleteActivity && (
                  <button
                    onClick={() => onDeleteActivity(act.id)}
                    className="p-1 text-slate-550 hover:text-rose-455 transition-colors cursor-pointer shrink-0"
                    title="Excluir Atividade"
                  >
                    {Trash2 ? <Trash2 className="w-3.5 h-3.5" /> : null}
                  </button>
                )}

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
