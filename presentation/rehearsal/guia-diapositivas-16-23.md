# Guía hablada, diapositivas 16 a 23 (5:00)

Experimentos 4:00, conclusiones 0:55, cierre 0:05. Escrita el 16 de diciembre para las diapositivas recortadas tras la
demo y revisada (13:01) contra las diapositivas tal como están ahora. No es para memorizar. Cada diapositiva tiene los puntos y, debajo, una versión hablada de cómo unirlos. Los
números que se dicen son solo los que van aquí; el resto está en la diapositiva para quien quiera leerlo.

## 16. Cómo lo hemos evaluado (0:45)

- Dos preguntas: una cualitativa y una empírica.
- Clic. Cualitativa: miramos las propias máquinas. 266 textos de tarea; cada método construye una máquina por texto;
  cuenta como construida si pasa su crítico y las comprobaciones sin intervención humana.
- Empírica: entrenamos agentes. 60 tareas; sin máquina, con la de ARM-FM y con la de FARM; el mismo algoritmo y el
  mismo entrenamiento; un programa juzga si el agente ha aprendido.
- No decir: los entornos uno por uno, ni «111 tareas, 52 con otras palabras» (está escrito).

Hemos evaluado FARM con dos preguntas. (Clic) La primera es cualitativa: ¿construye FARM las máquinas correctas sin
intervención humana? Aquí miramos las propias máquinas. Tenemos 266 textos de tarea, cada método construye una máquina
por texto, y una máquina cuenta como construida si pasa su crítico y las comprobaciones sin que intervenga nadie. La
segunda es empírica: ¿aprenden los agentes con esas máquinas? Aquí entrenamos agentes en 60 tareas: uno sin máquina,
otro con la máquina de ARM-FM y otro con la de FARM, con el mismo algoritmo y el mismo entrenamiento, y un programa
juzga si el agente ha aprendido la tarea. Todo ello en estos cuatro entornos.

## 17. Cualitativa: ¿construyen los métodos las máquinas? (0:50)

- Gráfica: ARM-FM construye 152 de 266; FARM, 265 de 266, todas correctas.
- Clic, la tabla: recompensa explotable en 24 de las de ARM-FM y en ninguna de FARM; la misma máquina con otras
  palabras en 3 de 29 tareas frente a 47 de 52; ARM-FM añade pasos, FARM premia solo lo que nombra la tarea.
- Cierre: las máquinas de ARM-FM solo llevan pasos, sin reglas ni preferencias; para los carriles de zombis y la
  tienda no construye ninguna.
- No decir: porcentajes ni intervalos (están en la gráfica); «a la primera» y «tras otra ronda», solo si preguntan.

En la parte cualitativa, ARM-FM construye 152 de las 266 máquinas, y FARM construye 265, todas correctas. (Clic) Y las
máquinas son distintas. De las de ARM-FM, 24 tienen una recompensa que el agente puede explotar; de las de FARM,
ninguna, por construcción. Cuando la misma tarea se escribe con otras palabras, ARM-FM da la misma máquina en 3 de 29
tareas, y FARM en 47 de 52. Además, las máquinas de ARM-FM añaden pasos que la tarea no pide, mientras que las de FARM
premian solo lo que la tarea nombra. Y las máquinas de ARM-FM solo llevan pasos, sin reglas ni
preferencias: de hecho, para los carriles de zombis y la tienda no construye ninguna.

## 18. Empírica: ¿aprenden los agentes? (0:50)

- Al entrar: entrenamos las 60 tareas con los tres métodos.
- Clic 1, el total: sin máquina se aprenden 23; con ARM-FM, 29; con FARM, 43. ARM-FM solo construye la máquina de 33
  de las 60 (lo rayado) y de esas aprende 29: donde construye, funciona.
- Clic 2, sin objetivo: ahí pierde ARM-FM (construye 4 de 15) y FARM aprende 14.
- Clic 3, con objetivo: ARM-FM gana por poco, 17 frente a 15; son las tareas para las que se diseñó.
- No decir: los grupos uno por uno; «paso a paso» y «la tienda», solo si preguntan. Tampoco «en todos los grupos se
  aprende más»: ya no está en la diapositiva y no es una diferencia probada grupo a grupo.
