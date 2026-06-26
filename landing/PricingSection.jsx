import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Award, Building } from 'lucide-react';
import { LANDING_PLANS } from '../../data/landing';

export default function PricingSection({ onSelectPlan }) {
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // 'monthly' | 'annual'

  const getPlanIcon = (id) => {
    switch (id) {
      case 'free':
        return <Building className="w-5 h-5 text-slate-400" />;
      case 'starter':
        return <Zap className="w-5 h-5 text-axion-blue" />;
      case 'pro':
        return <Star className="w-5 h-5 text-axion-purple animate-pulse" />;
      case 'business':
        return <Award className="w-5 h-5 text-axion-cyan" />;
      default:
        return <Zap className="w-5 h-5 text-slate-400" />;
    }
  };

  const getPlanBorder = (id) => {
    switch (id) {
      case 'pro':
        return 'border-axion-purple/50 shadow-xl shadow-axion-purple/5';
      case 'business':
        return 'border-axion-cyan/30';
      case 'starter':
        return 'border-axion-blue/30';
      default:
        return 'border-slate-800';
    }
  };

  return (
    <section className="py-20 bg-slate-900/10 border-t border-slate-900 select-none text-left" id="landing-pricing">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-[10px] bg-slate-800 border border-slate-750 rounded-full px-2.5 py-1 text-slate-400 font-extrabold uppercase">
            Planos de Assinatura
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Escolha o plano ideal para seu negócio
          </h2>
          <p className="text-xs sm:text-sm text-slate-450">
            Comece grátis e faça upgrade conforme sua holding expandir. Preços transparentes sem surpresas.
          </p>
        </div>

        {/* Switch Billing Period */}
        <div className="flex items-center justify-center gap-3 mb-16">
          <span className={`text-xs font-bold ${billingPeriod === 'monthly' ? 'text-white' : 'text-slate-500'}`}>
            Faturamento Mensal
          </span>

          <button
            onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'annual' : 'monthly')}
            className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer relative ${
              billingPeriod === 'annual' ? 'bg-axion-blue' : 'bg-slate-800 border border-slate-750'
            }`}
            id="billing-period-switch"
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                billingPeriod === 'annual' ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>

          <span className={`text-xs font-bold flex items-center gap-1.5 ${billingPeriod === 'annual' ? 'text-white' : 'text-slate-500'}`}>
            <span>Faturamento Anual</span>
            <span className="bg-emerald-500/10 text-emerald-450 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase">
              Economize 20%
            </span>
          </span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {LANDING_PLANS.map((plan, index) => {
            const price = billingPeriod === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
            const isPro = plan.id === 'pro';
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`bg-axion-card/60 border ${getPlanBorder(plan.id)} rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden transition-all duration-300`}
              >
                {/* Glow accent for high value plans */}
                {isPro && (
                  <div className="absolute top-0 right-0 left-0 h-24 bg-gradient-to-b from-axion-purple/10 to-transparent filter blur-md -z-10" />
                )}

                <div>
                  {/* Plan Badge & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${
                      isPro
                        ? 'bg-axion-purple/10 text-axion-purple border-axion-purple/20'
                        : plan.id === 'business'
                        ? 'bg-axion-cyan/10 text-axion-cyan border-axion-cyan/20'
                        : plan.id === 'starter'
                        ? 'bg-axion-blue/10 text-axion-blue border-axion-blue/20'
                        : 'bg-slate-800 text-slate-450 border-slate-700'
                    }`}>
                      {plan.badge}
                    </span>
                    {getPlanIcon(plan.id)}
                  </div>

                  <h3 className="text-md font-extrabold text-white">{plan.name}</h3>
                  <p className="text-[11px] text-slate-500 mt-1 leading-normal">{plan.desc}</p>
                  
                  {/* Price */}
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-2xl font-black text-white">R$ {price}</span>
                    <span className="text-xs text-slate-500 font-bold">{plan.frequency}</span>
                  </div>

                  {/* Bullet Features */}
                  <ul className="mt-6 space-y-3 text-xs text-slate-350 border-t border-slate-900 pt-5">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-450 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Simulated signup trigger button */}
                <div className="mt-8">
                  <button
                    onClick={() => onSelectPlan(plan.name)}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                      isPro
                        ? 'bg-gradient-to-r from-axion-blue to-axion-purple text-white hover:opacity-90 shadow shadow-axion-blue/20'
                        : 'bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700/60'
                    }`}
                    id={`btn-choose-plan-${plan.id}`}
                  >
                    Começar Agora
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
