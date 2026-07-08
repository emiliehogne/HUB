import { useNavigate } from 'react-router-dom';
import { ArrowRight, ListChecks } from 'lucide-react';
import { modules } from '../data/curriculum';
import { ModuleHeader } from '../components/lesson/ModuleHeader';
import { LessonList } from '../components/lesson/LessonList';
import { ActivityCard } from '../components/activities/ActivityCard';
import { Button } from '../components/ui/Button';
import { useProgress } from '../state/ProgressContext';
import type { ModuleId } from '../types';

const modulePath: Record<string, string> = {
  explore: '/explore',
  analyze: '/analyze',
  contribute: '/contribute',
};

const nextRoute: Partial<Record<ModuleId, { path: string; label: string }>> = {
  explore: { path: '/analyze', label: 'Analyze' },
  analyze: { path: '/contribute', label: 'Contribute' },
  contribute: { path: '/final-project', label: 'Final Project' },
};

export function ModulePage({ moduleId }: { moduleId: ModuleId }) {
  const module = modules.find((m) => m.id === moduleId)!;
  const { moduleProgress } = useProgress();
  const navigate = useNavigate();
  const progress = moduleProgress(moduleId);
  const next = nextRoute[moduleId];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
      <ModuleHeader module={module} />

      <section className="mb-10">
        <h2 className="font-display font-bold text-lg text-ink-900 mb-4 flex items-center gap-2">
          <ListChecks className="w-5 h-5 text-ocean-700" /> Lessons
        </h2>
        <LessonList lessons={module.lessons} basePath={modulePath[moduleId]} />
      </section>

      <section>
        <h2 className="font-display font-bold text-lg text-ink-900 mb-4">Activities</h2>
        <div className="space-y-5">
          {module.activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      </section>

      {next && (
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-mist-100 bg-white p-5 sm:p-6">
          <div>
            <p className="text-sm font-bold text-ink-900">
              {progress === 100 ? `${module.title} complete!` : `Keep going in ${module.title}`}
            </p>
            <p className="text-xs text-ink-500 mt-0.5">
              {progress === 100
                ? `Ready to move on to ${next.label}.`
                : `Finish all lessons and activities to unlock ${next.label}.`}
            </p>
          </div>
          <Button
            disabled={progress < 100}
            onClick={() => navigate(next.path)}
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            Continue to {next.label}
          </Button>
        </div>
      )}
    </div>
  );
}
