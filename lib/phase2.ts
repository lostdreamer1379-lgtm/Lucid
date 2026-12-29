import type { Difficulty, PracticeMode, Topic } from "./types";

export type Phase2Challenge = Topic & { mode: Exclude<PracticeMode, "speaking" | "research">; audience?: string; instructions: string; skill: string };
const challenge = (id: string, mode: Phase2Challenge["mode"], category: string, title: string, instructions: string, skill: string, difficulty: Difficulty = "Medium", preparationMinutes = 2, speakingMinutes = 2, audience?: string): Phase2Challenge => ({ id, mode, category, title, description: instructions, difficulty, preparationMinutes, speakingMinutes, guidingQuestions: [], instructions, skill, audience });

export const phase2Challenges: Phase2Challenge[] = [
  challenge("interview-intro", "interview", "HR Interview", "Tell me about yourself.", "Answer directly, connect your experience to the role, and finish with what you want to contribute.", "Directness and professional structure", "Easy", 1, 2),
  challenge("interview-technical", "interview", "Technical Interview", "Explain a technical concept you understand deeply.", "Start simple, define the concept, give an example, and acknowledge one trade-off.", "Conceptual explanation", "Challenging", 2, 3),
  challenge("interview-star", "interview", "Behavioural Interview", "Tell me about a time you handled failure.", "Use Situation, Task, Action and Result. Focus on your actions and what changed.", "STAR structure", "Medium", 1, 2),
  challenge("debate-ai", "debate", "AI Ethics", "Should AI-generated content be regulated?", "Choose a side, make two arguments, address the strongest counterargument, and close with a principle.", "Argumentation and rebuttal", "Challenging", 3, 3),
  challenge("debate-privacy", "debate", "Privacy", "Should technology companies prioritise privacy over personalisation?", "Defend your position without relying on ideological agreement. Use a concrete trade-off.", "Perspective-taking", "Medium", 2, 2),
  challenge("explain-llm-child", "explain", "Technology", "Explain how an LLM works to a 10-year-old.", "Use a familiar analogy, avoid jargon, and check that each idea leads naturally to the next.", "Audience suitability", "Medium", 2, 2, "A 10-year-old"),
  challenge("explain-api", "explain", "Technology", "Explain APIs to a complete beginner.", "Define the problem an API solves before describing how it works. Include one everyday analogy.", "Simplicity and completeness", "Easy", 1, 2, "A complete beginner"),
  challenge("story-personal", "storytelling", "Personal Story", "Tell a story about a decision that changed your direction.", "Open with a moment, add specific details, show the turning point, and end with meaning.", "Narrative structure", "Medium", 2, 3),
  challenge("story-three-words", "storytelling", "Three-word Challenge", "Tell a coherent story using: window, deadline, river.", "Use all three words naturally. Give the story a beginning, turning point and ending.", "Coherence and specificity", "Challenging", 2, 2),
  challenge("daily-spontaneous", "daily", "Daily Challenge", "You can remove one everyday inconvenience for everyone. What do you choose?", "Take a clear position, support it with an example, and acknowledge one unintended cost.", "Spontaneous thinking", "Easy", 1, 2),
];
export const phase2Modes = [
  { mode: "interview" as const, label: "Interview Simulator", description: "Practice clear, specific answers under professional pressure." },
  { mode: "debate" as const, label: "Debate Arena", description: "Build arguments, handle counterpoints and defend a position." },
  { mode: "explain" as const, label: "Explain Anything", description: "Make complex ideas understandable for a real audience." },
  { mode: "storytelling" as const, label: "Storytelling Studio", description: "Shape experiences into engaging, coherent narratives." },
  { mode: "daily" as const, label: "Daily Challenge", description: "A small communication challenge to keep practice consistent." },
];
export function randomChallenge(mode?: Phase2Challenge["mode"]) { const pool = mode ? phase2Challenges.filter(c => c.mode === mode) : phase2Challenges; return pool[Math.floor(Math.random() * pool.length)] || phase2Challenges[0]; }
export function localInterviewFollowUp(answer: string, index: number, role: string) { const lower = answer.toLowerCase(); const prompt = lower.includes("team") || lower.includes("collaborat") ? "What was your specific contribution, and how did you know the team was aligned?" : lower.includes("problem") || lower.includes("challenge") ? "What trade-off did you make, and what would you change if you faced the same situation again?" : index % 2 === 0 ? "Can you give me a concrete example that demonstrates that approach?" : "How would you apply that thinking in your next role?"; return `${prompt} (Follow-up for a ${role || "the role"} interview.)`; }
