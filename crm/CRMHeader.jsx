import { Plus, LayoutDashboard, Table, Kanban } from 'lucide-react';

export default function CRMHeader({ activeTab, setActiveTab, onOpenAddLead }) {
  const tabs = [
    { id: 'overview', name: 'Visão Geral', icon: LayoutDashboard },
    { id: 'table', name: 'Tabela de Leads', icon: Table },
    { id: 'kanban', name: 'Kanban Pipeline', icon: Kanban },
  ];

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-axion-card/30 select-none">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">CRM Vendas</h1>
        <p className="text-slate-400 text-sm mt-1">
          Gerencie leads, negociações e funis de vendas de forma unificada.
        </p>
      </div>

      {/* Tabs list & Action CTA */}
      <div className="flex items-center gap-3 self-start md:self-auto flex-wrap">
        <div className="flex p-1 bg-axion-secondary/80 border border-axion-card/65 rounded-xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-axion-blue text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.name}
              </button>
            );
          })}
        </div>

        <button
          onClick={onOpenAddLead}
          className="flex items-center gap-2 bg-gradient-to-r from-axion-blue to-axion-purple hover:opacity-90 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-lg shadow-axion-blue/10"
        >
          <Plus className="w-4 h-4" />
          Novo Lead
        </button>
      </div>
    </div>
  );
}
