# Guía hablada, diapositivas 1 a 14 (unos 10:00)

Sale de tus ensayos, limpiado: sin muletillas, en presente y con lo que hemos ido fijando. No es para memorizar.
Cada diapositiva tiene los puntos y, debajo, una versión hablada de cómo unirlos.

Revisada entera el 16 de diciembre (13:01) contra las diapositivas tal como están ahora: cada «(Clic)» es un clic
real de la diapositiva, y están dentro lo que apuntaste tras la demo y lo que dijiste el día 15 (MDP′, la función de
recompensa visible, prueba y error con sus riesgos, los ejemplos nuevos de la 5, la 7 y la 12).

Desde el 17 de diciembre «Hard y soft» no está en la charla y queda como diapositiva de reserva: las dos palabras se
dicen en la 7 y en la 8, y todo lo que iba detrás de la 8 tiene un número menos.

**Frases de memoria** (17 de diciembre): el resto no es para memorizar, pero estas sí, tal cual: son las definiciones.
En los puntos van como «De memoria» y en el texto hablado, en negrita. Como mucho dos por diapositiva. Todas
juntas, para repasarlas: `frases-de-memoria.md`.

Las diapositivas 3, 4, 5 y 7 llevan tus puntos (líneas cortas, una idea cada una, en el orden en que se dicen), con lo
de tu nota del 17 añadido: recompensa esperada, experto del dominio, la propiedad de Markov y la máquina como
estructura paralela al MDP.

## 1. Título (0:10)

- Quién eres y el título.
- Gracias al tribunal y a Eva.

Buenos días, soy Miquel Gómez y vengo a presentaros mi TFM, FARM, una propuesta formal para la generación de máquinas de
recompensa en aprendizaje por refuerzo. Antes de seguir, quiero dar las gracias al tribunal por estar aquí y a Eva por
tutorizar el trabajo.

## 2. Índice (0:20)

- Las cuatro partes, en una frase.

Primero voy a introducir el aprendizaje por refuerzo y las máquinas de recompensa, después explicaré qué es FARM, cómo
lo hemos evaluado y a qué conclusiones hemos llegado.

## 3. Aprendizaje por refuerzo (0:45)
- Estamos en toma de decisiones
- Aprendizaje por refuerzo
- Dominado por un modelo matemático
- Agente acuta (toma decisiones) sobre un entorno que cambia y le da de vuelta los siguientes estados (plural) y una recompensa
- **De memoria:** «Un agente aprende a tomar decisiones actuando sobre un entorno, que le devuelve el siguiente estado y una recompensa.»
- Clic: Nos fijamos recompensa...
- Que es una función
- Herrramienta de los usuarios para guiar el comportamiento del agente aprovechandose de que este intentará maximizar su valor
- **De memoria:** «El agente aprende una política que maximiza la recompensa esperada, la que espera acumular en el futuro.»
  - Política: cómo decide el agente qué hacer en cada estado.
  - Esperada (expected reward): no la de un paso, sino la que espera acumular de ahí en adelante.
- Por lo tanto, lo que aprende depende de cómo se diseñe la función: es la clave
- La diseña a mano un experto del dominio
- Difícil codificar en una función comportamiento
  - Esta función es la clave, y diseñarla es lo más difícil (enlaza con la 4).

- No decir: cada símbolo por separado, ni las fórmulas en voz alta. El bucle y la tupla cuentan lo mismo: una vez.

Trabajamos en aprendizaje por refuerzo, que es toma de decisiones. **Un agente aprende a tomar decisiones actuando
sobre un entorno, que le devuelve el siguiente estado y una recompensa.** Formalmente esto es un proceso de decisión de
Markov, un MDP, con unos estados, unas acciones, unas transiciones, una función de recompensa y un descuento. (Clic) De
todo esto nos fijamos en la recompensa, que es una función: devuelve un número en cada paso. Es la herramienta que
tiene el usuario para guiar al agente, porque **el agente aprende una política que maximiza la recompensa esperada, la
que espera acumular en el futuro.** Por lo tanto, lo que aprende depende de cómo se diseñe esa función: es la clave, y
la diseña a mano un experto del dominio.

