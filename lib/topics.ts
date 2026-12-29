import type { Topic } from "./types";

const raw: Array<[string, string, string, "Easy" | "Medium" | "Challenging", string[]]> = [
  ["Artificial Intelligence", "Technology", "Is artificial intelligence making software engineers more productive or more replaceable?", "Challenging", ["What changes in the daily work?", "Who benefits and who bears the risk?", "What would responsible adoption look like?"]],
  ["Cybersecurity", "Technology", "Should cybersecurity ever override individual privacy?", "Challenging", ["What is the threat model?", "Who should decide the trade-off?", "Can safeguards reduce the cost?"]],
  ["User behaviour", "Product & Design", "Should products optimise for user engagement or user well-being?", "Challenging", ["How should success be measured?", "Where do incentives conflict?", "Give one design principle."]],
  ["Interface design", "Product & Design", "When does simplifying a product become harmful oversimplification?", "Medium", ["What gets hidden?", "Who is excluded?", "Use a concrete interface example."]],
  ["Placement interviews", "Career", "What makes an answer memorable in a placement interview without sounding rehearsed?", "Medium", ["What is the interviewer really evaluating?", "How do examples create credibility?", "What should be avoided?"]],
  ["Workplace communication", "Career", "Is direct communication always more effective at work?", "Medium", ["When can directness create friction?", "How do context and power matter?", "Offer a practical rule."]],
  ["Emotional intelligence", "Psychology", "Is emotional intelligence more important than technical competence in leadership?", "Challenging", ["Define both terms.", "What happens under pressure?", "Can one compensate for the other?"]],
  ["Cognitive biases", "Psychology", "Why do intelligent people sometimes make poor decisions?", "Medium", ["Name a bias or incentive.", "How would you detect it?", "What intervention could help?"]],
  ["Ethics", "Philosophy", "Can a startup prioritise ethical decisions when survival is at stake?", "Challenging", ["What duties are non-negotiable?", "Who is affected?", "Is compromise always a failure?"]],
  ["Ambition", "Philosophy", "Is ambition driven more by insecurity or curiosity?", "Challenging", ["Define ambition.", "Can motives coexist?", "What evidence would change your view?"]],
  ["Leadership", "Business", "Can a leader optimise for growth without weakening trust?", "Challenging", ["What is the growth constraint?", "How is trust built?", "Give a trade-off."]],
  ["Economics", "Business", "Does convenience make people less independent?", "Medium", ["What kind of independence?", "Who gains convenience?", "Where is the boundary?"]],
  ["Storytelling", "Communication", "Is a clear story more persuasive than a correct collection of facts?", "Medium", ["What does the audience need?", "How do facts support a narrative?", "When can stories mislead?"]],
  ["Persuasion", "Communication", "Should strong arguments acknowledge the best opposing perspective?", "Challenging", ["What does fairness add?", "How do you steelman a view?", "When is a rebuttal enough?"]],
  ["Spontaneous speaking", "Random", "You can remove one everyday inconvenience for everyone. What do you choose and why?", "Easy", ["Who experiences it most?", "What unintended cost appears?", "Why this over another problem?"]],
  ["Thought experiment", "Random", "Would you rather be consistently understood or consistently interesting?", "Medium", ["Can the two conflict?", "What context matters?", "Take a clear position."]],
];

export const researchCategories = ["Technology", "Product & Design", "Career", "Communication", "Psychology", "Philosophy", "Business", "Random"];
export const topics: Topic[] = raw.map(([id, category, title, difficulty, guidingQuestions]) => ({ id, category, title, difficulty, guidingQuestions, description: `Explore the trade-offs, assumptions and practical consequences behind ${title.toLowerCase()}`, preparationMinutes: difficulty === "Challenging" ? 5 : 3, speakingMinutes: difficulty === "Easy" ? 2 : 3 }));
export function randomTopic(pool: Topic[] = topics) { return pool[Math.floor(Math.random() * pool.length)] ?? topics[0]; }
