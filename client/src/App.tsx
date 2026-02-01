import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useTracker } from './hooks/useTracker';
import { usePrefetcher } from './hooks/usePrefetcher';
import { Layout } from './components/Layout';
import { DemoPage } from './pages/DemoStore';
import { Dashboard } from './pages/Dashboard';
import { Research } from './pages/Research';

const AppContent = () => {
  useTracker();     
  const prediction = usePrefetcher();

  return (
    <Layout>
      {prediction && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-6 py-4 rounded-lg shadow-xl z-50 animate-bounce">
          <div className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">AI Prediction</div>
          <div className="flex items-center gap-2">
            <span>Pre-loading:</span>
            <span className="text-brand-400 font-bold">{prediction}</span>
          </div>
        </div>
      )}

      <Routes>
        <Route path="/" element={<DemoPage title="Latest Arrivals" />} />
        <Route path="/products" element={<DemoPage title="Our Products" />} />
        <Route path="/about" element={<DemoPage title="About Us" />} />
        <Route path="/contact" element={<DemoPage title="Contact Support" />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/research" element={<Research />} />
      </Routes>
    </Layout>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}