import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, Calendar, Plus, Trash2, X, Flag } from 'lucide-react';

export default function ProjectGoals({
  projects = [],
  milestones = [],
  onToggleMilestone,
  onAddMilestone,
  onDeleteMilestone
}) {
  const [selectedProjectId, setSelectedProjectId] = useState('Todos');
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [projectId, setProjectId] = useState('');
  const [dueDate, setDueDate] = useState('');

  const activeProjects = projects.filter(p => !p.arquivado);

  // Filtered Milestones
  const filteredMilestones = milestones.filter(m => {
    if (selectedProjectId === 'Todos') return true;
    return m.projectId === Number(selectedProjectId);
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !projectId || !dueDate) return;

    onAddMilestone({
      title,
      projectId: Number(projectId),
      dueDate,
      completed: false
    });

    setTitle('');
    setProjectId('');
    setDueDate('');
    setIsAddOpen(false);
  };

  const handleToggle = (id) => {
    onToggleMilestone(id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Excluir este marco do cronograma?')) {
      onDeleteMilestone(id);
    }
  };

  return (
    <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl p-5 space-y-5 shadow-xl">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-850 pb-4">
        <div className="space-y-1">
          <h4 className="font-extrabold text-xs text-slate-200 uppercase tracking-wide">Marcos & Entregas</h4>
          <p className="text-[10px] text-slate-500">Acompanhamento de entregas contratuais e metas-chave</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Project selector filter */}
          <select
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="bg-slate-900 border border-slate-850 text-slate-400 hover:text-slate-200 font-semibold text-xs rounded-xl px-3 py-2 outline-none cursor-pointer"
          >
            <option value="Todos">Filtrar por Projeto</option>
            {activeProjects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <button
            onClick={() => setIsAddOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 bg-axion-blue hover:opacity-90 text-[10px] font-extrabold uppercase tracking-wider text-white rounded-xl shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Novo Marco</span>
          </button>
        </div>
      </div>

      {/* Goals list */}
      <div className="space-y-3">
        {filteredMilestones.length === 0 ? (
          <div className="text-center py-8 text-[10px] text-slate-650 font-semibold uppercase">
            Nenhum marco programado
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredMilestones.map((ms) => {
                const project = projects.find(p => p.id === ms.projectId);
                return (
                  <motion.div
                    key={ms.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`flex items-start justify-between gap-3 p-4 rounded-xl border transition-all ${
                      ms.completed
                        ? 'bg-emerald-500/5 border-emerald-500/10'
                        : 'bg-slate-900/50 border-slate-850/60 hover:border-slate-800'
                    }`}
                  >
                    <div className="flex gap-3">
                      {/* Checkbox button */}
                      <button
                        onClick={() => handleToggle(ms.id)}
                        className={`mt-0.5 shrink-0 transition-colors cursor-pointer ${
                          ms.completed ? 'text-emerald-400 hover:text-emerald-500' : 'text-slate-500 hover:text-slate-350'
                        }`}
                      >
                        {ms.completed 
                          ? <CheckCircle2 className="w-4 h-4" /> 
                          : <Circle className="w-4 h-4" />
                        }
                      </button>

                      <div className="space-y-1">
                        <h5 className={`font-bold text-xs leading-snug ${
                          ms.completed ? 'line-through text-slate-500' : 'text-slate-200'
                        }`}>
                          {ms.title}
                        </h5>
                        
                        {project && (
                          <span className="inline-block text-[9px] text-axion-blue font-bold uppercase tracking-wide">
                            {project.name}
                          </span>
                        )}

                        <div className="flex items-center gap-1 text-[10px] text-slate-500 pt-1">
                          <Calendar className="w-3.5 h-3.5 shrink-0" />
                          <span>Previsão: {ms.dueDate.split('-').reverse().join('/')}</span>
                        </div>
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => handleDelete(ms.id)}
                      className="text-slate-650 hover:text-rose-400 p-1 rounded transition-colors cursor-pointer"
                      title="Excluir Marco"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Add Milestone Dialog Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="bg-axion-secondary border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-850">
              <h3 className="font-bold text-sm text-slate-250 uppercase tracking-wide flex items-center gap-2">
                <Flag className="w-4 h-4 text-axion-blue" />
                <span>Novo Marco de Entrega</span>
              </h3>
              <button
                onClick={() => setIsAddOpen(false)}
                className="p-1 rounded hover:bg-slate-850 text-slate-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Título do Marco *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Entrega do Protótipo Funcional"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 hover:border-slate-800 focus:border-axion-blue text-xs rounded-xl px-3 py-2.5 text-slate-200 outline-none transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Projeto Associado *</label>
                <select
                  required
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 hover:border-slate-800 focus:border-axion-blue text-xs rounded-xl px-3 py-2.5 text-slate-250 outline-none transition-colors"
                >
                  <option value="">Selecione um projeto...</option>
                  {activeProjects.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Data Limite de Entrega *</label>
                <input
                  type="date"
                  required
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 hover:border-slate-800 focus:border-axion-blue text-xs rounded-xl px-3 py-2.5 text-slate-200 outline-none transition-colors"
                />
              </div>

              {/* Form Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-850">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 bg-slate-900 border border-slate-850 hover:border-slate-800 hover:bg-slate-800 text-xs font-bold text-slate-400 rounded-xl transition-all cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:opacity-90 text-xs font-extrabold text-white rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Criar Marco
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
