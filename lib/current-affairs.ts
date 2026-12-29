export type CurrentAffairsSource = { title: string; url: string; publishedAt: string; summary: string };
export interface CurrentAffairsProvider { search(query: string, signal?: AbortSignal): Promise<CurrentAffairsSource[]>; }

// Deliberately disabled until a real provider is configured. The topic engine never invents sources.
export const currentAffairsProvider: CurrentAffairsProvider | null = null;
