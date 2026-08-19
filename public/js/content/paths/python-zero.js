/* ALVAR · python — Python from Zero */
const ri=(a,b)=>Math.floor(a+Math.random()*(b-a+1));

export const path = {
  id:"python-zero", title:"Python from Zero", subject:"computing", icon:"🐍",
  tagline:"Not a syntax tour — a mental model of computation. Variables, functions, loops, and the art of reading code.",
  goal:"Read and predict Python confidently; write small programs from a blank screen.",
  level:"Foundations", time:"5–6 hours",
  skills:["Values","Functions","Loops","Lists","Dicts","Debugging"],
  status:"ready", credit:"Hand-taught for ALVAR · code-reading drills with instant feedback",

  probe:{ strands:[
    {id:"values", label:"values", afterKnown:"Values and names — clean.", afterWrong:"We'll start from what a variable really is.",
      questions:[
        {stem:"x = 5 in Python…", options:[
          {label:"Binds the name x to the value 5", desc:"a name tag on a value"},
          {label:"Puts 5 inside a box called x", desc:"the box picture breaks later — names point"},
          {label:"Creates a variable of type integer", desc:"types belong to values, not names"},
        ], answer:0, explain:"Assignment points the name at a value. The value has a type; the name doesn't."},
        {stem:"x = 5; y = x; x = 6. What is y?", options:[
          {label:"5", desc:"y points at the same value 5 — rebinding x doesn't touch it"},
          {label:"6", desc:"that would need y to track x"},
          {label:"Error", desc:"no error — this is ordinary"},
        ], answer:0, explain:"y was bound to 5; x being rebound to 6 doesn't change what y points at."},
      ]},
    {id:"flow", label:"flow", afterKnown:"Top-to-bottom, one statement at a time — the foundation is there.", afterWrong:"We'll rebuild the order of execution first.",
      questions:[
        {stem:"Python runs a program…", options:[
          {label:"Top to bottom, one statement at a time", desc:"the execution order"},
          {label:"In any order the computer prefers", desc:"no — deterministic"},
          {label:"Only after you compile it", desc:"Python is interpreted"},
        ], answer:0, explain:"Sequential by default; loops and calls redirect the flow."},
      ]},
    {id:"functions", label:"functions", afterKnown:"Functions as named recipes — ready to trace.", afterWrong:"We'll build functions as machines first.",
      questions:[
        {stem:"def square(x): return x*x — calling square(3)…", options:[
          {label:"Runs the recipe with x=3 and yields 9", desc:"call = instantiate the recipe"},
          {label:"Defines a new function each time", desc:"def defines once; call runs"},
          {label:"Prints 9", desc:"return ≠ print"},
        ], answer:0, explain:"A call runs the body with the arguments bound to the parameters."},
      ]},
  ]},

  nodes:[
  {
    id:"values", title:"Values, names, and assignment", short:"Names point",
    claim:"Assignment binds a name to a value — the value has a type, the name doesn't; rebinding a name never changes other names.",
    needs:["values"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "The single most important picture in Python: **names point at values**. `x = 5` doesn't put 5 *into* x — it ties the name x to the value 5. The value 5 exists on its own; x is a name tag.",
        "Consequences cascade from this picture. `y = x` ties y to the *same value* x points at. Then `x = 6` reties x to a new value — y never notices. This is why the “box” picture from other classes quietly lies to you.",
        "Types live on values: `5` is an int, `\"hi\"` is a str. A name can point at an int now and a string later — Python allows it, and the mental model predicts it.",
      ]},
      {kind:"visual", visual:"machine", opts:{input:"name x", fn:"points at", output:"value 5"}, claim:"A name is a tag, not a box — retagging x leaves y alone."},
      {kind:"example", title:"Tracing the tags",
        setup:"x = 5; y = x; x = 6",
        steps:[
          {text:"x → **5**.", why:"First tag."},
          {text:"y = x: y → **the same value 5**.", why:"y is a second tag on the same value."},
          {text:"x = 6: x now → **6**. y still → **5**.", why:"Rebinding moves one tag; the other tag stays put."},
        ]},
      {kind:"practice", make:()=>{ const a=ri(1,9), b=ri(1,9); return {text:`x = ${a}; y = x; x = ${b}. What is y?`, answer:String(a), solution:`y still points at ${a}`}; },
        check:(v,p)=>v.trim()===p.answer, placeholder:"number",
        hint:"Rebinding x moves only x's tag.", hintOnWrong:"y was bound to the old value and never rebound."},
      {kind:"talk", prompt:"Why does the “box” picture fail? Give a one-line example where it predicts wrong.", expert:"Boxes predict x = 6 would change what's in the box y shares. The tag picture predicts y keeps pointing at 5 — which is what Python actually does."},
    ],
    verify:{stem:"x = 5; y = x; x = 6 — y is…", options:[{label:"5"},{label:"6"},{label:"undefined"}], answer:0, explain:"Tags: y never moved.", strand:"values"},
    quiz:[
      {stem:"Which has a type in Python?", options:[{label:"The value 5"},{label:"The name x"},{label:"The assignment operator"}], answer:0, explain:"Values carry types; names don't."},
      {stem:"x = 1; x = \"one\". This…", options:[{label:"Works — x now points at a string", desc:"rebinding is legal"},
        {label:"Raises a type error", desc:"Python doesn't check name types"},
        {label:"Makes the int a string", desc:"values don't change type"}], answer:0, explain:"Names can retag freely."},
    ],
  },
  {
    id:"functions", title:"Functions: named recipes", short:"Machines with names",
    claim:"A function is a named recipe: define once, call any time — same input, same output, always.",
    needs:["functions","values"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "A **function** is a recipe with a name. `def square(x):` starts the recipe; `x` is the parameter — the slot where the call's argument lands; the body runs with x bound; `return` hands back the result.",
        "Crucial split: **return ≠ print**. `return` gives the value to the caller — it can be stored, added, passed on. `print` writes to the screen and returns `None`. Mixing them is the first bug of every beginner.",
        "Calling a function runs the recipe *fresh* each time: the parameter gets bound to the argument, the body executes top to bottom, and the call's value is the returned value.",
      ]},
      {kind:"visual", visual:"machine", opts:{input:"3", fn:"square(x)", output:"9"}, claim:"A function is a machine with a name — call it, it returns."},
      {kind:"example", title:"Tracing a call",
        setup:"def square(x): return x * x — then y = square(3)",
        steps:[
          {text:"**x binds to 3.**", why:"The argument lands in the parameter slot."},
          {text:"Body runs: **3·3 = 9**; return hands back 9.", why:"The call's value is the return value."},
          {text:"**y = 9.**", why:"The caller receives the result — no printing happened."},
        ]},
      {kind:"practice", make:()=>{ const a=ri(2,5); return {text:`def add${a}(x): return x + ${a} — what does add${a}(4) return?`, answer:String(4+a), solution:`4 + ${a} = ${4+a}`}; },
        check:(v,p)=>v.trim()===p.answer, placeholder:"number",
        hint:"Substitute 4 for x in the body.", hintOnWrong:"The body is x + a; x is 4."},
      {kind:"talk", prompt:"Why is return ≠ print? What breaks if you print instead of return?", expert:"Printing writes to the screen and yields None — the caller gets nothing usable. Returning hands the value back so it can be stored and composed. Without return, functions are just side effects."},
    ],
    verify:{stem:"A function call…", options:[{label:"Runs the recipe with arguments bound to parameters"},{label:"Copies the whole program"},{label:"Prints the result"}], answer:0, explain:"Call = instantiate the recipe.", strand:"functions"},
    quiz:[
      {stem:"def f(x): return x + 1 — f(f(1)) is…", options:[{label:"3"},{label:"2"},{label:"1"}], answer:0, explain:"f(1)=2; f(2)=3."},
      {stem:"A function without return…", options:[{label:"Returns None"},{label:"Returns 0"},{label:"Fails to run"}], answer:0, explain:"No return → None."},
    ],
  },
  {
    id:"loops", title:"Loops: repeating with intent", short:"Repeat, traced",
    claim:"A loop repeats a block — for each item (for) or while a condition holds (while) — and the only way to read it is to trace it.",
    needs:["flow","values"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "`for x in [1,2,3]:` runs the block once per item, with x bound to each item in turn. `while cond:` runs the block as long as cond is true — and *you* are responsible for making it eventually false. Infinite loops are while-loops whose author forgot the exit.",
        "The skill that matters is **tracing**: run the code in your head, statement by statement, keeping a table of what each name points at. Tracing is to programming what mental math is to arithmetic — the difference between watching and understanding.",
        "The classic trap: `range(n)` gives 0..n−1, not 1..n. And indentation is *meaning* in Python — the block is defined by its indentation, nothing else.",
      ]},
      {kind:"example", title:"Tracing a loop",
        setup:"total = 0; for x in [2, 4, 6]: total = total + x",
        steps:[
          {text:"x=2: total = 0+2 = **2**.", why:"First pass."},
          {text:"x=4: total = 2+4 = **6**; x=6: total = 6+6 = **12**.", why:"Accumulation — the running total."},
          {text:"After the loop, **total = 12**.", why:"The loop summed the list."},
        ]},
      {kind:"practice", make:()=>{ const n=ri(3,5); const seq=Array.from({length:n},(_,i)=>i+1); const s=seq.reduce((a,b)=>a+b,0); return {text:`total = 0\nfor x in [${seq.join(", ")}]:\n    total = total + x\nprint(total) — what prints?`, answer:String(s), solution:`sum of ${seq.join("+")} = ${s}`}; },
        check:(v,p)=>v.trim()===p.answer, placeholder:"number",
        hint:"Add each item to the running total, in order.", hintOnWrong:"Trace: 0, then +first, +second, …"},
      {kind:"talk", prompt:"Why does tracing beat guessing? What does a trace table give you that reading the code doesn't?", expert:"A trace table forces the order of execution into view — which line runs when, and what each name holds at that moment. Guessing reads the code as a description; tracing reads it as a machine."},
    ],
    verify:{stem:"range(3) produces…", options:[{label:"0, 1, 2"},{label:"1, 2, 3"},{label:"1, 2"}], answer:0, explain:"0..n−1.", strand:"flow"},
    quiz:[
      {stem:"count = 0; while count < 3: count = count + 1 — after this, count is…", options:[{label:"3"},{label:"2"},{label:"4"}], answer:0, explain:"Exits when count reaches 3."},
      {stem:"An infinite loop happens when…", options:[
        {label:"The while condition never becomes false", desc:"no exit"},
        {label:"The loop body is empty", desc:"empty bodies can still exit"},
        {label:"You use for instead of while", desc:"for loops run over finite lists"},
      ], answer:0, explain:"The exit condition is your job."},
    ],
  },
  {
    id:"lists", title:"Lists: ordered values, mutable", short:"The ordered shelf",
    claim:"A list is an ordered collection you can index, slice, and mutate — and mutating it is visible through every name pointing at it.",
    needs:["values"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "`xs = [3, 1, 2]` — an ordered shelf of values. Index from 0: `xs[0]` is 3. Negative indices count from the end: `xs[-1]` is 2. Slices copy ranges: `xs[1:]` is `[1, 2]`.",
        "The subtle part is **mutation vs rebinding**. `xs.append(4)` changes the list itself — every name pointing at it sees the change. `xs = xs + [4]` *rebinds* xs to a new list; other names keep the old one. Same symbol, different physics.",
        "This is where the name-tag picture from step one pays for itself: the list is a value; names are tags; mutation changes the value, rebinding moves the tag.",
      ]},
      {kind:"example", title:"Mutation vs rebinding",
        setup:"a = [1, 2]; b = a; a.append(3); a = [9]",
        steps:[
          {text:"a.append(3) mutates the shared list: **a and b both see [1, 2, 3]**.", why:"Mutation changes the value both names point at."},
          {text:"a = [9] rebinds only a: **b is still [1, 2, 3]**.", why:"Rebinding moves one tag."},
        ]},
      {kind:"practice", make:()=>{ const n=ri(2,5); const xs=Array.from({length:n},()=>ri(1,9)); return {text:`xs = [${xs.join(", ")}]\nxs.append(${n})\nWhat is xs[0] + xs[-1]?`, answer:String(xs[0]+n), solution:`first element ${xs[0]} + last (the appended ${n})`}; },
        check:(v,p)=>v.trim()===p.answer, placeholder:"number",
        hint:"append adds at the end; xs[-1] is the last element.", hintOnWrong:"xs[0] is the first; xs[-1] is the newly appended value."},
      {kind:"talk", prompt:"Explain mutation vs rebinding using the tag picture — why does b see the append but not the reassignment?", expert:"The list is one value with two tags. append changes the value — both tags point at the changed value. a = [9] creates a new value and moves only a's tag; b's tag still points at the old list."},
    ],
    verify:{stem:"xs = [1,2,3]; xs[-1] is…", options:[{label:"3"},{label:"1"},{label:"Error"}], answer:0, explain:"Negative index from the end.", strand:"values"},
    quiz:[
      {stem:"a = [1]; b = a; a.append(2). b is…", options:[{label:"[1, 2]"},{label:"[1]"},{label:"[2]"}], answer:0, explain:"Mutation is visible through both names."},
      {stem:"xs[1:3] of [0,1,2,3,4] is…", options:[{label:"[1, 2]"},{label:"[1, 2, 3]"},{label:"[2, 3]"}], answer:0, explain:"Slices: start inclusive, end exclusive."},
    ],
  },
  {
    id:"dicts", title:"Dictionaries: labels, not positions", short:"The labeled shelf",
    claim:"A dict maps keys to values — you look things up by label, not position — and keys must be hashable, which lists are not.",
    needs:[], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "A **dict** is a shelf with labels: `d = {\"name\": \"Ada\", \"year\": 1815}`. Look up by key: `d[\"name\"]` is `\"Ada\"`. Add a key: `d[\"city\"] = \"London\"`. Ask politely: `\"year\" in d` is True.",
        "The design constraint that bites beginners: **keys must be hashable** — immutable. Strings, numbers, tuples are fine. Lists are *not* — a list can change, and a changing label would break the shelf. `TypeError: unhashable type: 'list'` is the error that announces this.",
        "Reading code with dicts is a two-step: find the label, then the value. `d.get(k, default)` is the safe way to ask — no KeyError when the label is missing.",
      ]},
      {kind:"example", title:"Building and reading a dict",
        setup:"d = {}; d[\"x\"] = 1; d[\"y\"] = 2",
        steps:[
          {text:"d = {} — an empty shelf.", why:"Dict literal."},
          {text:"d[\"x\"] = 1 adds the label x → value 1; same for y.", why:"Assignment with a new key inserts."},
          {text:"d[\"x\"] + d[\"y\"] = **3**.", why:"Lookup by label."},
        ]},
      {kind:"practice", make:()=>{ const keys=["a","b","c"]; let k1,k2; do{ k1=keys[ri(0,2)]; k2=keys[ri(0,2)]; }while(k1===k2); const v1=ri(1,9), v2=ri(1,9); return {text:`d = {"${k1}": ${v1}, "${k2}": ${v2}}\nWhat is d["${k1}"] + d["${k2}"]?`, answer:String(v1+v2), solution:`${v1}+${v2}`}; },
        check:(v,p)=>v.trim()===p.answer, placeholder:"number",
        hint:"Each key names its value; add the two lookups.", hintOnWrong:"d[k1] is v1, d[k2] is v2."},
      {kind:"talk", prompt:"Why must keys be immutable? What breaks with a mutable key?", expert:"The shelf organizes by label; a label that can change would make the stored value unfindable — the dict's internal layout depends on the key staying put. Lists change, so they can't be keys."},
    ],
    verify:{stem:"d = {\"a\": 1}; d[\"b\"] = 2 — now…", options:[{label:"d has two entries"},{label:"Error — dicts are fixed"},{label:"d[\"a\"] becomes 2"}], answer:0, explain:"New key inserts.", strand:"values"},
    quiz:[
      {stem:"Which can be a dict key?", options:[{label:"(\"a\", 1) — a tuple"},{label:"[\"a\", 1] — a list"},{label:"{1: 2} — a dict"}], answer:0, explain:"Tuples are hashable; lists and dicts are not."},
      {stem:"d.get(\"missing\", 0) returns…", options:[{label:"0"},{label:"None"},{label:"KeyError"}], answer:0, explain:"get with a default is safe."},
    ],
  },
  {
    id:"debug", title:"Reading errors like a mechanic", short:"The error is a clue",
    claim:"An error message names the file, the line, and the kind of failure — read it as a clue, not a verdict.",
    needs:[], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Beginners read tracebacks as shame; mechanics read them as diagnostics. A traceback tells you *where* (file, line), *what kind* (NameError, TypeError, …), and the *state* at failure (the offending expression).",
        "The big three: **NameError** — a name was never bound (typo, or used before assignment). **TypeError** — an operation met the wrong kind of value (adding str + int). **IndexError/KeyError** — the shelf lookup missed (index out of range, missing key).",
        "The move: read the *last* line of the traceback first — the message — then walk up to the line it names, and ask: what did I *assume* about this value that isn't true? The assumption is the bug.",
      ]},
      {kind:"example", title:"Diagnosing a traceback",
        setup:"Traceback: line 3, in <module> — print(x + 1) — NameError: name 'x' is not defined",
        steps:[
          {text:"Kind: **NameError** — a name lookup failed.", why:"The family of failure."},
          {text:"Location: **line 3, the expression x + 1**.", why:"Where it bit."},
          {text:"Assumption: “x exists here” — false. Fix: bind x before line 3, or the name is misspelled.", why:"The assumption is the bug."},
        ]},
      {kind:"practice", make:()=>{ const errs=[["NameError","name 'total' is not defined","You used a name that was never bound"],["TypeError","unsupported operand type(s) for +: 'int' and 'str'","You added incompatible value kinds"],["KeyError","'price'","The dict has no such key"]]; const e=errs[ri(0,2)]; return {text:`Traceback: ${e[1]}\nWhat family of failure is this, in one phrase?`, answer:e[0], solution:e[2]}; },
        check:(v,p)=>v.trim().toLowerCase().startsWith(p.answer.toLowerCase().slice(0,4)), placeholder:"e.g. NameError",
        hint:"The error type is the first word after 'Error'.", hintOnWrong:"NameError = unbound name; TypeError = wrong kind; KeyError = missing key."},
      {kind:"talk", prompt:"Why is “what did I assume?” the right question after reading a traceback?", expert:"Every error is a violated assumption about a value — its name, its kind, its contents. Naming the assumption finds the bug; the traceback only points at the scene."},
    ],
    verify:{stem:"The last line of a traceback…", options:[{label:"Names the kind of error and the offending expression"},{label:"Is always 'SyntaxError'"},{label:"Shows the whole program"}], answer:0, explain:"Read the message first.", strand:"flow"},
    quiz:[
      {stem:"x = \"2\"; y = x + 1 raises…", options:[{label:"TypeError — str + int"},{label:"NameError"},{label:"No error — Python converts"}], answer:0, explain:"Python won't guess your intent."},
      {stem:"d = {\"a\": 1}; d[\"b\"] raises…", options:[{label:"KeyError"},{label:"IndexError"},{label:"NameError"}], answer:0, explain:"Missing key — use .get."},
    ],
  },
  ],
};
