import React, { useState } from 'react';
import {
  BookOpen,
  Brain,
  FileText,
  GraduationCap,
  Headphones,
  LayoutDashboard,
  Menu,
  Mic,
  Sparkles,
  X,
} from 'lucide-react';
import type { AppTab } from '../types/vstep';

interface SidebarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  masteredVocabCount: number;
  totalVocabCount: number;
}

const NAV_ITEMS: {
  id: AppTab;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}[] = [
  {
    id: 'dashboard',
    label: 'Tổng quan & Lộ trình',
    sublabel: 'Update 2025–2026 · Tính điểm',
    icon: LayoutDashboard,
  },
  {
    id: 'vocab',
    label: 'Từ vựng & Mindmap',
    sublabel: '14 Topics + 5 Update mới',
    icon: Brain,
    badge: '19',
  },
  {
    id: 'writing',
    label: 'Phòng luyện Writing',
    sublabel: 'Thư 120 từ & Luận 250 từ',
    icon: FileText,
  },
  {
    id: 'speaking',
    label: 'Phòng luyện Speaking',
    sublabel: 'Part 1–2–3 · Ghi âm mic',
    icon: Mic,
  },
  {
    id: 'reading',
    label: 'Thi thử Reading',
    sublabel: '4 Passages · 40 câu (60p)',
    icon: BookOpen,
  },
  {
    id: 'listening',
    label: 'Thi thử Listening',
    sublabel: '3 Parts · 35 câu (40p)',
    icon: Headphones,
  },
  {
    id: 'grammar',
    label: 'Phao Ngữ pháp & Mẫu câu',
    sublabel: '6 thì · Từ nối · Paraphrase',
    icon: Sparkles,
  },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  masteredVocabCount,
  totalVocabCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id: AppTab) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-slate-900 text-slate-100">
      <div>
        <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-bold tracking-tight text-white">VSTEP B1</span>
              <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-300">
                Sprint
              </span>
            </div>
            <p className="text-xs text-slate-400">Ôn cấp tốc 4 kỹ năng</p>
          </div>
        </div>

        <nav className="space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold">{item.label}</span>
                    {item.badge && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className={`truncate text-[11px] ${
                      isActive ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    {item.sublabel}
                  </p>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-slate-800 p-4">
        <div className="rounded-xl bg-slate-800/70 p-3.5">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300">Từ vựng đã thuộc</span>
            <span className="font-mono font-bold text-emerald-400">
              {masteredVocabCount}/{totalVocabCount}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{
                width: `${totalVocabCount > 0 ? Math.round((masteredVocabCount / totalVocabCount) * 100) : 0}%`,
              }}
            />
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
            Mục tiêu đậu B1: Trung bình 4 kỹ năng đạt <strong className="text-white">≥ 4.0 / 10</strong>.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 shrink-0 lg:block">{navContent}</aside>

      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-slate-900 px-4 py-3 text-white lg:hidden">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <span className="text-sm font-bold">VSTEP B1 Sprint</span>
            <span className="ml-2 rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
              2025–2026
            </span>
          </div>
        </div>
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Mở menu điều hướng"
          className="rounded-lg p-2 text-slate-200 hover:bg-slate-800"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="w-72 max-w-[85vw] shadow-2xl">{navContent}</div>
          <div
            className="flex-1 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}
    </>
  );
};
