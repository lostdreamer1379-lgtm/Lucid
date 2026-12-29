import type { GeneratedTopic, Session } from "./types";

const SESSION_KEY = "lucid-phase1-sessions";
const PREF_KEY = "lucid-preferences";
export function loadSessions(): Session[] { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "[]") as Session[]; } catch { return []; } }
export function saveSessions(sessions: Session[]) { localStorage.setItem(SESSION_KEY, JSON.stringify(sessions)); }
export function loadPreferences<T extends object>(): Partial<T> { try { return JSON.parse(localStorage.getItem(PREF_KEY) || "{}"); } catch { return {}; } }
export function savePreferences(value: object) { localStorage.setItem(PREF_KEY, JSON.stringify(value)); }
export function deleteAllLocalData() { localStorage.removeItem(SESSION_KEY); localStorage.removeItem(PREF_KEY); }

const DB = "lucid-recordings";
function openDb(): Promise<IDBDatabase> { return new Promise((resolve, reject) => { const req = indexedDB.open(DB, 2); req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains("audio")) req.result.createObjectStore("audio"); if (!req.result.objectStoreNames.contains("topics")) req.result.createObjectStore("topics"); }; req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error); }); }
export async function saveAudio(id: string, blob: Blob) { const db = await openDb(); await new Promise<void>((resolve, reject) => { const tx = db.transaction("audio", "readwrite"); tx.objectStore("audio").put(blob, id); tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error); }); }
export async function getAudio(id: string) { const db = await openDb(); return new Promise<Blob | undefined>((resolve, reject) => { const req = db.transaction("audio").objectStore("audio").get(id); req.onsuccess = () => resolve(req.result as Blob | undefined); req.onerror = () => reject(req.error); }); }
export async function deleteAudio(id: string) { const db = await openDb(); await new Promise<void>((resolve, reject) => { const tx = db.transaction("audio", "readwrite"); tx.objectStore("audio").delete(id); tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error); }); }
export async function clearAudio() { const db = await openDb(); await new Promise<void>((resolve, reject) => { const tx = db.transaction("audio", "readwrite"); tx.objectStore("audio").clear(); tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error); }); }
export async function saveTopic(topic: GeneratedTopic) { const db = await openDb(); await new Promise<void>((resolve, reject) => { const tx = db.transaction("topics", "readwrite"); tx.objectStore("topics").put(topic, topic.id); tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error); }); }
export async function loadSavedTopics(): Promise<GeneratedTopic[]> { const db = await openDb(); return new Promise((resolve, reject) => { const req = db.transaction("topics").objectStore("topics").getAll(); req.onsuccess = () => resolve((req.result || []) as GeneratedTopic[]); req.onerror = () => reject(req.error); }); }
export async function deleteSavedTopic(id: string) { const db = await openDb(); await new Promise<void>((resolve, reject) => { const tx = db.transaction("topics", "readwrite"); tx.objectStore("topics").delete(id); tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error); }); }
