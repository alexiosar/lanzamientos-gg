// RECOMENDADOS DEL MES
//
// La selección de lo que vale la pena de cada mes. La elige una persona, no un puntaje:
// el mes que arranca son lanzamientos futuros y ninguno tiene nota de Metacritic todavía,
// así que un ranking automático acá no puede existir. Ese es el punto de esta página —
// si se pudiera calcular, ya lo haría el ranking.
//
// Campos:
//   mes         "AAAA-MM". Lo que manda: /recomendados muestra este mes y nada más.
//   intro       el párrafo de arriba de la lista. Opcional pero conviene escribirlo, y va
//               NOMBRANDO JUEGOS. La primera versión explicaba en qué se diferencia esta
//               página del ranking del sitio, y eso es hablarle al lector de nosotros
//               cuando vino a leer de juegos: si hay que justificar la lista, la lista no
//               se sostiene sola. Sin este campo sale una línea genérica de respaldo.
//   juegos      lista ordenada por fecha de salida, con el id de datos/juegos.js y una línea
//               propia explicando por qué está. El texto es lo único que justifica la página:
//               sin él es una lista de doce carátulas que ya están en el calendario.
//   anteriores  los meses que ya pasaron, cada uno con la misma forma { mes, juegos }.
//               Cada uno se convierte en su propia página, /mejores-juegos-agosto-2026 y
//               así, y todas se enlazan entre sí con los botones de arriba.
//
// Antes los meses viejos se dejaban comentados acá, "así queda registro". Registro sin
// página es lo mismo que nada: la selección de agosto era trabajo hecho que no leía nadie,
// y en septiembre los puntajes ya están, o sea que la lista vieja dice MÁS que cuando se
// escribió. Desde el 08/09/2026 cada mes pasado tiene su URL.
//
// Al cambiar de mes: el mes que termina se mueve a `anteriores` y se arma la lista nueva.
// Va en la rutina mensual. Si `mes` no coincide con el mes en curso, /recomendados lo dice
// en vez de mentir.
//
//   proximo     opcional: la selección del mes que viene, ya elegida pero todavía no
//               publicada. Los generadores la ignoran. Al publicarla, el mes en curso pasa
//               a `anteriores`, `proximo` pasa a ser `mes`/`intro`/`juegos` y el campo se
//               borra. Se puede publicar unos días antes de que empiece el mes.
//               Comentarios dentro del objeto no: el lector de Python no los acepta.
//
// Ojo con no duplicar: un mes NO va en `mes` y en `anteriores` al mismo tiempo. Serían dos
// URLs con el mismo contenido, que es justo lo que le hace mal a la indexación.

