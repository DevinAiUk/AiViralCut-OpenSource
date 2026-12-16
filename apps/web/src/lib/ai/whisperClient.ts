import { extract16kMonoPcm } from '../audio/audioExtractor';

export interface CaptionWord {
  word: string;
  start: number;
  end: number;
}

export interface TranscriptionProgress {
  status: 'extracting_audio' | 'loading_model' | 'transcribing' | 'complete' | 'error';
  progress?: number;
  file?: string;
  message?: string;
}

export interface TranscriptionResult {
  text: string;
  words: CaptionWord[];
  duration: number;
  deviceUsed: 'webgpu' | 'wasm';
  modelUsed: string;
  isFallback?: boolean;
}

export class WhisperClient {
  private worker: Worker | null = null;

  public async checkHardwareSupport(): Promise<{ webGpu: boolean; wasm: boolean }> {
    if (typeof window === 'undefined') return { webGpu: false, wasm: false };
    const webGpu = 'gpu' in navigator;
    const wasm = typeof WebAssembly !== 'undefined';
    return { webGpu, wasm };
  }

  private getWorker(): Worker {
    if (!this.worker) {
      this.worker = new Worker(
        new URL('./whisper.worker.ts', import.meta.url),
        { type: 'module' }
      );
    }
    return this.worker;
  }

  public async transcribeAudio(
    audioPcm: Float32Array,
    options: {
      model?: 'onnx-community/whisper-tiny.en' | 'onnx-community/whisper-base';
      language?: string;
      onProgress?: (p: TranscriptionProgress) => void;
    } = {}
  ): Promise<TranscriptionResult> {
    const model = options.model || 'onnx-community/whisper-tiny.en';
    const language = options.language || 'en';
    const worker = this.getWorker();
    const jobId = Math.random().toString(36).substring(7);

    const { webGpu } = await this.checkHardwareSupport();

    return new Promise((resolve, reject) => {
      const handler = (e: MessageEvent) => {
        const data = e.data;

        if (data.type === 'PROGRESS') {
          const progPct = data.progress !== undefined ? Math.round(data.progress) : 0;
          options.onProgress?.({
            status: 'loading_model',
            progress: data.progress,
            file: data.file,
            message: `Loading model shards... ${progPct}%`
          });
        }

        if (data.type === 'STATUS' && data.id === jobId) {
          if (data.status === 'transcribing') {
            options.onProgress?.({
              status: 'transcribing',
              message: 'Executing Whisper ONNX tensor model via ' + (webGpu ? 'WebGPU' : 'WASM')
            });
          }
        }

        if (data.type === 'COMPLETE' && data.id === jobId) {
          worker.removeEventListener('message', handler);
          options.onProgress?.({
            status: 'complete',
            progress: 100,
            message: 'Transcription finished!'
          });

          resolve({
            text: data.text,
            words: data.words,
            duration: audioPcm.length / 16000,
            deviceUsed: webGpu ? 'webgpu' : 'wasm',
            modelUsed: model,
            isFallback: data.isFallback
          });
        }

        if (data.type === 'ERROR') {
          worker.removeEventListener('message', handler);
          options.onProgress?.({
            status: 'error',
            message: data.error
          });
          reject(new Error(data.error));
        }
      };

      worker.addEventListener('message', handler);

      worker.postMessage({
        id: jobId,
        type: 'TRANSCRIBE',
        audio: audioPcm,
        model,
        language
      });
    });
  }

  public async transcribeMedia(
    source: string | Blob | File,
    options: {
      model?: 'onnx-community/whisper-tiny.en' | 'onnx-community/whisper-base';
      language?: string;
      onProgress?: (p: TranscriptionProgress) => void;
    } = {}
  ): Promise<TranscriptionResult> {
    options.onProgress?.({
      status: 'extracting_audio',
      message: 'Extracting & resampling timeline audio to 16kHz mono PCM...'
    });

    const pcm = await extract16kMonoPcm(source);
    return this.transcribeAudio(pcm, options);
  }

  public terminate() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }
}

export const whisperClient = new WhisperClient();
