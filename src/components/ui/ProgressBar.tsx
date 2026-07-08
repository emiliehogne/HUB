export function ProgressBar({
  value,
  colorClass = 'bg-ocean-700',
  trackClass = 'bg-mist-100',
  height = 'h-2',
}: {
  value: number;
  colorClass?: string;
  trackClass?: string;
  height?: string;
}) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className={`w-full ${height} ${trackClass} rounded-full overflow-hidden`}>
      <div
        className={`${height} ${colorClass} rounded-full transition-all duration-700 ease-out`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
