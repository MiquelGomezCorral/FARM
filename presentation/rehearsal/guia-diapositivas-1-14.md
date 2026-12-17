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

## 2. Índice (0:20)

- Las cuatro partes, en una frase.


## 3. Aprendizaje por refuerzo (0:45)
- Estamos en toma de decisiones
- Aprendizaje por refuerzo
- Dominado por un modelo matemático
- Agente acuta (toma decisiones) sobre un entorno que cambia y le da de vuelta los siguientes estados (plural) y una recompensa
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


## 4. Definir la función de recompensa es difícil (0:35)
- Difícil porque se termina haciendo a base de prueba y error evitando viendo que funciona y que no.


--- ya no decir pero saber ---
- Experto del dominio: escribe, entrena, mira, ajusta. Exhaustivo: muchos experimentos
- Se intenta NO dar poca señal / recompensa al agente para que no tenga que probar mucho sin ver que está bien y mal
- Pero si se quiere más 'Cuando y cuanta recompensa'?
- Xq hay que hacerlo bien sin que se aproveche
---
- Además, por naturaleza markoviana del modelo matemático se asume recompensa dar viendo solo lo que pasa ahora
- Cuando eso no es así en muchas tareas en las cuales hace falta saber, además de dónde estamos, cómo hemos llegado aquí,
- por lo que nos faltaría información tanto para tomar las siguientes acciones como para saber cómo recompensar al agente.

- No decir: los dibujos, ni un ejemplo por cada problema.

## 5. Máquinas de recompensa (1:15)
- Ante esto...
- soluciones Como RM por Toro en el 2018
- Grafos que como codifican en sus transiciones la función de recompensa.

- Clic 1: una estructura paralela al MDP: avanza a la vez que el agente
- a cada paso se emite una recompensa y en caso de un evento da una señal
- Permite estructurar y descomponer tanto la tarea como la recompensa:
  - el entrenamiento es más fácil

- Esta desestructuración permite solucionar el problema no markoviano
- Clic 2: u2 codifica información pasada: que hay pillado la caja y que ha abierto
  - Esa es la memoria que necesita una tarea no markoviana
  - La Función puede dar recompensas usando información pasada
- Clic 3: para que lo haga también el agente le enseñamos por donde va la RM
  - puede ver como va la FR
- Clic 4: Más formalmente... el producto del MDP con la máquina

- Siguen teniendo un problema, se definen a mano

- No decir: objetivos ni preferencias (eso llega con FARM), el vídeo paso a paso, otra definición de «no markoviana» (ya está dicha en la 4), ni los símbolos del producto.

## 6. ¿Quién escribe la máquina? (0:50)
- A mano: Funciona pero necesita un experto, algo poco accesible

- ARM-FM: A raiz de esto, algunos paper como el the Creus Castanyer, de este año
- proponen que un modelo fundacional escriba la máquina entera a partir den lenguaje natural
  - Funcionan pero siguen teniendo sus problemas:
    - siguen necesitando la intervención de un experto
    - las tareas paras las que está diseñado sin muy limitada

- FARM: Por lo que pretendemos mediante técnicas formales,
 - seguir con esta idea de usar LLM pero,
 - generando máquinas de recompensas con garantías
 - que no necesiten intervención humana


- No decir: cada límite de ARM-FM con su explicación; una frase corta por límite.

## 7. FARM con un ejemplo (1:20)
- Ahora sí podemos hablar de qué es FARM
- un framework que traduce una tarea escrita en lenguaje natural a una máquina de recompensas.

- EN el ejemplo: Un agente debe servir la tienda...
  - Pedimos que se cumpla
   - un objetivo y un order de forma 'hard',
   - mienstras que definimos una preferencia 'soft' para como no servir.
  Concretamos PRIORIDADES dentro de una tarea

- Esto al final se traduciría en esta RM
  - La cual codifica estos pasos y objetivo en estas transicones
  - Y romper alguna con estas otras

- FARM hace esto con 4 pasos
 - Interpretando la tarea para traducirla a un lenguaje formal
 - desde el cual se compila en una RM

- Vamos a usar un ejemplo algo más simple para poder seguir estos pasos con más detalle


- No decir: la tarea por segunda vez, «no pasa nada» para la sirena, que el agente «reacciona» (el vídeo es una
  ilustración), ni el −11 (solo si preguntan: devuelve el +1 anterior y el episodio suma −10).

