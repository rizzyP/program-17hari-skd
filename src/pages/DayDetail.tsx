import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { CheckCircle2, Circle, ChevronLeft, ChevronRight, BookOpen, Zap, Target, BarChart3, Flame } from 'lucide-react';
import { getDayById, TYPE_LABELS } from '../data/curriculum';
import { CURRICULUM } from '../data/curriculum';
import { useProgress } from '../hooks/useProgress';
import { cn, PHASE_ACCENT, PHASE_TEXT, PHASE_BORDER, PHASE_BG, TYPE_COLOR } from '../lib/utils';

const TYPE_ICON_COMPONENT: Record<string, React.FC<{ className?: string }>> = {
  belajar: ({ className }) => <BookOpen className={className} />,
  praktik: ({ className }) => <Target className={className} />,
  evaluasi: ({ className }) => <BarChart3 className={className} />,
  aps: ({ className }) => <Zap className={className} />,
  tryout: ({ className }) => <Target className={className} />,
  strategi: ({ className }) => <Flame className={className} />,
};

export function DayDetail() {
  const { dayId } = useParams<{ dayId: string }>();
  const navigate = useNavigate();
  const { isCompleted, toggleDay } = useProgress();
  const contentRef = useRef<HTMLDivElement>(null);

  const id = parseInt(dayId || '1');
  const day = getDayById(id);
  const prevDay = CURRICULUM.find(d => d.id === id - 1);
  const nextDay = CURRICULUM.find(d => d.id === id + 1);

  // Scroll to top when day changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!day) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
        <p className="text-white/60">Hari tidak ditemukan.</p>
        <Link to="/" className="text-orange-400 underline text-sm">← Kembali ke beranda</Link>
      </div>
    );
  }

  const completed = isCompleted(day.id);
  const TypeIcon = TYPE_ICON_COMPONENT[day.type];
  const accent = PHASE_ACCENT[day.color];

  // Render content from TypeScript string as HTML-like display
  const renderContent = () => {
    const lines = day.content.trim().split('\n');
    let html = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.startsWith('# ')) {
        html += `<h1 class="text-xl font-display font-bold text-white mt-6 mb-3">${line.slice(2)}</h1>`;
      } else if (line.startsWith('## ')) {
        html += `<h2 class="text-base font-display font-bold text-white/90 mt-5 mb-2 border-l-2 pl-3" style="border-color:${accent}">${line.slice(3)}</h2>`;
      } else if (line.startsWith('### ')) {
        html += `<h3 class="text-sm font-semibold text-white/80 mt-4 mb-1.5">${line.slice(4)}</h3>`;
      } else if (line.startsWith('#### ')) {
        html += `<h4 class="text-sm font-semibold text-white/70 mt-3 mb-1">${line.slice(5)}</h4>`;
      } else if (line.startsWith('> ')) {
        html += `<blockquote class="border-l-2 pl-3 py-1 my-2 text-sm text-white/50 italic" style="border-color:${accent}">${line.slice(2)}</blockquote>`;
      } else if (line.startsWith('```')) {
        // Start code block — collect until closing ```
        let code = '';
        i++;
        while (i < lines.length && !lines[i].startsWith('```')) {
          code += lines[i] + '\n';
          i++;
        }
        html += `<pre class="bg-white/5 border border-white/10 rounded-lg p-3 my-3 text-xs text-white/70 overflow-x-auto whitespace-pre-wrap font-mono">${code.trim()}</pre>`;
      } else if (line.startsWith('| ')) {
        // Table — collect rows
        let tableHtml = '<div class="overflow-x-auto my-3"><table class="w-full text-xs border-collapse">';
        let firstRow = true;
        while (i < lines.length && lines[i].startsWith('|')) {
          const row = lines[i];
          if (row.match(/^\|[\s\-:]+\|/)) {
            i++;
            continue; // separator row
          }
          const cells = row.split('|').filter((_, idx) => idx > 0 && idx < row.split('|').length - 1).map(c => c.trim());
          if (firstRow) {
            tableHtml += '<thead><tr>' + cells.map(c => `<th class="px-2 py-1.5 text-left font-semibold border border-white/10 bg-white/5 text-white/80">${c}</th>`).join('') + '</tr></thead><tbody>';
            firstRow = false;
          } else {
            tableHtml += '<tr>' + cells.map(c => `<td class="px-2 py-1.5 border border-white/[0.06] text-white/60">${c}</td>`).join('') + '</tr>';
          }
          i++;
        }
        i--; // will be incremented by outer loop
        tableHtml += '</tbody></table></div>';
        html += tableHtml;
      } else if (line.match(/^[\-\*] /)) {
        html += `<li class="text-sm text-white/65 ml-4 list-disc my-0.5">${line.slice(2)}</li>`;
      } else if (line.match(/^\d+\. /)) {
        const text = line.replace(/^\d+\.\s/, '');
        html += `<li class="text-sm text-white/65 ml-4 list-decimal my-0.5">${text}</li>`;
      } else if (line.match(/^- \[ \]/)) {
        html += `<li class="text-sm text-white/65 ml-4 list-none flex items-center gap-1.5 my-0.5"><span class="w-3.5 h-3.5 border border-white/30 rounded inline-block flex-shrink-0"></span>${line.slice(6)}</li>`;
      } else if (line.startsWith('---')) {
        html += `<hr class="my-4 border-white/[0.08]">`;
      } else if (line.trim() === '') {
        html += '<div class="my-1.5"></div>';
      } else {
        // Bold, inline code, etc.
        const processed = line
          .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white/90 font-semibold">$1</strong>')
          .replace(/\*(.+?)\*/g, '<em class="text-white/60 italic">$1</em>')
          .replace(/`(.+?)`/g, '<code class="bg-white/10 text-orange-300 px-1.5 py-0.5 rounded text-xs font-mono">$1</code>');
        html += `<p class="text-sm text-white/65 leading-relaxed">${processed}</p>`;
      }
    }

    return html;
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      {/* Sticky top nav */}
      <nav className="sticky top-0 z-20 glass-card border-b border-white/[0.06] px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => navigate('/')}
          className="p-2 rounded-lg hover:bg-white/10 transition-colors flex-shrink-0"
        >
          <ChevronLeft className="w-4 h-4 text-white/60" />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={cn('text-[10px] font-bold uppercase tracking-widest', PHASE_TEXT[day.color])}>
              Hari {day.id} · Fase {day.phase}
            </span>
          </div>
          <p className="text-sm font-semibold text-white/80 truncate leading-tight mt-0.5">{day.title}</p>
        </div>

        <button
          onClick={() => toggleDay(day.id)}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex-shrink-0',
            completed
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-white/5 text-white/50 border border-white/10 hover:bg-white/10',
          )}
        >
          {completed
            ? <><CheckCircle2 className="w-3 h-3" /> Selesai</>
            : <><Circle className="w-3 h-3" /> Tandai</>
          }
        </button>
      </nav>

      {/* Hero day header */}
      <div
        className="relative px-5 pt-6 pb-5 overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${accent}18 0%, transparent 60%)` }}
      >
        <div className="absolute top-0 right-0 w-40 h-40 opacity-10 pointer-events-none"
          style={{ background: `radial-gradient(circle, ${accent}, transparent 70%)` }} />

        <div className={cn('inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-3', TYPE_COLOR[day.type])}>
          {TypeIcon && <TypeIcon className="w-3 h-3" />}
          {TYPE_LABELS[day.type]}
        </div>

        <h1 className="font-display font-bold text-2xl text-white leading-tight mb-1">{day.title}</h1>
        <p className="text-sm text-white/50">{day.subtitle}</p>
      </div>

      {/* Thin accent line */}
      <div className="h-[1px] mx-5 rounded" style={{ background: `linear-gradient(90deg, ${accent}60, transparent)` }} />

      {/* Main content */}
      <article
        ref={contentRef}
        className="px-5 py-5"
        dangerouslySetInnerHTML={{ __html: renderContent() }}
      />

      {/* Bottom navigation */}
      <div className="px-4 pb-8 pt-4 border-t border-white/[0.06] flex gap-3">
        {prevDay ? (
          <Link
            to={`/day/${prevDay.id}`}
            className="flex-1 flex items-center gap-2.5 p-3.5 rounded-xl glass-card hover:bg-white/10 transition-all group"
          >
            <ChevronLeft className="w-4 h-4 text-white/30 group-hover:text-white/60 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-[10px] text-white/30 uppercase tracking-wide">Sebelumnya</p>
              <p className="text-sm font-semibold text-white/60 truncate">Hari {prevDay.id}: {prevDay.title}</p>
            </div>
          </Link>
        ) : <div className="flex-1" />}

        {nextDay ? (
          <Link
            to={`/day/${nextDay.id}`}
            className="flex-1 flex items-center justify-end gap-2.5 p-3.5 rounded-xl glass-card hover:bg-white/10 transition-all group"
          >
            <div className="text-right min-w-0">
              <p className="text-[10px] text-white/30 uppercase tracking-wide">Selanjutnya</p>
              <p className="text-sm font-semibold text-white/60 truncate">Hari {nextDay.id}: {nextDay.title}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-white/60 flex-shrink-0" />
          </Link>
        ) : (
          <div
            className="flex-1 p-3.5 rounded-xl text-center flex flex-col items-center justify-center"
            style={{ background: 'rgba(255,92,26,0.1)', border: '1px solid rgba(255,92,26,0.25)' }}
          >
            <p className="text-sm font-bold text-orange-400">🎉 Program Selesai!</p>
            <p className="text-[11px] text-orange-300/60 mt-0.5">Semangat tes CPNS-nya!</p>
          </div>
        )}
      </div>
    </div>
  );
}
