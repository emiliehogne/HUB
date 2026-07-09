import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Lock, CheckCircle2, Circle, Waves } from 'lucide-react';
import { Icon } from '../ui/Icon';
import { ProgressBar } from '../ui/ProgressBar';
import { modules } from '../../data/curriculum';
import { useProgress } from '../../state/ProgressContext';
import type { ModuleId } from '../../types';

interface NavItem {
  id: ModuleId;
  path: string;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { id: 'welcome', path: '/', label: 'Welcome', icon: 'home' },
  { id: 'explore', path: '/explore', label: 'Explore', icon: 'compass' },
  { id: 'analyze', path: '/analyze', label: 'Analyze', icon: 'chart' },
  { id: 'contribute', path: '/contribute', label: 'Contribute', icon: 'sprout' },
  { id: 'final', path: '/final-project', label: 'Final Project', icon: 'flag' },
  { id: 'completion', path: '/completion', label: 'Completion', icon: 'trophy' },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  const { moduleProgress, isModuleUnlocked, isLessonComplete, isActivityComplete } = useProgress();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ explore: true, analyze: true });

  const overallProgress = Math.round(navItems.reduce((sum, item) => sum + moduleProgress(item.id), 0) / navItems.length);

  return (
    <aside className="flex flex-col h-full w-full bg-white border-r border-mist-100">
      <div className="px-5 pt-6 pb-4 flex items-center gap-2.5 border-b border-mist-100">
        <div className="w-9 h-9 rounded-xl bg-ocean-900 flex items-center justify-center shrink-0">
          <Waves className="w-5 h-5 text-white" strokeWidth={2.25} />
        </div>
        <div className="leading-tight">
          <p className="font-display font-bold text-ocean-900 text-[15px]">HUB Ocean</p>
          <p className="text-[11px] text-ink-500 font-medium tracking-wide">ACADEMY</p>
        </div>
      </div>

      <div className="px-5 py-4 border-b border-mist-100">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-semibold text-ink-500">Course progress</span>
          <span className="text-xs font-bold text-ocean-900">{overallProgress}%</span>
        </div>
        <ProgressBar value={overallProgress} colorClass="bg-ocean-700" />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        {navItems.map((item) => {
          const unlocked = isModuleUnlocked(item.id);
          const progress = moduleProgress(item.id);
          const isComplete = progress === 100;
          const mod = modules.find((m) => m.id === item.id);
          const isActive = location.pathname === item.path;
          const hasSub = Boolean(mod);
          const isExpanded = expanded[item.id];

          return (
            <div key={item.id}>
              <div
                className={`group flex items-center rounded-xl transition-colors ${
                  isActive ? 'bg-ocean-900' : unlocked ? 'hover:bg-mist-50' : 'opacity-60'
                }`}
              >
                {unlocked ? (
                  <NavLink
                    to={item.path}
                    onClick={onNavigate}
                    className="flex items-center gap-2.5 flex-1 min-w-0 px-3 py-2.5"
                  >
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-white/15' : isComplete ? 'bg-kelp-500/15' : 'bg-mist-100'
                      }`}
                    >
                      <Icon
                        name={item.icon}
                        className={`w-4 h-4 ${isActive ? 'text-white' : isComplete ? 'text-kelp-500' : 'text-ink-700'}`}
                      />
                    </span>
                    <span className={`text-sm font-semibold truncate ${isActive ? 'text-white' : 'text-ink-900'}`}>
                      {item.label}
                    </span>
                    {isComplete && <CheckCircle2 className={`w-4 h-4 ml-auto shrink-0 ${isActive ? 'text-white' : 'text-kelp-500'}`} />}
                  </NavLink>
                ) : (
                  <div className="flex items-center gap-2.5 flex-1 min-w-0 px-3 py-2.5 cursor-not-allowed">
                    <span className="w-8 h-8 rounded-lg bg-mist-100 flex items-center justify-center shrink-0">
                      <Lock className="w-3.5 h-3.5 text-ink-500/50" />
                    </span>
                    <span className="text-sm font-semibold text-ink-500/50 truncate">{item.label}</span>
                  </div>
                )}
                {hasSub && unlocked && (
                  <button
                    aria-label={isExpanded ? `Collapse ${item.label}` : `Expand ${item.label}`}
                    onClick={() => setExpanded((e) => ({ ...e, [item.id]: !e[item.id] }))}
                    className="p-2 mr-1 rounded-lg hover:bg-black/5 shrink-0"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''} ${
                        isActive ? 'text-white/70' : 'text-ink-500'
                      }`}
                    />
                  </button>
                )}
              </div>

              {hasSub && unlocked && isExpanded && mod && (
                <div className="ml-[2.6rem] mt-0.5 mb-2 pl-3 border-l-2 border-mist-100 space-y-0.5">
                  {mod.lessons.map((lesson) => {
                    const done = isLessonComplete(lesson.id);
                    return (
                      <NavLink
                        key={lesson.id}
                        to={`${item.path}/lesson/${lesson.id}`}
                        onClick={onNavigate}
                        className="flex items-center gap-2 py-1 text-xs hover:text-ink-900"
                      >
                        {({ isActive: current }) => (
                          <>
                            {done ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-kelp-500 shrink-0" />
                            ) : current ? (
                              <span className="w-3.5 h-3.5 rounded-full bg-ocean-900 shrink-0" />
                            ) : (
                              <Circle className="w-3.5 h-3.5 text-ink-500/30 shrink-0" />
                            )}
                            <span
                              className={`truncate ${
                                current ? 'text-ocean-900 font-bold' : done ? 'text-ink-500' : 'text-ink-700 font-medium'
                              }`}
                            >
                              {lesson.title}
                            </span>
                          </>
                        )}
                      </NavLink>
                    );
                  })}
                  {mod.activities.map((act) => {
                    const done = isActivityComplete(act.id);
                    return (
                      <NavLink
                        key={act.id}
                        to={`${item.path}/activity/${act.id}`}
                        onClick={onNavigate}
                        className="flex items-center gap-2 py-1 text-xs hover:text-ink-900"
                      >
                        {({ isActive: current }) => (
                          <>
                            {done ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-kelp-500 shrink-0" />
                            ) : current ? (
                              <span className="w-3.5 h-3.5 rounded-full bg-ocean-900 shrink-0" />
                            ) : (
                              <Circle className="w-3.5 h-3.5 text-ink-500/30 shrink-0" />
                            )}
                            <span
                              className={`truncate ${
                                current ? 'text-ocean-900 font-bold' : done ? 'text-ink-500' : 'text-ink-700 font-medium'
                              }`}
                            >
                              {act.title}
                            </span>
                          </>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-mist-100">
        <div className="rounded-xl bg-ocean-900 p-3.5 text-white">
          <p className="text-xs font-semibold text-ocean-200 mb-0.5">Ocean Discovery Mission</p>
          <p className="text-[11px] text-white/70 leading-snug">Keep exploring to unlock the next chapter of your journey.</p>
        </div>
      </div>
    </aside>
  );
}
