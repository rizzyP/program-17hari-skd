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
      <header className="relative overflow-hidden px-5 pt-12 pb-8 bg-white border-b border-black/5">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-black/5 bg-[#F5F5F7] text-xs font-semibold text-[#86868B] uppercase tracking-widest mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] animate-pulse-slow inline-block" />
          Metode A.P.S.
        </div>

        {/* Title */}
        <h1 className="font-display font-bold text-3xl leading-tight text-[#1D1D1F] mb-2 tracking-tight">
          Program <span style={{ color: '#0071E3' }}>17 Hari</span><br />Lulus SKD CPNS
        </h1>
        <p className="text-sm text-[#86868B] mb-7">
          Amati · Pola · Sikat — panduan belajar terstruktur
        </p>

        {/* Progress card */}
        <div className="bg-[#F5F5F7] rounded-2xl p-4 flex items-center gap-4 border border-black/5">
          <div className="relative flex-shrink-0">
            <ProgressRing percent={completionPercent} size={60} stroke={5} color="#0071E3" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display font-bold text-sm text-[#1D1D1F]">{completionPercent}%</span>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-display font-bold text-lg text-[#1D1D1F]">{completedCount}</span>
              <span className="text-[#86868B] text-sm">/ 17 hari selesai</span>
            </div>
            <ProgressBar percent={completionPercent} showLabel={false} />
            <p className="text-[11px] text-[#86868B] mt-1.5">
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
      <div className="px-5 my-4">
        <div className="flex gap-1.5 flex-wrap">
          {PHASES.map(phase => (
            <div
              key={phase.id}
              className="flex items-center gap-1 text-[10px] text-[#86868B] px-2.5 py-1 rounded-full bg-[#F5F5F7] border border-black/5 font-medium"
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
          <div className="bg-[#F5F5F7] rounded-2xl p-6 text-center border border-black/5">
            <p className="text-2xl mb-2">🏆</p>
            <p className="font-display font-bold text-lg text-[#0071E3]">17 Hari Tuntas!</p>
            <p className="text-sm text-[#86868B] mt-1">Kamu sudah siap hadapi tes SKD CPNS. Percayai prosesmu!</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="px-5 py-6 border-t border-black/5 text-center">
        <p className="text-[11px] text-[#86868B]">Program 17 Hari Lulus SKD CPNS</p>
        <p className="text-[11px] text-[#86868B]/70 mt-0.5">© FokusCPNS.id — Metode A.P.S.</p>
      </footer>
    </div>
  );
}
