import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { useProgress } from '../../state/ProgressContext';
import type { Lesson } from '../../types';

export function LessonList({ lessons, basePath }: { lessons: Lesson[]; basePath: string }) {
  const { isLessonComplete } = useProgress();
  const firstIncomplete = lessons.find((l) => !isLessonComplete(l.id))?.id ?? lessons[0]?.id;

  return (
    <div className="border border-mist-100 rounded-2xl bg-white divide-y divide-mist-100 overflow-hidden">
      {lessons.map((lesson, idx) => {
        const done = isLessonComplete(lesson.id);
        const isCurrent = lesson.id === firstIncomplete;

        return (
          <Link
            key={lesson.id}
            to={`${basePath}/lesson/${lesson.id}`}
            className="flex items-center gap-3.5 p-4 sm:p-5 hover:bg-mist-50 transition-colors"
          >
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold border ${
                done
                  ? 'bg-kelp-500/10 border-kelp-500/30 text-kelp-500'
                  : isCurrent
                    ? 'bg-ocean-900 border-ocean-900 text-white'
                    : 'bg-mist-50 border-mist-100 text-ink-500'
              }`}
            >
              {done ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm sm:text-base font-bold text-ink-900 truncate">{lesson.title}</p>
              <p className="text-xs text-ink-500 mt-0.5 truncate">{lesson.summary}</p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 shrink-0 text-xs text-ink-500 font-medium">
              <Clock className="w-3.5 h-3.5" /> {lesson.duration}
            </div>
            <ArrowRight className="w-4 h-4 text-ink-500 shrink-0" />
          </Link>
        );
      })}
    </div>
  );
}
