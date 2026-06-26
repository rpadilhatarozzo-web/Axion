import React, { useState } from 'react';
import { Target, Plus, Trash2, Edit2, ShieldAlert, Award, Heart, DollarSign, User, X, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GOAL_TYPES = ['Profissional', 'Financeira', 'Pessoal', 'Saúde'];

export default function GoalsManager({
  goals = [],
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal
}) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedGoalForProg, setSelectedGoalForProg] = useState(null);
  
  // New Goal Form State
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Profissional');
  const [targetValue, setTargetValue] = useState('');
  const [currentValue, setCurrentValue] = useState('');
  const [unit, setUnit] = useState('%');
  const [deadline, setDeadline] = useState('');
  const [error, setError] = useState('');

  // Progress update state
  const [progressToAdd, setProgressToAdd] = useState('');

  const getGoalIcon = (t) => {
    switch (t) {
      case 'Profissional': return <Award className="w-4 h-4 text-axion-blue" />;
      case 'Financeira': return <DollarSign className="w-4 h-4 text-emerald-450" />;
      case 'Pessoal': return <User className="w-4 h-4 text-axion-purple" />;
      case 'Saúde': return <Heart className="w-4 h-4 text-rose-455" />;
      default: return <Target className="w-4 h-4 text-slate-400" />;
    }
  };

  const getGoalBorderColor = (t) => {
    switch (t) {
      case 'Profissional': return 'border-blue-500/20 bg-blue-500/5 hover:border-blue-500/40';
      case 'Financeira': return 'border-emerald-500/20 bg-emerald-500/5 hover:border-emerald-500/40';
      case 'Pessoal': return 'border-purple-500/20 bg-purple-500/5 hover:border-purple-500/40';
      case 'Saúde': return 'border-rose-500/20 bg-rose-500/5 hover:border-rose-500/40';
      default: return 'border-slate-800 bg-slate-900/40 hover:border-slate-700';
    }
  };

  const handleCreateGoal = (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('O título da meta é obrigatório.');
      return;
    }
    const target = Number(targetValue);
    if (!targetValue || isNaN(target) || target <= 0) {
      setError('O valor alvo deve ser um número positivo.');
      return;
    }

    const current = Number(currentValue) || 0;
    if (current < 0) {
      setError('O progresso inicial deve ser maior ou igual a zero.');
      return;
    }

    onAddGoal({
      id: Date.now(),
      title: title.trim(),
      type,
      targetValue: target,
      currentValue: current,
      unit: unit.trim() || '%',
      deadline: deadline || new Date().toISOString().substring(0, 10)
    });

    // Reset
    setTitle('');
    setTargetValue('');
    setCurrentValue('');
    setUnit('%');
    setIsAddOpen(false);
  };

  const handleAddProgressSubmit = (e) => {
    e.preventDefault();
    const add = Number(progressToAdd);
    if (isNaN(add) || add === 0) return;

    const newProg = Math.max(0, Math.min(selectedGoalForProg.targetValue, selectedGoalForProg.currentValue + add));
    
    onUpdateGoal({
      ...selectedGoalForProg,
      currentValue: newProg
    });

    setSelectedGoalForProg(null);
    setProgressToAdd('');
  };

  return (
    <div className="bg-axion-secondary border border-slate-850 rounded-2xl p-5 shadow-lg space-y-4 text-left h-full flex flex-col justify-between">
      
      {/* Header */}
      <div className="space-y-4 flex-1">
        <div className="flex items-center justify-between border-b border-slate-850 pb-3">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-axion-blue animate-pulse" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Acompanhamento de Metas</h3>
          </div>
          <button
            onClick={() => setIsAddOpen(true)}
            className="px-2.5 py-1.5 bg-axion-blue hover:bg-blue-600 text-[10px] font-extrabold uppercase text-white rounded-xl flex items-center gap-1 cursor-pointer transition-colors border-none"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Meta</span>
          </button>
        </div>

        {/* Goals List */}
        <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
          {goals.map((g) => {
            const percent = Math.round((g.currentValue / g.targetValue) * 100);
            const isCompleted = percent >= 100;

            return (
              <div
                key={g.id}
                className={`p-4 border rounded-xl space-y-2 transition-all relative overflow-hidden group ${getGoalBorderColor(g.type)}`}
              >
                {/* Visual marker inside card */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-850 shrink-0">
                      {getGoalIcon(g.type)}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-[11px] text-slate-100 group-hover:text-white transition-colors">{g.title}</h4>
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest block mt-0.5">{g.type}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setSelectedGoalForProg(g)}
                      className="px-2 py-0.5 bg-slate-900 border border-slate-850 hover:border-slate-800 text-[9px] font-extrabold uppercase text-slate-350 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      + Progresso
                    </button>
                    <button
                      onClick={() => onDeleteGoal(g.id)}
                      className="p-1 rounded text-slate-600 hover:text-rose-455 transition-colors cursor-pointer"
                      title="Excluir"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Progress bar visual */}
                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-[10px] font-bold font-mono">
                    <span className="text-slate-400">{g.currentValue} / {g.targetValue} {g.unit}</span>
                    <span className={isCompleted ? 'text-emerald-450' : 'text-slate-200'}>{percent}%</span>
                  </div>

                  <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${isCompleted ? 'bg-emerald-500' : 'bg-gradient-to-r from-axion-blue to-axion-purple'}`}
                      style={{ width: `${Math.min(100, percent)}%` }}
                    />
                  </div>

                  <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-wider text-right">
                    Prazo: {new Date(g.deadline + 'T12:00:00').toLocaleDateString('pt-BR')}
                  </span>
                </div>
              </div>
            );
          })}

          {goals.length === 0 && (
            <div className="text-center py-10 text-[10px] text-slate-655 font-bold uppercase tracking-wider">
              Nenhuma meta cadastrada no momento.
            </div>
          )}
        </div>
      </div>

      {/* Add Goal Modal overlay */}
      <AnimatePresence>
        {isAddOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Modal content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-md bg-axion-card border border-slate-750 rounded-2xl shadow-2xl overflow-hidden z-10 text-left flex flex-col"
            >
              {/* Header */}
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/30">
                <h3 className="text-xs font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
                  <Target className="w-4 h-4 text-axion-blue" />
                  Criar Nova Meta
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="w-7 h-7 rounded-lg bg-axion-secondary hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleCreateGoal} className="p-6 space-y-4">
                {/* Title */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Título da Meta *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => { setTitle(e.target.value); setError(''); }}
                    placeholder="Ex: Reserva de Emergência 10k"
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700"
                  />
                </div>

                {/* Type dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Categoria / Tipo</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 cursor-pointer"
                  >
                    {GOAL_TYPES.map(gt => <option key={gt} value={gt}>{gt}</option>)}
                  </select>
                </div>

                {/* Values Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Progresso Inicial *</label>
                    <input
                      type="number"
                      value={currentValue}
                      onChange={(e) => setCurrentValue(e.target.value)}
                      placeholder="0"
                      className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Valor Alvo (Meta) *</label>
                    <input
                      type="number"
                      value={targetValue}
                      onChange={(e) => setTargetValue(e.target.value)}
                      placeholder="100"
                      className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Unit & Deadline */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Unidade de Medida</label>
                    <input
                      type="text"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      placeholder="Ex: R$, %, Kg, un"
                      className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Data Limite *</label>
                    <input
                      type="date"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none"
                    />
                  </div>
                </div>

                {error && <p className="text-[10px] text-rose-455 font-bold">{error}</p>}
              </form>

              {/* Footer */}
              <div className="px-5 py-4 border-t border-slate-800 flex items-center justify-end gap-3 bg-slate-900/30">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 bg-axion-card hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleCreateGoal}
                  className="px-4 py-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:from-blue-600 hover:to-purple-600 text-xs font-bold text-white rounded-xl flex items-center gap-2 shadow-lg shadow-axion-blue/20 transition-all cursor-pointer border-none"
                >
                  <Save className="w-4 h-4" />
                  <span>Criar Meta</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Progress Dialog overlay */}
      <AnimatePresence>
        {selectedGoalForProg && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedGoalForProg(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-sm bg-axion-card border border-slate-750 rounded-2xl shadow-2xl overflow-hidden z-10 text-left flex flex-col"
            >
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/30">
                <h3 className="text-xs font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
                  Adicionar Progresso
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedGoalForProg(null)}
                  className="w-7 h-7 rounded-lg bg-axion-secondary hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <form onSubmit={handleAddProgressSubmit} className="p-6 space-y-4">
                <div>
                  <h4 className="font-extrabold text-xs text-white truncate">{selectedGoalForProg.title}</h4>
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">
                    Progresso atual: {selectedGoalForProg.currentValue} / {selectedGoalForProg.targetValue} {selectedGoalForProg.unit}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Quantidade a Adicionar ({selectedGoalForProg.unit})</label>
                  <input
                    type="number"
                    value={progressToAdd}
                    onChange={(e) => setProgressToAdd(e.target.value)}
                    placeholder="Ex: 5"
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none"
                    autoFocus
                  />
                </div>
              </form>

              <div className="px-5 py-4 border-t border-slate-800 flex items-center justify-end gap-3 bg-slate-900/30">
                <button
                  type="button"
                  onClick={() => setSelectedGoalForProg(null)}
                  className="px-4 py-2 bg-axion-card hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleAddProgressSubmit}
                  className="px-4 py-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:from-blue-600 hover:to-purple-600 text-xs font-bold text-white rounded-xl flex items-center gap-2 shadow-lg shadow-axion-blue/20 transition-all cursor-pointer border-none"
                >
                  <Save className="w-4 h-4" />
                  <span>Confirmar</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
