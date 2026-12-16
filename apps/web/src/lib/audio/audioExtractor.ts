/**
 * Audio Extraction & Resampling Engine for Client-Side Whisper
 * Converts any media URL, video file, or AudioBuffer into 16kHz mono Float32Array PCM.
 */

export async function extract16kMonoPcm(
  source: string | Blob | File | AudioBuffer
): Promise<Float32Array> {
  let audioBuffer: AudioBuffer;

  if (source instanceof AudioBuffer) {
    audioBuffer = source;
  } else {
    // 1. Fetch or read binary ArrayBuffer
    let arrayBuffer: ArrayBuffer;
    if (typeof source === 'string') {
      const res = await fetch(source);
      if (!res.ok) {
        throw new Error(`Failed to fetch media file: ${res.statusText}`);
      }
      arrayBuffer = await res.arrayBuffer();
    } else {
      arrayBuffer = await source.arrayBuffer();
    }

    // 2. Decode native audio using Web Audio API
    const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtxClass) {
      throw new Error('Web Audio API is not supported in this browser.');
    }
    const audioCtx = new AudioCtxClass();
    try {
      audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
    } finally {
      if (audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {});
      }
    }
  }

  // 3. Resample & Mixdown to 16kHz Mono using OfflineAudioContext
  const targetSampleRate = 16000;
  const duration = audioBuffer.duration;
  const totalTargetFrames = Math.max(1, Math.ceil(duration * targetSampleRate));

  const OfflineAudioCtxClass = window.OfflineAudioContext || (window as any).webkitOfflineAudioContext;
  if (!OfflineAudioCtxClass) {
    return fallbackDownsample(audioBuffer, targetSampleRate);
  }

  const offlineCtx = new OfflineAudioCtxClass(1, totalTargetFrames, targetSampleRate);
  const sourceNode = offlineCtx.createBufferSource();
  sourceNode.buffer = audioBuffer;

  sourceNode.connect(offlineCtx.destination);
  sourceNode.start(0);

  const renderedBuffer = await offlineCtx.startRendering();
  return renderedBuffer.getChannelData(0);
}

function fallbackDownsample(buffer: AudioBuffer, targetRate: number): Float32Array {
  const sourceRate = buffer.sampleRate;
  const numChannels = buffer.numberOfChannels;
  const sourceLen = buffer.length;
  const ratio = sourceRate / targetRate;
  const targetLen = Math.floor(sourceLen / ratio);
  const output = new Float32Array(targetLen);

  const channels: Float32Array[] = [];
  for (let c = 0; c < numChannels; c++) {
    channels.push(buffer.getChannelData(c));
  }

  for (let i = 0; i < targetLen; i++) {
    const srcIndex = Math.floor(i * ratio);
    let sum = 0;
    for (let c = 0; c < numChannels; c++) {
      sum += channels[c][srcIndex] || 0;
    }
    output[i] = sum / numChannels;
  }

  return output;
}
