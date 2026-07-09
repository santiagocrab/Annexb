interface ProgressBarProps {
  value: number;
  className?: string;
  showLabel?: boolean;
}

export function ProgressBar({ value, className = '', showLabel = true }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const color = clamped >= 80 ? 'bg-emerald-500' : clamped >= 50 ? 'bg-gold-500' : 'bg-navy-400';
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${clamped}%` }} />
      </div>
      {showLabel && <span className="text-xs font-medium text-gray-600 w-10 text-right">{clamped}%</span>}
    </div>
  );
}
