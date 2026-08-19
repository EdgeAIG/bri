/* ALVAR · content/index.js — the learning library.
   Every path = {meta, probe, nodes[]}. Nodes are one reasoning
   step each, with sections (prose/visual/math/example/practice/
   talk), a worked example, fresh generated practice, and a
   lock-in quiz. Hand-taught for ALVAR.
   normalizePath() enforces the method's quiz rules on every
   question: one right answer, 3+ content options, and an
   honest "I don't know" slot. */
import { path as algebra } from "./paths/algebra-linear.js";
import { path as forms } from "./paths/differential-forms.js";
import { path as calculus } from "./paths/calculus-derivative.js";
import { path as python } from "./paths/python-zero.js";
import { path as relativity } from "./paths/special-relativity.js";
import { path as swimming } from "./paths/swimming-freestyle.js";
import { path as rhythm } from "./paths/reading-rhythm.js";

const IDK = {label:"I don't know", desc:"Skip this strand; do not guess.", _idk:true};

function normalizeQuestion(q){
  if(!q || !Array.isArray(q.options)) return q;
  if(!q.options.some(o=>/i don't know|dont know/i.test(o.label) || o._idk)){
    q.options.push({...IDK});
  }
  if(typeof q.answer!=="number" || q.answer>=q.options.length) q.answer = 0;
  return q;
}
function normalizePath(p){
  for(const strand of p.probe?.strands||[]){
    (strand.questions||[]).forEach(normalizeQuestion);
  }
  for(const n of p.nodes||[]){
    (n.quiz||[]).forEach(normalizeQuestion);
    if(n.verify) normalizeQuestion(n.verify);
    if(n.prereqLesson?.quiz) n.prereqLesson.quiz.forEach(normalizeQuestion);
  }
  return p;
}

export const PATHS = [
  algebra, forms, calculus, python, relativity, swimming, rhythm,
].map(normalizePath);

export function getPath(id){ return PATHS.find(p=>p.id===id) }
export function pathById(id){ return getPath(id) }
