import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Save, Building, Mail, Phone, MapPin, FileText, User } from 'lucide-react';

export default function CompanyForm({
  isOpen,
  onClose,
  onSubmit,
  initialData = null
}) {
  const [formData, setFormData] = useState({
    razaoSocial: '',
    nomeFantasia: '',
    cnpj: '',
    email: '',
    telefone: '',
    endereco: '',
    responsavel: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({ ...initialData });
    } else {
      setFormData({
        razaoSocial: '',
        nomeFantasia: '',
        cnpj: '',
        email: '',
        telefone: '',
        endereco: '',
        responsavel: ''
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.razaoSocial.trim()) newErrors.razaoSocial = 'Razão Social é obrigatória';
    if (!formData.nomeFantasia.trim()) newErrors.nomeFantasia = 'Nome Fantasia é obrigatório';
    if (!formData.cnpj.trim()) newErrors.cnpj = 'CNPJ é obrigatório';
    
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
      />

      {/* Modal Dialog container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-xl bg-axion-card border border-slate-750 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between shrink-0 bg-slate-900/30">
          <h3 className="text-sm font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
            {Building ? <Building className="w-4.5 h-4.5 text-axion-blue" /> : null}
            {initialData ? 'Editar Cadastro de Empresa' : 'Novo Cadastro de Empresa'}
          </h3>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg bg-axion-secondary hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            {X ? <X className="w-3.5 h-3.5" /> : null}
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-4 text-left">
          
          {/* Nome Fantasia */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">
              Nome Fantasia *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                {Building ? <Building className="w-3.5 h-3.5" /> : null}
              </span>
              <input
                type="text"
                name="nomeFantasia"
                value={formData.nomeFantasia}
                onChange={handleChange}
                placeholder="Ex: Axion Holding"
                className={`w-full pl-9 pr-3.5 py-2.5 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-655 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-colors ${
                  errors.nomeFantasia ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
                }`}
              />
            </div>
            {errors.nomeFantasia && <p className="text-[10px] text-rose-400 font-bold">{errors.nomeFantasia}</p>}
          </div>

          {/* Razao Social */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">
              Razão Social *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                {FileText ? <FileText className="w-3.5 h-3.5" /> : null}
              </span>
              <input
                type="text"
                name="razaoSocial"
                value={formData.razaoSocial}
                onChange={handleChange}
                placeholder="Ex: Axion Holding & Ventures S/A"
                className={`w-full pl-9 pr-3.5 py-2.5 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-655 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-colors ${
                  errors.razaoSocial ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
                }`}
              />
            </div>
            {errors.razaoSocial && <p className="text-[10px] text-rose-400 font-bold">{errors.razaoSocial}</p>}
          </div>

          {/* CNPJ */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">
              CNPJ *
            </label>
            <input
              type="text"
              name="cnpj"
              value={formData.cnpj}
              onChange={handleChange}
              placeholder="Ex: 00.000.000/0001-00"
              className={`w-full px-3.5 py-2.5 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-655 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-colors ${
                errors.cnpj ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
              }`}
            />
            {errors.cnpj && <p className="text-[10px] text-rose-400 font-bold">{errors.cnpj}</p>}
          </div>

          {/* Email & Telefone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">
                E-mail Corporativo
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                  {Mail ? <Mail className="w-3.5 h-3.5" /> : null}
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Ex: contato@empresa.com"
                  className={`w-full pl-9 pr-3.5 py-2.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-655 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-colors ${
                    errors.email ? 'border-rose-500/50 focus:border-rose-500' : ''
                  }`}
                />
              </div>
              {errors.email && <p className="text-[10px] text-rose-400 font-bold">{errors.email}</p>}
            </div>

            {/* Telefone */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">
                Telefone Comercial
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                  {Phone ? <Phone className="w-3.5 h-3.5" /> : null}
                </span>
                <input
                  type="text"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  placeholder="Ex: (11) 3344-5566"
                  className="w-full pl-9 pr-3.5 py-2.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-655 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-colors"
                />
              </div>
            </div>

          </div>

          {/* Endereco */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">
              Endereço Completo
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                {MapPin ? <MapPin className="w-3.5 h-3.5" /> : null}
              </span>
              <input
                type="text"
                name="endereco"
                value={formData.endereco}
                onChange={handleChange}
                placeholder="Ex: Av. Paulista, 1200 - São Paulo, SP"
                className="w-full pl-9 pr-3.5 py-2.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-655 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-colors"
              />
            </div>
          </div>

          {/* Responsavel */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">
              Responsável Principal
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                {User ? <User className="w-3.5 h-3.5" /> : null}
              </span>
              <input
                type="text"
                name="responsavel"
                value={formData.responsavel}
                onChange={handleChange}
                placeholder="Ex: Roberto Silva"
                className="w-full pl-9 pr-3.5 py-2.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-655 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-colors"
              />
            </div>
          </div>

        </form>

        {/* Footer actions */}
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
            onClick={handleSave}
            className="px-4 py-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:from-blue-600 hover:to-purple-600 text-xs font-bold text-white rounded-xl flex items-center gap-2 shadow-lg shadow-axion-blue/20 transition-all cursor-pointer"
          >
            {Save ? <Save className="w-4 h-4" /> : null}
            <span>Salvar Empresa</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
