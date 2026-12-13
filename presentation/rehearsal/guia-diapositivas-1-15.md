# Guía hablada, diapositivas 1 a 15 (unos 9:30)

Sale de tu ensayo de 9:35, limpiado: sin muletillas, en presente y con lo que hemos ido fijando. No es para memorizar.
Cada diapositiva tiene los puntos y, debajo, una versión hablada de cómo unirlos.

## 1. Título (0:10)

- Quién eres y el título.
- Gracias al tribunal y a Eva.

Buenos días, soy Miquel Gómez y vengo a presentaros mi TFM, una propuesta formal para la generación de máquinas de
recompensa en aprendizaje por refuerzo. Antes de seguir, quiero dar las gracias al tribunal por estar aquí y a Eva por
tutorizar el trabajo.

## 2. Índice (0:20)

- Las cuatro partes, en una frase.

Primero voy a introducir el aprendizaje por refuerzo y las máquinas de recompensa, después explicaré qué es FARM, cómo
lo hemos evaluado y a qué conclusiones hemos llegado.

## 3. Aprendizaje por refuerzo (0:25)

- Un agente actúa, el entorno cambia, el agente recibe una recompensa y aprende de ella.

Trabajamos en aprendizaje por refuerzo, donde un agente actúa en un entorno, el entorno cambia y, a partir de ese
cambio, el agente recibe una observación y una recompensa, que es de lo que aprende.

## 4. La recompensa guía al agente (0:45)

- La recompensa es cómo el usuario le dice al agente qué hacer; el agente maximiza lo que recibe.
- Definir la función de recompensa es difícil.
- Solo al final: aprende mal. Paso a paso: hay que saber cuándo y cuánto. Y un fallo en la función se explota.

De todo esto nos vamos a centrar en la recompensa, porque es lo que permite al usuario guiar al agente para que aprenda
lo que él quiere. Se define una función de recompensa y el agente intenta maximizar el valor que recibe de ella. El
problema es que definir esa función es difícil. Si solo se da una recompensa al final de la tarea, después de muchas
acciones, el agente aprende mal en la práctica, y si se da paso a paso, por cada cosa importante que hace, entonces hay
que saber cuándo darla y cuánto dar. Y además hay que ir con cuidado, porque si la función tiene algún fallo, el agente
lo encuentra y lo explota.

## 5. Máquinas de recompensa (1:00)

- Qué son: grafos pequeños que llevan la función de recompensa en sus transiciones (Toro Icarte, 2018).
- Cómo funcionan: cuando ocurre un evento, la máquina cambia de estado y da una recompensa.
- Para qué sirven: tareas con varios pasos y reglas, donde hay que recordar (no markovianas).
- Para qué no: contar sin límite, optimizar.

Ante esto, en la literatura se han propuesto varias soluciones y nosotros nos fijamos en una, las máquinas de
recompensa, que propuso Toro Icarte en 2018 y que son grafos pequeños que codifican la función de recompensa en sus
transiciones. El agente va actuando y, cuando ocurre un evento importante, la máquina cambia de estado y da una
recompensa. Se usan para tareas con varios pasos y con reglas, es decir, tareas en las que hay que recordar lo que ya
ha pasado, que es lo que se conoce como tareas no markovianas. En cambio, no sirven para contar sin límite, porque el
grafo es finito, ni para optimizar, como sería encontrar el camino más corto.

## 6. ¿Quién escribe la máquina? (0:50)

- A mano: hace falta un experto.
- ARM-FM (Creus Castanyer, este año): un modelo de lenguaje la genera; pocos tipos de tarea, sin garantías, con una
  persona que revisa.
- FARM: cualquier usuario, solo con lenguaje natural, y con garantías.

Las máquinas de recompensa tienen todavía un problema, y es que, como se ve en los artículos originales, todas se
diseñan a mano, así que hace falta un experto. Por eso este año han salido propuestas para crearlas automáticamente, en
concreto ARM-FM, de Creus Castanyer, que las genera con un modelo de lenguaje a partir de la tarea escrita en lenguaje
natural. El problema es que solo cubre algunos tipos de tareas, no da ninguna garantía y sigue necesitando a una persona
que revise el resultado. Lo que propone FARM es que cualquier usuario, solo describiendo la tarea en lenguaje natural,
obtenga una máquina de recompensas con garantías.

## 7. FARM en una imagen (1:10)

