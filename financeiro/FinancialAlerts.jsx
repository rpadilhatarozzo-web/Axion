import React from 'react';
import { ShieldAlert, AlertTriangle, AlertCircle, TrendingDown, Target } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FinancialAlerts({
  receivables = [],
  payables = [],
  goals = [],
  scaleFactor = 1
}) {
  const alerts = [];

  // 1. Overdue bills (Contas vencidas)
  const overdueReceivables = receivables.filter(r => r.status === 'Vencido');
  const overduePayables = payables.filter(p => p.status === 'Vencido');

  if (overduePayables.length > 0) {
    const sumPay = overduePayables.reduce((s, p) => s + p.valor, 0) * scaleFactor;
    alerts.push({
      id: 'al-overdue-pay',
      type: 'danger',
      title: `${overduePayables.length} despesas vencidas`,
      description: `Há contas a pagar vencidas totalizando R$ ${sumPay.toLocaleString('pt-BR')}. Risco de juros e multas operacionais.`,
      icon: ShieldAlert
    });
  }

  if (overdueReceivables.length > 0) {
    const sumRec = overdueReceivables.reduce((s, r) => s + r.valor, 0) * scaleFactor;
    alerts.push({
      id: 'al-overdue-rec',
      type: 'warning',
      title: `${overdueReceivables.length} faturas de clientes vencidas`,
      description: `Clientes possuem pendências financeiras no total de R$ ${sumRec.toLocaleString('pt-BR')}. Ação de cobrança recomendada.`,
      icon: AlertTriangle
    });
  }

  // 2. Near due bills (Próximas ao vencimento nos próximos 3 dias)
  const today = new Date();
  const isNearDue = (dateStr) => {
    const diff = new Date(dateStr) - today;
    const diffDays = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 3;
  };

  const nearPayables = payables.filter(p => p.status === 'Pendente' && isNearDue(p.vencimento));
  const nearReceivables = receivables.filter(r => r.status === 'Pendente' && isNearDue(r.vencimento));

  if (nearPayables.length > 0) {
    const sumNearPay = nearPayables.reduce((s, p) => s + p.valor, 0) * scaleFactor;
    alerts.push({
      id: 'al-near-pay',
      type: 'info',
      title: `${nearPayables.length} despesas a vencer em breve`,
      description: `Saídas programadas para os próximos 3 dias somam R$ ${sumNearPay.toLocaleString('pt-BR')}. Provisionar fundos bancários.`,
      icon: AlertCircle
    });
  }

  if (nearReceivables.length > 0) {
    const sumNearRec = nearReceivables.reduce((s, r) => s + r.valor, 0) * scaleFactor;
    alerts.push({
      id: 'al-near-rec',
      type: 'info',
      title: `${nearReceivables.length} recebimentos próximos`,
      description: `Faturamento previsto de R$ ${sumNearRec.toLocaleString('pt-BR')} para os próximos 3 dias.`,
      icon: AlertCircle
    });
  }

  // 3. Negative monthly cashflow check (Fluxo negativo)
  const receivedTotal = receivables.filter(r => r.status === 'Recebido').reduce((s, r) => s + r.valor, 0);
  const paidTotal = payables.filter(p => p.status === 'Pago').reduce((s, p) => s + p.valor, 0);
  if (receivedTotal < paidTotal) {
    alerts.push({
      id: 'al-flow-neg',
      type: 'danger',
      title: 'Fluxo Operacional Mensal Negativo',
      description: `As saídas liquidadas excedem as entradas este mês em R$ ${(paidTotal - receivedTotal).toLocaleString('pt-BR')}.`,
      icon: TrendingDown
    });
  }

  // 4. Low completion goals (Metas não atingidas - completion < 50%)
  const lowGoals = goals.filter(g => (g.current / g.target) < 0.50);
  lowGoals.forEach((goal) => {
    alerts.push({
      id: `al-goal-${goal.id}`,
      type: 'warning',
      title: `Meta sob risco: ${goal.title}`,
      description: `O progresso atual da meta ${goal.period} está abaixo de 50% do objetivo traçado.`,
      icon: Target
    });
  });

  const alertColors = {
    danger: 'border-rose-500/20 text-rose-455 bg-rose-500/5',
    warning: 'border-amber-500/20 text-amber-400 bg-amber-500/5',
    info: 'border-blue-500/20 text-blue-400 bg-blue-500/5'
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 180, damping: 20 } }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="p-5 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full flex flex-col justify-between"
    >
      <div className="border-b border-slate-850 pb-2.5 mb-4 select-none">
        <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
          {ShieldAlert ? <ShieldAlert className="w-4.5 h-4.5 text-rose-455" /> : null}
          Centro de Alertas Financeiros ({alerts.length})
        </h4>
        <span className="text-[10px] text-slate-500 font-bold block mt-0.5">Notificações automáticas de faturas atrasadas e limites operacionais</span>
      </div>

      <div className="space-y-3">
        {alerts.length === 0 ? (
          <div className="py-6 text-center text-slate-550 italic font-semibold">
            Nenhum alerta crítico ativo. Saúde financeira estável.
          </div>
        ) : (
          alerts.map((al) => {
            const Icon = al.icon;
            const colorClass = alertColors[al.type] || alertColors.info;
            
            return (
              <motion.div
                key={al.id}
                variants={item}
                className={`p-3 border rounded-xl flex items-start gap-3 text-xs leading-relaxed ${colorClass}`}
              >
                <div className="p-1 rounded-lg bg-slate-950/40 border border-slate-850 shrink-0 mt-0.5 text-inherit">
                  {Icon ? <Icon className="w-3.5 h-3.5" /> : null}
                </div>
                <div>
                  <h5 className="font-bold text-slate-200">{al.title}</h5>
                  <p className="text-[10px] text-slate-400 font-semibold mt-1">{al.description}</p>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
}
