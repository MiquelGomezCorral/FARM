# Guía hablada, diapositivas 15 a 22 (5:15)

Experimentos 4:15, conclusiones 0:55, cierre 0:05. Revisada el 17 de diciembre para las diapositivas nuevas: la 15
entra con las dos preguntas y tiene dos clics (qué miramos en la primera, qué miramos en la segunda), y sus puntos
abren la 16 y la 17, antes de cada gráfica.
Cada diapositiva tiene los puntos (líneas cortas, una idea cada una, en el orden en que se dicen) y, debajo, una
versión hablada de cómo unirlos. Los números están en la diapositiva y no se leen: se dice lo que significan, con la
proporción exacta en palabras («casi todas», «poco más de la mitad») y nunca más de lo que el número permite. En los
puntos, el número va entre paréntesis para saber en qué se apoya cada frase.

**Frases de memoria:** el resto no es para memorizar, pero estas sí, tal cual. En los puntos van como «De memoria» y
en el texto hablado, en negrita. Todas juntas: `frases-de-memoria.md`.

## 15. Cómo lo hemos evaluado (0:30)
- Ahora que sabemos qué es FARM, vamos a ver como lo hemos evaluado
- y vendría ser haciendo dos perguntas
  - Cualitativa: ¿construye FARM las máquinas correctas sin intervención humana?
  - Empírica: ¿aprenden los agentes con ellas?

- Clic 1,
  - Para lo premero Evaluaremos las RM producidas por métodos basados en solo LLMs
  - VS los nuestros formales
- Clic 2,
  - Y luegeo, entrenaremos agentes con y sin dichas RM

- No decir: cómo se mide (cuántas tareas, qué es «construida», qué es «aprendida»): va en la 16 y en la 17. Ni los
  entornos uno por uno.

## 16. Cualitativa: ¿construyen los métodos las máquinas? (1:00)

- Vamos a ver Las máquinas mismas:
  - Y para ello se han definido 266 tareas
    - Todas definidas aposta para este experimento
    - desde las tareas por pasos hasta las reglas y los prioridades.
    - algunas de ellas escritas varias veces con palabars distintas para comprobar la robustez ante la variabilidad del lenguaje
- Pediremos una RM por cada texto de tarea contando como construida si, y
- y marcaremos como correcta una RM si codifica correctamente la tarea, pasa las comprobaciones de su método, y si tras una serie de trazas sintéticas sobre ellas la máquina de recompensas penaliza o recompensa correctamente a la gente en diferentes situaciones.

Clic 1, la gráfica: solo el total de cada método
- Lo bueno de FARM: construye prácticamente todas mientras que  
- ARM-FM: poco más de la mitad (152); en blanco, las que no construye (114)
  - Por qué no construye el resto: da por hecho que toda tarea termina en una meta
    - Con reglas y preferencias, su máquina no responde a lo qu pide la tarea
    - Por esto hay un par de entorno en los que no se ha podido evaluar ARM FM
- Clic 2, Ahora, criticando un poco más aquellas que sí que se han construido, vemos que
  - una parte de este set tiene fallos que podrían ser aprovechados por la gente, mientras que Farm ninguno.
  - y que las tareas definidas con otras palabras casi nunca dan la misma máquina (3 de 29 tareas); FARM, casi siempre (47 de 52)
  - Luego así como la diferencia: ARM FM añaden pasos que la tarea no nombra pero sí el entorno; las de FARM se limita solo lo que la tarea pide

- No decir: la tabla fila por fila, ni «algunas complicaciones» (es casi la mitad sin construir), ni «ARM-FM no cumple en ninguno» (sí cumple en parte: «una parte», «casi nunca»).
- Solo si preguntan: a la primera o tras otra ronda (está en la diapositiva de backup). Y cómo fallan las de ARM-FM: todas pasan su propio crítico y fallan la comprobación; en la mitad, la máquina da la tarea por terminada antes de empezar (57 de 114).


## 17. Empírica: ¿aprenden los agentes? (1:10)
- De las tareas anteriores, 60 elegidas para representar al resto
- Entrenará sin máquina (solo la recompensa del entorno), con la de ARM-FM y con la de FARM
- En las mismas condiciones

