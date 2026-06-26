import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, X, Users, Folder, UserCheck, Package, CornerDownLeft } from 'lucide-react';

const mockSearchData = [
  { id: 'c1', name: 'Roberto Silva (Tech Solutions)', category: 'Clientes', icon: Users, info: 'roberto@techsolutions.com' },
  { id: 'c2', name: 'Ryan Holdings & Ventures', category: 'Clientes', icon: Users, info: 'contato@ryanholdings.com' },
  { id: 'c3', name: 'Global Consulting Group', category: 'Clientes', icon: Users, info: 'financeiro@globalgroup.com' },
  { id: 'c4', name: 'Clara Fonseca (Distribuição)', category: 'Clientes', icon: Users, info: 'clara@distribuidora.com' },

  { id: 'p1', name: 'Website Premium SaaS', category: 'Projetos', icon: Folder, info: 'Atrasado • Critico' },
  { id: 'p2', name: 'Migração Módulo Financeiro', category: 'Projetos', icon: Folder, info: 'Em Andamento' },
  { id: 'p3', name: 'Auditoria Segurança Fabril', category: 'Projetos', icon: Folder, info: 'Em Andamento' },
  { id: 'p4', name: 'Portal Fidelidade Loja', category: 'Projetos', icon: Folder, info: 'Homologado' },

  { id: 'f1', name: 'Ana Carolina Santos', category: 'Funcionários', icon: UserCheck, info: 'Dev Frontend' },
  { id: 'f2', name: 'Felipe Almeida', category: 'Funcionários', icon: UserCheck, info: 'Suporte Técnico' },
  { id: 'f3', name: 'Amanda Costa', category: 'Funcionários', icon: UserCheck, info: 'Gerente de Contas' },
  { id: 'f4', name: 'Guilherme Silva Santos', category: 'Funcionários', icon: UserCheck, info: 'Analista Financeiro' },

  { id: 'pr1', name: 'Licença AWS Servidores', category: 'Produtos', icon: Package, info: 'Baixo Estoque (3)' },
  { id: 'pr2', name: 'Bobina Térmica PDV', category: 'Produtos', icon: Package, info: 'Estoque Normal (15)' },
  { id: 'pr3', name: 'Leitor de Código de Barras', category: 'Produtos', icon: Package, info: 'Sem Estoque (0)' },
  { id: 'pr4', name: 'Prensa Metalúrgica Mod-X', category: 'Produtos', icon: Package, info: 'Ativo (1)' },
];

export default function GlobalSearch({ isOpen, setIsOpen }) {
  const [query, setQuery] = useState('');
  const [filteredResults, setFilteredResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
      setFilteredResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setFilteredResults([]);
      return;
    }
    const lowerQuery = query.toLowerCase();
    const matches = mockSearchData.filter(
      (item) =>
        item.name.toLowerCase().includes(lowerQuery) ||
        item.category.toLowerCase().includes(lowerQuery) ||
        item.info.toLowerCase().includes(lowerQuery)
    );
    setFilteredResults(matches);
  }, [query]);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: -10 }}
        transition={{ duration: 0.18 }}
        className="w-full max-w-xl bg-axion-card border border-slate-700/80 rounded-2xl shadow-2xl shadow-black/80 flex flex-col max-h-[70vh] overflow-hidden z-50 relative"
      >
        {/* Search input header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800 shrink-0">
          {Search ? <Search className="w-5 h-5 text-slate-400 shrink-0" /> : null}
          <input
            ref={inputRef}
            type="text"
            placeholder="Pesquise por clientes, projetos, funcionários, produtos..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent border-0 outline-0 ring-0 text-sm font-semibold text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button
            onClick={handleClose}
            className="w-7 h-7 rounded-lg bg-axion-secondary hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            {X ? <X className="w-4 h-4" /> : null}
          </button>
        </div>

        {/* Results Body */}
        <div className="flex-1 overflow-y-auto p-2 scrollbar">
          {query.trim() === '' ? (
            <div className="py-12 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
              {Search ? <Search className="w-8 h-8 text-slate-600 animate-pulse" /> : null}
              <p className="text-xs font-semibold uppercase tracking-wider">Digite algo para pesquisar</p>
              <p className="text-[10px] text-slate-600 max-w-xs">Encontre clientes no CRM, projetos, registros de funcionários e estoque de produtos de forma instantânea.</p>
            </div>
          ) : filteredResults.length === 0 ? (
            <div className="py-12 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
              {X ? <X className="w-8 h-8 text-rose-600/50" /> : null}
              <p className="text-xs font-bold uppercase tracking-wider text-rose-400/80">Nenhum resultado encontrado</p>
              <p className="text-[10px] text-slate-600">Verifique a ortografia ou tente pesquisar por categorias.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Grouping results by category */}
              {['Clientes', 'Projetos', 'Funcionários', 'Produtos'].map((cat) => {
                const catMatches = filteredResults.filter((item) => item.category === cat);
                if (catMatches.length === 0) return null;
                return (
                  <div key={cat} className="space-y-1">
                    <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                      {cat}
                    </div>
                    {catMatches.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={handleClose}
                          className="w-full flex items-center gap-3.5 px-3 py-2 rounded-xl hover:bg-axion-secondary/80 text-left transition-all cursor-pointer group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-axion-blue group-hover:bg-slate-750 transition-colors shrink-0">
                            {Icon ? <Icon className="w-4.5 h-4.5" /> : <span className="w-4.5 h-4.5" />}
                          </div>
                          <div className="flex-1 min-w-0 flex flex-col">
                            <span className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors truncate">
                              {item.name}
                            </span>
                            <span className="text-[10px] text-slate-500 truncate">
                              {item.info}
                            </span>
                          </div>
                          <div className="hidden group-hover:flex items-center gap-1 text-[9px] font-bold text-slate-500 uppercase bg-slate-800 px-2 py-1 rounded">
                            <span>Selecionar</span>
                            {CornerDownLeft ? <CornerDownLeft className="w-2.5 h-2.5" /> : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer info keys shortcut */}
        <div className="px-4 py-2 bg-axion-secondary border-t border-slate-800 text-[10px] text-slate-500 flex items-center justify-between shrink-0 font-medium">
          <span>Use as setas ↑↓ e Enter para navegar</span>
          <span>ESC para fechar</span>
        </div>
      </motion.div>
    </div>
  );
}
