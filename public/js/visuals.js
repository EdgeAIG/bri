/* ALVAR · visuals.js — the learn-visual protocol, as code.
   One idea, one picture. Each generator draws the smallest
   SVG that makes the claim — algebraic ideas shown as objects
   (machines, arrows, boxes), not equation screenshots.
   Colors come from the live theme via CSS variables. */
const S = (inner, vb="0 0 720 320")=>`<svg class="teaching-visual" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const AX = `<defs><marker id="v-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1 L9 5 L0 9 z" fill="currentColor"/></marker></defs>`;

export const Visuals = {

  /* ── algebra: the balance ─────────────────────────────────── */
  balance({left="x", right="7", total="x + 3 = 7"}={}){
    const W=720,H=320;
    return S(`${AX}
      <g stroke="currentColor" stroke-width="2.5" fill="none" opacity=".9">
        <path d="M60 60 L660 60 M360 60 L360 300 M360 60 L240 24 M360 60 L480 24" stroke-width="3"/>
        <circle cx="360" cy="300" r="10" fill="currentColor"/>
      </g>
      <g transform="translate(140,84)">
        <rect x="0" y="0" width="120" height="72" rx="10" fill="var(--acc-soft)" stroke="var(--acc)" stroke-width="2.5"/>
        <text x="60" y="46" text-anchor="middle" font-size="30" font-family="var(--font-serif)" fill="var(--text)">${left}</text>
      </g>
      <g transform="translate(300,84)">
        <rect x="0" y="0" width="120" height="72" rx="10" fill="var(--ember-soft)" stroke="var(--ember)" stroke-width="2.5"/>
        <text x="60" y="46" text-anchor="middle" font-size="30" font-family="var(--font-serif)" fill="var(--text)">3</text>
      </g>
      <g transform="translate(470,84)">
        <rect x="0" y="0" width="120" height="72" rx="10" fill="var(--acc-soft)" stroke="var(--acc)" stroke-width="2.5"/>
        <text x="60" y="46" text-anchor="middle" font-size="30" font-family="var(--font-serif)" fill="var(--text)">${right}</text>
      </g>
      <text x="720" y="295" text-anchor="end" font-size="21" font-family="var(--font-serif)" font-style="italic" fill="var(--text-3)">${total}</text>
      <text x="360" y="295" text-anchor="middle" font-size="15" font-family="var(--font-mono)" fill="var(--text-4)">the beam stays level — do the same thing to both pans</text>
    `, `0 0 ${W} ${H}`);
  },

  /* ── calculus: rise over run ──────────────────────────────── */
  slope({f="f(x)"}={}){
    return S(`${AX}
      <g stroke="var(--line-strong)" stroke-width="1">
        ${[40,80,120,160,200,240,280].map(y=>`<line x1="40" y1="${y}" x2="680" y2="${y}"/>`).join("")}
        ${[80,160,240,320,400,480,560,640].map(x=>`<line x1="${x}" y1="20" x2="${x}" y2="300"/>`).join("")}
      </g>
      <line x1="40" y1="300" x2="680" y2="300" stroke="currentColor" stroke-width="2.5" marker-end="url(#v-arrow)"/>
      <line x1="40" y1="300" x2="40" y2="20" stroke="currentColor" stroke-width="2.5" marker-end="url(#v-arrow)"/>
      <path d="M100 280 Q 300 200 560 80" fill="none" stroke="var(--acc)" stroke-width="4" stroke-linecap="round"/>
      <circle cx="240" cy="222" r="7" fill="var(--ember)"/><circle cx="440" cy="152" r="7" fill="var(--ember)"/>
      <line x1="240" y1="222" x2="440" y2="222" stroke="var(--ember)" stroke-width="2" stroke-dasharray="6 5"/>
      <line x1="440" y1="222" x2="440" y2="152" stroke="var(--ember)" stroke-width="2" stroke-dasharray="6 5"/>
      <text x="340" y="212" text-anchor="middle" font-size="16" font-family="var(--font-serif)" fill="var(--ember)">run = Δx</text>
      <text x="452" y="196" text-anchor="middle" font-size="16" font-family="var(--font-serif)" fill="var(--ember)">rise = Δf</text>
      <text x="576" y="66" text-anchor="end" font-size="22" font-family="var(--font-serif)" font-style="italic" fill="var(--text)">${f}</text>
      <text x="40" y="320" font-size="14" font-family="var(--font-mono)" fill="var(--text-4)">slope = rise / run — the steepness of the line through two points</text>
    `);
  },

  /* ── calculus: secant → tangent ───────────────────────────── */
  limit({}={}){
    return S(`${AX}
      <line x1="40" y1="290" x2="680" y2="290" stroke="currentColor" stroke-width="2.2" marker-end="url(#v-arrow)"/>
      <line x1="40" y1="290" x2="40" y2="20" stroke="currentColor" stroke-width="2.2" marker-end="url(#v-arrow)"/>
      <path d="M90 265 Q 300 200 600 90" fill="none" stroke="var(--text-3)" stroke-width="3"/>
      <line x1="150" y1="243" x2="520" y2="120" stroke="var(--acc)" stroke-width="2.6" stroke-dasharray="8 6"/>
      <line x1="250" y1="220" x2="560" y2="97" stroke="var(--acc)" stroke-width="2.6" stroke-dasharray="5 5"/>
      <line x1="320" y1="206" x2="540" y2="112" stroke="var(--ember)" stroke-width="3.4"/>
      <circle cx="420" cy="168" r="7" fill="var(--ember)"/>
      <text x="556" y="104" font-size="15" font-family="var(--font-mono)" fill="var(--ember)">tangent (Δx → 0)</text>
      <text x="60" y="34" font-size="14" font-family="var(--font-mono)" fill="var(--text-3)">secants get closer as the second point moves in</text>
    `);
  },

  /* ── differential forms: the covector machine ─────────────── */
  pairing({vec="V = (2, 3)", alpha="α = 3 dx − 2 dy", out="α(V) = 3·2 − 2·3 = 0"}={}){
    return S(`${AX}
      <g transform="translate(60,110)">
        <rect x="0" y="0" width="170" height="100" rx="14" fill="var(--acc-soft)" stroke="var(--acc)" stroke-width="3"/>
        <text x="85" y="44" text-anchor="middle" font-size="19" font-family="var(--font-serif)" fill="var(--text)">covector α</text>
        <text x="85" y="72" text-anchor="middle" font-size="13.5" font-family="var(--font-mono)" fill="var(--acc)">a machine</text>
      </g>
      <line x1="230" y1="160" x2="292" y2="160" stroke="currentColor" stroke-width="3" marker-end="url(#v-arrow)"/>
      <line x1="292" y1="160" x2="352" y2="160" stroke="currentColor" stroke-width="3" marker-end="url(#v-arrow)"/>
      <text x="262" y="146" text-anchor="middle" font-size="17" font-family="var(--font-serif)" font-style="italic" fill="var(--text)">${vec}</text>
      <g transform="translate(360,110)">
        <rect x="0" y="0" width="170" height="100" rx="14" fill="var(--ember-soft)" stroke="var(--ember)" stroke-width="3"/>
        <text x="85" y="48" text-anchor="middle" font-size="21" font-family="var(--font-serif)" fill="var(--text)">${out}</text>
        <text x="85" y="74" text-anchor="middle" font-size="13" font-family="var(--font-mono)" fill="var(--text-3)">one number</text>
      </g>
      <text x="360" y="270" text-anchor="middle" font-size="15" font-family="var(--font-serif)" font-style="italic" fill="var(--text-3)">${alpha} — a machine that eats a vector and returns a number</text>
    `);
  },

  /* ── differential forms: 1-form as contour lines ──────────── */
  contours({}={}){
    const lines = [[60,180],[140,150],[220,120],[300,95],[380,80],[460,75],[540,80],[620,95]];
    return S(`${AX}
      ${lines.map(([x,y],i)=>`<line x1="${x}" y1="${y}" x2="${x+40}" y2="${y-6}" stroke="var(--acc)" stroke-width="3" opacity="${.35+.1*i}"/>`).join("")}
      <g stroke="var(--acc)" stroke-width="2.4" fill="none" opacity=".8">
        ${[0,1,2,3,4,5,6].map(i=>{
          const y0=250-i*28, off=i*13;
          return `<path d="M60 ${y0} C 200 ${y0-off}, 380 ${y0+off*1.6}, 660 ${y0-off}"/>`;
        }).join("")}
      </g>
      <line x1="330" y1="250" x2="380" y2="196" stroke="var(--ember)" stroke-width="4.5" marker-end="url(#v-arrow)"/>
      <text x="392" y="190" font-size="16" font-family="var(--font-serif)" font-style="italic" fill="var(--ember)">V crosses 3 contours → α(V) ≈ 3</text>
      <text x="60" y="310" font-size="14" font-family="var(--font-mono)" fill="var(--text-4)">a covector field = a stack of contours; the machine counts crossings</text>
    `);
  },

  /* ── wedge: area, and what swapping does ──────────────────── */
  wedge({}={}){
    return S(`${AX}
      <g transform="translate(120,60)">
        <rect x="0" y="0" width="200" height="150" fill="var(--acc-soft)" stroke="var(--acc)" stroke-width="3"/>
        <line x1="0" y1="150" x2="200" y2="0" stroke="var(--acc)" stroke-width="2" stroke-dasharray="7 6"/>
        <line x1="0" y1="150" x2="160" y2="30" stroke="var(--ember)" stroke-width="4" marker-end="url(#v-arrow)"/>
        <line x1="0" y1="150" x2="40" y2="10" stroke="var(--text)" stroke-width="4" marker-end="url(#v-arrow)"/>
        <text x="176" y="24" font-size="17" font-family="var(--font-serif)" font-style="italic" fill="var(--ember)">v</text>
        <text x="52" y="22" font-size="17" font-family="var(--font-serif)" font-style="italic" fill="var(--text)">w</text>
      </g>
      <text x="120" y="262" font-size="19" font-family="var(--font-serif)" fill="var(--text)">α ∧ β (v, w) = signed area of the parallelogram</text>
      <text x="120" y="290" font-size="15" font-family="var(--font-serif)" font-style="italic" fill="var(--text-3)">swap v and w → the area flips sign. that's antisymmetry: w ∧ v = − v ∧ w</text>
    `);
  },

  /* ── exterior derivative: from contour stack to flux ──────── */
  exterior({}={}){
    return S(`${AX}
      <g transform="translate(50,40)">
        <g stroke="var(--acc)" stroke-width="2.2" fill="none">
          <path d="M20 200 C 120 160, 200 180, 300 140"/>
          <path d="M20 170 C 120 130, 200 150, 300 110"/>
          <path d="M20 140 C 120 100, 200 120, 300 80"/>
        </g>
        <text x="150" y="236" text-anchor="middle" font-size="15" font-family="var(--font-mono)" fill="var(--text-3)">α : contour stack (1-form)</text>
      </g>
      <text x="385" y="150" text-anchor="middle" font-size="40" font-family="var(--font-serif)" fill="var(--ember)">d</text>
      <line x1="420" y1="150" x2="462" y2="150" stroke="currentColor" stroke-width="3" marker-end="url(#v-arrow)"/>
      <g transform="translate(480,40)">
        <g fill="var(--ember)" opacity=".85">
          ${[[60,120],[110,90],[160,150],[210,100],[260,60],[310,130],[360,80],[410,110],[460,60],[510,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5"/>`).join("")}
        </g>
        <circle cx="280" cy="110" r="62" fill="none" stroke="var(--text)" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="280" y="230" text-anchor="middle" font-size="15" font-family="var(--font-mono)" fill="var(--text-3)">dα : swirl density (2-form)</text>
      </g>
      <text x="360" y="300" text-anchor="middle" font-size="15" font-family="var(--font-serif)" font-style="italic" fill="var(--text-3)">d turns “how many contours” into “how much swirl” — boundary to interior</text>
    `);
  },

  /* ── relativity: light cone / frames ──────────────────────── */
  minkowski({}={}){
    return S(`${AX}
      <line x1="360" y1="300" x2="360" y2="20" stroke="currentColor" stroke-width="2.4" marker-end="url(#v-arrow)"/>
      <line x1="60" y1="160" x2="680" y2="160" stroke="currentColor" stroke-width="2.4" marker-end="url(#v-arrow)"/>
      <text x="376" y="34" font-size="14" font-family="var(--font-mono)" fill="var(--text-3)">ct (time)</text>
      <text x="652" y="182" font-size="14" font-family="var(--font-mono)" fill="var(--text-3)">x (space)</text>
      <path d="M360 160 L90 40 M360 160 L630 40 M360 160 L90 280 M360 160 L630 280" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 6"/>
      <text x="120" y="66" font-size="13" font-family="var(--font-mono)" fill="var(--acc)">future light cone</text>
      <line x1="360" y1="160" x2="520" y2="60" stroke="var(--ember)" stroke-width="3.4" marker-end="url(#v-arrow)"/>
      <text x="530" y="56" font-size="15" font-family="var(--font-serif)" font-style="italic" fill="var(--ember)">an event's worldline</text>
      <text x="360" y="316" text-anchor="middle" font-size="14" font-family="var(--font-mono)" fill="var(--text-4)">light always moves at 45° — no matter who watches. that single fact bends every other coordinate</text>
    `);
  },

  /* ── relativity: E and B mix ──────────────────────────────── */
  emix({}={}){
    return S(`${AX}
      <g transform="translate(90,60)">
        <rect x="0" y="0" width="240" height="190" rx="14" fill="var(--acc-soft)" stroke="var(--acc)" stroke-width="2.5"/>
        <text x="120" y="30" text-anchor="middle" font-size="15" font-family="var(--font-mono)" fill="var(--text-3)">train frame: E only</text>
        <line x1="120" y1="55" x2="120" y2="135" stroke="var(--ember)" stroke-width="5" marker-end="url(#v-arrow)"/>
        <text x="132" y="100" font-size="18" font-family="var(--font-serif)" font-style="italic" fill="var(--ember)">E</text>
        <text x="120" y="168" text-anchor="middle" font-size="13" font-family="var(--font-serif)" font-style="italic" fill="var(--text-3)">a charged line at rest</text>
      </g>
      <text x="395" y="155" text-anchor="middle" font-size="34" font-family="var(--font-serif)" fill="var(--text)">→ move!</text>
      <g transform="translate(450,60)">
        <rect x="0" y="0" width="240" height="190" rx="14" fill="var(--ember-soft)" stroke="var(--ember)" stroke-width="2.5"/>
        <text x="120" y="30" text-anchor="middle" font-size="15" font-family="var(--font-mono)" fill="var(--text-3)">your frame: E and B</text>
        <line x1="70" y1="55" x2="70" y2="135" stroke="var(--ember)" stroke-width="5" marker-end="url(#v-arrow)"/>
        <text x="80" y="100" font-size="18" font-family="var(--font-serif)" font-style="italic" fill="var(--ember)">E</text>
        <circle cx="185" cy="95" r="16" fill="none" stroke="var(--acc)" stroke-width="4"/>
        <circle cx="185" cy="95" r="4.5" fill="var(--acc)"/>
        <text x="186" y="145" text-anchor="middle" font-size="18" font-family="var(--font-serif)" font-style="italic" fill="var(--acc)">B ⊙</text>
      </g>
      <text x="360" y="310" text-anchor="middle" font-size="15" font-family="var(--font-serif)" font-style="italic" fill="var(--text-3)">“electric” and “magnetic” are what different observers call the same field — they mix under motion</text>
    `);
  },

  /* ── swimming: body line ───────────────────────────────────── */
  bodyline({good=true}={}){
    const p = good
      ? {h:35, spine:`M360 60 L360 240`, note:"flat spine — head in line, hips at the surface"}
      : {h:35, spine:`M360 60 L390 150 L380 240`, note:"broken line — head up sinks the hips, drag doubles"};
    return S(`${AX}
      <g stroke="var(--line-strong)" stroke-width="1">
        <line x1="60" y1="120" x2="680" y2="120" stroke-dasharray="4 8"/>
      </g>
      <text x="90" y="108" font-size="13" font-family="var(--font-mono)" fill="var(--text-4)">waterline</text>
      <path d="${p.spine}" fill="none" stroke="${good?"var(--ok)":"var(--bad)"}" stroke-width="7" stroke-linecap="round"/>
      <g fill="none" stroke="${good?"var(--ok)":"var(--bad)"}" stroke-width="4.5" stroke-linecap="round">
        <path d="M360 60 L330 40 M360 60 L390 40"/>
        <path d="M360 110 L330 150 M360 110 L390 150"/>
        <path d="M360 175 L335 215 M360 175 L390 220"/>
        <path d="M360 240 L340 280 M360 240 L380 280"/>
      </g>
      <circle cx="360" cy="60" r="17" fill="${good?"var(--ok)":"var(--bad)"}" opacity=".85"/>
      <text x="360" y="316" text-anchor="middle" font-size="14.5" font-family="var(--font-mono)" fill="var(--text-4)">${p.note}</text>
    `);
  },

  /* ── swimming: the catch ───────────────────────────────────── */
  catch({}={}){
    return S(`${AX}
      <g transform="translate(140,40)">
        <path d="M0 100 Q 20 60 60 44 L100 34" fill="none" stroke="var(--acc)" stroke-width="7" stroke-linecap="round"/>
        <circle cx="0" cy="100" r="16" fill="var(--acc)" opacity=".85"/>
        <line x1="20" y1="118" x2="120" y2="118" stroke="var(--line-strong)" stroke-width="2" stroke-dasharray="5 6"/>
        <text x="190" y="60" font-size="15" font-family="var(--font-serif)" font-style="italic" fill="var(--text)">paddle with the whole forearm,</text>
        <text x="190" y="84" font-size="15" font-family="var(--font-serif)" font-style="italic" fill="var(--text)">fingers together, elbow high</text>
      </g>
      <g transform="translate(140,150)">
        <path d="M0 110 Q 30 90 80 88 L130 84" fill="none" stroke="var(--bad)" stroke-width="7" stroke-linecap="round" opacity=".75"/>
        <circle cx="0" cy="110" r="16" fill="var(--bad)" opacity=".7"/>
        <text x="190" y="70" font-size="15" font-family="var(--font-serif)" font-style="italic" fill="var(--text-3)">“pressing down” with a flat hand</text>
        <text x="190" y="94" font-size="15" font-family="var(--font-serif)" font-style="italic" fill="var(--text-3)">pushes water down — you go up, not forward</text>
      </g>
      <text x="360" y="316" text-anchor="middle" font-size="14" font-family="var(--font-mono)" fill="var(--text-4)">the catch anchors on still water: grab it early, press it back</text>
    `);
  },

  /* ── rhythm: the beat grid ─────────────────────────────────── */
  rhythm({pattern="𝅘𝅥 𝅘𝅥 𝅘𝅥 𝅘𝅥", beats=4, sub=2}={}){
    const cells = beats*sub;
    const cw = 620/cells;
    return S(`${AX}
      ${Array.from({length:beats}).map((_,b)=>`<line x1="${60+b*620/beats}" y1="120" x2="${60+b*620/beats}" y2="200" stroke="var(--line-strong)" stroke-width="2"/>`).join("")}
      ${Array.from({length:sub-1}).map((_,s)=>Array.from({length:beats}).map((_,b)=>`<line x1="${60+b*620/beats+(s+1)*cw}" y1="140" x2="${60+b*620/beats+(s+1)*cw}" y2="180" stroke="var(--line)" stroke-width="1.4"/>`).join("")).join("")}
      ${Array.from({length:beats}).map((_,b)=>`<rect x="${60+b*620/beats+6}" y="126" width="${620/beats-12}" height="64" rx="10" fill="var(--acc-soft)" stroke="var(--acc)" stroke-width="2.4"/>`).join("")}
      <text x="60" y="240" font-size="15" font-family="var(--font-serif)" fill="var(--text)">${pattern}</text>
      <text x="60" y="310" font-size="14" font-family="var(--font-mono)" fill="var(--text-4)">one box = one beat. tap your foot on every box edge; subdivide for eighth notes</text>
    `);
  },

  /* ── python: the function machine ──────────────────────────── */
  machine({input="3", fn="square(x)", output="9"}={}){
    return S(`${AX}
      <g transform="translate(90,110)">
        <rect x="0" y="0" width="170" height="100" rx="14" fill="var(--acc-soft)" stroke="var(--acc)" stroke-width="3"/>
        <text x="85" y="44" text-anchor="middle" font-size="18" font-family="var(--font-serif)" fill="var(--text)">${fn}</text>
        <text x="85" y="72" text-anchor="middle" font-size="13" font-family="var(--font-mono)" fill="var(--text-3)">a named recipe</text>
      </g>
      <line x1="260" y1="160" x2="310" y2="160" stroke="currentColor" stroke-width="3" marker-end="url(#v-arrow)"/>
      <line x1="310" y1="160" x2="360" y2="160" stroke="currentColor" stroke-width="3" marker-end="url(#v-arrow)"/>
      <text x="286" y="146" text-anchor="middle" font-size="18" font-family="var(--font-serif)" fill="var(--text)">${input}</text>
      <g transform="translate(370,110)">
        <rect x="0" y="0" width="170" height="100" rx="14" fill="var(--ember-soft)" stroke="var(--ember)" stroke-width="3"/>
        <text x="85" y="52" text-anchor="middle" font-size="26" font-family="var(--font-serif)" fill="var(--text)">${output}</text>
        <text x="85" y="78" text-anchor="middle" font-size="12.5" font-family="var(--font-mono)" fill="var(--text-3)">same input → same output, always</text>
      </g>
      <text x="360" y="280" text-anchor="middle" font-size="15" font-family="var(--font-serif)" font-style="italic" fill="var(--text-3)">a function is a machine with a name — you call it, it returns</text>
    `);
  },

  /* ── generic: labeled arrows / process strip ──────────────── */
  strip({stages=["Probe","Plan","Teach","Lock in"], accent="var(--acc)"}={}){
    const n=stages.length, cw=620/n;
    return S(`${AX}
      ${stages.map((s,i)=>`
        <g transform="translate(${60+i*cw},120)">
          <rect x="0" y="0" width="${cw-24}" height="70" rx="12" fill="var(--ink-2)" stroke="${i===stages.length-1?"var(--ember)":"var(--line-strong)"}" stroke-width="2"/>
          <text x="${(cw-24)/2}" y="44" text-anchor="middle" font-size="17" font-family="var(--font-serif)" fill="${i===stages.length-1?"var(--ember)":"var(--text)"}">${s}</text>
        </g>
        ${i<n-1?`<line x1="${60+(i+1)*cw-14}" y1="155" x2="${60+(i+1)*cw+6}" y2="155" stroke="currentColor" stroke-width="2.5" marker-end="url(#v-arrow)" opacity=".6"/>`:""}`).join("")}
      <text x="360" y="260" text-anchor="middle" font-size="14" font-family="var(--font-mono)" fill="var(--text-4)">one direction — and the loop back is decided by your quiz result</text>
    `);
  },

  /* fallback: a simple claim frame */
  frame({label="", sub=""}={}){
    return S(`
      <rect x="60" y="60" width="600" height="200" rx="18" fill="var(--surface)" stroke="var(--acc-line)" stroke-width="2" stroke-dasharray="8 7"/>
      <text x="360" y="150" text-anchor="middle" font-size="26" font-family="var(--font-serif)" fill="var(--text)">${label}</text>
      ${sub?`<text x="360" y="196" text-anchor="middle" font-size="15" font-family="var(--font-serif)" font-style="italic" fill="var(--text-3)">${sub}</text>`:""}
    `);
  },

  render(kind, opts={}){
    const fn = this[kind];
    if(!fn) return this.frame({label:kind, sub:"(visual pending)"});
    try{ return fn(opts) }catch(e){ console.warn("visual", kind, e); return this.frame({label:kind, sub:e.message}) }
  }
};
