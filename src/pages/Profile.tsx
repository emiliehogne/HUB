import { useMemo, useState } from 'react';
import { Check, BookOpen, Award, Zap } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { AchievementBadge } from '../components/ui/AchievementBadge';
import { modules, badges } from '../data/curriculum';
import { useProgress } from '../state/ProgressContext';
import { getInitials } from '../lib/initials';

const colorOptions = ['#2B5876', '#FF8A65', '#2FBF85', '#FFB648', '#5B6B76'];

interface HistoryEntry {
  id: string;
  title: string;
  moduleTitle: string;
  date: string;
  xp: number;
}

export function Profile() {
  const { state, xp, totalXp, earnedBadgeIds, isModuleComplete, setProfile } = useProgress();
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(state.profileName);
  const [draftColor, setDraftColor] = useState(state.profileColor);

  const history = useMemo<HistoryEntry[]>(() => {
    const entries: HistoryEntry[] = [];
    modules.forEach((m) => {
      m.lessons.forEach((l) => {
        const at = state.lessonCompletedAt[l.id];
        if (at) entries.push({ id: l.id, title: l.title, moduleTitle: m.title, date: at, xp: l.xp });
      });
      m.activities.forEach((a) => {
        const at = state.activityCompletedAt[a.id];
        if (at) entries.push({ id: a.id, title: a.title, moduleTitle: m.title, date: at, xp: a.xp });
      });
    });
    if (state.finalSubmittedAt) {
      entries.push({ id: 'final', title: 'Final Project submitted', moduleTitle: 'Final Project', date: state.finalSubmittedAt, xp: 120 });
    }
    return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [state]);

  const stats = [
    { label: 'Total XP', value: `${xp}/${totalXp}`, icon: Zap },
    { label: 'Modules completed', value: `${modules.filter((m) => isModuleComplete(m.id)).length}/${modules.length}`, icon: BookOpen },
    { label: 'Badges earned', value: `${earnedBadgeIds.length}/${badges.length}`, icon: Award },
  ];

  const handleSave = () => {
    setProfile({ name: draftName.trim() || state.profileName, color: draftColor });
    setEditing(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
      <div className="flex items-center gap-4 mb-8">
        <div
          className="w-16 h-16 rounded-lg flex items-center justify-center text-white text-xl font-bold shrink-0"
          style={{ backgroundColor: state.profileColor }}
        >
          {getInitials(state.profileName)}
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="font-display font-bold text-2xl text-ink-900 truncate">{state.profileName}</h1>
          <p className="text-sm text-ink-500 mt-0.5">HUB Ocean Academy learner</p>
        </div>
        {!editing && (
          <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>
            Edit profile
          </Button>
        )}
      </div>

      {editing && (
        <Card className="p-5 sm:p-6 mb-8 space-y-4">
          <div>
            <label className="text-xs font-bold uppercase tracking-wide text-ink-500 mb-2 block">Display name</label>
            <input
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              className="w-full rounded-xl border border-mist-100 p-3 text-sm focus:border-ocean-600"
            />
          </div>
          <div>
            <label className="text-xs font-bold uppercase tracking-wide text-ink-500 mb-2 block">Avatar color</label>
            <div className="flex items-center gap-2">
              {colorOptions.map((c) => (
                <button
                  key={c}
                  onClick={() => setDraftColor(c)}
                  aria-label={`Choose color ${c}`}
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: c }}
                >
                  {draftColor === c && <Check className="w-4 h-4 text-white" />}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Button size="sm" onClick={handleSave} disabled={!draftName.trim()}>
              Save
            </Button>
            <button
              onClick={() => {
                setDraftName(state.profileName);
                setDraftColor(state.profileColor);
                setEditing(false);
              }}
              className="text-xs font-semibold text-ink-500 hover:text-ink-900"
            >
              Cancel
            </button>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-3 gap-3 mb-10">
        {stats.map((s) => (
          <Card key={s.label} className="p-4">
            <s.icon className="w-4 h-4 text-ocean-700 mb-2" />
            <p className="font-display font-bold text-lg text-ink-900">{s.value}</p>
            <p className="text-[11px] text-ink-500 font-medium mt-0.5">{s.label}</p>
          </Card>
        ))}
      </div>

      <section className="mb-10">
        <h2 className="font-display font-bold text-lg text-ink-900 mb-4">Achievements</h2>
        <div className="flex flex-wrap gap-4 sm:gap-6">
          {badges.map((b) => (
            <AchievementBadge key={b.id} badge={b} earned={earnedBadgeIds.includes(b.id)} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display font-bold text-lg text-ink-900 mb-4">Activity history</h2>
        {history.length === 0 ? (
          <p className="text-sm text-ink-500">Nothing completed yet.</p>
        ) : (
          <div className="border border-mist-100 rounded-2xl bg-white divide-y divide-mist-100 overflow-hidden">
            {history.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink-900 truncate">{entry.title}</p>
                  <p className="text-xs text-ink-500 mt-0.5">
                    {entry.moduleTitle} ·{' '}
                    {new Date(entry.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <span className="text-xs font-semibold text-ink-500 shrink-0">+{entry.xp} XP</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
