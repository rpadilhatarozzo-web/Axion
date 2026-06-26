import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, FileSpreadsheet, FileImage, FileCode, Upload, Trash2, Search, Download, Plus, X } from 'lucide-react';

const CATEGORIES = ['Todos', 'Documento', 'Imagem', 'Planilha', 'PDF'];

const CATEGORY_ICONS = {
  'Documento': { icon: FileText, color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
  'Imagem': { icon: FileImage, color: 'text-pink-400 bg-pink-500/10 border-pink-500/20' },
  'Planilha': { icon: FileSpreadsheet, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  'PDF': { icon: FileCode, color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' }
};

export default function ProjectFiles({
  projects = [],
  files = [],
  onUploadFile,
  onDeleteFile
}) {
  const [selectedProjectId, setSelectedProjectId] = useState('Todos');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [search, setSearch] = useState('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // Upload Form State
  const [fileName, setFileName] = useState('');
  const [fileCategory, setFileCategory] = useState('Documento');
  const [fileSize, setFileSize] = useState('1.5 MB');
  const [targetProjectId, setTargetProjectId] = useState('');

  const activeProjects = projects.filter(p => !p.arquivado);

  // Filter Files
  const filteredFiles = files.filter(f => {
    const matchesProject = selectedProjectId === 'Todos' || f.projectId === Number(selectedProjectId);
    
    // Normalise category matching
    let fileCat = f.category;
    if (fileCat === 'PDF') fileCat = 'PDF';
    else if (fileCat === 'Planilha') fileCat = 'Planilha';
    else if (fileCat === 'Imagem') fileCat = 'Imagem';
    else fileCat = 'Documento';

    const matchesCategory = selectedCategory === 'Todos' || fileCat === selectedCategory;
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase());

    return matchesProject && matchesCategory && matchesSearch;
  });

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!fileName || !targetProjectId) return;

    // Simulate file upload
    const cleanExtension = 
      fileCategory === 'PDF' ? '.pdf' :
      fileCategory === 'Planilha' ? '.xlsx' :
      fileCategory === 'Imagem' ? '.png' :
      '.docx';

    let finalName = fileName;
    if (!fileName.toLowerCase().endsWith(cleanExtension)) {
      finalName = fileName + cleanExtension;
    }

    onUploadFile({
      name: finalName,
      category: fileCategory,
      size: fileSize,
      projectId: Number(targetProjectId),
      uploadedBy: 'Ryan Henrique',
      date: new Date().toISOString().split('T')[0]
    });

    setFileName('');
    setFileSize('1.5 MB');
    setTargetProjectId('');
    setIsUploadOpen(false);
  };

  const handleDownloadSimulate = (file) => {
    alert(`Fazendo download fictício de: ${file.name} (${file.size})`);
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (window.confirm('Tem certeza que deseja excluir permanentemente este arquivo?')) {
      onDeleteFile(id);
    }
  };

  return (
    <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl p-5 space-y-5 shadow-xl">
      {/* File Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-850 pb-4">
        <div className="space-y-1">
          <h4 className="font-extrabold text-xs text-slate-200 uppercase tracking-wide">Documentos & Arquivos</h4>
          <p className="text-[10px] text-slate-500">Central corporativa de arquivos e anexos por projeto</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar arquivo..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-slate-900 border border-slate-850 focus:border-axion-blue text-xs rounded-xl pl-9 pr-3 py-1.5 text-slate-250 outline-none w-40 transition-all focus:w-48"
            />
          </div>

          {/* Project filter */}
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

          <button
            onClick={() => setIsUploadOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-axion-blue hover:opacity-90 text-[10px] font-extrabold uppercase tracking-wider text-white rounded-xl shadow-md transition-all cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Enviar Arquivo</span>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg border text-[10px] font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-axion-purple/15 text-axion-purple border-axion-purple/30 font-bold shadow'
                : 'bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-200 hover:border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Files Display */}
      {filteredFiles.length === 0 ? (
        <div className="text-center py-10 text-[10px] text-slate-650 font-semibold uppercase">
          Nenhum arquivo anexado nesta categoria
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredFiles.map((file) => {
              const project = projects.find(p => p.id === file.projectId);
              let fileCat = file.category;
              if (fileCat === 'PDF') fileCat = 'PDF';
              else if (fileCat === 'Planilha') fileCat = 'Planilha';
              else if (fileCat === 'Imagem') fileCat = 'Imagem';
              else fileCat = 'Documento';

              const config = CATEGORY_ICONS[fileCat] || CATEGORY_ICONS['Documento'];
              const Icon = config.icon;

              return (
                <motion.div
                  key={file.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => handleDownloadSimulate(file)}
                  className="group bg-slate-900/50 hover:bg-slate-900 border border-slate-850/60 hover:border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-3 shadow transition-all cursor-pointer relative"
                >
                  <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 flex gap-1">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDownloadSimulate(file); }}
                      className="p-1 rounded bg-slate-950 border border-slate-800 text-slate-500 hover:text-white transition-colors cursor-pointer"
                      title="Baixar Arquivo"
                    >
                      <Download className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(file.id, e)}
                      className="p-1 rounded bg-slate-950 border border-slate-800 text-slate-550 hover:text-rose-400 transition-colors cursor-pointer"
                      title="Excluir Arquivo"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="flex gap-3">
                    <div className={`p-2 rounded-lg border h-fit shrink-0 ${config.color}`}>
                      {Icon ? <Icon className="w-4 h-4" /> : null}
                    </div>

                    <div className="min-w-0 space-y-1">
                      <h5 className="font-bold text-[11px] text-slate-200 group-hover:text-white truncate" title={file.name}>
                        {file.name}
                      </h5>
                      {project && (
                        <p className="text-[9px] text-axion-blue font-bold uppercase truncate" title={project.name}>
                          {project.name}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[9px] text-slate-550 border-t border-slate-850/60 pt-2.5">
                    <span className="font-bold uppercase">{file.size}</span>
                    <span>{file.date.split('-').reverse().slice(0, 2).join('/')}</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Upload simulated Modal */}
      {isUploadOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="bg-axion-secondary border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-850">
              <h3 className="font-bold text-sm text-slate-250 uppercase tracking-wide flex items-center gap-2">
                <Upload className="w-4 h-4 text-axion-blue" />
                <span>Simular Envio de Arquivo</span>
              </h3>
              <button
                onClick={() => setIsUploadOpen(false)}
                className="p-1 rounded hover:bg-slate-850 text-slate-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleUploadSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Nome do Arquivo *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: planilha_custo_empresa"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 hover:border-slate-800 focus:border-axion-blue text-xs rounded-xl px-3 py-2.5 text-slate-200 outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Categoria *</label>
                  <select
                    value={fileCategory}
                    onChange={(e) => setFileCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 hover:border-slate-800 focus:border-axion-blue text-xs rounded-xl px-3 py-2.5 text-slate-250 outline-none transition-colors"
                  >
                    <option value="Documento">Documento (Word/Txt)</option>
                    <option value="Imagem">Imagem (Png/Jpg)</option>
                    <option value="Planilha">Planilha (Excel/Csv)</option>
                    <option value="PDF">PDF</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Tamanho simulado</label>
                  <input
                    type="text"
                    value={fileSize}
                    onChange={(e) => setFileSize(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 hover:border-slate-800 focus:border-axion-blue text-xs rounded-xl px-3 py-2.5 text-slate-200 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Vincular ao Projeto *</label>
                <select
                  required
                  value={targetProjectId}
                  onChange={(e) => setTargetProjectId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 hover:border-slate-800 focus:border-axion-blue text-xs rounded-xl px-3 py-2.5 text-slate-250 outline-none transition-colors"
                >
                  <option value="">Selecione um projeto...</option>
                  {activeProjects.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              {/* Form Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-850">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="px-4 py-2 bg-slate-900 border border-slate-850 hover:border-slate-800 hover:bg-slate-800 text-xs font-bold text-slate-400 rounded-xl transition-all cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:opacity-90 text-xs font-extrabold text-white rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Confirmar Envio
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
