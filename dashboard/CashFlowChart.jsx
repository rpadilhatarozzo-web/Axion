import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Landmark } from 'lucide-react';

export default function CashFlowChart({ data }) {
  // Custom tooltips showing inflows, outflows, and net saldo
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const entradas = payload[0].value;
      const saidas = payload[1].value;
      const saldo = entradas - saidas;
      
      return (
        <div className="bg-axion-secondary border border-axion-card rounded-xl p-3 shadow-2xl text-xs select-none space-y-1">
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">Fluxo de Caixa</p>
          <div className="flex justify-between gap-4 py-0.5">
            <span className="text-slate-400">Entradas:</span>
            <span className="font-bold text-axion-blue">R$ {entradas.toLocaleString('pt-BR')}</span>
          </div>
          <div className="flex justify-between gap-4 py-0.5">
            <span className="text-slate-400">Saídas:</span>
            <span className="font-bold text-axion-purple">R$ {saidas.toLocaleString('pt-BR')}</span>
          </div>
          <div className="border-t border-axion-card/35 pt-1 mt-1 flex justify-between gap-4">
            <span className="text-slate-300 font-semibold">Saldo:</span>
            <span className={`font-extrabold ${saldo >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              R$ {saldo.toLocaleString('pt-BR')}
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-axion-card/45 border border-axion-card/50 rounded-2xl p-5 shadow-xl flex flex-col h-[300px]">
      <div className="flex items-center justify-between mb-4 select-none">
        <div>
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Landmark className="w-4.5 h-4.5 text-axion-purple" />
            Fluxo de Caixa
          </h4>
          <span className="text-[10px] text-slate-500 font-semibold block mt-0.5">Entradas e Saídas</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-axion-blue shadow-sm shadow-axion-blue/20" />
            <span className="font-semibold">Entradas</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-axion-purple shadow-sm shadow-axion-purple/20" />
            <span className="font-semibold">Saídas</span>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full text-[10px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="name"
              stroke="#64748b"
              fontSize={10}
              fontWeight="600"
              tickLine={false}
              axisLine={false}
              dy={8}
            />
            <YAxis
              stroke="#64748b"
              fontSize={9}
              fontWeight="500"
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `R$ ${v / 1000}k`}
              dx={-8}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.025)' }} />
            <Bar
              dataKey="entradas"
              fill="#3B82F6"
              radius={[4, 4, 0, 0]}
              maxBarSize={20}
              animationDuration={1500}
            />
            <Bar
              dataKey="saidas"
              fill="#8B5CF6"
              radius={[4, 4, 0, 0]}
              maxBarSize={20}
              animationDuration={1500}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
