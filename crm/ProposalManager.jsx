import React, { useState } from 'react';
import { FileText, Plus, DollarSign, Calendar, RefreshCw, CheckCircle, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const STATUS_CONFIG = {
  Rascunho: 'bg-slate-800 border-slate-700 text-slate-400',
  Enviada: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
  Aprovada: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 font-extrabold',
  Rejeitada: 'bg-rose-500/10 border-rose-500/20 text-rose-400'
};

export default function ProposalManager({
  proposals = [],
  onAddProposal,
  onUpdateProposalStatus,
  onDeleteProposal
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [status, setStatus] = useState('Rascunho');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim() || !value) return;

    const today = new Date();
    const dateStr = today.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });

    onAddProposal({
      id: `prop-${Date.now()}`,
      title: title.trim(),
      value: Number(value),
      status,
      date: dateStr
    });

    // Reset Form
    setTitle('');
    setValue('');
    setStatus('Rascunho');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-4 text-left select-none">
      <div className="flex items-center justify-between border-b border-slate-850 pb-2">
        <h4 className="text-[10px] font-bold text-slate-450 uppercase tracking-widest flex items-center gap-1.5">
          {FileText ? <FileText className="w-3.5 h-3.5 text-axion-blue" /> : null}
          Propostas Comerciais ({proposals.length})
        </h4>

        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="text-[9px] font-extrabold text-axion-blue hover:text-blue-400 flex items-center gap-1 transition-colors cursor-pointer"
          >
            {Plus ? <Plus className="w-3 h-3" /> : null}
            <span>Enviar Proposta</span>
          </button>
        )}
      </div>

      {/* Mini Creation Form inside panel */}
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
              <label className="text-[9px] font-bold text-slate-500 uppercase">Título da Proposta *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Licenciamento Anual Axion SaaS"
                className="w-full bg-axion-card border border-slate-800 rounded-lg py-1.5 px-2.5 text-slate-200 placeholder-slate-655 focus:outline-none focus:border-slate-700"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase">Valor (R$) *</label>
                <input
                  type="number"
                  required
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="Ex: 15000"
                  className="w-full bg-axion-card border border-slate-800 rounded-lg py-1.5 px-2.5 text-slate-200 placeholder-slate-655 focus:outline-none focus:border-slate-700"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase">Status Inicial</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-axion-card border border-slate-800 rounded-lg py-1.5 px-2.5 text-slate-300 focus:outline-none focus:border-slate-700 cursor-pointer"
                >
                  <option value="Rascunho">Rascunho</option>
                  <option value="Enviada">Enviada</option>
                  <option value="Aprovada">Aprovada</option>
                  <option value="Rejeitada">Rejeitada</option>
                </select>
              </div>
            </div>

            {/* Actions for mini form */}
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
                Salvar
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Proposals list */}
      <div className="space-y-2">
        {proposals.length === 0 ? (
          <p className="text-[10px] text-slate-500 italic bg-slate-900/10 p-3 border border-dashed border-slate-800 rounded-xl text-center">
            Nenhuma proposta comercial enviada para este lead.
          </p>
        ) : (
          proposals.map((prop) => (
            <div
              key={prop.id}
              className="p-3 bg-axion-card/50 border border-slate-800 rounded-xl flex items-center justify-between gap-3 text-xs"
            >
              <div className="min-w-0 flex-1 flex gap-2.5 items-start">
                <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-850 text-slate-400 shrink-0">
                  {FileText ? <FileText className="w-4 h-4" /> : null}
                </div>
                <div className="min-w-0">
                  <h5 className="font-bold text-slate-200 truncate">{prop.title}</h5>
                  <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-semibold mt-1">
                    <span className="text-slate-350 font-extrabold flex items-center gap-0.5">
                      <DollarSign className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                      R$ {prop.value.toLocaleString('pt-BR')}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      {Calendar ? <Calendar className="w-3 h-3 text-slate-500 shrink-0" /> : null}
                      {prop.date}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Select changer */}
              <div className="flex items-center gap-1.5 shrink-0">
                <select
                  value={prop.status}
                  onChange={(e) => onUpdateProposalStatus(prop.id, e.target.value)}
                  className={`px-2 py-0.5 border rounded-lg text-[9px] font-bold uppercase tracking-wider cursor-pointer focus:outline-none ${
                    STATUS_CONFIG[prop.status] || 'bg-slate-800 text-slate-400'
                  }`}
                >
                  <option value="Rascunho" className="bg-axion-secondary text-slate-400">Rascunho</option>
                  <option value="Enviada" className="bg-axion-secondary text-blue-400">Enviada</option>
                  <option value="Aprovada" className="bg-axion-secondary text-emerald-400">Aprovada</option>
                  <option value="Rejeitada" className="bg-axion-secondary text-rose-400">Rejeitada</option>
                </select>

                {onDeleteProposal && (
                  <button
                    onClick={() => onDeleteProposal(prop.id)}
                    className="p-1 text-slate-550 hover:text-rose-400 transition-colors cursor-pointer shrink-0"
                    title="Excluir Proposta"
                  >
                    {Trash2 ? <Trash2 className="w-3.5 h-3.5" /> : null}
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
