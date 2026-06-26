import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Bell, AlertTriangle, AlertCircle, Info, Cpu, Sparkles, Trash2 } from 'lucide-react';

const INITIAL_NOTIFICATIONS = [
  { id: 1, text: 'Faturamento de R$ 85.900,00 cancelado na Loja Centro.', category: 'critical', title: 'Falha Crítica', time: 'Há 5 min', read: false },
  { id: 2, text: 'Consumo de CPU no banco de dados excedeu 95%.', category: 'critical', title: 'Alerta Técnico', time: 'Há 12 min', read: false },
  { id: 3, text: 'Fatura de energia elétrica Filial Norte está vencida há 5 dias.', category: 'warning', title: 'Aviso Financeiro', time: 'Há 1 hora', read: false },
  { id: 4, text: 'Contrato de locação do escritório vence hoje à noite.', category: 'warning', title: 'Alerta Comercial', time: 'Há 2 horas', read: false },
  { id: 5, text: 'Amanda Costa atualizou o quadro Kanban do CRM.', category: 'info', title: 'Atividade CRM', time: 'Há 3 horas', read: false },
  { id: 6, text: 'Novo colaborador cadastrado no módulo de RH.', category: 'info', title: 'RH Onboarding', time: 'Há 1 dia', read: true },
  { id: 7, text: 'Backup automático concluído no servidor principal.', category: 'system', title: 'Sistema Executado', time: 'Há 1 dia', read: true },
  { id: 8, text: 'AI: 3 projetos estão em risco crítico de atraso no cronograma.', category: 'ai', title: 'Insight de IA', time: 'Há 4 horas', read: false },
];

export default function NotificationCenter({ isOpen, setIsOpen }) {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState('all');

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleDeleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const getIcon = (category) => {
    switch (category) {
      case 'critical':
        return AlertTriangle ? <AlertTriangle className="w-4.5 h-4.5 text-rose-500" /> : null;
      case 'warning':
        return AlertCircle ? <AlertCircle className="w-4.5 h-4.5 text-amber-500" /> : null;
      case 'ai':
        return Cpu ? <Cpu className="w-4.5 h-4.5 text-axion-cyan animate-pulse" /> : null;
      case 'system':
        return Info ? <Info className="w-4.5 h-4.5 text-axion-blue" /> : null;
      default:
        return Info ? <Info className="w-4.5 h-4.5 text-emerald-400" /> : null;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'critical':
        return 'text-rose-450 border-rose-500/20 bg-rose-500/5';
      case 'warning':
        return 'text-amber-450 border-amber-500/20 bg-amber-500/5';
      case 'ai':
        return 'text-axion-cyan border-axion-cyan/20 bg-axion-cyan/5';
      case 'system':
        return 'text-axion-blue border-axion-blue/20 bg-axion-blue/5';
      default:
        return 'text-emerald-450 border-emerald-500/20 bg-emerald-500/5';
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !n.read;
    return n.category === filter;
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop screen overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Right sliding Drawer */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-md bg-axion-secondary border-l border-slate-800 flex flex-col h-full relative"
            >
              {/* Drawer Header */}
              <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-axion-card border border-slate-800 flex items-center justify-center text-axion-blue">
                    {Bell ? <Bell className="w-4.5 h-4.5" /> : null}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white leading-none mb-1">Central de Notificações</h3>
                    <span className="text-[10px] font-bold text-slate-500">
                      {unreadCount} não lidas
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllAsRead}
                      className="text-[9px] font-bold text-axion-blue hover:text-blue-400 uppercase tracking-wider bg-axion-card/80 hover:bg-slate-800 border border-slate-800 px-2 py-1.5 rounded transition-all cursor-pointer"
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

              {/* Filtering Controls */}
              <div className="px-4 py-2 border-b border-slate-850 bg-axion-bg/25 flex flex-wrap items-center gap-1 shrink-0">
                {[
                  { id: 'all', label: 'Todas' },
                  { id: 'unread', label: 'Não Lidas' },
                  { id: 'critical', label: 'Críticas' },
                  { id: 'warning', label: 'Atenção' },
                  { id: 'info', label: 'Info' },
                  { id: 'system', label: 'Sistema' },
                  { id: 'ai', label: 'IA' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFilter(f.id)}
                    className={`px-2.5 py-1 rounded-lg text-[9px] font-bold border transition-all cursor-pointer ${
                      filter === f.id
                        ? 'bg-slate-800 border-slate-700 text-white'
                        : 'bg-axion-card/30 border-transparent text-slate-500 hover:text-slate-350'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Drawer Body - Lists */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar">
                {filteredNotifications.length === 0 ? (
                  <div className="py-20 text-center text-slate-500 flex flex-col items-center justify-center gap-3">
                    {Bell ? <Bell className="w-8 h-8 text-slate-700 animate-bounce" /> : null}
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-550">Tudo em ordem!</p>
                    <p className="text-[10px] text-slate-600">Nenhuma notificação nesta categoria.</p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {filteredNotifications.map((notif) => (
                      <motion.div
                        key={notif.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className={`p-3.5 rounded-2xl border transition-all relative flex gap-3.5 group/card ${
                          notif.read
                            ? 'bg-axion-card/20 border-slate-800/80 text-slate-450'
                            : 'bg-axion-card border-slate-750 text-slate-100 shadow-md shadow-black/10'
                        }`}
                      >
                        {/* Icon Indicator */}
                        <div className="shrink-0 pt-0.5">{getIcon(notif.category)}</div>

                        {/* Contents */}
                        <div className="flex-1 flex flex-col gap-1 min-w-0 pr-6">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-white leading-none">
                              {notif.title}
                            </span>
                            <span className={`px-1.5 py-0.2 rounded text-[8px] font-bold border uppercase ${getCategoryColor(notif.category)}`}>
                              {notif.category === 'critical' ? 'Crítica' : notif.category === 'warning' ? 'Atenção' : notif.category}
                            </span>
                          </div>
                          <p className={`text-xs font-medium leading-relaxed mt-0.5 ${notif.read ? 'text-slate-500' : 'text-slate-350'}`}>
                            {notif.text}
                          </p>
                          <span className="text-[9px] font-semibold text-slate-550 mt-1">
                            {notif.time}
                          </span>
                        </div>

                        {/* Actions overlay buttons */}
                        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 opacity-60 group-hover/card:opacity-100 transition-opacity">
                          {!notif.read && (
                            <button
                              onClick={() => handleMarkAsRead(notif.id)}
                              className="w-5 h-5 rounded hover:bg-slate-800 border border-transparent hover:border-slate-750 flex items-center justify-center text-slate-400 hover:text-axion-blue transition-colors cursor-pointer"
                              title="Marcar como lida"
                            >
                              {Check ? <Check className="w-3.5 h-3.5" /> : null}
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteNotification(notif.id)}
                            className="w-5 h-5 rounded hover:bg-slate-800 border border-transparent hover:border-slate-750 flex items-center justify-center text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                            title="Apagar notificação"
                          >
                            {Trash2 ? <Trash2 className="w-3.5 h-3.5" /> : null}
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Footer info */}
              <div className="p-4 border-t border-slate-800 bg-axion-card flex items-center justify-between text-[9px] text-slate-500 shrink-0 font-medium select-none">
                <span>AXION Monitor de Segurança</span>
                <span>Filtro Ativo: {filter}</span>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
