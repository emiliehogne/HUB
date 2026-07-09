import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { modules } from '../data/curriculum';
import { ActivityCard } from '../components/activities/ActivityCard';
import { Button } from '../components/ui/Button';
import type { ModuleId } from '../types';

export function ActivityPage({ moduleId, modulePath }: { moduleId: ModuleId; modulePath: string }) {
  const { activityId } = useParams();
  const navigate = useNavigate();
  const module = modules.find((m) => m.id === moduleId)!;
  const index = module.activities.findIndex((a) => a.id === activityId);
  const activity = module.activities[index];

  if (!activity) {
    navigate(modulePath, { replace: true });
    return null;
  }

  const prev = module.activities[index - 1];
  const next = module.activities[index + 1];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
      <Link to={modulePath} className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900 mb-6">
        <ArrowLeft className="w-4 h-4" /> {module.title}
      </Link>

      <p className="text-xs font-bold uppercase tracking-widest text-ink-500 mb-4">
        Activity {index + 1} of {module.activities.length}
      </p>

      <ActivityCard activity={activity} />

      <div className="flex items-center justify-between mt-8 pt-6 border-t border-mist-100">
        {prev ? (
          <Button
            variant="secondary"
            onClick={() => navigate(`${modulePath}/activity/${prev.id}`)}
            icon={<ArrowLeft className="w-4 h-4" />}
          >
            Previous
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button
            variant="secondary"
            onClick={() => navigate(`${modulePath}/activity/${next.id}`)}
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            Next
          </Button>
        ) : (
          <Button onClick={() => navigate(modulePath)} iconRight={<ArrowRight className="w-4 h-4" />}>
            Back to module
          </Button>
        )}
      </div>
    </div>
  );
}
