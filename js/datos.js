/* Laboratorio del método científico · contenido de la actividad.
   Todos los personajes y casos de la parte 1 son inventados. Las historias de
   Fleming y Semmelweis en la parte 2 son reales y están simplificadas. */

/* ---------------- 1 · Investiga un caso ----------------
   obs:  notas del cuaderno; ok = es una observación (un hecho que se vio o se midió)
   preg, hip: opciones; solo una es ok
   vars: tipo 'vi' (independiente), 'vd' (dependiente) o 'vc' (controlada); ctl = cómo se controla
   exp:  niveles que se pueden probar, el modelo que genera los datos y el ruido
   conclusion: lo que muestran los datos cuando el experimento está bien hecho */
const CASOS = [
  {
    id: 'bateria',
    titulo: 'La batería que no dura',
    icono: '🔋',
    quien: 'Daniel',
    escena: 'Daniel estudia Ingeniería en Sistemas. La batería de su celular ya no le alcanza para la tarde. Su prima tiene el mismo modelo y a ella sí le dura. Daniel siempre trae el brillo al máximo y su prima casi al mínimo. Antes de comprar otro celular, Daniel decide investigar.',
    obs: [
      { t: 'Ayer la batería bajó de 100 % a 58 % después de una hora de ver videos.', ok: true, por: 'Es un dato medido: cualquiera puede leerlo en la pantalla.' },
      { t: 'Con el brillo al máximo, la parte de atrás del celular se siente caliente.', ok: true, por: 'Se percibe directamente con los sentidos.' },
      { t: 'El celular de mi prima, del mismo modelo, bajó de 100 % a 81 % con una hora de video.', ok: true, por: 'Es un dato medido que sirve para comparar.' },
      { t: 'Mi celular es malísimo.', ok: false, por: 'Es una opinión: «malísimo» no se puede medir.' },
      { t: 'Seguro la batería venía dañada de fábrica.', ok: false, por: 'Es una suposición: nadie lo vio ni lo midió. Si acaso, sería una hipótesis.' },
      { t: 'Todos los celulares de esa marca fallan.', ok: false, por: 'Es una generalización: con un solo celular no se puede hablar de «todos».' },
    ],
    preg: [
      { t: '¿Cómo influye el brillo de la pantalla en la batería que gasta el celular durante una hora de video?', ok: true, por: 'Relaciona dos cosas que se pueden medir (brillo y batería) y se responde con un experimento.' },
      { t: '¿Por qué los celulares son tan malos?', por: 'Es vaga y trae un juicio de valor («malos»). No dice qué medir.' },
      { t: '¿Mi celular gasta batería?', por: 'Se responde con un sí obvio y no lleva a investigar nada.' },
      { t: '¿Cuál es la mejor marca de celulares del mundo?', por: '«Mejor» no se puede medir y la pregunta se sale del problema de Daniel.' },
    ],
    hip: [
      { t: 'Si se aumenta el brillo de la pantalla, entonces el celular gastará más batería en una hora de video.', ok: true, por: 'Predice una relación entre dos variables y se puede comprobar o rechazar con datos.' },
      { t: 'El celular gasta batería.', por: 'Es obvio y no explica nada: no dice de qué depende el gasto.' },
      { t: 'La batería se gasta porque el celular está de malas.', por: 'No se puede poner a prueba: no hay forma de medir «estar de malas».' },
      { t: 'Quizá el brillo influya, o quizá no.', por: 'No se arriesga a predecir nada, así que ningún resultado podría rechazarla.' },
    ],
    vars: [
      { t: 'Brillo de la pantalla', tipo: 'vi', por: 'Es lo que Daniel cambia a propósito para ver qué pasa.' },
      { t: 'Batería gastada en una hora', tipo: 'vd', por: 'Es lo que Daniel mide: depende del brillo.' },
      { t: 'Modelo del celular', tipo: 'vc', ctl: 'Usar el mismo celular en todas las pruebas', por: 'Otro modelo podría gastar distinto y confundir el resultado.' },
      { t: 'Video que se reproduce', tipo: 'vc', ctl: 'Reproducir siempre el mismo video', por: 'Un video con más movimiento o en mayor calidad gasta más batería.' },
      { t: 'Aplicaciones abiertas', tipo: 'vc', ctl: 'Cerrar las demás aplicaciones', por: 'Las aplicaciones en segundo plano también gastan batería.' },
      { t: 'Volumen', tipo: 'vc', ctl: 'Dejar el mismo volumen', por: 'La bocina también consume energía.' },
    ],
    exp: {
      vi: 'Brillo', uniVi: '%', niveles: [10, 25, 50, 75, 100],
      vd: 'Batería gastada', uniVd: '%', dec: 0,
      modelo: (x) => 12 + 0.28 * x, ruido: 1.5, confusion: 9, min: 1,
    },
    conclusion: 'apoya',
    porque: {
      apoya: 'A más brillo, más batería gastada: la gráfica sube de forma clara y las repeticiones se parecen entre sí. Los datos apoyan la hipótesis.',
      rechaza: 'Revisa la gráfica: las barras suben conforme aumenta el brillo. Eso es justo lo que predecía la hipótesis.',
      nc: 'El experimento sí estuvo bien hecho: variables controladas y varias repeticiones. Con estos datos sí se puede concluir.',
    },
    informe: 'Bajar el brillo de la pantalla alarga la batería. Daniel no necesita otro celular: le basta con ajustar el brillo.',
  },
  {
    id: 'pan',
    titulo: 'El pan de la cafetería',
    icono: '🍞',
    quien: 'El grupo',
    escena: 'En la cafetería de la escuela, el pan de caja se echa a perder muy rápido en tiempo de calor y se tira mucho. Doña Mari, la encargada, guarda unas bolsas junto al horno y otras en el refrigerador. El grupo de Taller de Investigación quiere ayudarle a desperdiciar menos.',
    obs: [
      { t: 'El pan que estaba junto al horno tenía manchas verdes al cuarto día.', ok: true, por: 'Es un hecho que se vio y se puede registrar con fecha.' },
      { t: 'El pan del refrigerador seguía sin manchas después de una semana.', ok: true, por: 'Es un hecho que se vio, y sirve para comparar.' },
      { t: 'En mayo, el termómetro de la cocina marca 32 °C.', ok: true, por: 'Es una medición hecha con un instrumento.' },
      { t: 'El pan de esa marca es de mala calidad.', ok: false, por: 'Es una opinión: «mala calidad» no dice qué se observó.' },
      { t: 'El moho sale por culpa del calor.', ok: false, por: 'Es una explicación que todavía no se comprueba. Es candidata a hipótesis, no una observación.' },
      { t: 'A los alumnos no les gusta el pan de caja.', ok: false, por: 'Es una opinión y además no tiene que ver con el problema.' },
    ],
    preg: [
      { t: '¿Cómo influye la temperatura a la que se guarda el pan en los días que tarda en aparecer el moho?', ok: true, por: 'Relaciona dos variables medibles: temperatura y días.' },
      { t: '¿El pan se echa a perder?', por: 'Se responde con un sí y no lleva a investigar nada.' },
      { t: '¿Qué es el moho?', por: 'Se responde buscando en un libro; no plantea una relación que haya que investigar.' },
      { t: '¿Cómo hacer que el pan nunca se eche a perder?', por: 'Es demasiado amplia y «nunca» es imposible de comprobar.' },
    ],
    hip: [
      { t: 'Si el pan se guarda a mayor temperatura, entonces el moho aparecerá en menos días.', ok: true, por: 'Predice una relación medible y se puede comprobar o rechazar.' },
      { t: 'El pan se echa a perder porque así es la naturaleza.', por: 'No se puede poner a prueba y no predice nada.' },
      { t: 'El moho es un hongo.', por: 'Es un dato que ya se sabe, no una respuesta a la pregunta.' },
      { t: 'Si el pan se guarda a mayor temperatura, entonces estará más rico.', por: '«Más rico» no se puede medir y no responde la pregunta sobre el moho.' },
    ],
    vars: [
      { t: 'Temperatura donde se guarda', tipo: 'vi', por: 'Es lo que el grupo cambia a propósito.' },
      { t: 'Días hasta que aparece moho', tipo: 'vd', por: 'Es lo que se mide: depende de la temperatura.' },
      { t: 'Marca y tipo de pan', tipo: 'vc', ctl: 'Usar el mismo tipo y marca de pan', por: 'Algunos panes traen más conservadores que otros.' },
      { t: 'Tipo de bolsa', tipo: 'vc', ctl: 'Guardar todo en la misma bolsa cerrada', por: 'Una bolsa abierta deja entrar más esporas y aire.' },
      { t: 'Humedad del lugar', tipo: 'vc', ctl: 'Mantener la misma humedad', por: 'La humedad también acelera el moho.' },
      { t: 'Tamaño de la rebanada', tipo: 'vc', ctl: 'Rebanadas del mismo tamaño', por: 'Una rebanada más grande tiene más superficie donde crecer.' },
    ],
    exp: {
      vi: 'Temperatura', uniVi: ' °C', niveles: [4, 10, 18, 25, 32],
      vd: 'Días hasta ver moho', uniVd: ' días', dec: 0,
      modelo: (x) => 3 + 14 * Math.exp(-0.075 * (x - 4)), ruido: 0.8, confusion: 4, min: 1,
    },
    conclusion: 'apoya',
    porque: {
      apoya: 'A mayor temperatura, el moho aparece antes: las barras bajan conforme sube la temperatura. Los datos apoyan la hipótesis.',
      rechaza: 'Revisa la gráfica: con más temperatura hay menos días sin moho. Eso es lo que predecía la hipótesis.',
      nc: 'El experimento sí estuvo bien hecho: variables controladas y varias repeticiones. Con estos datos sí se puede concluir.',
    },
    informe: 'Guardar el pan en el refrigerador, lejos del horno, retrasa el moho varios días. La cafetería puede desperdiciar mucho menos pan.',
  },
  {
    id: 'musica',
    titulo: 'Música para las plantas',
    icono: '🌱',
    quien: 'Sofía',
    escena: 'Un vivero vende bocinas para macetas y su anuncio dice: «Con música clásica, tus plantas crecen el doble». Sofía, del club de ecología, quiere saber si es cierto antes de que el club gaste en ellas.',
    obs: [
      { t: 'Las plantas de frijol del club miden entre 15 y 18 cm a las tres semanas.', ok: true, por: 'Es una medición: se hizo con una regla.' },
      { t: 'Las plantas del club reciben dos vasos de agua al día y están junto a la ventana.', ok: true, por: 'Es un hecho que se puede verificar.' },
      { t: 'En el vivero suena música todo el día y sus plantas se ven verdes.', ok: true, por: 'Es algo que se vio. Ojo: verlo no prueba que la música sea la causa.' },
      { t: 'La música clásica relaja a las plantas.', ok: false, por: 'Es una suposición: nadie puede ver ni medir que una planta «se relaje».' },
      { t: 'Las plantas son más felices con Mozart.', ok: false, por: 'Es una opinión: la felicidad de una planta no se puede medir.' },
      { t: 'Si el vivero lo dice, debe ser cierto.', ok: false, por: 'Es creer algo por quien lo dice, no por lo que se observa. Además, el vivero quiere vender.' },
    ],
    preg: [
      { t: '¿Influye el tiempo diario de música en la altura que alcanzan las plantas de frijol?', ok: true, por: 'Relaciona dos variables medibles: horas de música y altura.' },
      { t: '¿A las plantas les gusta la música?', por: '«Gustar» no se puede medir en una planta.' },
      { t: '¿Cuál es la mejor canción para las plantas?', por: 'Da por hecho que la música funciona, y «mejor» no está definido.' },
      { t: '¿Las bocinas del vivero son caras?', por: 'No tiene que ver con el crecimiento de las plantas.' },
    ],
    hip: [
      { t: 'Si las plantas escuchan más horas de música al día, entonces alcanzarán mayor altura a las tres semanas.', ok: true, por: 'Predice una relación medible. Los datos podrán apoyarla o rechazarla.' },
      { t: 'Las plantas crecen con música porque tienen sentimientos.', por: 'No se puede poner a prueba: los «sentimientos» de una planta no se miden.' },
      { t: 'Puede que la música sirva o puede que no.', por: 'No predice nada: cualquier resultado le daría la razón.' },
      { t: 'Las plantas necesitan agua para crecer.', por: 'Es cierto, pero no responde la pregunta sobre la música.' },
    ],
    vars: [
      { t: 'Horas de música al día', tipo: 'vi', por: 'Es lo que Sofía cambia a propósito.' },
      { t: 'Altura de la planta a las 3 semanas', tipo: 'vd', por: 'Es lo que se mide al final.' },
      { t: 'Cantidad de agua', tipo: 'vc', ctl: 'Dar la misma cantidad de agua', por: 'Más agua podría hacer crecer más a una planta, con o sin música.' },
      { t: 'Luz que recibe', tipo: 'vc', ctl: 'Poner todas con la misma luz', por: 'La luz influye mucho en el crecimiento.' },
      { t: 'Tipo de semilla', tipo: 'vc', ctl: 'Usar semillas del mismo paquete', por: 'Semillas distintas crecen distinto.' },
      { t: 'Tierra y maceta', tipo: 'vc', ctl: 'Usar la misma tierra y maceta', por: 'Una tierra más rica en nutrientes haría crecer más a la planta.' },
    ],
    exp: {
      vi: 'Música', uniVi: ' h', niveles: [0, 2, 4, 8, 12],
      vd: 'Altura', uniVd: ' cm', dec: 1,
      modelo: () => 17, ruido: 1.2, confusion: 5, min: 3,
    },
    conclusion: 'rechaza',
    porque: {
      rechaza: 'Con 0 horas y con 12 horas las plantas miden casi lo mismo: las diferencias son del tamaño de la variación entre repeticiones. Los datos rechazan la hipótesis. ¡Rechazar una hipótesis también es un buen resultado!',
      apoya: 'Revisa la gráfica: las barras quedan casi a la misma altura sin importar las horas de música. Si la música ayudara, las barras subirían.',
      nc: 'El experimento sí estuvo bien hecho: variables controladas y varias repeticiones. Con estos datos sí se puede concluir.',
    },
    informe: 'La música no cambió la altura de las plantas. El club no necesita comprar las bocinas; le conviene más cuidar el agua, la luz y la tierra.',
  },
];

