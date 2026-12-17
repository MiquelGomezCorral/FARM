# Guía hablada, diapositivas 15 a 22 (5:15)

Experimentos 4:15, conclusiones 0:55, cierre 0:05. Revisada el 17 de diciembre para las diapositivas nuevas: la 15 ya
no tiene clics (las dos preguntas y, debajo, qué miramos), y sus puntos abren la 16 y la 17, antes de cada gráfica.
Cada diapositiva tiene los puntos (líneas cortas, una idea cada una, en el orden en que se dicen) y, debajo, una
versión hablada de cómo unirlos. Los números están en la diapositiva y no se leen: se dice lo que significan, con la
proporción exacta en palabras («casi todas», «poco más de la mitad») y nunca más de lo que el número permite. En los
puntos, el número va entre paréntesis para saber en qué se apoya cada frase.

**Frases de memoria:** el resto no es para memorizar, pero estas sí, tal cual. En los puntos van como «De memoria» y
en el texto hablado, en negrita. Todas juntas: `frases-de-memoria.md`.

## 15. Cómo lo hemos evaluado (0:30)

- Dos preguntas, y debajo de cada una qué miramos
- Cualitativa: ¿construye FARM las máquinas correctas sin intervención humana?
  - Miramos las máquinas que construye cada método para las mismas tareas
- Empírica: ¿aprenden los agentes con ellas?
  - Miramos qué pasa al usarlas y al no usarlas: agentes entrenados con esas máquinas y sin ninguna
- Los cuatro entornos, de una vez
- **De memoria:** «Hemos evaluado FARM con dos preguntas: una cualitativa, si construye las máquinas correctas sin intervención humana, y una empírica, si los agentes aprenden con ellas.»

- No decir: cómo se mide (cuántas tareas, qué es «construida», qué es «aprendida»): va en la 16 y en la 17. Ni los
  entornos uno por uno.

**Hemos evaluado FARM con dos preguntas: una cualitativa, si construye las máquinas correctas sin intervención humana,
y una empírica, si los agentes aprenden con ellas.** En la primera miramos las máquinas que construye cada método para
las mismas tareas. En la segunda, qué pasa al usarlas y al no usarlas: agentes entrenados con esas máquinas y sin
ninguna. Todo ello en estos cuatro entornos.

## 16. Cualitativa: ¿construyen los métodos las máquinas? (1:00)

- Al entrar, los tres puntos: qué miramos
- Las máquinas mismas: una por cada texto de tarea, de ARM-FM y de FARM
- De dónde salen las tareas: un grupo base con las de ARM-FM; el resto, nuevas
- Qué tienen las nuevas: reglas y preferencias, con objetivo y sin él
- Casi la mitad, escritas también con otras palabras (52 de 111 tareas; 266 textos)
- **De memoria:** «Una máquina cuenta como construida si, sin intervención humana, pasa su crítico y las comprobaciones.»
- Clic 1, la gráfica: solo el total de cada método
- Lo bueno de FARM: construye prácticamente todas, y todas correctas (265 de 266)
- ARM-FM: poco más de la mitad (152); en blanco, las que no construye (114)
- Por qué no construye el resto: da por hecho que toda tarea termina en una meta
  - Con reglas y preferencias, su máquina no responde como pide la tarea
- Clic 2, la tabla: comparar las que sí construye
  - En contra: una parte se puede explotar (24 de 152); las de FARM no, por construcción
  - En contra: con otras palabras casi nunca da la misma máquina (3 de 29 tareas); FARM, casi siempre (47 de 52)
  - La diferencia: añaden pasos que la tarea no nombra; las de FARM premian solo lo que la tarea pide
- Cierre: para los carriles de zombis y la tienda, ARM-FM no construye ninguna

- No decir: la tabla fila por fila, ni «algunas complicaciones» (es casi la mitad sin construir), ni «ARM-FM no cumple
  en ninguno» (sí cumple en parte: «una parte», «casi nunca»).
- Solo si preguntan: a la primera o tras otra ronda (está en la diapositiva de reserva). Y cómo fallan las de ARM-FM:
  todas pasan su propio crítico y fallan la comprobación; en la mitad, la máquina da la tarea por terminada antes de
  empezar (57 de 114).

