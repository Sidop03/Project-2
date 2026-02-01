import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Loader2, AlertTriangle, RefreshCw, Info, Mail } from 'lucide-react';

// DIRECT CONNECTION URL
const API_BASE = 'http://127.0.0.1:3001';

const ProductCard = ({ id }: { id: number }) => (
  <div className="group bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-md transition-all">
    <div className="h-48 bg-slate-100 flex items-center justify-center text-slate-300">
      Product Image {id}
    </div>
    <div className="p-4">
      <h3 className="font-semibold text-slate-800">Premium Item {id}</h3>
      <p className="text-sm text-slate-500 mt-1">High-quality component for system design.</p>
      <div className="flex justify-between items-center mt-4">
        <span className="font-bold text-brand-600">$199.00</span>
        <button className="bg-brand-50 text-brand-600 px-3 py-1 rounded text-sm font-medium group-hover:bg-brand-600 group-hover:text-white transition-colors">
          View
        </button>
      </div>
    </div>
  </div>
);

const AboutContent = () => (
  <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
    <div className="flex items-center gap-3 mb-6">
      <div className="p-3 bg-blue-100 rounded-full text-blue-600">
        <Info className="w-6 h-6" />
      </div>
      <h2 className="text-2xl font-bold text-slate-900">Project Scope & Methodology</h2>
    </div>
    <div className="prose text-slate-600 max-w-none space-y-4">
      <p>
        This application demonstrates a <strong>Zero-Latency Navigation System</strong> utilizing a 
        First-Order Markov Chain model. Unlike traditional SPAs that fetch data <em>after</em> a click, 
        this system predicts the next likely page and fetches data <em>before</em> the user acts.
      </p>
      <h3 className="text-lg font-semibold text-slate-800">How it works:</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Tracking:</strong> User movements are recorded (e.g., Home → Products).</li>
        <li><strong>Learning:</strong> The Node.js server updates a Transition Probability Matrix in real-time.</li>
        <li><strong>Prediction:</strong> When a user lands on a page, the server calculates the highest probability next step.</li>
        <li><strong>Prefetching:</strong> If probability {'>'} 30%, data is pre-loaded into the browser cache.</li>
      </ul>
    </div>
  </div>
);

const ContactContent = () => (
  <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm max-w-2xl mx-auto text-center">
    <div className="p-4 bg-green-100 rounded-full text-green-600 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
      <Mail className="w-8 h-8" />
    </div>
    <h2 className="text-2xl font-bold text-slate-900 mb-2">Contact Research Team</h2>
    <p className="text-slate-500 mb-8">For questions regarding the Markov Implementation or Benchmarks.</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
      <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
        <span className="text-xs font-bold text-slate-400 uppercase">Email</span>
        <div className="font-medium text-slate-800">research@vit.ac.in</div>
      </div>
      <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
        <span className="text-xs font-bold text-slate-400 uppercase">Supervisor</span>
        <div className="font-medium text-slate-800">Prof. [Guide Name]</div>
      </div>
    </div>
  </div>
);

export const DemoPage = ({ title }: { title: string }) => {
  const [data, setData] = useState<{ message: string; time: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setData(null);
    setError(null);
    const start = Date.now();
    const safePage = encodeURIComponent(location.pathname);

    fetch(`${API_BASE}/api/data?page=${safePage}`)
      .then(res => {
        if (!res.ok) throw new Error(`Server Error: ${res.status}`);
        return res.json();
      })
      .then(d => {
        const time = Date.now() - start;
        setData({ message: d.message, time: time });
      })
      .catch(err => {
        console.error("Fetch failed:", err);
        setError(err.message || "Failed to connect");
      });
  }, [location.pathname]);

  if (error) return (
    <div className="h-96 flex flex-col items-center justify-center text-red-500 space-y-3">
      <AlertTriangle className="w-10 h-10" />
      <p>Unable to connect to server.</p>
      <button onClick={() => window.location.reload()} className="text-sm underline">Retry</button>
    </div>
  );

  if (!data) return (
    <div className="h-96 flex flex-col items-center justify-center text-slate-400">
      <Loader2 className="w-10 h-10 animate-spin mb-4 text-brand-500" />
      <p>Fetching content...</p>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
        <span className={`text-xs font-mono px-2 py-1 rounded border ${
            data.time < 50 ? 'bg-green-100 text-green-700 border-green-200' : 'bg-slate-100 text-slate-500 border-slate-200'
        }`}>
           Load Time: {data.time}ms
        </span>
      </div>
      
      {/* DYNAMIC CONTENT SWITCHING */}
      {location.pathname === '/about' ? (
        <AboutContent />
      ) : location.pathname === '/contact' ? (
        <ContactContent />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <ProductCard key={i} id={i} />
          ))}
        </div>
      )}
    </div>
  );
};