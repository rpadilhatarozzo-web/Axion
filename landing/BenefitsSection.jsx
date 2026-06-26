import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Users, Cpu, TrendingUp } from 'lucide-react';

export default function BenefitsSection() {
  const benefits = [
    {
      icon: Compass,
      title: 'Plataforma Tudo-em-Um',
      description: 'Chega de assinar 5 ferramentas diferentes. CRM, Finanças, Projetos, RH e Estoque estão integrados nativamente.',
      color: 'text-axion-blue bg-axion-blue/10 border-axion-blue/20'
    },
    {
      icon: Users,
      title: 'Segurança Multi-Tenant',
      description: 'Mantenha os dados de suas filiais ou clientes completamente isolados logicamente com chaves criptográficas exclusivas.',
      color: 'text-axion-purple bg-axion-purple/10 border-axion-purple/20'
    },
    {
      icon: Cpu,
      title: 'IA Generativa & Preditiva',
      description: 'Tome decisões guiadas por relatórios automatizados, diagnósticos de engajamento e insights preditivos em tempo real.',
      color: 'text-axion-cyan bg-axion-cyan/10 border-axion-cyan/20'
    },
    {
      icon: TrendingUp,
      title: 'Faturamento Inteligente',
      description: 'Calcule o MRR de suas subsidiárias, divida parcelas no split financeiro e reduza custos operacionais em até 40%.',
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    }
  ];

  return (
    <section className="py-20 bg-slate-900/35 border-y border-slate-900 select-none text-left relative" id="landing-benefits">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] bg-slate-800 border border-slate-750 rounded-full px-2.5 py-1 text-slate-400 font-extrabold uppercase">
            Benefícios
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Por que escolher o Axion OS?
          </h2>
          <p className="text-xs sm:text-sm text-slate-450">
            A infraestrutura corporativa definitiva para modernizar a gestão de holdings e empresas SaaS.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-axion-card border border-slate-800 rounded-3xl p-5 hover:border-slate-700/60 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  {/* Icon Wrapper */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${benefit.color}`}>
                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  
                  <h3 className="text-sm font-bold text-white mt-5 group-hover:text-axion-blue transition-colors">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