En la parte cualitativa miramos las máquinas mismas: una por cada texto de tarea, de ARM-FM y de FARM. Las tareas
salen de dos sitios: un grupo base con las de ARM-FM, y el resto son nuevas, con reglas y preferencias, con objetivo y
sin él. Casi la mitad están escritas también con otras palabras. **Una máquina cuenta como construida si, sin
intervención humana, pasa su crítico y las comprobaciones.** (Clic) FARM construye prácticamente todas, y todas son
correctas. ARM-FM, poco más de la mitad. Y no construye el resto porque da por hecho que toda tarea termina en una
meta: con reglas y preferencias, su máquina no responde como pide la tarea. (Clic) Las que sí construye también son
distintas. Una parte se puede explotar; las de FARM no, por construcción. Con otras palabras casi nunca da la misma
máquina; FARM, casi siempre. Y añaden pasos que la tarea no nombra, mientras que las de FARM premian solo lo que la
tarea pide. Para los carriles de zombis y la tienda, ARM-FM no construye ninguna.

## 17. Empírica: ¿aprenden los agentes? (1:10)

- Al entrar, los tres puntos: qué entrenamos
- De las tareas anteriores, 60 elegidas para representar al resto
- Cada una, de tres formas: sin máquina (solo la recompensa del entorno), con la de ARM-FM y con la de FARM
- El mismo algoritmo y el mismo entrenamiento para los tres
- **De memoria:** «Una tarea cuenta como aprendida si un programa juzga que el agente entrenado la cumple.»
- Clic 1, la gráfica y su leyenda
  - El color es el método
  - Relleno: aprendida. Rayado: entrenada, pero no aprendida. Blanco: máquina no construida
- Clic 2, el total: con FARM se aprenden más que con ARM-FM, y con los dos más que sin máquina (43, 29, 23)
- La idea que une los otros dos clics: dónde falla cada método, al generar o al entrenar
- Clic 3, sin objetivo: ARM-FM falla al generar, es el blanco (aprende 4 de 15); con FARM se aprenden casi todas (14)
- Clic 4, con objetivo: con FARM el fallo está al entrenar, es el rayado. ARM-FM aprende alguna más (17 frente a 15).
  Decir «probablemente»: la tesis lo da como la causa que sugieren los datos, y ningún experimento la aísla

- No decir: «consistentemente» (ARM-FM gana un grupo), «destaca sobre FARM» (son dos tareas), ni los grupos uno por
  uno; «paso a paso» y «la tienda», solo si preguntan.
- Solo si preguntan: la línea fina sobre cada barra es el intervalo de confianza del 95 %. Y «aprendida», exacto: al
  menos dos de los tres entrenamientos superan el juicio del programa.

En la parte empírica entrenamos agentes. De las tareas anteriores elegimos 60 que representan al resto, y cada una se
entrena de tres formas: sin máquina, solo con la recompensa del entorno; con la máquina de ARM-FM; y con la de FARM. El
algoritmo y el entrenamiento son los mismos para los tres. **Una tarea cuenta como aprendida si un programa juzga que
el agente entrenado la cumple.** (Clic) En la gráfica, el color es el método. La parte rellena son las tareas
aprendidas; la rayada, las que se entrenan pero no se aprenden; y la blanca, aquellas para las que no se construyó la
máquina. (Clic) En total, con las máquinas de FARM se aprenden más tareas que con las de ARM-FM, y con las dos más que
sin máquina. (Clic) En las tareas sin objetivo, ARM-FM falla al generar, es el blanco: no construye la mayoría de las
máquinas, mientras que con FARM se aprenden casi todas. (Clic) En las tareas con objetivo, el fallo de FARM está al
entrenar, es el rayado: ARM-FM aprende alguna más, probablemente porque sus máquinas premian también pasos intermedios.

## 18. Los carriles de zombis (0:45)

- Un ejemplo de tarea sin objetivo
- Al agente se le pide defender el lado izquierdo: que los zombis no lleguen
- Sin «hard» ni «soft» de primeras
- Con FARM se le puede pedir qué carril defender antes que los demás: el de arriba, el del medio o el de abajo
- Solo con escribirlo en la tarea: cambia la máquina, nada más
- Aquí le pedimos el de arriba
- El mismo episodio, con los mismos zombis, para los dos agentes
- La flecha roja: sin máquina, ese zombi cruza por arriba (a los 7 segundos de cada vuelta); con FARM, el agente lo
  elimina
