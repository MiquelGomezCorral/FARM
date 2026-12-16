# Guía hablada, diapositivas 1 a 15 (unos 10:00)

Sale de tus ensayos, limpiado: sin muletillas, en presente y con lo que hemos ido fijando. No es para memorizar.
Cada diapositiva tiene los puntos y, debajo, una versión hablada de cómo unirlos.

Revisada entera el 16 de diciembre (13:01) contra las diapositivas tal como están ahora: cada «(Clic)» es un clic
real de la diapositiva, y están dentro lo que apuntaste tras la demo y lo que dijiste el día 15 (MDP′, la función de
recompensa visible, prueba y error con sus riesgos, los ejemplos nuevos de la 5, la 7 y la 13).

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

- Toma de decisiones: un agente actúa en un entorno. Formalmente, un MDP: estados (en plural), acciones,
  transiciones, recompensa y descuento, de un tirón.
- Clic: nos fijamos en la recompensa. Es una función matemática: un número real en cada paso.
- La diseña un experto, a mano, para que el agente aprenda un comportamiento, una política: el agente aprende la
  política que maximiza la recompensa acumulada.
- Esta función es la clave, y diseñarla es lo más difícil (enlaza con la 4).
- No decir: cada símbolo por separado, ni las fórmulas en voz alta. El bucle y la tupla cuentan lo mismo: una vez.

Trabajamos en aprendizaje por refuerzo, que es toma de decisiones: un agente actúa en un entorno. Formalmente esto es
un proceso de decisión de Markov, un MDP, que tiene unos estados, unas acciones, unas transiciones entre estados, una
función de recompensa y un descuento. En cada paso el agente ve el estado y elige una acción, y el entorno cambia y le
devuelve una recompensa. (Clic) De todo esto nos fijamos en la recompensa, que es una función matemática que devuelve
un número real en cada paso. La diseña un experto, a mano, para que el agente aprenda el comportamiento que quiere,
porque el agente aprende la política que maximiza la recompensa que acumula. Por eso esta función es la clave, y
diseñarla es lo más difícil.

## 4. Definir la función de recompensa es difícil (0:40)

- Por qué: hay que comprimir en unos pocos números el comportamiento que queremos.
- Prueba y error, el punto principal: el experto la escribe, entrena, mira qué hace el agente y la ajusta, con muchos
  experimentos. Dentro, lo que puede salir mal: poca recompensa, no saber cuándo ni cuánta, un fallo que se explota.
- Tareas no markovianas: el MDP es markoviano, así que la recompensa solo depende de lo que pasa ahora. Hay tareas en
  las que saber dónde estás ahora no basta: importa lo que ha pasado antes (las acciones y los estados anteriores), y
  eso no se puede recompensar así.
- En la diapositiva, bajo «Non-Markovian tasks», tres puntos que son la misma frase en tres pasos: la recompensa
  habitual solo mira el paso actual; con el mismo estado y otro pasado la recompensa debería ser distinta; falta
  información: el estado solo no basta. No se leen uno a uno.
- No decir: los dibujos, ni un ejemplo por cada problema.

Es difícil porque hay que comprimir en unos pocos números todo el comportamiento que queremos. Por eso se hace a mano,
a prueba y error: el experto la escribe, entrena, mira qué hace el agente y la ajusta, con muchos experimentos. Y por el camino puede dar muy
poca recompensa, no saber cuándo darla ni cuánta, o dejar un fallo que el agente explota. Además, como el modelo que
gobierna el entorno es markoviano, la recompensa solo depende de lo que pasa ahora. Pero hay tareas en las que saber
dónde estás ahora no basta, porque importa lo que ha pasado antes: son las tareas no markovianas, y así no se pueden
recompensar.

## 5. Máquinas de recompensa (1:23)

- Qué son: la respuesta a las tareas no markovianas. Un grafo que sigue la tarea y da recompensa por sus pasos (Toro
  Icarte, 2018). La tupla, de un tirón.
- El ejemplo: coger la caja y llevarla a la salida por la puerta. Caja +1, puerta +1, salida +11.
- Al entrar: la máquina avanza a la vez que el agente. En cada paso del agente da un paso: un bucle con recompensa 0
  si no ocurre nada de la tarea, un cambio de estado cuando ocurre un evento.
- Clic 1: u2 recuerda (caja cogida, puerta abierta). Esa es la memoria que necesita una tarea no markoviana: la
  máquina es la solución, no la causa del problema.
- Clic 2: le hacemos visible la función de recompensa (normalmente una caja negra): el agente ve la pareja, estado
  del entorno y estado de la máquina.
