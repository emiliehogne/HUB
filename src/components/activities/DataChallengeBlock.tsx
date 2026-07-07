import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { QuizBlock } from './QuizBlock';
import type { DataChallengeActivityContent } from '../../types';

export function DataChallengeBlock({
  content,
  onComplete,
  alreadyComplete,
}: {
  content: DataChallengeActivityContent;
  onComplete: () => void;
  alreadyComplete: boolean;
}) {
  return (
    <div>
      <div className="rounded-xl border border-mist-100 p-4 mb-5 bg-gradient-to-br from-mist-50 to-white">
        <p className="text-xs font-semibold text-ink-500 mb-3">Unit: {content.unit}</p>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            {content.chartType === 'area' ? (
              <AreaChart data={content.data}>
                <defs>
                  <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00B8C4" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#00B8C4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F6" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#5A6B74' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#5A6B74' }} axisLine={false} tickLine={false} width={36} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #EEF2F6', fontSize: 12 }} />
                <Area type="monotone" dataKey="value" stroke="#00B8C4" strokeWidth={2.5} fill="url(#chartFill)" />
              </AreaChart>
            ) : content.chartType === 'line' ? (
              <LineChart data={content.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F6" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#5A6B74' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#5A6B74' }} axisLine={false} tickLine={false} width={36} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #EEF2F6', fontSize: 12 }} />
                <Line type="monotone" dataKey="value" stroke="#00B8C4" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            ) : (
              <BarChart data={content.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F6" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#5A6B74' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#5A6B74' }} axisLine={false} tickLine={false} width={36} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #EEF2F6', fontSize: 12 }} />
                <Bar dataKey="value" fill="#00B8C4" radius={[6, 6, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
      <QuizBlock questions={[content.question]} onComplete={onComplete} alreadyComplete={alreadyComplete} />
    </div>
  );
}
