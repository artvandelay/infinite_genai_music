# Infinit AI Music Generator

A real-time AI music generation system that allows users to control music creation through weighted prompts and MIDI controllers.

## Project Overview

This project consists of multiple versions of an AI music generator:

### Version 1 (Google Studio - Working)
- **Location**: `version1-google-studio/chill-music-generator-promptdj-midi/`
- **Status**: ✅ Functional on Google AI Studio
- **Technology Stack**:
  - TypeScript + Lit Elements
  - Google Gemini AI (Lyria real-time model)
  - Web MIDI API
  - Web Audio API
  - Vite for bundling

#### Key Features
- **Real-time Music Generation**: Uses Google's Lyria model for continuous audio streaming
- **Weighted Prompt System**: 16 configurable music style prompts (Bossa Nova, Chillwave, Drum & Bass, etc.)
- **MIDI Control**: Full MIDI controller integration with CC (Control Change) mapping
- **Visual Feedback**: Dynamic background gradients based on active prompts and weights
- **Audio Analysis**: Real-time audio level monitoring and visualization
- **Prompt Filtering**: AI-powered content filtering with user feedback

#### Architecture
- **Main Component**: `PromptDjMidi` - Core application logic
- **Prompt Controller**: Individual prompt management with weight knobs
- **MIDI Dispatcher**: MIDI input handling and CC message routing
- **Audio Analyser**: Real-time audio level analysis
- **Play/Pause Button**: Playback state management
- **Toast Messages**: User feedback and error handling

#### Current Limitations
- Requires Google AI Studio environment
- Limited to predefined prompt styles
- No local model support
- Dependent on stable internet connection

## Development Setup

### Version 1 (Google Studio)
```bash
cd version1-google-studio/chill-music-generator-promptdj-midi/
npm install
# Set GEMINI_API_KEY in .env.local
npm run dev
```

### Version 2 (Cursor)

**Prerequisites:** [Node.js](https://nodejs.org/) version 20.19+ or 22.12+ (It is recommended to use [nvm](https://github.com/nvm-sh/nvm) to manage Node versions).

```bash
cd version2-cursor/
npm install
# Set GEMINI_API_KEY in .env.local (coming soon)
npm run dev
```

## Evaluation Pipeline (To Be Established)

### Current Status
- ✅ Version 1 working on Google Studio
- 🔄 Moving to Cursor for enhanced development
- 📋 Need to establish evaluation metrics and testing framework

### Next Steps
1. **Environment Setup**: Establish local development environment in Cursor
2. **Evaluation Framework**: Create systematic testing and quality assessment
3. **Version 2 Planning**: Design improvements based on Version 1 learnings
4. **Performance Metrics**: Define success criteria for music quality and user experience

## Notes for Agent

### Technical Insights from Version 1
- Uses streaming audio with buffer management (2-second buffer for network latency)
- Implements throttled prompt updates (200ms) to prevent API spam
- Stores user preferences in localStorage
- Handles connection errors gracefully with automatic reconnection
- Uses radial gradients for visual feedback based on prompt weights
- MIDI CC values mapped to 0-2 range for prompt weights

### Key Components Analysis
- **Audio Pipeline**: AudioContext → GainNode → AudioAnalyser → Destination
- **MIDI Integration**: Full Web MIDI API implementation with device selection
- **State Management**: Reactive updates using Lit Element properties
- **Error Handling**: Comprehensive error states and user feedback
- **Performance**: Optimized rendering with throttled background updates

### Potential Improvements for Version 2
- Local AI model integration
- Enhanced prompt customization
- Better mobile responsiveness
- Recording/export functionality
- Collaborative features
- Advanced MIDI mapping
- Custom model training capabilities

## Version 2 Redesign Vision

Based on the provided design sketch, Version 2 will be a significant redesign focused on user experience and creative collaboration with the AI.

### Key Features & Concepts:

1.  **Simplified Prompt System:**
    *   The 16-knob interface will be replaced by a minimalist three-word prompt system, allowing for more flexible and creative musical inputs.

2.  **Creative Generation Modes:**
    *   **Loop Mode ("stay here"):** Maintains a consistent musical style based on the user's prompts.
    *   **Drift/Surprise Mode ("drift around", "surprise me"):** Empowers the AI to creatively evolve the music, introduce new elements, and explore related sonic landscapes, making the experience more interactive and less predictable.

3.  **Enhanced User Experience:**
    *   **Dark/Light Mode:** For user comfort and personalization.
    *   **Save & Playlist ("like to save"):** A core feature allowing users to save their favorite generated pieces to a personal playlist.
    *   **Centralized Menu:** For accessing playlists and other application settings.

4.  **Support Model:**
    *   Includes a mechanism for users to support the developer.
