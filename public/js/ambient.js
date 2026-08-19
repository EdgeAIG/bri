/* ALVAR · ambient.js — the background visualizing engine.
   A living, subject-aware generative field behind every screen:
   slow glyphs, drifting particles, faint field lines. It exists
   to hold the learner's attention without stealing it — the
   interface stays quiet, the material stays loud.
   Honors prefers-reduced-motion and focus mode. */
const GLYPHS = {
  mathematics:["∫","∂","∇","∑","π","λ","α","β","√","∞","→","Δ","θ","φ","∈"],
  algebra:["x","y","=","+","−","²","√","≠","≤","·","/"],
  calculus:["d/dx","∫","lim","Δx","ƒ","′","∞","→","ε","δ"],
  computing:["{","}","<",">","fn","=>","λ","0","1","if","def"],
  physics:["E","B","F","m","a","v","c","G","ψ","ħ","→","λ","ν"],
  body:["▲","◯","☉","∼","➤","•","◠","◡"],
  music:["♪","♫","♩","𝄞","·","—","𝅘","𝅥"],
  humanities:["·","—","“","”","§","¶","†","❧"],
  economics:["$","Δ","↑","↓","∑","%","₋","·"],
  default:["·","◦","•","·","·","◦"],
};

export class Ambient{
  constructor(canvas){
    this.cv = canvas; this.ctx = canvas.getContext("2d");
    this.parts = []; this.dpr = Math.min(2, window.devicePixelRatio||1);
    this.subject = "default"; this.focus = false; this.stopped = false;
    this.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.bind();
    this.resize(); this.seed(110);
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
  }
  bind(){
    window.addEventListener("resize", ()=>this.resize());
    const mo = new MutationObserver(()=>{
      const el = document.querySelector("main");
      const subj = el?.dataset.subject;
      if(subj && subj!==this.subject){ this.subject=subj; this.seed(70); }
    });
    mo.observe(document.body, {childList:true, subtree:true});
  }
  resize(){
    this.w = innerWidth; this.h = innerHeight;
    this.cv.width = this.w*this.dpr; this.cv.height = this.h*this.dpr;
    this.cv.style.width = this.w+"px"; this.cv.style.height = this.h+"px";
    this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);
  }
  seed(n){
    const glyphs = GLYPHS[this.subject]||GLYPHS.default;
    this.parts = [];
    const count = Math.min(n, Math.round(this.w*this.h/16000));
    for(let i=0;i<count;i++){
      this.parts.push({
        x:Math.random()*this.w, y:Math.random()*this.h,
        vx:(Math.random()-.5)*.16, vy:(Math.random()-.5)*.16,
        r:Math.random()*1.6+.5,
        g:Math.random()<.3? glyphs[(Math.random()*glyphs.length)|0] : null,
        gs:10+Math.random()*16,
        ph:Math.random()*Math.PI*2,
        sp:.2+Math.random()*.5,
      });
    }
  }
  loop(t){
    if(!this.stopped) this.raf = requestAnimationFrame(this.loop);
    const ctx = this.ctx;
    const cs = getComputedStyle(document.documentElement);
    ctx.clearRect(0,0,this.w,this.h);
    const accent = cs.getPropertyValue("--acc").trim() || "#8b7cf6";
    const [r,g,b] = accent.startsWith("#") ? hexToRgb(accent) : [139,124,246];
    const ink = getComputedStyle(document.body).backgroundColor;
    const light = ink && (ink.includes("247")||ink.includes("244")||ink.includes("255")||ink.startsWith("rgb(255")||ink.startsWith("rgb(247")||ink.startsWith("rgb(244"));
    const aBase = light ? .05 : .05;
    const speed = this.reduce || this.focus ? 0 : 1;
    // faint field lines — slow drifting wave
    ctx.lineWidth = 1;
    for(let i=0;i<2;i++){
      ctx.strokeStyle = `rgba(${r},${g},${b},${aBase*.5})`;
      ctx.beginPath();
      const y0 = this.h*(.25+.3*i);
      for(let x=0;x<=this.w;x+=14){
        const y = y0 + Math.sin(x*.004 + t*.00012*(1+i*.4) + i*4)*26;
        x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    // particles + glyphs
    for(const p of this.parts){
      if(speed){
        p.x += p.vx*speed; p.y += p.vy*speed;
        if(p.x<-30) p.x=this.w+30; if(p.x>this.w+30) p.x=-30;
        if(p.y<-30) p.y=this.h+30; if(p.y>this.h+30) p.y=-30;
      }
      const tw = .5+.5*Math.sin(t*.0005*p.sp+p.ph);
      if(p.g){
        ctx.fillStyle = `rgba(${r},${g},${b},${aBase*(.5+tw*.5)})`;
        ctx.font = `${p.gs}px Georgia,serif`;
        ctx.textAlign="center"; ctx.textBaseline="middle";
        ctx.fillText(p.g, p.x, p.y);
      } else {
        ctx.fillStyle = `rgba(${r},${g},${b},${aBase*(.4+tw*.6)})`;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fill();
      }
    }
  }
  setFocus(f){
    this.focus=f;
    this.cv.style.opacity = f ? .35 : 1;
    this.cv.style.transition = "opacity .8s ease";
  }
  destroy(){ this.stopped=true; cancelAnimationFrame(this.raf); }
}
function hexToRgb(h){
  h=h.replace("#","");
  if(h.length===3) h=h.split("").map(c=>c+c).join("");
  return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];
}
