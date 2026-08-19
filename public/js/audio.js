/* ALVAR · audio.js — tiny WebAudio pattern player for rhythm lessons */
let ctx = null;
export function playPattern({bpm=80, beats=4, pattern=null, duration=1.6}={}){
  try{
    ctx = ctx || new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==="suspended") ctx.resume();
  }catch{ return }
  const t0 = ctx.currentTime + 0.05;
  const spb = 60/bpm;
  const click = (t, freq=880, vol=.5)=>{
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type="sine"; o.frequency.value=freq;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+0.004);
    g.gain.exponentialRampToValueAtTime(0.001,t+0.09);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+0.1);
  };
  const total = Math.max(1, Math.round(duration/spb));
  for(let i=0;i<total;i++){
    const t = t0 + i*spb;
    const downbeat = i%beats===0;
    click(t, downbeat? 660: 880, downbeat? .6:.4);
  }
}
export function playMelody(notes, bpm=96){
  try{
    ctx = ctx || new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==="suspended") ctx.resume();
  }catch{ return }
  const spb = 60/bpm;
  let t = ctx.currentTime + 0.05;
  const freq = n=>440*Math.pow(2,(n-9)/12);
  for(const [n,d] of notes){
    const f = freq(n);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type="triangle"; o.frequency.value=f;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.32,t+.02);
    g.gain.exponentialRampToValueAtTime(.001,t+d*spb*.92);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+d*spb);
    t += d*spb;
  }
}
