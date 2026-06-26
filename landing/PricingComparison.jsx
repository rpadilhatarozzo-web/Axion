import React from 'react';
import { Info, Check, X } from 'lucide-react';

export default function PricingComparison() {
  const comparisonRows = [
    { name: 'Limite de Usuários', free: '1 usuário', starter: 'Até 5', pro: 'Até 20', business: 'Ilimitados' },
    { name: 'Empresas Subsidiárias', free: '1 empresa', starter: 'Até 2', pro: 'Até 5', business: 'Ilimitadas' },
    { name: 'Armazenamento em Nuvem', free: '500 MB', starter: '5 GB', pro: '50 GB', business: '500 GB' },
    { name: 'Matriz de Permissões', free: 'Padrão (Fixa)', starter: 'Editável', pro: 'Editável + Personalizados', business: 'Customização Total' },
    { name: 'Axion AI Inteligência', free: 'Básico (5 q/mês)', starter: 'Básico', pro: 'Completo (Ilimitado)', business: 'Customizado (Ilimitado)' },
    { name: 'Painel de Auditoria (Logs)', free: 'Não disponível', starter: 'Logs de 7 dias', pro: 'Logs de 30 dias', business: 'Logs Completos' },
    { name: 'Suporte Técnico', free: 'Comunidade', starter: 'E-mail (24h)', pro: 'Chat Prioritário (24/7)', business: 'Gerente Dedicado (SLA 2h)' },
    { name: 'White Label Customizado', free: 'Não', freeCheck: false, starter: 'Não', starterCheck: false, pro: 'Não', proCheck: false, business: 'Sim', businessCheck: true },
    { name: 'Integrações Externas & API', free: 'Não', freeCheck: false, starter: 'Apenas Leitura', pro: 'Leitura e Escrita', business: 'Total + Chaves SSH' }
  ];

  return (
    <div className="py-12 bg-slate-900/10 border-t border-slate-900 select-none text-left">
      <div className="max-w-7xl mx-auto px-6 space-y-6">
        {/* Title */}
        <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
          <Info className="w-4 h-4 text-axion-blue" />
          <span>Comparativo Granular dos Planos</span>
        </h3>

        {/* Matrix Comparison Table */}
        <div className="border border-slate-800 rounded-2xl overflow-hidden bg-axion-card/30 shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/40 text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">
                  <th className="py-4 px-5">Recurso ou Limite</th>
                  <th className="py-4 px-3 text-center">Gratuito</th>
                  <th className="py-4 px-3 text-center text-axion-blue">Starter</th>
                  <th className="py-4 px-3 text-center text-axion-purple">Pro</th>
                  <th className="py-4 px-3 text-center text-axion-cyan">Business</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-slate-850 hover:bg-slate-800/10 text-xs transition-colors"
                  >
                    <td className="py-3.5 px-5 font-bold text-white">
                      {row.name}
                    </td>
                    
                    {/* Free column */}
                    <td className="py-3.5 px-3 text-center text-slate-400">
                      {row.freeCheck !== undefined ? (
                        row.freeCheck ? <Check className="w-4 h-4 text-emerald-450 mx-auto" /> : <X className="w-4 h-4 text-slate-650 mx-auto" />
                      ) : (
                        row.free
                      )}
                    </td>

                    {/* Starter column */}
                    <td className="py-3.5 px-3 text-center text-slate-350">
                      {row.starterCheck !== undefined ? (
                        row.starterCheck ? <Check className="w-4 h-4 text-emerald-450 mx-auto" /> : <X className="w-4 h-4 text-slate-650 mx-auto" />
                      ) : (
                        row.starter
                      )}
                    </td>

                    {/* Pro column */}
                    <td className="py-3.5 px-3 text-center text-slate-200 bg-axion-purple/5">
                      {row.proCheck !== undefined ? (
                        row.proCheck ? <Check className="w-4 h-4 text-axion-purple mx-auto" /> : <X className="w-4 h-4 text-slate-650 mx-auto" />
                      ) : (
                        row.pro
                      )}
                    </td>

                    {/* Business column */}
                    <td className="py-3.5 px-3 text-center text-slate-100 font-semibold">
                      {row.businessCheck !== undefined ? (
                        row.businessCheck ? <Check className="w-4 h-4 text-axion-cyan mx-auto" /> : <X className="w-4 h-4 text-slate-650 mx-auto" />
                      ) : (
                        row.business
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