- Clic 3: producto cartesiano del MDP con la máquina: un MDP nuevo (MDP′) con estados compuestos. El entorno sigue
  mandando, van sincronizados, y la recompensa vuelve a ser markoviana: sirve cualquier algoritmo conocido.
- Solo si hace falta: hay un camino más largo sin puerta; la tarea pide la puerta y la máquina solo paga ese camino.
- No decir: el vídeo paso a paso, otra definición de «no markoviana» (ya está dicha en la 4), ni los símbolos del
  producto.
- Si vas largo: quita «El entorno sigue mandando, porque sus cambios son los que hacen avanzar a la máquina».

Para estas tareas la literatura propone las máquinas de recompensa, de Toro Icarte en 2018: un grafo pequeño que sigue
la tarea y da recompensa cuando se completan sus pasos. Formalmente tiene unos estados, uno inicial, unos finales y
las funciones de transición y de recompensa. En el ejemplo la tarea es coger la caja y llevarla a la salida por la
puerta. La máquina avanza a la vez que el agente: en cada paso da también un paso, que es un bucle con recompensa 0
mientras no ocurra nada de la tarea, y un cambio de estado con su recompensa cuando ocurre un evento. (Clic) Si la
máquina está en u2, es que ya se ha cogido la caja y se ha abierto la puerta: esa es la memoria que necesita una tarea
no markoviana. (Clic) Para aprovecharla, le hacemos visible al agente la función de recompensa, que normalmente es una
caja negra: ve el estado del entorno y el de la máquina, como una pareja. (Clic) Formalmente es el producto cartesiano
del MDP con la máquina: un MDP nuevo cuyos estados combinan el del entorno y el de la máquina. El entorno sigue
mandando, porque sus cambios son los que hacen avanzar a la máquina, y sobre esas parejas la recompensa vuelve a ser
markoviana, así que sirve cualquier algoritmo de aprendizaje por refuerzo conocido.

## 6. ¿Quién escribe la máquina? (0:50)

- A mano: un experto en máquinas de recompensa y en aprendizaje por refuerzo; nada automático.
- ARM-FM (Creus Castanyer, 2026): un modelo fundacional escribe la máquina entera. Sin comprobación formal, una máquina
  distinta cada vez, solo pasos, con una persona que interviene.
- FARM: al usuario le basta el lenguaje natural; herramientas formales y, por eso, garantías.
- El objetivo, en una frase, para cerrar la introducción.
- No decir: cada límite de ARM-FM con su explicación; una frase corta por límite.

Queda un problema, y es que estas máquinas se escriben a mano, así que hace falta un experto. (Clic) Por eso este año ha salido ARM-FM, de Creus Castanyer, donde un modelo
fundacional escribe la máquina entera a partir de la tarea en lenguaje natural. Funciona, pero no hay ninguna
comprobación formal del resultado, la misma tarea puede dar una máquina distinta cada vez, solo cubre tareas de pasos,
sin reglas ni preferencias, y sigue necesitando la intervención de una persona. (Clic) Esos límites son los que motivan
FARM, donde al usuario le basta el lenguaje natural y la máquina se construye con herramientas formales, lo que nos da
garantías: consistencia, verificación y recompensas correctas. Ese es el objetivo del trabajo: codificar de forma fiable, en una máquina de recompensas, la tarea que una
persona quiere enseñar al agente.

## 7. FARM con un ejemplo (1:10)

- Qué es: de una tarea en lenguaje natural a una máquina de recompensas.
- El ejemplo de la tienda, dicho una sola vez: servir al cliente (coger la comida, cocinarla y entregarla) y, si es
  posible, no servir mientras suena la sirena. Servir y el orden son obligatorios; la sirena es una preferencia.
- La tarea se descompone en pasos, y cada paso es un estado de la máquina.
- La máquina, por sus tres partes: el camino de la tarea (+1, +1, +11), la preferencia rota (termina igual, con menos
  recompensa) y el orden incorrecto (servir sin cocinar hace fallar la tarea).
- El vídeo, una frase como mucho: la sirena suena con la comida ya cocinada; el agente la apaga y entonces sirve.
- Cuatro pasos, en una frase. Y la tarea pequeña que seguimos, dicha con sus palabras.
- No decir: la tarea por segunda vez, «no pasa nada» para la sirena, que el agente «reacciona» (el vídeo es una
  ilustración), ni el −11 (solo si preguntan: devuelve el +1 anterior y el episodio suma −10).

