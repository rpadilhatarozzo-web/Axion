import React from 'react';
import { PlusCircle, RefreshCw, AlertTriangle, HelpCircle, GitCommit, FileText } from 'lucide-react';

export default function InventoryTimeline({ events = [] }) {
  const getEventIcon = (type) => {
    switch (type) {
      case 'create':
        return <PlusCircle className="w-3.5 h-3.5 text-emerald-450" />;
      case 'movement':
        return <GitCommit className="w-3.5 h-3.5 text-axion-blue" />;
      case 'adjust':
        return <RefreshCw className="w-3.5 h-3.5 text-amber-400" />;
      default:
        return <FileText className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  const getEventBadge = (type) => {
    switch (type) {
      case 'create':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'movement':
        return 'bg-blue-500/10 text-axion-blue border border-blue-500/20';
      case 'adjust':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
    }
  };

  return (
    <div className="bg-axion-secondary border border-slate-850 rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-850 pb-3">
        <PlusCircle className="w-4 h-4 text-axion-blue" />
        <h3 className="text-xs font-extrabold text-white uppercase tracking-wider text-left">Timeline de Auditoria Operacional</h3>
      </div>

      <div className="relative border-l border-slate-850 ml-3 pl-6 space-y-5 text-left py-2">
        {events.map((ev, idx) => (
          <div key={ev.id || idx} className="relative group">
            {/* Timeline node icon */}
            <div className="absolute -left-[32px] top-0.5 w-4 h-4 rounded-full bg-slate-950 border border-slate-850 flex items-center justify-center shadow-md">
              {getEventIcon(ev.type)}
            </div>

            {/* Event info block */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-wider ${getEventBadge(ev.type)}`}>
                  {ev.type === 'create' ? 'Cadastro' : ev.type === 'movement' ? 'Movimento' : ev.type === 'adjust' ? 'Ajuste' : 'Geral'}
                </span>
                <span className="text-[9px] font-bold text-slate-500 font-mono">
                  {ev.time}
                </span>
              </div>

              <p className="text-[10.5px] text-slate-300 group-hover:text-white transition-colors leading-relaxed">
                {ev.text || ev.description}
              </p>
              
              {ev.user && (
                <span className="block text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                  Responsável: {ev.user}
                </span>
              )}
            </div>
          </div>
        ))}

        {events.length === 0 && (
          <div className="text-center py-6 text-[10px] text-slate-650 font-bold uppercase tracking-wider border-none">
            Nenhum evento operacional registrado.
          </div>
        )}
      </div>
    </div>
  );
}
