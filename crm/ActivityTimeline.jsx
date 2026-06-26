import { Calendar, Phone, CheckCircle, FileText, Settings, User } from 'lucide-react';

export default function ActivityTimeline({ timeline }) {
  
  const getIcon = (type) => {
    switch (type) {
      case 'system':
        return <Settings className="w-3.5 h-3.5 text-axion-cyan" />;
      case 'call':
        return <Phone className="w-3.5 h-3.5 text-axion-blue" />;
      case 'meeting':
        return <Calendar className="w-3.5 h-3.5 text-axion-purple" />;
      case 'proposal':
      case 'contract':
        return <FileText className="w-3.5 h-3.5 text-amber-400" />;
      case 'won':
        return <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />;
      default:
        return <User className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  const getBorderColor = (type) => {
    switch (type) {
      case 'won': return 'border-emerald-500/30';
      case 'proposal': return 'border-amber-500/30';
      default: return 'border-slate-700/40';
    }
  };

  return (
    <div className="space-y-4 text-left select-none">
      <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block">Linha do Tempo de Ações</span>

      <div className="relative pl-3.5 border-l border-axion-card/60 space-y-5 ml-1">
        {timeline.map((event, idx) => (
          <div key={idx} className="relative">
            {/* Bullet Point Node */}
            <span className={`absolute -left-[25px] top-0 w-6 h-6 rounded-full bg-axion-secondary border flex items-center justify-center shadow-md ${getBorderColor(event.type)}`}>
              {getIcon(event.type)}
            </span>

            {/* Event Description */}
            <div className="pl-1">
              <p className="text-xs text-slate-200 leading-normal">{event.text}</p>
              <span className="text-[9px] text-slate-500 block mt-1 font-semibold">{event.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
