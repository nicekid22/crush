export type Tone = 'fun' | 'flirt' | 'serious';

export interface Analysis {
  id: string;
  timestamp: number;
  imageUri: string;
  context: string;
  tone: Tone;
  openers: {
    comment: string;
    story_reply: string;
    dm: string;
  };
}

export interface AnalyzeRequest {
  image: string; // base64
  context: string;
  tone: Tone;
}

export interface AnalyzeResponse {
  success: boolean;
  openers: {
    comment: string;
    story_reply: string;
    dm: string;
  };
  error?: string;
}

export interface OnboardingSlide {
  id: number;
  title: string;
  description: string;
  Icon: React.ComponentType<{ color?: string; size?: number }>;
}

export interface NavigationParams {
  Home: undefined;
  Results: { analysis: Analysis };
  History: undefined;
  Onboarding: undefined;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  imageUri: string;
  tone: Tone;
  openers: {
    comment: string;
    story_reply: string;
    dm: string;
  };
}
