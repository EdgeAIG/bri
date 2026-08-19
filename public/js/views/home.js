/* ALVAR · home.js — the landing: why this is different, and where you left off */
import { PATHS } from "../content/index.js";
import { get, patch, pathProgress } from "../store.js";
import { esc } from "../math.js";

export function homeView(){
  const m = document.getElementById("view");
  const s = get();
  const inProgress = PATHS.filter(p=>{
    const pr = pathProgress(p.id);
    return pr.status==="learning" || pr.status==="planned";
  });
  const done = PATHS.filter(p=>pathProgress(p.id).status==="mastered");

  m.dataset.subject = "default";
  m.innerHTML = `
    <section class="hero reveal">
      <div class="kicker">One teacher · One mind</div>
      <h1>Learn <em>anything</em> —<br>one reasoning step at a time.</h1>
      <p class="lede">ALVAR is a learning-first interface for self-paced learning of any path, any skill — physical or conceptual. Before teaching, it <em>probes</em> the edge of your understanding. Then it <em>plans</em> a path built for <em>your</em> mind. Then it teaches one step, and locks each step in with a quiz before the next.</p>
      <div class="method-row">
        <span class="method-chip"><b>1.</b> Probe your edge</span>
        <span class="method-chip"><b>2.</b> Plan the DAG</span>
        <span class="method-chip"><b>3.</b> Teach one node</span>
        <span class="method-chip"><b>4.</b> Lock it in</span>
        <span class="method-chip"><b>5.</b> Spaced review</span>
      </div>
      <div style="display:flex;gap:12px;margin-top:30px;flex-wrap:wrap">
        <a class="btn primary lg" href="#/learn">Start learning</a>
        <a class="btn lg" href="#/research">Research a topic</a>
        ${s.setup.completed ? "" : `
          <a class="btn ghost lg" href="#/setup">Choose your teacher (Pi / OpenCode)</a>
          <button class="btn lg" id="quick-start" style="border-style:dashed">⚡ Quick start — explore now</button>`}
      </div>
    </section>

    ${inProgress.length?`
      <section class="reveal">
        <div class="section-h"><h2>Pick up where you left off</h2></div>
        <div class="path-grid stagger">${inProgress.map(pathCard).join("")}</div>
      </section>`:""}

    <section class="reveal">
      <div class="section-h"><h2>Learning paths</h2><span class="more serif">probe → plan → teach → lock in</span></div>
      <div class="path-grid stagger">${PATHS.map(pathCard).join("")}</div>
    </section>

    <section class="reveal" style="margin-top:56px">
      <div class="section-h"><h2>Why it teaches better</h2></div>
      <div class="dash-grid">
        <div class="card dash-card">
          <div class="dc-label">Fitted to your edge</div>
          <p style="font-size:14.5px;color:var(--text-2);line-height:1.65">A course made for a crowd can't be optimal for one mind. ALVAR measures what you already hold — and never reteaches it, never skips what you're missing.</p>
        </div>
        <div class="card dash-card">
          <div class="dc-label">Struggle stays in the material</div>
          <p style="font-size:14.5px;color:var(--text-2);line-height:1.65">Order, sources, verification, planning — logistics the system absorbs. Your mental effort goes into the thinking, which is where learning actually happens.</p>
        </div>
        <div class="card dash-card">
          <div class="dc-label">Trust is engineered</div>
          <p style="font-size:14.5px;color:var(--text-2);line-height:1.65">One interface, many sources — with verification built in. When the brain stops hedging about the source, it commits to the idea.</p>
        </div>
        <div class="card dash-card">
          <div class="dc-label">Every step locked</div>
          <p style="font-size:14.5px;color:var(--text-2);line-height:1.65">You can't gaslight yourself into understanding. Each node ends in a lock-in quiz — pass, and the path advances; fail, and a prerequisite is inserted.</p>
        </div>
      </div>
    </section>
  `;
  const qs = m.querySelector("#quick-start");
  if(qs) qs.addEventListener("click", ()=>{
    patch({setup:{completed:true, chosen:[], driver:"local", model:null, budget:"balanced", at:new Date().toISOString()}});
    toast("Built-in tutor active — connect Pi or OpenCode anytime from Setup.", "ok");
    homeView();
  });
}

function pathCard(p){
  const pr = pathProgress(p.id);
  const badge = pr.status==="mastered" ? `<span class="badge done">mastered</span>`
    : (pr.status==="learning"||pr.status==="planned") ? `<span class="badge learning">in progress</span>`
    : `<span class="badge new">new</span>`;
  return `
    <a class="card path-card hover reveal" href="#/path/${p.id}" data-subject="${p.subject}">
      <span class="pc-status">${badge}</span>
      <span class="pc-icon">${esc(p.icon)}</span>
      <h3>${esc(p.title)}</h3>
      <span class="pc-desc">${esc(p.tagline)}</span>
      <span class="pc-meta"><span class="pct">${esc(p.subject)}</span><span>${esc(p.level)}</span><span>${esc(p.time)}</span></span>
      <span class="pc-go">→</span>
    </a>`;
}
