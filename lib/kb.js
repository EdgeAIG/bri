/* ─────────────────────────────────────────────────────────────
   ALVAR · kb.js — curated local knowledge base.
   Powers "learn anything" when Wikipedia is unreachable (offline
   / sandboxed). Each entry mirrors the outline shape: nodes with
   depth + anchor facts with sources. Curated by hand; the UI
   always labels the source honestly ("ALVAR curated base" vs
   "Wikipedia, live").
   ───────────────────────────────────────────────────────────── */
"use strict";

const KB = [
{
  topic:"special relativity", title:"Special relativity",
  summary:"Special relativity is the physics of fast motion: the laws of physics are the same in every inertial frame, and the speed of light in vacuum is the same for all inertial observers. From those two postulates, space and time measurements become frame-dependent — moving clocks run slow, moving lengths contract — and the spacetime interval is the invariant that survives every change of frame.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"Frames of reference and events", depth:1},
    {title:"The invariance of light speed", depth:1},
    {title:"Time dilation and the light clock", depth:1},
    {title:"Length contraction", depth:1},
    {title:"Relativity of simultaneity", depth:1},
    {title:"The spacetime interval", depth:1},
    {title:"E and B: one electromagnetic field", depth:1},
    {title:"Mass-energy equivalence", depth:1},
    {title:"Lorentz transformations", depth:1},
  ],
  facts:[
    {nodeId:"frames-of-reference-and-events", text:"An inertial frame is one in which a free body moves uniformly; every experiment done in one inertial frame gives the same result when repeated in another moving uniformly relative to it."},
    {nodeId:"the-invariance-of-light-speed", text:"The second postulate: the speed of light in vacuum has the same value c in all inertial frames, independent of the motion of the source or the observer."},
    {nodeId:"time-dilation-and-the-light-clock", text:"A clock moving relative to an observer ticks slower by the factor gamma = 1/sqrt(1-v²/c²); at v = 0.6c, gamma = 1.25, so the moving clock runs 25% slow."},
    {nodeId:"length-contraction", text:"Objects moving relative to an observer are measured shorter along the direction of motion by the same factor gamma — at 0.6c, a meter stick measures 0.8 m."},
    {nodeId:"relativity-of-simultaneity", text:"Two events simultaneous in one inertial frame are generally not simultaneous in another — there is no absolute 'now' shared by all observers."},
    {nodeId:"the-spacetime-interval", text:"The quantity Δs² = c²Δt² − Δx² is invariant under Lorentz transformations: all inertial observers agree on it, even when they disagree on Δt and Δx separately."},
    {nodeId:"e-and-b-one-electromagnetic-field", text:"The electric and magnetic fields are components of one electromagnetic field; a boost mixes them, so a purely electric field in one frame has both E and B components in another."},
    {nodeId:"mass-energy-equivalence", text:"The energy of a body at rest is E = mc²; total energy of a moving body is E = γmc², which includes its kinetic energy."},
  ],
  source:"ALVAR curated knowledge base (standard relativity textbook content)",
},
{
  topic:"photosynthesis", title:"Photosynthesis",
  summary:"Photosynthesis is the process by which plants, algae, and some bacteria convert light energy into chemical energy, producing glucose from carbon dioxide and water and releasing oxygen. It runs in two linked stages — the light-dependent reactions that capture light into ATP and NADPH, and the Calvin cycle that uses them to fix carbon dioxide into sugar.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"What photosynthesis is for", depth:1},
    {title:"Chloroplasts: the factory", depth:1},
    {title:"Light-dependent reactions", depth:1},
    {title:"The Calvin cycle", depth:1},
    {title:"Photosystems and the electron chain", depth:1},
    {title:"C3, C4, and CAM plants", depth:1},
    {title:"Limits: light, water, CO2", depth:1},
  ],
  facts:[
    {nodeId:"what-photosynthesis-is-for", text:"Photosynthesis converts light energy into chemical energy stored in glucose: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂."},
    {nodeId:"chloroplasts-the-factory", text:"The chloroplast has an inner membrane system of thylakoid discs (where the light reactions happen) surrounded by stroma fluid (where the Calvin cycle runs)."},
    {nodeId:"light-dependent-reactions", text:"Light energy splits water (photolysis), releasing O₂, and drives the production of ATP and NADPH via the electron transport chain."},
    {nodeId:"the-calvin-cycle", text:"The Calvin cycle fixes CO₂ into 3-carbon sugars using ATP and NADPH from the light reactions; it does not need light directly, so it is called the dark reactions."},
    {nodeId:"photosystems-and-the-electron-chain", text:"Photosystem II uses light to split water; electrons pass through the transport chain to photosystem I, which boosts them again for NADPH production."},
    {nodeId:"c3-c4-and-cam-plants", text:"C4 and CAM plants concentrate CO₂ before the Calvin cycle to avoid photorespiration in hot, dry conditions."},
  ],
  source:"ALVAR curated knowledge base (standard biology textbook content)",
},
{
  topic:"supply and demand", title:"Supply and demand",
  summary:"Supply and demand is the core model of market economics: the quantity buyers want (demand) and the quantity sellers offer (supply) determine the market price. At the equilibrium price the two quantities match; shortages and surpluses push price toward it. Shifts of either curve — not movements along it — are what change the equilibrium.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"Demand: willingness to buy", depth:1},
    {title:"Supply: willingness to sell", depth:1},
    {title:"Equilibrium price", depth:1},
    {title:"Shifts vs movements", depth:1},
    {title:"Elasticity", depth:1},
    {title:"Price controls", depth:1},
  ],
  facts:[
    {nodeId:"demand-willingness-to-buy", text:"The demand curve slopes downward: as price falls, quantity demanded rises (the law of demand), other things equal."},
    {nodeId:"supply-willingness-to-sell", text:"The supply curve slopes upward: as price rises, quantity supplied rises, because higher prices make production profitable for more producers."},
    {nodeId:"equilibrium-price", text:"Equilibrium is the price at which quantity demanded equals quantity supplied; at any other price a shortage or surplus creates pressure that moves price toward equilibrium."},
    {nodeId:"shifts-vs-movements", text:"A change in price moves along the curve; a change in an outside factor (income, tastes, input costs) shifts the whole curve and changes the equilibrium itself."},
    {nodeId:"elasticity", text:"Elasticity measures how strongly quantity responds to price; inelastic goods (insulin, salt) change little when price changes, elastic ones (luxuries) change a lot."},
    {nodeId:"price-controls", text:"A price ceiling below equilibrium creates persistent shortage; a price floor above equilibrium creates persistent surplus — the market's self-correction is blocked."},
  ],
  source:"ALVAR curated knowledge base (standard economics textbook content)",
},
{
  topic:"the french revolution", title:"French Revolution",
  summary:"The French Revolution (1789–1799) overthrew the absolute monarchy, abolished feudal privileges, and remade French society around citizenship and rights — before collapsing into the Terror and ending under Napoleon. Its causes were fiscal crisis, Enlightenment ideas, and a rigid social order; its legacy is modern democratic politics.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"The Old Regime's structure", depth:1},
    {title:"Fiscal crisis, 1788–89", depth:1},
    {title:"1789: the Estates-General and the Bastille", depth:1},
    {title:"The Declaration of Rights", depth:1},
    {title:"The Terror, 1793–94", depth:1},
    {title:"Thermidor and Napoleon", depth:1},
    {title:"Legacy", depth:1},
  ],
  facts:[
    {nodeId:"the-old-regimes-structure", text:"French society was divided into three estates: clergy, nobility, and everyone else — the Third Estate paid most taxes while the first two held most privileges."},
    {nodeId:"fiscal-crisis-1788-89", text:"By 1788 the crown faced bankruptcy from war debts (including the American war) and could not tax the privileged estates; Louis XVI was forced to call the Estates-General for the first time since 1614."},
    {nodeId:"1789-the-estates-general-and-the-bastille", text:"The Third Estate declared itself the National Assembly in June 1789; on July 14 the Paris crowd stormed the Bastille, and rural revolts (the Great Fear) followed in the countryside."},
    {nodeId:"the-declaration-of-rights", text:"The Declaration of the Rights of Man and of the Citizen (August 1789) proclaimed liberty, equality, property, and popular sovereignty — the founding text of modern French republicanism."},
    {nodeId:"the-terror-1793-94", text:"From September 1793 to July 1794 the Committee of Public Safety under Robespierre executed tens of thousands of suspected enemies of the revolution in the Terror."},
    {nodeId:"thermidor-and-napoleon", text:"Robespierre fell on 9 Thermidor (July 1794); after a turbulent Directory, Napoleon Bonaparte seized power in the coup of 18 Brumaire (November 1799)."},
  ],
  source:"ALVAR curated knowledge base (standard history textbook content)",
},
{
  topic:"machine learning", title:"Machine learning",
  summary:"Machine learning is the branch of AI where programs improve at a task from experience rather than being explicitly programmed: a model learns patterns from data, guided by a loss function that measures error. The core loop is the same across the field — predict, measure the error, adjust the parameters to reduce it — from linear regression to deep neural networks.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"Learning = improving from data", depth:1},
    {title:"Features, labels, and loss", depth:1},
    {title:"Gradient descent: the adjuster", depth:1},
    {title:"Overfitting and generalization", depth:1},
    {title:"Supervised vs unsupervised", depth:1},
    {title:"Neural networks", depth:1},
    {title:"Where the field stands", depth:1},
  ],
  facts:[
    {nodeId:"learning-improving-from-data", text:"Machine learning replaces hand-written rules with learned parameters: the program's behavior is the result of optimizing on examples."},
    {nodeId:"features-labels-and-loss", text:"In supervised learning the model maps features (inputs) to labels (outputs); the loss function measures how wrong its predictions are and is what the training minimizes."},
    {nodeId:"gradient-descent-the-adjuster", text:"Gradient descent updates parameters in the direction that most reduces the loss, using the gradient — the slope of the loss with respect to each parameter."},
    {nodeId:"overfitting-and-generalization", text:"Overfitting is when the model memorizes the training data instead of learning the pattern; generalization — performance on unseen data — is the real goal, protected by validation sets and regularization."},
    {nodeId:"supervised-vs-unsupervised", text:"Supervised learning trains on labeled examples; unsupervised learning finds structure (clusters, dimensions) in unlabeled data."},
    {nodeId:"neural-networks", text:"A neural network is layers of simple units whose weighted sums feed nonlinear activations; deep networks compose many such layers to learn hierarchical features."},
  ],
  source:"ALVAR curated knowledge base (standard ML textbook content)",
},
{
  topic:"stoicism", title:"Stoicism",
  summary:"Stoicism is an ancient Greek and Roman philosophy of living well: some things are up to us (judgments, choices, actions), most are not (health, wealth, reputation, other people). The discipline is to care only about what is up to us, so that fortune cannot touch the core of your character. Its modern revival (journaling, negative visualization, the view from above) is a practical toolkit for resilience.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"The dichotomy of control", depth:1},
    {title:"Judgments shape experience", depth:1},
    {title:"Negative visualization", depth:1},
    {title:"The view from above", depth:1},
    {title:"The four virtues", depth:1},
    {title:"Daily practices", depth:1},
  ],
  facts:[
    {nodeId:"the-dichotomy-of-control", text:"Epictetus: 'Some things are up to us, and some are not.' Distress comes from treating what is not up to us as though it were."},
    {nodeId:"judgments-shape-experience", text:"Stoics hold that events are indifferent; what matters is the judgment we add to them — the same event can be training or catastrophe depending on the lens."},
    {nodeId:"negative-visualization", text:"Marcus Aurelius and the Stoics practiced imagining loss (of things, people, status) in advance — not to fear it, but to appreciate what exists and to be ready."},
    {nodeId:"the-four-virtues", text:"The Stoic virtues are wisdom, justice, courage, and self-control — the four excellences of character that no fortune can take away."},
    {nodeId:"daily-practices", text:"The Stoics used journaling (Marcus's Meditations), morning and evening reflection, and the phrase 'this is the obstacle that trains me' to convert setbacks into practice."},
  ],
  source:"ALVAR curated knowledge base (primary texts: Epictetus, Marcus Aurelius, Seneca)",
},
{
  topic:"guitar chords", title:"Guitar chords",
  summary:"A guitar chord is a set of notes played together; chords are built from scales in thirds, and the guitar's tuning arranges them into moveable shapes. The open chords (C, A, G, E, D and their minors) cover most popular music; barre chords extend the same shapes up the neck, making every key reachable from five shapes.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"What a chord is", depth:1},
    {title:"Major and minor", depth:1},
    {title:"Open chords", depth:1},
    {title:"Barre chords: shapes that travel", depth:1},
    {title:"Strumming and rhythm", depth:1},
    {title:"Chord progressions", depth:1},
  ],
  facts:[
    {nodeId:"what-a-chord-is", text:"A chord is two or more notes sounding together; the basic triad is built from a root, a third, and a fifth — stacked every other scale note."},
    {nodeId:"major-and-minor", text:"Major and minor triads differ in one note, the third: a major third (4 semitones) sounds bright, a minor third (3 semitones) sounds dark."},
    {nodeId:"open-chords", text:"The five essential open shapes are C, A, G, E, and D (the 'CAGED' system); with their minors they cover thousands of songs."},
    {nodeId:"barre-chords-shapes-that-travel", text:"A barre chord uses one finger as a movable nut across all strings; the E and A shapes, barred at any fret, produce every major and minor chord in music."},
    {nodeId:"chord-progressions", text:"Most popular music cycles a few chords from the key: I–V–vi–IV (C–G–Am–F) is the most common progression in Western pop."},
  ],
  source:"ALVAR curated knowledge base (standard guitar method content)",
},
{
  topic:"basketball free throws", title:"Basketball free throws",
  summary:"The free throw is the most practiced shot in basketball — a stationary 15-foot shot with no defense. Success is a repeatable routine: stable base, one motion from legs through the shooting arm, consistent release point and follow-through, and a mental routine that keeps the shot identical under pressure.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"Why free throws are different", depth:1},
    {title:"The base: feet and balance", depth:1},
    {title:"One motion: legs to fingers", depth:1},
    {title:"The release and follow-through", depth:1},
    {title:"The routine under pressure", depth:1},
    {title:"Practice that transfers", depth:1},
  ],
  facts:[
    {nodeId:"why-free-throws-are-different", text:"The free throw is 15 feet from the basket with no defense and no time pressure — the only shot in the game that is identical every time, which makes it pure repetition and routine."},
    {nodeId:"the-base-feet-and-balance", text:"Feet shoulder-width, shooting-side foot slightly forward, knees bent; the shot's power begins in the legs and flows upward — arm-only shots are short and inconsistent."},
    {nodeId:"one-motion-legs-to-fingers", text:"Elite free-throw shooters use one continuous motion: the ball rises with the legs, the elbow aligns under the ball, and the wrist snaps at the top."},
    {nodeId:"the-release-and-follow-through", text:"The ball leaves off the index and middle fingers with backspin; the follow-through holds the wrist cocked like a goose neck, and the elbow finishes above the eye."},
    {nodeId:"the-routine-under-pressure", text:"Consistent pre-shot routines (dribbles, breath, visual target) reduce the effect of pressure by making the shot the same act every time — routine is the antidote to nerves."},
    {nodeId:"practice-that-transfers", text:"Game transfer comes from practicing with a routine and a target under fatigue, not from casual volume — shooting 100 identical, mindful repetitions beats 500 sloppy ones."},
  ],
  source:"ALVAR curated knowledge base (coaching literature on shooting mechanics)",
},
{
  topic:"fermentation", title:"Fermentation",
  summary:"Fermentation is metabolism without oxygen: cells convert sugars into energy while regenerating the coenzymes needed to keep glycolysis running, producing alcohol, acids, or gas as byproducts. It is the oldest biotechnology — bread, beer, wine, yogurt, cheese, and pickles all depend on it — and the same biochemistry runs in our own muscles during hard exercise.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"Why cells ferment", depth:1},
    {title:"Glycolysis: the shared engine", depth:1},
    {title:"Alcohol fermentation", depth:1},
    {title:"Lactic acid fermentation", depth:1},
    {title:"Microbes at work", depth:1},
    {title:"Fermented foods", depth:1},
  ],
  facts:[
    {nodeId:"why-cells-ferment", text:"Fermentation regenerates NAD⁺ from NADH so glycolysis can continue producing ATP when oxygen is absent — it is not about making the byproducts; they are the price of the NAD⁺."},
    {nodeId:"glycolysis-the-shared-engine", text:"Glycolysis splits glucose into two pyruvates, yielding 2 ATP and 2 NADH per glucose — the same first stage in almost all life."},
    {nodeId:"alcohol-fermentation", text:"Yeast converts pyruvate to ethanol and CO₂, regenerating NAD⁺; the CO₂ raises bread and the ethanol is the basis of beer and wine."},
    {nodeId:"lactic-acid-fermentation", text:"Animal cells and some bacteria convert pyruvate to lactate, regenerating NAD⁺; muscle lactate during sprinting is this pathway, not a poison — it is recycled when oxygen returns."},
    {nodeId:"microbes-at-work", text:"Lactobacillus ferments lactose into lactic acid, souring milk into yogurt and preserving vegetables as pickles by lowering pH below spoilage organisms' tolerance."},
  ],
  source:"ALVAR curated knowledge base (standard biochemistry textbook content)",
},
{
  topic:"black holes", title:"Black holes",
  summary:"A black hole is a region of spacetime where gravity is so strong that nothing — not even light — can escape. It forms when a massive star collapses past its Schwarzschild radius; the boundary (the event horizon) is not a surface but a point of no return. Black holes are described by only three properties — mass, charge, and spin — yet they power the brightest objects in the universe (quasars) and were imaged directly in 2019.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"Escape velocity and the horizon", depth:1},
    {title:"How they form", depth:1},
    {title:"The singularity", depth:1},
    {title:"No-hair theorem", depth:1},
    {title:"How we observe them", depth:1},
    {title:"Time near the horizon", depth:1},
  ],
  facts:[
    {nodeId:"escape-velocity-and-the-horizon", text:"The event horizon is the radius at which escape velocity reaches the speed of light; inside it, all future paths lead inward — it is not a physical surface but a point of no return."},
    {nodeId:"how-they-form", text:"Stars above roughly 20 solar masses end their lives in a core collapse; if the remnant exceeds about 3 solar masses, no known force can stop the collapse into a black hole."},
    {nodeId:"the-singularity", text:"General relativity predicts all infalling matter reaches a singularity of infinite density; where quantum gravity intervenes remains the deepest open problem in the subject."},
    {nodeId:"no-hair-theorem", text:"A black hole is described by just three properties — mass, charge, and angular momentum; all other information about what fell in is lost to the outside (the information paradox)."},
    {nodeId:"how-we-observe-them", text:"Black holes are observed indirectly — by orbital motion of stars (Sgr A*), by X-rays from infalling gas, by gravitational waves from mergers — and directly imaged by the Event Horizon Telescope in 2019 (M87) and 2022 (Sgr A*)."},
    {nodeId:"time-near-the-horizon", text:"For a distant observer, a clock falling toward the horizon appears to slow and freeze; the falling clock itself reads normal time — the difference is the relativity of simultaneity at its most extreme."},
  ],
  source:"ALVAR curated knowledge base (standard astrophysics textbook content)",
},
{
  topic:"cognitive biases", title:"Cognitive biases",
  summary:"Cognitive biases are systematic patterns of deviation from rational judgment — not random errors but predictable ones, built from the brain's need for speed. They cluster into families: shortcuts of memory (availability, recency), shortcuts of evidence (confirmation bias, anchoring), and shortcuts of self (overconfidence, sunk cost). Knowing the list is the first skill; the second is building environments that outsmart them.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"Why the brain biases", depth:1},
    {title:"Availability and memory", depth:1},
    {title:"Confirmation bias", depth:1},
    {title:"Anchoring", depth:1},
    {title:"Sunk cost", depth:1},
    {title:"Debiasing in practice", depth:1},
  ],
  facts:[
    {nodeId:"why-the-brain-biases", text:"Biases are heuristics — fast rules that usually work — applied where they don't; they are the cost of the brain's speed, not a defect to be ashamed of."},
    {nodeId:"availability-and-memory", text:"The availability heuristic judges likelihood by ease of recall: plane crashes feel common after news coverage because vivid examples come to mind easily."},
    {nodeId:"confirmation-bias", text:"Confirmation bias is the tendency to seek and weight evidence that supports what we already believe — the most documented bias in the literature, and the hardest to catch in yourself."},
    {nodeId:"anchoring", text:"Anchoring: the first number offered pulls estimates toward it — even when it is arbitrary (Tversky & Kahneman's wheel of fortune experiment)."},
    {nodeId:"sunk-cost", text:"The sunk-cost fallacy is continuing because of what you've already invested, though only the future should decide; it is driven by loss aversion and identity, not arithmetic."},
    {nodeId:"debiasing-in-practice", text:"The effective debiasing moves are environmental: precommit to criteria before seeing evidence, seek the disconfirming case actively, and separate decision from evaluation."},
  ],
  source:"ALVAR curated knowledge base (Kahneman & Tversky literature; standard judgment-and-decision texts)",
},
{
  topic:"jazz improvisation", title:"Jazz improvisation",
  summary:"Jazz improvisation is composing in real time: soloists build melodies over a repeating harmonic structure (the changes), using chord tones as landmarks, tension notes as color, and rhythm as the story. The craft is not 'playing anything' — it is playing the changes with intent, developed through transcription, vocabulary, and the discipline of hearing before playing.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"The changes: harmony as the map", depth:1},
    {title:"Chord tones: the landmarks", depth:1},
    {title:"Tension and release", depth:1},
    {title:"Rhythm as the story", depth:1},
    {title:"Vocabulary: learning the language", depth:1},
    {title:"Hear it, then play it", depth:1},
  ],
  facts:[
    {nodeId:"the-changes-harmony-as-the-map", text:"Jazz standards move through chord progressions (the changes); the soloist's melody is judged against the harmony underneath — right notes, wrong changes, is still wrong."},
    {nodeId:"chord-tones-the-landmarks", text:"Chord tones (root, third, fifth, seventh) are the safe landmarks; the third and seventh define the chord's quality and are the notes the ear tracks most."},
    {nodeId:"tension-and-release", text:"Tension notes (ninths, elevenths, thirteenths, altered tones) create pull; resolution to chord tones releases it — improvisation is the art of pacing that cycle."},
    {nodeId:"vocabulary-learning-the-language", text:"Transcribing solos from recordings is how jazz players build vocabulary — phrases become fluent the way sentences do, by imitation first, invention after."},
    {nodeId:"hear-it-then-play-it", text:"The deepest rule: if you can't sing it, you can't play it. Improvisation is hearing a phrase internally and reproducing it — technique exists to close the gap."},
  ],
  source:"ALVAR curated knowledge base (jazz pedagogy: transcription method, changes theory)",
},
{
  topic:"yoga handstand", title:"Yoga handstand (Adho Mukha Vrksasana)",
  summary:"The handstand is a balance skill built from alignment and drills, not strength alone: a stacked line from hands to hips to feet, a shoulder that opens, and a core that holds the stack. The path goes through wall-supported work, kick-up drills, and balance practice with a spotter — each stage training one piece until the whole pose is quiet.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"The stacked line", depth:1},
    {title:"Shoulder opening and wrist prep", depth:1},
    {title:"The kick-up", depth:1},
    {title:"Wall work: the honest teacher", depth:1},
    {title:"Balance: the quiet adjustments", depth:1},
    {title:"Coming down safely", depth:1},
  ],
  facts:[
    {nodeId:"the-stacked-line", text:"In a handstand the body should stack like a standing line tipped over: wrists, shoulders, hips, and ankles aligned — a banana shape (arched back) is the beginner's main fault."},
    {nodeId:"shoulder-opening-and-wrist-prep", text:"Open shoulders (ears away from arms, slight external rotation) let the weight sit over the hands; wrists need progressive prep — the wrists bear full body weight."},
    {nodeId:"the-kick-up", text:"The kick-up is a hip hinge and push, not a jump: one leg lifts, the other follows, with the arms pressing the floor away — the press is what prevents collapsing."},
    {nodeId:"wall-work-the-honest-teacher", text:"Wall practice (facing away, then facing the wall) builds the line and the press without the fear of falling; the wall is a teacher, not a crutch — gradually reduce its help."},
    {nodeId:"balance-the-quiet-adjustments", text:"Balance in the handstand is finger pressure and tiny hip adjustments — the hands are the feet of the pose, and the hips are the counterweight."},
  ],
  source:"ALVAR curated knowledge base (yoga alignment and gymnastics progressions)",
},
{
  topic:"world war ii", title:"World War II",
  summary:"World War II (1939–1945) was the largest armed conflict in history, fought between the Axis (Germany, Italy, Japan) and the Allies (Britain, the USSR, the United States, China, and others). It began with Germany's invasion of Poland, became global with the Axis attack on the USSR and Pearl Harbor, and ended with the surrender of Germany and Japan — after the Holocaust, the atomic bombings, and tens of millions of deaths. Its settlements created the UN, the Cold War, and the postwar world order.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"The causes: 1919–1939", depth:1},
    {title:"1939–1941: the Axis tide", depth:1},
    {title:"1941: the war becomes global", depth:1},
    {title:"1942–1943: the turning points", depth:1},
    {title:"The Holocaust", depth:1},
    {title:"1944–1945: the end", depth:1},
    {title:"The postwar order", depth:1},
  ],
  facts:[
    {nodeId:"the-causes-1919-1939", text:"The war grew from the punitive Versailles settlement, the Depression, Japanese expansion in Asia, and the appeasement of Hitler's demands in the 1930s."},
    {nodeId:"1939-1941-the-axis-tide", text:"Germany invaded Poland on 1 September 1939; by mid-1941 it controlled most of Europe, and the Battle of Britain (1940) was the first major Allied check."},
    {nodeId:"1941-the-war-becomes-global", text:"Germany invaded the Soviet Union in June 1941; Japan attacked Pearl Harbor in December 1941, bringing the United States into the war and making it truly global."},
    {nodeId:"1942-1943-the-turning-points", text:"The turning points came in 1942–43: Stalingrad broke the German army in the east, Midway broke Japanese naval power in the Pacific, and the Allies landed in North Africa and Italy."},
    {nodeId:"the-holocaust", text:"Under Nazi occupation, some six million Jews and millions of others — Roma, disabled people, Slavs, political prisoners — were murdered in the Holocaust, the systematic genocide of the war."},
    {nodeId:"1944-1945-the-end", text:"The Allies landed in Normandy in June 1944; Germany surrendered in May 1945, and Japan surrendered in August 1945 after the atomic bombings of Hiroshima and Nagasaki."},
    {nodeId:"the-postwar-order", text:"The war's settlements created the United Nations, divided Germany and Europe (the Cold War), and established the US–Soviet superpower rivalry that shaped the next half century."},
  ],
  source:"ALVAR curated knowledge base (standard history textbook content)",
},
{
  topic:"python programming", title:"Python programming",
  summary:"Python is a general-purpose programming language designed for readability: indentation defines structure, names bind to values, and a large standard library covers most everyday tasks. Its mental model is small — values and names, functions as recipes, loops and collections — and that small model scales from one-liners to machine-learning systems.",
  nodes:[
    {title:"The big picture", depth:1},
    {title:"Names and values", depth:1},
    {title:"Types: the kinds of values", depth:1},
    {title:"Functions: named recipes", depth:1},
    {title:"Loops and flow", depth:1},
    {title:"Lists and dicts", depth:1},
    {title:"Modules and the standard library", depth:1},
    {title:"Errors as clues", depth:1},
  ],
  facts:[
    {nodeId:"names-and-values", text:"Assignment binds a name to a value; the value carries the type, not the name — so x can point at an integer now and a string later."},
    {nodeId:"types-the-kinds-of-values", text:"Core types include int, float, str, bool, list, tuple, dict, and set; operations between incompatible types raise TypeError rather than guessing."},
    {nodeId:"functions-named-recipes", text:"def defines a recipe; calling it binds arguments to parameters, runs the body, and returns a value — a function without return returns None."},
    {nodeId:"loops-and-flow", text:"for loops iterate over items; while loops run until a condition is false; indentation defines the block, so indentation is syntax, not style."},
    {nodeId:"lists-and-dicts", text:"Lists are ordered and indexable from 0; dicts map hashable keys to values; mutation changes the value in place, while rebinding moves the name."},
    {nodeId:"modules-and-the-standard-library", text:"import brings in modules; the standard library covers files, networking, math, dates, and more — most Python programs start from it before any third-party code."},
  ],
  source:"ALVAR curated knowledge base (standard Python documentation content)",
},
];

