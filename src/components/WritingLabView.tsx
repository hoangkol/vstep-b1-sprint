import React, { useCallback, useMemo, useState } from 'react';
import {
  BookOpenCheck,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  FilePlus2,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { WRITING_PROMPTS, WRITING_TEMPLATES } from '../data/writingData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useTimer } from '../hooks/useTimer';
import type { SavedWriting, WritingTaskType } from '../types/vstep';

interface WritingLabViewProps {
  savedWritings: SavedWriting[];
  onSaveWriting: (item: SavedWriting) => void;
  onDeleteWriting: (id: string) => void;
}

const LINKERS_TO_DETECT = [
  'firstly',
  'first of all',
  'secondly',
  'finally',
  'moreover',
  'furthermore',
  'in addition',
  'however',
  'nevertheless',
  'on the one hand',
  'on the other hand',
  'therefore',
  'consequently',
  'for example',
  'for instance',
  'in conclusion',
  'to sum up',
  'from my perspective',
  'in my opinion',
];

export const WritingLabView: React.FC<WritingLabViewProps> = ({
  savedWritings,
  onSaveWriting,
  onDeleteWriting,
}) => {
  const [taskFilter, setTaskFilter] = useState<WritingTaskType>('task1');
  const promptsForTask = useMemo(
    () => WRITING_PROMPTS.filter((p) => p.taskType === taskFilter),
    [taskFilter]
  );

  const [selectedPromptId, setSelectedPromptId] = useState<string>(WRITING_PROMPTS[0].id);
  const activePrompt = useMemo(
    () =>
      promptsForTask.find((p) => p.id === selectedPromptId) ||
      promptsForTask[0] ||
      WRITING_PROMPTS[0],
    [promptsForTask, selectedPromptId]
  );

  const [draftsByPrompt, setDraftsByPrompt] = useLocalStorage<Record<string, string>>(
    'vstep_b1_writing_drafts',
    {}
  );
  const [assistantTab, setAssistantTab] = useState<'template' | 'outline' | 'sample'>('template');
  const [saveNotice, setSaveNotice] = useState('');
  const [copiedNotice, setCopiedNotice] = useState(false);

  const draft = draftsByPrompt[activePrompt.id] ?? '';
  const setDraft = useCallback(
    (updater: string | ((prev: string) => string)) => {
      setDraftsByPrompt((prev) => {
        const cur = prev[activePrompt.id] ?? '';
        const nextVal = typeof updater === 'function' ? updater(cur) : updater;
        return { ...prev, [activePrompt.id]: nextVal };
      });
    },
    [activePrompt.id, setDraftsByPrompt]
  );

  const targetSeconds = activePrompt.taskType === 'task1' ? 20 * 60 : 40 * 60;
  const targetWords = activePrompt.taskType === 'task1' ? 120 : 250;

  const timer = useTimer({ initialSeconds: targetSeconds });

  const activeTemplate = useMemo(
    () =>
      WRITING_TEMPLATES.find((t) => t.id === activePrompt.templateId) ||
      WRITING_TEMPLATES.find((t) => t.taskType === activePrompt.taskType) ||
      WRITING_TEMPLATES[0],
    [activePrompt]
  );

  const wordCount = useMemo(() => {
    const trimmed = draft.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [draft]);

  const analysis = useMemo(() => {
    const lower = draft.toLowerCase();
    const paragraphs = draft
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean).length;
    const usedLinkers = LINKERS_TO_DETECT.filter((l) => lower.includes(l));
    const hasGreeting = /\bdear\b/i.test(draft);
    const hasSignoff = /(best wishes|yours faithfully|yours sincerely|regards)/i.test(draft);
    const paragraphsOk =
      activePrompt.taskType === 'task2' ? paragraphs >= 4 : paragraphs >= 3;

    // Heuristic self-estimate on 0-9.5 scale based on length, structure, linkers & format
    let est = 0;
    if (wordCount >= targetWords) est += 4.5;
    else if (wordCount >= Math.round(targetWords * 0.7)) est += 3.0;
    else if (wordCount >= 30) est += 1.5;

    if (paragraphsOk) est += 1.5;
    else if (paragraphs >= 2) est += 0.5;

    est += Math.min(2.0, usedLinkers.length * 0.5);

    if (activePrompt.taskType === 'task1') {
      if (hasGreeting) est += 0.5;
      if (hasSignoff) est += 0.5;
    } else if (wordCount >= targetWords) {
      est += 1.0;
    }

    const estimatedBand = Math.round(Math.min(9.5, est) * 2) / 2;

    return {
      wordOk: wordCount >= targetWords,
      paragraphs,
      paragraphsOk,
      usedLinkers,
      hasGreeting,
      hasSignoff,
      estimatedBand,
    };
  }, [draft, wordCount, targetWords, activePrompt.taskType]);

  const handleSwitchTask = (task: WritingTaskType) => {
    setTaskFilter(task);
    const first = WRITING_PROMPTS.find((p) => p.taskType === task);
    if (first) {
      setSelectedPromptId(first.id);
      timer.reset(task === 'task1' ? 20 * 60 : 40 * 60, false);
    }
  };

  const handleSelectPrompt = (id: string) => {
    setSelectedPromptId(id);
    const p = WRITING_PROMPTS.find((item) => item.id === id);
    if (p) {
      timer.reset(p.taskType === 'task1' ? 20 * 60 : 40 * 60, false);
    }
  };

  const handleInsertTemplate = () => {
    if (draft.trim() && !window.confirm('Chèn khung Template vào bài hiện tại (sẽ thay thế nội dung đang gõ)?')) {
      return;
    }
    setDraft(activeTemplate.structure);
  };

  const handleSave = () => {
    if (!draft.trim()) return;
    onSaveWriting({
      id: `${activePrompt.id}-${Date.now()}`,
      promptId: activePrompt.id,
      promptTitle: activePrompt.title,
      taskType: activePrompt.taskType,
      content: draft,
      wordCount,
      updatedAt: new Date().toLocaleString('vi-VN'),
    });
    setSaveNotice('Đã lưu bài viết vào trình duyệt!');
    window.setTimeout(() => setSaveNotice(''), 2500);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-5 p-4 sm:p-6 lg:p-8">
      {/* Top VSTEP Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:flex-row lg:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            Phòng Luyện Writing VSTEP (60 phút · 2 Tasks)
          </h1>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Task 1 (1/3 điểm, ≥120 từ) &amp; Task 2 (2/3 điểm, ≥250 từ). Chèn khung Template và tự
            kiểm tra từ nối trước khi nộp.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleSwitchTask('task1')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              taskFilter === 'task1'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Task 1 · Viết thư (120 từ)
          </button>
          <button
            onClick={() => handleSwitchTask('task2')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              taskFilter === 'task2'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Task 2 · Viết luận (250 từ)
          </button>
        </div>
      </div>

      {/* Prompt Selector Chips */}
      <div className="flex flex-wrap gap-2">
        {promptsForTask.map((p) => {
          const active = p.id === activePrompt.id;
          return (
            <button
              key={p.id}
              onClick={() => handleSelectPrompt(p.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                active
                  ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {p.isUpdate2026 && <Sparkles className="h-3.5 w-3.5 text-amber-500" />}
              <span>{p.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split Area */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Exam Editor */}
        <div className="space-y-4 lg:col-span-7">
          {/* Exam Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-white shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1 font-mono text-base font-bold">
                <Clock className="h-4 w-4" />
                {timer.formatted}
              </div>
              <button
                onClick={timer.isRunning ? timer.pause : timer.start}
                className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold hover:bg-white/25"
              >
                {timer.isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {timer.isRunning ? 'Tạm dừng' : 'Bắt đầu bấm giờ'}
              </button>
              <button
                onClick={() => timer.reset(targetSeconds, false)}
                title="Đặt lại đồng hồ"
                className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                  analysis.wordOk
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-amber-500/20 text-amber-200'
                }`}
              >
                Words: {wordCount} / {targetWords}+
              </span>
            </div>
          </div>

          {/* Prompt Box */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                {activePrompt.categoryLabel}
              </span>
              {activePrompt.isUpdate2026 && (
                <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                  Chủ đề mới 2025–2026
                </span>
              )}
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800">
              {activePrompt.promptText}
            </pre>
          </div>

          {/* Textarea */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={14}
              placeholder={`Gõ bài làm ${
                activePrompt.taskType === 'task1' ? 'viết thư (tối thiểu 120 từ)' : 'viết luận (tối thiểu 250 từ)'
              } tại đây... hoặc bấm "Chèn Template" ở khung bên phải để bắt đầu nhanh!`}
              className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm leading-relaxed text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
            />

            {/* Live B1 Self-check */}
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700">
                  Kiểm tra nhanh tiêu chí VSTEP B1:
                </span>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-blue-100 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-800">
                    Ước lượng: {analysis.estimatedBand.toFixed(1)}/10
                  </span>
                  {saveNotice && (
                    <span className="text-xs font-bold text-emerald-700">{saveNotice}</span>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold ${
                    analysis.wordOk
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Độ dài: {wordCount}/{targetWords} từ
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold ${
                    analysis.paragraphsOk
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  Số đoạn: {analysis.paragraphs} {activePrompt.taskType === 'task2' ? '(nên ≥4)' : '(nên ≥3)'}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold ${
                    analysis.usedLinkers.length >= 2
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  Từ nối dùng: {analysis.usedLinkers.length}
                </span>
                {activePrompt.taskType === 'task1' && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold ${
                      analysis.hasGreeting && analysis.hasSignoff
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    Đủ Dear... &amp; Ký tên: {analysis.hasGreeting && analysis.hasSignoff ? 'Có' : 'Chưa'}
                  </span>
                )}
              </div>
              {analysis.usedLinkers.length > 0 && (
                <div className="mt-2 text-[11px] text-slate-600">
                  Từ nối đã nhận diện:{' '}
                  <span className="font-semibold text-blue-700">
                    {analysis.usedLinkers.join(', ')}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setDraft('')}
                  className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Xóa trắng
                </button>
                <button
                  disabled={!draft.trim()}
                  onClick={() => {
                    navigator.clipboard?.writeText(draft);
                    setCopiedNotice(true);
                    window.setTimeout(() => setCopiedNotice(false), 1800);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {copiedNotice ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Đã chép!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Sao chép bài
                    </>
                  )}
                </button>
              </div>
              <button
                onClick={handleSave}
                disabled={!draft.trim()}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                Lưu bài vào bộ nhớ
              </button>
            </div>
          </div>
        </div>

        {/* Right: Assistant Drawer (Template / Outline / Sample) + Saved List */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="mb-4 flex gap-1.5 rounded-xl bg-slate-100 p-1">
              {(
                [
                  { id: 'template', label: 'Khung Template', icon: FilePlus2 },
                  { id: 'outline', label: 'Dàn ý & Từ vựng', icon: Lightbulb },
                  { id: 'sample', label: 'Bài mẫu B1–B2', icon: Eye },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = assistantTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setAssistantTab(tab.id)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                      active ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {assistantTab === 'template' && (
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{activeTemplate.name}</h3>
                    <p className="mt-0.5 text-xs text-slate-500">{activeTemplate.whenToUse}</p>
                  </div>
                  <button
                    onClick={handleInsertTemplate}
                    className="shrink-0 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
                  >
                    Chèn Template
                  </button>
                </div>
                <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-sans text-xs leading-relaxed text-slate-800">
                  {activeTemplate.structure}
                </pre>
                <div className="space-y-1 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
                  <div className="font-bold">Lưu ý ăn điểm:</div>
                  {activeTemplate.tips.map((tip) => (
                    <div key={tip}>• {tip}</div>
                  ))}
                </div>
              </div>
            )}

            {assistantTab === 'outline' && (
              <div className="space-y-4">
                <div>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Yêu cầu trọng tâm
                  </h3>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {activePrompt.requirementsVi.map((r) => (
                      <li key={r}>• {r}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Dàn ý triển khai nhanh
                  </h3>
                  <ol className="space-y-1.5 text-xs text-slate-700">
                    {activePrompt.outlineVi.map((o, idx) => (
                      <li key={o} className="rounded-lg bg-slate-50 p-2">
                        <strong className="text-blue-700">Bước {idx + 1}:</strong> {o}
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Từ vựng gợi ý (Bấm để chèn vào bài)
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activePrompt.usefulVocab.map((v) => (
                      <button
                        key={v.en}
                        onClick={() => setDraft((prev) => (prev ? `${prev} ${v.en}` : v.en))}
                        className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-left text-xs transition hover:bg-blue-100"
                      >
                        <span className="font-bold text-blue-900">{v.en}</span>
                        <span className="ml-1 text-slate-600">({v.vi})</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {assistantTab === 'sample' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Bài mẫu chuẩn B1–B2</span>
                  <span className="font-mono font-semibold">
                    {activePrompt.sampleAnswer.trim().split(/\s+/).length} từ
                  </span>
                </div>
                <pre className="max-h-96 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-sans text-xs leading-relaxed text-slate-800 sm:text-sm">
                  {activePrompt.sampleAnswer}
                </pre>
              </div>
            )}
          </div>

          {/* Saved Writings */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="mb-3 flex items-center gap-2">
              <BookOpenCheck className="h-4 w-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Bài viết đã lưu ({savedWritings.length})
              </h3>
            </div>
            {savedWritings.length === 0 ? (
              <p className="text-xs text-slate-500">
                Chưa có bài viết nào được lưu. Viết xong hãy bấm "Lưu bài vào bộ nhớ" để xem lại sau.
              </p>
            ) : (
              <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                {savedWritings.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 p-2.5"
                  >
                    <button
                      onClick={() => {
                        setTaskFilter(item.taskType);
                        setSelectedPromptId(item.promptId);
                        setDraft(item.content);
                      }}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="truncate text-xs font-bold text-slate-900">
                        {item.promptTitle}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {item.wordCount} từ · {item.updatedAt}
                      </div>
                    </button>
                    <button
                      onClick={() => onDeleteWriting(item.id)}
                      title="Xóa bài lưu"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-100 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
