# Ensayo completo, 18 de diciembre (00:09): feedback frente a las guías, con el discurso entero

His words in "quotes". What to say, in Spanish, in «». Transcription slips are not his mistakes (FARM heard as "Farm", "FAN", "PAM", "Spark"; ARM-FM as "RMFM", "AMFM"; "Toro y Carte" = Toro Icarte; "Kreuz Castellier" = Creus Castanyer; "ruturizar y al TFM" = «tutorizar el TFM»). "la gente" for the agent appears 12 times: it is probably the machine hearing «el agente», but articulate it (habit 12). Slide numbers are the 22 of the deck; the guides decide what each slide says.

## 1. Verdict

- **Time:** 2551 words, 15:39 at 163 words a minute before pauses and about 50 clicks (about 16:20 with them), against 15:00. The speech below is 2060 words, 12:38 spoken, about 13:20 with the clicks.
- **By part, said (budget):** title and index 0:25 (0:30) · introduction 4:00 (3:15) · FARM 6:00 (6:00) · experiments 4:46 (4:15) · conclusions and close 0:27 (1:00). Over: slide 16 (+0:51), 5 (+0:39), 8 (+0:23), 17 (+0:20), 4 (+0:15). Under: 20 (−0:34), 18 (−0:20), 19 (−0:15).
- **Better than Rehearsal 11:** FARM part 6:52 → 6:00; conditionals 54 → 44; "pues" 13 → 2; "pasito" 5 → 2; "¿Qué pasa?" gone; a soft break said right (penalised, the task goes on); slide 9 told once; u2 used as the memory of the RM. **Worse:** introduction 3:44 → 4:00; conditionals in the experiments 3 → 9.
- **Fix first, 1:** slides 16 and 17 give wrong facts ("112 tareas", "de estas 166", "sin ninguna referencia específica", "casi que llega a superar hasta Farm") and run 1:11 over together.
- **Fix first, 2:** slides 5 and 8 run 1:02 over together; the guides' points fit in the budget (the speech below does it).
- **Fix first, 3:** slides 20 and 21 are short (0:21 of 0:55) and miss the variability point, ARM-FM and «Muchas gracias».

## 2. Slide by slide

Seconds are estimated from the words at 163 a minute. Budgets are the slides' `data-timing`. Hedge counts are by hand from the quotes in each block.

| Slide | Words | Said | Budget | Diff | Hedges and fillers |
|---|---|---|---|---|---|
| 1 | 48 | 0:18 | 0:10 | +0:08 | 0 |
| 2 | 20 | 0:07 | 0:20 | −0:13 | 0 |
| 3 | 128 | 0:47 | 0:45 | +0:02 | 3 |
| 4 | 121 | 0:45 | 0:30 | +0:15 | 3 |
| 5 | 295 | 1:49 | 1:10 | +0:39 | 10 |
| 6 | 109 | 0:40 | 0:50 | −0:10 | 4 |
| 7 | 186 | 1:08 | 1:20 | −0:12 | 7 |
| 8 | 266 | 1:38 | 1:15 | +0:23 | 11 |
| 9 | 92 | 0:34 | 0:30 | +0:04 | 7 |
| 10 | 96 | 0:35 | 0:40 | −0:05 | 3 |
| 11 | 42 | 0:15 | 0:20 | −0:05 | 1 |
| 12 | 189 | 1:10 | 1:20 | −0:10 | 11 |
| 13 | 84 | 0:31 | 0:25 | +0:06 | 10 |
| 14 | 23 | 0:08 | 0:10 | −0:02 | 3 |
| 15 | 70 | 0:26 | 0:30 | −0:04 | 1 |
| 16 | 302 | 1:51 | 1:00 | +0:51 | 13 |
| 17 | 244 | 1:30 | 1:10 | +0:20 | 5 |
| 18 | 68 | 0:25 | 0:45 | −0:20 | 3 |
| 19 | 94 | 0:35 | 0:50 | −0:15 | 1 |
| 20 | 57 | 0:21 | 0:55 | −0:34 | 1 |
| 21 | 17 | 0:06 | 0:05 | +0:01 | 2 |
| 22 | 0 | – | 0:00 | – | 0 |
| **Total** | **2551** | **15:39** | **15:00** | **+0:39** | **99** |

### 1. Title

As the guide: who he is, the title, thanks to the tribunal and to Eva. The take says "Miguel" and "ambas líneas… esfuerzo": transcription.

### 2. Index

As the guide: the four parts in one sentence.

### 3. Reinforcement learning (0:47 of 0:45)

- **Guide says:** decisions, RL, a mathematical model; the agent acts on an environment that returns the next state and a reward; the reward is a function users use to guide the agent, which maximises it; it is the key, designed by hand by a domain expert, and hard to encode.
- **Missing:** «la clave»; «experto del dominio». Memorised sentence 1: in other words and garbled. Memorised sentence 2: in other words, and «esperada» is not explained.
- **Not in the guide:** "Sin más dilación, comencemos por mencionar" (announcing); "esa idea de conseguir la mayor cantidad de puntos posibles".
- **Wrong or risky:** "su estado actual o estados": the environment returns the next state, not the current one. "la gente codifique y aprenda una política": the agent does not "codify".
- **Hedges and fillers (3):** "vendrían a ser una función" → «es una función»; "es algo complicado" → «es difícil»; "Lo que pasa es que, claro," → cut.
- **Say instead:** «Un agente aprende a tomar decisiones actuando sobre un entorno, que le devuelve el siguiente estado y una recompensa.» «El agente aprende una política que maximiza la recompensa esperada, la que espera acumular en el futuro.»

### 4. Why the reward function is hard (0:45 of 0:30)

