import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, Plus, Trash2, X, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const EVENT_TYPES = ['Reunião', 'Compromisso', 'Evento'];

export default function MyCalendar({
  events = [],
  onAddEvent,
  onDeleteEvent
}) {
  const [activeMode, setActiveMode] = useState('Mensal'); // 'Diário' | 'Semanal' | 'Mensal'
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().substring(0, 10));
  
  // Add Event Form State
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Reunião');
  const [startDateTime, setStartDateTime] = useState('');
  const [endDateTime, setEndDateTime] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');

  const handleCreateEvent = (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('O título é obrigatório.');
      return;
    }
    if (!startDateTime) {
      setError('A data/hora de início é obrigatória.');
      return;
    }

    onAddEvent({
      id: Date.now(),
      title: title.trim(),
      type,
      startDateTime,
      endDateTime: endDateTime || startDateTime,
      location: location.trim() || 'Remoto / Online'
    });

    // Reset
    setTitle('');
    setLocation('');
    setIsAddOpen(false);
  };

  const getEventTypeColor = (t) => {
    switch (t) {
      case 'Reunião': return 'bg-blue-500/10 border-blue-500/20 text-axion-blue';
      case 'Compromisso': return 'bg-purple-500/10 border-purple-500/20 text-axion-purple';
      case 'Evento': return 'bg-cyan-500/10 border-cyan-500/20 text-axion-cyan';
      default: return 'bg-slate-900 text-slate-400';
    }
  };

  // Filter events for the selected date
  const dailyEvents = events.filter(e => e.startDateTime.startsWith(selectedDate));

  // Calendar dates generation
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  
  const daysArray = [];
  for (let i = 0; i < firstDayIndex; i++) daysArray.push(null);
  for (let i = 1; i <= totalDays; i++) daysArray.push(i);

  // Weekly events calculation (Mon-Sun)
  const getWeekDays = () => {
    const current = new Date(selectedDate + 'T12:00:00');
    const week = [];
    // Start from Monday (1)
    const day = current.getDay();
    const diff = current.getDate() - day + (day === 0 ? -6 : 1); 
    
    for (let i = 0; i < 7; i++) {
      const next = new Date(current.setDate(diff + i));
      week.push(next.toISOString().substring(0, 10));
    }
    return week;
  };

  const weekDates = getWeekDays();

  return (
    <div className="bg-axion-secondary border border-slate-850 rounded-2xl p-5 shadow-lg space-y-4 text-left">
      {/* Title & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-850 pb-3">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-axion-blue" />
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Minha Agenda</h3>
        </div>

        <div className="flex items-center gap-2">
          {/* Calendar modes switches */}
          <div className="flex bg-slate-950 p-1 border border-slate-850 rounded-xl">
            {['Diário', 'Semanal', 'Mensal'].map(mode => (
              <button
                key={mode}
                onClick={() => setActiveMode(mode)}
                className={`px-3 py-1 rounded-lg text-[9px] font-extrabold uppercase tracking-wide transition-all cursor-pointer ${
                  activeMode === mode ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-350'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsAddOpen(true)}
            className="px-2.5 py-1.5 bg-axion-blue hover:bg-blue-600 text-[10px] font-extrabold uppercase text-white rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Compromisso</span>
          </button>
        </div>
      </div>

      {/* Main Agenda viewports */}
      <div className="w-full">
        {activeMode === 'Diário' && (
          <div className="space-y-4">
            {/* Day Selector */}
            <div className="flex items-center justify-between bg-slate-950 p-2 border border-slate-850 rounded-xl">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Data Selecionada:</span>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-transparent border-none text-xs font-semibold text-white outline-none cursor-pointer"
              />
            </div>

            {/* List of events of the selected day */}
            <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
              {dailyEvents.map(ev => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between p-3.5 bg-slate-950/45 border border-slate-850 rounded-xl hover:border-slate-750 transition-colors"
                >
                  <div className="space-y-2 text-left">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase border tracking-wider ${getEventTypeColor(ev.type)}`}>
                        {ev.type}
                      </span>
                      <h4 className="font-bold text-xs text-slate-200">{ev.title}</h4>
                    </div>

                    <div className="flex items-center gap-4 text-[9px] text-slate-500 font-medium">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-600" />
                        {new Date(ev.startDateTime).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {ev.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-600" />
                          {ev.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteEvent(ev.id)}
                    className="p-1.5 rounded-lg border border-transparent hover:border-slate-850 hover:bg-slate-900 text-slate-650 hover:text-rose-455 transition-colors cursor-pointer"
                    title="Remover"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}

              {dailyEvents.length === 0 && (
                <div className="text-center py-10 text-[10px] text-slate-655 font-bold uppercase tracking-wider">
                  Nenhum compromisso agendado para este dia.
                </div>
              )}
            </div>
          </div>
        )}

        {activeMode === 'Semanal' && (
          <div className="grid grid-cols-1 sm:grid-cols-7 gap-2">
            {weekDates.map(dateStr => {
              const weekEvents = events.filter(e => e.startDateTime.startsWith(dateStr));
              const d = new Date(dateStr + 'T12:00:00');
              const isSelected = selectedDate === dateStr;

              return (
                <div
                  key={dateStr}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`p-3 border rounded-xl space-y-3 cursor-pointer transition-colors text-left ${
                    isSelected ? 'bg-slate-900 border-axion-blue' : 'bg-slate-950/40 border-slate-850 hover:border-slate-750'
                  }`}
                >
                  <div className="border-b border-slate-850 pb-1.5 flex flex-col">
                    <span className="text-[8px] font-bold text-slate-500 uppercase">
                      {d.toLocaleDateString('pt-BR', { weekday: 'short' })}
                    </span>
                    <span className="text-[11px] font-black text-slate-200 font-mono">
                      {d.getDate()}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {weekEvents.map(ev => (
                      <div
                        key={ev.id}
                        className={`p-1.5 rounded text-[8px] font-bold border truncate ${getEventTypeColor(ev.type)}`}
                        title={`${ev.title} (${ev.type})`}
                      >
                        {ev.title}
                      </div>
                    ))}
                    {weekEvents.length === 0 && (
                      <span className="text-[8px] font-medium text-slate-655 uppercase block text-center py-2">—</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeMode === 'Mensal' && (
          <div className="space-y-3">
            {/* Days Month Grid */}
            <div className="grid grid-cols-7 gap-1 text-[9px] font-mono font-bold text-slate-500 uppercase text-center py-2 border-b border-slate-850/40">
              <div>Dom</div><div>Seg</div><div>Ter</div><div>Qua</div><div>Qui</div><div>Sex</div><div>Sáb</div>
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {daysArray.map((day, idx) => {
                if (day === null) {
                  return <div key={`empty-${idx}`} className="aspect-square bg-slate-950/15 rounded-lg" />;
                }

                const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const hasEvents = events.some(e => e.startDateTime.startsWith(dayStr));
                const isSelected = selectedDate === dayStr;

                return (
                  <div
                    key={day}
                    onClick={() => setSelectedDate(dayStr)}
                    className={`aspect-square border rounded-lg p-1.5 flex flex-col justify-between items-center relative transition-colors cursor-pointer ${
                      isSelected ? 'bg-slate-900 border-axion-blue' : 'bg-slate-950/45 border-slate-850/70 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-slate-400">{day}</span>
                    {hasEvents && (
                      <span className="w-1.5 h-1.5 rounded-full bg-axion-blue animate-pulse" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Daily events list shown below monthly calendar */}
            <div className="mt-4 pt-3 border-t border-slate-850 text-left">
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-2">
                Compromissos para {new Date(selectedDate + 'T12:00:00').toLocaleDateString('pt-BR')}
              </span>
              <div className="space-y-2">
                {dailyEvents.map(ev => (
                  <div key={ev.id} className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between text-[10px]">
                    <div className="flex items-center gap-2">
                      <span className={`px-1.5 py-0.5 rounded text-[7px] font-bold uppercase border ${getEventTypeColor(ev.type)}`}>
                        {ev.type}
                      </span>
                      <span className="font-bold text-slate-200">{ev.title}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-500">
                      <Clock className="w-3 h-3 text-slate-600" />
                      <span>{new Date(ev.startDateTime).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                ))}
                {dailyEvents.length === 0 && (
                  <span className="text-[9px] text-slate-600 italic block">Nenhum compromisso agendado para a data selecionada.</span>
                )}
              </div>
            </div>

          </div>
        )}
      </div>

      {/* Add Event Modal overlay */}
      <AnimatePresence>
        {isAddOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Modal content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-md bg-axion-card border border-slate-750 rounded-2xl shadow-2xl overflow-hidden z-10 text-left flex flex-col"
            >
              {/* Header */}
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/30">
                <h3 className="text-xs font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-axion-blue" />
                  Agendar Novo Compromisso
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="w-7 h-7 rounded-lg bg-axion-secondary hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleCreateEvent} className="p-6 space-y-4">
                {/* Title */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Título / Compromisso *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => { setTitle(e.target.value); setError(''); }}
                    placeholder="Ex: Reunião Mensal de Tech"
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700"
                  />
                </div>

                {/* Type Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tipo *</label>
                  <div className="grid grid-cols-3 gap-2 bg-slate-950 p-1 border border-slate-850 rounded-xl text-[9px] font-bold uppercase text-center">
                    {EVENT_TYPES.map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setType(t)}
                        className={`py-1.5 rounded-lg cursor-pointer transition-all ${type === t ? 'bg-slate-900 text-white border border-slate-800' : 'text-slate-500 hover:text-slate-300 border border-transparent'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date and Time Start */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    Data e Hora de Início *
                  </label>
                  <input
                    type="datetime-local"
                    value={startDateTime}
                    onChange={(e) => { setStartDateTime(e.target.value); setError(''); }}
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700"
                  />
                </div>

                {/* Date and Time End */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    Data e Hora de Término
                  </label>
                  <input
                    type="datetime-local"
                    value={endDateTime}
                    onChange={(e) => setEndDateTime(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700"
                  />
                </div>

                {/* Location */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    Localização / Link de Reunião
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ex: Google Meet, Sala 02 Stark, etc."
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700"
                  />
                </div>

                {error && <p className="text-[10px] text-rose-455 font-bold">{error}</p>}
              </form>

              {/* Footer */}
              <div className="px-5 py-4 border-t border-slate-800 flex items-center justify-end gap-3 bg-slate-900/30">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 bg-axion-card hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleCreateEvent}
                  className="px-4 py-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:from-blue-600 hover:to-purple-600 text-xs font-bold text-white rounded-xl flex items-center gap-2 shadow-lg shadow-axion-blue/20 transition-all cursor-pointer border-none"
                >
                  <Save className="w-4 h-4" />
                  <span>Agendar</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
