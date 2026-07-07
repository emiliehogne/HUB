import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flag, CheckCircle2, Circle, Send, ArrowRight, Milestone } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useProgress } from '../state/ProgressContext';

const milestones = [
  {
    id: 'define-question',
    title: 'Define your capstone question',
    desc: 'Write a research question that draws on skills from Explore, Analyze, and Contribute.',
  },
  {
    id: 'combine-datasets',
    title: 'Combine three or more datasets',
    desc: 'Select datasets spanning at least two themes (e.g. climate + industry) to support your question.',
  },
  {
    id: 'build-story',
    title: 'Build your data story',
    desc: 'Produce at least two visuals and a written interpretation that ties them together.',
  },
];

const deliverables = [
  'A capstone research question',
  'Three or more supporting datasets',
  'At least two charts or visualizations',
  'A 200–400 word written interpretation',
  'A short reflection on limitations & next steps',
];

export function FinalProject() {
  const { state, toggleFinalMilestone, submitFinal, finalMilestoneCount } = useProgress();
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const navigate = useNavigate();

  const allMilestonesDone = finalMilestoneCount === milestones.length;
  const canSubmit = allMilestonesDone && title.trim() && summary.trim();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ocean-900 to-ocean-800 p-6 sm:p-8 text-white mb-8">
        <div className="absolute -right-10 -top-16 w-64 h-64 rounded-full bg-amber-500/20 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-ocean-800 flex items-center justify-center shadow-glow-teal">
              <Flag className="w-4.5 h-4.5 text-white" />
            </span>
            <p className="text-xs font-bold uppercase tracking-widest text-aqua-300">Capstone Challenge</p>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl mb-2.5">Final Project</h1>
          <p className="text-sm sm:text-base text-white/70 max-w-xl leading-relaxed">
            Combine everything from Explore, Analyze, and Contribute into one original ocean-data project — your
            capstone for HUB Ocean Academy.
          </p>
        </div>
      </div>

      {state.finalSubmitted ? (
        <Card className="p-6 sm:p-8 text-center border-kelp-500/30 bg-kelp-500/5">
          <CheckCircle2 className="w-12 h-12 text-kelp-500 mx-auto mb-4" />
          <h2 className="font-display font-bold text-xl text-ink-900 mb-2">Final Project submitted!</h2>
          <p className="text-sm text-ink-500 max-w-md mx-auto mb-6">
            Great work, "{title || 'your capstone project'}" is complete. Head to the Completion page to see your
            certificate and stats.
          </p>
          <Button onClick={() => navigate('/completion')} iconRight={<ArrowRight className="w-4 h-4" />}>
            View my Completion
          </Button>
        </Card>
      ) : (
        <>
          <section className="mb-8">
            <h2 className="font-display font-bold text-lg text-ink-900 mb-4 flex items-center gap-2">
              <Milestone className="w-5 h-5 text-teal-500" /> Milestones ({finalMilestoneCount}/{milestones.length})
            </h2>
            <div className="space-y-2.5">
              {milestones.map((m) => {
                const done = Boolean(state.finalMilestones[m.id]);
                return (
                  <button
                    key={m.id}
                    onClick={() => toggleFinalMilestone(m.id)}
                    className={`w-full text-left flex items-start gap-3.5 rounded-2xl border p-4 sm:p-5 transition-colors ${
                      done ? 'border-kelp-500/30 bg-kelp-500/8' : 'border-mist-100 bg-white hover:border-teal-400'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-kelp-500 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-ink-500/30 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm font-bold text-ink-900">{m.title}</p>
                      <p className="text-xs text-ink-500 mt-0.5 leading-relaxed">{m.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display font-bold text-lg text-ink-900 mb-4">Deliverables</h2>
            <Card className="p-5">
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-sm text-ink-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" /> {d}
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-ink-900 mb-4">Submission</h2>
            <Card className="p-5 sm:p-6 space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wide text-ink-500 mb-2 block">Project title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Mapping Plastic Hotspots Against River Outflows"
                  className="w-full rounded-xl border border-mist-100 p-3 text-sm focus:border-teal-400"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wide text-ink-500 mb-2 block">Project summary</label>
                <textarea
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  rows={4}
                  placeholder="Summarize your question, datasets, method, and key finding..."
                  className="w-full rounded-xl border border-mist-100 p-3 text-sm focus:border-teal-400 resize-none"
                />
              </div>
              {!allMilestonesDone && (
                <p className="text-xs text-amber-600 bg-amber-500/10 rounded-lg px-3 py-2">
                  Complete all milestones above before submitting.
                </p>
              )}
              <Button disabled={!canSubmit} onClick={submitFinal} icon={<Send className="w-4 h-4" />}>
                Submit Final Project
              </Button>
            </Card>
          </section>
        </>
      )}
    </div>
  );
}
