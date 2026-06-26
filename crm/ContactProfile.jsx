import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Mail,
  Phone,
  Building,
  User,
  Calendar,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  MessageSquare
} from 'lucide-react';
import ActivityTimeline from './ActivityTimeline';
import ActivityList from './ActivityList';
import DealCard from './DealCard';

export default function ContactProfile({ lead, onClose, onUpdateLead }) {
  const [activeTab, setActiveTab] = useState('info');

  if (!lead) return null;

  const tabs = [
    { id: 'info', name: 'Informações' },
    { id: 'timeline', name: 'Timeline' },
    { id: 'deals', name: 'Negócios' },
    { id: 'activities', name: 'Atividades' }
  ];

  // Sum activities count by status
  const pendingCount = lead.activities.filter(a => a.status === 'Pendente').length;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end overflow-hidden select-none">
        {/* Backdrop glass cover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B1020]/75 backdrop-blur-sm"
        />

        {/* Sliding Drawer Container */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="relative w-full max-w-md bg-axion-secondary border-l border-axion-card/90 shadow-2xl h-full flex flex-col z-50"
        >
          {/* Header Section */}
          <div className="p-6 border-b border-axion-card/35 relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-axion-card hover:bg-axion-card/85 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex gap-4 items-center">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-axion-blue to-axion-purple flex items-center justify-center font-extrabold text-white text-xl shadow-lg shadow-axion-blue/10">
                {lead.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1 text-left">
                <h3 className="font-extrabold text-base text-white truncate">{lead.name}</h3>
                <p className="text-[10px] text-slate-500 font-semibold tracking-wide flex items-center gap-1.5 mt-0.5">
                  <Building className="w-3.5 h-3.5 text-axion-cyan" />
                  {lead.company}
                </p>
              </div>
            </div>
          </div>

          {/* Dynamic Tabs Navigation Bar */}
          <div className="px-6 border-b border-axion-card/25 flex gap-5 select-none text-xs">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3.5 border-b-2 font-bold transition-colors cursor-pointer relative ${
                    isActive ? 'border-axion-blue text-white' : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {tab.name}
                  {tab.id === 'activities' && pendingCount > 0 && (
                    <span className="ml-1 px-1.5 py-0.5 rounded-full bg-axion-purple text-[9px] font-black text-white shrink-0">
                      {pendingCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Drawer Body Scroll Content */}
          <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
            {activeTab === 'info' && (
              <div className="space-y-5 text-left text-xs">
                <div className="bg-axion-card/30 border border-axion-card/50 p-4 rounded-xl space-y-3.5">
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Detalhes de Contato</span>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-[10px] text-slate-500">E-mail</p>
                      <a href={`mailto:${lead.email}`} className="text-slate-200 hover:underline">{lead.email}</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-[10px] text-slate-500">Telefone</p>
                      <span className="text-slate-200">{lead.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-axion-card/30 border border-axion-card/50 p-4 rounded-xl space-y-3.5">
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Metadados de CRM</span>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] text-slate-500">Responsável</p>
                      <span className="text-slate-200 font-semibold">{lead.responsible}</span>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500">Origem de Entrada</p>
                      <span className="text-slate-200 font-semibold">{lead.source}</span>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500">Etapa Atual</p>
                      <span className="text-slate-200 font-semibold">{lead.status}</span>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500">Valor do Negócio</p>
                      <span className="text-slate-200 font-semibold">R$ {lead.value.toLocaleString('pt-BR')}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'timeline' && (
              <ActivityTimeline timeline={lead.timeline} />
            )}

            {activeTab === 'deals' && (
              <div className="space-y-4 text-left">
                <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block">Previsões de Negócio</span>
                <DealCard deal={lead} />
              </div>
            )}

            {activeTab === 'activities' && (
              <ActivityList lead={lead} onUpdateLead={onUpdateLead} />
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
