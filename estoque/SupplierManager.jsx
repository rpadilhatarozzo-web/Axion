import React, { useState, useEffect } from 'react';
import { Truck, Search, Plus, Trash2, Edit2, X, Save, Link2, Mail, Phone, Building } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SupplierManager({
  suppliers = [],
  categories = [],
  onAddSupplier,
  onEditSupplier,
  onDeleteSupplier
}) {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);

  // Form states
  const [linkType, setLinkType] = useState('manual'); // 'manual' | 'hub_people' | 'hub_company'
  const [linkedId, setLinkedId] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  // Hub contacts lists read from localStorage or fallbacks
  const [hubPeople, setHubPeople] = useState([]);
  const [hubCompanies, setHubCompanies] = useState([]);

  useEffect(() => {
    // Read from localStorage if available
    try {
      const savedPeople = localStorage.getItem('axion_people');
      const savedCompanies = localStorage.getItem('axion_companies');
      if (savedPeople) setHubPeople(JSON.parse(savedPeople));
      if (savedCompanies) setHubCompanies(JSON.parse(savedCompanies));
    } catch (e) {
      console.error("Erro ao carregar dados do Hub de Relacionamentos:", e);
    }
  }, [isModalOpen]);

  const handleOpenAdd = () => {
    setEditingSupplier(null);
    setLinkType('manual');
    setLinkedId('');
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setCategory(categories[0] || '');
    setError('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (supplier) => {
    setEditingSupplier(supplier);
    setLinkType('manual');
    setLinkedId('');
    setName(supplier.name);
    setCompany(supplier.company);
    setEmail(supplier.email);
    setPhone(supplier.phone);
    setCategory(supplier.category || (categories[0] || ''));
    setError('');
    setIsModalOpen(true);
  };

  const handleLinkSelect = (id) => {
    setLinkedId(id);
    if (linkType === 'hub_people') {
      const person = hubPeople.find(p => p.id === id);
      if (person) {
        setName(person.nome);
        setEmail(person.email);
        setPhone(person.telefone);
        // Find company if any
        if (person.empresaId) {
          const comp = hubCompanies.find(c => c.id === person.empresaId);
          if (comp) setCompany(comp.nomeFantasia || comp.razaoSocial);
        } else {
          setCompany('');
        }
      }
    } else if (linkType === 'hub_company') {
      const comp = hubCompanies.find(c => c.id === id);
      if (comp) {
        setName(comp.responsavel || '');
        setCompany(comp.nomeFantasia || comp.razaoSocial);
        setEmail(comp.email || '');
        setPhone(comp.telefone || '');
      }
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('O nome do contato é obrigatório.');
      return;
    }
    if (!company.trim()) {
      setError('A empresa fornecedora é obrigatória.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('E-mail inválido.');
      return;
    }

    const payload = {
      name: name.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone.trim(),
      category: category
    };

    if (editingSupplier) {
      onEditSupplier({ ...editingSupplier, ...payload });
    } else {
      onAddSupplier({
        id: Date.now(),
        ...payload
      });
    }

    setIsModalOpen(false);
  };

  const filteredSuppliers = suppliers.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.company.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Search and control bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/40 border border-slate-850 p-4 rounded-2xl">
        <div className="relative flex-1 min-w-[200px] md:flex-initial text-left">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar fornecedores..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 focus:border-axion-blue text-xs rounded-xl pl-9 pr-3 py-2 text-slate-200 outline-none transition-colors"
          />
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:from-blue-600 hover:to-purple-600 text-xs font-bold text-white rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-axion-blue/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Cadastrar Fornecedor</span>
        </button>
      </div>

      {/* Grid List of Suppliers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSuppliers.map((supplier) => (
          <motion.div
            key={supplier.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="group bg-axion-secondary border border-slate-850 hover:border-slate-750 rounded-2xl p-5 shadow-md relative overflow-hidden transition-all duration-300 flex flex-col justify-between"
          >
            {/* Header Accent Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-axion-blue to-indigo-500" />

            {/* Actions overlay */}
            <div className="absolute right-4 top-4 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
              <button
                onClick={() => handleOpenEdit(supplier)}
                className="p-1.5 rounded-lg border border-slate-850 bg-slate-900/80 hover:bg-slate-800 text-slate-500 hover:text-white transition-colors cursor-pointer"
                title="Editar"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  if (window.confirm(`Excluir permanentemente o fornecedor "${supplier.company}"?`)) {
                    onDeleteSupplier(supplier.id);
                  }
                }}
                className="p-1.5 rounded-lg border border-slate-850 bg-slate-900/80 hover:bg-slate-800 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                title="Excluir"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-4 text-left">
              {/* Title Info */}
              <div className="space-y-1 pr-16">
                <span className="text-[8px] bg-slate-900 border border-slate-850 text-slate-500 font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
                  {supplier.category || 'Geral'}
                </span>
                <h4 className="font-extrabold text-xs text-slate-200 group-hover:text-white transition-colors truncate">
                  {supplier.company}
                </h4>
                <p className="text-[10px] text-slate-500 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-slate-600" />
                  Contato: {supplier.name}
                </p>
              </div>

              {/* Contacts info box */}
              <div className="space-y-2 pt-3 border-t border-slate-850/60 text-[10px] text-slate-400">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-550 shrink-0" />
                  <span className="truncate">{supplier.email}</span>
                </div>
                {supplier.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-550 shrink-0" />
                    <span>{supplier.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {filteredSuppliers.length === 0 && (
          <div className="col-span-full py-12 text-center text-[10px] text-slate-650 font-bold uppercase tracking-wider bg-axion-secondary border border-slate-850 rounded-2xl">
            Nenhum fornecedor cadastrado nesta visualização.
          </div>
        )}
      </div>

      {/* CRUD Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Modal content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-md bg-axion-card border border-slate-750 rounded-2xl shadow-2xl overflow-hidden z-10 text-left flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/30">
                <h3 className="text-xs font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
                  <Truck className="w-4 h-4 text-axion-blue" />
                  {editingSupplier ? 'Editar Fornecedor' : 'Cadastrar Fornecedor'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-7 h-7 rounded-lg bg-axion-secondary hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSave} className="p-6 space-y-4 overflow-y-auto flex-1">
                {/* Link Option (Only on create) */}
                {!editingSupplier && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Link2 className="w-3.5 h-3.5 text-axion-blue" />
                      Origem do Cadastro
                    </label>
                    <div className="grid grid-cols-3 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-850 text-[9px] font-bold uppercase text-center">
                      <button
                        type="button"
                        onClick={() => { setLinkType('manual'); setLinkedId(''); }}
                        className={`py-1.5 rounded-lg cursor-pointer transition-all ${linkType === 'manual' ? 'bg-slate-900 text-white border border-slate-800' : 'text-slate-500 hover:text-slate-300 border border-transparent'}`}
                      >
                        Manual
                      </button>
                      <button
                        type="button"
                        onClick={() => { setLinkType('hub_people'); setLinkedId(''); }}
                        className={`py-1.5 rounded-lg cursor-pointer transition-all ${linkType === 'hub_people' ? 'bg-slate-900 text-white border border-slate-800' : 'text-slate-500 hover:text-slate-300 border border-transparent'}`}
                      >
                        Pessoa do Hub
                      </button>
                      <button
                        type="button"
                        onClick={() => { setLinkType('hub_company'); setLinkedId(''); }}
                        className={`py-1.5 rounded-lg cursor-pointer transition-all ${linkType === 'hub_company' ? 'bg-slate-900 text-white border border-slate-800' : 'text-slate-500 hover:text-slate-300 border border-transparent'}`}
                      >
                        Empresa do Hub
                      </button>
                    </div>
                  </div>
                )}

                {/* Hub Selection dropdowns */}
                {linkType === 'hub_people' && !editingSupplier && (
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Selecionar Contato (Pessoa)
                    </label>
                    <select
                      value={linkedId}
                      onChange={(e) => handleLinkSelect(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-850 text-xs font-semibold rounded-xl text-slate-100 cursor-pointer"
                    >
                      <option value="">Selecione o contato</option>
                      {hubPeople.map(p => (
                        <option key={p.id} value={p.id}>{p.nome} ({p.roles.join(', ')})</option>
                      ))}
                    </select>
                  </div>
                )}

                {linkType === 'hub_company' && !editingSupplier && (
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Selecionar Empresa
                    </label>
                    <select
                      value={linkedId}
                      onChange={(e) => handleLinkSelect(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-850 text-xs font-semibold rounded-xl text-slate-100 cursor-pointer"
                    >
                      <option value="">Selecione a empresa</option>
                      {hubCompanies.map(c => (
                        <option key={c.id} value={c.id}>{c.nomeFantasia || c.razaoSocial}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Company Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Empresa Fornecedora *
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Ex: Stark Corp"
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors"
                  />
                </div>

                {/* Contact Person Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Nome do Contato Principal *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Tony Stark"
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-slate-550" />
                    E-mail Comercial *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ex: comercial@stark.com"
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-slate-550" />
                    Telefone
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ex: (11) 98765-4321"
                    className="w-full px-3.5 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700 transition-colors"
                  />
                </div>

                {/* Category dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Categoria de Fornecimento
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 transition-colors cursor-pointer"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {error && <p className="text-[10px] text-rose-450 font-bold">{error}</p>}
              </form>

              {/* Footer */}
              <div className="px-5 py-4 border-t border-slate-800 flex items-center justify-end gap-3 bg-slate-900/30 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-axion-card hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-4 py-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:from-blue-600 hover:to-purple-600 text-xs font-bold text-white rounded-xl flex items-center gap-2 shadow-lg shadow-axion-blue/20 transition-all cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Salvar Fornecedor</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
