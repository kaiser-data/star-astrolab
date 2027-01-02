import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { GraphProvider, useGraph } from './GraphProvider';
import InsightFeed from './InsightFeed';
import Comparator from './Comparator';
import RepoDetail from './RepoDetail';
import AllRepos from './AllRepos';
import HealthHistogram from './HealthHistogram';
import RiskQuadrant from './RiskQuadrant';
import { hasWebGL, NoWebGLNotice, GraphErrorBoundary } from './NoWebGL';

// Lazy: both draw with three.js, and Topics also pulls in react-force-graph-3d.
// Loaded only when the user actually opens the Map or Topics tab.
const MapPage = lazy(() => import('./map/MapPage'));
const TopicMap = lazy(() => import('./TopicMap'));
// Lazy: pulls in react-markdown + remark-gfm; only loaded on the Reports tab.
const ReportsView = lazy(() => import('./ReportsView'));
const PromptsView = lazy(() => import('./PromptsView'));
// Lazy: Ask answers render Markdown (shares the react-markdown chunk with Reports).
const AskAnswer = lazy(() => import('./AskAnswer'));

function GraphTabFallback({ label = 'graph' }) {
  return (
    <div className="bg-gray-800/40 border border-gray-700 rounded-lg p-6 text-gray-400 text-sm flex items-center gap-3">
      <span className="inline-block w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
      Loading 3D {label}…
    </div>
  );
}

function TabFallback({ label = 'content' }) {
  return (
    <div className="bg-gray-800/40 border border-gray-700 rounded-lg p-6 text-gray-400 text-sm flex items-center gap-3">
      <span className="inline-block w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
      Loading {label}…
    </div>
  );
}

const TABS = [
  { key: 'map', label: 'Map', hint: 'Each star is a software project. Projects that share topics or people sit close together, and bigger stars have more stars on GitHub.' },
  { key: 'topics', label: 'Topics', hint: 'The subjects projects are tagged with, and which subjects tend to go together.' },
  { key: 'insights', label: 'Quick answers', hint: 'Ready-made answers: where people are working now, the classics, and projects that hang on one person.' },
  { key: 'risk', label: 'Health', hint: 'Same stars, different futures: which projects are thriving and which are quietly fading.' },
  { key: 'all', label: 'Browse', hint: 'Every project in one table. Search, sort and filter.' },
  { key: 'compare', label: 'Compare', hint: 'Put two projects side by side and see what links them.' },
  { key: 'reports', label: 'Guides', hint: 'Readable guides to one field at a time, with the best project for each job.' },
  { key: 'prompts', label: 'Recipes', hint: 'Step-by-step recipes you can hand to an AI assistant to build something new from these projects.' },
  { key: 'ask', label: 'Ask AI', hint: 'Ask a question in your own words; the answer comes from this map.' },
];

// Nothing is broken for good: a limit is used up or the free models are busy.
const PAUSED_CODES = ['budget', 'budget_store', 'busy'];

