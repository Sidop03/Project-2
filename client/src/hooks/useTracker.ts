import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const API_BASE = 'http://127.0.0.1:3001';

export const useTracker = () => {
  const location = useLocation();
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    const currentPath = location.pathname;
    const prevPath = prevPathRef.current;

    if (prevPath && prevPath !== currentPath) {
      // Send tracking data
      fetch(`${API_BASE}/track`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: prevPath, to: currentPath }),
      }).catch(err => console.log("Tracking Error:", err));
    }

    prevPathRef.current = currentPath;
  }, [location]);
};