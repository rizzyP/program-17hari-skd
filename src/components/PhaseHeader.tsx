import type { PhaseData } from '../data/curriculum';
import { getDaysByPhase } from '../data/curriculum';
import { cn, PHASE_ACCENT, PHASE_TEXT, PHASE_BG } from '../lib/utils';
import { ProgressBar } from './ProgressIndicators';

interface PhaseHeaderProps {
  phase: PhaseData;
  completedCount: number;
}

export function PhaseHeader({ phase, completedCount }: PhaseHeaderProps) {
  const totalDays = phase.days.length;
  const percent = Math.round((completedCount / totalDays) * 100);
  const isDone = completedCount === totalDays;

  return (
    <div className={cn(
      'relative rounded-xl p-4 mb-2 overflow-hidden',
      'border border-black/5',
      PHASE_BG[phase.color],
    )}>
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-24 h-full opacity-10 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at right top, ${PHASE_ACCENT[phase.color]}, transparent 70%)` }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-lg flex-shrink-0 bg-white shadow-sm border border-black/5')}>
            {phase.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className={cn('font-display font-bold text-sm tracking-wide', PHASE_TEXT[phase.color])}>
                Fase {phase.id} — {phase.name}
              </h3>
              {isDone && (
                <span className="text-[10px] bg-green-50 text-green-600 border border-green-200 px-1.5 py-0.5 rounded-full font-semibold">
                  ✓ Done
                </span>
              )}
            </div>
            <p className="text-[#86868B] text-[11px] mt-0.5">{phase.fullName} · Hari {phase.days[0]}–{phase.days[phase.days.length - 1]}</p>
          </div>
        </div>

        <div className="text-right flex-shrink-0 z-10">
          <span className={cn('text-sm font-bold font-display', PHASE_TEXT[phase.color])}>
            {completedCount}<span className="text-black/20 font-medium">/{totalDays}</span>
          </span>
        </div>
      </div>

      {totalDays > 1 && (
        <div className="mt-3">
          <ProgressBar percent={percent} color={PHASE_ACCENT[phase.color]} />
        </div>
      )}
    </div>
  );
}
