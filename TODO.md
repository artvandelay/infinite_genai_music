# TODO - Infinite GenAI Music Generator

## 🎵 Music API Research & Evaluation

### Current Status: Hugging Face MusicGen
- ✅ Implemented in minimal branch
- ✅ Working with 3-word prompt system
- ⚠️ Limited to 10-30 second clips
- ⚠️ No real-time streaming capabilities

### Music API Comparison

#### **Hugging Face MusicGen** (Current)
**Pros:**
- ✅ Free tier available 
- ✅ Open source and well-documented
- ✅ Good quality for instrumental music
- ✅ Easy API integration
- ✅ No waitlists or approval process

**Cons:**
- ❌ Limited to 10-30 second clips
- ❌ No real-time streaming (one-shot generation)
- ❌ Less control over specific musical elements
- ❌ Can be slow during peak usage

#### **Suno AI** (Premium Option)
**Pros:**
- ✅ Best quality output
- ✅ Full song generation
- ✅ Vocals + instruments
- ✅ Professional music quality

**Cons:**
- ❌ Expensive pricing
- ❌ Limited API access
- ❌ Waitlist for API access

#### **Mubert API** (Real-time Option)
**Pros:**
- ✅ Real-time streaming capabilities
- ✅ Designed specifically for applications
- ✅ Continuous generation without gaps
- ✅ Good for background/ambient music
- ✅ Multiple genre support

**Cons:**
- ❌ More focused on ambient/electronic genres
- ❌ Less control over specific musical elements

#### **AIVA** (Classical/Orchestral)
**Pros:**
- ✅ Excellent for orchestral and cinematic music
- ✅ Professional composition quality
- ✅ Good API documentation

**Cons:**
- ❌ Limited to classical/orchestral genres
- ❌ Not suitable for modern/electronic music

#### **Stable Audio** (Stability AI)
**Pros:**
- ✅ Good balance of quality and cost
- ✅ Sound effects + music generation
- ✅ Decent API access

**Cons:**
- ❌ Newer platform, less proven
- ❌ Limited track record

### **Recommendation**
1. **Short-term**: Continue with **Hugging Face** for prototyping and development
2. **Medium-term**: Evaluate **Mubert API** for real-time streaming capabilities
3. **Long-term**: Consider **Suno AI** when API access becomes more available

---

## 🔄 Integration Features from Version 1 (Main Branch)

### **High Priority Features**

#### 1. Real-time Audio Analysis & Visualization
- **From V1**: `AudioAnalyser.ts` - Real-time audio level monitoring
- **For V2**: Add visual feedback during music playback
- **Implementation**: Audio level visualization with Swiss watch aesthetics

#### 2. MIDI Controller Support
- **From V1**: `MidiDispatcher.ts` - Complete MIDI integration
- **For V2**: Map physical knobs to the 3-word inputs
- **Implementation**: Allow MIDI control of word selection and mode switching

#### 3. Robust Audio Buffering System
- **From V1**: Buffer management with 2-second network latency handling
- **For V2**: Smooth audio playback without gaps between generations
- **Implementation**: Queue system for seamless Loop/Drift mode continuation

#### 4. Error Handling & Reconnection Logic
- **From V1**: Comprehensive error states and automatic reconnection
- **For V2**: Graceful handling of API failures and network issues
- **Implementation**: Smart retry logic with user feedback

### **Medium Priority Features**

#### 5. Toast Notification System
- **From V1**: `ToastMessage.ts` - User feedback system
- **For V2**: Swiss watch styled notifications for errors and status
- **Implementation**: Elegant, minimalist toast notifications

#### 6. LocalStorage Persistence
- **From V1**: Save user preferences and prompts
- **For V2**: Remember favorite word combinations and mode preferences
- **Implementation**: Store user's creative sessions

#### 7. Enhanced Playback Controls
- **From V1**: `PlayPauseButton.ts` - Advanced playback states
- **For V2**: Better status indicators and control feedback
- **Implementation**: Visual playback state with loading/playing/paused states

### **Low Priority Features**

#### 8. Content Filtering & Safety
- **From V1**: Prompt filtering with AI-powered content safety
- **For V2**: Ensure generated music meets content guidelines
- **Implementation**: Filter inappropriate or copyrighted content

#### 9. Export & Download Capabilities
- **New Feature**: Save generated music clips locally
- **Implementation**: Download as MP3/WAV with metadata

#### 10. Advanced Prompt Engineering
- **From V1**: Sophisticated prompt construction
- **For V2**: Better prompts for each mode (Loop, Drift, Surprise)
- **Implementation**: Mode-specific prompt optimization

---

## 🎯 Immediate Next Steps

### Phase 1: API Enhancement
- [ ] Research Mubert API integration
- [ ] Compare real-time streaming capabilities
- [ ] Test API quality and latency
- [ ] Implement fallback API system

### Phase 2: Core Feature Integration
- [ ] Port AudioAnalyser from V1 to V2
- [ ] Implement audio visualization with Swiss aesthetics
- [ ] Add robust error handling system
- [ ] Implement audio buffering for seamless playback

### Phase 3: User Experience
- [ ] Add toast notification system
- [ ] Implement LocalStorage for user preferences
- [ ] Add MIDI controller support
- [ ] Enhance playback controls

### Phase 4: Polish & Production
- [ ] Add export/download functionality
- [ ] Implement content filtering
- [ ] Performance optimization
- [ ] Comprehensive testing framework

---

## 📝 Technical Notes

### Current Architecture
- **Frontend**: TypeScript + Lit Elements
- **Music API**: Hugging Face MusicGen
- **Text Suggestions**: OpenRouter + Claude 3.5 Sonnet
- **Build System**: Vite with HMR
- **Styling**: CSS Custom Properties (Swiss watch design system)

### Key Files to Port from V1
- `utils/AudioAnalyser.ts` - Real-time audio analysis
- `utils/MidiDispatcher.ts` - MIDI controller integration
- `components/ToastMessage.ts` - User notification system
- `utils/audio.ts` - Audio processing utilities
- `utils/throttle.ts` - Performance optimization

### Design Considerations
- Maintain Swiss watch aesthetic in all new features
- Ensure seamless integration with 3-word prompt system
- Keep minimalist interface while adding functionality
- Preserve luxury interaction animations and transitions

---

*Last Updated: August 27, 2025*  
*Branch: minimal (Version 2)*  
*Status: Development*