- Para decir si una tarea ha sido aprendida, después de entrenar, ponemos al agente a hacer la tarea y comprobamos en el propio entorno si llega al objetivo y no rompe ninguna regla.
  - No decir: No miramos la recompensa, porque cada método entrena con la suya y una RM puede estar mal.
  - Es la misma prueba para los tres métodos. Una tarea cuenta como aprendida si el agente la hace al menos en cuatro de cada cinco episodios.

- Clic 1, la gráfica y su leyenda
  - Cada método con su color
  - Relleno: aprendida.
  - Rayado: entrenada, pero no aprendida.
  - Blanco: máquina no construida
- Clic 2, el total:
  - con FARM se aprenden más que con ARM-FM y que sin máquina, con buena evidencia estadística

- Ahora, para ver dónde falla cada método, al generar o al entrenar
  - Clic 3: Pues lo que vemos es que en el caso de RMFM su problema es no generar correctamente la máquina de recompensas, que es lo que viene a solucionar Farm. y en tareas para las que no estaba preparado, simplemente no es capaz de generar correctamente.
  - Clic 4: Ahora, en el ISQC sí, mejora incluso a Farm, ya que añade, en este caso en concreto, estos pasitos extra que mencionábamos anteriormente.
  - Aún así, Farm es consistente tanto en la generación como en el entrenamiento de las diferentes tareas, por lo que supera el resto.


- No decir: «consistentemente» (ARM-FM gana un grupo), «destaca sobre FARM» (son dos tareas), ni los grupos uno por uno; «paso a paso» y «la tienda», solo si preguntan.
- Solo si preguntan: la línea fina sobre cada barra es el intervalo de confianza del 95 %. Y «aprendida», exacto: al menos dos de los tres entrenamientos superan el juicio del programa.

## 18. Los carriles de zombis (0:45)
- Ahora para ver en la práctica qué implica usar o no Farm, vamos a ver un ejemplo.
- donde se les pide a los agentes que defiendan una de las líneas sobre las otras.
- Y lo que vemos es que un agente al cual no utiliza máquina de recompensas no es capaz de distinguir, mientras que un agente entrenado con Farm llega a priorizar y codificar en su comportamiento la preferencia

- No decir: muertes ni zombis que pasan. Ni que se ha entrenado con el del medio o el de abajo: entrenado está el de arriba; los otros se pueden pedir igual.
- Solo si preguntan: en palabras de FARM, el carril de arriba es la regla hard, y los otros carriles y los cactus,
  preferencias soft. Sin máquina, el agente solo recibe +1 por zombi eliminado. El coste: por los otros carriles
  pasan 9.0 zombis por episodio frente a 2.5, y mata 17.2 frente a 24.9; renuncia a muertes para sostener el de arriba.


## 19. La tienda (0:50)
- Por último, para entender en las situaciones en las que se ha creado una máquina de recompensas correcta, pero la gente aún así no ha perdido la tarea
- Hemos llevado esto al extremo con el entorno de la tienda, en el cual la gente cada vez ha tenido que ir aprendiendo tareas más complicadas y entornos cuya complejidad espacial aumenta, por lo que se ve claramente cómo se mejora respecto a no usar una máquina de recompensas, pero se llega a un límite en el cual la tarea es tan excéntrica que no nos valdría con usar Farm como única metodología y habría que aplicar otras técnicas de aprendizaje con refuerzo.
- Tiempo! como no sería el currículum learning.


- No decir: la tabla celda por celda. El asterisco, solo si preguntan (la tienda crece durante el entrenamiento).



## 20. Conclusiones (0:55)
- Ahora sí llegaríamos a las conclusiones y podemos afirmar que
 - conseguimos una metodología en la que mediante el lenguaje natural somos capaces de crear máquinas de recompensas
 - sin intervención humana
 - con unas garantías formales
 - que permiten tanto codificar reglas y preferencias
 - como no ser víctimas de la variabilidad del lenguaje natural.
 - mientras que mejoramos técnicas anteriores del estado del arte.


- No decir: lo que queda abierto; sale en las preguntas si lo piden.


(Si sobra tiempo) Como trabajo futuro, que el modelo de lenguaje escriba las fórmulas directamente, sin plantillas, y
conseguir máquinas más pequeñas.

## 21. Cierre (0:05)

Muchas gracias. Quedo a vuestra disposición para las preguntas.
