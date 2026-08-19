#!/usr/bin/env node
/* ─────────────────────────────────────────────────────────────
   ALVAR · Learning First — zero-dependency server
   Serves the Learning First UI + API: agents, research, models,
   session files. Node >= 18.
   ───────────────────────────────────────────────────────────── */
"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { fileURLToPath } = require("node:url");

const ROOT = __dirname;
const PUBLIC = path.join(ROOT, "public");
const PORT = Number(process.env.PORT || 4173);
const DEV = process.argv.includes("--dev");

/* ── tiny static server ─────────────────────────────────────── */
const MIME = {
  ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8",
  ".js":"text/javascript; charset=utf-8", ".mjs":"text/javascript; charset=utf-8",
  ".json":"application/json; charset=utf-8", ".svg":"image/svg+xml",
  ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg", ".gif":"image/gif",
  ".webp":"image/webp", ".ico":"image/x-icon", ".woff2":"font/woff2",
  ".md":"text/markdown; charset=utf-8", ".txt":"text/plain; charset=utf-8",
  ".wasm":"application/wasm", ".mp3":"audio/mpeg", ".wav":"audio/wav", ".ogg":"audio/ogg",
};
const SAFE = new Set(["/index.html","/styles","/js","/assets","/content","/progress.html","/favicon.svg"]);

function send(res, code, body, type="application/json; charset=utf-8", extra={}){
  if(!res.headersSent) res.writeHead(code, {"content-type":type, "cache-control":"no-store", ...extra});
  res.end(body);
}
function json(res, code, obj){ send(res, code, JSON.stringify(obj)); }

async function serveStatic(req, res, urlPath){
  let p = decodeURIComponent(urlPath.split("?")[0]);
  if(p === "/") p = "/index.html";
  if(p === "/progress" || p === "/progress.html"){
    try{ send(res, 200, await fs.promises.readFile(path.join(ROOT,"progress.html")), MIME[".html"], {"cache-control":DEV?"no-store":"public, max-age=60"}); return true }
    catch{ return false }
  }
  if(p.endsWith("/")) p += "index.html";
  // allowlist: anything inside /public (index.html, styles, js, vendor, assets, content)
  const rel = p.replace(/^\/+/, "");
  const file = path.normalize(path.join(PUBLIC, rel));
  if(!file.startsWith(PUBLIC)) return false;
  try {
    const stat = await fs.promises.stat(file);
    if(stat.isDirectory()) return false;
    const ext = path.extname(file).toLowerCase();
    send(res, 200, await fs.promises.readFile(file), MIME[ext] || "application/octet-stream", {"cache-control": DEV?"no-store":"public, max-age=60"});
    return true;
  } catch { return false; }
}

/* ── API ────────────────────────────────────────────────────── */
const agents = require("./lib/agents.js");
const research = require("./lib/research.js");
const models = require("./lib/models.js");
const sessions = require("./lib/sessions.js");

async function api(req, res, u){
  const j = (code,obj)=>json(res,code,obj);
  const body = await new Promise(r=>{ let d=""; req.on("data",c=>d+=c); req.on("end",()=>r(d)); }).catch(()=> "");
  const parsed = body ? safeParse(body) : {};

  switch(u.pathname){
    case "/api/health": return j(200,{ok:true,name:"alvar",version:"1.0.0",time:new Date().toISOString()});

    case "/api/agent/status": return j(200, await agents.status());
    case "/api/agent/install": return j(200, await agents.install(parsed));
    case "/api/agent/run": return j(200, await agents.run(parsed));
    case "/api/agent/teach-turn": return j(200, await agents.teachTurn(parsed));
    case "/api/agent/test": return j(200, await agents.teachTurn({driver:parsed.driver, history:[], context:{task:"Reply with exactly: Connection OK."}, learner:{}}));
    case "/api/agent/job": return j(200, agents.job(String(parsed?.jobId || u.searchParams.get("jobId") || "")));
    case "/api/agent/cancel": agents.cancel(parsed?.jobId); return j(200,{ok:true});

    case "/api/research/outline": return j(200, await research.outline(parsed.topic || u.searchParams.get("topic") || ""));
    case "/api/research/fact": return j(200, await research.fact(parsed.claim || u.searchParams.get("claim") || ""));
    case "/api/research/define": return j(200, await research.define(parsed.term || u.searchParams.get("term") || ""));
    case "/api/research/search": return j(200, await research.search(parsed.q || u.searchParams.get("q") || ""));

    case "/api/models": return j(200, models.catalog(parsed));
    case "/api/models/choose": return j(200, models.choose(parsed));

    case "/api/session": {
      if(req.method==="POST") return j(200, await sessions.save(parsed));
      return j(200, await sessions.load(parsed.id || ""));
    }
    case "/api/sessions": return j(200, await sessions.list());
    case "/api/session/export": return j(200, await sessions.exportMD(parsed.id || ""));
  }
  return j(404,{error:"not found"});
}

function safeParse(s){ try{ return JSON.parse(s) }catch{ return {} } }

const server = http.createServer(async (req,res)=>{
  const u = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  try {
    if(u.pathname.startsWith("/api/")){ await api(req,res,u); return; }
    const served = await serveStatic(req,res,u.pathname);
    if(!served) send(res,404,"<!doctype html><h1 style='font-family:serif'>404 — not found</h1>","text/html; charset=utf-8");
  } catch(e){
    if(!res.headersSent) json(res,500,{error:"server error",detail:String(e?.message||e)});
    console.error("[alvar]", e);
  }
});

server.listen(PORT, "0.0.0.0", ()=>{
  console.log(`\n  ALVAR · Learning First`);
  console.log(`  → http://localhost:${PORT}          (the interface)`);
  console.log(`  → http://localhost:${PORT}/progress (live build log)\n`);
});
server.on("error", e=>{ console.error("server error:", e.message); process.exit(1); });
