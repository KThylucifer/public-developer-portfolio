import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequest, decide } from './workflow.mjs';
const records = new Map();
const seed = createRequest('Review fictional website update'); records.set(seed.id, seed);
const send = (res, status, body) => { res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}); res.end(JSON.stringify(body)); };
async function readJSON(req) {
  if (!req.headers['content-type']?.startsWith('application/json')) throw new Error('Expected JSON');
  let body=''; for await (const chunk of req) { body += chunk; if (Buffer.byteLength(body)>4096) throw new Error('Request too large'); }
  return JSON.parse(body);
}
const server = createServer(async (req,res) => {
  const path = new URL(req.url,'http://localhost').pathname;
  try {
    if (req.method==='GET' && path==='/') { res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}); return res.end(await readFile(new URL('./public/index.html',import.meta.url))); }
    if (req.method==='GET' && path==='/api/requests') return send(res,200,[...records.values()]);
    if (req.method==='POST' && path==='/api/requests') { const body=await readJSON(req); const record=createRequest(body.title); records.set(record.id,record); return send(res,201,record); }
    const match=path.match(/^\/api\/requests\/([\w-]+)\/decision$/);
    if (req.method==='POST' && match) { const body=await readJSON(req); const record=records.get(match[1]); if (!record) return send(res,404,{error:'Request not found'}); const updated=decide(record,body.decision); records.set(updated.id,updated); return send(res,200,updated); }
    return send(res,404,{error:'Not found'});
  } catch (error) { return send(res,400,{error:error.message}); }
});
server.listen(Number(process.env.PORT || 3000),'127.0.0.1',()=>console.log('Demo listening on localhost'));
