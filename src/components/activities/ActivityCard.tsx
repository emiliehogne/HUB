import { Zap, CheckCircle2 } from 'lucide-react';
import { Card } from '../ui/Card';
import { QuizBlock } from './QuizBlock';
import { ScavengerHunt } from './ScavengerHunt';
import { ReflectionBlock } from './ReflectionBlock';
import { DataChallengeBlock } from './DataChallengeBlock';
import { AssignmentBlock } from './AssignmentBlock';
import { PeerReviewBlock } from './PeerReviewBlock';
import { NotebookBlock } from './NotebookBlock';
import { useProgress } from '../../state/ProgressContext';
import type { Activity } from '../../types';

export function ActivityCard({ activity }: { activity: Activity }) {
  const { completeActivity, isActivityComplete, setReflection, state } = useProgress();
  const complete = isActivityComplete(activity.id);

  const handleComplete = () => completeActivity(activity.id);

  return (
    <Card className={`p-5 sm:p-6 ${complete ? 'ring-1 ring-kelp-500/30' : ''}`}>
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display font-bold text-ink-900 text-base sm:text-lg">{activity.title}</h3>
          <p className="text-sm text-ink-500 mt-0.5">{activity.description}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {complete && <CheckCircle2 className="w-5 h-5 text-kelp-500" />}
          <span className="flex items-center gap-1 text-[11px] font-bold text-amber-500 bg-amber-500/10 rounded-full px-2.5 py-1">
            <Zap className="w-3 h-3" fill="currentColor" /> +{activity.xp} XP
          </span>
        </div>
      </div>

      {activity.content.kind === 'quiz' && (
        <QuizBlock questions={activity.content.questions} onComplete={handleComplete} alreadyComplete={complete} />
      )}
      {activity.content.kind === 'scavenger' && (
        <ScavengerHunt items={activity.content.items} onComplete={handleComplete} alreadyComplete={complete} />
      )}
      {activity.content.kind === 'reflection' && (
        <ReflectionBlock
          prompt={activity.content.prompt}
          placeholder={activity.content.placeholder}
          value={state.reflections[activity.id] ?? ''}
          onSave={(text) => {
            setReflection(activity.id, text);
            handleComplete();
          }}
          alreadyComplete={complete}
        />
      )}
      {activity.content.kind === 'data-challenge' && (
        <DataChallengeBlock content={activity.content} onComplete={handleComplete} alreadyComplete={complete} />
      )}
      {activity.content.kind === 'assignment' && (
        <AssignmentBlock content={activity.content} onComplete={handleComplete} alreadyComplete={complete} />
      )}
      {activity.content.kind === 'peer-review' && (
        <PeerReviewBlock content={activity.content} onComplete={handleComplete} alreadyComplete={complete} />
      )}
      {activity.content.kind === 'notebook' && (
        <NotebookBlock content={activity.content} onComplete={handleComplete} alreadyComplete={complete} />
      )}
    </Card>
  );
}
