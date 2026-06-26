import React, { useState } from 'react';
import { Search, Star, Archive, Edit2, Trash2, ArrowUpDown, Filter, Barcode } from 'lucide-react';

export default function ProductTable({
  products = [],
  categories = [],
  onEdit,
  onDelete,
  onToggleFavorite,
  onToggleArchive
}) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [sortField, setSortField] = useState('name');
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  // Filter & Sort
  const filteredProducts = products
    .filter(p => {
      const matchesSearch = 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase()) ||
        p.marca.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'Todos' || p.categoria === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });

  return (
    <div className="space-y-4">
      {/* Search and filter controls bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/40 border border-slate-850 p-4 rounded-2xl shadow-sm">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Search bar */}
          <div className="relative flex-1 min-w-[200px] md:flex-initial">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por nome, SKU, marca..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-850 focus:border-axion-blue text-xs rounded-xl pl-9 pr-3 py-2 text-slate-200 outline-none transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-850 rounded-xl px-3 py-1.5 text-xs text-slate-400">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <span className="font-semibold text-slate-500 mr-1">Categoria:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent border-none text-slate-250 font-bold outline-none cursor-pointer"
            >
              <option value="Todos" className="bg-slate-950">Todas</option>
              {categories.map((cat, idx) => (
                <option key={idx} value={cat} className="bg-slate-950">{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2">
          {filteredProducts.length} itens no catálogo
        </div>
      </div>

      {/* Catalog Table Container */}
      <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead>
              <tr className="border-b border-slate-850 bg-slate-900/30 text-slate-400 font-extrabold uppercase tracking-wider select-none">
                <th className="p-4 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('name')}>
                  <span className="flex items-center gap-1">Produto <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="p-4 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('categoria')}>
                  <span className="flex items-center gap-1">Categoria <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="p-4 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('marca')}>
                  <span className="flex items-center gap-1">Marca <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="p-4 text-right cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('precoCusto')}>
                  <span className="flex items-center gap-1 justify-end">Custo <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="p-4 text-right cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('precoVenda')}>
                  <span className="flex items-center gap-1 justify-end">Venda <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="p-4 text-center cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('estoqueAtual')}>
                  <span className="flex items-center gap-1 justify-center">Estoque <ArrowUpDown className="w-3 h-3" /></span>
                </th>
                <th className="p-4 text-right">Ações</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-[10px] text-slate-650 font-semibold uppercase">
                    Nenhum produto cadastrado nesta visualização
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const isOutOfStock = p.estoqueAtual === 0;
                  const isBelowMin = p.estoqueAtual < p.estoqueMinimo && !isOutOfStock;

                  return (
                    <tr
                      key={p.id}
                      className="border-b border-slate-850/65 hover:bg-slate-900/20 transition-colors"
                    >
                      {/* Name / SKU */}
                      <td className="p-4 font-bold text-slate-200">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => onToggleFavorite(p.id)}
                            className={`p-0.5 rounded transition-colors cursor-pointer ${
                              p.favorito ? 'text-amber-400' : 'text-slate-600 hover:text-slate-400'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 ${p.favorito ? 'fill-current' : ''}`} />
                          </button>
                          <div>
                            <span className={p.arquivado ? 'line-through text-slate-500' : ''}>{p.name}</span>
                            <span className="block text-[9px] text-slate-500 font-mono font-normal mt-0.5">{p.sku}</span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="p-4 font-semibold text-slate-400">
                        <span className="px-2 py-0.5 bg-slate-900 border border-slate-850 rounded-md text-[9px] font-extrabold uppercase tracking-wide text-slate-350">
                          {p.categoria}
                        </span>
                      </td>

                      {/* Brand */}
                      <td className="p-4 font-semibold text-slate-400">{p.marca}</td>

                      {/* Cost price */}
                      <td className="p-4 text-right text-slate-450 font-medium font-mono">
                        R$ {p.precoCusto.toLocaleString('pt-BR')}
                      </td>

                      {/* Sale price */}
                      <td className="p-4 text-right text-emerald-450 font-bold font-mono">
                        R$ {p.precoVenda.toLocaleString('pt-BR')}
                      </td>

                      {/* Stock count */}
                      <td className="p-4 text-center font-bold">
                        <span className={`px-2 py-0.5 rounded font-mono text-[10px] ${
                          isOutOfStock
                            ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            : isBelowMin
                            ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}>
                          {p.estoqueAtual} {p.unidade}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onToggleArchive(p.id)}
                            className={`p-1.5 rounded hover:bg-slate-850 border border-transparent hover:border-slate-800 transition-colors cursor-pointer ${
                              p.arquivado ? 'text-orange-400' : 'text-slate-500 hover:text-slate-200'
                            }`}
                            title={p.arquivado ? 'Desarquivar' : 'Arquivar'}
                          >
                            <Archive className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onEdit(p)}
                            className="p-1.5 rounded hover:bg-slate-850 border border-transparent hover:border-slate-800 text-slate-500 hover:text-slate-200 transition-colors cursor-pointer"
                            title="Editar"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm('Tem certeza que deseja excluir permanentemente este produto?')) {
                                onDelete(p.id);
                              }
                            }}
                            className="p-1.5 rounded hover:bg-slate-850 border border-transparent hover:border-slate-800 text-slate-500 hover:text-rose-450 transition-colors cursor-pointer"
                            title="Excluir"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
