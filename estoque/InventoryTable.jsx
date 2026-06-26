import React, { useState } from 'react';
import { Search, Sliders, AlertTriangle, CheckCircle, RefreshCw, X, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InventoryTable({
  products = [],
  onAdjustStock
}) {
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [newQty, setNewQty] = useState('');
  const [reason, setReason] = useState('Correção de divergência física na auditoria');
  const [error, setError] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenAdjust = (product) => {
    setSelectedProduct(product);
    setNewQty(product.estoqueAtual);
    setReason('Correção de divergência física na auditoria');
    setError('');
  };

  const handleCloseAdjust = () => {
    setSelectedProduct(null);
    setNewQty('');
    setReason('');
  };

  const handleSaveAdjustment = (e) => {
    e.preventDefault();
    setError('');

    const val = Number(newQty);
    if (newQty === '' || isNaN(val) || val < 0) {
      setError('A quantidade deve ser um número maior ou igual a zero.');
      return;
    }

    if (!reason.trim()) {
      setError('A justificativa é obrigatória.');
      return;
    }

    onAdjustStock(selectedProduct.id, val, reason.trim());
    handleCloseAdjust();
  };

  return (
    <div className="space-y-4">
      {/* Control bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/40 border border-slate-850 p-4 rounded-2xl shadow-sm">
        <div className="relative flex-1 min-w-[200px] md:flex-initial text-left">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar produto por nome ou SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 focus:border-axion-blue text-xs rounded-xl pl-9 pr-3 py-2 text-slate-200 outline-none transition-colors"
          />
        </div>

        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2">
          Gestão de inventário e contagem física de estoque
        </div>
      </div>

      {/* Grid of inventory states */}
      <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead>
              <tr className="border-b border-slate-850 bg-slate-900/30 text-slate-400 font-extrabold uppercase tracking-wider select-none">
                <th className="p-4">Produto / SKU</th>
                <th className="p-4 text-center">Estoque Mínimo</th>
                <th className="p-4 text-center">Estoque Atual</th>
                <th className="p-4 text-center">Estoque Máximo</th>
                <th className="p-4 text-center">Estado de Alerta</th>
                <th className="p-4 text-right">Ajuste Manual</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-[10px] text-slate-650 font-semibold uppercase">
                    Nenhum produto cadastrado para auditoria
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
                      {/* Name & SKU */}
                      <td className="p-4 text-left">
                        <div className="font-bold text-slate-200">{p.name}</div>
                        <div className="text-[9px] text-slate-500 font-mono mt-0.5">{p.sku} | {p.marca}</div>
                      </td>

                      {/* Min */}
                      <td className="p-4 text-center font-bold text-slate-400 font-mono">
                        {p.estoqueMinimo} {p.unidade}
                      </td>

                      {/* Current Stock */}
                      <td className="p-4 text-center">
                        <span className={`px-2.5 py-1 rounded font-extrabold font-mono text-xs ${
                          isOutOfStock
                            ? 'bg-rose-500/10 text-rose-450 border border-rose-500/20 animate-pulse'
                            : isBelowMin
                            ? 'bg-orange-500/10 text-orange-450 border border-orange-500/20'
                            : 'bg-emerald-500/10 text-emerald-450 border border-emerald-500/20'
                        }`}>
                          {p.estoqueAtual} {p.unidade}
                        </span>
                      </td>

                      {/* Max */}
                      <td className="p-4 text-center font-bold text-slate-400 font-mono">
                        {p.estoqueMaximo} {p.unidade}
                      </td>

                      {/* Alert State */}
                      <td className="p-4 text-center font-bold uppercase tracking-wider text-[10px]">
                        {isOutOfStock ? (
                          <span className="text-rose-450 flex items-center justify-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            Crítico (Zerado)
                          </span>
                        ) : isBelowMin ? (
                          <span className="text-orange-450 flex items-center justify-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            Abaixo do Mínimo
                          </span>
                        ) : (
                          <span className="text-emerald-450 flex items-center justify-center gap-1">
                            <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                            Seguro
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleOpenAdjust(p)}
                          className="px-3 py-1.5 bg-slate-900 border border-slate-800 hover:border-slate-750 text-slate-300 hover:text-white rounded-lg flex items-center gap-1.5 text-[10px] font-bold tracking-wide transition-colors cursor-pointer ml-auto"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                          <span>Ajustar Saldo</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Popover / Modal for inventory adjustment */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseAdjust}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-md bg-axion-card border border-slate-750 rounded-2xl shadow-2xl overflow-hidden z-10 text-left flex flex-col"
            >
              {/* Header */}
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/30">
                <h3 className="text-xs font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-axion-blue animate-spin-slow" />
                  Ajuste de Inventário Físico
                </h3>
                <button
                  onClick={handleCloseAdjust}
                  className="w-7 h-7 rounded-lg bg-axion-secondary hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSaveAdjustment} className="p-6 space-y-4">
                <div>
                  <h4 className="font-extrabold text-xs text-white">{selectedProduct.name}</h4>
                  <p className="text-[9px] text-slate-500 font-mono tracking-wider">{selectedProduct.sku} | {selectedProduct.marca}</p>
                </div>

                <div className="p-3 bg-slate-950/45 border border-slate-850/60 rounded-xl flex items-center justify-between text-[10px] font-bold">
                  <span className="text-slate-500 uppercase">Estoque Atual:</span>
                  <span className="font-mono text-slate-200">{selectedProduct.estoqueAtual} {selectedProduct.unidade}</span>
                </div>

                {/* New Qty */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Nova Quantidade Física Contada ({selectedProduct.unidade}) *
                  </label>
                  <input
                    type="number"
                    value={newQty}
                    onChange={(e) => {
                      setNewQty(e.target.value);
                      setError('');
                    }}
                    placeholder="0"
                    className={`w-full px-3.5 py-2 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors ${
                      error && error.includes('quantidade') ? 'border-rose-500/50' : 'border-slate-800'
                    }`}
                  />
                </div>

                {/* Reason */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Justificativa / Motivo do Ajuste *
                  </label>
                  <select
                    value={reason}
                    onChange={(e) => {
                      setReason(e.target.value);
                      setError('');
                    }}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 transition-colors cursor-pointer"
                  >
                    <option value="Correção de divergência física na auditoria">Correção de divergência física na auditoria</option>
                    <option value="Perda, quebra ou dano de produto">Perda, quebra ou dano de produto</option>
                    <option value="Erro de lançamento anterior">Erro de lançamento anterior</option>
                    <option value="Consumo interno administrativo">Consumo interno administrativo</option>
                    <option value="Retorno de empréstimo / demonstração">Retorno de empréstimo / demonstração</option>
                    <option value="Outro motivo (especificado no log)">Outro motivo</option>
                  </select>
                </div>

                {reason === 'Outro motivo (especificado no log)' && (
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Descreva o motivo *
                    </label>
                    <input
                      type="text"
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="Descreva detalhadamente o motivo do ajuste..."
                      className={`w-full px-3.5 py-2 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors ${
                        error && error.includes('justificativa') ? 'border-rose-500/50' : 'border-slate-800'
                      }`}
                    />
                  </div>
                )}

                {error && <p className="text-[10px] text-rose-450 font-bold">{error}</p>}
              </form>

              {/* Footer */}
              <div className="px-5 py-4 border-t border-slate-800 flex items-center justify-end gap-3 bg-slate-900/30">
                <button
                  type="button"
                  onClick={handleCloseAdjust}
                  className="px-4 py-2 bg-axion-card hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSaveAdjustment}
                  className="px-4 py-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:from-blue-600 hover:to-purple-600 text-xs font-bold text-white rounded-xl flex items-center gap-2 shadow-lg shadow-axion-blue/20 transition-all cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Confirmar Ajuste</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
