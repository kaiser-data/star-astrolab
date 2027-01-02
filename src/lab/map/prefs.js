// What a visitor chose under Layers, kept in their browser. Phones start light: a full
// picture costs battery and smoothness there, and it can be switched on with one tap.

const KEY = 'astrolab-map';

export function readPrefs(phone, store = globalThis.localStorage) {
  let saved = {};
  try { saved = JSON.parse(store.getItem(KEY)) ?? {}; } catch { /* private mode, or not ours */ }
  return {
    full: typeof saved.full === 'boolean' ? saved.full : !phone,
    today: typeof saved.today === 'boolean' ? saved.today : true,
  };
}

/** Saves only what was switched by hand, so a later change of the defaults still reaches everybody else. */
export function savePref(name, value, store = globalThis.localStorage) {
  try { store.setItem(KEY, JSON.stringify({ ...JSON.parse(store.getItem(KEY) ?? '{}'), [name]: value })); } catch { /* not kept, still applied */ }
}
