import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { BookOpen, Layers, List, LocateFixed, Map as MapIcon, MessageCircle, Minus, Plus, X } from 'lucide-react';
import { fetchJson } from '../fetchJson.mjs';
import { useGraph } from '../GraphProvider';
import { STAGE_TINT, buildModel, day, skyNodes } from './model';
import { readPrefs, savePref } from './prefs';
import { MapScene } from './scene';
import { readSelection, writeSelection } from './selection';
import { useSheet } from './useSheet';
import SearchBox from './SearchBox';
import { JobBody, JobHead, RepoBody, RepoHead, SetBody, SetHead } from './MapCard';
import './map.css';

const PLACES = [
  { to: '/lab?tab=map', label: 'Map', icon: MapIcon },
  { to: '/lab?tab=all', label: 'Browse', icon: List },
  { to: '/lab?tab=reports', label: 'Guides', icon: BookOpen },
  { to: '/lab?tab=ask', label: 'Ask AI', icon: MessageCircle },
];
const CHIPS_AT_REST = 2; // the rest sits behind "More": little on the map while nothing is open
const icon = { size: 20, strokeWidth: 1.75, 'aria-hidden': true };

function useMedia(query) {
  const [on, setOn] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query), change = () => setOn(m.matches);
    change();
    m.addEventListener('change', change);
    return () => m.removeEventListener('change', change);
  }, [query]);
  return on;
}

// While the map is open the page itself never scrolls or bounces, and it may use the
// space around a phone's notch. Every other page keeps the normal settings.
function useFullScreen() {
  useLayoutEffect(() => {
    const meta = document.querySelector('meta[name=viewport]'), before = meta?.content;
    document.documentElement.classList.add('am-on');
    if (meta) meta.content = 'width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=overlays-content';
    window.scrollTo(0, 0);
    return () => {
      document.documentElement.classList.remove('am-on');
      if (meta) meta.content = before;
    };
  }, []);
}

function Rail({ onMap }) {
  return (
    <nav className="am-rail" aria-label="Astrolab" data-over>
      <a className="am-brand" href="/" aria-label="About Astrolab" title="About Astrolab">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5Q12.9 11.1 22.5 12 12.9 12.9 12 22.5 11.1 12.9 1.5 12 11.1 11.1 12 1.5Z" fill="currentColor" /></svg>
      </a>
      {PLACES.map(({ to, label, icon: Icon }) => (
        <Link key={to} to={to} aria-current={label === 'Map' ? 'page' : undefined} onClick={label === 'Map' ? (e) => { e.preventDefault(); onMap?.(); } : undefined}>
          <Icon {...icon} />{label}
        </Link>
      ))}
    </nav>
  );
}

export default function MapPage() {
  useFullScreen();
  const graph = useGraph();
  // The small file opens the map. Should the full data not belong to it (a refresh came in
  // between), the map is built again from the full data alone.
  const first = useRef(null);
  const [whole, setWhole] = useState(false);
  if (!first.current && (graph.status === 'sky' || graph.status === 'ready')) first.current = graph.status === 'sky' ? skyNodes(graph.sky) : graph;
  const base = whole && graph.status === 'ready' ? graph : first.current;
  if (base) return <Sky base={base} graph={graph} onMismatch={() => setWhole(true)} />;
  return (
    <div className="am">
      <Rail />
      <div className="am-wait" role="status">
        {graph.status === 'error'
          ? <><p>The map could not be loaded.</p><button type="button" className="am-also" onClick={graph.retry}>Try again</button></>
          : <p>{graph.retrying ? 'The download got stuck. Trying again…' : 'Loading the map…'}</p>}
      </div>
    </div>
  );
}

