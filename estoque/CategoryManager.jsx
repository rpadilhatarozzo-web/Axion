import React, { useState } from 'react';
import { Plus, Trash2, FolderPlus, HelpCircle, Layers, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CategoryManager({
  categories = [],
  products = [],
  onAddCategory,
  onDeleteCategory
}) {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [error, setError] = useState('');

  const getProductCount = (catName) => {
    return products.filter(p => p.categoria === catName).length;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmed = newCategoryName.trim();
    if (!trimmed) {
      setError('O nome da categoria não pode estar em branco.');
      return;
    }

    if (categories.some(c => c.toLowerCase() === trimmed.toLowerCase())) {
      setError('Esta categoria já existe.');
      return;
    }

    onAddCategory(trimmed);
    setNewCategoryName('');
  };

  const handleDelete = (catName) => {
    const count = getProductCount(catName);
    if (count > 0) {
      alert(`Não é possível excluir a categoria "${catName}" pois ela possui ${count} produto(s) vinculado(s). Reatribua os produtos antes de excluir.`);
      return;
    }

    if (window.confirm(`Tem certeza que deseja excluir a categoria "${catName}"?`)) {
      onDeleteCategory(catName);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Coluna 1: Formulário de Adicionar Categoria */}
      <div className="lg:col-span-1 bg-axion-secondary border border-slate-850 rounded-2xl p-5 h-fit space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-850 pb-3">
          <FolderPlus className="w-4 h-4 text-axion-blue" />
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Nova Categoria</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Nome da Categoria
            </label>
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => {
                setNewCategoryName(e.target.value);
                setError('');
              }}
              placeholder="Ex: Embalagens, Acessórios..."
              className={`w-full px-3.5 py-2 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors ${
                error ? 'border-rose-500/50' : 'border-slate-800'
              }`}
            />
            {error && <p className="text-[10px] text-rose-450 font-bold">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:from-blue-600 hover:to-purple-600 text-xs font-bold text-white rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-axion-blue/20 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Criar Categoria</span>
          </button>
        </form>

        <div className="bg-slate-950/40 border border-slate-850 p-4 rounded-xl text-[10px] text-slate-450 space-y-2 leading-relaxed">
          <div className="flex items-center gap-1.5 font-bold text-slate-350">
            <HelpCircle className="w-3.5 h-3.5 text-axion-blue" />
            <span>DICA DO SISTEMA</span>
          </div>
          <p>
            Categorias ajudam a estruturar o catálogo de produtos e organizar os gráficos de valor financeiro de estoque no Dashboard.
          </p>
          <p>
            Uma categoria só pode ser excluída se **não houver nenhum produto** vinculado a ela no momento.
          </p>
        </div>
      </div>

      {/* Coluna 2/3: Listagem de Categorias */}
      <div className="lg:col-span-2 bg-axion-secondary border border-slate-850 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-850 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-axion-blue" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Categorias Cadastradas</h3>
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase">
            {categories.length} total
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {categories.map((cat, idx) => {
            const count = getProductCount(cat);

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                className="flex items-center justify-between p-3.5 bg-slate-950/45 border border-slate-850 rounded-xl hover:border-slate-750 transition-colors group"
              >
                <div className="space-y-1 text-left">
                  <span className="font-bold text-xs text-slate-200 group-hover:text-white transition-colors">
                    {cat}
                  </span>
                  <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                    <span>{count} {count === 1 ? 'produto vinculado' : 'produtos vinculados'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-slate-900 border border-slate-850 rounded-md text-[9px] font-extrabold font-mono text-slate-400">
                    ID #{idx + 1}
                  </span>
                  
                  <button
                    onClick={() => handleDelete(cat)}
                    className="p-1.5 rounded-lg border border-transparent hover:border-slate-800 hover:bg-slate-900 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                    title="Excluir Categoria"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}

          {categories.length === 0 && (
            <div className="md:col-span-2 text-center py-10 text-[10px] text-slate-600 font-bold uppercase tracking-wider">
              Nenhuma categoria cadastrada no momento.
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
