import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Check, Bell, AlertTriangle, Info, CheckCircle } from 'lucide-react';

const initialNotifications = [
  { id: 1, text: 'Venda de R$ 85.900 cancelada na Loja Centro', category: 'Crítica', type: 'critical', time: 'Há 5 min', read: false },
  { id: 2, text: 'Servidor AWS atingindo limite crítico de CPU', category: 'Crítica', type: 'critical', time: 'Há 12 min', read: false },
  
  { id: 3, text: 'Novo lead qualificado: Ryan Ventures', category: 'Importante', type: 'important', time: 'Há 30 min', read: false },
  { id: 4, text: 'Reunião comercial alterada para as 15:00', category: 'Importante', type: 'important', time: 'Há 1 hora', read: false },
  
  { id: 5, text: 'Amanda Costa atualizou o quadro Kanban do CRM', category: 'Informativa', type: 'informative', time: 'Há 2 horas', read: false },
  { id: 6, text: 'Felipe Almeida completou o onboarding de RH', category: 'Informativa', type: 'informative', time: 'Há 1 dia', read: true },
];

export default function NotificationCenter({ isOpen, setIsOpen }) {
  const [notifications, setNotifications] = useState(initialNotifications);

  const handleMarkAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type) => {
    switch (type) {
      case 'critical':
        return AlertTriangle ? <AlertTriangle className="w-4.5 h-4.5 text-rose-500" /> : null;
      case 'important':
        return Bell ? <Bell className="w-4.5 h-4.5 text-amber-500" /> : null;
      default:
        return Info ? <Info className="w-4.5 h-4.5 text-cyan-500" /> : null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Sliding Drawer Container */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="w-screen max-w-md bg-axion-secondary border-l border-slate-800 shadow-2xl flex flex-col h-full"
        >
          {/* Drawer Header */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-axion-card border border-slate-800 flex items-center justify-center text-axion-blue">
                {Bell ? <Bell className="w-4.5 h-4.5" /> : null}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white leading-none mb-1">Central de Notificações</span>
                <span className="text-[10px] font-semibold text-slate-400">
                  {unreadCount} não lidas
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllRead}
                  className="text-[10px] font-bold text-axion-blue hover:text-blue-400 uppercase tracking-wider bg-axion-card hover:bg-slate-800 border border-slate-800 px-2 py-1 rounded transition-colors cursor-pointer"
                >
                  Marcar todas
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-lg bg-axion-card hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              >
                {X ? <X className="w-4 h-4" /> : null}
              </button>
            </div>
          </div>

          {/* Drawer Body - Scrollable Notifications */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar">
            {['critical', 'important', 'informative'].map((type) => {
              const catNotifications = notifications.filter((n) => n.type === type);
              if (catNotifications.length === 0) return null;
              
              const title = type === 'critical' ? 'Notificações Críticas' : type === 'important' ? 'Notificações Importantes' : 'Informativas';
              const titleColor = type === 'critical' ? 'text-rose-400' : type === 'important' ? 'text-amber-400' : 'text-cyan-400';

              return (
                <div key={type} className="space-y-2">
                  <div className={`text-[10px] font-bold tracking-wider uppercase ${titleColor}`}>
                    {title}
                  </div>
                  <div className="space-y-2">
                    {catNotifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3 rounded-2xl border transition-all relative flex gap-3 ${
                          notif.read
                            ? 'bg-axion-card/30 border-slate-800/80 text-slate-400'
                            : 'bg-axion-card border-slate-750 text-slate-100 shadow-md shadow-black/15'
                        }`}
                      >
                        {/* Icon */}
                        <div className="shrink-0 pt-0.5">{getIcon(notif.type)}</div>
                        
                        {/* Text */}
                        <div className="flex-1 flex flex-col gap-1 min-w-0 pr-6">
                          <span className={`text-xs font-medium leading-relaxed ${notif.read ? 'text-slate-500' : 'text-slate-200'}`}>
                            {notif.text}
                          </span>
                          <span className="text-[9px] font-semibold text-slate-500">
                            {notif.time}
                          </span>
                        </div>

                        {/* Unread Action Indicator */}
                        {!notif.read && (
                          <button
                            onClick={() => handleMarkAsRead(notif.id)}
                            className="absolute top-3 right-3 w-5 h-5 rounded-md hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-axion-blue border border-transparent hover:border-slate-800 transition-colors cursor-pointer"
                            title="Marcar como lida"
                          >
                            {Check ? <Check className="w-3.5 h-3.5" /> : null}
                          </button>
                        )}

                        {/* Read status check indicator */}
                        {notif.read && CheckCircle && (
                          <CheckCircle className="absolute top-3.5 right-3.5 w-3.5 h-3.5 text-slate-650 shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Drawer Footer */}
          <div className="p-4 border-t border-slate-800 bg-axion-card flex items-center justify-between text-[10px] text-slate-500 shrink-0 font-medium">
            <span>AXION SaaS platform</span>
            <span>Segurança monitorada</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
