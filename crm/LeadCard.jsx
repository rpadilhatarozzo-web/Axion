import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Calendar, DollarSign, User, AlertCircle } from 'lucide-react';

export default function LeadCard({ lead, onClick }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: lead.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1
  };

  const pendingActivities = lead.activities
    ? lead.activities.filter(a => !a.done).length
    : 0;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group bg-axion-secondary border border-slate-800/80 hover:border-slate-700/80 rounded-xl p-3.5 space-y-2 select-none shadow-md relative overflow-hidden flex items-start gap-2.5 transition-colors ${
        isDragging ? 'z-50 border-axion-blue/40 shadow-axion-blue/5' : ''
      }`}
    >
      {/* Visual Accent Bar */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${
        lead.status === 'Fechado Ganho' ? 'bg-emerald-500' :
        lead.status === 'Fechado Perdido' ? 'bg-rose-500' :
        lead.status === 'Negociação' ? 'bg-pink-500' :
        'bg-axion-blue/70'
      }`} />

      {/* Drag Handle */}
      <div
        {...attributes}
        {...listeners}
        className="text-slate-600 hover:text-slate-400 p-0.5 rounded cursor-grab active:cursor-grabbing shrink-0 mt-0.5"
        title="Arrastar Card"
      >
        {GripVertical ? <GripVertical className="w-3.5 h-3.5" /> : null}
      </div>

      {/* Card Clickable Contents Area */}
      <div className="flex-1 min-w-0 space-y-2.5" onClick={onClick}>
        <div className="flex justify-between items-start gap-1">
          <div className="min-w-0">
            <h5 className="font-bold text-xs text-slate-200 group-hover:text-white transition-colors truncate">
              {lead.name}
            </h5>
            <p className="text-[10px] text-slate-500 truncate mt-0.5">{lead.company}</p>
          </div>
          
          <span className="text-[8px] bg-slate-900 border border-slate-850 text-slate-400 font-bold px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0 select-none">
            {lead.source}
          </span>
        </div>

        {/* Responsible & Value row */}
        <div className="flex justify-between items-center text-[10px] pt-1.5 border-t border-slate-850/60">
          <div className="flex items-center gap-1 text-slate-450 truncate">
            {User ? <User className="w-3 h-3 text-axion-purple shrink-0" /> : null}
            <span className="truncate">{lead.responsible}</span>
          </div>

          <div className="font-extrabold text-slate-200 flex items-center gap-0.5 shrink-0 pl-1.5">
            {DollarSign ? <DollarSign className="w-3 h-3 text-emerald-400" /> : null}
            <span>R$ {lead.value.toLocaleString('pt-BR')}</span>
          </div>
        </div>

        {/* Pending Activity Badge (if any) */}
        {pendingActivities > 0 && (
          <div className="flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-wide text-amber-400 bg-amber-500/5 border border-amber-500/10 px-1.5 py-0.5 rounded-md w-fit">
            {AlertCircle ? <AlertCircle className="w-2.5 h-2.5" /> : null}
            <span>{pendingActivities} {pendingActivities === 1 ? 'Atividade Pendente' : 'Atividades Pendentes'}</span>
          </div>
        )}
      </div>
    </div>
  );
}