## 4. Definir la función de recompensa es difícil (0:35)
- Difícil porque se termina haciendo a base de prueba y error
- Experto del dominio: escribe, entrena, mira, ajusta. Exhaustivo: muchos experimentos
- Se intenta NO dar poca señal / recompensa al agente para que no tenga que probar mucho sin ver que está bien y mal
- Pero si se quiere más 'Cuando y cuanta recompensa'?
- Xq hay que hacerlo bien sin que se aproveche
- Además, se asume recompensa dar viendo solo lo que pasa ahora por naturaleza markoviana del modelo matemático
- Hay tareas en las que no
- Tareas más complejas: no depende solo de dónde estamos, sino de cómo hemos llegado
- Falta información: la propiedad de Markov no deja dar recompensa según cómo se ha llegado a ese estado
- La toma de decisiones y de qué recompensa dar necesita información pasada
- **De memoria:** «Una tarea es no markoviana cuando la recompensa no depende solo de dónde está el agente, sino de cómo ha llegado hasta ahí.»

- No decir: los dibujos, ni un ejemplo por cada problema.

Es difícil porque se termina haciendo a base de prueba y error: el experto la escribe, entrena, mira qué hace el
agente y la ajusta. Es exhaustivo, son muchos experimentos. Se intenta no dar muy poca señal, pero al dar más hay que
decidir cuándo y cuánta, sin que el agente se aproveche. Además, el modelo es markoviano: la recompensa se da viendo
solo dónde está el agente ahora. Y en tareas más complejas falta información. **Una tarea es no markoviana cuando la
recompensa no depende solo de dónde está el agente, sino de cómo ha llegado hasta ahí.**

## 5. Máquinas de recompensa (1:15)
- Ante esto... Como RM por Toro en el 2018
- Grafos que como codifican en sus transiciones la función de recompensa.
- **De memoria:** «Una máquina de recompensas es un grafo que codifica la función de recompensa en sus transiciones.»
- El ejemplo: la tarea (la caja, la puerta, la salida) y su máquina. Aquí no se habla de objetivos ni de preferencias
- Clic 1: una estructura paralela al MDP: avanza a la vez que el agente
- a cada paso se emite una recompensa y en caso de un evento da una señal
- Permite estructurar y descomponer la tarea
- Descompone también la recompensa: el entrenamiento es más fácil
- Y esto permite solucionar el problema no markoviano
- Clic 2: u2 codifica información pasada: que hay pillado la caja y que ha abierto
  - Esa es la memoria que necesita una tarea no markoviana
  - La Función puede dar recompensas usando información pasada
- Clic 3: para que lo haga también el agente le enseñamos por donde va la RM
  - puede ver como va la FR
- Clic 4: Más formalmente... el producto del MDP con la máquina
- **De memoria:** «El agente ve el estado del entorno y el de la máquina, y sobre esa pareja la recompensa vuelve a ser markoviana.»
  - <solo si hay tiempo>: El entorno sigue mandando, van sincronizados: sirve cualquier algoritmo conocido.
- Solo si hace falta: hay un camino más largo sin puerta; la tarea pide la puerta y la máquina solo paga ese camino.
- Solo si preguntan: la definición de arriba (unos estados, uno inicial, unos finales, y las funciones de transición y
  de recompensa).

- No decir: objetivos ni preferencias (eso llega con FARM), el vídeo paso a paso, otra definición de «no markoviana»
  (ya está dicha en la 4), ni los símbolos del producto.

