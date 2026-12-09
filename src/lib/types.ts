export type Niche = 'home' | 'kitchen' | 'toddler' | 'fashion' | 'beauty';
export type Tone = 'warm' | 'minimal' | 'playful';

export interface Pin {
  id: string;
  slot: number;
  title: string;
  description: string;
  hashtags: string[];
  imageChecklist: string[];
}

export interface Pack {
  id: string;
  keyword: string;
  niche: Niche;
  tone: Tone;
  boardName: string;
  boardDescription: string;
  pins: Pin[];
  createdAt: string;
  source: 'local' | 'cloud';
}

export const NICHES: { value: Niche; label: string }[] = [
  { value: 'home', label: 'Home' },
  { value: 'kitchen', label: 'Kitchen' },
  { value: 'toddler', label: 'Toddler' },
  { value: 'fashion', label: 'Fashion' },
  { value: 'beauty', label: 'Beauty' },
];

export const TONES: { value: Tone; label: string }[] = [
  { value: 'warm', label: 'Warm & cozy' },
  { value: 'minimal', label: 'Minimal' },
  { value: 'playful', label: 'Playful' },
];
