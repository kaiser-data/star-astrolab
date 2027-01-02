// Stars can be bought; forks rarely are. On 2027-01-01 the scan returned 18
// copycats of known projects (dspy, autogen, smolagents, ...): all ten days old,
// about 640 stars each, and at most one fork.

/** True when a repo has far fewer forks than its stars would explain. */
export function looksFarmed({ stars, forks }) {
  const ratio = forks / Math.max(1, stars);
  return (stars >= 300 && ratio < 0.005) || (stars >= 3000 && ratio < 0.02);
}
