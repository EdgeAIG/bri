/* ALVAR · quiz.js — the harness quiz picker.
   Per the method: native picker, never pasted MCQs. One right
   answer, 3 content choices + "I don't know", no leaked
   answers (options shuffled), strand headers, talk-through
   slot. Immediate, precise feedback after lock-in.
   modes: probe | lockin | review | drill */
export function Quiz(container, {questions, mode="lockin", onDone, onTalk, shuffle=true}){
  let idx = 0;
  let results = [];
  let locked = false;

  function qState(q, i){
    return {
      q, i,
      opts: shuffle ? shuffleArr(q.options.map((o,j)=>({...o, _j:j}))) : q.options.map((o,j)=>({...o,_j:j})),
      picked:null,
      phase:"ask",      // ask | feedback
      attempts:0,
      canRetry:false,
    };
  }
  let cur = qState(questions[0], 0);

  container.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "quiz";
  container.appendChild(wrap);

  function render(){
    const q = cur.q;
    const p = cur;
    const meta = mode==="probe" ? "probe · strand check — there's always a right answer, and “I don't know” is always honest"
      : mode==="lockin" ? "lock-in · prove this step to yourself"
      : mode==="review" ? "spaced review · from your memory, no peeking" : "check · apply it";
    let html = `
      <div class="quiz-head">
        <span class="quiz-strand mono">${esc(q.strand||"check")}</span>
        <span class="quiz-meta">${meta}${questions.length>1?` · ${p.i+1} of ${questions.length}`:""}</span>
      </div>
      <div class="quiz-stem serif">${q.stem}</div>
      ${p.phase==="feedback" && q.talk ? `<div class="quiz-talk">💬 <em>${esc(q.talk)}</em></div>`:""}
      <div class="quiz-opts" role="radiogroup" aria-label="answer">`;
    p.opts.forEach((o,oi)=>{
      const stateCls = p.phase==="ask"
        ? (p.picked===oi?" picked":"")
        : (o._j===q.answer ? " right" : (p.picked===oi ? " wrong" : " dim"));
      html += `
        <button class="quiz-opt${stateCls}" data-oi="${oi}" ${p.phase==="feedback"?"disabled":""}>
          <span class="qo-key mono">${String.fromCharCode(65+oi)}</span>
          <span class="qo-body"><span class="qo-label">${esc(o.label)}</span>${o.desc?`<span class="qo-desc">${esc(o.desc)}</span>`:""}</span>
          <span class="qo-mark"></span>
        </button>`;
    });
    html += `</div>`;
    if(p.phase==="ask"){
      html += `<div class="quiz-actions">
        ${onTalk?`<button class="btn sm ghost" id="q-talk">💬 Talk through your reasoning</button>`:""}
        <span style="flex:1"></span>
        <button class="btn sm" id="q-submit" disabled>Lock in</button>
      </div>`;
    } else {
      const ok = p.canRetry;
      html += `<div class="quiz-feedback ${ok?"ok":"bad"}">
          ${feedbackIcon(ok)}<div>
            <b>${ok? "Close — think once more." : p.lastRight ? "Locked in." : "Not yet — here's why."}</b>
            <span>${ok ? p.wrongNote : p.explain || ""}</span>
          </div></div>
        <div class="quiz-actions">
          <span style="flex:1"></span>
          ${ok?`<button class="btn sm" id="q-retry">Retry once</button>`:""}
          <button class="btn sm primary" id="q-next">${p.lastRight?"Continue":"Show me again →"}</button>
        </div>`;
    }
    wrap.innerHTML = html;

    wrap.querySelectorAll(".quiz-opt").forEach(b=>{
      b.addEventListener("click", ()=>{
        if(cur.phase!=="ask") return;
        cur.picked = Number(b.dataset.oi);
        wrap.querySelectorAll(".quiz-opt").forEach(x=>x.classList.toggle("picked", x===b));
        wrap.querySelector("#q-submit").disabled = false;
      });
    });
    const submit = wrap.querySelector("#q-submit");
    if(submit) submit.addEventListener("click", ()=>{
      if(cur.picked===null) return;
      cur.attempts++;
      const chosen = cur.opts[cur.picked];
      const right = chosen._j === cur.q.answer;
      const idkChosen = /i don't know|dont know/i.test(chosen.label) || chosen._idk;
      cur.lastRight = right;
      if(right){
        cur.phase="feedback"; cur.canRetry=false;
        cur.explain = cur.q.explain || "That's it. The step is yours.";
      } else if(idkChosen){ // I don't know
        cur.phase="feedback"; cur.canRetry=false;
        cur.explain = cur.q.explain || "Honest. This strand gets (re)built before we move on.";
        cur.wrongNote = "“I don't know” is a map point, not a failure.";
      } else {
        // near-miss vs foundation heuristic: wrong but close → retry once
        cur.phase="feedback";
        cur.canRetry = cur.attempts===1 && !cur.q.noRetry;
        cur.wrongNote = cur.q.nearMiss ? "You're on the right strand — one wrong turn." : "A different mechanism is at work here.";
        cur.explain = cur.q.wrongExplain || cur.q.explain || "";
      }
      results.push({q:cur.q.id||idx, correct:right, strand:cur.q.strand, attempts:cur.attempts, picked:chosen._j, idk:idkChosen});
      render();
    });
    const retry = wrap.querySelector("#q-retry");
    if(retry) retry.addEventListener("click", ()=>{
      cur.phase="ask"; cur.picked=null; render();
    });
    const next = wrap.querySelector("#q-next");
    if(next) next.addEventListener("click", ()=>{
      idx++;
      if(idx < questions.length){ cur = qState(questions[idx], idx); render(); return; }
      onDone && onDone(results);
    });
    const talk = wrap.querySelector("#q-talk");
    if(talk) talk.addEventListener("click", ()=>{ onTalk && onTalk(cur.q); });
  }
  render();
}
function shuffleArr(a){
  const r=[...a];
  for(let i=r.length-1;i>0;i--){ const j=(Math.random()*(i+1))|0; [r[i],r[j]]=[r[j],r[i]]; }
  return r;
}
function feedbackIcon(ok){
  return ok
    ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12.5l5 5L20 6.5"/></svg>`
    : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/></svg>`;
}
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;") }
