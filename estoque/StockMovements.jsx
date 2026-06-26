import React, { useState } from 'react';
import { ArrowDownCircle, ArrowUpCircle, Plus, Search, User, Calendar, BookOpen, Truck, RefreshCw, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StockMovements({
  products = [],
  suppliers = [],
  movements = [],
  onAddMovement
}) {
  const [movementTab, setMovementTab] = useState('list'); // 'list' | 'add'
  const [movType, setMovType] = useState('Entrada'); // 'Entrada' | 'Saída'

  // Form states
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [supplierName, setSupplierName] = useState('');
  const [responsible, setResponsible] = useState('Ryan Padilha');
  const [date, setDate] = useState(() => new Date().toISOString().substring(0, 10));
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  // List filters
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('Todos');

  const activeProducts = products.filter(p => p.status === 'Ativo' && !p.arquivado);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const prodId = Number(productId);
    if (!productId || isNaN(prodId)) {
      setError('Selecione um produto.');
      return;
    }

    const qty = Number(quantity);
    if (!quantity || isNaN(qty) || qty <= 0) {
      setError('A quantidade deve ser um número inteiro positivo.');
      return;
    }

    const product = products.find(p => p.id === prodId);
    if (!product) {
      setError('Produto inválido.');
      return;
    }

    if (movType === 'Saída' && product.estoqueAtual < qty) {
      setError(`Estoque insuficiente! Saldo atual do produto: ${product.estoqueAtual} ${product.unidade}.`);
      return;
    }

    if (movType === 'Entrada' && !supplierName) {
      setError('Selecione um fornecedor para lançar a entrada.');
      return;
    }

    if (!reason.trim()) {
      setError('Descreva a justificativa/motivo do lançamento.');
      return;
    }

    if (!responsible.trim()) {
      setError('Insira o nome do responsável pelo lançamento.');
      return;
    }

    // Call callback to add movement
    onAddMovement({
      id: 5000 + Date.now() % 100000,
      productId: prodId,
      productName: product.name,
      quantity: qty,
      type: movType,
      reason: reason.trim(),
      supplierName: movType === 'Entrada' ? supplierName : '',
      date,
      responsible: responsible.trim()
    });

    // Reset form & go back to list
    setProductId('');
    setQuantity('');
    setSupplierName('');
    setReason('');
    setMovementTab('list');
  };

  // Filter movements
  const filteredMovements = movements
    .filter(m => {
      const matchesSearch = m.productName.toLowerCase().includes(search.toLowerCase()) || 
                            m.reason.toLowerCase().includes(search.toLowerCase()) ||
                            m.responsible.toLowerCase().includes(search.toLowerCase());
      const matchesType = filterType === 'Todos' || m.type === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-4">
      {/* Top Header Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-850 pb-3">
        <div className="flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-axion-blue" />
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Histórico & Lançamentos</h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMovementTab('list')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold tracking-wide uppercase transition-colors cursor-pointer border ${
              movementTab === 'list'
                ? 'bg-slate-900 border-slate-850 text-white'
                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Ver Extrato
          </button>
          <button
            onClick={() => setMovementTab('add')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold tracking-wide uppercase transition-all cursor-pointer border flex items-center gap-1 ${
              movementTab === 'add'
                ? 'bg-axion-blue border-transparent text-white'
                : 'bg-slate-900 border-slate-850 text-slate-300 hover:text-white'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Lançar Movimento</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {movementTab === 'list' ? (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Filter ledger bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/40 border border-slate-850 p-4 rounded-2xl">
              <div className="flex flex-wrap items-center gap-3 flex-1 text-left">
                <div className="relative flex-1 min-w-[200px] md:flex-initial">
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar por produto, motivo, operador..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 focus:border-axion-blue text-xs rounded-xl pl-9 pr-3 py-2 text-slate-200 outline-none transition-colors"
                  />
                </div>

                <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-850 rounded-xl px-3 py-1.5 text-xs text-slate-450">
                  <span className="font-bold text-slate-500">Tipo:</span>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="bg-transparent border-none text-slate-250 font-bold outline-none cursor-pointer"
                  >
                    <option value="Todos" className="bg-slate-950">Todos</option>
                    <option value="Entrada" className="bg-slate-950">Entrada</option>
                    <option value="Saída" className="bg-slate-950">Saída</option>
                    <option value="Ajuste" className="bg-slate-950">Ajuste</option>
                  </select>
                </div>
              </div>
              
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                {filteredMovements.length} transações registradas
              </div>
            </div>

            {/* Extrato Table */}
            <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl overflow-hidden shadow-lg">
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-slate-850 bg-slate-900/30 text-slate-400 font-extrabold uppercase tracking-wider select-none">
                      <th className="p-4">Data</th>
                      <th className="p-4">Tipo</th>
                      <th className="p-4">Produto</th>
                      <th className="p-4 text-center">Quant.</th>
                      <th className="p-4">Fornecedor / Origem</th>
                      <th className="p-4">Justificativa / Motivo</th>
                      <th className="p-4">Operador</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredMovements.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center py-10 text-[10px] text-slate-650 font-semibold uppercase">
                          Nenhuma movimentação encontrada
                        </td>
                      </tr>
                    ) : (
                      filteredMovements.map((m) => {
                        const isEntrada = m.type === 'Entrada';
                        const isSaida = m.type === 'Saída';

                        return (
                          <tr
                            key={m.id}
                            className="border-b border-slate-850/65 hover:bg-slate-900/20 transition-colors"
                          >
                            {/* Date */}
                            <td className="p-4 font-mono font-medium text-slate-400">
                              {new Date(m.date + 'T12:00:00').toLocaleDateString('pt-BR')}
                            </td>

                            {/* Type Badge */}
                            <td className="p-4">
                              <span className={`px-2 py-0.5 rounded font-extrabold text-[9px] uppercase tracking-wide inline-flex items-center gap-1 ${
                                isEntrada
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                  : isSaida
                                  ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {isEntrada ? <ArrowDownCircle className="w-2.5 h-2.5" /> : isSaida ? <ArrowUpCircle className="w-2.5 h-2.5" /> : <RefreshCw className="w-2.5 h-2.5" />}
                                {m.type}
                              </span>
                            </td>

                            {/* Product Name */}
                            <td className="p-4 font-bold text-slate-200">
                              {m.productName}
                            </td>

                            {/* Quantity */}
                            <td className="p-4 text-center font-mono font-bold text-slate-250">
                              {isEntrada ? '+' : isSaida ? '-' : ''}{m.quantity}
                            </td>

                            {/* Supplier Name */}
                            <td className="p-4 text-slate-400 font-semibold">
                              {m.supplierName ? (
                                <span className="flex items-center gap-1">
                                  <Truck className="w-3.5 h-3.5 text-slate-500" />
                                  {m.supplierName}
                                </span>
                              ) : (
                                <span className="text-slate-600 font-normal italic">—</span>
                              )}
                            </td>

                            {/* Reason */}
                            <td className="p-4 text-slate-400 leading-relaxed max-w-[200px] truncate" title={m.reason}>
                              {m.reason}
                            </td>

                            {/* Operator / Responsible */}
                            <td className="p-4 text-slate-500 font-bold">
                              {m.responsible}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="add"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-xl mx-auto bg-axion-secondary border border-slate-850 rounded-2xl p-6"
          >
            {/* Form Title Toggle */}
            <div className="flex items-center justify-between border-b border-slate-850 pb-4 mb-5">
              <h3 className="text-xs font-black text-white uppercase tracking-wider">Novo Lançamento de Estoque</h3>
              
              <div className="flex bg-slate-950 p-1 border border-slate-850 rounded-xl">
                <button
                  type="button"
                  onClick={() => setMovType('Entrada')}
                  className={`px-3 py-1.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wide transition-all cursor-pointer flex items-center gap-1 ${
                    movType === 'Entrada' ? 'bg-emerald-500/10 text-emerald-400 shadow-sm border border-emerald-500/20' : 'text-slate-500 hover:text-slate-350 border border-transparent'
                  }`}
                >
                  <ArrowDownCircle className="w-3 h-3" />
                  <span>Entrada</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMovType('Saída')}
                  className={`px-3 py-1.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wide transition-all cursor-pointer flex items-center gap-1 ${
                    movType === 'Saída' ? 'bg-rose-500/10 text-rose-450 shadow-sm border border-rose-500/20' : 'text-slate-500 hover:text-slate-350 border border-transparent'
                  }`}
                >
                  <ArrowUpCircle className="w-3 h-3" />
                  <span>Saída</span>
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Product Select */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Produto *
                </label>
                <select
                  value={productId}
                  onChange={(e) => {
                    setProductId(e.target.value);
                    setError('');
                  }}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 cursor-pointer"
                >
                  <option value="">Selecione o produto</option>
                  {activeProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.sku}) — Saldo Atual: {p.estoqueAtual} {p.unidade}
                    </option>
                  ))}
                </select>
              </div>

              {/* Grid: Qty & Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Quantity */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Quantidade Física *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => {
                      setQuantity(e.target.value);
                      setError('');
                    }}
                    placeholder="Ex: 5"
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 transition-colors"
                  />
                </div>

                {/* Date */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    Data da Movimentação
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 transition-colors"
                  />
                </div>
              </div>

              {/* If type is Entrada: Supplier selection */}
              {movType === 'Entrada' && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-slate-500" />
                    Fornecedor Comercial *
                  </label>
                  <select
                    value={supplierName}
                    onChange={(e) => {
                      setSupplierName(e.target.value);
                      setError('');
                    }}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 cursor-pointer"
                  >
                    <option value="">Selecione o fornecedor</option>
                    {suppliers.map((s) => (
                      <option key={s.id} value={s.company}>
                        {s.company} (Contato: {s.name})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Operator */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-slate-500" />
                  Operador / Responsável *
                </label>
                <input
                  type="text"
                  value={responsible}
                  onChange={(e) => {
                    setResponsible(e.target.value);
                    setError('');
                  }}
                  className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 transition-colors"
                />
              </div>

              {/* Justification / Reason */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Motivo ou Observação do Lançamento *
                </label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => {
                    setReason(e.target.value);
                    setError('');
                  }}
                  placeholder={movType === 'Entrada' ? "Ex: Compra de insumos Stark Corp" : "Ex: Distribuição para nova equipe"}
                  className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors"
                />
              </div>

              {error && <p className="text-[10px] text-rose-450 font-bold">{error}</p>}

              <div className="flex items-center gap-3 pt-3 border-t border-slate-850">
                <button
                  type="button"
                  onClick={() => setMovementTab('list')}
                  className="px-4 py-2 bg-axion-card hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl text-xs font-bold text-white shadow-lg flex items-center gap-2 transition-all cursor-pointer ${
                    movType === 'Entrada'
                      ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/10'
                      : 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/10'
                  }`}
                >
                  {movType === 'Entrada' ? <Plus className="w-4 h-4" /> : <ArrowUpCircle className="w-4 h-4" />}
                  <span>Registrar {movType}</span>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