function Sky({ base, graph, onMismatch }) {
  const model = useMemo(() => buildModel(base), [base]);
  const [detailed, setDetailed] = useState(model.detailed);
  const phone = useMedia('(max-width: 767px)');
  const calm = useMedia('(prefers-reduced-motion: reduce)');
  const [jobsReady, setJobsReady] = useState(false);
  const [allChips, setAllChips] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  const [layers, setLayers] = useState(() => ({ quiet: false, lines: false, ...readPrefs(phone) }));
  const keep = (name) => (e) => { savePref(name, e.target.checked); setLayers((l) => ({ ...l, [name]: e.target.checked })); };
  const [searching, setSearching] = useState(false);
  const [hint, setHint] = useState(true);

  const root = useRef(null), host = useRef(null), card = useRef(null), title = useRef(null), find = useRef(null);
  const scene = useRef(null), cameFrom = useRef(null);

  // Descriptions, topics and links join the stars that are already on screen.
  useLayoutEffect(() => {
    if (model.detailed) { setDetailed(true); return; }
    setDetailed(false);
    if (graph.status !== 'ready') return;
    if (!model.addDetails(graph)) { onMismatch(); return; }
    scene.current?.addDetails();
    setDetailed(true);
  }, [model, graph]);

  // The jobs come last: the map can be used without them.
  useEffect(() => {
    if (!detailed) return undefined;
    let gone = false;
    fetchJson('/data/jobs.json').catch(() => []).then((jobs) => {
      if (gone) return;
      model.addJobs(Array.isArray(jobs) ? jobs : []);
      setJobsReady(true);
    });
    return () => { gone = true; };
  }, [model, detailed]);

  // ── What is open lives in the address ─────────────────────────────────────
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  // How many cards lie on top of the plain map in the browser's history. 0 for a card
  // that came from a shared link: there is no plain map below it to go back to.
  const depth = location.state?.depth ?? 0;
  const sel = useMemo(() => readSelection(params, model), [params, model, detailed, jobsReady]);
  const key = sel ? `${sel.kind}:${sel.i ?? sel.id}` : '';

  // Not the same as "nothing is open": what the address names may still be loading.
  const plain = !['repo', 'job', 'set'].some((k) => params.has(k));
  const go = useCallback((next, { swap = false } = {}) => {
    const to = writeSelection(params, next, model);
    if (to.toString() === params.toString()) return;
    navigate({ search: `?${to}` }, { replace: swap, state: { depth: swap ? depth : depth || plain ? depth + 1 : 0 } });
  }, [params, model, depth, plain, navigate]);
  // Closing goes back to the plain map, so Back afterwards leaves the map instead of reopening cards.
  const close = useCallback(() => {
    if (depth > 0) navigate(-depth);
    else navigate({ search: `?${writeSelection(params, null, model)}` }, { replace: true, state: null });
  }, [params, model, depth, navigate]);
  const pick = useCallback(({ kind, i, id }) => { cameFrom.current ??= document.activeElement; go({ kind, i, id }); }, [go]);

  // ── Room for the map ──────────────────────────────────────────────────────
  const layout = useRef(() => {});
  const settle = useRef(0);
  const sheet = useSheet({ card, active: phone && Boolean(sel), onClose: close, onRest: () => layout.current() });
  layout.current = () => {
    const el = root.current;
    if (!el || !scene.current) return;
    const w = el.clientWidth, h = el.clientHeight, box = (s) => el.querySelector(s)?.getBoundingClientRect();
    const rail = box('.am-rail'), chips = box('.am-chips'), open = card.current?.getBoundingClientRect();
    const view = () => {
      if (phone) {
        const top = chips.bottom + 4, bottom = rail.top - (open ? Math.min(sheet.height(), h * 0.55) : 0);
        return { x: 0, y: top, w, h: Math.max(80, bottom - top) };
      }
      const left = open ? open.right + 12 : rail.right;
      return { x: left, y: 0, w: Math.max(80, w - left), h };
    };
    const apply = () => scene.current?.setView({
      phone, free: view(),
      blocked: [...el.querySelectorAll('[data-over]')].map((e) => e.getBoundingClientRect()).filter((r) => r.width),
    });
    apply();
    clearTimeout(settle.current); // the sheet and the controls glide; names make room once they have arrived
    settle.current = setTimeout(apply, 380);
  };

  // Turning the phone changes the height of the sheet, so it has to find its place again.
  const resized = useRef(() => {});
  resized.current = () => { if (phone && sel) sheet.snap(sheet.stop.current); else layout.current(); };

  // ── The scene ─────────────────────────────────────────────────────────────
  const wasOpen = useRef(false), shown = useRef('');
  const on = useRef({});
  on.current = {
    drawn: () => graph.onDrawn(),
    star: (i) => { find.current?.clear(); pick({ kind: 'repo', i }); },
    nothing: () => { if (sel) close(); },
    touch: () => { setHint(false); setLayersOpen(false); find.current?.hide(); if (document.activeElement?.matches('input')) document.activeElement.blur(); },
  };
  useLayoutEffect(() => {
    const s = new MapScene(host.current, model, {
      calm,
      label: `Map of ${model.stars.length.toLocaleString('en-US')} open-source projects. Arrow keys move it, plus and minus zoom. Press slash to search.`,
      on: { star: (i) => on.current.star(i), nothing: () => on.current.nothing(), touch: () => on.current.touch(), drawn: () => on.current.drawn() },
    });
    scene.current = s;
    if (import.meta.env.DEV) window.__astrolabMap = s; // for checks in the browser
    layout.current();
    shown.current = ''; // a new scene starts with the whole plate: fly to what is open once more
    const ro = new ResizeObserver(() => { resized.current(); });
    ro.observe(root.current);
    return () => { ro.disconnect(); clearTimeout(settle.current); scene.current = null; s.dispose(); };
  }, [model, calm]);

  useEffect(() => { scene.current?.setLayers(layers); }, [layers, model, calm]);
  useEffect(() => { layout.current(); }, [phone, allChips, searching, layersOpen]);

  useLayoutEffect(() => {
    const s = scene.current;
    const again = Boolean(sel) && shown.current === key; // same thing open, its details just arrived
    shown.current = key;
    const fresh = !wasOpen.current;
    wasOpen.current = Boolean(sel);
    if (!sel) {
      s.setOpen({});
      layout.current();
      // Give the focus back to where it was, so the keyboard does not start from the top again.
      // Not to a text field on a phone: that would pull up the on-screen keyboard.
      const back = cameFrom.current;
      cameFrom.current = null;
      if (back?.isConnected && back !== document.body && !(phone && back.matches('input'))) back.focus({ preventScroll: true });
      return;
    }
    setHint(false);
    if (card.current && !again) card.current.querySelector('[data-body]').scrollTop = 0;
    if (phone) {
      if (fresh) void card.current.offsetHeight; // start below the edge, then glide up
      sheet.snap(fresh ? (sel.kind === 'repo' ? 'peek' : 'half') : sheet.stop.current === 'full' ? 'half' : sheet.stop.current);
    } else {
      layout.current();
    }
    if (sel.kind === 'repo') { s.setOpen({ focus: sel.i }); if (!again) s.flyToStar(sel.i); }
    else {
      const ids = sel.kind === 'set' ? model.sets.find((x) => x.id === sel.id).ids
        : model.jobs.find((j) => j.id === sel.id).picks.map((p) => p.repo && model.byName.get(p.repo.toLowerCase())).filter((i) => i != null);
      s.setOpen({ ids });
      if (again) { /* stay where the visitor is */ } else if (sel.kind === 'set') s.showAll(); else s.flyToStars(ids);
    }
    if (!again) title.current?.focus({ preventScroll: true });
  }, [key, model, calm, phone, detailed]);

  // ── Keys ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.matches?.('input:not([type=checkbox]), textarea, select')) return;
      if (e.key === '/') { e.preventDefault(); find.current?.focus(); }
      else if (e.key === 'Escape') { if (layersOpen) setLayersOpen(false); else if (sel) close(); }
      else if (e.key === '+' || e.key === '=') scene.current?.zoom(0.6);
      else if (e.key === '-') scene.current?.zoom(1.7);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sel, layersOpen, close]);
  useEffect(() => { const t = setTimeout(() => setHint(false), 6000); return () => clearTimeout(t); }, []);

  const whole = () => { if (sel) close(); setTimeout(() => scene.current?.showAll(), sel ? 40 : 0); };
  const chips = allChips || (sel?.kind === 'set' && model.sets.findIndex((s) => s.id === sel.id) >= CHIPS_AT_REST) ? model.sets : model.sets.slice(0, CHIPS_AT_REST);
  const lost = jobsReady && !sel && params.has('job');
  const set = sel?.kind === 'set' && model.sets.find((s) => s.id === sel.id);
  const job = sel?.kind === 'job' && model.jobs.find((j) => j.id === sel.id);
  const star = sel?.kind === 'repo' && model.stars[sel.i];

  return (
    <div ref={root} className="am" data-open={sel ? '' : undefined}>
      <div ref={host} className="am-host" />
      <Rail onMap={whole} />

      <div className="am-top" data-searching={searching || undefined}>
        <SearchBox ref={find} model={model} jobsReady={jobsReady} onPick={pick} onOpenChange={setSearching} />
        <div className="am-chips" role="group" aria-label="Collections">
          {chips.map((s) => (
            <button key={s.id} type="button" data-over aria-pressed={set?.id === s.id}
              onClick={(e) => { find.current?.clear(); if (set?.id === s.id) close(); else { cameFrom.current ??= e.currentTarget; go({ kind: 'set', id: s.id }, { swap: Boolean(set) }); } }}>{s.name}</button>
          ))}
          {chips.length < model.sets.length && <button type="button" data-over onClick={() => setAllChips(true)} aria-label="More collections">More</button>}
        </div>
      </div>

      {sel && (
        <section ref={card} className="am-card" data-over data-stop="peek" aria-label="Details">
          <button type="button" className="am-grab" data-grab data-handle aria-label="Show more or less"><span /></button>
          <div className="am-head" data-grab>
            {star && <RepoHead star={star} detailed={detailed} titleRef={title} />}
            {job && <JobHead job={job} titleRef={title} />}
            {set && <SetHead set={set} detailed={detailed} titleRef={title} />}
          </div>
          <button type="button" className="am-close" data-close aria-label="Close" title="Close (Esc)" onClick={close}><X {...icon} /></button>
          <div className="am-body" data-body key={key}>
            {!detailed && !job && <p className="am-note" role="status">{graph.error ? <>The details did not arrive. <button type="button" className="am-also" data-tap onClick={graph.retry}>Try again</button></> : 'The details are on their way…'}</p>}
            {star && detailed && <RepoBody star={star} model={model} onOpen={pick} />}
            {job && <JobBody job={job} model={model} onOpen={pick} />}
            {set && detailed && <SetBody set={set} model={model} onOpen={pick} />}
          </div>
        </section>
      )}

      <div className="am-tools" data-over>
        <button type="button" className="am-in" aria-label="Zoom in" onClick={() => scene.current?.zoom(0.55)}><Plus {...icon} /></button>
        <button type="button" className="am-out" aria-label="Zoom out" onClick={() => scene.current?.zoom(1.8)}><Minus {...icon} /></button>
        <button type="button" aria-label="Show the whole map" onClick={whole}><LocateFixed {...icon} /></button>
      </div>

      <div className="am-layers" data-over>
        <button type="button" aria-expanded={layersOpen} aria-controls="am-layerbox" aria-label="Layers" onClick={() => setLayersOpen((v) => !v)}><Layers {...icon} /><span>Layers</span></button>
        {layersOpen && (
          <div id="am-layerbox" className="am-layerbox" data-over>
            <label><input type="checkbox" checked={layers.full} onChange={keep('full')} /> Full quality: glow and finer stars</label>
            <label><input type="checkbox" checked={layers.today} onChange={keep('today')} /> Show today's star</label>
            <label><input type="checkbox" checked={layers.quiet} onChange={(e) => setLayers((l) => ({ ...l, quiet: e.target.checked }))} /> Show abandoned projects</label>
            <label><input type="checkbox" checked={layers.lines} onChange={(e) => setLayers((l) => ({ ...l, lines: e.target.checked }))} /> Show all links</label>
            <dl>{Object.entries(STAGE_TINT).map(([stage, tint]) => <div key={stage}><i style={{ background: tint }} />{stage}</div>)}</dl>
            <p>{model.stars.length.toLocaleString('en-US')} projects, as of {day(model.date)}. A link means shared topics or people. <a href="/">About Astrolab</a></p>
          </div>
        )}
      </div>

      <p className="am-hint" role="status" data-shown={(hint || lost) && !sel ? '' : undefined}>{lost ? 'This link names a job that is not on the map right now.' : phone ? 'Drag to move, pinch to zoom, tap a star' : 'Drag to move, scroll to zoom, right-drag to tilt'}</p>
    </div>
  );
}