- Si vas largo: en el clic 3, solo «gana por poco, 17 frente a 15».

En la parte empírica entrenamos las 60 tareas con los tres métodos. (Clic) En total, sin máquina se aprenden 23, con
las de ARM-FM 29 y con las de FARM 43. Pero ARM-FM solo construye la máquina de 33 de las 60, y de esas aprende 29:
donde construye, funciona. (Clic) Donde pierde es en las tareas sin objetivo, las que solo tienen reglas y
preferencias: construye 4 de 15, y FARM aprende 14. (Clic) Y en las tareas con objetivo, que son para las que se
diseñó, ARM-FM gana por poco, 17 frente a 15.

## 19. Los carriles de zombis (0:45)

- La tarea: no dejar pasar nunca un zombi por el carril de arriba (hard); intentar que no pasen por los otros (soft);
  intentar no pisar los cactus (soft).
- Los dos agentes en el mismo episodio, con los mismos zombis.
- Clic: el carril de arriba se sostiene en el 46% de los episodios sin máquina y en el 94% con la máquina de FARM.
- Idea: con la máquina de FARM el agente pone primero la regla hard.
- No decir: muertes ni zombis que pasan. Solo si preguntan el coste: por los otros carriles pasan 9.0 zombis por
  episodio frente a 2.5, y mata 17.2 frente a 24.9; renuncia a muertes para sostener el carril de arriba.

Un ejemplo de esas tareas sin objetivo son los carriles de zombis. La tarea tiene una regla hard, no dejar pasar nunca un
zombi por el carril de arriba, y dos preferencias: intentar que no pasen por los otros carriles e intentar no pisar
los cactus. Aquí veis el mismo episodio, con los mismos zombis, para el agente sin máquina y para el agente con la
máquina de FARM. (Clic) Sin máquina, el agente sostiene el carril de arriba en el 46% de los episodios; con la máquina
de FARM, en el 94%. Es decir, con la máquina de FARM el agente pone primero la regla hard, que es lo que pide la
tarea.

## 20. La tienda (0:50)

- El agente toma el pedido, cocina y entrega; después se añaden una sirena y comida que se cae.
- Clic, la tabla: cuanto más pide la tarea y más grande es la tienda, menos se aprende, con máquina o sin ella.
- Idea: una máquina correcta no basta; hacen falta otras técnicas.
- No decir: la tabla celda por celda. El asterisco, solo si preguntan (la tienda crece durante el entrenamiento).

Y el caso contrario es la tienda. El agente toma el pedido, cocina y entrega, y después se añaden una sirena que hay
que apagar y comida que se puede caer. (Clic) FARM construye una máquina correcta para todas estas tareas, pero mirad
la tabla: entregar la comida se aprende en todos los tamaños, y a medida que la tarea pide más cosas y la tienda es
más grande, se aprende menos, con máquina o sin ella. Con la sirena y con la comida que se cae ya no aprende ningún
agente. Es decir, una máquina correcta no basta: cuando el entorno es así de complejo hacen falta otras técnicas
además de la máquina.

## 21. Conclusiones (0:55)

- Los cinco puntos, una frase cada uno, en el orden de la diapositiva.
- Trabajo futuro: solo si sobra tiempo, en una frase (la diapositiva es la primera de reserva).
- No decir: lo que queda abierto; sale en las preguntas si lo piden.

Para terminar, las conclusiones. FARM genera máquinas de recompensas a partir de lenguaje natural, sin un experto
humano. Esas máquinas tienen garantías por construcción: el agente no puede explotar la recompensa. En una misma tarea
caben metas, reglas y preferencias. La máquina es la misma aunque la tarea se escriba con otras palabras. Y frente a
ARM-FM, FARM construye más máquinas y con ellas se aprenden más tareas.

(Si sobra tiempo) Como trabajo futuro, que el modelo de lenguaje escriba las fórmulas directamente, sin plantillas, y
conseguir máquinas más pequeñas.

## 22. Cierre (0:05)

Muchas gracias. Quedo a vuestra disposición para las preguntas.
