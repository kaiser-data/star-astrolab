import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { fetchJson } from './fetchJson.mjs';

const GraphContext = createContext(null);

export const STAGE_COLOR = {
  Hot: '#ef4444', Rising: '#f59e0b', Classic: '#10b981',
  Mature: '#3b82f6', Declining: '#a78bfa', Abandoned: '#7d7d7d',
};

/**
 * @param sky  true while the full-screen map is open: load the small sky.json first and
 *             graph.json only once the map is drawn, so the two don't share a weak connection.
 */
export function GraphProvider({ sky: skyFirst = false, children }) {
  const [state, setState] = useState({ status: 'loading', graph: null, stats: null, error: null });
  const [round, setRound] = useState(0);
  const [drawn, setDrawn] = useState(false);
  const wantDetails = !skyFirst || drawn;
  // Memoised: a new object on every render would redraw the whole map.
  const value = useMemo(() => ({
    ...state,
    // Only the map can work with the sky alone. For every other page that is still loading,
    // or an error if the full data failed.
    status: state.status === 'sky' && !skyFirst ? (state.error ? 'error' : 'loading') : state.status,
    retry: () => { setState({ status: 'loading', error: null }); setRound((n) => n + 1); },
    onDrawn: () => setDrawn(true),
  }), [state, skyFirst]);

  // The app has started, so the "taking longer than usual" note in index.html can go.
  useEffect(() => { document.getElementById('slow-start')?.remove(); }, []);

  useEffect(() => {
    if (wantDetails) return undefined;
    let cancelled = false;
    fetchJson('/data/sky.json').then(
      (sky) => { if (!cancelled) setState((s) => (s.status === 'ready' ? s : { status: 'sky', sky, error: null })); },
      () => { if (!cancelled) setDrawn(true); }, // no sky: go straight for the full data
    );
    return () => { cancelled = true; };
  }, [wantDetails, round]);

  useEffect(() => {
    if (!wantDetails) return undefined;
    let cancelled = false;
    (async () => {
      try {
        // graph.json is pre-computed by scripts/precompute.mjs — nodes already have
        // community assignments, PageRank, and force-simulation positions baked in.
        const load = (fresh) => fetchJson('/data/graph.json', {
          fresh,
          onRetry: () => { if (!cancelled) setState((s) => (s.status === 'sky' ? s : { status: 'loading', retrying: true, error: null })); },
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
        // A map that is already on screen stays there and says that the details are missing.
        if (!cancelled) setState((s) => (s.status === 'sky' ? { ...s, error } : { status: 'error', error }));
      }
    })();
    return () => { cancelled = true; };
  }, [wantDetails, round]);

  return <GraphContext.Provider value={value}>{children}</GraphContext.Provider>;
}

export function useGraph() {
  const ctx = useContext(GraphContext);
  if (!ctx) throw new Error('useGraph must be inside GraphProvider');
  return ctx;
}
