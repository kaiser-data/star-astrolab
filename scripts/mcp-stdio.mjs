#!/usr/bin/env node
// Astrolab agent connector over stdio, reading the local data (works offline and
// sees unpublished changes). Same tools as the hosted /api/mcp.
//
//   claude mcp add astrolab-local -- node /abs/path/to/scripts/mcp-stdio.mjs
//
// Needs public/data/agent-index.json: run `npm run agent-index` after a data refresh.

import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { createMcpServer } from './lib/mcp-server.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const indexPath = join(root, 'public/data/agent-index.json');
if (!existsSync(indexPath)) {
  process.stderr.write(`astrolab: ${indexPath} is missing. Run: npm run agent-index\n`);
  process.exit(1);
}

let index;
const server = createMcpServer({
  getIndex: () => (index ??= JSON.parse(readFileSync(indexPath, 'utf8'))),
  readGuide: (slug) => {
    const p = join(root, 'public/reports', `${slug}.md`);
    return existsSync(p) ? readFileSync(p, 'utf8') : null;
  },
});

const send = (msg) => process.stdout.write(JSON.stringify(msg) + '\n');
const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', async (line) => {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
  }
  const out = await server.handleMessage(msg);
  if (out != null) send(out);
});
