import React from 'react';
import { motion } from 'framer-motion';
import { Tag, Barcode, Star, Archive, Trash2, Edit2, ShieldAlert, BadgeInfo } from 'lucide-react';

export default function ProductCard({
  product,
  onEdit,
  onDelete,
  onToggleFavorite,
  onToggleArchive
}) {
  const isOutOfStock = product.estoqueAtual === 0;
  const isBelowMin = product.estoqueAtual < product.estoqueMinimo && !isOutOfStock;
  
  // Visual markers
  const accentClass = 
    isOutOfStock ? 'bg-rose-500' :
    isBelowMin ? 'bg-orange-500' :
    'bg-emerald-500';

  const stockStateLabel = 
    isOutOfStock ? 'Sem Estoque' :
    isBelowMin ? 'Estoque Baixo' :
    'Estoque Normal';

  const stockBadgeColor =
    isOutOfStock ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' :
    isBelowMin ? 'bg-orange-500/10 border-orange-500/20 text-orange-400' :
    'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';

  const maxVal = product.estoqueMaximo || 10;
  const currentVal = product.estoqueAtual || 0;
  const progressPercent = Math.min(100, Math.round((currentVal / maxVal) * 100));

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(product.id);
  };

  const handleArchiveClick = (e) => {
    e.stopPropagation();
    onToggleArchive(product.id);
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    onEdit(product);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (window.confirm('Tem certeza que deseja excluir permanentemente este produto?')) {
      onDelete(product.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, borderColor: 'rgba(59, 130, 246, 0.3)' }}
      className="group bg-axion-secondary border border-slate-850 hover:border-slate-750 rounded-2xl p-5 space-y-4 shadow-md relative overflow-hidden transition-all duration-300 flex flex-col justify-between"
    >
      {/* Decorative Top Accent Bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${accentClass} ${isOutOfStock ? 'animate-pulse' : ''}`} />

      {/* Floating Action Overlay */}
      <div className="absolute right-4 top-4 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <button
          onClick={handleFavoriteClick}
          className={`p-1.5 rounded-lg border bg-slate-900/80 hover:bg-slate-800 hover:text-amber-400 transition-colors cursor-pointer ${
            product.favorito ? 'text-amber-400 border-amber-500/20' : 'text-slate-500 border-slate-850'
          }`}
          title="Favoritar"
        >
          <Star className={`w-3.5 h-3.5 ${product.favorito ? 'fill-current' : ''}`} />
        </button>
        <button
          onClick={handleArchiveClick}
          className={`p-1.5 rounded-lg border bg-slate-900/80 hover:bg-slate-800 hover:text-orange-400 transition-colors cursor-pointer ${
            product.arquivado ? 'text-orange-400 border-orange-500/20' : 'text-slate-500 border-slate-850'
          }`}
          title={product.arquivado ? 'Desarquivar' : 'Arquivar'}
        >
          <Archive className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={handleEditClick}
          className="p-1.5 rounded-lg border border-slate-850 bg-slate-900/80 hover:bg-slate-800 text-slate-500 hover:text-white transition-colors cursor-pointer"
          title="Editar"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={handleDeleteClick}
          className="p-1.5 rounded-lg border border-slate-850 bg-slate-900/80 hover:bg-slate-800 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
          title="Excluir"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Info Header */}
      <div className="space-y-1.5 pr-20">
        <div className="flex items-center gap-1.5">
          <span className="text-[8px] bg-slate-900 border border-slate-850 text-slate-500 font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
            {product.categoria}
          </span>
          {product.favorito && (
            <Star className="w-3 h-3 text-amber-400 fill-current shrink-0" />
          )}
        </div>
        <h4 className="font-bold text-xs text-slate-200 group-hover:text-white transition-colors truncate" title={product.name}>
          {product.name}
        </h4>
        <p className="text-[9px] text-slate-500 font-mono tracking-wider">{product.sku} | {product.marca}</p>
      </div>

      {/* Description text */}
      {product.descricao && (
        <p className="text-[10px] text-slate-450 line-clamp-2 leading-relaxed">
          {product.descricao}
        </p>
      )}

      {/* Prices Grid */}
      <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950/45 border border-slate-850/60 rounded-xl text-[10px]">
        <div>
          <span className="block text-[8px] font-bold text-slate-500 uppercase">Custo</span>
          <span className="font-bold text-slate-450">R$ {product.precoCusto.toLocaleString('pt-BR')}</span>
        </div>
        <div className="text-right">
          <span className="block text-[8px] font-bold text-slate-500 uppercase">Venda</span>
          <span className="font-extrabold text-emerald-400">R$ {product.precoVenda.toLocaleString('pt-BR')}</span>
        </div>
      </div>

      {/* Stock visual progress bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center text-[9px] font-bold">
          <span className="text-slate-500 uppercase">Estoque ({product.unidade}):</span>
          <span className={`font-mono ${
            isOutOfStock ? 'text-rose-400 font-extrabold' : isBelowMin ? 'text-orange-400 font-bold' : 'text-emerald-400'
          }`}>
            {currentVal} / {maxVal} ({stockStateLabel})
          </span>
        </div>
        
        <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden flex">
          <div
            className={`h-full transition-all duration-500 ${
              isOutOfStock ? 'bg-rose-500' : isBelowMin ? 'bg-orange-500' : 'bg-gradient-to-r from-emerald-500 to-teal-400'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Small min/max limits guides */}
        <div className="flex justify-between text-[8px] text-slate-600 font-bold uppercase tracking-wider pt-0.5">
          <span>Min: {product.estoqueMinimo}</span>
          <span>Max: {product.estoqueMaximo}</span>
        </div>
      </div>

      {/* Barcode & Status Footer */}
      <div className="flex items-center justify-between text-[9px] text-slate-500 border-t border-slate-850/60 pt-3 mt-1 select-none">
        <div className="flex items-center gap-1">
          <Barcode className="w-3.5 h-3.5 text-slate-600 shrink-0" />
          <span className="font-mono tracking-wide">{product.barcode || 'N/A'}</span>
        </div>

        <span className={`font-extrabold border px-2 py-0.5 rounded-md uppercase tracking-wider ${stockBadgeColor}`}>
          {stockStateLabel}
        </span>
      </div>
    </motion.div>
  );
}
