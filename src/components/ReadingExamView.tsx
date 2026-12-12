import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Clock,
  Flag,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Save,
  Send,
  Sparkles,
  Type,
  XCircle,
} from 'lucide-react';
import { ALL_READING_PASSAGES, READING_EXAM_SETS } from '../data/readingData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useTimer } from '../hooks/useTimer';
import type {
  ReadingPassage,
  ReadingPassageRecord,
  ReadingQuestionType,
} from '../types/vstep';

interface ReadingExamViewProps {
  readingProgress: Record<string, ReadingPassageRecord>;
  onSavePassageProgress: (passageId: string, record: ReadingPassageRecord) => void;
  onFinishExam: (score: number, correctCount: number) => void;
}

type ReadingPracticeMode = 'full' | 'topic';
type FontScale = 'sm' | 'md' | 'lg';

const QUESTION_TYPES: ReadingQuestionType[] = [
  'Main Idea',
  'Detail',
  'Word in Context',
  'Reference',
  'Inference',
];

function roundToHalf(value: number): number {
  return Math.round(value * 2) / 2;
}

function getDifficultyBadge(diff?: ReadingPassage['difficulty']) {
  if (diff === 'easy') return { label: 'Dễ (B1)', cls: 'bg-emerald-100 text-emerald-800' };
  if (diff === 'hard') return { label: 'Nâng cao (B2–C1)', cls: 'bg-purple-100 text-purple-800' };
  return { label: 'Trung bình (B1–B2)', cls: 'bg-sky-100 text-sky-800' };
}

