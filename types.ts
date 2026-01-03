
export interface PlantAnalysis {
  plantName: string;
  healthStatus: 'Healthy' | 'Stressed' | 'Diseased' | 'Unknown';
  diagnosis: string;
  confidenceScore: number;
  symptoms: string[];
  cures: {
    action: string;
    details: string;
  }[];
  precautions: string[];
  expertNote: string;
}

export type ViewMode = 'landing' | 'ai-analysis' | 'expert-consult';

export interface AppState {
  image: string | null;
  analysis: PlantAnalysis | null;
  loading: boolean;
  error: string | null;
  viewMode: ViewMode;
}
