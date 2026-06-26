import React from 'react';
import { Award, Trophy, Zap, ShieldCheck, CheckCircle2, Lock, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AchievementsPanel({
  tasks = [],
  goals = []
}) {
  const completedTasks = tasks.filter(t => t.status === 'Concluído').length;
  const completedGoals = goals.filter(g => g.currentValue >= g.targetValue).length;

  // Let's dynamically calculate achievements unlock states!
  const achievements = [
    {
      id: 1,
      title: 'Iniciante Focado',
      description: 'Conclua sua primeira meta pessoal ou profissional no AXION.',
      icon: <TargetIcon className="w-5 h-5 text-amber-400" />,
      progressPercent: completedGoals > 0 ? 100 : 0,
      unlocked: completedGoals > 0,
      badgeColor: 'border-amber-500/20 bg-amber-500/5 text-amber-400'
    },
    {
      id: 2,
      title: 'Foco Semanal',
      description: 'Mantenha alta produtividade diária (Conclua pelo menos 5 tarefas).',
      icon: <Flame className="w-5 h-5 text-orange-455" />,
      progressPercent: Math.min(100, Math.round((completedTasks / 5) * 100)),
      unlocked: completedTasks >= 5,
      badgeColor: 'border-orange-500/20 bg-orange-500/5 text-orange-400'
    },
    {
      id: 3,
      title: 'Máquina de Entregas',
      description: 'Finalize com sucesso 10 tarefas no seu gerenciador pessoal.',
      icon: <Trophy className="w-5 h-5 text-axion-blue" />,
      progressPercent: Math.min(100, Math.round((completedTasks / 10) * 100)),
      unlocked: completedTasks >= 10,
      badgeColor: 'border-blue-500/20 bg-blue-500/5 text-axion-blue'
    },
    {
      id: 4,
      title: 'Maestria Total',
      description: 'Conclua 3 metas em qualquer uma das categorias.',
      icon: <ShieldCheck className="w-5 h-5 text-cyan-400" />,
      progressPercent: Math.min(100, Math.round((completedGoals / 3) * 100)),
      unlocked: completedGoals >= 3,
      badgeColor: 'border-cyan-500/20 bg-cyan-500/5 text-axion-cyan'
    }
  ];

  // Helper inside layout
  function TargetIcon({ className }) {
    return <Award className={className} />;
  }

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="bg-axion-secondary border border-slate-850 rounded-2xl p-5 shadow-lg space-y-4 text-left h-full flex flex-col justify-between">
      
      <div className="space-y-4 flex-1">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-850 pb-3 select-none">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-axion-blue animate-bounce-slow" />
            <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">Conquistas e Gamificação</h3>
          </div>
          <span className="px-2 py-0.5 bg-slate-900 border border-slate-850 text-slate-500 font-extrabold font-mono text-[9px] rounded-md uppercase tracking-wider">
            {unlockedCount} / {achievements.length} Desbloqueados
          </span>
        </div>

        {/* Achievements list */}
        <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
          {achievements.map((achievement, idx) => {
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`p-3.5 border rounded-xl flex items-center justify-between gap-4 transition-all relative overflow-hidden ${
                  achievement.unlocked 
                    ? achievement.badgeColor 
                    : 'border-slate-850 bg-slate-950/20 text-slate-500'
                }`}
              >
                {/* Left part: Icon & Details */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`p-2.5 rounded-xl border shrink-0 ${
                    achievement.unlocked ? 'bg-slate-950/60 border-current' : 'bg-slate-900 border-slate-800'
                  }`}>
                    {achievement.unlocked ? achievement.icon : <Lock className="w-5 h-5 text-slate-655" />}
                  </div>

                  <div className="min-w-0 text-left">
                    <span className={`text-[11px] font-black uppercase tracking-wide block ${achievement.unlocked ? 'text-white' : 'text-slate-500'}`}>
                      {achievement.title}
                    </span>
                    <p className={`text-[10px] leading-relaxed mt-0.5 ${achievement.unlocked ? 'text-slate-350' : 'text-slate-600'}`}>
                      {achievement.description}
                    </p>
                  </div>
                </div>

                {/* Right part: Progress Gauge */}
                <div className="flex flex-col items-end shrink-0 gap-1.5 w-16">
                  <span className="text-[9px] font-mono font-bold tracking-wider">
                    {achievement.unlocked ? '100%' : `${achievement.progressPercent}%`}
                  </span>
                  
                  <div className="h-1 bg-slate-950 rounded-full overflow-hidden w-full">
                    <div
                      className={`h-full transition-all duration-500 ${
                        achievement.unlocked ? 'bg-emerald-500' : 'bg-slate-800'
                      }`}
                      style={{ width: `${achievement.progressPercent}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
