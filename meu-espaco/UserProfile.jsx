import React, { useState } from 'react';
import { User, Mail, Briefcase, Building, Layers, Edit2, Save, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function UserProfile({ profile = {}, onSave }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...profile });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError('O nome é obrigatório.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('E-mail inválido.');
      return;
    }

    onSave(formData);
    setIsEditing(false);
  };

  const getInitials = (name) => {
    if (!name) return 'EX';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="bg-axion-secondary border border-slate-850 rounded-2xl p-5 shadow-lg relative overflow-hidden text-left h-full flex flex-col justify-between">
      {/* Background Accent Gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-axion-blue to-axion-purple" />

      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-4 pt-2 flex-1 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-850 pb-2">
              <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Editar Perfil</h3>
              <button
                type="button"
                onClick={() => { setFormData({ ...profile }); setIsEditing(false); }}
                className="p-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-750 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Name */}
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Nome Completo</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">E-mail Corporativo</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700"
              />
            </div>

            {/* Cargo */}
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Cargo / Função</label>
              <input
                type="text"
                name="cargo"
                value={formData.cargo}
                onChange={handleChange}
                className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700"
              />
            </div>

            {/* Departamento & Empresa */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Setor</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Empresa</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 text-xs font-semibold rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-700"
                />
              </div>
            </div>

            {error && <p className="text-[9px] text-rose-455 font-bold">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-1.5 mt-4 bg-gradient-to-r from-axion-blue to-axion-purple hover:from-blue-600 hover:to-purple-600 text-xs font-bold text-white rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-axion-blue/10 transition-all cursor-pointer border-none"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Salvar Perfil</span>
          </button>
        </form>
      ) : (
        <div className="space-y-5 pt-2 h-full flex flex-col justify-between">
          <div className="space-y-4">
            {/* Header info with Avatar */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-axion-blue to-axion-purple flex items-center justify-center shadow-md relative shrink-0">
                <span className="font-black text-white text-lg tracking-wider select-none">
                  {getInitials(profile.name)}
                </span>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-axion-secondary rounded-full" title="Online" />
              </div>

              <div className="space-y-0.5 min-w-0">
                <h3 className="font-extrabold text-sm text-white truncate" title={profile.name}>
                  {profile.name}
                </h3>
                <span className="px-2 py-0.5 bg-axion-blue/10 border border-axion-blue/20 text-axion-blue font-extrabold text-[8px] rounded-md uppercase tracking-wider block w-fit">
                  {profile.company || 'Axion Holding'}
                </span>
              </div>
            </div>

            {/* Profile fields list */}
            <div className="space-y-2.5 pt-3 border-t border-slate-850/60 text-[11px] text-slate-400 font-medium">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-550 shrink-0" />
                <span className="truncate" title={profile.email}>{profile.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4 text-slate-550 shrink-0" />
                <span className="truncate" title={profile.cargo}>{profile.cargo}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-slate-550 shrink-0" />
                <span className="truncate" title={profile.department}>{profile.department}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(true)}
            className="w-full py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-750 text-xs font-bold text-slate-300 hover:text-white rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Editar Cadastro</span>
          </button>
        </div>
      )}
    </div>
  );
}