- **Guide says:** it is done by trial and error; the model is Markovian, so the reward looks only at what happens now; many tasks need how we got here; so information is missing.
- **Missing:** the memorised definition, said in other words; the words «no markoviana» are never said.
- **Not in the guide:** "dar poca señal", "que se pueda llegar a aprovechar de una función mal programada" (the guide moves both to «saber pero no decir»).
- **Wrong or risky:** "la naturaleza marcoviana del entorno": it is the model (the MDP) that is Markovian.
- **Hedges and fillers (3):** "estaríamos en situaciones donde faltan datos" → «nos falta información»; "o sea, perdón," → pause, say it once; "se pueda llegar a aprovechar" → cut.
- **Say instead:** «Una tarea es no markoviana cuando la recompensa no depende solo de dónde está el agente, sino de cómo ha llegado hasta ahí.»

### 5. Reward machines (1:49 of 1:10)

- **Guide says:** Toro Icarte 2018; a graph that encodes the reward function in its transitions; Click 1 a structure parallel to the MDP that decomposes task and reward; Click 2 u2 holds the past; Click 3 the agent sees the machine; Click 4 the product; the problem: written by hand.
- **Missing:** memorised sentence 1 in other words (no «en sus transiciones»). Memorised sentence 2 in other words, and the pay-off is blurred: "tal vez en marcoviano". The guide's last point (written by hand) is said, run into slide 6.
- **Not in the guide:** the product described in full ("cuyos estados serían pares… cuyas transiciones van de la mano…", about 45 words; the guide says not to say the symbols); "como pasa en el paper de toro".
- **Wrong or risky:** "su segundo estado": the slide's state is u2, the third counting from u0 (box taken and door opened). "producto cartesiano entre el MDP, el entorno y la máquina" reads as three factors; it is the MDP with the machine. "tanto la gente como la función de recompensas pueden decidir qué hacer": the function does not decide. Unclear, no guess: "OL propuesta por Toro y Carte". The take shows no click boundaries.
- **Hedges and fillers (10):** "vendrían a ser pequeños grafos" → «es un grafo»; "podrían llegar a dar" → «da»; "codificaría" → «codifica»; "serían pares" → «son pares»; "tal vez en marcoviano" → «vuelve a ser markoviana»; "vamos a decir" → cut; "bastante más fácil" → «más fácil»; "encima" ×2 → cut; "simplemente" → cut.
- **Say instead:** «Una máquina de recompensas es un grafo que codifica la función de recompensa en sus transiciones.» «El estado u2 codifica el pasado: ya ha cogido la caja y ha abierto la puerta.»

### 6. Who writes the machine (0:40 of 0:50)

- **Guide says:** by hand needs an expert; ARM-FM (Creus Castanyer, this year) has a foundation model write the machine from natural language, but it still needs human intervention and its tasks are very limited; FARM does it with formal techniques, with guarantees and no human intervention.
- **Missing:** memorised objective sentence (never said). The name ARM-FM is never said here ("la de Kreuz Castellier"), so slide 15 names it without having introduced it.
- **Not in the guide:** none.
- **Wrong or risky:** "no utiliza tareas muy expresivas" is vaguer than the guide («muy limitadas»). "pretendemos… iríamos siendo capaces" promises; the guide says «FARM hace que». The guide lists two limits; the slide shows four (formal check, same task with another RM each time, only steps, human intervention). The guide is older here; the slide wins, and the two the guide names are enough.
- **Hedges and fillers (4):** "pretendemos" → «FARM hace que»; "iríamos siendo capaces" → «es capaz»; "vamos a decir" → cut; "no da, o sea no utiliza" → say it once.
- **Say instead:** «ARM-FM funciona, pero sigue necesitando intervención humana, y las tareas para las que está diseñado son muy limitadas.» «Ese es el objetivo del trabajo: codificar de forma fiable, en una máquina de recompensas, la tarea que una persona quiere enseñar al agente.»

### 7. FARM with an example (1:08 of 1:20)

- **Guide says:** FARM takes a task in natural language and returns an RM; the shop: a goal and an order as hard, a preference as soft; the RM encodes the steps and what happens on a break; four steps, then a simpler example.
- **Missing:** the shop is never named and the steps are "una serie de pasos" (the slide shows get the food, cook it, deliver it); «prioridades dentro de una tarea». Memorised sentences: the first in other words, the second ("es hard / es soft") said right in meaning.
- **Not in the guide:** "En esencia"; "esqueleto" (said here, it belongs to slide 11).
- **Wrong or risky:** "una alarma": the slide says «sirena».
- **Hedges and fillers (7):** "vendría a ser un framework" → «es un framework»; "codificaría esta tarea" → «codifica»; "En esencia" → cut; "entendería… formalizaría… serviría como esqueleto" → «interpreta, traduce, compila»; "un poco más sencillo" → «algo más simple».
- **Say instead:** «Servir en ese orden es obligatorio, es hard; lo de la sirena es una preferencia, es soft.»

### 8. Step 1: from the task to a formal language (1:38 of 1:15)

- **Guide says:** NL2LTL (IBM); an LLM splits the task into subinstructions (then «cláusulas») with templates; templates relate events and are simple and reliable; the example: Existence and Absence; FARM adds the environment description and the priorities.
- **Missing:** «Generator»; «Existence» and «Absence» by name; the word «hard» (only "sí o sí"); what a broken hard does; «conjunto cerrado… fiable» (said as "muy simples"); «primera aportación».
- **Not in the guide:** "cómo que deben de aparecer antes o después que otros o no aparecer del todo" (your 17 December cuts remove it); "lo que hemos comentado antes" (back-reference, habit 2).
- **Wrong or risky:** "una herramienta que incorpora Farm de IBM" can be heard as FARM being IBM's: «una herramienta de IBM que usa FARM». Your own contribution made small: "mejorar un poquito", "una pequeña descripción". Right: "el agente debería poder seguir actuando pero a cambio de una penalización" (soft).
- **Hedges and fillers (11):** "vendría a ser", "sería", "utilizaríamos", "utilizaría", "permitirían", "vienen a ser" ×2, "vería", "debería de no aparecer" → present tense; "un poquito", "pequeña descripción", "pequeñas sentencias" → cut the diminutive.
- **Say instead:** «Las plantillas son un conjunto cerrado y cada una tiene su fórmula fija, así que la traducción a fórmulas es fiable.» «Esta es la primera aportación de FARM.»

