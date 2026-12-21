import React, { useMemo, useState } from 'react';
import { useGraph } from './GraphProvider';

// Star of the day: one healthy, active, well-connected project, picked by the
// UTC date so every visitor sees the same one and it changes at midnight
// without a rebuild. Drawn among its nearest neighbours in the graph.

const NEIGHBOURS = 7;

function hash(str) {
  let h = 2166136261;
  for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function rng(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const fmt = (n) => (n >= 10000 ? `${(n / 1000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, '')}k` : Number(n).toLocaleString('en-US'));
const pushWord = (d) => (d == null ? '' : d === 0 ? 'today' : d === 1 ? 'yesterday' : `${d} days ago`);
// react-force-graph swaps link ends for node objects once the Map has loaded.
const endId = (e) => (e && typeof e === 'object' ? e.id : e);

function useStar(offset) {
  const { status, nodes, links } = useGraph();
  const index = useMemo(() => {
    if (status !== 'ready') return null;
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const adj = new Map();
    for (const l of links) {
      const a = endId(l.source), b = endId(l.target);
      if (!byId.has(a) || !byId.has(b)) continue;
      if (!adj.has(a)) adj.set(a, []);
      if (!adj.has(b)) adj.set(b, []);
      adj.get(a).push({ w: l.weight, id: b, why: l.shared_topics || [] });
      adj.get(b).push({ w: l.weight, id: a, why: l.shared_topics || [] });
    }
    const pool = nodes
      .filter((n) => (n.health_score ?? 0) >= 65 && (n.stars ?? 0) >= 500
        && (n.days_since_push ?? 999) <= 60
        && (n.description || '').trim().length >= 25
        && (adj.get(n.id)?.length ?? 0) >= 3)
      .sort((a, b) => a.full_name.toLowerCase().localeCompare(b.full_name.toLowerCase()));
    return { byId, adj, pool };
  }, [status, nodes, links]);

  return useMemo(() => {
    if (!index || index.pool.length === 0) return null;
    const d = new Date();
    d.setUTCDate(d.getUTCDate() + offset);
    const key = d.toISOString().slice(0, 10);
    const star = index.pool[hash(`day:${key}`) % index.pool.length];
    const nb = [...index.adj.get(star.id)]
      .sort((a, b) => b.w - a.w)
      .slice(0, NEIGHBOURS)
      .map((e) => ({ ...e, node: index.byId.get(e.id) }));
    return { key, date: d, star, nb };
  }, [index, offset]);
}

function Sky({ dayKey, nb, onSelect }) {
  const W = 640, H = 360, cx = W / 2, cy = H / 2;
  const rand = rng(hash(`sky:${dayKey}`));
  const field = Array.from({ length: 60 }, () => [rand() * W, rand() * H, rand() * 1.1 + 0.3, rand() * 0.35 + 0.08]);
  const maxW = Math.max(...nb.map((x) => x.w));
  const start = rand() * Math.PI * 2;
  const pts = nb.map((x, i) => {
    const a = start + (i * 2 * Math.PI) / nb.length + (rand() - 0.5) * 0.45;
    const dist = 105 + (1 - x.w / maxW) * 45 + rand() * 12;
    return { ...x, a, x: cx + Math.cos(a) * dist * 1.25, y: cy + Math.sin(a) * dist * 0.85 };
  });
  const R = 14;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[200px] md:max-h-[300px] block overflow-visible" role="img"
         aria-label={`Its ${nb.length} nearest neighbours in the collection`}>
      {field.map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} fill="#c8c6be" opacity={o} />)}
      {pts.map((p, i) => (
        <line key={p.id} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#e9c46a" strokeLinecap="round"
              strokeWidth={0.6 + (2.2 * p.w) / maxW} opacity={0.25 + (0.55 * p.w) / maxW}
              className="sotd-edge" style={{ animationDelay: `${i * 90}ms` }} />
      ))}
      {pts.map((p, i) => {
        const rad = 2.2 + Math.log10(Math.max(p.node.stars, 10)) * 1.1;
        const right = Math.cos(p.a) >= 0;
        const dx = right ? rad + 7 : -rad - 7;
        const name = p.node.full_name.split('/')[1];
        const label = name.length > 17 ? `${name.slice(0, 16)}…` : name;
        return (
          <g key={p.id} className="sotd-nb cursor-pointer" style={{ animationDelay: `${400 + i * 90}ms` }}
             role="button" tabIndex={0} aria-label={`Open ${p.node.full_name}`}
             onClick={() => onSelect(p.node.full_name)}
             onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(p.node.full_name); } }}>
            <title>{`${p.node.full_name}: ${fmt(p.node.stars)} stars${p.why.length ? `, shares ${p.why.slice(0, 2).join(', ')}` : ''}`}</title>
            <circle cx={p.x} cy={p.y} r={rad + 8} fill="transparent" />
            <circle cx={p.x} cy={p.y} r={rad} fill="#e8e4d8" />
            <text x={p.x + dx} y={p.y + 1} textAnchor={right ? 'start' : 'end'} className="sotd-lbl">{label}</text>
            {p.why.length > 0 && (
              <text x={p.x + dx} y={p.y + 17} textAnchor={right ? 'start' : 'end'} className="sotd-lbl sotd-why">
                {p.why.slice(0, 2).join(' · ')}
              </text>
            )}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={R * 2.4} fill="#e9c46a" opacity="0.10" />
      <circle cx={cx} cy={cy} r={R * 1.2} fill="#e9c46a" opacity="0.18" />
      <path fill="#f3d98c"
            d={`M${cx} ${cy - R * 1.9} Q${cx + 3} ${cy - 3} ${cx + R * 1.9} ${cy} Q${cx + 3} ${cy + 3} ${cx} ${cy + R * 1.9} Q${cx - 3} ${cy + 3} ${cx - R * 1.9} ${cy} Q${cx - 3} ${cy - 3} ${cx} ${cy - R * 1.9}Z`} />
    </svg>
  );
}

