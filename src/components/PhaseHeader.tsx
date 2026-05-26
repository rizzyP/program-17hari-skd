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
      'border border-white/[0.06]',
      PHASE_BG[phase.color],
    )}>
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-24 h-full opacity-20 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at right top, ${PHASE_ACCENT[phase.color]}, transparent 70%)` }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center text-lg flex-shrink-0', PHASE_BG[phase.color])}>
            {phase.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className={cn('font-display font-bold text-sm tracking-wide', PHASE_TEXT[phase.color])}>
                Fase {phase.id} — {phase.name}
              </h3>
              {isDone && (
                <span className="text-[10px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded-full font-semibold">
                  ✓ Done
                </span>
              )}
            </div>
            <p className="text-white/40 text-[11px] mt-0.5">{phase.fullName} · Hari {phase.days[0]}–{phase.days[phase.days.length - 1]}</p>
          </div>
        </div>

        <div className="text-right flex-shrink-0">
          <span className={cn('text-sm font-bold font-display', PHASE_TEXT[phase.color])}>
            {completedCount}<span className="text-white/20">/{totalDays}</span>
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
