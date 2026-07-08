import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';

export function ReflectionBlock({
  prompt,
  placeholder,
  value,
  onSave,
  alreadyComplete,
}: {
  prompt: string;
  placeholder: string;
  value: string;
  onSave: (text: string) => void;
  alreadyComplete: boolean;
}) {
  const [text, setText] = useState(value);
  const [saved, setSaved] = useState(alreadyComplete);

  const handleSave = () => {
    onSave(text);
    setSaved(true);
  };

  return (
    <div>
      <p className="text-sm text-ink-700 mb-3">{prompt}</p>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSaved(false);
        }}
        placeholder={placeholder}
        rows={4}
        className="w-full rounded-xl border border-mist-100 p-3.5 text-sm text-ink-900 placeholder:text-ink-500/50 focus:border-ocean-600 resize-none"
      />
      <div className="flex items-center gap-3 mt-3">
        <Button size="sm" onClick={handleSave} disabled={!text.trim()}>
          Save reflection
        </Button>
        {saved && (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-kelp-500">
            <CheckCircle2 className="w-3.5 h-3.5" /> Saved
          </span>
        )}
      </div>
    </div>
  );
}
