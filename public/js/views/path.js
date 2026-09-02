/* ALVAR · path.js — path page: overview → probe → plan → learn */
import { getPath } from "../content/index.js";
import { get, set, pathProgress } from "../store.js";
import { renderDAG } from "../dag.js";
import { Quiz } from "../quiz.js";
import { esc, renderMath } from "../math.js";
import { toast, modal } from "../app.js";

export function resolvePath(id){
  return getPath(id) || (get().researchPaths||{})[id] || null;
}
export function pathView(id){
  const path = resolvePath(id);
  const m = document.getElementById("view");
  if(!path){
    m.innerHTML = `<div class="empty"><div class="big">No such path</div><a class="btn" href="#/learn">Back to library</a></div>`;
    return;
  }
  m.dataset.subject = path.subject;
  const pr = pathProgress(path.id);
  const map = get().maps[path.id] || {strands:{}};

  m.innerHTML = `
    <section class="path-hero reveal">
      <div class="ph-icon">${esc(path.icon)}</div>
      <div style="flex:1;min-width:280px">
        <div class="crumbs"><a href="#/learn">library</a> · ${esc(path.subject)} · ${esc(path.level)}</div>
        <h1>${esc(path.title)}</h1>
        <p class="goal">${esc(path.goal)}</p>
        <div class="stat-strip">
          <div class="stat-pill"><b>${path.nodes.length}</b><span>reasoning steps</span></div>
          <div class="stat-pill"><b>${path.probe.strands.length} strands</b><span>probe checks</span></div>
          <div class="stat-pill"><b>${doneCount(pr,path)}/${path.nodes.length}</b><span>locked in</span></div>
          <div class="stat-pill"><b>${esc(path.time)}</b><span>estimate</span></div>
        </div>
      </div>
    </section>

    <section class="reveal" id="stage-root" style="margin-top:26px"></section>
  `;

  /* ── stage machine ────────────────────────────────────────── */
  const root = m.querySelector("#stage-root");

  if(pr.status==="mastered"){
    root.innerHTML = `
      <div class="card reveal" style="padding:34px;text-align:center;border-color:var(--ok-line,var(--ok))">
        <div style="font-size:44px">🏆</div>
        <h2 style="margin:10px 0 6px">Path mastered</h2>
        <p style="color:var(--text-2);max-width:520px;margin:0 auto 20px">Every node is locked in. Keep the edge sharp — reviews are scheduled and waiting for you.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <a class="btn" href="#/profile">Spaced review</a>
          <a class="btn primary" href="#/learn">Another path</a>
        </div>
      </div>`;
    return;
  }

  if(pr.status==="new" || pr.status==="probe"){
    renderProbe();
  } else {
    renderPlan();
  }

  /* ── probe stage ──────────────────────────────────────────── */
  function renderProbe(){
    const driver = get().setup.driver || "local";
    if(driver!=="local"){ agentProbe(); return; }
    const strands = path.probe.strands;
    const done = strands.filter(s=>(map.strands[s.id])).length;
    root.innerHTML = `
      <div class="card reveal" style="padding:clamp(20px,3vw,32px)">
        <div class="quiz-head"><span class="quiz-strand">probe</span><span class="quiz-meta">the edge of your mind — ${done}/${strands.length} strands mapped</span></div>
        <h2 style="margin-bottom:8px">Before teaching, we measure.</h2>
        <p style="color:var(--text-2);max-width:640px;font-size:15px">A short graded check, strand by strand. Start wide, then zoom into whatever's ambiguous. It's also a warm-up. Answer honestly — <b>“I don't know” is a map point, not a failure.</b></p>
        <div style="margin-top:18px">
          <div class="progress-track"><div class="progress-fill" style="width:${done/strands.length*100}%" id="probe-progress"></div></div>
          <div id="probe-root" style="margin-top:22px"></div>
        </div>
      </div>`;

    let strandIdx = strands.findIndex(s=>!map.strands[s.id]);
    if(strandIdx===-1) return finishProbe();

    const pRoot = root.querySelector("#probe-root");
    const runStrand = ()=>{
      const strand = strands[strandIdx];
      if(!strand) return finishProbe();
      pRoot.innerHTML = `<div class="quiz-head"><span class="quiz-strand">${esc(strand.label)}</span><span class="quiz-meta">strand ${strandIdx+1} of ${strands.length}</span></div>`;
      const qRoot = document.createElement("div");
      pRoot.appendChild(qRoot);
      const qs = strand.questions.map(q=>({...q, strand:strand.label, id:strand.id+"-q"+Math.random().toString(36).slice(2,6)}));
      Quiz(qRoot, {questions:qs, mode:"probe", shuffle:true, onDone:results=>{
        const r = results[results.length-1];
        let status;
        if(r.correct && r.attempts===1) status = "known";
        else if(r.correct) status = "edge";
        else if(r.idk) status = "blocked";
        else status = "edge";
        set(s=>({
          ...s,
          maps:{...s.maps, [path.id]:{strands:{...s.maps[path.id]?.strands, [strand.id]:status}, updatedAt:new Date().toISOString()}},
          progress:{...s.progress, [path.id]:{...(s.progress[path.id]||{}), status:"probe"}},
        }));
        const correct = r.correct;
        pRoot.innerHTML = `<div class="quiz-feedback ${correct?"ok":"bad"}" style="margin:0">
          <div><b>${correct?"Strand mapped.":"Strand mapped — with a note."}</b>
          <span>${correct? esc(strand.afterKnown||"") : esc(strand.afterWrong||"")}</span></div></div>`;
        const btn = document.createElement("div");
        btn.style.cssText="margin-top:16px;text-align:right";
        btn.innerHTML = `<button class="btn sm primary">${strandIdx===strands.length-1?"Show me the plan →":"Next strand →"}</button>`;
        btn.querySelector("button").addEventListener("click", ()=>{ strandIdx++; runStrand(); });
        pRoot.appendChild(btn);
        const doneN = Object.keys(get().maps[path.id]?.strands||{}).length;
        root.querySelector("#probe-progress").style.width = doneN/strands.length*100+"%";
      }});
    };
    runStrand();
  }

  /* agent-driven probe — the chosen driver asks the questions */
  async function agentProbe(){
    const driver = get().setup.driver;
    const strands = path.probe.strands;
    let history = [];
    root.innerHTML = `
      <div class="card reveal" style="padding:clamp(20px,3vw,32px)">
        <div class="quiz-head"><span class="quiz-strand">probe</span><span class="quiz-meta">the edge of your mind · asked by ${esc(driver==="pi"?"π Pi":">_ OpenCode")}</span></div>
        <h2 style="margin-bottom:8px">Before teaching, we measure.</h2>
        <p style="color:var(--text-2);max-width:640px;font-size:15px">Your teacher is asking the questions now. Answer honestly — <b>“I don't know” is a map point, not a failure.</b></p>
        <div class="agent-strip" style="margin-top:14px"><span class="as-dot"></span><span id="probe-status">${esc(driver==="pi"?"π Pi":">_ OpenCode")} is probing…</span></div>
        <div id="probe-root" style="margin-top:18px"></div>
      </div>`;
    const pRoot = root.querySelector("#probe-root");
    const statusEl = root.querySelector("#probe-status");
    const ctx = {
      phase:"probe", task:`Probe the learner for the path “${path.title}”. Goal: ${path.goal}`,
      pathTitle:path.title, goal:path.goal,
      probeStrands: strands.map(s=>({id:s.id, label:s.label, questions:s.questions})),
    };
    window.__ap = window.__ap || {turns:[]};
    for(let guard=0; guard<30; guard++){
      window.__ap.turns.push({guard, TOP:true});
      let r;
      try{
        const {post} = await import("../api.js");
        r = await post("/api/agent/teach-turn", {driver, history, context:ctx, learner:get().learner||{}});
        if(!r.ok) throw new Error(r.error);
        window.__ap.turns.push({guard, types:r.blocks.map(b=>b.type), strands:r.blocks.map(b=>b.strand||b.label||""), text:(r.text||"").slice(0,60)});
      }catch(e){
        window.__ap.turns.push({guard, ERROR:e.message});
        statusEl.textContent = "Agent unreachable — built-in probe takes over.";
        toast("Agent unreachable — using the built-in probe.", "warn");
        renderProbeLocal();
        return;
      }
      history.push({role:"assistant", content:r.raw});
      const qb = r.blocks.find(b=>b.type==="probe");
      const pb = r.blocks.find(b=>b.type==="plan");
      if(qb){
        const answered = await new Promise(res=>{
          pRoot.innerHTML = `<div class="quiz-head"><span class="quiz-strand">${esc(qb.label||qb.strand||"strand")}</span><span class="quiz-meta">asked by ${esc(driver==="pi"?"π Pi":">_ OpenCode")}</span></div>`;
          const qRoot = document.createElement("div");
          pRoot.appendChild(qRoot);
          const qs = (qb.questions||[]).map(q=>({...q, strand:qb.strand||"strand"}));
          Quiz(qRoot, {questions:qs, mode:"probe", onDone:results=>res(results)});
        });
        history.push({role:"user", answers: answered.map(a=>({strand:a.strand, correct:a.correct, idk:a.idk}))});
        statusEl.textContent = `${driver==="pi"?"π Pi":">_ OpenCode"} is probing…`;
      }
      if(pb){
        const st = pb.strandStatuses||{};
        if(Object.keys(st).length){
          set(s=>({...s, maps:{...s.maps, [path.id]:{strands:st, updatedAt:new Date().toISOString()}}}));
        }
        set(s=>({...s, progress:{...s.progress, [path.id]:{...(s.progress[path.id]||{}), status:"planned"}}}));
        renderPlan();
        if(pb.text){
          const banner = document.createElement("div");
          banner.className = "agent-strip";
          banner.style.marginTop = "16px";
          banner.innerHTML = `<span class="as-dot"></span><span>${esc(driver==="pi"?"π Pi":">_ OpenCode")} explains the plan:</span>
            <div class="lesson-prose" style="margin-top:10px;width:100%">${md(pb.text)}</div>`;
          root.querySelector(".dag-wrap")?.prepend(banner);
        }
        return;
      }
      if(r.blocks.length===0 && r.text){
        pRoot.innerHTML = `<div class="lesson-prose">${md(r.text)}</div>`;
      }
    }
    statusEl.textContent = "Probe exceeded turns — finishing with the built-in plan.";
    set(s=>({...s, progress:{...s.progress, [path.id]:{...(s.progress[path.id]||{}), status:"planned"}}}));
    renderPlan();
  }

  function renderProbeLocal(){ renderProbe(); }

  function finishProbe(){
    set(s=>({...s, progress:{...s.progress, [path.id]:{...(s.progress[path.id]||{}), status:"planned"}}}));
    renderPlan();
  }

  function md(s){
    return String(s||"").split("\n").map(line=>{
      const t = line.trim();
      if(t.startsWith("## ")||t.startsWith("### ")) return `<h4 style="margin:10px 0 6px">${t.replace(/^#+\s/,"")}</h4>`;
      if(t.startsWith("- ")) return `<p style="margin:4px 0;padding-left:12px">· ${esc(t.slice(2))}</p>`;
      return t?`<p style="margin:6px 0">${esc(t)}</p>`:"";
    }).join("");
  }

  /* ── plan stage ───────────────────────────────────────────── */
  function renderPlan(){
    const nodeStatus = computeNodeStatuses(path, get());
    const edges = path.nodes.flatMap(n=>n.prereqs.map(p=>({from:p, to:n.id})));
    root.innerHTML = `
      <div class="reveal">
        <div class="section-h"><h2>The plan for <em>your</em> mind</h2><span class="more serif">shown before teaching — you see what's coming, and it forces the path to be complete</span></div>
        <div class="dag-wrap"><div id="dag-root"></div></div>
        <div class="tag-row" style="margin-top:14px">
          ${legendChip("done","locked in")}${legendChip("known","you've got this")}${legendChip("edge","almost there")}${legendChip("unknown","fresh")}${legendChip("blocked","to be built")}
        </div>
        <div class="card reveal" style="padding:22px 24px;margin-top:8px">
          <h3 style="margin-bottom:8px">What will happen</h3>
          <ul style="color:var(--text-2);font-size:14.5px;line-height:1.9;padding-left:20px">
            <li>We start from what you <b>hold</b> and walk one reasoning step at a time.</li>
            <li>Every node ends in a <b>lock-in quiz</b>. Pass → next node. Fail → we insert the missing prerequisite and rebuild.</li>
            <li>Anything you mark “I don't know” gets <b>built from zero</b> — no skips, no shame.</li>
            <li>Locked nodes return later as <b>spaced reviews</b>, on a schedule your memory sets.</li>
          </ul>
          <div style="display:flex;gap:12px;margin-top:20px;flex-wrap:wrap">
            <a class="btn primary lg" id="start-learning" href="#/learn/${path.id}/${firstReadyNode(path, nodeStatus)}">Freeze the plan — start learning →</a>
            <button class="btn lg ghost" id="re-probe">↺ Re-probe (it changed)</button>
          </div>
        </div>
      </div>`;
    renderDAG(root.querySelector("#dag-root"), {
      nodes:path.nodes.map(n=>({id:n.id, title:n.title, short:n.short||n.title.slice(0,26)})),
      edges, status:nodeStatus,
      onNode:id=>{
        const node = path.nodes.find(n=>n.id===id);
        const st = nodeStatus[id];
        const strands = (node.needs||[]).map(s=>{
          const st2 = get().maps[path.id]?.strands?.[s];
          const label = path.probe.strands.find(x=>x.id===s)?.label || s;
          return `<span class="method-chip"><span style="width:9px;height:9px;border-radius:2px;background:${
            st2==="known"?"var(--ok)":st2==="edge"?"var(--warn)":st2==="blocked"?"transparent":"var(--surface-3)"
          };border:1.5px solid ${st2==="blocked"?"var(--text-4)":"transparent"}"></span>${esc(label)} · ${statusText(st2||"unknown")}</span>`;
        }).join("");
        const done = st==="done";
        modal(`
          <div class="quiz-head"><span class="quiz-strand">${done?"locked in":st}</span><span class="quiz-meta">node ${path.nodes.indexOf(node)+1} of ${path.nodes.length}</span></div>
          <h2 style="margin-bottom:10px">${esc(node.title)}</h2>
          <p style="font-family:var(--font-serif);font-style:italic;color:var(--text-2);font-size:1.05rem;line-height:1.6;margin-bottom:16px">${esc(node.claim)}</p>
          ${strands?`<div class="tag-row" style="margin:0 0 14px">${strands}</div>`:""}
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end">
            ${done?`<a class="btn" href="#/profile">Review it in spaced review</a>`:
              `<a class="btn primary" href="#/learn/${path.id}/${node.id}">${st==="known"?"Verify & move on":"Teach me this step"} →</a>`}
            <button class="btn ghost" data-close>Close</button>
          </div>`);
      },
    });
    root.querySelector("#re-probe").addEventListener("click", ()=>{
      set(s=>({...s, maps:{...s.maps, [path.id]:{strands:{}, updatedAt:new Date().toISOString()}},
        progress:{...s.progress, [path.id]:{...(s.progress[path.id]||{}), status:"probe"}}}));
      pathView(id);
    });
  }
}

