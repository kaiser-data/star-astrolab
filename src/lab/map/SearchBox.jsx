import React, { forwardRef, useDeferredValue, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { search } from './search';

/** Finds a project or a job from the guides. "/" jumps here from anywhere on the map. */
const SearchBox = forwardRef(function SearchBox({ model, jobsReady, onPick, onOpenChange }, ref) {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const input = useRef(null), list = useRef(null);
  const query = useDeferredValue(text);
  const found = useMemo(() => search(model, query), [model, query, jobsReady]);
  const options = useMemo(() => {
    const jobs = found.jobs.map((job) => ({ kind: 'job', id: job.id, job })), stars = found.stars.map((i) => ({ kind: 'repo', i }));
    return found.lead === 'stars' ? [...stars, ...jobs] : [...jobs, ...stars];
  }, [found]);
  const showing = open && query.trim().length > 0;

  useEffect(() => { onOpenChange(showing); }, [showing, options.length, onOpenChange]);
  useEffect(() => { setActive(-1); }, [query]);
  useEffect(() => { list.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }); }, [active]);
  useImperativeHandle(ref, () => ({ focus: () => { input.current?.focus(); setOpen(true); }, hide: () => setOpen(false), clear: () => setText('') }), []);

  const choose = (k) => {
    if (!options[k]) return;
    setOpen(false);
    onPick(options[k]); // before the blur: the map notes where the focus was, to give it back later
    input.current?.blur();
  };
  const onKeyDown = (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); if (showing) setOpen(false); else input.current?.blur(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    setOpen(true);
    if (options.length) setActive((a) => (a < 0 && e.key === 'ArrowUp' ? options.length - 1 : (a + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length));
  };

  const group = (kind, label) => {
    const mine = options.map((o, n) => [o, n]).filter(([o]) => o.kind === kind);
    return mine.length > 0 && (
      <div key={kind} role="group" aria-label={label}>
        <h3>{label}</h3>
        {mine.map(([o, n]) => (
          <div key={n} id={`am-hit-${n}`} role="option" aria-selected={n === active} className="am-hit" onClick={() => choose(n)}>
            <b>{o.job ? o.job.task : model.stars[o.i].name}</b>
            <small>{o.job ? o.job.picks.map((p) => (p.repo ?? p.name).split('/').pop()).join(', ') : model.stars[o.i].node.description}</small>
          </div>
        ))}
      </div>
    );
  };

  return (
    <form className="am-find" role="search" autoComplete="off" data-over onSubmit={(e) => { e.preventDefault(); choose(Math.max(0, active)); }}>
      <Search size={20} strokeWidth={1.75} aria-hidden />
      <input
        ref={input} type="search" value={text} placeholder="Search a project or a job" aria-label="Search a project or a job"
        role="combobox" aria-expanded={showing} aria-controls="am-hits" aria-autocomplete="list"
        aria-activedescendant={showing && active >= 0 ? `am-hit-${active}` : undefined}
        enterKeyHint="search" autoCapitalize="off" autoCorrect="off" spellCheck={false}
        onChange={(e) => { setText(e.target.value); setOpen(true); }}
        onClick={() => setOpen(true)} onBlur={() => setOpen(false)} onKeyDown={onKeyDown}
      />
      {text && (
        <button type="button" className="am-clear" aria-label="Clear search" onPointerDown={(e) => e.preventDefault()} onClick={() => { setText(''); input.current?.focus(); }}>
          <X size={20} strokeWidth={1.75} aria-hidden />
        </button>
      )}
      {showing && (
        // pressing the mouse here must not take the focus from the field, or the list would close first
        <div ref={list} id="am-hits" role="listbox" aria-label="Results" className="am-hits" data-over onPointerDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()}>
          {options[0]?.kind === 'repo' ? [group('repo', 'Projects'), group('job', 'Jobs from the guides')] : [group('job', 'Jobs from the guides'), group('repo', 'Projects')]}
          {options.length === 0 && <p>Nothing here matches “{query.trim()}”. Try a broader word, such as “database”.</p>}
        </div>
      )}
    </form>
  );
});

export default SearchBox;
