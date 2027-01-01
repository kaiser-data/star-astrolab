// Whose stars to map. An explicit argument wins, then STARS_USER from .env or
// the shell. $USERNAME is deliberately not read: Windows and many Linux desktops
// set it to the login name, and zsh refuses to change it.

const DEFAULT_USER = 'kaiser-data';

export function starsUser(args = [], env = process.env) {
  return args.find((a) => !a.startsWith('--')) ?? (env.STARS_USER?.trim() || DEFAULT_USER);
}

/** Snapshots written before 2027-01 carry no username; all came from this account. */
export const sameUser = (a, b) => (a || DEFAULT_USER).toLowerCase() === (b || DEFAULT_USER).toLowerCase();
