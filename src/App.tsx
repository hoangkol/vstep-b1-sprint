import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, MessageCircle, Phone, X } from 'lucide-react';
import { DashboardView } from './components/DashboardView';
import { GrammarCheatView } from './components/GrammarCheatView';
import { ListeningExamView } from './components/ListeningExamView';
import { MockExamRoomView } from './components/MockExamRoomView';
import { ReadingExamView } from './components/ReadingExamView';
import { Sidebar } from './components/Sidebar';
import { SpeakingLabView } from './components/SpeakingLabView';
import { VocabMindmapView } from './components/VocabMindmapView';
import { WritingLabView } from './components/WritingLabView';
import { VOCAB_TOPICS } from './data/vocabTopicsData';
import { useLocalStorage } from './hooks/useLocalStorage';
import type {
  AppTab,
  ExamAttemptSummary,
  MockExamRecord,
  ReadingPassageRecord,
  SavedWriting,
} from './types/vstep';
import {
  detectInAppBrowser,
  isIOSDevice,
  isStandalonePWA,
} from './utils/deviceCompat';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [masteredCardIds, setMasteredCardIds] = useLocalStorage<string[]>(
    'vstep_b1_mastered_vocab',
    []
  );
  const [savedWritings, setSavedWritings] = useLocalStorage<SavedWriting[]>(
    'vstep_b1_saved_writings',
    []
  );
  const [practicedSpeakingCount, setPracticedSpeakingCount] = useLocalStorage<number>(
    'vstep_b1_speaking_count',
    0
  );
  const [examSummary, setExamSummary] = useLocalStorage<ExamAttemptSummary>(
    'vstep_b1_exam_summary',
    {}
  );
  const [completedDays, setCompletedDays] = useLocalStorage<number[]>(
    'vstep_b1_sprint_days',
    []
  );
  const [mockExamHistory, setMockExamHistory] = useLocalStorage<MockExamRecord[]>(
    'vstep_b1_mock_history',
    []
  );
  const [readingProgress, setReadingProgress] = useLocalStorage<
    Record<string, ReadingPassageRecord>
  >('vstep_b1_reading_progress', {});
  const [isMockExamInProgress, setIsMockExamInProgress] = useState(false);

  // PWA Install Prompt & In-App Browser Notice
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [inAppInfo] = useState(() => detectInAppBrowser());
  const [showInAppBanner, setShowInAppBanner] = useState(() => detectInAppBrowser().isInApp);
  const [syncNotice, setSyncNotice] = useState('');

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const totalVocabCount = useMemo(
    () => VOCAB_TOPICS.reduce((acc, t) => acc + t.cards.length, 0),
    []
  );

  const completedReadingPassagesCount = useMemo(
    () => Object.keys(readingProgress).length,
    [readingProgress]
  );

  const latestMockExam = mockExamHistory[0];

  const handleSelectTab = (nextTab: AppTab) => {
    if (
      activeTab === 'mock-exam' &&
      isMockExamInProgress &&
      nextTab !== 'mock-exam' &&
      !window.confirm(
        'Bạn đang trong phòng thi thử 4 kỹ năng. Rời khỏi tab này sẽ làm mất bài thi hiện tại. Bạn có chắc muốn thoát?'
      )
    ) {
      return;
    }
    setActiveTab(nextTab);
  };

  const handleSavePassageProgress = (passageId: string, record: ReadingPassageRecord) => {
    setReadingProgress((prev) => {
      const existing = prev[passageId];
      if (!existing || record.bestCorrect >= existing.bestCorrect) {
        return { ...prev, [passageId]: record };
      }
      return prev;
    });
  };

  const handleToggleMastered = (cardId: string) => {
    setMasteredCardIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const handleSaveWriting = (item: SavedWriting) => {
    setSavedWritings((prev) => [item, ...prev.slice(0, 29)]);
  };

  const handleDeleteWriting = (id: string) => {
    setSavedWritings((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleDay = (day: number) => {
    setCompletedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleInstallPWA = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      masteredCardIds,
      savedWritings,
      practicedSpeakingCount,
      examSummary,
      completedDays,
      mockExamHistory,
      readingProgress,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vstep-b1-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setSyncNotice('Đã tải xuống file sao lưu tiến độ!');
    window.setTimeout(() => setSyncNotice(''), 3000);
  };

  const handleImportBackup = async (file: File) => {
    try {
      const text = await file.text();
      const data = JSON.parse(text) as Record<string, unknown>;
      if (Array.isArray(data.masteredCardIds)) setMasteredCardIds(data.masteredCardIds as string[]);
      if (Array.isArray(data.savedWritings)) setSavedWritings(data.savedWritings as SavedWriting[]);
      if (typeof data.practicedSpeakingCount === 'number') {
        setPracticedSpeakingCount(data.practicedSpeakingCount);
      }
      if (data.examSummary && typeof data.examSummary === 'object') {
        setExamSummary(data.examSummary as ExamAttemptSummary);
      }
      if (Array.isArray(data.completedDays)) setCompletedDays(data.completedDays as number[]);
      if (Array.isArray(data.mockExamHistory)) {
        setMockExamHistory(data.mockExamHistory as MockExamRecord[]);
      }
      if (data.readingProgress && typeof data.readingProgress === 'object') {
        setReadingProgress(data.readingProgress as Record<string, ReadingPassageRecord>);
      }
      setSyncNotice('Đã khôi phục tiến độ học thành công!');
    } catch {
      setSyncNotice('File JSON không hợp lệ, không thể nhập.');
    }
    window.setTimeout(() => setSyncNotice(''), 3500);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900 lg:flex-row">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        masteredVocabCount={masteredCardIds.length}
        totalVocabCount={totalVocabCount}
      />

      <main className="flex min-w-0 flex-1 flex-col justify-between overflow-y-auto pb-20 lg:pb-0">
        <div>
        {showInAppBanner && (
          <div className="flex items-center justify-between gap-3 bg-amber-100 px-4 py-2.5 text-xs text-amber-950">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
              <span>
                Bạn đang mở web trong <strong>{inAppInfo.appName}</strong>. Nghe audio hoạt động bình
                thường, nhưng nếu muốn thu âm Speaking hãy bấm dấu <code>⋯</code> chọn{' '}
                <strong>"Mở bằng Chrome / Safari"</strong> để micro không bị chặn.
              </span>
            </div>
            <button
              onClick={() => setShowInAppBanner(false)}
              className="rounded p-1 hover:bg-amber-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            onNavigate={handleSelectTab}
            masteredVocabCount={masteredCardIds.length}
            totalVocabCount={totalVocabCount}
            savedWritingsCount={savedWritings.length}
            practicedSpeakingCount={practicedSpeakingCount}
            examSummary={examSummary}
            completedReadingPassagesCount={completedReadingPassagesCount}
            latestMockExam={latestMockExam}
            completedDays={completedDays}
            onToggleDay={handleToggleDay}
            canInstallPWA={Boolean(installPrompt)}
            onInstallPWA={handleInstallPWA}
            isIOS={isIOSDevice()}
            isStandalone={isStandalonePWA()}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            syncNotice={syncNotice}
          />
        )}

        {activeTab === 'mock-exam' && (
          <MockExamRoomView
            examHistory={mockExamHistory}
            onExamActiveChange={setIsMockExamInProgress}
            onSaveRecord={(record) => {
              setMockExamHistory((prev) => [record, ...prev.slice(0, 19)]);
              setExamSummary((prev) => ({
                ...prev,
                listeningBestScore: Math.max(prev.listeningBestScore ?? 0, record.listeningScore),
                listeningCorrectCount: Math.max(
                  prev.listeningCorrectCount ?? 0,
                  record.listeningCorrect
                ),
                readingBestScore: Math.max(prev.readingBestScore ?? 0, record.readingScore),
                readingCorrectCount: Math.max(
                  prev.readingCorrectCount ?? 0,
                  record.readingCorrect
                ),
              }));
            }}
          />
        )}

        {activeTab === 'vocab' && (
          <VocabMindmapView
            masteredCardIds={masteredCardIds}
            onToggleMastered={handleToggleMastered}
          />
        )}

        {activeTab === 'writing' && (
          <WritingLabView
            savedWritings={savedWritings}
            onSaveWriting={handleSaveWriting}
            onDeleteWriting={handleDeleteWriting}
          />
        )}

        {activeTab === 'speaking' && (
          <SpeakingLabView
            onRecordPractice={() => setPracticedSpeakingCount((prev) => prev + 1)}
          />
        )}

        {activeTab === 'reading' && (
          <ReadingExamView
            readingProgress={readingProgress}
            onSavePassageProgress={handleSavePassageProgress}
            onFinishExam={(score, correctCount) =>
              setExamSummary((prev) => ({
                ...prev,
                readingBestScore: Math.max(prev.readingBestScore ?? 0, score),
                readingCorrectCount: Math.max(prev.readingCorrectCount ?? 0, correctCount),
              }))
            }
          />
        )}

        {activeTab === 'listening' && (
          <ListeningExamView
            onFinishExam={(score, correctCount) =>
              setExamSummary((prev) => ({
                ...prev,
                listeningBestScore: Math.max(prev.listeningBestScore ?? 0, score),
                listeningCorrectCount: Math.max(prev.listeningCorrectCount ?? 0, correctCount),
              }))
            }
          />
        )}

        {activeTab === 'grammar' && <GrammarCheatView />}
        </div>

        {/* Global Contact & Copyright Footer */}
        <footer className="mt-8 border-t border-slate-200 bg-white px-4 py-4 text-xs text-slate-600 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2.5 sm:flex-row">
            <div className="flex items-center gap-2.5 text-center sm:text-left">
              <img
                src="./icon-192.png"
                alt="VSTEP B1 Icon"
                className="hidden h-6 w-6 rounded-md object-cover sm:block"
              />
              <span className="font-semibold text-slate-800">
                Copyright © 2026 Nguyễn Lê Hoàng · 0911119512
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href="tel:0911119512"
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                <Phone className="h-3.5 w-3.5" />
                Gọi 0911119512
              </a>
              <a
                href="https://zalo.me/0911119512"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-1.5 font-semibold text-sky-700 transition hover:bg-sky-100"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Liên hệ Zalo
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
