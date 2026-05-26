import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, ChevronRight, Zap } from 'lucide-react';
import type { DayData } from '../data/curriculum';
import { TYPE_LABELS, TYPE_ICONS } from '../data/curriculum';
import { cn, PHASE_BORDER, PHASE_TEXT, PHASE_ACCENT, TYPE_COLOR } from '../lib/utils';

interface DayCardProps {
  day: DayData;
  isCompleted: boolean;
  onToggle: (id: number) => void;
  animationDelay?: number;
}

export function DayCard({ day, isCompleted, onToggle, animationDelay = 0 }: DayCardProps) {
  const isAPS = day.type === 'aps';
  const isTryout = day.type === 'tryout';
  const isFinal = day.type === 'strategi';

  return (
    <div
      className={cn(
        'day-card relative group',
        'glass-card rounded-xl border-l-[3px] overflow-hidden',
        'hover:border-l-4 transition-all duration-200 cursor-pointer',
        PHASE_BORDER[day.color],
        isAPS && 'aps-shimmer',
      )}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {/* APS / Special glow line */}
      {(isAPS || isFinal) && (
        <div
          className="absolute top-0 right-0 w-32 h-full opacity-10"
          style={{ background: `radial-gradient(ellipse at right, ${PHASE_ACCENT[day.color]}, transparent)` }}
        />
      )}

      <div className="flex items-center gap-3 p-3.5">
        {/* Day number bubble */}
        <div className={cn(
          'flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold font-display transition-colors',
          isCompleted
            ? 'bg-green-50 text-green-600 border border-green-200'
            : cn('text-[#86868B]', `bg-[#F5F5F7] group-hover:bg-gray-200 border border-black/5`),
        )}>
          {isCompleted ? <CheckCircle2 className="w-4 h-4 text-green-600" /> : day.id}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            {/* Type badge */}
            <span className={cn('inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full uppercase tracking-wide border border-black/5', TYPE_COLOR[day.type])}>
              {isAPS ? <Zap className="w-2.5 h-2.5" /> : <span>{TYPE_ICONS[day.type]}</span>}
              {TYPE_LABELS[day.type]}
            </span>
          </div>
          <p className={cn(
            'font-semibold text-sm leading-snug',
            isCompleted ? 'text-[#86868B]/70 line-through' : 'text-[#1D1D1F]',
          )}>
            {day.title}
          </p>
          {day.highlight && (
            <p className="text-[11px] text-[#86868B] mt-0.5 truncate">{day.highlight}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggle(day.id); }}
            className="p-1.5 rounded-lg hover:bg-black/5 transition-colors"
            title={isCompleted ? 'Tandai belum selesai' : 'Tandai selesai'}
          >
            {isCompleted
              ? <CheckCircle2 className="w-4 h-4 text-green-600" />
              : <Circle className={cn('w-4 h-4', PHASE_TEXT[day.color], 'opacity-40 group-hover:opacity-100')} />
            }
          </button>
          <Link
            to={`/day/${day.id}`}
            className={cn(
              'p-1.5 rounded-lg transition-all',
              `hover:bg-black/5`,
            )}
          >
            <ChevronRight className="w-4 h-4 text-black/30 group-hover:text-black/60" />
          </Link>
        </div>
      </div>

      {/* Bottom progress line for completed */}
      {isCompleted && (
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />
      )}
    </div>
  );
}
