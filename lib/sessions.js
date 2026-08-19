/* ─────────────────────────────────────────────────────────────
   ALVAR · sessions.js — persist the learning loop as the
   method's own artifacts: .alvar/LEARNER.md, maps, sessions,
   visuals. The UI writes JSON; this also renders the markdown
   so Obsidian/editors can consume it, exactly like the
   original method.
   ───────────────────────────────────────────────────────────── */
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const HOME = os.homedir();
const BASE = path.join(HOME, ".alvar");
const MAPS = path.join(BASE, "maps");
const SESSIONS = path.join(BASE, "sessions");
const VISUALS = path.join(BASE, "visuals");

async function ensure(){
  for(const d of [BASE, MAPS, SESSIONS, VISUALS]) await fs.promises.mkdir(d,{recursive:true});
}

async function save(payload){
  await ensure();
  const {id="", kind="session", data={}} = payload;
  const safe = String(id).replace(/[^a-z0-9-]+/gi,"-").slice(0,60) || "untitled";
  const file = path.join(SESSIONS, `${safe}.json`);
  await fs.promises.writeFile(file, JSON.stringify({savedAt:new Date().toISOString(), kind, data}, null, 2));
  return {ok:true, file};
}

async function load(id){
  await ensure();
  if(!id) return {ok:false, error:"no id"};
  const file = path.join(SESSIONS, `${String(id).replace(/[^a-z0-9-]+/gi,"-").slice(0,60)}.json`);
  try{ return {ok:true, data:JSON.parse(await fs.promises.readFile(file,"utf8"))} }
  catch{ return {ok:false, error:"no such session"} }
}

async function list(){
  await ensure();
  const files = await fs.promises.readdir(SESSIONS).catch(()=>[]);
  const out = [];
  for(const f of files.filter(f=>f.endsWith(".json"))){
    try{ out.push({id:f.replace(/\.json$/,""), ...JSON.parse(await fs.promises.readFile(path.join(SESSIONS,f),"utf8"))}) }catch{}
  }
  return {ok:true, sessions:out.sort((a,b)=>(b.savedAt||"").localeCompare(a.savedAt||""))};
}

/* render a session as the method's markdown artifact */
async function exportMD(id){
  await ensure();
  const r = await load(id);
  if(!r.ok) return {ok:false, error:"no such session"};
  const {data = {}} = r.data || {};
  const lines = [];
  lines.push(`# Session — ${data.title || id}`);
  lines.push("");
  lines.push(`_Exported from ALVAR Learning First · ${r.data.savedAt||new Date().toISOString()}_`);
  lines.push("");
  if(data.map && data.map.strands){
    lines.push("## Map");
    lines.push("");
    lines.push("| strand | status |");
    lines.push("|--------|--------|");
    for(const [k,v] of Object.entries(data.map.strands)) lines.push(`| ${k} | ${v} |`);
    lines.push("");
  }
  if(data.quizLog && data.quizLog.length){
    lines.push("## Quiz log");
    lines.push("");
    for(const q of data.quizLog) lines.push(`- [${q.at}] ${q.node}: ${q.result}`);
    lines.push("");
  }
  if(data.talkLog && data.talkLog.length){
    lines.push("## Talk-throughs");
    lines.push("");
    for(const t of data.talkLog) lines.push(`- **${t.node}** — ${t.text}`);
    lines.push("");
  }
  if(data.notes){
    lines.push("## Notes");
    lines.push("");
    for(const [node, text] of Object.entries(data.notes)){ if(text) lines.push(`### ${node}`, "", text, ""); }
  }
  lines.push("---");
  lines.push("Resumable by any Alvar-method agent: open this file and continue from the last node.");
  return {ok:true, markdown: lines.join("\n")};
}

module.exports = { save, load, list, exportMD, BASE, MAPS, SESSIONS, VISUALS };
