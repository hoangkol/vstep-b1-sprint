import { useMemo, useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { GrammarCheatView } from './components/GrammarCheatView';
import { ListeningExamView } from './components/ListeningExamView';
import { ReadingExamView } from './components/ReadingExamView';
import { Sidebar } from './components/Sidebar';
import { SpeakingLabView } from './components/SpeakingLabView';
import { VocabMindmapView } from './components/VocabMindmapView';
import { WritingLabView } from './components/WritingLabView';
import { VOCAB_TOPICS } from './data/vocabTopicsData';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { AppTab, ExamAttemptSummary, SavedWriting } from './types/vstep';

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

  const totalVocabCount = useMemo(
    () => VOCAB_TOPICS.reduce((acc, t) => acc + t.cards.length, 0),
    []
  );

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

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 lg:flex-row">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        masteredVocabCount={masteredCardIds.length}
        totalVocabCount={totalVocabCount}
      />

      <main className="min-w-0 flex-1 overflow-y-auto">
        {activeTab === 'dashboard' && (
          <DashboardView
            onNavigate={setActiveTab}
            masteredVocabCount={masteredCardIds.length}
            totalVocabCount={totalVocabCount}
            savedWritingsCount={savedWritings.length}
            practicedSpeakingCount={practicedSpeakingCount}
            examSummary={examSummary}
            completedDays={completedDays}
            onToggleDay={handleToggleDay}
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
      </main>
    </div>
  );
}

export default App;
