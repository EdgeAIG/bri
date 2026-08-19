/* ALVAR · music — Reading Rhythm */
export const path = {
  id:"reading-rhythm", title:"Music: Reading Rhythm", subject:"music", icon:"♪",
  tagline:"Notes are just boxes on a timeline. Subdivision, meter, syncopation — heard, not just seen.",
  goal:"Look at any rhythm in 4/4 and hear it — clap it, count it, write it.",
  level:"Foundations", time:"2–3 hours",
  skills:["Notes","Beats","Subdivision","Meter","Syncopation"],
  status:"ready", credit:"Hand-taught for ALVAR · every rhythm is synthesized in your browser",

  probe:{ strands:[
    {id:"beat", label:"beat & meter", afterKnown:"The pulse is yours.", afterWrong:"We'll start by finding the pulse.",
      questions:[
        {stem:"A steady beat is…", options:[
          {label:"The regular pulse you tap your foot to", desc:"the clock of the music"},
          {label:"The melody", desc:"melody rides on the beat"},
          {label:"How loud the music is", desc:"that's dynamics"},
        ], answer:0, explain:"The beat is the underlying pulse; everything else is organized around it."},
        {stem:"“4/4” means…", options:[
          {label:"Four beats per measure, quarter note gets one beat", desc:"4 beats, quarter = 1"},
          {label:"Four beats per second", desc:"tempo is separate"},
          {label:"Four notes per song", desc:"a measure, not a song"},
        ], answer:0, explain:"The top number counts the beats; the bottom names the beat unit."},
      ]},
    {id:"subdiv", label:"subdivision", afterKnown:"Splitting beats evenly — ready.", afterWrong:"Subdivision will be built as the beat's even split.",
      questions:[
        {stem:"Two eighth notes fit…", options:[
          {label:"Inside one beat (in simple meter)", desc:"1-and"},
          {label:"Inside two beats", desc:"that's half notes' territory"},
          {label:"Inside half a beat", desc:"that's sixteenths"},
        ], answer:0, explain:"In simple meter the beat splits into two eighths: “1-and”."},
      ]},
    {id:"notation", label:"notation", afterKnown:"Note names and values are familiar.", afterWrong:"We'll read notes as boxes on a timeline.",
      questions:[
        {stem:"A whole note lasts…", options:[
          {label:"Four beats in 4/4", desc:"the whole measure"},
          {label:"One beat", desc:"that's a quarter note"},
          {label:"Half a beat", desc:"that's an eighth"},
        ], answer:0, explain:"Whole = the whole measure in 4/4."},
      ]},
  ]},

  nodes:[
  {
    id:"beat", title:"The beat: the clock under the music", short:"Find the pulse",
    claim:"The beat is the regular pulse — in 4/4, four beats per measure — and every rhythm is a pattern of sound and silence laid on that pulse.",
    needs:["beat"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Before notes, the **pulse**. Music organizes time around a steady beat — the clock you tap your foot to. In **4/4**, each measure holds four beats, and the first beat of each measure carries a slight natural weight: ONE-two-three-four, ONE-two-three-four.",
        "Notes are boxes on that timeline: a **whole note** fills all four beats; a **half note** takes two; a **quarter note** takes one. The note tells you *how long to sound*; the beat tells you *when the slots are*.",
        "Hearing is the goal: when you look at a rhythm, you should *hear* the pulse underneath and the pattern on top of it — before you count a single number.",
      ]},
      {kind:"visual", visual:"rhythm", opts:{beats:4, pattern:"𝅘𝅥 𝅘𝅥 𝅘𝅥 𝅘𝅥", sub:1}, claim:"Four boxes, four beats: ONE-two-three-four. Tap your foot on every box edge.", audio:{bpm:80, beats:4}},
      {kind:"example", title:"Counting what you hear",
        setup:"A rhythm of four quarter notes in 4/4.",
        steps:[
          {text:"Each quarter note occupies exactly one beat: **1 2 3 4**.", why:"Quarter = one beat in 4/4."},
          {text:"Feel the weight on 1: **ONE**-two-three-four.", why:"The downbeat anchors the measure."},
          {text:"Clap the pattern, tap the pulse — they coincide here, which makes it the easiest rhythm there is.", why:"Pattern = pulse, when all notes are quarters."},
        ]},
      {kind:"practice", make:()=>{ const p=["𝅘𝅥 𝅘𝅥 𝅘𝅥 𝅘𝅥","𝅝","𝅗𝅥 𝅗𝅥","𝅘𝅥 𝅘𝅥 𝅝"][Math.floor(Math.random()*4)]; const a=p==="𝅝"?4:p==="𝅗𝅥 𝅗𝅥"?4:p==="𝅘𝅥 𝅘𝅥 𝅘𝅥 𝅘𝅥"?4:4; return {text:`In 4/4, how many beats does this rhythm fill: ${p}`, answer:String(a), solution:`it fills the whole measure: ${a} beats`}; },
        check:(v,p)=>v.trim()===p.answer, placeholder:"number",
        hint:"Count the note values: whole=4, half=2, quarter=1.", hintOnWrong:"Add the durations: they should total the measure."},
      {kind:"talk", prompt:"Why does the first beat of the measure feel heavier? What's it for?", expert:"The downbeat is the measure's anchor — the brain uses it to keep place in the cycle. It's why conductors emphasize beat 1 and why dancers reset their weight there."},
    ],
    verify:{stem:"A quarter note in 4/4 lasts…", options:[{label:"One beat"},{label:"Four beats"},{label:"Half a beat"}], answer:0, explain:"Quarter = ¼ of the measure.", strand:"beat"},
    quiz:[
      {stem:"4/4 means…", options:[{label:"4 beats per measure, quarter = 1 beat"},{label:"4 beats per second"},{label:"4 notes total"}], answer:0, explain:"Top = count, bottom = unit."},
      {stem:"A half note lasts…", options:[{label:"2 beats"},{label:"1 beat"},{label:"3 beats"}], answer:0, explain:"Half the measure."},
    ],
  },
  {
    id:"subdivide", title:"Subdivision: splitting the beat", short:"1-and-2-and",
    claim:"The beat splits evenly — into two eighths in simple meter — and subdivision is the microscope that makes rhythm readable.",
    needs:["beat","subdiv"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Most rhythm is *inside* the beat. Split each beat in two and you get **eighth notes**: count “1-and-2-and-3-and-4-and”. Split again — **sixteenths**: “1-e-and-a”. The subdivision is the microscope of rhythm: it shows where every note sits inside the beat.",
        "The counting syllables aren't decoration — they're the technique. If you can say the subdivision at a steady pulse, you can place any note exactly: a note that starts on “and” is an eighth off the beat; one on “a” is a late sixteenth.",
        "Hear it before you see it: “1-and” is the sound of a beat splitting in half — like the second hand of a clock with a tick in the middle.",
      ]},
      {kind:"visual", visual:"rhythm", opts:{beats:4, pattern:"𝅘𝅥 𝅘𝅥𝅮 𝅘𝅥𝅮 𝅘𝅥 𝅘𝅥𝅮 𝅘𝅥𝅮", sub:2}, claim:"Each beat splits into two eighth-note boxes: 1-and-2-and-3-and-4-and.", audio:{bpm:90, beats:4, duration:2.2}},
      {kind:"example", title:"Reading eighths",
        setup:"Pattern: quarter, two eighths, quarter, two eighths.",
        steps:[
          {text:"Beat 1: **quarter** — sound for the whole beat.", why:"One box."},
          {text:"Beat 2: **two eighths** — “2-and”.", why:"The beat split in half."},
          {text:"Count the whole thing: **1, 2-and, 3, 4-and** — and clap it.", why:"The count *is* the rhythm."},
        ]},
      {kind:"practice", make:()=>{ const r=Math.floor(Math.random()*3); const pats=[["𝅘𝅥𝅮 𝅘𝅥𝅮 𝅘𝅥 𝅘𝅥𝅮 𝅘𝅥𝅮 𝅘𝅥","1-and, 2, 3-and, 4"],["𝅘𝅥 𝅘𝅥𝅮 𝅘𝅥𝅮 𝅘𝅥𝅮 𝅘𝅥𝅮 𝅘𝅥","1, 2-and, 3-and, 4"],["𝅘𝅥𝅮 𝅘𝅥𝅮 𝅘𝅥𝅮 𝅘𝅥𝅮 𝅘𝅥 𝅘𝅥","1-and, 2-and, 3, 4"]]; const [p,c]=pats[r]; return {text:`Count this rhythm aloud (eighths split the beat): ${p}`, answer:c, solution:`${c}`}; },
        check:(v,p)=>v.trim().replace(/\s/g,"")===p.answer.replace(/\s/g,""), placeholder:"like 1-and, 2, 3-and, 4",
        hint:"Say the beat numbers and 'and' for every eighth.", hintOnWrong:"Write the count under each note: quarters get a number, eighths share a number-and."},
      {kind:"talk", prompt:"Why does counting with syllables beat counting with numbers alone?", expert:"Syllables give every subdivision slot a name you can *say in time* — the tongue becomes a metronome. Numbers alone leave the eighth's slot unnamed, so the rhythm stays fuzzy."},
    ],
    verify:{stem:"In simple meter, one beat splits into…", options:[{label:"Two eighths"},{label:"Three eighths"},{label:"Four quarters"}], answer:0, explain:"1-and.", strand:"subdiv"},
    quiz:[
      {stem:"“1-and-2” describes…", options:[{label:"Two eighths then a quarter"},{label:"Three quarters"},{label:"One whole note"}], answer:0, explain:"Beat 1 splits; beat 2 is whole."},
      {stem:"A note on “and” starts…", options:[{label:"Half a beat after the downbeat"},{label:"On the downbeat"},{label:"Before the measure"}], answer:0, explain:"The midpoint of the beat."},
    ],
  },
  {
    id:"meter", title:"Meter: the weight pattern", short:"Strong and weak",
    claim:"Meter is the recurring pattern of strong and weak beats — in 4/4: strong, weak, medium, weak — and it shapes how a rhythm feels.",
    needs:["beat"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Not all beats are equal. Meter is the *accent pattern* cycling through the measures: in **4/4** it's **strong, weak, medium, weak** — ONE-two-three-four. In **3/4** (waltz) it's strong, weak, weak: ONE-two-three.",
        "The meter is why the same eight notes feel different over 3 vs 4: the weights under them change. Feel comes from meter, not from notes.",
        "When you read a rhythm, first name the meter, then place the notes in it, then let the weights do their work. Reading rhythm is 10% note values and 90% feeling the weight cycle.",
      ]},
      {kind:"visual", visual:"rhythm", opts:{beats:3, pattern:"𝅘𝅥 𝅘𝅥 𝅘𝅥", sub:1}, claim:"3/4: ONE-two-three. The waltz's gentle lopsidedness is the meter.", audio:{bpm:96, beats:3}},
      {kind:"example", title:"Same notes, different meters",
        setup:"The pattern 𝅘𝅥 𝅘𝅥 𝅘𝅥 played in 4/4, then in 3/4.",
        steps:[
          {text:"In 4/4: **ONE**-two-three, then the next measure starts — the pattern crosses the barline.", why:"4 beats per cycle; the pattern is 3 long, so it shifts."},
          {text:"In 3/4: **ONE**-two-three, ONE-two-three — the pattern locks to the measure.", why:"3 beats per cycle; pattern and meter agree."},
          {text:"Feel the difference: the same notes, different home.", why:"Meter is the furniture the notes sit on."},
        ]},
      {kind:"practice", make:()=>{ const m=["4/4","3/4"][Math.floor(Math.random()*2)]; const w=m==="4/4"?"strong, weak, medium, weak":"strong, weak, weak"; return {text:`In ${m}, the accent pattern is…`, answer:w, solution:`${w}`}; },
        check:(v,p)=>v.trim().toLowerCase().startsWith(p.answer.slice(0,6)), placeholder:"e.g. strong, weak, medium, weak",
        hint:"4/4 = S-w-m-w; 3/4 = S-w-w.", hintOnWrong:"Count the beats and mark which feel heavier."},
      {kind:"talk", prompt:"Why does the same melody feel different in 3/4 than 4/4? What exactly changes?", expert:"Only the weight cycle under it: where the strong beat lands relative to the notes. The notes are the same; their *home* in the accent pattern isn't — and the brain reads weight before pitch."},
    ],
    verify:{stem:"In 4/4 the beats feel…", options:[{label:"Strong, weak, medium, weak"},{label:"Strong, strong, strong, strong"},{label:"Weak, weak, weak, strong"}], answer:0, explain:"The 4/4 weight cycle.", strand:"beat"},
    quiz:[
      {stem:"3/4 is the meter of…", options:[{label:"The waltz"},{label:"The march"},{label:"The lullaby only"}], answer:0, explain:"ONE-two-three.", strand:"beat"},
      {stem:"Beat 3 in 4/4 carries…", options:[{label:"Medium weight"},{label:"The strongest weight"},{label:"No weight"}], answer:0, explain:"Medium — the half-measure anchor."},
    ],
  },
  {
    id:"syncopation", title:"Syncopation: the accent that defies the meter", short:"Off-beat life",
    claim:"Syncopation accents the weak parts of the beat — and the tension of the weight pattern fighting itself is where rhythm gets its life.",
    needs:["beat"], prereqs:[],
    sections:[
      {kind:"prose", paras:[
        "Once the weight pattern is in your bones, you can *play against it*. **Syncopation** puts the accent where the meter expects rest — on the “and”, on beat 2's shadow, on the off-beat. The listener's body expects ONE; the music lands on “and”; the surprise is the groove.",
        "The most common syncopation in the world: the **backbeat** — accents on 2 and 4 in 4/4 (rock, pop, funk). The downbeat stays on 1, but the *energy* lives on 2 and 4.",
        "Reading syncopation is simple once subdivision is fluent: a note tied across a beat, or an accent on an “and”, is syncopation. Feel it first: say the pulse, then displace the clap off it.",
      ]},
      {kind:"visual", visual:"rhythm", opts:{beats:4, pattern:"𝅘𝅥 (𝅘𝅥𝅮𝅘𝅥𝅮) 𝅘𝅥 (𝅘𝅥𝅮𝅘𝅥𝅮) — accent the “ands”", sub:2}, claim:"The backbeat: energy on 2 and 4 — the meter says one thing, the music says another.", audio:{bpm:100, beats:4, duration:2.4}},
      {kind:"example", title:"Hearing the push",
        setup:"Count “1-and-2-and-3-and-4-and”, clapping only the “ands”.",
        steps:[
          {text:"Say the pulse steadily: **1 2 3 4**.", why:"The meter's skeleton."},
          {text:"Clap on the “ands” instead: the claps land *between* your foot taps.", why:"The displacement is the syncopation."},
          {text:"Notice the pull: your body wants to clap on the downbeats. Resisting that pull *is* the groove.", why:"Tension between expectation and event."},
        ]},
      {kind:"practice", make:()=>{ const r=Math.floor(Math.random()*2); const [p,c]=r?["𝅘𝅥𝅮 𝅘𝅥 𝅘𝅥𝅮 𝅘𝅥𝅮 𝅘𝅥 𝅘𝅥𝅮","and-2-and, and-4-and — the backbeat claps"]:["𝅘𝅥 (𝅘𝅥𝅮𝅘𝅥𝅮) (𝅘𝅥𝅮𝅘𝅥𝅮) 𝅘𝅥","1, and-2-and, and-3-and, 4"]; return {text:`Clap this rhythm and name where the syncopated accents fall: ${p}`, answer:c.split("—")[0].trim(), solution:c}; },
        check:(v,p)=>v.trim().length>3, placeholder:"e.g. on the ands of 2 and 4",
        hint:"Where do the claps land relative to your foot taps?", hintOnWrong:"Clap the pattern; the claps that fall between foot-taps are the syncopation."},
      {kind:"talk", prompt:"Why does syncopation feel like 'groove' rather than 'mistake'? What makes the tension pleasurable?", expert:"The brain predicts the meter's weights; syncopation delivers energy where prediction said rest, and the small surprise — resolved by the steady pulse underneath — reads as life. Groove is prediction, violated on time."},
    ],
    verify:{stem:"A backbeat accents…", options:[{label:"Beats 2 and 4 in 4/4"},{label:"Beat 1 only"},{label:"The half notes"}], answer:0, explain:"Energy off the downbeat.", strand:"beat"},
    quiz:[
      {stem:"Syncopation accents…", options:[{label:"The weak parts of the beat"},{label:"Only the downbeat"},{label:"The last measure"}], answer:0, explain:"Against the meter's weights."},
      {stem:"To read syncopation fluently you need…", options:[{label:"Fluent subdivision"},{label:"A louder metronome"},{label:"Faster music"}], answer:0, explain:"Subdivision is the microscope."},
    ],
  },
  ],
};
