import React from 'react';
import { AlertCircle, ShieldAlert, Sparkles, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StockAlerts({ products = [] }) {
  // Dynamically calculate alerts from products list to keep it synced
  const activeProducts = products.filter(p => !p.arquivado);
  
  const alerts = [];

  activeProducts.forEach(p => {
    if (p.estoqueAtual === 0) {
      alerts.push({
        id: `alert-critical-${p.id}`,
        type: 'critical',
        title: 'Estoque Crítico / Zerado',
        description: `O produto "${p.name}" (${p.sku}) está com saldo zerado. Risco total de ruptura comercial.`,
        productName: p.name
      });
    } else if (p.estoqueAtual < p.estoqueMinimo) {
      alerts.push({
        id: `alert-low-${p.id}`,
        type: 'low',
        title: 'Estoque Abaixo do Mínimo',
        description: `O produto "${p.name}" (${p.sku}) está operando abaixo do limite mínimo de segurança (${p.estoqueAtual} de ${p.estoqueMinimo} ${p.unidade}).`,
        productName: p.name
      });
    }

    if (p.semGiroDias >= 90) {
      alerts.push({
        id: `alert-slow-${p.id}`,
        type: 'slow',
        title: 'Produto Sem Giro (Parado)',
        description: `O produto "${p.name}" (${p.sku}) está sem registros de saídas físicas há mais de 90 dias (${p.semGiroDias} dias sem giro).`,
        productName: p.name
      });
    }
  });

  const getAlertStyles = (type) => {
    switch (type) {
      case 'critical':
        return 'bg-rose-500/10 border-rose-500/20 text-rose-400 hover:border-rose-500/40 animate-pulse-slow';
      case 'low':
        return 'bg-orange-500/10 border-orange-500/20 text-orange-400 hover:border-orange-500/40';
      case 'slow':
        return 'bg-amber-500/10 border-amber-500/20 text-amber-400 hover:border-amber-500/40';
      default:
        return 'bg-slate-900 border-slate-800 text-slate-300';
    }
  };

  return (
    <div className="bg-axion-secondary border border-slate-850 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-850 pb-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-axion-blue" />
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider text-left">Central de Alertas Críticos</h3>
        </div>
        
        <span className="px-2 py-0.5 bg-slate-900 border border-slate-850 text-slate-500 font-extrabold font-mono text-[9px] rounded-md uppercase tracking-wider">
          {alerts.length} alertas ativos
        </span>
      </div>

      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {alerts.map((alert, idx) => (
          <motion.div
            key={alert.id || idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className={`p-4 border rounded-xl flex items-start gap-3 transition-colors ${getAlertStyles(alert.type)}`}
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="space-y-1 text-left">
              <span className="text-[10px] font-black uppercase tracking-wider">
                {alert.title}
              </span>
              <p className="text-[10.5px] leading-relaxed text-slate-300 font-medium">
                {alert.description}
              </p>
            </div>
          </motion.div>
        ))}

        {alerts.length === 0 && (
          <div className="text-center py-10 text-[10px] text-slate-650 font-bold uppercase tracking-wider">
            Excelente! Nenhum alerta crítico ativo no momento.
          </div>
        )}
      </div>
    </div>
  );
}
