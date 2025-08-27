import { LitElement, css, html } from 'lit'
import { customElement, state, query } from 'lit/decorators.js'
import { MusicService, type MusicPrompt, type GenerationMode } from './services/music-service'
import { OpenRouterService } from './services/openrouter-service'

type Mode = 'loop' | 'drift' | 'surprise'
type Theme = 'light' | 'dark'
type PlaybackStatus = 'stopped' | 'connecting' | 'connected' | 'playing' | 'paused' | 'error'

/**
 * Main application component for Infinit AI Music Generator V2.
 */
@customElement('music-app')
export class MusicApp extends LitElement {
  @state()
  private _mode: Mode = 'drift' // Default to drift as in the screenshot

  @state()
  private _status: PlaybackStatus = 'stopped'

  @state()
  private _prompt: MusicPrompt = { word1: '', word2: '', word3: '' }

  @state()
  private _errorMessage = ''

  @query('#word1') private _word1Input!: HTMLInputElement
  @query('#word2') private _word2Input!: HTMLInputElement  
  @query('#word3') private _word3Input!: HTMLInputElement

  private musicService: MusicService | null = null
  private openRouterService: OpenRouterService | null = null
  private audioOutputNode: GainNode | null = null

  static styles = css`
    /* Swiss Watch Design System */
    :host {
      --primary-bg: #0a0a0a;
      --secondary-bg: #1a1a1a;
      --accent-bg: #2a2a2a;
      --text-primary: #f8f8f8;
      --text-secondary: #b8b8b8;
      --text-muted: #666666;
      --border-subtle: #333333;
      --shadow-luxury: 0 8px 32px rgba(0, 0, 0, 0.4);
      --radius-elegant: 12px;
      --spacing-unit: 1.5rem;
      
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, var(--primary-bg) 0%, var(--secondary-bg) 100%);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      font-weight: 400;
      color: var(--text-primary);
      overflow-x: hidden;
    }

    .app-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: var(--spacing-unit);
      max-width: 600px;
      margin: 0 auto;
      position: relative;
    }

    /* Mode Selector - Visual Icons */
    .mode-selector {
      margin-bottom: calc(var(--spacing-unit) * 2);
    }

    .mode-button {
      background: transparent;
      border: none;
      color: var(--text-primary);
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem;
      border-radius: var(--radius-elegant);
    }

    .mode-button:hover {
      background: rgba(255, 255, 255, 0.05);
      transform: translateY(-1px);
    }

    .mode-icon {
      font-size: 2rem;
      margin-bottom: 0.25rem;
    }

    .mode-text {
      font-size: 0.9rem;
      font-weight: 500;
      letter-spacing: 0.5px;
      opacity: 0.8;
    }

    /* Prompt Container - Precision Layout */
    .prompt-container {
      display: flex;
      gap: 1rem;
      margin-bottom: calc(var(--spacing-unit) * 2.5);
      flex-wrap: wrap;
      justify-content: center;
      max-width: 100%;
      position: relative;
    }

    .suggestion-bulb {
      font-size: 1.5rem;
      cursor: pointer;
      opacity: 0.6;
      transition: all 0.3s ease;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 50%;
      width: 2.5rem;
      height: 2.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 1rem;
    }

    .suggestion-bulb:hover {
      opacity: 1;
      background: rgba(255, 255, 255, 0.1);
      transform: scale(1.1);
    }

    .prompt-input {
      background: transparent;
      border: none;
      border-bottom: 1px solid transparent;
      color: var(--text-primary);
      font-family: inherit;
      font-size: 1.25rem;
      font-weight: 500;
      text-align: center;
      padding: 1rem 1.5rem;
      outline: none;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      min-width: 120px;
      max-width: 160px;
      width: auto;
    }

    .prompt-input::placeholder {
      color: var(--text-muted);
      font-weight: 300;
      letter-spacing: 0.5px;
      opacity: 0.6;
    }

    .prompt-input:focus {
      border-bottom-color: var(--border-subtle);
      background: rgba(255, 255, 255, 0.02);
      border-radius: 8px;
    }

    .prompt-input:not(:placeholder-shown) {
      background: rgba(255, 255, 255, 0.03);
      border-radius: 8px;
      border-bottom-color: var(--border-subtle);
    }

    /* Play Button - Centerpiece */
    .playback-controls {
      margin-bottom: calc(var(--spacing-unit) * 3);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .playback-controls button {
      background: var(--accent-bg);
      border: 1px solid var(--border-subtle);
      color: var(--text-primary);
      width: 80px;
      height: 80px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: var(--shadow-luxury);
    }

    .playback-controls button:hover {
      background: #333333;
      border-color: #444444;
      transform: translateY(-2px) scale(1.05);
      box-shadow: 0 16px 48px rgba(0, 0, 0, 0.6);
    }

    .playback-controls button:active {
      transform: translateY(-1px) scale(1.02);
    }

    /* Footer - Subtle Elegance */
    footer {
      position: fixed;
      bottom: var(--spacing-unit);
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 2rem;
      z-index: 10;
    }

    .footer-link {
      color: var(--text-muted);
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      border-radius: 8px;
      transition: all 0.3s ease;
      letter-spacing: 0.3px;
    }

    .footer-link:hover {
      color: var(--text-secondary);
      background: rgba(255, 255, 255, 0.05);
    }

    /* Error Handling */
    .error-message {
      position: fixed;
      top: var(--spacing-unit);
      left: 50%;
      transform: translateX(-50%);
      background: #dc2626;
      color: white;
      padding: 0.75rem 1.5rem;
      border-radius: var(--radius-elegant);
      display: flex;
      align-items: center;
      gap: 0.75rem;
      z-index: 1000;
      box-shadow: var(--shadow-luxury);
      font-weight: 500;
    }

    .error-message button {
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      font-size: 1.1rem;
      opacity: 0.8;
      transition: opacity 0.2s ease;
    }

    .error-message button:hover {
      opacity: 1;
    }

    /* Responsive Design */
    @media (max-width: 640px) {
      .prompt-container {
        gap: 0.75rem;
      }
      
      .prompt-input {
        font-size: 1.1rem;
        padding: 0.875rem 1.25rem;
        min-width: 100px;
        max-width: 140px;
      }
      
      .playback-controls button {
        width: 70px;
        height: 70px;
        font-size: 1.75rem;
      }
    }
  `
  
