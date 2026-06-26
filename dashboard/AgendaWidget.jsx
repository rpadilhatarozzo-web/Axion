import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle, PlayCircle, HelpCircle } from 'lucide-react';

const agendaEvents = [
  { id: 1, time: '09:00 - 10:00', title: 'Reunião de Alinhamento Comercial', status: 'Concluído', statusType: 'done' },
  { id: 2, time: '11:00 - 12:00', title: 'Follow-up de Vendas com Ryan Holdings', status: 'Em Andamento', statusType: 'progress' },
  { id: 3, time: '14:00 - 15:30', title: 'Planejamento Financeiro de Fluxo de Caixa', status: 'Pendente', statusType: 'pending' },
  { id: 4, time: '16:00 - 17:00', title: 'Revisão Técnica do Projeto SaaS', status: 'Pendente', statusType: 'pending' },
];

export default function AgendaWidget() {
  const getStatusStyle = (type) => {
    switch (type) {
      case 'done':
        return 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400';
      case 'progress':
        return 'bg-axion-blue/10 border-axion-blue/25 text-axion-blue animate-pulse';
      default:
        return 'bg-slate-500/10 border-slate-500/25 text-slate-400';
    }
  };

  const getStatusIcon = (type) => {
    switch (type) {
      case 'done':
        return CheckCircle ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> : null;
      case 'progress':
        return PlayCircle ? <PlayCircle className="w-3.5 h-3.5 text-axion-blue shrink-0" /> : null;
      default:
        return Clock ? <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" /> : null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="p-5 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
            {Calendar ? <Calendar className="w-4.5 h-4.5 text-axion-purple" /> : null}
            Agenda do Dia
          </h3>
          <span className="text-[10px] font-semibold text-slate-500">
            Terça-feira, 23 Jun
          </span>
        </div>

        <div className="space-y-3">
          {agendaEvents.map((item, index) => (
            <motion.div
              key={item.id}
              whileHover={{ x: 2 }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: 0.3 + index * 0.05 }}
              className="flex items-center justify-between gap-4 p-3 rounded-xl bg-axion-card/50 border border-slate-850 hover:border-slate-800 transition-all text-xs"
            >
              <div className="flex flex-col gap-1 min-w-0 pr-1">
                <span className="font-semibold text-slate-200 truncate">
                  {item.title}
                </span>
                <span className="text-[10px] text-slate-400 flex items-center gap-1.5 leading-none">
                  {Clock ? <Clock className="w-3 h-3 text-slate-500" /> : null}
                  {item.time}
                </span>
              </div>

              {/* Status Badge */}
              <div className={`px-2 py-0.5 rounded-lg text-[9px] font-bold border flex items-center gap-1 shrink-0 ${getStatusStyle(item.statusType)}`}>
                {getStatusIcon(item.statusType)}
                <span>{item.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
