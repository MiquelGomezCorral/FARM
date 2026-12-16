# Guía hablada, diapositivas 16 a 23 (5:00)

Experimentos 4:00, conclusiones 0:55, cierre 0:05. Escrita el 16 de diciembre para las diapositivas recortadas tras la
demo y revisada (13:01) contra las diapositivas tal como están ahora. No es para memorizar. Cada diapositiva tiene los puntos y, debajo, una versión hablada de cómo unirlos. Los
números están en la diapositiva y no se leen: se dice lo que significan, con la proporción exacta en palabras («casi
todas», «poco más de la mitad») y nunca más de lo que el número permite. En los puntos, el número va entre paréntesis
para saber en qué se apoya cada frase.

## 16. Cómo lo hemos evaluado (0:45)

- Al entrar: las dos preguntas juntas, una cualitativa y una empírica.
- Clic 1, cualitativa: miramos las máquinas que construye cada método para las mismas tareas (266 textos; muchas
  tareas escritas también con otras palabras).
- Construida: sin intervención humana, pasa su crítico y una prueba igual para los dos métodos: episodios de ejemplo,
  uno que hace bien la tarea y otros que rompen una regla o una preferencia, y la máquina responde como pide la tarea.
- Clic 2, empírica: entrenamos agentes sin máquina, con la de ARM-FM y con la de FARM (60 tareas), en las mismas
  condiciones; un programa juzga si han aprendido. Los cuatro entornos.
- A la derecha, los métodos: ARM-FM y FARM salen con el clic 1 (los dos que construyen máquinas); No RM se añade
  con el clic 2 (los tres se entrenan).
- No decir: los entornos uno por uno, ni los números (están escritos).
- Solo si preguntan cómo es la prueba: el episodio que resuelve la tarea termina; los que rompen una regla nunca
  terminan; los que rompen solo una preferencia se penalizan.

Hemos evaluado FARM con dos preguntas: una cualitativa, si construye las máquinas correctas sin intervención humana, y
una empírica, si los agentes aprenden con ellas. (Clic) En la cualitativa miramos las máquinas que construye cada
método para las mismas tareas, muchas escritas también con otras palabras. Una máquina cuenta como construida si, sin
que intervenga nadie, pasa su crítico y una prueba igual para los dos métodos: le pasamos episodios de ejemplo, uno
que hace bien la tarea y otros que rompen una regla o una preferencia, y tiene que responder como pide la tarea.
(Clic) En la empírica entrenamos agentes sin máquina, con la de ARM-FM y con la de FARM, en las mismas condiciones, y
un programa juzga si han aprendido la tarea. Todo ello en estos cuatro entornos.

## 17. Cualitativa: ¿construyen los métodos las máquinas? (0:50)

- Gráfica: FARM construye prácticamente todas (265 de 266) y todas son correctas: sus cláusulas son las de una
  respuesta aceptada. ARM-FM, poco más de la mitad (152).
- Clic, la tabla, por lo que significa: las de FARM no se pueden explotar, por construcción; una parte de las de
  ARM-FM sí (24 de 152). FARM es robusto a cómo se escribe la tarea: casi siempre la misma máquina (47 de 52 tareas);
  ARM-FM casi nunca (3 de 29). ARM-FM añade pasos; FARM premia solo lo que nombra la tarea.
- Cierre: las máquinas de ARM-FM solo llevan pasos, sin reglas ni preferencias; para los carriles de zombis y la
  tienda no construye ninguna.
- No decir: «algunas complicaciones» (es casi la mitad sin construir), ni «ARM-FM no cumple en ninguno» (sí cumple en
  parte: decir «una parte» y «casi nunca»).

En la parte cualitativa, FARM construye prácticamente todas las máquinas que le pedimos, y todas son correctas, mientras
que ARM-FM construye poco más de la mitad. (Clic) Y las máquinas son distintas. Las de FARM no se pueden explotar, por
construcción; una parte de las de ARM-FM sí. FARM es robusto a cómo se escribe la tarea: con otras palabras da casi
siempre la misma máquina, y ARM-FM casi nunca. Además, las máquinas de ARM-FM añaden pasos que la tarea no pide,
mientras que las de FARM premian solo lo que la tarea nombra. Y las de ARM-FM solo llevan pasos, sin reglas ni
preferencias: para los carriles de zombis y la tienda no construye ninguna.

