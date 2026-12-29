import { NextResponse } from "next/server";
import type { InterviewStyle, InterviewTurn } from "@/lib/interview-engine";

export async function POST(request: Request) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "GROQ_API_KEY is not configured." }, { status: 503 });
  const body = await request.json().catch(() => null) as { role?: string; style?: InterviewStyle; transcript?: string; turn?: number; history?: InterviewTurn[] } | null;
  if (!body?.transcript || !["Structured", "Conversational", "Pressure"].includes(body.style || "")) return NextResponse.json({ error: "Invalid interview turn." }, { status: 400 });
  const styleInstruction = body.style === "Pressure" ? "Create productive tension. Challenge assumptions, ask for evidence, expose trade-offs, or introduce a realistic constraint. The question may be a non-sequitur pressure test rather than a direct follow-up." : body.style === "Structured" ? "Ask a regular, clearly structured interview question that advances through context, action, evidence, trade-off, and reflection." : "Sound like a curious human interviewer. Use the transcript to decide whether to probe deeper, clarify, or explore an implication; keep it conversational.";
  const prompt = `Generate exactly one next interview question for a ${body.role || "professional"} interview. Interview style: ${body.style}. ${styleInstruction} This is turn ${body.turn || 1}. The candidate's latest transcript is below. Use only this text and the short question history; never request or infer audio. Avoid repeating a question. Return only the question, with no prefix or explanation.\nLATEST TRANSCRIPT:\n${body.transcript}\nQUESTION HISTORY:\n${JSON.stringify(body.history || [])}`;
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile", temperature: body.style === "Pressure" ? 0.85 : 0.65, max_tokens: 120, messages: [{ role: "system", content: "You are an expert interview simulator. Be challenging but respectful; never diagnose or insult the candidate." }, { role: "user", content: prompt }] }) });
    if (!response.ok) return NextResponse.json({ error: "Groq request failed." }, { status: response.status === 429 ? 429 : 502 });
    const data = await response.json(); const question = data.choices?.[0]?.message?.content?.trim(); if (!question) return NextResponse.json({ error: "Groq returned no question." }, { status: 502 }); return NextResponse.json({ question });
  } catch { return NextResponse.json({ error: "Unable to reach Groq." }, { status: 502 }); }
}
