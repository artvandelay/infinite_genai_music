export type GenerationMode = 'loop' | 'drift' | 'surprise';

export interface MusicPrompt {
  word1: string;
  word2: string;
  word3: string;
}

export interface MusicServiceCallbacks {
  onAudioChunk?: (audioBuffer: AudioBuffer) => void;
  onError?: (error: string) => void;
  onStatusChange?: (status: 'connecting' | 'connected' | 'playing' | 'paused' | 'stopped' | 'error') => void;
}

export class MusicService {
  private huggingFaceApiKey: string;
  private audioContext: AudioContext;
  private callbacks: MusicServiceCallbacks;
  private currentMode: GenerationMode = 'loop';
  private currentPrompt: MusicPrompt = { word1: '', word2: '', word3: '' };
  private isPlaying = false;
  private currentAudioSource: AudioBufferSourceNode | null = null;
  private baseUrl = 'https://api-inference.huggingface.co/models';
  private model = 'facebook/musicgen-small'; // Fast model for demo

  constructor(apiKey: string, callbacks: MusicServiceCallbacks) {
    this.huggingFaceApiKey = apiKey;
    this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 32000 });
    this.callbacks = callbacks;
  }

  async connect(): Promise<void> {
    try {
      this.callbacks.onStatusChange?.('connecting');
      
      // Test the API connection
      await this.testConnection();
      
      this.callbacks.onStatusChange?.('connected');
    } catch (error) {
      this.callbacks.onError?.(`Connection failed: ${error.message}`);
      this.callbacks.onStatusChange?.('error');
    }
  }

  private async testConnection(): Promise<void> {
    if (!this.huggingFaceApiKey || this.huggingFaceApiKey === 'placeholder-key') {
      throw new Error('Please provide a valid Hugging Face API key in .env.local as VITE_HUGGINGFACE_API_KEY');
    }

    const response = await fetch(`${this.baseUrl}/${this.model}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.huggingFaceApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: "test connection",
        parameters: { max_new_tokens: 1 }
      })
    });

    if (!response.ok) {
      throw new Error(`API test failed: ${response.status} ${response.statusText}`);
    }
  }

  async setPrompt(prompt: MusicPrompt, mode: GenerationMode): Promise<void> {
    this.currentPrompt = prompt;
    this.currentMode = mode;
    console.log('Prompt set:', prompt, 'Mode:', mode);
  }

  async play(): Promise<void> {
    try {
      await this.audioContext.resume();
      this.isPlaying = true;
      this.callbacks.onStatusChange?.('playing');
      
      // Generate music based on current prompt
      await this.generateMusic();
    } catch (error) {
      this.callbacks.onError?.(`Failed to start playback: ${error.message}`);
    }
  }

  async pause(): Promise<void> {
    try {
      this.isPlaying = false;
      if (this.currentAudioSource) {
        this.currentAudioSource.stop();
        this.currentAudioSource = null;
      }
      this.callbacks.onStatusChange?.('paused');
    } catch (error) {
      this.callbacks.onError?.(`Failed to pause playback: ${error.message}`);
    }
  }

  async stop(): Promise<void> {
    try {
      this.isPlaying = false;
      if (this.currentAudioSource) {
        this.currentAudioSource.stop();
        this.currentAudioSource = null;
      }
      this.callbacks.onStatusChange?.('stopped');
    } catch (error) {
      this.callbacks.onError?.(`Failed to stop playback: ${error.message}`);
    }
  }

  disconnect(): void {
    this.stop();
    this.callbacks.onStatusChange?.('stopped');
  }

  private async generateMusic(): Promise<void> {
    if (!this.huggingFaceApiKey || this.huggingFaceApiKey === 'placeholder-key') {
      this.callbacks.onError?.('Please provide a Hugging Face API key');
      return;
    }

    try {
      const promptText = this.buildPromptText(this.currentPrompt, this.currentMode);
      console.log('Generating music with prompt:', promptText);

      const response = await fetch(`${this.baseUrl}/${this.model}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.huggingFaceApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: promptText,
          parameters: {
            duration: 10, // 10 seconds for demo
            temperature: this.currentMode === 'surprise' ? 0.9 : 0.7,
            top_k: this.currentMode === 'loop' ? 50 : 250,
            do_sample: this.currentMode !== 'loop'
          }
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Music generation failed: ${response.status} - ${errorText}`);
      }

      // Response should be audio blob
      const audioBlob = await response.blob();
      const audioBuffer = await this.convertBlobToAudioBuffer(audioBlob);
      
      // Play the generated audio
      this.playAudioBuffer(audioBuffer);
      
    } catch (error) {
      this.callbacks.onError?.(`Music generation error: ${error.message}`);
    }
  }

  private buildPromptText(prompt: MusicPrompt, mode: GenerationMode): string {
    const { word1, word2, word3 } = prompt;
    const baseWords = [word1, word2, word3].filter(w => w.trim()).join(' ');
    
    switch (mode) {
      case 'loop':
        return `${baseWords} repetitive looping music`;
      case 'drift':
        return `${baseWords} flowing evolving ambient music`;
      case 'surprise':
        return `${baseWords} creative experimental music with unexpected elements`;
      default:
        return baseWords;
    }
  }

  private async convertBlobToAudioBuffer(blob: Blob): Promise<AudioBuffer> {
    const arrayBuffer = await blob.arrayBuffer();
    return await this.audioContext.decodeAudioData(arrayBuffer);
  }

  private playAudioBuffer(audioBuffer: AudioBuffer): void {
    if (!this.isPlaying) return;

    // Stop any currently playing audio
    if (this.currentAudioSource) {
      this.currentAudioSource.stop();
    }

    // Create and play new audio source
    this.currentAudioSource = this.audioContext.createBufferSource();
    this.currentAudioSource.buffer = audioBuffer;
    this.currentAudioSource.connect(this.audioContext.destination);
    
    // Handle audio end
    this.currentAudioSource.onended = () => {
      this.currentAudioSource = null;
      if (this.isPlaying && this.currentMode === 'loop') {
        // In loop mode, generate new music when current ends
        setTimeout(() => this.generateMusic(), 500);
      } else if (this.isPlaying && this.currentMode === 'drift') {
        // In drift mode, generate evolving music
        setTimeout(() => this.generateMusic(), 500);
      }
      // In surprise mode, just stop after one generation
    };

    this.currentAudioSource.start();
    
    // Notify that we have audio
    this.callbacks.onAudioChunk?.(audioBuffer);
  }
}