## 18. Empírica: ¿aprenden los agentes? (0:50)

- Al entrar: entrenamos las mismas tareas con los tres métodos.
- Clic 1, el total: con FARM se aprenden más tareas que con ARM-FM, y con los dos más que sin máquina (43, 29, 23).
- La idea que une los otros dos clics: dónde falla cada método, al generar o al entrenar.
- Clic 2, sin objetivo: ARM-FM falla al generar: no construye la mayoría de las máquinas (4 de 15). Con FARM se
  aprenden casi todas (14).
- Clic 3, con objetivo: con FARM el fallo está al entrenar. La máquina es correcta, pero premia solo lo que la tarea
  pide; las de ARM-FM premian también pasos intermedios, y aprende alguna más (17 frente a 15). Decir «probablemente»:
  la tesis lo da como la causa que sugieren los datos, y ningún experimento la aísla. Los dos, por encima de no usar
  máquina (10).
- No decir: «consistentemente» (ARM-FM gana un grupo), «destaca sobre FARM» (son dos tareas), ni los grupos uno por
  uno; «paso a paso» y «la tienda», solo si preguntan.
- Si vas largo: quita la última frase.

En la parte empírica entrenamos las mismas tareas con los tres métodos. (Clic) En total, con las máquinas de FARM se
aprenden más tareas que con las de ARM-FM, y con las dos más que sin máquina. Y si miramos por tipo de tarea, vemos
dónde falla cada método. (Clic) ARM-FM falla al generar: en las tareas sin objetivo, las que solo tienen reglas y
preferencias, no construye la mayoría de las máquinas, mientras que con FARM se aprenden casi todas. (Clic) Con FARM,
en cambio, el fallo está al entrenar: en las tareas con objetivo ARM-FM aprende alguna más, probablemente porque sus
máquinas premian también pasos intermedios que la tarea no nombra, y las de FARM solo lo que la tarea pide. Aun así,
los dos quedan por encima de no usar máquina.

## 19. Los carriles de zombis (0:45)

- La tarea: no dejar pasar nunca un zombi por el carril de arriba (hard); intentar que no pasen por los otros (soft);
  intentar no pisar los cactus (soft).
- La tarea está debajo del vídeo de FARM: solo FARM la recibe y construye con ella su máquina. Sin máquina, el
  agente solo recibe +1 por zombi eliminado.
- Los dos agentes en el mismo episodio, con los mismos zombis.
- En el vídeo sin máquina, una flecha roja sigue al zombi que entra por el carril de arriba hasta que pasa (a los 7
  segundos de cada vuelta); entonces sale el rótulo «Zombie through the top lane». Con FARM, el agente elimina a ese
  mismo zombi.
- Clic: sin máquina el carril de arriba se sostiene en menos de la mitad de los episodios (46%); con la máquina de
  FARM, en casi todos (94%).
- Idea: con la máquina de FARM el agente pone primero la regla hard.
- No decir: muertes ni zombis que pasan. Solo si preguntan el coste: por los otros carriles pasan 9.0 zombis por
  episodio frente a 2.5, y mata 17.2 frente a 24.9; renuncia a muertes para sostener el carril de arriba.

Un ejemplo de esas tareas sin objetivo son los carriles de zombis. La tarea que recibe FARM tiene una regla hard, no dejar pasar nunca un
zombi por el carril de arriba, y dos preferencias, sobre los otros carriles y los cactus. Aquí veis el mismo episodio, con
los mismos zombis, para los dos agentes. Fijaos en la flecha roja: sin máquina, ese zombi cruza el carril de arriba
mientras el agente está abajo; con la máquina de FARM, el agente lo elimina. (Clic) Sin máquina, el agente sostiene el carril de arriba en menos de la mitad de los episodios; con
la máquina de FARM, en casi todos. Es decir, con la máquina de FARM el agente pone primero la regla hard.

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