/* ── shared helpers ─────────────────────────────────────────── */
export function computeNodeStatuses(path, state){
  const pr = pathProgress(path.id);
  const map = state.maps[path.id]?.strands || {};
  const st = {};
  for(const n of path.nodes){
    if(pr.nodeState[n.id]==="done"){ st[n.id]="done"; continue; }
    const strandStatuses = (n.needs||[]).map(s=>map[s]);
    if(strandStatuses.length && strandStatuses.every(s=>s==="known")) st[n.id]="known";
    else if(strandStatuses.some(s=>s==="blocked")) st[n.id]="blocked";
    else if(strandStatuses.some(s=>s==="unknown")) st[n.id]="unknown";
    else if(strandStatuses.some(s=>s==="edge")) st[n.id]="edge";
    else st[n.id]="ready";
  }
  return st;
}
export function firstReadyNode(path, statuses){
  const order = topoOrder(path);
  const node = order.find(n=>statuses[n.id]==="ready"||statuses[n.id]==="edge"||statuses[n.id]==="unknown"||statuses[n.id]==="blocked"||statuses[n.id]==="known");
  return node ? node.id : order[0]?.id;
}
export function nextNode(path, state, afterId){
  const statuses = computeNodeStatuses(path, state);
  const order = topoOrder(path);
  const idx = order.findIndex(n=>n.id===afterId);
  const rest = order.slice(idx+1);
  const node = rest.find(n=>statuses[n.id]!=="done");
  return node?.id || null;
}
function topoOrder(path){
  const adj={}, indeg={};
  path.nodes.forEach(n=>{adj[n.id]=[]; indeg[n.id]=0});
  path.nodes.forEach(n=>(n.prereqs||[]).forEach(p=>{adj[p].push(n.id); indeg[n.id]++}));
  const q=path.nodes.filter(n=>indeg[n.id]===0).map(n=>n.id), out=[];
  while(q.length){ const id=q.shift(); out.push(id); (adj[id]||[]).forEach(t=>{ if(--indeg[t]===0) q.push(t) }) }
  return out.map(id=>path.nodes.find(n=>n.id===id));
}
function legendChip(kind,label){
  return `<span class="method-chip"><span style="width:10px;height:10px;border-radius:3px;background:${
    kind==="done"?"var(--ok)":kind==="known"?"rgba(76,195,138,.55)":kind==="edge"?"var(--warn)":kind==="unknown"?"var(--surface-3)":"transparent"
  };border:1.5px solid ${kind==="blocked"?"var(--text-4)":"transparent"}"></span>${label}</span>`;
}
function statusText(s){
  return {done:"locked in",known:"you've got this",edge:"almost there",unknown:"fresh",blocked:"to be built",ready:"ready"}[s]||s;
}
function doneCount(pr,path){ return Object.values(pr.nodeState||{}).filter(v=>v==="done").length }