Ante esto, la literatura propone las máquinas de recompensa, de Toro Icarte en 2018. **Una máquina de recompensas es un
grafo que codifica la función de recompensa en sus transiciones.** Lo vemos con un ejemplo: la tarea es coger la caja y
llevarla a la salida por la puerta, y esta es su máquina. (Clic) Es una estructura paralela al MDP: avanza a la vez que
el agente. En cada paso, si no ocurre nada de la tarea se queda donde está, con recompensa 0, y cuando ocurre un evento
cambia de estado y da su recompensa. Así descompone la tarea y su recompensa en pasos, lo que hace más fácil el
aprendizaje. Y además soluciona el problema no markoviano. (Clic) Si la máquina está en u2, es que ya se ha cogido la
caja y se ha abierto la puerta: esa es la memoria que le faltaba a la tarea. (Clic) Para que también la use el agente,
le enseñamos por dónde va la máquina. (Clic) Formalmente es el producto del MDP con la máquina: **el agente ve el estado
del entorno y el de la máquina, y sobre esa pareja la recompensa vuelve a ser markoviana**, así que sirve cualquier
algoritmo conocido.

## 6. ¿Quién escribe la máquina? (0:50)

- A mano: un experto en máquinas de recompensa y en aprendizaje por refuerzo; nada automático.
- ARM-FM (Creus Castanyer, 2026): un modelo fundacional escribe la máquina entera. Sin comprobación formal, una máquina
  distinta cada vez, solo pasos, con una persona que interviene.
- FARM: al usuario le basta el lenguaje natural; herramientas formales y, por eso, garantías.
- El objetivo, en una frase, para cerrar la introducción.
- **De memoria:** «Ese es el objetivo del trabajo: codificar de forma fiable, en una máquina de recompensas, la tarea que una persona quiere enseñar al agente.»
- No decir: cada límite de ARM-FM con su explicación; una frase corta por límite.

Queda un problema, y es que estas máquinas se escriben a mano, así que hace falta un experto. (Clic) Por eso este año ha salido ARM-FM, de Creus Castanyer, donde un modelo
fundacional escribe la máquina entera a partir de la tarea en lenguaje natural. Funciona, pero no hay ninguna
comprobación formal del resultado, la misma tarea puede dar una máquina distinta cada vez, solo cubre tareas de pasos,
sin reglas ni preferencias, y sigue necesitando la intervención de una persona. (Clic) Esos límites son los que motivan
FARM, donde al usuario le basta el lenguaje natural y la máquina se construye con herramientas formales, lo que nos da
garantías: consistencia, verificación y recompensas correctas. **Ese es el objetivo del trabajo: codificar de forma fiable, en una máquina de recompensas, la tarea que una
persona quiere enseñar al agente.**

## 7. FARM con un ejemplo (1:20)

- Qué es: de una tarea en lenguaje natural a una máquina de recompensas.
- Un agente debe gestionar la tienda... Tarea
- Pedimos que se cumpla un objetivo y un order de forma 'hard', mienstras que definimos una preferencia 'soft' para como no servir. Concretamos PRIORIDADES dentro de una tarea
- Esto al final se traduciría en esta RM
  - La cual  

- El ejemplo de la tienda, dicho una sola vez: servir al cliente (coger la comida, cocinarla y entregarla) y, si es
  posible, no servir mientras suena la sirena. Servir y el orden son obligatorios, hard; la sirena es una preferencia, soft. Las dos palabras se dicen aquí.
- La tarea se descompone en pasos, y cada paso es un estado de la máquina.
- La máquina, por sus tres partes: el camino de la tarea (+1, +1, +11), la preferencia soft rota (termina igual, con menos recompensa) y la regla hard rota (servir sin cocinar hace fallar la tarea).
- El vídeo, una frase como mucho: la sirena suena con la comida ya cocinada; el agente la apaga y entonces sirve.
- Cuatro pasos, en una frase. Y la tarea pequeña que seguimos, dicha con sus palabras.
- **De memoria:** «FARM es un framework que coge una tarea escrita en lenguaje natural y devuelve una máquina de recompensas.»
- **De memoria:** «Servir en ese orden es obligatorio, es hard; lo de la sirena es una preferencia, es soft.»
- No decir: la tarea por segunda vez, «no pasa nada» para la sirena, que el agente «reacciona» (el vídeo es una
  ilustración), ni el −11 (solo si preguntan: devuelve el +1 anterior y el episodio suma −10).

