/* ALVAR · swimming — Freestyle, taught like a mental skill */
export const path = {
  id:"swimming-freestyle", title:"Freestyle Swimming", subject:"body", icon:"≈",
  tagline:"A physical skill, taught like a mental one: body line, breathing, catch, and the drills that build them.",
  goal:"Swim smooth, relaxed freestyle with bilateral breathing and an efficient catch — with drills you can do today.",
  level:"All levels", time:"Practice-based",
  skills:["Body line","Breathing","Catch","Kick","Drills"],
  status:"ready", credit:"Hand-taught for ALVAR · form cues visualized, drills sequenced",

  probe:{ strands:[
    {id:"water", label:"water feel", afterKnown:"You know what balanced in water feels like.", afterWrong:"We'll start from the single most important position in swimming.",
      questions:[
        {stem:"In freestyle, your body should sit…", options:[
          {label:"Long and flat, head in line with the spine", desc:"the streamline"},
          {label:"Head up, chest high", desc:"that sinks the hips and doubles drag"},
          {label:"Curled like a ball", desc:"maximal drag, minimal speed"},
        ], answer:0, explain:"A long, flat line is the fastest shape: least frontal resistance, best balance."},
        {stem:"If your hips sink when you swim, the usual cause is…", options:[
          {label:"Head too high — the body balances around it", desc:"head up = legs down"},
          {label:"Not kicking hard enough", desc:"kick adds propulsion, but balance starts at the head"},
          {label:"Cold water", desc:"temperature isn't the mechanism"},
        ], answer:0, explain:"The body is a see-saw: lift the head, the hips drop. Press the head down slightly and the hips rise."},
      ]},
    {id:"breath", label:"breathing", afterKnown:"Breathing rhythm is yours.", afterWrong:"Side breathing will be drilled from scratch.",
      questions:[
        {stem:"In freestyle, you breathe…", options:[
          {label:"To the side, as the head rotates with the body roll", desc:"the head turns with the torso, not on its own"},
          {label:"By lifting the head forward", desc:"that breaks the line and sinks the hips"},
          {label:"By holding your breath the whole length", desc:"CO₂ debt is not a technique"},
        ], answer:0, explain:"The head rotates with the body roll; the mouth clears the water in the trough."},
      ]},
    {id:"pull", label:"the pull", afterKnown:"The catch concept is familiar.", afterWrong:"We'll build the catch from anchor first.",
      questions:[
        {stem:"The catch is…", options:[
          {label:"Planting the hand and forearm on still water and pressing it backward", desc:"anchor early, press back"},
          {label:"Sweeping the hand down as fast as possible", desc:"downward force = up, not forward"},
          {label:"Pulling straight down along the body", desc:"you'd surface, not travel"},
        ], answer:0, explain:"The catch grabs water that isn't moving yet; the pull then presses it backward — Newton's third law does the rest."},
      ]},
  ]},

  nodes:[
  {
    id:"bodyline", title:"The body line: the position everything hangs on", short:"Long and flat",
    claim:"A long, flat body line — head in line with the spine, hips at the surface — is the foundation of every stroke.",
    needs:["water"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Before any propulsion, **position**. Water is 800× denser than air: the shape you present to it decides your speed more than your strength does. A flat, stretched line presents the least front and glides on the water's support.",
        "The body is a see-saw balanced at the lungs. Lift your head to look forward and the hips sink — drag roughly doubles. Press the crown of the head gently *down* into the water and the hips rise to the surface.",
        "Your first skill is therefore not a movement but a *posture*: neck long, eyes down, ribs down, legs trailing like a second shadow. Feel the waterline at the top of your head.",
      ]},
      {kind:"visual", visual:"bodyline", opts:{good:true}, claim:"Flat spine, head in line — the hips float; drag stays low."},
      {kind:"example", title:"The see-saw, felt",
        setup:"Float face-down, arms extended, legs trailing.",
        steps:[
          {text:"Look at the pool floor ahead: **head neutral, hips at the surface**.", why:"Neutral head = balanced see-saw."},
          {text:"Now lift your chin to look forward — feel the **hips drop** and the legs sink.", why:"The see-saw tipped: head up, legs down."},
          {text:"Press the crown down again; feel the **hips rise**. That press is your default.", why:"The one adjustment that fixes most slow swimming."},
        ]},
      {kind:"practice", make:()=>({text:`Drill — Superman glide: push off the wall, arms extended, head down, and glide until you stop. Count your glides' distance in body lengths. Do 4. Then answer: did pressing the crown down raise your hips?`, answer:"done", solution:"If yes: your line is learning. If no: do 4 more, pressing the crown down harder."}),
        check:(v,p)=>v.trim().toLowerCase().startsWith("y")||v.trim().toLowerCase()==="done", placeholder:"type done (or yes/no)",
        hint:"Feel the see-saw: crown down → hips up.", hintOnWrong:"Re-read the example and redo the glide, pressing the crown down."},
      {kind:"talk", prompt:"Why does head position beat leg strength for keeping hips up?", expert:"The body balances at the lungs; the head is the longest lever on that balance. A small head adjustment moves the hips far more than any kick can — strength fights the water, position joins it."},
    ],
    verify:{stem:"Hips sink in freestyle. First fix:", options:[{label:"Press the crown of the head down"},{label:"Kick harder"},{label:"Lift the head higher"}], answer:0, explain:"The see-saw.", strand:"water"},
    quiz:[
      {stem:"The fastest shape in water is…", options:[{label:"Long and flat"},{label:"Head up, arched back"},{label:"Tucked and compact"}], answer:0, explain:"Least drag."},
      {stem:"Your eyes in freestyle should look…", options:[{label:"Down, slightly ahead"},{label:"Forward at the wall"},{label:"Up at the ceiling"}], answer:0, explain:"Down keeps the spine long."},
    ],
  },
  {
    id:"breathing", title:"Breathing: roll, don't lift", short:"Side breath",
    claim:"You breathe by rolling the body and turning the head with it — the mouth clears the water in the trough, and the line never breaks.",
    needs:["breath"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "The beginner's breath is a head lift — and the head lift sinks the hips, breaks the line, and starts the whole collapse. The fix is a *roll*: the torso rotates to the side, and the head turns *with* the body, like a radar dish on a rotating turret.",
        "As the body rolls, the bow wave beside your head carves a trough — the water is *lower* there. The mouth meets that trough; a half-gulp of air is all a stroke needs. Then the head rotates back with the roll, eyes down again.",
        "Bilateral breathing — every third stroke — is the advanced default: it balances the stroke, prevents one-sided strain, and gives you a calm breath in both directions.",
      ]},
      {kind:"visual", visual:"bodyline", opts:{good:false}, claim:"Head lift breaks the line: hips sink, drag doubles. Roll instead."},
      {kind:"example", title:"The radar-dish turn",
        setup:"From the glide position, begin the stroke.",
        steps:[
          {text:"As the pulling arm finishes, the **body rolls** onto that side.", why:"The roll is the engine of the breath."},
          {text:"The head turns with the roll — one ear stays in the water, one goggle clears.", why:"Half the face in, half out — the trough does the rest."},
          {text:"Breathe, then the roll returns and the face turns back down **before the arm recovers forward**.", why:"Head returns with the roll, never ahead of it."},
        ]},
      {kind:"practice", make:()=>({text:`Drill — Side kick: kick on your side, bottom arm extended, top arm on your hip, head resting on the extended arm's shoulder. Breathe 10 kicks, then roll and switch sides. 4 rounds. Type done when finished.`, answer:"done", solution:"The side position teaches the body that breathing is a roll, not a lift."}),
        check:(v,p)=>v.trim().toLowerCase().startsWith("d")||v.trim().toLowerCase().startsWith("y"), placeholder:"type done",
        hint:"One ear in the water, one goggle out — feel the trough.", hintOnWrong:"If you gulped water, slow the roll and turn the head slightly more — the trough needs the full roll."},
      {kind:"talk", prompt:"Why does the bow wave's trough matter so much to breathing?", expert:"The trough is a low spot the moving head creates — the mouth meets water that's already lower, so a small roll clears it. Fighting the wave by lifting defeats the wave; using the trough joins it."},
    ],
    verify:{stem:"The breath happens…", options:[{label:"With the body roll, head turning with it"},{label:"By lifting the head forward"},{label:"Between strokes, head vertical"}], answer:0, explain:"Roll, don't lift.", strand:"breath"},
    quiz:[
      {stem:"Bilateral breathing means…", options:[{label:"Breathing every third stroke, alternating sides"},{label:"Two breaths per length"},{label:"Breathing through the mouth and nose"}], answer:0, explain:"Every 3 strokes = both sides."},
      {stem:"The head returns to the water…", options:[{label:"Before the arm recovers forward"},{label:"After a long pause on the side"},{label:"Only at the wall"}], answer:0, explain:"Face down before the recovery."},
    ],
  },
  {
    id:"catch", title:"The catch: anchor, then press", short:"Anchor & press",
    claim:"The pull starts with a catch: plant the hand and forearm on still water early, then press it backward — the water can't be pushed down and carry you forward.",
    needs:["pull"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Most beginners 'pull' by sweeping a flat hand down — pushing water down, which pushes the body *up*, not forward. The efficient stroke is different: **anchor early, press backward**.",
        "The **catch** is the moment the hand and forearm plant on water that isn't moving yet. High elbow, fingers together, hand angled slightly down-and-back — like grabbing a ladder rung that's just ahead of you. Then the whole arm — hand, forearm, upper arm acting as one paddle — presses that water backward.",
        "The feel to chase: your hand is *still* in the water's frame and your body moves past it. That's what 'anchored' means — and it's why the catch is the single highest-leverage skill in freestyle.",
      ]},
      {kind:"visual", visual:"catch", claim:"Paddle with the whole forearm, elbow high — pressing down pushes you up, pressing back pushes you forward."},
      {kind:"example", title:"Feeling the anchor",
        setup:"In shallow water, stand and reach forward as if starting a stroke.",
        steps:[
          {text:"Reach long, then **bend the wrist slightly** and set the whole forearm — not just the hand — as a paddle.", why:"Forearm surface ≈ hand surface; doubling the paddle doubles the grip."},
          {text:"**Keep the elbow high** (above the hand) as the arm begins to press back.", why:"High elbow lets the forearm face backward, not down."},
          {text:"Press the water backward until the hand passes the hip, then recover.", why:"Backward water → forward body. Newton's third law, applied wet."},
        ]},
      {kind:"practice", make:()=>({text:`Drill — Fist drill: swim freestyle with fists closed for 25 m, then open the hands for 25 m. The fist version forces the forearm to do the catching. 3 rounds. Type done.`, answer:"done", solution:"If the fist version felt hopeless, your catch was all hand. The forearm is the hidden paddle."}),
        check:(v,p)=>v.trim().toLowerCase().startsWith("d")||v.trim().toLowerCase().startsWith("y"), placeholder:"type done",
        hint:"Closed fists → forearm catch → feel the anchor.", hintOnWrong:"Slow down: reach, set the forearm, elbow high, press back."},
      {kind:"talk", prompt:"Why does pressing water down push you up — and pressing it back push you forward?", expert:"Action–reaction: water forced down pushes the body up; water forced backward pushes the body forward. The direction you press the water is the opposite of the direction you go."},
    ],
    verify:{stem:"The catch is…", options:[{label:"Planting hand + forearm on still water, elbow high"},{label:"Sweeping the hand down fast"},{label:"Paddling with open fingers"}], answer:0, explain:"Anchor early, press back.", strand:"pull"},
    quiz:[
      {stem:"A flat-hand downward sweep makes you…", options:[{label:"Rise up instead of moving forward"},{label:"Move forward faster"},{label:"Sink"}], answer:0, explain:"Downward press = upward body."},
      {stem:"Why include the forearm in the paddle?", options:[{label:"It roughly doubles the surface pressing water"},{label:"It protects the shoulder"},{label:"It makes the stroke slower"}], answer:0, explain:"More paddle = more anchor."},
    ],
  },
  {
    id:"kick", title:"The kick: from the hip, like a whip", short:"Hip-driven kick",
    claim:"The flutter kick is a small, fast motion driven from the hip with relaxed knees and pointed toes — it balances the body more than it propels it.",
    needs:["water"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Beginners kick from the knee — big, slow, splashing — and burn out in a length. The efficient flutter kick is *small*: driven from the hip, the leg acting like a whip, knee relaxing, toes pointed, ankles loose.",
        "The honest truth about the kick: at moderate speeds it contributes maybe 10–15% of propulsion. Its bigger jobs are **balance** — countering the roll and keeping the hips up — and **body position** — a gentle kick keeps the legs from sinking between strokes.",
        "The feel: your feet should barely break the surface, making a small continuous *boil* behind you. If you hear splashing, you're kicking air, not water.",
      ]},
      {kind:"visual", visual:"frame", opts:{label:"flutter, from the hip", sub:"small, fast, quiet — the boil, not the splash"}, claim:"Kick water, not air: the splash is wasted energy leaving the water."},
      {kind:"example", title:"The whip, felt",
        setup:"Hold the wall, face down, legs extended behind you.",
        steps:[
          {text:"Kick from the **hip** — the whole leg moves as one unit, knee barely bending.", why:"Hip-driven: big muscles, small motion."},
          {text:"Let the **ankle go loose** so the foot flicks at the end of each beat — the whip's tip.", why:"Loose ankle = free speed at the end of the whip."},
          {text:"Point the toes. The water should **boil**, not splash.", why:"Splash = air = no grip."},
        ]},
      {kind:"practice", make:()=>({text:`Drill — Vertical kick: tread water in the deep end, hands on the surface, and kick for 30 seconds. Hands dry = good rhythm. 3 rounds. Type done.`, answer:"done", solution:"Vertical kicking is the fastest way to build a hip-driven beat — the water tells you immediately if you're kicking from the knee."}),
        check:(v,p)=>v.trim().toLowerCase().startsWith("d")||v.trim().toLowerCase().startsWith("y"), placeholder:"type done",
        hint:"Hips forward, knees soft, toes pointed — hands stay dry.", hintOnWrong:"If your hands got wet, you're knee-kicking; bend less, whip more."},
      {kind:"talk", prompt:"Why does the kick matter more for balance than propulsion? What would happen with no kick at all?", expert:"Without a kick, the legs sink between strokes and the whole line breaks. A light, constant kick keeps the legs at the surface — its propulsion is a bonus on top of its balance job."},
    ],
    verify:{stem:"The flutter kick is driven from…", options:[{label:"The hip"},{label:"The knee"},{label:"The ankle only"}], answer:0, explain:"Whip from the hip.", strand:"water"},
    quiz:[
      {stem:"Splash at the surface means…", options:[{label:"You're kicking air — wasted motion"},{label:"Maximum propulsion"},{label:"The kick is working"}], answer:0, explain:"Kick water, not air."},
      {stem:"The kick's biggest job is…", options:[{label:"Balancing the body line"},{label:"Most of the propulsion"},{label:"Warming the water"}], answer:0, explain:"Balance first, propulsion second."},
    ],
  },
  {
    id:"stroke", title:"Putting it together: the whole stroke", short:"The whole stroke",
    claim:"The full stroke is the line plus the roll plus the catch, chained: reach, catch, press, recover — with the breath folded into the roll.",
    needs:["pull"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Now chain the pieces. One arm cycle: **reach** long (hand enters past the head, fingers first), **catch** (set the forearm, elbow high), **press** (water backward past the hip), **recover** (relaxed arm swings forward, elbow leading, fingers trailing near the surface).",
        "The other arm is one beat behind — when one hand enters, the other is pressing. The body rolls side to side with each reach, and the breath lives inside that roll, every third stroke if you're bilateral.",
        "The whole stroke's rhythm is the thing to feel: long, quiet, patient. Speed in swimming is mostly *slipperiness* — the fastest swimmers look like they're swimming in slow motion, because they are: long line, anchored catch, no splash, no rush.",
      ]},
      {kind:"visual", visual:"catch", opts:{}, claim:"Reach → catch → press → recover. The roll carries the breath; the line never breaks."},
      {kind:"example", title:"The chain, one cycle",
        setup:"From the glide, right arm extended.",
        steps:[
          {text:"Right hand enters past the head, **reaches** 2 cm further, then **catches** — forearm set, elbow high.", why:"Reach = length; catch = anchor."},
          {text:"Press the water back past the hip as the **body rolls right**; the head turns with the roll — **breathe** if it's the third stroke.", why:"The press and the roll are one motion."},
          {text:"Recover the right arm, elbow high, as the **left arm reaches and catches** — the chain continues.", why:"Never two pulls at once; always one anchor."},
        ]},
      {kind:"practice", make:()=>({text:`Drill — 6-kick switch: 6 kicks on your side (bottom arm extended), one stroke, 6 kicks on the other side. 200 m total. Type done.`, answer:"done", solution:"The 6-kick switch is the whole stroke in slow motion: line, roll, breath, anchor — each held long enough to feel."}),
        check:(v,p)=>v.trim().toLowerCase().startsWith("d")||v.trim().toLowerCase().startsWith("y"), placeholder:"type done",
        hint:"Long side position first — the stroke is just the switch.", hintOnWrong:"If it fell apart, go back to the side-kick drill: the switch is only as good as the position it starts from."},
      {kind:"talk", prompt:"Why do the fastest swimmers look slow? What's the physics of 'slipperiness'?", expert:"At the water's densities, drag grows with the square of speed — a thrashing stroke makes waves that push back. The efficient stroke keeps the line long and the catch anchored, so more of each press becomes forward motion instead of splash. Smooth is fast because smooth is quiet."},
    ],
    verify:{stem:"The stroke cycle is…", options:[{label:"Reach, catch, press, recover"},{label:"Catch, splash, kick, recover"},{label:"Pull, push, pause, pray"}], answer:0, explain:"One chain.", strand:"pull"},
    quiz:[
      {stem:"The breath lives…", options:[{label:"Inside the body roll, every 3rd stroke"},{label:"At the wall only"},{label:"Between kicks"}], answer:0, explain:"Roll carries the breath."},
      {stem:"Smooth is fast because…", options:[{label:"Less splash = more press becomes forward motion"},{label:"Slow strokes cover more distance"},{label:"Water is thinner at speed"}], answer:0, explain:"Quiet water is gripped water."},
    ],
  },
  ],
};
