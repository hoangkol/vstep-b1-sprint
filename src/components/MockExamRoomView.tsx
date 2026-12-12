import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Headphones,
  History,
  Lock,
  Mic,
  Play,
  RotateCcw,
  Save,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { SPEAKING_AUDIO_MAP, TEST_AUDIO_URL } from '../data/audioManifest';
import { LISTENING_TRACKS } from '../data/listeningData';
import { READING_EXAM_SETS } from '../data/readingData';
import {
  SPEAKING_PART1_SETS,
  SPEAKING_PART2_ITEMS,
  SPEAKING_PART3_ITEMS,
} from '../data/speakingData';
import { WRITING_PROMPTS } from '../data/writingData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { type RecordedClip, useRecorder } from '../hooks/useRecorder';
import { useSpeech } from '../hooks/useSpeech';
import { useTimer } from '../hooks/useTimer';
import type { MockExamRecord } from '../types/vstep';

interface MockExamRoomViewProps {
  examHistory: MockExamRecord[];
  onSaveRecord: (record: MockExamRecord) => void;
  onExamActiveChange?: (active: boolean) => void;
}

type ExamStage = 'lobby' | 'in-exam' | 'result';
type SkillKey = 'listening' | 'reading' | 'writing' | 'speaking';
type ExamMode = 'strict' | 'flexible';

const SKILL_ORDER: SkillKey[] = ['listening', 'reading', 'writing', 'speaking'];
const SKILL_DURATION: Record<SkillKey, number> = {
  listening: 40 * 60,
  reading: 60 * 60,
  writing: 60 * 60,
  speaking: 12 * 60,
};

const SKILL_LABEL: Record<SkillKey, string> = {
  listening: 'Listening (40p)',
  reading: 'Reading (60p)',
  writing: 'Writing (60p)',
  speaking: 'Speaking (12p)',
};

function roundToHalf(value: number): number {
  return Math.round(value * 2) / 2;
}

function estimateWritingScore(text1: string, text2: string): number {
  const countWords = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);
  const w1 = countWords(text1);
  const w2 = countWords(text2);
  let score = 0;
  if (w1 >= 120) score += 2.5;
  else if (w1 >= 70) score += 1.5;
  else if (w1 >= 25) score += 0.5;

  if (w2 >= 240) score += 4.5;
  else if (w2 >= 150) score += 3.0;
  else if (w2 >= 50) score += 1.5;

  const combined = `${text1} ${text2}`.toLowerCase();
  const linkers = ['firstly', 'secondly', 'however', 'moreover', 'therefore', 'in conclusion'];
  const linkerHits = linkers.filter((l) => combined.includes(l)).length;
  score += Math.min(2.0, linkerHits * 0.5);
  return roundToHalf(Math.min(9.5, score));
}

