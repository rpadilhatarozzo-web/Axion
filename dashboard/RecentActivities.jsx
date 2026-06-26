import { motion } from 'framer-motion';
import { UserPlus, ShoppingBag, Folder, ShieldCheck, RefreshCw, HelpCircle } from 'lucide-react';

const activities = [
  { id: 1, text: 'Cliente Roberto Silva (Tech Solutions) criado no CRM', time: 'Há 10 min', type: 'crm', user: 'Amanda Costa', icon: UserPlus, color: 'text-axion-blue bg-axion-blue/10 border-axion-blue/20' },
  { id: 2, text: 'Venda de R$ 12.500,00 processada com sucesso', time: 'Há 25 min', type: 'finance', user: 'Caixa Automático', icon: ShoppingBag, color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' },
  { id: 3, text: 'Projeto Website SaaS iniciado com 5 membros', time: 'Há 1 hora', type: 'project', user: 'Ryan Padilha', icon: Folder, color: 'text-axion-purple bg-axion-purple/10 border-axion-purple/20' },
  { id: 4, text: 'Funcionário Felipe Almeida cadastrado no RH', time: 'Há 3 horas', type: 'rh', user: 'Renata Souza', icon: ShieldCheck, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  { id: 5, text: 'Produto Licença AWS Servidores atualizado no estoque', time: 'Há 5 horas', type: 'inventory', user: 'Felipe Almeida', icon: RefreshCw, color: 'text-axion-cyan bg-axion-cyan/10 border-axion-cyan/20' },
];

export default function RecentActivities() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
      className="p-5 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-6 shrink-0">
          <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
            {RefreshCw ? <RefreshCw className="w-4.5 h-4.5 text-axion-blue" /> : null}
            Atividades Recentes
          </h3>
          <span className="text-[10px] font-semibold text-slate-500">
            Tempo real
          </span>
        </div>

        <div className="relative pl-6 space-y-5 border-l border-slate-800 ml-3.5 py-1">
          {activities.map((act, index) => {
            const Icon = act.icon || HelpCircle;
            return (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: 0.35 + index * 0.05 }}
                className="relative group/timeline flex flex-col gap-1.5 text-xs text-slate-350"
              >
                {/* Timeline node icon */}
                <div className={`absolute -left-[35px] top-0 w-7 h-7 rounded-xl border flex items-center justify-center shadow-md ${act.color} z-10 shrink-0 group-hover/timeline:scale-105 transition-transform duration-300`}>
                  {Icon ? <Icon className="w-3.5 h-3.5" /> : null}
                </div>

                {/* Content */}
                <div className="flex flex-col gap-1 pr-2">
                  <span className="font-semibold text-slate-200 group-hover/timeline:text-white transition-colors">
                    {act.text}
                  </span>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500 font-semibold leading-none">
                    <span>Por {act.user}</span>
                    <span>•</span>
                    <span>{act.time}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