const ETAPAS_LAB = ['Observación', 'Pregunta', 'Hipótesis', 'Variables', 'Experimento', 'Conclusión', 'Informe'];

const CONCLUSIONES = [
  { id: 'apoya', t: 'Los datos apoyan la hipótesis' },
  { id: 'rechaza', t: 'Los datos rechazan la hipótesis' },
  { id: 'nc', t: 'No se puede concluir: el experimento tuvo fallas' },
];

/* ---------------- 2 · Ordena la investigación ---------------- */
const ETAPAS = [
  { n: 'Observación', d: 'Notar un hecho o un problema con los sentidos o con instrumentos.' },
  { n: 'Planteamiento del problema', d: 'Convertir lo observado en una pregunta clara que se pueda investigar.' },
  { n: 'Hipótesis', d: 'Proponer una respuesta tentativa que se pueda poner a prueba.' },
  { n: 'Experimentación', d: 'Diseñar y hacer pruebas controladas para obtener datos.' },
  { n: 'Análisis de resultados', d: 'Organizar los datos en tablas o gráficas y buscar patrones.' },
  { n: 'Conclusión', d: 'Decidir si los datos apoyan o rechazan la hipótesis.' },
  { n: 'Comunicación', d: 'Dar a conocer el trabajo para que otros lo revisen y lo repitan.' },
];

