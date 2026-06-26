import { useState } from 'react';
import { Plus, Phone, Mail, MessageSquare, Calendar, HelpCircle, Check, MapPin } from 'lucide-react';
import { CRM_ACTIVITY_TYPES } from '../../data/crm';

export default function ActivityList({ lead, onUpdateLead }) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [type, setType] = useState('Ligação');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');

  const getIcon = (type) => {
    switch (type) {
      case 'Ligação': return <Phone className="w-3.5 h-3.5 text-axion-blue" />;
      case 'E-mail': return <Mail className="w-3.5 h-3.5 text-axion-purple" />;
      case 'WhatsApp': return <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />;
      case 'Reunião': return <Calendar className="w-3.5 h-3.5 text-axion-cyan" />;
      case 'Visita': return <MapPin className="w-3.5 h-3.5 text-rose-500" />;
      default: return <HelpCircle className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Concluído': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Atrasado': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-700/25';
    }
  };

  // Toggle status Pendente <-> Concluído
  const handleToggleStatus = (activityId) => {
    const updatedActivities = lead.activities.map((a) => {
      if (a.id === activityId) {
        const nextStatus = a.status === 'Concluído' ? 'Pendente' : 'Concluído';
        return { ...a, status: nextStatus };
      }
      return a;
    });

    // Also update timeline logging
    const targetActivity = lead.activities.find(a => a.id === activityId);
    const logText = targetActivity.status === 'Concluído'
      ? `Reabriu atividade: ${targetActivity.type} - ${targetActivity.title}`
      : `Concluiu atividade: ${targetActivity.type} - ${targetActivity.title}`;

    onUpdateLead({
      ...lead,
      activities: updatedActivities,
      timeline: [{ text: logText, time: "Agora", type: "system" }, ...lead.timeline]
    });
  };

  // Handle scheduling
  const handleAddActivity = (e) => {
    e.preventDefault();
    if (!title) return;

    const newActivity = {
      id: Date.now(),
      type,
      title,
      status: 'Pendente',
      date: date || new Date().toISOString().split('T')[0]
    };

    onUpdateLead({
      ...lead,
      activities: [newActivity, ...lead.activities],
      timeline: [
        { text: `Agendou ${type}: ${title}`, time: "Agora", type: type === 'Ligação' ? 'call' : type === 'Reunião' ? 'meeting' : 'system' },
        ...lead.timeline
      ]
    });

    setTitle('');
    setDate('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-4 text-left select-none">
      <div className="flex items-center justify-between">
        <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Atividades Planejadas</span>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1 text-[10px] text-axion-blue hover:text-axion-blue/80 font-bold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Agendar
        </button>
      </div>

      {/* Add New Activity form */}
      {showAddForm && (
        <form onSubmit={handleAddActivity} className="p-4 bg-axion-card/30 border border-axion-purple/20 rounded-xl space-y-3.5 text-xs">
          <div className="space-y-1">
            <label className="text-[9px] uppercase font-bold text-slate-500">Tipo</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-axion-card border border-axion-card/85 rounded-xl py-2 px-3 text-xs text-slate-300 focus:outline-none cursor-pointer"
            >
              {CRM_ACTIVITY_TYPES.map(t => (
                <option key={t} value={t} className="bg-axion-secondary text-slate-300">{t}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] uppercase font-bold text-slate-500">Título / Descrição</label>
            <input
              type="text"
              required
              placeholder="Ex: Ligar para alinhar SLA"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-axion-card border border-axion-card/85 rounded-xl py-2 px-3.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] uppercase font-bold text-slate-500">Data Limite</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-axion-card border border-axion-card/85 rounded-xl py-2 px-3.5 text-xs text-slate-200 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1.5 rounded-lg bg-axion-card text-[10px] text-slate-400 font-bold hover:text-white cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-axion-blue text-[10px] text-white font-bold hover:opacity-90 cursor-pointer"
            >
              Agendar
            </button>
          </div>
        </form>
      )}

      {/* Activities list */}
      <div className="space-y-3">
        {lead.activities.length === 0 ? (
          <div className="py-8 border border-dashed border-axion-card/65 rounded-xl text-center text-[10px] text-slate-500 font-medium leading-relaxed">
            Nenhuma atividade agendada.
          </div>
        ) : (
          lead.activities.map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between p-3 bg-axion-secondary/40 border border-axion-card/50 rounded-xl"
            >
              <div className="flex items-center gap-3 min-w-0">
                <button
                  onClick={() => handleToggleStatus(a.id)}
                  className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                    a.status === 'Concluído'
                      ? 'bg-emerald-500 border-emerald-600 text-white'
                      : 'border-slate-600 hover:border-axion-blue text-transparent hover:text-axion-blue/40'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3px]" />
                </button>

                <div className="min-w-0 text-left">
                  <p className={`text-xs font-semibold truncate leading-normal ${
                    a.status === 'Concluído' ? 'line-through text-slate-500' : 'text-slate-200'
                  }`}>
                    {a.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5 text-[9px] text-slate-500">
                    <span className="flex items-center gap-1 leading-none font-semibold">
                      {getIcon(a.type)}
                      {a.type}
                    </span>
                    <span>•</span>
                    <span>Até: {a.date}</span>
                  </div>
                </div>
              </div>

              <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold shrink-0 ${getStatusStyle(a.status)}`}>
                {a.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
