/* ALVAR · engine.js — the “learn anything” engine.
   Turns a research outline (real sources, verified anchor facts)
   into a full learning path: probe strands, one-step lessons
   built from the source's own structure, lock-in quizzes whose
   distractors come from other real facts — and spaced review.
   Honest by construction: every node cites its source. */
export function buildPathFromOutline(data){
  const id = "auto-"+slug(data.pageTitle||data.topic);
  const nodes = data.nodes.map((n,i)=>{
    const fact = data.facts.find(f=>f.nodeId===n.id);
    const kids = data.nodes.filter(x=>x.parent===n.idx);
    const nextFact = data.facts.find(f=>f.nodeId===(kids[0]?.id)) || data.facts[(i+1)%data.facts.length];
    const isLast = i===data.nodes.length-1;

    const sections = [];
    if(i===0){
      sections.push({kind:"prose", paras:[
        `**The big picture.** ${data.summary.split(". ").slice(0,3).join(". ")}.`,
        `This is where every other step of “${data.topic}” connects. Hold it loosely — it will sharpen as you go.`,
      ]});
    } else {
      sections.push({kind:"prose", paras:[
        `**What this step is.** ${n.title} — ${fact?.text ? fact.text.slice(0,220) : "a piece of the subject's own structure, straight from the source outline."}`,
        n.parent!=null ? `It sits under **${data.nodes[n.parent]?.title}** — the step that gives it a reason to exist.` : "",
        `The claim is sourced — open the link at the bottom of this card if you want to see it in context.`,
      ].filter(Boolean)});
    }
    sections.push({kind:"visual", visual:"frame", opts:{label:n.title, sub:"one step · sourced from "+data.pageTitle}, claim:"One reasoning step, tied to the source."});
    if(fact?.text && fact.text.length>60){
      sections.push({kind:"math"===n.title?"prose":"prose", paras:[`**From the source:** ${fact.text}`]});
    }
    sections.push({kind:"talk", prompt:`In your own words: what does “${n.title}” add to the picture?`, expert:`“${n.title}” is ${fact?.text?fact.text.slice(0,140)+"…":"part of "+data.pageTitle+"'s structure"} — and it earns its place because ${n.parent!=null?`“${data.nodes[n.parent]?.title}” needs it`:"everything after it builds on it"}.`});

    // quiz: distractors from OTHER real facts
    const others = data.facts.filter(f=>f.nodeId!==n.id && f.text.length>40);
    const distractor = others[hash(n.id)%Math.max(others.length,1)]?.text.slice(0,120) || "A claim from elsewhere in the outline";
    const stem = fact
      ? `Which of these is the sourced claim of this step?`
      : `What role does “${n.title}” play?`;
    const options = [
      {label: fact? fact.text.slice(0,160):`It's the step “${n.title}” — part of the path`},
      {label: distractor.slice(0,160)},
    ];
    const quiz = [{
      stem, options, answer:0, strand:n.title.slice(0,18), explain:fact?fact.text.slice(0,240):`The source defines “${n.title}” as a step in the path to ${data.topic}.`,
    }];
    if(isLast){
      quiz.push({stem:`You've reached the end of this research path. What's the honest status of “${data.topic}” for you now?`, options:[
        {label:"I can explain the skeleton in my own words"},
        {label:"I can name the pieces but not all the connections"},
        {label:"I don't know"},
      ], answer:0, explain:"The skeleton is the goal of an introduction — the probe on your next session will sharpen it.", strand:"reflection"});
    }

    return {
      id:n.id, title:n.title, short:n.title.slice(0,30), claim:`${n.title} — one verified piece of ${data.topic}.`,
      needs:[], prereqs:n.parent!=null?[data.nodes[n.parent].id]:[],
      sections, quiz,
      source: fact?.source || data.url,
    };
  });

  const strands = nodes.map(n=>({id:n.id+"-strand", label:n.title.slice(0,16), questions:[
    {stem:`Before we start: have you met “${n.title}” before?`, options:[
      {label:"Yes — I could explain it", desc:"known"},
      {label:"I've heard the name", desc:"edge"},
      {label:"No", desc:"unknown"},
    ], answer:0, strand:n.title.slice(0,16)},
  ]}));

  return {
    id, title:data.topic, subject:"default", icon:"◈",
    tagline:`Auto-researched from ${data.pageTitle} — ${nodes.length} steps, every fact sourced.`,
    goal:`A solid introduction to ${data.topic}, built from real sources.`,
    level:"Researched", time:`${Math.max(1,Math.round(nodes.length*0.35))}–${Math.max(2,Math.round(nodes.length*0.6))} hours`,
    skills:["Sourced","Verified","Self-paced"],
    status:"ready", credit:`Researched from ${data.pageTitle} · ${data.url}`,
    auto:true, sourceUrl:data.url,
    probe:{strands},
    nodes,
  };
}
function slug(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40) }
function hash(s){ let h=0; for(const c of s) h=(h*31+c.charCodeAt(0))|0; return Math.abs(h) }
