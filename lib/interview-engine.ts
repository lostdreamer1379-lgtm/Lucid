import type { Phase2Challenge } from "./phase2";

export type InterviewStyle = "Structured" | "Conversational" | "Pressure";
export type InterviewTurn = { question: string; answer: string };

export async function generateInterviewQuestion(input: { role: string; style: InterviewStyle; transcript: string; turn: number; history: InterviewTurn[] }, signal?: AbortSignal): Promise<{ question: string; source: "groq" | "fallback"; note?: string }> {
  const response = await fetch("/api/interview", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input), signal });
  if (!response.ok) return { question: fallbackInterviewQuestion(input.style, input.turn, input.transcript), source: "fallback", note: "Groq was unavailable, so a local follow-up was used." };
  const payload = await response.json() as { question?: string };
  return typeof payload.question === "string" && payload.question.trim() ? { question: payload.question.trim(), source: "groq" } : { question: fallbackInterviewQuestion(input.style, input.turn, input.transcript), source: "fallback" };
}

export function interviewTopic(base: Phase2Challenge, question: string, index: number): Phase2Challenge { return { ...base, id: `${base.id}-adaptive-${index}`, title: question, description: "Answer using a specific example, explain your reasoning, and respond to the interviewer directly." }; }
function fallbackInterviewQuestion(style: InterviewStyle, turn: number, transcript: string) { const lower = transcript.toLowerCase(); if (style === "Pressure") return turn % 2 ? "That sounds reasonable, but what evidence proves it worked—and what would you say to someone who disagrees?" : "You had limited time and resources. Why was your choice the right one, and what did it cost?"; if (style === "Structured") return turn % 2 ? "What was your specific action, and what measurable result followed?" : "What trade-off did you consider, and what would you do differently now?"; return lower.includes("team") ? "How did the people around you respond, and what did you learn from that interaction?" : "Can you take me one level deeper into that example?"; }
