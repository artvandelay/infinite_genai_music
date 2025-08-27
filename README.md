# Infinit AI Music Generator V2 - Minimal

A minimalist, Swiss watch-precision AI music generator with a revolutionary 3-word prompt system.

## Version 2: Minimal Redesign

This is a complete redesign focused on minimalism, elegance, and creative collaboration with AI.

### Key Features

**🎯 Minimalist Interface**
- **3-word prompt system**: Simple `WORD 1`, `WORD 2`, `WORD 3` inputs
- **Visual mode selector**: Three distinct generation modes with icons
- **Swiss watch aesthetics**: Luxury design system with premium interactions
- **Seamless inputs**: Text fields that blend into the dark background

**🎵 Three Creative Modes**
- **🔁 Loop (Stay Here)**: Maintains consistent, looping musical style
- **〰️ Drift (Meander)**: Explores related styles while keeping core essence  
- **✨ Surprise Me**: Full AI creativity with unexpected musical tours

**💡 Creative Features**
- **Inspiration lightbulb**: Click 💡 for AI-generated word suggestions
- **Real-time prompt updates**: Changes take effect while music plays
- **Smart auto-continuation**: Loop and Drift modes generate seamlessly

### Technology Stack

- **Frontend**: TypeScript + Lit Elements with luxury design system
- **Music Generation**: Hugging Face MusicGen (facebook/musicgen-small)
- **Text Suggestions**: OpenRouter with Claude 3.5 Sonnet
- **Audio**: Web Audio API with real-time streaming
- **Build**: Vite with hot module replacement

### Development Setup

**Prerequisites:**
- Node.js 20.19+ or 22.12+ (recommended: use [nvm](https://github.com/nvm-sh/nvm))

**Environment Variables:**
Create `.env.local` file:
```env
# For music generation (required)
VITE_HUGGINGFACE_API_KEY=your_huggingface_api_key_here

# For text suggestions (optional)
VITE_OPENROUTER_API_KEY=your_openrouter_api_key_here
```

**Run Locally:**
```bash
npm install
npm run dev
```

### Getting API Keys

**Hugging Face (Required):**
1. Go to [huggingface.co](https://huggingface.co)
2. Sign up/login → Settings → Access Tokens
3. Create token with "Inference API" permissions

**OpenRouter (Optional):**
1. Go to [openrouter.ai](https://openrouter.ai)  
2. Sign up/login → Keys → Create new key

### Design Philosophy

**Swiss Watch Precision:**
- CSS custom properties for design consistency
- Cubic-bezier timing functions for premium feel
- Luxury color palette with sophisticated gradients
- Responsive design with mobile optimization

**Minimalist Aesthetic:**
- Clean, uncluttered interface
- Elegant typography with Inter font
- Seamless interaction states
- Focus on content over chrome

### Architecture

**Modular Services:**
- `MusicService`: Handles Hugging Face MusicGen integration
- `OpenRouterService`: Manages creative text suggestions
- `MusicApp`: Main component with Swiss watch styling

**Smart Generation:**
- Mode-specific prompting for different creative outputs
- Debounced API calls (500ms) to prevent spam
- Auto-continuation logic for seamless experiences
- Error handling with graceful fallbacks

### How It Works

1. **Enter 3 words** → App builds mode-specific prompts
2. **Select mode** → Loop, Drift, or Surprise Me
3. **Click play** → Generates 10-second audio clips via Hugging Face
4. **Real-time updates** → Change words while music plays
5. **Get inspiration** → Click 💡 for AI-suggested word combinations

### Prompt Engineering

Each mode sends tailored prompts to MusicGen:
- **Loop**: "jazz electronic dreamy repetitive looping music"
- **Drift**: "jazz electronic dreamy flowing evolving ambient music"
- **Surprise**: "jazz electronic dreamy creative experimental music with unexpected elements"

---

**Notes for Agent**: This branch contains the minimal Version 2 redesign with Swiss watch aesthetics, 3-word prompts, and Hugging Face integration. For the original working version, see the `main` branch.