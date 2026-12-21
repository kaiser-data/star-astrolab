import React, { useEffect, useMemo, useState } from 'react';
import { useGraph, STAGE_COLOR } from './GraphProvider';

const ALL_STAGES = ['Hot', 'Rising', 'Classic', 'Mature', 'Declining', 'Abandoned'];

// Searchable text for one project, built once per dataset.
function haystackOf(r) {
  return [
    r.full_name,
    r.description,
    (r.topics ?? []).join(' '),
    r.one_liner,
    r.primary_language,
    (r.audience ?? []).join(' '),
    (r.domain_tags ?? []).join(' '),
    (r.key_concepts ?? []).join(' '),
  ].filter(Boolean).join(' ').toLowerCase();
}

export default function AllRepos({ onSelect }) {
  const { status, nodes = [] } = useGraph();
  const [q, setQ] = useState('');
  const [stages, setStages] = useState(new Set(ALL_STAGES));
  const [sortKey, setSortKey] = useState('stars');
  const [lang, setLang] = useState('');
  // Render in batches: 3,000 cards at once is slow on a phone, and on phones the
  // list flows with the page instead of sitting in its own scroll box.
  const BATCH = 60;
  const [shown, setShown] = useState(BATCH);
  useEffect(() => { setShown(BATCH); }, [q, stages, sortKey, lang]);

  // Languages with their project counts, most common first.
  const languages = useMemo(() => {
    const counts = new Map();
    for (const r of nodes) if (r.primary_language) counts.set(r.primary_language, (counts.get(r.primary_language) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [nodes]);
  const haystacks = useMemo(() => new Map(nodes.map((r) => [r.id, haystackOf(r)])), [nodes]);

  const repos = useMemo(() => (status === 'ready' ? nodes : []), [status, nodes]);

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    // Every word must appear somewhere (name, description, subjects, language…),
    // not necessarily next to each other: "voice transcription" finds a project
    // with "voice" in its description and "transcription" in its topics.
    const words = ql.split(/\s+/).filter(Boolean);
    let list = repos.filter((r) => stages.has(r.lifecycle_stage) && (!lang || r.primary_language === lang));
    if (words.length) {
      list = list.filter((r) => {
        const h = haystacks.get(r.id) ?? '';
        return words.every((w) => h.includes(w));
      });
    }
    list.sort((a, b) => {
      switch (sortKey) {
        case 'health': return b.health_score - a.health_score;
        case 'authors90': return b.unique_authors_90d - a.unique_authors_90d;
        case 'commits90': return b.commits_90d - a.commits_90d;
        case 'age': return a.age_days - b.age_days;
        case 'pushed': return a.days_since_push - b.days_since_push;
        case 'pagerank': return (b.pagerank ?? 0) - (a.pagerank ?? 0);
        case 'stars':
        default: return b.stars - a.stars;
      }
    });
    if (ql) {
      // Name matches first: exact repo or owner/repo, then the query inside the name.
      const rank = (r) => {
        const name = r.full_name.toLowerCase();
        if (name === ql || name.split('/')[1] === ql) return 0;
        if (name.includes(ql)) return 1;
        return 2;
      };
      list = list.map((r, i) => [rank(r), i, r]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).map((x) => x[2]);
    }
    return list;
  }, [repos, q, stages, lang, sortKey, haystacks]);

  const filtersActive = q || lang || stages.size !== ALL_STAGES.length;
  const clearAll = () => { setQ(''); setLang(''); setStages(new Set(ALL_STAGES)); };

  const toggleStage = (s) => {
    setStages((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s); else next.add(s);
      return next;
    });
  };

  if (status !== 'ready') return <div className="text-gray-400 p-4">Waiting for graph…</div>;

  return (
    <div className="-mx-1 md:mx-0 bg-gray-800 rounded-lg p-3 md:p-5">
      <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-4">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, description or subject…"
          aria-label="Search projects"
          className="basis-full md:basis-auto flex-1 md:min-w-[260px] px-3 py-2 bg-gray-900 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500"
        />
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          aria-label="Programming language"
          className="flex-1 md:flex-none min-w-0 px-3 py-2 bg-gray-900 text-white rounded-lg border border-gray-700"
        >
          <option value="">All languages</option>
          {languages.map(([l, n]) => <option key={l} value={l}>{l} ({n})</option>)}
        </select>
        <select
          value={sortKey}
          aria-label="Sort order"
          onChange={(e) => setSortKey(e.target.value)}
          className="flex-1 md:flex-none min-w-0 px-3 py-2 bg-gray-900 text-white rounded-lg border border-gray-700"
        >
          <option value="stars">Sort: most stars</option>
          <option value="pagerank">Sort: most influential</option>
          <option value="health">Sort: healthiest</option>
          <option value="authors90">Sort: most people working on it</option>
          <option value="commits90">Sort: most changes lately</option>
          <option value="age">Sort: newest first</option>
          <option value="pushed">Sort: most recently updated</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {ALL_STAGES.map((s) => {
          const active = stages.has(s);
          return (
            <button
              key={s}
              onClick={() => toggleStage(s)}
              className={`px-3 py-1.5 md:py-1 rounded-full text-xs font-bold border transition-opacity ${active ? '' : 'opacity-40'}`}
              style={{
                backgroundColor: active ? STAGE_COLOR[s] : 'transparent',
                borderColor: STAGE_COLOR[s],
                color: active ? '#0a0a0a' : STAGE_COLOR[s],
              }}
            >
              {s}
            </button>
          );
        })}
        <button
          onClick={() => setStages(new Set(ALL_STAGES))}
          className="px-3 py-1.5 md:py-1 rounded-full text-xs text-gray-400 hover:text-white"
        >
          all
        </button>
      </div>

      <div className="text-xs text-gray-400 mb-3 flex items-center gap-3">
        <span aria-live="polite">{filtered.length.toLocaleString('en-US')} of {repos.length.toLocaleString('en-US')} projects · <span className="md:hidden">tap</span><span className="hidden md:inline">click</span> any to open it</span>
        {filtersActive && filtered.length > 0 && (
          <button onClick={clearAll} className="text-blue-400 hover:text-blue-300 underline">clear filters</button>
        )}
      </div>

      {filtered.length === 0 && (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 text-center">
          <p className="text-gray-200 mb-1">No projects match{q ? <> “{q.trim()}”</> : null}{lang ? <> in {lang}</> : null}.</p>
          <p className="text-gray-400 text-sm mb-4">Try fewer words, another language, or more stages of life.</p>
          <button onClick={clearAll} className="px-4 py-2 bg-white hover:bg-gray-200 rounded-md text-sm font-medium text-black">Clear search and filters</button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:max-h-[60vh] md:overflow-y-auto md:overscroll-contain md:pr-2 layer">
        {filtered.slice(0, shown).map((r) => (
          <button
            key={r.id}
            onClick={() => onSelect && onSelect(r.full_name)}
            className="cv-auto text-left bg-gray-900 hover:bg-gray-800 transition-colors rounded-lg p-3 border border-gray-700 hover:border-gray-600"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-blue-400 font-semibold truncate">{r.full_name}</span>
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0"
                style={{ backgroundColor: STAGE_COLOR[r.lifecycle_stage], color: '#0a0a0a' }}
              >{r.lifecycle_stage}</span>
            </div>
            <div className="text-xs text-gray-400 mt-1 line-clamp-2">{r.one_liner ?? r.description}</div>
            <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
              <span>★ {r.stars?.toLocaleString()}</span>
              <span>Health {r.health_score}/100</span>
              <span title="Different people who changed the code in the last 90 days">{r.unique_authors_90d} contributors (90 days)</span>
              <span title="Changes to the code in the last 90 days">{r.commits_90d} commits (90 days)</span>
              {r.primary_language && <span className="text-gray-400">{r.primary_language}</span>}
            </div>
          </button>
        ))}
        {filtered.length > shown && (
          <button
            onClick={() => setShown((n) => n + BATCH * 2)}
            className="md:col-span-2 py-3 rounded-lg border border-gray-700 text-sm text-gray-300 hover:text-white hover:border-gray-500 transition-colors"
          >
            Show more · {(filtered.length - shown).toLocaleString('en-US')} left
          </button>
        )}
      </div>
    </div>
  );
}
