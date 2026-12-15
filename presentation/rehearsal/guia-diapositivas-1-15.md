# Guía hablada, diapositivas 1 a 15 (unos 9:30)

Sale de tu ensayo de 9:35, limpiado: sin muletillas, en presente y con lo que hemos ido fijando. No es para memorizar.
Cada diapositiva tiene los puntos y, debajo, una versión hablada de cómo unirlos.

Diapositivas 3 a 6: puestas al día el 15 de diciembre con la introducción formal (MDP, tarea no markoviana, producto);
caben en 3:00. Diapositivas 7 a 15: puestas al día el 15 de diciembre (17:40) con las diapositivas
actuales y el ensayo de 10:45; dichas así caben en unas 5:00, con margen sobre las 6:00.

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

## 3. Aprendizaje por refuerzo (0:45)

- Un agente actúa en un entorno. Formalmente, un MDP: estados, acciones, transiciones, recompensa y descuento, de un
  tirón.
- Clic: nos fijamos en la recompensa. Es un número real en cada paso y es cómo el usuario le dice al agente qué hacer;
  el agente aprende la política que maximiza la recompensa acumulada.
- No decir: cada símbolo por separado, ni las fórmulas en voz alta. El bucle y la tupla cuentan lo mismo: una vez.

Trabajamos en aprendizaje por refuerzo, donde un agente actúa en un entorno. Formalmente esto es un proceso de decisión
de Markov, un MDP, que tiene unos estados, unas acciones, unas transiciones entre estados, una función de recompensa y
un descuento. En cada paso el agente ve el estado y elige una acción, y el entorno cambia y le devuelve una recompensa.
(Clic) De todo esto nos fijamos en la recompensa, que es un número real en cada paso y es la forma que tiene el usuario
de decirle al agente qué hacer, porque el agente aprende la política que maximiza la recompensa que acumula.

## 4. Definir la función de recompensa es difícil (0:40)

- Por qué: hay que comprimir en unos pocos números el comportamiento que queremos.
- Prueba y error, el punto principal: el experto la escribe, entrena, mira qué hace el agente y la ajusta, con muchos
  experimentos. Dentro, lo que puede salir mal: poca recompensa, no saber cuándo ni cuánta, un fallo que se explota.
- Tareas no markovianas: la recompensa depende de lo que ha pasado antes.
- No decir: los dibujos, ni un ejemplo por cada problema.

El problema es que definir esa función es difícil, porque hay que comprimir en unos pocos números todo el
comportamiento que queremos. Por eso se hace a prueba y error: el experto la escribe, entrena, mira qué hace el agente
y la ajusta, con muchos experimentos. Y por el camino puede dar muy poca recompensa, con lo que el agente casi no tiene
señal, puede no saber cuándo darla ni cuánta, o puede dejar un fallo que el agente explota. Además hay tareas no
markovianas, en las que la recompensa depende de lo que ha pasado antes y no solo del estado actual.

## 5. Máquinas de recompensa (0:55)

- Qué son: máquinas de estados que estructuran la recompensa (Toro Icarte, 2018). La tupla, de un tirón.
- Al entrar: el agente se mueve en cada paso; la máquina, solo con los eventos.
- Clic 1: u2 recuerda. La tarea es no markoviana porque la recompensa depende de lo que ha pasado antes y el estado
  del entorno solo no lo dice; no es u2 quien la hace no markoviana, u2 es la memoria que lo arregla.
- Clic 2: le hacemos visible la función de recompensa (normalmente una caja negra): el agente ve la pareja, estado
  del entorno y estado de la máquina. Ve en qué estado está la máquina, no la función entera.
- Clic 3: el producto del MDP con la máquina da un MDP nuevo (MDP′) sobre las parejas. Ahí la recompensa vuelve a ser
  markoviana: sirve cualquier algoritmo conocido.
- No decir: el vídeo paso a paso, otra definición de «no markoviana» (ya está dicha en la 4), los símbolos del
  producto, ni para qué sirve una máquina y para qué no (está en el backup).

Para esto existen las máquinas de recompensa, que propuso Toro Icarte en 2018 y que son máquinas de estados que
estructuran la recompensa: tienen unos estados, uno inicial, unos finales y unas transiciones que llevan las
recompensas. El agente se mueve en cada paso, pero la máquina solo avanza cuando ocurre un evento, como coger la llave
o abrir la puerta. (Clic) Si la máquina está en u2, es que ya se ha cogido la llave y se ha abierto la puerta: la
máquina recuerda lo que el estado del entorno solo no dice, y eso es lo que le faltaba a una tarea no markoviana.
(Clic) Para aprovecharlo, le hacemos visible la función de recompensa, que normalmente es una caja negra: el agente ve
el estado del entorno y el de la máquina, como una pareja. (Clic) Formalmente es el producto del MDP con la máquina,
un MDP nuevo en el que la recompensa vuelve a ser markoviana, y por eso sirve cualquier algoritmo de aprendizaje por
refuerzo conocido.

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
garantías. Ese es el objetivo del trabajo: codificar de forma fiable, en una máquina de recompensas, la tarea que una
persona quiere enseñar al agente.

