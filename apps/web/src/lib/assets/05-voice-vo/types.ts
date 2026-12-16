export interface VoiceProfile {
  id: string;
  name: string;
  category: string;
  description: string;
  sampleAudioUrl: string;
  gender: 'male' | 'female';
  tone: string;
  commercialAllowed: boolean;
  tierNote: string;
}
