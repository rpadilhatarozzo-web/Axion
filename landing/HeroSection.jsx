import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Shield, Play } from 'lucide-react';

export default function HeroSection({ onStartFreeTrial, onNavigateToDemo }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 select-none text-left">
      {/* Background ambient radial glows */}
      <div className="absolute top-10 right-0 w-[450px] h-[450px] bg-gradient-to-bl from-axion-blue/10 via-axion-purple/10 to-transparent filter blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-20 left-10 w-[300px] h-[300px] bg-axion-cyan/5 filter blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left text column */}
        <div className="lg:col-span-6 space-y-6">
          {/* Micro-badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-axion-blue/10 to-axion-purple/10 border border-axion-blue/20 rounded-full px-3 py-1.5 text-xs text-slate-200 font-bold"
          >
            <Sparkles className="w-4 h-4 text-axion-cyan animate-pulse" />
            <span>Gestão Integrada com IA de nível SaaS</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl xl:text-6xl font-black text-white leading-[1.1] tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400"
          >
            Gerencie sua empresa em um único lugar.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-lg"
          >
            CRM, Financeiro, Projetos, RH, Estoque e IA em uma plataforma moderna, rápida e totalmente multi-tenant.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              onClick={onStartFreeTrial}
              className="bg-gradient-to-r from-axion-blue to-axion-purple hover:opacity-90 active:scale-95 text-white font-extrabold text-xs py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-axion-blue/20"
              id="hero-btn-trial"
            >
              <span>Teste Grátis</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onNavigateToDemo}
              className="bg-slate-800/80 hover:bg-slate-750 hover:text-white text-slate-200 border border-slate-700/60 font-extrabold text-xs py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
              id="hero-btn-demo"
            >
              <Play className="w-3.5 h-3.5 fill-slate-350 stroke-none" />
              <span>Solicitar Demonstração</span>
            </button>
          </motion.div>

          {/* Trust factors */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-4 pt-4 border-t border-slate-900 text-xs text-slate-500 font-semibold"
          >
            <div className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-emerald-500" />
              <span>Sem cartão de crédito</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
            <div>
              <span>Teste grátis por 14 dias</span>
            </div>
          </motion.div>
        </div>

        {/* Right mockup column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-6 relative"
        >
          {/* Visual glassmorphic mockup simulating the platform dashboard */}
          <div className="bg-axion-card/50 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl p-4 shadow-black/80 relative">
            {/* Top window buttons */}
            <div className="flex gap-1.5 pb-3.5 border-b border-slate-900 select-none">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>

            {/* Simulated UI grids */}
            <div className="space-y-4 pt-4 text-xs">
              {/* Header metrics row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#111827]/80 border border-slate-900 rounded-xl p-3">
                  <span className="text-[10px] text-slate-500 font-bold block uppercase">MRR Receita</span>
                  <span className="text-sm font-black text-white mt-1 block">R$ 31.200</span>
                </div>
                <div className="bg-[#111827]/80 border border-slate-900 rounded-xl p-3">
                  <span className="text-[10px] text-slate-500 font-bold block uppercase">Clientes</span>
                  <span className="text-sm font-black text-white mt-1 block">25 Ativas</span>
                </div>
                <div className="bg-[#111827]/80 border border-slate-900 rounded-xl p-3">
                  <span className="text-[10px] text-slate-500 font-bold block uppercase">Uptime</span>
                  <span className="text-sm font-black text-emerald-450 mt-1 block">99.9%</span>
                </div>
              </div>

              {/* Graphical simulation container */}
              <div className="bg-[#111827]/80 border border-slate-900 rounded-2xl p-4 h-40 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold">
                  <span>EXPANSÃO RECORRENTE SEMESTRAL</span>
                  <span className="text-axion-cyan">+18% Crescimento</span>
                </div>
                {/* Visual mock chart waves */}
                <div className="flex items-end justify-between h-20 px-2 gap-1.5">
                  <div className="bg-axion-blue/20 w-full h-[40%] rounded-md hover:bg-axion-blue/40 transition-all" />
                  <div className="bg-axion-blue/20 w-full h-[55%] rounded-md hover:bg-axion-blue/40 transition-all" />
                  <div className="bg-axion-blue/30 w-full h-[48%] rounded-md hover:bg-axion-blue/50 transition-all" />
                  <div className="bg-axion-blue/45 w-full h-[70%] rounded-md hover:bg-axion-blue/65 transition-all" />
                  <div className="bg-axion-purple/50 w-full h-[62%] rounded-md hover:bg-axion-purple/70 transition-all" />
                  <div className="bg-axion-cyan/70 w-full h-[90%] rounded-md hover:bg-axion-cyan/90 transition-all" />
                </div>
              </div>
            </div>

            {/* Glow float overlay simulating Axion AI suggestion */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-gradient-to-tr from-slate-900 to-axion-card border border-axion-cyan/35 rounded-2xl p-3.5 shadow-2xl flex items-start gap-2.5 max-w-xs text-left"
            >
              <div className="w-7 h-7 rounded-lg bg-axion-cyan/15 flex items-center justify-center text-axion-cyan shrink-0">
                <Sparkles className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-black text-white block">Axion AI Smart Alert</span>
                <span className="text-[9px] text-slate-350 leading-relaxed block mt-0.5">
                  Stark Tech atingiu limite de cotas do plano Pro. Recomendar upgrade.
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
