import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const API_BASE = 'http://127.0.0.1:3001';

export const usePrefetcher = () => {
  const location = useLocation();
  const [prediction, setPrediction] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrediction = async () => {
      try {
        // Direct request to backend
        const res = await fetch(`${API_BASE}/predict?current=${location.pathname}`);
        const data = await res.json();
        
        if (data.nextLikelyPage) {
          console.log(`🔮 Prediction: User will likely go to ${data.nextLikelyPage}`);
          setPrediction(data.nextLikelyPage);
          
          // Prefetch using direct URL
          const prefetchUrl = `${API_BASE}/api/data?page=${data.nextLikelyPage}`;
          fetch(prefetchUrl)
            .then(() => console.log(`⚡ Prefetched data for ${data.nextLikelyPage}`))
            .catch(err => console.error('Prefetch failed', err));
        }
      } catch (e) {
        // Silent fail (Server might be offline)
      }
    };

    fetchPrediction();
  }, [location]);

  return prediction;
};