- Qué es: de una tarea en lenguaje natural a una máquina de recompensas.
- Dos herramientas que ya existían: una traduce a un lenguaje formal, la otra compila en un autómata.
- Ese autómata todavía no da recompensas.
- La aportación de FARM: el refinamiento. Y un crítico que revisa.

FARM es un framework que coge una tarea descrita en lenguaje natural y la convierte en una máquina de recompensas. Para
la primera parte utiliza dos herramientas que ya existían, una de IBM y otra del mismo grupo que creó las máquinas de
recompensa, de manera que la primera traduce la tarea a un lenguaje formal y la segunda la compila en un autómata. Lo
que pasa es que ese autómata todavía no da recompensas, así que no está preparado para entrenar a un agente. Ahí es
donde FARM hace su principal aportación, porque además de juntar las dos herramientas refina ese autómata hasta
convertirlo en una máquina de recompensas, y al final revisa todo el proceso con un crítico, que es otro modelo de
lenguaje. Vamos a ver cada paso con más detalle.

## 8. Paso 1: de la tarea a un lenguaje formal (1:00)

- NL2LTL, de IBM, traduce la tarea a LTL, una lógica temporal.
- Un modelo de lenguaje descompone la tarea en subinstrucciones más simples, cada una con una sola idea.
- Cada subinstrucción se escribe con una plantilla, de una lista cerrada, y los eventos que la rellenan.
- El ejemplo: Existence y Absence; cada plantilla ya tiene su fórmula.
  - Decir lo de que el LLM vería dos eventos importantes y preguntaría por ellos con las templates
- El primer extra de FARM: la descripción del entorno y una prioridad.

El primer paso lo hace la herramienta de IBM, NL2LTL, que traduce la tarea a LTL, que es un lenguaje formal de lógica
temporal. Por dentro usa un modelo de lenguaje que interpreta la tarea y la descompone en subinstrucciones más simples,
de tal forma que cada una es una sola idea. Para escribir cada subinstrucción el modelo elige una plantilla de una lista
cerrada y la rellena con eventos, que son las cosas que pueden ocurrir en el entorno. En nuestro ejemplo hay dos
subinstrucciones, de manera que «llega al objetivo» es la plantilla Existence, que dice que en algún momento se llega
al objetivo, e «idealmente no pierdas la llave» es la plantilla Absence, que dice que la llave no se pierde nunca. Y
como cada plantilla ya tiene su fórmula, con eso la tarea ya está en LTL. Aquí FARM añade su primer extra, porque le da
al modelo una descripción del entorno, para que sepa dónde se ejecuta la tarea, y le pide una prioridad para cada
subinstrucción.

## 9. Hard y soft (0:30)

- Hard: se tiene que cumplir; si se rompe, la tarea falla.
- Soft: es una preferencia; si se rompe, hay penalización y el agente sigue.
- En el ejemplo: el objetivo es hard, la llave es soft (por el «idealmente»).
- Por qué importa: una tarea lleva reglas y preferencias a la vez.

Esa prioridad puede ser hard o soft. Lo normal es que una subinstrucción sea hard, es decir, que se tiene que cumplir,
de manera que si se rompe la tarea falla. Una subinstrucción soft, en cambio, es una preferencia, así que si se rompe el
agente recibe una penalización pero puede seguir. En el ejemplo, llegar al objetivo es hard y no perder la llave es
soft, por el «idealmente». Con esto la herramienta es más expresiva, porque una misma tarea puede llevar reglas y
preferencias.

## 10. Paso 2: de las fórmulas a un autómata (0:25)

- FL-AT compila cada fórmula en un autómata pequeño y los intersecta.
- En el ejemplo: un único autómata de cinco estados.

Ahora que la tarea está en lógica temporal, el segundo paso es compilarla en un autómata, y eso lo hace FL-AT. En el
ejemplo, cada fórmula se compila en un autómata pequeño y después los dos se intersectan, con lo que obtenemos un único
autómata de cinco estados que representa toda la tarea.

## 11. FARM simplifica (0:40)

- Cinco estados para una tarea tan simple: FARM simplifica cada autómata pequeño antes de intersectarlos.
- Dos estados hacen lo mismo y se unen.
- La subinstrucción es soft, así que el agente tiene que poder recuperarse: se añaden las transiciones de vuelta.
- Vuelve a haber dos estados iguales y se unen otra vez: la intersección queda en dos estados.

