// Vercel Function: the Astrolab agent connector, POST /api/mcp
//
// MCP over Streamable HTTP, stateless, read-only, no auth, no LLM calls (so no
// spend). Serves from public/data/agent-index.json and public/reports/*.md, both
// bundled via vercel.json `includeFiles`.
//
//   claude mcp add --transport http astrolab https://star-astrolab.vercel.app/api/mcp
//
// No default export: Vercel would treat it as a Node (req, res) handler.

import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createMcpServer, SERVER_INFO } from '../scripts/lib/mcp-server.mjs';

const ROOT = process.cwd();
const MAX_BODY = 256 * 1024;

let index;
const getIndex = () => (index ??= JSON.parse(readFileSync(join(ROOT, 'public/data/agent-index.json'), 'utf8')));
const readGuide = (slug) => {
  const p = join(ROOT, 'public/reports', `${slug}.md`); // slug is validated against the index first
  return existsSync(p) ? readFileSync(p, 'utf8') : null;
};
// No GitHub token is configured on Vercel, so uncurated dependencies get registry
// checks only. Set ASTROLAB_GITHUB_TOKEN to add live GitHub checks.
const server = createMcpServer({ getIndex, readGuide, githubToken: process.env.ASTROLAB_GITHUB_TOKEN || null });

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id, Last-Event-ID',
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...CORS } });

async function handler(req) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (req.method === 'GET') {
    // A browser or a curious human: say what this is. MCP clients asking for an
    // SSE stream get 405, which the spec defines as "no server-initiated stream".
    if ((req.headers.get('accept') || '').includes('text/event-stream')) {
      return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST', ...CORS } });
    }
    return json({ ...SERVER_INFO, transport: 'streamable-http', usage: 'POST JSON-RPC 2.0 MCP messages here', docs: '/llms.txt' });
  }
  if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST', ...CORS } });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Request too large' } }, 413);
  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400);
  }
  const out = await server.handleMessage(payload);
  if (out == null) return new Response(null, { status: 202, headers: CORS });
  return json(out);
}

export const GET = handler;
export const POST = handler;
export const OPTIONS = handler;
export { handler };
