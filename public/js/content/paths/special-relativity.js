/* ALVAR · special relativity */
const ri=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const g=(v)=>Math.round(1/Math.sqrt(1-(v*v))*100)/100;

export const path = {
  id:"special-relativity", title:"Special Relativity", subject:"physics", icon:"c",
  tagline:"What's really invariant? Frames, lightspeed, time dilation — and why E and B mix when you move.",
  goal:"Reason with frames of reference, invariants, and the Lorentz picture — including why electric and magnetic fields are one thing.",
  level:"Intermediate", time:"3–4 hours",
  skills:["Frames","Invariants","Light","Dilation","E·B mixing"],
  status:"ready", credit:"Hand-taught for ALVAR · Minkowski diagrams drawn live",

  probe:{ strands:[
    {id:"frames", label:"frames", afterKnown:"Observers and events — clean.", afterWrong:"We'll start from what a reference frame is.",
      questions:[
        {stem:"A reference frame is…", options:[
          {label:"A coordinate grid plus clocks, from one observer's point of view", desc:"the observer's measuring kit"},
          {label:"A place in space", desc:"frames are about motion, not position"},
          {label:"A theory of gravity", desc:"that's general relativity's domain"},
        ], answer:0, explain:"A frame is how one observer assigns positions and times to events."},
      ]},
    {id:"light", label:"light", afterKnown:"The speed of light is special to you.", afterWrong:"The invariant lightspeed is the hinge — we'll build on it slowly.",
      questions:[
        {stem:"Two observers in relative motion measure the speed of a light pulse. They find…", options:[
          {label:"The same speed c", desc:"the postulate — and the shock"},
          {label:"Different speeds, added like velocities", desc:"that's Galilean, and it's wrong"},
          {label:"c only in the rest frame", desc:"c is invariant in every inertial frame"},
        ], answer:0, explain:"Lightspeed is invariant: every inertial observer measures the same c."},
        {stem:"Speeding up to chase a light beam, you measure its speed as…", options:[
          {label:"Still c", desc:"you can't outrun light — or change its measured speed"},
          {label:"c minus your speed", desc:"classical velocity addition fails here"},
          {label:"c plus your speed", desc:"same failure, other direction"},
        ], answer:0, explain:"No matter your motion, the beam's speed is c — space and time themselves must bend to make that true."},
      ]},
    {id:"em", label:"E & B", afterKnown:"E and B as one field — excellent.", afterWrong:"We'll earn the mixing claim by the end of the path.",
      questions:[
        {stem:"A charge at rest has an electric field only. Viewed from a moving frame, it has…", options:[
          {label:"Both electric and magnetic fields", desc:"motion mixes the field"},
          {label:"Electric only", desc:"that's the rest-frame view"},
          {label:"Magnetic only", desc:"the electric part never vanishes entirely"},
        ], answer:0, explain:"What was pure E in one frame is E plus B in another."},
      ]},
  ]},

  nodes:[
  {
    id:"frames", title:"Frames, events, and the measuring kit", short:"Who measures what",
    claim:"Every observer carries a grid and clocks; an event gets different coordinates in different frames — the physics must survive the translation.",
    needs:["frames"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "An **event** is a point in spacetime: a where and a when. An observer's **frame** is the measuring kit — a coordinate grid and synchronized clocks — that assigns the event its (x, t) numbers.",
        "Two observers in relative motion assign *different* numbers to the same event. That's not an error; it's the job. The deep question of physics is: what survives the translation? What do *all* observers agree on?",
        "Before relativity, the answer seemed to be: distances, time intervals, simultaneity. Relativity's discovery is that those *don't* survive — and the things that do survive are stranger and stronger.",
      ]},
      {kind:"visual", visual:"minkowski", claim:"One diagram, two observers: the grid and clocks of one, drawn in the other's paper — coordinates differ, the event is one."},
      {kind:"example", title:"The same event, two frames",
        setup:"A flash happens at x = 1, t = 2 in your frame.",
        steps:[
          {text:"You record **(x, t) = (1, 2)**.", why:"Your grid, your clocks."},
          {text:"An observer moving at 0.5c records different numbers for the same flash.", why:"Their grid and clocks are tilted in your diagram."},
          {text:"Both of you are *right* — the disagreement is built into the geometry.", why:"Coordinates are frame-dependent by design."},
        ]},
      {kind:"talk", prompt:"If coordinates are just “names”, what would it mean for physics to be the same for everyone?", expert:"It means the laws take the same form in every frame — the equations can't secretly prefer one observer's grid. The coordinates are names; the laws are the language those names translate between."},
    ],
    verify:{stem:"An event is…", options:[{label:"A where and a when"},{label:"A moving object"},{label:"A clock"}], answer:0, explain:"A point in spacetime.", strand:"frames"},
    quiz:[
      {stem:"Two frames in relative motion assign an event…", options:[{label:"Different coordinates"},{label:"The same coordinates"},{label:"No coordinates"}], answer:0, explain:"Coordinates are frame-dependent."},
      {stem:"The physics surviving the translation means…", options:[
        {label:"The laws take the same form in every frame"},
        {label:"All observers measure the same x and t"},
        {label:"Only one frame is correct"},
      ], answer:0, explain:"Form-invariance of the laws."},
    ],
  },
  {
    id:"lightspeed", title:"The invariant that bends spacetime", short:"c is c",
    claim:"Every inertial observer measures the same speed c for light — and space and time themselves must bend to make that true.",
    needs:["light","frames"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Here is the hinge of the whole subject: **the speed of light is the same for every inertial observer.** Chase the beam at 0.9c and you still measure the beam at c. It's not intuitive — it's a *postulate*, and experiment has never once embarrassed it.",
        "The consequences are forced: if the beam's speed is invariant, then your meter sticks and clocks *cannot* be what you thought. Lengths and time intervals must be frame-dependent — there is no other way to keep c constant.",
        "The light cone is the picture: in spacetime, light from an event traces a 45° cone. No signal, no influence, can climb out of the cone. The cone is the same for every observer — that's what 'c is invariant' looks like drawn.",
      ]},
      {kind:"visual", visual:"minkowski", claim:"The 45° cone is the same in every frame — that single fact forces time dilation and length contraction."},
      {kind:"math", tex:"c = 299\\,792\\,458\\ \\text{m/s} \\quad\\text{— invariant under any inertial boost}", note:"A postulate: measured, never derived."},
      {kind:"example", title:"Why the chase fails",
        setup:"You run at 0.9c after a light pulse.",
        steps:[
          {text:"Classical guess: you'd measure the beam at 0.1c.", why:"Galilean velocity addition — intuitive, wrong."},
          {text:"Relativity: you measure **c** — exactly c.", why:"The postulate; verified by every experiment that has tried."},
          {text:"The only way out: your meters and clocks have changed, not the light.", why:"Geometry bends so the invariant survives."},
        ]},
      {kind:"talk", prompt:"Why is “c is invariant” a postulate and not a theorem? What would a theorem need?", expert:"A theorem is derived from deeper assumptions. Here, the invariance of c is the deepest assumption — the axiom the whole theory stands on, chosen because experiment demands it and the math coheres around it."},
    ],
    verify:{stem:"The speed of light measured by a moving observer is…", options:[{label:"Always c"},{label:"c − v"},{label:"c + v"}], answer:0, explain:"The postulate.", strand:"light"},
    quiz:[
      {stem:"To keep c invariant for everyone, what must give?", options:[{label:"Space and time measurements"},{label:"The laws of electricity"},{label:"The value of c"}], answer:0, explain:"Meters and clocks bend."},
      {stem:"The light cone of an event contains…", options:[
        {label:"All events it can influence (future) and be influenced by (past)"},
        {label:"Only events on Earth"},
        {label:"All events in the universe"},
      ], answer:0, explain:"Causality's boundary."},
    ],
  },
  {
    id:"dilation", title:"Time dilation: moving clocks run slow", short:"Slow clocks",
    claim:"A clock moving relative to you ticks slower — by the factor γ — and the light clock makes the reason visible.",
    needs:["light"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "The cleanest proof is the **light clock**: two mirrors, a light pulse bouncing. One tick = one up-down trip. In the clock's own frame, the pulse goes straight up and down — a short trip. In your frame, the clock is moving, so the pulse travels *diagonally* — a longer path. Same speed c, longer path → each tick takes longer.",
        "That's the entire argument: **moving clocks run slow** by the factor γ = 1/√(1−v²/c²). At 0.6c, γ = 1.25 — a moving clock ticks 25% slower.",
        "Note what is *not* happening: the clock isn't broken, and it isn't 'really' slow in any absolute sense — from the clock's own frame, *your* clocks run slow. Dilation is mutual, which is the part that hurts until you accept that simultaneity is the frame-dependent thing underneath.",
      ]},
      {kind:"math", tex:"\\gamma = \\frac{1}{\\sqrt{1-v^2/c^2}} \\qquad \\Delta t_{\\text{you}} = \\gamma\\,\\Delta t_{\\text{clock}}", note:"γ ≥ 1 always; γ = 1 only at rest."},
      {kind:"example", title:"A trip at 0.6c",
        setup:"A spaceship travels at v = 0.6c; the crew's clock says 10 years pass.",
        steps:[
          {text:"γ = 1/√(1 − 0.36) = **1.25**.", why:"The dilation factor."},
          {text:"Your clocks read **10 × 1.25 = 12.5 years** for the same trip.", why:"Their clock ran slow by your measure."},
          {text:"The crew sees *your* clocks dilated by the same factor.", why:"Mutuality — the symmetry that confuses everyone once."},
        ]},
      {kind:"practice", make:()=>{ const vs=[0.6,0.8,0.866,0.98]; const v=vs[ri(0,vs.length-1)]; const t=ri(5,20); const gg=g(v), tt=Math.round(t*gg*10)/10; return {text:`v = ${v}c, ship clock: ${t} years. How many years pass on Earth (to 1 decimal)?`, answer:String(tt), solution:`γ = 1/√(1−${v}²) = ${gg}; ${t}×${gg} = ${tt}`}; },
        check:(v,p)=>Math.abs(parseFloat(v)-parseFloat(p.answer))<0.15, placeholder:"years",
        hint:"Earth time = γ × ship time.", hintOnWrong:"Compute γ first, then multiply."},
      {kind:"talk", prompt:"How can dilation be mutual? Isn't that a contradiction — both clocks slower?", expert:"No single 'now' spans the two frames: each observer's set of simultaneous events is tilted relative to the other's. 'Both slower' is not a contradiction once simultaneity itself is relative — each compares along their own tilted slice of spacetime."},
    ],
    verify:{stem:"A moving clock ticks…", options:[{label:"Slower, by γ"},{label:"Faster, by γ"},{label:"At the same rate"}], answer:0, explain:"The light-clock argument.", strand:"light"},
    quiz:[
      {stem:"The light clock's pulse in your frame travels…", options:[{label:"A diagonal — longer path"},{label:"Straight up and down"},{label:"A circle"}], answer:0, explain:"The clock moves during the trip."},
      {stem:"At v = 0.8c, γ is…", options:[{label:"≈ 1.67"},{label:"1"},{label:"0.6"}], answer:0, explain:"1/√(1−0.64) = 1/0.6."},
    ],
  },
  {
    id:"emix", title:"E and B: one field, two names", short:"The field mixes",
    claim:"Electric and magnetic fields are frame-dependent faces of one field: what looks pure-electric in one frame looks electric-plus-magnetic in another.",
    needs:["em"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Take a wire with stationary charges: it has an electric field, no magnetic field — in *your* frame. Now walk past it: the charges move, so you see a current — and currents make magnetic fields. Same wire, same physics, different fields in different frames.",
        "This is not a curiosity; it's the structure. **E and B are components of one object** — the electromagnetic field — and a boost *rotates* that object, mixing the components exactly as a rotation mixes x and y. A purely electric field in one frame is E *and* B in another.",
        "The probe question from the start of this path had the answer all along: they mix. The invariant isn't E or B — it's the combined field, and the quantities built from it (like E² − c²B²) that all observers agree on.",
      ]},
      {kind:"visual", visual:"emix", claim:"Move past a charged line: pure E in its rest frame becomes E plus B in yours — one field, two names."},
      {kind:"example", title:"The moving charge",
        setup:"A long line of charge at rest: E only, B = 0.",
        steps:[
          {text:"In the line's rest frame: charges stationary → no current → **B = 0**; E points radially.", why:"Rest frame measurement."},
          {text:"You move at speed v along the line: the charges drift past you → a current → **B ≠ 0**.", why:"Motion creates current; current creates B."},
          {text:"The same physical situation, two descriptions — and both are correct.", why:"Fields are frame-dependent; the physics is not."},
        ]},
      {kind:"talk", prompt:"If E and B are 'the same thing', what is that thing? Why do we keep two names at all?", expert:"The thing is the electromagnetic field — a single geometric object with six components. The names E and B are how observers with different motion slice it up, like 'horizontal' and 'vertical' slice up a tilted vector. Two names because two slicings."},
    ],
    verify:{stem:"A pure electric field, viewed from a moving frame, appears as…", options:[{label:"E plus B"},{label:"Pure E"},{label:"Pure B"}], answer:0, explain:"Boosts mix the components.", strand:"em"},
    quiz:[
      {stem:"Why does a moving observer see a magnetic field around a stationary charged line?", options:[
        {label:"The charges move in their frame — a current"},
        {label:"Magnetic fields attract charges"},
        {label:"Light speed changes"},
      ], answer:0, explain:"Current is charge in motion, per frame."},
      {stem:"The frame-invariant object is…", options:[
        {label:"The combined electromagnetic field"},
        {label:"The electric field E"},
        {label:"The magnetic field B"},
      ], answer:0, explain:"E and B are components of one field."},
    ],
  },
  {
    id:"interval", title:"The invariant interval", short:"The metric",
    claim:"What all observers agree on is the spacetime interval Δs² = c²Δt² − Δx² — the 'distance' that survives every boost.",
    needs:["frames"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "In space, distance √(Δx² + Δy²) survives rotations. In spacetime, the quantity that survives *boosts* is the **interval**: **Δs² = c²Δt² − Δx²** — time squared minus space squared, with c converting units.",
        "The minus sign is the entire personality of spacetime. It's what makes the light cone a cone: Δs² = 0 exactly on light paths; Δs² > 0 for timelike separations (causally connectable); Δs² < 0 for spacelike ones (no signal possible).",
        "Every observer measures the same Δs² for a given pair of events — even when they disagree wildly about Δt and Δx individually. This single number is the anchor the whole theory hangs on.",
      ]},
      {kind:"math", tex:"\\Delta s^2 = c^2\\Delta t^2 - \\Delta x^2 \\quad\\text{(invariant under boosts)}", note:"The minus sign: time and space enter with opposite signs."},
      {kind:"example", title:"Classifying a separation",
        setup:"Event A and event B, separated by Δx = 3 light-years, Δt = 5 years (c = 1 ly/yr).",
        steps:[
          {text:"Δs² = 1·25 − 9 = **16 > 0** — timelike.", why:"Causally connectable: a signal can bridge it."},
          {text:"If Δt were 2 years: Δs² = 4 − 9 = **−5 < 0** — spacelike.", why:"No signal can connect them; order is frame-dependent."},
          {text:"If Δt = 3 years: Δs² = **0** — lightlike: only light makes the trip.", why:"Exactly on the cone."},
        ]},
      {kind:"talk", prompt:"Why does the minus sign 'make the cone a cone'? What would spacetime be with a plus sign?", expert:"With a plus sign the surface Δs² = 0 would be a single point — no light cone, no causality boundary. The minus sign separates events into inside/on/outside the cone, giving time its arrow-like structure: timelike, lightlike, spacelike."},
    ],
    verify:{stem:"The interval is invariant, meaning…", options:[{label:"All inertial observers agree on Δs²"},{label:"All observers agree on Δt"},{label:"Only light has an interval"}], answer:0, explain:"The boost-invariant 'distance'.", strand:"frames"},
    quiz:[
      {stem:"Δs² = 0 for a pair of events means…", options:[{label:"They're connected by light"},{label:"They're simultaneous"},{label:"They're the same event"}], answer:0, explain:"Lightlike separation."},
      {stem:"A spacelike-separated pair (Δs² < 0)…", options:[
        {label:"Cannot be causally connected — no signal bridges it"},
        {label:"Must be connected by light"},
        {label:"Is simultaneous for everyone"},
      ], answer:0, explain:"Outside the cone: no causal order."},
    ],
  },
  ],
};
