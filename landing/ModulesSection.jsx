import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  DollarSign,
  Folder,
  UserCheck,
  Package,
  Cpu,
  FileText,
  Sparkles
} from 'lucide-react';
import { LANDING_MODULES } from '../../data/landing';

export default function ModulesSection() {
  const getIcon = (id) => {
    switch (id) {
      case 'crm':
        return <Users className="w-5 h-5 text-axion-blue" />;
      case 'financeiro':
        return <DollarSign className="w-5 h-5 text-emerald-400" />;
      case 'projetos':
        return <Folder className="w-5 h-5 text-axion-purple" />;
      case 'rh':
        return <UserCheck className="w-5 h-5 text-purple-400" />;
      case 'estoque':
        return <Package className="w-5 h-5 text-amber-500" />;
      case 'ai':
        return <Cpu className="w-5 h-5 text-axion-cyan animate-pulse" />;
      case 'meuespaco':
        return <FileText className="w-5 h-5 text-slate-350" />;
      default:
        return <Sparkles className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <section className="py-20 select-none text-left" id="landing-modules">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] bg-slate-800 border border-slate-750 rounded-full px-2.5 py-1 text-slate-400 font-extrabold uppercase">
            Módulos do Sistema
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Tudo o que sua holding precisa.
          </h2>
          <p className="text-xs sm:text-sm text-slate-450">
            Navegue pelos módulos funcionais integrados da Axion para controlar as operações em minutos.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {LANDING_MODULES.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="bg-axion-card/40 border border-slate-800/80 rounded-3xl p-5 hover:border-slate-700/60 hover:bg-axion-card transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Icon and category badge header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                    {getIcon(module.id)}
                  </div>
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 bg-slate-900 border border-slate-850 px-2 py-0.5 rounded-md">
                    {module.badge}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-axion-blue transition-colors">
                  {module.title}
                </h3>
                
                <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                  {module.description}
                </p>
              </div>

              {/* Bottom detail action */}
              <div className="mt-5 pt-3 border-t border-slate-900 text-[10px] font-extrabold text-slate-500 uppercase flex items-center justify-between group-hover:text-slate-350 transition-colors">
                <span>Módulo Integrado</span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-axion-blue transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
