import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, AlertCircle } from 'lucide-react';
import { CRM_ORIGINS, CRM_RESPONSIBLES, CRM_STATUSES } from '../../data/crm';

export default function LeadForm({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    source: 'Site',
    responsible: 'Ryan Henrique',
    status: 'Novo Lead',
    value: ''
  });

  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.company || !formData.email || !formData.phone) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    onSubmit({
      ...formData,
      id: Date.now(),
      value: Number(formData.value) || 0,
      activities: [],
      timeline: [{ text: "Lead criado manualmente no CRM", time: "Agora", type: "system" }]
    });

    // Reset and close
    setFormData({
      name: '',
      company: '',
      phone: '',
      email: '',
      source: 'Site',
      responsible: 'Ryan Henrique',
      status: 'Novo Lead',
      value: ''
    });
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden select-none">
        {/* Modal Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B1020]/75 backdrop-blur-sm"
        />

        {/* Form dialog box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-lg bg-axion-secondary border border-axion-card/90 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-axion-card/35">
            <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">Adicionar Novo Lead</h3>
            <button
              onClick={onClose}
              className="p-1 rounded-lg bg-axion-card hover:bg-axion-card/80 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-left overflow-y-auto max-h-[70vh]">
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs font-semibold leading-relaxed">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Nome / Empresa Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Nome Completo *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Tony Stark"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-axion-card border border-axion-card/85 rounded-xl py-2 px-3.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-axion-blue focus:ring-1 focus:ring-axion-blue transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Empresa *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Stark Industries"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-axion-card border border-axion-card/85 rounded-xl py-2 px-3.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-axion-blue focus:ring-1 focus:ring-axion-blue transition-all"
                />
              </div>
            </div>

            {/* Email / Telefone Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">E-mail *</label>
                <input
                  type="email"
                  required
                  placeholder="tony@stark.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-axion-card border border-axion-card/85 rounded-xl py-2 px-3.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-axion-blue focus:ring-1 focus:ring-axion-blue transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Telefone *</label>
                <input
                  type="text"
                  required
                  placeholder="(11) 98765-4321"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-axion-card border border-axion-card/85 rounded-xl py-2 px-3.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-axion-blue focus:ring-1 focus:ring-axion-blue transition-all"
                />
              </div>
            </div>

            {/* Origem / Responsavel Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Origem</label>
                <select
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  className="w-full bg-axion-card border border-axion-card/85 rounded-xl py-2.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-axion-blue transition-all cursor-pointer"
                >
                  {CRM_ORIGINS.map(o => (
                    <option key={o} value={o} className="bg-axion-secondary text-slate-300">{o}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Responsável</label>
                <select
                  value={formData.responsible}
                  onChange={(e) => setFormData({ ...formData, responsible: e.target.value })}
                  className="w-full bg-axion-card border border-axion-card/85 rounded-xl py-2.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-axion-blue transition-all cursor-pointer"
                >
                  {CRM_RESPONSIBLES.map(r => (
                    <option key={r} value={r} className="bg-axion-secondary text-slate-300">{r}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Valor / Status Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Valor do Negócio (R$)</label>
                <input
                  type="number"
                  placeholder="Ex: 50000"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                  className="w-full bg-axion-card border border-axion-card/85 rounded-xl py-2 px-3.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-axion-blue focus:ring-1 focus:ring-axion-blue transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">Etapa Inicial</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full bg-axion-card border border-axion-card/85 rounded-xl py-2.5 px-3 text-xs text-slate-300 focus:outline-none focus:border-axion-blue transition-all cursor-pointer"
                >
                  {CRM_STATUSES.map(s => (
                    <option key={s} value={s} className="bg-axion-secondary text-slate-300">{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* CTAs */}
            <div className="border-t border-axion-card/35 pt-4 flex justify-end gap-3.5">
              <button
                type="button"
                onClick={onClose}
                className="bg-axion-card hover:bg-axion-card/80 border border-axion-card/90 text-xs font-bold text-slate-400 hover:text-white px-4 py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 bg-gradient-to-r from-axion-blue to-axion-purple text-white hover:opacity-90 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Criar Lead
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
