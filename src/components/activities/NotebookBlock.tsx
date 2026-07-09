import { useRef, useState, type KeyboardEventHandler } from 'react';
import { Play, CheckCircle2, XCircle, RotateCcw, Lightbulb } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { NotebookActivityContent, NotebookCell, NotebookOutput } from '../../types';

function renderMarkdown(source: string) {
  return source.split('\n\n').map((block, i) => {
    if (block.startsWith('## ')) {
      return (
        <h3 key={i} className="font-display font-bold text-ink-900 text-base mb-1.5">
          {block.slice(3)}
        </h3>
      );
    }
    const parts = block.split(/(`[^`]+`)/g);
    return (
      <p key={i} className="text-sm text-ink-700 leading-relaxed mb-1.5 last:mb-0">
        {parts.map((part, j) =>
          part.startsWith('`') ? (
            <code key={j} className="font-mono text-[13px] bg-mist-100 text-ocean-700 rounded px-1 py-0.5">
              {part.slice(1, -1)}
            </code>
          ) : (
            <span key={j}>{part}</span>
          ),
        )}
      </p>
    );
  });
}

function OutputView({ output }: { output: NotebookOutput }) {
  if (output.kind === 'table') {
    return (
      <div className="overflow-x-auto">
        <table className="text-xs font-mono border-collapse">
          <thead>
            <tr>
              {output.columns.map((c) => (
                <th key={c} className="text-left font-semibold text-ink-700 border-b border-mist-100 px-3 py-1.5">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {output.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} className="text-ink-500 px-3 py-1">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="h-36">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={output.data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F6" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#5A6B74' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: '#5A6B74' }} axisLine={false} tickLine={false} width={30} domain={['auto', 'auto']} />
          <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #EEF2F6', fontSize: 12 }} />
          <Line type="monotone" dataKey="value" stroke={output.color} strokeWidth={2.5} dot={{ r: 2.5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function ContextCell({ cell, index }: { cell: NotebookCell; index: number }) {
  return (
    <div className="flex items-stretch">
      <div className="w-14 shrink-0 pt-3 text-right pr-2.5 font-mono text-[11px] text-ocean-700/70 select-none">
        {cell.type === 'code' ? `In [${index}]:` : ''}
      </div>
      <div className="flex-1 min-w-0 py-2">
        {cell.type === 'markdown' ? (
          <div className="py-1">{renderMarkdown(cell.source)}</div>
        ) : (
          <pre className="font-mono text-[13px] leading-relaxed bg-mist-50 border border-mist-100 rounded-lg px-3.5 py-3 overflow-x-auto whitespace-pre-wrap text-ink-900">
            {cell.source}
          </pre>
        )}
        {cell.output && (
          <div className="mt-2 flex items-stretch">
            <div className="w-14 shrink-0 pt-0.5 text-right pr-2.5 font-mono text-[11px] text-coral-500/70 select-none">
              {`Out[${index}]:`}
            </div>
            <div className="flex-1 min-w-0">
              <OutputView output={cell.output} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function NotebookBlock({
  content,
  onComplete,
  alreadyComplete,
}: {
  content: NotebookActivityContent;
  onComplete: () => void;
  alreadyComplete: boolean;
}) {
  const [code, setCode] = useState(content.exercise.starterCode);
  const [ran, setRan] = useState(alreadyComplete);
  const [correct, setCorrect] = useState(alreadyComplete);
  const [showHint, setShowHint] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const codeCellCount = content.cells.filter((c) => c.type === 'code').length;
  const exerciseCellNumber = codeCellCount + 1;

  const handleRun = () => {
    const isCorrect = new RegExp(content.exercise.solutionPattern).test(code);
    setRan(true);
    setCorrect(isCorrect);
    if (isCorrect) onComplete();
  };

  const handleRetry = () => {
    setRan(false);
    setCorrect(false);
    setCode(content.exercise.starterCode);
  };

  const handleTab: KeyboardEventHandler<HTMLTextAreaElement> = (e) => {
    if (e.key !== 'Tab') return;
    e.preventDefault();
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = `${code.slice(0, start)}    ${code.slice(end)}`;
    setCode(next);
    requestAnimationFrame(() => {
      el.selectionStart = el.selectionEnd = start + 4;
    });
  };

  let runningIndex = 0;

  return (
    <div className="rounded-xl border border-mist-100 bg-white overflow-hidden">
      <div className="flex items-center gap-2 bg-ink-900 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-coral-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-kelp-500/70" />
        </div>
        <span className="text-[11px] font-mono text-white/60 ml-2">ocean_analysis.ipynb — Python 3</span>
      </div>

      <div className="p-4 sm:p-5 space-y-4 divide-y divide-mist-100">
        {content.cells.map((cell) => {
          if (cell.type === 'code') runningIndex += 1;
          return (
            <div key={cell.id} className={content.cells[0].id === cell.id ? '' : 'pt-4'}>
              <ContextCell cell={cell} index={runningIndex} />
            </div>
          );
        })}

        <div className="pt-4">
          <div className="flex items-stretch">
            <div className="w-14 shrink-0 pt-3 text-right pr-2.5 font-mono text-[11px] text-ocean-700/70 select-none">
              {`In [${exerciseCellNumber}]:`}
            </div>
            <div className="flex-1 min-w-0 py-2">
              <textarea
                ref={textareaRef}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setRan(false);
                }}
                onKeyDown={handleTab}
                disabled={ran && correct}
                spellCheck={false}
                rows={Math.max(2, code.split('\n').length)}
                className={`w-full font-mono text-[13px] leading-relaxed bg-mist-50 border rounded-lg px-3.5 py-3 resize-y text-ink-900 focus:outline-none focus:ring-2 disabled:opacity-70 ${
                  ran ? (correct ? 'border-kelp-500 focus:ring-kelp-500/20' : 'border-coral-500 focus:ring-coral-500/20') : 'border-mist-100 focus:ring-ocean-600/20 focus:border-ocean-600'
                }`}
              />

              <div className="mt-3 flex items-center gap-2.5">
                {!(ran && correct) && (
                  <button
                    onClick={handleRun}
                    disabled={!code.trim()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-ocean-900 text-white text-xs font-semibold px-3.5 py-2 disabled:opacity-40 hover:bg-ocean-800 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5" fill="currentColor" /> Run
                  </button>
                )}
                {!(ran && correct) && (
                  <button
                    onClick={() => setShowHint((s) => !s)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500 hover:text-ink-900"
                  >
                    <Lightbulb className="w-3.5 h-3.5" /> {showHint ? 'Hide hint' : 'Show hint'}
                  </button>
                )}
                {ran && (
                  <button
                    onClick={handleRetry}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ocean-700 hover:text-ocean-800"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> {correct ? 'Retake' : 'Retry'}
                  </button>
                )}
              </div>

              {showHint && !(ran && correct) && (
                <p className="mt-2 text-xs text-ink-500 bg-mist-50 rounded-lg px-3 py-2">{content.exercise.hint}</p>
              )}

              {ran && (
                <div className="mt-3 flex items-stretch">
                  <div
                    className={`w-14 shrink-0 pt-0.5 text-right pr-2.5 font-mono text-[11px] select-none ${
                      correct ? 'text-coral-500/70' : 'text-coral-500'
                    }`}
                  >
                    {correct ? `Out[${exerciseCellNumber}]:` : ''}
                  </div>
                  <div className="flex-1 min-w-0">
                    {correct ? (
                      <div>
                        <OutputView output={{ kind: 'chart', data: content.exercise.successChart.data, color: content.exercise.successChart.color }} />
                        <div className="flex items-start gap-2 mt-2 rounded-lg bg-kelp-500/8 border border-kelp-500/30 px-3 py-2.5">
                          <CheckCircle2 className="w-4 h-4 text-kelp-500 shrink-0 mt-0.5" />
                          <p className="text-xs text-ink-700">{content.exercise.successMessage}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2 rounded-lg bg-coral-500/8 border border-coral-500/30 px-3 py-2.5">
                        <XCircle className="w-4 h-4 text-coral-500 shrink-0 mt-0.5" />
                        <p className="font-mono text-xs text-coral-600">{content.exercise.errorMessage}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
