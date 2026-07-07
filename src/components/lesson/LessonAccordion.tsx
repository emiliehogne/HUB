import { useState } from 'react';
import { ChevronDown, CheckCircle2, Circle, Clock, Zap } from 'lucide-react';
import { Button } from '../ui/Button';
import { useProgress } from '../../state/ProgressContext';
import type { Lesson } from '../../types';

export function LessonAccordion({ lessons }: { lessons: Lesson[] }) {
  const { isLessonComplete, completeLesson } = useProgress();
  const firstIncomplete = lessons.find((l) => !isLessonComplete(l.id))?.id;
  const [openId, setOpenId] = useState<string | null>(firstIncomplete ?? lessons[0]?.id ?? null);

  return (
    <div className="space-y-2.5">
      {lessons.map((lesson, idx) => {
        const done = isLessonComplete(lesson.id);
        const isOpen = openId === lesson.id;
        const isCurrent = lesson.id === firstIncomplete;

        return (
          <div
            key={lesson.id}
            className={`rounded-2xl border bg-white transition-shadow ${
              isOpen ? 'border-teal-400 shadow-soft' : 'border-mist-100'
            }`}
          >
            <button
              onClick={() => setOpenId(isOpen ? null : lesson.id)}
              className="w-full flex items-center gap-3.5 p-4 sm:p-5 text-left"
            >
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                  done ? 'bg-kelp-500/15 text-kelp-500' : isCurrent ? 'bg-teal-500 text-white' : 'bg-mist-100 text-ink-500'
                }`}
              >
                {done ? <CheckCircle2 className="w-4.5 h-4.5" /> : idx + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm sm:text-base font-bold text-ink-900 truncate">{lesson.title}</p>
                <p className="text-xs text-ink-500 mt-0.5 truncate">{lesson.summary}</p>
              </div>
              <div className="hidden sm:flex items-center gap-2 shrink-0 text-xs text-ink-500 font-medium">
                <Clock className="w-3.5 h-3.5" /> {lesson.duration}
              </div>
              <ChevronDown className={`w-4 h-4 text-ink-500 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
              <div className="px-4 sm:px-5 pb-5 pt-1 sm:pl-16">
                <div className="space-y-3 text-sm text-ink-700 leading-relaxed">
                  {lesson.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="flex items-center gap-3 mt-5">
                  {done ? (
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-kelp-500">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Lesson complete
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => {
                        completeLesson(lesson.id);
                        const next = lessons[idx + 1];
                        setOpenId(next ? next.id : null);
                      }}
                      icon={<Circle className="w-3.5 h-3.5" />}
                    >
                      Mark as complete
                    </Button>
                  )}
                  <span className="flex items-center gap-1 text-[11px] font-bold text-amber-500 bg-amber-500/10 rounded-full px-2.5 py-1">
                    <Zap className="w-3 h-3" fill="currentColor" /> +{lesson.xp} XP
                  </span>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
