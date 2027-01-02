// The first thing the map page loads: just enough to draw every star and name it.
// Columns instead of objects, because that is a third smaller once zipped.
// graph.json follows when the map is on screen; same projects, same order.

const STAGES = ['Hot', 'Rising', 'Classic', 'Mature', 'Declining', 'Abandoned'];

export function buildSky({ nodes, map, computed_at }) {
  const column = (pick) => nodes.map(pick);
  return {
    computed_at,
    map,
    stages: STAGES,
    name: column((n) => n.full_name),
    x: column((n) => n.map[0]), y: column((n) => n.map[1]), z: column((n) => n.map[2]),
    val: column((n) => n.val),
    stage: column((n) => STAGES.indexOf(n.lifecycle_stage)),
    stars: column((n) => n.stars),
  };
}
