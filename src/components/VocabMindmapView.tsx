import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  HelpCircle,
  Layers,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { VOCAB_AUDIO_MAP } from '../data/audioManifest';
import { VOCAB_TOPICS } from '../data/vocabTopicsData';
import { useSpeech } from '../hooks/useSpeech';
import type { VocabCard } from '../types/vstep';

interface VocabMindmapViewProps {
  masteredCardIds: string[];
  onToggleMastered: (cardId: string) => void;
}

type VocabMode = 'mindmap' | 'flashcard' | 'quiz';
type CategoryFilter = 'all' | 'update2026' | 'classic';

interface QuizQuestion {
  card: VocabCard;
  options: string[];
  correctIndex: number;
}

export const VocabMindmapView: React.FC<VocabMindmapViewProps> = ({
  masteredCardIds,
  onToggleMastered,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(VOCAB_TOPICS[0].id);
  const [mode, setMode] = useState<VocabMode>('mindmap');

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz state
  const [quizSeed, setQuizSeed] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const { speakText, isSupported, audioError } = useSpeech();

  const filteredTopics = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return VOCAB_TOPICS.filter((topic) => {
      if (filter !== 'all' && topic.category !== filter) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.viTitle.toLowerCase().includes(q) ||
        topic.cards.some(
          (c) =>
            c.phrase.toLowerCase().includes(q) || c.meaning.toLowerCase().includes(q)
        )
      );
    });
  }, [filter, searchTerm]);

  const activeTopic = useMemo(() => {
    return (
      filteredTopics.find((t) => t.id === selectedTopicId) ||
      filteredTopics[0] ||
      VOCAB_TOPICS[0]
    );
  }, [filteredTopics, selectedTopicId]);

  const allCards = useMemo(() => VOCAB_TOPICS.flatMap((t) => t.cards), []);

  const quizQuestions: QuizQuestion[] = useMemo(() => {
    const pool = activeTopic.cards.length >= 4 ? activeTopic.cards : allCards;
    // Deterministic pseudo-shuffle based on quizSeed + topic id
    const shuffled = [...pool].sort((a, b) => {
      const ha = (a.id.charCodeAt(0) * 31 + quizSeed * 17) % 97;
      const hb = (b.id.charCodeAt(0) * 31 + quizSeed * 17) % 97;
      return ha - hb;
    });
    const picked = shuffled.slice(0, Math.min(8, shuffled.length));

    return picked.map((card, idx) => {
      const distractors = allCards
        .filter((c) => c.id !== card.id)
        .sort((a, b) => {
          const ha = (a.phrase.length * 13 + idx * 7 + quizSeed * 11) % 53;
          const hb = (b.phrase.length * 13 + idx * 7 + quizSeed * 11) % 53;
          return ha - hb;
        })
        .slice(0, 3)
        .map((c) => c.meaning);

      const rawOptions = [card.meaning, ...distractors];
      const correctPos = (idx + quizSeed) % 4;
      const options = [...rawOptions];
      [options[0], options[correctPos]] = [options[correctPos], options[0]];
      return { card, options, correctIndex: correctPos };
    });
  }, [activeTopic, allCards, quizSeed]);

  const handleSelectTopic = (id: string) => {
    setSelectedTopicId(id);
    setCardIndex(0);
    setIsFlipped(false);
    setQuizAnswers({});
  };

  const currentCard = activeTopic.cards[cardIndex] || activeTopic.cards[0];

  const branchToneStyles = {
    pro: 'border-emerald-200 bg-emerald-50/70 text-emerald-900',
    con: 'border-rose-200 bg-rose-50/70 text-rose-900',
    solution: 'border-blue-200 bg-blue-50/70 text-blue-900',
    neutral: 'border-amber-200 bg-amber-50/70 text-amber-900',
  };

  const branchBadgeStyles = {
    pro: 'bg-emerald-600 text-white',
    con: 'bg-rose-600 text-white',
    solution: 'bg-blue-600 text-white',
    neutral: 'bg-amber-600 text-white',
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Header & Controls */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:flex-row lg:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            Kho Từ Vựng &amp; Mindmap 19 Chủ Đề VSTEP
          </h1>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Gồm trọn bộ 14 Mindmap kinh điển + 5 chủ đề Update 2025–2026. Học theo cụm ý (Ideas)
            để ghép thẳng vào Speaking &amp; Writing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'mindmap', label: 'Sơ đồ Mindmap', icon: GitBranch },
              { id: 'flashcard', label: 'Flashcard', icon: Layers },
              { id: 'quiz', label: 'Quiz nhanh', icon: HelpCircle },
            ] as const
          ).map((m) => {
            const Icon = m.icon;
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Topic Selector */}
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-4">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm chủ đề hoặc từ vựng..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm outline-none focus:border-blue-500 focus:bg-white"
            />
          </div>

          <div className="flex gap-1.5">
            {(
              [
                { id: 'all', label: `Tất cả (${VOCAB_TOPICS.length})` },
                { id: 'update2026', label: 'Update 2025–26 (5)' },
                { id: 'classic', label: '14 Mindmap gốc' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`flex-1 rounded-lg px-2 py-1.5 text-[11px] font-bold transition ${
                  filter === f.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="max-h-[540px] space-y-1.5 overflow-y-auto pr-1">
            {filteredTopics.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-500">
                Không tìm thấy chủ đề phù hợp.
              </p>
            ) : (
              filteredTopics.map((topic) => {
                const isSelected = activeTopic.id === topic.id;
                const masteredInTopic = topic.cards.filter((c) =>
                  masteredCardIds.includes(c.id)
                ).length;

                return (
                  <button
                    key={topic.id}
                    onClick={() => handleSelectTopic(topic.id)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50/70 shadow-xs'
                        : 'border-slate-100 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">{topic.title}</span>
                      {topic.category === 'update2026' && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                          <Sparkles className="h-3 w-3" />
                          NEW
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center justify-between text-xs text-slate-500">
                      <span className="truncate">{topic.viTitle}</span>
                      <span className="ml-2 shrink-0 font-mono text-[11px] font-semibold text-emerald-700">
                        {masteredInTopic}/{topic.cards.length}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Learning Workspace */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-8">
          <div className="mb-5 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900">{activeTopic.title}</h2>
              <span className="text-sm font-medium text-slate-500">— {activeTopic.viTitle}</span>
              {activeTopic.badge && (
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                  {activeTopic.badge}
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {activeTopic.summary}
            </p>
          </div>

          {audioError && (
            <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              {audioError}
            </div>
          )}

          {/* MODE 1: MINDMAP */}
          {mode === 'mindmap' && (
            <div className="space-y-6">
              {/* Visual Mindmap Branches */}
              <div className="grid gap-4 md:grid-cols-2">
                {activeTopic.branches.map((branch) => (
                  <div
                    key={branch.label}
                    className={`rounded-2xl border p-4 ${branchToneStyles[branch.tone]}`}
                  >
                    <span
                      className={`inline-block rounded-lg px-2.5 py-1 text-xs font-bold ${branchBadgeStyles[branch.tone]}`}
                    >
                      {branch.label}
                    </span>
                    <ul className="mt-3 space-y-2.5">
                      {branch.items.map((item) => (
                        <li
                          key={item.en}
                          className="flex items-start justify-between gap-2 rounded-xl bg-white/85 p-2.5 shadow-2xs"
                        >
                          <div>
                            <div className="text-sm font-bold text-slate-900">{item.en}</div>
                            <div className="text-xs text-slate-600">{item.vi}</div>
                          </div>
                          {isSupported && (
                            <button
                              onClick={() => speakText(item.en)}
                              title="Nghe phát âm"
                              className="shrink-0 rounded-lg p-1.5 text-slate-500 transition hover:bg-blue-100 hover:text-blue-700"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Key Vocabulary List */}
              <div>
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
                  Cụm từ &amp; Collocations trọng tâm ({activeTopic.cards.length} từ)
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {activeTopic.cards.map((card) => {
                    const mastered = masteredCardIds.includes(card.id);
                    return (
                      <div
                        key={card.id}
                        className={`rounded-xl border p-3.5 transition ${
                          mastered
                            ? 'border-emerald-200 bg-emerald-50/40'
                            : 'border-slate-200 bg-slate-50/40'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-sm font-bold text-blue-900">{card.phrase}</span>
                              {card.pos && (
                                <span className="text-[11px] font-medium text-slate-500">
                                  ({card.pos})
                                </span>
                              )}
                            </div>
                            {card.ipa && (
                              <div className="font-mono text-[11px] text-slate-500">{card.ipa}</div>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            {isSupported && (
                              <button
                                onClick={() =>
                                  speakText(card.phrase, { audioUrl: VOCAB_AUDIO_MAP[card.id] })
                                }
                                title="Phát âm chuẩn (MP3)"
                                className="rounded-lg p-1.5 text-slate-500 hover:bg-blue-100 hover:text-blue-700"
                              >
                                <Volume2 className="h-4 w-4" />
                              </button>
                            )}
                            <button
                              onClick={() => onToggleMastered(card.id)}
                              title={mastered ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc'}
                              className={`rounded-lg p-1.5 transition ${
                                mastered
                                  ? 'text-emerald-600 hover:bg-emerald-100'
                                  : 'text-slate-300 hover:bg-slate-200 hover:text-slate-600'
                              }`}
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        <div className="mt-1.5 text-xs font-semibold text-slate-800">
                          → {card.meaning}
                        </div>
                        <p className="mt-1 text-xs italic text-slate-600">"{card.example}"</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* MODE 2: FLASHCARD */}
          {mode === 'flashcard' && currentCard && (
            <div className="mx-auto max-w-xl space-y-5 py-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>
                  Thẻ {cardIndex + 1} / {activeTopic.cards.length} · Nhánh: {currentCard.branch}
                </span>
                <span>Bấm vào thẻ để lật mặt</span>
              </div>

              <div
                onClick={() => setIsFlipped((prev) => !prev)}
                className="perspective-1000 cursor-pointer select-none"
              >
                <div
                  className={`transform-style-3d relative min-h-[260px] w-full transition-transform duration-500 ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 text-center shadow-sm">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
                      Tiếng Anh {currentCard.pos ? `(${currentCard.pos})` : ''}
                    </span>
                    <div className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      {currentCard.phrase}
                    </div>
                    {currentCard.ipa && (
                      <div className="mt-2 font-mono text-sm text-slate-500">{currentCard.ipa}</div>
                    )}
                    {isSupported && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakText(currentCard.phrase, {
                            audioUrl: VOCAB_AUDIO_MAP[currentCard.id],
                          });
                        }}
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-xs transition hover:bg-blue-600 hover:text-white"
                      >
                        <Volume2 className="h-4 w-4" />
                        Nghe phát âm
                      </button>
                    )}
                  </div>

                  {/* Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-6 text-center shadow-sm">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                      Nghĩa &amp; Ví dụ B1
                    </span>
                    <div className="mt-3 text-xl font-extrabold text-emerald-950 sm:text-2xl">
                      {currentCard.meaning}
                    </div>
                    <p className="mt-3 max-w-md rounded-xl bg-white/80 p-3 text-sm italic text-slate-700">
                      "{currentCard.example}"
                    </p>
                    {isSupported && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakText(currentCard.example);
                        }}
                        className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-xs hover:bg-emerald-600 hover:text-white"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Đọc cả câu ví dụ
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Flashcard Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCardIndex((prev) =>
                      prev === 0 ? activeTopic.cards.length - 1 : prev - 1
                    );
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Thẻ trước
                </button>

                <button
                  onClick={() => onToggleMastered(currentCard.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-2 text-sm font-bold transition ${
                    masteredCardIds.includes(currentCard.id)
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {masteredCardIds.includes(currentCard.id) ? 'Đã thuộc từ này' : 'Đánh dấu đã thuộc'}
                </button>

                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCardIndex((prev) => (prev + 1) % activeTopic.cards.length);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Thẻ sau
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* MODE 3: QUIZ */}
          {mode === 'quiz' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-3.5">
                <div className="text-xs text-slate-600 sm:text-sm">
                  Chọn nghĩa đúng cho các cụm từ thuộc chủ đề{' '}
                  <strong className="text-slate-900">{activeTopic.title}</strong>:
                </div>
                <button
                  onClick={() => {
                    setQuizSeed((s) => s + 1);
                    setQuizAnswers({});
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-blue-700 shadow-2xs ring-1 ring-slate-200 hover:bg-blue-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Trộn lại đề
                </button>
              </div>

              <div className="space-y-4">
                {quizQuestions.map((q, qIdx) => {
                  const chosen = quizAnswers[qIdx];
                  const answered = chosen !== undefined;
                  return (
                    <div
                      key={q.card.id}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-sm font-bold text-slate-900">
                          Câu {qIdx + 1}: <span className="text-blue-700">"{q.card.phrase}"</span> có
                          nghĩa là gì?
                        </div>
                        {isSupported && (
                          <button
                            onClick={() =>
                              speakText(q.card.phrase, {
                                audioUrl: VOCAB_AUDIO_MAP[q.card.id],
                              })
                            }
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {q.options.map((opt, oIdx) => {
                          const isCorrect = oIdx === q.correctIndex;
                          const isChosen = chosen === oIdx;
                          let cls =
                            'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300';
                          if (answered) {
                            if (isCorrect) {
                              cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                            } else if (isChosen) {
                              cls = 'border-rose-400 bg-rose-50 text-rose-900';
                            } else {
                              cls = 'border-slate-100 bg-slate-50/50 text-slate-400';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              disabled={answered}
                              onClick={() =>
                                setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                              }
                              className={`rounded-xl border px-3 py-2.5 text-left text-xs transition sm:text-sm ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <p className="mt-2.5 text-xs italic text-slate-600">
                          Ví dụ: "{q.card.example}"
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
