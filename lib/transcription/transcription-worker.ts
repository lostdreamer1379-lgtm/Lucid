import { env, pipeline } from "@huggingface/transformers";

const MODEL = "onnx-community/whisper-base";
env.useBrowserCache = true;
env.allowLocalModels = false;

type Pipeline = (audio: Float32Array, options: Record<string, unknown>) => Promise<{ text?: string; chunks?: Array<{ text?: string; timestamp?: [number | null, number | null] }> }>;
let transcriber: Pipeline | null = null;
let selectedDevice: "webgpu" | "wasm" = "wasm";
let cancelled = false;

function send(message: Record<string, unknown>) { self.postMessage(message); }
async function getTranscriber() {
  if (transcriber) return transcriber;
  selectedDevice = typeof navigator !== "undefined" && "gpu" in navigator ? "webgpu" : "wasm";
  send({ type: "status", status: "downloading", progress: 0, device: selectedDevice, model: MODEL });
  transcriber = await pipeline("automatic-speech-recognition", MODEL, {
    device: selectedDevice,
    dtype: selectedDevice === "webgpu" ? "fp32" : "q8",
    progress_callback: (progress: { status?: string; progress?: number; file?: string }) => send({ type: "progress", status: progress.status, progress: progress.progress, file: progress.file }),
  }) as unknown as Pipeline;
  send({ type: "status", status: "ready", device: selectedDevice, model: MODEL });
  return transcriber;
}

self.onmessage = async (event: MessageEvent<{ type: string; audio?: Float32Array }>) => {
  if (event.data.type === "cancel") { cancelled = true; return; }
  if (event.data.type !== "transcribe" || !event.data.audio) return;
  cancelled = false;
  try {
    send({ type: "status", status: "initialising", device: selectedDevice, model: MODEL });
    const model = await getTranscriber();
    if (cancelled) return;
    send({ type: "status", status: "transcribing", progress: 0, device: selectedDevice, model: MODEL });
    const output = await model(event.data.audio, { return_timestamps: true, chunk_length_s: 30, stride_length_s: 5 });
    if (cancelled) return;
    const segments = output.chunks?.map(chunk => ({ text: chunk.text || "", start: chunk.timestamp?.[0] ?? undefined, end: chunk.timestamp?.[1] ?? undefined })) || [];
    send({ type: "completed", text: output.text || "", segments, device: selectedDevice, model: MODEL });
  } catch (error) {
    send({ type: "failed", error: error instanceof Error ? error.message : "Local Whisper transcription failed." });
  }
};
