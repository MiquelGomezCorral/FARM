# Slides 16 and 17 rebuilt: speech to take from (17 December)

Your guides are not touched. Slide 16 now has five clicks (it had two) and slide 17 opens with other points, so
sections 16 and 17 of your guide no longer match the slides. This is a proposal in the guide's format: copy what you
like, in your own words, or ignore it.

## 16. Cualitativa: ¿construyen los métodos las máquinas? (1:00, cinco clics)

- Al entrar, de dónde salen las tareas
- Miramos las máquinas mismas, de ARM-FM y de FARM (se dice; no está en la diapositiva)
- Los textos de tarea: casi la mitad de las tareas, escritas también con otras palabras (266 textos; 52 de 111 tareas)
- Reunidas para esta evaluación: desde las listas de pasos de ARM-FM hasta reglas y eventos
- **De memoria:** «Una máquina cuenta como construida si, sin intervención humana, pasa su crítico y las comprobaciones.»
- Clic 1, la gráfica: cuántas construye cada método
  - FARM, prácticamente todas, y todas correctas (265 de 266)
  - ARM-FM, poco más de la mitad (152); en blanco, las que no construye (114)
- Clic 2, las que ARM-FM no construye: sobre todo tareas sin objetivo
  - Por qué: da por hecho que toda tarea termina en una meta
  - Para los carriles de zombis y la tienda, ninguna
- Desde aquí, las que sí construye: un punto por clic
- Clic 3: una parte se puede explotar (24 de 152); las de FARM no, por construcción
- Clic 4: con otras palabras casi nunca da la misma máquina (3 de 29 tareas); FARM, casi siempre (47 de 52)
- Clic 5, el dibujo: premian también pasos que la tarea no nombra
  - La tarea solo pide la caja; la de ARM-FM premia además mover la bola, coger la llave y abrir la puerta
  - La de FARM premia solo la caja

- No decir: «algunas complicaciones» (es casi la mitad sin construir), ni «ARM-FM no cumple en ninguno» (sí cumple en
  parte: «una parte», «casi nunca»), ni que los pasos de más sean un error (por sí mismos no lo son).

En la parte cualitativa miramos las máquinas mismas, de ARM-FM y de FARM. Las tareas las hemos reunido para esta
evaluación: van desde las listas de pasos para las que se diseñó ARM-FM hasta las reglas y los eventos que añade
FARM; casi la mitad están escritas también con otras palabras. **Una máquina cuenta como construida si, sin intervención humana, pasa su crítico y las
comprobaciones.** (Clic) FARM construye prácticamente todas, y todas son correctas. ARM-FM, poco más de la mitad.
(Clic) Las que no construye son sobre todo tareas sin objetivo, porque da por hecho que toda tarea termina en una
meta; para los carriles de zombis y la tienda no construye ninguna. (Clic) De las que sí construye, una parte se puede
explotar; las de FARM no, por construcción. (Clic) Con otras palabras casi nunca da la misma máquina; FARM, casi
siempre. (Clic) Y sus máquinas premian también pasos que la tarea no nombra: aquí la tarea solo pide coger la caja, y
la de ARM-FM premia además mover la bola, coger la llave y abrir la puerta. La de FARM premia solo la caja.

## 17. Empírica: ¿aprenden los agentes? (solo cambia la entrada; los cuatro clics siguen igual)

- Al entrar, qué tareas y cómo se entrenan
- Antes: una máquina por cada texto de tarea (266). Ahora: 60 tareas, elegidas para representar al resto
  - Fuera quedan las que un agente parado ya cumple: no prueban nada al entrenar
- Cada una, de tres formas: sin máquina (solo la recompensa del entorno), con la de ARM-FM y con la de FARM
  - El mismo algoritmo y el mismo entrenamiento para los tres

En la parte empírica entrenamos agentes. Antes pedíamos una máquina por cada texto de tarea; para entrenar tomamos 60
tareas, elegidas para representar al resto, y dejamos fuera las que un agente parado ya cumple, porque no prueban
nada. Cada una se entrena de tres formas: sin máquina, solo con la recompensa del entorno; con la máquina de ARM-FM; y
con la de FARM. El algoritmo y el entrenamiento son los mismos para los tres.

## Slide 17: how to say "learned" without "a program judges"

Say what is checked and why, not who checks it:

> «No miramos la recompensa, porque cada método entrena con la suya y una RM puede estar mal. Después de entrenar, ponemos al agente a hacer la tarea y comprobamos en el propio entorno si la hace: si llega al objetivo y no rompe ninguna regla. Es la misma prueba para los tres métodos. Una tarea cuenta como aprendida si el agente la hace al menos en cuatro de cada cinco episodios.»

Short version:

> «Después de entrenar, comprobamos en el propio entorno si el agente hace la tarea: llega al objetivo y no rompe ninguna regla. La misma prueba para los tres métodos.»

If they ask:

- Quién comprueba: un programa del benchmark, escrito a mano para cada entorno; no es un modelo de lenguaje ni depende de la RM de ningún método.
- Cuánto: cien episodios por ejecución; la ejecución pasa con el ochenta por ciento, y la tarea cuenta como aprendida si pasan al menos dos de sus tres ejecuciones.
- Tareas solo con preferencias: no hay nada duro que comprobar, así que se comparan con un agente parado; tiene que actuar y romper menos preferencias que él.
- Si la RM termina el episodio demasiado pronto, ese episodio cuenta como fallado.

## Slide 16, on entering: what "built" means (after the change of 2026-12-17, 23:57)

The slide now lists three points under `Built` and no longer says "with no human intervention". Proposed sentence
for the guide, in place of the one that explains "built":

> Una RM cuenta como construida cuando cumple tres cosas: codifica bien la tarea, según su Critic; pasa las
> comprobaciones de su método; y, al pasarle trazas sintéticas de la tarea, da la recompensa correcta. Todo sin que
> nadie la revise.

Short version: «Construida quiere decir tres cosas: codifica bien la tarea, pasa las comprobaciones de su método y
da la recompensa correcta con trazas sintéticas, sin que nadie la revise.»
