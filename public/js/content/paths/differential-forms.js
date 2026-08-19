/* ALVAR · differential forms — the flagship path.
   The demo topic from “How I Use AI to Learn Things”, rebuilt as
   an interface: covectors → fields → integration → wedge → d.
   One reasoning step per node. Visuals make the claims. */
const rand = (a,b)=>a+Math.random()*(b-a);
const ri = (a,b)=>Math.floor(rand(a,b+1));

export const path = {
  id:"differential-forms",
  title:"Differential Forms",
  subject:"mathematics",
  icon:"∫",
  tagline:"The objects that k-dimensional surfaces eat. Eero Alvar's own demo topic, taught one covector at a time.",
  goal:"A solid, intuitive introduction: covectors, 1-forms, the wedge, exterior derivative — up to the shape of generalized Stokes.",
  level:"Intermediate", time:"3–4 hours",
  skills:["Covectors","1-forms","Integration","Wedge","d","Stokes"],
  status:"ready",
  credit:"The demo topic from “How I Use AI to Learn Things” — rebuilt as an interface",

  probe:{ strands:[
    {id:"vectors", label:"vectors", afterKnown:"Good — we can build on how vectors add and scale.", afterWrong:"We'll refresh vectors as objects before the machines arrive.",
      questions:[
        {stem:"What is a vector, at its core?", options:[
          {label:"An arrow with a direction and a length", desc:"it lives in space, not on a page"},
          {label:"A list of numbers", desc:"a coordinate description — one possible name, not the thing"},
          {label:"A point in space", desc:"a position; vectors are more like moves"},
        ], answer:0, explain:"A vector is an arrow: a displacement with direction and magnitude. Coordinates describe it; they don't define it."},
        {stem:"A vector V = (2, 3) is written in a basis. What does that mean?", options:[
          {label:"V = 2·(1,0) + 3·(0,1)", desc:"the basis vectors are the ingredients"},
          {label:"V is 2+3 = 5 long", desc:"components aren't added like that"},
          {label:"The basis is how fast V moves", desc:"bases describe, they don't propel"},
        ], answer:0, explain:"In a basis, V = v¹e₁ + v²e₂: components tell you how many of each basis arrow to lay end to end."},
        {stem:"What makes a machine “linear”?", options:[
          {label:"f(a+b) = f(a)+f(b) and f(2a) = 2f(a)", desc:"respecting addition and scaling"},
          {label:"It draws straight lines", desc:"a metaphor, not the definition"},
          {label:"It outputs numbers only", desc:"linearity is about behavior, not output type"},
        ], answer:0, explain:"Linearity = the machine respects the two vector operations: adding inputs adds outputs, scaling inputs scales outputs."},
      ]},
    {id:"vectorcalc", label:"vector calc", afterKnown:"Line integrals and flux are in reach — perfect ground.", afterWrong:"We'll rebuild integration from the pairing up.",
      questions:[
        {stem:"A force field F acts on a particle moving along a curve C. The line integral ∫C F·dr computes…", options:[
          {label:"The net work done by the field on the particle", desc:"each step of the path, the field pushes"},
          {label:"The total force at the end of the path", desc:"forces aren't stored up like that"},
          {label:"The length of the curve", desc:"that's a different integral, no F involved"},
        ], answer:0, explain:"Work = force along the motion, accumulated step by step along the path."},
        {stem:"The divergence of a vector field at a point measures…", options:[
          {label:"Net outward flux per unit volume at that point", desc:"how much the field spreads from the point"},
          {label:"How fast the field moves", desc:"speed isn't divergence"},
          {label:"The curl around the point", desc:"that's rotation — a different operator"},
        ], answer:0, explain:"Divergence = source strength: positive where the field pours out of a point."},
        {stem:"Stokes' theorem relates…", options:[
          {label:"An integral over a boundary to an integral over the interior", desc:"the boundary ↔ interior bridge"},
          {label:"Two integrals over the same curve", desc:"that would be an identity, not a theorem"},
          {label:"Derivatives and integrals of the same function", desc:"that's the FTC — a special case of the same idea"},
        ], answer:0, explain:"Stokes is the grand version of the fundamental theorem: the boundary's story equals the interior's derivative story."},
      ]},
    {id:"relativity", label:"relativity", afterKnown:"Frames are familiar — the mixing claim will land.", afterWrong:"No problem: the path will note that E·B mixing is downstream of lightspeed.",
      questions:[
        {stem:"In special relativity, when you change to a moving reference frame, the electric and magnetic fields…", options:[
          {label:"Mix — a purely electric field gains a magnetic part", desc:"E and B are frame-dependent faces of one field"},
          {label:"Each transform independently, keeping their names", desc:"they transform into each other, not alone"},
          {label:"Stay exactly the same", desc:"that's Galilean intuition — relativity breaks it"},
        ], answer:0, explain:"Observers in relative motion disagree about how much is electric and how much is magnetic — the invariant is the combined field."},
        {stem:"What is invariant under a change of frame?", options:[
          {label:"The spacetime interval, and the speed of light", desc:"these are the same fact in two costumes"},
          {label:"The electric field vector", desc:"E changes — it's frame-dependent"},
          {label:"Simultaneity of distant events", desc:"relativity of simultaneity is the core lesson"},
        ], answer:0, explain:"c is invariant; the interval is built from c; everything else rearranges itself around that."},
      ]},
    {id:"calculus", label:"calculus", afterKnown:"Integration as accumulation — the exact ground the forms stand on.", afterWrong:"We'll warm up integration as 'adding up little bits' before the machines arrive.",
      questions:[
        {stem:"An integral ∫ f dx accumulates…", options:[
          {label:"Little pieces f·dx added along the interval", desc:"a sum of products: value × tiny step"},
          {label:"The biggest value of f", desc:"that's a maximum, not an integral"},
          {label:"The slope of f", desc:"that's the derivative"},
        ], answer:0, explain:"Integration is accumulation: chop, multiply, add, take the limit."},
      ]},
  ]},

  nodes:[
  /* ── 1 · vectors ─────────────────────────────────────────── */
  {
    id:"vectors", title:"Vectors: the arrows everything respects",
    short:"What vectors are",
    claim:"A vector is an arrow — and the only rules it obeys are adding and scaling.",
    needs:["vectors"],
    prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Before machines, meet the fuel they run on. A **vector** is an arrow: a displacement with a direction and a length. It doesn't live at a point — it's a *move*. Slide it anywhere and it's still the same vector.",
        "Coordinates are just a name tag. In a basis, **V = 2·e₁ + 3·e₂** means: take two of the first basis arrow, three of the second, lay them end to end. The arrow is the same regardless of which grid you used to describe it.",
        "Two operations define everything else: **adding** vectors (tip to tail) and **scaling** them (stretch by a number). A vector is *whatever* respects these two moves.",
      ]},
      {kind:"visual", visual:"pairing", opts:{vec:"V = 2·e₁ + 3·e₂", alpha:"a machine we haven't met yet", out:"?"}, claim:"Vectors are the input — machines that respect them come next."},
      {kind:"example", title:"Reading a vector in a basis",
        setup:"Take V = (2, 3) in the standard basis e₁ = (1,0), e₂ = (0,1).",
        steps:[
          {text:"**V = 2·e₁ + 3·e₂** — the components say how many of each basis arrow.", why:"Components are counts of basis arrows, not coordinates of a point."},
          {text:"Draw it: two steps right, three steps up, one arrow from start to finish.", why:"Tip-to-tail addition of the scaled basis vectors."},
          {text:"Change the basis and the components change — the arrow doesn't.", why:"The object outlives its description. That's the whole point of geometry."},
        ]},
      {kind:"practice", make:()=>{ const a=ri(1,4), b=ri(1,4); return {text:`V = (${a}, ${b}) in the standard basis. How many basis arrows end to end make V?`, answer:String(a+b), solution:`${a} of e₁ plus ${b} of e₂ — ${a+b} arrows total.`}; },
        check:(v,p)=>v.replace(/\s/g,"")===p.answer, placeholder:"count",
        hint:"Each component is a count of one basis arrow. Add the counts.", hintOnWrong:"Count e₁ arrows and e₂ arrows separately, then add."},
      {kind:"talk", prompt:"In your own words: what does “the arrow outlives its description” mean?", expert:"The vector is a geometric object; coordinates are one way to write it down. Change the grid, the numbers change, the arrow doesn't."},
    ],
    verify:{stem:"Which statement is true of vectors?", options:[
      {label:"Adding and scaling are the two operations they respect"},
      {label:"Vectors are defined by their coordinates"},
      {label:"A vector lives at a specific point"},
    ], answer:0, explain:"Addition and scaling are the laws; coordinates are a name tag.", strand:"vectors"},
    quiz:[
      {stem:"V = 3·e₁ + 4·e₂. Which is a true description?", options:[
        {label:"Three e₁-arrows and four e₂-arrows laid end to end", desc:"tip to tail"},
        {label:"A single arrow 3+4 = 7 units long", desc:"components don't add like that"},
        {label:"A point at position (3,4)", desc:"positions aren't vectors"},
      ], answer:0, explain:"The vector is the compound move: 3 of the first basis arrow, 4 of the second."},
      {stem:"A machine is linear if…", options:[
        {label:"It respects addition and scaling", desc:"f(a+b)=f(a)+f(b), f(2a)=2f(a)"},
        {label:"Its outputs are always numbers", desc:"output type ≠ linearity"},
        {label:"It never changes", desc:"constant ≠ linear"},
      ], answer:0, explain:"Linearity is behavior under the two vector operations — the machines next will be exactly that."},
    ],
  },

  /* ── 2 · covectors ────────────────────────────────────────── */
  {
    id:"covectors", title:"Covectors: machines that eat vectors",
    short:"The eating machine",
    claim:"A covector is a machine that eats a vector and returns a number — linearly.",
    needs:["vectors"],
    prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Now the star of the show: the **covector**. It is a machine. You feed it a vector, it chews, and it spits out a **number**. And it's *linear*: feed it V+W and you get α(V)+α(W); feed it 2V and you get 2·α(V).",
        "The prototype: pick two numbers, **α = a·dx + b·dy**. Feeding it V = (v¹, v²) means: **α(V) = a·v¹ + b·v²**. The dx and dy are *slots* — each one measures one component of the vector.",
        "This is not a function like f(x)=x². It's a *machine with a shape*: linear by law, so its whole personality is captured by what it does to the basis arrows.",
      ]},
      {kind:"visual", visual:"pairing", opts:{vec:"V = (2, 3)", alpha:"α = 3 dx − 2 dy", out:"α(V) = 3·2 − 2·3 = 0"}, claim:"The machine's rule: each slot reads one component, multiply, add."},
      {kind:"math", tex:"\\alpha = 3\\,dx - 2\\,dy \\quad\\Longrightarrow\\quad \\alpha(\\vec V) = 3v^1 - 2v^2", note:"The covector's 'coordinates' are the weights on the slots."},
      {kind:"example", title:"Feeding the machine",
        setup:"α = 3 dx − 2 dy; V = (2, 3).",
        steps:[
          {text:"**α(V) = 3·2 + (−2)·3** — each slot reads its component.", why:"The dx slot reads v¹, the dy slot reads v²."},
          {text:"**= 6 − 6 = 0.**", why:"The machine returned zero — a perfectly good answer. It measures, it doesn't judge."},
          {text:"Now feed it W = (1, 4): **3·1 − 2·4 = −5.**", why:"Different vector, different reading — same machine."},
        ]},
      {kind:"practice", make:()=>{
          const a=ri(1,4), b=ri(1,4), v1=ri(1,4), v2=ri(1,4);
          const ans=a*v1 - b*v2;
          return {text:`α = ${a} dx − ${b} dy. Feed it V = (${v1}, ${v2}). What is α(V)?`, answer:String(ans), solution:`${a}·${v1} − ${b}·${v2} = ${ans}`};
        },
        check:(v,p)=>Math.abs(parseFloat(v)-parseFloat(p.answer))<0.01, placeholder:"a number",
        hint:"Each slot reads its component: a·v¹ − b·v².", hintOnWrong:"Multiply each weight by its component, then subtract."},
      {kind:"talk", prompt:"Why must a covector be linear? What breaks if it isn't?", expert:"Linearity is what makes the machine's reading consistent with how vectors combine: the reading of V+W must be the sum of the readings. Without it, the machine isn't measuring vectors — it's guessing."},
    ],
    verify:{stem:"What does a covector do?", options:[
      {label:"Eats a vector, returns a number, linearly"},
      {label:"Eats a number, returns a vector"},
      {label:"Compares two vectors for size"},
    ], answer:0, explain:"Machine in, number out, linear by law.", strand:"vectors"},
    quiz:[
      {stem:"α = 3 dx − 2 dy, V = (2, 3). α(V) = ?", options:[
        {label:"0", desc:"3·2 − 2·3"},
        {label:"12", desc:"that would be 3·2 + 2·3 with both positive"},
        {label:"−5", desc:"that's α of (1,4), not (2,3)"},
      ], answer:0, explain:"3·2 − 2·3 = 6 − 6 = 0."},
      {stem:"Which is a valid reason α(V+W) = α(V)+α(W)?", options:[
        {label:"Linearity — the machine respects vector addition", desc:"that's the law it's built to obey"},
        {label:"The machine is small", desc:"size isn't a reason"},
        {label:"Vectors always add to zero", desc:"no"},
      ], answer:0, explain:"Linearity is the defining law of a covector."},
    ],
  },

  /* ── 3 · covector fields ──────────────────────────────────── */
  {
    id:"fields", title:"Covector fields: a machine at every point",
    short:"Machines everywhere",
    claim:"A covector field is a covector at every point — and it reads as a stack of contour lines.",
    needs:[],
    prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "One machine is cute. A machine **at every point** is a field. To each point p, the field assigns a covector α_p. Feed it the vector at p, get a number at p.",
        "Here's the picture that carries the whole subject: a covector field is a **stack of parallel contour lines**. The number α_p(V) answers one question: *how many contours does V cross?*",
        "A vector pointing along the contours reads **0** — it goes nowhere in the field's eyes. A vector pointing across them reads a big number. Direction matters: that's why the machine is linear and the reading is signed.",
      ]},
      {kind:"visual", visual:"contours", claim:"Count the crossings: V crosses ~3 contours, so α(V) ≈ 3. Along the lines, α = 0."},
      {kind:"math", tex:"\\alpha_p(\\vec V) = \\#\\,\\text{contours crossed (signed)}", note:"The contour picture is not a metaphor — it's the definition of a 1-form."},
      {kind:"example", title:"Reading the field",
        setup:"A contour stack spaced 1 unit apart, with contours numbered upward.",
        steps:[
          {text:"Vector V = (2, 3) starting at p crosses 3 contour lines.", why:"3 crossings → α_p(V) = 3."},
          {text:"Vector W = (4, 0) — parallel to the contours — crosses 0.", why:"Parallel to the stack reads zero. The machine is blind to motion along its lines."},
          {text:"Vector −V crosses the same 3 lines, but downward: **α(−V) = −3**.", why:"Signed reading: crossing backward counts negative — linearity at work."},
        ]},
      {kind:"talk", prompt:"Why does a vector along the contours read zero? What does that mean physically?", expert:"The field measures change *across* its lines. Motion along a contour changes nothing in the field's eyes — like walking along a hill's contour line: altitude stays constant."},
    ],
    verify:{stem:"A covector field assigns…", options:[
      {label:"A covector to every point"},
      {label:"A vector to every point"},
      {label:"A number to the whole space"},
    ], answer:0, explain:"Field = machine at every point.", strand:"vectorcalc"},
    quiz:[
      {stem:"A vector points exactly along the contour lines of a 1-form. α(V) = ?", options:[
        {label:"0", desc:"no contours crossed"},
        {label:"1", desc:"one per line? no — zero crossings"},
        {label:"Depends on the vector's length", desc:"length matters only through crossings"},
      ], answer:0, explain:"Along the lines = zero crossings = zero reading."},
      {stem:"What does the *sign* of α(V) mean?", options:[
        {label:"Which way the vector crosses the stack", desc:"with the numbering or against it"},
        {label:"How strong the field is", desc:"strength is the spacing, not the sign"},
        {label:"Nothing — signs are arbitrary", desc:"signs carry real meaning"},
      ], answer:0, explain:"Crossing with the numbering reads positive; against it, negative."},
    ],
  },

  /* ── 4 · integration ──────────────────────────────────────── */
  {
    id:"integrate", title:"Integration: what a 1-dimensional thing eats",
    short:"Curves eat 1-forms",
    claim:"Integrating a 1-form along a curve means feeding the curve's little steps to the field, and adding up the readings.",
    needs:["vectorcalc"],
    prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Here is the sentence that unlocks the subject: **all integration over a one-dimensional thing is the integration of a one-form.**",
        "Why? Chop the curve C into tiny steps. Each step is a little vector d**r**. The field at that point is a machine: feed it the step, get a number. Add all the numbers up. That's **∫C α**.",
        "Sound familiar? It's the line integral — the *work* integral from physics — wearing new clothes. The machine α_p replaces the dot product F·; the sum of readings replaces the sum of F·dr.",
      ]},
      {kind:"visual", visual:"contours", opts:{}, claim:"Integrating along C = counting how many contours the whole path crosses, weighted and summed."},
      {kind:"math", tex:"\\int_C \\alpha = \\sum_{\\text{steps}} \\alpha_p(d\\vec r) \\;\\xrightarrow{\\text{limit}}\\; \\int_C \\alpha", note:"The limit is calculus; the picture is a running count."},
      {kind:"example", title:"Work as contour counting",
        setup:"α = 2 dx + 1 dy, and C runs from (0,0) to (1,1) in 2 straight steps.",
        steps:[
          {text:"Step 1: d**r** = (0.5, 0). Reading: 2·0.5 + 1·0 = **1**.", why:"The dx slot reads the x-part of the step."},
          {text:"Step 2: d**r** = (0.5, 0). Reading: **1** again.", why:"Same field, same step shape."},
          {text:"**∫C α = 1 + 1 = 2.** Two contours' worth of accumulated reading.", why:"Integration = accumulation of machine readings along the path."},
        ]},
      {kind:"practice", make:()=>{
          const a=ri(1,3), b=ri(1,3), n=ri(2,4);
          const ans=(a+b)*n;
          return {text:`α = ${a} dx + ${b} dy. A path climbs in ${n} equal straight steps, each step = (1, 1). What is ∫ along the path?`, answer:String(ans), solution:`each step reads ${a}·1+${b}·1 = ${a+b}; ${n} steps → ${ans}`};
        },
        check:(v,p)=>Math.abs(parseFloat(v)-parseFloat(p.answer))<0.01, placeholder:"a number",
        hint:"Each step reads a·1 + b·1. Multiply by the number of steps.", hintOnWrong:"Reading per step is a+b; multiply by the step count."},
      {kind:"talk", prompt:"Why is the line integral “a running count of contour crossings”? Where does the counting happen?", expert:"Each infinitesimal step crosses a few contours; the field assigns each crossing a signed weight; the integral adds them. The path is the story, the field is the meter."},
    ],
    verify:{stem:"∫C α accumulates…", options:[
      {label:"The field's reading of each little step, summed"},
      {label:"The length of the curve"},
      {label:"The field's values at the endpoints"},
    ], answer:0, explain:"Accumulation of machine readings along the path.", strand:"vectorcalc"},
    quiz:[
      {stem:"C is a closed loop, α is a 1-form. Which statement is *generally* true?", options:[
        {label:"∫C α can be nonzero — the loop may wind across contours and return", desc:"it's a count of crossings with sign"},
        {label:"∫C α is always zero", desc:"only for exact forms — not generally"},
        {label:"∫C α equals the area inside C", desc:"that's a 2-form's job"},
      ], answer:0, explain:"A loop can cross contours and come back — net signed count need not vanish."},
      {stem:"“All integration over a 1-D thing is integration of a 1-form.” The 1-form plays the role of…", options:[
        {label:"The thing being accumulated — the meter", desc:"it reads each step"},
        {label:"The curve itself", desc:"the curve is the domain"},
        {label:"The result", desc:"the result is a number"},
      ], answer:0, explain:"The form is the integrand — the meter doing the measuring."},
    ],
  },

  /* ── 5 · wedge ────────────────────────────────────────────── */
  {
    id:"wedge", title:"The wedge: machines that eat two vectors",
    short:"Area machines",
    claim:"α ∧ β is a machine that eats two vectors and returns the signed area of the parallelogram they span.",
    needs:[],
    prereqs:["covectors"],
    prereqLesson:{
      title:"Bilinear machines, in one breath",
      claim:"A 2-input machine that is linear in each input separately is bilinear — the wedge is one.",
      sections:[
        {kind:"prose", paras:[
          "A machine with **two slots** is bilinear if it's linear in each slot separately: hold the second input fixed, and the first slot behaves like a covector — and vice versa.",
          "The wedge α ∧ β is built from two covectors: it feeds V to α, W to β, and *subtracts the swapped version*. Watch what that buys us.",
        ]},
        {kind:"math", tex:"(\\alpha\\wedge\\beta)(V,W) = \\alpha(V)\\beta(W) - \\alpha(W)\\beta(V)", note:"Two readings, one swapped, subtracted."},
      ],
      quiz:[
        {stem:"α∧β(V, W) = α(V)β(W) − α(W)β(V). What is α∧β(W, V)?", options:[
          {label:"−α∧β(V, W)", desc:"the swap flips the sign"},
          {label:"α∧β(V, W)", desc:"same? try substituting"},
          {label:"0 always", desc:"only when V=W"},
        ], answer:0, explain:"Swap the inputs: α(W)β(V) − α(V)β(W) = −(α(V)β(W) − α(W)β(V))."},
      ],
    },
    sections:[
      {kind:"prose", paras:[
        "Two vectors span a parallelogram. Its **signed area** is the natural 2-dimensional measurement — and it's a machine: feed it (V, W), get the area, with a sign that flips when you swap them.",
        "The wedge builds exactly this machine from two covectors: **α ∧ β**. It feeds V to α, W to β — then subtracts the swapped feeding. That subtraction is the oldest trick in the book: it's what makes the result *antisymmetric*.",
        "So: **w ∧ v = −v ∧ w**. Swapping inputs flips the sign. A parallelogram flipped over has 'negative area' — orientation, not size, carries the sign.",
      ]},
      {kind:"visual", visual:"wedge", claim:"α∧β(V,W) = signed area of the parallelogram. Swap → sign flips. That's antisymmetry."},
      {kind:"math", tex:"(\\alpha\\wedge\\beta)(V,W) = \\alpha(V)\\beta(W) - \\alpha(W)\\beta(V)", note:"The minus sign is not decoration — it *is* the antisymmetry."},
      {kind:"example", title:"Computing a wedge",
        setup:"α = dx, β = dy, V = (2, 0), W = (0, 3).",
        steps:[
          {text:"α(V) = 2, β(W) = 3 → first term 2·3 = **6**.", why:"dx reads the x-component; dy reads the y-component."},
          {text:"α(W) = 0, β(V) = 0 → second term **0**.", why:"W has no x-part; V has no y-part."},
          {text:"**dx∧dy(V, W) = 6** — the area of the 2×3 rectangle.", why:"The standard area form: it just works."},
        ]},
      {kind:"practice", make:()=>{
          const v1=ri(1,3), v2=ri(1,3), w1=ri(1,3), w2=ri(1,3);
          const det=v1*w2 - v2*w1;
          return {text:`dx∧dy(V, W) with V=(${v1}, ${v2}), W=(${w1}, ${w2}). Compute it.`, answer:String(det), solution:`${v1}·${w2} − ${v2}·${w1} = ${det}`};
        },
        check:(v,p)=>Math.abs(parseFloat(v)-parseFloat(p.answer))<0.01, placeholder:"signed area",
        hint:"It's the 2×2 determinant: v¹w² − v²w¹.", hintOnWrong:"Cross-multiply and subtract: v¹w² − v²w¹."},
      {kind:"talk", prompt:"Why does the wedge subtract the swapped term? What would break without it?", expert:"Without the subtraction the machine wouldn't be antisymmetric — swapping inputs wouldn't flip the sign — and then it wouldn't measure *oriented* area, and surfaces couldn't eat it coherently."},
    ],
    verify:{stem:"The wedge α∧β is…", options:[
      {label:"A bilinear, antisymmetric 2-slot machine"},
      {label:"A covector"},
      {label:"A vector"},
    ], answer:0, explain:"Two slots, linear in each, sign-flipping on swap.", strand:"vectors"},
    quiz:[
      {stem:"v ∧ w = ?", options:[
        {label:"−w ∧ v", desc:"antisymmetry"},
        {label:"w ∧ v", desc:"that's symmetric — wrong"},
        {label:"0", desc:"only when v, w are parallel"},
      ], answer:0, explain:"Swapping inputs flips the sign — the defining wedge identity."},
      {stem:"V = W. Then α∧β(V, V) = ?", options:[
        {label:"0", desc:"the parallelogram degenerates"},
        {label:"α(V)β(V)", desc:"the subtraction kills the doubled term"},
        {label:"2·α(V)β(V)", desc:"no — the swap term equals the first"},
      ], answer:0, explain:"Both terms equal α(V)β(V); the difference is zero — zero area, zero reading."},
    ],
  },

  /* ── 6 · 2-forms ──────────────────────────────────────────── */
  {
    id:"twoforms", title:"2-forms: what surfaces eat",
    short:"Surfaces eat 2-forms",
    claim:"A 2-form is a field of area-machines — and integrating it over a surface means feeding the surface's little patches and summing the signed areas.",
    needs:["vectorcalc"],
    prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "One area-machine is nice; a machine **at every point** is a 2-form. A surface, chopped into tiny patches, feeds each patch to the local machine — two little edge-vectors in, signed area out — and integration sums the readings.",
        "This is the symmetry the whole subject runs on: **a k-dimensional thing eats a k-form.** Curves (1-D) eat 1-forms. Surfaces (2-D) eat 2-forms. Volumes eat 3-forms. The dimension of the thing and the rank of the form always match.",
        "The 2-form is what *flux* secretly was all along: the meter that a surface reads. The divergence theorem and Stokes' theorem are both statements about these meters — the next step will weld them together.",
      ]},
      {kind:"visual", visual:"exterior", opts:{}, claim:"A 2-form field reads as swirl density: feed it a patch, get signed area — that's flux."},
      {kind:"math", tex:"\\iint_S \\omega = \\sum_{\\text{patches}} \\omega_p(d\\vec u, d\\vec v)", note:"Same architecture as before: chop, feed, sum, limit."},
      {kind:"example", title:"Flux as wedge-reading",
        setup:"ω = 2 dx∧dy, and a surface patch with edge vectors U = (1, 0), V = (0, 4).",
        steps:[
          {text:"ω(U, V) = 2·dx∧dy(U, V) = 2·(1·4 − 0·0) = **8**.", why:"The scalar 2 scales the area reading."},
          {text:"Flip the patch orientation: ω(V, U) = **−8**.", why:"Orientation of the patch is part of the reading."},
          {text:"Sum over all patches → the surface integral.", why:"Accumulation, as always."},
        ]},
      {kind:"talk", prompt:"“A k-dimensional thing eats a k-form.” Why does the dimension have to match?", expert:"The machine has k slots because the thing has k independent directions. A curve has one direction → one slot. A surface has two → two slots. Mismatch means the machine can't chew the input."},
    ],
    verify:{stem:"A 2-form integrates over…", options:[
      {label:"A surface — a 2-dimensional thing"},
      {label:"A curve"},
      {label:"A volume"},
    ], answer:0, explain:"Dimension matches rank.", strand:"vectorcalc"},
    quiz:[
      {stem:"What does a 2-form assign to each point?", options:[
        {label:"A bilinear, antisymmetric area-machine"},
        {label:"A covector"},
        {label:"A vector field"},
      ], answer:0, explain:"A field of wedge-machines."},
      {stem:"A 3-form is eaten by…", options:[
        {label:"A volume", desc:"3-D things eat 3-forms"},
        {label:"A surface", desc:"that eats 2-forms"},
        {label:"A curve", desc:"that eats 1-forms"},
      ], answer:0, explain:"The pattern: rank matches dimension."},
    ],
  },

  /* ── 7 · exterior derivative ──────────────────────────────── */
  {
    id:"exterior", title:"d: the derivative that makes Stokes true",
    short:"Boundary ↔ interior",
    claim:"The exterior derivative d turns k-forms into (k+1)-forms, and it exists so that the boundary's story equals the interior's story: ∫∂M ω = ∫M dω.",
    needs:["calculus","vectorcalc"],
    prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Every theorem you loved in vector calculus — Green's, Stokes', Gauss's — is one sentence wearing different costumes. That sentence is **generalized Stokes**:",
        "**∫∂M ω = ∫M dω.** The integral of a form over the *boundary* of a region equals the integral of its *derivative* over the region itself.",
        "So d must be the machine that turns the boundary's meter into the interior's meter. It raises the rank: a 1-form (contour stack) becomes a 2-form (swirl density); a 2-form becomes a 3-form (source density). The derivative is the *boundary-to-interior* operator — it converts the story of the edge into the story of the bulk.",
      ]},
      {kind:"visual", visual:"exterior", claim:"d turns 'how many contours' (1-form) into 'how much swirl' (2-form) — the boundary's meter becomes the interior's."},
      {kind:"math", tex:"\\int_{\\partial M}\\omega = \\int_M d\\omega \\qquad\\text{(generalized Stokes)}", note:"The fundamental theorem of calculus is the 1-dimensional case: ∫ₐᵇ f′ = f(b) − f(a)."},
      {kind:"example", title:"The FTC as generalized Stokes",
        setup:"M = the interval [a, b]; ∂M = the two endpoints.",
        steps:[
          {text:"ω = f, a 0-form. Its boundary integral is **f(b) − f(a)**.", why:"The boundary of a 1-D interval is its two ends, with opposite orientation."},
          {text:"dω = f′ dx, a 1-form. Its integral over M is **∫ₐᵇ f′ dx**.", why:"The derivative is the 1-form version of f."},
          {text:"Generalized Stokes says they're equal — **the fundamental theorem of calculus**.", why:"One theorem, dressed down to 1 dimension."},
        ]},
      {kind:"talk", prompt:"Why is d called the “boundary-to-interior” operator? Connect it to the FTC.", expert:"d converts what the boundary measures into what the interior measures: the endpoints' difference f(b)−f(a) becomes the accumulated derivative ∫f′. Generalized Stokes is that conversion at every dimension."},
    ],
    verify:{stem:"Generalized Stokes relates…", options:[
      {label:"∫∂M ω to ∫M dω"},
      {label:"∫M ω to ∫M dω"},
      {label:"Two integrals over the same boundary"},
    ], answer:0, explain:"Boundary integral = interior derivative integral.", strand:"vectorcalc"},
    quiz:[
      {stem:"What rank is dω if ω is a 2-form?", options:[
        {label:"A 3-form", desc:"d raises rank by one"},
        {label:"A 1-form", desc:"that would lower it"},
        {label:"Still a 2-form", desc:"d always raises"},
      ], answer:0, explain:"d: k-form → (k+1)-form."},
      {stem:"The fundamental theorem of calculus is generalized Stokes with…", options:[
        {label:"M a 1-dimensional interval", desc:"boundary = endpoints"},
        {label:"M a 2-dimensional surface", desc:"that's the classical Stokes"},
        {label:"M a volume", desc:"that's Gauss/divergence"},
      ], answer:0, explain:"The 1-D case: ∫ₐᵇ f′ = f(b) − f(a)."},
      {stem:"Why does the generalized Stokes statement deserve the name “one theorem”?", options:[
        {label:"Every classical integral theorem is a special case", desc:"same sentence, different dimensions"},
        {label:"It has only one term", desc:"two terms, but one idea"},
        {label:"It only works in one dimension", desc:"it works in all"},
      ], answer:0, explain:"Green, Stokes, Gauss, FTC — all are ∫∂M ω = ∫M dω in disguise."},
    ],
  },
  ],
};