export const ReadingExamView: React.FC<ReadingExamViewProps> = ({
  readingProgress,
  onSavePassageProgress,
  onFinishExam,
}) => {
  const [mode, setMode] = useState<ReadingPracticeMode>('full');
  const [activeSetId, setActiveSetId] = useState<string>(READING_EXAM_SETS[0].id);
  const [activePart, setActivePart] = useState<1 | 2 | 3 | 4>(1);
  const [activeTopicPassageId, setActiveTopicPassageId] = useState<string>(
    ALL_READING_PASSAGES[0].id
  );

  // Persisted answers & flags keyed by exam context ("set:<id>" or "passage:<id>")
  const [answersByContext, setAnswersByContext] = useLocalStorage<
    Record<string, Record<number, number>>
  >('vstep_b1_reading_inprogress', {});
  const [flaggedByContext, setFlaggedByContext] = useLocalStorage<Record<string, number[]>>(
    'vstep_b1_reading_flagged',
    {}
  );
  const [submittedContexts, setSubmittedContexts] = useState<Record<string, boolean>>({});
  const [saveToast, setSaveToast] = useState('');
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [showGlossary, setShowGlossary] = useState(false);

  const activeSet = useMemo(
    () => READING_EXAM_SETS.find((s) => s.id === activeSetId) || READING_EXAM_SETS[0],
    [activeSetId]
  );

  const currentPassage = useMemo(() => {
    if (mode === 'topic') {
      return (
        ALL_READING_PASSAGES.find((p) => p.id === activeTopicPassageId) ||
        ALL_READING_PASSAGES[0]
      );
    }
    return (
      activeSet.passages.find((p) => p.partNumber === activePart) || activeSet.passages[0]
    );
  }, [mode, activeSet, activePart, activeTopicPassageId]);

  const activePassages = useMemo(
    () => (mode === 'topic' ? [currentPassage] : activeSet.passages),
    [mode, currentPassage, activeSet]
  );

  const contextKey = mode === 'topic' ? `passage:${currentPassage.id}` : `set:${activeSet.id}`;
  const answers = useMemo(
    () => answersByContext[contextKey] ?? {},
    [answersByContext, contextKey]
  );
  const flaggedIds = useMemo(
    () => flaggedByContext[contextKey] ?? [],
    [flaggedByContext, contextKey]
  );
  const submitted = Boolean(submittedContexts[contextKey]);

  const totalQuestions = useMemo(
    () => activePassages.reduce((acc, p) => acc + p.questions.length, 0),
    [activePassages]
  );

  const defaultDuration = mode === 'topic' ? 15 * 60 : 60 * 60;

  const scoreStats = useMemo(() => {
    let correct = 0;
    const byType: Record<ReadingQuestionType, { total: number; correct: number }> = {
      'Main Idea': { total: 0, correct: 0 },
      Detail: { total: 0, correct: 0 },
      'Word in Context': { total: 0, correct: 0 },
      Reference: { total: 0, correct: 0 },
      Inference: { total: 0, correct: 0 },
    };

    for (const p of activePassages) {
      for (const q of p.questions) {
        byType[q.type].total += 1;
        if (answers[q.id] === q.correctIndex) {
          correct += 1;
          byType[q.type].correct += 1;
        }
      }
    }
    const rawScore = totalQuestions > 0 ? (correct / totalQuestions) * 10 : 0;
    const vstepScore = roundToHalf(rawScore);
    return { correct, vstepScore, byType };
  }, [activePassages, answers, totalQuestions]);

  const handleSubmit = (auto = false) => {
    const answered = Object.keys(answers).length;
    if (
      !auto &&
      answered < totalQuestions &&
      !window.confirm(
        `Bạn mới chọn ${answered}/${totalQuestions} câu hỏi. Bạn vẫn muốn nộp bài?`
      )
    ) {
      return;
    }
    timer.pause();
    setSubmittedContexts((prev) => ({ ...prev, [contextKey]: true }));

    const now = new Date().toLocaleString('vi-VN');
    for (const p of activePassages) {
      const pCorrect = p.questions.filter((q) => answers[q.id] === q.correctIndex).length;
      const pScore = roundToHalf((pCorrect / p.questions.length) * 10);
      onSavePassageProgress(p.id, {
        bestCorrect: pCorrect,
        total: p.questions.length,
        bestScore: pScore,
        updatedAt: now,
      });
    }

    onFinishExam(scoreStats.vstepScore, scoreStats.correct);
  };

  const timer = useTimer({
    initialSeconds: defaultDuration,
    onExpire: () => {
      if (!submitted) handleSubmit(true);
    },
  });

  const answeredCount = Object.keys(answers).length;

  const handleSelectMode = (nextMode: ReadingPracticeMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setShowGlossary(false);
    timer.reset(nextMode === 'topic' ? 15 * 60 : 60 * 60, false);
  };

  const handleSelectSet = (setId: string) => {
    setActiveSetId(setId);
    setActivePart(1);
    setShowGlossary(false);
    timer.reset(60 * 60, false);
  };

  const handleSelectTopicPassage = (passageId: string) => {
    setActiveTopicPassageId(passageId);
    setShowGlossary(false);
    timer.reset(15 * 60, false);
  };

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (submitted) return;
    setAnswersByContext((prev) => ({
      ...prev,
      [contextKey]: { ...(prev[contextKey] ?? {}), [questionId]: optionIndex },
    }));
  };

  const handleToggleFlag = (questionId: number) => {
    setFlaggedByContext((prev) => {
      const current = prev[contextKey] ?? [];
      const next = current.includes(questionId)
        ? current.filter((id) => id !== questionId)
        : [...current, questionId];
      return { ...prev, [contextKey]: next };
    });
  };

  const handleSaveNotice = () => {
    setAnswersByContext((prev) => ({ ...prev }));
    setSaveToast(
      'ĐÃ LƯU BÀI LÀM VÀO BỘ NHỚ TRÌNH DUYỆT (An toàn khi chuyển tab)'
    );
    window.setTimeout(() => setSaveToast(''), 2800);
  };

  const handleReset = () => {
    setAnswersByContext((prev) => {
      const next = { ...prev };
      delete next[contextKey];
      return next;
    });
    setFlaggedByContext((prev) => {
      const next = { ...prev };
      delete next[contextKey];
      return next;
    });
    setSubmittedContexts((prev) => ({ ...prev, [contextKey]: false }));
    if (mode === 'full') setActivePart(1);
    timer.reset(defaultDuration, false);
  };

  const scrollToQuestion = (qId: number) => {
    const el = document.getElementById(`reading-q-${qId}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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

  const passageFontClass =
    fontScale === 'sm'
      ? 'text-xs leading-6'
      : fontScale === 'lg'
        ? 'text-base leading-8'
        : 'text-sm leading-7';

  return (
    <div className="mx-auto max-w-7xl space-y-4 p-3 sm:p-6">
      {/* Mode & Topic/Set Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 sm:text-base">
              Ngân hàng Đọc hiểu VSTEP · 3 Bộ đề ({ALL_READING_PASSAGES.length} Topics · 120 câu)
            </h2>
            <p className="text-xs text-slate-500">
              Chọn chế độ Thi 4 bài liên hoàn (60p) hoặc Luyện từng Topic lẻ (15p) từ B1 Dễ đến B2–C1.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleSelectMode('full')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                mode === 'full'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Thi Full 4 Passages (40 câu)
            </button>
            <button
              onClick={() => handleSelectMode('topic')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                mode === 'topic'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <BookMarked className="h-3.5 w-3.5" />
              Luyện lẻ từng Topic (10 câu)
            </button>
          </div>
        </div>

        {mode === 'full' ? (
          <div className="mt-3 grid gap-2.5 md:grid-cols-3">
            {READING_EXAM_SETS.map((set) => {
              const active = set.id === activeSet.id;
              const setAnswers = answersByContext[`set:${set.id}`] ?? {};
              const setAnsweredCount = Object.keys(setAnswers).length;
              return (
                <button
                  key={set.id}
                  onClick={() => handleSelectSet(set.id)}
                  className={`rounded-xl border p-3 text-left transition ${
                    active
                      ? 'border-blue-600 bg-blue-50/70 shadow-2xs'
                      : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        set.difficulty === 'easy'
                          ? 'bg-emerald-100 text-emerald-800'
                          : set.difficulty === 'medium'
                            ? 'bg-sky-100 text-sky-800'
                            : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {set.difficultyLabel}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-slate-500">
                      {setAnsweredCount}/40 câu
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                    {set.title}
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-600">{set.subtitle}</p>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {ALL_READING_PASSAGES.map((p) => {
              const active = p.id === currentPassage.id;
              const diffBadge = getDifficultyBadge(p.difficulty);
              const prog = readingProgress[p.id];
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectTopicPassage(p.id)}
                  className={`rounded-xl border p-2.5 text-left transition ${
                    active
                      ? 'border-blue-600 bg-blue-50/80 shadow-2xs'
                      : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${diffBadge.cls}`}>
                      {diffBadge.label}
                    </span>
                    {prog ? (
                      <span className="font-mono text-[10px] font-bold text-emerald-700">
                        {prog.bestCorrect}/{prog.total} ({prog.bestScore.toFixed(1)})
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400">Chưa làm</span>
                    )}
                  </div>
                  <div className="mt-1 line-clamp-2 text-xs font-bold text-slate-900">{p.title}</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {p.topicTag || p.levelTag}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* VSTEP Computer Exam Header Simulation */}
      <div className="rounded-2xl bg-slate-900 p-4 text-white shadow-md">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-blue-600 px-2.5 py-0.5 text-xs font-bold uppercase">
                VSTEP Reading Simulation
              </span>
              <span className="text-xs text-slate-300">
                {mode === 'full'
                  ? `${activeSet.title} · 4 Passages · ${totalQuestions} câu · 60 phút`
                  : `Luyện Topic lẻ · 1 Passage · ${totalQuestions} câu · 15 phút`}
              </span>
            </div>
            <h1 className="mt-1 text-lg font-extrabold sm:text-xl">
              {mode === 'full' ? activeSet.title : currentPassage.title}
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
          {mode === 'full' ? (
            <div className="flex flex-wrap gap-2">
              {activeSet.passages.map((p) => {
                const partAnswered = p.questions.filter((q) => answers[q.id] !== undefined).length;
                const active = activePart === p.partNumber;
                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      setActivePart(p.partNumber);
                      setShowGlossary(false);
                    }}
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
          ) : (
            <div className="text-xs font-semibold text-amber-300">
              Đang luyện: {currentPassage.levelTag}
            </div>
          )}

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
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <span className="rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-bold text-white">
                Kết quả thi thử Reading
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-emerald-950">
                Đúng {scoreStats.correct}/{totalQuestions} câu · Quy đổi:{' '}
                <span className="font-mono text-blue-700">
                  {scoreStats.vstepScore.toFixed(1)} / 10
                </span>
              </h2>
              <p className="mt-1 text-xs text-emerald-900 sm:text-sm">
                {scoreStats.vstepScore >= 4.0
                  ? 'Chúc mừng! Điểm Reading đã đạt chuẩn B1 trở lên (≥ 4.0). Hãy xem giải thích bên dưới để rút kinh nghiệm thêm.'
                  : 'Cần luyện thêm kỹ năng tìm từ khóa (Detail) và đoán nghĩa từ trong ngữ cảnh để đạt ≥ 40% số câu đúng (4.0/10).'}
              </p>
            </div>

            {/* Per-Question-Type Accuracy */}
            <div className="flex flex-wrap gap-2">
              {QUESTION_TYPES.map((qType) => {
                const stat = scoreStats.byType[qType];
                if (stat.total === 0) return null;
                return (
                  <div
                    key={qType}
                    className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-center"
                  >
                    <div className="text-[10px] font-bold text-slate-500">{qType}</div>
                    <div className="font-mono text-xs font-extrabold text-emerald-800">
                      {stat.correct}/{stat.total}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Split Screen Reading Layout (Matching VSTEP Computer UI) */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Passage */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6 lg:max-h-[72vh] lg:overflow-y-auto">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex flex-wrap items-center gap-2">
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

            {/* Font size & Glossary Controls */}
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 text-[11px] font-bold text-slate-600">
                <Type className="ml-1 h-3 w-3 text-slate-400" />
                {(
                  [
                    { id: 'sm', label: 'A-' },
                    { id: 'md', label: 'A' },
                    { id: 'lg', label: 'A+' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFontScale(f.id)}
                    className={`rounded-md px-1.5 py-0.5 transition ${
                      fontScale === f.id
                        ? 'bg-white text-blue-700 shadow-2xs'
                        : 'hover:text-slate-900'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {currentPassage.glossary && currentPassage.glossary.length > 0 && (
                <button
                  onClick={() => setShowGlossary((prev) => !prev)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                    showGlossary
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200 hover:bg-amber-100'
                  }`}
                >
                  <BookMarked className="h-3 w-3" />
                  Từ vựng gợi ý ({currentPassage.glossary.length})
                </button>
              )}
            </div>
          </div>

          {showGlossary && currentPassage.glossary && (
            <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3">
              <div className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
                Từ khóa hỗ trợ đọc hiểu nhanh:
              </div>
              <div className="flex flex-wrap gap-2">
                {currentPassage.glossary.map((g) => (
                  <span
                    key={g.word}
                    className="rounded-lg bg-white px-2.5 py-1 text-xs shadow-2xs ring-1 ring-amber-200"
                  >
                    <strong className="text-blue-900">{g.word}</strong>:{' '}
                    <span className="text-slate-700">{g.vi}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          <h2 className="mb-4 text-lg font-extrabold text-slate-900">{currentPassage.title}</h2>
          <div className={`space-y-4 text-slate-800 ${passageFontClass}`}>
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

        {/* Right: Question Navigator + Questions */}
        <div className="space-y-3 lg:col-span-6 lg:max-h-[72vh] lg:overflow-y-auto lg:pr-1">
          {/* Question Navigator Palette */}
          <div className="sticky top-0 z-10 flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white/95 p-2.5 shadow-2xs backdrop-blur-xs">
            <span className="mr-1 text-[11px] font-bold text-slate-500">Câu hỏi:</span>
            {currentPassage.questions.map((q) => {
              const chosen = answers[q.id];
              const isFlagged = flaggedIds.includes(q.id);
              const isOk = chosen === q.correctIndex;
              let pillCls = 'bg-slate-100 text-slate-600 hover:bg-slate-200';
              if (submitted) {
                pillCls = isOk
                  ? 'bg-emerald-600 text-white'
                  : 'bg-rose-500 text-white';
              } else if (isFlagged) {
                pillCls = 'bg-amber-400 text-slate-950 ring-1 ring-amber-500';
              } else if (chosen !== undefined) {
                pillCls = 'bg-blue-600 text-white';
              }
              return (
                <button
                  key={q.id}
                  onClick={() => scrollToQuestion(q.id)}
                  className={`h-7 min-w-7 rounded-lg px-1.5 font-mono text-xs font-bold transition ${pillCls}`}
                  title={isFlagged ? 'Đã đánh dấu xem lại' : `Đi tới câu ${q.id}`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>

          {currentPassage.questions.map((q) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            const isFlagged = flaggedIds.includes(q.id);
            return (
              <div
                key={q.id}
                id={`reading-q-${q.id}`}
                className={`rounded-2xl border bg-white p-4 shadow-xs ${
                  isFlagged && !submitted ? 'border-amber-400 ring-1 ring-amber-200' : 'border-slate-200'
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                    {q.type}
                  </span>
                  <div className="flex items-center gap-2">
                    {!submitted && (
                      <button
                        onClick={() => handleToggleFlag(q.id)}
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition ${
                          isFlagged
                            ? 'bg-amber-100 text-amber-800'
                            : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                        }`}
                        title="Đánh dấu câu phân vân để xem lại"
                      >
                        <Flag className="h-3 w-3" />
                        {isFlagged ? 'Đã cắm cờ' : 'Xem lại'}
                      </button>
                    )}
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