function AskView() {
  const { stats } = useGraph();
  const boxRef = useRef(null);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [errorCode, setErrorCode] = useState('');
  const [meta, setMeta] = useState(null); // { model, provider, cached, generated_at }
  // Map<question, {answer, model, provider, generated_at}> from /data/questions.json
  const [cache, setCache] = useState(null);

  useEffect(() => {
    let aborted = false;
    fetch('/data/questions.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (aborted || !data?.items) return;
        const m = new Map();
        for (const it of data.items) {
          if (it.answer) m.set(it.question, {
            answer: it.answer,
            model: data.model,
            provider: data.provider,
            generated_at: data.generated_at,
          });
        }
        setCache(m);
      })
      .catch(() => { /* cache is optional */ });
    return () => { aborted = true; };
  }, []);

  const SUGGESTION_GROUPS = [
    {
      label: 'Overview',
      items: [
        'Summarize the major themes across my starred repos.',
        'What are my most influential starred repos by PageRank?',
        'Which communities dominate my stars, and what do they share?',
      ],
    },
    {
      label: 'Communities & topics',
      items: [
        'Which two communities are most similar to each other, and why?',
        'Are there topics that span multiple communities — bridges between clusters?',
        'What technology stack does each major community represent?',
        'Which community looks most "frontier" or experimental right now?',
      ],
    },
    {
      label: 'Lifecycle & risk',
      items: [
        'Which repos are at risk of being abandoned but still get attention?',
        'Which mature projects in my stars are still actively maintained?',
        'Show me rising stars — repos gaining momentum I might be underrating.',
        'Which repos have I starred that look like one-time experiments?',
      ],
    },
    {
      label: 'Hidden gems & gaps',
      items: [
        'Which low-star repos punch above their weight by graph centrality?',
        'What kinds of tools am I underexposed to given the rest of my stars?',
        'Are there obvious duplicates — multiple repos solving the same problem?',
        'Which authors do I follow heavily without realizing it?',
      ],
    },
    {
      label: 'Personal pattern',
      items: [
        'What does my star history say about my interests as a developer?',
        'Where do the developers behind my favorite repos actually work?',
        'If I had to delete half my stars, which clusters would I drop first?',
      ],
    },
  ];

  // Show a precomputed answer instantly if we have one; otherwise hit /api/ask.
  function askMaybeCached(question) {
    // A suggestion may sit far below; bring the question and its answer into view.
    boxRef.current?.scrollIntoView({ block: 'start' });
    const hit = cache?.get(question);
    if (hit) {
      setAnswer(hit.answer);
      setError(''); setErrorCode('');
      setMeta({ model: hit.model, provider: hit.provider, cached: true, generated_at: hit.generated_at });
      setLoading(false);
      return;
    }
    return ask(question);
  }

  async function ask(question) {
    setLoading(true); setAnswer(''); setError(''); setErrorCode(''); setMeta(null);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90_000);
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
        signal: controller.signal,
      });

      const contentType = res.headers.get('content-type') || '';

      // Streaming success path: Server-Sent Events of answer tokens.
      if (contentType.includes('text/event-stream')) {
        setMeta({
          model: res.headers.get('x-llm-model') || undefined,
          provider: res.headers.get('x-llm-provider') || undefined,
        });
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let acc = '';
        let streamErr = null;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let sep;
          while ((sep = buffer.indexOf('\n\n')) !== -1) {
            const frame = buffer.slice(0, sep);
            buffer = buffer.slice(sep + 2);
            for (const line of frame.split('\n')) {
              if (!line.startsWith('data:')) continue; // ignore `:` heartbeats
              const payload = line.slice(5).trim();
              if (!payload) continue;
              let json;
              try { json = JSON.parse(payload); } catch { continue; }
              if (json.v) { acc += json.v; setAnswer(acc); }
              else if (json.error) { streamErr = json.error; }
            }
          }
        }
        if (streamErr && !acc) { setError(streamErr); setErrorCode('stream_error'); }
        return;
      }

      // Non-stream path: JSON error (no key, billing, upstream, etc.).
      let data;
      try {
        data = await res.json();
      } catch {
        setError(`Server returned an unexpected response (HTTP ${res.status}). The model may have taken too long — try a shorter question.`);
        setErrorCode('bad_response');
        return;
      }
      if (data.error) {
        setError(data.error);
        setErrorCode(data.code || '');
        if (data.provider) setMeta({ provider: data.provider });
      } else if (data.answer) {
        setAnswer(data.answer);
        if (data.model || data.provider) setMeta({ model: data.model, provider: data.provider });
      }
    } catch (e) {
      if (e.name === 'AbortError') {
        setError('The request timed out. Try a shorter or more specific question.');
        setErrorCode('timeout');
      } else {
        setError(e.message);
      }
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl">
      <h2 className="text-xl font-bold text-white mb-1">Ask about your stars</h2>
      <p className="text-gray-400 text-sm mb-5">Questions are answered using the knowledge graph of your {stats?.nodeCount ?? '…'} starred repos — communities, PageRank, lifecycle, connections.</p>

      <div ref={boxRef} className="flex gap-2 mb-2 scroll-mt-32">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && q.trim() && askMaybeCached(q)}
          placeholder="Ask anything about your starred repos…"
          maxLength={2000}
          className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
        />
        <button
          onClick={() => q.trim() && askMaybeCached(q)}
          disabled={loading || !q.trim()}
          className="px-5 py-2.5 bg-white hover:bg-gray-200 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed rounded-md font-medium text-black transition-colors"
        >{loading ? '…' : 'Ask'}</button>
      </div>
      <p className="text-xs text-gray-400 mb-5">Your question goes to an outside AI service, so please leave out anything private.</p>

      {/* The answer comes right under the question, above the suggestions, so it is in view on a phone. */}
      <div className="mb-6 empty:hidden">
      {error && errorCode === 'billing' && (
        <div className="bg-amber-900/30 border border-amber-600/60 rounded-lg p-4 text-amber-200 text-sm">
          <div className="font-semibold mb-1">{meta?.provider ?? 'LLM provider'} reports a billing or quota issue</div>
          <p>Add credit / upgrade the plan with your provider, then try again. Every other tab works without it.</p>
          <p className="mt-2 text-xs text-amber-300/80 font-mono break-words">{error}</p>
        </div>
      )}
      {error && errorCode === 'no_key' && (
        <div className="bg-amber-900/30 border border-amber-600/60 rounded-lg p-4 text-amber-200 text-sm">
          <div className="font-semibold mb-1">Ask AI is not configured</div>
          <p>Set <code className="bg-amber-950/60 px-1.5 py-0.5 rounded">GROQ_API_KEY</code>, <code className="bg-amber-950/60 px-1.5 py-0.5 rounded">OPENROUTER_API_KEY</code> or <code className="bg-amber-950/60 px-1.5 py-0.5 rounded">LLM_API_KEY</code> in your environment to enable this tab.</p>
        </div>
      )}
      {error && PAUSED_CODES.includes(errorCode) && (
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 text-gray-300 text-sm">
          <div className="font-semibold text-white mb-1">Ask AI is paused for now</div>
          <p>{errorCode === 'budget_store' ? 'Please try again later.' : error} The questions marked ✦ below still answer instantly.</p>
        </div>
      )}
      {error && !['billing', 'no_key', ...PAUSED_CODES].includes(errorCode) && (
        <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm">{error}</div>
      )}
      {loading && !answer && !error && (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-5 text-gray-400 text-sm flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          {meta?.provider ? `${meta.provider} is thinking…` : 'Thinking…'}
        </div>
      )}
      {answer && (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-5">
          <Suspense fallback={<div className="text-gray-100 text-sm leading-relaxed whitespace-pre-wrap">{answer}</div>}>
            <AskAnswer text={answer} streaming={loading} />
          </Suspense>
          {!loading && (meta?.model || meta?.provider || meta?.cached) && (
            <div className="mt-4 pt-3 border-t border-gray-700/60 text-[11px] text-gray-500 flex items-center gap-2 flex-wrap">
              {meta.cached && (
                <span className="text-blue-400">✦ instant · cached {meta.generated_at ? new Date(meta.generated_at).toLocaleDateString() : ''}</span>
              )}
              {meta.cached && (meta.model || meta.provider) && <span>·</span>}
              {meta.model && <span className="font-mono">{meta.model}</span>}
              {meta.model && meta.provider && <span>·</span>}
              {meta.provider && <span>via {meta.provider}</span>}
              {meta.cached && (
                <button onClick={() => q && ask(q)}
                  className="ml-auto text-blue-400 hover:text-blue-300 underline">
                  ask fresh
                </button>
              )}
            </div>
          )}
        </div>
      )}
      </div>

      <div className="space-y-3 mb-6">
        {SUGGESTION_GROUPS.map((group) => (
          <div key={group.label}>
            <div className="text-[11px] uppercase tracking-wider text-gray-500 mb-1.5">{group.label}</div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((s) => {
                const isCached = cache?.has(s);
                return (
                  <button key={s} onClick={() => { setQ(s); askMaybeCached(s); }}
                    title={isCached ? 'Instant answer — precomputed' : undefined}
                    className={`px-3 py-1.5 border rounded-full text-xs transition-colors ${
                      isCached
                        ? 'bg-blue-900/30 hover:bg-blue-900/50 border-blue-700/60 text-blue-200'
                        : 'bg-gray-800 hover:bg-gray-700 border-gray-700 text-gray-300'
                    }`}>
                    {isCached && <span className="mr-1 text-blue-400">✦</span>}{s}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusBanner() {
  const { status, stats, hasEnrichment, error, retrying, retry } = useGraph();
  if (status === 'loading') {
    return <div className="bg-blue-900/30 border border-blue-500/50 text-blue-200 px-4 py-2 rounded-lg text-sm mb-4">{retrying ? 'The download got stuck. Trying again…' : 'Loading classified data and building graph…'}</div>;
  }
  if (status === 'error') {
    return (
      <div className="bg-red-900/30 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span>{error}</span>
        <button onClick={retry} className="px-4 py-2 bg-white hover:bg-gray-200 rounded-md text-sm font-medium text-black">Try again</button>
      </div>
    );
  }
  return (
    <div className="md:bg-gray-800/50 md:border md:border-gray-700 md:px-4 py-1 md:py-2 md:rounded-lg text-xs md:text-sm mb-3 md:mb-4 flex flex-wrap items-center justify-between gap-x-4">
      <span className="text-gray-400 md:text-gray-300">
        <strong className="text-white">{stats.nodeCount.toLocaleString('en-US')}</strong> projects · <strong className="text-white">{stats.edgeCount.toLocaleString('en-US')}</strong> <span className="sm:hidden">links</span><span className="hidden sm:inline">connections</span> · <strong className="text-white">{stats.communityCount}</strong> constellations
      </span>
      <span className="text-xs">
        {hasEnrichment ? (
          <span className="text-green-400">+ plain-English summaries</span>
        ) : import.meta.env.DEV ? (
          // pipeline status for the maintainer; visitors don't need it
          <span className="text-yellow-400">no enriched-100.json yet — runs without LLM data</span>
        ) : null}
      </span>
    </div>
  );
}

function LabContent({ fullScreen, onMapFailed }) {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') ?? 'map';
  const selected = params.get('repo');
  const compareA = params.get('a');
  const compareB = params.get('b');
  const [webgl] = useState(hasWebGL);

  const setTab = useCallback((next) => {
    setParams((prev) => {
      const p = new URLSearchParams(prev);
      p.set('tab', next);
      if (next !== 'reports') p.delete('report');
      return p;
    });
  }, [setParams]);

  const select = useCallback((fullName) => {
    setParams((prev) => {
      const p = new URLSearchParams(prev);
      if (fullName) p.set('repo', fullName); else p.delete('repo');
      return p;
    });
  }, [setParams]);

  const closeDetail = useCallback(() => select(null), [select]);

  // On phones the tab bar scrolls sideways; keep the active tab in view.
  const tabBarRef = useRef(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  const updateEdges = useCallback(() => {
    const bar = tabBarRef.current;
    if (!bar) return;
    const left = bar.scrollLeft > 4;
    const right = bar.scrollLeft + bar.clientWidth < bar.scrollWidth - 4;
    setEdges((e) => (e.left === left && e.right === right ? e : { left, right }));
  }, []);
  useEffect(() => {
    // scrollLeft, not scrollIntoView: that would also scroll the page vertically.
    const bar = tabBarRef.current;
    const btn = bar?.querySelector('[data-active]');
    if (bar && btn && bar.scrollWidth > bar.clientWidth) {
      bar.scrollLeft = btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2;
    }
    updateEdges();
  }, [tab]);

  // Compare writes its pair back to the URL (replace, not push: picking is not navigation).
  const setPair = useCallback((a, b) => {
    setParams((prev) => {
      const p = new URLSearchParams(prev);
      if (a) p.set('a', a); else p.delete('a');
      if (b) p.set('b', b); else p.delete('b');
      return p;
    }, { replace: true });
  }, [setParams]);

  const goCompare = useCallback((a, b) => {
    setParams((prev) => {
      const p = new URLSearchParams(prev);
      p.set('tab', 'compare');
      if (a) p.set('a', a);
      if (b) p.set('b', b);
      p.delete('repo');
      return p;
    });
  }, [setParams]);

  // Without WebGL, say so and put the searchable list right here, so a visitor
  // arriving from "Enter the map" can still find and open a project.
  const listInstead = (what) => (
    <>
      <NoWebGLNotice what={what} onGo={setTab} />
      <AllRepos onSelect={select} />
    </>
  );

  if (fullScreen) {
    return (
      <GraphErrorBoundary fallback={null} onFail={onMapFailed}>
        <Suspense fallback={<div className="fixed inset-0 bg-[#070b18] text-gray-400 flex items-center justify-center">Loading the map…</div>}>
          <MapPage />
        </Suspense>
      </GraphErrorBoundary>
    );
  }

  return (
    <div>
      <StatusBanner />
      <div className="hidden md:block"><HealthHistogram /></div>
      <div className="sticky top-14 z-30 -mx-4 mb-6 bg-black/95 border-b border-gray-700">
      {/* phones: soft edges say "there is more this way" while the bar scrolls sideways */}
      <span aria-hidden className={`md:hidden pointer-events-none absolute inset-y-0 left-0 w-8 z-10 bg-gradient-to-r from-black to-transparent transition-opacity ${edges.left ? 'opacity-100' : 'opacity-0'}`} />
      <span aria-hidden className={`md:hidden pointer-events-none absolute inset-y-0 right-0 w-10 z-10 bg-gradient-to-l from-black to-transparent transition-opacity ${edges.right ? 'opacity-100' : 'opacity-0'}`} />
      <div ref={tabBarRef} onScroll={updateEdges} className="px-2 md:px-4 flex flex-nowrap md:flex-wrap gap-0.5 md:gap-1 overflow-x-auto no-scrollbar">
        {TABS.map((t) => (
          <button
            key={t.key}
            data-active={tab === t.key || undefined}
            onClick={() => setTab(t.key)}
            className={`relative shrink-0 whitespace-nowrap px-3 py-3 text-sm transition-colors ${
              tab === t.key
                ? 'text-white after:absolute after:inset-x-2 after:bottom-[-1px] after:h-0.5 after:bg-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      </div>
      <p className="-mt-3 mb-4 md:mb-5 text-sm text-gray-400">{TABS.find((t) => t.key === tab)?.hint}</p>
      {tab === 'insights' && <InsightFeed onSelect={select} />}
      {tab === 'risk' && <RiskQuadrant onSelect={select} />}
      {tab === 'all' && <AllRepos onSelect={select} />}
      {tab === 'map' && listInstead('map')}
      {tab === 'topics' && (webgl ? (
        <GraphErrorBoundary key={tab} fallback={listInstead('topic graph')}>
          <Suspense fallback={<GraphTabFallback label="topic graph" />}>
            <TopicMap onSelect={select} />
          </Suspense>
        </GraphErrorBoundary>
      ) : listInstead('topic graph'))}
      {tab === 'compare' && <Comparator initialA={compareA} initialB={compareB} onPairChange={setPair} />}
      {tab === 'reports' && (
        <Suspense fallback={<TabFallback label="reports" />}>
          <ReportsView />
        </Suspense>
      )}
      {tab === 'prompts' && (
        <Suspense fallback={<TabFallback label="prompts" />}>
          <PromptsView />
        </Suspense>
      )}
      {tab === 'ask' && <AskView />}
      {selected && <RepoDetail key={selected} repoFullName={selected} onClose={closeDetail} onSelect={select} onCompareWith={goCompare} />}
    </div>
  );
}

export default function LabApp({ fullScreen, onMapFailed }) {
  // One provider for all tabs, at the same place in the tree: the data is loaded once.
  return (
    <GraphProvider sky={Boolean(fullScreen)}>
      {fullScreen ? <LabContent fullScreen onMapFailed={onMapFailed} /> : <LabPage />}
    </GraphProvider>
  );
}

function LabPage() {
  return (
    <div className="min-h-screen text-white py-4 md:py-8 px-4">
      <div className="max-w-[1920px] mx-auto">
        <div className="mb-3 md:mb-6">
          <div className="hidden sm:block font-mono text-[11px] tracking-[0.35em] uppercase text-blue-400">One developer's collection, mapped like a night sky</div>
          <h1 className="text-2xl md:text-5xl text-white sm:mt-2">The Lab</h1>
          <p className="font-display italic text-blue-300 text-[15px] md:text-lg mt-0.5 md:mt-1">Don't rebuild what already shines. Build on it.</p>
          <p className="hidden sm:block text-gray-400 text-sm mt-1">Every project here is free software one developer starred and kept. See how they connect, which are thriving, and which one to reach for.</p>
        </div>
        <LabContent />
      </div>
    </div>
  );
}
