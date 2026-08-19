/* ALVAR · dag.js — the plan, drawn. Layered DAG layout + SVG.
   Two jobs (per the method): the learner sees what's coming;
   the graph forces the reasoning to be complete. */
export function renderDAG(container, {nodes, edges, status, onNode, highlight=null, title="The plan"}){
  // layered layout: level = longest path from sources
  const level = {};
  const indeg = {};
  nodes.forEach(n=>{ level[n.id]=0; indeg[n.id]=0 });
  edges.forEach(e=>{ indeg[e.to]=(indeg[e.to]||0)+1 });
  const order = topo(nodes, edges);
  for(const id of order){
    for(const e of edges.filter(e=>e.from===id)){
      level[e.to] = Math.max(level[e.to], level[id]+1);
    }
  }
  const maxL = Math.max(...nodes.map(n=>level[n.id]),0);
  const cols = {};
  nodes.forEach(n=>{ (cols[level[n.id]]=cols[level[n.id]]||[]).push(n.id) });
  const W=720, H=Math.max(240, (maxL+1)*150), nodeW=168, nodeH=56;
  const pos = {};
  for(const lvl in cols){
    const ids = cols[lvl];
    ids.forEach((id,i)=>{
      const span = H/(ids.length+1);
      pos[id] = {
        x: 60 + lvl*((W-120)/Math.max(maxL,1)),
        y: span*(i+1),
      };
    });
  }

  let svg = `<svg class="dag-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">`;
  svg += `<defs><marker id="dag-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>`;
  for(const e of edges){
    const a=pos[e.from], b=pos[e.to];
    if(!a||!b) continue;
    const x1=a.x+nodeW/2, y1=a.y, x2=b.x-nodeW/2, y2=b.y+nodeH;
    const mx=(x1+x2)/2;
    const d=`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
    svg += `<path class="dag-edge" d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#dag-arrow)" opacity=".45"/>`;
  }
  for(const n of nodes){
    const p=pos[n.id]; if(!p) continue;
    const st = status[n.id] || "unknown";
    const cls = n.id===highlight ? "hl" : st;
    const label = n.short||n.title;
    svg += `<g class="dag-node ${cls}" data-id="${n.id}" transform="translate(${p.x-nodeW/2},${p.y-nodeH/2})">
      <rect class="dag-box" width="${nodeW}" height="${nodeH}" rx="12"/>
      <text class="dag-label" x="${nodeW/2}" y="${nodeH/2-5}" text-anchor="middle">${esc(label)}</text>
      <text class="dag-sub" x="${nodeW/2}" y="${nodeH/2+15}" text-anchor="middle">${statusText(st)}</text>
    </g>`;
  }
  svg += `</svg>`;
  container.innerHTML = svg;
  const g = container.querySelector("svg");
  const scale = Math.min(1, container.clientWidth/W);
  if(scale<1) g.style.width = W*scale+"px";
  container.querySelectorAll(".dag-node").forEach(el=>{
    el.addEventListener("click", ()=> onNode && onNode(el.dataset.id));
  });
}
function statusText(s){
  return {known:"you've got this", edge:"almost there", unknown:"fresh", blocked:"to be built", ready:"ready", done:"locked in", learning:"learning"}[s]||s;
}
function topo(nodes, edges){
  const adj={}, indeg={};
  nodes.forEach(n=>{adj[n.id]=[]; indeg[n.id]=0});
  edges.forEach(e=>{adj[e.from].push(e.to); indeg[e.to]++});
  const q=nodes.filter(n=>indeg[n.id]===0).map(n=>n.id), out=[];
  while(q.length){
    const id=q.shift(); out.push(id);
    for(const t of adj[id]){ if(--indeg[t]===0) q.push(t); }
  }
  return out;
}
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;") }