export default function StarOfTheDay({ onSelect }) {
  const [offset, setOffset] = useState(0);
  const day = useStar(offset);
  if (!day) return null;
  const { star, nb, date, key } = day;
  const [owner, name] = star.full_name.split('/');
  const when = offset === 0
    ? 'Today'
    : date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
  const facts = [
    [fmt(star.stars), 'stars'],
    [star.health_score, 'health'],
    [(star.lifecycle_stage || '').toLowerCase(), 'lifecycle'],
    [star.primary_language || 'n/a', 'language'],
    [pushWord(star.days_since_push), 'last push'],
  ];
  const btn = 'px-3 py-2 md:py-1.5 text-sm rounded border border-gray-700 text-gray-300 hover:text-white hover:border-gray-500 transition-colors';

  return (
    <section aria-labelledby="sotd-title" className="mb-4 md:mb-6 overflow-hidden rounded-lg bg-[#0c0f1a] border border-gray-800 px-4 py-4 md:px-8 md:py-6">
      <style>{`
        .sotd-lbl{font:400 15px "Geist Variable",system-ui,sans-serif;fill:#c8c6be}
        .sotd-why{font-size:12.5px;fill:#7d8296}
        .sotd-nb:hover .sotd-lbl:not(.sotd-why),.sotd-nb:focus-visible .sotd-lbl:not(.sotd-why){fill:#e9c46a}
        .sotd-nb:focus{outline:none}
        @media (max-width:767px){.sotd-lbl{font-size:23px}.sotd-why{display:none}}
        @media (prefers-reduced-motion:no-preference){
          .sotd-edge{stroke-dasharray:400;stroke-dashoffset:400;animation:sotd-draw 1.1s ease-out forwards}
          .sotd-nb{opacity:0;animation:sotd-in .5s ease-out forwards}
          @keyframes sotd-draw{to{stroke-dashoffset:0}}
          @keyframes sotd-in{to{opacity:1}}
        }
      `}</style>
      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-2 md:gap-10 items-center">
        <div>
          <h2 id="sotd-title" className="font-display text-xl md:text-3xl text-[#e9c46a]">Star of the day<span className="md:hidden text-sm text-gray-400 font-sans"> · {when}</span></h2>
          <p className="hidden md:block text-gray-400 text-sm mt-1">{when}. One healthy, active project from the collection, and the ones it sits closest to.</p>
          <p className="text-gray-400 text-sm md:text-base mt-3 md:mt-4">{owner}</p>
          <h3 className="font-display text-2xl md:text-4xl text-white leading-tight break-words">
            <button type="button" onClick={() => onSelect(star.full_name)} className="text-left hover:text-[#e9c46a] transition-colors">
              {name}
            </button>
          </h3>
          <p className="font-display text-base md:text-lg text-gray-200 mt-1 md:mt-2 max-w-[44ch] line-clamp-2 md:line-clamp-3">{star.description}</p>
          <dl className="flex flex-wrap gap-x-5 md:gap-x-7 gap-y-2 md:gap-y-3 mt-3 md:mt-4">
            {facts.map(([v, k]) => (
              <div key={k} className={`flex flex-col-reverse ${k === 'language' ? 'hidden md:flex' : ''}`}>
                <dt className="text-xs text-gray-400">{k}</dt>
                <dd className="font-mono tabular-nums text-sm md:text-base text-[#fff8e6]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-2 mt-4 md:mt-5">
            <button type="button" onClick={() => onSelect(star.full_name)}
                    className="px-3 py-2 md:py-1.5 text-sm rounded bg-[#e9c46a] text-black font-medium hover:bg-[#f3d98c] transition-colors">
              Open {name}
            </button>
            <button type="button" className={btn} onClick={() => setOffset((o) => o - 1)} aria-label="Previous day's star">Previous day</button>
            {offset !== 0 && (
              <button type="button" className={btn} onClick={() => setOffset(0)}>Back to today</button>
            )}
          </div>
        </div>
        <Sky key={key} dayKey={key} nb={nb} onSelect={onSelect} />
      </div>
    </section>
  );
}
