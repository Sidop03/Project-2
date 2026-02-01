// shared/types.ts
export type PageId = '/' | '/products' | '/about' | '/contact';

export interface TransitionPayload {
  from: PageId;
  to: PageId;
}

export interface PredictionResponse {
  nextLikelyPage: PageId | null;
  probability: number;
}