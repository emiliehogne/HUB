import { motion } from 'framer-motion';
import { Icon } from './Icon';
import type { Badge } from '../../types';

export function AchievementBadge({ badge, earned, size = 'md' }: { badge: Badge; earned: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const dims = size === 'lg' ? 'w-20 h-20' : size === 'sm' ? 'w-11 h-11' : 'w-14 h-14';
  const iconSize = size === 'lg' ? 'w-8 h-8' : size === 'sm' ? 'w-4.5 h-4.5' : 'w-6 h-6';

  return (
    <motion.div
      className="flex flex-col items-center gap-2 text-center w-24"
      initial={false}
      whileHover={earned ? { y: -3 } : undefined}
      title={badge.description}
    >
      <div
        className={`${dims} rounded-2xl flex items-center justify-center relative ${
          earned
            ? 'bg-gradient-to-br from-teal-400 to-ocean-800 shadow-glow-teal'
            : 'bg-mist-100 border border-dashed border-ink-500/20'
        }`}
      >
        <Icon name={badge.icon} className={`${iconSize} ${earned ? 'text-white' : 'text-ink-500/40'}`} />
      </div>
      <div>
        <p className={`text-xs font-semibold leading-tight ${earned ? 'text-ink-900' : 'text-ink-500/60'}`}>{badge.name}</p>
      </div>
    </motion.div>
  );
}
