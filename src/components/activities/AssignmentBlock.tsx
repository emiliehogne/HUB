import { useState } from 'react';
import { CheckCircle2, Send, Database } from 'lucide-react';
import { Button } from '../ui/Button';
import type { AssignmentActivityContent } from '../../types';

export function AssignmentBlock({
  content,
  onComplete,
  alreadyComplete,
}: {
  content: AssignmentActivityContent;
  onComplete: () => void;
  alreadyComplete: boolean;
}) {
  const [question, setQuestion] = useState('');
  const [datasets, setDatasets] = useState<string[]>([]);
  const [insight, setInsight] = useState('');
  const [submitted, setSubmitted] = useState(alreadyComplete);

  const toggleDataset = (name: string) => {
    setDatasets((d) => (d.includes(name) ? d.filter((x) => x !== name) : [...d, name]));
  };

  const canSubmit = question.trim().length > 0 && datasets.length >= 2 && insight.trim().length > 0;

  if (submitted) {
    return (
      <div className="rounded-xl border border-kelp-500/30 bg-kelp-500/8 px-4 py-4 flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-kelp-500 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-ink-900">Brief submitted!</p>
          <p className="text-xs text-ink-500 mt-0.5">
            Your Ocean Impact Brief has been added to your project workspace. You earned the{' '}
            <span className="font-semibold text-ink-700">Creator</span> badge.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <p className="text-sm text-ink-700 bg-mist-50 rounded-xl p-3.5">{content.brief}</p>

      <div>
        <label className="text-xs font-bold uppercase tracking-wide text-ink-500 mb-2 block">Your research question</label>
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. How does shipping traffic overlap with marine protected areas?"
          className="w-full rounded-xl border border-mist-100 p-3 text-sm focus:border-ocean-600"
        />
      </div>

      <div>
        <label className="text-xs font-bold uppercase tracking-wide text-ink-500 mb-2 flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5" /> Select at least 2 datasets
        </label>
        <div className="flex flex-wrap gap-2">
          {content.datasetOptions.map((name) => {
            const active = datasets.includes(name);
            return (
              <button
                key={name}
                onClick={() => toggleDataset(name)}
                className={`text-xs font-semibold rounded-full px-3.5 py-2 border transition-colors ${
                  active ? 'bg-ocean-900 border-ocean-900 text-white' : 'border-mist-100 text-ink-700 hover:border-ocean-600'
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="text-xs font-bold uppercase tracking-wide text-ink-500 mb-2 block">Expected insight</label>
        <textarea
          value={insight}
          onChange={(e) => setInsight(e.target.value)}
          rows={3}
          placeholder="What do you expect to discover by combining these datasets?"
          className="w-full rounded-xl border border-mist-100 p-3 text-sm focus:border-ocean-600 resize-none"
        />
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-ink-500 mb-2">Deliverables checklist</p>
        <ul className="space-y-1.5">
          {content.deliverables.map((d) => (
            <li key={d} className="flex items-center gap-2 text-xs text-ink-500">
              <span className="w-1.5 h-1.5 rounded-full bg-ocean-600" /> {d}
            </li>
          ))}
        </ul>
      </div>

      <Button
        disabled={!canSubmit}
        onClick={() => {
          setSubmitted(true);
          onComplete();
        }}
        icon={<Send className="w-4 h-4" />}
      >
        Submit brief
      </Button>
    </div>
  );
}
