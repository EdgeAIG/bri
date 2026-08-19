/* ALVAR · profile.js — the dashboard: mastery, streaks, heatmap,
   session log, and the spaced-review queue (SM-2-lite). */
import { PATHS } from "../content/index.js";
import { get, set, dueCards, pathProgress, scheduleCard, touchStreak } from "../store.js";
import { Quiz } from "../quiz.js";
import { esc } from "../math.js";
import { toast } from "../app.js";

export function profileView(){
  const m = document.getElementById("view");
  m.dataset.subject = "default";
  const s = get();
  const paths = [...PATHS, ...Object.values(s.researchPaths||{})];
  const prs = paths.map(p=>({p, pr:pathProgress(p.id)}));
  const locked = prs.reduce((a,x)=>a+Object.values(x.pr.nodeState||{}).filter(v=>v==="done").length,0);
  const due = dueCards(30);
  const st = s.streaks;
  const today = new Date().toISOString().slice(0,10);

  m.innerHTML = `
    <section class="reveal">
      <div class="kicker" style="font-family:var(--font-mono);font-size:12px;letter-spacing:3px;text-transform:uppercase;color:var(--ember);margin-bottom:14px">your dashboard</div>
      <h1>Mastery, measured honestly.</h1>
      <p class="lede serif" style="color:var(--text-2);font-size:1.12rem;margin:12px 0 4px;max-width:660px">Locked steps, spaced reviews, and the streak that keeps the edge sharp. The numbers only move when you <b>prove</b> a step.</p>
    </section>
    <div class="dash-grid reveal">
      <div class="card dash-card"><div class="dc-label">steps locked</div><div class="dc-num">${locked}</div><span class="mono" style="font-size:12px;color:var(--text-3)">across ${prs.filter(x=>x.pr.status!=="new").length} active paths</span></div>
      <div class="card dash-card"><div class="dc-label">streak</div><div class="dc-num">${st.current} <span style="font-size:1.2rem">🔥</span></div><span class="mono" style="font-size:12px;color:var(--text-3)">best ${st.best} · last active ${st.lastActive||"—"}</span></div>
      <div class="card dash-card"><div class="dc-label">reviews due</div><div class="dc-num">${due.length}</div><span class="mono" style="font-size:12px;color:var(--text-3)">${due.length? "your memory is asking": "all clear — go learn something"}</span></div>
      <div class="card dash-card"><div class="dc-label">paths</div><div class="dc-num">${prs.filter(p=>p.pr.status==="mastered").length}/${paths.length}</div><span class="mono" style="font-size:12px;color:var(--text-3)">mastered · ${prs.filter(p=>p.pr.status==="learning"||p.pr.status==="planned").length} in progress</span></div>
    </div>

    ${due.length?`
    <section class="reveal" style="margin-top:34px">
      <div class="section-h"><h2>Spaced review</h2><span class="more serif">due now — your memory set these dates</span></div>
      <div id="review-root"></div>
      <div style="margin-top:16px"><button class="btn primary" id="review-all">Review all due →</button></div>
    </section>`:`
    <section class="reveal" style="margin-top:34px">
      <div class="card" style="padding:26px;text-align:center">
        <div style="font-size:38px">🌱</div>
        <h3 style="margin:8px 0 4px">Nothing due — the queue is empty</h3>
        <p style="color:var(--text-2);font-size:14.5px;max-width:480px;margin:0 auto">Lock in a step and it will come back here on the schedule your memory sets.</p>
      </div>
    </section>`}

    <section class="reveal" style="margin-top:34px">
      <div class="section-h"><h2>Last 16 weeks</h2><span class="more mono">learning days</span></div>
      <div class="card" style="padding:20px"><div class="heatmap" id="heatmap"></div></div>
    </section>

    <section class="reveal" style="margin-top:34px">
      <div class="section-h"><h2>Your paths</h2></div>
      <div class="path-grid">${paths.map(p=>{
        const pr = pathProgress(p.id);
        const n = Object.values(pr.nodeState||{}).filter(v=>v==="done").length;
        const total = p.nodes.length;
        return `
        <a class="card path-card hover" href="#/path/${p.id}" style="--acc:${p.subject==="default"?"var(--ember)":"var(--acc)"}">
          <span class="pc-icon">${esc(p.icon||"◈")}</span>
          <h3>${esc(p.title)}</h3>
          <div class="progress-track" style="margin:6px 0 10px"><div class="progress-fill" style="width:${total?Math.round(n/total*100):0}%"></div></div>
          <span class="pc-meta"><span class="pct">${n}/${total} locked</span><span>${pr.status}</span></span>
          <span class="pc-go">→</span>
        </a>`;}).join("")}</div>
    </section>

    <section class="reveal" style="margin-top:34px">
      <div class="section-h"><h2>Session journal</h2><span class="more serif">the method's artifacts — talk-throughs, notes, lock-ins</span></div>
      <div class="card" style="padding:20px 22px">
        <div id="journal"></div>
        <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
          <button class="btn sm" id="export-session">⬇ Export .alvar session (markdown)</button>
          <span class="footnote" style="align-self:center">The same artifacts the original method writes to <code>~/.alvar/</code> — readable by Obsidian and any Alvar-method agent.</span>
        </div>
      </div>
    </section>
  `;

  /* journal */
  const journal = m.querySelector("#journal");
  const entries = [];
  for(const p of paths){
    const pr = pathProgress(p.id);
    for(const q of pr.quizLog||[]) entries.push({at:q.at, path:p.title, type:"lock-in", text:`${q.node} — ${q.result}`});
    for(const t of pr.talkLog||[]) entries.push({at:t.at, path:p.title, type:"talk-through", text:t.text});
    const notes = pr.notes||{};
    for(const [node, text] of Object.entries(notes)){ if(text) entries.push({at:"", path:p.title, type:"note", text:`${node}: ${text}`}); }
  }
  entries.sort((a,b)=>(b.at||"").localeCompare(a.at||""));
  journal.innerHTML = entries.length ? entries.slice(0,40).map(e=>`
    <div class="review-card" style="align-items:flex-start">
      <span class="badge ${e.type==="lock-in"?"done":"learning"}" style="flex:none;margin-top:2px">${e.type}</span>
      <div style="flex:1">
        <div class="rc-path">${esc(e.path)}</div>
        <div style="font-size:14px;color:var(--text-2);margin-top:2px">${esc(e.text)}</div>
      </div>
      ${e.at?`<span class="rc-due">${esc(e.at.slice(5,16).replace("T"," "))}</span>`:""}
    </div>`).join("")
    : `<div class="empty" style="padding:24px"><p>No sessions yet — lock in a step and it will appear here.</p></div>`;

  m.querySelector("#export-session").addEventListener("click", async ()=>{
    try{
      const {post, get} = await import("../api.js");
      const payload = {id:`alvar-${new Date().toISOString().slice(0,10)}`, kind:"session", data:{title:"ALVAR learning session", map:null, quizLog:[], talkLog:[], notes:{}}};
      for(const p of paths){
        const pr = pathProgress(p.id);
        payload.data.quizLog.push(...(pr.quizLog||[]).map(q=>({...q, path:p.title})));
        payload.data.talkLog.push(...(pr.talkLog||[]).map(t=>({...t, path:p.title})));
        payload.data.notes = {...payload.data.notes, ...Object.fromEntries(Object.entries(pr.notes||{}).filter(([,v])=>v).map(([k,v])=>[`${p.title}/${k}`, v]))};
      }
      const saved = await post("/api/session", payload);
      const md = await post("/api/session/export", {id:payload.id});
      const blob = new Blob([md.markdown], {type:"text/markdown"});
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${payload.id}.md`;
      a.click();
      toast(`Session exported · also saved to ${saved.file}`, "ok");
    }catch(e){ toast("Export failed: "+e.message, "bad"); }
  });


  /* heatmap: 16 weeks × 7 days, oldest top-left */
  const hm = m.querySelector("#heatmap");
  const cells = [];
  const d0 = new Date(); d0.setDate(d0.getDate()-111);
  for(let i=0;i<112;i++){
    const d = new Date(d0); d.setDate(d0.getDate()+i);
    const key = d.toISOString().slice(0,10);
    const n = st.history[key]||0;
    cells.push(`<div class="day" data-n="${Math.min(4,n)}" title="${key}: ${n}">`);
  }
  hm.innerHTML = cells.join("");

  /* review flow */
  const rRoot = m.querySelector("#review-root");
  if(due.length && rRoot){
    let qi = 0;
    const qs = due.map(card=>{
      const p = paths.find(x=>x.id===card.pathId);
      const n = p?.nodes.find(x=>x.id===card.nodeId);
      return {card, p, n};
    }).filter(x=>x.n);
    const renderQ = ()=>{
      if(qi>=qs.length){
        touchStreak();
        rRoot.innerHTML = `<div class="quiz-feedback ok" style="margin:0"><div><b>Queue cleared.</b><span>Your memory thanks you. Come back when the cards say so.</span></div></div>`;
        return;
      }
      const {card, p, n} = qs[qi];
      rRoot.innerHTML = `<div class="quiz-head" style="margin-bottom:12px">
        <span class="quiz-strand">${esc(p.title)}</span><span class="quiz-meta">review ${qi+1} of ${qs.length} · due ${esc((card.nextDue? new Date(card.nextDue).toLocaleDateString():"now"))}</span></div>`;
      const qRoot = document.createElement("div");
      rRoot.appendChild(qRoot);
      const q = n.verify || n.quiz?.[0] || {stem:`What was the claim of “${n.title}”?`, options:[{label:n.claim},{label:"A different idea — close, but not it"}], answer:0, explain:n.claim};
      Quiz(qRoot, {questions:[q], mode:"review", onDone:results=>{
        const ok = results.every(r=>r.correct);
        scheduleCard({pathId:card.pathId, nodeId:card.nodeId, correct:ok});
        qi++;
        const pct = Math.round(qi/qs.length*100);
        rRoot.insertAdjacentHTML("beforebegin", `<div class="progress-track" style="margin:10px 0"><div class="progress-fill" style="width:${pct}%"></div></div>`);
        setTimeout(()=>renderQ(), ok?350:1200);
      }});
    };
    m.querySelector("#review-all").addEventListener("click", ()=>{ renderQ(); });
  }
}
