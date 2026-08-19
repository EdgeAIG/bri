/* ALVAR · calculus — The Derivative */
const ri=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const fr=(a,b)=>Math.round((a+Math.random()*(b-a))*100)/100;

export const path = {
  id:"calculus-derivative", title:"Calculus: The Derivative", subject:"calculus", icon:"ƒ′",
  tagline:"The rate machine. Slope, limits, the derivative, and the rules — each locked before the next.",
  goal:"Understand and compute derivatives: definition, power/product/chain rules, and what they mean.",
  level:"Foundations", time:"4–5 hours",
  skills:["Slope","Limits","Derivative","Rules","Applications"],
  status:"ready", credit:"Hand-taught for ALVAR · practice generated fresh every attempt",

  probe:{ strands:[
    {id:"slope", label:"slope", afterKnown:"Rise over run is in your pocket.", afterWrong:"We'll start by owning what steepness means.",
      questions:[
        {stem:"The slope of a line measures…", options:[
          {label:"How much y changes per unit of x", desc:"rise per run"},
          {label:"How long the line is", desc:"length is different"},
          {label:"Where the line crosses the y-axis", desc:"that's the intercept"},
        ], answer:0, explain:"Slope = Δy/Δx: the rate at which y responds to x."},
      ]},
    {id:"limits", label:"limits", afterKnown:"Limits as 'approaching' — exactly the tool we need.", afterWrong:"We'll build the approach picture before it's needed.",
      questions:[
        {stem:"“The limit of f(x) as x approaches 2” means…", options:[
          {label:"The value f tends toward as x gets closer to 2", desc:"the destination, not the arrival"},
          {label:"f(2) exactly", desc:"the limit can differ from the value"},
          {label:"The average of f near 2", desc:"it's about tending, not averaging"},
        ], answer:0, explain:"A limit is a tendency: what the outputs approach as the inputs close in."},
      ]},
    {id:"rate", label:"rates", afterKnown:"Rates as 'per unit' — good ground.", afterWrong:"Rates will be rebuilt as slopes first.",
      questions:[
        {stem:"A car's speedometer reads 60 km/h. That's…", options:[
          {label:"An instantaneous rate of position change", desc:"right now, per hour"},
          {label:"The distance traveled in the last hour", desc:"that's an average over the hour"},
          {label:"The car's acceleration", desc:"acceleration is rate of speed change"},
        ], answer:0, explain:"Instantaneous rate: how fast position changes at this instant, in distance-per-time units."},
      ]},
  ]},

  nodes:[
  {
    id:"slope", title:"Steepness: the rate of a line", short:"Rise over run",
    claim:"A line's slope is its rate: how much y changes per unit of x — constant everywhere on the line.",
    needs:["slope"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Start with the machine you already half-know: **slope**. Between two points, slope = **rise / run** = Δy/Δx. One step right, the line rises slope-units. That's a *rate*: y responds to x at a fixed pace.",
        "The magic of straight lines: the rate is **the same everywhere**. Between any two points on the line, rise/run gives the same number. A line is the shape with a constant rate — and that's why slope is one number, not a function.",
        "The derivative will ask the harder question: what's the rate when the shape *bends*? The answer will be: the slope of the line that just grazes the curve — the tangent. Hold that image; it's the whole course.",
      ]},
      {kind:"visual", visual:"slope", claim:"slope = rise/run — the same ratio between any two points on a line."},
      {kind:"example", title:"Computing slope",
        setup:"Points (1, 2) and (4, 8).",
        steps:[
          {text:"**rise = 8 − 2 = 6**; **run = 4 − 1 = 3**.", why:"Differences of y and x, in the same order."},
          {text:"**slope = 6/3 = 2.**", why:"Two units up per one unit right."},
          {text:"Check with another pair, say (0, 0) to (4, 8): 8/4 = **2** — same rate.", why:"Constant rate is what makes it a line."},
        ]},
      {kind:"practice", make:()=>{ const m=ri(1,4), x1=ri(0,3), x2=ri(5,9), y1=m*x1+ri(0,3), y2=m*x2+ri(0,3); return {text:`Slope between (${x1}, ${y1}) and (${x2}, ${y2})?`, answer:String(m), solution:`(${y2}−${y1})/(${x2}−${x1}) = ${m}`}; },
        check:(v,p)=>Math.abs(parseFloat(v)-parseFloat(p.answer))<0.01, placeholder:"slope",
        hint:"rise over run: (y₂−y₁)/(x₂−x₁).", hintOnWrong:"Subtract y's, subtract x's, divide."},
      {kind:"talk", prompt:"What does “a line has constant rate” mean physically — say, for a phone bill that charges a flat rate per GB?", expert:"Every extra GB costs the same amount: the graph is a line, and its slope is the per-GB price. The rate is the same no matter which two points you measure between."},
    ],
    verify:{stem:"Slope measures…", options:[{label:"y-change per unit x"},{label:"Line length"},{label:"Height of the line"}], answer:0, explain:"Rate of y with respect to x.", strand:"slope"},
    quiz:[
      {stem:"Between (0, 0) and (5, 15), slope = …", options:[{label:"3"},{label:"15"},{label:"1/3"}], answer:0, explain:"15/5 = 3."},
      {stem:"A line with negative slope…", options:[
        {label:"Falls as x grows", desc:"y decreases per unit x"},
        {label:"Rises as x grows", desc:"that's positive slope"},
        {label:"Is vertical", desc:"vertical lines have undefined slope"},
      ], answer:0, explain:"Negative rate: y responds downward."},
    ],
  },
  {
    id:"secant", title:"From secant to tangent: the approach", short:"The approach",
    claim:"As a second point slides toward the first, the line through them — the secant — settles onto one fixed line: the tangent, whose slope is the instantaneous rate.",
    needs:["limits","slope"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "A curve bends, so its rate changes — but at any single point we can still ask: *if I froze time here, how fast is y changing per unit x?* That's the **instantaneous rate**.",
        "The trick: pick a nearby point, draw the line through both (a **secant**), compute its slope — then slide the nearby point closer. The secant slopes are numbers; as the point closes in, they approach a single number. That's the limit.",
        "The limiting line is the **tangent** — it just grazes the curve at the point. Its slope *is* the instantaneous rate. The whole of differential calculus is this slide, made precise and then made fast.",
      ]},
      {kind:"visual", visual:"limit", claim:"Secants closing in: their slopes approach the tangent's slope — the instantaneous rate."},
      {kind:"math", tex:"\\text{instantaneous rate} = \\lim_{x_2 \\to x_1} \\frac{f(x_2)-f(x_1)}{x_2-x_1}", note:"A limit of secant slopes — the definition of the derivative, before we name it."},
      {kind:"example", title:"Sliding numerically",
        setup:"f(x) = x² at x = 1. (f(1) = 1)",
        steps:[
          {text:"Second point x = 2: secant slope = (4−1)/(2−1) = **3**.", why:"Rough — the point is far."},
          {text:"x = 1.5: (2.25−1)/(0.5) = **2.5**.", why:"Closer."},
          {text:"x = 1.1: (1.21−1)/0.1 = **2.1**; x = 1.01: **2.01**.", why:"The slopes are clearly approaching 2."},
          {text:"So the instantaneous rate at x = 1 is **2**.", why:"The limit of the secant slopes — the tangent's slope."},
        ]},
      {kind:"practice", make:()=>{ const x0=ri(1,3), h=1; const f=x=>x*x; const s=(f(x0+h)-f(x0))/h; return {text:`f(x)=x² at x=${x0}, second point x=${x0}+1: secant slope? (The true rate is 2·${x0} — see how close the rough one is.)`, answer:String(s), solution:`((${x0+1})²−${x0}²)/1 = ${s}`}; },
        check:(v,p)=>Math.abs(parseFloat(v)-parseFloat(p.answer))<0.01, placeholder:"slope",
        hint:"(f(x₂)−f(x₁))/(x₂−x₁) with x₂ = x₁+1.", hintOnWrong:"Square both x-values, subtract, divide by the run."},
      {kind:"talk", prompt:"Why does the secant-slope sequence deserve to be called the rate *at the point*?", expert:"Because the limit is a single number the approximations converge to — no matter how we close in. The tangent's slope is the rate the curve itself has at that instant, the way a speedometer reads a rate at an instant."},
    ],
    verify:{stem:"The tangent's slope is…", options:[{label:"The limit of secant slopes"},{label:"The average slope over an interval"},{label:"The curve's height"}], answer:0, explain:"The limiting secant.", strand:"limits"},
    quiz:[
      {stem:"f(x) = x² at x = 2. The secant slopes (x₂ = 3, then 2.5, then 2.1) approach…", options:[
        {label:"4", desc:"2·2"},
        {label:"2", desc:"that's at x=1"},
        {label:"9", desc:"that's f(3)"},
      ], answer:0, explain:"Slopes: 5, 4.5, 4.1 → approaching 4 = 2x."},
      {stem:"The limit of f(x) as x→a is…", options:[
        {label:"The value f approaches", desc:"tendency, not necessarily f(a)"},
        {label:"Always f(a)", desc:"only when f is continuous"},
        {label:"Undefined for all functions", desc:"limits are well-defined"},
      ], answer:0, explain:"Tendency toward, not arrival at."},
    ],
  },
  {
    id:"derivative", title:"The derivative: rate as a function", short:"f′ is born",
    claim:"The derivative f′(x) is a new function: at each x, its value is the instantaneous rate of f there — the tangent slope at that point.",
    needs:["limits","rate"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Now promote the idea from *a number at one point* to *a function everywhere*. The **derivative** f′(x) answers, at every x: what is the tangent slope here? One slide of the secant, per point, packaged as a function.",
        "Notation: f′ (read “f prime”), or df/dx — Leibniz's notation, which reads like a rate: *the change in f per change in x*. Both notations name the same function.",
        "The payoff is a shift in point of view: instead of asking “how steep at this one spot?”, you hold the whole rate-picture in your hand — where f climbs, where it falls, where it's flat. The derivative is the curve's *mood chart*.",
      ]},
      {kind:"visual", visual:"limit", opts:{}, claim:"f′(x) = the tangent slope at x — one number per point, assembled into a new function."},
      {kind:"math", tex:"f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}", note:"The definition: secant slope with the second point h away, h → 0."},
      {kind:"example", title:"The derivative of x² from the definition",
        setup:"f(x) = x². Compute f′(x) by the limit.",
        steps:[
          {text:"f(x+h) = **(x+h)² = x² + 2xh + h²**; subtract f(x): **2xh + h²**.", why:"Expand, cancel the x²."},
          {text:"Divide by h: **(2xh + h²)/h = 2x + h**.", why:"The secant slope formula."},
          {text:"Let h → 0: **f′(x) = 2x**.", why:"The h-term vanishes; the rate function is 2x."},
        ]},
      {kind:"practice", make:()=>{ const a=ri(2,4); return {text:`Using the definition on f(x) = ${a}x², you get f′(x) = ?`, answer:`${2*a}x`, solution:`(${a}(x+h)²−${a}x²)/h = ${2*a}x + ${a}h → ${2*a}x`}; },
        check:(v,p)=>v.replace(/\s/g,"").toLowerCase()===p.answer.replace(/\s/g,"").toLowerCase(), placeholder:"like 6x",
        hint:"Expand, cancel, divide by h, then let h→0.", hintOnWrong:"The h-term is what dies in the limit; the surviving term is 2ax."},
      {kind:"talk", prompt:"In your own words: how is f′ a *function*, when the tangent was a *line*?", expert:"At each x there is one tangent line, and one slope. Collect all those slopes — one number per x — and you have a new function. f′ is the rate-picture of f."},
    ],
    verify:{stem:"f′(x) is…", options:[{label:"The tangent slope at x, as a function of x"},{label:"The height of f at x"},{label:"The area under f"}], answer:0, explain:"Rate function.", strand:"rate"},
    quiz:[
      {stem:"Where f is flat (horizontal tangent), f′ is…", options:[{label:"0"},{label:"Large"},{label:"Undefined"}], answer:0, explain:"Zero slope → zero rate."},
      {stem:"f′ is negative on an interval. The graph of f there…", options:[
        {label:"Falls as x grows", desc:"negative rate"},
        {label:"Rises as x grows", desc:"positive rate"},
        {label:"Is flat", desc:"zero rate"},
      ], answer:0, explain:"Negative derivative = decreasing function."},
    ],
  },
  {
    id:"power", title:"The power rule", short:"n·xⁿ⁻¹",
    claim:"For any power f(x) = xⁿ, the derivative is f′(x) = n·xⁿ⁻¹ — the exponent comes down, the exponent drops by one.",
    needs:["rate"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "The definition works but is slow. The **power rule** is the first shortcut: **d/dx xⁿ = n·xⁿ⁻¹**. The exponent comes down to the front; the exponent drops by one.",
        "Why does it work? The definition's expansion of (x+h)ⁿ always produces exactly one surviving term: n·xⁿ⁻¹ — everything else carries an h and dies in the limit. The rule is the definition, laundered.",
        "It also plays nicely with the linearity of the derivative: constants pull out, sums split. **d/dx (3x² + 5x + 7) = 6x + 5.** Each term, its own rule, added up.",
      ]},
      {kind:"math", tex:"\\frac{d}{dx}x^n = n\\,x^{n-1} \\qquad \\frac{d}{dx}\\big(af(x)+bg(x)\\big) = af'(x)+bg'(x)", note:"Power rule + linearity = the workhorse."},
      {kind:"example", title:"Differentiating a polynomial",
        setup:"f(x) = 4x³ − 2x² + 7x − 1",
        steps:[
          {text:"4x³ → 4·3x² = **12x²**.", why:"Power rule, constant pulled out."},
          {text:"−2x² → **−4x**; 7x → **7**; −1 → **0**.", why:"x¹ → 1·x⁰ = 1; constants have zero rate."},
          {text:"**f′(x) = 12x² − 4x + 7.**", why:"Linearity: term by term."},
        ]},
      {kind:"practice", make:()=>{
          const a=ri(2,5), n=ri(2,4), b=ri(2,5), m=ri(1,3);
          const exp1 = n-1===2?"²":n-1===3?"³":"";
          const t2 = m===1 ? `${b*m}` : `${b*m}x${m===2?"":"²"}`;
          return {text:`f(x) = ${a}x${n===2?"²":n===3?"³":"⁴"} + ${b}x${m===1?"":m===2?"²":"³"}. f′(x) = ?`, answer:`${a*n}x${exp1} + ${t2}`, solution:`power rule per term: ${a}·${n}x${exp1} + ${t2}`};
        },
        check:(v,p)=>{ const norm=s=>s.replace(/\s/g,"").toLowerCase().replace(/[²^]2/g,"2"); return norm(v)===norm(p.answer); },
        placeholder:"like 6x + 4",
        hint:"Each term: exponent down front, exponent minus one.", hintOnWrong:"For axⁿ: a·n, then x to the (n−1)."},
      {kind:"talk", prompt:"Why does every term except one die in the (x+h)ⁿ expansion? Point at the surviving term.", expert:"Expanding (x+h)ⁿ, every term except the first has at least one h — after subtracting xⁿ and dividing by h, only n·xⁿ⁻¹ survives the h→0 limit."},
    ],
    verify:{stem:"d/dx x⁵ = …", options:[{label:"5x⁴"},{label:"4x⁵"},{label:"x⁴"}], answer:0, explain:"Exponent down, minus one.", strand:"rate"},
    quiz:[
      {stem:"d/dx (3x² + 7) = …", options:[{label:"6x"},{label:"3x"},{label:"6x + 7"}], answer:0, explain:"3·2x + 0."},
      {stem:"d/dx (x² · x³) — without product rule yet — rewrite as x⁵, so it's…", options:[{label:"5x⁴"},{label:"6x⁴"},{label:"2x·3x²"}], answer:0, explain:"Same base: add exponents, then power rule."},
    ],
  },
  {
    id:"chain", title:"The chain rule: nested rates", short:"Outside × inside",
    claim:"For nested functions, the rate multiplies: d/dx f(g(x)) = f′(g(x)) · g′(x) — outside rate, then inside rate.",
    needs:["rate"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Machines inside machines: **(3x + 1)²** is square(3x + 1). If x moves, how fast does the output move? Two rates multiply: how fast the *outside* responds to its input, times how fast the *inside* input changes with x.",
        "That's the **chain rule**: **d/dx f(g(x)) = f′(g(x)) · g′(x)**. Differentiate the outside at the inside, then multiply by the derivative of the inside.",
        "Think gears: a small gear (inside) turns a big gear (outside). The output speed is the product of the gear ratios. Rates compose by multiplication — that's the whole rule.",
      ]},
      {kind:"math", tex:"\\frac{d}{dx}f\\big(g(x)\\big) = f'\\big(g(x)\\big)\\cdot g'(x)", note:"Outside rate (evaluated at the inside) × inside rate."},
      {kind:"example", title:"Chain rule on (3x + 1)²",
        setup:"f(x) = (3x + 1)²",
        steps:[
          {text:"Outside: square — derivative **2·(inside)**. At inside = 3x+1: **2(3x+1)**.", why:"Power rule on the outer shape."},
          {text:"Inside: g(x) = 3x + 1 — derivative **3**.", why:"The inner rate."},
          {text:"Multiply: **f′(x) = 2(3x+1)·3 = 6(3x+1)**.", why:"Rates compose by multiplication."},
        ]},
      {kind:"practice", make:()=>{ const a=ri(2,4), b=ri(1,4), n=ri(2,3); const coef=a*n; return {text:`f(x) = (${a}x + ${b})${n===2?"²":"³"}. f′(x) = ?`, answer:`${coef}(${a}x + ${b})${n-1===2?"²":""}`, solution:`${n}(${a}x+${b})${n-1}·${a}`}; },
        check:(v,p)=>{ const norm=s=>s.replace(/\s/g,"").toLowerCase(); return norm(v)===norm(p.answer)||norm(v)===norm(p.answer.replace("(","(").replace(")",")")); },
        placeholder:"like 6(3x+1)",
        hint:"Outside derivative, then multiply by the inside derivative.", hintOnWrong:"n(ax+b)ⁿ⁻¹ · a — the a is the inside rate."},
      {kind:"talk", prompt:"Why do nested rates *multiply*? Use the gear picture.", expert:"If the inside gear turns 3× per x-unit and the outside responds 2× per inside-turn, the output moves 3·2 = 6× per x-unit. Rates along a chain multiply."},
    ],
    verify:{stem:"d/dx (x²+1)³ = …", options:[{label:"3(x²+1)²·2x"},{label:"3(x²+1)²"},{label:"6x²"}], answer:0, explain:"Outside × inside rate.", strand:"rate"},
    quiz:[
      {stem:"In f(g(x)), the chain rule multiplies…", options:[
        {label:"Outside rate × inside rate", desc:"rates compose"},
        {label:"Outside rate + inside rate", desc:"addition is for sums, not nesting"},
        {label:"The two function values", desc:"values aren't rates"},
      ], answer:0, explain:"Nested rates multiply."},
      {stem:"d/dx (5x − 2)⁴ = …", options:[{label:"20(5x−2)³"},{label:"4(5x−2)³"},{label:"4(5x−2)³·5"}], answer:0, explain:"4(5x−2)³ · 5 = 20(5x−2)³."},
    ],
  },
  {
    id:"meaning", title:"What the derivative is for", short:"Rates, everywhere",
    claim:"The derivative is a universal rate-reader: position→velocity, cost→marginal cost, temperature→cooling — one idea, many costumes.",
    needs:["rate"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Collect the costumes: **velocity** is the derivative of position; **acceleration** is the derivative of velocity. **Marginal cost** is the derivative of cost — what one more unit costs. **Cooling rate** is the derivative of temperature. Every “per unit” quantity is a derivative.",
        "The sign tells the story: positive f′ — f is climbing; negative — falling; zero — flat (a peak, a trough, a pause). The derivative is the curve's mood chart, and it's *legible*.",
        "This is why calculus pays for itself: one mental machine — the tangent-slide — and you can read rates in any field that measures anything over anything.",
      ]},
      {kind:"visual", visual:"limit", opts:{}, claim:"Every 'per unit' quantity is a derivative: one machine, every field."},
      {kind:"example", title:"Reading a position graph",
        setup:"A ball's height h(t) = −5t² + 20t (meters, t seconds).",
        steps:[
          {text:"**h′(t) = −10t + 20** — the velocity.", why:"Power rule, term by term."},
          {text:"At t = 1: v = **10 m/s upward**; at t = 3: v = **−10 m/s downward**.", why:"The sign of the derivative is the direction."},
          {text:"At t = 2: v = 0 — the apex. h(2) = **20 m** is the peak.", why:"Zero derivative = flat = turning point."},
        ]},
      {kind:"talk", prompt:"Why is “zero derivative” the signal for a peak or trough? What's the logic?", expert:"To reach a peak the climb must stop being a climb: the rate goes from positive to negative, passing through zero. The derivative doesn't just locate the peak — it explains why it's there."},
    ],
    verify:{stem:"Velocity is…", options:[{label:"The derivative of position"},{label:"The integral of position"},{label:"Position squared"}], answer:0, explain:"Rate of position.", strand:"rate"},
    quiz:[
      {stem:"At a local maximum of f, f′ is…", options:[{label:"0 (or undefined)"},{label:"Positive"},{label:"Negative"}], answer:0, explain:"Flat at the top."},
      {stem:"Marginal cost = derivative of cost. If marginal cost is negative…", options:[
        {label:"Cost is falling as production grows", desc:"negative rate"},
        {label:"Production is unprofitable", desc:"that's total vs marginal"},
        {label:"Costs are negative", desc:"costs can't be negative"},
      ], answer:0, explain:"The rate of cost is negative — each extra unit lowers total cost."},
    ],
  },
  ],
};
