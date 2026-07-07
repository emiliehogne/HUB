import { useNavigate } from 'react-router-dom';
import { Trophy, Download, ArrowRight, Sparkles, Lock, Waves } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { AchievementBadge } from '../components/ui/AchievementBadge';
import { badges } from '../data/curriculum';
import { useProgress } from '../state/ProgressContext';

export function Completion() {
  const { state, xp, earnedBadgeIds, level } = useProgress();
  const navigate = useNavigate();

  if (!state.finalSubmitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-2xl bg-mist-100 flex items-center justify-center mx-auto mb-5">
          <Lock className="w-7 h-7 text-ink-500/50" />
        </div>
        <h1 className="font-display font-bold text-xl text-ink-900 mb-2">Not there yet!</h1>
        <p className="text-sm text-ink-500 mb-6">
          Submit your Final Project to unlock your certificate, stats, and completion badges.
        </p>
        <Button onClick={() => navigate('/final-project')} iconRight={<ArrowRight className="w-4 h-4" />}>
          Go to Final Project
        </Button>
      </div>
    );
  }

  const stats = [
    { label: 'Modules completed', value: '5/5' },
    { label: 'Total XP earned', value: xp },
    { label: 'Learner level', value: level },
    { label: 'Badges unlocked', value: `${earnedBadgeIds.length}/${badges.length}` },
  ];

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute left-1/4 top-10 w-72 h-72 rounded-full bg-teal-400/15 blur-3xl animate-float" />
        <div className="absolute right-1/4 top-40 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-8 py-14 sm:py-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-xs font-bold text-amber-600 tracking-wide">MISSION COMPLETE</span>
        </div>
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-500 to-coral-500 flex items-center justify-center mx-auto mb-6 shadow-soft-lg animate-pop">
          <Trophy className="w-10 h-10 text-white" />
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink-900 mb-3">Congratulations! 🎉</h1>
        <p className="text-ink-500 text-base max-w-md mx-auto leading-relaxed">
          You've completed HUB Ocean Academy — from exploring your first dataset to publishing an original ocean
          insight. The ocean needs more people like you.
        </p>

        <Card className="mt-10 p-8 sm:p-10 text-left relative overflow-hidden border-2 border-aqua-200">
          <div className="absolute inset-4 border border-dashed border-aqua-200 rounded-xl pointer-events-none" />
          <div className="relative flex items-center justify-between mb-8">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-ocean-900 flex items-center justify-center">
                <Waves className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight text-left">
                <p className="font-display font-bold text-ocean-900 text-sm">HUB Ocean</p>
                <p className="text-[10px] text-ink-500 font-medium tracking-wide">ACADEMY</p>
              </div>
            </div>
            <p className="text-[11px] font-semibold text-ink-500/60 uppercase tracking-widest">Certificate of Completion</p>
          </div>
          <p className="relative text-xs uppercase tracking-widest text-ink-500 font-semibold mb-2">This certifies that</p>
          <p className="relative font-display font-bold text-2xl sm:text-3xl text-ocean-900 mb-2">Ocean Explorer</p>
          <p className="relative text-sm text-ink-500 leading-relaxed max-w-md">
            has successfully completed the HUB Ocean Academy curriculum, demonstrating the ability to explore,
            analyze, and contribute ocean data insights.
          </p>
          <div className="relative flex items-center justify-between mt-10 pt-4 border-t border-mist-100">
            <div>
              <p className="text-xs font-semibold text-ink-900">HUB Ocean Academy</p>
              <p className="text-[11px] text-ink-500">Issued {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
            <Trophy className="w-8 h-8 text-amber-500" />
          </div>
        </Card>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
          <Button variant="secondary" icon={<Download className="w-4 h-4" />}>
            Download certificate
          </Button>
          <Button onClick={() => navigate('/')} variant="primary" iconRight={<ArrowRight className="w-4 h-4" />}>
            Explore more courses
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-14">
          {stats.map((s) => (
            <Card key={s.label} className="p-4">
              <p className="font-display font-bold text-2xl text-ocean-900">{s.value}</p>
              <p className="text-[11px] text-ink-500 font-medium mt-1">{s.label}</p>
            </Card>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="font-display font-bold text-lg text-ink-900 mb-6">Your achievements</h2>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {badges.map((b) => (
              <AchievementBadge key={b.id} badge={b} earned={earnedBadgeIds.includes(b.id)} size="lg" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
