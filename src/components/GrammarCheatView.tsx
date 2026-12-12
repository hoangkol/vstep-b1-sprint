import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  HelpCircle,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  ANTI_FAIL_CHECKLIST,
  CORE_TENSES,
  GRAMMAR_QUICK_QUIZ,
  LINKING_WORD_GROUPS,
  PARAPHRASE_UPGRADES,
} from '../data/grammarCheatData';

export const GrammarCheatView: React.FC = () => {
  const [copiedPhrase, setCopiedPhrase] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedPhrase(text);
    window.setTimeout(() => setCopiedPhrase(null), 1500);
  };

  const q = searchTerm.trim().toLowerCase();

  const filteredTenses = useMemo(() => {
    if (!q) return CORE_TENSES;
    return CORE_TENSES.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.formula.toLowerCase().includes(q) ||
        t.whenToUse.toLowerCase().includes(q) ||
        t.example.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredLinkingGroups = useMemo(() => {
    if (!q) return LINKING_WORD_GROUPS;
    return LINKING_WORD_GROUPS.map((g) => ({
      ...g,
      phrases: g.phrases.filter(
        (p) => p.en.toLowerCase().includes(q) || p.vi.toLowerCase().includes(q)
      ),
    })).filter((g) => g.purpose.toLowerCase().includes(q) || g.phrases.length > 0);
  }, [q]);

  const filteredParaphrases = useMemo(() => {
    if (!q) return PARAPHRASE_UPGRADES;
    return PARAPHRASE_UPGRADES.filter(
      (row) =>
        row.basic.toLowerCase().includes(q) ||
        row.meaningVi.toLowerCase().includes(q) ||
        row.upgrades.some((u) => u.toLowerCase().includes(q)) ||
        row.example.toLowerCase().includes(q)
    );
  }, [q]);

  const quizStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const item of GRAMMAR_QUICK_QUIZ) {
      const chosen = quizAnswers[item.id];
      if (chosen !== undefined) {
        answered += 1;
        if (chosen === item.correctIndex) correct += 1;
      }
    }
    return { answered, correct };
  }, [quizAnswers]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs md:flex-row md:items-center">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Phao Ngữ Pháp Cấp Tốc &amp; Từ Nối Ăn Điểm B1
            </h1>
            <p className="text-xs text-slate-600 sm:text-sm">
              Ôn nhanh trước giờ thi: 6 thì dùng nhiều nhất, từ nối chuyển ý, bảng nâng cấp từ
              tránh lặp, checklist chống điểm liệt và Mini Quiz kiểm tra ngay.
            </p>
          </div>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm thì, từ nối, paraphrase..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm outline-none focus:border-blue-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Checklist chống điểm liệt */}
      <section className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2 text-rose-900">
          <ShieldAlert className="h-5 w-5 text-rose-600" />
          <h2 className="text-base font-extrabold sm:text-lg">
            Checklist Bắt Buộc Để Không Mất Điểm Oan
          </h2>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {ANTI_FAIL_CHECKLIST.map((item) => (
            <div
              key={item}
              className="rounded-xl border border-rose-200/70 bg-white p-3 text-xs leading-relaxed text-slate-700"
            >
              • {item}
            </div>
          ))}
        </div>
      </section>

      {/* 6 Thì cốt lõi */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="mb-4 text-lg font-extrabold text-slate-900">
          6 Cấu trúc thì &amp; mẫu câu cốt lõi cho B1 VSTEP
        </h2>
        {filteredTenses.length === 0 ? (
          <p className="text-xs text-slate-500">Không có cấu trúc thì phù hợp từ khóa "{searchTerm}".</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredTenses.map((t) => (
              <div key={t.name} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <h3 className="text-sm font-bold text-blue-900">{t.name}</h3>
                <div className="mt-1.5 rounded-lg bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-indigo-700 ring-1 ring-slate-200">
                  {t.formula}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{t.whenToUse}</p>
                <p className="mt-2 text-xs font-medium italic text-slate-800">VD: {t.example}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Từ nối Linking Words */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="mb-1 text-lg font-extrabold text-slate-900">
          Từ nối mạch lạc (Organization — Writing &amp; Speaking)
        </h2>
        <p className="mb-4 text-xs text-slate-500">Bấm vào cụm từ bất kỳ để sao chép nhanh.</p>
        {filteredLinkingGroups.length === 0 ? (
          <p className="text-xs text-slate-500">Không có từ nối phù hợp từ khóa "{searchTerm}".</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredLinkingGroups.map((group) => (
              <div key={group.purpose} className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-3 text-sm font-bold text-slate-900">{group.purpose}</h3>
                <div className="space-y-2">
                  {group.phrases.map((p) => (
                    <button
                      key={p.en}
                      onClick={() => handleCopy(p.en)}
                      className="flex w-full items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-left transition hover:bg-blue-50"
                    >
                      <div>
                        <div className="text-xs font-bold text-blue-800 sm:text-sm">{p.en}</div>
                        <div className="text-[11px] text-slate-500">{p.vi}</div>
                      </div>
                      {copiedPhrase === p.en ? (
                        <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bảng nâng cấp từ tránh lặp */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="mb-4 text-lg font-extrabold text-slate-900">
          Bảng Paraphrase &amp; Nâng cấp từ vựng tránh lặp từ
        </h2>
        {filteredParaphrases.length === 0 ? (
          <p className="text-xs text-slate-500">Không có cặp paraphrase phù hợp từ khóa "{searchTerm}".</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <th className="p-3 font-bold">Từ cơ bản hay lặp</th>
                  <th className="p-3 font-bold">Từ thay thế ghi điểm B1–B2</th>
                  <th className="p-3 font-bold">Nghĩa &amp; Ví dụ áp dụng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredParaphrases.map((row) => (
                  <tr key={row.basic} className="hover:bg-slate-50/70">
                    <td className="p-3 font-semibold text-rose-700">{row.basic}</td>
                    <td className="p-3">
                      <div className="flex flex-wrap gap-1.5">
                        {row.upgrades.map((u) => (
                          <span
                            key={u}
                            className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200"
                          >
                            {u}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-3 text-xs text-slate-600">
                      <div className="font-semibold text-slate-800">{row.meaningVi}</div>
                      <div className="mt-0.5 italic">"{row.example}"</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Mini Quiz Ngữ pháp & Từ nối */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-600" />
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Mini Quiz Ngữ pháp &amp; Từ nối ({GRAMMAR_QUICK_QUIZ.length} câu)
              </h2>
              <p className="text-xs text-slate-500">
                Kiểm tra nhanh lỗi sai kinh điển: Despite/Although, Due to/Because, Thì &amp; Câu điều kiện.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs font-bold text-slate-800">
              Đã làm: {quizStats.answered}/{GRAMMAR_QUICK_QUIZ.length} · Đúng:{' '}
              <span className="text-emerald-700">{quizStats.correct}</span>
            </span>
            <button
              onClick={() => setQuizAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Làm lại Quiz
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {GRAMMAR_QUICK_QUIZ.map((item) => {
            const chosen = quizAnswers[item.id];
            const answered = chosen !== undefined;
            const isOk = chosen === item.correctIndex;

            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"
              >
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="text-xs font-bold text-slate-900 sm:text-sm">
                    Câu {item.id}: {item.question}
                  </h3>
                  {answered && (
                    <span className="shrink-0">
                      {isOk ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-600" />
                      )}
                    </span>
                  )}
                </div>

                <div className="grid gap-1.5 sm:grid-cols-2">
                  {item.options.map((opt, idx) => {
                    const letter = ['A', 'B', 'C', 'D'][idx];
                    let cls =
                      'border-slate-200 bg-white text-slate-700 hover:border-blue-300';
                    if (answered) {
                      if (idx === item.correctIndex) {
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                      } else if (chosen === idx) {
                        cls = 'border-rose-400 bg-rose-50 text-rose-900';
                      } else {
                        cls = 'border-slate-100 bg-white/60 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={`${item.id}-${idx}`}
                        disabled={answered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [item.id]: idx }))
                        }
                        className={`rounded-lg border px-3 py-2 text-left text-xs transition ${cls}`}
                      >
                        <strong className="mr-1">{letter}.</strong>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div className="mt-2.5 rounded-lg bg-blue-50 p-2.5 text-xs text-slate-700">
                    <strong className="text-blue-900">Giải thích: </strong>
                    {item.explanationVi}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
