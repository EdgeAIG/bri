/* ALVAR · research.js — deep research across paths, subjects, models.
   Any topic → a real learning DAG from Wikipedia's own structure,
   with verified anchor facts and sources. learn-verify claim
   checks. Model research with honest heuristics. */
import { post, get } from "../api.js";
import { set, get as getState } from "../store.js";
import { esc, renderMath } from "../math.js";
import { toast } from "../app.js";

const EXAMPLES = [
  ["Differential forms","mathematics","∫"],
  ["Special relativity","physics","c"],
  ["Photosynthesis","biology","☘"],
  ["Supply and demand","economics","⇅"],
  ["The French Revolution","history","⚜"],
  ["Guitar chords","music","🎸"],
  ["Basketball free throws","body","🏀"],
  ["Machine learning","computing","◈"],
  ["Stoicism","philosophy","❦"],
  ["Fermentation","biology","⚗"],
];

export function researchView(){
  const m = document.getElementById("view");
  m.dataset.subject = "default";
  const q = new URLSearchParams(location.hash.split("?")[1]||"");
  const initial = q.get("q")||"";
  let tab = "path";

  m.innerHTML = `
    <section class="research-hero reveal">
      <div class="kicker">deep research</div>
      <h1>Any topic. A real path.</h1>
      <p class="lede serif" style="font-size:1.15rem;color:var(--text-2);margin-top:12px">ALVAR researches any topic from real sources, turns its structure into a learning DAG, and teaches it with the same loop — probe, plan, teach, lock in. Every fact carries a source you can open.</p>
      <div class="research-bar">
        <input id="research-q" placeholder="What do you want to learn?" value="${esc(initial)}">
        <button class="btn primary" id="research-go">Research →</button>
      </div>
    </section>
    <section class="reveal" style="margin-top:26px">
      <div class="section-h"><h2>Try it on something</h2><span class="more serif">each one becomes a full learning path</span></div>
      <div class="path-grid" id="research-examples">
        ${EXAMPLES.map(([e,subj,ic])=>`
          <button class="card path-card hover" data-e="${esc(e)}" style="text-align:left;border-top-color:var(--ember)">
            <span class="pc-icon" style="color:var(--ember);border-color:var(--ember-line);background:var(--ember-soft)">${ic}</span>
            <h3>${esc(e)}</h3>
            <span class="pc-desc">Research → probe → plan → teach → lock in</span>
            <span class="pc-meta"><span class="pct" style="color:var(--ember)">${esc(subj)}</span><span>curated + live sources</span></span>
          </button>`).join("")}
      </div>
    </section>

    <div class="tag-row reveal">
      ${[["path","Learning path"],["verify","Fact check"],["models","Models"],["subjects","Subject briefs"]].map(([id,l])=>`<button class="subject-tag ${tab===id?"active":""}" data-tab="${id}">${l}</button>`).join("")}
    </div>
    <div id="research-out"></div>
  `;

  const out = m.querySelector("#research-out");
  m.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click", ()=>{
    tab = b.dataset.tab;
    m.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("active", x===b));
    renderTab();
  }));
  m.querySelectorAll("#research-examples button").forEach(b=>b.addEventListener("click", ()=>{
    m.querySelector("#research-q").value = b.dataset.e;
    go();
  }));
  m.querySelector("#research-go").addEventListener("click", go);
  m.querySelector("#research-q").addEventListener("keydown", e=>{ if(e.key==="Enter") go(); });

  function go(){
    const topic = m.querySelector("#research-q").value.trim();
    if(topic.length<2) return;
    tab = "path";
    m.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("active", x.dataset.tab==="path"));
    out.innerHTML = `<div class="empty" style="padding:40px"><div class="spinner" style="width:34px;height:34px;border:3px solid var(--surface-3);border-top-color:var(--ember);border-radius:50%;margin:0 auto 14px;animation:spin .9s linear infinite"></div><p>Researching “${esc(topic)}” across sources…</p></div>`;
    renderPath(topic);
  }

  async function renderTab(){
    out.innerHTML = "";
    if(tab==="path"){ renderPath(m.querySelector("#research-q").value.trim()); }
    else if(tab==="verify"){ renderVerify(); }
    else if(tab==="models"){ renderModels(); }
    else if(tab==="subjects"){ renderSubjects(); }
  }

  /* ── path research ────────────────────────────────────────── */
  async function renderPath(topic){
    if(!topic) return out.innerHTML = `<div class="empty"><div class="big">Type a topic</div><p>Anything: a field, a skill, a sport, a moment in history.</p></div>`;
    let data;
    try{
      data = await post("/api/research/outline", {topic});
    }catch(e){
      return out.innerHTML = `<div class="empty"><div class="big">Research failed</div><p>${esc(e.message)}</p></div>`;
    }
    if(!data.ok){
      return out.innerHTML = `<div class="empty"><div class="big">Hmm.</div><p>${esc(data.error)}</p></div>`;
    }
    out.innerHTML = `
      <div class="card fact-card reveal">
        <div class="quiz-head" style="margin-bottom:10px">
          <span class="verdict-chip confirmed">verified source</span>
          <span class="quiz-meta">${esc(data.pageTitle)}</span>
        </div>
        <h3 style="margin-bottom:8px">${esc(data.summary.split(". ")[0])}.</h3>
        <p style="font-size:14.5px;color:var(--text-2);line-height:1.7">${esc(data.summary.slice(0,600))}${data.summary.length>600?"…":""}</p>
        <a class="src-line" href="${data.url}" target="_blank" rel="noopener">${data.url}</a>
      </div>
      <div class="section-h"><h2>Learning structure — ${data.nodes.length} steps</h2><span class="more serif">from the source's own organization</span></div>
      <div class="card reveal" style="padding:18px">
        <div class="node-list">
          ${data.nodes.map((n,i)=>`
            <div class="node-row">
              <span class="nr-idx">${i+1}</span>
              <span class="nr-title">${esc(n.title)}</span>
              ${n.parent!=null?`<span class="nr-depth">under “${esc(data.nodes[n.parent]?.title||"…")}”</span>`:""}
              ${i>0?`<a class="btn sm ghost" href="#/path/${esc(n.id)}-${slug(data.pageTitle)}">teach this</a>`:""}
            </div>`).join("")}
        </div>
      </div>
      ${data.facts.length?`
      <div class="section-h"><h2>Verified anchor facts</h2><span class="more mono">${data.verified} of ${data.facts.length} checked against the source</span></div>
      ${data.facts.map(f=>`
        <div class="fact-card reveal">
          <div class="quiz-head" style="margin-bottom:8px"><span class="verdict-chip ${f.verified?"confirmed":"unknown"}">${f.verified?"sourced":"thin"}</span><span class="quiz-meta">${esc(f.nodeTitle)}</span></div>
          <p style="font-size:14.5px;color:var(--text-2)">${esc(f.text)}</p>
          ${f.verified?`<a class="src-line" href="${f.source}" target="_blank" rel="noopener">${f.source}</a>`:""}
        </div>`).join("")}`:""}
      <div style="display:flex;gap:12px;margin:24px 0 8px;flex-wrap:wrap">
        <button class="btn primary lg" id="build-path">Build my plan from this →</button>
        <button class="btn lg ghost" id="research-again">↺ Research another angle</button>
      </div>
      <p class="footnote">“Build my plan” turns this outline into a learning path with probe strands, one-step lessons (define → mechanism → why it matters → check), lock-in quizzes, and spaced review — every claim tied to the source above.</p>`;

    out.querySelector("#research-again").addEventListener("click", ()=>{
      out.innerHTML = `<div class="empty"><p>New topic:</p><input id="re-q" style="margin:14px auto;max-width:380px;display:block;width:100%;background:var(--surface);border:1.5px solid var(--line-strong);border-radius:14px;padding:13px 16px" placeholder="Type it…"></div>`;
      out.querySelector("#re-q").focus();
      out.querySelector("#re-q").addEventListener("keydown", e=>{ if(e.key==="Enter" && e.target.value.trim()){ m.querySelector("#research-q").value=e.target.value.trim(); renderPath(e.target.value.trim()); } });
    });
    out.querySelector("#build-path").addEventListener("click", ()=>buildPath(data));
  }

  async function buildPath(data){
    const toastEl = toast("Building your path from the source structure…", "info");
    try{
      const built = await import("../engine.js").then(x=>x.buildPathFromOutline(data));
      set(s=>({...s, researchPaths:{...(s.researchPaths||{}), [built.id]:built}, research:{recent:[{topic:data.topic, at:new Date().toISOString(), pathId:built.id}, ...(s.research?.recent||[])].slice(0,8)}}));
      location.hash = `#/path/${built.id}`;
    }catch(e){
      console.error(e);
      toast("Couldn't build that path — try another topic.", "bad");
    }
  }

  /* ── fact check ───────────────────────────────────────────── */
  function renderVerify(){
    out.innerHTML = `
      <div class="card reveal" style="padding:24px;max-width:720px">
        <div class="quiz-head"><span class="quiz-strand">learn-verify</span><span class="quiz-meta">trust is engineered — a claim is checked before it's taught as fact</span></div>
        <h3 style="margin-bottom:6px">Check a claim</h3>
        <p style="font-size:14px;color:var(--text-2);margin-bottom:14px">One falsifiable sentence. ALVAR searches real sources and returns a verdict with links — <b>never an invented citation</b>.</p>
        <textarea id="claim-ta" style="width:100%;min-height:80px;background:var(--ink-2);border:1.5px solid var(--line-strong);border-radius:12px;padding:12px 14px;font-family:var(--font-serif);font-size:15.5px" placeholder="e.g. The electric and magnetic fields are not separate things — they mix under a change of reference frame."></textarea>
        <div style="text-align:right;margin-top:12px"><button class="btn primary" id="claim-go">Verify against sources →</button></div>
      </div>
      <div id="claim-out"></div>`;
    out.querySelector("#claim-go").addEventListener("click", async ()=>{
      const claim = out.querySelector("#claim-ta").value.trim();
      if(claim.length<8) return;
      const co = out.querySelector("#claim-out");
      co.innerHTML = `<div class="empty"><div class="spinner" style="width:30px;height:30px;border:3px solid var(--surface-3);border-top-color:var(--ember);border-radius:50%;margin:0 auto 12px;animation:spin .9s linear infinite"></div><p>Checking sources…</p></div>`;
      try{
        const r = await post("/api/research/fact", {claim});
        if(!r.ok){ co.innerHTML = `<div class="empty"><p>${esc(r.error)}</p></div>`; return; }
        co.innerHTML = `
          <div class="fact-card reveal">
            <div class="quiz-head" style="margin-bottom:10px">
              <span class="verdict-chip ${r.verdict==="qualified"?"qualified":"unknown"}">${r.verdict}</span>
              <span class="quiz-meta">${esc(r.verdictNote)}</span>
            </div>
            <p style="font-family:var(--font-serif);font-size:17px;font-style:italic;margin-bottom:14px">“${esc(r.claim)}”</p>
            ${r.sources.map(s=>`
              <div style="padding:12px 0;border-top:1px solid var(--line)">
                <b style="font-size:14.5px">${esc(s.title)}</b>
                <p style="font-size:13.5px;color:var(--text-2);margin-top:4px">${esc(s.extract)}</p>
                <a class="src-line" href="${s.url}" target="_blank" rel="noopener">${s.url}</a>
              </div>`).join("")}
          </div>`;
      }catch(e){ co.innerHTML = `<div class="empty"><p>${esc(e.message)}</p></div>`; }
    });
  }

  /* ── model research ───────────────────────────────────────── */
  async function renderModels(){
    out.innerHTML = `<div class="empty"><p>Loading model research…</p></div>`;
    let data;
    try{ data = await get("/api/models") }catch(e){ out.innerHTML = `<div class="empty"><p>${esc(e.message)}</p></div>`; return; }
    out.innerHTML = `
      <div class="section-h"><h2>Which model should be your teacher?</h2><span class="more serif">heuristic ranking — reasoning, math, instruction-following, cost</span></div>
      <div class="dash-grid">
        ${data.tiers.map(t=>`
          <div class="card dash-card">
            <div class="dc-label">${esc(t.label)}</div>
            ${t.picks.map(p=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid var(--line)"><span style="font-size:14px;font-weight:550">${esc(p.name)}</span><span class="mono" style="font-size:11.5px;color:var(--text-3)">${p.costIn}/${p.costOut} $/M</span></div>`).join("")}
            <div style="margin-top:12px"><a class="btn sm" href="#/setup">Use in setup →</a></div>
          </div>`).join("")}
      </div>
      <div class="card reveal" style="overflow-x:auto;padding:0 6px">
        <table class="model-table">
          <thead><tr><th>model</th><th>provider</th><th>context</th><th>$/M in·out</th><th>teaching</th><th>speed</th></tr></thead>
          <tbody>
            ${data.models.map(p=>`
              <tr>
                <td><b>${esc(p.name)}</b><br><span class="mono" style="font-size:11px;color:var(--text-4)">${esc(p.id)}</span></td>
                <td>${esc(p.provider)}</td>
                <td class="mono" style="font-size:12.5px">${p.context>=1e6?"1M":(p.context/1000)+"k"}</td>
                <td class="mono" style="font-size:12.5px">${p.costIn} · ${p.costOut}</td>
                <td><div class="score-bar"><i style="width:${p.teaching}%"></i></div><span class="mono" style="font-size:11.5px;color:var(--text-3)">${p.teaching}/100</span></td>
                <td class="mono" style="font-size:12.5px">${esc(p.speed)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <p class="footnote">${esc(data.heuristicNote)}</p>`;
  }

  /* ── subject briefs ───────────────────────────────────────── */
  function renderSubjects(){
    const briefs = [
      ["Mathematics","The language of structure. Paths here train you to stop guessing and start deriving: every claim is a machine you can take apart."],
      ["Computing","Mental models of computation — not syntax tours. If you can predict a program's output, you can write one."],
      ["Physics","What is really invariant? Physics paths are built on frames, measurements, and the courage to let intuition be rebuilt."],
      ["The body","Physical skills are learned the same way as mental ones: one cue, one drill, one checkpoint — then repetition on a schedule."],
      ["Music","Time, pattern, and expectation. Rhythm is heard before it's read; the interface plays everything it teaches."],
      ["Humanities","Narratives with evidence. Every claim is verified against sources before it's taught as fact."],
    ];
    out.innerHTML = `
      <div class="section-h"><h2>Subject briefs</h2><span class="more serif">how ALVAR teaches each domain</span></div>
      <div class="dash-grid">
        ${briefs.map(([t,d],i)=>`
          <div class="card dash-card">
            <div class="dc-label">${esc(t)}</div>
            <p style="font-size:14.5px;color:var(--text-2);line-height:1.65">${esc(d)}</p>
            <div style="margin-top:12px"><a class="btn sm ghost" href="#/learn?subject=${t==="The body"?"body":t.toLowerCase()}">See paths →</a></div>
          </div>`).join("")}
      </div>`;
  }
}
function slug(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40) }
