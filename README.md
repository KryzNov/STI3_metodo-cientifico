# Laboratorio del método científico · actividad interactiva

Página independiente para practicar el método científico en Fundamentos de Investigación (tema 1.4.3, etapas y reglas del método científico). No depende de ningún otro archivo ni necesita internet. Esta carpeta se puede copiar sola a una memoria USB, a un servidor, a GitHub Pages o a una plataforma educativa.

## Cómo abrirla

Haz doble clic en `index.html`.

## Tres partes

1. **Investiga un caso.** Hay tres casos inventados:
   - la batería del celular que no dura (los datos apoyan la hipótesis)
   - el pan de la cafetería que se enmohece (los datos apoyan la hipótesis)
   - música para las plantas (los datos rechazan la hipótesis)

   El alumno recorre siete etapas:
   1. **Observación:** separar los hechos de las opiniones, suposiciones y generalizaciones.
   2. **Pregunta:** elegir la pregunta que se puede investigar.
   3. **Hipótesis:** elegir la que se puede comprobar.
   4. **Variables:** marcar cuál es la independiente, cuál la dependiente y cuáles son controladas.
   5. **Experimento:** elegir qué valores probar, cuántas repeticiones hacer y qué mantener igual. Los datos se generan al momento con variación aleatoria y se muestran en una gráfica y una tabla.
   6. **Conclusión:** decidir si los datos apoyan la hipótesis, la rechazan o no permiten concluir.
   7. **Informe:** se arma con todas las decisiones del alumno y termina con estrellas.

   Si el alumno no controla las variables o hace una sola prueba por valor, la gráfica puede engañar, y la respuesta correcta es «No se puede concluir». En ese caso tiene que rediseñar el experimento. A un lado, la **bitácora** va anotando las decisiones.

2. **Ordena las etapas.** Son cuatro rondas:
   - **Primera ronda:** ordenar las siete etapas del método científico.
   - **Las otras tres:** acomodar los hechos de una historia en la etapa que les toca. Las historias son las computadoras que se apagan (inventada), Fleming y la penicilina (1928) y Semmelweis y el lavado de manos (1847).

   Las tarjetas se tocan o se arrastran.

3. **Clasifica enunciados.** Son 15 enunciados. El alumno decide si cada uno es observación, pregunta, hipótesis, conclusión u opinión, arrastrándolo o tocando la categoría. Cada respuesta trae su explicación. Hay puntos, bono por racha y estrellas al final.

## Cambiar o agregar contenido

Todo está en `js/datos.js`:

- `CASOS`: para cada caso hay:
  - la escena
  - las notas de observación (`ok: true` = es observación)
  - las opciones de pregunta e hipótesis
  - las variables (`tipo: 'vi' | 'vd' | 'vc'`)
  - en `exp`, el modelo con el que se generan los datos: `modelo(x)` da el valor esperado, `ruido` la variación normal y `confusion` la variación extra cuando no se controlan las variables

  `conclusion` es lo que deberían mostrar los datos de un experimento bien hecho.
- `HISTORIAS`: un hecho por etapa, en orden.
- `ENUNCIADOS`: cada uno con su categoría (`c`) y su explicación (`por`).

## Archivos

```
index.html          estructura de la página
css/styles.css      diseño (paleta: #233c7b, #142037, #3758f9, #f6a62e)
js/datos.js         casos, historias y enunciados
js/comun.js         pestañas, arrastre y avisos
js/laboratorio.js   1 · Investiga un caso
js/ordenar.js       2 · Ordena las etapas
js/clasificar.js    3 · Clasifica enunciados
fonts/              fuente Lato (licencia SIL Open Font License)
```
