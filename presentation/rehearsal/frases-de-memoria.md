# Frases de memoria

Las pocas frases de la charla que conviene saber tal cual: son las definiciones. Salen de las dos guías, donde
van en negrita dentro del texto hablado. El resto de la guía no es para memorizar.

## Introducción

- **3. Aprendizaje por refuerzo:** Un agente aprende a tomar decisiones actuando sobre un entorno, que le devuelve el siguiente estado y una recompensa.
- **3. Aprendizaje por refuerzo:** El agente aprende una política que maximiza la recompensa esperada, la que espera acumular en el futuro.
- **4. Definir la función de recompensa es difícil:** Una tarea es no markoviana cuando la recompensa no depende solo de dónde está el agente, sino de cómo ha llegado hasta ahí.
- **5. Máquinas de recompensa:** Una máquina de recompensas es un grafo que codifica la función de recompensa en sus transiciones.
- **5. Máquinas de recompensa:** El agente ve el estado del entorno y el de la máquina, y sobre esa pareja la recompensa vuelve a ser markoviana.
- **6. ¿Quién escribe la máquina?:** Ese es el objetivo del trabajo: codificar de forma fiable, en una máquina de recompensas, la tarea que una persona quiere enseñar al agente.

## FARM

- **7. FARM con un ejemplo:** FARM es un framework que coge una tarea escrita en lenguaje natural y devuelve una máquina de recompensas.
- **7. FARM con un ejemplo:** Servir en ese orden es obligatorio, es hard; lo de la sirena es una preferencia, es soft.
- **8. Paso 1: de la tarea a un lenguaje formal:** El paso 1 lo hace NL2LTL, una herramienta de IBM que traduce la tarea a fórmulas de LTL, Linear Temporal Logic, una lógica temporal.
- **8. Paso 1: de la tarea a un lenguaje formal:** Las plantillas son un conjunto cerrado: cada una relaciona unos eventos, que algo ocurra, que no ocurra nunca, que ocurra antes que otra cosa, y tiene su fórmula fija, así que la traducción a fórmulas es fiable.
- **10. Paso 2: nuestra parte, preparar los autómatas:** Esta es la segunda aportación de FARM: simplifica cada autómata antes de la intersección.
- **11. Un autómata todavía no es una máquina de recompensas:** Es su esqueleto: tiene la estructura de la tarea, pero le faltan las recompensas.
- **12. Paso 3: las recompensas:** FARM se apoya en que el agente va a maximizar la recompensa, y fija un orden entre las formas en que puede acabar un episodio.
- **12. Paso 3: las recompensas:** Ningún bucle da recompensa, así que el agente no puede aprovecharse de la función.
- **13. Paso 4: el crítico:** Como el Generator es un modelo de lenguaje, su interpretación necesita una revisión, y la hace un segundo modelo, el crítico, que sustituye a la revisión humana.

## Experimentos

- **15. Cómo lo hemos evaluado:** Hemos evaluado FARM con dos preguntas: una cualitativa, si construye las máquinas correctas sin intervención humana, y una empírica, si los agentes aprenden con ellas.
- **16. Cualitativa: ¿construyen los métodos las máquinas?:** Una máquina cuenta como construida si, sin intervención humana, pasa su crítico y las comprobaciones.
- **17. Empírica: ¿aprenden los agentes?:** Una tarea cuenta como aprendida si un programa juzga que el agente entrenado la cumple.
- **18. Los carriles de zombis:** La prioridad que pedimos, el agente la aprende.
- **19. La tienda:** Una máquina correcta no basta: cuando el entorno es así de complejo hacen falta otras técnicas además de la máquina.
