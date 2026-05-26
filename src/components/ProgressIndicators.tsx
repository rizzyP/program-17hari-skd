import { cn } from '../lib/utils';

interface ProgressRingProps {
  percent: number;
  size?: number;
  stroke?: number;
  color?: string;
}

export function ProgressRing({ percent, size = 64, stroke = 5, color = '#ff5c1a' }: ProgressRingProps) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;

  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.25,0.46,0.45,0.94)' }}
      />
    </svg>
  );
}

interface ProgressBarProps {
  percent: number;
  color?: string;
  className?: string;
  showLabel?: boolean;
}

export function ProgressBar({ percent, color = '#ff5c1a', className, showLabel = false }: ProgressBarProps) {
  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-white/50">Progress</span>
          <span className="font-semibold" style={{ color }}>{percent}%</span>
        </div>
      )}
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full progress-fill"
          style={{ width: `${percent}%`, background: `linear-gradient(90deg, ${color}88, ${color})` }}
        />
      </div>
    </div>
  );
}
