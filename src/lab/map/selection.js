// What is open on the map lives in the address, so links can be shared and the
// browser's Back button works: ?repo=owner/name, ?job=guide/job or ?set=voice.

export function readSelection(params, model) {
  const repo = params.get('repo'), job = params.get('job'), set = params.get('set');
  if (repo) { const i = model.byName.get(repo.toLowerCase()); return i == null ? null : { kind: 'repo', i }; }
  if (job) return model.jobs.some((j) => j.id === job) ? { kind: 'job', id: job } : null;
  if (set) return model.sets.some((s) => s.id === set) ? { kind: 'set', id: set } : null;
  return null;
}

export function writeSelection(params, sel, model) {
  const p = new URLSearchParams(params);
  for (const k of ['repo', 'job', 'set']) p.delete(k);
  if (sel?.kind === 'repo') p.set('repo', model.stars[sel.i].name);
  else if (sel) p.set(sel.kind, sel.id);
  return p;
}
