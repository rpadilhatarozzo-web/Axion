import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, DollarSign, Target, User, Calendar, Edit2 } from 'lucide-react';
import { CRM_RESPONSIBLES } from '../../data/crm';

export default function DealForm({
  isOpen,
  onClose,
  onSubmit,
  initialData = null
}) {
  const [formData, setFormData] = useState({
    interest: '',
    value: '',
    probability: 50,
    responsible: 'Ryan Henrique',
    expectedDate: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        interest: initialData.interest || '',
        value: initialData.value || '',
        probability: initialData.probability !== undefined ? initialData.probability : 50,
        responsible: initialData.responsible || 'Ryan Henrique',
        expectedDate: initialData.expectedDate || ''
      });
    } else {
      setFormData({
        interest: '',
        value: '',
        probability: 50,
        responsible: 'Ryan Henrique',
        expectedDate: ''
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
    if (!formData.interest.trim()) newErrors.interest = 'Nome da Oportunidade é obrigatório';
    if (!formData.value) newErrors.value = 'Valor estimado é obrigatório';
    else if (Number(formData.value) <= 0) newErrors.value = 'Valor deve ser positivo';
    
    const prob = Number(formData.probability);
    if (isNaN(prob) || prob < 0 || prob > 100) {
      newErrors.probability = 'A probabilidade deve ser entre 0 e 100%';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...formData,
      value: Number(formData.value),
      probability: Number(formData.probability)
    });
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

      {/* Dialog box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-md bg-axion-card border border-slate-750 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between shrink-0 bg-slate-900/30">
          <h3 className="text-sm font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
            {Edit2 ? <Edit2 className="w-4 h-4 text-axion-blue" /> : null}
            {initialData && initialData.id ? 'Ajustar Oportunidade' : 'Registrar Oportunidade'}
          </h3>
          
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg bg-axion-secondary hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            {X ? <X className="w-3.5 h-3.5" /> : null}
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-left">
          
          {/* Nome da Oportunidade */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">
              Nome da Oportunidade (Interesse) *
            </label>
            <input
              type="text"
              name="interest"
              value={formData.interest}
              onChange={handleChange}
              placeholder="Ex: Assinatura Anual SaaS Stark"
              className={`w-full px-3.5 py-2.5 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-655 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-colors ${
                errors.interest ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
              }`}
            />
            {errors.interest && <p className="text-[10px] text-rose-400 font-bold">{errors.interest}</p>}
          </div>

          {/* Valor */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">
              Valor Projetado (R$) *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                {DollarSign ? <DollarSign className="w-3.5 h-3.5" /> : null}
              </span>
              <input
                type="number"
                name="value"
                value={formData.value}
                onChange={handleChange}
                placeholder="Ex: 85000"
                className={`w-full pl-9 pr-3.5 py-2.5 bg-slate-900 border text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-655 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-colors ${
                  errors.value ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800'
                }`}
              />
            </div>
            {errors.value && <p className="text-[10px] text-rose-400 font-bold">{errors.value}</p>}
          </div>

          {/* Probabilidade */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-405 uppercase tracking-wider">
              <span>Probabilidade de Fechamento (%)</span>
              <span className="text-axion-blue font-extrabold">{formData.probability}%</span>
            </div>
            
            <div className="flex items-center gap-3 bg-slate-900 p-2 border border-slate-800 rounded-xl">
              {Target ? <Target className="w-4 h-4 text-slate-500 shrink-0" /> : null}
              <input
                type="range"
                name="probability"
                min="0"
                max="100"
                step="5"
                value={formData.probability}
                onChange={handleChange}
                className="w-full accent-axion-blue h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
            {errors.probability && <p className="text-[10px] text-rose-400 font-bold">{errors.probability}</p>}
          </div>

          {/* Responsável */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">
              Responsável Comercial
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                {User ? <User className="w-3.5 h-3.5" /> : null}
              </span>
              <select
                name="responsible"
                value={formData.responsible}
                onChange={handleChange}
                className="w-full pl-9 pr-3.5 py-2.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-colors cursor-pointer appearance-none"
              >
                {CRM_RESPONSIBLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Data prevista */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-405 uppercase tracking-wider">
              Previsão de Fechamento
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                {Calendar ? <Calendar className="w-3.5 h-3.5" /> : null}
              </span>
              <input
                type="date"
                name="expectedDate"
                value={formData.expectedDate}
                onChange={handleChange}
                className="w-full pl-9 pr-3.5 py-2.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition-colors"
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
            {Save ? <Save className="w-4 h-4" /> : null}
            <span>Salvar Negócio</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
