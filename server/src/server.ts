import http from 'http';

const PORT = 3001;

// --- MARKOV BRAIN ---
const transitions = new Map<string, Map<string, number>>();

// Seed Data (Initial Training)
const seed = new Map<string, number>();
seed.set('/products', 5);
seed.set('/about', 2);
transitions.set('/', seed);

// ... (learn aur predict functions same rahenge) ...
const learn = (from: string, to: string) => {
  if (!from || !to || from === to) return;
  if (!transitions.has(from)) transitions.set(from, new Map());
  const destinations = transitions.get(from)!;
  destinations.set(to, (destinations.get(to) || 0) + 1);
  console.log(`[Learned] ${from} -> ${to}`);
};

const predict = (current: string): string | null => {
  const destinations = transitions.get(current);
  if (!destinations) return null;
  let likelyNext = null, maxCount = -1;
  for (const [page, count] of destinations.entries()) {
    if (count > maxCount) { maxCount = count; likelyNext = page; }
  }
  return likelyNext;
};

const server = http.createServer((req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  const url = new URL(req.url || '', `http://localhost:${PORT}`);
  const path = url.pathname;

  // --- API ROUTES ---

  // 1. STATS API (FOR DASHBOARD - NO HARDCODING)
  if (path === '/stats') {
    let totalTransitions = 0;
    const graphData: any[] = [];

    // Asli Data Calculate karo
    transitions.forEach((destinations, source) => {
      let sourceTotal = 0;
      destinations.forEach((count) => {
        sourceTotal += count;
        totalTransitions += count;
      });
      // Graph ke liye data: Source Page aur Total Visits us page se
      graphData.push({ name: source, visits: sourceTotal });
    });

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      totalLearned: totalTransitions,
      activeNodes: transitions.size,
      graphData: graphData
    }));
  }

  // 2. DATA API
  else if (path === '/api/data') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: `Content loaded for ${url.searchParams.get('page')}` }));
  } 
  
  // 3. PREDICT API
  else if (path === '/predict') {
    const current = url.searchParams.get('current');
    const prediction = current ? predict(current) : null;
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ nextLikelyPage: prediction }));
  }
  
  // 4. TRACK API
  else if (path === '/track' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const { from, to } = JSON.parse(body);
        learn(from, to);
        res.writeHead(200); res.end();
      } catch (e) { res.writeHead(400); res.end(); }
    });
  }
  else {
    res.writeHead(404); res.end();
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🧠 INTELLIGENT SERVER running on http://127.0.0.1:${PORT}`);
});