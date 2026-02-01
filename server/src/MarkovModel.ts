// Import hata diya taaki path ka error na aaye
// import { PageId } from "../../shared/types"; 

export class MarkovModel {
  // Graph: Source -> { Destination -> Count }
  private transitionMatrix: Map<string, Map<string, number>>;

  constructor() {
    this.transitionMatrix = new Map();
  }

  // Train the model
  learn(from: string, to: string) {
    if (!from || !to) return; // Basic validation added

    if (!this.transitionMatrix.has(from)) {
      this.transitionMatrix.set(from, new Map());
    }
    
    const destinations = this.transitionMatrix.get(from)!;
    const currentCount = destinations.get(to) || 0;
    destinations.set(to, currentCount + 1);
    
    console.log(`[Learned] ${from} -> ${to} (Count: ${currentCount + 1})`);
  }

  // Predict the next step
  predict(current: string): string | null {
    const destinations = this.transitionMatrix.get(current);

    if (!destinations) return null;

    let likelyNext = null;
    let maxCount = -1;
    let totalTransitions = 0;

    // Calculate probabilities
    for (const [page, count] of destinations.entries()) {
      totalTransitions += count;
      if (count > maxCount) {
        maxCount = count;
        likelyNext = page;
      }
    }

    // Optional: Only predict if probability > threshold (e.g., 30%)
    if (likelyNext && (maxCount / totalTransitions) > 0.3) {
      return likelyNext;
    }

    return null;
  }
}