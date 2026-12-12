import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  Headphones,
  Lock,
  Pause,
  Play,
  RotateCcw,
  Save,
  Send,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { LISTENING_TRACKS } from '../data/listeningData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useSpeech } from '../hooks/useSpeech';
import { useTimer } from '../hooks/useTimer';

interface ListeningExamViewProps {
  onFinishExam: (score: number, correctCount: number) => void;
}

function roundToHalf(value: number): number {
  return Math.round(value * 2) / 2;
}

export const ListeningExamView: React.FC<ListeningExamViewProps> = ({ onFinishExam }) => {
  const [activePart, setActivePart] = useState<1 | 2 | 3>(1);
  const [answers, setAnswers] = useLocalStorage<Record<number, number>>(
    'vstep_b1_listening_inprogress',
    {}
  );
  const [submitted, setSubmitted] = useState(false);

  // Chế độ thi thật (nghe 1 lần) vs Ôn tập (nghe lại thoải mái)
  const [strictExamMode, setStrictExamMode] = useState(false);
  const [playedTracks, setPlayedTracks] = useState<string[]>([]);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [showTranscriptIds, setShowTranscriptIds] = useState<string[]>([]);
  const [saveToast, setSaveToast] = useState('');

  const {
    isSupported,
    isSpeaking,
    activeLineIndex,
    currentTime,
    duration,
    audioError,
    playListeningTrack,
    seekAudio,
    setAudioRate,
    stop,
  } = useSpeech();

  const formatSec = (s: number) => {
    const sec = Math.max(0, Math.floor(s));
    return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  };

  useEffect(() => {
    return () => stop();
  }, [stop]);

  const totalQuestions = useMemo(
    () => LISTENING_TRACKS.reduce((acc, t) => acc + t.questions.length, 0),
    []
  );

  const tracksInPart = useMemo(
    () => LISTENING_TRACKS.filter((t) => t.partNumber === activePart),
    [activePart]
  );

  const timer = useTimer({
    initialSeconds: 40 * 60,
    onExpire: () => {
      if (!submitted) handleSubmit(true);
    },
  });

  const answeredCount = Object.keys(answers).length;

  const scoreStats = useMemo(() => {
    let correct = 0;
    const byPart: Record<1 | 2 | 3, { correct: number; total: number }> = {
      1: { correct: 0, total: 0 },
      2: { correct: 0, total: 0 },
      3: { correct: 0, total: 0 },
    };
    for (const t of LISTENING_TRACKS) {
      for (const q of t.questions) {
        byPart[t.partNumber].total += 1;
        if (answers[q.id] === q.correctIndex) {
          correct += 1;
          byPart[t.partNumber].correct += 1;
        }
      }
    }
    const rawScore = (correct / totalQuestions) * 10;
    return { correct, vstepScore: roundToHalf(rawScore), byPart };
  }, [answers, totalQuestions]);

  const activePartQuestions = useMemo(
    () => tracksInPart.flatMap((t) => t.questions),
    [tracksInPart]
  );

  const scrollToQuestion = (qId: number) => {
    const el = document.getElementById(`listening-q-${qId}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handlePlayTrack = (trackId: string) => {
    const track = LISTENING_TRACKS.find((t) => t.id === trackId);
    if (!track) return;

    if (strictExamMode && !submitted && playedTracks.includes(trackId)) {
      return;
    }

    setPlayingTrackId(trackId);
    if (!playedTracks.includes(trackId)) {
      setPlayedTracks((prev) => [...prev, trackId]);
    }

    playListeningTrack(track.id, track.lines, playbackRate, () => {
      setPlayingTrackId(null);
    });
  };

  const handleStopAudio = () => {
    stop();
    setPlayingTrackId(null);
  };

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = (auto = false) => {
    if (
      !auto &&
      answeredCount < totalQuestions &&
      !window.confirm(
        `Bạn mới trả lời ${answeredCount}/${totalQuestions} câu hỏi. Bạn vẫn muốn nộp bài?`
      )
    ) {
      return;
    }
    stop();
    setPlayingTrackId(null);
    timer.pause();
    setSubmitted(true);
    onFinishExam(scoreStats.vstepScore, scoreStats.correct);
  };

  const handleReset = () => {
    stop();
    setPlayingTrackId(null);
    setAnswers({});
    setPlayedTracks([]);
    setShowTranscriptIds([]);
    setSubmitted(false);
    setActivePart(1);
    timer.reset(40 * 60, false);
  };

  const toggleTranscript = (id: string) => {
    setShowTranscriptIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5 p-3 sm:p-6">
      {/* VSTEP Listening Header */}
      <div className="rounded-2xl bg-slate-900 p-4 text-white shadow-md sm:p-5">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-sky-600 px-2.5 py-0.5 text-xs font-bold uppercase">
                VSTEP Listening Simulation
              </span>
              <span className="text-xs text-slate-300">
                3 Parts · {totalQuestions} câu · 40 phút
              </span>
            </div>
            <h1 className="mt-1 text-lg font-extrabold sm:text-xl">
              Đề Thi Thử Nghe Hiểu (TTS Audio &amp; Transcript Đầy Đủ)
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
                {timer.isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {timer.isRunning ? 'Tạm dừng' : 'Bấm giờ'}
              </button>
            )}
            <span className="rounded-lg bg-slate-800 px-3 py-1.5 font-mono text-xs font-bold text-sky-200">
              Đã chọn: {answeredCount}/{totalQuestions}
            </span>
            {!submitted ? (
              <button
                onClick={() => handleSubmit(false)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500 px-4 py-1.5 text-xs font-extrabold uppercase text-white hover:bg-rose-400"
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

        {/* Part Tabs & Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3">
          <div className="flex flex-wrap gap-2">
            {([1, 2, 3] as const).map((part) => {
              const partQs = LISTENING_TRACKS.filter((t) => t.partNumber === part).flatMap(
                (t) => t.questions
              );
              const done = partQs.filter((q) => answers[q.id] !== undefined).length;
              return (
                <button
                  key={part}
                  onClick={() => {
                    handleStopAudio();
                    setActivePart(part);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    activePart === part
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  PART {part} ({done}/{partQs.length})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Speed selector */}
            <div className="flex items-center gap-1 rounded-lg bg-slate-800 px-2 py-1 text-xs">
              <span className="text-slate-400">Tốc độ:</span>
              {[0.85, 1.0, 1.15].map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    setPlaybackRate(r);
                    setAudioRate(r);
                  }}
                  className={`rounded px-1.5 py-0.5 font-mono font-bold ${
                    playbackRate === r ? 'bg-sky-600 text-white' : 'text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {r}x
                </button>
              ))}
            </div>

            {/* Exam strict mode */}
            <button
              onClick={() => setStrictExamMode((prev) => !prev)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                strictExamMode
                  ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/50'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              {strictExamMode ? 'Chế độ Thi thật (Nghe 1 lần)' : 'Chế độ Ôn tập (Nghe lại tự do)'}
            </button>

            {!submitted && (
              <button
                onClick={() => {
                  setAnswers((prev) => ({ ...prev }));
                  setSaveToast(
                    `ĐÃ LƯU BÀI LÀM PART ${activePart} VÀO BỘ NHỚ TRÌNH DUYỆT`
                  );
                  window.setTimeout(() => setSaveToast(''), 2500);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
              >
                <Save className="h-3.5 w-3.5" />
                LƯU BÀI
              </button>
            )}
          </div>
        </div>

        {saveToast && (
          <div className="mt-3 rounded-lg bg-emerald-600 px-3 py-2 text-center text-xs font-bold text-white">
            {saveToast}
          </div>
        )}
      </div>

      {audioError && (
        <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {audioError}
        </div>
      )}

      {!isSupported && (
        <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          <AlertCircle className="h-4 w-4 shrink-0" />
          Trình duyệt của bạn không hỗ trợ Web Speech API để phát giọng đọc tự động. Bạn vẫn có thể
          mở Transcript để tự luyện đọc hiểu bài nghe.
        </div>
      )}

      {/* Result Banner */}
      {submitted && (
        <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-5 shadow-xs">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-bold text-white">
                Kết quả thi thử Listening
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-emerald-950">
                Đúng {scoreStats.correct}/{totalQuestions} câu · Quy đổi:{' '}
                <span className="font-mono text-blue-700">{scoreStats.vstepScore.toFixed(1)} / 10</span>
              </h2>
              <p className="mt-1 text-xs text-emerald-900 sm:text-sm">
                Mẹo B1: Chỉ cần đúng từ 14/35 câu trở lên là đạt ~4.0/10. Hãy bấm "Xem Transcript" dưới
                mỗi bài để kiểm tra lại từ khóa đã nghe nhầm!
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {([1, 2, 3] as const).map((p) => (
                <div
                  key={p}
                  className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-center"
                >
                  <div className="text-[10px] font-bold text-slate-500">Part {p}</div>
                  <div className="font-mono text-xs font-extrabold text-emerald-800">
                    {scoreStats.byPart[p].correct}/{scoreStats.byPart[p].total}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Question Navigator for Active Part */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-2xs">
        <span className="mr-1 text-[11px] font-bold text-slate-500">
          Câu hỏi Part {activePart}:
        </span>
        {activePartQuestions.map((q) => {
          const chosen = answers[q.id];
          const isOk = chosen === q.correctIndex;
          let pillCls = 'bg-slate-100 text-slate-600 hover:bg-slate-200';
          if (submitted) {
            pillCls = isOk ? 'bg-emerald-600 text-white' : 'bg-rose-500 text-white';
          } else if (chosen !== undefined) {
            pillCls = 'bg-sky-600 text-white';
          }
          return (
            <button
              key={q.id}
              onClick={() => scrollToQuestion(q.id)}
              className={`h-7 min-w-7 rounded-lg px-1.5 font-mono text-xs font-bold transition ${pillCls}`}
            >
              {q.id}
            </button>
          );
        })}
      </div>

      {/* Tracks in Active Part */}
      <div className="space-y-5">
        {tracksInPart.map((track) => {
          const isThisPlaying = playingTrackId === track.id && isSpeaking;
          const alreadyPlayedOnce = playedTracks.includes(track.id);
          const lockedByStrictMode = strictExamMode && !submitted && alreadyPlayedOnce && !isThisPlaying;
          const transcriptVisible = submitted || showTranscriptIds.includes(track.id);

          return (
            <div
              key={track.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              {/* Track Audio Player Header */}
              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Headphones className="h-4 w-4 text-sky-600" />
                    <h2 className="text-base font-extrabold text-slate-900">{track.title}</h2>
                    {track.isUpdate2026 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                        <Sparkles className="h-3 w-3" />
                        Update 2025–2026
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{track.contextVi}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isThisPlaying ? (
                    <button
                      onClick={handleStopAudio}
                      className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-rose-700"
                    >
                      <Square className="h-3.5 w-3.5" />
                      Dừng phát ({duration > 0 ? `${formatSec(currentTime)} / ${formatSec(duration)}` : `${activeLineIndex + 1}/${track.lines.length}`})
                    </button>
                  ) : (
                    <button
                      disabled={!isSupported || lockedByStrictMode}
                      onClick={() => handlePlayTrack(track.id)}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold shadow-xs transition ${
                        lockedByStrictMode
                          ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                          : 'bg-sky-600 text-white hover:bg-sky-700'
                      }`}
                    >
                      {lockedByStrictMode ? (
                        <>
                          <Lock className="h-3.5 w-3.5" />
                          Đã nghe 1 lần (Thi thật)
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-4 w-4" />
                          {alreadyPlayedOnce ? 'Nghe lại Audio' : 'Phát Audio'}
                        </>
                      )}
                    </button>
                  )}

                  {(!strictExamMode || submitted) && (
                    <button
                      onClick={() => toggleTranscript(track.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      {transcriptVisible ? 'Ẩn Transcript' : 'Xem Transcript'}
                    </button>
                  )}
                </div>
              </div>

              {/* Transcript Box */}
              {isThisPlaying && duration > 0 && (
                <div className="mt-3 flex items-center gap-3 rounded-xl bg-slate-100 px-3 py-2">
                  <span className="font-mono text-[11px] font-bold text-slate-600">
                    {formatSec(currentTime)}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={duration}
                    step={0.5}
                    value={currentTime}
                    disabled={strictExamMode && !submitted}
                    onChange={(e) => seekAudio(parseFloat(e.target.value))}
                    className="h-1.5 flex-1 cursor-pointer accent-sky-600 disabled:cursor-not-allowed"
                  />
                  <span className="font-mono text-[11px] font-bold text-slate-600">
                    {formatSec(duration)}
                  </span>
                </div>
              )}

              {transcriptVisible && (
                <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/60 p-4">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-sky-900">
                    Transcript (Lời thoại tiếng Anh)
                  </div>
                  <div className="space-y-2 text-xs leading-relaxed text-slate-800 sm:text-sm">
                    {track.lines.map((line, idx) => (
                      <div
                        key={idx}
                        className={`rounded-lg p-2 transition ${
                          isThisPlaying && activeLineIndex === idx
                            ? 'bg-sky-200/70 font-medium'
                            : 'bg-white/70'
                        }`}
                      >
                        <strong className="text-sky-900">{line.speaker}: </strong>
                        {line.text}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Questions */}
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {track.questions.map((q) => {
                  const chosen = answers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      id={`listening-q-${q.id}`}
                      className="rounded-xl border border-slate-200 bg-slate-50/40 p-4"
                    >
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-900">
                          Câu {q.id}: {q.question}
                        </h3>
                        {submitted && (
                          <span
                            className={`inline-flex shrink-0 items-center gap-1 text-xs font-bold ${
                              isCorrect ? 'text-emerald-700' : 'text-rose-600'
                            }`}
                          >
                            {isCorrect ? (
                              <CheckCircle2 className="h-4 w-4" />
                            ) : (
                              <XCircle className="h-4 w-4" />
                            )}
                          </span>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        {q.options.map((opt, oIdx) => {
                          const letter = ['A', 'B', 'C', 'D'][oIdx];
                          const selected = chosen === oIdx;
                          let cls =
                            'border-slate-200 bg-white text-slate-800 hover:border-sky-300';
                          if (submitted) {
                            if (oIdx === q.correctIndex) {
                              cls =
                                'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                            } else if (selected) {
                              cls = 'border-rose-400 bg-rose-50 text-rose-900';
                            } else {
                              cls = 'border-slate-100 bg-white text-slate-400';
                            }
                          } else if (selected) {
                            cls = 'border-sky-600 bg-sky-50 text-sky-950 font-semibold';
                          }

                          return (
                            <button
                              key={letter}
                              disabled={submitted}
                              onClick={() => handleSelectOption(q.id, oIdx)}
                              className={`flex w-full items-start gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${cls}`}
                            >
                              <span
                                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                                  selected
                                    ? 'bg-sky-600 text-white'
                                    : 'bg-slate-100 text-slate-600'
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
                        <div className="mt-2.5 rounded-lg bg-blue-50 p-2.5 text-xs text-slate-700">
                          <strong className="text-blue-900">Giải thích: </strong>
                          {q.explanationVi}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
