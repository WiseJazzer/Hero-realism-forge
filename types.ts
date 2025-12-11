export enum ShotType {
  FACE = 'Close-up Face',
  TORSO = 'Waist-up / Torso',
  FULL_BODY = 'Full Body'
}

export enum AspectRatio {
  SQUARE = '1:1',
  LANDSCAPE = '16:9',
  PORTRAIT = '9:16',
  PORTRAIT_ALT = '3:4',
  LANDSCAPE_ALT = '4:3'
}

export interface GenerationParams {
  image: File;
  description: string;
  shotType: ShotType;
  aspectRatio: AspectRatio;
}

export interface GenerationResult {
  imageUrl: string;
  promptUsed: string;
}

export interface AppState {
  isGenerating: boolean;
  error: string | null;
  result: GenerationResult | null;
}
