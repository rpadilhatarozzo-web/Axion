import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, FileText, Image, FileSpreadsheet, File, Eye, Download, X } from 'lucide-react';

const INITIAL_FILES = [
  { id: 1, name: 'Relatório Financeiro Q2 2026.pdf', category: 'PDFs', size: '2.4 MB', date: '22 Jun 2026', author: 'Guilherme Silva', favorite: true, content: 'Este documento apresenta o fechamento consolidado do faturamento e custos das filiais de Axion Tecnologia e Consultoria. Lucro líquido projetado em R$ 382.500,00.' },
  { id: 2, name: 'Mockup Nova Home SaaS.png', category: 'Imagens', size: '4.8 MB', date: '23 Jun 2026', author: 'Ryan Padilha', favorite: true, content: 'Imagem do mockup em alta fidelidade para a interface principal do Axion SaaS, aplicando o tema Dark com paletas HSL premium, detalhes cibernéticos e botões com brilho neon.' },
  { id: 3, name: 'Tabela Salarial Colaboradores.xlsx', category: 'Planilhas', size: '1.2 MB', date: '21 Jun 2026', author: 'Renata Souza', favorite: false, content: 'Planilha contendo a grade de cargos, faixas salariais, benefícios e bonificações anuais acordadas para o quadro de funcionários consolidado das empresas holdings.' },
  { id: 4, name: 'Manual de Onboarding RH.docx', category: 'Documentos', size: '850 KB', date: '18 Jun 2026', author: 'Amanda Costa', favorite: false, content: 'Manual completo para novos contratados contendo cultura empresarial, ferramentas, acessos à nuvem da AWS, diretrizes de desenvolvimento ágil e boas práticas.' },
  { id: 5, name: 'Orçamento de Servidores AWS.pdf', category: 'PDFs', size: '1.8 MB', date: '20 Jun 2026', author: 'Felipe Almeida', favorite: false, content: 'Especificação técnica e cotação de serviços de EC2, RDS e instâncias S3 com faturamento anual estimado sob demanda. Limite operacional estabelecido em 3 nodes.' },
  { id: 6, name: 'Banner Campanha Marketing.png', category: 'Imagens', size: '3.1 MB', date: '15 Jun 2026', author: 'Amanda Costa', favorite: false, content: 'Asset de arte e identidade visual para publicação em redes sociais e canais corporativos anunciando o lançamento da versão v4.0 do SaaS executivo.' }
];

const categoryIcons = {
  'PDFs': FileText,
  'Imagens': Image,
  'Planilhas': FileSpreadsheet,
  'Documentos': File
};

