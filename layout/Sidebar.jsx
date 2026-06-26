import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  Users,
  DollarSign,
  Folder,
  UserCheck,
  Package,
  Cpu,
  BarChart,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Sparkles,
  Globe,
  Contact,
  Building
} from 'lucide-react';
import CompanySwitcher from './CompanySwitcher';

const navItems = [
  { id: 'dashboard', name: 'Home', icon: Home },
  { id: 'crm', name: 'CRM', icon: Users },
  { id: 'pessoas', name: 'Pessoas', icon: Contact },
  { id: 'empresas', name: 'Empresas', icon: Building },
  { id: 'financeiro', name: 'Financeiro', icon: DollarSign },
  { id: 'projetos', name: 'Projetos', icon: Folder },
  { id: 'rh', name: 'RH', icon: UserCheck },
  { id: 'estoque', name: 'Estoque', icon: Package },
  { id: 'sistemaglobal', name: 'Sistema Global', icon: Globe },
  { id: 'ai', name: 'IA', icon: Cpu, isAi: true },
  { id: 'relatorios', name: 'Relatórios', icon: BarChart },
  { id: 'meuespaco', name: 'Meu Espaço', icon: FileText },
  { id: 'configuracoes', name: 'Configurações', icon: Settings },
];

export default function Sidebar({
  isExpanded,
  setIsExpanded,
  activePage,
  selectedCompany,
  setSelectedCompany,
  isMobileMenuOpen,
  setIsMobileMenuOpen
}) {
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleNavClick = (id) => {
    navigate('/' + id);
    setIsMobileMenuOpen(false); // Close mobile menu drawer if clicked
  };

  const sidebarContent = (collapsed) => (
    <div className="flex flex-col h-full bg-axion-secondary border-r border-slate-800/80 shadow-2xl">
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-850 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-axion-blue to-axion-purple flex items-center justify-center shadow-lg shadow-axion-purple/20">
            {Sparkles ? <Sparkles className="w-4 h-4 text-white" /> : <span className="w-4 h-4" />}
          </div>
          {!collapsed && (
            <span className="text-lg font-extrabold text-white tracking-wider uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
              Axion
            </span>
          )}
        </div>
        
        {/* Toggle Collapse Button (Desktop) */}
        <button
          onClick={toggleSidebar}
          className="hidden md:flex w-6 h-6 items-center justify-center rounded-lg bg-axion-card hover:bg-slate-700/80 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
        >
          {collapsed 
            ? (ChevronRight ? <ChevronRight className="w-3.5 h-3.5" /> : null) 
            : (ChevronLeft ? <ChevronLeft className="w-3.5 h-3.5" /> : null)}
        </button>

        {/* Close Button (Mobile Mobile Menu) */}
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="md:hidden flex w-8 h-8 items-center justify-center rounded-lg hover:bg-slate-850 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          {X ? <X className="w-5 h-5" /> : null}
        </button>
      </div>

      {/* Company Switcher */}
      <div className="py-4 shrink-0">
        <CompanySwitcher
          selectedCompany={selectedCompany}
          setSelectedCompany={setSelectedCompany}
          sidebarCollapsed={collapsed}
        />
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto px-2 space-y-1 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <div key={item.id} className="relative group/item">
              <button
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 relative text-left cursor-pointer group/btn ${
                  isActive
                    ? 'text-white'
                    : item.isAi
                    ? 'text-axion-cyan/80 hover:text-axion-cyan hover:bg-axion-cyan/5'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-axion-card/30'
                }`}
              >
                {/* Active Indicator Slide Animation */}
                {isActive && (
                  <motion.div
                    layoutId="activeNavBg"
                    className={`absolute inset-0 bg-gradient-to-r rounded-xl -z-10 shadow-lg ${
                      item.isAi
                        ? 'from-axion-cyan/15 to-axion-cyan/5 border border-axion-cyan/35'
                        : 'from-axion-blue/15 to-axion-purple/5 border border-axion-blue/35'
                    }`}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}

                <div className={`shrink-0 ${
                  isActive
                    ? item.isAi ? 'text-axion-cyan' : 'text-axion-blue'
                    : 'text-inherit'
                }`}>
                  {Icon ? (
                    <Icon className="w-5 h-5 group-hover/btn:scale-110 transition-transform duration-300" />
                  ) : (
                    <span className="w-5 h-5 shrink-0" />
                  )}
                </div>

                {!collapsed && (
                  <span className="text-sm font-semibold truncate flex-1">
                    {item.name}
                  </span>
                )}

                {/* IA Cyan Dot */}
                {!collapsed && item.isAi && (
                  <span className="w-1.5 h-1.5 rounded-full bg-axion-cyan animate-pulse shrink-0" />
                )}
              </button>

              {/* Hover Tooltip when collapsed */}
              {collapsed && (
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 bg-axion-card text-xs font-semibold rounded-lg border border-slate-700 text-slate-200 shadow-xl opacity-0 group-hover/item:opacity-100 scale-95 group-hover/item:scale-100 pointer-events-none transition-all duration-200 z-50 whitespace-nowrap">
                  {item.name}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop & Tablet Sidebar wrapper */}
      <aside
        className={`hidden md:block shrink-0 h-screen transition-all duration-300 ease-in-out ${
          isExpanded ? 'w-64' : 'w-[76px]'
        }`}
      >
        <div className="h-full fixed top-0 bottom-0 z-20">
          <div className={`h-full transition-all duration-300 ${isExpanded ? 'w-64' : 'w-[76px]'}`}>
            {sidebarContent(!isExpanded)}
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Backdrop */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="md:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm transition-opacity duration-300"
        />
      )}

      {/* Mobile Menu Drawer */}
      <aside
        className={`md:hidden fixed top-0 bottom-0 left-0 w-64 z-50 transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent(false)}
      </aside>
    </>
  );
}
