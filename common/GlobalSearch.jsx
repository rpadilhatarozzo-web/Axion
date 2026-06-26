import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Clock, Users, Building2, Folder, UserCheck, Package, DollarSign, CornerDownLeft, Sparkles } from 'lucide-react';

const MOCK_SEARCH_DATA = [
  { id: '1', name: 'Ryan Padilha', category: 'Pessoas', details: 'CEO @ Axion Holding', type: 'people' },
  { id: '2', name: 'Amanda Costa', category: 'Pessoas', details: 'Manager @ Axion Tecnologia', type: 'people' },
  { id: '3', name: 'Axion Holdings', category: 'Empresas', details: 'Holding Principal do Grupo', type: 'company' },
  { id: '4', name: 'Tech Solutions Corp', category: 'Empresas', details: 'Parceiro Integrador de Sistemas', type: 'company' },
  { id: '5', name: 'Roberto Silva (Centro)', category: 'Clientes', details: 'Faturamento Mensal: R$ 85.900,00', type: 'client' },
  { id: '6', name: 'Ryan Ventures Inc', category: 'Leads', details: 'Valor do Negócio: R$ 125.000,00', type: 'lead' },
  { id: '7', name: 'Website Premium SaaS', category: 'Projetos', details: 'Atrasado - Critico (Vite/React)', type: 'project' },
  { id: '8', name: 'Felipe Almeida', category: 'Funcionários', details: 'Desenvolvedor Frontend Sênior', type: 'employee' },
  { id: '9', name: 'Licença AWS Servidores', category: 'Produtos', details: 'Estoque Baixo: Restam 3 un.', type: 'product' },
  { id: '10', name: 'Fatura Comercial Filial Norte', category: 'Financeiro', details: 'Status: Vencido há 5 dias', type: 'finance' },
];

const categoryIcons = {
  'Pessoas': Users,
  'Empresas': Building2,
  'Clientes': Users,
  'Leads': Sparkles,
  'Projetos': Folder,
  'Funcionários': UserCheck,
  'Produtos': Package,
  'Financeiro': DollarSign
};

