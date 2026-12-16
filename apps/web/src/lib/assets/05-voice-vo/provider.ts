import type { VoiceProfile } from './types';

export const VOICE_PROFILES: VoiceProfile[] = [
  {
    id: 'voice-adam',
    name: 'Adam (Documentary & Deep)',
    category: 'Documentary',
    description: 'Deep, resonant authority for true crime, history, and tech essays.',
    sampleAudioUrl: '/audio/pop.wav',
    gender: 'male',
    tone: 'Deep Authority',
    commercialAllowed: true,
    tierNote: 'Paid tier unlocks full commercial rights. Free tier = non-commercial (10k chars/mo).'
  },
  {
    id: 'voice-marcus',
    name: 'Marcus (Viral Hook & Energetic)',
    category: 'TikTok / Reels',
    description: 'Punchy, dynamic cadence designed to stop scrolling in the first 0.5s.',
    sampleAudioUrl: '/audio/pop.wav',
    gender: 'male',
    tone: 'Hyper-Engaging',
    commercialAllowed: true,
    tierNote: 'Paid tier unlocks commercial use.'
  },
  {
    id: 'voice-sarah',
    name: 'Sarah (Clean Podcast Host)',
    category: 'Podcast / Narrative',
    description: 'Warm, articulate, studio-recorded narration for explainers and tutorials.',
    sampleAudioUrl: '/audio/pop.wav',
    gender: 'female',
    tone: 'Warm & Articulate',
    commercialAllowed: true,
    tierNote: 'Paid tier unlocks commercial use.'
  },
  {
    id: 'voice-elena',
    name: 'Elena (Storyteller & Cinematic)',
    category: 'Cinematic',
    description: 'Atmospheric, emotive voice suited for luxury, travel, and personal reels.',
    sampleAudioUrl: '/audio/pop.wav',
    gender: 'female',
    tone: 'Cinematic & Soft',
    commercialAllowed: true,
    tierNote: 'Paid tier unlocks commercial use.'
  }
];

export class VoiceProvider {
  public getVoices(): VoiceProfile[] {
    return VOICE_PROFILES;
  }
}

export const voiceProvider = new VoiceProvider();