La tarea es bastante simple y, sin embargo, el autómata tiene cinco estados, así que FARM se mete en medio y simplifica
cada autómata pequeño antes de intersectarlos. Como veis, estos dos estados hacen lo mismo, por lo que se unen en uno.
Además, como esta subinstrucción es soft, el agente tiene que poder recuperarse, así que añadimos las transiciones de
vuelta, y al hacerlo vuelve a haber dos estados que hacen lo mismo y se unen otra vez. Con esto la intersección se
queda en dos estados y sigue representando la misma tarea.

## 12. Un autómata todavía no es una máquina de recompensas (0:20)

- Le faltan las recompensas, y con ellas cuatro cosas (las que salen numeradas).
- De eso se encarga el tercer paso, la principal aportación de FARM.

Lo que le falta a este autómata para ser una máquina de recompensas son, sobre todo, las recompensas. Si nos fijamos en
el del ejemplo, todavía no da ninguna recompensa, no dice si el agente se está acercando al objetivo, no distingue una
regla rota de una preferencia rota y nada impide un bucle que dé recompensa. De todo eso se encarga el tercer paso, que
es la principal aportación de FARM.

## 13. Paso 3: las recompensas (1:20)

- FARM asigna un valor a cada transición.
- Por qué en ese orden: el agente maximiza la recompensa, así que completar la tarea tiene que ser lo que más compensa.
- Las seis reglas, una sola vez.
- El ejemplo soft y el ejemplo hard.
- La tarea de tres pasos, y la frase de cierre.

Lo que hace FARM aquí es asignar un valor a cada transición del autómata. Y lo hace siguiendo una regla sencilla,
porque, si recordamos, el agente intenta maximizar la recompensa que recibe, así que ordenamos las recompensas para que
lo que más le compense sea completar la tarea. En concreto, cada vez que se acerca al final recibe puntos y si la
completa recibe más, mientras que si deshace algo o rompe una regla soft se le penaliza, y si rompe una regla hard se le
penaliza mucho más. Y todo esto sin que el agente pueda aprovecharse de la función, porque ningún bucle da recompensa.

Aquí lo vemos con nuestro ejemplo, donde al perder la llave, que es la regla soft, se le penaliza pero puede llegar al
final. En su versión hard, en cambio, al perder la llave la tarea se marca como fallida y la penalización es mucho más
grande. Y en este otro ejemplo, que tiene varios pasos, cada paso da una recompensa y completar la tarea da mucho más.
Con esto tenemos ya una máquina de recompensas fiable.

## 14. Paso 4: el crítico (0:25)

- Otro modelo de lenguaje revisa que el primero ha entendido la tarea y que la máquina es correcta.
- Sustituye a la revisión humana.
- Qué recibe: la tarea, las subinstrucciones, la máquina y pistas del compilador.
- Si acepta, es la máquina final; si rechaza, se vuelve al primer paso con los motivos.

Solo queda el último paso, que es revisar que todo ha ido bien. De eso se encarga el crítico, que es otro modelo de
lenguaje y que comprueba que el primero ha entendido bien la tarea y que la máquina es correcta, de manera que
sustituye a la revisión humana. Para decidirlo recibe
la tarea, las subinstrucciones, la máquina y algunas pistas que saca el compilador. Si la acepta, esa es la máquina
final, y si la rechaza, se vuelve al primer paso con los motivos del rechazo.

## 15. FARM completo (0:15)

- La imagen final: traducir, compilar, refinar.

Y esta es la imagen final de FARM, en la que la tarea se traduce a fórmulas, las fórmulas se compilan en un autómata y
el autómata se refina hasta ser la máquina de recompensas final. Ahora vamos a ver cómo lo hemos evaluado.

## Para decirlo firme

- En presente: «hace», «asigna», «revisa», no «haría», «sería», «se encargaría».
- FARM lo hace, no lo intenta: «ningún bucle da recompensa».
- Soft no es «no pasa nada»: se penaliza y el agente sigue.

## Palabras fijadas

- «Subinstrucciones» para las partes de la tarea.
- Dos estados iguales «se unen»; «intersectar» es solo juntar los dos autómatas.
- «Para entrenar a un agente», no «en entornos reales».
- Una máquina «fiable» o «completa», no «estable».
- FL-AT es «del mismo grupo que creó las máquinas de recompensa».