  override connectedCallback() {
    super.connectedCallback();
    this._initializeMusicService();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.musicService?.disconnect();
  }

  private _initializeMusicService() {
    // Use Hugging Face API key for music generation
    const huggingFaceApiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY || 'placeholder-key';
    // Use OpenRouter API key for text suggestions
    const openRouterApiKey = import.meta.env.VITE_OPENROUTER_API_KEY || 'placeholder-key';
    
    this.musicService = new MusicService(huggingFaceApiKey, {
      onAudioChunk: this._handleAudioChunk.bind(this),
      onError: this._handleError.bind(this),
      onStatusChange: this._handleStatusChange.bind(this),
    });

    this.openRouterService = new OpenRouterService(openRouterApiKey);
  }

  private _handleAudioChunk(audioBuffer: AudioBuffer) {
    if (!this.audioOutputNode) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.audioOutputNode = audioContext.createGain();
      this.audioOutputNode.connect(audioContext.destination);
    }

    const source = this.audioOutputNode.context.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(this.audioOutputNode);
    source.start();
  }

  private _handleError(error: string) {
    this._errorMessage = error;
    console.error('Music service error:', error);
  }

  private _handleStatusChange(status: PlaybackStatus) {
    this._status = status;
  }

  private async _togglePlay() {
    if (!this.musicService) return;

    try {
      if (this._status === 'stopped' || this._status === 'paused') {
        // Connect if not connected
        if (this._status === 'stopped') {
          await this.musicService.connect();
        }
        
        // Update prompt if any words have changed
        this._updatePromptFromInputs();
        
        // Set the current prompt and mode
        if (this._prompt.word1 || this._prompt.word2 || this._prompt.word3) {
          await this.musicService.setPrompt(this._prompt, this._mode as GenerationMode);
        }
        
        await this.musicService.play();
      } else if (this._status === 'playing') {
        await this.musicService.pause();
      }
    } catch (error) {
      this._handleError(`Playback error: ${error.message}`);
    }
  }

  private _updatePromptFromInputs() {
    this._prompt = {
      word1: this._word1Input?.value || '',
      word2: this._word2Input?.value || '',
      word3: this._word3Input?.value || '',
    };
  }

  private _cycleMode() {
    const modes: Mode[] = ['loop', 'drift', 'surprise'];
    const currentIndex = modes.indexOf(this._mode);
    const nextIndex = (currentIndex + 1) % modes.length;
    this._mode = modes[nextIndex];
    this._onModeChange(this._mode);
  }

  private async _onModeChange(mode: Mode) {
    this._mode = mode;
    
    // If we're currently playing, update the prompt with the new mode
    if (this._status === 'playing' && this.musicService) {
      this._updatePromptFromInputs();
      if (this._prompt.word1 || this._prompt.word2 || this._prompt.word3) {
        await this.musicService.setPrompt(this._prompt, this._mode as GenerationMode);
      }
    }
  }

  private _onPromptInput() {
    // Update prompt in real-time if we're playing
    if (this._status === 'playing' && this.musicService) {
      this._updatePromptFromInputs();
      // Debounce the API call to avoid too many requests
      clearTimeout(this._promptUpdateTimeout);
      this._promptUpdateTimeout = setTimeout(async () => {
        if (this._prompt.word1 || this._prompt.word2 || this._prompt.word3) {
          await this.musicService!.setPrompt(this._prompt, this._mode as GenerationMode);
        }
      }, 500);
    }
  }

  private _promptUpdateTimeout: number | undefined;

  private async _generateSuggestions() {
    if (!this.openRouterService) return;

    try {
      const suggestions = await this.openRouterService.generateMusicPromptSuggestions();
      
      // Always regenerate - fill all inputs with new suggestions
      if (suggestions[0]) {
        this._word1Input.value = suggestions[0];
      }
      if (suggestions[1]) {
        this._word2Input.value = suggestions[1];
      }
      if (suggestions[2]) {
        this._word3Input.value = suggestions[2];
      }
      
      // Trigger input events to update the prompt
      this._onPromptInput();
      
    } catch (error) {
      console.error('Failed to generate suggestions:', error);
    }
  }

  private _getPlayButtonText(): string {
    switch (this._status) {
      case 'connecting':
        return '⏳';
      case 'playing':
        return '❚❚';
      case 'paused':
        return '▶';
      case 'stopped':
        return '▶';
      case 'error':
        return '⚠️';
      default:
        return '▶';
    }
  }

  private _getModeIcon(): string {
    switch (this._mode) {
      case 'loop':
        return '🔁'; // Loop icon
      case 'drift':
        return '〰️'; // Wind/drift icon
      case 'surprise':
        return '✨'; // Sparkle/star icon
    }
  }

  private _getModeText(): string {
    switch (this._mode) {
      case 'loop':
        return 'Loop';
      case 'drift':
        return 'Drift';
      case 'surprise':
        return 'Surprise';
    }
  }

  render() {
    return html`
      <div class="app-container">
        <div class="mode-selector">
          <button class="mode-button" @click=${this._cycleMode}>
            <div class="mode-icon">${this._getModeIcon()}</div>
            <div class="mode-text">${this._getModeText()}</div>
          </button>
        </div>

        <div class="prompt-container">
          <input type="text" id="word1" class="prompt-input" placeholder="WORD 1" @input=${this._onPromptInput}>
          <input type="text" id="word2" class="prompt-input" placeholder="WORD 2" @input=${this._onPromptInput}>
          <input type="text" id="word3" class="prompt-input" placeholder="WORD 3" @input=${this._onPromptInput}>
        </div>

        <div class="playback-controls">
          <div class="suggestion-bulb" @click=${this._generateSuggestions} title="Get inspiration">💡</div>
          <button @click=${this._togglePlay} ?disabled=${this._status === 'connecting'}>
            ${this._getPlayButtonText()}
          </button>
        </div>

        ${this._errorMessage ? html`
          <div class="error-message">
            ${this._errorMessage}
            <button @click=${() => this._errorMessage = ''}>✕</button>
          </div>
        ` : ''}
      </div>

      <footer>
        <a href="#" class="footer-link">❤️ Like to Save</a>
        <a href="#" class="footer-link">💰 Pay Developer</a>
      </footer>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'music-app': MusicApp
  }
}