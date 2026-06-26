import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, AlertTriangle, Flame, Award, ArrowUpRight, ArrowDownRight, Compass } from 'lucide-react';

export default function CRMInsights({ leads = [], onSelectLead }) {
  // 1. Dynamic Calculations of Insights
  
  // Find highest value open lead with high probability
  const hotLead = leads.find(l => 
    l.status !== 'Fechado Ganho' && l.status !== 'Fechado Perdido' && l.probability >= 80
  );

  // Find open lead with very low probability
  const riskLead = leads.find(l => 
    l.status !== 'Fechado Ganho' && l.status !== 'Fechado Perdido' && l.probability <= 30
  );

  // Calculate best seller this month based on closed won values
  const sellerSummary = leads.reduce((acc, lead) => {
    if (lead.status === 'Fechado Ganho') {
      acc[lead.responsible] = (acc[lead.responsible] || 0) + lead.value;
    }
    return acc;
  }, {});

  let bestSellerName = 'Ana Carolina'; // fallback
  let bestSellerRevenue = 120000;
  
  const sellersSorted = Object.entries(sellerSummary).sort((a, b) => b[1] - a[1]);
  if (sellersSorted.length > 0) {
    bestSellerName = sellersSorted[0][0];
    bestSellerRevenue = sellersSorted[0][1];
  }

  // Find a high chance deal (Proposta/Negociação with high probability)
  const highChanceDeal = leads.find(l => 
    (l.status === 'Proposta' || l.status === 'Negociação') && l.probability >= 70 && l.id !== (hotLead?.id)
  );

  // Construct insights array
  const insights = [
    {
      id: 'ins-1',
      type: 'hot',
      title: 'Lead Quente Identificado',
      icon: Flame,
      colorClass: 'border-orange-500/20 text-orange-400 bg-orange-500/5 shadow-orange-500/2',
      description: hotLead 
        ? `O lead ${hotLead.name} (${hotLead.company}) tem ${hotLead.probability}% de probabilidade de fechamento para um negócio de R$ ${hotLead.value.toLocaleString('pt-BR')}. Recomenda-se contato imediato.`
        : 'Nenhum lead com alta probabilidade (>80%) pendente no momento.',
      lead: hotLead
    },
    {
      id: 'ins-2',
      type: 'risk',
      title: 'Negócio em Risco',
      icon: AlertTriangle,
      colorClass: 'border-rose-500/20 text-rose-455 bg-rose-500/5 shadow-rose-500/2',
      description: riskLead
        ? `O lead ${riskLead.name} (${riskLead.company}) está com probabilidade de ${riskLead.probability}% na etapa "${riskLead.status}". Verifique tarefas pendentes ou faça follow-up.`
        : 'Todos os negócios em andamento possuem probabilidade saudável (>30%).',
      lead: riskLead
    },
    {
      id: 'ins-3',
      type: 'champion',
      title: 'Performance Comercial',
      icon: Award,
      colorClass: 'border-emerald-500/20 text-emerald-400 bg-emerald-500/5 shadow-emerald-500/2',
      description: `O vendedor ${bestSellerName} lidera o funil este mês, com R$ ${bestSellerRevenue.toLocaleString('pt-BR')} convertidos em negócios ganhos.`,
      lead: null
    },
    {
      id: 'ins-4',
      type: 'opportunity',
      title: 'Alta Chance de Fechamento',
      icon: Sparkles,
      colorClass: 'border-purple-500/20 text-purple-400 bg-purple-500/5 shadow-purple-500/2',
      description: highChanceDeal
        ? `O negócio de ${highChanceDeal.name} (${highChanceDeal.company}) no valor de R$ ${highChanceDeal.value.toLocaleString('pt-BR')} está na coluna "${highChanceDeal.status}" com ${highChanceDeal.probability}% de chance.`
        : 'Nenhum outro negócio em estágio avançado com alta probabilidade no momento.',
      lead: highChanceDeal
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 140, damping: 18 } }
  };

  return (
    <div className="space-y-6 text-left select-none">
      
      {/* Header section */}
      <div className="border-b border-slate-850 pb-4">
        <h3 className="text-sm font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
          {Sparkles ? <Sparkles className="w-4.5 h-4.5 text-axion-cyan animate-pulse" /> : null}
          CRM Insights por Inteligência Artificial
        </h3>
        <p className="text-xs text-slate-500 mt-1">Sugestões de ações comerciais baseadas no comportamento do funil de vendas</p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {insights.map((insight) => {
          const Icon = insight.icon;
          return (
            <motion.div
              key={insight.id}
              variants={itemVariants}
              whileHover={{ y: -3 }}
              className={`p-5 rounded-2xl border ${insight.colorClass} shadow-xl flex flex-col justify-between h-[180px] relative overflow-hidden`}
            >
              {/* Internal glow */}
              <div className="absolute -right-6 -bottom-6 w-20 h-20 rounded-full bg-inherit filter blur-2xl opacity-10" />

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-slate-950/40 border border-slate-800 text-inherit">
                    {Icon ? <Icon className="w-4 h-4" /> : null}
                  </div>
                  <h4 className="font-extrabold text-xs text-slate-200 tracking-wide">{insight.title}</h4>
                </div>
                
                <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">
                  {insight.description}
                </p>
              </div>

              {/* Action Button if lead is associated */}
              {insight.lead && onSelectLead ? (
                <button
                  onClick={() => onSelectLead(insight.lead)}
                  className="text-[9px] font-extrabold text-axion-blue hover:text-blue-400 uppercase tracking-widest flex items-center gap-1.5 cursor-pointer mt-3 w-fit transition-colors shrink-0"
                >
                  <span>Abrir Detalhes do Lead</span>
                  {ArrowUpRight ? <ArrowUpRight className="w-3.5 h-3.5" /> : null}
                </button>
              ) : (
                <div className="text-[8px] font-bold uppercase tracking-widest text-slate-550 flex items-center gap-1 mt-3">
                  {Compass ? <Compass className="w-3 h-3 text-slate-600" /> : null}
                  <span>Monitoramento Ativo</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
