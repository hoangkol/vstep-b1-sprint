import React, { useState } from 'react';
import {
  BookOpen,
  Brain,
  ClipboardCheck,
  FileText,
  Headphones,
  LayoutDashboard,
  LayoutGrid,
  Menu,
  Mic,
  Phone,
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
    id: 'mock-exam',
    label: 'Phòng Thi Thử 4 Kỹ Năng',
    sublabel: 'Nghe · Đọc · Viết · Nói liên hoàn',
    icon: ClipboardCheck,
    badge: 'FULL',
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
    label: 'Luyện Reading',
    sublabel: '3 Bộ đề · 12 Topics (Dễ→Khó)',
    icon: BookOpen,
    badge: '12',
  },
  {
    id: 'listening',
    label: 'Luyện Listening',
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

const MOBILE_BOTTOM_ITEMS: {
  id: AppTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'reading', label: 'Đọc', icon: BookOpen },
  { id: 'listening', label: 'Nghe', icon: Headphones },
  { id: 'mock-exam', label: 'Thi thử', icon: ClipboardCheck },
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
        <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-4">
          <img
            src="./icon-192.png"
            alt="VSTEP B1 Sprint Logo"
            className="h-11 w-11 shrink-0 rounded-xl object-cover shadow-lg shadow-blue-600/30 ring-1 ring-white/15"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-base font-bold tracking-tight text-white">VSTEP B1</span>
              <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-300">
                Sprint
              </span>
            </div>
            <p className="truncate text-[11px] text-slate-400">Nguyễn Lê Hoàng · 0911119512</p>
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
                            : item.id === 'mock-exam'
                              ? 'bg-amber-500 text-slate-950'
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

        <div className="mt-3 border-t border-slate-800/80 pt-3 text-center text-[11px] leading-relaxed text-slate-400">
          <div className="font-medium text-slate-300">Copyright © 2026 Nguyễn Lê Hoàng</div>
          <a
            href="tel:0911119512"
            className="mt-0.5 inline-flex items-center gap-1 font-mono font-semibold text-amber-300 transition hover:text-amber-200"
          >
            <Phone className="h-3 w-3" />
            0911119512
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 shrink-0 lg:block">{navContent}</aside>

      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-slate-900 px-4 py-2.5 text-white lg:hidden">
        <div className="flex items-center gap-2.5">
          <img
            src="./icon-192.png"
            alt="VSTEP B1 Sprint"
            className="h-9 w-9 rounded-lg object-cover ring-1 ring-white/15"
          />
          <div>
            <div className="flex items-center">
              <span className="text-sm font-bold">VSTEP B1 Sprint</span>
              <span className="ml-2 rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
                2025–2026
              </span>
            </div>
            <div className="text-[10px] text-slate-400">Nguyễn Lê Hoàng · 0911119512</div>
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
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 max-w-[85vw] overflow-y-auto shadow-2xl">{navContent}</div>
          <div
            className="flex-1 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed right-0 bottom-0 left-0 z-30 flex border-t border-slate-200 bg-white/95 px-1 pt-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md lg:hidden">
        {MOBILE_BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-bold transition ${
                isActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
        <button
          onClick={() => setMobileOpen(true)}
          className={`flex flex-1 flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-bold transition ${
            ['vocab', 'writing', 'speaking', 'grammar'].includes(activeTab)
              ? 'text-blue-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <LayoutGrid className="h-5 w-5" />
          <span>Thêm</span>
        </button>
      </nav>
    </>
  );
};
