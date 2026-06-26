import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Users } from 'lucide-react';

export default function CustomerGrowthChart({ data }) {
  // Custom tooltips
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-axion-secondary border border-axion-card rounded-xl p-3 shadow-2xl text-xs select-none">
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1">Total de Clientes</p>
          <p className="text-sm font-extrabold text-axion-cyan">
            {payload[0].value.toLocaleString('pt-BR')} ativos
          </p>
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
            <Users className="w-4.5 h-4.5 text-axion-cyan" />
            Crescimento de Clientes
          </h4>
          <span className="text-[10px] text-slate-500 font-semibold block mt-0.5">Últimos 12 meses</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <span className="w-2.5 h-2.5 rounded-full bg-axion-cyan shadow-sm shadow-axion-cyan/30" />
          <span className="font-semibold">Clientes Ativos</span>
        </div>
      </div>

      <div className="flex-1 w-full text-[10px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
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
              dx={-8}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#06B6D4', strokeWidth: 1, strokeDasharray: '4 4', strokeOpacity: 0.3 }} />
            <Line
              type="monotone"
              dataKey="clientes"
              stroke="#06B6D4"
              strokeWidth={3}
              dot={{ stroke: '#06B6D4', strokeWidth: 2, r: 3, fill: '#0B1020' }}
              activeDot={{ stroke: '#06B6D4', strokeWidth: 2, r: 6, fill: '#06B6D4' }}
              animationDuration={1500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