export const MockExamRoomView: React.FC<MockExamRoomViewProps> = ({
  examHistory,
  onSaveRecord,
  onExamActiveChange,
}) => {
  // Stage & Setup
  const [stage, setStage] = useState<ExamStage>('lobby');
  const [candidateName, setCandidateName] = useLocalStorage<string>(
    'vstep_b1_candidate_name',
    'Nguyễn Văn An'
  );
  const [candidateId, setCandidateId] = useLocalStorage<string>(
    'vstep_b1_candidate_id',
    'VSTEP-2026-01'
  );
  const [mode, setMode] = useState<ExamMode>('strict');
  const [bundleIndex, setBundleIndex] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    onExamActiveChange?.(stage === 'in-exam');
    return () => onExamActiveChange?.(false);
  }, [stage, onExamActiveChange]);

  // Active exam state
  const [currentSkill, setCurrentSkill] = useState<SkillKey>('listening');
  const [lockedSkills, setLockedSkills] = useState<SkillKey[]>([]);
  const [listeningPart, setListeningPart] = useState<1 | 2 | 3>(1);
  const [readingPart, setReadingPart] = useState<1 | 2 | 3 | 4>(1);
  const [writingTask, setWritingTask] = useState<'task1' | 'task2'>('task1');
  const [speakingPart, setSpeakingPart] = useState<1 | 2 | 3>(1);
  const [saveToast, setSaveToast] = useState('');

  // Answers & Submissions
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, number>>({});
  const [readingAnswers, setReadingAnswers] = useState<Record<number, number>>({});
  const [playedTrackIds, setPlayedTrackIds] = useState<string[]>([]);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);

  const [writingTask1Text, setWritingTask1Text] = useState('');
  const [writingTask2Text, setWritingTask2Text] = useState('');

  const [speakingClips, setSpeakingClips] = useState<Record<1 | 2 | 3, RecordedClip | null>>({
    1: null,
    2: null,
    3: null,
  });
  const [activeRecPart, setActiveRecPart] = useState<1 | 2 | 3 | null>(null);

  // Result self-grading & review
  const [selfWritingScore, setSelfWritingScore] = useState<number>(4.5);
  const [selfSpeakingScore, setSelfSpeakingScore] = useState<number>(4.5);
  const [recordSaved, setRecordSaved] = useState(false);
  const [reviewTab, setReviewTab] = useState<'summary' | 'listening' | 'reading' | 'writing' | 'speaking'>('summary');

  const {
    isSpeaking,
    currentTime,
    duration,
    audioError,
    speakText,
    playListeningTrack,
    seekAudio,
    stop: stopAudio,
  } = useSpeech();

  const {
    isRecording,
    micError,
    clip: lobbyClip,
    volumeBars,
    startRecording,
    stopRecording,
  } = useRecorder();

  // Prompt Bundles (0: B1 Dễ, 1: Kinh điển, 2: Update 2025-2026)
  const activeReadingPassages = useMemo(
    () => (READING_EXAM_SETS[bundleIndex] || READING_EXAM_SETS[0]).passages,
    [bundleIndex]
  );

  const writingTask1Prompt = useMemo(() => {
    const t1 = WRITING_PROMPTS.filter((p) => p.taskType === 'task1');
    if (bundleIndex === 0) return t1[0];
    if (bundleIndex === 1) return t1[3] || t1[0];
    return t1[1] || t1[0];
  }, [bundleIndex]);

  const writingTask2Prompt = useMemo(() => {
    const t2 = WRITING_PROMPTS.filter((p) => p.taskType === 'task2');
    if (bundleIndex === 0) return t2[5] || t2[0];
    if (bundleIndex === 1) return t2[4] || t2[0];
    return t2[0];
  }, [bundleIndex]);

  const spPart1Set = useMemo(() => {
    if (bundleIndex === 0) return SPEAKING_PART1_SETS[0];
    if (bundleIndex === 1) return SPEAKING_PART1_SETS[3] || SPEAKING_PART1_SETS[0];
    return SPEAKING_PART1_SETS[1] || SPEAKING_PART1_SETS[0];
  }, [bundleIndex]);

  const spPart2Item = useMemo(() => {
    if (bundleIndex === 0) return SPEAKING_PART2_ITEMS[1] || SPEAKING_PART2_ITEMS[0];
    if (bundleIndex === 1) return SPEAKING_PART2_ITEMS[2] || SPEAKING_PART2_ITEMS[0];
    return SPEAKING_PART2_ITEMS[0];
  }, [bundleIndex]);

  const spPart3Item = useMemo(() => {
    if (bundleIndex === 0) return SPEAKING_PART3_ITEMS[0];
    if (bundleIndex === 1) return SPEAKING_PART3_ITEMS[2] || SPEAKING_PART3_ITEMS[0];
    return SPEAKING_PART3_ITEMS[1] || SPEAKING_PART3_ITEMS[0];
  }, [bundleIndex]);

  const finalizeExam = () => {
    stopAudio();
    if (isRecording) stopRecording();
    timer.pause();
    const estW = estimateWritingScore(writingTask1Text, writingTask2Text);
    setSelfWritingScore(estW);
    const recordedCount = [speakingClips[1], speakingClips[2], speakingClips[3]].filter(Boolean).length;
    setSelfSpeakingScore(recordedCount === 3 ? 5.0 : recordedCount > 0 ? 4.0 : 0);
    setRecordSaved(false);
    setReviewTab('summary');
    setStage('result');
  };

  const timer = useTimer({
    initialSeconds: SKILL_DURATION.listening,
    onExpire: () => {
      const idx = SKILL_ORDER.indexOf(currentSkill);
      if (idx < SKILL_ORDER.length - 1) {
        const nextSkill = SKILL_ORDER[idx + 1];
        switchSkill(nextSkill, true);
      } else {
        finalizeExam();
      }
    },
  });

  const startFullExam = () => {
    stopAudio();
    if (isRecording) stopRecording();
    setListeningAnswers({});
    setReadingAnswers({});
    setPlayedTrackIds([]);
    setPlayingTrackId(null);
    setWritingTask1Text('');
    setWritingTask2Text('');
    setSpeakingClips({ 1: null, 2: null, 3: null });
    setLockedSkills([]);
    setCurrentSkill('listening');
    setListeningPart(1);
    setReadingPart(1);
    setWritingTask('task1');
    setSpeakingPart(1);
    setStage('in-exam');
    timer.reset(SKILL_DURATION.listening, true);
  };

  const switchSkill = (target: SkillKey, skipConfirm = false) => {
    if (mode === 'strict' && lockedSkills.includes(target)) return;
    if (!skipConfirm && mode === 'strict') {
      const ok = window.confirm(
        `Chuyển sang kỹ năng ${SKILL_LABEL[target]}? Ở chế độ Thi Chuẩn VSTEP, bạn sẽ KHÔNG thể quay lại kỹ năng ${SKILL_LABEL[currentSkill]} nữa.`
      );
      if (!ok) return;
      setLockedSkills((prev) => (prev.includes(currentSkill) ? prev : [...prev, currentSkill]));
    }
    stopAudio();
    setPlayingTrackId(null);
    if (isRecording) stopRecording();
    setCurrentSkill(target);
    timer.reset(SKILL_DURATION[target], true);
  };

  const handleNextSkill = () => {
    const idx = SKILL_ORDER.indexOf(currentSkill);
    if (idx < SKILL_ORDER.length - 1) {
      switchSkill(SKILL_ORDER[idx + 1], false);
    } else {
      if (window.confirm('Bạn đã ở kỹ năng cuối cùng (Speaking). Xác nhận NỘP BÀI THI?')) {
        finalizeExam();
      }
    }
  };

  const handleSubmitAll = () => {
    if (window.confirm('Bạn chắc chắn muốn kết thúc và nộp toàn bộ bài thi 4 kỹ năng ngay bây giờ?')) {
      finalizeExam();
    }
  };

  const handleToggleSpeakingPartRec = async (part: 1 | 2 | 3) => {
    if (isRecording) {
      stopRecording();
      setActiveRecPart(null);
      return;
    }
    setActiveRecPart(part);
    await startRecording({
      onRecorded: (newClip) => {
        setSpeakingClips((prev) => ({ ...prev, [part]: newClip }));
        setActiveRecPart(null);
      },
    });
  };

  const formatSec = (s: number) => {
    const sec = Math.max(0, Math.floor(s));
    return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  };

  // Calculations
  const totalListeningQ = useMemo(
    () => LISTENING_TRACKS.reduce((a, t) => a + t.questions.length, 0),
    []
  );
  const totalReadingQ = useMemo(
    () => activeReadingPassages.reduce((a, p) => a + p.questions.length, 0),
    [activeReadingPassages]
  );

  const listeningCorrect = useMemo(() => {
    let c = 0;
    for (const t of LISTENING_TRACKS) {
      for (const q of t.questions) {
        if (listeningAnswers[q.id] === q.correctIndex) c += 1;
      }
    }
    return c;
  }, [listeningAnswers]);

  const readingCorrect = useMemo(() => {
    let c = 0;
    for (const p of activeReadingPassages) {
      for (const q of p.questions) {
        if (readingAnswers[q.id] === q.correctIndex) c += 1;
      }
    }
    return c;
  }, [activeReadingPassages, readingAnswers]);

  const listeningScore = roundToHalf((listeningCorrect / totalListeningQ) * 10);
  const readingScore = roundToHalf((readingCorrect / totalReadingQ) * 10);
  const averageScore = roundToHalf(
    (listeningScore + readingScore + selfWritingScore + selfSpeakingScore) / 4
  );

  const levelConclusion = useMemo(() => {
    if (averageScore >= 8.5) return { label: 'Đạt Bậc 5 (C1)', color: 'bg-purple-100 text-purple-800 border-purple-300' };
    if (averageScore >= 6.0) return { label: 'Đạt Bậc 4 (B2)', color: 'bg-blue-100 text-blue-800 border-blue-300' };
    if (averageScore >= 4.0) return { label: 'Đạt Bậc 3 (B1)', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
    return { label: 'Chưa đạt (Dưới B1)', color: 'bg-rose-100 text-rose-800 border-rose-300' };
  }, [averageScore]);

  const countWords = (text: string) => (text.trim() ? text.trim().split(/\s+/).length : 0);

  // ================= STAGE 1: LOBBY =================
  if (stage === 'lobby') {
    return (
      <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
        {/* Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 p-6 text-white shadow-xl sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300">
            <ShieldCheck className="h-4 w-4" />
            MÔ PHỎNG PHÒNG THI MÁY TÍNH VSTEP.3-5 (172 PHÚT · 4 KỸ NĂNG)
          </div>
          <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            Phòng Thi Thử Tổng Hợp 4 Kỹ Năng
          </h1>
          <p className="mt-2 max-w-3xl text-xs leading-relaxed text-blue-100 sm:text-sm">
            Trải nghiệm quy trình thi thật từ bước kiểm tra tai nghe/micro đến thi liên hoàn{' '}
            <strong>Nghe (40p) → Đọc (60p) → Viết (60p) → Nói (12p)</strong> và nhận phiếu điểm tổng
            hợp chuẩn Quyết định 729/QĐ-BGDĐT.
          </p>
        </div>

        {/* Device check + Exam config */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Candidate & Device Check */}
          <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
            <h2 className="text-lg font-extrabold text-slate-900">
              Bước 1: Thông tin thí sinh &amp; Kiểm tra Tai nghe / Micro
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-slate-600">Họ và tên thí sinh</label>
                <input
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600">Số báo danh (SBD)</label>
                <input
                  type="text"
                  value={candidateId}
                  onChange={(e) => setCandidateId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm font-semibold outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>

            {/* Speaker / Headphone Test */}
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-sky-950">
                    1. Kiểm tra Loa / Tai nghe (Audio MP3)
                  </div>
                  <p className="text-xs text-slate-600">
                    Bấm nút bên cạnh để nghe câu thông báo mẫu chuẩn phòng thi.
                  </p>
                </div>
                <button
                  onClick={() =>
                    isSpeaking
                      ? stopAudio()
                      : speakText('Audio test check', { audioUrl: TEST_AUDIO_URL })
                  }
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-xs transition ${
                    isSpeaking ? 'bg-rose-600 hover:bg-rose-700' : 'bg-sky-600 hover:bg-sky-700'
                  }`}
                >
                  {isSpeaking ? <Square className="h-3.5 w-3.5" /> : <Volume2 className="h-4 w-4" />}
                  {isSpeaking ? 'Dừng thử loa' : 'Phát âm thanh thử'}
                </button>
              </div>
              {audioError && (
                <p className="mt-2 text-xs font-semibold text-rose-700">{audioError}</p>
              )}
            </div>

            {/* Microphone Test */}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-emerald-950">
                    2. Kiểm tra Micro &amp; Ghi âm (cho phần Speaking)
                  </div>
                  <p className="text-xs text-slate-600">
                    Thử nói vài câu tiếng Anh, bấm Dừng rồi nghe lại giọng của bạn.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 items-end gap-0.5 rounded-lg bg-slate-900 px-2 py-1.5">
                    {volumeBars.map((h, i) => (
                      <div
                        key={i}
                        className={`w-1 rounded-full ${
                          isRecording ? 'bg-emerald-400' : 'bg-slate-600'
                        }`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => (isRecording ? stopRecording() : startRecording())}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-xs transition ${
                      isRecording
                        ? 'bg-rose-600 hover:bg-rose-700'
                        : 'bg-emerald-600 hover:bg-emerald-700'
                    }`}
                  >
                    {isRecording ? <Square className="h-3.5 w-3.5" /> : <Mic className="h-4 w-4" />}
                    {isRecording ? 'Dừng thu thử' : 'Thu âm thử'}
                  </button>
                </div>
              </div>
              {micError && (
                <p className="mt-2 text-xs font-semibold text-amber-800">{micError}</p>
              )}
              {lobbyClip && (
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-white p-2 ring-1 ring-emerald-200">
                  <span className="text-xs font-bold text-emerald-800">Nghe lại:</span>
                  <audio controls src={lobbyClip.audioUrl} className="h-8 flex-1" />
                </div>
              )}
            </div>
          </div>

          {/* Right: Mode & Start */}
          <div className="flex flex-col justify-between space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900">
                Bước 2: Chọn chế độ &amp; Bộ đề thi
              </h2>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Chế độ phòng thi
                </label>
                <div className="grid gap-2">
                  <button
                    onClick={() => setMode('strict')}
                    className={`rounded-xl border p-3 text-left transition ${
                      mode === 'strict'
                        ? 'border-blue-600 bg-blue-50/70'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-sm font-bold text-slate-900">
                      Thi Chuẩn VSTEP (Khuyến nghị)
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Nghe 1 lần duy nhất, chuyển kỹ năng xong không quay lại được (giống 100% phòng
                      thi máy tính).
                    </p>
                  </button>
                  <button
                    onClick={() => setMode('flexible')}
                    className={`rounded-xl border p-3 text-left transition ${
                      mode === 'flexible'
                        ? 'border-blue-600 bg-blue-50/70'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-sm font-bold text-slate-900">
                      Thi Thử Linh Hoạt (Tự do)
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Có thể chuyển qua lại giữa Nghe / Đọc / Viết / Nói và nghe lại Audio nếu muốn.
                    </p>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Bộ đề Reading, Writing &amp; Speaking
                </label>
                <div className="grid gap-2 sm:grid-cols-3">
                  <button
                    onClick={() => setBundleIndex(0)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      bundleIndex === 0
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    Đề 1 · B1 Dễ
                  </button>
                  <button
                    onClick={() => setBundleIndex(1)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      bundleIndex === 1
                        ? 'border-sky-500 bg-sky-50 text-sky-950'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    Đề 2 · Kinh điển
                  </button>
                  <button
                    onClick={() => setBundleIndex(2)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      bundleIndex === 2
                        ? 'border-amber-500 bg-amber-50 text-amber-950'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    Đề 3 · Update 2026
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={startFullExam}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-base font-extrabold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
            >
              <Play className="h-5 w-5" />
              NHẬN ĐỀ VÀ BẮT ĐẦU THI
            </button>
          </div>
        </div>

        {/* Exam History */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="mb-3 flex items-center gap-2">
            <History className="h-5 w-5 text-blue-700" />
            <h2 className="text-base font-extrabold text-slate-900">
              Lịch sử thi thử Full 4 kỹ năng ({examHistory.length} lần)
            </h2>
          </div>
          {examHistory.length === 0 ? (
            <p className="text-xs text-slate-500">
              Bạn chưa hoàn thành bài thi thử Full 4 kỹ năng nào. Hãy kiểm tra loa/mic ở trên rồi
              nhấn "NHẬN ĐỀ VÀO THI"!
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="p-2.5 font-bold">Ngày thi</th>
                    <th className="p-2.5 font-bold">Chế độ</th>
                    <th className="p-2.5 font-bold">Nghe</th>
                    <th className="p-2.5 font-bold">Đọc</th>
                    <th className="p-2.5 font-bold">Viết</th>
                    <th className="p-2.5 font-bold">Nói</th>
                    <th className="p-2.5 font-bold">Trung bình &amp; Xếp loại</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {examHistory.map((r) => (
                    <tr key={r.id}>
                      <td className="p-2.5 text-slate-700">{r.date}</td>
                      <td className="p-2.5">
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold">
                          {r.mode === 'strict' ? 'Chuẩn' : 'Linh hoạt'}
                        </span>
                      </td>
                      <td className="p-2.5 font-mono font-bold">{r.listeningScore.toFixed(1)}</td>
                      <td className="p-2.5 font-mono font-bold">{r.readingScore.toFixed(1)}</td>
                      <td className="p-2.5 font-mono font-bold">{r.writingScore.toFixed(1)}</td>
                      <td className="p-2.5 font-mono font-bold">{r.speakingScore.toFixed(1)}</td>
                      <td className="p-2.5">
                        <span className="font-mono font-extrabold text-blue-700">
                          {r.averageScore.toFixed(1)}
                        </span>{' '}
                        <span className="ml-1 rounded bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-800">
                          {r.levelLabel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ================= STAGE 2: IN-EXAM =================
  if (stage === 'in-exam') {
    const currentSkillIdx = SKILL_ORDER.indexOf(currentSkill);
    const nextSkill =
      currentSkillIdx < SKILL_ORDER.length - 1 ? SKILL_ORDER[currentSkillIdx + 1] : null;

    const tracksInLPart = LISTENING_TRACKS.filter((t) => t.partNumber === listeningPart);
    const activePassage =
      activeReadingPassages.find((p) => p.partNumber === readingPart) || activeReadingPassages[0];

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
      <div className="mx-auto flex max-w-7xl flex-col gap-4 p-3 sm:p-5">
        {/* Top Computer Exam Bar */}
        <header className="rounded-2xl bg-slate-900 px-4 py-3 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-extrabold uppercase">
                {SKILL_LABEL[currentSkill]}
              </div>
              <div className="text-xs text-slate-300">
                <strong className="text-white">{candidateName}</strong> · SBD:{' '}
                <span className="font-mono">{candidateId}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1 font-mono text-base font-bold">
                <Clock className="h-4 w-4" />
                {timer.formatted}
              </div>
              <span className="rounded-lg bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-200">
                Nghe: {Object.keys(listeningAnswers).length}/{totalListeningQ} · Đọc:{' '}
                {Object.keys(readingAnswers).length}/{totalReadingQ}
              </span>
              <button
                onClick={handleSubmitAll}
                className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500 px-4 py-1.5 text-xs font-extrabold uppercase text-white hover:bg-rose-400"
              >
                <Send className="h-3.5 w-3.5" />
                Nộp bài
              </button>
            </div>
          </div>
        </header>

        {saveToast && (
          <div className="rounded-xl bg-emerald-600 px-4 py-2 text-center text-xs font-bold text-white shadow-xs">
            {saveToast}
          </div>
        )}

        {/* SKILL 1: LISTENING */}
        {currentSkill === 'listening' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3">
              <div className="flex gap-2">
                {([1, 2, 3] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      stopAudio();
                      setPlayingTrackId(null);
                      setListeningPart(p);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                      listeningPart === p
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    LISTENING PART {p}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-500">
                {mode === 'strict'
                  ? 'Chế độ Chuẩn: mỗi đoạn chỉ nghe 1 lần duy nhất.'
                  : 'Chế độ Linh hoạt: có thể nghe lại.'}
              </span>
            </div>

            {tracksInLPart.map((track) => {
              const playing = playingTrackId === track.id && isSpeaking;
              const playedOnce = playedTrackIds.includes(track.id);
              const locked = mode === 'strict' && playedOnce && !playing;
              return (
                <div
                  key={track.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                        {track.title}
                      </h3>
                      <p className="text-xs text-slate-500">{track.contextVi}</p>
                    </div>
                    {playing ? (
                      <button
                        onClick={() => {
                          stopAudio();
                          setPlayingTrackId(null);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white"
                      >
                        <Square className="h-3.5 w-3.5" />
                        Đang phát ({formatSec(currentTime)} / {formatSec(duration)})
                      </button>
                    ) : (
                      <button
                        disabled={locked}
                        onClick={() => {
                          setPlayingTrackId(track.id);
                          if (!playedOnce) setPlayedTrackIds((prev) => [...prev, track.id]);
                          playListeningTrack(track.id, track.lines, 1.0, () =>
                            setPlayingTrackId(null)
                          );
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold ${
                          locked
                            ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                            : 'bg-sky-600 text-white hover:bg-sky-700'
                        }`}
                      >
                        {locked ? <Lock className="h-3.5 w-3.5" /> : <Volume2 className="h-4 w-4" />}
                        {locked ? 'Đã nghe xong (1 lần)' : playedOnce ? 'Nghe lại' : 'Phát Audio'}
                      </button>
                    )}
                  </div>

                  {playing && duration > 0 && mode === 'flexible' && (
                    <div className="mt-3 flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-1.5">
                      <span className="font-mono text-[11px]">{formatSec(currentTime)}</span>
                      <input
                        type="range"
                        min={0}
                        max={duration}
                        value={currentTime}
                        onChange={(e) => seekAudio(parseFloat(e.target.value))}
                        className="h-1.5 flex-1 accent-sky-600"
                      />
                      <span className="font-mono text-[11px]">{formatSec(duration)}</span>
                    </div>
                  )}

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {track.questions.map((q) => {
                      const chosen = listeningAnswers[q.id];
                      return (
                        <div key={q.id} className="rounded-xl bg-slate-50 p-3.5">
                          <div className="mb-2 text-xs font-bold text-slate-900 sm:text-sm">
                            Câu {q.id}: {q.question}
                          </div>
                          <div className="space-y-1.5">
                            {q.options.map((opt, idx) => (
                              <button
                                key={`${q.id}-${idx}`}
                                onClick={() =>
                                  setListeningAnswers((prev) => ({ ...prev, [q.id]: idx }))
                                }
                                className={`flex w-full items-start gap-2 rounded-lg border px-3 py-2 text-left text-xs ${
                                  chosen === idx
                                    ? 'border-sky-600 bg-sky-50 font-semibold text-sky-950'
                                    : 'border-slate-200 bg-white text-slate-700 hover:border-sky-300'
                                }`}
                              >
                                <span className="font-bold">{['A', 'B', 'C', 'D'][idx]}.</span>
                                <span>{opt}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* SKILL 2: READING */}
        {currentSkill === 'reading' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-3">
              {activeReadingPassages.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setReadingPart(p.partNumber)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    readingPart === p.partNumber
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  PASSAGE {p.partNumber} (
                  {p.questions.filter((q) => readingAnswers[q.id] !== undefined).length}/
                  {p.questions.length})
                </button>
              ))}
            </div>

            <div className="grid gap-5 lg:grid-cols-12">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6 lg:max-h-[62vh] lg:overflow-y-auto">
                <h2 className="mb-3 text-lg font-extrabold text-slate-900">
                  {activePassage.title}
                </h2>
                <div className="space-y-3 text-sm leading-7 text-slate-800">
                  {activePassage.paragraphs.map((para, i) => (
                    <p key={i}>
                      <span className="mr-1.5 font-mono text-xs text-slate-400">[{i + 1}]</span>
                      {renderParagraphWithHighlights(para, activePassage.highlightWords)}
                    </p>
                  ))}
                </div>
              </div>

              <div className="space-y-3 lg:col-span-6 lg:max-h-[62vh] lg:overflow-y-auto lg:pr-1">
                {activePassage.questions.map((q) => {
                  const chosen = readingAnswers[q.id];
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                    >
                      <div className="mb-2 text-xs font-bold text-slate-900 sm:text-sm">
                        {q.id}. {q.question}
                      </div>
                      <div className="space-y-1.5">
                        {q.options.map((opt, idx) => (
                          <button
                            key={`${q.id}-${idx}`}
                            onClick={() =>
                              setReadingAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={`flex w-full items-start gap-2 rounded-lg border px-3 py-2 text-left text-xs ${
                              chosen === idx
                                ? 'border-indigo-600 bg-indigo-50 font-semibold text-indigo-950'
                                : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-300'
                            }`}
                          >
                            <span className="font-bold">{['A', 'B', 'C', 'D'][idx]}.</span>
                            <span>{opt}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SKILL 3: WRITING */}
        {currentSkill === 'writing' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setWritingTask('task1')}
                  className={`rounded-lg px-4 py-1.5 text-xs font-bold ${
                    writingTask === 'task1'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  TASK 1 · Viết thư ({countWords(writingTask1Text)} / 120+ từ)
                </button>
                <button
                  onClick={() => setWritingTask('task2')}
                  className={`rounded-lg px-4 py-1.5 text-xs font-bold ${
                    writingTask === 'task2'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  TASK 2 · Viết luận ({countWords(writingTask2Text)} / 250+ từ)
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="mb-3 rounded-xl bg-slate-50 p-4">
                <div className="mb-1 text-xs font-bold text-blue-800">
                  {writingTask === 'task1' ? writingTask1Prompt.title : writingTask2Prompt.title}
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-900">
                  {writingTask === 'task1'
                    ? writingTask1Prompt.promptText
                    : writingTask2Prompt.promptText}
                </pre>
              </div>
              <div className="mb-2 flex justify-end">
                <span className="rounded-lg bg-slate-900 px-3 py-1 font-mono text-xs font-bold text-emerald-400">
                  Words:{' '}
                  {writingTask === 'task1'
                    ? countWords(writingTask1Text)
                    : countWords(writingTask2Text)}
                </span>
              </div>
              <textarea
                rows={13}
                value={writingTask === 'task1' ? writingTask1Text : writingTask2Text}
                onChange={(e) =>
                  writingTask === 'task1'
                    ? setWritingTask1Text(e.target.value)
                    : setWritingTask2Text(e.target.value)
                }
                placeholder="Nhập bài làm của bạn tại đây (tự động lưu giữa các Task)..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-sm leading-relaxed outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>
          </div>
        )}

        {/* SKILL 4: SPEAKING */}
        {currentSkill === 'speaking' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
              <div className="flex gap-2">
                {([1, 2, 3] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      if (isRecording) stopRecording();
                      setSpeakingPart(p);
                    }}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold ${
                      speakingPart === p
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    SPEAKING PART {p} {speakingClips[p] ? '✓' : ''}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <div className="flex h-8 items-end gap-0.5 rounded-lg bg-slate-900 px-2 py-1">
                  {volumeBars.map((h, i) => (
                    <div
                      key={i}
                      className={`w-1 rounded-full ${
                        isRecording ? 'bg-emerald-400' : 'bg-slate-600'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <button
                  onClick={() => handleToggleSpeakingPartRec(speakingPart)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white ${
                    isRecording && activeRecPart === speakingPart
                      ? 'bg-rose-600 hover:bg-rose-700'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {isRecording && activeRecPart === speakingPart ? (
                    <Square className="h-3.5 w-3.5" />
                  ) : (
                    <Mic className="h-4 w-4" />
                  )}
                  {isRecording && activeRecPart === speakingPart
                    ? `Dừng thu Part ${speakingPart}`
                    : `Thu âm Part ${speakingPart}`}
                </button>
              </div>
            </div>

            {micError && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                {micError}
              </div>
            )}

            {speakingClips[speakingPart] && (
              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                <span className="text-xs font-bold text-emerald-900">
                  Đã lưu ghi âm Part {speakingPart} ({speakingClips[speakingPart]!.durationSec}s):
                </span>
                <audio controls src={speakingClips[speakingPart]!.audioUrl} className="h-8 flex-1" />
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              {speakingPart === 1 && (
                <div className="grid gap-4 md:grid-cols-2">
                  {spPart1Set.topics.map((topic, tIdx) => (
                    <div key={topic.topicName} className="rounded-xl bg-slate-50 p-4">
                      <h3 className="mb-3 text-sm font-extrabold text-blue-900">
                        {topic.topicName}
                      </h3>
                      <div className="space-y-2.5">
                        {topic.questions.map((q, qIdx) => (
                          <div
                            key={q.question}
                            className="flex items-start justify-between gap-2 rounded-lg bg-white p-2.5 text-xs font-semibold text-slate-800"
                          >
                            <span>
                              {qIdx + 1}. {q.question}
                            </span>
                            <button
                              onClick={() =>
                                speakText(q.question, {
                                  audioUrl:
                                    SPEAKING_AUDIO_MAP[`${spPart1Set.id}-t${tIdx}-q${qIdx}`],
                                })
                              }
                              className="shrink-0 rounded p-1 text-blue-600 hover:bg-blue-50"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {speakingPart === 2 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-slate-900">{spPart2Item.title}</h3>
                    <button
                      onClick={() =>
                        speakText(spPart2Item.situation, {
                          audioUrl: SPEAKING_AUDIO_MAP[spPart2Item.id],
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700"
                    >
                      <Volume2 className="h-4 w-4" />
                      Nghe đề Part 2
                    </button>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-800">{spPart2Item.situation}</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {spPart2Item.options.map((opt, idx) => (
                      <div
                        key={opt}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center text-sm font-bold text-slate-900"
                      >
                        Option {idx + 1}: {opt}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {speakingPart === 3 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-slate-900">{spPart3Item.title}</h3>
                    <button
                      onClick={() =>
                        speakText(spPart3Item.statement, {
                          audioUrl: SPEAKING_AUDIO_MAP[spPart3Item.id],
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700"
                    >
                      <Volume2 className="h-4 w-4" />
                      Nghe chủ đề
                    </button>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-5 text-center">
                    <div className="mx-auto max-w-lg rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white">
                      {spPart3Item.statement}
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {spPart3Item.mindmapNodes.map((n, i) => (
                        <div
                          key={n}
                          className="rounded-xl border border-blue-200 bg-white p-3 text-xs font-bold text-slate-800"
                        >
                          {i + 1}. {n}
                        </div>
                      ))}
                      <div className="rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 p-3 text-xs font-bold text-amber-900">
                        4. [Your own idea]
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase text-slate-500">
                      Câu hỏi thảo luận thêm:
                    </div>
                    {spPart3Item.followUpQuestions.map((fq, idx) => (
                      <div
                        key={fq.question}
                        className="flex items-center justify-between rounded-lg bg-slate-50 p-2.5 text-xs font-semibold text-slate-800"
                      >
                        <span>
                          Q{idx + 1}: {fq.question}
                        </span>
                        <button
                          onClick={() =>
                            speakText(fq.question, {
                              audioUrl: SPEAKING_AUDIO_MAP[`${spPart3Item.id}-fq${idx}`],
                            })
                          }
                          className="rounded p-1 text-blue-600 hover:bg-blue-100"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom VSTEP Exam Navigation Bar */}
        <footer className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
          <div className="flex flex-wrap gap-1.5">
            {SKILL_ORDER.map((sk) => {
              const isCurrent = sk === currentSkill;
              const isLocked = mode === 'strict' && lockedSkills.includes(sk);
              return (
                <button
                  key={sk}
                  disabled={isLocked || (mode === 'strict' && !isCurrent)}
                  onClick={() => switchSkill(sk)}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    isCurrent
                      ? 'bg-amber-500 text-slate-950'
                      : isLocked
                        ? 'bg-slate-200 text-slate-400 line-through'
                        : mode === 'flexible'
                          ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isLocked && <Lock className="h-3 w-3" />}
                  {SKILL_LABEL[sk]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSaveToast(`BÀI LÀM KỸ NĂNG ${currentSkill.toUpperCase()} ĐÃ ĐƯỢC LƯU`);
                window.setTimeout(() => setSaveToast(''), 2200);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <Save className="h-3.5 w-3.5" />
              LƯU BÀI
            </button>
            <button
              onClick={handleNextSkill}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
            >
              {nextSkill ? `Tiếp tục → ${SKILL_LABEL[nextSkill]}` : 'Hoàn thành & Nộp bài'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </footer>
      </div>
    );
  }

  // ================= STAGE 3: RESULT =================
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Score Summary Card */}
      <div className="rounded-2xl border-2 border-blue-200 bg-white p-6 shadow-md">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
              <Award className="h-4 w-4" />
              PHIẾU BÁO ĐIỂM THI THỬ VSTEP.3-5
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
              Thí sinh: {candidateName} ({candidateId})
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl bg-slate-900 px-5 py-3 text-center text-white">
              <div className="text-[11px] uppercase text-slate-300">Trung bình 4 kỹ năng</div>
              <div className="font-mono text-3xl font-extrabold text-amber-400">
                {averageScore.toFixed(1)}
              </div>
            </div>
            <div className={`rounded-2xl border px-4 py-3 text-sm font-extrabold ${levelConclusion.color}`}>
              {levelConclusion.label}
            </div>
          </div>
        </div>

        {/* 4 Skill Cards */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-900">
              <Headphones className="h-4 w-4" /> LISTENING (Chấm tự động)
            </div>
            <div className="mt-2 font-mono text-2xl font-extrabold text-sky-950">
              {listeningScore.toFixed(1)} / 10
            </div>
            <div className="text-xs text-slate-600">
              Đúng {listeningCorrect}/{totalListeningQ} câu
            </div>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-900">
              <BookOpen className="h-4 w-4" /> READING (Chấm tự động)
            </div>
            <div className="mt-2 font-mono text-2xl font-extrabold text-indigo-950">
              {readingScore.toFixed(1)} / 10
            </div>
            <div className="text-xs text-slate-600">
              Đúng {readingCorrect}/{totalReadingQ} câu
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
              <FileText className="h-4 w-4" /> WRITING (Ước lượng &amp; Tự chỉnh)
            </div>
            <div className="mt-2 font-mono text-2xl font-extrabold text-amber-950">
              {selfWritingScore.toFixed(1)} / 10
            </div>
            <input
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={selfWritingScore}
              onChange={(e) => {
                setSelfWritingScore(parseFloat(e.target.value));
                setRecordSaved(false);
              }}
              className="mt-1.5 h-1.5 w-full accent-amber-600"
            />
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-900">
              <Mic className="h-4 w-4" /> SPEAKING (Nghe lại &amp; Tự chấm)
            </div>
            <div className="mt-2 font-mono text-2xl font-extrabold text-emerald-950">
              {selfSpeakingScore.toFixed(1)} / 10
            </div>
            <input
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={selfSpeakingScore}
              onChange={(e) => {
                setSelfSpeakingScore(parseFloat(e.target.value));
                setRecordSaved(false);
              }}
              className="mt-1.5 h-1.5 w-full accent-emerald-600"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              disabled={recordSaved}
              onClick={() => {
                onSaveRecord({
                  id: `mock-${Date.now()}`,
                  date: new Date().toLocaleString('vi-VN'),
                  candidateName,
                  mode,
                  listeningScore,
                  listeningCorrect,
                  readingScore,
                  readingCorrect,
                  writingScore: selfWritingScore,
                  speakingScore: selfSpeakingScore,
                  averageScore,
                  levelLabel: levelConclusion.label,
                });
                setRecordSaved(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" />
              {recordSaved ? 'Đã lưu kết quả vào Lịch sử!' : 'Lưu kết quả vào Lịch sử'}
            </button>
            <button
              onClick={() => setStage('lobby')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Về Phòng chờ thi
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'summary', label: 'Tổng quan' },
                { id: 'listening', label: `Đáp án Nghe (${totalListeningQ})` },
                { id: 'reading', label: `Đáp án Đọc (${totalReadingQ})` },
                { id: 'writing', label: 'Đối chiếu Viết' },
                { id: 'speaking', label: 'Nghe lại Nói' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => setReviewTab(t.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  reviewTab === t.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Review Details */}
      {reviewTab === 'summary' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
          <div className="flex items-start gap-2.5">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
            <div>
              <strong>Hướng dẫn chấm lại phần Viết &amp; Nói:</strong> Hãy chọn tab{' '}
              <strong>"Đối chiếu Viết"</strong> để so bài bạn vừa gõ với bài mẫu B1–B2, và tab{' '}
              <strong>"Nghe lại Nói"</strong> để nghe lại 3 đoạn ghi âm Part 1–2–3 của chính mình rồi
              kéo thanh điểm ước lượng chính xác hơn trước khi bấm Lưu kết quả!
            </div>
          </div>
        </div>
      )}

      {reviewTab === 'listening' && (
        <div className="space-y-4">
          {LISTENING_TRACKS.map((track) => (
            <div key={track.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-slate-900">{track.title}</h3>
                <button
                  onClick={() => playListeningTrack(track.id, track.lines)}
                  className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Nghe lại đoạn này
                </button>
              </div>
              <div className="mb-3 rounded-xl bg-sky-50/70 p-3 text-xs text-slate-700">
                {track.lines.map((l, i) => (
                  <div key={i}>
                    <strong>{l.speaker}: </strong>
                    {l.text}
                  </div>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {track.questions.map((q) => {
                  const chosen = listeningAnswers[q.id];
                  const ok = chosen === q.correctIndex;
                  return (
                    <div key={q.id} className="rounded-xl border border-slate-200 p-3 text-xs">
                      <div className="flex items-center justify-between font-bold">
                        <span>
                          Câu {q.id}: {q.question}
                        </span>
                        {ok ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <XCircle className="h-4 w-4 text-rose-600" />
                        )}
                      </div>
                      <div className="mt-1 text-emerald-800">
                        Đáp án đúng: <strong>{q.options[q.correctIndex]}</strong>
                      </div>
                      {!ok && chosen !== undefined && (
                        <div className="text-rose-700">Bạn chọn: {q.options[chosen]}</div>
                      )}
                      <p className="mt-1 text-slate-600">{q.explanationVi}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {reviewTab === 'reading' && (
        <div className="space-y-4">
          {activeReadingPassages.map((p) => (
            <div key={p.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="mb-3 text-base font-extrabold text-slate-900">
                Passage {p.partNumber}: {p.title}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {p.questions.map((q) => {
                  const chosen = readingAnswers[q.id];
                  const ok = chosen === q.correctIndex;
                  return (
                    <div key={q.id} className="rounded-xl border border-slate-200 p-3 text-xs">
                      <div className="flex items-center justify-between font-bold">
                        <span>
                          Câu {q.id}: {q.question}
                        </span>
                        {ok ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <XCircle className="h-4 w-4 text-rose-600" />
                        )}
                      </div>
                      <div className="mt-1 text-emerald-800">
                        Đáp án đúng: <strong>{q.options[q.correctIndex]}</strong>
                      </div>
                      {!ok && chosen !== undefined && (
                        <div className="text-rose-700">Bạn chọn: {q.options[chosen]}</div>
                      )}
                      <p className="mt-1 text-slate-600">{q.explanationVi}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {reviewTab === 'writing' && (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-extrabold text-slate-900">
              Task 1 của bạn ({countWords(writingTask1Text)} từ)
            </h3>
            <pre className="whitespace-pre-wrap rounded-xl bg-slate-50 p-3 font-sans text-xs text-slate-800">
              {writingTask1Text || '(Bạn chưa nhập bài Task 1)'}
            </pre>
            <h4 className="text-xs font-bold text-emerald-800">Bài mẫu tham khảo Task 1:</h4>
            <pre className="whitespace-pre-wrap rounded-xl bg-emerald-50 p-3 font-sans text-xs text-slate-800">
              {writingTask1Prompt.sampleAnswer}
            </pre>
          </div>
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-extrabold text-slate-900">
              Task 2 của bạn ({countWords(writingTask2Text)} từ)
            </h3>
            <pre className="whitespace-pre-wrap rounded-xl bg-slate-50 p-3 font-sans text-xs text-slate-800">
              {writingTask2Text || '(Bạn chưa nhập bài Task 2)'}
            </pre>
            <h4 className="text-xs font-bold text-emerald-800">Bài mẫu tham khảo Task 2:</h4>
            <pre className="whitespace-pre-wrap rounded-xl bg-emerald-50 p-3 font-sans text-xs text-slate-800">
              {writingTask2Prompt.sampleAnswer}
            </pre>
          </div>
        </div>
      )}

      {reviewTab === 'speaking' && (
        <div className="space-y-4">
          {([1, 2, 3] as const).map((p) => (
            <div key={p} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-extrabold text-slate-900">Bản ghi âm Speaking Part {p}</h3>
              {speakingClips[p] ? (
                <div className="mt-2 flex items-center gap-3 rounded-xl bg-emerald-50 p-3">
                  <span className="text-xs font-bold text-emerald-800">
                    {speakingClips[p]!.durationSec}s:
                  </span>
                  <audio controls src={speakingClips[p]!.audioUrl} className="h-8 flex-1" />
                </div>
              ) : (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                  <AlertCircle className="h-4 w-4" /> Bạn chưa thu âm Part {p} trong lượt thi này.
                </p>
              )}
              {p === 1 && (
                <div className="mt-3 space-y-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                  <div className="font-bold text-emerald-700">Gợi ý trả lời Part 1:</div>
                  <div className="grid gap-3 md:grid-cols-2">
                    {spPart1Set.topics.map((topic) => (
                      <div key={topic.topicName} className="space-y-1.5 rounded-lg bg-white p-2.5">
                        <div className="font-bold text-blue-900">{topic.topicName}</div>
                        {topic.questions.map((q, idx) => (
                          <div key={q.question}>
                            <div className="font-semibold text-slate-800">
                              {idx + 1}. {q.question}
                            </div>
                            <div className="text-slate-600">→ {q.sample}</div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {p === 2 && (
                <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-50 p-3 font-sans text-xs text-slate-700">
                  <strong className="text-emerald-700">Mẫu tham khảo Part 2:</strong>
                  {'\n'}
                  {spPart2Item.sampleAnswer}
                </pre>
              )}
              {p === 3 && (
                <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-50 p-3 font-sans text-xs text-slate-700">
                  <strong className="text-emerald-700">Mẫu tham khảo Part 3:</strong>
                  {'\n'}
                  {spPart3Item.sampleAnswer}
                </pre>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
