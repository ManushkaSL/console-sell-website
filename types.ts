
export type ControllerColor = 'white' | 'midnight' | 'cosmic';

export interface ProductFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface GeminiAnalysisResponse {
  features: ProductFeature[];
  tagline: string;
}