export default function FileCenter() {
  const [files, setFiles] = useState(INITIAL_FILES);
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Todos');
  const [previewFile, setPreviewFile] = useState(null);

  const toggleFavorite = (id) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, favorite: !f.favorite } : f))
    );
  };

  const getFileIcon = (category) => {
    const Icon = categoryIcons[category] || File;
    return Icon ? <Icon className="w-5 h-5" /> : null;
  };

  const filteredFiles = files.filter((f) => {
    const matchesQuery = f.name.toLowerCase().includes(query.toLowerCase()) || f.author.toLowerCase().includes(query.toLowerCase());
    const matchesTab = activeTab === 'Todos' || f.category === activeTab;
    return matchesQuery && matchesTab;
  });

  return (
    <div className="p-6 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full flex flex-col justify-between">
      {/* File Center Header */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">Central de Arquivos e Documentos</h3>
            <p className="text-xs text-slate-500 mt-0.5">Armazenamento corporativo seguro com pré-visualização instantânea</p>
          </div>

          {/* Search bar input */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-axion-bg/60 border border-slate-800 focus-within:border-slate-700/80 transition-all w-full sm:max-w-xs">
            {Search ? <Search className="w-4 h-4 text-slate-500 shrink-0" /> : null}
            <input
              type="text"
              placeholder="Buscar arquivos..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-transparent border-0 outline-none ring-0 text-xs font-semibold text-slate-200 placeholder-slate-500 focus:outline-none w-full"
            />
          </div>
        </div>

        {/* Tab category selectors */}
        <div className="flex items-center gap-1.5 border-b border-slate-850 pb-3 mb-4 overflow-x-auto scrollbar-none">
          {['Todos', 'PDFs', 'Imagens', 'Planilhas', 'Documentos'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-axion-card text-white border border-slate-850 shadow'
                  : 'text-slate-500 hover:text-slate-350'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Files Grid View */}
        {filteredFiles.length === 0 ? (
          <div className="py-16 text-center text-slate-550 flex flex-col items-center justify-center gap-2">
            {File ? <File className="w-8 h-8 text-slate-750 animate-pulse" /> : null}
            <p className="text-xs font-bold uppercase tracking-wider text-slate-450">Nenhum Arquivo Encontrado</p>
            <p className="text-[10px] text-slate-600">Não há registros salvos correspondendo à sua busca.</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredFiles.map((file) => (
              <motion.div
                key={file.id}
                layout
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="p-4 rounded-2xl bg-axion-card/45 border border-slate-800 hover:border-slate-750 transition-all flex flex-col justify-between min-h-[148px] relative group/card shadow"
              >
                {/* Header of file card */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 group-hover/card:text-axion-blue group-hover/card:bg-slate-800/80 transition-colors shrink-0">
                      {getFileIcon(file.category)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-slate-200 truncate leading-snug group-hover/card:text-white transition-colors" title={file.name}>
                        {file.name}
                      </p>
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                        {file.category}
                      </span>
                    </div>
                  </div>

                  {/* Favorite switch star */}
                  <button
                    onClick={() => toggleFavorite(file.id)}
                    className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-550 hover:text-amber-400 transition-colors cursor-pointer shrink-0"
                    title={file.favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                  >
                    {Star ? (
                      <Star className={`w-3.5 h-3.5 ${file.favorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                    ) : null}
                  </button>
                </div>

                {/* File size & date metadata footer */}
                <div className="mt-4 pt-3 border-t border-slate-850 flex items-center justify-between gap-2 shrink-0">
                  <div className="flex flex-col leading-none">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">{file.size}</span>
                    <span className="text-[8px] font-bold text-slate-600 mt-1">{file.date}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* View Preview button */}
                    <button
                      onClick={() => setPreviewFile(file)}
                      className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                      title="Pré-visualizar arquivo"
                    >
                      {Eye ? <Eye className="w-3.5 h-3.5" /> : null}
                    </button>
                    {/* Download mock button */}
                    <button
                      className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-axion-blue transition-colors cursor-pointer"
                      title="Fazer download"
                    >
                      {Download ? <Download className="w-3.5 h-3.5" /> : null}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Interactive Mock File Preview Modal */}
      <AnimatePresence>
        {previewFile && (
          <div className="fixed inset-0 z-55 flex items-center justify-center px-4 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewFile(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg bg-axion-secondary border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col max-h-[70vh] z-50 overflow-hidden"
            >
              {/* Header preview metadata */}
              <div className="h-14 flex items-center justify-between px-5 border-b border-slate-850 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0 pr-2">
                  <div className="text-axion-blue">{getFileIcon(previewFile.category)}</div>
                  <span className="text-xs font-bold text-white truncate">{previewFile.name}</span>
                </div>
                <button
                  onClick={() => setPreviewFile(null)}
                  className="w-7 h-7 rounded-lg bg-axion-card hover:bg-slate-800 flex items-center justify-center border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  {X ? <X className="w-3.5 h-3.5" /> : null}
                </button>
              </div>

              {/* Document Simulator Content */}
              <div className="flex-1 overflow-y-auto p-5 scrollbar space-y-4">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-850 text-slate-350 text-xs leading-relaxed font-mono">
                  {previewFile.content}
                </div>
                
                {/* Meta details sheet */}
                <div className="grid grid-cols-2 gap-3 text-[10px] font-semibold text-slate-500 bg-axion-card/25 p-3.5 rounded-xl border border-slate-850">
                  <div className="flex flex-col">
                    <span>Autor do Documento</span>
                    <strong className="text-slate-300 text-xs mt-0.5">{previewFile.author}</strong>
                  </div>
                  <div className="flex flex-col">
                    <span>Data de Criação</span>
                    <strong className="text-slate-300 text-xs mt-0.5">{previewFile.date}</strong>
                  </div>
                  <div className="flex flex-col">
                    <span>Tamanho do Arquivo</span>
                    <strong className="text-slate-300 text-xs mt-0.5">{previewFile.size}</strong>
                  </div>
                  <div className="flex flex-col">
                    <span>Categoria</span>
                    <strong className="text-slate-300 text-xs mt-0.5">{previewFile.category}</strong>
                  </div>
                </div>
              </div>

              {/* Preview Action footer controls */}
              <div className="p-4 border-t border-slate-850 bg-axion-card flex items-center justify-between gap-3 shrink-0">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">AXION File Cloud</span>
                <button
                  onClick={() => setPreviewFile(null)}
                  className="px-4 py-2 bg-axion-blue hover:bg-blue-600 border border-blue-500 text-xs font-bold text-white rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Fechar Visualizador
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
