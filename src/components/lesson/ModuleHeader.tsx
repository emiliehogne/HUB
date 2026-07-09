import { Clock, BookOpen } from 'lucide-react';
import { Icon } from '../ui/Icon';
import { ProgressRing } from '../ui/ProgressRing';
import { useProgress } from '../../state/ProgressContext';
import type { Module } from '../../types';

const colorMap: Record<string, { bg: string; ring: string }> = {
  ocean: { bg: 'bg-ocean-700', ring: '#2B5876' },
  slate: { bg: 'bg-slate-600', ring: '#5B6B76' },
  coral: { bg: 'bg-coral-500', ring: '#FF8A65' },
};

export function ModuleHeader({ module }: { module: Module }) {
  const { moduleProgress } = useProgress();
  const progress = moduleProgress(module.id);
  const colors = colorMap[module.color] ?? colorMap.ocean;
  const itemCount = module.lessons.length + module.activities.length;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-ocean-900 p-6 sm:p-8 text-white mb-8">
      <div className="relative flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className={`w-9 h-9 rounded-xl ${colors.bg} flex items-center justify-center`}>
              <Icon name={module.icon} className="w-4.5 h-4.5 text-white" />
            </span>
            <p className="text-xs font-bold uppercase tracking-widest text-ocean-200">{module.tagline}</p>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl mb-2.5">{module.title}</h1>
          <p className="text-sm sm:text-base text-white/70 max-w-xl leading-relaxed">{module.description}</p>
          <div className="flex items-center gap-4 mt-5 text-xs font-semibold text-white/70">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> {module.estimatedTime}
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> {itemCount} items
            </span>
          </div>
        </div>
        <div className="shrink-0 self-center sm:self-auto">
          <ProgressRing value={progress} size={96} stroke={7} color={colors.ring} track="rgba(255,255,255,0.15)">
            <div className="text-center">
              <p className="font-display font-bold text-xl leading-none">{progress}%</p>
              <p className="text-[10px] text-white/60 mt-0.5">done</p>
            </div>
          </ProgressRing>
        </div>
      </div>
    </div>
  );
}
