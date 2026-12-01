export interface PreguntaModulo {
  numero: number;
  pregunta: string;
  respuesta: string[];
}

export interface BloqueTematico {
  id: string;
  numero: number;
  titulo: string;
  icono: "compass" | "plane" | "wrench" | "shield" | "book";
  preguntas: PreguntaModulo[];
}

export interface OpcionQuiz {
  id: "A" | "B" | "C" | "D";
  texto: string;
}

export interface PreguntaQuiz {
  id: number;
  enunciado: string;
  opciones: OpcionQuiz[];
  correctaId: "A" | "B" | "C" | "D";
  explicacion: string;
}

export const BLOQUES_AULA: BloqueTematico[] = [
  {
    id: "bloque-1",
    numero: 1,
    titulo: "BLOQUE 1 – CONOCIENDO LA HISTORIA",
    icono: "compass",
    preguntas: [
      {
        numero: 1,
        pregunta: "¿Qué fue la Fuerza Aérea Sur (FAS)?",
        respuesta: [
          "Fue una estructura de conducción y operaciones creada por la Fuerza Aérea Argentina el 5 de abril de 1982, mediante la Resolución O/01 del Comando Aéreo Estratégico. Su misión fue planificar, conducir y ejecutar las operaciones aéreas durante el Conflicto del Atlántico Sur.",
        ],
      },
      {
        numero: 2,
        pregunta: "¿Quién estuvo al frente de la Fuerza Aérea Sur?",
        respuesta: [
          "El Brigadier Ernesto Horacio Crespo fue designado comandante de la Fuerza Aérea Sur. Tuvo la responsabilidad de conducir las operaciones aéreas desde el continente.",
        ],
      },
      {
        numero: 3,
        pregunta: "¿Dónde estaba ubicado el puesto de comando de la FAS?",
        respuesta: [
          "En Comodoro Rivadavia, provincia del Chubut. Desde allí se coordinaban las operaciones aéreas y el despliegue de los medios de combate.",
        ],
      },
      {
        numero: 4,
        pregunta: "¿Cuáles fueron las seis Bases Aéreas Militares continentales utilizadas por la FAS?",
        respuesta: [
          "Comodoro Rivadavia, Trelew, Puerto Santa Cruz, San Julián, Río Gallegos y Río Grande. Desde estas bases se organizaron y sostuvieron distintas operaciones aéreas.",
        ],
      },
      {
        numero: 5,
        pregunta: "¿Por qué los aviones de combate operaban desde el continente y no desde las Islas Malvinas?",
        respuesta: [
          "La pista de Puerto Argentino tenía aproximadamente 1.250 metros de longitud y no contaba con toda la infraestructura necesaria para sostener las operaciones de los aviones de combate de alta performance de la Fuerza Aérea Argentina. Las bases continentales patagónicas ofrecían las pistas, el combustible, el armamento, los talleres y el apoyo técnico y logístico indispensables para preparar y lanzar las misiones.",
        ],
      },
    ],
  },
  {
    id: "bloque-2",
    numero: 2,
    titulo: "BLOQUE 2 – LOS AVIONES Y LAS MISIONES",
    icono: "plane",
    preguntas: [
      {
        numero: 6,
        pregunta: "¿Qué era el IAI M-5 Dagger?",
        respuesta: [
          "Era un avión de combate supersónico de origen israelí, derivado del Mirage 5 francés. Tenía configuración de ala delta y fue utilizado por la Fuerza Aérea Argentina en misiones de ataque contra objetivos navales británicos durante 1982.",
        ],
      },
      {
        numero: 7,
        pregunta: "¿Qué características tenía el Dagger para las misiones de combate?",
        respuesta: [
          "Era un avión rápido, diseñado para realizar ataques a baja altura y transportar armamento y tanques suplementarios de combustible. No disponía de sonda para reabastecimiento en vuelo, por lo que debía planificar cuidadosamente su autonomía.",
        ],
      },
      {
        numero: 8,
        pregunta: "¿Qué era una escuadrilla de combate?",
        respuesta: [
          "Era una formación de aeronaves que salían juntas a cumplir una misión, bajo la conducción de un piloto designado como jefe de escuadrilla.",
        ],
      },
      {
        numero: 9,
        pregunta: "¿Qué era una Orden Fragmentaria?",
        respuesta: [
          "Era una orden operacional que establecía los detalles de una misión aérea: objetivos, medios asignados, horarios, rutas y otras instrucciones necesarias para su ejecución. Su recepción y cumplimiento ponían en marcha una importante cadena de actividades en tierra.",
        ],
      },
      {
        numero: 10,
        pregunta: "¿Qué ocurrió el 1 de mayo de 1982?",
        respuesta: [
          "La Fuerza Aérea Argentina recibió su Bautismo de Fuego. Sus aeronaves realizaron operaciones de combate contra la flota británica en el Atlántico Sur. Fue una jornada histórica que marcó el comienzo de las acciones aéreas de combate de la FAA.",
        ],
      },
    ],
  },
  {
    id: "bloque-3",
    numero: 3,
    titulo: "BLOQUE 3 – EL PERSONAL DE TIERRA Y LA TRILOGÍA",
    icono: "wrench",
    preguntas: [
      {
        numero: 11,
        pregunta: "¿Qué significa la Trilogía Operativa: Avión – Piloto – Personal de Tierra?",
        respuesta: [
          "Representa los tres componentes inseparables de una misión aérea. El avión aporta el medio de combate, el piloto lo conduce y el personal de tierra realiza los trabajos técnicos, logísticos y operativos que permiten que la aeronave esté en condiciones de volar y cumplir su misión.",
        ],
      },
      {
        numero: 12,
        pregunta: "¿Qué hacían los mecánicos y especialistas técnicos durante las misiones?",
        respuesta: [
          "Preparaban, inspeccionaban y reparaban las aeronaves; revisaban sus sistemas, motores, combustible y equipos; y trabajaban para mantenerlas operativas. En San Julián lo hicieron en condiciones climáticas extremas, con temperaturas que llegaron aproximadamente a 19 grados bajo cero y fuertes vientos, muchas veces sin hangares y utilizando carpas y refugios de campaña.",
        ],
      },
      {
        numero: 13,
        pregunta: "¿Qué tareas realizaban los especialistas en armamento?",
        respuesta: [
          "Preparaban, verificaban y cargaban las bombas, los cañones y otros sistemas de armas. También debían revisar y asegurar el armamento de las aeronaves, cumpliendo procedimientos técnicos de máxima responsabilidad y riesgo.",
        ],
      },
      {
        numero: 14,
        pregunta: "¿Por qué el personal de tierra debía trabajar durante la noche y en condiciones climáticas tan difíciles?",
        respuesta: [
          "Porque las operaciones exigían mantener los aviones disponibles para cumplir las misiones asignadas. El tiempo entre el regreso de una aeronave y su siguiente salida podía ser limitado. Había que revisar, reparar, reabastecer y volver a preparar los aviones, independientemente del frío, el viento o el horario.",
        ],
      },
      {
        numero: 15,
        pregunta: "¿Qué importancia tenía el trabajo del personal de tierra para los pilotos?",
        respuesta: [
          "Era indispensable. Un piloto podía estar preparado para cumplir una misión, pero necesitaba una aeronave en condiciones técnicas y operativas, con combustible, armamento y sistemas funcionando correctamente. Sin ese trabajo previo, el vuelo de combate no podía realizarse.",
        ],
      },
    ],
  },
  {
    id: "bloque-4",
    numero: 4,
    titulo: "BLOQUE 4 – EL II ESCUADRÓN AEROMÓVIL LA MARINETE",
    icono: "shield",
    preguntas: [
      {
        numero: 16,
        pregunta: "¿Qué fue el II Escuadrón Aeromóvil «La Marinete»?",
        respuesta: [
          "Fue una unidad de combate de la Fuerza Aérea Argentina que operó aviones M-5 IAI Dagger durante el Conflicto del Atlántico Sur. Se desplegó en la Base Aérea Militar San Julián y posteriormente trasladó su personal y material a Río Gallegos durante los últimos días del conflicto. Estuvo integrado por pilotos y personal militar, civil técnico y soldados que hicieron posible su funcionamiento.",
        ],
      },
      {
        numero: 17,
        pregunta: "¿Por qué se llamaba «La Marinete»?",
        respuesta: [
          "«La Marinete» fue la denominación identificatoria del II Escuadrón Aeromóvil Dagger. Es el nombre con el que se recuerda a esta unidad y a quienes integraron su despliegue operativo durante 1982.",
        ],
      },
      {
        numero: 18,
        pregunta: "¿Qué importancia tuvo la Base Aérea Militar San Julián?",
        respuesta: [
          "Fue una de las principales bases continentales de despliegue de los escuadrones aeromóviles de combate. Desde allí operaron los Dagger, en condiciones climáticas muy adversas, con una importante actividad técnica y logística de apoyo a las misiones.",
        ],
      },
      {
        numero: 19,
        pregunta: "¿Cuántos aviones Dagger perdió el II Escuadrón Aeromóvil y qué ocurrió con sus pilotos?",
        respuesta: [
          "El escuadrón registró la pérdida de seis aeronaves en acciones de combate. Cinco pilotos lograron eyectarse y fueron recuperados. El Primer Teniente Carlos Castillo perdió la vida en cumplimiento de su misión. Su memoria permanece unida a la historia de «La Marinete».",
        ],
      },
      {
        numero: 20,
        pregunta: "¿Por qué el escuadrón se trasladó de San Julián a Río Gallegos?",
        respuesta: [
          "El 9 de junio de 1982, ante la amenaza de posibles incursiones de comandos británicos y la necesidad de preservar los medios desplegados, se realizó un importante redespliegue de personal y material hacia Río Gallegos.",
        ],
      },
    ],
  },
  {
    id: "bloque-5",
    numero: 5,
    titulo: "BLOQUE 5 – MEMORIA, DOCUMENTACIÓN Y APRENDIZAJE",
    icono: "book",
    preguntas: [
      {
        numero: 21,
        pregunta: "¿Cuánto duró el Conflicto del Atlántico Sur?",
        respuesta: [
          "Las hostilidades finalizaron el 14 de junio de 1982. El conflicto dejó una profunda huella en la historia argentina y en la memoria de quienes participaron en él.",
        ],
      },
      {
        numero: 22,
        pregunta: "¿Cuántos argentinos perdieron la vida durante el conflicto?",
        respuesta: [
          "Fueron 649 argentinos los que dieron su vida durante el Conflicto del Atlántico Sur. Su memoria constituye un compromiso permanente para las nuevas generaciones.",
        ],
      },
      {
        numero: 23,
        pregunta: "¿Por qué es importante conservar fotografías, diarios y documentos de aquella época?",
        respuesta: [
          "Porque permiten reconstruir los acontecimientos a partir de testimonios y registros históricos. Son fuentes que ayudan a conocer cómo se vivió, cómo se trabajó y cómo se desarrollaron las operaciones, preservando la memoria para las generaciones futuras.",
        ],
      },
      {
        numero: 24,
        pregunta: "¿Qué es el libro «Testimonio de una Trilogía»?",
        respuesta: [
          "Es una obra documental y testimonial del VGM FAA José Luis Martínez, integrante del II Escuadrón Aeromóvil M-5 IAI Dagger «La Marinete». Reúne vivencias, registros de época, fotografías, investigaciones y documentación sobre la actuación de la Fuerza Aérea Sur y, especialmente, del personal de tierra.",
        ],
      },
      {
        numero: 25,
        pregunta: "¿Cuál es el mensaje principal que nos deja la Trilogía Operativa?",
        respuesta: [
          "Que una misión aérea no es el resultado del esfuerzo de una sola persona. Es el trabajo conjunto de hombres y mujeres que cumplen distintas funciones para alcanzar un mismo objetivo.",
          "El piloto conduce la aeronave, pero detrás de cada vuelo existe un equipo que la prepara, mantiene y sostiene.",
          "SIN PERSONAL DE TIERRA, NO HAY AVIÓN.",
          "AVIÓN – PILOTO – PERSONAL DE TIERRA.",
          "UNA MISMA MISIÓN. UNA MISMA HISTORIA.",
        ],
      },
    ],
  },
];

