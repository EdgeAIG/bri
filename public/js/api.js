/* ALVAR · api.js — thin fetch wrapper */
export async function api(path, opts={}){
  const r = await fetch(path, {
    headers:{"content-type":"application/json"},
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  let d = null;
  try{ d = await r.json() }catch{}
  if(!r.ok) throw new Error(d?.error || `request failed (${r.status})`);
  return d;
}
export const get = (p)=>api(p);
export const post = (p, body)=>api(p,{method:"POST", body});
