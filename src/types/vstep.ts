export type AppTab =
  | 'dashboard'
  | 'mock-exam'
  | 'vocab'
  | 'writing'
  | 'speaking'
  | 'reading'
  | 'listening'
  | 'grammar';

export interface MockExamRecord {
  id: string;
  date: string;
  candidateName: string;
  mode: 'strict' | 'flexible';
  listeningScore: number;
  listeningCorrect: number;
  readingScore: number;
  readingCorrect: number;
  writingScore: number;
  speakingScore: number;
  averageScore: number;
  levelLabel: string;
}

export type VocabCategory = 'classic' | 'update2026';

export interface VocabCard {
  id: string;
  phrase: string;
  ipa?: string;
  pos?: string;
  meaning: string;
  example: string;
  branch: string;
}

export interface MindmapBranch {
  label: string;
  tone: 'pro' | 'con' | 'solution' | 'neutral';
  items: { en: string; vi: string }[];
}

export interface VocabTopic {
  id: string;
  title: string;
  viTitle: string;
  category: VocabCategory;
  badge?: string;
  summary: string;
  branches: MindmapBranch[];
  cards: VocabCard[];
}

export type WritingTaskType = 'task1' | 'task2';

export interface WritingTemplate {
  id: string;
  taskType: WritingTaskType;
  name: string;
  whenToUse: string;
  structure: string;
  tips: string[];
}

export interface WritingPrompt {
  id: string;
  taskType: WritingTaskType;
  categoryLabel: string;
  isUpdate2026?: boolean;
  title: string;
  promptText: string;
  requirementsVi: string[];
  outlineVi: string[];
  usefulVocab: { en: string; vi: string }[];
  sampleAnswer: string;
  templateId: string;
}

export interface SavedWriting {
  id: string;
  promptId: string;
  promptTitle: string;
  taskType: WritingTaskType;
  content: string;
  wordCount: number;
  updatedAt: string;
}

export interface SpeakingPart1Set {
  id: string;
  title: string;
  isUpdate2026?: boolean;
  topics: {
    topicName: string;
    questions: {
      question: string;
      keywords: string[];
      sample: string;
    }[];
  }[];
}

export interface SpeakingPart2Item {
  id: string;
  title: string;
  isUpdate2026?: boolean;
  situation: string;
  options: [string, string, string];
  recommendedOptionIndex: number;
  prosChosen: string[];
  consOthers: string[];
  sampleAnswer: string;
}

export interface SpeakingPart3Item {
  id: string;
  title: string;
  isUpdate2026?: boolean;
  statement: string;
  mindmapNodes: [string, string, string];
  ownIdeaSuggestion: string;
  followUpQuestions: {
    question: string;
    sample: string;
  }[];
  sampleAnswer: string;
}

export type ReadingQuestionType =
  | 'Main Idea'
  | 'Detail'
  | 'Word in Context'
  | 'Reference'
  | 'Inference';

export interface ReadingQuestion {
  id: number;
  type: ReadingQuestionType;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationVi: string;
}

export interface ReadingPassage {
  id: string;
  partNumber: 1 | 2 | 3 | 4;
  levelTag: string;
  title: string;
  isUpdate2026?: boolean;
  difficulty?: 'easy' | 'medium' | 'hard';
  topicTag?: string;
  glossary?: { word: string; vi: string }[];
  paragraphs: string[];
  highlightWords?: string[];
  questions: ReadingQuestion[];
}

export interface ReadingExamSet {
  id: string;
  title: string;
  subtitle: string;
  difficultyLabel: string;
  difficulty: 'easy' | 'medium' | 'hard';
  isUpdate2026?: boolean;
  passages: ReadingPassage[];
}

export interface ReadingPassageRecord {
  bestCorrect: number;
  total: number;
  bestScore: number;
  updatedAt: string;
}

export interface ListeningLine {
  speaker: 'Narrator' | 'Man' | 'Woman' | 'Speaker A' | 'Speaker B' | 'Lecturer';
  text: string;
}

export interface ListeningQuestion {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationVi: string;
}

export interface ListeningTrack {
  id: string;
  partNumber: 1 | 2 | 3;
  title: string;
  isUpdate2026?: boolean;
  contextVi: string;
  lines: ListeningLine[];
  questions: ListeningQuestion[];
}

export interface ExamAttemptSummary {
  readingBestScore?: number;
  readingCorrectCount?: number;
  listeningBestScore?: number;
  listeningCorrectCount?: number;
}
