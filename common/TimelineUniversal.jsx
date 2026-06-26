import { motion } from 'framer-motion';
import { UserPlus, ShoppingBag, Folder, ShieldCheck, RefreshCw, CheckCircle, Clock } from 'lucide-react';

const MOCK_EVENTS = [
  {
    id: 1,
    type: 'client_created',
    message: 'Cliente Roberto Silva (Tech Solutions) cadastrado no CRM.',
    user: 'Amanda Costa',
    role: 'Key Account Manager',
    time: '10:24',
    date: '23 Jun 2026',
    icon: UserPlus,
    badgeColor: 'text-axion-blue bg-axion-blue/10 border-axion-blue/20'
  },
  {
    id: 2,
    type: 'sale_processed',
    message: 'Venda de R$ 12.500,00 finalizada com sucesso (Licenças SaaS).',
    user: 'Caixa Automático',
    role: 'Integração Stripe',
    time: '10:05',
    date: '23 Jun 2026',
    icon: ShoppingBag,
    badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/20'
  },
  {
    id: 3,
    type: 'project_created',
    message: 'Projeto Website Premium SaaS iniciado e equipe alocada.',
    user: 'Ryan Padilha',
    role: 'CEO / Project Sponsor',
    time: '09:15',
    date: '23 Jun 2026',
    icon: Folder,
    badgeColor: 'text-axion-purple bg-axion-purple/10 border-axion-purple/20'
  },
  {
    id: 4,
    type: 'employee_registered',
    message: 'Colaborador Felipe Almeida (Dev Frontend) integrado no RH.',
    user: 'Renata Souza',
    role: 'Head of People',
    time: '08:30',
    date: '23 Jun 2026',
    icon: ShieldCheck,
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
  },
  {
    id: 5,
    type: 'product_updated',
    message: 'Estoque do produto Licença AWS Servidores atualizado (Crítico: 3 restantes).',
    user: 'Felipe Almeida',
    role: 'DevOps Lead',
    time: 'Aontem às 17:45',
    date: '22 Jun 2026',
    icon: RefreshCw,
    badgeColor: 'text-axion-cyan bg-axion-cyan/10 border-axion-cyan/20'
  },
  {
    id: 6,
    type: 'task_completed',
    message: 'Tarefa comercial "Revisão tributária Filial Norte" homologada.',
    user: 'Guilherme Silva Santos',
    role: 'Diretor Financeiro',
    time: 'Aontem às 16:20',
    date: '22 Jun 2026',
    icon: CheckCircle,
    badgeColor: 'text-white bg-slate-800 border-slate-700'
  }
];

export default function TimelineUniversal() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -12 },
    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 260, damping: 25 } }
  };

  return (
    <div className="p-6 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full">
      <div className="flex items-center justify-between mb-6 border-b border-slate-850 pb-4 shrink-0">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            Histórico Global e Auditoria
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Rastreamento de auditoria e operações de negócios em tempo real</p>
        </div>
        <span className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 bg-axion-card border border-slate-800 px-2 py-1 rounded-lg">
          {Clock ? <Clock className="w-3 h-3 text-slate-500 animate-spin" style={{ animationDuration: '3s' }} /> : null}
          Feed de Operações
        </span>
      </div>

      {/* Timeline items list container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative pl-7 space-y-6 border-l border-slate-800/90 ml-3 py-2"
      >
        {MOCK_EVENTS.map((event) => {
          const IconComponent = event.icon;
          const userAvatar = event.user.split(' ').map(n => n[0]).join('').slice(0, 2);

          return (
            <motion.div
              key={event.id}
              variants={itemVariants}
              className="relative group/timeline flex items-start justify-between gap-4 text-xs text-slate-350"
            >
              {/* Timeline dot icon container */}
              <div className={`absolute -left-[39px] top-0 w-8 h-8 rounded-xl border flex items-center justify-center shadow-lg ${event.badgeColor} z-10 transition-transform duration-300 group-hover/timeline:scale-105`}>
                {IconComponent ? <IconComponent className="w-4 h-4" /> : null}
              </div>

              {/* Event Content card */}
              <div className="flex-1 min-w-0 flex gap-3">
                {/* User avatar initials */}
                <div className="w-8 h-8 rounded-full bg-slate-900/80 border border-slate-850 flex items-center justify-center text-[10px] font-extrabold text-slate-300 shrink-0 select-none shadow">
                  {userAvatar}
                </div>

                <div className="flex flex-col gap-0.5 min-w-0 pr-1">
                  <span className="font-semibold text-slate-200 group-hover/timeline:text-white transition-colors leading-relaxed">
                    {event.message}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5 text-[9px] text-slate-500 font-semibold leading-none mt-1">
                    <span>Por {event.user}</span>
                    <span className="text-slate-700">•</span>
                    <span className="text-slate-500">{event.role}</span>
                  </div>
                </div>
              </div>

              {/* Log timestamp metadata */}
              <div className="text-right shrink-0 flex flex-col items-end gap-0.5 select-none pl-2">
                <span className="text-[10px] font-extrabold text-slate-300">{event.time}</span>
                <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">{event.date}</span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