function norm(s){ return String(s||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim() }

function find(topic){
  const t = norm(topic);
  if(!t) return null;
  let best = null, bestScore = 0;
  for(const e of KB){
    const title = norm(e.title), tt = norm(e.topic);
    const factText = norm(e.facts.map(f=>f.text).join(" "));
    const words = t.split(/\s+/);
    let score = 0;
    for(const w of words){
      if(w.length<3) continue;
      if(title.includes(w) || tt.includes(w)) score += 2;
      if(title.startsWith(w) || tt.startsWith(w)) score += 1;
      if(factText.includes(w)) score += 0.5;
    }
    if(score>bestScore){ bestScore=score; best=e; }
  }
  return bestScore>=1 ? best : null;
}

function outline(topic){
  const e = find(topic);
  if(!e) return null;
  const nodes = e.nodes.map((n,i)=>({
    id: slug(n.title), title:n.title, depth:n.depth||1,
    parent: i===0 ? null : i-1, url:null,
  }));
  const facts = e.facts.map(f=>({
    nodeId: slug(f.nodeId.split(":")[0]||f.nodeId),
    nodeTitle: f.nodeId, text:f.text, verified:true,
    source: e.source + " — curated, not live-fetched",
  }));
  return {
    ok:true, topic, pageTitle:e.title, summary:e.summary,
    url:null, thumbnail:null, description:"curated offline knowledge",
    searchResults:[{title:e.title, snippet:e.summary.slice(0,180), url:null}],
    nodes, facts, verified:facts.length,
    note:"This outline comes from ALVAR's curated knowledge base (works fully offline). When Wikipedia is reachable, research switches to live sources automatically.",
    generatedAt:new Date().toISOString(), source:"kb",
  };
}
function slug(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48) }

module.exports = { outline, find, count:KB.length };