// cada historia trae un hecho por etapa, en orden
const HISTORIAS = [
  {
    titulo: 'Las computadoras que se apagan',
    nota: 'Caso inventado',
    pasos: [
      'En el laboratorio de cómputo, varias computadoras se apagan solas por las tardes, pero nunca por las mañanas.',
      'El encargado se pregunta: ¿qué relación hay entre la temperatura del salón y los apagones?',
      'Propone que si la temperatura del procesador pasa de cierto límite, la computadora se apaga para protegerse.',
      'Durante dos semanas registra la temperatura del salón y de los procesadores: una semana con ventiladores y otra sin ellos.',
      'Hace una gráfica y ve que los apagones solo ocurrieron cuando los procesadores pasaron de 95 °C, todos en la semana sin ventiladores.',
      'Concluye que los datos apoyan su hipótesis: el calor provoca los apagones.',
      'Entrega un informe a la dirección con sus datos y recomienda instalar ventilación.',
    ],
  },
  {
    titulo: 'Fleming y el moho',
    nota: 'Historia real (1928), simplificada',
    pasos: [
      'En 1928, Alexander Fleming regresa de vacaciones y ve que en una de sus placas con bacterias creció moho, y que alrededor del moho no hay bacterias.',
      'Se pregunta: ¿el moho tiene algo que impide que las bacterias crezcan?',
      'Propone que el moho produce una sustancia que mata a las bacterias.',
      'Cultiva el moho en un caldo, lo filtra y pone ese líquido sobre distintos tipos de bacterias.',
      'Compara las placas: el líquido destruye a muchas bacterias, como los estafilococos, pero no a todas.',
      'Concluye que el moho Penicillium produce una sustancia antibacteriana, a la que llama penicilina.',
      'En 1929 publica sus resultados en una revista científica para que otros investigadores los conozcan.',
    ],
  },
  {
    titulo: 'Semmelweis y el lavado de manos',
    nota: 'Historia real (1847), simplificada',
    pasos: [
      'En un hospital de Viena, en la sala atendida por médicos mueren de fiebre muchas más madres que en la sala atendida por parteras.',
      'Ignaz Semmelweis se pregunta: ¿por qué hay tantas más muertes en la sala de los médicos?',
      'Propone que los médicos, que llegan de hacer autopsias, llevan en las manos «partículas» que causan la fiebre.',
      'Ordena que los médicos se laven las manos con una solución de cloro antes de atender a las pacientes.',
      'Compara los registros: en la sala de los médicos las muertes bajan de cerca del 10 % a alrededor del 2 %.',
      'Concluye que los datos apoyan su idea: lavarse las manos evita la fiebre.',
      'Años después publica un libro con sus datos. Muchos médicos no le creyeron al principio.',
    ],
  },
];

