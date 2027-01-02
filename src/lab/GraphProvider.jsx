import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { fetchJson } from './fetchJson.mjs';

const GraphContext = createContext(null);

export const STAGE_COLOR = {
  Hot: '#ef4444', Rising: '#f59e0b', Classic: '#10b981',
  Mature: '#3b82f6', Declining: '#a78bfa', Abandoned: '#7d7d7d',
};

export function GraphProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', graph: null, stats: null, error: null });
  const [round, setRound] = useState(0);
  // Memoised: a new object on every render would redraw the whole map.
  const value = useMemo(() => ({
    ...state,
    retry: () => { setState({ status: 'loading', error: null }); setRound((n) => n + 1); },
  }), [state]);

  // The app has started, so the "taking longer than usual" note in index.html can go.
  useEffect(() => { document.getElementById('slow-start')?.remove(); }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // graph.json is pre-computed by scripts/precompute.mjs — nodes already have
        // community assignments, PageRank, and force-simulation positions baked in.
        const load = (fresh) => fetchJson('/data/graph.json', {
          fresh,
          onRetry: () => { if (!cancelled) setState({ status: 'loading', retrying: true, error: null }); },
        });
        let data = await load(false);
        // A copy the browser kept from before the flat map has no positions: get the current one.
        if (!data.map) data = await load(true);
        const { nodes, links, stats, communities, map, computed_at } = data;

        if (!cancelled) {
          setState({ status: 'ready', nodes, links, stats, communities, map, computed_at, error: null });
        }
      } catch (err) {
        const error = err.status === 404
          ? 'graph.json not found (404) — run npm run precompute'
          : `The map data did not arrive (${err.message}).`;
        if (!cancelled) setState({ status: 'error', error });
      }
    })();
    return () => { cancelled = true; };
  }, [round]);

  return <GraphContext.Provider value={value}>{children}</GraphContext.Provider>;
}

export function useGraph() {
  const ctx = useContext(GraphContext);
  if (!ctx) throw new Error('useGraph must be inside GraphProvider');
  return ctx;
}
