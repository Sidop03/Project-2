import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Activity, Share2, Database } from 'lucide-react';

const API_BASE = 'http://127.0.0.1:3001';

export const Dashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [loadTime, setLoadTime] = useState<number>(0);

  useEffect(() => {
    const start = Date.now();
    fetch(`${API_BASE}/stats`)
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoadTime(Date.now() - start);
      })
      .catch(err => console.error("Stats error:", err));
  }, []);

  // Fallback agar server abhi start hua hai
  const chartData = stats?.graphData || [{ name: 'Waiting for Data...', visits: 0 }];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Live System Analytics</h1>
          <p className="text-slate-500">Real-time visualization of the Markov State Matrix.</p>
        </div>
        <div className="flex flex-col items-end gap-2">
           <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg text-sm font-bold shadow-sm">
            System Status: ONLINE
          </div>
          <span className="text-xs font-mono text-slate-400">Sync Latency: {loadTime}ms</span>
        </div>
      </div>

      {/* Real Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <div className="text-slate-500 text-sm font-medium uppercase">Total Transitions Learned</div>
            <Activity className="w-5 h-5 text-brand-500" />
          </div>
          <div className="text-4xl font-bold text-slate-900">{stats?.totalLearned || 0}</div>
          <div className="text-xs text-slate-400 mt-1">Updates in real-time on navigation</div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <div className="text-slate-500 text-sm font-medium uppercase">Active State Nodes</div>
            <Share2 className="w-5 h-5 text-brand-500" />
          </div>
          <div className="text-4xl font-bold text-slate-900">{stats?.activeNodes || 0}</div>
          <div className="text-xs text-slate-400 mt-1">Unique pages visited</div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <div className="text-slate-500 text-sm font-medium uppercase">Memory Usage</div>
            <Database className="w-5 h-5 text-brand-500" />
          </div>
          <div className="text-4xl font-bold text-slate-900">~{JSON.stringify(stats || {}).length} B</div>
          <div className="text-xs text-slate-400 mt-1">Lightweight Matrix Structure</div>
        </div>
      </div>

      {/* Real Data Chart */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-96">
        <h3 className="text-lg font-semibold mb-6">Transition Weight Distribution (Real Data)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="visits" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Outgoing Transitions" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};