import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, CheckCircle, Mail, User, Building, Phone, ArrowRight } from 'lucide-react';

export default function LeadForm() {
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    email: '',
    telefone: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.nome.trim()) tempErrors.nome = 'Nome é obrigatório';
    if (!formData.empresa.trim()) tempErrors.empresa = 'Empresa é obrigatória';
    if (!formData.email.trim() || !formData.email.includes('@')) tempErrors.email = 'E-mail corporativo inválido';
    if (!formData.telefone.trim()) tempErrors.telefone = 'Telefone é obrigatório';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Record simulated lead to console/localStorage if needed
      const savedLeads = JSON.parse(localStorage.getItem('axion_marketing_leads') || '[]');
      localStorage.setItem('axion_marketing_leads', JSON.stringify([...savedLeads, { ...formData, date: new Date().toISOString() }]));
    }, 1200);
  };

  const handleReset = () => {
    setFormData({ nome: '', empresa: '', email: '', telefone: '' });
    setErrors({});
    setIsSuccess(false);
  };

  return (
    <section className="py-20 bg-slate-900/35 border-t border-slate-900 select-none text-left" id="landing-lead-form">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-5 space-y-6">
          <span className="text-[10px] bg-slate-800 border border-slate-750 rounded-full px-2.5 py-1 text-slate-400 font-extrabold uppercase">
            Demonstração
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
            Pronto para ver o Axion em ação?
          </h2>
          <p className="text-xs sm:text-sm text-slate-450 leading-relaxed">
            Preencha os campos ao lado para agendar uma demonstração exclusiva de 15 minutos com um de nossos engenheiros de soluções. Descubra como centralizar filiais e reduzir custos operacionais.
          </p>

          <div className="space-y-4 pt-4 border-t border-slate-900 text-xs text-slate-400">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-axion-blue" />
              <span>Agendamento flexível de acordo com sua agenda</span>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-axion-cyan" />
              <span>Apresentação focada na IA e segurança multi-tenant</span>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <div className="bg-axion-card border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-axion-blue/5 to-transparent filter blur-md -z-10" />

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3 className="text-sm font-bold text-white mb-2">Preencha seus dados corporativos</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Nome */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Nome Completo *</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-650" />
                        <input
                          type="text"
                          name="nome"
                          value={formData.nome}
                          onChange={handleInputChange}
                          className={`w-full bg-axion-secondary border ${
                            errors.nome ? 'border-rose-500' : 'border-slate-850'
                          } focus:border-axion-blue focus:outline-none rounded-xl py-2 pl-10 pr-4 text-xs text-white`}
                          placeholder="Ex: Bruce Wayne"
                          id="lead-input-name"
                        />
                      </div>
                      {errors.nome && <span className="text-[10px] text-rose-450 mt-1 block font-semibold">{errors.nome}</span>}
                    </div>

                    {/* Empresa */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Nome da Empresa *</label>
                      <div className="relative">
                        <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-650" />
                        <input
                          type="text"
                          name="empresa"
                          value={formData.empresa}
                          onChange={handleInputChange}
                          className={`w-full bg-axion-secondary border ${
                            errors.empresa ? 'border-rose-500' : 'border-slate-850'
                          } focus:border-axion-blue focus:outline-none rounded-xl py-2 pl-10 pr-4 text-xs text-white`}
                          placeholder="Ex: Wayne Logística"
                          id="lead-input-company"
                        />
                      </div>
                      {errors.empresa && <span className="text-[10px] text-rose-450 mt-1 block font-semibold">{errors.empresa}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* E-mail */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase tracking-wider">E-mail Corporativo *</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-650" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full bg-axion-secondary border ${
                            errors.email ? 'border-rose-500' : 'border-slate-850'
                          } focus:border-axion-blue focus:outline-none rounded-xl py-2 pl-10 pr-4 text-xs text-white`}
                          placeholder="Ex: bruce@wayne.com"
                          id="lead-input-email"
                        />
                      </div>
                      {errors.email && <span className="text-[10px] text-rose-450 mt-1 block font-semibold">{errors.email}</span>}
                    </div>

                    {/* Telefone */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Telefone *</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-650" />
                        <input
                          type="text"
                          name="telefone"
                          value={formData.telefone}
                          onChange={handleInputChange}
                          className={`w-full bg-axion-secondary border ${
                            errors.telefone ? 'border-rose-500' : 'border-slate-850'
                          } focus:border-axion-blue focus:outline-none rounded-xl py-2 pl-10 pr-4 text-xs text-white`}
                          placeholder="Ex: (11) 99999-9999"
                          id="lead-input-phone"
                        />
                      </div>
                      {errors.telefone && <span className="text-[10px] text-rose-450 mt-1 block font-semibold">{errors.telefone}</span>}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-axion-blue to-axion-purple hover:opacity-90 active:scale-95 text-white font-extrabold text-xs py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-axion-blue/20"
                      id="lead-btn-submit"
                    >
                      {isSubmitting ? (
                        <span>Enviando dados...</span>
                      ) : (
                        <>
                          <span>Agendar Demonstração</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  className="py-8 text-center space-y-4"
                >
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-450 mx-auto">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-md font-black text-white">Demonstração Solicitada!</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-sm mx-auto">
                      Olá, **{formData.nome}**. Enviamos um link de agendamento de calendário para **{formData.email}**. Em breve nos falaremos!
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs text-slate-500 hover:text-slate-350 font-bold underline transition-colors cursor-pointer mt-4"
                  >
                    Enviar nova solicitação
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
