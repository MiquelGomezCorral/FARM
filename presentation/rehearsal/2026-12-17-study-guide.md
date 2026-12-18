# Study guide for the defence

**Checked version.** A second reader compared every line with the thesis, about 210 items.

Six sections, one per block of chapters, each with the same blocks: what matters, what the slides leave out, where
each thing comes from, questions with an answer to say aloud, and what the thesis leaves open. Source: the shipped
thesis and its bibliography, nothing else.

## Corrected by the check

If you read the first version (22:42 to 22:47), these are the lines that changed. Everything else was confirmed.

- **ARM-FM and rewarding loops (section 1).** It is the condition of its guarantee that fails, not the guarantee: the guarantee needs an RM with no rewarding loop, and the paper's own Meta-World RM has one. ARM-FM has no automatic check for them: it only asks its Critic, a language model, to look.
- **ARM-FM and the human (section 1).** A person is needed sometimes (3 of its 7 settings), not always.
- **The well (section 1).** A broken hard rule leads to the well, except in RespondedExistence and Response, which have no violated state.
- **Who intersects (section 2).** FL-AT intersects the automata; FARM prepares them before.
- **Re-arming (section 2).** Only the violated state of a soft rule takes the start state's edges.
- **Environment description (section 2).** Its eight parts go from the environment to example tasks.
- **Preferences against finishing (section 3).** One unmet preference does not outweigh finishing; many can.
- **Hard break (section 3).** The progress already paid is taken back: «se quita», not «se devuelve».
- **The Critic's 30% (section 3).** 12 of 41 on average, at its first call.
- **The judge (section 4).** The trained agent plays the 100 judged episodes and the judge scores them. Only FARM and ARM-FM train on the reward of an RM; "right" (clauses equal to an accepted answer) is said of FARM's RMs only.
- **No RM learns 23 of 60 (section 5).** The first version said the thesis gives no count. By kind: step-by-step 3, no goal 9, with a goal 10, shop 1.
- **ARM-FM's 114 RMs not built (section 5).** The start state marked final explains 57 of them, not all.
- **A right RM that does not learn (sections 5 and 6).** The missing reward is the likely cause; no run isolates it.
- **Rewording (section 6).** Rephrasing has little effect on the RM, which is less than "the same RM for any wording".
- **A model that writes LTLf (section 6).** It could give smaller RMs; untested.

## The thesis in ten sentences

1. Foundation-model methods write Reward Machines (RMs) from natural-language tasks, but give no formal guarantee and need a human to check them.
2. FARM has a language model state the task as clauses from eight fixed templates; fixed tools compile them into the RM.
3. Step 1: the Generator writes clauses, each with a template, propositions, a priority and one plain sentence.
4. Step 2: the compiler builds one automaton per clause and combines them.
5. Step 3: it turns the automaton into an RM whose rewards follow a few rules.
6. Step 4: the Critic, a second language model, accepts the result or rejects it with comments.
7. Two experiments: one builds RMs and checks them against their tasks, one trains agents and judges what they learn.
8. FARM built 265 of 266 RMs (99.6%), none edited by hand; the rebuilt ARM-FM built 57%; agents learned 72% of 60 tasks with FARM's RMs and 38% with no RM.
9. Limits: ambiguous language, RMs that cannot maximise or count without bound, environments where a right RM is not enough.
10. Next: smaller RMs, a model that writes LTLf, a way to refuse, counting.

## 1. Motivation and state of the art

**In one line.** A hand-written reward is costly and an LLM alone is unreliable, so FARM lets the LLM read the task and fixed tools build the RM.

### What matters
- **Reward is hard to write.** The reward decides what the agent learns. Sparse reward gives almost no signal, shaping helps, and people tune it by hand.
- **Formal methods and RMs.** A formal task has one exact meaning, so fixed tools build the same reward each time. An RM pays as the steps are done.
- **An LLM alone is not reliable.** It gives different answers to the same input and states false things, so ARM-FM relies on a person to check.
- **The whole task.** A person states a goal, an order, rules and preferences. Only a reward that holds all of them carries the whole task.
- **Four objectives.** Capture the whole task. Fixed tools, same kind of task, same kind of RM. No human expert. Compare with ARM-FM and with no RM.
- **Four problems of ARM-FM.** Narrow tasks, inconsistent generation, human verification, reproducibility.
- **Three aims.** Wider tasks with rules and preferences, RMs without an expert, same task kind and same RM kind (a shared schema).