### 9. Step 2: from formulas to an automaton (0:34 of 0:30)

- **Guide says:** FL-AT, from the same group as the reward machines; each formula becomes a small automaton (Clicks 1 and 2); the intersection (Click 3); five states for two clauses is clumsy.
- **Missing:** «FL-AT» never named; «cinco estados para dos cláusulas» not said ("un automata muy grande"). Told once: good.
- **Not in the guide:** none.
- **Wrong or risky:** "de los mismos creadores, de las máquinas de recompensas" says too much: FL-AT shares two of its four authors with the 2018 paper; the guide says «del mismo grupo». "DCAs": the slide says DFA (possibly the machine).
- **Hedges and fillers (7):** "implementaría… incorporaría" → «usa»; "La fórmula que sería es" → cut; "dos sencillos pasos", "pequeñito", "sencillita" → cut; "Ahora sí," → cut.
- **Say instead:** «El paso 2 lo hace FL-AT, una herramienta del mismo grupo que creó las máquinas de recompensas.»

### 10. Step 2: our part, preparing the automata (0:35 of 0:40)

- **Guide says:** Click 4: FARM prepares each automaton; merges states that do the same; adds a transition so the task goes on after a lost key and every loss is seen and penalised; merges again; a compact automaton for the same task.
- **Missing:** the second half of the transition's meaning (every loss is seen and penalised, not only the first). Memorised «segunda aportación». The second merge is said.
- **Not in the guide:** "en esencia"; "pequeña simplificación".
- **Wrong or risky:** "añadir un par de estados": it adds an edge (a transition); the states only merge. "una intersección… que aún así codica la tarea perfectamente" → «la misma tarea». Unclear, no guess: "se mete a working por medio".
- **Hedges and fillers (3):** "en esencia hace una pequeña simplificación" → «simplifica»; "se puedan llegar a juntar" → «se unen»; "aún así… perfectamente" → «la misma tarea».
- **Say instead:** «Esta es la segunda aportación de FARM: simplifica cada autómata antes de la intersección.»

### 11. An automaton is not yet an RM (0:15 of 0:20)

- **Guide says:** the automaton is the skeleton: the structure, no rewards; it lacks rewards, progress, rule against preference (the slide adds a fourth: no exploiting). The guide is older here; the slide wins.
- **Missing:** the four missing things are not named (habit 15). The memorised «esqueleto» sentence is said in other words, and fine.
- **Not in the guide:** none.
- **Wrong or risky:** "lo único que nos quedaría es crear una máquina de recompensas": two steps remain (the rewards and the Critic). "nos diga a la gente" → «le diga al agente».
- **Hedges and fillers (1):** "nos quedaría" → «queda».
- **Say instead:** «Es su esqueleto: tiene la estructura de la tarea, pero le faltan las recompensas.»

### 12. Step 3: the rewards (1:10 of 1:20)

- **Guide says:** FARM relies on the agent maximising and fixes an order of endings; points for each step, extra at the end; penalties for undoing progress or breaking a rule; no loop pays; three examples (soft, hard, the shop).
- **Missing:** «ningún bucle da recompensa» is not said ("sin que se pueda aprovechar"), so the reason is lost. The order of endings is only implied. Memorised sentences in other words.
- **Not in the guide:** "ahora queda mucho más claro" (promising clarity, habit 23).
- **Wrong or risky:** "siguiendo una sencilla regla" (rule is the hard kind; and "sencilla" hedges). "maximizar la función de recompensa": the agent maximises the reward, not the function. "tanto la soft como la hard" under "reglas": a preference is penalised, a rule makes the task fail. "que se hace algo del progreso": unclear, quoted. Right: soft penalised and the task goes on; hard marks the task failed with a much bigger penalty.
- **Hedges and fillers (11):** "daríamos", "penalizaríamos", "se marcaría", "recibiría", "se codificaría" → present; "un puntito a cada pasito" ×2, "pasito" → «un punto por cada paso»; "sencilla", "encima", "puede llegar a terminar" → cut.
- **Say instead:** «Ningún bucle da recompensa, así que el agente no puede aprovecharse de la función.» «Una preferencia rota se penaliza y la tarea sigue; una regla rota hace fallar la tarea.»

### 13. Step 4: the Critic (0:31 of 0:25)

- **Guide says:** one last step; because an LLM interprets, another reviews to reduce variability; it sees the RM and the information from the compilation; if it finds a fault it rejects and gives feedback to the first model, and everything repeats.
- **Missing:** «sustituye a la revisión humana»; «Generator»; «pistas»; «reducir la variabilidad». Memorised sentence in other words.
- **Not in the guide:** none.
- **Wrong or risky:** "un crítico simplemente revisaría": «simplemente» shrinks the step whose point is replacing the human review. "una máquina bastante más completa" before the Critic.
- **Hedges and fillers (10):** "revisaría", "recibiría", "daría", "repetiría" → present; "bastante apropiado", "bastante más completa" → cut; "un poco de información", "un poco de feedback" → «las pistas del compilador», «comentarios»; "simplemente" → cut; "Ahora sí" → cut.
- **Say instead:** «Como el Generator es un modelo de lenguaje, su interpretación necesita una revisión, y la hace un segundo modelo, el crítico, que sustituye a la revisión humana.»

### 14. The whole of FARM (0:08 of 0:10)

- **Guide says:** the final picture with the steps; translating and compiling the task into an RM.
- **Missing:** the translate-and-compile sentence; your cuts note «en color, lo que añade FARM».
- **Not in the guide:** none.
- **Wrong or risky:** none.
- **Hedges and fillers (3):** "Y ahora sí… ahora sí" ×2 → cut; "bastante sencillos de ver" → cut (promising clarity again).
- **Say instead:** «Esta es la imagen final de FARM: traduce y compila la tarea en una máquina de recompensas.»

### 15. How we evaluated it (0:26 of 0:30)

