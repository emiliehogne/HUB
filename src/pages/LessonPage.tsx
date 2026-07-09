import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { modules } from '../data/curriculum';
import { Button } from '../components/ui/Button';
import { useProgress } from '../state/ProgressContext';
import type { ModuleId } from '../types';

export function LessonPage({ moduleId, modulePath }: { moduleId: ModuleId; modulePath: string }) {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { isLessonComplete, completeLesson } = useProgress();
  const module = modules.find((m) => m.id === moduleId)!;
  const index = module.lessons.findIndex((l) => l.id === lessonId);
  const lesson = module.lessons[index];

  if (!lesson) {
    navigate(modulePath, { replace: true });
    return null;
  }

  const prev = module.lessons[index - 1];
  const next = module.lessons[index + 1];
  const done = isLessonComplete(lesson.id);

  const handleNext = () => {
    if (!done) completeLesson(lesson.id);
    navigate(next ? `${modulePath}/lesson/${next.id}` : modulePath);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
      <Link to={modulePath} className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900 mb-6">
        <ArrowLeft className="w-4 h-4" /> {module.title}
      </Link>

      <p className="text-xs font-bold uppercase tracking-widest text-ink-500 mb-2">
        Lesson {index + 1} of {module.lessons.length}
      </p>
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink-900 mb-3">{lesson.title}</h1>
      <div className="flex items-center gap-4 text-xs font-semibold text-ink-500 mb-8">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" /> {lesson.duration}
        </span>
        {done && (
          <span className="flex items-center gap-1.5 text-kelp-500">
            <CheckCircle2 className="w-3.5 h-3.5" /> Completed
          </span>
        )}
      </div>

      <div className="space-y-4 text-[15px] text-ink-700 leading-relaxed border-t border-mist-100 pt-8">
        {lesson.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="flex items-center justify-between mt-12 pt-6 border-t border-mist-100">
        {prev ? (
          <Button
            variant="secondary"
            onClick={() => navigate(`${modulePath}/lesson/${prev.id}`)}
            icon={<ArrowLeft className="w-4 h-4" />}
          >
            Previous
          </Button>
        ) : (
          <span />
        )}
        <Button onClick={handleNext} iconRight={<ArrowRight className="w-4 h-4" />}>
          {next ? 'Next lesson' : 'Finish lessons'}
        </Button>
      </div>
    </div>
  );
}
