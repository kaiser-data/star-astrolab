// Search on the map: a project by name or by what it does, or a job from the guides.

const SMALL_WORDS = new Set('a an the for to of and or in into on with my from your best good tool what which is are how do i can use'.split(' '));
// "recordings" finds "recording", but "css" and "js" stay what they are
const root = (w) => w.replace(/^(.{4,})(ing|s)$/, '$1');

// Short words have to be words ("os" is not in "close"), longer ones may sit inside one.
const says = (text, w) => (w.length > 3 ? text.includes(w)
  : text.split(/[^a-z0-9+#]+/).some((t) => (w.length < 3 ? t === w : t.startsWith(w))));

/** @returns {{ stars: number[], jobs: object[], lead: 'stars' | 'jobs' }} lead: which group to show first */
export function search(model, query) {
  const q = query.trim().toLowerCase();
  const words = q.split(/\s+/).filter((w) => w && !SMALL_WORDS.has(w));
  if (!words.length) return { stars: [], jobs: [], lead: 'jobs' };

  const stars = [];
  for (const s of model.stars) {
    const name = s.name.toLowerCase(), short = name.slice(name.indexOf('/') + 1);
    // the whole name, its start, the start of a word in it ("pdf" in Stirling-PDF), or anywhere
    let score = short === q || name === q ? 100 : short.startsWith(q) ? 60 : short.split(/[^a-z0-9]+/).some((w) => w.startsWith(q)) ? 57 : name.includes(q) ? 40 : 0;
    if (!score) {
      s.hay ??= `${name} ${(s.node.topics ?? []).join(' ')} ${s.node.description ?? ''}`.toLowerCase();
      if (words.every((w) => s.hay.includes(w))) score = 14;
    }
    if (!score) continue;
    stars.push([score + Math.log10(s.node.stars + 1) * 5 - (s.node.lifecycle_stage === 'Abandoned' ? 12 : 0), s.i]);
  }
  // A word in the job itself counts fully; one in its guide, note or reasons counts half.
  const jobs = [];
  for (const job of model.jobs) {
    job.hay ??= [job.task, `${job.guideTitle} ${job.note} ${job.picks.map((p) => `${p.name} ${p.why}`).join(' ')}`].map((t) => t.toLowerCase());
    const share = words.reduce((s, w) => s + (says(job.hay[0], root(w)) ? 1 : says(job.hay[1], root(w)) ? 0.5 : 0), 0) / words.length;
    if (share >= 0.5) jobs.push([share, job]);
  }

  const best = (list, n) => list.sort((a, b) => b[0] - a[0]).slice(0, n).map((x) => x[1]);
  const named = stars.some(([score]) => score >= 57); // the words are (the start of) a project's name
  return { stars: best(stars, 6), jobs: best(jobs, 4), lead: named ? 'stars' : 'jobs' };
}
