# Infinit AI Music Generator

A real-time AI music generation system that allows users to control music creation through weighted prompts and MIDI controllers.

## Project Overview

This is a sophisticated real-time AI music generator that uses Google's Gemini AI with MIDI control.

### Current Version (Google Studio - Working)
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

**Prerequisites:** Node.js

```bash
cd version1-google-studio/chill-music-generator-promptdj-midi/
npm install
# Set GEMINI_API_KEY in .env.local
npm run dev
```

## Technical Insights

### Key Components Analysis
- **Audio Pipeline**: AudioContext → GainNode → AudioAnalyser → Destination
- **MIDI Integration**: Full Web MIDI API implementation with device selection
- **State Management**: Reactive updates using Lit Element properties
- **Error Handling**: Comprehensive error states and user feedback
- **Performance**: Optimized rendering with throttled background updates

### Technical Implementation Details
- Uses streaming audio with buffer management (2-second buffer for network latency)
- Implements throttled prompt updates (200ms) to prevent API spam
- Stores user preferences in localStorage
- Handles connection errors gracefully with automatic reconnection
- Uses radial gradients for visual feedback based on prompt weights
- MIDI CC values mapped to 0-2 range for prompt weights

## Notes for Agent

This main branch contains the working Version 1 implementation from Google Studio. The code is fully functional and can be run locally with the proper API key setup. For experimental features and alternative implementations, check other branches.