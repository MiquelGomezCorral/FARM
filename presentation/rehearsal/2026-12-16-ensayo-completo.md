# Full rehearsal, 16 December (16:00, slides 1 to 23)

2613 words at 163 words per minute. The pace is fine and steady; the time is words. The two guides tell the same
talk in about 2360 words, which at your pace is 14:30.

## Time by part

| Part | Said | Budget |
|---|---|---|
| Title and index (1, 2) | 0:23 | 0:30 |
| Introduction (3 to 6) | 3:44 | 3:15 |
| FARM (7 to 15) | 6:52 | 6:15 |
| Experiments (16 to 20) | 4:36 | 4:00 |
| Conclusions and close (21, 22) | 0:24 | 1:00 |

Over budget: slide 16 (+25 s), 4 (+24), 13 (+17), 17 (+15), 5 (+12), 7 (+12), 14 (+10).
Under: slide 21 got 19 s of its 55.

## The three things that matter most

1. **Experiments told vaguely.** Your rule, said after this feedback: the numbers are on the slide, so you do not read
   them; you say what they mean. Agreed, and the guide now does that. What stays is that the meaning has to be exact.
   "Algunas complicaciones" hides that ARM-FM builds only a bit more than half, and "en ninguno de los dos casos
   cumpliría" says more than the numbers allow. Say the proportion in words: "prácticamente todas", "poco más de la
   mitad", "una parte", "casi nunca".
