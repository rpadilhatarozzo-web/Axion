import { motion } from 'framer-motion';
import { Sparkles, Bot, Zap, ArrowRight } from 'lucide-react';

const insights = [
  { id: 1, text: 'Faturamento cresceu 18% no atacado devido ao aumento do ticket médio.', highlight: 'Faturamento cresceu 18%' },
  { id: 2, text: '3 projetos estão em risco crítico de atraso no cronograma e necessitam alocação de equipe.', highlight: '3 projetos em risco' },
  { id: 3, text: 'Produto Leitor Bluetooth precisa de reposição de estoque imediata (restam 0 unidades).', highlight: 'Reposição imediata' },
];

export default function AIInsights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
      className="p-5 bg-gradient-to-tr from-axion-cyan/10 to-indigo-950/10 border border-axion-cyan/20 rounded-2xl shadow-xl w-full flex flex-col justify-between relative overflow-hidden"
    >
      {/* Background cyan radial glow */}
      <div className="absolute -right-12 -top-12 w-32 h-32 rounded-full bg-axion-cyan/10 filter blur-3xl animate-pulse" />

      <div>
        <div className="flex items-center justify-between mb-4 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-axion-cyan/15 border border-axion-cyan/25 flex items-center justify-center text-axion-cyan shadow-sm shadow-axion-cyan/5">
              {Bot ? <Bot className="w-4 h-4" /> : null}
            </div>
            <h3 className="text-sm font-bold text-white tracking-tight">AI Insights & Recomendações</h3>
          </div>
          <span className="flex items-center gap-1 text-[9px] font-bold text-axion-cyan uppercase tracking-wider bg-axion-cyan/10 border border-axion-cyan/25 px-2 py-0.5 rounded-lg animate-pulse">
             {Zap ? <Zap className="w-2.5 h-2.5" /> : null}
            Ativo
          </span>
        </div>

        <div className="space-y-3">
          {insights.map((ins, index) => (
            <motion.div
              key={ins.id}
              whileHover={{ x: 2 }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: 0.25 + index * 0.05 }}
              className="p-3 rounded-xl bg-axion-card/30 border border-slate-800/80 hover:border-axion-cyan/30 transition-all text-xs text-slate-300 flex items-start gap-3"
            >
              {Sparkles ? <Sparkles className="w-4.5 h-4.5 text-axion-cyan shrink-0 mt-0.5" /> : null}
              <div className="flex-1 flex flex-col gap-1">
                <span className="font-medium leading-relaxed">
                  {/* Highlight specific words */}
                  <span dangerouslySetInnerHTML={{
                    __html: ins.text.replace(
                      ins.highlight,
                      `<strong class="text-axion-cyan font-bold">${ins.highlight}</strong>`
                    )
                  }} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-850 shrink-0 flex items-center justify-between text-[10px] text-slate-500 font-medium">
        <span>Próxima atualização em 10 min</span>
        <button className="flex items-center gap-1 text-axion-cyan hover:text-cyan-400 hover:underline transition-all cursor-pointer">
          Perguntar ao Copiloto
           {ArrowRight ? <ArrowRight className="w-3.5 h-3.5" /> : null}
        </button>
      </div>
    </motion.div>
  );
}
