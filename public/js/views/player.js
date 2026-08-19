/* ALVAR · player.js — the teach player.
   When a driver agent (Pi / OpenCode) is chosen, the agent runs
   the loop: it probes, plans, teaches one step, quizzes, scores,
   and decides to advance / reteach / insert a prerequisite — the
   interface renders its turns. The built-in tutor is the local
   engine, used when "Built-in tutor" is the driver or the agent
   is unreachable. */
import { getPath } from "../content/index.js";
import { get, set, pathProgress, scheduleCard, touchStreak } from "../store.js";
import { computeNodeStatuses, nextNode, resolvePath } from "./path.js";
import { Quiz } from "../quiz.js";
import { Visuals } from "../visuals.js";
import { esc, renderMath } from "../math.js";
import { toast, ambient } from "../app.js";

export function playerView(pathId, nodeId){
  const path = getPath(pathId) || (get().researchPaths||{})[pathId] || null;
  const m = document.getElementById("view");
  if(!path){ location.hash="#/learn"; return; }
  m.dataset.subject = path.subject;
  const node = path.nodes.find(n=>n.id===nodeId) || path.nodes[0];
  if(!node){ location.hash=`#/path/${pathId}`; return; }
  const statuses = computeNodeStatuses(path, get());
  const isKnown = statuses[node.id]==="known";
  const idx = path.nodes.indexOf(node);
  const driver = get().setup.driver || "local";

  /* ── shared completion ─────────────────────────────────────── */
  function completeNode(n=node){
    touchStreak();
    set(s=>({
      ...s,
      progress:{...s.progress, [pathId]:{
        ...(s.progress[pathId]||{}),
        status:"learning",
        nodeState:{...(s.progress[pathId]?.nodeState||{}), [n.id]:"done"},
        quizLog:[...(s.progress[pathId]?.quizLog||[]), {node:n.id, at:new Date().toISOString(), result:"locked"}],
      }},
    }));
    scheduleCard({pathId, nodeId:n.id, correct:true});
    const nxt = nextNode(path, get(), n.id);
    if(!nxt){
      set(s=>({...s, progress:{...s.progress, [pathId]:{...(s.progress[pathId]||{}), status:"mastered", completedAt:new Date().toISOString()}}}));
    }
    const doneN = Object.values(get().progress[pathId]?.nodeState||{}).filter(v=>v==="done").length;
    m.innerHTML = `
      <div class="player-wrap reveal" style="max-width:860px;margin:4vh auto 0">
        <div class="card" style="padding:38px;text-align:center;border-color:rgba(76,195,138,.5);background:var(--ok-soft)">
          <div style="font-size:44px">🔒</div>
          <h2 style="margin:12px 0 6px">Locked in.</h2>
          <p style="color:var(--text-2);max-width:520px;margin:0 auto 8px">“${esc(n.short||n.title)}” is yours — not nodded at, <b>proven</b>. It's now scheduled for spaced review; it will return when your memory needs it.</p>
          <div class="stat-strip" style="justify-content:center;margin-top:14px">
            <div class="stat-pill"><b>${doneN}/${path.nodes.length}</b><span>nodes locked</span></div>
            <div class="stat-pill"><b>day ${cardInterval()}</b><span>next review</span></div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px">
            ${nxt?`<a class="btn primary" href="#/learn/${pathId}/${nxt}">Next step →</a>`:""}
            <a class="btn" href="#/path/${pathId}">Back to the plan</a>
            <a class="btn ghost" href="#/profile">Dashboard</a>
          </div>
        </div>
      </div>`;
    function cardInterval(){
      const c = get().review.cards.find(c=>c.pathId===pathId && c.nodeId===n.id);
      return c?.interval || 1;
    }
  }

  /* ── quick-verify for known nodes ─────────────────────────── */
  if(isKnown){
    const q = node.verify || (node.quiz && node.quiz[0] ? node.quiz[0] : null) || {
      stem:`Which statement matches the claim of this step?`,
      options:[{label:"The claim as stated", desc:"as the plan describes it"},{label:"A different mechanism", desc:"close, but not this step"}],
      answer:0, explain:node.claim, strand:"verify",
    };
    m.innerHTML = `
      <div class="player reveal" style="max-width:680px">
        <div class="player-top"><span class="crumbs"><a href="#/path/${pathId}">${esc(path.title)}</a> · step ${idx+1} of ${path.nodes.length}</span></div>
        <span class="badge done" style="display:inline-block;margin:4px 0 12px">you've got this</span>
        <h1 class="node-title">${esc(node.title)}</h1>
        <p class="claim">${esc(node.claim)}</p>
        <p style="color:var(--text-2);max-width:640px;margin-bottom:10px">The probe says you already hold this step. We won't reteach it — just verify it quickly, then move on.</p>
        ${node.recap || (node.sections||[])[0]?.kind==="prose" ? `<div class="lesson-prose" style="font-size:15px;margin-bottom:18px"><p>${rich(node.recap || (node.sections||[])[0].paras[0] || "")}</p></div>`:""}
        <div class="visual-frame" style="padding:10px 16px"><span style="font-size:13px;color:var(--text-3)">Why it's on the path: ${esc(node.nextReason||"every later step leans on this one")} · next: ${esc((path.nodes[idx+1]||{}).title||"—")}</span></div>
        <div id="verify-root" style="margin-top:18px"></div>
      </div>`;
    Quiz(m.querySelector("#verify-root"), {questions:[q], mode:"lockin", onDone:results=>{
      if(results.every(r=>r.correct)){ completeNode(node); }
      else { toast("Worth one more look — reopening the step.", "warn"); openTeach(node); }
    }});
    return;
  }

  openTeach(node);

  /* ── teach mode (agent-driven when a driver is chosen) ────── */
  function openTeach(n){
    if(driver!=="local"){ agentTeach(n); return; }
    openTeachLocal(n);
  }

  /* ── the agent loop: driver runs probe→teach→quiz→score ──── */
  async function agentTeach(n){
    let history = [];
    let prereqMode = false;
    let busy = false;

    m.innerHTML = `
      <div class="player-wrap reveal">
        <div class="player">
          <div class="player-top">
            <span class="crumbs"><a href="#/path/${pathId}">${esc(path.title)}</a> · step ${idx+1} of ${path.nodes.length}</span>
            <span style="flex:1"></span>
            <button class="icon-btn" id="notes-btn" title="Talk-through notes">✎</button>
          </div>
          <div class="agent-strip" id="agent-strip">
            <span class="as-dot"></span>
            <span id="agent-status">This step is taught by <b>${esc(driver==="pi"?"π Pi":">_ OpenCode")}</b>${get().setup.model?` · ${esc(get().setup.model.split("/").pop())}`:""}</span>
            <span style="flex:1"></span>
            <button class="btn sm ghost" id="use-local">Switch to built-in tutor</button>
          </div>
          <div class="progress-track" style="margin-bottom:18px"><div class="progress-fill" id="step-progress" style="width:8%"></div></div>
          <h1 class="node-title">${esc(n.title)}</h1>
          <div id="deck"></div>
          <div class="step-actions" id="step-actions"></div>
        </div>
        <aside class="player-rail" aria-label="path progress">
          <div class="rail-head mono">the path · ${esc(path.title)}</div>
          <div class="rail-nodes">
            ${path.nodes.map((n2,i)=>`
              <a class="rail-node ${n2.id===n.id?"current":""} ${statuses[n2.id]==="done"?"done":""}" href="#/learn/${pathId}/${n2.id}">
                <span class="rn-idx mono">${i+1}</span>
                <span class="rn-title">${esc(n2.short||n2.title)}</span>
                <span class="rn-state">${n2.id===n.id?"◂":statuses[n2.id]==="done"?"✓":""}</span>
              </a>`).join("")}
          </div>
          <div class="rail-foot mono">${Object.values(statuses).filter(s=>s==="done").length}/${path.nodes.length} locked</div>
        </aside>
      </div>
      <div id="notes-root" style="max-width:var(--maxw-narrow);margin:0 auto"></div>`;

    const deck = m.querySelector("#deck");
    const actions = m.querySelector("#step-actions");
    const statusEl = m.querySelector("#agent-status");
    m.querySelector("#use-local").addEventListener("click", ()=>{
      set(s=>({...s, setup:{...s.setup, driver:"local"}}));
      toast("Built-in tutor active.", "ok");
      openTeachLocal(n);
    });

    function setBusy(label){
      busy = true;
      statusEl.innerHTML = label ? `<span class="spin" style="display:inline-block;width:12px;height:12px;border:2px solid rgba(255,255,255,.3);border-top-color:currentColor;border-radius:50%;animation:spin .8s linear infinite"></span> ${esc(label)}` : "";
    }
    function setStatus(label){ statusEl.textContent = label; busy=false; }

    function context(phase){
      const refNode = prereqMode ? n.prereqLesson : n;
      const refSections = refNode.sections||[];
      const prose = (refSections.find(s=>s.kind==="prose")?.paras||[]).join(" ").slice(0,900);
      const ex = refSections.find(s=>s.kind==="example");
      const example = ex ? (ex.setup+" "+(ex.steps||[]).map(s=>s.text).join(" ")).slice(0,600) : "";
      return {
        phase,
        task: prereqMode ? `Teach the prerequisite “${n.prereqLesson.title}” for the node “${n.title}”.` : `Teach the node “${n.title}”.`,
        pathTitle: path.title, goal: path.goal,
        node: prereqMode? undefined : {title:n.title, claim:n.claim},
        prereq: n.prereqLesson ? {title:n.prereqLesson.title, claim:n.prereqLesson.claim} : undefined,
        quiz: (prereqMode? n.prereqLesson.quiz : n.quiz) || [],
        reference: {lead:prose, example},
      };
    }
    function referenceSummary(secs){
      const prose = (secs.find(s=>s.kind==="prose")?.paras||[]).join(" ").slice(0,900);
      const ex = secs.find(s=>s.kind==="example");
      return {lead:prose, example: ex ? (ex.setup+" "+(ex.steps||[]).map(s=>s.text).join(" ")).slice(0,600) : ""};
    }

    async function turn(phase){
      const {post} = await import("../api.js");
      setBusy(prereqMode? `${driver==="pi"?"Pi":"OpenCode"} is teaching the prerequisite…` : `${driver==="pi"?"Pi":"OpenCode"} is teaching this step…`);
      let r;
      try{
        r = await post("/api/agent/teach-turn", {driver, history, context:context(phase), learner:get().learner||{}});
        if(!r.ok) throw new Error(r.error);
      }catch(e){
        setStatus(`${driver==="pi"?"Pi":"OpenCode"} unreachable — built-in tutor takes over.`);
        toast("Agent unreachable — switching to the built-in tutor.", "warn");
        openTeachLocal(n);
        return;
      }
      history.push({role:"assistant", content:r.raw});
      deck.innerHTML = "";
      actions.innerHTML = "";
      if(r.text){
        const box = document.createElement("div");
        box.className = "lesson-prose agent-body reveal";
        box.innerHTML = md(r.text);
        deck.appendChild(box);
      }
      const strip = m.querySelector("#agent-strip");
      if(strip && r.mock){
        strip.querySelector("#agent-status").innerHTML = `Taught by <b>${esc(driver==="pi"?"π Pi":">_ OpenCode")}</b> · <span style="color:var(--warn)">offline demo teacher</span> — install ${esc(driver==="pi"?"Pi":"OpenCode")} for the live agent`;
      } else if(strip && !r.mock){
        strip.querySelector("#agent-status").innerHTML = `Taught by <b>${esc(driver==="pi"?"π Pi":">_ OpenCode")}</b> · <span style="color:var(--ok)">live agent</span>`;
      }
      let quizBlock = null;
      for(const b of r.blocks){
        if(b.type==="teach"){
          const el = document.createElement("div");
          el.className = "agent-taught reveal";
          el.innerHTML = `<div class="quiz-head" style="margin-bottom:10px"><span class="quiz-strand">taught by ${esc(driver==="pi"?"π Pi":">_ OpenCode")}</span><span class="quiz-meta">${prereqMode?"inserted prerequisite":"one step, then the lock-in"}</span></div>
            <div class="lesson-prose">${md(b.text||"")}</div>`;
          if(b.visual && Visuals[b.visual]){
            el.insertAdjacentHTML("beforeend", `<div class="visual-frame">${Visuals.render(b.visual)}${b.visualClaim?`<div class="v-claim">${esc(b.visualClaim)}</div>`:""}</div>`);
          }
          deck.appendChild(el);
          renderMath(el);
        }
        if(b.type==="quiz"){ quizBlock = b; }
        if(b.type==="score"){
          const v = b.verdict;
          if(v==="advance"){
            const panel = document.createElement("div");
            panel.className = "quiz-feedback ok";
            panel.style.marginTop="18px";
            panel.innerHTML = `<div><b>${prereqMode?"Prerequisite locked.":"Locked in."}</b><span>${esc(b.text||"The step is yours.")}</span></div>`;
            deck.appendChild(panel);
            setStatus(`${driver==="pi"?"π Pi":">_ OpenCode"} — locked in ✓`);
            setTimeout(()=>{
              if(prereqMode){ prereqMode=false; history=[]; deck.innerHTML=""; actions.innerHTML=""; setBusy(`${driver==="pi"?"Pi":"OpenCode"} is returning to the step…`); turn("teach"); }
              else completeNode(n);
            }, 700);
            return;
          }
          if(v==="prereq"){
            const panel = document.createElement("div");
            panel.className = "quiz-feedback bad";
            panel.style.marginTop="18px";
            panel.innerHTML = `<div><b>A prerequisite is missing.</b><span>${esc(b.text||"Inserting it now.")}</span></div>`;
            deck.appendChild(panel);
            setStatus(`${driver==="pi"?"Pi":"OpenCode"} — inserting prerequisite…`);
            setTimeout(()=>{ prereqMode=true; history=[]; deck.innerHTML=""; actions.innerHTML=""; turn("teach"); }, 1800);
            return;
          }
          if(v==="reteach"){
            const panel = document.createElement("div");
            panel.className = "quiz-feedback bad";
            panel.style.marginTop="18px";
            panel.innerHTML = `<div><b>Not locked yet — and that's the system working.</b><span>${esc(b.text||"Walking the step once more, differently.")}</span></div>`;
            deck.appendChild(panel);
            setStatus(`${driver==="pi"?"Pi":"OpenCode"} — reteaching…`);
            setTimeout(()=>{ history.push({role:"user", content:"The learner didn't lock the step. Teach it again, differently, then quiz again."}); deck.innerHTML=""; actions.innerHTML=""; turn("teach"); }, 1400);
            return;
          }
        }
        if(b.type==="done"){
          const panel = document.createElement("div");
          panel.className = "quiz-feedback ok";
          panel.style.marginTop="18px";
          panel.innerHTML = `<div><b>Done.</b><span>${esc(b.text||"")}</span></div>`;
          deck.appendChild(panel);
          setStatus(`${driver==="pi"?"π Pi":">_ OpenCode"} — done`);
        }
      }
      if(quizBlock){
        const qRoot = document.createElement("div");
        qRoot.style.marginTop = "20px";
        deck.appendChild(qRoot);
        const qs = (quizBlock.questions||[]).map(q=>({...q, strand:q.strand||(prereqMode? n.prereqLesson.title : n.title).slice(0,18)}));
        setStatus(`${driver==="pi"?"Pi":"OpenCode"} — your turn: the lock-in quiz`);
        Quiz(qRoot, {questions:qs, mode:"lockin", onDone:results=>{
          history.push({role:"user", answers: results.map(r=>({strand:r.strand, correct:r.correct, idk:r.idk}))});
          turn("score");
        }});
      } else if(!r.blocks.some(b=>["score","done"].includes(b.type))){
        // nothing actionable — ask the driver to continue
        actions.innerHTML = `<span style="flex:1"></span><button class="btn primary" id="agent-continue">Continue →</button>`;
        m.querySelector("#agent-continue").addEventListener("click", ()=>{
          history.push({role:"user", content:"Continue."});
          deck.innerHTML=""; actions.innerHTML=""; turn(prereqMode?"teach":"teach");
        });
      }
    }
    turn("teach");
  }

  /* ── local teach mode (built-in tutor engine) ─────────────── */
  function openTeachLocal(n){
    let stepIdx = 0;
    const sections = n.sections || [];
    let notes = get().progress[pathId]?.notes?.[n.id] || "";

    m.innerHTML = `
      <div class="player-wrap reveal">
        <div class="player">
          <div class="player-top">
            <span class="crumbs"><a href="#/path/${pathId}">${esc(path.title)}</a> · step ${idx+1} of ${path.nodes.length}</span>
            <span style="flex:1"></span>
            <button class="icon-btn" id="focus-btn" title="Focus mode — still the background">◐</button>
            <button class="icon-btn" id="notes-btn" title="Talk-through notes">✎</button>
          </div>
          <div id="agent-strip"></div>
          <div class="progress-track" style="margin-bottom:18px"><div class="progress-fill" id="step-progress" style="width:6%"></div></div>
          <h1 class="node-title">${esc(n.title)}</h1>
          <p class="claim">${esc(n.claim)}</p>
          <div id="deck"></div>
          <div class="step-actions" id="step-actions"></div>
        </div>
        <aside class="player-rail" aria-label="path progress">
          <div class="rail-head mono">the path · ${esc(path.title)}</div>
          <div class="rail-nodes">
            ${path.nodes.map((node,i)=>`
              <a class="rail-node ${node.id===n.id?"current":""} ${statuses[node.id]==="done"?"done":""}" href="#/learn/${pathId}/${node.id}">
                <span class="rn-idx mono">${i+1}</span>
                <span class="rn-title">${esc(node.short||node.title)}</span>
                <span class="rn-state">${node.id===n.id?"◂":statuses[node.id]==="done"?"✓":""}</span>
              </a>`).join("")}
          </div>
          <div class="rail-foot mono">${Object.values(statuses).filter(s=>s==="done").length}/${path.nodes.length} locked</div>
        </aside>
      </div>
      <div id="notes-root" style="max-width:var(--maxw-narrow);margin:0 auto"></div>`;

    const deck = m.querySelector("#deck");
    const actions = m.querySelector("#step-actions");
    const notesRoot = m.querySelector("#notes-root");
    const total = sections.length + 1;

    /* agent strip (optional driver reminder) */
    if(driver!=="local"){
      const strip = m.querySelector("#agent-strip");
      const label = driver==="pi" ? "π Pi" : ">_ OpenCode";
      strip.innerHTML = `
        <div class="agent-strip">
          <span class="as-dot"></span>
          <span>Fallback: <b>built-in tutor</b> (${esc(label)} was unreachable).</span>
          <span style="flex:1"></span>
          <button class="btn sm" id="retry-agent">Try ${esc(label)} again</button>
        </div>`;
      strip.querySelector("#retry-agent").addEventListener("click", ()=>{ openTeach(n); });
    }

    m.querySelector("#focus-btn")?.addEventListener("click", ()=>{
      const on = get().settings.focusMode;
      set(s=>({...s, settings:{...s.settings, focusMode:!on}}));
      ambient.setFocus(!on);
      m.querySelector("#focus-btn").style.opacity = on? 1 : .45;
    });
    m.querySelector("#notes-btn")?.addEventListener("click", ()=>{
      const box = notesRoot.querySelector(".talk-box");
      if(!box) return;
      const open = box.style.display==="block";
      box.style.display = open?"none":"block";
      if(!open) box.querySelector("textarea").focus();
    });
    notesRoot.innerHTML = `
      <div class="talk-box" style="display:none">
        <div class="quiz-head"><span class="quiz-strand">talk-through</span><span class="quiz-meta">yap here — reasoning out loud is signal, not homework</span></div>
        <textarea placeholder="Talk through this step… why does it work? where does it pinch?">${esc(notes)}</textarea>
        <div style="margin-top:8px;font-size:12px;color:var(--text-4)">Saved in your session log · <span id="notes-saved">${notes?"saved ✓":"empty"}</span></div>
      </div>`;
    notesRoot.querySelector("textarea").addEventListener("input", debounce(e=>{
      set(s=>({...s, progress:{...s.progress, [pathId]:{...(s.progress[pathId]||{}), notes:{...(s.progress[pathId]?.notes||{}), [n.id]:e.target.value}}}}));
      notesRoot.querySelector("#notes-saved").textContent = "saved ✓";
    }, 400));

    function pct(){ return Math.round(((stepIdx+1)/total)*92+2) }

    function renderStep(){
      if(stepIdx < sections.length){
        const sec = sections[stepIdx];
        deck.innerHTML = `<div class="lesson-step"><div class="step-kicker" style="font-family:var(--font-mono);font-size:11.5px;letter-spacing:1.8px;text-transform:uppercase;color:var(--acc);margin-bottom:14px">step ${stepIdx+1} of ${total}</div>${renderSection(sec)}</div>`;
        renderMath(deck);
        actions.innerHTML = `<span style="flex:1"></span><button class="btn primary" id="next-step">${stepIdx===sections.length-1?"Now prove it — the lock-in quiz →":"Next step →"}</button>`;
        m.querySelector("#next-step").addEventListener("click", ()=>{
          stepIdx++; renderStep();
          m.querySelector("#step-progress").style.width = pct()+"%";
          deck.scrollIntoView({behavior:"smooth", block:"start"});
        });
        wireSection(sec);
        return;
      }
      /* lock-in */
      deck.innerHTML = `
        <div class="step-kicker" style="font-family:var(--font-mono);font-size:11.5px;letter-spacing:1.8px;text-transform:uppercase;color:var(--ember);margin-bottom:14px">lock-in · prove this step to yourself</div>
        <div id="quiz-root"></div>`;
      actions.innerHTML = "";
      const qRoot = deck.querySelector("#quiz-root");
      Quiz(qRoot, {questions:n.quiz||[], mode:"lockin", onDone:results=>{
        if(results.every(r=>r.correct)){ completeNode(n); }
        else {
          deck.innerHTML = `
            <div class="quiz-feedback bad" style="margin:0 0 18px"><div><b>Not locked yet — and that's the system working.</b><span>The path doesn't advance on vibes. Two honest ways forward:</span></div></div>
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <button class="btn" id="retry-node">↺ Walk the step again</button>
              ${n.prereqLesson?`<button class="btn primary" id="insert-prereq">Insert the missing prerequisite →</button>`:""}
            </div>`;
          deck.querySelector("#retry-node").addEventListener("click", ()=>{ stepIdx=0; renderStep(); });
          const ip = deck.querySelector("#insert-prereq");
          if(ip) ip.addEventListener("click", ()=>renderPrereq());
        }
      }});
      m.querySelector("#step-progress").style.width = "94%";
    }

    function renderPrereq(){
      const pl = n.prereqLesson;
      deck.innerHTML = `
        <div class="step-kicker" style="font-family:var(--font-mono);font-size:11.5px;letter-spacing:1.8px;text-transform:uppercase;color:var(--warn);margin-bottom:14px">inserted prerequisite · built before the step it serves</div>
        <h2 style="margin-bottom:6px">${esc(pl.title)}</h2>
        <p class="claim">${esc(pl.claim)}</p>
        <div id="pr-root"></div>`;
      actions.innerHTML = "";
      let i=0;
      const prRoot = deck.querySelector("#pr-root");
      const showNext = ()=>{
        if(i<pl.sections.length){
          const sec = pl.sections[i];
          prRoot.innerHTML = `<div class="lesson-step">${renderSection(sec)}</div>`;
          renderMath(prRoot);
          wireSection(sec, prRoot);
          actions.innerHTML = `<span style="flex:1"></span><button class="btn primary" id="pr-next">${i===pl.sections.length-1?"Quiz me on it →":"Next →"}</button>`;
          actions.querySelector("#pr-next").addEventListener("click", ()=>{ i++; showNext(); });
        } else {
          prRoot.innerHTML = `<div id="pr-quiz"></div>`;
          actions.innerHTML = "";
          Quiz(prRoot.querySelector("#pr-quiz"), {questions:pl.quiz||n.quiz, mode:"lockin", onDone:results=>{
            if(results.every(r=>r.correct)){
              toast("Prerequisite locked. Back to the step — with better ground.", "ok");
              stepIdx=0; renderStep();
            } else {
              prRoot.innerHTML = `<div class="quiz-feedback bad"><div><b>Stay here a moment.</b><span>Walk the prerequisite once more — it exists so the next step can land.</span></div></div>
                <div style="text-align:right;margin-top:14px"><button class="btn" id="pr-again">Walk it again</button></div>`;
              prRoot.querySelector("#pr-again").addEventListener("click", ()=>{ i=0; showNext(); });
            }
          }});
        }
      };
      showNext();
    }

    /* section renderers */
    function renderSection(sec){
      switch(sec.kind){
        case "prose":
          return `<div class="lesson-prose">${sec.paras.map(p=>`<p>${rich(p)}</p>`).join("")}</div>`;
        case "visual": {
          const svg = Visuals.render(sec.visual, sec.opts||{});
          const audioBtn = sec.audio
            ? `<div style="text-align:center;margin-top:12px"><button class="btn sm" data-audio>▶ Hear it — ${esc(sec.audio.label||"play")}</button></div>`
            : "";
          return `<div class="visual-frame">${svg}${audioBtn}${sec.claim?`<div class="v-claim">${esc(sec.claim)}</div>`:""}</div>`;
        }
        case "math":
          return `<div style="margin:10px 0 4px">${blockMath(sec.tex)}</div>${sec.note?`<p style="font-size:14px;color:var(--text-3);text-align:center">${esc(sec.note)}</p>`:""}`;
        case "example":
          return `
            <div class="example-box">
              <div class="ex-head">worked example · ${esc(sec.title||"watch me")}</div>
              <div class="ex-body">
                <div class="ex-steps" id="ex-steps">
                  <div class="ex-step revealed"><span class="mono" style="color:var(--acc);font-size:12px">setup</span><div style="margin-top:4px">${rich(sec.setup||"")}</div></div>
                </div>
                <div style="text-align:right"><button class="btn sm" id="ex-next">Reveal next step →</button></div>
              </div>
            </div>`;
        case "practice":
          return `
            <div class="practice">
              <div class="pr-head"><span class="quiz-strand">your turn</span><span class="quiz-meta">fresh problem — generated, never memorized</span></div>
              <div class="pr-body" id="pr-body">
                <div class="pr-problem" id="pr-problem"></div>
                <div class="pr-input"><input id="pr-answer" placeholder="${esc(sec.placeholder||"your answer")}" autocomplete="off"><button class="btn sm" id="pr-check">Check</button><button class="btn sm ghost" id="pr-hint">Hint</button></div>
                <div id="pr-feedback"></div>
                <div class="pr-tally" id="pr-tally" style="margin-top:12px"></div>
              </div>
            </div>`;
        case "talk":
          return `
            <div class="talk-box">
              <div class="quiz-head"><span class="quiz-strand">say it back</span><span class="quiz-meta">self-explanation is the strongest lock</span></div>
              <p style="font-size:15px;margin-bottom:10px;color:var(--text-2)">${esc(sec.prompt)}</p>
              <textarea id="talk-ta" placeholder="Explain it in your own words — then compare with the expert version."></textarea>
              <div style="text-align:right;margin-top:10px"><button class="btn sm" id="talk-reveal">Compare with an expert phrasing →</button></div>
              <div id="talk-expert" style="display:none;margin-top:14px;padding:14px 16px;background:var(--surface);border:1px solid var(--line-strong);border-radius:var(--r-md);font-family:var(--font-serif);font-size:15.5px;color:var(--text-2);line-height:1.7">${rich(sec.expert)}</div>
            </div>`;
        default:
          return `<p style="color:var(--text-3)">(unknown section type)</p>`;
      }
    }

    function wireSection(sec, scope=deck){
      if(sec.audio && scope.querySelector("[data-audio]")){
        scope.querySelector("[data-audio]").addEventListener("click", async ()=>{
          const { playPattern, playMelody } = await import("../audio.js");
          if(sec.audio.melody) playMelody(sec.audio.melody, sec.audio.bpm||96);
          else playPattern({bpm:sec.audio.bpm||80, beats:sec.audio.beats||4, duration:sec.audio.duration||1.6});
        });
      }
      if(sec.kind==="example"){
        let si = 0;
        const stepsEl = scope.querySelector("#ex-steps");
        const btn = scope.querySelector("#ex-next");
        const push = ()=>{
          if(si>=sec.steps.length){ btn.textContent="✓ all steps"; btn.disabled=true; return; }
          const st = sec.steps[si];
          const el = document.createElement("div");
          el.className="ex-step revealed";
          el.innerHTML = `<span class="mono" style="color:var(--acc);font-size:12px">step ${si+1}</span><div style="margin-top:4px">${rich(st.text)}</div>${st.why?`<div class="es-why">why: ${rich(st.why)}</div>`:""}`;
          stepsEl.appendChild(el);
          si++;
          if(si>=sec.steps.length){ btn.textContent="✓ all steps"; btn.disabled=true; }
          renderMath(el);
          el.scrollIntoView({behavior:"smooth", block:"nearest"});
        };
        btn.addEventListener("click", push);
      }
      if(sec.kind==="practice"){
        let prob = sec.make ? sec.make() : null;
        const tally = {right:0, wrong:0, help:0};
        const probEl = scope.querySelector("#pr-problem");
        const ansEl = scope.querySelector("#pr-answer");
        const fbEl = scope.querySelector("#pr-feedback");
        const tallyEl = scope.querySelector("#pr-tally");
        const paintTally = ()=>{
          tallyEl.innerHTML = `correct ${tally.right} · missed ${tally.wrong} · hints ${tally.help} ${tally.right>0?`· <b style="color:var(--ok)">you've got the move</b>`:""}`;
        };
        const newProblem = ()=>{
          prob = sec.make ? sec.make() : prob;
          probEl.innerHTML = rich(prob.text); ansEl.value=""; fbEl.innerHTML=""; paintTally();
          renderMath(probEl);
        };
        probEl.innerHTML = rich(prob.text); renderMath(probEl); paintTally();
        scope.querySelector("#pr-check").addEventListener("click", ()=>{
          const val = ansEl.value.trim();
          if(!val) return;
          const ok = sec.check ? sec.check(val, prob) : normalize(val)===normalize(prob.answer);
          if(ok){
            tally.right++;
            fbEl.innerHTML = `<div class="pr-feedback ok">✓ Right. ${esc(sec.praise||"That's the move.")}</div>
              <div class="new-variant"><button class="btn sm ghost" id="pr-again">↻ One more, fresh</button></div>`;
            fbEl.querySelector("#pr-again")?.addEventListener("click", newProblem);
          } else {
            tally.wrong++;
            fbEl.innerHTML = `<div class="pr-feedback no">Not quite — ${esc(sec.hintOnWrong||"check the step above and try again.")}${tally.wrong>=2?` Here's the working: <b>${esc(prob.solution||prob.answer)}</b>`:""}</div>`;
            if(tally.wrong<2){
              const v = document.createElement("div");
              v.className="new-variant";
              v.innerHTML = `<button class="btn sm ghost">↻ Fresh variant</button>`;
              v.querySelector("button").addEventListener("click", ()=>{ newProblem(); v.remove(); });
              fbEl.appendChild(v);
            }
          }
          paintTally();
        });
        scope.querySelector("#pr-hint").addEventListener("click", ()=>{
          tally.help++; paintTally();
          fbEl.innerHTML = `<div class="pr-feedback" style="color:var(--info)">💡 ${rich(sec.hint||"")}</div>`;
        });
      }
      if(sec.kind==="talk"){
        const ta = scope.querySelector("#talk-ta");
        const expert = scope.querySelector("#talk-expert");
        scope.querySelector("#talk-reveal").addEventListener("click", ()=>{
          expert.style.display="block";
          const txt = ta.value.trim();
          if(txt){
            set(s=>({...s, progress:{...s.progress, [pathId]:{...(s.progress[pathId]||{}), talkLog:[...(s.progress[pathId]?.talkLog||[]), {node:n.id, text:txt, at:new Date().toISOString()}]}}}));
          }
        });
      }
    }

    renderStep();
  }

  /* ── markdown-lite for agent text ─────────────────────────── */
  function md(s){
    return esc(s||"").split("\n").map(line=>{
      const t = line.trim();
      if(t.startsWith("## ")) return `<h3 style="margin:16px 0 8px">${t.slice(3)}</h3>`;
      if(t.startsWith("### ")) return `<h4 style="margin:12px 0 6px">${t.slice(4)}</h4>`;
      if(/^\d+\.\s/.test(t)) return `<p style="margin:4px 0">${t.replace(/^\d+\.\s/,"")}</p>`;
      if(t.startsWith("- ")) return `<p style="margin:4px 0;padding-left:14px">· ${t.slice(2)}</p>`;
      return t?`<p style="margin:8px 0">${t}</p>`:"";
    }).join("");
  }
  function rich(s){
    if(!s) return "";
    const escS = esc(s);
    return escS
      .replace(/\$\$([^$]+)\$\$/g, (_,t)=>blockMath(t))
      .replace(/\{\{([^}]+)\}\}/g, (_,t)=>`<span class="math-inline" data-tex="${t}"></span>`)
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  function blockMath(tex){ return `<div class="math-block" data-tex="${tex}"></div>` }
  function normalize(s){ return s.replace(/\s+/g,"").toLowerCase() }
  function debounce(fn, ms){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a), ms); }; }
}