**FARM es un framework que coge una tarea escrita en lenguaje natural y devuelve una máquina de recompensas.** (Clic) Lo
vemos con un ejemplo: una tienda en la que el agente tiene que servir a un cliente, para lo que tiene que coger la
comida, cocinarla y entregarla, y, si es posible, no servir mientras suena la sirena. **Servir en ese orden es obligatorio, es hard; lo de la sirena es una preferencia, es soft.** (Clic) Esta es la máquina que construye FARM: la tarea se descompone
en pasos y cada paso es un estado. (Clic) Se ven tres partes: el camino de la tarea, coger, cocinar y servir; la preferencia soft rota, servir con la sirena sonando, que termina igual pero con menos recompensa; y la regla hard rota, servir sin cocinar, que hace fallar la tarea. (Clic) ¿Cómo se construye? (Clic) En cuatro pasos: la tarea se traduce a
un lenguaje formal, eso se compila en un autómata, el autómata se refina hasta ser una máquina de recompensas y un
segundo modelo de lenguaje revisa la interpretación. (Clic) Para seguirlos uso una tarea más pequeña: llegar a la meta,
a poder ser sin perder nunca la llave.

## 8. Paso 1: de la tarea a un lenguaje formal (1:15)

- NL2LTL, de IBM: de la tarea a fórmulas de LTL. Decir qué es LTL: Linear Temporal Logic, lógica temporal lineal.
- Un modelo de lenguaje, el Generator, descompone la tarea en subinstrucciones (las «Clauses» de la diapositiva):
  cada una es una plantilla con sus eventos.
- Las plantillas: conjunto cerrado, cada una relaciona unos eventos y tiene su fórmula fija. Por eso es fiable.
- El ejemplo: dos subinstrucciones.
- Primera aportación de FARM: la descripción del entorno y una prioridad por subinstrucción, hard o soft: la meta
  es hard y la llave es soft.
- **De memoria:** «El paso 1 lo hace NL2LTL, una herramienta de IBM que traduce la tarea a fórmulas de LTL, Linear Temporal Logic, una lógica temporal.»
- **De memoria:** «Las plantillas son un conjunto cerrado: cada una relaciona unos eventos, que algo ocurra, que no ocurra nunca, que ocurra antes que otra cosa, y tiene su fórmula fija, así que la traducción a fórmulas es fiable.»
- No decir: «cláusulas o eventos» (no son lo mismo: una subinstrucción es una plantilla con sus eventos).

**El paso 1 lo hace NL2LTL, una herramienta de IBM que traduce la tarea a fórmulas de LTL, Linear Temporal Logic, una
lógica temporal.** (Clic) Por dentro, un modelo de lenguaje, el Generator, descompone la tarea en subinstrucciones más
simples, de tal forma que cada una es una sola idea. Son las cláusulas, y cada una es una plantilla con sus eventos.
(Clic) **Las plantillas son un conjunto cerrado: cada una relaciona unos eventos, que algo ocurra, que no ocurra nunca,
que ocurra antes que otra cosa, y tiene su fórmula fija, así que la traducción a fórmulas es fiable.** (Clic) En nuestro
ejemplo salen dos: llegar a la meta y no perder nunca la llave. (Clic) Y aquí está la primera aportación de FARM: le da
al modelo la descripción del entorno, para que sepa qué eventos existen, y añade a cada cláusula una prioridad, hard o soft: aquí llegar a la meta es hard y la llave, soft.

## 9. Paso 2: de las fórmulas a un autómata (0:30)

