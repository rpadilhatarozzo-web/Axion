import { useState } from 'react';
import { Search, Filter, Phone, Mail, User, ExternalLink } from 'lucide-react';
import { CRM_ORIGINS, CRM_STATUSES, CRM_RESPONSIBLES } from '../../data/crm';

export default function LeadTable({ leads, onSelectLead }) {
  const [search, setSearch] = useState('');
  const [filterSource, setFilterSource] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterResponsible, setFilterResponsible] = useState('All');

  // Filter logic
  const filteredLeads = leads.filter(lead => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.company.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase());

    const matchesSource = filterSource === 'All' || lead.source === filterSource;
    const matchesStatus = filterStatus === 'All' || lead.status === filterStatus;
    const matchesResponsible = filterResponsible === 'All' || lead.responsible === filterResponsible;

    return matchesSearch && matchesSource && matchesStatus && matchesResponsible;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Novo Lead':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Contato Feito':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      case 'Reunião Agendada':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'Proposta Enviada':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Negociação':
        return 'bg-pink-500/10 text-pink-400 border-pink-500/20';
      case 'Fechado':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-700/20';
    }
  };

  return (
    <div className="space-y-4 select-none">
      {/* Search and Filters Controls Header */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-axion-card/30 border border-axion-card/50 p-4 rounded-2xl shadow-sm">
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Pesquisar leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-axion-card/65 border border-axion-card/85 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-axion-blue focus:ring-1 focus:ring-axion-blue transition-all"
          />
        </div>

        {/* Source Filter */}
        <div className="flex items-center gap-2 bg-axion-card/65 border border-axion-card/85 px-3 py-1.5 rounded-xl">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="w-full bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer"
          >
            <option value="All" className="bg-axion-secondary text-slate-300">Todas as Origens</option>
            {CRM_ORIGINS.map(o => (
              <option key={o} value={o} className="bg-axion-secondary text-slate-300">{o}</option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2 bg-axion-card/65 border border-axion-card/85 px-3 py-1.5 rounded-xl">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer"
          >
            <option value="All" className="bg-axion-secondary text-slate-300">Todos os Status</option>
            {CRM_STATUSES.map(s => (
              <option key={s} value={s} className="bg-axion-secondary text-slate-300">{s}</option>
            ))}
          </select>
        </div>

        {/* Responsible Filter */}
        <div className="flex items-center gap-2 bg-axion-card/65 border border-axion-card/85 px-3 py-1.5 rounded-xl">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={filterResponsible}
            onChange={(e) => setFilterResponsible(e.target.value)}
            className="w-full bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer"
          >
            <option value="All" className="bg-axion-secondary text-slate-300">Responsável</option>
            {CRM_RESPONSIBLES.map(r => (
              <option key={r} value={r} className="bg-axion-secondary text-slate-300">{r}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table Element */}
      <div className="bg-axion-card/45 border border-axion-card/50 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-axion-secondary/80 border-b border-axion-card/30 text-slate-400 uppercase font-bold text-[10px] tracking-wider select-none">
                <th className="px-6 py-3.5">Nome / Empresa</th>
                <th className="px-6 py-3.5">Contato</th>
                <th className="px-6 py-3.5">Origem</th>
                <th className="px-6 py-3.5">Responsável</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Valor do Negócio</th>
                <th className="px-6 py-3.5 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-axion-card/25">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-slate-500 font-semibold">
                    Nenhum lead encontrado com os filtros atuais.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => onSelectLead(lead)}
                    className="hover:bg-axion-card/25 transition-colors cursor-pointer group"
                  >
                    {/* Name / Company */}
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-200 group-hover:text-white transition-colors">{lead.name}</div>
                      <div className="text-[10px] text-slate-500 font-medium mt-0.5">{lead.company}</div>
                    </td>

                    {/* Email / Phone */}
                    <td className="px-6 py-4 text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span className="truncate">{lead.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-1 text-[10px] text-slate-500">
                        <Phone className="w-3 h-3 text-slate-500 shrink-0" />
                        <span>{lead.phone}</span>
                      </div>
                    </td>

                    {/* Source tag */}
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded-full bg-axion-card border border-axion-card/85 text-[10px] text-slate-400 font-semibold select-none">
                        {lead.source}
                      </span>
                    </td>

                    {/* Owner responsible */}
                    <td className="px-6 py-4 text-slate-300 font-medium">
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-axion-purple" />
                        <span>{lead.responsible}</span>
                      </div>
                    </td>

                    {/* Stage status indicator */}
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold select-none ${getStatusStyle(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>

                    {/* Projected Deal Value */}
                    <td className="px-6 py-4 font-bold text-slate-200">
                      R$ {lead.value.toLocaleString('pt-BR')}
                    </td>

                    {/* Open action link */}
                    <td className="px-6 py-4 text-right">
                      <button className="p-1.5 rounded-lg bg-axion-card/50 hover:bg-axion-blue/20 hover:text-axion-blue text-slate-500 transition-colors cursor-pointer group-hover:scale-105">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
