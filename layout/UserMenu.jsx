import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Settings, HelpCircle, LogOut, ChevronDown } from 'lucide-react';

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Meu Perfil', icon: User, path: '/perfil' },
    { label: 'Configurações', icon: Settings, path: '/configuracoes' },
    { label: 'Ajuda', icon: HelpCircle, path: '/ajuda' },
    { label: 'Sair', icon: LogOut, isDanger: true, action: 'logout' },
  ];

  const handleItemClick = (item) => {
    setIsOpen(false);
    if (item.action === 'logout') {
      localStorage.clear();
      sessionStorage.clear();
      navigate('/login');
    } else if (item.path) {
      navigate(item.path);
    }
  };

  return (
    <div className="relative">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full hover:bg-axion-secondary/80 border border-transparent hover:border-slate-800 transition-all cursor-pointer group"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-axion-blue to-axion-purple flex items-center justify-center font-extrabold text-white shadow shadow-black/25 shrink-0 text-sm">
          RP
        </div>
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors leading-none mb-0.5">
            Ryan Padilha
          </span>
          <span className="text-[10px] font-medium text-slate-400 leading-none">
            CEO
          </span>
        </div>
        {ChevronDown ? (
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-all shrink-0" />
        ) : (
          <span className="w-3.5 h-3.5 shrink-0" />
        )}
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop to close */}
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2 w-52 z-50 p-1.5 bg-axion-card border border-slate-700/80 rounded-2xl shadow-xl shadow-black/55"
            >
              {/* Header profile info */}
              <div className="px-3 py-2 border-b border-slate-850 flex flex-col mb-1.5">
                <span className="text-xs font-bold text-slate-100">Ryan Padilha</span>
                <span className="text-[10px] font-medium text-slate-400 truncate">ryan@axion.com</span>
              </div>

              {/* Menu items */}
              <div className="space-y-0.5">
                {menuItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => handleItemClick(item)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-all text-left text-xs font-semibold cursor-pointer ${
                        item.isDanger
                          ? 'text-rose-400 hover:bg-rose-500/10 hover:text-rose-300'
                          : 'text-slate-300 hover:bg-axion-secondary hover:text-slate-100'
                      }`}
                    >
                      {Icon ? (
                        <Icon className="w-4 h-4 shrink-0" />
                      ) : (
                        <span className="w-4 h-4 shrink-0" />
                      )}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
