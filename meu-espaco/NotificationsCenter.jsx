import React, { useState } from 'react';
import { Bell, ShieldAlert, BadgeInfo, CheckCircle, Trash2, ArrowRight, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function NotificationsCenter({
  notifications = [],
  onDeleteNotification,
  onClearAll
}) {
  const [activeFilter, setActiveFilter] = useState('Todos');

  const getIcon = (type) => {
    switch (type) {
      case 'error': return <ShieldAlert className="w-4 h-4 text-rose-455 animate-pulse" />;
      case 'warning': return <ShieldAlert className="w-4 h-4 text-orange-455" />;
      case 'success': return <CheckCircle className="w-4 h-4 text-emerald-450" />;
      case 'info':
      default:
        return <BadgeInfo className="w-4 h-4 text-axion-blue" />;
    }
  };

  const getOriginBadge = (origin) => {
    switch (origin) {
      case 'CRM': return 'bg-blue-500/10 text-axion-blue border border-blue-500/25';
      case 'Projetos': return 'bg-purple-500/10 text-axion-purple border border-purple-500/25';
      case 'Financeiro': return 'bg-violet-500/10 text-violet-400 border border-violet-500/25';
      case 'RH': return 'bg-cyan-500/10 text-axion-cyan border border-cyan-500/25';
      default: return 'bg-slate-900 text-slate-500 border border-slate-800';
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeFilter === 'Todos') return true;
    return n.origin === activeFilter;
  });

  return (
    <div className="bg-axion-secondary border border-slate-850 rounded-2xl p-5 shadow-lg space-y-4 text-left h-full flex flex-col justify-between">
      
      <div className="space-y-4 flex-1">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-850 pb-3 select-none">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-axion-blue animate-pulse" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Notificações Integradas</h3>
          </div>
          {notifications.length > 0 && (
            <button
              onClick={onClearAll}
              className="text-[9px] font-extrabold uppercase text-slate-500 hover:text-slate-350 cursor-pointer"
            >
              Limpar todas
            </button>
          )}
        </div>

        {/* Filter buttons list */}
        <div className="flex bg-slate-950 p-1 border border-slate-850 rounded-xl select-none text-[8px] font-black uppercase text-center w-fit">
          {['Todos', 'CRM', 'Projetos', 'Financeiro', 'RH'].map(o => (
            <button
              key={o}
              onClick={() => setActiveFilter(o)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                activeFilter === o ? 'bg-slate-900 text-white border border-slate-800' : 'text-slate-500 hover:text-slate-350 border border-transparent'
              }`}
            >
              {o}
            </button>
          ))}
        </div>

        {/* Notifications list viewport */}
        <div className="space-y-2.5 max-h-[250px] overflow-y-auto pr-1">
          {filteredNotifications.map((not, idx) => (
            <motion.div
              key={not.id || idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="p-3 bg-slate-950/45 border border-slate-850 rounded-xl flex items-start justify-between gap-3 hover:border-slate-850 transition-colors"
            >
              <div className="flex items-start gap-3 min-w-0 text-left">
                <div className="p-1.5 bg-slate-900/80 rounded-xl border border-slate-800 shrink-0 mt-0.5">
                  {getIcon(not.type)}
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`px-1.5 py-0.2 rounded text-[7px] font-black uppercase tracking-wider ${getOriginBadge(not.origin)}`}>
                      {not.origin}
                    </span>
                    <span className="text-[8px] font-mono text-slate-550">{not.date}</span>
                  </div>
                  <p className="text-[10px] leading-relaxed text-slate-300 font-medium select-text">
                    {not.text}
                  </p>
                </div>
              </div>

              <button
                onClick={() => onDeleteNotification(not.id)}
                className="p-1.5 rounded-lg border border-transparent hover:border-slate-850 hover:bg-slate-900 text-slate-650 hover:text-rose-455 transition-colors cursor-pointer shrink-0"
                title="Excluir"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}

          {filteredNotifications.length === 0 && (
            <div className="text-center py-10 text-[9px] text-slate-655 font-bold uppercase tracking-wider select-none">
              Nenhuma notificação nesta visualização.
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
