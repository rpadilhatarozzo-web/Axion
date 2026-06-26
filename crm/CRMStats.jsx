import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

export default function CRMStats({ stats }) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  const colorMap = {
    blue: 'shadow-axion-blue/5 border-axion-blue/20 hover:border-axion-blue/40 text-axion-blue bg-axion-blue/10',
    cyan: 'shadow-axion-cyan/5 border-axion-cyan/20 hover:border-axion-cyan/40 text-axion-cyan bg-axion-cyan/10',
    purple: 'shadow-axion-purple/5 border-axion-purple/20 hover:border-axion-purple/40 text-axion-purple bg-axion-purple/10',
    emerald: 'shadow-emerald-500/5 border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 select-none"
    >
      {stats.map((stat) => {
        const IconComponent = LucideIcons[stat.icon] || LucideIcons.Users;
        const colorStyles = colorMap[stat.color] || colorMap.blue;

        return (
          <motion.div
            key={stat.id}
            variants={item}
            whileHover={{ y: -3, scale: 1.01 }}
            className={`bg-axion-card/65 backdrop-blur-sm border rounded-2xl p-5 flex flex-col justify-between shadow-lg transition-all duration-300 relative overflow-hidden group`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-xs font-semibold tracking-wide uppercase">{stat.title}</span>
              <div className={`p-2 rounded-xl shrink-0 ${colorStyles.split(' ').slice(4).join(' ')}`}>
                <IconComponent className="w-4 h-4" />
              </div>
            </div>

            <div className="flex items-baseline justify-between mt-1">
              <h3 className="text-2xl font-black text-white tracking-tight">{stat.value}</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
                {stat.change}
              </span>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
