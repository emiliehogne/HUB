import { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import type { QuizQuestion } from '../../types';

export function QuizBlock({
  questions,
  onComplete,
  alreadyComplete,
}: {
  questions: QuizQuestion[];
  onComplete: () => void;
  alreadyComplete: boolean;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [retaking, setRetaking] = useState(false);

  if (alreadyComplete && !retaking && !submitted) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-kelp-500/30 bg-kelp-500/8 px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-kelp-500 shrink-0" />
          <p className="text-sm font-semibold text-ink-900">You’ve completed this quiz.</p>
        </div>
        <button
          onClick={() => setRetaking(true)}
          className="text-xs font-semibold text-ocean-700 hover:text-ocean-800 shrink-0"
        >
          Retake
        </button>
      </div>
    );
  }

  const allAnswered = questions.every((q) => answers[q.id]);
  const score = questions.filter((q) => {
    const chosen = answers[q.id];
    const correctOpt = q.options.find((o) => o.correct);
    return chosen && correctOpt && chosen === correctOpt.id;
  }).length;

  const handleSubmit = () => {
    setSubmitted(true);
    onComplete();
  };

  return (
    <div className="space-y-5">
      {questions.map((q, idx) => {
        const chosen = answers[q.id];
        const correctOpt = q.options.find((o) => o.correct);
        return (
          <div key={q.id} className="rounded-xl border border-mist-100 p-4">
            <p className="text-sm font-semibold text-ink-900 mb-3">
              <span className="text-ocean-700 mr-1.5">Q{idx + 1}.</span>
              {q.prompt}
            </p>
            <div className="grid gap-2">
              {q.options.map((opt) => {
                const isChosen = chosen === opt.id;
                const showResult = submitted;
                const isCorrectOpt = opt.correct;
                let styles = 'border-mist-100 hover:border-ocean-600 hover:bg-mist-50';
                if (showResult && isCorrectOpt) styles = 'border-kelp-500 bg-kelp-500/8';
                else if (showResult && isChosen && !isCorrectOpt) styles = 'border-coral-500 bg-coral-500/8';
                else if (!showResult && isChosen) styles = 'border-ocean-700 bg-ocean-700/8';

                return (
                  <button
                    key={opt.id}
                    disabled={submitted}
                    onClick={() => setAnswers((a) => ({ ...a, [q.id]: opt.id }))}
                    className={`flex items-center gap-2.5 text-left text-sm rounded-lg border px-3.5 py-2.5 transition-colors disabled:cursor-default ${styles}`}
                  >
                    {showResult && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-kelp-500 shrink-0" />}
                    {showResult && isChosen && !isCorrectOpt && <XCircle className="w-4 h-4 text-coral-500 shrink-0" />}
                    {!showResult && (
                      <span
                        className={`w-4 h-4 rounded-full border-2 shrink-0 ${isChosen ? 'border-ocean-700 bg-ocean-700' : 'border-ink-500/30'}`}
                      />
                    )}
                    <span className="text-ink-900 font-medium">{opt.label}</span>
                  </button>
                );
              })}
            </div>
            {submitted && (
              <div className="mt-3 flex gap-2 text-xs text-ink-500 bg-mist-50 rounded-lg p-3">
                <HelpCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-ocean-700" />
                <p>
                  <span className="font-semibold text-ink-700">
                    {chosen === correctOpt?.id ? 'Correct — ' : 'Not quite — '}
                  </span>
                  {q.explanation}
                </p>
              </div>
            )}
          </div>
        );
      })}

      {!submitted ? (
        <Button disabled={!allAnswered} onClick={handleSubmit}>
          Submit answers
        </Button>
      ) : (
        <div className="flex items-center gap-2 text-sm font-semibold text-kelp-500">
          <CheckCircle2 className="w-4 h-4" />
          Score: {score}/{questions.length} · Activity complete
        </div>
      )}
    </div>
  );
}