- FL-AT, del mismo grupo que propuso las máquinas de recompensa: de las fórmulas a un solo autómata.
- Clics 1 y 2: son dos pasos, MONA y la intersección; en el ejemplo, MONA da un autómata por fórmula.
- Clic 3: la intersección los une. Cinco estados para dos cláusulas.
- Clic 4: es mucho para una tarea tan simple; por eso FARM prepara cada autómata antes de unirlos (da paso a la 10).
- No decir: los dos pasos en general y luego otra vez sobre el ejemplo.

Ya tenemos una fórmula por cláusula. El paso 2 lo hace FL-AT, una herramienta del mismo grupo que propuso las máquinas
de recompensa, que las convierte en un solo autómata. (Clic) Lo hace en dos pasos: (Clic) primero MONA construye un
autómata por cada fórmula, (Clic) y después la intersección los une en uno solo que codifica toda la tarea: cinco
estados para dos cláusulas. (Clic) Es mucho para una tarea tan simple, y con tareas más grandes crece rápido; por eso
FARM prepara cada autómata antes de unirlos.

## 10. Paso 2: nuestra parte, preparar los autómatas (0:40)

- Segunda aportación de FARM: simplifica cada autómata antes de la intersección («cinco estados es mucho» ya está
  dicho en el último clic de la 9).
- Tres pasos: unir estados iguales, añadir una transición, volver a unir. La transición hace dos cosas: la tarea
  sigue tras perder la llave en vez de fallar, y cada pérdida se ve y se penaliza, no solo la primera.
- Resultado: dos estados donde había cinco. La forma compacta sigue codificando la tarea en su estructura.
- **De memoria:** «Esta es la segunda aportación de FARM: simplifica cada autómata antes de la intersección.»
- No decir: «una pequeña preparación», «en esencia», «como hemos dicho», ni «que no se marque como penalizada» (la
  preferencia rota sí se penaliza; lo que no hace es fallar la tarea).

**Esta es la segunda aportación de FARM: simplifica cada autómata antes de la intersección.** (Clic) Primero une los
estados que se comportan igual, aquí S1 y S2. (Clic) Después añade una transición, por dos motivos: para que la tarea
siga tras perder la llave, en vez de fallar, y para que cada pérdida se vea y se penalice, y no solo la primera. (Clic) Y vuelve a unir los estados iguales, hasta quedarse con uno. (Clic) Con los autómatas
preparados, la intersección tiene dos estados donde antes tenía cinco, y esa forma compacta sigue codificando la tarea
en su estructura.

## 11. Un autómata todavía no es una máquina de recompensas (0:20)

- El autómata es el esqueleto de la máquina: tiene su estructura, pero le faltan las recompensas.
- Le faltan cuatro cosas: recompensas, premiar el progreso, distinguir regla de preferencia, impedir que el agente
  explote la recompensa.
- **De memoria:** «Es su esqueleto: tiene la estructura de la tarea, pero le faltan las recompensas.»
- El paso 3 decide la recompensa de cada transición.

Pero un autómata todavía no es una máquina de recompensas. (Clic) **Es su esqueleto: tiene la estructura de la tarea,
pero le faltan las recompensas.** (Clic) En concreto, nada premia el progreso, romper una regla y romper una preferencia
se ven igual, y nada impide que el agente explote la recompensa. El paso 3 decide la recompensa de cada transición.

## 12. Paso 3: las recompensas (1:20)

- El agente maximiza la recompensa: FARM fija un orden entre las formas de acabar un episodio.
- Las reglas, leídas una vez: acercarse da, terminar da más, retroceder resta, romper penaliza (regla mucho más que
  preferencia), ningún bucle da recompensa.
- Tres ejemplos, una frase cada uno: llave como preferencia, llave como regla, la tienda (13, 12 y −10).
- **De memoria:** «FARM se apoya en que el agente va a maximizar la recompensa, y fija un orden entre las formas en que puede acabar un episodio.»
- **De memoria:** «Ningún bucle da recompensa, así que el agente no puede aprovecharse de la función.»
- No decir: «bastante confiable» (es «fiable»), «pasitos», ni el orden otra vez en palabras después de las reglas.

