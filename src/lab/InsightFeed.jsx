import React, { useMemo, useState } from 'react';
import { useGraph } from './GraphProvider';
import { QUERIES } from './queries';

function downloadBlob(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function rowsToCsv(rows) {
  if (!rows || rows.length === 0) return '';
  const headers = Object.keys(rows[0]);
  const escape = (v) => {
    if (v == null) return '';
    if (Array.isArray(v)) v = v.join('; ');
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [headers.join(',')];
  for (const row of rows) lines.push(headers.map((h) => escape(row[h])).join(','));
  return lines.join('\n');
}

// Plain-English column names; the exports keep the raw keys.
const LABELS = {
  full_name: 'Project', repo: 'Project', stars: 'Stars', stage: 'Stage', authors_90d: 'People (3 mo)',
  commits_90d: 'Changes (3 mo)', community: 'Constellation', age_days: 'Age (days)', age_years: 'Age (years)',
  top_topics: 'Top subjects', top_share_pct: 'Top person share %', top_repos: 'Top projects', top_author: 'Top person',
  stage_rank_diff: 'Rank gap', size: 'Projects', same_community: 'Same constellation', pagerank: 'Influence',
  health: 'Health', health_score: 'Health', diff: 'Difference', degree: 'Links', days_since_push: 'Days since update',
  owner: 'Owner', count: 'Projects', on: 'On',
};
const label = (h) => LABELS[h] ?? h.replace(/_/g, ' ');

function show(v) {
  if (Array.isArray(v)) return v.join(', ');
  if (typeof v === 'number') return v.toLocaleString('en-US');
  if (typeof v === 'boolean') return v ? 'yes' : 'no';
  return v;
}

function ResultTable({ rows, onSelect }) {
  if (!rows || rows.length === 0) {
    return <div className="text-gray-500 text-sm">No results.</div>;
  }
  const headers = Object.keys(rows[0]);
  const [head, ...rest] = headers;
  return (
    <>
    {/* phones: one card per row, the first column as its title, no sideways scrolling */}
    <ol className="sm:hidden divide-y divide-gray-700/70 -mx-1">
      {rows.map((row, i) => {
        const fullName = typeof row.full_name === 'string' ? row.full_name : null;
        const clickable = fullName && onSelect;
        const Tag = clickable ? 'button' : 'div';
        return (
          <li key={i}>
            <Tag type={clickable ? 'button' : undefined} onClick={clickable ? () => onSelect(fullName) : undefined}
                 className={`w-full text-left px-1 py-3 ${clickable ? 'active:bg-gray-700/40' : ''}`}>
              <div className={`break-words ${clickable ? 'text-blue-400' : 'text-gray-100'}`}>{show(row[head])}</div>
              <dl className="flex flex-wrap gap-x-4 gap-y-0.5 mt-1 text-xs">
                {rest.map((h) => (
                  <div key={h} className="flex gap-1 min-w-0">
                    <dt className="text-gray-500 shrink-0">{label(h)}</dt>
                    <dd className="text-gray-200 break-words min-w-0">{show(row[h])}</dd>
                  </div>
                ))}
              </dl>
            </Tag>
          </li>
        );
      })}
    </ol>
    <div className="hidden sm:block overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-400 border-b border-gray-700">
            {headers.map((h) => (
              <th key={h} className="text-left py-2 pr-4 font-medium">{label(h)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const fullName = typeof row.full_name === 'string' ? row.full_name : null;
            return (
              <tr
                key={i}
                className={`border-b border-gray-800 hover:bg-gray-800/50 ${fullName && onSelect ? 'cursor-pointer' : ''}`}
                onClick={() => fullName && onSelect && onSelect(fullName)}
              >
                {headers.map((h) => {
                  const v = row[h];
                  let display = v;
                  if (Array.isArray(v)) display = v.join(', ');
                  else if (typeof v === 'number') display = v.toLocaleString();
                  return (
                    <td key={h} className="py-2 pr-4 text-gray-200">
                      {h === 'full_name' && typeof v === 'string' ? (
                        <span className="text-blue-400 hover:text-blue-300">{v}</span>
                      ) : display}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
    </>
  );
}

export default function InsightFeed({ onSelect }) {
  const { status, nodes = [] } = useGraph();
  const [activeKey, setActiveKey] = useState('whereDevsWork');

  const result = useMemo(() => {
    if (status !== 'ready') return null;
    const q = QUERIES[activeKey];
    if (!q) return null;
    return q.run(nodes);
  }, [status, nodes, activeKey]);

  if (status !== 'ready') return <div className="text-gray-400 p-4">Loading the map…</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
      <div className="lg:col-span-1">
        <h3 className="hidden lg:block text-sm font-bold text-gray-300 mb-3 uppercase tracking-wide">Quick answers</h3>
        {/* phones: one swipeable row of chips instead of a full-screen list */}
        <div className="relative -mx-4 lg:mx-0">
        <span aria-hidden className="lg:hidden pointer-events-none absolute inset-y-0 right-0 w-10 z-10 bg-gradient-to-l from-[#0b0e17] to-transparent" />
        <div className="px-4 lg:px-0 flex lg:flex-col gap-1.5 lg:gap-1 overflow-x-auto lg:overflow-visible no-scrollbar">
          {Object.entries(QUERIES).map(([key, q]) => (
            <button
              key={key}
              onClick={() => setActiveKey(key)}
              className={`shrink-0 whitespace-nowrap lg:whitespace-normal text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                activeKey === key ? 'bg-white text-black' : 'bg-gray-900 border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600'
              }`}
            >
              {q.title}
            </button>
          ))}
        </div>
        </div>
      </div>
      <div className="min-w-0 lg:col-span-3 bg-gray-800 rounded-lg p-3 sm:p-5">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">{QUERIES[activeKey].title}</h2>
            <p className="text-sm text-gray-400 mt-1">{QUERIES[activeKey].description}</p>
          </div>
          {result && result.length > 0 && (
            <div className="hidden sm:flex gap-2 flex-shrink-0">
              <button
                onClick={() => downloadBlob(JSON.stringify(result, null, 2), `${activeKey}.json`, 'application/json')}
                className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-xs rounded font-medium"
              >Export JSON</button>
              <button
                onClick={() => downloadBlob(rowsToCsv(result), `${activeKey}.csv`, 'text/csv')}
                className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-xs rounded font-medium"
              >Export CSV</button>
            </div>
          )}
        </div>
        <ResultTable rows={result} onSelect={onSelect} />
        <div className="text-xs text-gray-500 mt-3"><span className="sm:hidden">Tap</span><span className="hidden sm:inline">Click</span> any project name to see its details.</div>
      </div>
    </div>
  );
}
