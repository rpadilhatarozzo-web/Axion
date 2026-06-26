import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BarChart, MessageSquare, Play, HelpCircle } from 'lucide-react';
import { AI_FEATURES } from '../../data/landing';

export default function AISection() {
  const getFeatureIcon = (idx) => {
    switch (idx) {
      case 0:
        return <Sparkles className="w-5 h-5 text-axion-cyan animate-pulse" />;
      case 1:
        return <MessageSquare className="w-5 h-5 text-axion-cyan" />;
      case 2:
        return <Play className="w-5 h-5 text-axion-cyan" />;
      case 3:
        return <BarChart className="w-5 h-5 text-axion-cyan" />;
      default:
        return <HelpCircle className="w-5 h-5 text-axion-cyan" />;
    }
  };

  return (
    <section className="py-20 relative overflow-hidden select-none text-left" id="landing-ai-section">
      {/* Background visual elements representing AI connectivity */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-axion-cyan/5 to-transparent filter blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: AI visual simulation card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 relative"
        >
          {/* Main Visual box */}
          <div className="bg-axion-card border border-axion-cyan/20 rounded-3xl p-5 shadow-2xl relative overflow-hidden">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4 text-[10px] font-bold text-slate-500 uppercase">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-axion-cyan animate-pulse" />
                <span className="text-white">Axion AI Assistant</span>
              </div>
              <span className="bg-axion-cyan/10 text-axion-cyan border border-axion-cyan/20 px-2 py-0.5 rounded-full">
                Online
              </span>
            </div>

            {/* AI Dialog mockup */}
            <div className="space-y-4 text-xs">
              {/* User Question */}
              <div className="flex justify-end">
                <div className="bg-axion-secondary border border-slate-800 rounded-2xl py-2 px-3.5 max-w-xs text-slate-200">
                  Como está a saúde financeira da Wayne Logística?
                </div>
              </div>

              {/* AI Typing / Answer */}
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-axion-cyan/10 flex items-center justify-center text-axion-cyan border border-axion-cyan/25 shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="bg-slate-900 border border-slate-850 rounded-2xl py-2.5 px-3.5 max-w-md text-slate-350 leading-relaxed">
                  Identifiquei que a Wayne Logística possui um crescimento de **12.5%** de receita no trimestre. Contudo, seu estoque de roteadores Cisco está abaixo do limite de segurança. Gostaria de criar uma tarefa de reposição no módulo Projetos?
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Descriptions list */}
        <div className="lg:col-span-6 space-y-6">
          {/* Micro tag */}
          <span className="text-[10px] bg-axion-cyan/10 border border-axion-cyan/20 rounded-full px-2.5 py-1 text-axion-cyan font-extrabold uppercase">
            Inteligência Artificial Generativa
          </span>

          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            Gestão inteligente dirigida por dados.
          </h2>

          <p className="text-xs sm:text-sm text-slate-450 leading-relaxed">
            Nossa IA generativa e preditiva analisa as métricas da sua empresa de ponta a ponta. Automatize fluxos de faturamento, preveja rupturas de estoque e receba diagnósticos organizacionais precisos.
          </p>

          {/* AI Sub-Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
            {AI_FEATURES.map((feat, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  {getFeatureIcon(i)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-normal">{feat.title}</h4>
                  <p className="text-[10px] text-slate-450 mt-1 leading-normal">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
