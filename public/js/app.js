/* ALVAR · app.js — bootstrap, router, shell behaviors */
import { get, patch, subscribe, streakCount, touchStreak } from "./store.js";
import { Ambient } from "./ambient.js";
import { homeView } from "./views/home.js";
import { catalogView } from "./views/catalog.js";
import { pathView } from "./views/path.js";
import { playerView } from "./views/player.js";
import { researchView } from "./views/research.js";
import { setupView } from "./views/setup.js";
import { profileView } from "./views/profile.js";

const ROUTES = [
  {re:/^#\/home$/, v:homeView},
  {re:/^#\/learn(?:\?.*)?$/, v:catalogView},
  {re:/^#\/path\/([a-z0-9-]+)$/, v:(m)=>pathView(m[0])},
  {re:/^#\/learn\/([a-z0-9-]+)\/([a-z0-9-]+)$/, v:(m)=>playerView(m[0], m[1])},
  {re:/^#\/research(?:\?.*)?$/, v:researchView},
  {re:/^#\/setup$/, v:setupView},
  {re:/^#\/profile$/, v:profileView},
];

const main = document.getElementById("view");

/* theme */
function applyTheme(t){
  document.documentElement.dataset.theme = t;
}
document.getElementById("theme-toggle").addEventListener("click", ()=>{
  const next = get().theme==="dark" ? "light" : "dark";
  patch({theme:next}); applyTheme(next);
});

/* streak pill */
function renderStreak(){
  document.getElementById("streak-n").textContent = streakCount();
}
subscribe(()=>renderStreak());

/* global search */
const searchEl = document.getElementById("global-search");
searchEl.addEventListener("keydown", e=>{
  if(e.key==="Enter" && searchEl.value.trim()){
    location.hash = `#/research?q=${encodeURIComponent(searchEl.value.trim())}`;
    searchEl.value = "";
  }
});
searchEl.addEventListener("focus", ()=>{ searchEl.placeholder = "Enter to research any topic…"; });
searchEl.addEventListener("blur", ()=>{ searchEl.placeholder = "Learn anything — try “differential forms”, “swimming”, “python”…"; });
/* mobile: tap the search icon to expand */
const searchBox = document.querySelector(".nav-search");
searchBox.querySelector("svg").addEventListener("click", ()=>{
  if(innerWidth<=560){
    searchBox.classList.toggle("open");
    if(searchBox.classList.contains("open")) searchEl.focus();
  }
});
/* mobile menu drawer */
const drawer = document.getElementById("nav-drawer");
document.getElementById("menu-toggle").addEventListener("click", ()=>{
  drawer.hidden = !drawer.hidden;
});
document.querySelectorAll("[data-nav]").forEach(a=>a.addEventListener("click", ()=>{ drawer.hidden = true; }));

/* router */
async function route(){
  const h = location.hash || "#/home";
  for(const {re, v} of ROUTES){
    const m = h.match(re);
    if(m){ return v(m.slice(1)); }
  }
  location.hash = "#/home";
}
let current = null;
async function render(){
  try{
    current = await route();
  }catch(e){
    console.error(e);
    main.innerHTML = `<div class="empty"><div class="big">Something slipped</div><p>${e.message}</p></div>`;
  }
}
window.addEventListener("hashchange", render);

/* toasts */
export function toast(msg, type="info"){
  const box = document.getElementById("toasts");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  const ic = {info:"ℹ️", ok:"✅", warn:"⚠️", bad:"❌"}[type]||"ℹ️";
  el.innerHTML = `<span class="t-ic">${ic}</span><span>${msg}</span>`;
  box.appendChild(el);
  setTimeout(()=>{ el.style.opacity="0"; el.style.transition="opacity .4s"; setTimeout(()=>el.remove(), 420); }, 4200);
}

/* modal */
export function modal(html){
  const root = document.getElementById("modal-root");
  root.innerHTML = `<div class="modal-back"><div class="modal">${html}</div></div>`;
  const back = root.firstChild;
  const close = ()=>{ back.remove(); };
  back.addEventListener("click", e=>{ if(e.target===back) close(); });
  back.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click", close));
  return {close, el:back.querySelector(".modal")};
}

/* boot */
applyTheme(get().theme);
const ambient = new Ambient(document.getElementById("ambient"));
subscribe(s=>{ applyTheme(s.theme); });
document.addEventListener("visibilitychange", ()=>{ if(!document.hidden) touchStreak() });
render();
renderStreak();
export { ambient };