## 8. Paso 1: de la tarea a un lenguaje formal (1:15)
- Para el primer paso, farm usa una herramienta de IBM, NL2LTL
  - natural language to Linear temporal logic (el lenguaje formal que hemos elegido)
- que viene a usar un modelo de lenguaje para descomponer la tarea en subinstrucciones, clasulas, usando unas plantillas

- Las plantillas establecen las relaciones entre los eventos que puede ocurrir en el entorno
- y son lo suficientemente Simples y fiables como para que cada una tenga una traducción directa a LTL  
- consiguiendo así la representación formal


- El ejemplo: el LLM identificaría dos eventos
 - Llegar al objetivo, que vería que 'debe aparcere' -> 'Existence'
 - y no perder la llave, que sería lo contraio -> 'Absence'


- Ahora, como la Herrramienta se quedaba algo corta
  - Añadimos contexto sobre donde se ejecuta la tarea para facilitar la traducción al LLM
  - Y añadimos las prioridades de las que hablaba antes para mejorar la expresividad de la herramienta



## 9. Paso 2: de las fórmulas a un autómata (0:30)

- FL-AT, del mismo grupo que propuso las máquinas de recompensa: de las fórmulas a un solo autómata.
- Clics 1 y 2:
  - Lo haría convirtiendo cada formula a un pequeño autómata
- Clic 3: la intersección
  - consiguiendo codificar con eventos la tarea
  -  Cinco estados para dos cláusulas muy farragoso


- No decir: los dos pasos en general y luego otra vez sobre el ejemplo.

## 10. Paso 2: nuestra parte, preparar los autómatas (0:40)
- Clic 4: por eso FARM prepara cada autómata antes de unirlos
  - simplifica estados que hacer lo mismo
  - y añade un par de transiciones para codificar que el agente, debe de poder seguir con la tarea
    - La transición hace dos cosas: la tarea sigue tras perder la llave en vez de fallar, y cada pérdida se ve y se penaliza, no solo la primera.
  - de paso simplifica otra vez
  - consiguiendo un automata más compacto que codifica la misma tarea. La forma compacta sigue codificando la tarea en su estructura.


- No decir: «una pequeña preparación», «en esencia», «como hemos dicho», ni «que no se marque como penalizada» (la
  preferencia rota sí se penaliza; lo que no hace es fallar la tarea).


## 11. Un autómata todavía no es una máquina de recompensas (0:20)
- El autómata es el esqueleto de la máquina: tiene su estructura, pero le faltan las recompensas.
  - recompensas,
  - premiar el progreso,
  - distinguir regla de preferencia,

## 12. Paso 3: las recompensas (1:20)
- Vamos a asignar recompensas alas transiciones aprovechando que en agente va a intentar maximilar la señal que recibe
- De forma que vea que es más rentable solucionar la tarear o empezarla que no hacer nada o romper alguna regla
- Vamos dándole puntos por cada paso hacia el objetivo que de, extra si llega
- y penalizamos que deshaga progreso o que rompa alguna regla
- Todo sin que se pueda aprovechar de la función
  - ningún bucle da recompensa.


Tres ejemplos, una frase cada uno:
  - llave como preferencia penaliza pero permite continuar
  - mientras que su versión hard no penaliza mayor mente y marca la tarea como fallida,
  - Luego en el ejemplo del inicio podemos apreciar como a cada paso, da recompensa hasta llegar al final, penalizando si no cumple el orden o la regla
    - raro de decir pero lo de que le permite llegar al final con menos recompensa

- No decir: «bastante confiable» (es «fiable»), «pasitos», ni el orden otra vez en palabras después de las reglas.
  Tampoco el orden escalón a escalón ni los números de los ejemplos: están en la diapositiva.


## 13. Paso 4: el crítico (0:25)
- Con esto, solo nos quedaría un último paso,
- Y es que, ya que un modelo de lenguaje interpreta la tarea, es convenient que otro lo revise para reducir la variabilidad
- y en este caso, lo hace no solo viendo la máquina de recompensas,
- sino con información extraida de la compilación

- De tal forma que si ve algún fallo en la sintetización, rechaza y da feedback al primer model de lenguaje para volver a repetir desde el principio


## 14. FARM completo (0:10)
- Así que aquí tendríamos la imagen final de farm con los pasos que hemos comentado
- Traduciendo y complando la tarea en una RM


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