const RECOMENDADOS = {
  mes: "2026-12",
  intro: "Rayman Legends Retold, Dragon Quest Monsters, Xenoblade Chronicles 3 en Switch 2 y el Thief remasterizado salen todos el 3, Monster Hunter Wilds llega a Switch 2 el 4 y el profesor Layton vuelve el 10. Diciembre trae casi cincuenta lanzamientos al calendario, y estos doce son los que vale la pena mirar.",
  juegos: [
    {
      id: "hela-of-mice-and-magic",
      texto: "Una aventura cooperativa en mundo abierto con un ratón de protagonista, en paisajes inspirados en el norte de Suecia: pociones, puzles y ayuda a quien se cruza. Es del estudio que viene de Unravel, debutó con 76 en Metacritic y entra a Game Pass el día que sale."
    },
    {
      id: "rayman-legends-retold",
      texto: "El remake de Rayman Legends, con gráficos nuevos, un reino que no estaba y niveles musicales nuevos, para jugar de a cuatro en la misma consola. Trae de regalo Rayman Origins: Enhanced Edition: son dos plataformas por el precio de uno."
    },
    {
      id: "xenoblade-chronicles-3-switch-2",
      texto: "La edición de Switch 2 del tercer Xenoblade sube a 4K y hasta 60 cuadros, y no es sólo una mejora técnica: suma un héroe con su propia misión, escenas que ahora tienen voces y un modo roguelike. Quien tiene la de Switch puede comprar sólo el pack de mejora."
    },
    {
      id: "dragon-quest-monsters-the-withered-world",
      texto: "La rama de monstruos de Dragon Quest: se reclutan criaturas de toda la saga, se las entrena y se combinan de a dos para sacar otras más fuertes, a veces nunca vistas. Sale el mismo día en Switch 2, Switch, PS5 y Xbox."
    },
    {
      id: "thief-the-dark-project-remastered",
      texto: "Nightdive, especialistas en devolverles la vida a clásicos de PC, remasteriza el Thief de 1998, el juego que hizo de la luz y el sonido la base del sigilo. Incluye las misiones de Thief Gold."
    },
    {
      id: "aeterna-lucis",
      texto: "La secuela de Aeterna Noctis, del estudio español Aeternum: un metroidvania de combate rápido con un mapa enorme e interconectado, esta vez con la Reina de la Luz de protagonista."
    },
    {
      id: "monster-hunter-wilds-switch-2",
      texto: "El Monster Hunter de 2025 llega a Switch 2, con el mundo que cambia solo —tormentas y estaciones que alteran el terreno y a los monstruos— y cooperativo de hasta cuatro. La demo del prólogo ya está en la eShop."
    },
    {
      id: "coral-island-switch-2",
      texto: "Uno de los simuladores de granja mejor puntuados, con 82 en Metacritic: una isla tropical, más de setenta vecinos, arrecifes para limpiar y buceo. Llega a Switch 2 junto con la actualización en la que los hijos crecen."
    },
    {
      id: "guns-of-eschaton",
      texto: "Un shooter con estructura de soulslike en un western con terror ocultista, con dirección de arte de Viktor Antonov, el de Half-Life 2 y Dishonored. El protagonista es frágil y cada bala cuenta."
    },
    {
      id: "professor-layton-nuevo-mundo-a-vapor",
      texto: "El regreso del profesor Layton después de más de diez años, con puzles, misterio y un mundo movido a vapor. Es la primera vez que la saga sale en una consola de PlayStation."
    },
    {
      id: "attack-on-titan-3",
      texto: "Cuenta la historia de Attack on Titan de principio a fin, con escenas rehechas, partes nuevas de la trama y, por primera vez, peleas contra los Nueve Titanes. El equipo de maniobras tridimensionales da más libertad en el aire."
    },
    {
      id: "stardust-wish-of-witch",
      texto: "Un RPG táctico en pixel art con un sistema de cartas y contraataques encadenados, para quien extraña los clásicos del género. Iba a salir en 2027 y se adelantó a diciembre."
    }
  ],
  anteriores: [
    {
    mes: "2026-11",
    intro: "GTA VI el 19, el remake de Ocarina of Time para Switch 2 el 5 y lo nuevo de los herederos de Disco Elysium el 3. Noviembre trae unos cincuenta lanzamientos al calendario, con varios grandes que llegan por primera vez a Switch 2, y estos doce son los que vale la pena mirar.",
    juegos: [
      {
        id: "zero-parades-for-dead-spies",
        texto: "El RPG de espionaje de ZA/UM, el estudio que hizo Disco Elysium: todo se resuelve con diálogos y tiradas de habilidad, por engaño, violencia o deducción. En PS5 y Xbox llega como Director's Cut, con unas 40.000 palabras de historia nueva y voces completas."
      },
      {
        id: "godzilla-destroy-all-monsters-melee-remastered",
        texto: "El juego de peleas de monstruos gigantes de GameCube, remasterizado por el mismo estudio que lo hizo en 2002. Se revolean rascacielos, se pelea de día y de noche en ciudades reales y, por primera vez, se puede jugar online."
      },
      {
        id: "the-legend-of-zelda-ocarina-of-time-switch-2",
        texto: "No es un port: es el remake del Zelda de Nintendo 64 para Switch 2, con gráficos y música nuevos, cinemáticas dobladas al español y diálogos que antes no estaban. Si nunca lo jugaste, es la mejor forma de entender por qué todas las aventuras en 3D le deben algo."
      },
      {
        id: "stellar-blade-switch-2",
        texto: "El juego de acción de SHIFT UP llega a Switch 2 en la edición Complete, con todo lo que se le sumó desde 2024. Lo que más se elogió en PS5 fue el combate de parry y contraataque, y en la eShop ya hay demo para probar cómo corre."
      },
      {
        id: "escape-academy-2-back-2-school",
        texto: "Las salas de escape del primero, ahora dentro de una academia que se recorre libremente, con una campaña nueva del mismo equipo de puzles. Como las salas no son reales, pueden tener techos con pinchos y caídas de treinta metros."
      },
      {
        id: "football-manager-27",
        texto: "La entrega anual del simulador de gestión de fútbol, esta vez con la interfaz rediseñada para hacer menos clics y más ambientación en los días de partido. Para quien juega un FM por año, es la cita de siempre."
      },
      {
        id: "warhammer-survivors",
        texto: "Un survivors-like al estilo de Vampire Survivors, hecho entre Auroch Digital, el estudio de Boltgun, y poncle, los creadores de Vampire Survivors. Se juega con personajes de Warhammer 40,000 y Age of Sigmar contra oleadas interminables."
      },
      {
        id: "tanuki-pons-summer",
        texto: "El más tranquilo de la lista: Pon, un tanuki algo vago que trabaja en el correo, tiene un mes para arreglar el santuario antes del festival. Sale el mismo día en todas las consolas."
      },
      {
        id: "metaphor-refantazio",
        texto: "El RPG de fantasía del equipo de Persona llega a Switch 2: un torneo por el trono después del asesinato del rey, combates que mezclan turnos y tiempo real, y días repartidos entre mazmorras y vínculos. Hay una demo del prólogo en la eShop."
      },
      {
        id: "pikmin-4-switch-2",
        texto: "La edición de Switch 2 del cuarto Pikmin suma órdenes por voz para Oatchi, el perro del grupo, y la Academia Dandori, un modo aparte para practicar la organización de tareas que es el corazón de la saga."
      },
      {
        id: "spirit-crossing",
        texto: "Un simulador de vida multijugador de los creadores de Cozy Grove, por encima de las nubes: se planea, se ayuda a espíritus perdidos y se arma comunidad con otros jugadores. Entre las consolas, sólo sale en Switch y Switch 2."
      },
      {
        id: "grand-theft-auto-vi",
        texto: "No necesita presentación: Rockstar vuelve a Vice City, en el estado de Leonida, con Lucia como protagonista. Después de dos retrasos, el 19 de noviembre es la fecha definitiva, en PS5 y Xbox Series."
      }
    ]
    },
    {
    mes: "2026-10",
    intro: "Gears of War: E-Day el 6, un Castlevania nuevo con los de Dead Cells el 15, Call of Duty el 23 y Phantom Blade Zero cerrando el mes. Octubre trae más de noventa lanzamientos al calendario, y estos once son los que valen el tiempo.",
    juegos: [
      {
        id: "ace-combat-8-wings-of-theve",
        texto: "La primera entrega nueva de la saga desde Ace Combat 7, de 2019. Combates aéreos con armamento pesado y una campaña armada alrededor del escuadrón: misiones de alto riesgo, decisiones difíciles y relaciones con los compañeros de vuelo."
      },
      {
        id: "gears-of-war-e-day",
        texto: "Gears vuelve al principio de todo: el Día de la Emergencia, cuando empieza la guerra contra la Horda. The Coalition ya lo tiene terminado y entra en Game Pass el mismo día, así que si tenés el servicio lo jugás sin pagar aparte."
      },
      {
        id: "star-wars-galactic-racer",
        texto: "Carreras de Star Wars con historia propia, después de la caída del Imperio: la Liga Galáctica es un circuito clandestino del Borde Exterior que financian los sindicatos criminales, y ahí se hacen los campeones."
      },
      {
        id: "kingdom-hearts-collection",
        texto: "Los tres juegos principales de Kingdom Hearts con todo lo que se les fue sumando, juntos y en consolas actuales. Para quien nunca la jugó es la forma más directa de entrar a una saga que, de tantas entregas, se volvió difícil de seguir."
      },
      {
        id: "planet-zoo-2",
        texto: "El simulador de zoológicos de Frontier vuelve con una idea nueva: además de armar el parque, los animales se pueden liberar en reservas naturales abiertas. Es de los que se juegan sin apuro y durante meses."
      },
      {
        id: "castlevania-belmonts-curse",
        texto: "Un Castlevania nuevo en 2D hecho con Evil Empire y Motion Twin, los de Dead Cells, que es casi la mejor garantía posible para este tipo de juego. Lo protagoniza Rose Belmont, 23 años después de Dracula's Curse, y hay demo desde el 1 de octubre para probarlo antes."
      },
      {
        id: "final-fantasy-resonance",
        texto: "Un Final Fantasy nuevo en pixel art que parte de los clásicos y los lleva más lejos, en todas las consolas, incluida la primera Switch. Para quien extraña los Final Fantasy de antes, es la apuesta del mes."
      },
      {
        id: "nintendo-switch-sports-resort",
        texto: "La secuela de Switch Sports, exclusiva de Switch 2, con deportes nuevos y controles de movimiento renovados. Es el juego del mes para jugar con gente en el living, a cualquier edad."
      },
      {
        id: "call-of-duty-modern-warfare-4",
        texto: "El lanzamiento más grande del mes. La campaña pasa en la península de Corea, con el capitán Price actuando por fuera de los canales oficiales, y vuelve el modo DMZ. Quien lo reservó puede jugarlo desde el 16, una semana antes."
      },
      {
        id: "phantom-blade-zero",
        texto: "Acción de artes marciales muy rápida, con la narrativa de las historias wuxia de fondo: Soul tiene 66 días de vida y los usa para desenredar una conspiración. Sony le dedicó un State of Play entero en agosto, y es exclusivo de PS5."
      },
      {
        id: "the-wolf-among-us-remastered",
        texto: "El policial de Telltale de 2013, con Bigby Wolf investigando en Fabletown, donde los personajes del folclore son reales y cada decisión pesa. Vuelve con el apartado técnico al día y en todas las consolas."
      }
    ]
    },
    {
      mes: "2026-09",
      intro: "Marvel's Wolverine el 15, la primera Fire Emblem pensada para Switch 2 el 17, y Control y Silent Hill el mismo día a fin de mes. Septiembre trae 112 lanzamientos al calendario, y estos doce son los que valen el tiempo.",
      juegos: [
        {
          id: "moonlighter-2-the-endless-vault",
          texto: "El primero se ganó su público con una idea que nadie más estaba haciendo: de día atendés tu tienda y ponés los precios, de noche bajás a la mazmorra a buscar qué vender. La secuela mantiene el doble turno y agranda todo lo demás."
        },
        {
          id: "the-blood-of-dawnwalker",
          texto: "El debut de Rebel Wolves, el estudio que armaron varios de los que hicieron The Witcher 3. Sos Coen, humano de día y vampiro de noche, en la Europa del siglo XIV: el reloj no es decorativo, cambia lo que podés hacer."
        },
        {
          id: "orbitals",
          texto: "Nintendo lo anunció con dos palabras —«We are one!»— y nada más. Salió el 3 de septiembre con 82 y ahora se entiende la frase: es un cooperativo para DOS, sin modo individual, con un diseño de niveles que las reseñas comparan con It Takes Two. Si tenés con quién jugarlo, es la apuesta buena del mes; si no, no es para vos."
        },
        {
          id: "marsupilami-2-salsa-palombia",
          texto: "Plataformas clásico y sin vueltas, de los que ya casi no se hacen para consola. El primero sorprendió por lo prolijo, y este mes es de los pocos que se puede jugar con chicos al lado."
        },
        {
          id: "onimusha-way-of-the-sword",
          texto: "Capcom vuelve a Onimusha veinte años después. Un samurái con el guantelete Oni en el Kioto de los Genma, con la misma receta de combate cuerpo a cuerpo pesado que hizo grande a la saga en PS2."
        },
        {
          id: "marvels-wolverine",
          texto: "Lo nuevo de Insomniac después de los dos Spider-Man, y el tono es el opuesto: crudo, adulto y con las garras a la vista. Es el exclusivo grande de PS5 del año y llega sin haber mostrado casi nada."
        },
        {
          id: "fire-emblem-fortunes-weave",
          texto: "La primera Fire Emblem pensada para Switch 2. Estrategia por turnos en cuadrícula, unidades que si mueren no vuelven, y los vínculos entre personajes pesando tanto como las estadísticas."
        },
        {
          id: "graveyard-keeper-2",
          texto: "La secuela del simulador de cementerios más incómodo que existe. El primero se reía de Stardew Valley haciéndote administrar un negocio con los muertos del pueblo; este suma automatización y zombis a las órdenes."
        },
        {
          id: "control-resonant",
          texto: "Remedy vuelve a la Casa Inmemorial, esta vez con Dylan Faden y un Manhattan deformado. Del mismo estudio que Alan Wake 2, que es probablemente lo mejor que hicieron."
        },
        {
          id: "silent-hill-townfall",
          texto: "El otro Silent Hill, el que no es remake. Lo hace Screen Burn, no Bloober, y se aleja del molde: menos pueblo con niebla y más una isla, un tipo que vuelve a arreglar algo y un descenso que se pone incómodo rápido."
        },
        {
          id: "garfield-escape-from-monday",
          texto: "Un plataformas 3D de Garfield en el que hay que despertarlo de una pesadilla de verduras. Está en la lista sin ironía: el mes tiene doce juegos de vampiros, samuráis y demonios, y este es el único que se ríe."
        },
        {
          id: "the-witcher-3-wild-hunt-remastered",
          texto: "Uno de los mejores RPG de mundo abierto que se hicieron, remasterizado y entero —con Hearts of Stone y Blood and Wine— y por primera vez portátil de verdad en Switch 2. Si nunca lo jugaste, es la mejor forma de empezar."
        }
      ]
    },
    {
      mes: "2026-08",
      intro: "Metal Gear Solid 4 salió de la PS3 después de dieciocho años, Arc System Works hizo un 4 contra 4 de Marvel y Game Freak se animó a un RPG de acción sin Pokémon adentro. Ocho juegos de agosto, con el puntaje de la crítica y un gameplay en español de cada uno.",
      juegos: [
        {
          id: "beast-of-reincarnation",
          texto: "El primer RPG de acción grande de Game Freak fuera de Pokémon, y el más discutido del mes: cerró en 71 con reseñas que van de un extremo al otro. En lo que coinciden todas es en dos cosas, el combate y la relación entre Emma y su perro Kuu. Lo que le reprochan es el mundo alrededor, que varias describen como vacío. Está en la lista por lo que intenta, no por lo que le salió parejo."
        },
        {
          id: "marvel-tokon-fighting-souls",
          texto: "Arc System Works, los de Guilty Gear, haciendo un 4 contra 4 de Marvel, y resolvieron lo difícil: se entiende sin haber jugado un juego de peleas en la vida y abajo sigue teniendo la profundidad de siempre. El modo entrenamiento enseña de verdad, que en el género es raro. Lo flojo está afuera del ring, en los modos para un jugador."
        },
        {
          id: "the-sinking-city-2",
          texto: "Frogwares cambió de género a mitad de camino: la primera era un detective suelto en la ciudad y esta es survival horror del molde de los Resident Evil modernos, con mejor combate y mejores puzzles. Se pierde la investigación a mano, que era lo que la hacía distinta. Está hecha en Ucrania durante la guerra, y varias reseñas le perdonan la falta de pulido por eso."
        },
        {
          id: "mortal-shell-2",
          texto: "La secuela del soulslike de Cold Symmetry, el estudio chico que en 2020 se metió a competirle a From Software y salió bien parado. Vuelve la idea que lo hacía distinto: no tenés un personaje, poseés cuerpos ajenos y cada uno pelea diferente. Salió sin reseñas suficientes para tener nota de Metacritic, así que de este todavía no hay veredicto de la prensa."
        },
        {
          id: "resonance-a-plague-tale-legacy",
          texto: "La precuela de A Plague Tale, con Sophia como protagonista, y el otro juego discutido del mes: hay reseñas de 95 y de 60 hablando de lo mismo. El desacuerdo es por el cambio de género —menos sigilo y menos ratas, más acción tipo Uncharted—, no por la factura. En lo visual y en la música nadie discute, y Sophia gusta por unanimidad."
        },
        {
          id: "star-wars-zero-company",
          texto: "Tácticas por turnos al estilo XCOM en el final de las Guerras Clon, y aguanta la comparación: es un juego del género hecho en serio, no una licencia pegada encima. La sorpresa fue la historia, que varias reseñas ponen a la altura de Andor y Rogue One, con un escuadrón donde nadie usa la Fuerza. Lo que le marcan es que arranca lento y que tiene algún problema técnico."
        },
        {
          id: "metal-gear-solid-master-collection-vol-2",
          texto: "Metal Gear Solid 4 sale de la PS3 después de dieciocho años, y eso solo ya justifica el paquete. Vienen también Peace Walker y Ghost Babel, y las conversiones se elogiaron sin peros. Las quejas no son de los juegos sino de la caja: trae menos que el Vol. 1 y hay que saltar entre aplicaciones sueltas porque no tiene un menú común."
        },
        {
          id: "captain-tsubasa-2-world-fighters",
          texto: "El acuerdo de las reseñas es que no hay que medirlo como un juego de fútbol: es uno de peleas con once por lado, y con esa vara funciona. El modo historia cubre entero el Mundial Juvenil y hay 110 personajes. Si creciste con Supercampeones, el espectáculo de la serie está bien capturado; si no, el ritmo cortado te va a molestar."
        }
      ]
    }
  ]
};

if (typeof module !== "undefined" && module.exports) module.exports = RECOMENDADOS;
