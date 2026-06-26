import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import LeadCard from './LeadCard';

export default function PipelineColumn({ title, status, leads, onSelectLead }) {
  const { setNodeRef, isOver } = useDroppable({
    id: status
  });

  // Sum value of deals in this column
  const totalValue = leads.reduce((sum, lead) => sum + lead.value, 0);

  // Status-specific bullet colors
  const statusColors = {
    'Novo Lead': 'bg-blue-450',
    'Qualificação': 'bg-indigo-400',
    'Contato': 'bg-cyan-400',
    'Proposta': 'bg-amber-400',
    'Negociação': 'bg-pink-400',
    'Fechado Ganho': 'bg-emerald-400',
    'Fechado Perdido': 'bg-rose-400'
  };

  const bulletColor = statusColors[status] || 'bg-slate-500';

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col w-72 shrink-0 min-h-[500px] bg-axion-secondary/30 border rounded-2xl p-4 transition-all select-none ${
        isOver
          ? 'bg-axion-blue/5 border-axion-blue/35 shadow-lg shadow-axion-blue/2'
          : 'border-slate-800/80 hover:border-slate-850/80'
      }`}
    >
      {/* Header Info */}
      <div className="flex items-center justify-between mb-3 shrink-0">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${bulletColor} shrink-0`} />
          <h4 className="font-extrabold text-[11px] text-slate-200 tracking-wider uppercase">{title}</h4>
        </div>
        <span className="text-[10px] bg-slate-900 border border-slate-850 font-extrabold text-slate-400 px-2 py-0.5 rounded-md">
          {leads.length}
        </span>
      </div>

      {/* Forecast expected value badge */}
      <div className="mb-4 px-2.5 py-1 rounded-xl bg-slate-900/60 border border-slate-850 flex justify-between items-center text-[9px] font-bold text-slate-500 shrink-0">
        <span>PREVISÃO:</span>
        <span className="text-slate-350">R$ {totalValue.toLocaleString('pt-BR')}</span>
      </div>

      {/* Sortable Context wrapping Draggable cards */}
      <SortableContext items={leads.map(l => l.id)} strategy={verticalListSortingStrategy}>
        <div className="flex-1 flex flex-col gap-3 overflow-y-auto max-h-[62vh] pr-1 scrollbar select-none">
          {leads.length === 0 ? (
            <div className="flex-1 flex items-center justify-center border border-dashed border-slate-850 rounded-2xl p-6 text-center text-[10px] text-slate-600 font-semibold leading-relaxed">
              Solte os leads aqui
            </div>
          ) : (
            leads.map((lead) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                onClick={() => onSelectLead(lead)}
              />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  );
}
