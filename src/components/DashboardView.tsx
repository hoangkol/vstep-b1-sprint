import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Download,
  FileText,
  Headphones,
  Mic,
  Monitor,
  Smartphone,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  COMPUTER_EXAM_STEPS,
  EXAM_STRUCTURE_Q729,
  EXAM_UPDATES_2025_2026,
  SPRINT_7_DAYS_PLAN,
} from '../data/examGuideData';
import type { AppTab, ExamAttemptSummary, MockExamRecord } from '../types/vstep';

interface DashboardViewProps {
  onNavigate: (tab: AppTab) => void;
  masteredVocabCount: number;
  totalVocabCount: number;
  savedWritingsCount: number;
  practicedSpeakingCount: number;
  examSummary: ExamAttemptSummary;
  completedReadingPassagesCount: number;
  latestMockExam?: MockExamRecord;
  completedDays: number[];
  onToggleDay: (day: number) => void;
  canInstallPWA: boolean;
  onInstallPWA: () => void;
  isIOS: boolean;
  isStandalone: boolean;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  syncNotice: string;
}

function roundToHalf(value: number): number {
  return Math.round(value * 2) / 2;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigate,
  masteredVocabCount,
  totalVocabCount,
  savedWritingsCount,
  practicedSpeakingCount,
  examSummary,
  completedReadingPassagesCount,
  latestMockExam,
  completedDays,
  onToggleDay,
  canInstallPWA,
  onInstallPWA,
  isIOS,
  isStandalone,
  onExportBackup,
  onImportBackup,
  syncNotice,
}) => {
  const [scores, setScores] = useState({
    listening: 4.0,
    reading: 4.5,
    writing: 5.0,
    speaking: 4.5,
  });

  const scoreResult = useMemo(() => {
    const rawAvg = (scores.listening + scores.reading + scores.writing + scores.speaking) / 4;
    const finalScore = roundToHalf(rawAvg);
    let levelLabel = 'Chưa đạt (Dưới B1)';
    let badgeClass = 'bg-rose-100 text-rose-700 border-rose-200';
    let advice =
      'Cần nâng tổng điểm trung bình lên tối thiểu 3.75 (được làm tròn thành 4.0) để đạt chứng chỉ B1.';

    if (finalScore >= 8.5) {
      levelLabel = 'Đạt Bậc 5 (C1)';
      badgeClass = 'bg-purple-100 text-purple-700 border-purple-200';
      advice = 'Xuất sắc! Điểm số ở mức thành thạo cao nhất của kỳ thi VSTEP.3-5.';
    } else if (finalScore >= 6.0) {
      levelLabel = 'Đạt Bậc 4 (B2)';
      badgeClass = 'bg-blue-100 text-blue-700 border-blue-200';
      advice = 'Rất tốt! Mức điểm này vượt chuẩn B1 và đạt luôn chuẩn B2.';
    } else if (finalScore >= 4.0) {
      levelLabel = 'Đạt Bậc 3 (B1)';
      badgeClass = 'bg-emerald-100 text-emerald-700 border-emerald-200';
      advice =
        'Đạt chuẩn B1! Mẹo an toàn: không để kỹ năng nào dưới 3.0 và cố giữ Viết + Nói từ 4.5 trở lên.';
    }

    return { rawAvg, finalScore, levelLabel, badgeClass, advice };
  }, [scores]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-4 sm:p-6 lg:p-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 p-6 text-white shadow-xl sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-amber-200 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Cập nhật xu hướng thi VSTEP 2025–2026 · Quy chuẩn QĐ 729 &amp; TT 09/2026
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Trung tâm Ôn Thi Cấp Tốc B1 VSTEP
            </h1>
            <p className="text-sm leading-relaxed text-blue-100 sm:text-base">
              Tích hợp trọn bộ Mindmap 14 chủ đề + 5 chủ đề mới (AI, Giáo dục số, Sống xanh, Sức
              khỏe tinh thần, Tiêu dùng hiện đại), phòng luyện Writing/Speaking theo Template và 3 bộ
              đề Reading (12 Topics từ B1 Dễ đến B2–C1) / Listening 35 câu sát phòng thi máy tính.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onNavigate('mock-exam')}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
              >
                <ClipboardCheck className="h-4 w-4" />
                Vào Phòng Thi Thử 4 Kỹ Năng
              </button>
              <button
                onClick={() => onNavigate('vocab')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/25"
              >
                <Brain className="h-4 w-4" />
                Học từ vựng (Có Audio MP3)
              </button>
              {canInstallPWA && (
                <button
                  onClick={onInstallPWA}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-emerald-400"
                >
                  <Smartphone className="h-4 w-4" />
                  Cài thành App trên máy
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:w-80">
            <button
              onClick={() => onNavigate('vocab')}
              className="rounded-xl bg-white/10 p-3.5 text-left backdrop-blur-xs transition hover:bg-white/20"
            >
              <div className="text-xs text-blue-200">Từ vựng đã thuộc</div>
              <div className="mt-1 font-mono text-2xl font-bold">
                {masteredVocabCount}/{totalVocabCount}
              </div>
            </button>
            <button
              onClick={() => onNavigate('writing')}
              className="rounded-xl bg-white/10 p-3.5 text-left backdrop-blur-xs transition hover:bg-white/20"
            >
              <div className="text-xs text-blue-200">Bài viết đã lưu</div>
              <div className="mt-1 font-mono text-2xl font-bold">{savedWritingsCount} bài</div>
            </button>
            <button
              onClick={() => onNavigate('reading')}
              className="rounded-xl bg-white/10 p-3.5 text-left backdrop-blur-xs transition hover:bg-white/20"
            >
              <div className="text-xs text-blue-200">Reading (12 Topics)</div>
              <div className="mt-1 font-mono text-2xl font-bold">
                {examSummary.readingBestScore !== undefined
                  ? `${examSummary.readingBestScore.toFixed(1)}/10`
                  : 'Chưa thi'}
              </div>
              <div className="mt-0.5 text-[11px] text-blue-200">
                Đã luyện: {completedReadingPassagesCount}/12 bài
              </div>
            </button>
            <button
              onClick={() => onNavigate('listening')}
              className="rounded-xl bg-white/10 p-3.5 text-left backdrop-blur-xs transition hover:bg-white/20"
            >
              <div className="text-xs text-blue-200">Điểm Listening thử</div>
              <div className="mt-1 font-mono text-2xl font-bold">
                {examSummary.listeningBestScore !== undefined
                  ? `${examSummary.listeningBestScore.toFixed(1)}/10`
                  : 'Chưa thi'}
              </div>
              {latestMockExam && (
                <div className="mt-0.5 text-[11px] text-amber-200">
                  Mock gần nhất: {latestMockExam.averageScore.toFixed(1)}/10
                </div>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Quick Start 4 Skills */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            tab: 'listening' as AppTab,
            title: 'Listening · 35 câu',
            desc: 'Audio TTS chia 3 Parts, chế độ nghe 1 lần như thi thật + Transcript.',
            icon: Headphones,
            color: 'bg-sky-50 text-sky-700 border-sky-200',
          },
          {
            tab: 'reading' as AppTab,
            title: 'Reading · 3 Bộ đề (12 Topics)',
            desc: 'Thi 40 câu hoặc luyện lẻ từng Topic từ B1 Dễ đến B2–C1, có từ vựng gợi ý.',
            icon: BookOpen,
            color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          },
          {
            tab: 'writing' as AppTab,
            title: 'Writing · 2 Tasks',
            desc: 'Đếm từ real-time, chèn Template Thư/Luận & tự kiểm tra từ nối.',
            icon: FileText,
            color: 'bg-amber-50 text-amber-700 border-amber-200',
          },
          {
            tab: 'speaking' as AppTab,
            title: 'Speaking · 3 Parts',
            desc: `Sơ đồ Mindmap Part 3, đếm ngược 60s & ghi âm mic (${practicedSpeakingCount} lượt).`,
            icon: Mic,
            color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.tab}
              onClick={() => onNavigate(card.tab)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <div
                  className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${card.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{card.desc}</p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                Vào luyện ngay
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          );
        })}
      </section>

      {/* Score Calculator + 2025-2026 Updates */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Máy tính quy đổi điểm VSTEP */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <Calculator className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Máy tính điểm đậu B1 VSTEP</h2>
                <p className="text-xs text-slate-500">
                  Thang 0–10 mỗi kỹ năng, trung bình cộng làm tròn đến 0.5
                </p>
              </div>
            </div>
            {(examSummary.listeningBestScore !== undefined ||
              examSummary.readingBestScore !== undefined ||
              latestMockExam) && (
              <button
                onClick={() =>
                  setScores((prev) => ({
                    listening:
                      examSummary.listeningBestScore ??
                      latestMockExam?.listeningScore ??
                      prev.listening,
                    reading:
                      examSummary.readingBestScore ??
                      latestMockExam?.readingScore ??
                      prev.reading,
                    writing: latestMockExam?.writingScore ?? prev.writing,
                    speaking: latestMockExam?.speakingScore ?? prev.speaking,
                  }))
                }
                className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-[11px] font-bold text-blue-700 transition hover:bg-blue-100"
              >
                Nạp điểm thi thử của tôi
              </button>
            )}
          </div>

          <div className="space-y-4">
            {(
              [
                { key: 'listening', label: 'Listening (Nghe)' },
                { key: 'reading', label: 'Reading (Đọc)' },
                { key: 'writing', label: 'Writing (Viết)' },
                { key: 'speaking', label: 'Speaking (Nói)' },
              ] as const
            ).map((item) => (
              <div key={item.key}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{item.label}</span>
                  <span className="font-mono font-bold text-blue-700">
                    {scores[item.key].toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={0.5}
                  value={scores[item.key]}
                  onChange={(e) =>
                    setScores((prev) => ({
                      ...prev,
                      [item.key]: parseFloat(e.target.value),
                    }))
                  }
                  className="h-2 w-full cursor-pointer accent-blue-600"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  Trung bình thô: {scoreResult.rawAvg.toFixed(2)} → Làm tròn:
                </div>
                <div className="mt-0.5 font-mono text-3xl font-extrabold text-slate-900">
                  {scoreResult.finalScore.toFixed(1)}{' '}
                  <span className="text-sm font-normal text-slate-500">/ 10</span>
                </div>
              </div>
              <span
                className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${scoreResult.badgeClass}`}
              >
                {scoreResult.levelLabel}
              </span>
            </div>
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate-600">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              {scoreResult.advice}
            </p>
          </div>
        </div>

        {/* Cập nhật đợt thi gần đây 2025-2026 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Update kỳ thi VSTEP 2025 – 2026
                </h2>
                <p className="text-xs text-slate-500">
                  Tổng hợp thay đổi quy chế, xu hướng đề &amp; từ vựng mới nhất
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {EXAM_UPDATES_2025_2026.map((u) => (
              <div
                key={u.title}
                className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 transition hover:border-amber-200 hover:bg-amber-50/30"
              >
                <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                  {u.tag}
                </span>
                <h3 className="mt-2 text-sm font-bold text-slate-900">{u.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lộ trình cấp tốc 7 ngày + Cấu trúc đề QĐ 729 & Thao tác thi máy tính */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Lộ trình 7 ngày */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <CalendarCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Lộ trình ôn cấp tốc 7 ngày đạt B1
                </h2>
                <p className="text-xs text-slate-500">
                  Đánh dấu từng ngày đã hoàn thành ({completedDays.length}/7 ngày)
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {SPRINT_7_DAYS_PLAN.map((item) => {
              const done = completedDays.includes(item.day);
              return (
                <div
                  key={item.day}
                  onClick={() => onToggleDay(item.day)}
                  className={`cursor-pointer rounded-xl border p-3.5 transition ${
                    done
                      ? 'border-emerald-200 bg-emerald-50/60'
                      : 'border-slate-200 bg-white hover:border-blue-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {done ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
                    )}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-slate-900 px-2 py-0.5 text-[11px] font-bold text-white">
                          Ngày {item.day}
                        </span>
                        <span className="text-xs font-semibold text-blue-700">{item.focus}</span>
                      </div>
                      <h3
                        className={`mt-1 text-sm font-bold ${
                          done ? 'text-emerald-900 line-through' : 'text-slate-900'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
                        {item.tasks.map((t) => (
                          <li key={t}>• {t}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cấu trúc QĐ 729 & Quy trình phòng thi máy tính */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900">Cấu trúc chuẩn VSTEP.3-5 (QĐ 729)</h2>
            <div className="mt-4 space-y-3">
              {EXAM_STRUCTURE_Q729.map((item) => (
                <div key={item.skill} className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">{item.skill}</span>
                    <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                      {item.duration} · {item.questions}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-semibold text-emerald-700">{item.targetB1}</div>
                  <ul className="mt-1.5 space-y-0.5 text-xs text-slate-600">
                    {item.details.map((d) => (
                      <li key={d}>- {d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-3 flex items-center gap-2">
              <Monitor className="h-5 w-5 text-blue-700" />
              <h2 className="text-base font-bold text-slate-900">
                6 bước thao tác phần mềm thi máy tính
              </h2>
            </div>
            <ol className="space-y-2 text-xs leading-relaxed text-slate-700">
              {COMPUTER_EXAM_STEPS.map((step, i) => (
                <li key={step} className="flex gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Đồng bộ đa thiết bị & Cài App PWA */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-2 flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-emerald-700" />
              <h2 className="text-base font-bold text-slate-900">
                Đồng bộ đa thiết bị &amp; Cài App (PWA)
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Xuất tiến độ học (từ vựng đã thuộc, bài viết đã lưu, lịch sử thi thử) sang file JSON
              để chuyển giữa điện thoại và máy tính.
            </p>
            {isIOS && !isStandalone && (
              <div className="mt-2.5 rounded-xl bg-sky-50 p-2.5 text-[11px] text-sky-900">
                <strong>Trên iPhone/iPad (Safari):</strong> Bấm nút <em>Chia sẻ (Share)</em> → chọn{' '}
                <em>"Thêm vào MH chính" (Add to Home Screen)</em> để dùng như App độc lập.
              </div>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={onExportBackup}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                <Download className="h-3.5 w-3.5" />
                Xuất dữ liệu (.json)
              </button>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50">
                <Upload className="h-3.5 w-3.5" />
                Nhập dữ liệu
                <input
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) onImportBackup(f);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
            {syncNotice && (
              <p className="mt-2 text-xs font-bold text-emerald-700">{syncNotice}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
