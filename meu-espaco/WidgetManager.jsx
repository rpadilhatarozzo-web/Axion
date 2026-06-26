import React from 'react';
import { Sliders, Eye, EyeOff, ArrowUp, ArrowDown, Settings, Save, Check } from 'lucide-react';

export default function WidgetManager({
  widgets = [],
  onUpdateWidgets,
  onSaveLayout
}) {
  const handleToggleVisibility = (id) => {
    const updated = widgets.map(w => w.id === id ? { ...w, visible: !w.visible } : w);
    onUpdateWidgets(updated);
  };

  const handleMoveUp = (index) => {
    if (index === 0) return;
    const updated = [...widgets];
    const temp = updated[index];
    updated[index] = updated[index - 1];
    updated[index - 1] = temp;
    onUpdateWidgets(updated);
  };

  const handleMoveDown = (index) => {
    if (index === widgets.length - 1) return;
    const updated = [...widgets];
    const temp = updated[index];
    updated[index] = updated[index + 1];
    updated[index + 1] = temp;
    onUpdateWidgets(updated);
  };

  return (
    <div className="bg-axion-secondary border border-slate-850 rounded-2xl p-5 shadow-lg space-y-4 text-left">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-850 pb-3 select-none">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-axion-blue animate-pulse" />
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Gerenciador de Widgets</h3>
        </div>

        <button
          onClick={onSaveLayout}
          className="px-2.5 py-1.5 bg-axion-blue hover:bg-blue-600 text-[10px] font-extrabold uppercase text-white rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors border-none"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Salvar Layout</span>
        </button>
      </div>

      <p className="text-[10px] text-slate-500 font-medium">
        Ative ou desative os blocos visuais da sua página inicial e ordene-os clicando nas setas. O layout atual será mantido.
      </p>

      {/* Widgets list control panels */}
      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
        {widgets.map((widget, index) => {
          return (
            <div
              key={widget.id}
              className="flex items-center justify-between p-3 bg-slate-950/45 border border-slate-850 rounded-xl hover:border-slate-750 transition-colors"
            >
              <div className="flex items-center gap-3">
                {/* Visibility Toggle checkbox */}
                <button
                  type="button"
                  onClick={() => handleToggleVisibility(widget.id)}
                  className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                    widget.visible
                      ? 'bg-axion-blue/10 border-axion-blue/20 text-axion-blue'
                      : 'bg-slate-900 border-slate-800 text-slate-600'
                  }`}
                  title={widget.visible ? 'Esconder Widget' : 'Exibir Widget'}
                >
                  {widget.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>

                <div className="text-left select-none">
                  <span className="font-bold text-xs text-slate-200 block">
                    {widget.name}
                  </span>
                  <span className="text-[8.5px] text-slate-550 block font-medium">
                    Posição: #{index + 1} | {widget.visible ? 'Visível' : 'Oculto'}
                  </span>
                </div>
              </div>

              {/* Order buttons */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleMoveUp(index)}
                  disabled={index === 0}
                  className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                    index === 0
                      ? 'bg-transparent border-transparent text-slate-700 cursor-not-allowed'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-750'
                  }`}
                  title="Mover para cima"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveDown(index)}
                  disabled={index === widgets.length - 1}
                  className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                    index === widgets.length - 1
                      ? 'bg-transparent border-transparent text-slate-700 cursor-not-allowed'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-750'
                  }`}
                  title="Mover para baixo"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