### Not on the slides
- **Two groups.** People who know RL save tuning time. People who know only the task state it in plain language. No study with users: only learning is measured.
- **Shaping guarantee.** Shaping with γΦ(s')−Φ(s) leaves the optimal policy unchanged, and no other form does in general.
- **Reward on the transition.** The 2018 formulation pays on the pair of states of a transition, as the RM text format of the thesis does.
- **Costs of RMs.** Someone must build the RM, and the labelling function is assumed to exist and be correct.
- **ARM-FM output.** A LARM has an RM, labelling code and a description of each state. GPT-4o writes it, except in one environment, which uses open-source models.
- **Its DoorKey RM.** Four states: key 0.2, door 0.3, goal 1.0. Dropping the key before the door is open costs 0.2.
- **Its condition fails.** Its guarantee needs no rewarding loop. The paper says its RMs have none, yet its Meta-World RM has a three-transition cycle that leaves +0.20 per lap.
- **Human help.** 3 of the 7 settings needed a human. One lacked a transition for dropping the key, one needed intermediate rewards.
- **Template RMs.** Sixteen RMs, hard and soft. Only a hard goal gives a final state. A broken hard rule leads to the well, except in RespondedExistence and Response. A soft clause never ends the episode.

### Where it comes from
- **Reward Machines and shaping.** Toro Icarte et al., 2018 (ICML) and 2022 (JAIR); shaping by Ng et al., 1999. FARM follows them for the formalisation, counterfactual learning and shaping.
- **ARM-FM.** Creus Castanyer et al., 2026 (ICLR). An LLM writes the RM. FARM compares against a reconstruction of it.
- **LTL, LTLf, RL.** Pnueli, 1977. De Giacomo and Vardi, 2013: every LTLf formula has a DFA. Camacho et al., 2019: RMs express LTLf rewards.
- **Templates.** Declare, by Pesic and van der Aalst, 2006 (ConDec): a catalogue of patterns, each with an LTL meaning.
- **Hard and soft.** PDDL3, Gerevini and Long, 2006. FARM carries the split into RMs.
- **LLM faults.** Ouyang et al., 2025 (non-determinism); Huang et al., 2025 (false statements).

### If they ask
- **Why generate the reward?** «Escribir la recompensa a mano lleva tiempo y pide experiencia. Si se construye desde la tarea, se ahorra ese tiempo y el RL llega a quien no es experto.»
- **What is wrong with ARM-FM?** «Cuatro cosas. Sus tareas son estrechas, el LLM escribe una RM distinta cada vez, a veces hace falta una persona que la revise y no se puede reproducir.» Backup: slide 44 (narrow tasks)
- **What is reward farming?** «Es dar vueltas a un ciclo de la RM cuyas recompensas suman más de cero y cobrar sin acercarse a terminar la tarea. ARM-FM solo pide al Crítico, un LLM, que busque ciclos así.» Backup: slide 51
- **Why LTLf?** «LTL habla de trazas infinitas y nuestros episodios son finitos. LTLf lee las fórmulas sobre trazas finitas, y cada fórmula tiene un DFA.»
- **Where do the templates come from?** «Del catálogo Declare, de Pesic y van der Aalst, 2006. Cada plantilla tiene un significado en LTL.» Backup: slide 27
- **Is the RM robust to the LLM?** «Es un objetivo, no una promesa. El modelo solo lee la tarea y herramientas fijas construyen la RM, pero su lectura puede fallar.»
- **Can you reproduce ARM-FM?** «Su artículo no publica código. Reconstruimos la línea base con el material que publicó, y sus resultados pueden diferir de los originales.»

### The thesis does not say
- **Which environment used open-source models in ARM-FM?** It names none.
- **Which was the third setting that needed a human?** It describes two.
- **How much better was ARM-FM than its baselines?** It gives no numbers.

### Further detail
- **Thesis structure.** Glossary first. Appendices: Sustainable Development Goals, use of AI, implementation, evaluation, examples.
- **RM definition and product.** Five parts: states, initial state, final states, a transition function, a reward function. A labelling function gives each environment transition its propositions. The agent learns in the product of environment and RM.
- **Learning methods on RMs.** QRM: one sub-policy per RM state. CRM: one experience per RM state each step. HRM: one sub-policy per edge plus a higher-level one. Shaping: Φ(s,u) = −v*(u).
- **RMs are hard to read.** An RM graph is hard to follow beyond a few states.
- **ARM-FM loop.** A Generator writes the RM, a Critic reviews it over several rounds, a human may approve it. The policy gets a text embedding of the current state's description.
- **ARM-FM evaluation.** Four environments: MiniGrid (DoorKey and three harder tasks), Craftium, Meta-World, XLand-MiniGrid. The LARM agent beats baselines on DoorKey, alone solves all three harder MiniGrid tasks, learns on Craftium where the agent without it makes no progress.
- **LTL operators.** X next, F eventually, G always, φ U ψ until: ψ holds at some step from now on, φ at every step before it.
- **LTLf expressiveness.** Next needs a following step. Expressiveness: first-order logic over finite traces, less than regular expressions.
- **Two DoorKey formulas.** "Reaches the goal at some point" is F at_goal. "The door is not open before the key is held" is (¬door_open U has_key) ∨ G ¬door_open.
- **Product of automata.** One state per pair of states, following both graphs at once. Camacho et al., 2019 combine specifications with it.
- **PDDL3 content.** State trajectory constraints (always, sometime, at-most-once, sometime-before) and preferences. A valid plan meets every hard constraint; a broken preference adds a cost.
- **Narrow-task examples.** DoorKey: key, door, goal. BlockedUnlockPickup: ball, key, door, box. Craftium: wood, stone, iron, diamond. None states a rule that holds throughout or separates what must happen from what is preferable.
- **ARM-FM reproducibility.** Appendices print prompts, six RMs, labelling functions of four MiniGrid tasks and the hyperparameters. The first author's public repository, uncited by the paper, covers four MiniGrid tasks. The authors did not answer contact attempts.
- **Alignment.** Ji et al., 2025: alignment aims to make AI follow human intentions and values. The thesis equates it with a reward capturing the whole task.
- **Schema example.** "Gather wood, then stone, then iron" and "attend the client, prepare the order, then serve it" share "first a, then b, then c".

## 2. FARM, steps 1 and 2: from the task to the automaton

**In one line.** A language model splits the task into clauses, templates turn them into LTLf formulas, and FL-AT with MONA builds DFAs, FARM prepares them and FL-AT intersects them into one automaton.

### What matters
- **Four steps, two kinds.** Steps 1 and 4 use a language model. Steps 2 and 3, the compiler, use none, so the models are the only source of variability.
- **A clause has three parts.** Propositions, a template and a priority. "Reach the goal, ideally without ever losing the key" gives Existence(at_goal), hard, and Absence(key_lost), soft.
- **Eight Declare templates.** Each is a fixed pattern with placeholders and a fixed LTLf formula. The Generator picks and fills them with propositions, which are events such as has_key.
- **Priority never changes the formula.** Step 3 tells hard from soft. Breaking a hard clause prevents the task from being completed. Breaking a soft one costs a penalty.
- **Step 2 has three parts.** MONA builds one DFA per clause, FARM prepares the DFAs, FL-AT intersects them.
- **DFA preparation.** Progress marking labels each state Pending, Satisfied or Violated. Edge insertion re-arms soft rules. Simplification merges states.
- **One automaton.** The intersection accepts a trace only if every DFA does. Each state is a tuple with one label per clause.

### Not on the slides
- **Wording picks template and priority.** "Right away" is ChainResponse. "Ideally" makes a clause soft, with the same formula. A sequence is Existence on the last step plus one Precedence per consecutive pair, and the hard Existence forces the earlier steps.
- **Response against Precedence.** Response(a,b): every a gets a b at the same step or later. Precedence(a,b): every b needs an earlier a.
- **Generator inputs.** A fixed few-shot system prompt and a user prompt with the task and environment description.
- **The Generator prompt.** NL2LTL's prompt offers five templates and defines none. FARM's defines all eight, maps phrases to templates and lists the words that make a clause soft.
- **The answer cannot carry a formula.** A clause holds a template name, propositions from the environment description, a priority and one sentence the compiler never reads.
- **Environment description.** Written once per environment, in plain language, with no code. Eight parts, from the environment to example tasks.
- **Re-arming.** A soft rule's violated state takes the start state's edges. It applies to Absence, Precedence, ChainResponse and NotCoExistence, found by checking the DFA, not by a template table.
- **Start-state merge and fold.** The start state merges with its idle successor only if no edge returns to it, the successor is not violated and both transition alike. The fold merges a soft Absence's violated state into its satisfied one and keeps the break as a mark on the edge.

### Where it comes from
- **IBM NL2LTL.** Fuggitti and Chakraborti, 2023 (AAAI): natural language to LTLf. Its eight templates come from the Declare language. FARM reuses the template classes, replaces the prompt, and adds the environment description and the priority.
- **FL-AT and MONA.** Middleton et al., 2020 (ICAPS demo), and Henriksen et al., 1995: formula to minimal DFA. FARM splits FL-AT's two steps and inserts the DFA preparation. FARM also replaces the rewards and final states.
- **DFA intersection.** Rabin and Scott, 1959, generalised to many DFAs as in Camacho et al., 2019. Used as it is.
- **Our own.** The DFA preparation, the Generator prompt and the environment description.

### If they ask
- **Why not let the model write LTLf directly?** «El modelo solo elige una plantilla de una lista cerrada y rellena sus proposiciones. La plantilla escribe la fórmula, así que no puede inventarla.» Backup: slide 27
- **Where do the eight templates come from?** «Vienen del lenguaje Declare, a través de NL2LTL de IBM. Usamos sus clases de plantilla y escribimos un prompt propio para las ocho.» Backup: slide 27
- **How does a hard rule differ from a soft preference?** «La fórmula es la misma. La diferencia aparece al refinar la RM. Una regla rota hace fallar la tarea y una preferencia rota se penaliza.» Backup: slide 25
- **Why give the Generator an environment description?** «Para que sepa qué eventos existen y cómo se producen. Se escribe una vez por entorno y sin código. Las cláusulas solo usan las proposiciones que lista.» Backup: slide 37
- **Why re-arm soft rules?** «Una fórmula da un solo veredicto por traza. Sin re-armar, una preferencia rota se penalizaría una vez por episodio. Con el re-armado, cada ruptura se penaliza.»
- **Why merge the start state?** «El estado inicial de MONA solo sirve antes del primer paso, y un episodio siempre tiene al menos uno. Si se comporta igual que su sucesor, los unimos y la RM es más pequeña.»

### The thesis does not say
- **Why these eight templates?** It takes eight from Declare and does not say why these.
- **Do the merges keep the behaviour?** It gives conditions and reasons for the merge and the fold, but no proof.

### Further detail
- **Declare origin.** Declare specifies business processes declaratively. Pesic and van der Aalst introduced it as ConDec in 2006. The eight templates come from it.
- **States removed at three points.** The compiler removes or merges states it does not need in the DFA simplification, the outcome marking and the RM simplification.
- **Propositions are high-level events.** They go beyond the low-level actions. In DoorKey the agent moves in four directions and interacts with objects. Touching the key emits has_key, reaching the goal emits at_goal.
- **The four LTLf operators.** F: holds at some step from now on. G: at every step from now on. X: at the very next step. a U b: b holds at some step and a at every step before it.
- **Running examples: clauses and templates.** The three tasks hold seven clauses and use four different templates. Clauses of one template give automata of the same structure.
- **Rule against goal.** A rule only restricts what may happen, like the soft Absence of key_lost. A goal requires something to happen, like the hard Existence of at_goal.
- **The three labels.** Satisfied: the DFA accepts in that state. Pending: not yet, but an accepting state is reachable. Violated: none is reachable.
- **Careful key intersection.** Existence has two states and Absence one, so the intersection has two. The start is (Pending, Satisfied), the only accepting state (Satisfied, Satisfied). Steps that lose the key carry the break as a mark.
- **A soft word covers part of the task.** The Generator prompt lists the words that make a clause soft. Such a word covers only the part of the task it qualifies.
- **The fork's two changes.** In FL-AT, MONA's first state is removed only when redundant. Each intersection state tells the state of every clause.

## 3. FARM, steps 3 and 4: the rewards, the Critic, the output

**In one line.** Step 3 turns the intersection automaton into an RM that marks outcomes, pays rewards in a fixed order and merges equal states; Step 4 has a second LLM, the Critic, review the clauses.

### What matters
- **Three parts, FL-AT's rewards dropped.** Outcome marking, reward assignment, RM simplification: FARM's main contribution. FARM keeps FL-AT's states and edges, not its rewards or final states.
- **Done and failed.** The final state needs every hard clause satisfied, and only a task with a hard goal has one. The rejection well is entered when a hard clause is violated. Both end the episode.
- **Goals and rules.** A goal asks for something to happen; a rule only limits. Only Existence and ExistenceTwo are goals.
- **Order of five episodes.** Finished > started > not started ≥ soft break > hard break. Every reward keeps it.
- **Three kinds of reward.** Progress pays events closed. Fixed: +10 completion, −1 soft break, −5 soft clause pending at the end. A hard break costs most.
- **Two checks.** The loop check refuses an RM with a loop paying more than zero. The order check verifies the five-episode order.
- **Rule-only tasks.** No final state. A trigger costs one unit per owed event; each answering event pays one back.
- **Simplification.** States with the same outgoing edges and the same ending are merged.
- **The Critic.** Six inputs. It accepts the RM or rejects it with comments, and never edits it. It judges the clauses against the task.
- **Output.** Seven-field text: ARM-FM's format plus final and rejecting states and one event expression per transition.

### Not on the slides
- **Loops pay zero.** Any loop adds up to zero: potential-based shaping, potential −Φ, no discount.
- **What Φ counts.** The fewest events to finish plus, per soft clause, the most events it may still need.
- **Why these values.** A soft break is a tenth of completion, so one does not outweigh finishing. The defaults came from trials on many tasks.
- **Hard-break formula.** c = 1, N = 1 (default), γ = 0.99, T the step limit. It holds only if at most N soft rules break per step. The well edge also takes back progress.
- **Soft, pending, pruned.** Soft clauses never change the final condition. A pending hard Response blocks finishing, not the episode. A hard goal with no reachable final edge fails the build.
- **Goal test.** One step with nothing true on the DFA: satisfied means rule, pending means goal. Response is a rule.
- **Clues measured.** On 41 known mistakes the Critic flags at its first call 12 (30%) without the clues, 23 (56%) with them.
- **Environment not judged.** The RM may have edges the environment never takes.
- **Independence.** The Critic sees none of the earlier attempts.

### Where it comes from
- **FL-AT.** Middleton et al., 2020. It builds an RM from MONA's DFAs and user rewards; FARM keeps the structure only.
- **MONA.** Henriksen et al., 1995. It returns the DFAs.
- **Potential-based shaping.** Ng et al., 1999. The form of the progress reward.
- **ARM-FM.** Creus Castanyer et al., 2026. The source of the text format.
- **Sutton and Barto, 2018.** Agents collect as much reward as they can.
- **Huang et al., 2025.** Hallucination survey.
- **Our own.** Goal or rule kind, compiler clues, warnings, reward values.

### If they ask
- **Is reward farming possible?** «No. El progreso es una diferencia, así que cada bucle suma cero. Y una comprobación rechaza la RM si algún bucle suma más de cero.» Backup: slide 38
- **How do you price a hard break?** «Sin preferencias cuesta −10. Con preferencias debe costar más que romperlas en cada paso; con 300 pasos son unos −96. Además se quita el progreso ya cobrado.» Backup: slide 38
- **Goal or rule: how do you decide?** «Con una prueba sobre el DFA: un paso sin eventos. Si queda satisfecha, es una regla; si queda pendiente, un objetivo.» Backup: slide 36
- **And a task with only rules?** «No tiene estado final. Cada disparo cuesta una unidad por evento debido y cada respuesta la devuelve.» Backup: slide 38
- **Why another LLM as Critic?** «Una revisión solo vale si es independiente. La compilación rechaza el mismo modelo. Por defecto, deepseek-v4.1-flash genera y glm-5.3-flash critica.» Backup: slide 41
- **What do the clues add?** «Son tres datos exactos del compilador. Sin pistas el Critic detecta 12 de 41 errores; con pistas, 23 de 41.» Backup: slide 39
- **If an RM is wrong, whose fault?** «De los dos. La RM sale exacta de las cláusulas: el Generador propuso algo mal y el Critic no lo vio.»

### The thesis does not say
- **How many attempts does the loop allow?** This part gives no limit.
- **How sensitive are the reward values?** They came from trials; no ranges are given.
- **How is N chosen for a task?** It is a setting, 1 by default.

### Further detail
- **Well also for unreachable finish.** With a hard goal, edges into states that cannot reach a final state go to the well. One well is enough: each edge carries its own price.
- **Rule-only examples.** A rule-only episode collects at most zero. shop-siren: ringing costs −1, turning it off pays +1. shop-serve: a client owes three events, −3, each paying +1.
- **Simplification example.** "Whenever the box falls, try to pick it up again on your very next move", a soft ChainResponse: u2, entered on a break, behaves like u0, so the merge drops it and the break still pays −1. Merged states pay the same, lead to the same states, end an episode alike.
- **Critic prompt tuning.** Like the Generator's, tuned on separate tasks, never on those the evaluation scores.
- **The three compiler clues.** Each clause in plain words with its failure cost; redundant hard clauses; the events any finished episode needs.
- **The two warnings.** No hard goal, so no final state: right for a task of only rules or preferences, a mistake when the task commands something. Soft clause with no effect: hard clauses already cover it.
- **Repair example.** Task: move the ball off the door before taking the key, and pick up the box in the other room. The Critic rejected a first answer whose soft Precedence gives no reward for moving the ball, asked for a soft Existence(blocker_moved) and accepted the second.
- **Thinking levels.** None, low, medium, high, max; default max. Higher means more tokens, more cost.
- **Verdict on the running examples.** The Critic accepted all three RMs at the first attempt, each with NO CHANGES NEEDED.
- **Sequence example.** Nine intersection states, five breaking an order. RM: five states, eleven transitions, final u4, well u2. All three steps at once pay +13. Breaks cost −10 from u0, −11 from u1.
- **Events owed in detail.** With a final state: the fewest events to it, each step counting the propositions its guard needs. Each soft clause adds the longest path in its own automaton times its chain weight. A violated state counts zero.
- **Dropped key example.** Six intersection states. RM: five states, ten transitions, well u4. Drop −1, pick-up +1, a step without the key after a drop −10. Doing the task totals +11, leaving the key −11, nothing happening 0.
- **Careful key RM.** The soft Absence is folded: losing the key is a loop costing −1. Two states, three transitions, no well.

## 4. Limitations and how it was evaluated

**In one line.** Three limits bound what FARM states and reads. Two experiments on a 126-task benchmark test that it builds right RMs and that an agent learns from them.

### What matters
- **Ambiguous wording.** A sentence can read two ways and the Generator takes one. A zombie-lanes task reads as one NotCoExistence clause or two Absence clauses, and it takes the second.
- **Anomalies.** FARM assumes the task can be done. The Generator cannot refuse, so an anomaly shows only when a later check rejects its clauses.
- **Three kinds of anomaly.** Facts that cannot be observed, events that cannot occur, and parts of the task that contradict each other.
- **What the templates cannot state.** A condition that combines propositions or clauses, and "as much or as little as possible".
- **Two claims, two experiments.** Generation: FARM builds a right RM from plain language, measured as built, right, robust and size. Training: an agent trained on it learns the task.
- **ARM-FM as framework and baseline.** Same agent and parameters, so only the RM generation differs. A no-RM baseline is trained too.
- **The benchmark.** 126 tasks in eight groups: ARM-FM's MiniGrid key levels, plus rules and events, mostly in four small environments made for the thesis.
- **When a task is learned.** Each run plays 100 judged episodes in the main setting, scored by a judge. A run passes at a judged success of 0.8 or more. A task is learned when at least two runs pass.

### Not on the slides
- **ARM-FM here is a reconstruction.** Built from its paper's appendices and, for MiniGrid tasks, the first author's public repository, with no official code. It may differ from the original.
- **Default pair.** Generator `deepseek-v4.1-flash`, Critic `glm-5.3-flash`, in both methods.
- **Why only 60 tasks train.** The 60 stand for the rest. Eighteen tasks have no goal and an idle agent passes them.
- **Generation experiment size.** More variations of 52 tasks: 266 RMs per method.
- **Edges, not transitions.** ARM-FM also writes transitions that stay in a state, and FARM writes one per combination of events.
- **The two smaller studies.** 46 hard texts, three runs each: 138 per setting. Other models play both roles and the prompts were tuned for the default pair, which may favour it.
- **Judge details.** A program with a hand-written labelling function per environment. An episode also fails if the RM ends it within a tenth of the solving plan's length.
- **Scripted-plan check.** It plays a solving plan and wrong plans through the RM. A plan that breaks a hard clause must never reach a final state. An RM is built when it passes this check, its Critic and its method's own checks.
- **Training settings.** 47 tasks: 1.5M steps, 3 runs. The 2 pilot tasks: 0.5M steps, 2 runs. The shop has its own setting.
- **The further environments.** Zombie lanes: 9×9, gaps of 3, 2, 1 or 0 rows. Shop: five levels, FARM's RM growing from 5 to 33 states.

### Where it comes from
- **ARM-FM.** Creus Castanyer et al., 2026. FARM keeps its framework and agent, and changes only how the RM is built.
- **MiniGrid, BabyAI, XLand-MiniGrid.** Chevalier-Boisvert et al., 2023 and 2019; Nikulin et al., 2024. Environments of the base group and of the ARM-FM paper tasks.
- **PPO and curricula.** Schulman et al., 2017, the learner; Narvekar et al., 2020, easier versions first.
- **Our own.** The judge, the scripted plans and four small environments.

### If they ask
- **What can FARM not do?** «Tiene tres límites: frases ambiguas, tareas que no se pueden hacer y condiciones que las plantillas no expresan.»
- **What if the task cannot be done?** «FARM supone que se puede hacer. El Generador no puede negarse. Si se rechazan todos los intentos, la tarea queda sin RM.»
- **Why not "kill as many zombies as you can"?** «Una cláusula se cumple o se rompe en todo el episodio, y LTLf no cuenta sin un límite. Es más simple dar una recompensa por evento en el entorno.»
- **How do you know an RM is right?** «La RM de FARM es correcta si sus cláusulas coinciden con una respuesta aceptada, igual o por fórmula equivalente.» Backup: slide 45
- **Is the ARM-FM comparison fair?** «Mismo agente y mismos parámetros: solo cambia cómo se genera la RM. Nuestro ARM-FM es una reconstrucción y puede diferir del original.»
- **Why a judge?** «La recompensa de FARM y ARM-FM sale de una RM que puede estar mal. Por eso decide un juez: un programa que comprueba las cláusulas esperadas sobre los eventos.»
- **Why only 60 tasks?** «Las 60 representan al resto. Dieciocho no tienen meta y un agente inactivo las pasa, así que no prueban nada.»

### The thesis does not say
- **Why a pass bar of 0.8 and two runs?** The chapter gives the thresholds, no reason.
- **How often do ambiguity and anomalies occur?** It gives cases, no rate.

### Further detail
- **Task wording guide.** `docs/LTLF_TASK_LANGUAGE.md` lists the readings found and how to write each.
- **Task, experiment, run.** A task holds text, environment, goal, variations, accepted answers, scripted plans. An experiment tests a claim; a run executes one task.
- **Group sizes.** Base 7, pilot 2, complex 6, templates 80, box-carry 14, forcing 4, forced start 2, shop 11: 126, of which 15 retrain another task's RM or serve further comparisons.
- **ARM-FM not scored right.** It stores no clauses, so its RMs are not scored as right.
- **Robustness outcomes.** With two or more built variations: identical RMs, same size without being identical, or different sizes.
- **The two studies.** Thinking level, none to max. Other models, playing both roles.
- **What each method trains on.** FARM and ARM-FM train on their RM's reward, only where built, and the agent sees its RM state. No RM uses the environment's reward.
- **Shared no-RM runs.** With no RM, tasks sharing environment, layout and setting share runs: 19 sets cover the 60 tasks.
- **Soft-only tasks.** With no goal and only soft rules, a run is compared with an idle agent: soft breaks and unmet soft rules no higher, one lower, labels changing more often.
- **No RM built.** The task counts as not learned.
- **ARM-FM paper tasks.** DoorKey, UnlockToUnlock (BabyAI) and XLand-MiniGrid. XLand trains alone or in mixes of three or five tasks.
- **Falling box setups.** Falls that allow picking the box up next move: 100% (default), 75%, 50%, 25%. Each trains with the rule hard and soft.
- **Lane variants.** The hard rule on the top lane alone, or plus a soft rule on the other two. Cacti stun for two steps and add a soft rule: four RMs, two from clauses we chose among FARM's. With a soft rule, penalties are divided by 9.6: -10 hard, about -0.1 soft.
- **Shop sizes and curricula.** Default 8×8; each level also trains at 3×3, 5×5, 7×7. Curricula: growing shop; siren or falls off until the agent serves; curriculum of tasks. Runs train 5M steps, 15M for the curriculum of tasks.
- **Hardware.** A PC (AMD Ryzen 9 9900X, 64 GB of RAM, RTX 5070 with 12 GB); the rest on the university cluster.
- **60 from 126.** 18 left out: 17 template tasks, one complex. 28 of 80 template tasks train, 5 of 6 complex, 2 pilot, 5 shop tasks twice, 11 step-by-step.

## 5. Results

**In one line.** FARM builds a right RM for 265 of 266 RMs asked, and agents on its RMs learn 43 of the 60 tasks, but a right RM does not always teach the task.

### What matters
- **FARM builds 265 of 266 RMs.** All are right: their clauses match an accepted answer. The rebuilt ARM-FM builds 152 (57.1%); its rightness is not measured.
- **ARM-FM stumbles on tasks with no goal.** Its 114 unbuilt RMs pass its Critic and fail the scripted-plan check. In 57 the start state is final.
- **No rewarding loops in FARM.** 24 of ARM-FM's 152 built RMs have one, none of FARM's 265: its compiler refuses any RM with one. On the 152 both built, median edges are 6.5 against 4.
- **Rewording barely changes FARM's RM.** It gives the same RM for every variation on 47 of 52 tasks, ARM-FM on 3 of 29.
- **Thinking brings the gain; other models work.** The default pair gets 105 of 138 right at none, 138 at high; max only raises the time. Haiku 5.5, GPT-6 Luna and Qwen3.8 27B get all or all but one.
- **FARM learns more tasks.** ARM-FM paper tasks, of 16: FARM 11, rebuilt ARM-FM 6, no RM 3. The 60 tasks: FARM 43, ARM-FM 29.
- **A right RM is not enough.** FARM leaves 17 of the 60 unlearned. Nine ask to react to events. The other eight point to reward on the way, training time and environment size.
- **Reacting to events.** Falling box: with a hard rule, the fewer falls can be picked up, the fewer methods learn. Lanes: FARM's agents put the hard rule first. Shop: the more the task asks, the less is learned.

### Not on the slides
- **How the 266 are counted.** 111 tasks give one RM each, 52 of them have 155 more variations. Both methods use the default pair at thinking max.
- **The one RM not built.** `shop-boil~p2`: the generator assumed a shop event that is not real. The Critic accepted it, the scripted-plan check refused it before any agent trained.
- **ARM-FM failures by first problem.** Start state final 57, soft break costs nothing 27, hard break reaches a final state 20, plan ends in no final state 9, labelling function crashes 1.
- **Rules that only forbid or react.** Doing nothing already meets them, so the model usually marks the start state final. ARM-FM builds only 4 of these 74 RMs.
- **Siren task.** FARM charges −1 per ring, pays +1 when it is turned off, and +11 for the exit. ARM-FM pays +0.1 for the first two turn-offs, then nothing.
- **Rebuild against its paper.** The paper's values are read by eye. On DoorKey 16×16 with new layouts the rebuild reaches 0.89, the paper about 0.03, but the learner differs.
- **Soft rules.** A third of the 60 tasks have one. With no RM the agents leave it unmet in every episode.

### Where it comes from
- **ARM-FM.** Creus Castanyer et al., 2026. The baseline, rebuilt for this thesis; it writes an RM as a chain of steps. FARM writes clauses from templates and separates hard from soft.
- **MiniGrid, BabyAI, XLand-MiniGrid.** Chevalier-Boisvert et al., 2023; Chevalier-Boisvert et al., 2019; Nikulin et al., 2024. The environments of the ARM-FM paper tasks.
- **Falling box, zombie lanes, shop.** Made for this thesis.

### If they ask
- **Why does the rebuilt ARM-FM build only 152 RMs?** «57 de las 114 RMs que no construye fallan así: su formato espera una meta que paga +1. Si la regla solo prohíbe o reacciona, ya se cumple al inicio y el modelo suele marcar el estado inicial como final. El episodio acaba antes de que el agente actúe.»
- **How do you know FARM's RMs are right?** «Una RM es correcta si sus cláusulas coinciden con una respuesta aceptada de la tarea. Lo cumplen las 265 RMs construidas. De ARM-FM no lo medimos.»
- **Why use max thinking if high is enough?** «Esperábamos que max diera más RMs correctas. Con high el par por defecto ya acierta las 138, y max solo sube el tiempo de 20 a 88 segundos.» Backup: slides 41, 42
- **Does FARM beat ARM-FM everywhere?** «No. FARM aprende 43 de las 60 tareas y ARM-FM 29. Con meta, ARM-FM aprende algunas más. La ventaja de FARM está en las tareas sin meta, porque ARM-FM no construyó la RM de la mayoría.»
- **If the RM is right, why does the agent not learn?** «La RM dice qué pide la tarea, pero el agente depende también de la recompensa por el camino, del tiempo y del entorno. Las siete tareas que solo aprende ARM-FM están en BlockedUnlockPickup, donde la RM de FARM deja sin recompensa parte del camino; es la causa más probable.»
- **What did the zombie lanes and the shop show?** «En los carriles, el agente de FARM pone la regla primero y casi ignora las preferencias. En la tienda, cuanto más pide la tarea, menos se aprende, con RM y sin ella.»

### Numbers to know
| What | Number |
|---|---|
| RMs built | FARM 265 of 266, ARM-FM 152 of 266 |
| Rewarding loops | FARM 0 of 265, ARM-FM 24 of 152 |
| Same RM for all variations | FARM 47 of 52 tasks, ARM-FM 3 of 29 |
| Default pair, right of 138 | 105 at none, 134 at low, 138 at high |
| Tasks learned, ARM-FM paper, of 16 | FARM 11, ARM-FM 6, no RM 3 |
| Tasks learned, of 60 | FARM 43, ARM-FM 29, no RM 23 |
| Both, FARM only, ARM-FM only, neither | 22, 21, 7, 10 |
| FARM's right RM, task not learned | 17 of 60 |
| Zombie through the top lane, top-lane task | FARM 3.6%, no RM 8.8% |
| Shop tasks learned, of 15 | FARM 8, no RM 8 |

### The thesis does not say
- **How right are ARM-FM's 152 built RMs?** Not measured; it stores no clauses.
- **Why does ARM-FM learn the seven BlockedUnlockPickup tasks?** The missing reward is the likely cause; no run isolates it.

### Further detail
- **Critic rounds.** FARM: a second round on 3 of 265 RMs. ARM-FM: more rounds on 20 of 152, 19 rejected by the Critic, one by its format checks.
- **ARM-FM's best groups.** It builds every base and pilot RM and 15 of the 16 box-carry ones.
- **What ARM-FM pays.** Each step pays +0.05 to +0.4, the last usually +1. It writes in steps the task does not name, and holds steps, not rules.
- **Edges and clauses.** FARM joins every clause's automaton. States: both median 4. With one or two clauses (101 of 152) both median 4 edges; with three or more, FARM 11, ARM-FM 5.
- **Side by side.** DoorKey: FARM enters u1 on the key, a broken order enters the well; ARM-FM has no state for it. Blocked box: ARM-FM pays each step before the box, FARM only the box.
- **Open-weight models.** gpt-oss-120b, the largest, gets 126 right; Qwen3.8 27B all 138, on one cluster GPU in 381 s. Thinking off: none above 109. PC-size models: best, Gemma 4 12B, 111.
- **XLand shortfall.** The rebuild falls short of its paper in the mixes, likely from training time: 5M steps shared among tasks. FARM is at or above it on every row.
- **Learned by kind.** FARM / ARM-FM / no RM: step-by-step (11) 11 / 8 / 3; no goal (15) 14 / 4 / 9; with a goal (23) 15 / 17 / 10; shop (11) 3 / 0 / 1. FARM learns 21 that ARM-FM does not, 18 where ARM-FM built no RM.
- **Time and size.** At 4.5M steps, not 1.5M, FARM learns the forced-start task (0.80 to 0.85 against 0.55 to 0.67); one BlockedUnlockPickup task stays unlearned. KeyCorridor: rooms of size 3 and 4, not 5 or 6.
- **Falling box.** A run passes at 80% of the episodes it can solve. Hard rule, failing runs: FARM's agents pick the box up, put it down and walk to the exit; ARM-FM's stall; no RM learns every setup. Soft rule: all learn all.
- **Zombie lanes.** No ARM-FM RM for the two lanes tasks. With a three-row gap FARM's agents never defend the other lanes; no-RM agents kill about twice as many.
- **Shop curricula.** Growing shop: FARM learns cooking. Holding an event back: deliver + falls everywhere, cook + siren at 3×3. Curriculum of tasks: stage 3 in 4 of 6 FARM runs, 5×5 in none; furthest, cooking with both events at 3×3, in training.

## 6. Conclusions, future work and the rest

**In one line.** FARM turns plain-language tasks into right RMs with no expert in between.

### What matters
- **The aim.** Plain-language tasks become RMs with no expert; 265 of 266 requested RMs were built, none edited.
- **Guarantees, traceable.** No requirement beyond the clauses, no rewarding loops; each state and reward can be traced.
- **Rules and preferences.** One task can mix a goal, an order, hard rules and soft preferences, or have no goal.
- **Wording changes little.** The same clauses always give the same RM.
- **Better than ARM-FM.** ARM-FM built just over half of the 266. Two cheap models work; more reasoning helps.
- **Open issues.** They come from language, RMs and environments.

### Not on the slides
- **Only the RM changes.** Labelling functions, state descriptions and training are ARM-FM's; its paper has no code, so it was rebuilt, on two small, cheap models.
- **Out of reach.** As much or as little as possible, and unbounded counting; templates count only to two.
- **Size grows with clauses.** One automaton per clause: states can grow exponentially; boil has 65 states, 10,662 transitions.
- **Nested LTLf.** Three chained Response clauses: 8 states, 55 transitions; one nested formula: 4 and 15, but loses each clause's known price.
- **No refusal.** The Generator returns clauses only, so an anomalous task ends in failed attempts or near-miss clauses.
- **Unused transitions.** The compiler cannot know what the environment rules out; some never fire.

### Where it comes from
- **ARM-FM.** Creus Castanyer et al., 2026 (ICLR): a model writes the RM as text. FARM changes only the RM.
- **Templates.** Declare (Pesic and van der Aalst, 2006) via IBM NL2LTL (Fuggitti and Chakraborti, 2023), extended in a public fork.
- **FL-AT.** Middleton et al., 2020; extended in a public fork.
- **LTLf.** De Giacomo and Vardi, 2013: LTL over finite sequences.
- **Hard and soft.** Planning (Gerevini and Long, 2006).

### If they ask
- **What does FARM guarantee?** «La RM no añade requisitos fuera de las cláusulas y no tiene bucles de recompensa. El modelo aún puede elegir cláusulas equivocadas.»
- **What are the limits?** «Tres: el lenguaje es ambiguo, las RM no sirven para maximizar ni contar sin límite, y algunos entornos son demasiado complejos.»
- **Why not a model that writes LTLf?** «Las plantillas dan a cada cláusula significado, autómata y precio conocidos. Un modelo que escribe LTLf los perdería, aunque podría dar RM más pequeñas.» Backup: slide 23
- **Do the RMs get too big?** «Sí, crecen con las cláusulas, hasta de forma exponencial. La tarea boil, con seis reglas, tiene 65 estados.» Backup: slide 46
- **Why does ARM-FM learn where FARM fails?** «La causa probable es que la RM de FARM premia solo lo que dice la tarea. Un paso que el entorno necesita y la tarea no nombra no recibe recompensa.» Backup: slide 45
- **What if the task cannot be done?** «El Generador solo devuelve cláusulas y no puede rechazar. Proponemos un campo de rechazo con su motivo.» Backup: slide 24

### The thesis does not say
- **How does RM size grow with the kind of rules?** Not measured.
- **Does it save users time or energy?** No user study; not measured.

### Further detail
- **Events owed.** The events still needed to finish the task. Each state of an RM that FARM builds owes a number of them; progress pays as it falls.
- **Final state.** A state where every hard clause is satisfied. Reaching it ends the episode; only a task with a hard goal has one.
- **Learned.** At least two runs pass, a run at 0.8 or more judged success; an unbuilt RM counts as not learned.
- **Re-arming and folding.** A re-armed soft rule watches for the next break, so every break costs again. A folded Absence adds no state; its break becomes a loop that costs reward.
- **Task schema.** The clauses of a task with the propositions left open. Tasks of one schema get RMs of one shape.
- **Default thinking level.** Levels run from none to max; FARM uses max by default.
- **Variation.** One text of a task: its own, or reworded. Each gives its own RM.
- **The well.** One rejecting state, which an RM may lack. An edge leads there when a step breaks a hard clause or, with a hard goal, makes the task impossible; each such edge carries its own price.
- **ARM-FM against FARM.** Some of ARM-FM's RMs have rewarding loops. Agents tend to learn more tasks with FARM's RMs than ARM-FM's or no RM.
- **Ambiguity and the guide.** Where a sentence reads two ways the Generator takes one. A guide to task wording gives the readings found and how to write each.
- **Infeasible hard rules.** When a hard rule is often infeasible, agents trained with an RM avoid it and solve the task less often than with no RM; as a preference, they learn it in every run.
- **First steps of future work.** Measure how RM size grows with the number and kind of rules; ask a model that writes LTLf for formulas the catalogue cannot state and run the same checks; find how a count would be written as a clause and priced.
- **Sustainable Development Goals.** High relation with SDG 9, low with SDGs 8, 12 and 16; no user study; time and energy not measured.
- **AI usage.** Grounding, then plan and code, the human last. The developer writes the important code, agents most of the side code and draft text and figures from the authors' notes.
- **Development tools.** Orca, LaTeX, Python, Visual Studio Code and a web interface with a task settings page and an RM viewer.

## 7. Where the thesis can be challenged

**In one line.** Four pairs of passages differ, and three claims are likely, not proven.

### Two passages that differ
- **Four problems or three.** The critique names four problems of ARM-FM; the proposed approach says three, and reproducibility has no aim. «Son cuatro problemas. Tres son objetivos de la tesis; la reproducibilidad explica por qué reconstruimos ARM-FM.»
- **A human always or sometimes.** ARM-FM's RMs "partially" depend on a human; later, "a person has to check each RM". 3 of its 7 settings needed one. «A veces: 3 de 7 casos del artículo. Nuestro objetivo es una RM sin experto.»
- **Priority and the formula.** Priority does not alter the formulas; Step 3 tells hard from soft. Yet Step 2.2 already re-arms soft clauses. «La fórmula no cambia con la prioridad, pero ya en el paso 2.2 una preferencia recibe una arista para recuperarse.»
- **Same RM or little change.** The heading says the same RM regardless of wording; the text says rephrasing has little effect. 47 of 52 tasks give one RM for every variation. «Cambiar la redacción cambia poco la RM: 47 de 52 tareas dan la misma.»

### Likely, not proven
- **FARM fails where ARM-FM learns.** Seven BlockedUnlockPickup tasks only ARM-FM learns. The thesis suggests missing reward on the way to the box; no run isolates it. «La causa más probable es que la RM de FARM premia solo lo que dice la tarea. Ningún experimento lo aísla.»
- **XLand shortfall.** The rebuild falls short of its paper in the mixes; "The likely reason is training time." «La causa probable es el tiempo de entrenamiento. Nuestra ventaja es sobre la reconstrucción, no sobre el artículo.»
- **A model that writes LTLf.** It "could" give smaller RMs (4 states against 8), but "it still needs testing". «Podría dar RM más pequeñas, pero no lo hemos probado.»
