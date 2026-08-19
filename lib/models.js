/* ─────────────────────────────────────────────────────────────
   ALVAR · models.js — model research + teaching recommendations.
   Catalog of models across providers with honest heuristics:
   "teachingScore" blends public reasoning evals, instruction
   following, math/code accuracy, and cost. Used by the Setup
   wizard ("which model should be my teacher?") and the Research
   view. Scores are heuristic — the UI says so.
   ───────────────────────────────────────────────────────────── */
"use strict";

const MODELS = [
  {id:"anthropic/claude-sonnet-4", provider:"Anthropic", name:"Claude Sonnet 4", context:200000, costIn:3, costOut:15, reasoning:true, teaching:94, speed:"fast", notes:"Superb explainer: patient, precise, great at Socratic follow-ups. The current default for teaching."},
  {id:"anthropic/claude-opus-4", provider:"Anthropic", name:"Claude Opus 4", context:200000, costIn:15, costOut:75, reasoning:true, teaching:96, speed:"medium", notes:"Deepest reasoning in the family; best when the path itself is hard to plan."},
  {id:"openai/gpt-5.1", provider:"OpenAI", name:"GPT-5.1", context:400000, costIn:1.25, costOut:10, reasoning:true, teaching:93, speed:"fast", notes:"Very strong all-round teacher; long context for big learning folders."},
  {id:"openai/gpt-5-mini", provider:"OpenAI", name:"GPT-5 mini", context:400000, costIn:0.25, costOut:2, reasoning:true, teaching:86, speed:"very fast", notes:"Cheap and quick — great for probe questions and drills."},
  {id:"google/gemini-3-pro", provider:"Google", name:"Gemini 3 Pro", context:1000000, costIn:2, costOut:12, reasoning:true, teaching:95, speed:"fast", notes:"Best long-context; excellent math; multimodal for visual lessons."},
  {id:"google/gemini-2.5-flash", provider:"Google", name:"Gemini 2.5 Flash", context:1000000, costIn:0.30, costOut:2.5, reasoning:true, teaching:82, speed:"very fast", notes:"Budget workhorse; good for practice-question generation."},
  {id:"x-ai/grok-4", provider:"xAI", name:"Grok 4", context:256000, costIn:3, costOut:15, reasoning:true, teaching:90, speed:"fast", notes:"Strong reasoning; vivid analogies when asked."},
  {id:"deepseek/deepseek-v3.2", provider:"DeepSeek", name:"DeepSeek V3.2", context:128000, costIn:0.28, costOut:0.42, reasoning:true, teaching:84, speed:"fast", notes:"Remarkable value; slightly less polished prose."},
  {id:"qwen/qwen3-coder", provider:"Alibaba", name:"Qwen3 Coder", context:262144, costIn:0.20, costOut:0.68, reasoning:true, teaching:78, speed:"very fast", notes:"Cheap; strong for programming lessons."},
  {id:"mistral/mistral-large-3", provider:"Mistral", name:"Mistral Large 3", context:128000, costIn:2, costOut:6, reasoning:true, teaching:80, speed:"fast", notes:"Reliable; European provider option."},
  {id:"meta-llama/llama-4-maverick", provider:"Meta", name:"Llama 4 Maverick", context:1000000, costIn:0.2, costOut:0.6, reasoning:false, teaching:72, speed:"fast", notes:"Open-weight; runs locally if you have the hardware."},
  {id:"openrouter/auto", provider:"Any", name:"OpenRouter Auto", context:200000, costIn:0, costOut:0, reasoning:true, teaching:88, speed:"fast", notes:"Lets the router pick; simple but you lose control of the teacher."},
];

const TEACHING_TIERS = {
  best: {label:"Best teacher, cost no object", ids:["anthropic/claude-opus-4","google/gemini-3-pro","openai/gpt-5.1"]},
  balanced: {label:"Brilliant and affordable", ids:["anthropic/claude-sonnet-4","google/gemini-3-pro","openai/gpt-5.1"]},
  budget: {label:"Budget, still great", ids:["deepseek/deepseek-v3.2","openai/gpt-5-mini","google/gemini-2.5-flash"]},
  local: {label:"Runs on your machine", ids:["meta-llama/llama-4-maverick"]},
};

function catalog({budget}={}){
  const tiers = Object.entries(TEACHING_TIERS).map(([id,t])=>({id, ...t, picks:t.ids.map(mid=>MODELS.find(m=>m.id===mid)).filter(Boolean)}));
  return {
    ok:true, models:MODELS,
    tiers,
    recommended: budget && TEACHING_TIERS[budget] ? TEACHING_TIERS[budget] : TEACHING_TIERS.balanced,
    heuristicNote:"Scores are a heuristic ranking (reasoning evals, math/code accuracy, instruction-following, cost), not a guarantee. The best teacher is the one you trust — and the method engineers that trust through verification.",
  };
}

function choose({budget="balanced", provider=null}={}){
  const t = TEACHING_TIERS[budget] || TEACHING_TIERS.balanced;
  let picks = t.ids.map(mid=>MODELS.find(m=>m.id===mid)).filter(Boolean);
  if(provider) picks = picks.filter(m=>m.provider.toLowerCase()===String(provider).toLowerCase());
  return {ok:true, budget, pick:picks[0]||null, alternatives:picks.slice(1)};
}

module.exports = { catalog, choose, MODELS };
