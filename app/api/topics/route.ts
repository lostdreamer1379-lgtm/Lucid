import { NextResponse } from "next/server";
import { topicCategories, topicDifficulties, topicStyles, type TopicGenerationRequest } from "@/lib/topic-engine";

export async function POST(request: Request) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "GROQ_API_KEY is not configured." }, { status: 503 });
  const body = await request.json().catch(() => null) as { request?: TopicGenerationRequest; context?: unknown } | null;
  const input = body?.request;
  if (!input || !topicCategories.includes(input.category as typeof topicCategories[number]) || !topicDifficulties.includes(input.difficulty) || !topicStyles.includes(input.style)) return NextResponse.json({ error: "Invalid topic generation request." }, { status: 400 });
  const count = Math.max(1, Math.min(10, Number(input.count) || 1));
  const prompt = `Generate exactly ${count} distinct communication practice topics as valid JSON. Each object must contain id, title, question, description, category, subcategory, difficulty, topicStyle, preparationMinutes, speakingMinutes, guidingQuestions (3-5 strings), skills (2-4 strings), optional followUpQuestion, generatedAt, sourceType. Use sourceType AI-generated. Difficulty: ${input.difficulty}. Style: ${input.style}. Category: ${input.mixedCategories ? "mixed across categories" : input.category}. Subcategory: ${input.subcategory || "any relevant subcategory"}. Preparation: ${input.preparationMinutes} minutes. Speaking: ${input.speakingMinutes} minutes. Require independent reasoning, examples, dilemmas or trade-offs, and avoid assuming an ideological position. Do not repeat these recent titles: ${JSON.stringify((body?.context as { completedTitles?: string[] })?.completedTitles || [])}. Return only a JSON array.`;
  try {
    const groq = await fetch("https://api.groq.com/openai/v1/chat/completions", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile", temperature: 0.8, response_format: { type: "json_object" }, messages: [{ role: "system", content: "You generate high-quality, neutral communication practice topics." }, { role: "user", content: prompt }] }) });
    if (groq.status === 429) return NextResponse.json({ error: "Rate limit" }, { status: 429 });
    if (!groq.ok) return NextResponse.json({ error: "Groq request failed." }, { status: 502 });
    const data = await groq.json(); const content = data.choices?.[0]?.message?.content; const parsed = JSON.parse(content); const topics = Array.isArray(parsed) ? parsed : parsed.topics; if (!Array.isArray(topics)) return NextResponse.json({ error: "Invalid JSON shape." }, { status: 502 }); return NextResponse.json({ topics });
  } catch { return NextResponse.json({ error: "Unable to reach Groq." }, { status: 502 }); }
}
