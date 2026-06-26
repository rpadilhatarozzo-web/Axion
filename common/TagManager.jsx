import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit2, Check, Tag, X, Filter } from 'lucide-react';

const PRESET_COLORS = [
  { name: 'Azul', class: 'bg-blue-500/15 border-blue-500/30 text-blue-400', hex: '#3B82F6' },
  { name: 'Roxo', class: 'bg-purple-500/15 border-purple-500/30 text-purple-400', hex: '#8B5CF6' },
  { name: 'Ciano', class: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400', hex: '#06B6D4' },
  { name: 'Esmeralda', class: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400', hex: '#10B981' },
  { name: 'Rosa', class: 'bg-rose-500/15 border-rose-500/30 text-rose-400', hex: '#F43F5E' },
  { name: 'Ambar', class: 'bg-amber-500/15 border-amber-500/30 text-amber-400', hex: '#F59E0B' },
];

const INITIAL_TAGS = [
  { id: 1, name: 'Crítico', color: PRESET_COLORS[4] }, // Rosa
  { id: 2, name: 'Urgente', color: PRESET_COLORS[5] }, // Ambar
  { id: 3, name: 'SaaS Dev', color: PRESET_COLORS[2] }, // Ciano
  { id: 4, name: 'Financeiro', color: PRESET_COLORS[1] }, // Roxo
  { id: 5, name: 'Parceiro', color: PRESET_COLORS[0] }, // Azul
];

const MOCK_ITEMS = [
  { id: 1, title: 'Revisão Contrato Stripe', desc: 'Atualizar taxas de processamento para Q3.', tagIds: [1, 4] },
  { id: 2, title: 'Hospedagem EC2 AWS', desc: 'Ajustar nodes conforme orçamento.', tagIds: [2, 3] },
  { id: 3, title: 'Cadastro de Leads CRM', desc: 'Importar novos leads do parceiro Tech Solutions.', tagIds: [5] },
  { id: 4, title: 'Onboarding Felipe Almeida', desc: 'Completar checklist inicial de RH.', tagIds: [3] },
  { id: 5, title: 'Fatura Provedor Backup', desc: 'Efetuar pagamento da fatura vencida.', tagIds: [4] }
];

export default function TagManager() {
  const [tags, setTags] = useState(INITIAL_TAGS);
  const [items] = useState(MOCK_ITEMS);
  const [selectedTagFilters, setSelectedTagFilters] = useState([]);
  
  // CRUD Form states
  const [isEditing, setIsEditing] = useState(false);
  const [editTagId, setEditTagId] = useState(null);
  const [tagName, setTagName] = useState('');
  const [tagColor, setTagColor] = useState(PRESET_COLORS[0]);

  const handleAddOrEditTag = (e) => {
    e.preventDefault();
    if (!tagName.trim()) return;

    if (isEditing) {
      // Edit
      setTags((prev) =>
        prev.map((t) => (t.id === editTagId ? { ...t, name: tagName, color: tagColor } : t))
      );
      setIsEditing(false);
      setEditTagId(null);
    } else {
      // Add
      const newTag = {
        id: Date.now(),
        name: tagName,
        color: tagColor
      };
      setTags((prev) => [...prev, newTag]);
    }
    setTagName('');
    setTagColor(PRESET_COLORS[0]);
  };

  const handleEditClick = (tag) => {
    setIsEditing(true);
    setEditTagId(tag.id);
    setTagName(tag.name);
    setTagColor(tag.color);
  };

  const handleDeleteTag = (id) => {
    setTags((prev) => prev.filter((t) => t.id !== id));
    // Clear filters containing deleted tag
    setSelectedTagFilters((prev) => prev.filter((fid) => fid !== id));
  };

  const toggleFilter = (tagId) => {
    setSelectedTagFilters((prev) =>
      prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]
    );
  };

  const clearFilters = () => {
    setSelectedTagFilters([]);
  };

  // Filter mock items based on selected tags
  const filteredItems = items.filter((item) => {
    if (selectedTagFilters.length === 0) return true;
    return item.tagIds.some((id) => selectedTagFilters.includes(id));
  });

  return (
    <div className="p-6 bg-axion-secondary border border-slate-800/80 rounded-2xl shadow-xl w-full grid grid-cols-1 md:grid-cols-5 gap-6">
      
      {/* Tag editor / CRUD controls column (Left 2 cols) */}
      <div className="md:col-span-2 space-y-5 border-r border-slate-800/80 pr-0 md:pr-6">
        <div>
          <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
            {Tag ? <Tag className="w-4.5 h-4.5 text-axion-purple" /> : null}
            Gerenciador de Tags
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5">Crie e edite marcadores visuais do sistema</p>
        </div>

        {/* Form add/edit tag */}
        <form onSubmit={handleAddOrEditTag} className="space-y-3.5 bg-axion-card/30 border border-slate-850 p-4 rounded-xl">
          <div className="flex flex-col gap-1.5">
            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Nome do Marcador</label>
            <input
              type="text"
              placeholder="Ex: SaaS Premium, Financeiro..."
              value={tagName}
              onChange={(e) => setTagName(e.target.value)}
              className="bg-axion-secondary/80 border border-slate-850 rounded-xl px-3 py-2 text-xs font-semibold text-slate-100 placeholder-slate-650 focus:border-axion-blue/50 focus:outline-none w-full"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Selecione a Cor</label>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_COLORS.map((color) => (
                <button
                  type="button"
                  key={color.name}
                  onClick={() => setTagColor(color)}
                  className={`w-6 h-6 rounded-lg border transition-all cursor-pointer flex items-center justify-center`}
                  style={{ backgroundColor: color.hex + '20', borderColor: tagColor.name === color.name ? color.hex : color.hex + '40' }}
                  title={color.name}
                >
                  {tagColor.name === color.name && Check && (
                    <Check className="w-3.5 h-3.5" style={{ color: color.hex }} />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2">
            <button
              type="submit"
              disabled={!tagName.trim()}
              className="flex-1 px-3 py-2 bg-axion-blue hover:bg-blue-600 disabled:opacity-40 disabled:hover:bg-axion-blue text-[10px] font-extrabold text-white rounded-xl shadow-md transition-colors cursor-pointer text-center uppercase tracking-wider flex items-center justify-center gap-1"
            >
              {Plus ? <Plus className="w-3.5 h-3.5" /> : null}
              {isEditing ? 'Salvar Edição' : 'Adicionar Tag'}
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setEditTagId(null);
                  setTagName('');
                  setTagColor(PRESET_COLORS[0]);
                }}
                className="p-2 bg-axion-card hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white rounded-xl transition-all cursor-pointer"
              >
                {X ? <X className="w-3.5 h-3.5" /> : null}
              </button>
            )}
          </div>
        </form>

        {/* Existing tags badge checklist */}
        <div className="space-y-2">
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Tags Existentes</span>
          <div className="flex flex-col gap-1.5 max-h-[160px] overflow-y-auto pr-1 scrollbar">
            {tags.map((tag) => (
              <div
                key={tag.id}
                className="flex items-center justify-between p-2 rounded-xl bg-axion-card/50 border border-slate-850"
              >
                <div className={`px-2 py-0.5 rounded text-[10px] font-bold border ${tag.color.class}`}>
                  {tag.name}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleEditClick(tag)}
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    title="Editar Tag"
                  >
                    {Edit2 ? <Edit2 className="w-3 h-3" /> : null}
                  </button>
                  <button
                    onClick={() => handleDeleteTag(tag.id)}
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                    title="Excluir Tag"
                  >
                    {Trash2 ? <Trash2 className="w-3 h-3" /> : null}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter items by tags column (Right 3 cols) */}
      <div className="md:col-span-3 space-y-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
              {Filter ? <Filter className="w-4.5 h-4.5 text-axion-blue" /> : null}
              Filtrar Registros por Tag
            </h3>
            {selectedTagFilters.length > 0 && (
              <button
                onClick={clearFilters}
                className="text-[9px] font-bold text-axion-blue hover:underline cursor-pointer uppercase tracking-wider"
              >
                Limpar filtros
              </button>
            )}
          </div>
          <p className="text-[10px] text-slate-500">Clique nas tags abaixo para filtrar a lista de atividades pendentes</p>
        </div>

        {/* Filter tags list */}
        <div className="flex flex-wrap gap-1.5 py-1">
          {tags.map((tag) => {
            const isSelected = selectedTagFilters.includes(tag.id);
            return (
              <button
                key={`filter-${tag.id}`}
                onClick={() => toggleFilter(tag.id)}
                className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-all cursor-pointer ${
                  isSelected
                    ? tag.color.class + ' ring-1 ring-offset-1 ring-offset-axion-secondary ring-white/10'
                    : 'bg-axion-card/30 border-transparent text-slate-550 hover:bg-slate-800 hover:text-slate-300'
                }`}
              >
                {tag.name}
              </button>
            );
          })}
        </div>

        {/* Filtered items list */}
        <div className="flex-1 overflow-y-auto max-h-[220px] p-2 space-y-2 border border-slate-850 bg-axion-bg/25 rounded-xl scrollbar">
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center text-slate-600 text-[10px] font-bold uppercase tracking-wider">
              Nenhum item com estas tags
            </div>
          ) : (
            <AnimatePresence>
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-3 rounded-xl bg-axion-card/50 border border-slate-850 hover:border-slate-800 transition-all flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-slate-200">{item.title}</span>
                    
                    {/* Render tags attached to this item */}
                    <div className="flex flex-wrap gap-1">
                      {item.tagIds.map((tid) => {
                        const tagObj = tags.find((t) => t.id === tid);
                        if (!tagObj) return null;
                        return (
                          <span key={tid} className={`px-1.5 py-0.1 rounded text-[8px] font-extrabold border ${tagObj.color.class}`}>
                            {tagObj.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal">{item.desc}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
