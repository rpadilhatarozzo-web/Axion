import { Bell, Search, Cpu, Sparkles, Moon, Sun, Menu } from 'lucide-react';
import UserMenu from './UserMenu';

export default function Header({
  isSearchOpen,
  setIsSearchOpen,
  isNotificationsOpen,
  setIsNotificationsOpen,
  isAiOpen,
  setIsAiOpen,
  setIsMobileMenuOpen
}) {
  return (
    <header className="h-16 border-b border-slate-800/80 bg-axion-secondary/95 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-10 shrink-0">
      {/* Left side: Hamburger (mobile) & Search Trigger */}
      <div className="flex items-center gap-4 flex-1">
        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="md:hidden flex w-9 h-9 items-center justify-center rounded-xl bg-axion-card hover:bg-slate-700/80 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          {Menu ? <Menu className="w-5 h-5" /> : null}
        </button>

        {/* Global Search trigger bar */}
        <button
          onClick={() => setIsSearchOpen(true)}
          className="flex items-center gap-3 px-3 py-2 w-full max-w-sm rounded-xl bg-axion-bg/60 hover:bg-axion-bg border border-slate-800 hover:border-slate-700/80 text-slate-400 hover:text-slate-300 transition-all text-left cursor-pointer group"
        >
          {Search ? <Search className="w-4 h-4 text-slate-400 group-hover:text-axion-blue transition-colors shrink-0" /> : null}
          <span className="text-xs font-medium flex-1">Pesquisar em tudo...</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-axion-card border border-slate-800 text-[10px] font-bold text-slate-500 shadow-sm shrink-0">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Right side Actions */}
      <div className="flex items-center gap-3">
        {/* AI Assistant Drawer Trigger */}
        <button
          onClick={() => setIsAiOpen((prev) => !prev)}
          className={`flex w-9 h-9 items-center justify-center rounded-xl border transition-all cursor-pointer relative group ${
            isAiOpen
              ? 'bg-axion-cyan/10 border-axion-cyan text-axion-cyan shadow-md shadow-axion-cyan/5'
              : 'bg-axion-card hover:bg-slate-700/80 border-slate-800 text-slate-400 hover:text-white'
          }`}
          title="Assistente de Inteligência Artificial"
        >
          {Cpu ? <Cpu className="w-4.5 h-4.5 group-hover:rotate-12 transition-transform duration-300" /> : null}
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-axion-cyan animate-pulse" />
        </button>

        {/* Notifications Drawer Trigger */}
        <button
          onClick={() => setIsNotificationsOpen((prev) => !prev)}
          className={`flex w-9 h-9 items-center justify-center rounded-xl border transition-all cursor-pointer relative group ${
            isNotificationsOpen
              ? 'bg-axion-blue/10 border-axion-blue text-axion-blue shadow-md shadow-axion-blue/5'
              : 'bg-axion-card hover:bg-slate-700/80 border-slate-800 text-slate-400 hover:text-white'
          }`}
          title="Notificações"
        >
          {Bell ? <Bell className="w-4.5 h-4.5 group-hover:animate-bounce" /> : null}
          <span className="absolute -top-1 -right-1 min-w-4 h-4 rounded-full bg-axion-blue text-[9px] font-bold text-white flex items-center justify-center px-1 border border-axion-secondary shadow-sm">
            3
          </span>
        </button>

        {/* Decorative Theme Toggle */}
        <button className="flex w-9 h-9 items-center justify-center rounded-xl bg-axion-card hover:bg-slate-700/80 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer group">
          {Moon ? <Moon className="w-4.5 h-4.5 group-hover:-rotate-12 transition-transform duration-300" /> : null}
        </button>

        {/* Separator line */}
        <div className="h-6 w-px bg-slate-850 shrink-0 mx-1" />

        {/* Profile User Dropdown */}
        <UserMenu />
      </div>
    </header>
  );
}
