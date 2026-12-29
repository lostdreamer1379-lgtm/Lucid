export type Category = "Technology" | "Product & Design" | "Career" | "Psychology" | "Philosophy" | "Business" | "Everyday";
export type Prompt = { id: number; title: string; category: Category; level: "Easy" | "Medium" | "Challenging"; hint: string };
export const prompts: Prompt[] = [
  { id: 1, title: "Does AI make us better thinkers, or more dependent ones?", category: "Technology", level: "Challenging", hint: "Build a balanced argument. Use one real example and finish with your own position." },
  { id: 2, title: "What makes an interface feel effortless?", category: "Product & Design", level: "Medium", hint: "Explain the role of clarity, hierarchy, feedback and restraint." },
  { id: 3, title: "Tell me about a project that changed how you approach problems.", category: "Career", level: "Medium", hint: "Use context, the challenge, your decision and what changed afterward." },
  { id: 4, title: "Is confidence something you build or something you perform?", category: "Psychology", level: "Medium", hint: "Define confidence before you defend your point of view." },
  { id: 5, title: "Should every technological possibility become a product?", category: "Philosophy", level: "Challenging", hint: "Consider usefulness, unintended consequences and responsibility." },
  { id: 6, title: "Would you rather build a useful product for a few or an average product for millions?", category: "Business", level: "Challenging", hint: "Explore scale, depth, sustainability and trade-offs." },
  { id: 7, title: "What is one everyday system you would redesign?", category: "Everyday", level: "Easy", hint: "Describe the friction, who experiences it and your proposed change." },
  { id: 8, title: "Can a great product survive without great design?", category: "Product & Design", level: "Medium", hint: "Separate visual design from the wider experience of using a product." },
  { id: 9, title: "Explain the Internet of Things to someone who avoids technology.", category: "Technology", level: "Easy", hint: "Use a familiar analogy, avoid jargon and check that the explanation lands." },
  { id: 10, title: "What matters more in a first job: learning or compensation?", category: "Career", level: "Medium", hint: "Acknowledge the practical reality, then explain your priorities." },
  { id: 11, title: "Why do intelligent people sometimes make poor decisions?", category: "Psychology", level: "Challenging", hint: "Consider incentives, emotion, bias and incomplete information." },
  { id: 12, title: "Is ambition still valuable if it costs you your peace?", category: "Philosophy", level: "Challenging", hint: "Define success on your own terms and identify the boundary." },
  { id: 13, title: "Pitch a small product that could improve student life.", category: "Business", level: "Medium", hint: "State the problem, target user, solution and why it deserves to exist." },
  { id: 14, title: "Describe a difficult idea without using technical vocabulary.", category: "Everyday", level: "Easy", hint: "Keep one central idea. Prefer concrete examples over definitions." },
  { id: 15, title: "Should designers ever say no to a user's request?", category: "Product & Design", level: "Challenging", hint: "Distinguish what users ask for from the problem they need solved." },
  { id: 16, title: "What makes feedback genuinely useful?", category: "Career", level: "Easy", hint: "Talk about specificity, timing, intent and what the receiver can act on." },
];
export const categories = ["All topics", "Technology", "Product & Design", "Career", "Psychology", "Philosophy", "Business", "Everyday"] as const;