FARM es un framework que coge una tarea escrita en lenguaje natural y devuelve una máquina de recompensas. (Clic) Lo
vemos con un ejemplo: una tienda en la que el agente tiene que servir a un cliente, para lo que tiene que coger la
comida, cocinarla y entregarla, y, si es posible, no servir mientras suena la sirena. Servir en ese orden es
obligatorio; lo de la sirena es una preferencia. (Clic) Esta es la máquina que construye FARM: la tarea se descompone
en pasos y cada paso es un estado. (Clic) Se ven tres partes: el camino de la tarea, coger, cocinar y servir; la
preferencia rota, servir con la sirena sonando, que termina igual pero con menos recompensa; y el orden incorrecto,
servir sin cocinar, que hace fallar la tarea. (Clic) ¿Cómo se construye? (Clic) En cuatro pasos: la tarea se traduce a
un lenguaje formal, eso se compila en un autómata, el autómata se refina hasta ser una máquina de recompensas y un
segundo modelo de lenguaje revisa la interpretación. (Clic) Para seguirlos uso una tarea más pequeña: llegar a la meta,
a poder ser sin perder nunca la llave.

## 8. Paso 1: de la tarea a un lenguaje formal (1:10)

- NL2LTL, de IBM: de la tarea a fórmulas de LTL. Decir qué es LTL: Linear Temporal Logic, lógica temporal lineal.
- Un modelo de lenguaje, el Generator, descompone la tarea en subinstrucciones (las «Clauses» de la diapositiva):
  cada una es una plantilla con sus eventos.
- Las plantillas: conjunto cerrado, cada una relaciona unos eventos y tiene su fórmula fija. Por eso es fiable.
- El ejemplo: dos subinstrucciones.
- Primera aportación de FARM: la descripción del entorno y una prioridad por subinstrucción.
- No decir: «cláusulas o eventos» (no son lo mismo: una subinstrucción es una plantilla con sus eventos).

El paso 1 lo hace NL2LTL, una herramienta de IBM que traduce la tarea a fórmulas de LTL, Linear Temporal Logic, una
lógica temporal. (Clic) Por dentro, un modelo de lenguaje, el Generator, descompone la tarea en subinstrucciones más
simples, de tal forma que cada una es una sola idea. Son las cláusulas, y cada una es una plantilla con sus eventos.
(Clic) Las plantillas son un conjunto cerrado: cada una relaciona unos eventos, que algo ocurra, que no ocurra nunca,
que ocurra antes que otra cosa, y tiene su fórmula fija, así que la traducción a fórmulas es fiable. (Clic) En nuestro
ejemplo salen dos: llegar a la meta y no perder nunca la llave. (Clic) Y aquí está la primera aportación de FARM: le da
al modelo la descripción del entorno, para que sepa qué eventos existen, y añade a cada cláusula una prioridad.

## 9. Hard y soft (0:30)

- Hard: obligatoria; si se rompe, la tarea falla.
- Soft: preferencia; romperla tiene una penalización y la tarea sigue.
- El ejemplo: la meta es hard, la llave es soft.
- No decir: «lo que hemos comentado antes».

Hay dos prioridades. Hard es obligatoria: si se rompe, la tarea falla. Soft es una preferencia: romperla tiene una
penalización y la tarea sigue. En nuestro ejemplo, llegar a la meta es hard y la llave es soft, por ese «a poder ser».
Así una sola tarea puede llevar reglas y preferencias.

## 10. Paso 2: de las fórmulas a un autómata (0:30)

- FL-AT, del mismo grupo que propuso las máquinas de recompensa: de las fórmulas a un solo autómata.
- Clics 1 y 2: son dos pasos, MONA y la intersección; en el ejemplo, MONA da un autómata por fórmula.
- Clic 3: la intersección los une. Cinco estados para dos cláusulas.
- Clic 4: es mucho para una tarea tan simple; por eso FARM prepara cada autómata antes de unirlos (da paso a la 11).
- No decir: los dos pasos en general y luego otra vez sobre el ejemplo.

Ya tenemos una fórmula por cláusula. El paso 2 lo hace FL-AT, una herramienta del mismo grupo que propuso las máquinas
de recompensa, que las convierte en un solo autómata. (Clic) Lo hace en dos pasos: (Clic) primero MONA construye un
autómata por cada fórmula, (Clic) y después la intersección los une en uno solo que codifica toda la tarea: cinco
estados para dos cláusulas. (Clic) Es mucho para una tarea tan simple, y con tareas más grandes crece rápido; por eso
FARM prepara cada autómata antes de unirlos.

## 11. Paso 2: nuestra parte, preparar los autómatas (0:40)

