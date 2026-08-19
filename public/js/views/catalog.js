/* ALVAR · catalog.js — the Learn view: everything, filterable */
import { PATHS } from "../content/index.js";
import { pathProgress } from "../store.js";
import { esc } from "../math.js";

const SUBJECTS = ["all","mathematics","algebra","calculus","computing","physics","body","music"];

export function catalogView(){
  const m = document.getElementById("view");
  m.dataset.subject = "default";
  let filter = "all";
  const q = new URLSearchParams(location.hash.split("?")[1]||"");
  if(q.get("subject")) filter = q.get("subject");

  m.innerHTML = `
    <section class="reveal" style="max-width:820px">
      <h1 style="margin-bottom:10px">The library</h1>
      <p class="lede serif" style="font-size:1.15rem;color:var(--text-2)">Every path runs the full loop: <b>probe</b> your edge, <b>plan</b> a DAG for your mind, <b>teach</b> one step at a time, <b>lock in</b> each step, and <b>review</b> on a schedule your memory sets.</p>
    </section>
    <section class="card reveal" style="margin-top:22px;padding:22px 24px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;border-left:3px solid var(--ember)">
      <div style="flex:1;min-width:240px">
        <h3 style="margin-bottom:4px">Learn something not on the shelf</h3>
        <p style="font-size:14px;color:var(--text-2)">Any topic — physics, history, a skill, a sport, a craft. ALVAR researches it, builds a learning DAG from real sources, and teaches it with the same loop.</p>
      </div>
      <a class="btn primary" href="#/research">Research any topic →</a>
    </section>
    <div class="tag-row reveal" id="subject-tags">
      ${SUBJECTS.map(s=>`<button class="subject-tag ${s===filter?"active":""}" data-s="${s}">${s}</button>`).join("")}
    </div>
    <div class="path-grid stagger" id="path-grid"></div>
  `;

  function paint(){
    const grid = m.querySelector("#path-grid");
    const list = PATHS.filter(p=>filter==="all"||p.subject===filter);
    grid.innerHTML = list.length ? list.map(card).join("") : `<div class="empty" style="grid-column:1/-1"><div class="big">Nothing here yet</div><p>That shelf is being written. Research it instead.</p></div>`;
    grid.querySelectorAll(".path-card").forEach(el=>{
      el.addEventListener("click", e=>{ if(e.target.closest("a")) return; });
    });
  }
  m.querySelectorAll(".subject-tag").forEach(b=>{
    b.addEventListener("click", ()=>{
      filter = b.dataset.s;
      m.querySelectorAll(".subject-tag").forEach(x=>x.classList.toggle("active", x===b));
      const u = new URLSearchParams(location.hash.split("?")[1]||"");
      u.set("subject", filter);
      history.replaceState(null,"","#/learn?"+u.toString());
      paint();
    });
  });
  paint();
}

function card(p){
  const pr = pathProgress(p.id);
  const badge = pr.status==="mastered" ? `<span class="badge done">mastered</span>`
    : (pr.status==="learning"||pr.status==="planned") ? `<span class="badge learning">in progress</span>`
    : `<span class="badge new">new</span>`;
  return `
    <a class="card path-card hover" href="#/path/${p.id}">
      <span class="pc-status">${badge}</span>
      <span class="pc-icon">${esc(p.icon)}</span>
      <h3>${esc(p.title)}</h3>
      <span class="pc-desc">${esc(p.tagline)}</span>
      <span class="pc-meta"><span class="pct">${esc(p.subject)}</span><span>${esc(p.level)}</span><span>${esc(p.time)}</span></span>
      <span class="pc-go">→</span>
    </a>`;
}