## 7. FARM con un ejemplo (1:10)

- Qué es: de una tarea en lenguaje natural a una máquina de recompensas.
- El ejemplo de la tienda, dicho una sola vez: servir al cliente, antes coger la comida, y a poder ser apagar la sirena.
  Servir y el orden son obligatorios; la sirena es una preferencia.
- La máquina, por sus tres partes: el camino normal, lo mismo con la sirena sonando, y el orden incorrecto.
- Cuatro pasos, en una frase. Y la tarea pequeña que seguimos, dicha con sus palabras.
- No decir: la tarea por segunda vez («no solo tiene un objetivo... sino que...»), «no pasa nada» para la sirena, ni
  «se puede ver con claridad cómo funcionan todas las transiciones».

FARM es un framework que coge una tarea escrita en lenguaje natural y devuelve una máquina de recompensas. (Clic) Lo
vemos con un ejemplo: una tienda en la que el agente tiene que servir a un cliente, para lo que antes tiene que coger
la comida, y, si suena la sirena, a poder ser apagarla. Servir y hacerlo en orden es obligatorio; lo de la sirena es
una preferencia. (Clic) Esta es la máquina que construye FARM para esa tarea. (Clic) Arriba está el camino normal,
coger la comida y servirla; abajo, lo mismo con la sirena sonando, donde el agente pierde un punto que recupera al
apagarla; y a la izquierda, el orden incorrecto, servir sin la comida, que hace fallar la tarea. (Clic) ¿Cómo se
construye? (Clic) En cuatro pasos: la tarea se traduce a un lenguaje formal, eso se compila en un autómata, el autómata
se refina hasta ser una máquina de recompensas y un segundo modelo de lenguaje revisa que la interpretación sea
correcta. (Clic) Para seguirlos uso una tarea más pequeña: llegar a la meta, a poder ser sin perder nunca la llave.

## 8. Paso 1: de la tarea a un lenguaje formal (1:00)

- NL2LTL, de IBM: de la tarea a fórmulas de lógica temporal.
- Un modelo de lenguaje descompone la tarea en subinstrucciones y las escribe con plantillas.
- Las plantillas: conjunto cerrado, cada una relaciona unos eventos y tiene su fórmula fija. Por eso es fiable.
- El ejemplo: dos subinstrucciones.
- Primera aportación de FARM: la descripción del entorno y una prioridad por subinstrucción.
- No decir: «cláusulas o eventos» (no son lo mismo: una subinstrucción es una plantilla con sus eventos).

El paso 1 lo hace NL2LTL, una herramienta de IBM que traduce la tarea a fórmulas de lógica temporal. (Clic) Por dentro,
un modelo de lenguaje descompone la tarea en subinstrucciones más simples, de tal forma que cada una es una sola idea,
y las escribe con plantillas. (Clic) Las plantillas son un conjunto cerrado: cada una relaciona unos eventos, que algo
ocurra, que no ocurra nunca, que ocurra antes que otra cosa, y tiene su fórmula fija, así que la traducción a fórmulas
es fiable. (Clic) En nuestro ejemplo salen dos: llegar a la meta y no perder nunca la llave. (Clic) Y aquí está la
primera aportación de FARM: le da al modelo la descripción del entorno, para que sepa qué eventos existen, y añade a
cada subinstrucción una prioridad.

## 9. Hard y soft (0:30)

- Hard: obligatoria; si se rompe, la tarea falla.
- Soft: preferencia; romperla tiene una penalización y la tarea sigue.
- El ejemplo: la meta es hard, la llave es soft.
- No decir: «lo que hemos comentado antes».

Hay dos prioridades. Hard es obligatoria: si se rompe, la tarea falla. Soft es una preferencia: romperla tiene una
penalización y la tarea sigue. En nuestro ejemplo, llegar a la meta es hard y la llave es soft, por ese «a poder ser».
Así una sola tarea puede llevar reglas y preferencias.

## 10. Paso 2: de las fórmulas a un autómata (0:25)

- FL-AT, del mismo grupo que propuso las máquinas de recompensa: de las fórmulas a un solo autómata.
- Directo al ejemplo: un autómata por fórmula, y la intersección los une. Cinco estados.
- No decir: los dos pasos en general y luego otra vez sobre el ejemplo.

Ya tenemos una fórmula por subinstrucción. El paso 2 lo hace FL-AT, una herramienta del mismo grupo que propuso las
máquinas de recompensa, que las convierte en un solo autómata. (Clic) (Clic) En el ejemplo, cada fórmula da su
autómata, (Clic) y la intersección los une en uno solo que codifica toda la tarea: cinco estados para dos
subinstrucciones.

## 11. Paso 2: nuestra parte, preparar los autómatas (0:40)

