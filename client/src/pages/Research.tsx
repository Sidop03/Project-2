import React, { useEffect, useState } from 'react';

// DIRECT CONNECTION URL
const API_BASE = 'http://127.0.0.1:3001';

export const Research = () => {
  const [loadTime, setLoadTime] = useState<number | null>(null);

  useEffect(() => {
    const start = Date.now();
    
    // Fetch data specifically for the Research page to calculate load time
    fetch(`${API_BASE}/api/data?page=/research`)
      .then(res => res.json())
      .then(() => {
        const time = Date.now() - start;
        setLoadTime(time);
      })
      .catch(err => console.error("Research page load error:", err));
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header with Load Time Badge */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Literature Review & Research Gaps</h1>
          <p className="text-slate-600">Analysis of 50+ Journal Articles on Latency Reduction.</p>
        </div>

        {/* Added: Status & Load Time Badges */}
        <div className="flex flex-col items-end gap-2">
           <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg text-sm font-bold shadow-sm">
            System Status: ONLINE
          </div>
          {loadTime !== null && (
            <span className={`text-xs font-mono px-2 py-1 rounded border ${
                loadTime < 50 ? 'bg-green-100 text-green-700 border-green-200' : 'bg-slate-100 text-slate-500 border-slate-200'
            }`}>
               Load Time: {loadTime}ms
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-semibold text-red-600 mb-4">⚠️ Identified Research Gaps</h2>
          <ul className="space-y-3">
            {["Static rules fail for dynamic users.", "Existing ML models are too heavy.", "Over-fetching wastes bandwidth."].map((gap, i) => (
              <li key={i} className="flex gap-3 text-slate-700"><span className="font-bold text-red-600">{i + 1}.</span> {gap}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-semibold text-green-600 mb-4">🎯 Project Objectives</h2>
          <ul className="space-y-3">
            {["Design Markov Chain model.", "Achieve < 50ms Latency.", "Implement Node.js & React hybrid."].map((obj, i) => (
              <li key={i} className="flex gap-3 text-slate-700"><span className="font-bold text-green-600">✓</span> {obj}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};