Para decidirlas, **FARM se apoya en que el agente va a maximizar la recompensa, y fija un orden entre las formas en que
puede acabar un episodio**: terminar la tarea vale más que empezarla, empezarla más que no hacer nada, y cualquiera de
esas más que romper una preferencia, que a su vez vale más que romper una regla. (Clic) Para mantener ese orden,
acercarse da recompensa y terminar es lo que más da; retroceder resta; romper una preferencia tiene una penalización,
y romper una regla, una mucho mayor; y **ningún bucle da recompensa, así que el agente no puede aprovecharse de la
función.** (Clic) En el ejemplo, con la llave como preferencia, cada vez que se pierde hay una penalización de 1 y el
episodio sigue hasta la meta. (Clic) Con la llave como regla, perderla cuesta 10 y la tarea falla. (Clic) Y en la
tienda, coger la comida da 1, cocinarla 1 y servir 11, así que el episodio bueno suma 13. Si sirve con la sirena
sonando, la preferencia rota se penaliza y suma 12. Y si sirve sin cocinar, la tarea falla y acaba en menos 10. (Clic) Así
tenemos una máquina de recompensas fiable con la que entrenar a un agente.

## 13. Paso 4: el crítico (0:25)

- El Generator es un modelo de lenguaje: su interpretación necesita una revisión. La hace un segundo modelo, el
  crítico, en lugar de una persona, con hechos exactos que le da el compilador.
- **De memoria:** «Como el Generator es un modelo de lenguaje, su interpretación necesita una revisión, y la hace un segundo modelo, el crítico, que sustituye a la revisión humana.»
- Clic: recibe la descripción del entorno, la tarea, las cláusulas, la máquina y las pistas y avisos del compilador.
- Acepta: sale la máquina final. Rechaza: vuelve al paso 1 con sus comentarios.

Queda un último paso. **Como el Generator es un modelo de lenguaje, su interpretación necesita una revisión, y la hace un
segundo modelo, el crítico, que sustituye a la revisión humana** y cuenta con hechos exactos que le da el compilador.
(Clic) Recibe la descripción del entorno, la tarea, las cláusulas, la máquina y esas pistas y avisos, y decide: si
acepta, sale la máquina final; si rechaza, vuelve al paso 1 con sus comentarios.

## 14. FARM completo (0:10)

- La imagen final, en una frase. No volver a contar los pasos uno a uno.

Y este es FARM completo: la tarea se traduce a un lenguaje formal, se compila en un autómata y se convierte en una
máquina de recompensas que revisa el crítico. En color, lo que añade FARM a las herramientas que ya existían. Vamos a
ver cómo se ha evaluado.

## Para decirlo firme

- En presente: «hace», «asigna», «revisa», no «haría», «sería», «se encargaría».
- FARM lo hace, no lo intenta: «ningún bucle da recompensa».
- Soft no es «no pasa nada»: se penaliza y el agente sigue.
- Lo de FARM no es «pequeño»: «la primera aportación», «la segunda aportación», sin «pequeña preparación» ni «pequeño truco».
- «FARM hace que», no «pretendemos».

## Palabras fijadas

- «Subinstrucciones» para las partes de la tarea, dicho una vez en la 8; desde ahí, «cláusulas», como en las
  diapositivas («Clauses»).
- El modelo de lenguaje del paso 1 es «el Generator»; el del paso 4, «el crítico».
- Dos estados iguales «se unen»; «intersectar» es solo juntar los dos autómatas.
- «Para entrenar a un agente», no «en entornos reales».
- Una máquina «fiable» o «completa», no «estable».
- FL-AT es «del mismo grupo que creó las máquinas de recompensa».
- Una preferencia rota «se penaliza»; una regla rota «hace fallar la tarea». No cruzarlas.
- La máquina no hace la tarea no markoviana: la tarea ya lo es, y el estado de la máquina es la memoria que lo arregla.