2. **The conclusions got 19 seconds.** The talk has to land there: five sentences, one per row as it comes in.
3. **FARM is told as if it might happen.** 40 of the 54 conditionals are in the FARM part ("codificaría", "se
   refinaría", "asignaría"). In the experiments there are 3: when you tell what you did, you already speak firm.
   FARM does these things too: "traduce", "compila", "asigna", "revisa".

## Sentences to stop saying

- **Slide 17:** "ARM-FM en ninguno de estos dos casos cumpliría". Not true as said: 24 of its 152 RMs can be exploited
  (so most cannot) and it gives the same RM in 3 of 29 tasks. Say "una parte de las de ARM-FM se puede explotar" and
  "casi nunca da la misma máquina".
- **Slide 17:** "de las tareas en las que ARM-FM falla, la mayoría o prácticamente todas son de entornos de reglas y
  preferencias". The slide says it the other way round, and that is the safe one: for the zombie lanes and the shop,
  ARM-FM builds no RM.
- **Slide 13:** "En caso de romper una regla, se le permite llegar al final con un poquito menos de puntos". That is the
  preference. A broken rule makes the task fail.
- **Slide 7:** "No pasaría nada" for the soft part. It is penalised and the agent goes on. This had gone in the last take.
- **Slide 20:** "tareas en las que FARM no es capaz de aprender". FARM builds the right RM for all of them; it is the
  agent that does not learn. As said, it sells against you.
- **Slide 6:** "el conjunto de tareas que usan no es muy allá" and "algunos defectos". Vague, and it sounds dismissive of
  a published paper. The slide has the four exact limits. "Nosotros pretendemos" is back too.
- **Slide 18:** "FARM se complica un poco por esto de que no añade pasos extra". The cause is right and it is in the
  thesis ("A right RM is not enough": FARM's RM pays only the steps the task names, ARM-FM's also pays steps the task
  leaves out, which can leave the agent without reward on the way). Only the wording is weak. Say it firm and as the
  probable cause, since no run isolates it: "probablemente porque sus máquinas premian también pasos intermedios que
  la tarea no nombra". Corrected on your word: I had said the thesis gives no cause.
- **Slide 16:** "agentes reales" (settled: "agentes"), and the "eventos sintéticos" detail, which is not on the slide.

## Slide by slide

| Slide | Said (budget) | Keep | Change |
|---|---|---|---|
| 1 | 16 s (10) | Fine. | |
| 2 | 7 s (20) | Fine. | |
| 3 | 40 s (45) | Length; "la política que maximice dicha recompensa". | Missing from your own notes: "toma de decisiones", the five parts of the MDP in one breath, "una función matemática: un número real en cada paso". |
| 4 | 54 s (30) | "Codificar el comportamiento en una función". | "Prueba y error" was never said, and you made it the main point. One sentence for it, one for the three risks, one for the non-Markovian tasks (you used three that say the same). |
| 5 | 82 s (70) | Fixed: the RM is the answer ("viene como anillo al dedo"), "por dónde va la máquina", the cartesian product. | The task is never named (caja, puerta, salida). u2 is not used, third take. No tuple. The pay-off is missing: "la recompensa vuelve a ser markoviana, así que sirve cualquier algoritmo conocido". |
| 6 | 49 s (50) | Length. | The four limits of ARM-FM as the slide has them. "FARM construye la máquina con herramientas formales, lo que nos da garantías". The objective sentence is missing. |
| 7 | 82 s (70) | The four steps in one sentence. | Name the three steps (coger, cocinar, entregar), not "un par de pasos". Missing your own note: "la tarea se descompone en pasos y cada paso es un estado". The small task is not said in words, again. |
| 8 | 74 s (70) | LTL said as temporal logic; the events idea. | "Más o menos serían subinstrucciones": use your settled sentence. "Bastante directa" → "tiene su fórmula fija, así que la traducción es fiable". "Se quedaría un poco simple" → "Aquí está la primera aportación de FARM". Drop "lo que hemos comentado antes". |
| 9 | 21 s (30) | Fixed: what a hard break does is said. | Without "básicamente" and "simplemente". |
| 10 | 33 s (30) | Fixed: the two steps told once. FL-AT "de los mismos creadores". | Say the number: "cinco estados para dos cláusulas". It is what makes "es bastante grande" true. |
| 11 | 36 s (40) | Length. | "Se introduce aquí en el medio y haría en esencia una pequeña simplificación": third take that makes your own contribution small. "Esta es la segunda aportación de FARM". End on the number: "dos estados donde había cinco". The last sentence trails off. |
| 12 | 19 s (20) | "Esqueleto". | The sentence ends unfinished ("o cuando."). The three gaps: nada premia el progreso; regla y preferencia rotas se ven igual; nada impide que el agente explote la recompensa. |
| 13 | 97 s (80) | "Evitando que pueda aprovecharse". The key examples, soft then hard. | The shop example with its numbers: 13, 12 and −10. "Bastante robusta" → "fiable", third take. Without "esas pequeñas desigualdades, que en esencia nos vienen a decir". |
| 14 | 35 s (25) | "Otro revise que esta interpretación". | The claim of the slide is missing: the critic "sustituye a la revisión humana". "Algunas pistas, algunos objetos" → "hechos exactos que le da el compilador". "Un pequeño comentario, un poquito de situar" → "vuelve al paso 1 con sus comentarios". |
| 15 | 14 s (10) | Good, one sentence. | Add the critic, and "en color, lo que añade FARM". |
| 16 | 70 s (45) | The two questions; 60 tasks, three methods. | The biggest overrun. "Construida" in one sentence: it passes its critic and the same test episodes for both methods, with no human intervention (the guide has it). "La parte cualitativa", not "los métodos cualitativos". Same algorithm and training for the three; a program judges. |
| 17 | 65 s (50) | "ARM-FM añade pasos, FARM se limita a lo que hay". | The meaning, exact: FARM builds practically all and all are right, ARM-FM a bit more than half; none of FARM's can be exploited, a part of ARM-FM's can; the same RM almost always against almost never. Close with the slide's line on the zombie lanes and the shop. |
| 18 | 51 s (50) | The tasks with no goal as the place where ARM-FM loses. | Where each method fails: ARM-FM at generation (no goal: it does not build most RMs), with FARM at training (with a goal: ARM-FM learns a few more, probable cause the extra steps of slide 17). Without "consistentemente" and "destaca". |
| 19 | 46 s (45) | Length. | Say the task first (one hard rule, two preferences); as told, the two agents seem to have different tasks. "En menos de la mitad de los episodios" against "en casi todos" ("estados" was a slip). Close: with FARM's RM the agent puts the hard rule first. |
| 20 | 45 s (50) | Size and steps as the two ways it gets harder. | The subject: the agent does not learn, although the RM is right. Close short: "una máquina correcta no basta: hacen falta otras técnicas". |
| 21 | 19 s (55) | | Five sentences. Missing: "sin un experto humano", "el agente no puede explotar la recompensa", "metas, reglas y preferencias en una misma tarea", and ARM-FM by name instead of "metodologías anteriores". |
| 22 | 6 s (5) | | "Muchas gracias. Quedo a vuestra disposición para las preguntas." |

## Every hedge, by slide

- **3:** "vendría a ser en verdad una función".
- **4:** "bastante complicado", "como que hay algunos problemas".
- **5:** "vendrían a ser pequeños grafos", "cada pasito", "algo que podría aprender el agente".
- **6:** "un pequeño problema", "no es algo muy accesible", "no es muy allá", "algunos defectos", "nosotros pretendemos".
- **7:** "un par de pasos", "no pasaría nada", "cada pasito", "pues bueno", "cuatro pasitos", "un pequeño ejemplo",
  "bastante más simple".
- **8:** "más o menos serían", "bastante directa", "se quedaría un poco simple".
- **9:** "básicamente", "simplemente".
- **10:** "dos sencillos pasos", "pequeñas fórmulas", "un pequeño autómata", "algo farragoso", "bastante grande".
- **11:** "en esencia una pequeña simplificación", "un par de aristas", "nodos que igual hacen lo mismo".
- **13:** "esas pequeñas desigualdades", "en esencia nos vienen a decir", "cada pasito" (twice), "una pequeña
  penalización", "más o menos algo así", "un poquito de menos puntos", "bastante robusta", "podríamos entrenar".
- **14:** "es bastante adecuado", "algunas pistas, algunos objetos", "un pequeño comentario, un poquito de situar".
- **16:** "la cosa es que", "efectivamente" (twice).
- **17:** "prácticamente todas", "algunas complicaciones", "en esencia", "bastante robusto", "cumpliría", "todo este cacho",
  "la mayoría o prácticamente todas".
- **18:** "en esencia", "ciertas tareas", "apenas", "prácticamente todos", "se complica un poco".
- **19:** "para ver un poco", "simplemente" (twice), "casi todos".
- **20:** "de primera sí".
- **21:** "efectivamente", "unas garantías".

## Habits, against the list

- **Conditional:** 54 (10 introduction, 40 FARM, 3 experiments, 1 close). 50 in the last take.
- **Diminutives:** "pasito" 5, "poquito" 2, "pequeño" 9 (6 in the last take).
- **Your contribution made small** (slides 8 and 11): third take in a row.
- **"Bastante robusta / confiable"** on slide 13: third take.
- **u2 not used** on slide 5: third take. **The small task not said in words** on slide 7: again.
- **Back-references:** 2 ("lo que hemos comentado antes", "esto que decíamos").
- **"No pasaría nada"** for soft: back after one clean take.
- **New, "Y ahora sí"** as the way into a slide: 5 times (7, 12, 15, 16, 19). It sounds as if what came before was not
  the real thing.
- **New, results told vaguely:** words that say less or more than the slide ("algunas complicaciones", "en ninguno"),
  slides 16 to 19. Reading the numbers aloud is not the fix; the exact meaning is.
- **Fillers:** "pues" 13, "luego" 11, "encima" 8, "bastante" 7, "efectivamente" 4, "en esencia" 4; "perdón" 5 times.
- **Gone:** promising clarity ("se ve súper bien"): none. Slide 10 told twice: gone. Slide 9 without the hard break: gone.
  Slide 5 blaming the RM for the non-Markovian problem: gone.

## What to do next

1. Slides 16 to 21 from the guide, aloud, twice. They are the part you have rehearsed once, and said as written they
   take 3:15.
2. Slides 4 and 13 from the guide: together they cost 40 s more than their budget.
3. Then a full run. Target 14:30, so a slip does not take you past 15:00.
