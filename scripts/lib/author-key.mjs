// Who wrote a commit, as far as the dataset needs to know: enough to count people and to
// see that the same person works on two projects. GitHub accounts are public names. For
// commits without one, git only has an address or a real name, and those are never kept.

import { createHash } from 'node:crypto';

export function authorKey(author) {
  if (author?.user?.login) return author.user.login;
  const id = author?.email ?? author?.name;
  return id ? `anon-${createHash('sha256').update(id.trim().toLowerCase()).digest('hex').slice(0, 12)}` : 'unknown';
}

export const isAnon = (key) => /^anon-[0-9a-f]{12}$/.test(key);
