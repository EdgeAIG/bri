/* ─────────────────────────────────────────────────────────────
   ALVAR · agents.js — detect, install, and drive Pi / OpenCode
   The Setup wizard's engine. Both agents are terminal coding
   agents; ALVAR can also drive them headlessly through the
   Alvar-method teach/probe skills.
   ───────────────────────────────────────────────────────────── */
"use strict";
const { execFile, spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");

const HOME = os.homedir();
const AGENTS = {
  pi: {
    label: "Pi", npm: "@earendil-works/pi-coding-agent", site: "https://pi.dev",
    skillDir: path.join(HOME, ".pi", "agent", "skills"),
    configPath: path.join(HOME, ".pi", "agent", "settings.json"),
    versionFlag: ["--version"], headlessFlag: ["-p"],
    quizTool: "quiz / ask_user",
    blurb: "The terminal coding agent that adapts to you. Eero Alvar's own demo harness — where the method was born.",
  },
  opencode: {
    label: "OpenCode", npm: "opencode-ai", site: "https://opencode.ai",
    skillDir: path.join(HOME, ".config", "opencode", "skills"),
    configPath: path.join(HOME, ".config", "opencode", "opencode.json"),
    versionFlag: ["--version"], headlessFlag: ["run"],
    quizTool: "question",
    blurb: "The open-source terminal AI coding agent with a native question tool and skill support.",
  },
};

const SKILLS = ["teach", "probe", "learn-visual", "learn-verify", "learn-profile"];
const SKILLS_SRC = path.join(__dirname, "..", "skills");

function sh(cmd, args, opts={}){
  return new Promise(res=>{
    execFile(cmd, args, {timeout:15000, windowsHide:true, ...opts}, (err, stdout, stderr)=>{
      res({ok:!err, code:err?.code ?? 0, stdout:String(stdout||"").trim(), stderr:String(stderr||"").trim(), error:err?.message});
    });
  });
}
async function exists(p){ try{ await fs.promises.access(p); return true }catch{ return false } }

async function detectAgent(key){
  const a = AGENTS[key];
  const which = await sh(process.platform==="win32"?"where":"which", [key]);
  const bin = which.ok ? which.stdout.split("\n")[0] : null;
  const version = bin ? (await sh(bin, a.versionFlag)).stdout.split("\n")[0] : null;
  const skillsHere = await exists(a.skillDir);
  const installedSkills = skillsHere ? (await fs.promises.readdir(a.skillDir)).filter(d=>SKILLS.includes(d)) : [];
  const configHere = await exists(a.configPath);
  let config = {};
  if(configHere){ try{ config = JSON.parse(await fs.promises.readFile(a.configPath,"utf8")) }catch{} }
  const hasKeys = detectKeys(key, config);
  return {
    id:key, ...a, installed:!!bin, version:version||null, bin,
    skillDir:a.skillDir, skillsInstalled:installedSkills, allSkillsInstalled:installedSkills.length===SKILLS.length,
    configExists:configHere, hasKeys,
    ready: !!bin && installedSkills.length===SKILLS.length,
  };
}

function detectKeys(key, config){
  const envKeys = Object.keys(process.env).filter(k=>/^(OPENAI|ANTHROPIC|GEMINI|GOOGLE|DEEPSEEK|XAI|GROQ|OPENROUTER|MISTRAL|TOGETHER|OLLAMA|AZURE|OPENCODE|PI_)/i.test(k));
  const configKeys = key==="pi" ? ["provider","apiKey","api_base","baseURL"] : ["provider","apiKey","baseURL"];
  const cfgMatch = Object.keys(config).some(k=>configKeys.includes(k.toLowerCase()) && config[k]);
  return { env:envKeys.length>0, config:cfgMatch, any:envKeys.length>0 || cfgMatch };
}

async function status(){
  const pi = await detectAgent("pi");
  const opencode = await detectAgent("opencode");
  return {
    agents:{pi, opencode},
    anyInstalled: pi.installed || opencode.installed,
    drivers: [
      ...(pi.ready?[{id:"pi",label:"Pi"}]:[]),
      ...(opencode.ready?[{id:"opencode",label:"OpenCode"}]:[]),
    ],
    canInstall: {pi:true, opencode:true},
  };
}

/* install: agent binaries (npm -g) + alvar skills into skill dirs */
async function install({agents=[], skills=true}={}){
  const log = [];
  const results = {};
  for(const key of agents){
    const a = AGENTS[key];
    if(!a) continue;
    log.push(`installing ${a.label} via npm (${a.npm})…`);
    const r = await sh("npm", ["install","-g",a.npm], {timeout:240000, maxBuffer:16*1024*1024});
    log.push(r.ok ? `  ✓ ${a.label} installed` : `  ✗ npm error: ${(r.stderr||r.stdout).slice(0,300)}`);
    results[key] = {agentInstalled:r.ok};
    if(r.ok && skills){
      try{
        await fs.promises.mkdir(a.skillDir,{recursive:true});
        for(const s of SKILLS){
          const src = path.join(SKILLS_SRC, s);
          const dst = path.join(a.skillDir, s);
          await fs.promises.rm(dst,{recursive:true,force:true});
          await fs.promises.cp(src, dst, {recursive:true});
          log.push(`  ✓ skill “${s}” → ${dst}`);
        }
        results[key].skillsInstalled = true;
      }catch(e){ log.push(`  ✗ skill install failed: ${e.message}`); results[key].skillsInstalled=false; }
    }
  }
  return {log, results, status: await status()};
}

/* ── headless run bridge ────────────────────────────────────── */
const jobs = new Map();

function run({driver, prompt="", cwd, model=null, timeoutMs=240000}={}){
  if(!AGENTS[driver]) return {ok:false, error:`unknown driver ${driver}`};
  const jobId = crypto.randomBytes(6).toString("hex");
  const dir = cwd || path.join(HOME, "alvar-learning");
  let cmd, args;
  if(driver==="pi"){
    cmd = "pi";
    args = ["-p", ...(model?["--model",model]:[]), prompt];
  } else {
    cmd = "opencode";
    args = ["run", ...(model?["--model",model]:[]), prompt];
  }
  const child = spawn(cmd, args, {cwd:dir, env:process.env, shell:false});
  const job = {id:jobId, driver, child, log:[], done:false};
  jobs.set(jobId, job);
  const sink = (buf)=>{ job.log.push(String(buf)); if(job.log.length>400) job.log.splice(0, job.log.length-400); };
  child.stdout.on("data", sink);
  child.stderr.on("data", sink);
  const timer = setTimeout(()=>{ if(!job.done){ job.timedOut=true; child.kill("SIGKILL"); } }, timeoutMs);
  child.on("error", e=>{ job.error=e.message; job.done=true; clearTimeout(timer); });
  child.on("exit", code=>{ job.code=code; job.done=true; clearTimeout(timer); });
  return {ok:true, jobId, note:`spawned ${driver}${model?` (${model})`:""} in ${dir}`};
}

function cancel(jobId){ const j = jobs.get(jobId); if(j && !j.done){ j.cancelled=true; j.child.kill("SIGKILL"); return true } return false }

function job(jobId){
  const j = jobs.get(jobId);
  if(!j) return {ok:false, error:"no such job"};
  return {ok:true, id:j.id, done:j.done, code:j.code??null, error:j.error??null, timedOut:!!j.timedOut, cancelled:!!j.cancelled, log:j.log.join("")};
}

/* ── the teacher loop ─────────────────────────────────────────
   The chosen agent (Pi / OpenCode) IS the teacher. The interface
   is its renderer. Every turn: the agent receives the running
   transcript + a context envelope, replies with plain text plus
   @@ALVAR{...} JSON blocks (probe / teach / plan / quiz / score),
   which the interface renders; the learner's answers are appended
   to the transcript and sent back. If the agent binary is not
   installed, an offline demo teacher speaks the same protocol so
   the loop always works — clearly labeled.                          */

function parseEnvelopes(text){
  const blocks = [];
  let rest = String(text||"");
  const re = /@@ALVAR/;
  let m;
  while((m = re.exec(rest))){
    const start = m.index + m[0].length;
    // scan balanced braces
    let depth = 0, i = start, inStr = false;
    for(; i < rest.length; i++){
      const c = rest[i];
      if(inStr){ if(c==='"' && rest[i-1]!=='\\') inStr = false; continue; }
      if(c==='"'){ inStr = true; continue; }
      if(c==='{') depth++;
      else if(c==='}'){ depth--; if(depth===0){ i++; break; } }
    }
    const raw = rest.slice(start, i);
    try{ blocks.push(JSON.parse(raw)); }
    catch{ /* malformed envelope — skip */ }
    rest = rest.slice(0, m.index) + rest.slice(i);
  }
  return {text: rest.trim(), blocks};
}

const METHOD_RULES = `You are the teacher in Eero Alvar's one-to-one method (probe → plan → teach one reasoning step → lock-in quiz).
Hard rules:
- One reasoning step per turn. Never dump a course.
- Do not reteach what the learner already holds; do not present what they cannot yet take in.
- After each taught step, quiz that exact step. Advance only on lock-in. On failure: stay and reteach, or insert a prerequisite.
- Trust is engineered: do not present uncertain claims as fact.
- The learner answers through the interface, not in your text. Never print A/B/C/D as prose.

Communication protocol (mandatory): the interface renders your plain text as-is, and acts on JSON blocks. Emit blocks on their own lines, each starting with @@ALVAR followed by one JSON object:
- @@ALVAR{"type":"probe","strand":"<name>","questions":[<quiz questions>]}
- @@ALVAR{"type":"plan","strandStatuses":{...},"nodes":[{"id":"...","title":"..."}],"edges":[{"from":"...","to":"..."}],"text":"..."}
- @@ALVAR{"type":"teach","text":"<markdown teaching, one step>","claim":"<the claim>","visual":"<optional: balance|slope|limit|pairing|contours|wedge|exterior|minkowski|emix|bodyline|catch|rhythm|machine|frame>","visualClaim":"<what the picture shows>"}
- @@ALVAR{"type":"quiz","questions":[{"stem":"...","options":[{"label":"...","desc":"..."},{"label":"I don't know","desc":"Skip this strand; do not guess."}],"answer":<index>,"explain":"...","strand":"..."}]}
- @@ALVAR{"type":"score","verdict":"advance|reteach|prereq","text":"...","prereqTitle":"... (only with prereq)"}
- @@ALVAR{"type":"done","text":"..."}
Quiz question format: exactly one correct answer; 3 content options plus "I don't know"; shuffle so the correct option is not first; include a short "explain" for the correct answer. You will receive the learner's answers as the next user turn — then emit the score block.`;

function promptFor(phase, history, context, learner){
  const lines = [METHOD_RULES, ""];
  if(learner?.name) lines.push(`The learner is ${learner.name}.`);
  if(learner?.style) lines.push(`Learner's preferred style: ${{compact:"compact, dense, no fluff", visual:"rich, with vivid analogies and mental pictures", socratic:"Socratic: pose the question first, then answer it"}[learner.style]||learner.style}.`);
  lines.push("", `Current task: ${context.task || ""}`, "");
  if(context.node) lines.push(`Node to teach: "${context.node.title}". Claim: "${context.node.claim}".`);
  if(context.pathTitle) lines.push(`Path: "${context.pathTitle}". Goal: ${context.goal || ""}`);
  if(context.probeStrands?.length) lines.push(`Probe strands to map: ${JSON.stringify(context.probeStrands.map(s=>({id:s.id, label:s.label, questions:s.questions})))}`);
  if(context.planNodes?.length) lines.push(`Suggested plan: nodes=${JSON.stringify(context.planNodes.map(n=>n.id))} edges=${JSON.stringify(context.planEdges)}`);
  if(context.prereq) lines.push(`Prerequisite material available for insertion: ${JSON.stringify(context.prereq)}`);
  if(context.reference) lines.push(`Reference lesson material (use it, improve it, never copy it blindly): ${JSON.stringify(context.reference).slice(0, 3000)}`);
  lines.push("", "Previous turns (learner answers included):", ...history.map(h=>`[${h.role}] ${h.content}`).slice(-24));
  return lines.join("\n");
}

async function teachTurn({driver, history=[], context={}, learner={}}){
  if(!AGENTS[driver]) return {ok:false, error:`unknown driver ${driver}`};
  const prompt = promptFor(null, history, context, learner);
  const det = await detectAgent(driver);
  let raw;
  if(det.installed){
    const r = await sh(det.bin, [...AGENTS[driver].headlessFlag, ...(context.model?["--model",context.model]:[]), prompt], {timeout:180000, maxBuffer:8*1024*1024});
    raw = r.ok || !r.stderr ? r.stdout : (r.stdout + "\n" + r.stderr);
    if(!r.ok && !r.stdout) return {ok:false, error:`${driver} failed: ${(r.stderr||"").slice(0,300)}`};
  } else {
    raw = mockTeacher(driver, history, context, learner);
  }
  const {text, blocks} = parseEnvelopes(raw);
  return {ok:true, driver, installed:det.installed, mock:!det.installed, text, blocks, raw: raw.slice(0, 400)};
}

/* offline demo teacher — speaks the protocol so the loop is always live */
function mockTeacher(driver, history, context, learner){
  const out = [];
  const push = b => out.push("@@ALVAR"+JSON.stringify(b));
  const phase = context.phase || "teach";
  if(phase==="probe"){
    const strands = context.probeStrands||[];
    const answered = new Set();
    for(const h of history) if(h.answers) h.answers.forEach(a=>answered.add(a.strand));
    const next = strands.find(s=>!answered.has(s.id));
    if(next) push({type:"probe", strand:next.id, label:next.label, questions:next.questions});
    else push({type:"plan",
      strandStatuses: strandStatusesFrom(history, strands),
      nodes:(context.planNodes||[]).map(n=>({id:n.id, title:n.title})),
      edges:context.planEdges||[],
      text:`Here is the plan for **${context.pathTitle}** — fitted to what the probe just mapped. It starts from what you hold and walks one reasoning step at a time to the goal.`});
    return out.join("\n");
  }
  if(phase==="score"){
    const answers = history.at(-1)?.answers||[];
    const all = answers.every(a=>a.correct);
    const fails = answers.filter(a=>!a.correct).length;
    if(all){ push({type:"score", verdict:"advance", text:"Locked in. The step is yours — moving on."}); }
    else if(context.prereq && (answers.some(a=>a.idk) || fails>=2)){
      push({type:"score", verdict:"prereq", text:"A foundation piece is missing — the step is built on ground that isn't there yet. Inserting the prerequisite before we go on.", prereqTitle:context.prereq.title});
    } else {
      push({type:"score", verdict:"reteach", text:"Not locked yet — and that's the system working. The path doesn't advance on vibes. Let's walk the step once more."});
    }
    return out.join("\n");
  }
  // teach phase (main node or prereq)
  const ref = context.reference;
  const title = context.node?.title || context.prereq?.title || "";
  const claim = context.node?.claim || context.prereq?.claim || "";
  const intro = learner?.name? `${learner.name}, here's the step.` : "Here's the step.";
  push({type:"teach", claim, text:`### ${title}\n\n${intro} **${claim}**\n\n${ref && ref.lead ? ref.lead : ""}${ref && ref.example ? `\n\n**Worked example:**\n${ref.example}` : ""}`,
    visual: context.node?.visual||null, visualClaim: context.node?.visualClaim||null});
  push({type:"quiz", questions: context.quiz||[{stem:`Which statement best matches the claim of “${title}”?`, options:[{label:claim},{label:"A different idea — close, but not it"},{label:"I don't know"}], answer:0, explain:claim, strand:title.slice(0,18)}]});
  return out.join("\n");
}

function strandStatusesFrom(history, strands){
  const per = {};
  for(const h of history) if(h.answers) for(const a of h.answers){
    (per[a.strand] = per[a.strand]||[]).push(a);
  }
  const out = {};
  for(const [strand, ans] of Object.entries(per)){
    if(ans.some(a=>a.idk)) out[strand] = "blocked";
    else if(ans.some(a=>!a.correct)) out[strand] = ans.some(a=>a.correct) ? "edge" : "unknown";
    else out[strand] = "known";
  }
  for(const s of strands) if(!out[s.id]) out[s.id] = "unknown";
  return out;
}

module.exports = { status, install, run, cancel, job, teachTurn, parseEnvelopes, AGENTS, SKILLS };
