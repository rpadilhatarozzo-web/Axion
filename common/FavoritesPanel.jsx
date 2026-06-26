import { motion } from 'framer-motion';
import { Star, Users, Folder, Package, ArrowUpRight } from 'lucide-react';

const FAVORITE_ITEMS = [
  { id: 1, type: 'client', name: 'Ryan Ventures & Holdings', details: 'Faturamento Anual Est.: R$ 2.4M', icon: Users, color: 'text-axion-blue bg-axion-blue/10 border-axion-blue/20' },
  { id: 2, type: 'project', name: 'Website Premium SaaS (Axion)', details: 'Time: 5 membros • Progresso: 75%', icon: Folder, color: 'text-axion-purple bg-axion-purple/10 border-axion-purple/20' },
  { id: 3, type: 'product', name: 'Licença AWS Servidores Cluster', details: 'Status: 3 licenças disponíveis', icon: Package, color: 'text-axion-cyan bg-axion-cyan/10 border-axion-cyan/20' },
];

export default function FavoritesPanel() {
  return (
    <div className="p-5 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
            {Star ? <Star className="w-4.5 h-4.5 text-amber-450 fill-amber-450/20" /> : null}
            Painel de Favoritos
          </h3>
          <span className="text-[9px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/25 px-2 py-0.5 rounded-lg uppercase tracking-wider select-none">
            Acesso Rápido
          </span>
        </div>

        <div className="space-y-3">
          {FAVORITE_ITEMS.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                whileHover={{ x: 2 }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: 0.1 + index * 0.05 }}
                className="flex items-center justify-between gap-4 p-3 rounded-xl bg-axion-card/50 border border-slate-850 hover:border-slate-800 transition-all text-xs text-slate-300"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`p-2 rounded-lg shrink-0 ${item.color}`}>
                    {IconComponent ? <IconComponent className="w-4 h-4" /> : null}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-200 truncate leading-snug group-hover:text-white">
                      {item.name}
                    </p>
                    <span className="text-[10px] text-slate-500 truncate mt-0.5 block">
                      {item.details}
                    </span>
                  </div>
                </div>

                {/* Arrow indicator */}
                <button
                  className="p-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-slate-500 hover:text-white transition-colors cursor-pointer shrink-0"
                  title="Abrir Registro"
                >
                  {ArrowUpRight ? <ArrowUpRight className="w-3.5 h-3.5" /> : null}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
