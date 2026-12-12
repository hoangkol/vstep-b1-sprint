import React, { useState } from 'react';
import { Check, Copy, ShieldAlert, Sparkles } from 'lucide-react';
import {
  ANTI_FAIL_CHECKLIST,
  CORE_TENSES,
  LINKING_WORD_GROUPS,
  PARAPHRASE_UPGRADES,
} from '../data/grammarCheatData';

export const GrammarCheatView: React.FC = () => {
  const [copiedPhrase, setCopiedPhrase] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedPhrase(text);
    window.setTimeout(() => setCopiedPhrase(null), 1500);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Phao Ngữ Pháp Cấp Tốc &amp; Từ Nối Ăn Điểm B1
            </h1>
            <p className="text-xs text-slate-600 sm:text-sm">
              Ôn nhanh trước giờ thi: 6 thì dùng nhiều nhất, từ nối chuyển ý, bảng nâng cấp từ
              tránh lặp và checklist chống điểm liệt.
            </p>
          </div>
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
        <div className="grid gap-4 md:grid-cols-2">
          {CORE_TENSES.map((t) => (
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
      </section>

      {/* Từ nối Linking Words */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="mb-1 text-lg font-extrabold text-slate-900">
          Từ nối mạch lạc (Organization — Writing &amp; Speaking)
        </h2>
        <p className="mb-4 text-xs text-slate-500">Bấm vào cụm từ bất kỳ để sao chép nhanh.</p>
        <div className="grid gap-4 md:grid-cols-2">
          {LINKING_WORD_GROUPS.map((group) => (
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
      </section>

      {/* Bảng nâng cấp từ tránh lặp */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="mb-4 text-lg font-extrabold text-slate-900">
          Bảng Paraphrase &amp; Nâng cấp từ vựng tránh lặp từ
        </h2>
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
              {PARAPHRASE_UPGRADES.map((row) => (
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
      </section>
    </div>
  );
};
