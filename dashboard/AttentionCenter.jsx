import { motion } from 'framer-motion';
import { AlertCircle, Clock, Package, HelpCircle, ArrowUpRight } from 'lucide-react';

const attentionItems = [
  { id: 1, text: 'Website Premium SaaS: marcos atrasados há 15 dias', type: 'critical', badge: 'Crítico', icon: Clock },
  { id: 2, text: 'Licenças AWS Servidores: restam apenas 3 unidades', type: 'warning', badge: 'Estoque Baixo', icon: Package },
  { id: 3, text: 'Fatura energia elétrica Filial Norte: vencida há 5 dias', type: 'critical', badge: 'Vencido', icon: AlertCircle },
  { id: 4, text: 'Assinatura contrato de locação: prazo encerra hoje', type: 'warning', badge: 'Urgente', icon: AlertCircle },
];

export default function AttentionCenter() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="p-5 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            Central de Atenção
          </h3>
          <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 border border-rose-500/25 px-2 py-0.5 rounded-lg animate-pulse">
            Ações Urgentes
          </span>
        </div>

        <div className="space-y-2.5">
          {attentionItems.map((item, index) => {
            const Icon = item.icon || HelpCircle;
            const isCritical = item.type === 'critical';

            return (
              <motion.div
                key={item.id}
                whileHover={{ x: 2 }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: 0.2 + index * 0.05 }}
                className="flex items-start gap-3 p-3 rounded-xl bg-axion-card/50 border border-slate-850 hover:border-slate-800 transition-all text-xs text-slate-300"
              >
                <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                  isCritical ? 'bg-rose-500/10 text-rose-400' : 'bg-amber-500/10 text-amber-400'
                }`}>
                  {Icon ? <Icon className="w-4 h-4" /> : <span className="w-4 h-4" />}
                </div>
                
                <div className="flex-1 min-w-0 pr-1 flex flex-col gap-1">
                  <span className="font-medium leading-relaxed">{item.text}</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md border ${
                      isCritical
                        ? 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                        : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                    }`}>
                      {item.badge}
                    </span>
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
