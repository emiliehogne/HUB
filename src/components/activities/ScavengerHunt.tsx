import { useState } from 'react';
import { CheckCircle2, Search, PartyPopper } from 'lucide-react';
import type { ScavengerItem } from '../../types';

export function ScavengerHunt({
  items,
  onComplete,
  alreadyComplete,
}: {
  items: ScavengerItem[];
  onComplete: () => void;
  alreadyComplete: boolean;
}) {
  const [found, setFound] = useState<Record<string, boolean>>(() =>
    alreadyComplete ? Object.fromEntries(items.map((i) => [i.id, true])) : {},
  );

  const foundCount = Object.values(found).filter(Boolean).length;
  const allFound = foundCount === items.length;

  const markFound = (id: string) => {
    setFound((f) => {
      const next = { ...f, [id]: true };
      if (Object.values(next).filter(Boolean).length === items.length) onComplete();
      return next;
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink-700">
          <Search className="w-4 h-4 text-ocean-700" />
          {foundCount}/{items.length} found
        </div>
        {allFound && (
          <div className="flex items-center gap-1.5 text-sm font-semibold text-kelp-500">
            <PartyPopper className="w-4 h-4" /> Hunt complete!
          </div>
        )}
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((item) => {
          const isFound = Boolean(found[item.id]);
          return (
            <button
              key={item.id}
              onClick={() => !isFound && markFound(item.id)}
              disabled={isFound}
              className={`text-left rounded-xl border p-3.5 transition-all ${
                isFound
                  ? 'border-kelp-500/30 bg-kelp-500/8'
                  : 'border-mist-100 hover:border-ocean-600 hover:shadow-soft cursor-pointer'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wide text-ocean-700 bg-ocean-700/10 rounded-full px-2 py-0.5">
                  {item.tag}
                </span>
                {isFound && <CheckCircle2 className="w-4 h-4 text-kelp-500 shrink-0" />}
              </div>
              <p className="text-sm font-bold text-ink-900">{isFound ? item.name : '???'}</p>
              <p className="text-xs text-ink-500 mt-1">{item.hint}</p>
              {!isFound && <p className="text-[11px] font-semibold text-ocean-700 mt-2">Click to reveal &amp; mark found</p>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