- Segunda aportación de FARM: simplifica cada autómata antes de la intersección («cinco estados es mucho» ya está
  dicho en el último clic de la 10).
- Tres pasos: unir estados iguales, añadir una transición, volver a unir. La transición hace dos cosas: la tarea
  sigue tras perder la llave en vez de fallar, y cada pérdida se ve y se penaliza, no solo la primera.
- Resultado: dos estados donde había cinco. La forma compacta sigue codificando la tarea en su estructura.
- No decir: «una pequeña preparación», «en esencia», «como hemos dicho», ni «que no se marque como penalizada» (la
  preferencia rota sí se penaliza; lo que no hace es fallar la tarea).

Esta es la segunda aportación de FARM: simplifica cada autómata antes de la intersección. (Clic) Primero une los
estados que se comportan igual, aquí S1 y S2. (Clic) Después añade una transición, por dos motivos: para que la tarea
siga tras perder la llave, en vez de fallar, y para que cada pérdida se vea y se penalice, y no solo la primera. (Clic) Y vuelve a unir los estados iguales, hasta quedarse con uno. (Clic) Con los autómatas
preparados, la intersección tiene dos estados donde antes tenía cinco, y esa forma compacta sigue codificando la tarea
en su estructura.

## 12. Un autómata todavía no es una máquina de recompensas (0:20)

- El autómata es el esqueleto de la máquina: tiene su estructura, pero le faltan las recompensas.
- Le faltan cuatro cosas: recompensas, premiar el progreso, distinguir regla de preferencia, impedir que el agente
  explote la recompensa.
- El paso 3 decide la recompensa de cada transición.

Pero un autómata todavía no es una máquina de recompensas. (Clic) Es su esqueleto: tiene la estructura de la tarea,
pero le faltan las recompensas. (Clic) En concreto, nada premia el progreso, romper una regla y romper una preferencia
se ven igual, y nada impide que el agente explote la recompensa. El paso 3 decide la recompensa de cada transición.

## 13. Paso 3: las recompensas (1:20)

- El agente maximiza la recompensa: FARM fija un orden entre las formas de acabar un episodio.
- Las reglas, leídas una vez: acercarse da, terminar da más, retroceder resta, romper penaliza (regla mucho más que
  preferencia), ningún bucle da recompensa.
- Tres ejemplos, una frase cada uno: llave como preferencia, llave como regla, la tienda (13, 12 y −10).
- No decir: «bastante confiable» (es «fiable»), «pasitos», ni el orden otra vez en palabras después de las reglas.

Para decidirlas, FARM se apoya en que el agente va a maximizar la recompensa, y fija un orden entre las formas en que
puede acabar un episodio: terminar la tarea vale más que empezarla, empezarla más que no hacer nada, y cualquiera de
esas más que romper una preferencia, que a su vez vale más que romper una regla. (Clic) Para mantener ese orden,
acercarse da recompensa y terminar es lo que más da; retroceder resta; romper una preferencia tiene una penalización,
y romper una regla, una mucho mayor; y ningún bucle da recompensa, así que el agente no puede aprovecharse de la
función. (Clic) En el ejemplo, con la llave como preferencia, cada vez que se pierde hay una penalización de 1 y el
episodio sigue hasta la meta. (Clic) Con la llave como regla, perderla cuesta 10 y la tarea falla. (Clic) Y en la
tienda, coger la comida da 1, cocinarla 1 y servir 11, así que el episodio bueno suma 13. Si sirve con la sirena
sonando, la preferencia rota se penaliza y suma 12. Y si sirve sin cocinar, la tarea falla y acaba en menos 10. (Clic) Así
tenemos una máquina de recompensas fiable con la que entrenar a un agente.

## 14. Paso 4: el crítico (0:25)

- El Generator es un modelo de lenguaje: su interpretación necesita una revisión. La hace un segundo modelo, el
  crítico, en lugar de una persona, con hechos exactos que le da el compilador.
- Clic: recibe la descripción del entorno, la tarea, las cláusulas, la máquina y las pistas y avisos del compilador.
- Acepta: sale la máquina final. Rechaza: vuelve al paso 1 con sus comentarios.

Queda un último paso. Como el Generator es un modelo de lenguaje, su interpretación necesita una revisión, y la hace un
segundo modelo, el crítico, que sustituye a la revisión humana y cuenta con hechos exactos que le da el compilador.
(Clic) Recibe la descripción del entorno, la tarea, las cláusulas, la máquina y esas pistas y avisos, y decide: si
acepta, sale la máquina final; si rechaza, vuelve al paso 1 con sus comentarios.

## 15. FARM completo (0:10)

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
