import { CURRICULUM, PHASES, getDaysByPhase } from '../data/curriculum';
import { DayCard } from '../components/DayCard';
import { PhaseHeader } from '../components/PhaseHeader';
import { ProgressRing, ProgressBar } from '../components/ProgressIndicators';
import { useProgress } from '../hooks/useProgress';
import { cn } from '../lib/utils';

export function Home() {
  const { toggleDay, isCompleted, completedCount, completionPercent } = useProgress();

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>

      {/* ═══════════════════════════════════ HERO ═══════════════════════════════════ */}
      <header className="relative overflow-hidden px-5 pt-12 pb-8">
        {/* Background grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Background glow */}
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #ff5c1a, transparent 70%)', transform: 'translate(-30%, -30%)' }} />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-white/60 uppercase tracking-widest mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse-slow inline-block" />
          Metode A.P.S.
        </div>

        {/* Title */}
        <h1 className="font-display font-bold text-3xl leading-tight text-white mb-2">
          Program <span style={{ color: '#ff5c1a' }}>17 Hari</span><br />Lulus SKD CPNS
        </h1>
        <p className="text-sm text-white/40 mb-7">
          Amati · Pola · Sikat — metode terstruktur dari FokusCPNS.id
        </p>

        {/* Progress card */}
        <div className="glass-card rounded-2xl p-4 flex items-center gap-4">
          <div className="relative flex-shrink-0">
            <ProgressRing percent={completionPercent} size={60} stroke={5} color="#ff5c1a" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display font-bold text-sm text-white">{completionPercent}%</span>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-display font-bold text-lg text-white">{completedCount}</span>
              <span className="text-white/30 text-sm">/ 17 hari selesai</span>
            </div>
            <ProgressBar percent={completionPercent} showLabel={false} />
            <p className="text-[11px] text-white/35 mt-1.5">
              {completedCount === 0
                ? 'Mulai dari Hari 1 — langkah pertama adalah yang terpenting'
                : completedCount === 17
                ? '🎉 Semua selesai! Selamat tes CPNS-nya!'
                : `${17 - completedCount} hari lagi menuju kesiapan penuh`
              }
            </p>
          </div>
        </div>
      </header>

      {/* ══════════════════════════════ PHASE LEGEND ══════════════════════════════ */}
      <div className="px-5 mb-2">
        <div className="flex gap-1.5 flex-wrap">
          {PHASES.map(phase => (
            <div
              key={phase.id}
              className="flex items-center gap-1 text-[10px] text-white/40 px-2 py-1 rounded-full bg-white/5"
            >
              <span>{phase.icon}</span>
              <span>Fase {phase.id}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════ CURRICULUM ═══════════════════════════════ */}
      <main className="px-4 pb-12 space-y-6 mt-4">
        {PHASES.map((phase) => {
          const phaseDays = getDaysByPhase(phase.id);
          const completedInPhase = phaseDays.filter(d => isCompleted(d.id)).length;

          return (
            <section key={phase.id}>
              <PhaseHeader phase={phase} completedCount={completedInPhase} />

              <div className="space-y-1.5 relative pl-0">
                {phaseDays.map((day, idx) => (
                  <DayCard
                    key={day.id}
                    day={day}
                    isCompleted={isCompleted(day.id)}
                    onToggle={toggleDay}
                    animationDelay={idx * 60}
                  />
                ))}
              </div>
            </section>
          );
        })}

        {/* Footer callout */}
        {completedCount === 17 && (
          <div className="rounded-2xl p-6 text-center" style={{ background: 'rgba(255,92,26,0.08)', border: '1px solid rgba(255,92,26,0.2)' }}>
            <p className="text-2xl mb-2">🏆</p>
            <p className="font-display font-bold text-lg text-orange-400">17 Hari Tuntas!</p>
            <p className="text-sm text-white/50 mt-1">Kamu sudah siap hadapi tes SKD CPNS. Percayai prosesmu!</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="px-5 py-6 border-t border-white/[0.06] text-center">
        <p className="text-[11px] text-white/25">Program 17 Hari Lulus SKD CPNS</p>
        <p className="text-[11px] text-white/20 mt-0.5">© FokusCPNS.id — Metode A.P.S.</p>
      </footer>
    </div>
  );
}
