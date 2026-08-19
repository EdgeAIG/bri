/* ALVAR · algebra — Linear Equations & Systems */
const ri=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const sol=(a,b,x)=>`${a}·(${x}) + ${b} = ${a*x+b} ✓`;

export const path = {
  id:"algebra-linear", title:"Linear Equations & Systems", subject:"algebra", icon:"x",
  tagline:"From “what is an equation” to solving any linear system — and knowing why each move is legal.",
  goal:"Solve any linear equation or system fluently, with the algebra justified at every step.",
  level:"Foundations", time:"2–3 hours",
  skills:["Balancing","Isolating","Systems","Substitution","Elimination"],
  status:"ready", credit:"Hand-taught for ALVAR · practice is generated fresh every attempt",

  probe:{ strands:[
    {id:"equation", label:"equations", afterKnown:"Equality as a scale — excellent.", afterWrong:"We'll start by rebuilding what an equation claims.",
      questions:[
        {stem:"An equation like 2x + 3 = 7 claims…", options:[
          {label:"Two expressions have the same value", desc:"a scale in balance"},
          {label:"x must be big", desc:"no such claim"},
          {label:"2x+3 grows forever", desc:"that's about behavior, not equality"},
        ], answer:0, explain:"An equation is a claim of equality: left side and right side name the same number."},
        {stem:"x = 2 is a solution of 2x+3=7 because…", options:[
          {label:"2·2+3 = 7, so the claim is true", desc:"substitute and check"},
          {label:"2 is the only even option", desc:"checking, not guessing"},
          {label:"2+3=5 and 5≈7", desc:"no — check exactly"},
        ], answer:0, explain:"A solution is a value that makes the equation true when substituted."},
      ]},
    {id:"moves", label:"legal moves", afterKnown:"The balance moves are yours.", afterWrong:"We'll rebuild the one rule everything rests on.",
      questions:[
        {stem:"Which move keeps an equation true?", options:[
          {label:"Do the same thing to both sides", desc:"the scale stays level"},
          {label:"Move terms across and flip their sign — without touching both sides", desc:"that's a shortcut of the same rule, but the honest form is both sides"},
          {label:"Multiply one side by anything", desc:"only if both sides get it"},
        ], answer:0, explain:"Equality survives any operation applied to both sides alike."},
      ]},
    {id:"systems", label:"systems", afterKnown:"Systems as shared points — solid.", afterWrong:"We'll build the intersection picture first.",
      questions:[
        {stem:"A solution of a system of two linear equations is…", options:[
          {label:"A point on both lines at once", desc:"the intersection"},
          {label:"A point on either line", desc:"that solves one, not both"},
          {label:"Any point where the lines are parallel", desc:"parallel lines never meet"},
        ], answer:0, explain:"Solving a system = finding the point(s) satisfying every equation at once."},
      ]},
  ]},

  nodes:[
  {
    id:"equations", title:"What an equation is", short:"Equations are claims",
    claim:"An equation is a claim that two expressions are equal — and a solution is a value that makes the claim true.",
    needs:["equation"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Before solving, own the object. **2x + 3 = 7** is a *claim*: the expression on the left and the expression on the right name the same number. Not “sometimes” — the claim is either true or false for each value of x.",
        "Plug in x = 1: left = 5, right = 7 — claim false. Plug in x = 2: left = 7, right = 7 — claim true. A **solution** is exactly a value that makes the claim true.",
        "So solving isn't “finding x” like x were hiding. It's answering: *for which values is this claim true?* Everything else — the moves, the tricks — is machinery for answering that question.",
      ]},
      {kind:"visual", visual:"balance", opts:{left:"2x", right:"7", total:"2x + 3 = 7"}, claim:"Two pans, one beam: equality is a balance that must stay level."},
      {kind:"example", title:"Checking a solution",
        setup:"Is x = 3 a solution of 2x + 3 = 7?",
        steps:[
          {text:"Substitute: left = 2·3 + 3 = **9**.", why:"The left expression, evaluated."},
          {text:"Right = **7**.", why:"The claim's other side."},
          {text:"9 ≠ 7 — claim false. x = 3 is **not** a solution.", why:"Checking is substitution, not feeling."},
        ]},
      {kind:"practice", make:()=>{ const a=ri(2,4), b=ri(1,5), c=a*ri(1,4)+b, x=(c-b)/a, wrong=[ri(-3,6),ri(-3,6)].filter(w=>w!==x); return {text:`Is x = ${wrong[0]} a solution of ${a}x + ${b} = ${c}?`, answer:"no", solution:`left = ${a}·(${wrong[0]})+${b} = ${a*wrong[0]+b} ≠ ${c}`}; },
        check:(v,p)=>v.trim().toLowerCase()==="no", placeholder:"yes / no",
        hint:"Substitute the value into the left side and compare with the right.", hintOnWrong:"Evaluate the left side with x = that value. Equal → yes; unequal → no."},
      {kind:"talk", prompt:"What's the difference between “finding x” and “answering: for which values is the claim true?”", expert:"“Finding x” treats the equation as a container with x inside. The honest view: the equation is a claim, and the solution set is the answer to when it's true — the moves are just ways of reshaping the question without changing the answer."},
    ],
    verify:{stem:"An equation is…", options:[{label:"A claim that two expressions are equal"},{label:"A rule for growing numbers"},{label:"A guess about x"}], answer:0, explain:"Equality claim — true or false per value.", strand:"equation"},
    quiz:[
      {stem:"Which value is a solution of 3x − 2 = 10?", options:[
        {label:"4", desc:"3·4−2 = 10 ✓"},
        {label:"3", desc:"3·3−2 = 7"},
        {label:"6", desc:"3·6−2 = 16"},
      ], answer:0, explain:"Substitute: 3·4 − 2 = 12 − 2 = 10. Claim true."},
      {stem:"An equation with no solution means…", options:[
        {label:"No value makes the claim true", desc:"the claim is simply false"},
        {label:"x doesn't exist", desc:"x is a placeholder, not a thing"},
        {label:"We haven't tried hard enough", desc:"some claims are just false"},
      ], answer:0, explain:"The solution set can be empty — the claim is false everywhere."},
    ],
  },
  {
    id:"moves", title:"The one legal move", short:"Both sides, always",
    claim:"Equality survives any operation done to both sides alike — that single rule is the whole engine of algebra.",
    needs:["moves","equation"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Here is the entire rulebook of equation-solving, in one sentence: **do the same thing to both sides.**",
        "Why does it work? The equation is a scale in balance. Add 5 pounds to *one* pan — it tips. Add 5 to *both* pans — still level. Multiply both pans by 2 — still level. The balance is preserved exactly when both sides get the same treatment.",
        "Every move you'll ever learn — subtract 3, divide by 2, “move and flip” — is this rule in costume. And that's why algebra is *checkable*: every step is legal by one law.",
      ]},
      {kind:"visual", visual:"balance", opts:{left:"2x", right:"7", total:"2x + 3 = 7 — subtract 3 from both pans"}, claim:"Same treatment, both pans: the beam stays level, the claim stays true."},
      {kind:"example", title:"Solving with the one rule",
        setup:"2x + 3 = 7",
        steps:[
          {text:"Subtract 3 from both sides: **2x = 4**.", why:"Legal: both sides got the same treatment. The claim is still true for exactly the same x."},
          {text:"Divide both sides by 2: **x = 2**.", why:"Legal again — same treatment."},
          {text:"Check: 2·2+3 = 7 ✓. The solution is **x = 2**.", why:"Checking is substitution; the claim is true."},
        ]},
      {kind:"practice", make:()=>{ const a=ri(2,5), b=ri(1,9), x=ri(1,9), c=a*x+b; return {text:`Solve ${a}x + ${b} = ${c}.`, answer:String(x), solution:`${a}x = ${c}−${b} = ${c-b} → x = ${(c-b)/a}`}; },
        check:(v,p)=>Math.abs(parseFloat(v)-parseFloat(p.answer))<0.01, placeholder:"x = …",
        hint:"First undo the +b, then undo the ×a — both sides each time.", hintOnWrong:"Subtract b from both sides, then divide both sides by a."},
      {kind:"talk", prompt:"“Move and flip” is a shortcut for what? Why is it legal?", expert:"Moving a term across the equals sign and flipping its sign is the same as subtracting it from both sides — the shortcut hides the two-sided treatment, but the law underneath is identical."},
    ],
    verify:{stem:"The one legal move is…", options:[{label:"Do the same thing to both sides"},{label:"Move terms and flip signs"},{label:"Multiply by anything"}], answer:0, explain:"Same treatment, both sides.", strand:"moves"},
    quiz:[
      {stem:"From 3x − 5 = 10, the next legal step is…", options:[
        {label:"Add 5 to both sides: 3x = 15", desc:"same treatment"},
        {label:"Add 5 only to the right: 3x − 5 = 15", desc:"tips the scale"},
        {label:"Divide the left by 3", desc:"one-sided — illegal"},
      ], answer:0, explain:"Undo the −5 by adding 5 to both sides."},
      {stem:"Why is “multiply both sides by 2” legal?", options:[
        {label:"Equal numbers stay equal when doubled", desc:"same treatment, both pans"},
        {label:"It makes the numbers bigger", desc:"size is irrelevant"},
        {label:"It's only legal for positive numbers", desc:"no such restriction"},
      ], answer:0, explain:"If two numbers are equal, doubling both keeps them equal."},
    ],
  },
  {
    id:"isolate", title:"Isolating the variable", short:"Get x alone",
    claim:"Solving means reshaping the equation, one legal move at a time, until x stands alone — then reading the answer off.",
    needs:["moves"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "The target shape is **x = something**. Everything else is a means: apply legal moves until x is alone on one side, with nothing but numbers on the other.",
        "Order matters. Undo **addition/subtraction first** (they're the outermost layer), then **multiplication/division** (the inner layer). It's like undressing: jacket before shirt.",
        "When x appears on both sides, first collect: move all x-terms to one side and numbers to the other — each move legal, each move one step closer to the target shape.",
      ]},
      {kind:"example", title:"x on both sides",
        setup:"5x − 2 = 3x + 8",
        steps:[
          {text:"Subtract 3x from both sides: **2x − 2 = 8**.", why:"Collect x-terms on the left — legal move."},
          {text:"Add 2 to both sides: **2x = 10**.", why:"Numbers to the right."},
          {text:"Divide both sides by 2: **x = 5**. Check: 5·5−2 = 23; 3·5+8 = 23 ✓", why:"Target shape reached; claim verified."},
        ]},
      {kind:"practice", make:()=>{ let x,L,R,a,b,c,d; do{ a=ri(2,6); b=ri(2,6); c=ri(1,7); d=ri(1,9); x=ri(1,9); L=a*x+b; R=c*x+d; }while(L===R); return {text:`Solve ${a}x + ${b} = ${c}x + ${d}.`, answer:String(x), solution:`(${a}−${c})x = ${d}−${b} → x = ${x}`}; },
        check:(v,p)=>Math.abs(parseFloat(v)-parseFloat(p.answer))<0.01, placeholder:"x = …",
        hint:"Move x-terms to one side, numbers to the other, then divide.", hintOnWrong:"Subtract the smaller x-term from both sides first, then the number from both sides, then divide."},
      {kind:"talk", prompt:"Why undo addition before multiplication? What breaks if you divide first?", expert:"Because of the order of operations, addition is the outer layer: in 2x+3, x is multiplied by 2 *then* 3 is added. Undoing in reverse order peels the layers correctly; dividing first leaves 2x+3 → x+3/2 ≠ correct."},
    ],
    verify:{stem:"To isolate x in 4x + 7 = 19, first…", options:[{label:"Subtract 7 from both sides"},{label:"Divide both sides by 4"},{label:"Move 7 across without touching the left"}], answer:0, explain:"Undo the outer layer first.", strand:"moves"},
    quiz:[
      {stem:"2(x + 3) = 12. The first legal move is…", options:[
        {label:"Divide both sides by 2: x + 3 = 6", desc:"outer layer first"},
        {label:"Distribute: 2x + 6 = 12", desc:"also legal — two honest roads"},
        {label:"x = 12 − 3", desc:"skipped the structure"},
      ], answer:0, explain:"Both A and B are legal — the method's spirit: pick the shortest road; every step must be legal."},
      {stem:"7x = 3x + 8 → after subtracting 3x from both sides…", options:[
        {label:"4x = 8", desc:"7x−3x = 4x"},
        {label:"10x = 8", desc:"that's adding"},
        {label:"4x = 8x", desc:"3x stayed? no"},
      ], answer:0, explain:"7x − 3x = 4x on the left; 8 on the right."},
    ],
  },
  {
    id:"systems", title:"Systems: the shared point", short:"Where lines meet",
    claim:"A system of equations asks for the values that make every equation true at once — geometrically, the point where the lines cross.",
    needs:["systems"], prereqs:["isolate"],
    sections:[
      {kind:"prose", paras:[
        "Two equations, two unknowns. Each equation is a line; each line is a whole set of points. The **solution of the system** is the point that lies on *both* lines — their intersection.",
        "Why does a shared point deserve the name “solution”? Because it satisfies both claims at once: plug it into either equation and it's true. No other point does.",
        "Three fates await a system: the lines **cross** (one solution), are **parallel** (no solution), or are the **same line** (infinitely many). The algebra will always reveal which — never guess from the drawing alone.",
      ]},
      {kind:"visual", visual:"frame", opts:{label:"two lines, one shared point", sub:"the intersection is the solution of the system"}, claim:"Every point on a line satisfies its equation; the crossing satisfies both."},
      {kind:"example", title:"Substitution, step by step",
        setup:"y = 2x − 1 and y = −x + 5",
        steps:[
          {text:"Both right sides name y — so **2x − 1 = −x + 5**.", why:"If both equal y, they equal each other. Substitution in one move."},
          {text:"Solve: add x to both sides → **3x − 1 = 5**; add 1 → **3x = 6**; divide → **x = 2**.", why:"One equation, one unknown — old machinery."},
          {text:"Back-substitute: y = 2·2 − 1 = **3**. The point is **(2, 3)**.", why:"Verify in the other line: −2 + 5 = 3 ✓ — it lies on both."},
        ]},
      {kind:"practice", make:()=>{
          const m1=ri(1,3), x=ri(1,5), b1=ri(1,6);
          const y=m1*x+b1;
          let m2, b2;
          do{ m2=ri(1,3); b2=y-m2*x; }while(m2===m1);
          return {text:`y = ${m1}x + ${b1} and y = ${m2}x + ${b2}. Find x and y.`, answer:`${x}, ${y}`, solution:`${m1}x+${b1} = ${m2}x+${b2} → x=${x}, y=${y}`};
        },
        check:(v,p)=>{ const [a,b]=v.split(/[,\s]+/).map(Number); return a===parseFloat(p.answer.split(",")[0]) && b===parseFloat(p.answer.split(",")[1]); },
        placeholder:"x, y",
        hint:"Set the two right sides equal, solve for x, then back-substitute.", hintOnWrong:"Equalize the y's: m1x+b1 = m2x+b2. Solve for x, then plug into either line."},
      {kind:"talk", prompt:"What does it *mean* that the solution satisfies both equations? Connect the algebra to the picture.", expert:"The solution is a point: coordinates. The first equation accepts it (it lies on line 1); the second accepts it (it lies on line 2). Being accepted by both is exactly what 'the intersection' means — one object, two membership tests."},
    ],
    verify:{stem:"A system's solution is…", options:[{label:"The point on both lines"},{label:"The point on the steeper line"},{label:"Any point with x=0"}], answer:0, explain:"Membership in both.", strand:"systems"},
    quiz:[
      {stem:"y = 3x and y = 3x + 2. The system has…", options:[
        {label:"No solution — parallel lines", desc:"same slope, different intercept"},
        {label:"One solution", desc:"parallel lines never share a point"},
        {label:"Infinitely many", desc:"that needs the same line"},
      ], answer:0, explain:"Same slope, different intercept: parallel, never meeting."},
      {stem:"Two equations turn out to be the same line. The system has…", options:[
        {label:"Infinitely many solutions", desc:"every point on the line works"},
        {label:"Exactly one solution", desc:"that's a crossing"},
        {label:"No solution", desc:"that's parallel distinct lines"},
      ], answer:0, explain:"Same line = every point satisfies both."},
    ],
  },
  {
    id:"elimination", title:"Elimination: adding equations", short:"Add to cancel",
    claim:"Adding two true equations makes a true equation — so we can add equations to cancel a variable, and the solution survives.",
    needs:["systems"], prereqs:["isolate"],
    sections:[
      {kind:"prose", paras:[
        "Substitution is one road; **elimination** is the other. If two claims are both true, then their sum is true: equal numbers added to equal numbers stay equal.",
        "So line up the equations, and add them **vertically**, term by term — aiming to make one variable's coefficients cancel. Then one equation in one unknown remains; solve it, back-substitute, done.",
        "No coefficients ready to cancel? Multiply one equation through by a number first — legal, because it's the same treatment of both sides. The goal is always: opposite coefficients on one variable.",
      ]},
      {kind:"example", title:"Elimination in action",
        setup:"3x + 2y = 12 and x − 2y = 4",
        steps:[
          {text:"Add vertically: **(3x + x) + (2y − 2y) = 12 + 4** → **4x = 16**.", why:"The y-terms cancel — that was the whole plan."},
          {text:"Solve: **x = 4**.", why:"One equation, one unknown."},
          {text:"Back-substitute: 4 − 2y = 4 → **y = 0**. Check in the first: 12 + 0 = 12 ✓", why:"The point (4, 0) satisfies both claims."},
        ]},
      {kind:"practice", make:()=>{ const x=ri(1,5), y=ri(1,5), a=ri(1,3), b=ri(1,3), c=ri(1,3), d=ri(1,3); const L1=`${a}x + ${b}y = ${a*x+b*y}`, L2=`${c}x − ${b}y = ${c*x-b*y}`; return {text:`${L1} and ${L2}. Solve.`, answer:`${x}, ${y}`, solution:`add → (${a}+${c})x = ${(a+c)*x} → x=${x}, y=${y}`}; },
        check:(v,p)=>{ const [a,b]=v.split(/[,\s]+/).map(Number); return a===parseFloat(p.answer.split(",")[0]) && b===parseFloat(p.answer.split(",")[1]); },
        placeholder:"x, y",
        hint:"The y-coefficients are opposites — add the equations to cancel y.", hintOnWrong:"Add the two equations vertically; the y terms cancel; solve for x; back-substitute."},
      {kind:"talk", prompt:"Why is adding two true equations legal? Connect it to the balance picture.", expert:"Each equation is a balanced scale. Adding the pans of two balanced scales — left+left vs right+right — keeps the result balanced. Equal + equal = equal."},
    ],
    verify:{stem:"Adding two true equations gives…", options:[{label:"Another true equation"},{label:"A false equation"},{label:"A guess"}], answer:0, explain:"Equal + equal = equal.", strand:"systems"},
    quiz:[
      {stem:"2x + 3y = 7 and 2x − y = 3. Adding the equations gives…", options:[
        {label:"4x + 2y = 10", desc:"add term by term"},
        {label:"4x + 4y = 10", desc:"3y − y = 2y, not 4y"},
        {label:"2x + 3y = 10", desc:"that's not adding"},
      ], answer:0, explain:"(2x+2x)+(3y−y) = 7+3 → 4x+2y = 10."},
      {stem:"To cancel x in x + 2y = 5 and 3x − y = 1, multiply the first by…", options:[
        {label:"−3", desc:"then x-terms are −3x and 3x"},
        {label:"3", desc:"then 3x and 3x add, not cancel"},
        {label:"−1", desc:"then −x and 3x don't cancel"},
      ], answer:0, explain:"−3x + 3x = 0 — opposite coefficients."},
    ],
  },
  ],
};