export const BANCO_QUIZ: PreguntaQuiz[] = [
  {
    id: 1,
    enunciado: "¿En qué fecha se creó la Fuerza Aérea Sur?",
    opciones: [
      { id: "A", texto: "1 de mayo de 1982." },
      { id: "B", texto: "5 de abril de 1982." },
      { id: "C", texto: "14 de junio de 1982." },
      { id: "D", texto: "25 de abril de 1982." },
    ],
    correctaId: "B",
    explicacion:
      "La Fuerza Aérea Sur fue creada el 5 de abril de 1982 mediante la Resolución O/01 del Comando Aéreo Estratégico para planificar, conducir y ejecutar las operaciones aéreas durante el Conflicto del Atlántico Sur.",
  },
  {
    id: 2,
    enunciado: "¿Quién comandó la Fuerza Aérea Sur?",
    opciones: [
      { id: "A", texto: "Brigadier Ernesto Horacio Crespo." },
      { id: "B", texto: "Brigadier Basilio Lami Dozo." },
      { id: "C", texto: "General Leopoldo Galtieri." },
      { id: "D", texto: "Brigadier Carlos Cavandoli." },
    ],
    correctaId: "A",
    explicacion:
      "El Brigadier Ernesto Horacio Crespo fue designado comandante de la Fuerza Aérea Sur y tuvo la responsabilidad de conducir las operaciones aéreas desde el continente.",
  },
  {
    id: 3,
    enunciado: "¿Cuál era la función principal del personal de tierra?",
    opciones: [
      { id: "A", texto: "Solamente observar los vuelos." },
      { id: "B", texto: "Reemplazar a los pilotos." },
      { id: "C", texto: "Preparar, mantener y sostener operativamente las aeronaves." },
      { id: "D", texto: "Conducir los buques de la Armada." },
    ],
    correctaId: "C",
    explicacion:
      "El personal de tierra realizaba los trabajos técnicos, logísticos y operativos indispensables para preparar, mantener y sostener las aeronaves en condiciones de volar y cumplir cada misión.",
  },
  {
    id: 4,
    enunciado: "¿Qué avión utilizaba el II Escuadrón Aeromóvil «La Marinete»?",
    opciones: [
      { id: "A", texto: "A-4 Skyhawk." },
      { id: "B", texto: "IA-58 Pucará." },
      { id: "C", texto: "Canberra." },
      { id: "D", texto: "IAI M-5 Dagger." },
    ],
    correctaId: "D",
    explicacion:
      "El II Escuadrón Aeromóvil «La Marinete» operó aviones de combate supersónicos IAI M-5 Dagger durante el Conflicto del Atlántico Sur.",
  },
  {
    id: 5,
    enunciado: "¿Qué ocurrió el 1 de mayo de 1982?",
    opciones: [
      { id: "A", texto: "Finalizó el conflicto." },
      { id: "B", texto: "Se produjo el Bautismo de Fuego de la Fuerza Aérea Argentina." },
      { id: "C", texto: "Se creó la Fuerza Aérea Sur." },
      { id: "D", texto: "Se produjo el redespliegue a Río Gallegos." },
    ],
    correctaId: "B",
    explicacion:
      "El 1 de mayo de 1982 la Fuerza Aérea Argentina recibió su Bautismo de Fuego al realizar sus primeras operaciones de combate contra la flota británica en el Atlántico Sur.",
  },
  {
    id: 6,
    enunciado: "¿Dónde operó el II Escuadrón Aeromóvil «La Marinete»?",
    opciones: [
      { id: "A", texto: "Exclusivamente en Río Grande." },
      { id: "B", texto: "En Buenos Aires." },
      { id: "C", texto: "En San Julián y posteriormente en Río Gallegos." },
      { id: "D", texto: "En las Islas Malvinas." },
    ],
    correctaId: "C",
    explicacion:
      "Se desplegó en la Base Aérea Militar San Julián y el 9 de junio de 1982 trasladó su personal y material a Río Gallegos durante los últimos días del conflicto.",
  },
  {
    id: 7,
    enunciado: "¿Qué representa la Trilogía Operativa?",
    opciones: [
      { id: "A", texto: "Avión – Piloto – Personal de Tierra." },
      { id: "B", texto: "Ejército – Armada – Fuerza Aérea." },
      { id: "C", texto: "Combustible – Pista – Hangar." },
      { id: "D", texto: "Piloto – Radar – Buque." },
    ],
    correctaId: "A",
    explicacion:
      "La Trilogía Operativa representa los tres componentes inseparables de una misión aérea: el avión, el piloto y el personal de tierra.",
  },
  {
    id: 8,
    enunciado: "¿Cuántos argentinos perdieron la vida durante el conflicto?",
    opciones: [
      { id: "A", texto: "500." },
      { id: "B", texto: "649." },
      { id: "C", texto: "700." },
      { id: "D", texto: "416." },
    ],
    correctaId: "B",
    explicacion:
      "Fueron 649 argentinos los que dieron su vida durante el Conflicto del Atlántico Sur. Su memoria constituye un compromiso permanente para las nuevas generaciones.",
  },
  {
    id: 9,
    enunciado: "¿Por qué eran fundamentales los especialistas técnicos?",
    opciones: [
      { id: "A", texto: "Porque reemplazaban a los comandantes." },
      { id: "B", texto: "Porque administraban las comunicaciones civiles." },
      { id: "C", texto: "Porque preparaban y mantenían las aeronaves en condiciones de operación." },
      { id: "D", texto: "Porque dirigían las operaciones navales." },
    ],
    correctaId: "C",
    explicacion:
      "Preparaban, inspeccionaban y reparaban las aeronaves, sus motores, sistemas y armamento. Sin ese trabajo previo, ningún vuelo de combate podía realizarse.",
  },
  {
    id: 10,
    enunciado: "¿Cuál es el mensaje principal de Testimonio de una Trilogía?",
    opciones: [
      { id: "A", texto: "Que solamente el piloto hace posible una misión." },
      { id: "B", texto: "Que los aviones pueden operar sin mantenimiento." },
      { id: "C", texto: "Que la historia pertenece únicamente a quienes volaron." },
      { id: "D", texto: "Que el avión, el piloto y el personal de tierra son componentes inseparables de una misión aérea." },
    ],
    correctaId: "D",
    explicacion:
      "Una misión aérea es el resultado del trabajo conjunto: el piloto conduce la aeronave, pero detrás de cada vuelo existe un equipo que la prepara, mantiene y sostiene.",
  },
];

export function obtenerMensajeResultado(puntaje: number): string {
  if (puntaje <= 3) {
    return "Estás comenzando a descubrir nuestra historia. ¡Seguí aprendiendo!";
  }
  if (puntaje <= 6) {
    return "Buen trabajo. Ya conocés varios aspectos importantes de la historia";
  }
  if (puntaje <= 9) {
    return "¡Muy bien! Comprendés la importancia de la Fuerza Aérea Sur y sus protagonistas";
  }
  return "¡Excelente! Conocés la historia de la Trilogía Operativa";
}

export function mezclar<T>(items: readonly T[]): T[] {
  const copia = [...items];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copia[i]!;
    copia[i] = copia[j]!;
    copia[j] = temp;
  }
  return copia;
}

export function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}