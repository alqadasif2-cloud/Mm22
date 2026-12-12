import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  const DATA_DIR = path.resolve(process.cwd(), 'data');
  const DATA_FILE = path.join(DATA_DIR, 'cloud_sync.json');

  if (!fs.existsSync(DATA_DIR)) {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    } catch (e) {
      console.warn('Could not create data dir:', e);
    }
  }

  // Cached Yahoo Oil price so frequent Binance polling doesn't hit Yahoo rate limits
  let cachedOil: { price: number; high: number; low: number; change: number } | null = null;
  let lastOilFetch = 0;

  // Live Commodities: Gold & Silver Live Prices from Binance (XAUUSDT & XAGUSDT) + Oil from Yahoo Finance
  app.get('/api/commodities', async (_req, res) => {
    try {
      const headers = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' };
      const now = Date.now();
      const shouldFetchOil = !cachedOil || now - lastOilFetch > 20000;

      const [
        goldTickerRes,
        goldBookRes,
        paxgSpotRes,
        silverTickerRes,
        silverBookRes,
        oilRes,
      ] = await Promise.allSettled([
        fetch('https://fapi.binance.com/fapi/v1/ticker/24hr?symbol=XAUUSDT', { headers }).then(r => r.json()),
        fetch('https://fapi.binance.com/fapi/v1/ticker/bookTicker?symbol=XAUUSDT', { headers }).then(r => r.json()),
        fetch('https://api.binance.com/api/v3/ticker/24hr?symbol=PAXGUSDT', { headers }).then(r => r.json()),
        fetch('https://fapi.binance.com/fapi/v1/ticker/24hr?symbol=XAGUSDT', { headers }).then(r => r.json()),
        fetch('https://fapi.binance.com/fapi/v1/ticker/bookTicker?symbol=XAGUSDT', { headers }).then(r => r.json()),
        shouldFetchOil
          ? fetch('https://query1.finance.yahoo.com/v8/finance/chart/CL=F?interval=1d&range=5d', { headers }).then(r => r.json())
          : Promise.resolve(null),
      ]);

      const results: Record<string, { price: number; bid?: number; ask?: number; high: number; low: number; change: number; source?: string }> = {};

      // Gold (XAUUSDm) from Binance XAUUSDT live bid/ask/lastPrice with PAXGUSDT spot fallback
      const goldTicker = goldTickerRes.status === 'fulfilled' ? goldTickerRes.value : null;
      const goldBook = goldBookRes.status === 'fulfilled' ? goldBookRes.value : null;
      const goldBid = parseFloat(goldBook?.bidPrice || goldTicker?.lastPrice || '0');
      const goldAsk = parseFloat(goldBook?.askPrice || '0');
      const goldLast = parseFloat(goldTicker?.lastPrice || '0') || goldBid;

      if (goldLast > 0) {
        results['XAUUSDm'] = {
          price: goldBid > 0 ? goldBid : goldLast,
          bid: goldBid > 0 ? goldBid : goldLast,
          ask: goldAsk > 0 ? goldAsk : undefined,
          high: parseFloat(goldTicker?.highPrice || '0') || goldLast,
          low: parseFloat(goldTicker?.lowPrice || '0') || goldLast,
          change: parseFloat(goldTicker?.priceChangePercent || '0') || 0,
          source: 'Binance Live',
        };
      } else if (paxgSpotRes.status === 'fulfilled' && paxgSpotRes.value?.lastPrice) {
        const p = paxgSpotRes.value;
        const price = parseFloat(p.bidPrice || p.lastPrice);
        const ask = parseFloat(p.askPrice || '0');
        if (price > 0) {
          results['XAUUSDm'] = {
            price,
            bid: price,
            ask: ask > 0 ? ask : undefined,
            high: parseFloat(p.highPrice || '0') || price,
            low: parseFloat(p.lowPrice || '0') || price,
            change: parseFloat(p.priceChangePercent || '0') || 0,
            source: 'Binance Spot',
          };
        }
      }

      // Silver (XAGUSDm) from Binance XAGUSDT live bid/ask/lastPrice
      const silverTicker = silverTickerRes.status === 'fulfilled' ? silverTickerRes.value : null;
      const silverBook = silverBookRes.status === 'fulfilled' ? silverBookRes.value : null;
      const silverBid = parseFloat(silverBook?.bidPrice || silverTicker?.lastPrice || '0');
      const silverAsk = parseFloat(silverBook?.askPrice || '0');
      const silverLast = parseFloat(silverTicker?.lastPrice || '0') || silverBid;

      if (silverLast > 0) {
        results['XAGUSDm'] = {
          price: silverBid > 0 ? silverBid : silverLast,
          bid: silverBid > 0 ? silverBid : silverLast,
          ask: silverAsk > 0 ? silverAsk : undefined,
          high: parseFloat(silverTicker?.highPrice || '0') || silverLast,
          low: parseFloat(silverTicker?.lowPrice || '0') || silverLast,
          change: parseFloat(silverTicker?.priceChangePercent || '0') || 0,
          source: 'Binance Live',
        };
      }

      if (shouldFetchOil && oilRes.status === 'fulfilled' && oilRes.value?.chart?.result?.[0]?.meta) {
        const m = oilRes.value.chart.result[0].meta;
        cachedOil = {
          price: m.regularMarketPrice,
          high: m.regularMarketDayHigh || m.fiftyTwoWeekHigh || m.regularMarketPrice,
          low: m.regularMarketDayLow || m.fiftyTwoWeekLow || m.regularMarketPrice,
          change: m.regularMarketChangePercent || 0,
        };
        lastOilFetch = now;
      }

      if (cachedOil) {
        results['USOILm'] = { ...cachedOil, source: 'NYMEX Live' };
      }

      res.json(results);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      res.status(500).json({ error: msg });
    }
  });

  // Persistent Sync API
  app.get('/api/sync', (req, res) => {
    try {
      const clientId = (req.query.clientId as string) || 'default';
      if (fs.existsSync(DATA_FILE)) {
        const raw = fs.readFileSync(DATA_FILE, 'utf-8');
        const allData = JSON.parse(raw);
        if (allData[clientId]) {
          return res.json({ success: true, data: allData[clientId] });
        }
      }
      res.json({ success: true, data: null });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      res.status(500).json({ success: false, error: msg });
    }
  });

  app.post('/api/sync', (req, res) => {
    try {
      const { clientId = 'default', accounts, positions, historyDeals } = req.body;
      let allData: Record<string, unknown> = {};
      if (fs.existsSync(DATA_FILE)) {
        try {
          allData = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
        } catch {
          allData = {};
        }
      }
      allData[clientId] = {
        accounts,
        positions,
        historyDeals,
        updatedAt: new Date().toISOString(),
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(allData, null, 2), 'utf-8');
      res.json({ success: true, timestamp: new Date().toISOString() });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      res.status(500).json({ success: false, error: msg });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(process.cwd(), 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(process.cwd(), 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MT5 Server running at http://localhost:${PORT}`);
  });
}

startServer();