/* ---------------- 3 · Clasifica enunciados ---------------- */
const CATEGORIAS = [
  { id: 'obs', t: 'Observación' },
  { id: 'preg', t: 'Pregunta' },
  { id: 'hip', t: 'Hipótesis' },
  { id: 'concl', t: 'Conclusión' },
  { id: 'opin', t: 'Opinión' },
];

const ENUNCIADOS = [
  { t: 'En el estacionamiento hay 42 bicicletas los lunes y 18 los viernes.', c: 'obs', por: 'Es un conteo: describe lo que se ve, sin explicarlo.' },
  { t: 'La lámpara LED del salón consume 9 W, según el medidor.', c: 'obs', por: 'Es una medición hecha con un instrumento.' },
  { t: 'El agua de la llave tarda 6 minutos en hervir en la estufa de la cafetería.', c: 'obs', por: 'Es un dato medido con reloj, sin interpretación.' },
  { t: '¿Influye la cantidad de sal en el tiempo que tarda el agua en hervir?', c: 'preg', por: 'Plantea una relación entre dos variables que se puede investigar.' },
  { t: '¿Cómo influye la hora de la clase en la atención de los estudiantes?', c: 'preg', por: 'Pregunta por la relación entre dos variables medibles.' },
  { t: '¿Qué relación hay entre el número de dispositivos conectados y la velocidad del internet?', c: 'preg', por: 'Es una pregunta de investigación: relaciona dos cosas que se pueden medir.' },
  { t: 'Si se agrega más sal al agua, entonces tardará más en hervir.', c: 'hip', por: 'Es una respuesta tentativa que predice algo y se puede poner a prueba.' },
  { t: 'Si los estudiantes duermen menos de 6 horas, entonces cometerán más errores en una prueba de atención.', c: 'hip', por: 'Predice una relación con la forma «si…, entonces…» y se puede comprobar.' },
  { t: 'Si un puente de palitos tiene triángulos en su estructura, entonces soportará más peso que uno con cuadrados.', c: 'hip', por: 'Hace una predicción que un experimento puede apoyar o rechazar.' },
  { t: 'Con 30 g de sal el agua tardó lo mismo en hervir que sin sal; la hipótesis se rechaza.', c: 'concl', por: 'Usa los resultados para decidir sobre la hipótesis.' },
  { t: 'Los alumnos que desayunaron sacaron 8.4 de promedio y los que no, 7.1; los datos apoyan la hipótesis.', c: 'concl', por: 'Resume los datos y dice si apoyan la hipótesis.' },
  { t: 'Al probar 20 puentes, los de triángulos soportaron en promedio 2.3 kg más; la hipótesis se apoya.', c: 'concl', por: 'Parte de los resultados del experimento para responder la pregunta.' },
  { t: 'Programar en Python es mejor que programar en Java.', c: 'opin', por: '«Mejor» depende del gusto y del uso. Así escrito, no se puede medir ni comprobar.' },
  { t: 'Las clases en línea son aburridas.', c: 'opin', por: 'Es un juicio personal: no dice qué se observó ni se puede comprobar así.' },
  { t: 'Hervir el agua con sal le da mal sabor a la comida.', c: 'opin', por: 'Es un gusto personal, no un dato ni una predicción comprobable.' },
];
