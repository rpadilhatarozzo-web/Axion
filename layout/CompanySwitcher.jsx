import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronsUpDown, Check, Building2 } from 'lucide-react';

const companiesList = [
  { id: 'axion-holding', name: 'Axion Holding', avatarColor: 'from-blue-600 to-indigo-700' },
  { id: 'axion-tecnologia', name: 'Axion Tecnologia', avatarColor: 'from-cyan-500 to-blue-600' },
  { id: 'axion-consultoria', name: 'Axion Consultoria', avatarColor: 'from-purple-500 to-pink-600' },
];

export default function CompanySwitcher({ selectedCompany, setSelectedCompany, sidebarCollapsed }) {
  const [isOpen, setIsOpen] = useState(false);
  const activeCompany = companiesList.find((c) => c.id === selectedCompany) || companiesList[0];

  const handleSelect = (id) => {
    setSelectedCompany(id);
    setIsOpen(false);
  };

  return (
    <div className="relative z-50 w-full px-2 py-1">
      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center gap-3 p-2 rounded-xl bg-axion-secondary/80 border border-axion-card hover:border-axion-blue/50 hover:bg-axion-card/50 transition-all duration-300 text-left cursor-pointer group"
      >
        <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${activeCompany.avatarColor} flex items-center justify-center text-white font-bold shadow-md shadow-black/30 shrink-0`}>
          {activeCompany.name[6]}
        </div>
        
        {!sidebarCollapsed && (
          <div className="flex-1 min-w-0 flex items-center justify-between">
            <div className="flex flex-col min-w-0 pr-1">
              <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase truncate leading-none mb-1">
                Grupo Axion
              </span>
              <span className="text-sm font-semibold text-slate-200 truncate leading-none">
                {activeCompany.name}
              </span>
            </div>
            {ChevronsUpDown ? (
              <ChevronsUpDown className="w-4 h-4 text-slate-400 group-hover:text-axion-blue transition-colors shrink-0" />
            ) : (
              <span className="w-4 h-4 shrink-0" />
            )}
          </div>
        )}
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Click backdrop to close */}
            <div className="fixed inset-0 z-30" onClick={() => setIsOpen(false)} />
            
            <motion.div
              initial={{ opacity: 0, y: 5, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 5, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute left-2 right-2 mt-2 z-40 p-1.5 bg-axion-card border border-slate-700/80 rounded-2xl shadow-xl shadow-black/55"
            >
              <div className="px-3 py-1.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase border-b border-slate-800">
                Selecionar Empresa
              </div>
              <div className="mt-1 space-y-1">
                {companiesList.map((company) => (
                  <button
                    key={company.id}
                    onClick={() => handleSelect(company.id)}
                    className={`w-full flex items-center gap-3 p-2 rounded-xl transition-all text-left cursor-pointer hover:bg-axion-secondary/80 ${
                      selectedCompany === company.id ? 'bg-axion-secondary' : ''
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-md bg-gradient-to-br ${company.avatarColor} flex items-center justify-center text-white font-bold shrink-0 text-xs`}>
                      {company.name[6]}
                    </div>
                    <div className="flex-1 min-w-0 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-200 truncate">
                        {company.name}
                      </span>
                      {selectedCompany === company.id && Check && (
                        <Check className="w-4 h-4 text-axion-blue shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
