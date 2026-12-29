import type { TranscriptionResult } from "@/lib/types";
import { decodeTo16kMono } from "./audio-processor";

export type TranscriptionStatus = "not-downloaded" | "downloading" | "initialising" | "ready" | "transcribing" | "completed" | "failed";
export type TranscriptionUpdate = { status: TranscriptionStatus; progress?: number; message?: string; device?: "webgpu" | "wasm"; model?: string };
export const WHISPER_MODEL = "onnx-community/whisper-base";

let worker: Worker | null = null;
function getWorker() { if (!worker) worker = new Worker(new URL("./transcription-worker.ts", import.meta.url), { type: "module" }); return worker; }

export async function transcribeLocal(blob: Blob, onUpdate: (update: TranscriptionUpdate) => void, signal?: AbortSignal): Promise<TranscriptionResult> {
  const started = performance.now();
  const audio = await decodeTo16kMono(blob);
  const instance = getWorker();
  return new Promise((resolve, reject) => {
    let settled = false;
    const cleanup = () => { signal?.removeEventListener("abort", cancel); };
    const cancel = () => { if (settled) return; instance.postMessage({ type: "cancel" }); settled = true; cleanup(); reject(new DOMException("Transcription cancelled.", "AbortError")); };
    signal?.addEventListener("abort", cancel, { once: true });
    instance.onmessage = (event: MessageEvent<Record<string, unknown>>) => {
      const data = event.data;
      if (data.type === "status" || data.type === "progress") { onUpdate({ status: data.type === "progress" ? (data.status as TranscriptionStatus) || "downloading" : data.status as TranscriptionStatus, progress: typeof data.progress === "number" ? data.progress : undefined, device: data.device as "webgpu" | "wasm" | undefined, model: data.model as string | undefined }); return; }
      if (data.type === "completed") { settled = true; cleanup(); resolve({ text: String(data.text || "").trim(), segments: data.segments as TranscriptionResult["segments"], durationMs: Math.round(performance.now() - started), model: String(data.model || WHISPER_MODEL), device: (data.device as "webgpu" | "wasm") || "wasm", status: "completed" }); return; }
      if (data.type === "failed") { settled = true; cleanup(); const error = String(data.error || "Local Whisper transcription failed."); onUpdate({ status: "failed", message: error }); resolve({ text: "", durationMs: Math.round(performance.now() - started), model: WHISPER_MODEL, device: "wasm", status: "failed", error }); }
    };
    instance.onerror = event => { settled = true; cleanup(); const error = event.message || "The transcription worker failed."; onUpdate({ status: "failed", message: error }); resolve({ text: "", durationMs: Math.round(performance.now() - started), model: WHISPER_MODEL, device: "wasm", status: "failed", error }); };
    onUpdate({ status: "initialising", message: "Preparing audio locally…" });
    instance.postMessage({ type: "transcribe", audio }, [audio.buffer]);
  });
}
