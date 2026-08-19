/* ALVAR · setup.js — choose your teacher.
   Step 1: Pi, OpenCode, both, or the built-in tutor.
   Step 2: detect / install the chosen agents (+ the Alvar skills).
   Step 3: pick the driver — the agent that runs the loop.
   Step 4: pick the model (research-backed tiers).
   The choice is saved and shown everywhere ("taught by …"). */
import { get, post } from "../api.js";
import { set, get as getState } from "../store.js";
import { esc } from "../math.js";
import { toast } from "../app.js";

export function setupView(){
  const m = document.getElementById("view");
  m.dataset.subject = "default";
  const s = getState();
  let step = 0;
  let chosen = [...s.setup.chosen];
  let driver = s.setup.driver || "local";
  let model = s.setup.model;
  let budget = s.setup.budget || "balanced";
  let agentStatus = null;

  m.innerHTML = `<div class="wizard"></div>`;
  const root = m.querySelector(".wizard");
  boot();

  async function boot(){
    try{ agentStatus = await get("/api/agent/status"); }catch{}
    if(agentStatus?.agents?.pi?.installed && chosen.length===0 && !s.setup.completed){
      chosen = ["pi","opencode"].filter(k=>agentStatus.agents[k]?.installed);
      driver = agentStatus.drivers[0]?.id || "local";
    }
    render();
  }

  function render(){
    const steps = ["Your teacher","Install","Driver","Model"];
    root.innerHTML = `
      <div class="stepper">${steps.map((st,i)=>`<div class="sp ${i<step?"done":i===step?"on":""}"></div>`).join("")}</div>
      <div class="w-step" id="w-body"></div>`;
    const body = root.querySelector("#w-body");
    if(step===0) step0(body);
    else if(step===1) step1(body);
    else if(step===2) step2(body);
    else step3(body);
  }

  /* ── step 0: choose agents ────────────────────────────────── */
  function step0(body){
    const pi = agentStatus?.agents?.pi;
    const oc = agentStatus?.agents?.opencode;
    body.innerHTML = `
      <h1>Who should be your teacher?</h1>
      <p class="lede serif" style="color:var(--text-2);font-size:1.1rem;margin:10px 0 24px;max-width:640px">ALVAR runs the learning loop <em>through</em> a terminal agent of your choice — <b>Pi</b> or <b>OpenCode</b> — or through its own built-in tutor. Choose one, both, or none. You can switch anytime.</p>
      <div style="display:flex;flex-direction:column;gap:14px">
        ${agentCard("pi","Pi","The terminal agent that adapts to you — Eero Alvar's own demo harness, where this method was born.", pi)}
        ${agentCard("opencode","OpenCode","The open-source terminal agent with a native question tool — quiz pickers work out of the box.", oc)}
        <div class="agent-card ${chosen.length===0?"selected":""}" data-ag="none" style="border-style:dashed">
          <div class="ac-logo" style="color:var(--ember);border-color:var(--ember-line)">A</div>
          <div class="ac-body">
            <h3>Built-in tutor <span class="badge done">always available</span></h3>
            <p>ALVAR's own teaching engine — hand-written lessons, generated practice, the full loop, zero setup, works offline.</p>
          </div>
          <span class="ac-check">${chosen.length===0?"●":"○"}</span>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:26px;gap:10px;flex-wrap:wrap">
        <button class="btn ghost" id="w-skip">⚡ Skip — built-in tutor, decide later</button>
        <button class="btn primary lg" id="w-next">Next — install & connect →</button>
      </div>`;
    body.querySelectorAll(".agent-card[data-ag]").forEach(card=>{
      card.addEventListener("click", ()=>{
        const ag = card.dataset.ag;
        if(ag==="none"){
          chosen = [];
        } else {
          chosen = chosen.includes(ag) ? chosen.filter(x=>x!==ag) : [...chosen, ag];
        }
        render();
      });
    });
    body.querySelector("#w-next").addEventListener("click", ()=>{ step=1; render(); });
    body.querySelector("#w-skip").addEventListener("click", ()=>{
      set(s=>({...s, setup:{...s.setup, completed:true, chosen:[], driver:"local", at:new Date().toISOString()}}));
      toast("Built-in tutor active — connect Pi or OpenCode anytime.", "ok");
      location.hash = "#/home";
    });
  }
  function agentCard(id,label,blurb,det){
    const sel = chosen.includes(id);
    return `
      <div class="agent-card ${sel?"selected":""}" data-ag="${id}">
        <div class="ac-logo">${id==="pi"?"π":">_"}</div>
        <div class="ac-body">
          <h3>${label} ${det?.installed?`<span class="badge done">installed</span>`:`<span class="badge warn">not detected</span>`}</h3>
          <p>${blurb}</p>
          <div class="status-line">
            ${det?.installed?`<span class="ok">✓ ${esc(det.version||"")}</span>`:`<span class="no">✗ not installed</span>`}
            ${det?.skillsInstalled?.length?`<span class="ok">✓ ${det.skillsInstalled.length}/5 alvar skills</span>`:`<span class="no">✗ alvar skills</span>`}
            ${det?.hasKeys?.any?`<span class="ok">✓ keys configured</span>`:`<span class="no">no keys yet</span>`}
          </div>
        </div>
        <span class="ac-check">${sel?"●":"○"}</span>
      </div>`;
  }

  /* ── step 1: install ──────────────────────────────────────── */
  function step1(body){
    const dets = chosen.map(k=>agentStatus?.agents?.[k]).filter(Boolean);
    body.innerHTML = `
      <h1>Install & connect</h1>
      <p class="lede serif" style="color:var(--text-2);font-size:1.05rem;margin:10px 0 22px;max-width:620px">ALVAR can install the agent and drop in the five Alvar-method skills for you (npm, ~1–2 min). Or do it yourself — the commands are shown either way.</p>
      ${chosen.length===0?`
        <div class="card" style="padding:24px;border-color:var(--ember-line);background:var(--ember-soft)">
          <h3 style="margin-bottom:6px">Built-in tutor it is.</h3>
          <p style="font-size:14.5px;color:var(--text-2)">No installs. No keys. The full loop runs on ALVAR's own engine — you can connect an agent later from this screen.</p>
        </div>`:
      chosen.map(k=>{
        const a = agentStatus?.agents?.[k];
        return `
        <div class="card" style="padding:20px 22px;margin-bottom:14px">
          <div class="quiz-head" style="margin-bottom:6px"><span class="quiz-strand">${k==="pi"?"π pi":"opencode"}</span><span class="quiz-meta">${a?.installed?"detected — version "+esc(a.version||"?"):"not detected"}</span></div>
          <div class="status-line" style="margin:4px 0 12px">
            ${a?.installed?`<span class="ok">✓ binary ${esc(a.bin||"")}</span>`:""}
            ${a?.allSkillsInstalled?`<span class="ok">✓ all 5 alvar skills in ${esc(a.skillDir||"")}</span>`:a?.skillsInstalled?.length?`<span class="warn">✓ ${a.skillsInstalled.length}/5 skills</span>`:`<span class="no">✗ skills not installed</span>`}
          </div>
          ${!a?.installed?`<pre style="font-size:12.5px;margin-bottom:12px">npm install -g ${k==="pi"?"@earendil-works/pi-coding-agent":"opencode-ai"}</pre>`:""}
          ${!a?.allSkillsInstalled?`<pre style="font-size:12.5px;margin-bottom:12px">${k==="pi"?"mkdir -p ~/.pi/agent/skills":"mkdir -p ~/.config/opencode/skills"}</pre>`:""}
          <button class="btn sm" data-install="${k}">${a?.installed&&a?.allSkillsInstalled?"Reinstall skills":"Install for me →"}</button>
        </div>`;
      }).join("")}
      <div class="console" id="install-console" style="display:none"></div>
      <div style="display:flex;justify-content:space-between;margin-top:24px;gap:10px">
        <button class="btn ghost" id="w-back">← Back</button>
        <button class="btn primary lg" id="w-next">Choose the driver →</button>
      </div>`;
    body.querySelector("#w-back").addEventListener("click", ()=>{ step=0; render(); });
    body.querySelector("#w-next").addEventListener("click", ()=>{
      set(s=>({...s, setup:{...s.setup, chosen}}));
      step=2; render();
    });
    body.querySelectorAll("[data-install]").forEach(b=>b.addEventListener("click", async ()=>{
      const k = b.dataset.install;
      const con = body.querySelector("#install-console");
      con.style.display="block";
      b.disabled = true; b.textContent = "Installing…";
      try{
        const r = await post("/api/agent/install", {agents:[k], skills:true});
        con.innerHTML = r.log.map(l=>esc(l).replace(/^  ✓/,"<span class='ok'>  ✓</span>").replace(/^  ✗/,"<span class='no'>  ✗</span>")).join("\n");
        con.scrollTop = con.scrollHeight;
        toast(`${k==="pi"?"Pi":"OpenCode"} ready — agent + Alvar skills installed.`, "ok");
        agentStatus = await get("/api/agent/status");
        setTimeout(()=>render(), 900);
      }catch(e){
        con.innerHTML = esc(e.message);
        toast("Install failed — the commands are above to run manually.", "bad");
      }
    }));
  }

  /* ── step 2: driver ───────────────────────────────────────── */
  function step2(body){
    const opts = [
      {id:"pi", label:"π Pi", desc:"The demo harness of the method. Quiz tool: quiz / ask_user."},
      {id:"opencode", label:">_ OpenCode", desc:"Open-source, native question tool."},
      {id:"local", label:"A Built-in tutor", desc:"ALVAR's own engine — always available, no keys, offline."},
    ];
    const available = opts.filter(o=>o.id==="local" || chosen.includes(o.id));
    body.innerHTML = `
      <h1>Who drives the loop?</h1>
      <p class="lede serif" style="color:var(--text-2);font-size:1.05rem;margin:10px 0 24px;max-width:620px">The driver is the teacher: it probes you, plans the DAG, teaches each step, scores your lock-in quizzes, and decides what's next. ALVAR's interface renders every turn. Choose one — you can switch anytime.</p>
      <div class="driver-pick">
        ${available.map(o=>`
          <div class="driver-opt ${driver===o.id?"selected":""}" data-d="${o.id}">
            <h3>${o.label} ${driver===o.id?"✓":""}</h3>
            <p>${o.desc}</p>
            ${o.id!=="local"?`
              <div class="status-line" id="dstatus-${o.id}">${agentStatus?.agents?.[o.id]?.installed?`<span class="ok">✓ real agent installed & skilled</span>`:`<span class="no">⚠ offline demo teacher — install ${o.id==="pi"?"Pi":"OpenCode"} to go live</span>`}</div>
              <button class="btn sm ghost" data-test="${o.id}" style="margin-top:8px">Test the connection</button>
              <span class="mono" style="font-size:11px;color:var(--text-4);margin-left:8px" id="testout-${o.id}"></span>`:""}
          </div>`).join("")}
      </div>
      ${driver!=="local"&&chosen.includes(driver)?`
        <div class="card" style="padding:18px 20px;margin-top:18px;border-color:var(--acc-line)">
          <div class="quiz-head" style="margin-bottom:6px"><span class="quiz-strand">how it works</span></div>
          <p style="font-size:14px;color:var(--text-2)">Every lesson turn is a real conversation with <b>${driver==="pi"?"Pi":"OpenCode"}</b>: it receives the transcript and your learner profile, and replies with teaching plus quiz blocks that ALVAR turns into native pickers. Your answers go back to it; it scores and advances, reteaches, or inserts a prerequisite. If the agent isn't reachable, the built-in tutor takes over seamlessly.</p>
        </div>`
      : driver==="local" ? `
        <div class="card" style="padding:18px 20px;margin-top:18px;border-color:var(--ember-line)">
          <div class="quiz-head" style="margin-bottom:6px"><span class="quiz-strand">how it works</span></div>
          <p style="font-size:14px;color:var(--text-2)">The built-in tutor is ALVAR's own teaching engine: hand-written lessons, procedurally generated practice, the full probe → plan → teach → lock-in loop, and spaced review — all local, all offline. Connect Pi or OpenCode later from this screen whenever you want a model-driven teacher instead.</p>
        </div>` : ""}
      <div style="display:flex;justify-content:space-between;margin-top:26px;gap:10px;flex-wrap:wrap">
        <button class="btn ghost" id="w-back">← Back</button>
        <button class="btn primary lg" id="w-next">Pick the model →</button>
      </div>`;
    body.querySelector("#w-back").addEventListener("click", ()=>{ step=1; render(); });
    body.querySelectorAll(".driver-opt").forEach(o=>o.addEventListener("click", (e)=>{
      if(e.target.closest("[data-test]")) return;
      driver = o.dataset.d;
      render();
    }));
    body.querySelectorAll("[data-test]").forEach(b=>b.addEventListener("click", async ()=>{
      const k = b.dataset.test;
      const out = body.querySelector(`#testout-${k}`);
      b.disabled = true; b.textContent = "Testing…";
      try{
        const r = await post("/api/agent/test", {driver:k});
        out.textContent = r.mock ? "→ offline demo teacher answered (install the agent for the real one)" : "→ live agent answered ✓";
        out.style.color = "var(--ok)";
      }catch(e){
        out.textContent = "→ connection failed: "+e.message;
        out.style.color = "var(--bad)";
      }
      b.disabled = false; b.textContent = "Test the connection";
    }));
    body.querySelector("#w-next").addEventListener("click", ()=>{ step=3; render(); });
  }

  /* ── step 3: model ────────────────────────────────────────── */
  async function step3(body){
    body.innerHTML = `
      <h1>Which model teaches?</h1>
      <p class="lede serif" style="color:var(--text-2);font-size:1.05rem;margin:10px 0 22px;max-width:620px">The model's intelligence matters in teaching — Eero's own note. Pick a tier; the interface will recommend a model per tier (research-backed). Configure its key inside the agent itself; ALVAR remembers your choice.</p>
      <div class="driver-pick" id="budget-pick">
        ${[["best","Best teacher — cost no object"],["balanced","Brilliant and affordable"],["budget","Budget, still great"],["local","Runs on your machine"]].map(([id,l])=>`
          <div class="driver-opt ${budget===id?"selected":""}" data-b="${id}"><h3>${esc(l)} ${budget===id?"✓":""}</h3></div>`).join("")}
      </div>
      <div id="model-out" style="margin-top:20px"></div>
      <div class="card" style="padding:20px 22px;margin-top:18px;border-color:var(--line-strong)">
        <div class="quiz-head" style="margin-bottom:8px"><span class="quiz-strand">learner profile</span><span class="quiz-meta">how the teacher talks to you (per the method's LEARNER.md)</span></div>
        <div style="display:flex;gap:14px;flex-wrap:wrap">
          <div style="flex:1;min-width:200px">
            <label class="mono" style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:var(--text-3)">your name</label>
            <input id="lp-name" value="${esc(getState().learner.name||"")}" placeholder="optional" style="width:100%;margin-top:6px;background:var(--ink-2);border:1.5px solid var(--line-strong);border-radius:10px;padding:10px 13px">
          </div>
          <div style="flex:2;min-width:260px">
            <label class="mono" style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:var(--text-3)">explanations I want</label>
            <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap">
              ${[["compact","Compact — dense, no fluff"],["visual","Rich — visuals and analogies"],["socratic","Socratic — questions before answers"]].map(([id,l])=>`
                <button class="subject-tag ${(getState().learner.style||"visual")===id?"active":""}" data-style="${id}">${l}</button>`).join("")}
            </div>
          </div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:24px;gap:10px">
        <button class="btn ghost" id="w-back">← Back</button>
        <button class="btn primary lg" id="w-done">Done — start learning →</button>
      </div>`;
    body.querySelector("#w-back").addEventListener("click", ()=>{ step=2; render(); });
    body.querySelectorAll("[data-b]").forEach(b=>b.addEventListener("click", ()=>{ budget=b.dataset.b; step3(body); }));
    body.querySelectorAll("[data-style]").forEach(b=>b.addEventListener("click", ()=>{
      set(s=>({...s, learner:{...s.learner, style:b.dataset.style}}));
      body.querySelectorAll("[data-style]").forEach(x=>x.classList.toggle("active", x===b));
    }));
    body.querySelector("#w-done").addEventListener("click", ()=>{
      const name = body.querySelector("#lp-name").value.trim();
      set(s=>({...s, learner:{...s.learner, name}, setup:{...s.setup, completed:true, chosen, driver, model, budget, at:new Date().toISOString()}}));
      toast(`Taught by ${driver==="local"?"the built-in tutor":driver==="pi"?"Pi":"OpenCode"}${model?` · ${model}`:""}.`, "ok");
      location.hash = "#/home";
    });
    const out = body.querySelector("#model-out");
    try{
      const data = await post("/api/models/choose", {budget});
      const p = data.pick;
      if(p){
        out.innerHTML = `
          <div class="card" style="padding:20px 22px;border-color:var(--ember-line);background:var(--ember-soft)">
            <div class="quiz-head" style="margin-bottom:8px"><span class="quiz-strand">recommended</span><span class="quiz-meta">${esc(data.budget)} tier</span></div>
            <h3>${esc(p.name)}</h3>
            <p style="font-size:14px;color:var(--text-2);margin-top:4px">${esc(p.notes)}</p>
            <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
              <button class="btn sm primary" id="use-model">Use ${esc(p.name)}</button>
              <button class="btn sm ghost" id="no-model">Built-in tutor, no model</button>
            </div>
            <div class="status-line" style="margin-top:10px"><span class="no">set the provider key in the agent first — ALVAR can't (and won't) store it</span></div>
          </div>
          ${data.alternatives.length?`<p class="footnote">Alternatives: ${data.alternatives.map(a=>esc(a.name)).join(" · ")}</p>`:""}`;
        out.querySelector("#use-model").addEventListener("click", ()=>{ model=p.id; toast(`Model set: ${p.name}`, "ok"); });
        out.querySelector("#no-model").addEventListener("click", ()=>{ model=null; toast("Built-in tutor — no external model.", "ok"); });
      }
    }catch(e){ out.innerHTML = `<p class="footnote">${esc(e.message)}</p>`; }
  }
}
