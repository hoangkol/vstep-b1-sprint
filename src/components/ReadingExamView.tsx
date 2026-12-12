import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Save,
  Send,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { READING_PASSAGES } from '../data/readingData';
import { useTimer } from '../hooks/useTimer';

interface ReadingExamViewProps {
  onFinishExam: (score: number, correctCount: number) => void;
}

function roundToHalf(value: number): number {
  return Math.round(value * 2) / 2;
}

export const ReadingExamView: React.FC<ReadingExamViewProps> = ({ onFinishExam }) => {
  const [activePart, setActivePart] = useState<1 | 2 | 3 | 4>(1);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saveToast, setSaveToast] = useState('');

  const totalQuestions = useMemo(
    () => READING_PASSAGES.reduce((acc, p) => acc + p.questions.length, 0),
    []
  );

  const currentPassage = useMemo(
    () => READING_PASSAGES.find((p) => p.partNumber === activePart) || READING_PASSAGES[0],
    [activePart]
  );

  const timer = useTimer({
    initialSeconds: 60 * 60,
    onExpire: () => {
      if (!submitted) handleSubmit(true);
    },
  });

  const answeredCount = Object.keys(answers).length;

  const scoreStats = useMemo(() => {
    let correct = 0;
    for (const p of READING_PASSAGES) {
      for (const q of p.questions) {
        if (answers[q.id] === q.correctIndex) correct += 1;
      }
    }
    const rawScore = (correct / totalQuestions) * 10;
    const vstepScore = roundToHalf(rawScore);
    return { correct, vstepScore };
  }, [answers, totalQuestions]);

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSaveNotice = () => {
    setSaveToast(`BÀI LÀM PART ${activePart} ĐÃ ĐƯỢC LƯU VÀO HỆ THỐNG`);
    window.setTimeout(() => setSaveToast(''), 2500);
  };

  const handleSubmit = (auto = false) => {
    if (
      !auto &&
      answeredCount < totalQuestions &&
      !window.confirm(
        `Bạn mới chọn ${answeredCount}/${totalQuestions} câu hỏi. Bạn vẫn muốn nộp bài?`
      )
    ) {
      return;
    }
    timer.pause();
    setSubmitted(true);
    onFinishExam(scoreStats.vstepScore, scoreStats.correct);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setActivePart(1);
    timer.reset(60 * 60, false);
  };

  const renderParagraphWithHighlights = (text: string, highlights?: string[]) => {
    if (!highlights || highlights.length === 0) return text;
    const escaped = highlights.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, idx) => {
      const isMatch = highlights.some((h) => h.toLowerCase() === part.toLowerCase());
      return isMatch ? (
        <strong key={idx} className="rounded bg-amber-100 px-1 font-bold text-amber-950">
          {part}
        </strong>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      );
    });
  };

  return (
    <div className="mx-auto max-w-7xl space-y-4 p-3 sm:p-6">
      {/* VSTEP Computer Exam Header Simulation */}
      <div className="rounded-2xl bg-slate-900 p-4 text-white shadow-md">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-blue-600 px-2.5 py-0.5 text-xs font-bold uppercase">
                VSTEP Reading Simulation
              </span>
              <span className="text-xs text-slate-300">
                4 Passages · {totalQuestions} câu · 60 phút
              </span>
            </div>
            <h1 className="mt-1 text-lg font-extrabold sm:text-xl">
              Đề Thi Thử Đọc Hiểu (Chủ đề cập nhật 2025–2026)
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 font-mono text-base font-bold">
              <Clock className="h-4 w-4" />
              {timer.formatted}
            </div>
            {!submitted && (
              <button
                onClick={timer.isRunning ? timer.pause : timer.start}
                className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold hover:bg-white/25"
              >
                {timer.isRunning ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                {timer.isRunning ? 'Tạm dừng' : 'Bấm giờ'}
              </button>
            )}
            <span className="rounded-lg bg-slate-800 px-3 py-1.5 font-mono text-xs font-bold text-blue-200">
              Đã chọn: {answeredCount}/{totalQuestions}
            </span>
            {!submitted ? (
              <button
                onClick={() => handleSubmit(false)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-sm hover:bg-rose-400"
              >
                <Send className="h-3.5 w-3.5" />
                Nộp bài
              </button>
            ) : (
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Làm lại đề
              </button>
            )}
          </div>
        </div>

        {/* Part Tabs + Save Toast */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3">
          <div className="flex flex-wrap gap-2">
            {READING_PASSAGES.map((p) => {
              const partAnswered = p.questions.filter((q) => answers[q.id] !== undefined).length;
              const active = activePart === p.partNumber;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePart(p.partNumber)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  PART {p.partNumber} ({partAnswered}/{p.questions.length})
                </button>
              );
            })}
          </div>

          {!submitted && (
            <button
              onClick={handleSaveNotice}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <Save className="h-3.5 w-3.5" />
              LƯU BÀI
            </button>
          )}
        </div>

        {saveToast && (
          <div className="mt-3 rounded-lg bg-emerald-600 px-3 py-2 text-center text-xs font-bold text-white">
            {saveToast}
          </div>
        )}
      </div>

      {/* Result Banner */}
      {submitted && (
        <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-5 shadow-xs">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-bold text-white">
                Kết quả thi thử Reading
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-emerald-950">
                Đúng {scoreStats.correct}/{totalQuestions} câu · Quy đổi:{' '}
                <span className="font-mono text-blue-700">{scoreStats.vstepScore.toFixed(1)} / 10</span>
              </h2>
              <p className="mt-1 text-xs text-emerald-900 sm:text-sm">
                {scoreStats.vstepScore >= 4.0
                  ? 'Chúc mừng! Điểm Reading đã đạt chuẩn B1 trở lên (≥ 4.0). Hãy xem giải thích bên dưới để rút kinh nghiệm thêm.'
                  : 'Cần luyện thêm kỹ năng tìm từ khóa (Detail) và đoán nghĩa từ trong ngữ cảnh để đạt ≥ 16/40 câu đúng (4.0/10).'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Split Screen Reading Layout (Matching VSTEP Computer UI) */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Passage */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6 lg:max-h-[72vh] lg:overflow-y-auto">
          <div className="mb-3 flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3">
            <span className="rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800">
              {currentPassage.levelTag}
            </span>
            {currentPassage.isUpdate2026 && (
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">
                <Sparkles className="h-3 w-3" />
                Chủ đề mới
              </span>
            )}
          </div>
          <h2 className="mb-4 text-lg font-extrabold text-slate-900">{currentPassage.title}</h2>
          <div className="space-y-4 text-sm leading-7 text-slate-800">
            {currentPassage.paragraphs.map((para, idx) => (
              <p key={idx}>
                <span className="mr-2 font-mono text-xs font-bold text-slate-400">
                  [{idx + 1}]
                </span>
                {renderParagraphWithHighlights(para, currentPassage.highlightWords)}
              </p>
            ))}
          </div>
        </div>

        {/* Right: Questions */}
        <div className="space-y-4 lg:col-span-6 lg:max-h-[72vh] lg:overflow-y-auto lg:pr-1">
          {currentPassage.questions.map((q) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                    {q.type}
                  </span>
                  {submitted && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" /> Đúng
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" /> Sai
                        </>
                      )}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-slate-900">
                  {q.id}. {q.question}
                </h3>

                <div className="mt-3 space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const letter = ['A', 'B', 'C', 'D'][oIdx];
                    const selected = chosen === oIdx;
                    let cls =
                      'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
                    if (submitted) {
                      if (oIdx === q.correctIndex) {
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                      } else if (selected) {
                        cls = 'border-rose-400 bg-rose-50 text-rose-900';
                      } else {
                        cls = 'border-slate-100 bg-white text-slate-400';
                      }
                    } else if (selected) {
                      cls = 'border-blue-600 bg-blue-50 text-blue-950 font-semibold';
                    }

                    return (
                      <button
                        key={letter}
                        disabled={submitted}
                        onClick={() => handleSelectOption(q.id, oIdx)}
                        className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs transition sm:text-sm ${cls}`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                            selected
                              ? 'bg-blue-600 text-white'
                              : 'bg-white text-slate-600 ring-1 ring-slate-300'
                          }`}
                        >
                          {letter}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-3 rounded-xl bg-blue-50/80 p-3 text-xs leading-relaxed text-slate-700">
                    <strong className="text-blue-900">Giải thích: </strong>
                    {q.explanationVi}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
