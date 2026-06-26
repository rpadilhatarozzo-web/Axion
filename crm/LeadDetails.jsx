import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Mail, Phone, Calendar, Landmark, User, FileText, Compass, Edit2, AlertCircle } from 'lucide-react';
import ActivityManager from './ActivityManager';
import ProposalManager from './ProposalManager';
import ContactTimeline from './ContactTimeline';
import { CRM_STATUSES, CRM_RESPONSIBLES } from '../../data/crm';
import DealForm from './DealForm';

export default function LeadDetails({
  isOpen,
  lead,
  onClose,
  onUpdateLead,
  onAddActivity,
  onToggleActivityDone,
  onDeleteActivity,
  onAddProposal,
  onUpdateProposalStatus,
  onDeleteProposal
}) {
  const [isEditDealOpen, setIsEditDealOpen] = useState(false);

  if (!isOpen || !lead) return null;

  const initials = lead.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    onUpdateLead(lead.id, { status: newStatus });
  };

  const handleResponsibleChange = (e) => {
    const newResp = e.target.value;
    onUpdateLead(lead.id, { responsible: newResp });
  };

  const handleEditDealSubmit = (dealData) => {
    onUpdateLead(lead.id, {
      interest: dealData.interest,
      value: dealData.value,
      probability: dealData.probability,
      responsible: dealData.responsible,
      expectedDate: dealData.expectedDate
    });
    setIsEditDealOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        className="relative w-full max-w-md bg-axion-secondary border-l border-slate-800/80 shadow-2xl h-full flex flex-col z-50 text-slate-100 overflow-y-auto"
      >
        {/* Header Toolbar */}
        <div className="p-4 border-b border-slate-850 flex items-center justify-between shrink-0 bg-slate-900/40">
          <span className="text-[10px] font-bold text-slate-400 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded-md">
            LEAD ID: {lead.id}
          </span>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-axion-card hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            {X ? <X className="w-4 h-4" /> : null}
          </button>
        </div>

        {/* Lead Summary Avatar */}
        <div className="p-6 flex flex-col items-center text-center border-b border-slate-850 bg-gradient-to-b from-slate-900/30 to-transparent shrink-0 select-none">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-axion-blue to-indigo-650 text-white flex items-center justify-center text-xl font-extrabold shadow-lg mb-4">
            {initials}
          </div>
          <h3 className="text-base font-bold text-white tracking-tight">{lead.name}</h3>
          <p className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-wider">{lead.company}</p>
        </div>

        {/* Details and Sub-managers */}
        <div className="p-6 space-y-6 flex-1 text-left">
          
          {/* Quick Stage Actions */}
          <div className="grid grid-cols-2 gap-3 text-xs bg-slate-900/40 p-4 border border-slate-850 rounded-2xl">
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] text-slate-500 font-bold uppercase">Etapa do Funil</span>
              <select
                value={lead.status}
                onChange={handleStatusChange}
                className="bg-axion-card border border-slate-800 text-[11px] font-bold text-slate-200 py-1.5 px-2 rounded-xl cursor-pointer focus:outline-none"
              >
                {CRM_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] text-slate-500 font-bold uppercase">Vendedor Responsável</span>
              <select
                value={lead.responsible}
                onChange={handleResponsibleChange}
                className="bg-axion-card border border-slate-800 text-[11px] font-bold text-slate-200 py-1.5 px-2 rounded-xl cursor-pointer focus:outline-none"
              >
                {CRM_RESPONSIBLES.map((resp) => (
                  <option key={resp} value={resp}>
                    {resp}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-3.5">
            <h4 className="text-[10px] font-bold text-slate-450 uppercase tracking-widest border-b border-slate-850 pb-1.5 flex items-center gap-1.5">
              {User ? <User className="w-3.5 h-3.5 text-axion-blue" /> : null}
              Informações de Contato
            </h4>

            <div className="grid gap-3 text-xs">
              <div className="flex items-center gap-3 text-slate-350">
                <div className="p-1.5 rounded-lg bg-axion-card text-slate-500 border border-slate-800">
                  {Mail ? <Mail className="w-3.5 h-3.5" /> : null}
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-500 font-bold uppercase">Email</span>
                  <span className="font-semibold text-slate-200">{lead.email}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-350">
                <div className="p-1.5 rounded-lg bg-axion-card text-slate-500 border border-slate-800">
                  {Phone ? <Phone className="w-3.5 h-3.5" /> : null}
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-500 font-bold uppercase">Telefone</span>
                  <span className="font-semibold text-slate-200">{lead.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-350">
                <div className="p-1.5 rounded-lg bg-axion-card text-slate-500 border border-slate-800">
                  {Compass ? <Compass className="w-3.5 h-3.5" /> : null}
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-500 font-bold uppercase">Origem</span>
                  <span className="font-semibold text-slate-200">{lead.source}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Deal Value and Opportunity */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-850 pb-1.5">
              <h4 className="text-[10px] font-bold text-slate-450 uppercase tracking-widest flex items-center gap-1.5">
                {Landmark ? <Landmark className="w-3.5 h-3.5 text-axion-blue" /> : null}
                Oportunidade Comercial
              </h4>
              <button
                onClick={() => setIsEditDealOpen(true)}
                className="text-[9px] font-bold text-axion-blue hover:text-blue-400 flex items-center gap-1 cursor-pointer transition-colors"
              >
                {Edit2 ? <Edit2 className="w-2.5 h-2.5" /> : null}
                Ajustar Negócio
              </button>
            </div>

            <div className="p-4 bg-axion-card/60 border border-slate-800 rounded-2xl space-y-3.5">
              <div className="flex justify-between text-xs">
                <div>
                  <span className="text-[9px] text-slate-500 font-bold uppercase">Valor do Negócio</span>
                  <p className="font-black text-sm text-white mt-0.5">
                    R$ {lead.value ? lead.value.toLocaleString('pt-BR') : '0'}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-slate-500 font-bold uppercase">Probabilidade</span>
                  <p className="font-black text-sm text-axion-blue mt-0.5">
                    {lead.probability || 0}%
                  </p>
                </div>
              </div>

              {lead.interest && (
                <div className="text-xs pt-1 border-t border-slate-850/60">
                  <span className="text-[9px] text-slate-550 font-bold uppercase">Interesse</span>
                  <p className="font-semibold text-slate-300 mt-1 leading-relaxed">{lead.interest}</p>
                </div>
              )}

              {lead.expectedDate && (
                <div className="text-xs pt-1 border-t border-slate-850/60 flex justify-between items-center">
                  <span className="text-[9px] text-slate-550 font-bold uppercase">Fechamento Previsto</span>
                  <span className="font-bold text-slate-300 flex items-center gap-1">
                    {Calendar ? <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" /> : null}
                    {lead.expectedDate}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Activity Manager section */}
          <div className="pt-2 border-t border-slate-850/30">
            <ActivityManager
              activities={lead.activities || []}
              onAddActivity={onAddActivity}
              onToggleActivityDone={onToggleActivityDone}
              onDeleteActivity={onDeleteActivity}
            />
          </div>

          {/* Proposals Manager section */}
          <div className="pt-2 border-t border-slate-850/30">
            <ProposalManager
              proposals={lead.proposals || []}
              onAddProposal={onAddProposal}
              onUpdateProposalStatus={onUpdateProposalStatus}
              onDeleteProposal={onDeleteProposal}
            />
          </div>

          {/* Timeline events feed */}
          <div className="pt-2 border-t border-slate-850/30">
            <ContactTimeline timeline={lead.timeline || []} />
          </div>

        </div>
      </motion.div>

      {/* Embedded Opportunity Editor Modal */}
      <AnimatePresence>
        {isEditDealOpen && (
          <DealForm
            isOpen={isEditDealOpen}
            onClose={() => setIsEditDealOpen(false)}
            onSubmit={handleEditDealSubmit}
            initialData={lead}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
