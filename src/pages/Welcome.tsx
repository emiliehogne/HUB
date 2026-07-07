import { useNavigate } from 'react-router-dom';
import { ArrowRight, Waves, Compass, BarChart3, Sprout, Flag, Trophy, Target, Clock3, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useProgress } from '../state/ProgressContext';

const journey = [
  { icon: Compass, label: 'Explore', desc: 'Discover the platform & datasets', color: 'from-teal-500 to-ocean-800' },
  { icon: BarChart3, label: 'Analyze', desc: 'Visualize & interpret ocean data', color: 'from-aqua-400 to-ocean-700' },
  { icon: Sprout, label: 'Contribute', desc: 'Build your own ocean insight', color: 'from-coral-500 to-ocean-800' },
  { icon: Flag, label: 'Final Project', desc: 'Combine every skill you learned', color: 'from-amber-500 to-ocean-800' },
  { icon: Trophy, label: 'Completion', desc: 'Earn your certificate', color: 'from-kelp-500 to-ocean-800' },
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
      <section className="relative overflow-hidden bg-gradient-to-br from-ocean-950 via-ocean-900 to-ocean-800 text-white">
        <div className="absolute inset-0 opacity-40" aria-hidden>
          <div className="absolute -left-24 top-10 w-80 h-80 rounded-full bg-teal-400/30 blur-3xl animate-float" />
          <div
            className="absolute right-0 top-1/3 w-96 h-96 rounded-full bg-aqua-400/20 blur-3xl animate-float"
            style={{ animationDelay: '2s' }}
          />
          <div
            className="absolute left-1/3 bottom-0 w-72 h-72 rounded-full bg-ocean-600/30 blur-3xl animate-float"
            style={{ animationDelay: '4s' }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-28 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 mb-6 backdrop-blur">
            <Sparkles className="w-3.5 h-3.5 text-aqua-300" />
            <span className="text-xs font-semibold tracking-wide text-aqua-200">Ocean Discovery Mission</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight max-w-3xl mx-auto">
            Learn how to discover, analyze and contribute{' '}
            <span className="text-gradient-ocean bg-gradient-to-r from-aqua-300 via-teal-300 to-white bg-clip-text text-transparent">
              ocean data
            </span>{' '}
            through HUB Ocean.
          </h1>
          <p className="text-white/70 text-base sm:text-lg max-w-xl mx-auto mt-5 leading-relaxed">
            A hands-on course for students and researchers ready to turn open ocean data into real-world insight —
            no prior data experience required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-9">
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

          <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-md mx-auto mt-14">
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

        <svg
          className="relative block w-full text-mist-50"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          style={{ height: 48 }}
        >
          <path
            fill="currentColor"
            d="M0,32 C240,80 480,0 720,24 C960,48 1200,88 1440,40 L1440,80 L0,80 Z"
          />
        </svg>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-8 -mt-4 sm:-mt-6 pb-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {journey.map((step, i) => (
            <Card key={step.label} className="p-4 relative overflow-hidden hover:shadow-soft-lg transition-shadow">
              <span
                className={`absolute -right-3 -top-3 w-14 h-14 rounded-full bg-gradient-to-br ${step.color} opacity-10`}
              />
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-3`}>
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
            <Target className="w-5 h-5 text-teal-500" />
            <h2 className="font-display font-bold text-xl text-ink-900">Learning objectives</h2>
          </div>
          <p className="text-sm text-ink-500 mb-5 leading-relaxed">
            By the end of HUB Ocean Academy, you'll be able to:
          </p>
          <ul className="space-y-3">
            {objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-teal-500/10 text-teal-500 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-sm text-ink-700 leading-relaxed">{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <Card className="p-6 sm:p-7 bg-gradient-to-br from-ocean-900 to-ocean-800 text-white border-none">
          <Waves className="w-8 h-8 text-aqua-300 mb-4" />
          <h3 className="font-display font-bold text-lg mb-2">Why HUB Ocean Academy?</h3>
          <p className="text-sm text-white/70 leading-relaxed mb-4">
            HUB Ocean unites fragmented ocean data into one open platform. This course teaches you to navigate it
            like a working researcher — not through lectures, but through the same explore-analyze-contribute
            workflow used on real projects.
          </p>
          <div className="flex items-center gap-4 pt-4 border-t border-white/10 text-xs text-white/60">
            <span>Built for universities, researchers &amp; students</span>
          </div>
        </Card>
      </section>
    </div>
  );
}
