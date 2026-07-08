import { useNavigate } from 'react-router-dom';
import { ArrowRight, Waves, Compass, BarChart3, Sprout, Flag, Trophy, Target, Clock3 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useProgress } from '../state/ProgressContext';

const journey = [
  { icon: Compass, label: 'Explore', desc: 'Discover the platform & datasets', color: 'bg-ocean-700' },
  { icon: BarChart3, label: 'Analyze', desc: 'Visualize & interpret ocean data', color: 'bg-slate-600' },
  { icon: Sprout, label: 'Contribute', desc: 'Build your own ocean insight', color: 'bg-coral-500' },
  { icon: Flag, label: 'Final Project', desc: 'Combine every skill you learned', color: 'bg-amber-500' },
  { icon: Trophy, label: 'Completion', desc: 'Earn your certificate', color: 'bg-kelp-500' },
];

const objectives = [
  'Navigate the HUB Ocean data catalog and evaluate dataset quality using metadata.',
  'Visualize ocean datasets and apply basic analysis techniques to spot trends.',
  'Design and submit an original ocean-data project combining multiple datasets.',
  'Practice giving and receiving peer feedback within a research community.',
];

export function Welcome() {
  const navigate = useNavigate();
  const { startWelcome } = useProgress();

  return (
    <div>
      <section className="bg-ocean-950 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-16 sm:pt-20 pb-14 sm:pb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-ocean-200 mb-5">Ocean Discovery Mission</p>
          <h1 className="font-display font-bold text-3xl sm:text-5xl leading-tight max-w-2xl">
            Learn how to discover, analyze and contribute ocean data through HUB Ocean.
          </h1>
          <p className="text-white/70 text-base sm:text-lg max-w-xl mt-5 leading-relaxed">
            A hands-on course for students and researchers ready to turn open ocean data into real-world insight —
            no prior data experience required.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-9">
            <Button
              size="lg"
              variant="success"
              onClick={() => {
                startWelcome();
                navigate('/explore');
              }}
              iconRight={<ArrowRight className="w-4.5 h-4.5" />}
            >
              Start Learning
            </Button>
            <div className="flex items-center gap-2 text-sm text-white/60">
              <Clock3 className="w-4 h-4" /> ~6 hours · self-paced
            </div>
          </div>

          <div className="flex items-center gap-8 sm:gap-12 mt-14 pt-8 border-t border-white/10">
            {[
              { value: '5', label: 'Modules' },
              { value: '18', label: 'Lessons' },
              { value: '8', label: 'Badges' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display font-bold text-2xl sm:text-3xl text-white">{s.value}</p>
                <p className="text-[11px] sm:text-xs text-white/60 font-medium mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {journey.map((step, i) => (
            <Card key={step.label} className="p-4">
              <div className={`w-9 h-9 rounded-xl ${step.color} flex items-center justify-center mb-3`}>
                <step.icon className="w-4.5 h-4.5 text-white" />
              </div>
              <p className="text-[11px] font-bold text-ink-500/60 mb-0.5">STEP {i + 1}</p>
              <p className="font-display font-bold text-sm text-ink-900">{step.label}</p>
              <p className="text-xs text-ink-500 mt-1 leading-snug">{step.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-14 grid md:grid-cols-2 gap-8 items-start">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5 text-ocean-700" />
            <h2 className="font-display font-bold text-xl text-ink-900">Learning objectives</h2>
          </div>
          <p className="text-sm text-ink-500 mb-5 leading-relaxed">
            By the end of HUB Ocean Academy, you'll be able to:
          </p>
          <ul className="space-y-3">
            {objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-ocean-700/10 text-ocean-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-sm text-ink-700 leading-relaxed">{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl shadow-soft p-6 sm:p-7 bg-ocean-900 text-white">
          <Waves className="w-8 h-8 text-ocean-200 mb-4" />
          <h3 className="font-display font-bold text-lg mb-2">Why HUB Ocean Academy?</h3>
          <p className="text-sm text-white/70 leading-relaxed mb-4">
            HUB Ocean unites fragmented ocean data into one open platform. This course teaches you to navigate it
            like a working researcher — not through lectures, but through the same explore-analyze-contribute
            workflow used on real projects.
          </p>
          <div className="flex items-center gap-4 pt-4 border-t border-white/10 text-xs text-white/60">
            <span>Built for universities, researchers &amp; students</span>
          </div>
        </div>
      </section>
    </div>
  );
}