export default function GlobalSearch({ isOpen, setIsOpen }) {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const inputRef = useRef(null);

  // Initialize and load search history
  useEffect(() => {
    try {
      const saved = localStorage.getItem('axion_search_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Failed to load search history", e);
    }
  }, [isOpen]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  // Handle Search Filtering
  useEffect(() => {
    if (!query.trim()) {
      setFilteredResults([]);
      return;
    }
    const lowerQuery = query.toLowerCase();
    const matched = MOCK_SEARCH_DATA.filter((item) => {
      const matchesText =
        item.name.toLowerCase().includes(lowerQuery) ||
        item.details.toLowerCase().includes(lowerQuery) ||
        item.category.toLowerCase().includes(lowerQuery);
      
      const matchesCategory =
        selectedCategory === 'Todos' || item.category === selectedCategory;

      return matchesText && matchesCategory;
    });
    setFilteredResults(matched);
  }, [query, selectedCategory]);

  const addToHistory = (item) => {
    const updated = [item, ...history.filter(h => h.id !== item.id)].slice(0, 5);
    setHistory(updated);
    localStorage.setItem('axion_search_history', JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('axion_search_history');
  };

  const handleSelectItem = (item) => {
    addToHistory(item);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  const categories = ['Todos', 'Pessoas', 'Empresas', 'Clientes', 'Leads', 'Projetos', 'Funcionários', 'Produtos', 'Financeiro'];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 select-none">
        {/* Backdrop glass blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-[#0B1020]/80 backdrop-blur-sm"
        />

        {/* Search Dialogue Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: -12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -12 }}
          transition={{ duration: 0.22 }}
          className="relative w-full max-w-2xl bg-axion-secondary border border-slate-800 rounded-2xl shadow-2xl flex flex-col max-h-[75vh] overflow-hidden z-50"
        >
          {/* Header Search bar input */}
          <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-800 shrink-0">
            {Search ? <Search className="w-5 h-5 text-slate-400 shrink-0" /> : null}
            <input
              ref={inputRef}
              type="text"
              placeholder="Pesquisa Universal (ex: Ryan, Leads, Projetos...)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent border-0 outline-0 ring-0 text-sm font-semibold text-slate-100 placeholder-slate-500 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="p-1 rounded-md hover:bg-slate-850 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                {X ? <X className="w-4 h-4" /> : null}
              </button>
            )}
            <button
              onClick={() => setIsOpen(false)}
              className="px-2 py-1 rounded bg-axion-card border border-slate-800 text-[10px] font-bold text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              ESC
            </button>
          </div>

          {/* Quick Categories filter pills */}
          <div className="flex items-center gap-1.5 px-4 py-2 bg-axion-bg/30 border-b border-slate-800/80 overflow-x-auto scrollbar-none shrink-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap border ${
                  selectedCategory === cat
                    ? 'bg-axion-blue/15 border-axion-blue/35 text-white'
                    : 'bg-axion-card/50 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Body Content */}
          <div className="flex-1 overflow-y-auto p-3 scrollbar">
            {/* If query empty, show recent history */}
            {!query.trim() ? (
              <div className="space-y-4">
                {history.length > 0 ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <span>Pesquisas Recentes</span>
                      <button
                        onClick={clearHistory}
                        className="text-axion-blue hover:underline cursor-pointer"
                      >
                        Limpar tudo
                      </button>
                    </div>
                    <div className="space-y-1">
                      {history.map((item) => {
                        const IconComponent = categoryIcons[item.category] || Users;
                        return (
                          <button
                            key={`hist-${item.id}`}
                            onClick={() => handleSelectItem(item)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-axion-card/45 transition-colors text-left cursor-pointer group"
                          >
                            {Clock ? <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0 group-hover:text-axion-blue transition-colors" /> : <span className="w-3.5 h-3.5 shrink-0" />}
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-slate-200 truncate group-hover:text-white">{item.name}</p>
                              <span className="text-[10px] text-slate-500 truncate">{item.category} • {item.details}</span>
                            </div>
                            {IconComponent ? (
                              <IconComponent className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
                    {Search ? <Search className="w-8 h-8 text-slate-700 animate-pulse" /> : <span className="w-8 h-8" />}
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-450">Pesquise Qualquer Coisa</p>
                    <p className="text-[10px] text-slate-500 max-w-xs leading-relaxed">
                      Digite para buscar clientes, financeiro, leads, projetos, produtos ou colaboradores de forma centralizada e instantânea.
                    </p>
                  </div>
                )}
              </div>
            ) : filteredResults.length === 0 ? (
              <div className="py-12 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
                {X ? <X className="w-8 h-8 text-rose-500/40" /> : null}
                <p className="text-xs font-bold uppercase tracking-wider text-rose-400/80">Nenhum Registro Localizado</p>
                <p className="text-[10px] text-slate-650">Nenhum item corresponde à busca em "{selectedCategory}"</p>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Resultados da Busca ({filteredResults.length})
                </div>
                {filteredResults.map((item) => {
                  const IconComponent = categoryIcons[item.category] || Users;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectItem(item)}
                      className="w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl hover:bg-axion-card/50 transition-all text-left cursor-pointer group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-axion-blue group-hover:bg-slate-800/80 transition-colors shrink-0">
                        {IconComponent ? <IconComponent className="w-4.5 h-4.5" /> : null}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-200 truncate group-hover:text-white transition-colors">
                          {item.name}
                        </p>
                        <span className="text-[10px] text-slate-500 truncate">
                          {item.details}
                        </span>
                      </div>
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900/60 text-slate-400 border border-slate-800 shrink-0">
                        {item.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer keyboard guidance */}
          <div className="px-4 py-2 bg-axion-bg/50 border-t border-slate-800/80 text-[9px] text-slate-500 flex items-center justify-between shrink-0 font-medium select-none">
            <span>Use o filtro de categorias para resultados rápidos</span>
            <div className="flex items-center gap-1.5">
              <span>Selecionar item</span>
              {CornerDownLeft ? <CornerDownLeft className="w-2.5 h-2.5" /> : null}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
