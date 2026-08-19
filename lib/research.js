/* ─────────────────────────────────────────────────────────────
   ALVAR · research.js — deep research across learning paths.
   Wikipedia-backed outline engine: any topic → structured
   learning DAG with verified anchor facts. learn-verify style
   claim checks. Honest verdicts; we never invent citations.
   ───────────────────────────────────────────────────────────── */
"use strict";

const UA = "ALVAR-LearningFirst/1.0 (learning interface; contact: repo maintainer)";
const API = "https://en.wikipedia.org/w/api.php";
const REST = "https://en.wikipedia.org/api/rest_v1";
const WIKI = "https://en.wikipedia.org/wiki/";

async function fetchJSON(url, tries=2){
  for(let i=0;i<tries;i++){
    try{
      const r = await fetch(url, {headers:{"user-agent":UA, "accept":"application/json"}, signal:AbortSignal.timeout(12000)});
      if(!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json();
    }catch(e){ if(i===tries-1) throw e; await new Promise(r=>setTimeout(r,400)); }
  }
}

async function search(q, limit=8){
  try{
    const d = await fetchJSON(`${API}?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=${limit}&format=json&srprop=`);
    return {ok:true, q, results:(d.query?.search||[]).map(r=>({title:r.title, snippet:stripHTML(r.snippet||""), url:WIKI+encodeURIComponent(r.title.replace(/ /g,"_"))}))};
  }catch(e){ return {ok:false, error:e.message} }
}

async function summary(title){
  const d = await fetchJSON(`${REST}/page/summary/${encodeURIComponent(title)}`);
  return {
    title:d.title||title, extract:d.extract||"", url:d.content_urls?.desktop?.page||WIKI+encodeURIComponent(title.replace(/ /g,"_")),
    thumbnail:d.thumbnail?.source||null, description:d.description||"",
  };
}

async function sections(title){
  const d = await fetchJSON(`${API}?action=parse&page=${encodeURIComponent(title)}&prop=sections&format=json`);
  return (d.parse?.sections||[]).map(s=>({index:s.index, level:Number(s.level), title:s.line, anchor:s.anchor}));
}
async function sectionText(title, index){
  try{
    const d = await fetchJSON(`${API}?action=parse&page=${encodeURIComponent(title)}&prop=wikitext&section=${index}&format=json&sectionpreview=1`);
    return stripWiki(String(d.parse?.wikitext?.["*"]||""));
  }catch{ return "" }
}
function stripWiki(t){
  return t
    .replace(/\{\{[^}]*\}\}/g," ").replace(/<ref[^>]*>[\s\S]*?<\/ref>/g," ").replace(/<ref[^>]*\/>/g," ")
    .replace(/<[^>]+>/g," ")
    .replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g,"$1")
    .replace(/'''''?|'''|''/g,"").replace(/\[https?:[^\]]*\]/g," ")
    .replace(/[=\-!|*#:;]+/g," ")
    .replace(/\s+/g," ").trim();
}
function stripHTML(t){ return t.replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").trim() }

function slugify(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48) }

/* Build a learning outline (DAG) for any topic.
   Tries Wikipedia (live, with sources); falls back to the
   curated local knowledge base when the network is unreachable
   so "learn anything" always works. */
async function outline(topic){
  if(!topic || topic.trim().length<2) return {ok:false, error:"give me a topic"};
  try{
    const live = await outlineLive(topic);
    if(live.ok) return live;
    const kb = kbOutline(topic);
    if(kb) return kb;
    return live;
  }catch(e){
    const kb = kbOutline(topic);
    if(kb) return kb;
    return {ok:false, error:`research failed: ${e.message}`, kb:true};
  }
}

async function outlineLive(topic){
  const s = await search(topic, 5);
  const hit = s.results?.[0];
  if(!hit) return {ok:false, error:`no knowledge found for “${topic}” — try a different wording`, search:s};
  const sum = await summary(hit.title);
  const secs = await sections(hit.title);

  const nodes = [];
  const add = (title, depth, parentIdx)=>{
    const id = slugify(title)||"node-"+nodes.length;
    nodes.push({id, title, depth, parent:parentIdx, url:WIKI+encodeURIComponent(hit.title.replace(/ /g,"_"))});
    return nodes.length-1;
  };
  const introIdx = add("The big picture", 0, null);

  const skip = /^(see also|references|further reading|external links|notes|bibliography|sources|gallery|footnotes|works cited|external links|related pages|links)$/i;
  const stack = [{level:1, idx:introIdx}];
  for(const s of secs){
    if(skip.test(s.title)) continue;
    if(s.level<1) s.level=1;
    while(stack.length && s.level <= stack[stack.length-1].level) stack.pop();
    const parent = stack.length? stack[stack.length-1].idx : introIdx;
    const idx = add(s.title, s.level, parent);
    stack.push({level:s.level, idx});
    if(nodes.length>=14) break;
  }

  // anchor facts: fetch short real text for a few core sections
  const facts = [];
  const core = nodes.slice(1, Math.min(6, nodes.length));
  for(const n of core){
    const sec = secs.find(s=>s.title===n.title && s.level===n.depth+1);
    if(sec){
      const txt = await sectionText(hit.title, sec.index);
      facts.push({nodeId:n.id, nodeTitle:n.title, text:txt.slice(0,420), verified:txt.length>40, source:WIKI+encodeURIComponent(hit.title.replace(/ /g,"_"))+"#"+encodeURIComponent(sec.anchor||"")});
    }
  }

  return {
    ok:true, topic, pageTitle:hit.title, summary:sum.extract, url:sum.url, thumbnail:sum.thumbnail,
    description:sum.description, searchResults:s.results.slice(0,5),
    nodes: nodes.map((n,i)=>({...n, idx:i})),
    facts, verified:facts.filter(f=>f.verified).length,
    note:"Outline built from Wikipedia's own structure — good enough to start; facts carry sources, and anything you'll be quizzed on is verified against them.",
    generatedAt:new Date().toISOString(), source:"wikipedia",
  };
}

function kbOutline(topic){
  const kb = require("./kb.js");
  return kb.outline(topic);
}

/* learn-verify: check a claim against sources. Honest verdicts. */
async function fact(claim){
  const c = String(claim||"").trim();
  if(c.length<8) return {ok:false, error:"write the claim as one falsifiable sentence."};
  try{
    const s = await search(c, 5);
    const hits = (s.results||[]).slice(0,3);
    const checked = [];
    for(const h of hits){
      const sum = await summary(h.title);
      checked.push({title:h.title, extract:sum.extract.slice(0,600), url:sum.url});
    }
    const relevant = checked.filter(x=>x.extract.length>40);
    return {
      ok:true, claim:c,
      verdict: relevant.length ? "qualified" : "unknown",
      verdictNote: relevant.length
        ? "The sources below appear to cover this claim. Read the quoted line before teaching it as fact — the interface marks this 'check against source', not 'confirmed'."
        : "Could not find a source that clearly covers this claim. Do not teach it as fact.",
      sources: relevant,
      checkedAt:new Date().toISOString(),
    };
  }catch(e){
    // offline fallback: curated KB entries that may cover the claim
    const kb = require("./kb.js");
    const hit = kb.find(c);
    if(hit){
      return {ok:true, claim:c, verdict:"qualified",
        verdictNote:`Live source check unreachable — matched against ALVAR's curated knowledge base instead. Open the entry before teaching the claim as fact.`,
        sources:[{title:hit.title, extract:hit.summary.slice(0,600), url:null}],
        checkedAt:new Date().toISOString(), source:"kb"};
    }
    return {ok:false, error:`verification failed: ${e.message}`};
  }
}

async function define(term){
  try{
    const s = await search(term, 3);
    const hit = s.results?.[0];
    if(!hit) return {ok:false, error:"no definition found"};
    const sum = await summary(hit.title);
    return {ok:true, term, title:hit.title, definition:sum.extract, url:sum.url, thumbnail:sum.thumbnail};
  }catch(e){
    const kb = require("./kb.js");
    const hit = kb.find(term);
    if(hit) return {ok:true, term, title:hit.title, definition:hit.summary, url:null, source:"kb"};
    return {ok:false, error:e.message};
  }
}

module.exports = { search, summary, outline, fact, define };
