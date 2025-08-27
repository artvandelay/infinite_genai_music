/**
 * Audio utility functions for decoding and processing audio data.
 * Adapted from Version 1 implementation.
 */

/**
 * Decode base64 encoded audio data.
 */
export function decode(base64Data: string): ArrayBuffer {
  const binaryString = atob(base64Data);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Decode audio data into an AudioBuffer.
 */
export async function decodeAudioData(
  arrayBuffer: ArrayBuffer,
  audioContext: AudioContext,
  sampleRate: number,
  channels: number
): Promise<AudioBuffer> {
  try {
    // Try the standard decodeAudioData first
    return await audioContext.decodeAudioData(arrayBuffer);
  } catch (error) {
    // If that fails, try manual decoding for raw PCM data
    return decodeRawPCM(arrayBuffer, audioContext, sampleRate, channels);
  }
}

/**
 * Decode raw PCM audio data into an AudioBuffer.
 */
function decodeRawPCM(
  arrayBuffer: ArrayBuffer,
  audioContext: AudioContext,
  sampleRate: number,
  channels: number
): AudioBuffer {
  const dataView = new DataView(arrayBuffer);
  const numSamples = arrayBuffer.byteLength / (2 * channels); // 16-bit samples
  
  const audioBuffer = audioContext.createBuffer(channels, numSamples, sampleRate);
  
  for (let channel = 0; channel < channels; channel++) {
    const channelData = audioBuffer.getChannelData(channel);
    
    for (let i = 0; i < numSamples; i++) {
      const sampleIndex = (i * channels + channel) * 2; // 2 bytes per sample
      const sample = dataView.getInt16(sampleIndex, true); // little endian
      channelData[i] = sample / 32768; // Convert to float [-1, 1]
    }
  }
  
  return audioBuffer;
}
