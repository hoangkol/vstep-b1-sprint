import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckSquare,
  Clock,
  Download,
  Eye,
  EyeOff,
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { SPEAKING_AUDIO_MAP, TEST_AUDIO_URL } from '../data/audioManifest';
import {
  SPEAKING_PART1_SETS,
  SPEAKING_PART2_ITEMS,
  SPEAKING_PART3_ITEMS,
} from '../data/speakingData';
import { useRecorder } from '../hooks/useRecorder';
import { useSpeech } from '../hooks/useSpeech';
import { useTimer } from '../hooks/useTimer';

interface SpeakingLabViewProps {
  onRecordPractice: () => void;
}

type SpeakingPartTab = 'part1' | 'part2' | 'part3';
type ExamPhase = 'idle' | 'prep' | 'speaking' | 'done';

export const SpeakingLabView: React.FC<SpeakingLabViewProps> = ({ onRecordPractice }) => {
  const [partTab, setPartTab] = useState<SpeakingPartTab>('part1');
  const [part1Index, setPart1Index] = useState(0);
  const [part2Index, setPart2Index] = useState(0);
  const [part3Index, setPart3Index] = useState(0);
  const [showSample, setShowSample] = useState(false);
  const [enableTranscript, setEnableTranscript] = useState(true);
  const [showChecklist, setShowChecklist] = useState(false);
  const [checkedCriteria, setCheckedCriteria] = useState<string[]>([]);

  const [phase, setPhase] = useState<ExamPhase>('idle');

  const { speakText, stop: stopAudio, isSupported: ttsSupported, audioError } = useSpeech();
  const {
    micError,
    clip,
    volumeBars,
    liveTranscript,
    startRecording,
    stopRecording,
    setMicError,
  } = useRecorder();

  const prepDuration = partTab === 'part1' ? 10 : 60;
  const speakDuration = partTab === 'part1' ? 180 : partTab === 'part2' ? 180 : 240;

  const timer = useTimer({
    initialSeconds: prepDuration,
    onExpire: () => {
      if (phase === 'prep') {
        setPhase('speaking');
        timer.reset(speakDuration, true);
        startRecording({ enableTranscript });
        onRecordPractice();
      } else if (phase === 'speaking') {
        setPhase('done');
        stopRecording();
      }
    },
  });

  const handleStartExamSimulation = () => {
    stopRecording();
    setPhase('prep');
    timer.reset(prepDuration, true);
  };

  const handleSkipToSpeakNow = async () => {
    stopRecording();
    setPhase('speaking');
    timer.reset(speakDuration, true);
    await startRecording({ enableTranscript });
    onRecordPractice();
  };

  const handleStopSession = () => {
    timer.pause();
    stopRecording();
    setPhase('done');
  };

  const handleResetSession = () => {
    timer.reset(prepDuration, false);
    stopRecording();
    setPhase('idle');
    setMicError('');
  };

  const switchPartTab = (tab: SpeakingPartTab) => {
    const nextPrep = tab === 'part1' ? 10 : 60;
    setPartTab(tab);
    setShowSample(false);
    stopAudio();
    stopRecording();
    timer.reset(nextPrep, false);
    setPhase('idle');
    setMicError('');
  };

  const activePart1 = SPEAKING_PART1_SETS[part1Index] || SPEAKING_PART1_SETS[0];
  const activePart2 = SPEAKING_PART2_ITEMS[part2Index] || SPEAKING_PART2_ITEMS[0];
  const activePart3 = SPEAKING_PART3_ITEMS[part3Index] || SPEAKING_PART3_ITEMS[0];

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:flex-row lg:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            Phòng Luyện Speaking VSTEP (12 phút · 3 Parts)
          </h1>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Nghe câu hỏi giọng bản ngữ MP3, đếm ngược chuẩn bị → Tự động ghi âm tương thích iPhone,
            Android &amp; Laptop → Nghe lại và xem phụ đề giọng nói.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'part1', label: 'Part 1 · Tương tác (3p)' },
              { id: 'part2', label: 'Part 2 · Giải pháp (4p)' },
              { id: 'part3', label: 'Part 3 · Mindmap (5p)' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              onClick={() => switchPartTab(t.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                partTab === t.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Simulation Recorder Bar */}
      <div className="rounded-2xl bg-slate-900 p-4 text-white shadow-md sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <div
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-lg font-bold ${
                phase === 'speaking'
                  ? 'bg-rose-600 text-white'
                  : phase === 'prep'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-800 text-slate-100'
              }`}
            >
              <Clock className="h-5 w-5" />
              {phase === 'idle'
                ? `${String(Math.floor(prepDuration / 60)).padStart(2, '0')}:${String(
                    prepDuration % 60
                  ).padStart(2, '0')}`
                : timer.formatted}
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-300">
                {phase === 'idle' && 'Sẵn sàng luyện tập'}
                {phase === 'prep' && 'Đang trong thời gian CHUẨN BỊ'}
                {phase === 'speaking' && 'ĐANG THU ÂM — Nói to, rõ vào micro!'}
                {phase === 'done' && 'Đã hoàn thành lượt nói'}
              </div>
              <p className="text-xs text-slate-300">
                {phase === 'idle'
                  ? 'Bấm "Test Loa" để kiểm tra tiếng trước, sau đó chọn Giả lập thi thật hoặc Thu âm ngay.'
                  : phase === 'prep'
                    ? 'Đọc đề và gạch nhanh các ý chính theo Mindmap / Template.'
                    : phase === 'speaking'
                      ? 'Quan sát cột sóng âm lượng bên cạnh để đảm bảo micro đang nhận giọng.'
                      : 'Nghe lại file thu âm bên dưới và đối chiếu với bài mẫu.'}
              </p>
            </div>
          </div>

          {/* Visualizer + Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className="flex h-10 items-end gap-1 rounded-xl bg-slate-800 px-3 py-2"
              title="Cột sóng âm lượng micro"
            >
              {volumeBars.map((h, idx) => (
                <div
                  key={idx}
                  className={`w-1.5 rounded-full transition-all duration-100 ${
                    phase === 'speaking'
                      ? h > 60
                        ? 'bg-emerald-400'
                        : 'bg-amber-400'
                      : 'bg-slate-600'
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <button
              onClick={() =>
                speakText('Audio test check', { audioUrl: TEST_AUDIO_URL })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3 py-2 text-xs font-semibold text-sky-300 hover:bg-slate-700"
              title="Kiểm tra loa/tai nghe bằng file MP3"
            >
              <Volume2 className="h-4 w-4" />
              Test Loa
            </button>

            <button
              onClick={() => setEnableTranscript((v) => !v)}
              className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                enableTranscript
                  ? 'bg-indigo-600/30 text-indigo-200 ring-1 ring-indigo-400/50'
                  : 'bg-slate-800 text-slate-400'
              }`}
              title="Bật/tắt nhận diện chữ tiếng Anh miễn phí khi bạn nói"
            >
              {enableTranscript ? 'Hiện chữ khi nói: BẬT' : 'Hiện chữ khi nói: TẮT'}
            </button>

            {phase === 'idle' || phase === 'done' ? (
              <>
                <button
                  onClick={handleStartExamSimulation}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
                >
                  <Play className="h-4 w-4" />
                  Giả lập thi ({prepDuration}s chuẩn bị)
                </button>
                <button
                  onClick={handleSkipToSpeakNow}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-500"
                >
                  <Mic className="h-4 w-4" />
                  Thu âm ngay
                </button>
              </>
            ) : (
              <>
                {phase === 'prep' && (
                  <button
                    onClick={handleSkipToSpeakNow}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-500"
                  >
                    <Mic className="h-4 w-4" />
                    Vào nói luôn
                  </button>
                )}
                <button
                  onClick={handleStopSession}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/25"
                >
                  <Square className="h-4 w-4" />
                  Dừng &amp; Lưu thu âm
                </button>
              </>
            )}

            {phase !== 'idle' && (
              <button
                onClick={handleResetSession}
                className="rounded-xl bg-slate-800 p-2 text-slate-300 hover:bg-slate-700"
                title="Làm lại"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {(micError || audioError) && (
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-amber-500/20 px-3 py-2 text-xs text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{micError || audioError}</span>
          </div>
        )}

        {liveTranscript && (
          <div className="mt-3 rounded-xl bg-slate-800/80 px-4 py-2.5 text-xs text-slate-200">
            <span className="font-bold text-indigo-300">Máy nghe được bạn nói: </span>
            <span className="italic">"{liveTranscript}"</span>
          </div>
        )}

        {clip && (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl bg-slate-800/90 px-4 py-2.5">
            <span className="text-xs font-bold text-emerald-300">
              Bản ghi âm ({clip.durationSec}s · {clip.mimeType.split(';')[0]}):
            </span>
            <audio controls src={clip.audioUrl} className="h-8 max-w-full flex-1" />
            <a
              href={clip.audioUrl}
              download={`vstep-speaking-${partTab}.${clip.mimeType.includes('mp4') ? 'm4a' : 'webm'}`}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <Download className="h-3.5 w-3.5" />
              Tải ghi âm
            </a>
          </div>
        )}
      </div>

      {/* Collapsible Self-Assessment Checklist (4 VSTEP Criteria) */}
      <div className="rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => setShowChecklist((v) => !v)}
            className="inline-flex items-center gap-2 text-xs font-extrabold text-slate-800 hover:text-blue-700 sm:text-sm"
          >
            <CheckSquare className="h-4 w-4 text-emerald-600" />
            Checklist tự chấm Speaking B1 (4 tiêu chí VSTEP) · Đã đạt {checkedCriteria.length}/4
          </button>
          <span className="text-[11px] font-semibold text-slate-500">
            {checkedCriteria.length >= 3
              ? 'Đạt tốt chuẩn B1!'
              : 'Nghe lại bản ghi âm và tích vào tiêu chí đã đạt'}
          </span>
        </div>

        {showChecklist && (
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                id: 'fluency',
                title: '1. Trôi chảy & Độ dài',
                desc: 'Nói liên tục, không ngắt quãng quá 3 giây, trả lời hết ý gợi ý.',
              },
              {
                id: 'vocab',
                title: '2. Từ vựng & Paraphrase',
                desc: 'Dùng được từ khóa chủ đề và từ nối (Firstly, However, In conclusion).',
              },
              {
                id: 'grammar',
                title: '3. Ngữ pháp cơ bản',
                desc: 'Chia đúng thì chính (Hiện tại / Quá khứ / Modal verbs) ít lỗi nặng.',
              },
              {
                id: 'pronunciation',
                title: '4. Phát âm & Âm lượng',
                desc: 'Âm lượng to rõ, bật âm cuối cơ bản (-s/-ed), ngắt nghỉ tự nhiên.',
              },
            ].map((item) => {
              const checked = checkedCriteria.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() =>
                    setCheckedCriteria((prev) =>
                      prev.includes(item.id)
                        ? prev.filter((x) => x !== item.id)
                        : [...prev, item.id]
                    )
                  }
                  className={`rounded-xl border p-3 text-left transition ${
                    checked
                      ? 'border-emerald-400 bg-emerald-50/70'
                      : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">
                    {checked ? '✅ ' : '⬜ '}
                    {item.title}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-600">{item.desc}</p>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* PART 1 */}
      {partTab === 'part1' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {SPEAKING_PART1_SETS.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => {
                  stopAudio();
                  setPart1Index(idx);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  part1Index === idx
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {s.isUpdate2026 && <Sparkles className="h-3.5 w-3.5 text-amber-500" />}
                {s.title}
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {activePart1.topics.map((topic, tIdx) => (
              <div
                key={topic.topicName}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <h2 className="mb-4 text-base font-extrabold text-blue-900">{topic.topicName}</h2>
                <div className="space-y-4">
                  {topic.questions.map((q, qIdx) => {
                    const audioKey = `${activePart1.id}-t${tIdx}-q${qIdx}`;
                    return (
                      <div key={q.question} className="rounded-xl bg-slate-50 p-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-sm font-bold text-slate-900">
                            {qIdx + 1}. {q.question}
                          </div>
                          {ttsSupported && (
                            <button
                              onClick={() =>
                                speakText(q.question, {
                                  audioUrl: SPEAKING_AUDIO_MAP[audioKey],
                                })
                              }
                              title="Nghe giám khảo đọc câu hỏi (MP3)"
                              className="shrink-0 rounded-lg bg-white p-1.5 text-blue-600 shadow-2xs hover:bg-blue-50"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {q.keywords.map((kw) => (
                            <span
                              key={kw}
                              className="rounded-md bg-blue-100/80 px-2 py-0.5 text-[11px] font-semibold text-blue-800"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                        {showSample && (
                          <p className="mt-2.5 rounded-lg bg-white p-2.5 text-xs leading-relaxed text-slate-700 ring-1 ring-slate-200">
                            <strong className="text-emerald-700">Gợi ý nói: </strong>
                            {q.sample}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PART 2 */}
      {partTab === 'part2' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {SPEAKING_PART2_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  stopAudio();
                  setPart2Index(idx);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  part2Index === idx
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {item.isUpdate2026 && <Sparkles className="h-3.5 w-3.5 text-amber-500" />}
                {item.title}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
              <div className="mb-2 flex items-center justify-between">
                <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-800">
                  Part 2 · Solution Discussion
                </span>
                {ttsSupported && (
                  <button
                    onClick={() =>
                      speakText(activePart2.situation, {
                        audioUrl: SPEAKING_AUDIO_MAP[activePart2.id],
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe đề bài (MP3)
                  </button>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed font-medium text-slate-900 sm:text-base">
                {activePart2.situation}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {activePart2.options.map((opt, idx) => {
                  const isRecommended = idx === activePart2.recommendedOptionIndex;
                  return (
                    <div
                      key={opt}
                      className={`rounded-xl border p-3.5 text-center ${
                        showSample && isRecommended
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div className="text-[11px] font-bold uppercase text-slate-500">
                        Lựa chọn {idx + 1}
                      </div>
                      <div className="mt-1 text-sm font-bold text-slate-900">{opt}</div>
                      {showSample && isRecommended && (
                        <span className="mt-2 inline-block rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          Nên chọn
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {showSample && (
                <div className="mt-5 space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <div className="text-xs font-bold text-emerald-900">
                    Lý do chọn &amp; Phản biện 2 phương án còn lại:
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {activePart2.prosChosen.map((p) => (
                      <li key={p}>✅ {p}</li>
                    ))}
                    {activePart2.consOthers.map((c) => (
                      <li key={c}>❌ {c}</li>
                    ))}
                  </ul>
                  <div className="border-t border-emerald-200 pt-3">
                    <div className="mb-1 text-xs font-bold text-emerald-900">Bài nói mẫu:</div>
                    <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-800 sm:text-sm">
                      {activePart2.sampleAnswer}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
              <h3 className="text-base font-extrabold text-slate-900">
                Template nói Part 2 chống bí ý
              </h3>
              <div className="mt-3 space-y-3 text-xs leading-relaxed text-slate-700">
                <div className="rounded-xl bg-blue-50 p-3">
                  <strong className="text-blue-900">1. Mở bài (Chọn ngay 1 phương án):</strong>
                  <p className="mt-1 italic">
                    "In this situation, [Phương án chọn] is definitely the best choice among the
                    three options because of the following reasons."
                  </p>
                </div>
                <div className="rounded-xl bg-emerald-50 p-3">
                  <strong className="text-emerald-900">2. Nêu 2 lợi ích của phương án chọn:</strong>
                  <p className="mt-1 italic">
                    "First of all, it is very [convenient / economical / safe] because... Secondly,
                    it helps people..."
                  </p>
                </div>
                <div className="rounded-xl bg-rose-50 p-3">
                  <strong className="text-rose-900">3. Phản biện 2 phương án còn lại:</strong>
                  <p className="mt-1 italic">
                    "On the other hand, [Phương án 2] is not suitable because... Meanwhile, [Phương
                    án 3] has some drawbacks such as..."
                  </p>
                </div>
                <div className="rounded-xl bg-slate-100 p-3">
                  <strong className="text-slate-900">4. Kết bài chốt lại:</strong>
                  <p className="mt-1 italic">
                    "For all these reasons, [Phương án chọn] is the most practical solution."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PART 3 */}
      {partTab === 'part3' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {SPEAKING_PART3_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  stopAudio();
                  setPart3Index(idx);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  part3Index === idx
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {item.isUpdate2026 && <Sparkles className="h-3.5 w-3.5 text-amber-500" />}
                {item.title}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-lg bg-purple-100 px-2.5 py-1 text-xs font-bold text-purple-800">
                  Part 3 · Topic Development (Mô phỏng màn hình thi thật)
                </span>
                {ttsSupported && (
                  <button
                    onClick={() =>
                      speakText(activePart3.statement, {
                        audioUrl: SPEAKING_AUDIO_MAP[activePart3.id],
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe chủ đề (MP3)
                  </button>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex flex-col items-center gap-4">
                  <div className="rounded-xl border-2 border-blue-500 bg-blue-600 px-5 py-3 text-center text-sm font-bold text-white shadow-sm">
                    {activePart3.statement}
                  </div>

                  <div className="grid w-full gap-3 sm:grid-cols-2">
                    {activePart3.mindmapNodes.map((node, i) => (
                      <div
                        key={node}
                        className="flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-3 text-xs font-bold text-slate-800 shadow-2xs sm:text-sm"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs text-blue-800">
                          {i + 1}
                        </span>
                        {node}
                      </div>
                    ))}
                    <div className="flex items-center gap-2 rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-900 sm:text-sm">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-200 text-xs text-amber-900">
                        4
                      </span>
                      <div>
                        <div>[Your own idea]</div>
                        {showSample && (
                          <div className="text-[11px] font-medium text-amber-800">
                            Gợi ý: {activePart3.ownIdeaSuggestion}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="mb-2.5 text-sm font-bold text-slate-900">
                  Câu hỏi mở rộng (Follow-up questions từ máy):
                </h3>
                <div className="space-y-3">
                  {activePart3.followUpQuestions.map((fq, idx) => (
                    <div key={fq.question} className="rounded-xl bg-slate-50 p-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-bold text-slate-800 sm:text-sm">
                          Q{idx + 1}: {fq.question}
                        </div>
                        {ttsSupported && (
                          <button
                            onClick={() =>
                              speakText(fq.question, {
                                audioUrl: SPEAKING_AUDIO_MAP[`${activePart3.id}-fq${idx}`],
                              })
                            }
                            className="shrink-0 rounded-lg bg-white p-1.5 text-blue-600 shadow-2xs hover:bg-blue-50"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      {showSample && (
                        <p className="mt-2 rounded-lg bg-white p-2.5 text-xs leading-relaxed text-slate-700 ring-1 ring-slate-200">
                          <strong className="text-emerald-700">Trả lời mẫu: </strong>
                          {fq.sample}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <h3 className="text-base font-extrabold text-slate-900">
                  Công thức nói Mindmap Part 3
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                  <li>
                    <strong>Mở bài:</strong> "I totally agree with the statement that [chủ đề]..."
                  </li>
                  <li>
                    <strong>Nhánh 1–3:</strong> Biến cụm từ thành câu hoàn chỉnh bằng cách thêm chủ
                    ngữ (<em>"First of all, [Topic] helps people..."</em>) + 1 câu ví dụ.
                  </li>
                  <li>
                    <strong>Your own idea:</strong> "Furthermore, from my own perspective,..."
                  </li>
                  <li>
                    <strong>Kết bài:</strong> "In conclusion, for the reasons above, ..."
                  </li>
                </ul>
              </div>

              {showSample && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 shadow-xs">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-emerald-950">
                      Bài nói mẫu Part 3 đầy đủ
                    </h3>
                    {ttsSupported && (
                      <button
                        onClick={() => speakText(activePart3.sampleAnswer)}
                        className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-emerald-700 shadow-2xs"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Nghe mẫu
                      </button>
                    )}
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-800 sm:text-sm">
                    {activePart3.sampleAnswer}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toggle Sample Bar */}
      <div className="flex justify-center">
        <button
          onClick={() => setShowSample((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 shadow-xs transition hover:border-blue-400 hover:bg-blue-50"
        >
          {showSample ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          {showSample ? 'Ẩn gợi ý & bài nói mẫu' : 'Xem gợi ý từ khóa & bài nói mẫu'}
        </button>
      </div>
    </div>
  );
};
