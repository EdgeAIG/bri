/* ALVAR · math.js — KaTeX rendering with graceful fallback */
export function renderMath(root){
  if(!root) return;
  const blocks = root.querySelectorAll(".math-block");
  const inline = root.querySelectorAll(".math-inline");
  const katex = window.katex;
  if(!katex){
    blocks.forEach(b=>{ b.textContent = b.textContent.replace(/\\([a-zA-Z]+)/g,"$1"); });
    return;
  }
  try{
    blocks.forEach(b=>{
      const tex = b.dataset.tex || b.textContent.trim();
      katex.render(tex, b, {displayMode:true, throwOnError:false, strict:false, trust:true});
    });
    inline.forEach(el=>{
      const tex = el.dataset.tex || el.textContent.trim();
      katex.render(tex, el, {displayMode:false, throwOnError:false, strict:false, trust:true});
    });
  }catch(e){ console.warn("math render", e) }
}
export function mathBlock(tex){ return `<div class="math-block" data-tex="${esc(tex)}"></div>` }
export function mathInline(tex){ return `<span class="math-inline" data-tex="${esc(tex)}"></span>` }
export function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;") }
