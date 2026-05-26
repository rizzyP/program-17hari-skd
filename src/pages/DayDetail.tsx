import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Circle, ChevronLeft, ChevronRight, BookOpen, Zap, Target, BarChart3, Flame, Award, HelpCircle, AlertTriangle, ArrowRight, RotateCcw } from 'lucide-react';
import { getDayById, TYPE_LABELS } from '../data/curriculum';
import { CURRICULUM } from '../data/curriculum';
import { useProgress } from '../hooks/useProgress';
import { cn, PHASE_ACCENT, PHASE_TEXT, PHASE_BORDER, PHASE_BG, TYPE_COLOR } from '../lib/utils';
import { twkSubsections } from '../data/twkSubsections';
import { tryoutChapter1Questions } from '../data/tryoutChapter1';
import { tryoutChapter2Questions } from '../data/tryoutChapter2';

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

  // Quiz-specific states
  const [quizState, setQuizState] = useState<'selecting' | 'testing' | 'submitted'>('selecting');
  const [activeSubsection, setActiveSubsection] = useState<any>(null);
  const [activeSubtest, setActiveSubtest] = useState<any>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  
  // Results dashboard state
  const [quizResults, setQuizResults] = useState<any>(null);

  // Load results on day change or mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const saved = localStorage.getItem('twk_quiz_results');
    if (saved) {
      const results = JSON.parse(saved);
      setQuizResults(results);
      if (id === 2) {
        setQuizState('submitted');
      }
    } else {
      setQuizResults(null);
      if (id === 2) {
        setQuizState('selecting');
      }
    }
  }, [id]);

  if (!day) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
        <p className="text-[#86868B]">Hari tidak ditemukan.</p>
        <Link to="/" className="text-[#0071E3] underline text-sm">← Kembali ke beranda</Link>
      </div>
    );
  }

  const completed = isCompleted(day.id);
  const TypeIcon = TYPE_ICON_COMPONENT[day.type];
  const accent = PHASE_ACCENT[day.color];

  // Start the quiz
  const startQuiz = (subsection: any, subtest: any) => {
    setActiveSubsection(subsection);
    setActiveSubtest(subtest);
    setCurrentQuestionIdx(0);
    setUserAnswers({});
    setQuizState('testing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Submit the quiz
  const submitQuiz = () => {
    if (!activeSubtest) return;

    let correctCount = 0;
    activeSubtest.questions.forEach((q: any) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const results = {
      subsectionId: activeSubsection.id,
      subsectionTitle: activeSubsection.title,
      subtestId: activeSubtest.id,
      subtestTitle: activeSubtest.title,
      answers: userAnswers,
      score: correctCount,
      total: activeSubtest.questions.length,
      timestamp: Date.now(),
    };

    localStorage.setItem('twk_quiz_results', JSON.stringify(results));
    setQuizResults(results);
    setQuizState('submitted');
    
    // Auto-complete Day 2
    if (!completed) {
      toggleDay(day.id);
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset the quiz
  const resetQuiz = () => {
    localStorage.removeItem('twk_quiz_results');
    setQuizResults(null);
    setActiveSubsection(null);
    setActiveSubtest(null);
    setUserAnswers({});
    setCurrentQuestionIdx(0);
    setQuizState('selecting');
    if (id === 3) {
      navigate('/day/2');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Tryout States (Day 13 & 15)
  const [tryoutState, setTryoutState] = useState<'info' | 'testing' | 'submitted'>('info');
  const [tryoutAnswers, setTryoutAnswers] = useState<Record<number, string>>({});
  const [tryoutTimeRemaining, setTryoutTimeRemaining] = useState(6000);
  const [tryoutIdx, setTryoutIdx] = useState(0);
  const [tryoutFilterType, setTryoutFilterType] = useState<'all' | 'twk' | 'tiu' | 'tkp'>('all');
  const [evalFilterType, setEvalFilterType] = useState<'all' | 'wrong' | 'twk' | 'tiu' | 'tkp'>('wrong');

  const tryoutQuestions = id === 13 ? tryoutChapter1Questions : (id === 15 ? tryoutChapter2Questions : []);

  // Sync state with localStorage for Day 13 and Day 15
  useEffect(() => {
    if (id === 13 || id === 15) {
      const savedAnswers = localStorage.getItem(`tryout_${id}_answers`);
      const savedSubmitted = localStorage.getItem(`tryout_${id}_submitted`);
      const savedTime = localStorage.getItem(`tryout_${id}_time`);
      
      if (savedAnswers) {
        setTryoutAnswers(JSON.parse(savedAnswers));
      } else {
        setTryoutAnswers({});
      }

      if (savedSubmitted === 'true') {
        setTryoutState('submitted');
      } else {
        setTryoutState(savedAnswers ? 'testing' : 'info');
      }

      if (savedTime) {
        setTryoutTimeRemaining(parseInt(savedTime));
      } else {
        setTryoutTimeRemaining(6000);
      }
      setTryoutIdx(0);
    }
  }, [id]);

  // Keep remaining time in local storage
  useEffect(() => {
    if ((id === 13 || id === 15) && tryoutState === 'testing' && tryoutTimeRemaining > 0) {
      const timer = setInterval(() => {
        setTryoutTimeRemaining(prev => {
          const next = prev - 1;
          localStorage.setItem(`tryout_${id}_time`, next.toString());
          if (next <= 0) {
            clearInterval(timer);
            submitTryout();
          }
          return next;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [id, tryoutState, tryoutTimeRemaining]);

  const calculateTryoutScores = (answers: Record<number, string>, questions: any[]) => {
    let twkScore = 0;
    let tiuScore = 0;
    let tkpScore = 0;
    
    questions.forEach(q => {
      const ans = answers[q.id];
      if (!ans) return;
      
      if (q.type === 'twk') {
        if (ans === q.correctAnswer) twkScore += 5;
      } else if (q.type === 'tiu') {
        if (ans === q.correctAnswer) tiuScore += 5;
      } else if (q.type === 'tkp') {
        const option = q.options.find((opt: any) => opt.key === ans);
        if (option && option.score !== undefined) {
          tkpScore += option.score;
        }
      }
    });
    
    const totalScore = twkScore + tiuScore + tkpScore;
    
    return {
      twk: twkScore,
      tiu: tiuScore,
      tkp: tkpScore,
      total: totalScore,
      passing: {
        twk: twkScore >= 65,
        tiu: tiuScore >= 80,
        tkp: tkpScore >= 36,
        total: totalScore >= 181 && twkScore >= 65 && tiuScore >= 80 && tkpScore >= 36
      }
    };
  };

  const submitTryout = (forceAnswers?: Record<number, string>) => {
    const finalAnswers = forceAnswers || tryoutAnswers;
    const scores = calculateTryoutScores(finalAnswers, tryoutQuestions);
    
    const results = {
      answers: finalAnswers,
      scores,
      timeRemaining: tryoutTimeRemaining,
      timestamp: Date.now()
    };
    
    localStorage.setItem(`tryout_${id}_results`, JSON.stringify(results));
    localStorage.setItem(`tryout_${id}_submitted`, 'true');
    setTryoutState('submitted');
    
    if (!completed) {
      toggleDay(id);
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetTryout = () => {
    localStorage.removeItem(`tryout_${id}_answers`);
    localStorage.removeItem(`tryout_${id}_submitted`);
    localStorage.removeItem(`tryout_${id}_time`);
    localStorage.removeItem(`tryout_${id}_results`);
    setTryoutAnswers({});
    setTryoutTimeRemaining(6000);
    setTryoutIdx(0);
    setTryoutState('info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const generateActionPlan = (scores: any, sortedWeaknesses: any[]) => {
    const plans: string[] = [];
    if (!scores.passing.twk) {
      plans.push("Tingkatkan hafalan Pilar Negara dan bela negara. Tinjau kembali materi UUD 1945 secara periodik.");
    }
    if (!scores.passing.tiu) {
      plans.push("Latih terus kecepatan berhitung cepat (TIU Numerik) dan logika silogisme/analitis.");
    }
    if (!scores.passing.tkp) {
      plans.push("Gunakan trik A.P.S. TKP untuk selalu berorientasi pada integritas tinggi dan pelayanan publik.");
    }
    
    // Add topic specific recommendations
    if (sortedWeaknesses.length > 0) {
      const topWeak = sortedWeaknesses[0];
      plans.push(`Fokus belajar topik "${topWeak.topic}" (${topWeak.type.toUpperCase()}) karena mencatat ${topWeak.wrongCount} kesalahan dari ${topWeak.totalCount} soal.`);
    }
    if (sortedWeaknesses.length > 1) {
      const secondWeak = sortedWeaknesses[1];
      plans.push(`Lakukan drill soal mandiri pada topik "${secondWeak.topic}" (${secondWeak.type.toUpperCase()}) untuk menutup celah nilai.`);
    }
    
    if (plans.length === 0) {
      plans.push("Hasil Anda luar biasa! Pertahankan konsistensi latihan dan fokus pada manajemen waktu agar tetap fit pada hari-H.");
    }
    return plans;
  };

  // Render inline styles inside strings (markdown replacement)
  const processInlineStyles = (text: string) => {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong class="text-[#1D1D1F] font-semibold">$1</strong>')
      .replace(/\*(.+?)\*/g, '<em class="text-[#86868B] italic">$1</em>')
      .replace(/`(.+?)`/g, '<code class="bg-black/5 text-[#0071E3] px-1.5 py-0.5 rounded text-xs font-mono">$1</code>');
  };

  // Render structured A.P.S. explanation
  const renderExplanation = (explanation: string) => {
    const parts = explanation.split('|').map(p => p.trim());
    return (
      <div className="mt-3 bg-amber-50/50 border border-amber-200/50 rounded-xl p-3.5 space-y-2 text-xs">
        <p className="font-semibold text-amber-800 flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> Pembahasan A.P.S.
        </p>
        <div className="space-y-2 text-amber-950 leading-relaxed">
          {parts.map((part, idx) => {
            if (part.startsWith('AMATI:')) {
              return (
                <div key={idx}>
                  <strong className="text-amber-800 font-bold">🔍 AMATI (Analisis Soal):</strong> {part.replace('AMATI:', '').trim()}
                </div>
              );
            } else if (part.startsWith('POLA:')) {
              return (
                <div key={idx}>
                  <strong className="text-amber-800 font-bold">📐 POLA (Teori & Aturan):</strong> {part.replace('POLA:', '').trim()}
                </div>
              );
            } else if (part.startsWith('SIKAT:')) {
              return (
                <div key={idx}>
                  <strong className="text-amber-800 font-bold">🚀 SIKAT (Trik & Kunci):</strong> {part.replace('SIKAT:', '').trim()}
                </div>
              );
            } else {
              return <div key={idx}>{part}</div>;
            }
          })}
        </div>
      </div>
    );
  };

  // Render normal content from TypeScript string as HTML-like display
  const renderContent = () => {
    const lines = day.content.trim().split('\n');
    let html = '';
    let inOl = false;
    let inUl = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      const isOlItem = !!line.match(/^\d+\. /);
      const isUlItem = !!line.match(/^[\-\*] /);
      const isTodoItem = !!line.match(/^- \[ \]/);

      if (inOl && !isOlItem) {
        html += '</ol>';
        inOl = false;
      }
      if (inUl && !isUlItem && !isTodoItem) {
        html += '</ul>';
        inUl = false;
      }

      if (line.startsWith('# ')) {
        html += `<h1 class="text-xl font-display font-bold text-[#1D1D1F] mt-6 mb-3">${line.slice(2)}</h1>`;
      } else if (line.startsWith('## ')) {
        html += `<h2 class="text-base font-display font-bold text-[#1D1D1F] mt-5 mb-2 border-l-2 pl-3" style="border-color:${accent}">${line.slice(3)}</h2>`;
      } else if (line.startsWith('### ')) {
        html += `<h3 class="text-sm font-semibold text-[#1D1D1F] mt-4 mb-1.5">${line.slice(4)}</h3>`;
      } else if (line.startsWith('#### ')) {
        html += `<h4 class="text-sm font-semibold text-[#86868B] mt-3 mb-1">${line.slice(5)}</h4>`;
      } else if (line.startsWith('> ')) {
        html += `<blockquote class="border-l-2 pl-3 py-1 my-2 text-sm text-[#86868B] italic" style="border-color:${accent}">${processInlineStyles(line.slice(2))}</blockquote>`;
      } else if (line.startsWith('```')) {
        let code = '';
        i++;
        while (i < lines.length && !lines[i].startsWith('```')) {
          code += lines[i] + '\n';
          i++;
        }
        html += `<pre class="bg-[#F5F5F7] border border-black/5 rounded-lg p-3 my-3 text-xs text-[#86868B] overflow-x-auto whitespace-pre-wrap font-mono">${code.trim()}</pre>`;
      } else if (line.startsWith('| ')) {
        let tableHtml = '<div class="overflow-x-auto my-3"><table class="w-full text-xs border-collapse">';
        let firstRow = true;
        while (i < lines.length && lines[i].startsWith('|')) {
          const row = lines[i];
          if (row.match(/^\|[\s\-:]+\|/)) {
            i++;
            continue;
          }
          const cells = row.split('|').filter((_, idx) => idx > 0 && idx < row.split('|').length - 1).map(c => c.trim());
          if (firstRow) {
            tableHtml += '<thead><tr>' + cells.map(c => `<th class="px-2 py-1.5 text-left font-semibold border border-black/5 bg-[#F5F5F7] text-[#1D1D1F]">${processInlineStyles(c)}</th>`).join('') + '</tr></thead><tbody>';
            firstRow = false;
          } else {
            tableHtml += '<tr>' + cells.map(c => `<td class="px-2 py-1.5 border border-black/5 text-[#86868B]">${processInlineStyles(c)}</td>`).join('') + '</tr>';
          }
          i++;
        }
        i--;
        tableHtml += '</tbody></table></div>';
        html += tableHtml;
      } else if (isOlItem) {
        if (!inOl) {
          html += '<ol class="list-decimal pl-5 my-2 space-y-1">';
          inOl = true;
        }
        const match = line.match(/^(\d+)\.\s+/);
        const num = match ? match[1] : '1';
        const text = line.replace(/^\d+\.\s+/, '');
        html += `<li value="${num}" class="text-sm text-[#1D1D1F]">${processInlineStyles(text)}</li>`;
      } else if (isUlItem) {
        if (!inUl) {
          html += '<ul class="list-disc pl-5 my-2 space-y-1">';
          inUl = true;
        }
        const text = line.replace(/^[\-\*]\s/, '');
        html += `<li class="text-sm text-[#1D1D1F]">${processInlineStyles(text)}</li>`;
      } else if (isTodoItem) {
        if (!inUl) {
          html += '<ul class="pl-5 my-2 space-y-1">';
          inUl = true;
        }
        html += `<li class="text-sm text-[#1D1D1F] list-none flex items-center gap-1.5"><span class="w-3.5 h-3.5 border border-black/20 rounded inline-block flex-shrink-0"></span>${processInlineStyles(line.slice(6))}</li>`;
      } else if (line.startsWith('---')) {
        html += `<hr class="my-4 border-black/5">`;
      } else if (line.trim() === '') {
        html += '<div class="my-1.5"></div>';
      } else {
        html += `<p class="text-sm text-[#1D1D1F] leading-relaxed">${processInlineStyles(line)}</p>`;
      }
    }

    if (inOl) html += '</ol>';
    if (inUl) html += '</ul>';

    return html;
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
      {/* Sticky top nav */}
      <nav className="sticky top-0 z-20 glass-card border-b border-black/5 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => navigate('/')}
          className="p-2 rounded-lg hover:bg-black/5 transition-colors flex-shrink-0"
        >
          <ChevronLeft className="w-4 h-4 text-[#86868B]" />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={cn('text-[10px] font-bold uppercase tracking-widest', PHASE_TEXT[day.color])}>
              Hari {day.id} · Fase {day.phase}
            </span>
          </div>
          <p className="text-sm font-semibold text-[#1D1D1F] truncate leading-tight mt-0.5">{day.title}</p>
        </div>

        <button
          onClick={() => toggleDay(day.id)}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex-shrink-0',
            completed
              ? 'bg-green-50 text-green-600 border border-green-200'
              : 'bg-[#F5F5F7] text-[#86868B] border border-black/5 hover:bg-black/5',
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

        <h1 className="font-display font-bold text-2xl text-[#1D1D1F] leading-tight mb-1">{day.title}</h1>
        <p className="text-sm text-[#86868B]">{day.subtitle}</p>
      </div>

      {/* Thin accent line */}
      <div className="h-[1px] mx-5 rounded" style={{ background: `linear-gradient(90deg, ${accent}60, transparent)` }} />

      {/* Main content conditionally rendered */}
      {id === 2 ? (
        // DAY 2 QUIZ INTERFACE
        <div>
          {quizState === 'selecting' && (
            <div className="px-5 py-6 space-y-6">
              <div className="bg-[#F5F5F7] border border-black/5 rounded-2xl p-4 flex gap-3 items-start">
                <HelpCircle className="w-5 h-5 text-[#0071E3] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1D1D1F]">Pilih Paket Latihan Soal</h3>
                  <p className="text-xs text-[#86868B] mt-1 leading-relaxed">
                    Pilih kategori subtes di bawah ini untuk memulai latihan soal. Anda dapat menjawab soal secara interaktif, dan kunci pembahasan lengkap beserta skor akhir akan terbuka di Hari 3.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {twkSubsections.map(sub => (
                  <div key={sub.id} className="bg-white border border-black/5 rounded-2xl p-4 shadow-sm space-y-3">
                    <div>
                      <h3 className="font-display font-bold text-base text-[#1D1D1F]">{sub.title}</h3>
                      <p className="text-xs text-[#86868B] mt-0.5">{sub.description}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-2 pt-2 border-t border-black/5">
                      {sub.subtests.map(test => (
                        <button
                          key={test.id}
                          onClick={() => startQuiz(sub, test)}
                          className="flex items-center justify-between p-3 rounded-xl bg-[#F5F5F7] border border-black/5 hover:bg-black/10 transition-all text-left group"
                        >
                          <div>
                            <p className="text-xs font-semibold text-[#1D1D1F]">{test.title}</p>
                            <p className="text-[10px] text-[#86868B] mt-0.5">{test.questions.length} Soal</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#86868B] group-hover:text-[#0071E3] group-hover:translate-x-0.5 transition-all" />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {quizState === 'testing' && activeSubtest && (
            <div className="px-5 py-5 space-y-5">
              {/* Quiz header */}
              <div className="flex items-center justify-between bg-[#F5F5F7] border border-black/5 rounded-2xl p-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-[#86868B] uppercase tracking-wider truncate">{activeSubsection?.title}</p>
                  <h3 className="text-xs font-semibold text-[#1D1D1F] truncate">{activeSubtest.title}</h3>
                </div>
                <div className="text-right flex-shrink-0 pl-2">
                  <span className="text-xs font-bold text-[#0071E3]">{currentQuestionIdx + 1}</span>
                  <span className="text-[10px] text-[#86868B]"> / {activeSubtest.questions.length} Soal</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1 bg-black/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#0071E3] transition-all duration-300"
                  style={{ width: `${((currentQuestionIdx + 1) / activeSubtest.questions.length) * 100}%` }}
                />
              </div>

              {/* Question card */}
              {(() => {
                const q = activeSubtest.questions[currentQuestionIdx];
                const selectedKey = userAnswers[q.id];

                return (
                  <div className="space-y-4">
                    {/* Passage if any */}
                    {q.passage && (
                      <div className="bg-[#F5F5F7] border border-black/5 rounded-2xl p-3.5 max-h-48 overflow-y-auto text-xs text-[#86868B] leading-relaxed whitespace-pre-wrap font-sans">
                        {q.passage}
                      </div>
                    )}

                    {/* Question text */}
                    <div className="bg-white border border-black/5 rounded-2xl p-4 shadow-sm space-y-4">
                      <p className="text-sm font-semibold text-[#1D1D1F] leading-relaxed">
                        {currentQuestionIdx + 1}. {q.question}
                      </p>

                      {/* Options list */}
                      <div className="space-y-2">
                        {q.options.map((opt: any) => {
                          const isSelected = selectedKey === opt.key;
                          return (
                            <button
                              key={opt.key}
                              onClick={() => setUserAnswers(prev => ({ ...prev, [q.id]: opt.key }))}
                              className={cn(
                                "w-full flex items-start gap-3 p-3 rounded-xl border transition-all text-left text-xs",
                                isSelected 
                                  ? "bg-blue-50/50 border-[#0071E3] text-[#0071E3]" 
                                  : "bg-white border-black/5 text-[#1D1D1F] hover:bg-[#F5F5F7]"
                              )}
                            >
                              <span className={cn(
                                "w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold flex-shrink-0",
                                isSelected 
                                  ? "bg-[#0071E3] border-[#0071E3] text-white" 
                                  : "border-black/10 text-[#86868B] bg-[#F5F5F7]"
                              )}>
                                {opt.key}
                              </span>
                              <span className="leading-tight pt-0.5">{opt.text}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Quick navigation grid */}
              <div className="bg-white border border-black/5 rounded-2xl p-3 shadow-sm">
                <p className="text-[10px] font-bold text-[#86868B] uppercase tracking-wider mb-2">Navigasi Soal</p>
                <div className="flex gap-1.5 flex-wrap max-h-24 overflow-y-auto p-0.5">
                  {activeSubtest.questions.map((q: any, idx: number) => {
                    const isAnswered = !!userAnswers[q.id];
                    const isActive = currentQuestionIdx === idx;
                    return (
                      <button
                        key={q.id}
                        onClick={() => setCurrentQuestionIdx(idx)}
                        className={cn(
                          "w-7 h-7 rounded-lg text-[10px] font-bold flex items-center justify-center transition-all",
                          isActive
                            ? "bg-[#0071E3] text-white shadow-sm"
                            : isAnswered
                              ? "bg-blue-50 text-[#0071E3] border border-blue-200"
                              : "bg-[#F5F5F7] text-[#86868B] border border-black/5"
                        )}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setCurrentQuestionIdx(prev => Math.max(0, prev - 1))}
                  disabled={currentQuestionIdx === 0}
                  className="flex-1 py-3 px-4 rounded-xl bg-white border border-black/5 text-xs font-semibold text-[#86868B] hover:bg-[#F5F5F7] disabled:opacity-40 transition-colors"
                >
                  Sebelumnya
                </button>
                
                {currentQuestionIdx < activeSubtest.questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentQuestionIdx(prev => prev + 1)}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#0071E3] text-white text-xs font-semibold hover:bg-blue-600 transition-colors"
                  >
                    Berikutnya
                  </button>
                ) : (
                  <button
                    onClick={submitQuiz}
                    className="flex-1 py-3 px-4 rounded-xl bg-green-600 text-white text-xs font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-1"
                  >
                    Kumpulkan
                  </button>
                )}
              </div>
            </div>
          )}

          {quizState === 'submitted' && quizResults && (
            <div className="px-5 py-8 text-center space-y-6">
              <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto border border-green-200">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg text-[#1D1D1F]">Latihan Soal Selesai!</h3>
                <p className="text-xs text-[#86868B] max-w-xs mx-auto leading-relaxed">
                  Jawaban Anda untuk <strong className="text-[#1D1D1F]">{quizResults.subtestTitle}</strong> telah berhasil dikumpulkan.
                </p>
              </div>

              <div className="bg-[#F5F5F7] border border-black/5 rounded-2xl p-4 max-w-sm mx-auto space-y-3">
                <p className="text-[11px] text-[#86868B] leading-relaxed">
                  Kunci jawaban, pembahasan detail (A.P.S.), serta analisis skor Anda diletakkan pada Hari 3 agar Anda dapat mengevaluasi hasil dengan optimal.
                </p>
                <div className="h-[1px] bg-black/5 rounded" />
                <Link
                  to="/day/3"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#0071E3] text-white text-xs font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center gap-1.5"
                >
                  Lihat Hasil di Hari 3 <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <button
                onClick={resetQuiz}
                className="text-xs text-[#86868B] hover:text-[#1D1D1F] transition-colors flex items-center gap-1 mx-auto"
              >
                <RotateCcw className="w-3 h-3" /> Ulangi Tes Lain
              </button>
            </div>
          )}
        </div>
      ) : id === 3 ? (
        // DAY 3 EVALUASI VIEW
        <div className="px-5 py-6 space-y-6">
          {!quizResults ? (
            <div className="bg-white border border-black/5 rounded-2xl p-6 text-center space-y-4 max-w-md mx-auto shadow-sm">
              <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto border border-amber-200">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-sm text-[#1D1D1F]">Evaluasi Belum Tersedia</h3>
                <p className="text-xs text-[#86868B] leading-relaxed">
                  Anda harus mengerjakan latihan soal di Hari 2 terlebih dahulu sebelum melihat hasil evaluasi dan pembahasan materi lengkap.
                </p>
              </div>
              <Link
                to="/day/2"
                className="inline-flex py-2.5 px-5 rounded-xl bg-[#0071E3] text-white text-xs font-semibold hover:bg-blue-600 transition-all shadow-sm"
              >
                Mulai Latihan Hari 2
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Dashboard Score */}
              {(() => {
                const percent = Math.round((quizResults.score / quizResults.total) * 100);
                const isPass = percent >= 65;
                
                return (
                  <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm space-y-4">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="text-[10px] font-bold text-[#86868B] uppercase tracking-wider">{quizResults.subsectionTitle}</p>
                        <h3 className="font-display font-bold text-base text-[#1D1D1F]">{quizResults.subtestTitle}</h3>
                      </div>
                      <span className={cn(
                        "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex-shrink-0",
                        isPass 
                          ? "bg-green-50 text-green-600 border border-green-200"
                          : "bg-red-50 text-red-600 border border-red-200"
                      )}>
                        {isPass ? 'Lulus Passing Grade' : 'Belum Lulus'}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-3 border-t border-black/5 text-center">
                      <div className="bg-[#F5F5F7] rounded-xl p-3">
                        <p className="text-[10px] text-[#86868B] uppercase font-semibold">Skor</p>
                        <p className="text-base font-display font-bold text-[#1D1D1F] mt-0.5">{quizResults.score} <span className="text-[11px] text-[#86868B] font-normal">/ {quizResults.total}</span></p>
                      </div>
                      <div className="bg-[#F5F5F7] rounded-xl p-3">
                        <p className="text-[10px] text-[#86868B] uppercase font-semibold">Akurasi</p>
                        <p className="text-base font-display font-bold text-[#0071E3] mt-0.5">{percent}%</p>
                      </div>
                      <div className="bg-[#F5F5F7] rounded-xl p-3 flex flex-col justify-center items-center">
                        <button
                          onClick={resetQuiz}
                          className="flex items-center gap-1 text-[10px] text-[#86868B] hover:text-[#1D1D1F] font-semibold transition-colors"
                        >
                          <RotateCcw className="w-3 h-3" /> Reset Tes
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Review list */}
              <div className="space-y-4">
                <h3 className="font-display font-bold text-sm text-[#1D1D1F] px-1">Review Soal & Pembahasan</h3>
                
                {(() => {
                  const subsection = twkSubsections.find(s => s.id === quizResults.subsectionId);
                  const subtest = subsection?.subtests.find(t => t.id === quizResults.subtestId);
                  
                  if (!subtest) return <p className="text-xs text-[#86868B]">Data pembahasan tidak ditemukan.</p>;

                  return subtest.questions.map((q: any, idx: number) => {
                    const userAns = quizResults.answers[q.id];
                    const isCorrect = userAns === q.correctAnswer;

                    return (
                      <div key={q.id} className="bg-white border border-black/5 rounded-2xl p-4 shadow-sm space-y-3">
                        <div className="flex justify-between items-start gap-2.5">
                          <span className={cn(
                            "w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5",
                            isCorrect 
                              ? "bg-green-50 text-green-600 border border-green-200" 
                              : "bg-red-50 text-red-600 border border-red-200"
                          )}>
                            {idx + 1}
                          </span>
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-[#1D1D1F] leading-relaxed">
                              {q.question}
                            </p>
                          </div>
                        </div>

                        {q.passage && (
                          <div className="bg-[#F5F5F7] border border-black/5 rounded-xl p-2.5 text-[10px] text-[#86868B] leading-relaxed max-h-32 overflow-y-auto whitespace-pre-wrap font-sans">
                            {q.passage}
                          </div>
                        )}

                        <div className="space-y-1.5 pt-1">
                          {q.options.map((opt: any) => {
                            const isCorrectOption = opt.key === q.correctAnswer;
                            const isUserOption = opt.key === userAns;

                            return (
                              <div
                                key={opt.key}
                                className={cn(
                                  "flex items-start gap-2.5 p-2 rounded-lg text-xs leading-normal border",
                                  isCorrectOption 
                                    ? "bg-green-50/50 border-green-200 text-green-700 font-medium" 
                                    : isUserOption 
                                      ? "bg-red-50/50 border-red-200 text-red-700" 
                                      : "bg-white border-transparent text-[#1D1D1F]"
                                )}
                              >
                                <span className={cn(
                                  "w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0 mt-0.5",
                                  isCorrectOption 
                                    ? "bg-green-600 text-white" 
                                    : isUserOption 
                                      ? "bg-red-600 text-white" 
                                      : "bg-[#F5F5F7] text-[#86868B] border border-black/10"
                                )}>
                                  {opt.key}
                                </span>
                                <span className="flex-1">{opt.text}</span>
                              </div>
                            );
                          })}
                        </div>

                        {renderExplanation(q.explanation)}
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          )}
        </div>
      ) : (id === 13 || id === 15) ? (
        // DAY 13 & 15 TRYOUT SIMULATOR
        <div>
          {tryoutState === 'info' && (
            <div className="px-5 py-6 space-y-6">
              <div className="bg-[#F5F5F7] border border-black/5 rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center border border-red-100">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1D1D1F]">Simulasi Tryout CAT SKD</h3>
                    <p className="text-xs text-[#86868B]">Ciptakan suasana tenang seperti ujian asli</p>
                  </div>
                </div>

                <p className="text-xs text-[#86868B] leading-relaxed">
                  Uji kemampuan Anda dalam simulasi CAT SKD 100 soal yang dirancang sesuai kisi-kisi resmi BKN. Skor Anda akan dievaluasi secara mendalam pada hari berikutnya.
                </p>

                <div className="grid grid-cols-3 gap-3 text-center text-xs">
                  <div className="bg-white border border-black/5 rounded-xl p-3">
                    <p className="font-semibold text-[#86868B]">Soal</p>
                    <p className="text-lg font-bold text-[#1D1D1F] mt-1">100</p>
                    <p className="text-[10px] text-black/40 mt-0.5">TWK, TIU, TKP</p>
                  </div>
                  <div className="bg-white border border-black/5 rounded-xl p-3">
                    <p className="font-semibold text-[#86868B]">Waktu</p>
                    <p className="text-lg font-bold text-[#0071E3] mt-1">100m</p>
                    <p className="text-[10px] text-black/40 mt-0.5">6000 detik</p>
                  </div>
                  <div className="bg-white border border-black/5 rounded-xl p-3">
                    <p className="font-semibold text-[#86868B]">Pass Grade</p>
                    <p className="text-[10px] font-bold text-green-600 mt-1">65 | 80 | 36</p>
                    <p className="text-[10px] text-black/40 mt-0.5">TWK · TIU · TKP</p>
                  </div>
                </div>

                <div className="border-t border-black/5 pt-4 space-y-2">
                  <h4 className="text-xs font-bold text-[#1D1D1F]">Aturan Penilaian:</h4>
                  <ul className="text-xs text-[#86868B] list-disc pl-4 space-y-1">
                    <li><strong>TWK (16 Soal)</strong> & <strong>TIU (74 Soal)</strong>: Benar +5, Salah/Kosong 0.</li>
                    <li><strong>TKP (10 Soal)</strong>: Opsi jawaban bernilai 1-5 (tidak ada nilai 0 jika dijawab).</li>
                    <li>Nilai Ambang Batas akumulatif minimal <strong>181</strong> dengan syarat lulus subtes masing-masing.</li>
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setTryoutState('testing');
                    localStorage.setItem(`tryout_${id}_time`, '6000');
                    setTryoutTimeRemaining(6000);
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-red-500 hover:bg-red-600 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5"
                >
                  Mulai Simulasi CAT <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {tryoutState === 'testing' && tryoutQuestions.length > 0 && (
            <div className="px-5 py-5 space-y-5">
              {/* Sticky/Floating Progress & Timer Header */}
              <div className="sticky top-14 z-10 bg-white/95 backdrop-blur-md border border-black/5 rounded-2xl p-4 shadow-sm flex items-center justify-between">
                <div>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded",
                    tryoutQuestions[tryoutIdx]?.type === 'twk' ? 'bg-blue-50 text-[#0071E3]' :
                    tryoutQuestions[tryoutIdx]?.type === 'tiu' ? 'bg-purple-50 text-purple-600' : 'bg-orange-50 text-orange-600'
                  )}>
                    {tryoutQuestions[tryoutIdx]?.type.toUpperCase()}
                  </span>
                  <div className="text-xs font-bold text-[#1D1D1F] mt-1">
                    Soal {tryoutIdx + 1} <span className="text-[#86868B] font-normal">dari 100</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className={cn(
                    "px-3 py-1.5 rounded-xl font-mono font-bold text-xs flex items-center gap-1",
                    tryoutTimeRemaining < 600 ? "bg-red-50 text-red-600 border border-red-100 animate-pulse" : "bg-[#F5F5F7] text-[#1D1D1F]"
                  )}>
                    ⏱️ {(() => {
                      const m = Math.floor(tryoutTimeRemaining / 60);
                      const s = tryoutTimeRemaining % 60;
                      return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
                    })()}
                  </div>
                  <button
                    onClick={() => {
                      if (confirm("Apakah Anda yakin ingin mengumpulkan lembar jawaban tryout sekarang?")) {
                        submitTryout();
                      }
                    }}
                    className="py-1.5 px-3 rounded-xl bg-green-600 text-white text-xs font-semibold hover:bg-green-700 transition-colors"
                  >
                    Kumpulkan
                  </button>
                </div>
              </div>

              {/* Subtest Quick Filter for Navigation */}
              <div className="flex gap-1">
                {(['all', 'twk', 'tiu', 'tkp'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setTryoutFilterType(type)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all",
                      tryoutFilterType === type 
                        ? "bg-[#1D1D1F] text-white" 
                        : "bg-[#F5F5F7] text-[#86868B] hover:bg-black/5"
                    )}
                  >
                    {type === 'all' ? 'Semua' : type.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* Passage text if exists */}
              {tryoutQuestions[tryoutIdx]?.passage && (
                <div className="bg-[#F5F5F7] border border-black/5 rounded-2xl p-4 text-xs text-[#86868B] leading-relaxed max-h-48 overflow-y-auto whitespace-pre-wrap">
                  {tryoutQuestions[tryoutIdx].passage}
                </div>
              )}

              {/* Question & Options Card */}
              <div className="bg-white border border-black/5 rounded-2xl p-4 shadow-sm space-y-4">
                <p className="text-sm font-semibold text-[#1D1D1F] leading-relaxed">
                  {tryoutQuestions[tryoutIdx]?.question}
                </p>

                <div className="space-y-2">
                  {tryoutQuestions[tryoutIdx]?.options.map((opt: any) => {
                    const isSelected = tryoutAnswers[tryoutQuestions[tryoutIdx].id] === opt.key;
                    return (
                      <button
                        key={opt.key}
                        onClick={() => {
                          const updated = { ...tryoutAnswers, [tryoutQuestions[tryoutIdx].id]: opt.key };
                          setTryoutAnswers(updated);
                          localStorage.setItem(`tryout_${id}_answers`, JSON.stringify(updated));
                        }}
                        className={cn(
                          "w-full flex items-start gap-3 p-3 rounded-xl border transition-all text-left text-xs",
                          isSelected 
                            ? "bg-blue-50/50 border-[#0071E3] text-[#0071E3]" 
                            : "bg-white border-black/5 text-[#1D1D1F] hover:bg-[#F5F5F7]"
                        )}
                      >
                        <span className={cn(
                          "w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold flex-shrink-0",
                          isSelected 
                            ? "bg-[#0071E3] border-[#0071E3] text-white" 
                            : "border-black/10 text-[#86868B] bg-[#F5F5F7]"
                        )}>
                          {opt.key}
                        </span>
                        <span className="leading-tight pt-0.5">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation Grid (100 Questions) */}
              <div className="bg-white border border-black/5 rounded-2xl p-4 shadow-sm">
                <p className="text-[10px] font-bold text-[#86868B] uppercase tracking-wider mb-2">Navigasi Lembar Jawaban</p>
                <div className="grid grid-cols-10 gap-1 text-center max-h-36 overflow-y-auto p-1">
                  {tryoutQuestions.map((q, idx) => {
                    const isAnswered = !!tryoutAnswers[q.id];
                    const isActive = tryoutIdx === idx;
                    const matchesFilter = tryoutFilterType === 'all' || q.type === tryoutFilterType;
                    
                    if (!matchesFilter) return null;

                    return (
                      <button
                        key={q.id}
                        onClick={() => setTryoutIdx(idx)}
                        className={cn(
                          "w-7 h-7 mx-auto rounded-lg text-[10px] font-bold flex items-center justify-center transition-all",
                          isActive
                            ? "bg-[#0071E3] text-white shadow-sm"
                            : isAnswered
                              ? "bg-blue-50 text-[#0071E3] border border-blue-200"
                              : "bg-[#F5F5F7] text-[#86868B] border border-black/5"
                        )}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Next/Prev Navigation Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setTryoutIdx(prev => Math.max(0, prev - 1))}
                  disabled={tryoutIdx === 0}
                  className="flex-1 py-3 px-4 rounded-xl bg-white border border-black/5 text-xs font-semibold text-[#86868B] hover:bg-[#F5F5F7] disabled:opacity-40 transition-colors"
                >
                  Sebelumnya
                </button>
                <button
                  onClick={() => setTryoutIdx(prev => Math.min(tryoutQuestions.length - 1, prev + 1))}
                  disabled={tryoutIdx === tryoutQuestions.length - 1}
                  className="flex-1 py-3 px-4 rounded-xl bg-white border border-black/5 text-xs font-semibold text-[#86868B] hover:bg-[#F5F5F7] disabled:opacity-40 transition-colors"
                >
                  Berikutnya
                </button>
              </div>
            </div>
          )}

          {tryoutState === 'submitted' && (
            <div className="px-5 py-8 text-center space-y-6">
              <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto border border-green-200">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg text-[#1D1D1F]">Tryout Selesai Dikumpulkan!</h3>
                <p className="text-xs text-[#86868B] max-w-xs mx-auto leading-relaxed">
                  Semua lembar jawaban Anda telah berhasil diunggah dan disimpan ke dalam database lokal.
                </p>
              </div>

              {(() => {
                const results = JSON.parse(localStorage.getItem(`tryout_${id}_results`) || '{}');
                if (!results.scores) return null;
                const { total, twk, tiu, tkp, passing } = results.scores;
                return (
                  <div className="bg-[#F5F5F7] border border-black/5 rounded-2xl p-5 max-w-sm mx-auto space-y-4">
                    <div className="text-left space-y-2">
                      <p className="text-[10px] font-bold text-[#86868B] uppercase tracking-wider">Hasil Akumulatif Sementara:</p>
                      <div className="flex justify-between items-center text-xs">
                        <span>Skor Total:</span>
                        <span className="font-bold text-base text-[#1D1D1F]">{total} <span className="text-[10px] font-normal text-[#86868B]">/ 500</span></span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[10px]">
                        <div className={cn("p-1.5 rounded-lg border", passing.twk ? "bg-green-50/50 border-green-200 text-green-700" : "bg-red-50/50 border-red-200 text-red-700")}>
                          <p className="font-bold">TWK</p>
                          <p className="mt-0.5">{twk} (PG: 65)</p>
                        </div>
                        <div className={cn("p-1.5 rounded-lg border", passing.tiu ? "bg-green-50/50 border-green-200 text-green-700" : "bg-red-50/50 border-red-200 text-red-700")}>
                          <p className="font-bold">TIU</p>
                          <p className="mt-0.5">{tiu} (PG: 80)</p>
                        </div>
                        <div className={cn("p-1.5 rounded-lg border", passing.tkp ? "bg-green-50/50 border-green-200 text-green-700" : "bg-red-50/50 border-red-200 text-red-700")}>
                          <p className="font-bold">TKP</p>
                          <p className="mt-0.5">{tkp} (PG: 36)</p>
                        </div>
                      </div>
                      <p className={cn("text-[10px] font-bold text-center mt-2 uppercase tracking-wide", passing.total ? "text-green-600" : "text-red-500")}>
                        {passing.total ? "🎉 LULUS PASSING GRADE UTAMA" : "❌ BELUM LULUS KELULUSAN CAT"}
                      </p>
                    </div>

                    <div className="h-[1px] bg-black/5" />

                    <Link
                      to={`/day/${id + 1}`}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#0071E3] text-white text-xs font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center gap-1.5"
                    >
                      Buka Evaluasi di Hari {id + 1} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })()}

              <button
                onClick={resetTryout}
                className="text-xs text-[#86868B] hover:text-[#1D1D1F] transition-colors flex items-center gap-1 mx-auto"
              >
                <RotateCcw className="w-3 h-3" /> Ulangi Tryout Dari Awal
              </button>
            </div>
          )}
        </div>
      ) : (id === 14 || id === 16) ? (
        // DAY 14 & 16 EVALUATION DASHBOARD & ANALYSIS
        <div className="px-5 py-6 space-y-6">
          {(() => {
            const targetPrevId = id === 14 ? 13 : 15;
            const raw = localStorage.getItem(`tryout_${targetPrevId}_results`);
            if (!raw) {
              return (
                <div className="bg-white border border-black/5 rounded-2xl p-6 text-center space-y-4 max-w-md mx-auto shadow-sm">
                  <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto border border-amber-200">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-sm text-[#1D1D1F]">Evaluasi Belum Tersedia</h3>
                    <p className="text-xs text-[#86868B] leading-relaxed">
                      Anda harus menyelesaikan pengerjaan Tryout di Hari {targetPrevId} terlebih dahulu sebelum dapat mengakses halaman evaluasi ini.
                    </p>
                  </div>
                  <Link
                    to={`/day/${targetPrevId}`}
                    className="inline-flex py-2.5 px-5 rounded-xl bg-[#0071E3] text-white text-xs font-semibold hover:bg-blue-600 transition-all shadow-sm"
                  >
                    Mulai Tryout Hari {targetPrevId}
                  </Link>
                </div>
              );
            }

            const results = JSON.parse(raw);
            const { answers, scores } = results;
            const evalQuestions = targetPrevId === 13 ? tryoutChapter1Questions : tryoutChapter2Questions;

            // Extract topic analysis based on question/explanation characteristics
            const extractTopic = (type: 'twk' | 'tiu' | 'tkp', question: string, explanation: string) => {
              if (type === 'tkp') {
                return 'TKP';
              }
              
              const qLower = question.toLowerCase();
              const eLower = explanation.toLowerCase();
              
              if (type === 'twk') {
                // Check Bahasa Indonesia
                if (qLower.includes('paragraf') || qLower.includes('kalimat') || qLower.includes('eyd') || qLower.includes('puebi') || qLower.includes('kata baku') || qLower.includes('ejaan') || qLower.includes('konjungsi') || qLower.includes('preposisi') || eLower.includes('bahasa indonesia') || eLower.includes('eyd') || eLower.includes('puebi')) {
                  return 'Bahasa Indonesia';
                }
                // Check Bela Negara & Integritas
                if (qLower.includes('bela negara') || qLower.includes('integritas') || qLower.includes('korupsi') || qLower.includes('kpk') || qLower.includes('kejujuran') || qLower.includes('patriotisme') || qLower.includes('pertahanan') || qLower.includes('keamanan') || qLower.includes('tni') || eLower.includes('bela negara') || eLower.includes('integritas') || eLower.includes('korupsi') || eLower.includes('patriotisme')) {
                  return 'Bela Negara & Integritas';
                }
                // Check Nasionalisme
                if (qLower.includes('nasionalisme') || qLower.includes('perjuangan') || qLower.includes('sejarah') || qLower.includes('perang') || qLower.includes('pahlawan') || qLower.includes('sarekat') || qLower.includes('budi utomo') || qLower.includes('kemerdekaan') || qLower.includes('linggarjati') || qLower.includes('renville') || qLower.includes('bonjol') || qLower.includes('diponegoro') || qLower.includes('penjajahan') || eLower.includes('nasionalisme') || eLower.includes('sejarah') || eLower.includes('kemerdekaan') || eLower.includes('perjuangan')) {
                  return 'Nasionalisme';
                }
                // Default to Pilar Negara
                return 'Pilar Negara';
              }
              
              if (type === 'tiu') {
                // Check Sinonim
                if (qLower.includes('=') || eLower.includes('sinonim') || eLower.includes('persamaan kata') || eLower.includes('padanan kata') || eLower.includes('arti kata')) {
                  return 'Sinonim';
                }
                // Check Antonim
                if (qLower.includes('vs') || eLower.includes('antonim') || eLower.includes('lawan kata') || eLower.includes('lawan')) {
                  return 'Antonim';
                }
                // Check Analogi
                if (qLower.includes(':') || eLower.includes('analogi') || eLower.includes('padanan hubungan')) {
                  return 'Analogi';
                }
                // Check Deret Huruf
                if (eLower.includes('deret huruf') || (qLower.includes(',') && /[a-z]/i.test(qLower) && !/[0-9]/.test(qLower))) {
                  return 'Deret Huruf';
                }
                // Check Deret Bilangan
                if (eLower.includes('deret bilangan') || eLower.includes('deret angka') || (qLower.includes(',') && /[0-9]/.test(qLower))) {
                  return 'Deret Bilangan';
                }
                // Default to Aritmatika Sosial
                return 'Aritmatika Sosial';
              }
              
              return 'Umum';
            };

            const topicStats: Record<string, { total: number; wrong: number; type: 'twk' | 'tiu' | 'tkp' }> = {};

            evalQuestions.forEach(q => {
              const topic = extractTopic(q.type, q.question, q.explanation);
              const ans = answers[q.id];
              
              let isWrong = false;
              if (q.type === 'tkp') {
                const opt = q.options.find(o => o.key === ans);
                isWrong = !opt || (opt.score !== undefined && opt.score < 5);
              } else {
                isWrong = ans !== q.correctAnswer;
              }
              
              if (!topicStats[topic]) {
                topicStats[topic] = { total: 0, wrong: 0, type: q.type };
              }
              topicStats[topic].total++;
              if (isWrong) {
                topicStats[topic].wrong++;
              }
            });

            const sortedWeaknesses = Object.entries(topicStats)
              .map(([topic, stat]) => ({
                topic,
                type: stat.type,
                wrongCount: stat.wrong,
                totalCount: stat.total,
                failRate: stat.wrong / stat.total
              }))
              .filter(w => w.wrongCount > 0)
              .sort((a, b) => b.wrongCount - a.wrongCount || b.failRate - a.failRate);

            const actionPlan = generateActionPlan(scores, sortedWeaknesses);

            return (
              <div className="space-y-6">
                {/* Score Dashboard Card */}
                <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm space-y-4">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="text-[10px] font-bold text-[#86868B] uppercase tracking-wider">Laporan Evaluasi</p>
                      <h3 className="font-display font-bold text-base text-[#1D1D1F]">Tryout SKD Chapter {targetPrevId === 13 ? '1' : '2'}</h3>
                    </div>
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex-shrink-0",
                      scores.passing.total 
                        ? "bg-green-50 text-green-600 border border-green-200"
                        : "bg-red-50 text-red-600 border border-red-200"
                    )}>
                      {scores.passing.total ? 'Lulus Passing Grade' : 'Belum Lulus'}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 pt-3 border-t border-black/5 text-center">
                    <div className="bg-[#F5F5F7] rounded-xl p-2">
                      <p className="text-[9px] text-[#86868B] uppercase font-semibold">Total</p>
                      <p className="text-sm font-display font-bold text-[#1D1D1F] mt-0.5">{scores.total}</p>
                      <p className="text-[8px] text-[#86868B]">Min 181</p>
                    </div>
                    <div className={cn("rounded-xl p-2 border", scores.passing.twk ? "bg-green-50/30 border-green-100" : "bg-red-50/30 border-red-100")}>
                      <p className="text-[9px] text-[#86868B] uppercase font-semibold">TWK</p>
                      <p className="text-sm font-display font-bold text-[#1D1D1F] mt-0.5">{scores.twk}</p>
                      <p className="text-[8px] text-[#86868B]">Min 65</p>
                    </div>
                    <div className={cn("rounded-xl p-2 border", scores.passing.tiu ? "bg-green-50/30 border-green-100" : "bg-red-50/30 border-red-100")}>
                      <p className="text-[9px] text-[#86868B] uppercase font-semibold">TIU</p>
                      <p className="text-sm font-display font-bold text-[#1D1D1F] mt-0.5">{scores.tiu}</p>
                      <p className="text-[8px] text-[#86868B]">Min 80</p>
                    </div>
                    <div className={cn("rounded-xl p-2 border", scores.passing.tkp ? "bg-green-50/30 border-green-100" : "bg-red-50/30 border-red-100")}>
                      <p className="text-[9px] text-[#86868B] uppercase font-semibold">TKP</p>
                      <p className="text-sm font-display font-bold text-[#1D1D1F] mt-0.5">{scores.tkp}</p>
                      <p className="text-[8px] text-[#86868B]">Min 36</p>
                    </div>
                  </div>
                </div>

                {/* Weakest Topics list */}
                <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm space-y-4">
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#1D1D1F]">Analisis Celah Nilai & Kelemahan Soal</h3>
                    <p className="text-xs text-[#86868B] mt-0.5">Topik materi dengan tingkat kesalahan terbanyak</p>
                  </div>

                  {sortedWeaknesses.length === 0 ? (
                    <p className="text-xs text-green-600 font-semibold bg-green-50 p-3 rounded-xl border border-green-200 text-center">
                      Luar biasa! Tidak ditemukan pola kesalahan mayor.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {sortedWeaknesses.slice(0, 5).map((w, idx) => (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-[#1D1D1F]">{w.topic} <span className="text-[10px] text-[#86868B] uppercase">({w.type})</span></span>
                            <span className="text-red-500">{w.wrongCount} salah dari {w.totalCount}</span>
                          </div>
                          <div className="h-1.5 bg-black/5 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-red-500 rounded-full"
                              style={{ width: `${w.failRate * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Dynamic Action Plan */}
                <div className="bg-gradient-to-r from-blue-500/5 to-cyan-500/5 border border-blue-500/15 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-blue-500 fill-blue-500" />
                    <h3 className="font-display font-bold text-sm text-blue-900">Rencana Aksi Personal (Action Plan)</h3>
                  </div>

                  <div className="space-y-2">
                    {actionPlan.map((plan, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start text-xs text-blue-950">
                        <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <p className="leading-relaxed">{plan}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Review Soal Tryout */}
                <div className="space-y-4">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display font-bold text-sm text-[#1D1D1F] px-1">Review Pembahasan Soal</h3>
                    <div className="flex gap-1 overflow-x-auto pb-1">
                      {(['wrong', 'all', 'twk', 'tiu', 'tkp'] as const).map(type => (
                        <button
                          key={type}
                          onClick={() => setEvalFilterType(type)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all flex-shrink-0",
                            evalFilterType === type 
                              ? "bg-[#1D1D1F] text-white" 
                              : "bg-[#F5F5F7] text-[#86868B] hover:bg-black/5"
                          )}
                        >
                          {type === 'wrong' ? 'Salah Saja' : type === 'all' ? 'Semua Soal' : type.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {evalQuestions
                      .filter(q => {
                        const ans = answers[q.id];
                        let isWrong = false;
                        if (q.type === 'tkp') {
                          const opt = q.options.find(o => o.key === ans);
                          isWrong = !opt || (opt.score !== undefined && opt.score < 5);
                        } else {
                          isWrong = ans !== q.correctAnswer;
                        }

                        if (evalFilterType === 'wrong') return isWrong;
                        if (evalFilterType === 'all') return true;
                        return q.type === evalFilterType;
                      })
                      .map((q, idx) => {
                        const ans = answers[q.id];
                        let isCorrect = false;
                        if (q.type === 'tkp') {
                          const opt = q.options.find(o => o.key === ans);
                          isCorrect = !!opt && opt.score === 5;
                        } else {
                          isCorrect = ans === q.correctAnswer;
                        }

                        return (
                          <div key={q.id} className="bg-white border border-black/5 rounded-2xl p-4 shadow-sm space-y-3">
                            <div className="flex justify-between items-start gap-2.5">
                              <span className={cn(
                                "w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5",
                                isCorrect 
                                  ? "bg-green-50 text-green-600 border border-green-200" 
                                  : "bg-red-50 text-red-600 border border-red-200"
                              )}>
                                {q.id}
                              </span>
                              <div className="flex-1">
                                <span className="text-[9px] font-bold uppercase tracking-wider text-[#86868B] block mb-1">
                                  {q.type.toUpperCase()} · {extractTopic(q.type, q.question, q.explanation)}
                                </span>
                                <p className="text-xs font-semibold text-[#1D1D1F] leading-relaxed">
                                  {q.question}
                                </p>
                              </div>
                            </div>

                            {q.passage && (
                              <div className="bg-[#F5F5F7] border border-black/5 rounded-xl p-2.5 text-[10px] text-[#86868B] leading-relaxed max-h-32 overflow-y-auto whitespace-pre-wrap">
                                {q.passage}
                              </div>
                            )}

                            <div className="space-y-1.5 pt-1">
                              {q.options.map((opt: any) => {
                                const isCorrectOption = q.type === 'tkp' ? opt.score === 5 : opt.key === q.correctAnswer;
                                const isUserOption = opt.key === ans;

                                return (
                                  <div
                                    key={opt.key}
                                    className={cn(
                                      "flex items-start gap-2.5 p-2 rounded-lg text-xs leading-normal border",
                                      isCorrectOption 
                                        ? "bg-green-50/50 border-green-200 text-green-700 font-medium" 
                                        : isUserOption 
                                          ? "bg-red-50/50 border-red-200 text-red-700" 
                                          : "bg-white border-transparent text-[#1D1D1F]"
                                    )}
                                  >
                                    <span className={cn(
                                      "w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0 mt-0.5",
                                      isCorrectOption 
                                        ? "bg-green-600 text-white" 
                                        : isUserOption 
                                          ? "bg-red-600 text-white" 
                                          : "bg-[#F5F5F7] text-[#86868B] border border-black/10"
                                    )}>
                                      {opt.key}
                                    </span>
                                    <span className="flex-1">{opt.text} {q.type === 'tkp' && opt.score !== undefined && `(Skor: ${opt.score})`}</span>
                                  </div>
                                );
                              })}
                            </div>

                            {renderExplanation(q.explanation)}
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      ) : (
        // DEFAULT CONTENT ARTICLE
        <article
          ref={contentRef}
          className="px-5 py-5"
          dangerouslySetInnerHTML={{ __html: renderContent() }}
        />
      )}

      {/* Bottom navigation */}
      <div className="px-4 pb-8 pt-4 border-t border-black/5 flex gap-3">
        {prevDay ? (
          <Link
            to={`/day/${prevDay.id}`}
            className="flex-1 flex items-center gap-2.5 p-3.5 rounded-xl glass-card hover:bg-black/5 transition-all group"
          >
            <ChevronLeft className="w-4 h-4 text-black/30 group-hover:text-[#86868B] flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-[10px] text-black/30 uppercase tracking-wide">Sebelumnya</p>
              <p className="text-sm font-semibold text-[#86868B] truncate">Hari {prevDay.id}: {prevDay.title}</p>
            </div>
          </Link>
        ) : <div className="flex-1" />}

        {nextDay ? (
          <Link
            to={`/day/${nextDay.id}`}
            className="flex-1 flex items-center justify-end gap-2.5 p-3.5 rounded-xl glass-card hover:bg-black/5 transition-all group"
          >
            <div className="text-right min-w-0">
              <p className="text-[10px] text-black/30 uppercase tracking-wide">Selanjutnya</p>
              <p className="text-sm font-semibold text-[#86868B] truncate">Hari {nextDay.id}: {nextDay.title}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-black/30 group-hover:text-[#86868B] flex-shrink-0" />
          </Link>
        ) : (
          <div
            className="flex-1 p-3.5 rounded-xl text-center flex flex-col items-center justify-center"
            style={{ background: 'rgba(0,113,227,0.05)', border: '1px solid rgba(0,113,227,0.15)' }}
          >
            <p className="text-sm font-bold text-[#0071E3]">🎉 Program Selesai!</p>
            <p className="text-[11px] text-[#0071E3]/60 mt-0.5">Semangat tes CPNS-nya!</p>
          </div>
        )}
      </div>
    </div>
  );
}
