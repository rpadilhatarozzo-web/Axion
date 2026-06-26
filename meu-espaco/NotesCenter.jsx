import React, { useState } from 'react';
import { FileText, Plus, Star, Trash2, Edit3, Save, Search, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotesCenter({
  notes = [],
  onAddNote,
  onUpdateNote,
  onDeleteNote
}) {
  const [selectedNoteId, setSelectedNoteId] = useState(() => notes[0]?.id || null);
  const [isEditing, setIsEditing] = useState(false);
  const [search, setSearch] = useState('');

  // Editing draft states
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const activeNote = notes.find(n => n.id === selectedNoteId);

  const handleSelectNote = (note) => {
    setSelectedNoteId(note.id);
    setIsEditing(false);
  };

  const handleStartEdit = () => {
    if (!activeNote) return;
    setEditTitle(activeNote.title);
    setEditContent(activeNote.content);
    setIsEditing(true);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!activeNote) return;

    onUpdateNote({
      ...activeNote,
      title: editTitle.trim() || 'Nota Sem Título',
      content: editContent,
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
    });

    setIsEditing(false);
  };

  const handleCreateNote = () => {
    const today = new Date();
    const dateStr = today.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
    const newNote = {
      id: Date.now(),
      title: 'Nota Sem Título',
      content: '',
      date: dateStr,
      favorite: false
    };

    onAddNote(newNote);
    setSelectedNoteId(newNote.id);
    setEditTitle('Nota Sem Título');
    setEditContent('');
    setIsEditing(true);
  };

  const handleToggleFavorite = (e, note) => {
    e.stopPropagation();
    onUpdateNote({
      ...note,
      favorite: !note.favorite
    });
  };

  const handleDelete = (noteId) => {
    if (window.confirm('Excluir permanentemente esta nota?')) {
      onDeleteNote(noteId);
      // Select another note if any
      const remaining = notes.filter(n => n.id !== noteId);
      if (remaining.length > 0) {
        setSelectedNoteId(remaining[0].id);
      } else {
        setSelectedNoteId(null);
      }
      setIsEditing(false);
    }
  };

  const filteredNotes = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-axion-secondary border border-slate-855 rounded-2xl p-5 shadow-lg space-y-4 h-full flex flex-col justify-between">
      
      {/* Title */}
      <div className="flex items-center justify-between border-b border-slate-850 pb-3 select-none">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-axion-blue animate-pulse" />
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Anotações Pessoais</h3>
        </div>
        <button
          onClick={handleCreateNote}
          className="px-2.5 py-1.5 bg-axion-blue hover:bg-blue-600 text-[10px] font-extrabold uppercase text-white rounded-xl flex items-center gap-1 cursor-pointer transition-colors border-none"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Nota</span>
        </button>
      </div>

      {/* Main layout: Split screen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 flex-1 items-stretch min-h-[300px]">
        {/* Left Side: Note Titles lists */}
        <div className="md:col-span-1 border-r border-slate-850/60 pr-2 flex flex-col justify-between gap-3 h-full">
          <div className="space-y-3">
            {/* Search */}
            <div className="relative text-left w-full select-none">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar notas..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 focus:border-axion-blue text-xs rounded-xl pl-9 pr-3 py-1.5 text-slate-250 outline-none transition-colors"
              />
            </div>

            {/* Note title cards lists */}
            <div className="space-y-1.5 overflow-y-auto max-h-[280px]">
              {filteredNotes.map(n => {
                const isSelected = n.id === selectedNoteId;

                return (
                  <div
                    key={n.id}
                    onClick={() => handleSelectNote(n)}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all flex items-center justify-between group ${
                      isSelected
                        ? 'bg-slate-900 border-axion-blue text-white shadow'
                        : 'bg-transparent border-transparent hover:bg-slate-900/40 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <span className="font-bold text-[11px] block truncate">{n.title}</span>
                      <span className="text-[8px] font-mono text-slate-550 block mt-0.5">{n.date}</span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={(e) => handleToggleFavorite(e, n)}
                        className={`p-0.5 rounded transition-colors ${n.favorite ? 'text-amber-400' : 'text-slate-600 hover:text-slate-400 opacity-0 group-hover:opacity-100'}`}
                      >
                        <Star className={`w-3.5 h-3.5 ${n.favorite ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredNotes.length === 0 && (
                <div className="text-center py-10 text-[9px] text-slate-655 font-bold uppercase tracking-wider select-none">
                  Vazio
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Active note editor view */}
        <div className="md:col-span-2 text-left flex flex-col justify-between h-full bg-slate-950/25 p-4 border border-slate-850 rounded-xl">
          {activeNote ? (
            isEditing ? (
              <form onSubmit={handleSaveEdit} className="space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3 flex-1 flex flex-col">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    placeholder="Título da Nota"
                    className="w-full bg-transparent border-b border-slate-850 focus:border-axion-blue text-xs font-black text-white outline-none pb-1.5"
                    autoFocus
                  />
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    placeholder="Comece a escrever sua nota Notion-like..."
                    className="w-full bg-transparent text-xs text-slate-200 placeholder-slate-600 outline-none resize-none flex-1 mt-2 min-h-[150px] font-medium leading-relaxed"
                  />
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-slate-850/40 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-3.5 py-1.5 bg-axion-card hover:bg-slate-800 border border-slate-800 text-[10px] font-bold text-slate-300 hover:text-white rounded-xl transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-gradient-to-r from-axion-blue to-axion-purple hover:from-blue-600 hover:to-purple-600 text-[10px] font-bold text-white rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-axion-blue/10 cursor-pointer border-none"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Salvar</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex-1 flex flex-col justify-between">
                <div className="space-y-4 flex-1">
                  {/* Title info bar */}
                  <div className="flex items-start justify-between border-b border-slate-850/60 pb-2">
                    <div>
                      <h4 className="font-extrabold text-sm text-white select-text">{activeNote.title}</h4>
                      <span className="text-[8px] font-mono text-slate-500 font-bold block mt-0.5">Última edição: {activeNote.date}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => handleToggleFavorite(e, activeNote)}
                        className={`p-1.5 rounded-lg border bg-slate-900/60 hover:bg-slate-800 transition-colors cursor-pointer ${activeNote.favorite ? 'text-amber-400 border-amber-500/20' : 'text-slate-500 border-slate-850'}`}
                      >
                        <Star className={`w-3.5 h-3.5 ${activeNote.favorite ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        onClick={handleStartEdit}
                        className="p-1.5 rounded-lg border border-slate-850 bg-slate-900/60 hover:bg-slate-800 text-slate-500 hover:text-white transition-colors cursor-pointer"
                        title="Editar"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(activeNote.id)}
                        className="p-1.5 rounded-lg border border-slate-850 bg-slate-900/60 hover:bg-slate-800 text-slate-500 hover:text-rose-455 transition-colors cursor-pointer"
                        title="Excluir"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Document content */}
                  <div className="text-xs text-slate-300 font-medium leading-relaxed whitespace-pre-wrap select-text max-h-[220px] overflow-y-auto pr-1">
                    {activeNote.content || (
                      <span className="text-slate-655 italic">Esta nota está vazia. Clique no lápis acima para adicionar conteúdo.</span>
                    )}
                  </div>
                </div>
              </div>
            )
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center text-slate-600 gap-2 select-none">
              <FileText className="w-8 h-8 text-slate-700 animate-bounce-slow" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Selecione ou crie uma nota no menu lateral</span>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
