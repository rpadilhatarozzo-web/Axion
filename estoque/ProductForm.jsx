import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Tag, Barcode, DollarSign, Layers, Package } from 'lucide-react';

const UNIDADES_MEDIDA = ['UN', 'CX', 'PCT', 'LT', 'KG'];

export default function ProductForm({
  isOpen,
  onClose,
  onSubmit,
  categories = [],
  initialData = null
}) {
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    barcode: '',
    categoria: '',
    marca: '',
    unidade: 'UN',
    precoCusto: '',
    precoVenda: '',
    descricao: '',
    status: 'Ativo',
    estoqueMinimo: 0,
    estoqueMaximo: 0,
    estoqueAtual: 0
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        sku: initialData.sku || '',
        barcode: productBarcode(initialData.barcode),
        categoria: initialData.categoria || (categories[0] || ''),
        marca: initialData.marca || '',
        unidade: initialData.unidade || 'UN',
        precoCusto: initialData.precoCusto !== undefined ? initialData.precoCusto : '',
        precoVenda: initialData.precoVenda !== undefined ? initialData.precoVenda : '',
        descricao: initialData.descricao || '',
        status: initialData.status || 'Ativo',
        estoqueMinimo: initialData.estoqueMinimo !== undefined ? initialData.estoqueMinimo : 0,
        estoqueMaximo: initialData.estoqueMaximo !== undefined ? initialData.estoqueMaximo : 0,
        estoqueAtual: initialData.estoqueAtual !== undefined ? initialData.estoqueAtual : 0
      });
    } else {
      setFormData({
        name: '',
        sku: '',
        barcode: '',
        categoria: categories[0] || '',
        marca: '',
        unidade: 'UN',
        precoCusto: '',
        precoVenda: '',
        descricao: '',
        status: 'Ativo',
        estoqueMinimo: 5,
        estoqueMaximo: 50,
        estoqueAtual: 0
      });
    }
    setErrors({});
  }, [initialData, isOpen, categories]);

  const productBarcode = (barcode) => {
    if (!barcode) return '';
    return typeof barcode === 'object' ? '' : String(barcode);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Nome do produto é obrigatório';
    if (!formData.sku.trim()) newErrors.sku = 'SKU é obrigatório';
    if (!formData.categoria) newErrors.categoria = 'Categoria é obrigatória';
    if (!formData.marca.trim()) newErrors.marca = 'Marca é obrigatória';
    if (formData.precoCusto === '' || Number(formData.precoCusto) < 0) {
      newErrors.precoCusto = 'Preço de custo inválido';
    }
    if (formData.precoVenda === '' || Number(formData.precoVenda) < 0) {
      newErrors.precoVenda = 'Preço de venda inválido';
    }
    if (Number(formData.precoVenda) < Number(formData.precoCusto)) {
      newErrors.precoVenda = 'Preço de venda não deve ser menor que o custo';
    }
    if (Number(formData.estoqueMinimo) < 0) {
      newErrors.estoqueMinimo = 'Mínimo inválido';
    }
    if (Number(formData.estoqueMaximo) < Number(formData.estoqueMinimo)) {
      newErrors.estoqueMaximo = 'Máximo não deve ser menor que o mínimo';
    }
    if (!initialData && Number(formData.estoqueAtual) < 0) {
      newErrors.estoqueAtual = 'Estoque inicial inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...formData,
      precoCusto: Number(formData.precoCusto),
      precoVenda: Number(formData.precoVenda),
      estoqueMinimo: Number(formData.estoqueMinimo),
      estoqueMaximo: Number(formData.estoqueMaximo),
      estoqueAtual: Number(formData.estoqueAtual)
    });
  };

  if (!isOpen) return null;

  const isEditMode = !!(initialData && initialData.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        />

        {/* Dialog container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-2xl bg-axion-card border border-slate-750 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between shrink-0 bg-slate-900/30">
            <h3 className="text-xs font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
              <Package className="w-4 h-4 text-axion-blue" />
              {isEditMode ? 'Editar Produto' : 'Cadastrar Novo Produto'}
            </h3>

            <button
              onClick={onClose}
              className="w-7 h-7 rounded-lg bg-axion-secondary hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Form Scrollable Body */}
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-left flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Nome */}
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Nome do Produto *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ex: Notebook Dell Latitude 3440"
                  className={`w-full px-3.5 py-2 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors ${
                    errors.name ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
                  }`}
                />
                {errors.name && <p className="text-[10px] text-rose-450 font-bold">{errors.name}</p>}
              </div>

              {/* SKU */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Código SKU *
                </label>
                <input
                  type="text"
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  placeholder="Ex: NOTE-DELL-L3440"
                  className={`w-full px-3.5 py-2 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors ${
                    errors.sku ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
                  }`}
                />
                {errors.sku && <p className="text-[10px] text-rose-450 font-bold">{errors.sku}</p>}
              </div>

              {/* Código de barras */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Barcode className="w-3.5 h-3.5 text-slate-500" />
                  Código de Barras (GTIN/EAN)
                </label>
                <input
                  type="text"
                  name="barcode"
                  value={formData.barcode}
                  onChange={handleChange}
                  placeholder="Ex: 7891234560011"
                  className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors"
                />
              </div>

              {/* Categoria */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-slate-500" />
                  Categoria *
                </label>
                <select
                  name="categoria"
                  value={formData.categoria}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 transition-colors ${
                    errors.categoria ? 'border-rose-500/50' : 'border-slate-800'
                  }`}
                >
                  <option value="">Selecione uma categoria</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.categoria && <p className="text-[10px] text-rose-450 font-bold">{errors.categoria}</p>}
              </div>

              {/* Marca */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Marca *
                </label>
                <input
                  type="text"
                  name="marca"
                  value={formData.marca}
                  onChange={handleChange}
                  placeholder="Ex: Dell"
                  className={`w-full px-3.5 py-2 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors ${
                    errors.marca ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
                  }`}
                />
                {errors.marca && <p className="text-[10px] text-rose-450 font-bold">{errors.marca}</p>}
              </div>

              {/* Unidade */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Unidade de Medida
                </label>
                <select
                  name="unidade"
                  value={formData.unidade}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 transition-colors"
                >
                  {UNIDADES_MEDIDA.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 transition-colors"
                >
                  <option value="Ativo">Ativo</option>
                  <option value="Inativo">Inativo</option>
                </select>
              </div>

              {/* Preço de Custo */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Preço de Custo (R$) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                    <DollarSign className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    name="precoCusto"
                    value={formData.precoCusto}
                    onChange={handleChange}
                    placeholder="0.00"
                    className={`w-full pl-9 pr-3.5 py-2 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors ${
                      errors.precoCusto ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
                    }`}
                  />
                </div>
                {errors.precoCusto && <p className="text-[10px] text-rose-450 font-bold">{errors.precoCusto}</p>}
              </div>

              {/* Preço de Venda */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Preço de Venda (R$) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                    <DollarSign className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    name="precoVenda"
                    value={formData.precoVenda}
                    onChange={handleChange}
                    placeholder="0.00"
                    className={`w-full pl-9 pr-3.5 py-2 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors ${
                      errors.precoVenda ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
                    }`}
                  />
                </div>
                {errors.precoVenda && <p className="text-[10px] text-rose-450 font-bold">{errors.precoVenda}</p>}
              </div>

              {/* Estoque Mínimo */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Estoque Mínimo (Alerta) *
                </label>
                <input
                  type="number"
                  name="estoqueMinimo"
                  value={formData.estoqueMinimo}
                  onChange={handleChange}
                  placeholder="Ex: 5"
                  className={`w-full px-3.5 py-2 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors ${
                    errors.estoqueMinimo ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
                  }`}
                />
                {errors.estoqueMinimo && <p className="text-[10px] text-rose-450 font-bold">{errors.estoqueMinimo}</p>}
              </div>

              {/* Estoque Máximo */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Estoque Máximo *
                </label>
                <input
                  type="number"
                  name="estoqueMaximo"
                  value={formData.estoqueMaximo}
                  onChange={handleChange}
                  placeholder="Ex: 50"
                  className={`w-full px-3.5 py-2 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors ${
                    errors.estoqueMaximo ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
                  }`}
                />
                {errors.estoqueMaximo && <p className="text-[10px] text-rose-450 font-bold">{errors.estoqueMaximo}</p>}
              </div>

              {/* Estoque Atual */}
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Estoque Atual (Saldo)
                </label>
                <input
                  type="number"
                  name="estoqueAtual"
                  value={formData.estoqueAtual}
                  onChange={handleChange}
                  disabled={isEditMode}
                  className={`w-full px-3.5 py-2 text-xs font-semibold rounded-xl text-slate-100 transition-colors ${
                    isEditMode 
                      ? 'bg-slate-950 border border-slate-900 text-slate-500 cursor-not-allowed'
                      : errors.estoqueAtual ? 'bg-slate-900 border border-rose-500/50' : 'bg-slate-900 border border-slate-800'
                  }`}
                />
                {isEditMode && (
                  <p className="text-[9px] text-slate-500 italic mt-0.5">
                    * Para alterar o saldo de estoque atual de um produto já cadastrado, efetue um Lançamento de Entrada/Saída ou use o Ajuste de Inventário.
                  </p>
                )}
                {!isEditMode && errors.estoqueAtual && (
                  <p className="text-[10px] text-rose-450 font-bold">{errors.estoqueAtual}</p>
                )}
              </div>

              {/* Descrição */}
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Descrição / Observações
                </label>
                <textarea
                  name="descricao"
                  value={formData.descricao}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Insira detalhes técnicos, uso planejado ou restrições..."
                  className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors resize-none"
                />
              </div>

            </div>
          </form>

          {/* Footer */}
          <div className="px-5 py-4 border-t border-slate-800 flex items-center justify-end gap-3 bg-slate-900/30 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-axion-card hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white rounded-xl transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-4 py-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:from-blue-600 hover:to-purple-600 text-xs font-bold text-white rounded-xl flex items-center gap-2 shadow-lg shadow-axion-blue/20 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isEditMode ? 'Salvar Alterações' : 'Adicionar Produto'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
