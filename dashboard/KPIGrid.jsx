import KPICard from './KPICard';

const kpis = [
  { id: 1, title: 'Receita Total', value: 127540, change: '+12%', trend: 'up', iconName: 'DollarSign', color: 'blue', isCurrency: true },
  { id: 2, title: 'Lucro Líquido', value: 38250, change: '+8%', trend: 'up', iconName: 'TrendingUp', color: 'purple', isCurrency: true },
  { id: 3, title: 'Clientes Ativos', value: 342, change: '+21%', trend: 'up', iconName: 'Users', color: 'cyan' },
  { id: 4, title: 'Projetos Ativos', value: 18, change: '+5%', trend: 'up', iconName: 'Briefcase', color: 'rose' },
  { id: 5, title: 'Funcionários', value: 45, change: '+10%', trend: 'up', iconName: 'UserCheck', color: 'blue' },
  { id: 6, title: 'Conversão CRM', value: 24.5, change: '+3.5%', trend: 'up', iconName: 'Target', color: 'purple', isPercentage: true },
  { id: 7, title: 'Contas a Receber', value: 48900, change: '-2%', trend: 'down', iconName: 'ArrowUpRight', color: 'amber', isCurrency: true },
  { id: 8, title: 'Contas a Pagar', value: 12300, change: '-8%', trend: 'down', iconName: 'ArrowDownRight', color: 'rose', isCurrency: true },
];

export default function KPIGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {kpis.map((kpi) => (
        <KPICard
          key={kpi.id}
          title={kpi.title}
          value={kpi.value}
          change={kpi.change}
          trend={kpi.trend}
          iconName={kpi.iconName}
          color={kpi.color}
          isCurrency={kpi.isCurrency}
          isPercentage={kpi.isPercentage}
        />
      ))}
    </div>
  );
}
