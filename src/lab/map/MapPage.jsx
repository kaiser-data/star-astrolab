import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { BookOpen, Layers, List, LocateFixed, Map as MapIcon, MessageCircle, Minus, Plus, X } from 'lucide-react';
import { useGraph } from '../GraphProvider';
import { STAGE_TINT, buildModel, day } from './model';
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
  if (graph.status === 'ready') return <Sky graph={graph} />;
  return (
    <div className="am">
      <Rail />
      <div className="am-wait" role="status">
        {graph.status === 'error'
          ? <><p>The map could not be loaded.</p><button type="button" className="am-also" onClick={() => window.location.reload()}>Try again</button></>
          : <p>Loading the map…</p>}
      </div>
    </div>
  );
}

function Sky({ graph }) {
  const model = useMemo(() => buildModel(graph), [graph.nodes]);
  const phone = useMedia('(max-width: 767px)');
  const calm = useMedia('(prefers-reduced-motion: reduce)');
  const [jobsReady, setJobsReady] = useState(false);
  const [allChips, setAllChips] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  const [layers, setLayers] = useState({ quiet: false, lines: false });
  const [searching, setSearching] = useState(false);
  const [hint, setHint] = useState(true);

  const root = useRef(null), host = useRef(null), card = useRef(null), title = useRef(null), find = useRef(null);
  const scene = useRef(null), cameFrom = useRef(null);

  // The jobs come after the map: it can be used without them.
  useEffect(() => {
    let gone = false;
    fetch('/data/jobs.json').then((r) => (r.ok ? r.json() : []), () => []).then((jobs) => {
      if (gone) return;
      model.addJobs(Array.isArray(jobs) ? jobs : []);
      setJobsReady(true);
    });
    return () => { gone = true; };
  }, [model]);

  // ── What is open lives in the address ─────────────────────────────────────
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  // How many cards lie on top of the plain map in the browser's history. 0 for a card
  // that came from a shared link: there is no plain map below it to go back to.
  const depth = location.state?.depth ?? 0;
  const sel = useMemo(() => readSelection(params, model), [params, model, jobsReady]);
  const key = sel ? `${sel.kind}:${sel.i ?? sel.id}` : '';

  const go = useCallback((next, { swap = false } = {}) => {
    const to = writeSelection(params, next, model);
    if (to.toString() === params.toString()) return;
    navigate({ search: `?${to}` }, { replace: swap, state: { depth: swap ? depth : depth || !sel ? depth + 1 : 0 } });
  }, [params, model, depth, sel, navigate]);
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

  // ── The scene ─────────────────────────────────────────────────────────────
  const on = useRef({});
  on.current = {
    star: (i) => { find.current?.clear(); pick({ kind: 'repo', i }); },
    nothing: () => { if (sel) close(); },
    touch: () => { setHint(false); setLayersOpen(false); find.current?.hide(); if (document.activeElement?.matches('input')) document.activeElement.blur(); },
  };
  useLayoutEffect(() => {
    const s = new MapScene(host.current, model, {
      calm,
      label: `Map of ${model.stars.length.toLocaleString('en-US')} open-source projects. Arrow keys move it, plus and minus zoom. Press slash to search.`,
      on: { star: (i) => on.current.star(i), nothing: () => on.current.nothing(), touch: () => on.current.touch() },
    });
    scene.current = s;
    if (import.meta.env.DEV) window.__astrolabMap = s; // for checks in the browser
    layout.current();
    const ro = new ResizeObserver(() => { layout.current(); });
    ro.observe(root.current);
    return () => { ro.disconnect(); clearTimeout(settle.current); scene.current = null; s.dispose(); };
  }, [model, calm]);

  useEffect(() => { scene.current?.setLayers(layers); }, [layers, model, calm]);
  useEffect(() => { layout.current(); }, [phone, allChips, searching, layersOpen]);

  const wasOpen = useRef(false);
  useLayoutEffect(() => {
    const s = scene.current;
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
    if (card.current) card.current.querySelector('[data-body]').scrollTop = 0;
    if (phone) {
      if (fresh) void card.current.offsetHeight; // start below the edge, then glide up
      sheet.snap(fresh ? (sel.kind === 'repo' ? 'peek' : 'half') : sheet.stop.current === 'full' ? 'half' : sheet.stop.current);
    } else {
      layout.current();
    }
    if (sel.kind === 'repo') { s.setOpen({ focus: sel.i }); s.flyToStar(sel.i); }
    else {
      const ids = sel.kind === 'set' ? model.sets.find((x) => x.id === sel.id).ids
        : model.jobs.find((j) => j.id === sel.id).picks.map((p) => p.repo && model.byName.get(p.repo.toLowerCase())).filter((i) => i != null);
      s.setOpen({ ids });
      if (sel.kind === 'set') s.showAll(); else s.flyToStars(ids);
    }
    title.current?.focus({ preventScroll: true });
  }, [key, model, calm, phone]);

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
            {star && <RepoHead star={star} titleRef={title} />}
            {job && <JobHead job={job} titleRef={title} />}
            {set && <SetHead set={set} titleRef={title} />}
          </div>
          <button type="button" className="am-close" data-close aria-label="Close" title="Close (Esc)" onClick={close}><X {...icon} /></button>
          <div className="am-body" data-body key={key}>
            {star && <RepoBody star={star} model={model} onOpen={pick} />}
            {job && <JobBody job={job} model={model} onOpen={pick} />}
            {set && <SetBody set={set} model={model} onOpen={pick} />}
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
            <label><input type="checkbox" checked={layers.quiet} onChange={(e) => setLayers((l) => ({ ...l, quiet: e.target.checked }))} /> Show abandoned projects</label>
            <label><input type="checkbox" checked={layers.lines} onChange={(e) => setLayers((l) => ({ ...l, lines: e.target.checked }))} /> Show all links</label>
            <dl>{Object.entries(STAGE_TINT).map(([stage, tint]) => <div key={stage}><i style={{ background: tint }} />{stage}</div>)}</dl>
            <p>{model.stars.length.toLocaleString('en-US')} projects, as of {day(model.date)}. A link means shared topics or people. <a href="/">About Astrolab</a></p>
          </div>
        )}
      </div>

      <p className="am-hint" data-shown={hint && !sel ? '' : undefined}>{phone ? 'Drag to move, pinch to zoom, tap a star' : 'Drag to move, scroll to zoom, right-drag to tilt'}</p>
    </div>
  );
}
