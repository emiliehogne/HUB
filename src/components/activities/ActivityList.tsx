import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useProgress } from '../../state/ProgressContext';
import type { Activity } from '../../types';

export function ActivityList({ activities, basePath }: { activities: Activity[]; basePath: string }) {
  const { isActivityComplete } = useProgress();

  return (
    <div className="border border-mist-100 rounded-2xl bg-white divide-y divide-mist-100 overflow-hidden">
      {activities.map((activity) => {
        const done = isActivityComplete(activity.id);

        return (
          <Link
            key={activity.id}
            to={`${basePath}/activity/${activity.id}`}
            className={`flex items-center gap-3.5 p-4 sm:p-5 hover:bg-mist-50 transition-colors ${done ? 'opacity-60' : ''}`}
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm sm:text-base font-bold text-ink-900 truncate">{activity.title}</p>
              <p className="text-xs text-ink-500 mt-0.5 truncate">{activity.description}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-ink-500 shrink-0" />
          </Link>
        );
      })}
    </div>
  );
}
