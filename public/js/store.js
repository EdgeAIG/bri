/* ALVAR · store.js — the learner's mind, persisted locally.
   All state flows through this; views subscribe to changes. */
const KEY = "alvar.state.v1";

const DEFAULT = {
  version:1,
  theme:"dark",
  learner:{ name:"", profile:{} },
  setup:{ completed:false, chosen:[], driver:"local", model:null, budget:"balanced", at:null },
  maps:{},            // pathId -> {strands:{id:status}, updatedAt}
  progress:{},        // pathId -> progress record
  review:{ cards:[], lastRun:null },
  streaks:{ lastActive:null, current:0, best:0, history:{} },
  research:{ recent:[] },
  settings:{ focusMode:false, ambient:true },
  reviewSessions:{},
};

let state = load();
const subs = new Set();

function load(){
  try{
    const raw = localStorage.getItem(KEY);
    if(!raw) return structuredClone(DEFAULT);
    const d = JSON.parse(raw);
    return {...structuredClone(DEFAULT), ...d};
  }catch{ return structuredClone(DEFAULT) }
}
export function save(){
  try{ localStorage.setItem(KEY, JSON.stringify(state)) }catch{}
}
export function get(){ return state }
export function set(fn){
  state = fn(structuredClone(state));
  save();
  subs.forEach(f=>f(state));
}
export function patch(p){ set(s=>({...s,...p})) }
export function subscribe(f){ subs.add(f); return ()=>subs.delete(f) }

/* ── domain helpers ─────────────────────────────────────────── */
export function pathProgress(pathId){
  const p = state.progress[pathId];
  const def = {status:"new", nodeState:{}, quizLog:[], sessionLog:[], insertedNodes:[]};
  if(!p) return def;
  return {...def, ...p, nodeState:p.nodeState||{}, quizLog:p.quizLog||[], sessionLog:p.sessionLog||[], insertedNodes:p.insertedNodes||[]};
}
export function touchStreak(){
  const today = new Date().toISOString().slice(0,10);
  set(s=>{
    const st = s.streaks;
    const hist = {...st.history};
    const yesterday = new Date(Date.now()-864e5).toISOString().slice(0,10);
    if(st.lastActive !== today){
      hist[today] = (hist[today]||0)+1;
      const cont = st.lastActive===yesterday;
      const cur = cont ? st.current+1 : 1;
      st.current = cur; st.best = Math.max(st.best, cur);
    } else {
      hist[today] = (hist[today]||0)+1;
    }
    st.lastActive = today; st.history = hist;
    return {...s, streaks:st};
  });
}
export function streakCount(){ return state.streaks.current }

/* spaced repetition: SM-2-lite */
export function scheduleCard({pathId, nodeId, correct}){
  set(s=>{
    const cards = [...s.review.cards];
    const i = cards.findIndex(c=>c.pathId===pathId && c.nodeId===nodeId);
    const today = Date.now();
    if(i>=0){
      const c = cards[i];
      if(correct){
        c.reps++; c.lapses=0;
        c.interval = c.reps===1 ? 1 : c.reps===2 ? 3 : Math.round(c.interval*c.ef);
        c.ef = Math.max(1.3, c.ef + (0.1 - (5-c.ef)*0.04));
      } else {
        c.lapses++; c.interval=1; c.ef=Math.max(1.3,c.ef-0.2);
      }
      c.nextDue = today + c.interval*864e5; c.lastResult=correct; c.lastRun=today;
      cards[i]=c;
    } else {
      cards.push({pathId, nodeId, reps:correct?1:0, lapses:correct?0:1, interval:correct?1:1, ef:2.5, nextDue:today+(correct?864e5:864e5), lastResult:correct, lastRun:today, created:today});
    }
    cards.sort((a,b)=>a.nextDue-b.nextDue);
    return {...s, review:{...s.review, cards}};
  });
}
export function dueCards(limit=20){
  const now = Date.now();
  return state.review.cards.filter(c=>c.nextDue<=now).slice(0,limit);
}
export function cardCount(){ return state.review.cards.length }