- **Guide says:** two questions, qualitative and empirical; Click 1 the machines each method builds for the same tasks; Click 2 agents trained with them and without; different environments.
- **Missing:** the labels «cualitativa» and «empírica»; «correctas» in the first question. Memorised sentence in other words.
- **Not in the guide:** none.
- **Wrong or risky:** "la última parte": experiments is the third of four. "los agentes se aprenden de ellas" → «aprenden con ellas».
- **Hedges and fillers (1):** "sería" → present.
- **Say instead:** «Hemos evaluado FARM con dos preguntas: una cualitativa, si construye las máquinas correctas sin intervención humana, y una empírica, si los agentes aprenden con ellas.»

### 16. Qualitative: do the methods build the RMs? (1:51 of 1:00)

- **Guide says:** 266 task texts, devised on purpose, some reworded; built = no human intervention, passes the Critic and the checks, right reward on synthetic traces; Click 1 FARM builds practically all, ARM-FM a little over half; why it does not build the rest; Click 2 exploits, rewording, extra steps. The guide is older here: the slide takes five clicks (chart, why not built, exploits, rewording, extra steps and the example); the slide wins.
- **Right:** what «construida» means was said as the slide now has it (encodes the task, passes its method's checks, right reward on synthetic traces). Keep it; only say it shorter. The memorised sentence in `frases-de-memoria.md` still has the older wording («sin intervención humana, pasa su crítico y las comprobaciones»): it is your file, change it or drop it.
- **Missing:** the cause: ARM-FM «da por hecho que toda tarea termina en una meta». The proportion words «prácticamente todas» and «poco más de la mitad».
- **Not in the guide:** "sin ninguna referencia específica. Simplemente queríamos evaluar todo lo que pudiéramos".
- **Wrong or risky:** "112 tareas": the slide says 266 task texts, 111 tasks. "sin ninguna referencia específica": the base group holds ARM-FM's own tasks (thesis lines 1714 and 2023). The chart told as "mucha más dificultad… consistentes". "son aquellas que no tienen objetivos": the slide says "mostly". "Farm no, y asegura prácticamente que esto no sucedería" hedges a guarantee (0 of 265, the compiler refuses a rewarding loop). "bastante consistente" → «casi siempre». "pequeño detalle" for the extra steps. Unclear, no guess: "de tres máquinas de las cuales no es capaz de crear RM-FM… en verdad no fue creado".
- **Hedges and fillers (13):** "podría aprovecharse", "sucedería" → present; "asegura prácticamente" → «por construcción»; "bastante consistente"; "pequeño detalle"; "simplemente"; "encima" ×2; "luego" ×3; "Ahora sí".
- **Say instead:** «Una máquina cuenta como construida si cumple tres cosas: codifica bien la tarea, pasa las comprobaciones de su método y da la recompensa correcta con trazas sintéticas.» «FARM construye prácticamente todas; ARM-FM, poco más de la mitad.»

### 17. Empirical: do agents learn with them? (1:30 of 1:10)

- **Guide says:** 60 tasks chosen to stand for the rest; trained with no RM, with ARM-FM's and with FARM's, in the same conditions; learned = a program judges the agent does the task, at least four episodes in five; Click 1 chart and legend; Click 2 total; Click 3 where ARM-FM fails; Click 4 with a goal ARM-FM does better; FARM consistent.
- **Missing:** «un programa juzga» and «en el propio entorno» (the 80% criterion is said right); the three arms are never named here; «en las mismas condiciones»; the white legend entry; «buena evidencia estadística»; the closing «FARM es consistente… supera el resto».
- **Not in the guide:** "(80% de los entornos, perdón, de los episodios)": right content, but a stumble.
- **Wrong or risky:** "de estas 166": 266. "casi que llega a superar hasta Farm": with a goal ARM-FM learns a few more (17 against 15). "con mucha más consistencia": FARM teaches more tasks. "de forma más consistente es Farm el que lideraría": the guide says not to use «consistentemente». "los cuales representarían todo el conjunto": they were chosen to stand for the rest. Hedge in "vendría a ser por este detalle" is right in kind: the thesis says the cause is suggested and no run isolates it.
- **Hedges and fillers (5):** "representarían", "lideraría" → present; "vendría a ser por este detalle" → «probablemente porque»; "casi que" → «aprende algunas más»; "Esta pequeña diferencia" → «gana por poco».
- **Say instead:** «Una tarea cuenta como aprendida si un programa juzga que el agente entrenado la cumple.» «Con objetivo, ARM-FM gana por poco, probablemente porque sus máquinas añaden pasos que la tarea no nombra.»

### 18. The zombie lanes (0:25 of 0:45)

- **Guide says:** a practical example; agents asked to defend one lane over the others; with no RM the agent does not distinguish; the FARM-trained agent prioritises and encodes the preference in its behaviour.
- **Missing:** the memorised sentence; what the chart means (the top lane held «casi siempre» against «menos de la mitad»). It never says «carril».
- **Not in the guide:** none.
- **Wrong or risky:** "le da igual, solo quiere matar zombies": it only receives +1 per zombie; the agent does not "want". "se ciñe a defender la línea de arriba": FARM still kills in the other lanes, fewer. "línea" → «carril».
- **Hedges and fillers (3):** "implicaría" → «implica»; "O sea que" → cut; "Pues" → cut.
- **Say instead:** «La prioridad que pedimos, el agente la aprende.»

### 19. The shop (0:35 of 0:50)

- **Guide says:** a correct RM and still the agent does not learn; the shop with ever harder tasks and larger environments; a limit; other techniques, such as a curriculum. The guide is older here (it says the shop shows an improvement over no RM); the slide wins: same level with and without a correct RM.
- **Missing:** the memorised sentence (said as a verdict on FARM); the example of another technique.
- **Not in the guide:** "Spark sirve, es buena, pero no es una herramienta infalible".
- **Wrong or risky:** the line above changes the point: not «FARM falla», but «una máquina correcta no basta». Unclear, no guess: "a pesar de metodología".
- **Hedges and fillers (1):** "se debería apoyarse junto con otras técnicas" → «hacen falta otras técnicas».
- **Say instead:** «Una máquina correcta no basta: cuando el entorno es así de complejo hacen falta otras técnicas además de la máquina.»

### 20. Conclusions (0:21 of 0:55)

- **Guide says:** a method that builds RMs from natural language, with no human intervention, with formal guarantees, that encode rules and preferences, that does not fall victim to language variability, and improves on earlier work.
- **Missing:** variability; «formales»; ARM-FM by name; more RMs built and more tasks learned; «objetivos».
- **Not in the guide:** none.
- **Wrong or risky:** "algunas reglas": FARM encodes rules and preferences, not "some". Unclear, no guess: "superando lo que las metodologías anteriores me van a atraer".
- **Hedges and fillers (1):** "algunas" → «reglas».
- **Say instead:** «La misma tarea, escrita con otras palabras, da casi siempre la misma máquina.»

### 21. Close (0:06 of 0:05)

- **Guide says:** «Muchas gracias. Quedo a vuestra disposición para las preguntas.»
- **Missing:** both sentences.
- **Not in the guide:** "Y nada más, eso sería todo. Aquí estaría el GitHub".
- **Wrong or risky:** "podemos continuar a preguntarse": unclear grammar.
- **Hedges and fillers (2):** "eso sería todo", "Aquí estaría el GitHub" → present or cut.
- **Say instead:** «Muchas gracias. Quedo a vuestra disposición para las preguntas.»

### 22. Questions

As the guide: nothing to say.

## 3. Habits against the log

Numbers are those of `rehearsal-feedback.md`. Category counts come from a pass over the whole take.

1. **Fillers:** fewer. "pues" 13 → 2, "luego" 11 → 7, "encima" 8 → 6; still "simplemente" 3, "o sea" 4.
2. **Back-references:** repeated, 2 ("lo que hemos comentado antes" on 8, "que hemos mencionado antes" on 17).
3. **Self-corrections:** worse. "perdón" 6 (5 before).
4. **A later slide's point early:** repeated, mild: "esqueleto" on slide 7.
5. **Same idea twice:** gone. Slide 9 told once.
6. **Deep dives:** fewer. Only the product on slide 5 (about 45 words).
7. **Closed** (the repeat of slide 4 on 13 is wanted).
8. **"¿Qué pasa?":** gone. One "Lo que pasa es que".
9. **Offering detail aloud:** gone.
10. **Long story on slide 4:** fewer. 0:45 against 0:30 (was +0:24, now +0:15).
11. **Slide 6 close muddled:** fewer. Clear now, but hedged ("pretendemos").
12. **"la gente" for the agent:** repeated, 12 (slides 3, 4 ×2, 5, 10, 11, 12 ×4, 19 ×2). Probably the machine, but articulate «el agente».
13. **Announcing:** repeated, about 8 ("Sin más dilación" ×2, "comencemos", "vamos a ver/usar/marcar", "veremos").
14. **Diminutives:** fewer. "pasito" 5 → 2, "poquito" 2 → 1, "pequeño" 9 → 7; new "puntito", "pequeñito", "sencillita".
15. **Slide 11's points not named:** repeated.
16. **The automaton called an RM early:** gone.
17. **"No loop pays" hedged:** repeated. Slide 12 never says «ningún bucle»; slide 16 hedges the guarantee ("asegura prácticamente").
18. **Bridge sentences:** fewer. "Ahora podemos ir a la última parte" is the main one.
19. **"el agente" for the LLM:** stays fixed.
20. Struck in the log.
21. **Conditional tense:** fewer overall, 54 → 44 (intro 7, FARM 26, experiments 9, close 2); worse in the experiments (3 → 9).
22. **Soft break said wrong:** gone. Said right on 8 and 12.
23. **Promising clarity:** back, twice. "ahora queda mucho más claro" (12), "bastante sencillos de ver" (14).
24. **"Y ahora sí" as the way in:** repeated, 6 (slides 9, 13, 14 ×2, 16, 20; 5 before).
25. **Results told vaguely or beyond the slide:** repeated and heavier. Slides 16 and 17 ("casi que llega a superar hasta Farm", "mucha más dificultad").
- **Own contribution made small:** repeated, fourth take: "mejorar un poquito" (8), "pequeña simplificación" (10).
- **New: a number said wrong from memory:** "112" (16), "166" (17).
- **New: a gap filled with an unsupported reason:** "sin ninguna referencia específica" (16).
- **New: the agent "wants" or "does not care":** "solo quiere matar zombies" (18).
- **New: judging the method aloud:** "Spark sirve, es buena, pero no es infalible" (19).

## 4. The speech

Connected, spoken, present tense, no hedges. Your own sentences stay where they were right. **Clic N** marks a click; for slides 9 and 10 the numbers follow the guide (Click 4 closes slide 9; the steps of slide 10 come one per click). **De memoria** marks the sentences to say as written. Click numbers on the other slides follow the slides' own notes. Nothing here goes beyond the guides, the slides or the thesis.

### 1 · Title · 40 words

«Buenos días, soy Miquel Gómez y presento mi trabajo de fin de máster: FARM, una propuesta formal para generar máquinas de recompensas en aprendizaje por refuerzo.»
«Gracias al tribunal por estar hoy aquí, y a Eva por tutorizar el trabajo.»

### 2 · Index · 20 words

«Vamos a ver en qué contexto aparece FARM, qué es, cómo lo hemos evaluado y a qué conclusiones hemos llegado.»

### 3 · Reinforcement learning · 124 words

«Estamos en un problema de toma de decisiones, que se resuelve con aprendizaje por refuerzo y se modela con un proceso de decisión de Markov.»
**De memoria:** «Un agente aprende a tomar decisiones actuando sobre un entorno, que le devuelve el siguiente estado y una recompensa.»
**Clic 1**
«Nos fijamos en la recompensa. Es una función, y es la herramienta con la que las personas guían el comportamiento del agente, porque el agente intenta maximizar su valor.»
**De memoria:** «El agente aprende una política que maximiza la recompensa esperada, la que espera acumular en el futuro.»
«Por tanto, lo que aprende depende de cómo se diseñe esa función, y esa es la clave. La diseña a mano un experto del dominio, y codificar un comportamiento en una función es difícil.»

### 4 · Why the reward function is hard · 88 words

«Se suele diseñar a base de prueba y error, viendo qué funciona y qué no. Además, el modelo es markoviano: asume que la recompensa se decide mirando solo lo que pasa ahora. Pero en muchas tareas hace falta saber, además de dónde estamos, cómo hemos llegado hasta aquí.»
**De memoria:** «Una tarea es no markoviana cuando la recompensa no depende solo de dónde está el agente, sino de cómo ha llegado hasta ahí.»
«Entonces nos falta información, tanto para elegir las siguientes acciones como para saber cómo recompensar al agente.»

### 5 · Reward machines · 173 words

«Ante esto, Toro Icarte propuso en 2018 las máquinas de recompensas.»
**De memoria:** «Una máquina de recompensas es un grafo que codifica la función de recompensa en sus transiciones.»
**Clic 1**
«Es una estructura paralela al MDP: avanza a la vez que el agente, emite una recompensa en cada paso y, si ocurre un evento, da una señal. Además permite descomponer la tarea y la recompensa, y así el entrenamiento es más fácil.»
**Clic 2**
«Esa descomposición resuelve el problema no markoviano. El estado u2 codifica información del pasado: el agente ya ha cogido la caja y ha abierto la puerta. Esa es la memoria que necesita una tarea no markoviana, y con ella la función puede dar recompensas usando información pasada.»
**Clic 3**
«Para que también lo haga el agente, le enseñamos por dónde va la máquina.»
**De memoria:** «El agente ve el estado del entorno y el de la máquina, y sobre esa pareja la recompensa vuelve a ser markoviana.»
**Clic 4**
«Más formalmente, es el producto del MDP con la máquina. Pero sigue habiendo un problema: las máquinas se definen a mano.»

### 6 · Who writes the machine · 103 words

«Escribirla a mano funciona, pero necesita un experto, y eso es poco accesible.»
**Clic 1**
«Por eso trabajos como el de Creus Castanyer, de este año, proponen que un modelo fundacional escriba la máquina entera a partir de lenguaje natural. Es ARM-FM. Funciona, pero sigue necesitando intervención humana, y las tareas para las que está diseñado son muy limitadas.»
**Clic 2**
«FARM sigue usando un modelo de lenguaje, pero con técnicas formales hace que las máquinas salgan con garantías y sin intervención humana.»
**De memoria:** «Ese es el objetivo del trabajo: codificar de forma fiable, en una máquina de recompensas, la tarea que una persona quiere enseñar al agente.»

### 7 · FARM with an example · 147 words

**De memoria:** «FARM es un framework que coge una tarea escrita en lenguaje natural y devuelve una máquina de recompensas.»
**Clic 1**
«Lo vemos con un ejemplo. El agente lleva una tienda y debe servir a un cliente: coger la comida, cocinarla y entregarla, en ese orden. Y, si es posible, no servir mientras suena la sirena.»
**De memoria:** «Servir en ese orden es obligatorio, es hard; lo de la sirena es una preferencia, es soft.»
«Así concretamos prioridades dentro de una misma tarea.»
**Clic 2**
«Esta es la máquina de recompensas que construye FARM.»
**Clic 3**
«Codifica estos pasos y el objetivo en estas transiciones, y qué pasa al romper la preferencia o la regla en estas otras.»
**Clic 4**
«FARM hace esto en cuatro pasos.»
**Clic 5**
«Interpreta la tarea para traducirla a un lenguaje formal, y desde ahí la compila en una máquina de recompensas.»
**Clic 6**
«Para seguir los pasos con más detalle, usamos un ejemplo algo más simple.»

### 8 · Step 1: from the task to a formal language · 172 words

**De memoria:** «El paso 1 lo hace NL2LTL, una herramienta de IBM que traduce la tarea a fórmulas de LTL, Linear Temporal Logic, una lógica temporal.»
**Clic 1**
«Por dentro, un modelo de lenguaje, el Generator, descompone la tarea en subinstrucciones, que desde aquí llamamos cláusulas, usando plantillas.»
**Clic 2**
«Las plantillas establecen las relaciones entre los eventos que pueden ocurrir en el entorno.»
**De memoria:** «Las plantillas son un conjunto cerrado y cada una tiene su fórmula fija, así que la traducción a fórmulas es fiable.»
**Clic 3**
«En el ejemplo, el modelo identifica dos eventos: llegar al objetivo, que debe aparecer, es una plantilla Existence; y no perder la llave, que es lo contrario, es Absence.»
**Clic 4**
«Como la herramienta se quedaba corta, FARM añade la descripción del entorno donde se ejecuta la tarea, para facilitar la traducción, y una prioridad por cláusula, para ganar expresividad. Llegar al objetivo es hard: si se rompe, la tarea falla. No perder la llave es soft, una preferencia: si se rompe, se penaliza y la tarea sigue. Esta es la primera aportación de FARM.»

### 9 · Step 2: from formulas to an automaton · 53 words

«El paso 2 lo hace FL-AT, una herramienta del mismo grupo que creó las máquinas de recompensas: pasa de las fórmulas a un solo autómata.»
**Clic 1** · **Clic 2**
«Convierte cada fórmula en un pequeño autómata,»
**Clic 3**
«y los junta con una intersección, que codifica la tarea con eventos. Pero cinco estados para dos cláusulas es muy farragoso.»

### 10 · Step 2: our part, preparing the automata · 81 words

**Clic 4** (the last click of slide 9)
«Por eso FARM prepara cada autómata antes de unirlos.»
**Clic 1** (first step)
«Primero, los estados que hacen lo mismo se unen.»
**Clic 2**
«Después añade una transición, para que la tarea siga tras perder la llave en vez de fallar, y para que cada pérdida se vea y se penalice, no solo la primera.»
**Clic 3**
«Y vuelve a unir estados iguales.»
**Clic 4** (the intersection)
«La intersección queda mucho más compacta y sigue codificando la misma tarea.»
**De memoria:** «Esta es la segunda aportación de FARM: simplifica cada autómata antes de la intersección.»

### 11 · An automaton is not yet an RM · 46 words

«Un autómata todavía no es una máquina de recompensas.»
**De memoria:** «Es su esqueleto: tiene la estructura de la tarea, pero le faltan las recompensas.»
**Clic 1**
«Le faltan cuatro cosas: las recompensas, premiar el progreso, distinguir una regla de una preferencia y evitar que el agente explote la recompensa.»

### 12 · Step 3: the rewards · 154 words

**De memoria:** «FARM se apoya en que el agente va a maximizar la recompensa, y fija un orden entre las formas en que puede acabar un episodio.»
«Así al agente le resulta más rentable resolver la tarea, o al menos empezarla, que no hacer nada o romper una regla. Le damos puntos por cada paso hacia el objetivo, con un extra si llega. Y penalizamos que deshaga progreso o que rompa una regla, mucho más una regla que una preferencia.»
**De memoria:** «Ningún bucle da recompensa, así que el agente no puede aprovecharse de la función.»
«Tres ejemplos. Perder la llave como preferencia se penaliza, pero el agente puede seguir y terminar la tarea. En su versión hard, la tarea falla y la penalización es mucho mayor. Y en la tienda, cada paso da recompensa hasta el final; si sirve con la sirena sonando, termina igual pero con menos recompensa, y si rompe el orden, la tarea falla.»
**Clic 1** (the RM moves up and the closing line stays on screen; nothing more to say)

### 13 · Step 4: the Critic · 77 words

«Con esto solo queda un último paso.»
**De memoria:** «Como el Generator es un modelo de lenguaje, su interpretación necesita una revisión, y la hace un segundo modelo, el crítico, que sustituye a la revisión humana.»
**Clic 1**
«Así se reduce la variabilidad. El crítico no mira solo la máquina de recompensas, sino también la información extraída de la compilación: las pistas del compilador. Si ve algún fallo, rechaza y da comentarios al Generator, y se repite todo desde el principio.»

### 14 · The whole of FARM · 23 words

«Esta es la imagen final de FARM: traduce y compila la tarea en una máquina de recompensas. En color, lo que añade FARM.»

### 15 · How we evaluated it · 76 words

«Ahora que sabemos qué es FARM, vamos a ver cómo lo hemos evaluado.»
**De memoria:** «Hemos evaluado FARM con dos preguntas: una cualitativa, si construye las máquinas correctas sin intervención humana, y una empírica, si los agentes aprenden con ellas.»
**Clic 1**
«En la primera miramos las máquinas que construye cada método para las mismas tareas.»
**Clic 2**
«En la segunda miramos qué pasa al usarlas y al no usarlas: agentes entrenados con esas máquinas y sin ninguna. Todo en distintos entornos.»

### 16 · Qualitative: do the methods build the RMs? · 180 words

«Hemos definido a propósito 266 textos de tarea, desde tareas por pasos hasta reglas y prioridades. Algunas están escritas también con otras palabras, para comprobar la robustez ante la variabilidad del lenguaje.»
«Una máquina cuenta como construida si cumple tres cosas: codifica bien la tarea, pasa las comprobaciones de su método y da la recompensa correcta con trazas sintéticas.»
**Clic 1**
«FARM construye prácticamente todas. ARM-FM, poco más de la mitad; en blanco, las que no construye.»
**Clic 2**
«ARM-FM no construye el resto porque da por hecho que toda tarea termina en una meta: con reglas y preferencias, su máquina no responde a lo que pide la tarea. Por eso no se ha podido evaluar en los carriles de zombis ni en la tienda.»
**Clic 3**
«De las que sí construye, una parte tiene fallos que el agente puede aprovechar; las de FARM no tienen ninguno, por construcción.»
**Clic 4**
«Y las tareas escritas con otras palabras casi nunca dan la misma máquina con ARM-FM; con FARM, casi siempre.»
**Clic 5**
«Además, ARM-FM añade pasos que la tarea no nombra; FARM se limita a lo que la tarea pide.»

### 17 · Empirical: do agents learn with them? · 201 words

«Para la parte empírica entrenamos agentes en 60 tareas, elegidas para representar al resto. Cada tarea se entrena de tres formas: sin máquina, solo con la recompensa del entorno; con la máquina de ARM-FM; y con la de FARM, en las mismas condiciones. Después comprobamos en el propio entorno si el agente llega al objetivo y no rompe ninguna regla. Es la misma prueba para los tres métodos.»
**De memoria:** «Una tarea cuenta como aprendida si un programa juzga que el agente entrenado la cumple.»
«Es decir, si el agente la hace al menos en cuatro de cada cinco episodios.»
**Clic 1**
«Cada método tiene su color. Relleno: aprendida. Rayado: entrenada, pero no aprendida. Blanco: máquina no construida.»
**Clic 2**
«En total, con FARM se aprenden más tareas que con ARM-FM y que sin máquina, con buena evidencia estadística.»
**Clic 3**
«ARM-FM falla sobre todo al generar la máquina, y eso es lo que resuelve FARM: en las tareas sin objetivo, para las que no estaba preparado, no es capaz de construirla.»
**Clic 4**
«En las tareas con objetivo, ARM-FM gana por poco, probablemente porque sus máquinas añaden pasos que la tarea no nombra. Aun así, FARM es consistente tanto al generar como al entrenar, y por eso supera al resto.»

### 18 · The zombie lanes · 94 words

«Para ver en la práctica qué implica usar o no FARM, un ejemplo: se pide a los agentes que defiendan uno de los carriles por encima de los otros. Fijaos en cómo se mueven: sin máquina, el agente recorre los tres carriles; con FARM, se queda en los de arriba.»
**Clic 1**
«Con FARM, el agente defiende el carril de arriba casi siempre; sin máquina, menos de la mitad de los episodios. Sin máquina no distingue los carriles; con FARM prioriza uno y lo codifica en su comportamiento.»
**De memoria:** «La prioridad que pedimos, el agente la aprende.»

### 19 · The shop · 115 words

«Por último, qué pasa cuando la máquina es correcta y el agente aun así no aprende. Lo llevamos al extremo con la tienda: tareas cada vez más complicadas, en entornos cada vez más grandes.»
**Clic 1**
«FARM construye una máquina correcta para todas las tareas entrenadas, y aun así más de una cuarta parte no se aprenden. Cuanto más pide la tarea, menos se aprende: cocinar se aprende, pero la sirena y las caídas no. Y con una máquina correcta o sin máquina, los agentes se quedan en el mismo nivel.»
**De memoria:** «Una máquina correcta no basta: cuando el entorno es así de complejo hacen falta otras técnicas además de la máquina.»
«Por ejemplo, un currículo de tareas.»

### 20 · Conclusions · 84 words

«Llegamos a las conclusiones. Hemos conseguido una metodología que, a partir de lenguaje natural, crea máquinas de recompensas sin intervención humana y con garantías formales: ninguna máquina de FARM permite explotar la recompensa. Permite codificar objetivos, reglas y preferencias en una misma tarea, y no ser víctimas de la variabilidad del lenguaje: la misma tarea, escrita con otras palabras, da casi siempre la misma máquina. Y mejora el estado del arte: FARM construye más máquinas que ARM-FM, y con ellas se aprenden más tareas.»
*Solo si sobra tiempo (no contado):* «Como trabajo futuro, que el modelo de lenguaje escriba las fórmulas directamente, sin plantillas, y conseguir máquinas más pequeñas.»

### 21 · Close · 9 words

«Muchas gracias. Quedo a vuestra disposición para las preguntas.»

### 22 · Questions

Nothing to say.

### Words and time

| Part | Words | Spoken at 163 a minute | Budget |
|---|---|---|---|
| Title and index | 60 | 0:22 | 0:30 |
| Introduction | 488 | 3:00 | 3:15 |
| FARM | 753 | 4:37 | 6:00 |
| Experiments | 666 | 4:05 | 4:15 |
| Conclusions and close | 93 | 0:34 | 1:00 |
| **Total** | **2060** | **12:38** | **15:00** |

With about 50 clicks (about 0:42): **13:20** against 15:00 and the 14:30 target. Per slide, words: 1: 40 · 2: 20 · 3: 124 · 4: 88 · 5: 173 · 6: 103 · 7: 147 · 8: 172 · 9: 53 · 10: 81 · 11: 46 · 12: 154 · 13: 77 · 14: 23 · 15: 76 · 16: 180 · 17: 201 · 18: 94 · 19: 115 · 20: 84 · 21: 9 · 22: 0.

Checkpoints at 163 words a minute plus the clicks: slide 6 ends at about 3:33, slide 14 at about 8:25, slide 19 at about 12:45, the end at about 13:20. Slides 16 and 17 run about 0:11 and 0:07 over their own budgets (many points, five and four clicks); the FARM part, more than a minute under its budget, gives it back.

## 5. Where your guides no longer match the slides

Your guides are yours: nothing in them was changed. Where the two differ, the slide is the reference, and the speech above follows the slide.

| Slide | Guide says | Slide, notes or thesis say |
|---|---|---|
| 6 | Two ARM-FM limits (`guia-diapositivas-1-14.md:93-95`) | Four limits: no formal check, same task with another RM each time, only steps, human intervention (`20-intro.html:243-275`) |
| 7 | No click marks | Six clicks (`30-farm-a.html:4-9`) |
| 9–10 | «Clic 4: por eso FARM prepara…» under slide 10 (`guia-diapositivas-1-14.md:163`) | The fragment is on slide 9 (`30-farm-a.html:232`); slide 10's steps are its own four clicks (`:345-350`) |
| 11 | Three missing things (`guia-diapositivas-1-14.md:177-179`) | Four: adds «nada impide que el agente explote la recompensa» (`31-farm-b.html:35`) |
| 12 | «su versión hard no penaliza mayor mente y marca la tarea como fallida» (`guia-diapositivas-1-14.md:192`) | «Hard: la penalización es de 10 y el episodio acaba» (`31-farm-b.html:121-122`): a much bigger penalty |
| 12 | «Ningún bucle da recompensa» before the three examples (`guia-diapositivas-1-14.md:186-193`) | The closing phrase comes at the last click, after the examples (`31-farm-b.html:124`) |
| 16 | «construida» and «correcta» as two steps (`guia-diapositivas-15-22.md:36-37`); the memorised sentence says «pasa su crítico y las comprobaciones» (`frases-de-memoria.md:30`) | One «Built» with three conditions: encodes the task, passes its method's checks, synthetic traces (`40-experiments.html:63-68`) |
| 16 | «se han definido 266 tareas»; two clicks (`guia-diapositivas-15-22.md:32`, `:39-47`) | 266 task texts = 111 tasks (`:57-59`); five clicks (`:52-55`) |
| 17 | «De las tareas anteriores, 60» (`guia-diapositivas-15-22.md:55`) | "60 / 266 tasks" mixes units; the thesis takes the 60 from the 126-task benchmark (`40-experiments.html:138`; `tex:1739`) |
| 17 | «mejora incluso a Farm, ya que añade… estos pasitos extra» (`guia-diapositivas-15-22.md:73`) | The thesis only suggests it: "no run isolates it" (`tex:2269-2276`); the notes: «todo apunta… ningún experimento la aísla» (`40-experiments.html:170`) |
| 18 | The FARM agent encodes «la preferencia» (`guia-diapositivas-15-22.md:83`) | The top lane is the hard rule (`guia-diapositivas-15-22.md:86`; `40-experiments.html:223`) |
| 19 | «se ve claramente cómo se mejora respecto a no usar una máquina» (`guia-diapositivas-15-22.md:93`) | With a correct RM or none, the agents stay at the same level; only the asterisk differs (`40-experiments.html:272-274`) |
| 20 | Variability as its own point (`guia-diapositivas-15-22.md:107`) | The slide's four rows have none; its notes do (`50-conclusions.html:57`) |
⚛️React Not Detected
React is not detected on this page.
Please ensure you're visiting a React application.