- Cinco estados para una tarea tan simple es mucho.
- Segunda aportación de FARM: prepara cada autómata antes de la intersección.
- Tres pasos: unir estados iguales, añadir una transición para ver cada pérdida de la llave, volver a unir.
- Resultado: dos estados donde había cinco, la misma tarea.
- No decir: «una pequeña preparación», «en esencia», «como hemos dicho», ni «que no se marque como penalizada» (la
  preferencia rota sí se penaliza; lo que no hace es fallar la tarea).

Cinco estados para una tarea tan simple es mucho, y con tareas más grandes crece rápido. Aquí está la segunda
aportación de FARM: prepara cada autómata antes de la intersección. (Clic) Primero une los estados que se comportan
igual, aquí S1 y S2. (Clic) Después añade una transición para que cada pérdida de la llave se vea, y no solo la
primera. (Clic) Y vuelve a unir los estados iguales, hasta quedarse con uno. (Clic) Con los autómatas preparados, la
intersección tiene dos estados donde antes tenía cinco, y codifica la misma tarea.

## 12. Un autómata todavía no es una máquina de recompensas (0:20)

- Le faltan cuatro cosas: recompensas, saber si el agente se acerca, distinguir regla de preferencia, impedir bucles.
- El paso 3 decide la recompensa de cada transición.

Pero un autómata todavía no es una máquina de recompensas. (Clic) Este es el del ejemplo. (Clic) Le faltan cuatro
cosas: no da recompensas, nada dice si el agente se acerca, romper una regla y romper una preferencia se ven igual, y
nada impide un bucle que dé recompensa sin fin. El paso 3 decide la recompensa de cada transición.

## 13. Paso 3: las recompensas (1:20)

- El agente maximiza la recompensa: FARM fija un orden entre las formas de acabar un episodio.
- Las reglas, leídas una vez: acercarse da, terminar da más, retroceder resta, romper penaliza (regla mucho más que
  preferencia), ningún bucle da recompensa.
- Tres ejemplos, una frase cada uno: llave como preferencia, llave como regla, la tienda.
- No decir: «bastante confiable» (es «fiable»), «pasitos», ni el orden otra vez en palabras después de las reglas.

Para decidirlas, FARM se apoya en que el agente va a maximizar la recompensa, y fija un orden entre las formas en que
puede acabar un episodio: terminar la tarea vale más que empezarla, empezarla más que no hacer nada, y cualquiera de
esas más que romper una preferencia, que a su vez vale más que romper una regla. (Clic) Para mantener ese orden,
acercarse da recompensa y terminar es lo que más da; retroceder resta; romper una preferencia tiene una penalización,
y romper una regla, una mucho mayor; y ningún bucle da recompensa, así que el agente no puede aprovecharse de la
función. (Clic) En el ejemplo, con la llave como preferencia, cada vez que se pierde hay una penalización de 1 y el
episodio sigue hasta la meta. (Clic) Con la llave como regla, perderla cuesta 10 y la tarea falla. (Clic) Y en la
tienda, coger la comida da 1 y servir da 11, así que el episodio bueno suma 12, y servir sin la comida acaba en menos
10. Así tenemos una máquina de recompensas fiable con la que entrenar a un agente.

## 14. Paso 4: el crítico (0:25)

- La interpretación la hizo un modelo de lenguaje: la revisa otro, el crítico, en lugar de una persona.
- Recibe la tarea, las subinstrucciones, la máquina y los avisos del compilador.
- Acepta: sale la máquina final. Rechaza: vuelve al paso 1 con sus comentarios.

Queda un último paso. Como la interpretación la ha hecho un modelo de lenguaje, la revisa un segundo modelo, el
crítico, que sustituye a la revisión humana. (Clic) Recibe la tarea, las subinstrucciones, la máquina y los avisos que
da el compilador, y decide: si acepta, sale la máquina final; si rechaza, vuelve al paso 1 con sus comentarios.

## 15. FARM completo (0:10)

- La imagen final, en una frase. No volver a contar los pasos uno a uno.

Y este es el dibujo final de FARM: traducir la tarea a un lenguaje formal, compilarla en un autómata y convertirlo en
una máquina de recompensas, con un crítico que lo revisa. Vamos a ver cómo se ha evaluado.

## Para decirlo firme

- En presente: «hace», «asigna», «revisa», no «haría», «sería», «se encargaría».
- FARM lo hace, no lo intenta: «ningún bucle da recompensa».
- Soft no es «no pasa nada»: se penaliza y el agente sigue.
- Lo de FARM no es «pequeño»: «la primera aportación», «la segunda aportación», sin «pequeña preparación» ni «pequeño truco».
- «FARM hace que», no «pretendemos».

## Palabras fijadas

- «Subinstrucciones» para las partes de la tarea.
- Dos estados iguales «se unen»; «intersectar» es solo juntar los dos autómatas.
- «Para entrenar a un agente», no «en entornos reales».
- Una máquina «fiable» o «completa», no «estable».
- FL-AT es «del mismo grupo que creó las máquinas de recompensa».
- Una preferencia rota «se penaliza»; una regla rota «hace fallar la tarea». No cruzarlas.
- La máquina no hace la tarea no markoviana: la tarea ya lo es, y el estado de la máquina es la memoria que lo arregla.
