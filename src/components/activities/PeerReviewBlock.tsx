import { useState } from 'react';
import { Star, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import type { PeerReviewActivityContent } from '../../types';

export function PeerReviewBlock({
  content,
  onComplete,
  alreadyComplete,
}: {
  content: PeerReviewActivityContent;
  onComplete: () => void;
  alreadyComplete: boolean;
}) {
  const [feedbackGiven, setFeedbackGiven] = useState<Record<string, boolean>>({});
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [openId, setOpenId] = useState<string | null>(null);

  const anyGiven = alreadyComplete || Object.values(feedbackGiven).some(Boolean);

  const submitFeedback = (id: string) => {
    setFeedbackGiven((f) => ({ ...f, [id]: true }));
    setOpenId(null);
    onComplete();
  };

  return (
    <div className="space-y-3">
      {content.submissions.map((sub) => {
        const given = feedbackGiven[sub.id] || alreadyComplete;
        return (
          <div key={sub.id} className="rounded-xl border border-mist-100 p-4">
            <div className="flex items-start gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                style={{ backgroundColor: sub.avatarColor }}
              >
                {sub.author
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-ink-900 truncate">{sub.title}</p>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < sub.stars ? 'text-amber-500' : 'text-mist-100'}`}
                        fill="currentColor"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-ink-500 mt-0.5">by {sub.author}</p>
                <p className="text-sm text-ink-700 mt-2">{sub.summary}</p>

                {given ? (
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-kelp-500 mt-3">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Feedback sent
                  </div>
                ) : openId === sub.id ? (
                  <div className="mt-3">
                    <textarea
                      value={draft[sub.id] ?? ''}
                      onChange={(e) => setDraft((d) => ({ ...d, [sub.id]: e.target.value }))}
                      rows={2}
                      placeholder="Share something you liked or a suggestion..."
                      className="w-full rounded-lg border border-mist-100 p-2.5 text-xs focus:border-ocean-600 resize-none"
                    />
                    <Button size="sm" className="mt-2" onClick={() => submitFeedback(sub.id)} disabled={!draft[sub.id]?.trim()}>
                      Send feedback
                    </Button>
                  </div>
                ) : (
                  <button
                    onClick={() => setOpenId(sub.id)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-ocean-700 hover:text-ocean-800 mt-3"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Leave feedback
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
      {anyGiven && (
        <p className="text-xs font-semibold text-kelp-500 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" /> Activity complete — thanks for supporting your peers!
        </p>
      )}
    </div>
  );
}
