export type PracticeMode = "speaking" | "research" | "interview" | "debate" | "explain" | "storytelling" | "daily";
export type Difficulty = "Easy" | "Medium" | "Challenging";

export type Topic = {
  id: string;
  title: string;
  category: string;
  difficulty: Difficulty;
  description: string;
  preparationMinutes: number;
  speakingMinutes: number;
  guidingQuestions: string[];
  current?: boolean;
};

export type TopicDifficulty = "Beginner" | "Intermediate" | "Advanced" | "Expert";
export type TopicStyle = "Analytical" | "Conceptual" | "Practical" | "Controversial" | "Scenario-based" | "Abstract";
export type TopicSourceType = "AI-generated" | "current-affairs-based" | "curated-offline";
export type GeneratedTopic = Topic & {
  question: string;
  subcategory: string;
  topicStyle: TopicStyle;
  guidingQuestions: string[];
  skills: string[];
  followUpQuestion?: string;
  generatedAt: string;
  sourceType: TopicSourceType;
  sourceTitle?: string;
  sourceUrl?: string;
  sourcePublishedAt?: string;
};

export type ScoreSet = Record<string, number>;

export type SessionReport = {
  overall: number;
  communication: ScoreSet;
  research?: ScoreSet;
  modeSpecific?: ScoreSet;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  exercises: string[];
  improvedStructure: string;
  nextTopic: string;
  fillerWords: Record<string, number>;
  repeatedWords: string[];
  longSentences: number;
  transcriptionStatus: "not-configured" | "ready" | "error";
};

export type Session = {
  id: string;
  createdAt: string;
  mode: PracticeMode;
  topic: Topic;
  preparationSeconds: number;
  speakingSeconds: number;
  preparationNotes: string;
  transcript: string;
  report: SessionReport;
  audioBlobId?: string;
  audioBlobIds?: string[];
  modeMetadata?: Record<string, unknown>;
  transcription?: TranscriptionResult;
};

export type TranscriptionSegment = { text: string; start?: number; end?: number };
export type TranscriptionResult = {
  text: string;
  language?: string;
  segments?: TranscriptionSegment[];
  durationMs: number;
  model: string;
  device: "webgpu" | "wasm";
  status: "completed" | "failed";
  error?: string;
};
