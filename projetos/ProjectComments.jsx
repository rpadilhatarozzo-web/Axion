import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, AtSign, User } from 'lucide-react';

export default function ProjectComments({
  projects = [],
  comments = [],
  onAddComment
}) {
  const [selectedProjectId, setSelectedProjectId] = useState('Todos');
  const [commentText, setCommentText] = useState('');

  const activeProjects = projects.filter(p => !p.arquivado);

  // Filter Comments
  const filteredComments = comments.filter(c => {
    if (selectedProjectId === 'Todos') return true;
    return c.projectId === Number(selectedProjectId);
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    // Pick first project if 'Todos' is selected
    const projectId = selectedProjectId === 'Todos' 
      ? (activeProjects[0]?.id || 1) 
      : Number(selectedProjectId);

    onAddComment({
      projectId,
      author: 'Ryan Henrique',
      text: commentText.trim(),
      time: new Date().toLocaleString('pt-BR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    });

    setCommentText('');
  };

  // Helper to parse and style @mentions
  const renderCommentText = (text) => {
    if (!text) return '';
    // Highlight any word starting with @
    const words = text.split(/(\s+)/);
    return words.map((word, i) => {
      if (word.startsWith('@')) {
        return (
          <span key={i} className="bg-axion-blue/15 text-axion-blue border border-axion-blue/20 font-bold px-1.5 py-0.5 rounded-md text-[9px] inline-block mx-0.5 uppercase tracking-wide">
            {word}
          </span>
        );
      }
      return word;
    });
  };

  return (
    <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl p-5 space-y-5 shadow-xl">
      {/* Header controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-850 pb-4">
        <div className="space-y-1">
          <h4 className="font-extrabold text-xs text-slate-200 uppercase tracking-wide">Mural de Comentários</h4>
          <p className="text-[10px] text-slate-500">Discussão de escopos, feedbacks e menções de equipes</p>
        </div>

        <div>
          {/* Project selector */}
          <select
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="bg-slate-900 border border-slate-850 text-slate-400 hover:text-slate-200 font-semibold text-xs rounded-xl px-3 py-1.5 outline-none cursor-pointer"
          >
            <option value="Todos">Todos os Projetos</option>
            {activeProjects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Suggest mentions helper bar */}
      <div className="px-3 py-1.5 rounded-xl bg-slate-900/40 border border-slate-850 flex items-center gap-2 text-[9px] text-slate-500 font-semibold select-none">
        <AtSign className="w-3 h-3 text-slate-600 shrink-0" />
        <span>MENCIONE:</span>
        <div className="flex flex-wrap gap-1.5">
          {['@Ana', '@Ryan', '@Felipe', '@Amanda', '@Guilherme'].map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => setCommentText(prev => prev + (prev.endsWith(' ') || prev === '' ? '' : ' ') + tag + ' ')}
              className="text-slate-450 hover:text-axion-blue transition-colors cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Messages list */}
      <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1 scrollbar">
        {filteredComments.length === 0 ? (
          <div className="text-center py-10 text-[10px] text-slate-650 font-semibold uppercase">
            Sem comentários neste projeto. Seja o primeiro a escrever!
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredComments.map((com, idx) => {
                const project = projects.find(p => p.id === com.projectId);
                const isMe = com.author === 'Ryan Henrique';

                return (
                  <motion.div
                    key={com.id || idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`flex gap-3 items-start ${isMe ? 'flex-row-reverse' : ''}`}
                  >
                    {/* User Avatar */}
                    <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-350 shrink-0 shadow">
                      {com.author.split(' ').map(n => n[0]).join('')}
                    </div>

                    {/* Chat Bubble */}
                    <div className={`space-y-1.5 max-w-[70%] p-3 rounded-2xl border text-[11px] leading-relaxed shadow-sm ${
                      isMe
                        ? 'bg-axion-blue/5 border-axion-blue/20 rounded-tr-none'
                        : 'bg-slate-900/60 border-slate-850 rounded-tl-none'
                    }`}>
                      {/* Name / Date row */}
                      <div className="flex justify-between items-center gap-4 text-[9px] font-bold text-slate-500">
                        <span className="text-slate-400">{com.author}</span>
                        <span>{com.time}</span>
                      </div>

                      {/* Comment text */}
                      <p className="text-slate-250 font-medium break-words">
                        {renderCommentText(com.text)}
                      </p>

                      {/* Linked project tag if showing all */}
                      {selectedProjectId === 'Todos' && project && (
                        <div className="pt-1 text-[8px] font-bold text-axion-purple uppercase tracking-wider">
                          Projeto: {project.name}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Comment Editor form */}
      <form onSubmit={handleSubmit} className="flex gap-2 items-center border-t border-slate-850 pt-4">
        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Escreva um comentário (use @ para mencionar)..."
          className="flex-1 bg-slate-950 border border-slate-850 focus:border-axion-blue text-xs rounded-xl px-4 py-2.5 text-slate-200 outline-none transition-colors"
        />
        <button
          type="submit"
          className="p-2.5 bg-axion-blue hover:opacity-90 rounded-xl text-white shadow shadow-axion-blue/10 transition-opacity cursor-pointer shrink-0"
          title="Enviar Mensagem"
        >
          {Send ? <Send className="w-4 h-4" /> : null}
        </button>
      </form>
    </div>
  );
}