- Clic: sin máquina, el carril de arriba se sostiene en menos de la mitad de los episodios (46 %); con FARM, en casi
  todos (94 %)
- **De memoria:** «La prioridad que pedimos, el agente la aprende.»

- No decir: muertes ni zombis que pasan. Ni que se ha entrenado con el del medio o el de abajo: entrenado está el de
  arriba; los otros se pueden pedir igual.
- Solo si preguntan: en palabras de FARM, el carril de arriba es la regla hard, y los otros carriles y los cactus,
  preferencias soft. Sin máquina, el agente solo recibe +1 por zombi eliminado. El coste: por los otros carriles
  pasan 9.0 zombis por episodio frente a 2.5, y mata 17.2 frente a 24.9; renuncia a muertes para sostener el de arriba.

Un ejemplo de esas tareas sin objetivo son los carriles de zombis. Al agente se le pide defender el lado izquierdo:
que los zombis no lleguen. Con FARM podemos pedirle además qué carril defender antes que los demás, el de arriba, el
del medio o el de abajo, solo con escribirlo en la tarea: cambia la máquina, nada más. Aquí le pedimos el de arriba.
Veis el mismo episodio, con los mismos zombis, para los dos agentes. Fijaos en la flecha roja: sin máquina, ese zombi
cruza por arriba; con la máquina de FARM, el agente lo elimina. (Clic) Sin máquina, el carril de arriba se sostiene en
menos de la mitad de los episodios; con la máquina de FARM, en casi todos. Es decir, **la prioridad que pedimos, el
agente la aprende.**

## 19. La tienda (0:50)

- Cuando construir una máquina correcta no es suficiente para que el agente aprenda
- La tienda: tomar el pedido, cocinar y entregar; después, una sirena y comida que se cae
- Clic, la tabla: cuanto más pide la tarea y más grande es la tienda, menos se aprende, con máquina o sin ella
- **De memoria:** «Una máquina correcta no basta: cuando el entorno es así de complejo hacen falta otras técnicas además de la máquina.»

- No decir: la tabla celda por celda. El asterisco, solo si preguntan (la tienda crece durante el entrenamiento).

Y hay casos en los que construir una máquina correcta no es suficiente para que el agente aprenda: la tienda. El
agente toma el pedido, cocina y entrega, y después se añaden una sirena que hay que apagar y comida que se puede caer.
(Clic) FARM construye una máquina correcta para todas estas tareas, pero mirad la tabla: entregar la comida se aprende
en todos los tamaños, y a medida que la tarea pide más cosas y la tienda es más grande, se aprende menos, con máquina
o sin ella. Con la sirena y con la comida que se cae ya no aprende ningún agente. Es decir, **una máquina correcta no
basta: cuando el entorno es así de complejo hacen falta otras técnicas además de la máquina.**

## 20. Conclusiones (0:55)

- Los cuatro puntos, una frase cada uno, en el orden de la diapositiva
- Con el primero, en voz alta: «de forma consistente», la misma tarea con otras palabras da casi siempre la misma
  máquina (ya no está escrito)
- Trabajo futuro: solo si sobra tiempo, en una frase (la diapositiva es la primera de reserva)

- No decir: lo que queda abierto; sale en las preguntas si lo piden.

Para terminar, las conclusiones. FARM genera máquinas de recompensas a partir de lenguaje natural, sin un experto
humano, y de forma consistente: la misma tarea escrita con otras palabras da casi siempre la misma máquina. Esas
máquinas tienen garantías por construcción: el agente no puede explotar la recompensa. En una misma tarea caben metas,
reglas y preferencias. Y frente a ARM-FM, FARM construye más máquinas y con ellas se aprenden más tareas.

(Si sobra tiempo) Como trabajo futuro, que el modelo de lenguaje escriba las fórmulas directamente, sin plantillas, y
conseguir máquinas más pequeñas.

## 21. Cierre (0:05)

Muchas gracias. Quedo a vuestra disposición para las preguntas.
