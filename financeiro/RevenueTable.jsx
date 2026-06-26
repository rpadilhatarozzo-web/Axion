import React, { useState } from 'react';
import { Search, Plus, Calendar, DollarSign, CheckCircle, Edit, Trash2, X, Tag, User, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { REVENUE_CATEGORIES } from '../../data/financeiro';

export default function RevenueTable({
  receivables = [],
  onAdd,
  onEdit,
  onDelete,
  onMarkAsReceived
}) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Form Modal state
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    cliente: '',
    empresa: '',
    valor: '',
    vencimento: '',
    categoria: 'Assinaturas SaaS',
    status: 'Pendente'
  });

  const [errors, setErrors] = useState({});

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      cliente: '',
      empresa: '',
      valor: '',
      vencimento: '',
      categoria: 'Assinaturas SaaS',
      status: 'Pendente'
    });
    setErrors({});
    setIsOpen(true);
  };

  const handleOpenEdit = (item, e) => {
    e.stopPropagation();
    setEditingItem(item);
    setFormData({
      cliente: item.cliente,
      empresa: item.empresa || '',
      valor: item.valor,
      vencimento: item.vencimento,
      categoria: item.categoria || 'Assinaturas SaaS',
      status: item.status
    });
    setErrors({});
    setIsOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.cliente.trim()) newErrors.cliente = 'Nome do cliente é obrigatório';
    if (!formData.valor) newErrors.valor = 'Valor é obrigatório';
    else if (Number(formData.valor) <= 0) newErrors.valor = 'Valor deve ser positivo';
    if (!formData.vencimento) newErrors.vencimento = 'Vencimento é obrigatório';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      ...formData,
      valor: Number(formData.valor),
      id: editingItem ? editingItem.id : `rec-${Date.now()}`
    };

    if (editingItem) {
      onEdit(payload);
    } else {
      onAdd(payload);
    }
    setIsOpen(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Recebido':
        return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 font-extrabold';
      case 'Vencido':
        return 'bg-rose-500/10 border-rose-500/20 text-rose-455 animate-pulse';
      default:
        return 'bg-amber-500/10 border-amber-500/20 text-amber-400';
    }
  };

  // Filter accounts
  const filteredItems = receivables.filter((item) => {
    const matchesSearch =
      item.cliente.toLowerCase().includes(search.toLowerCase()) ||
      (item.empresa && item.empresa.toLowerCase().includes(search.toLowerCase()));
    
    const matchesCategory = categoryFilter === 'All' || item.categoria === categoryFilter;
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-4 select-none text-left">
      
      {/* Search & Actions Header */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-axion-card/30 border border-slate-800/80 p-4 rounded-2xl shadow-sm">
        
        {/* Search */}
        <div className="relative sm:col-span-2">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por cliente ou empresa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-850 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none"
          />
        </div>

        {/* Category filter */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-slate-900 border border-slate-850 rounded-xl py-2 px-3 text-xs text-slate-300 focus:outline-none cursor-pointer"
        >
          <option value="All">Todas Categorias</option>
          {REVENUE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        {/* Status filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-slate-900 border border-slate-850 rounded-xl py-2 px-3 text-xs text-slate-300 focus:outline-none cursor-pointer"
        >
          <option value="All">Todos Status</option>
          <option value="Pendente">Pendente</option>
          <option value="Recebido">Recebido</option>
          <option value="Vencido">Vencido</option>
        </select>

      </div>

      {/* Table grid listing */}
      <div className="bg-axion-secondary border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-850 shrink-0">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Lançamentos de Contas a Receber</h4>
          <button
            onClick={handleOpenCreate}
            className="px-3 py-1.5 bg-gradient-to-r from-axion-blue to-axion-purple hover:opacity-90 text-[10px] font-bold text-white rounded-lg flex items-center gap-1 cursor-pointer transition-all shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Faturar Cliente</span>
          </button>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900/30 border-b border-slate-850 text-slate-455 font-bold uppercase tracking-wider text-[10px]">
                <th className="px-6 py-3.5">Cliente / Empresa</th>
                <th className="px-6 py-3.5">Categoria</th>
                <th className="px-6 py-3.5">Vencimento</th>
                <th className="px-6 py-3.5">Valor</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850 text-slate-300 font-semibold">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500 italic">
                    Nenhuma fatura a receber localizada.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-900/20 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-200">{item.cliente}</div>
                      <div className="text-[10px] text-slate-550 font-medium mt-0.5">{item.empresa || 'Cliente Final'}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      <span className="flex items-center gap-1.5 text-[10px]">
                        <Tag className="w-3 h-3 text-slate-500" />
                        {item.categoria}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        {new Date(item.vencimento).toLocaleDateString('pt-BR')}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-black text-slate-200">
                      R$ {item.valor.toLocaleString('pt-BR')}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {item.status !== 'Recebido' && (
                          <button
                            onClick={() => onMarkAsReceived(item.id)}
                            className="p-1.5 rounded bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/20 text-emerald-400 font-extrabold flex items-center gap-1 text-[9px] tracking-wider uppercase cursor-pointer"
                            title="Marcar como Recebido"
                          >
                            <CheckCircle className="w-3 h-3" />
                            <span>Receber</span>
                          </button>
                        )}
                        <button
                          onClick={(e) => handleOpenEdit(item, e)}
                          className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-axion-blue transition-colors cursor-pointer"
                          title="Editar Fatura"
                        >
                          <Edit className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => onDelete(item.id)}
                          className="p-1.5 rounded bg-slate-900 border border-slate-800 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                          title="Remover Fatura"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Creation Modal form dialog */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-axion-card border border-slate-750 rounded-2xl shadow-2xl overflow-hidden z-10"
            >
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between shrink-0 bg-slate-900/30">
                <h3 className="text-sm font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4.5 h-4.5 text-axion-blue" />
                  {editingItem ? 'Editar Lançamento a Receber' : 'Lançar Conta a Receber'}
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-7 h-7 rounded-lg bg-axion-secondary hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Cliente *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Steve Rogers"
                    value={formData.cliente}
                    onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Empresa / Razão Social</label>
                  <input
                    type="text"
                    placeholder="Ex: Shield Corp"
                    value={formData.empresa}
                    onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase">Valor (R$) *</label>
                    <input
                      type="number"
                      required
                      placeholder="Ex: 45000"
                      value={formData.valor}
                      onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-xs text-slate-200 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase">Categoria</label>
                    <select
                      value={formData.categoria}
                      onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-2.5 text-xs text-slate-350 focus:outline-none cursor-pointer"
                    >
                      {REVENUE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase">Vencimento *</label>
                    <input
                      type="date"
                      required
                      value={formData.vencimento}
                      onChange={(e) => setFormData({ ...formData, vencimento: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-3 text-xs text-slate-200 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase">Status Inicial</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 px-2.5 text-xs text-slate-350 focus:outline-none cursor-pointer"
                    >
                      <option value="Pendente">Pendente</option>
                      <option value="Recebido">Recebido</option>
                      <option value="Vencido">Vencido</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-slate-850">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 bg-axion-card hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-450 rounded-xl cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-axion-blue to-axion-purple text-xs font-bold text-white rounded-xl cursor-pointer"
                  >
                    Salvar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
