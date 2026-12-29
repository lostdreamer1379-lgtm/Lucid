export async function decodeTo16kMono(blob: Blob): Promise<Float32Array> {
  const AudioContextCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) throw new Error("This browser does not support local audio decoding.");
  const context = new AudioContextCtor();
  try {
    const source = await context.decodeAudioData(await blob.arrayBuffer());
    const ratio = 16000 / source.sampleRate;
    const outputLength = Math.ceil(source.length * ratio);
    const output = new Float32Array(outputLength);
    const channels = source.numberOfChannels;
    const channelData = Array.from({ length: channels }, (_, i) => source.getChannelData(i));
    for (let i = 0; i < outputLength; i += 1) {
      const position = i / ratio;
      const left = Math.floor(position);
      const right = Math.min(left + 1, source.length - 1);
      const weight = position - left;
      let sample = 0;
      for (const channel of channelData) sample += channel[left] * (1 - weight) + channel[right] * weight;
      output[i] = Math.max(-1, Math.min(1, sample / channels));
    }
    return output;
  } finally {
    await context.close();
  }
}
