import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FolderGit, Users, User, Package, X } from 'lucide-react';
import { MOCK_SEARCH_DATABASE } from '../../data/dashboard';

export default function SearchCommand({ isOpen, onClose }) {
  const [query, setQuery] = useState('');

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  // Filter items in the search database
  const getFilteredItems = (category) => {
    const items = MOCK_SEARCH_DATABASE[category] || [];
    if (!query) return items.slice(0, 3); // show initial items
    return items.filter(item => 
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      (item.email && item.email.toLowerCase().includes(query.toLowerCase())) ||
      (item.role && item.role.toLowerCase().includes(query.toLowerCase()))
    );
  };

  const filteredClientes = getFilteredItems('clientes');
  const filteredProjetos = getFilteredItems('projetos');
  const filteredFuncionarios = getFilteredItems('funcionarios');
  const filteredProdutos = getFilteredItems('produtos');

  const hasResults = 
    filteredClientes.length > 0 ||
    filteredProjetos.length > 0 ||
    filteredFuncionarios.length > 0 ||
    filteredProdutos.length > 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] overflow-hidden select-none">
        {/* Backdrop glass blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B1020]/75 backdrop-blur-sm"
        />

        {/* Search Modal Dialogue */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -10 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-xl bg-axion-secondary border border-axion-card/90 rounded-2xl shadow-2xl flex flex-col max-h-[80vh] overflow-hidden z-50 mx-4"
        >
          {/* Header search bar */}
          <div className="flex items-center px-4 py-3.5 border-b border-axion-card/35 relative">
            <Search className="w-5 h-5 text-slate-400 shrink-0 mr-3" />
            <input
              type="text"
              autoFocus
              placeholder="Digite o que deseja pesquisar..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none"
            />
            <button
              onClick={onClose}
              className="p-1 rounded-lg bg-axion-card hover:bg-axion-card/85 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body items lists */}
          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {!hasResults ? (
              <div className="py-12 text-center text-slate-500 text-xs font-semibold leading-relaxed">
                Nenhum resultado encontrado para "{query}"
              </div>
            ) : (
              <>
                {/* CRM Clientes */}
                {filteredClientes.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-2">Clientes</span>
                    <div className="space-y-0.5">
                      {filteredClientes.map(item => (
                        <div
                          key={`c-${item.id}`}
                          className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-axion-card/40 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Users className="w-4 h-4 text-axion-blue shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs text-slate-200 font-semibold truncate">{item.name}</p>
                              {item.email && <span className="text-[10px] text-slate-500 truncate">{item.email}</span>}
                            </div>
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-axion-blue/10 text-axion-blue border border-axion-blue/20">CRM</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects */}
                {filteredProjetos.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-2">Projetos</span>
                    <div className="space-y-0.5">
                      {filteredProjetos.map(item => (
                        <div
                          key={`p-${item.id}`}
                          className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-axion-card/40 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <FolderGit className="w-4 h-4 text-axion-purple shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs text-slate-200 font-semibold truncate">{item.name}</p>
                              <span className="text-[10px] text-slate-500 truncate">Status: {item.status}</span>
                            </div>
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-axion-purple/10 text-axion-purple border border-axion-purple/20">Projeto</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* RH Employees */}
                {filteredFuncionarios.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-2">Funcionários</span>
                    <div className="space-y-0.5">
                      {filteredFuncionarios.map(item => (
                        <div
                          key={`e-${item.id}`}
                          className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-axion-card/40 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <User className="w-4 h-4 text-emerald-400 shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs text-slate-200 font-semibold truncate">{item.name}</p>
                              <span className="text-[10px] text-slate-500 truncate">{item.role}</span>
                            </div>
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">RH</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Product Inventory */}
                {filteredProdutos.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-2">Estoque</span>
                    <div className="space-y-0.5">
                      {filteredProdutos.map(item => (
                        <div
                          key={`pr-${item.id}`}
                          className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-axion-card/40 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Package className="w-4 h-4 text-axion-cyan shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs text-slate-200 font-semibold truncate">{item.name}</p>
                              <span className="text-[10px] text-slate-500 truncate">Estoque: {item.stock}</span>
                            </div>
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-axion-cyan/10 text-axion-cyan border border-axion-cyan/20">Estoque</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer controls hints */}
          <div className="px-4 py-2 bg-axion-card/30 border-t border-axion-card/25 flex items-center justify-between text-[10px] text-slate-500 font-semibold">
            <span>Selecione com as setas, confirme com Enter</span>
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 bg-axion-card border border-axion-card/90 rounded text-[9px] shadow-sm">ESC</span>
              <span>Fechar</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
