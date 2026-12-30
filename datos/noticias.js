// NOTICIAS PROPIAS DEL SITIO
//
// Acá van las noticias que NO cuelgan de un lanzamiento concreto: los juegos
// mensuales de PS Plus y Game Pass, retrasos, anuncios de un Direct o un State
// of Play, cierres de estudios.
//
// Las noticias de UN juego no van acá: van en su entrada de datos/juegos.js,
// en el campo `noticias`. La página /noticias mezcla las dos fuentes y las
// ordena por fecha, así que no hay que duplicar nada.
//
// Campos:
//   id         identificador único, en minúsculas y con guiones (va en la URL)
//   fecha      "AAAA-MM-DD" — la del anuncio, no la del día que se carga
//   categoria  SUSCRIPCIONES | RETRASOS | ANUNCIOS | EVENTOS | RUMORES
//   titulo     en mayúsculas, como el resto del sitio
//   texto      uno o dos párrafos, en español rioplatense
//   fuente     URL de donde salió el dato: siempre la oficial si existe
//   juegos     ids de datos/juegos.js que menciona (opcional); se enlazan solos
//   pagina     ruta de una página propia que junta el tema entero (opcional), por ejemplo
//              "/ps-plus-octubre-2026". La tarjeta la enlaza primero, con el título de esa
//              página. Va siempre en las de PS Plus y Game Pass desde octubre de 2026: el que
//              lee el anuncio quiere la lista completa, y es el enlace interno que hace que
//              Google llegue a esas páginas. Si la página no existe, avisa y no dibuja nada.
//   imagen     URL de una imagen para la tarjeta (opcional). Sólo hace falta cuando la
//              noticia NO cita ningún juego del calendario: si cita alguno, se usa su
//              carátula sola. Qué poner, en este orden:
//                1. La carátula del juego del que trata, aunque no esté en el calendario.
//                   Se saca de Steam igual que las demás, así que es estable y encaja con
//                   el resto del sitio. Para "Netflix cierra el estudio de Oxenfree" va la
//                   de Oxenfree; para el catálogo de PS Plus, la de su juego más fuerte.
//                2. Si es un evento con video (un Direct, un State of Play), la miniatura
//                   de YouTube: https://i.ytimg.com/vi/<id>/hqdefault.jpg
//                   OJO: el recuadro de la tarjeta es 2:3 vertical desde el 28/08/2026, y
//                   una miniatura de YouTube es 16:9. Se recorta a la franja del medio y
//                   suele quedar ilegible. Antes de usarla, mirar cómo queda; si no se
//                   entiende, es mejor dejar la noticia sin imagen.
//                3. Si no hay nada de lo anterior, se deja sin imagen. Mejor una tarjeta
//                   sin foto que una foto que no dice nada.
//
// Las de arriba son las más nuevas, pero el orden real lo pone la fecha.
//
// REGLA DE LOS RUMORES (decidida el 18/08/2026)
//
// Un rumor puede ser noticia, pero NUNCA un dato. Jamás modifica `fecha`,
// `plataformas` ni ningún campo de datos/juegos.js: vive solo dentro de la noticia.
//
// El sitio se sostiene en ser exacto — por eso se sacó Creepshow (salía solo en PC),
// se sacó Man of Honor (era DLC) y The Relic se partió en tres entradas. Si un rumor
// se filtrara a una fecha del calendario y saliera mal, pasaríamos a ser el sitio que
// tiene las fechas mal, que es lo único que un calendario no puede permitirse.
//
// Cómo se escribe uno: categoría RUMORES, nombrando siempre quién lo reportó, en
// condicional ("según X, el juego llegaría…") y nunca en presente afirmativo. En la
// página se distingue solo: la etiqueta va con borde punteado.

const NOTICIAS = [
  {
    id: "ps-plus-enero-2027",
    fecha: "2026-12-30",
    categoria: "SUSCRIPCIONES",
    titulo: "PS PLUS DE ENERO: GHOST OF YŌTEI LEGENDS, KENA, PARTY ANIMALS Y TAILS OF IRON 2",
    texto: "Sony anunció los juegos mensuales de enero, que esta vez son cuatro: Ghost of Yōtei Legends y Party Animals, en PS5, y Kena: Bridge of Spirits y Tails of Iron 2: Whiskers of Winter, en PS5 y PS4. Se reclaman del martes 5 de enero al lunes 1 de febrero con cualquier plan. Legends es el multijugador cooperativo de Ghost of Yōtei y no incluye la campaña.\n\nLos de diciembre —Tony Hawk's Pro Skater 3+4, Dragon Ball Xenoverse 2 y Amnesia: The Bunker— se pueden agregar hasta el lunes 4.",
    fuente: "https://blog.latam.playstation.com/2026/12/30/juegos-mensuales-de-playstation-plus-para-enero-ghost-of-yotei-legends-kena-bridge-of-spirits-party-animals-tails-of-iron-2/",
    imagen: "https://cdn2.steamgriddb.com/grid/4b72d38f9245a973e84a625798521a67.png",
    pagina: "/ps-plus-enero-2027"
  },
  {
    id: "ea-play-game-pass-salidas-2027",
    fecha: "2026-12-28",
    categoria: "SUSCRIPCIONES",
    titulo: "MADDEN NFL 25, COLLEGE FOOTBALL 25 Y SEA OF SOLITUDE SE VAN DE EA PLAY Y DE GAME PASS ULTIMATE",
    texto: "Electronic Arts puso fecha a las primeras salidas de 2027 de EA Play. EA Sports College Football 25 se va el 14 de enero, en PS5 y Xbox Series; Sea of Solitude, el 15 de febrero, en PS4, Xbox One y PC; y Madden NFL 25, el 16 de marzo, en todas las plataformas.\n\nComo EA Play viene incluido en Game Pass Ultimate, ese mismo día dejan de estar también ahí.",
    fuente: "https://www.ea.com/ea-play/terms/service-games-updates",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1225590/library_600x900_2x.jpg"
  },
  {
    id: "inazuma-eleven-re-retrasado",
    fecha: "2026-12-23",
    categoria: "RETRASOS",
    titulo: "INAZUMA ELEVEN RE NO SALE EN 2026 Y QUEDA SIN FECHA",
    texto: "LEVEL-5 retrasó Inazuma Eleven RE, el remake del primer Inazuma Eleven, el juego de fútbol y rol que salió en Nintendo DS en 2008. Iba a llegar en 2026 a PS5, Switch 2, Switch y PC, y ahora no tiene ni año. El estudio dice que está revisando el diseño y las funciones para que quede mejor, y que va a avisar cuando haya una fecha nueva.\n\nEl mismo día pasó a 2027 la presentación de Holy Horror Mansion, otro de sus proyectos, que también estaba prevista para este año.",
    fuente: "https://www.gematsu.com/2026/12/inazuma-eleven-re-delayed-to-unannounced-date",
    imagen: "https://images.igdb.com/igdb/image/upload/t_cover_big_2x/co8upm.jpg"
  },
  {
    id: "silksong-steelslayer-2027",
    fecha: "2026-12-22",
    categoria: "ANUNCIOS",
    titulo: "HOLLOW KNIGHT: SILKSONG VA A TENER OTRA EXPANSIÓN GRATIS EN 2027",
    texto: "Team Cherry anunció Steelslayer, la segunda expansión de Silksong, once días después de que saliera Sea of Sorrow. Llega en 2027, todavía sin día, y también es gratis para todos los que tengan el juego. Un escuadrón de asesinos liderado por Sharpe baja a Pharloom a buscar a Hornet, con jefes nuevos, más herramientas y música de Christopher Larkin.\n\nSea of Sorrow, además, recibió un segundo parche en PC, que llega a consolas a principios de 2027.",
    fuente: "https://www.gematsu.com/2026/12/hollow-knight-silksong-free-expansion-steelslayer-announced",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030300/library_600x900_2x.jpg"
  },
  {
    id: "stalker-2-mods-ps5",
    fecha: "2026-12-21",
    categoria: "ANUNCIOS",
    titulo: "S.T.A.L.K.E.R. 2 YA TIENE MODS EN PS5",
    texto: "GSC Game World abrió los mods de S.T.A.L.K.E.R. 2: Heart of Chornobyl en PS5. Se buscan y se instalan desde el menú del propio juego, con un solo botón, y ya están los más populares.\n\nHay de todo tipo: balística más dura para que cada tiroteo cueste, catorce climas distintos, mutantes peores cuando cae la noche, misiones secundarias para elegir y cambios chicos, como poder cargar más peso. El estudio dice que van a seguir sumando.",
    fuente: "https://blog.playstation.com/2026/12/21/s-t-a-l-k-e-r-2-mods-arrive-on-ps5-ready-to-install-today/",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1643320/library_600x900_2x.jpg"
  },
  {
    id: "ps-blog-juego-del-ano-2026",
    fecha: "2026-12-18",
    categoria: "EVENTOS",
    titulo: "GTA VI ARRASA EN LOS PREMIOS DEL PLAYSTATION BLOG",
    texto: "Los lectores del PlayStation Blog votaron lo mejor de 2026 y Grand Theft Auto VI ganó nueve de las diecinueve categorías, entre ellas mejor juego de PS5, historia, dirección de arte, banda sonora y personaje nuevo, por Lucia Caminos. Rockstar, además, quedó como estudio del año. En juego de PS5 lo siguieron Resident Evil Requiem, Control Resonant y Ace Combat 8. Call of Duty: Modern Warfare 4 ganó en multijugador, Hades II en independiente y The Witcher 3: Wild Hunt — Remastered en relanzamiento. Lo más esperado de 2027 en adelante es The Witcher 4, seguido por God of War Laufey, Resident Evil Veronica y Final Fantasy VII Revelation.",
    fuente: "https://blog.playstation.com/2026/12/18/ps-blog-game-of-the-year-2026-the-winners/",
    juegos: ["grand-theft-auto-vi", "control-resonant", "ace-combat-8-wings-of-theve", "call-of-duty-modern-warfare-4", "god-of-war-laufey", "resident-evil-veronica", "final-fantasy-vii-revelation"]
  },
  {
    id: "the-game-awards-2026-ganadores",
    fecha: "2026-12-10",
    categoria: "EVENTOS",
    titulo: "THE GAME AWARDS 2026: GTA VI ES EL JUEGO DEL AÑO, Y TODO LO QUE SE ANUNCIÓ",
    texto: "Grand Theft Auto VI ganó ocho de sus nueve nominaciones, incluidas Juego del Año, mejor dirección y mejor actuación, para Manni L. Perez como Lucía. La única que se le escapó fue dirección de arte, que se llevó The Legend of Zelda: Ocarina of Time. También ganaron Phantom Blade Zero (acción), The Blood of Dawnwalker (RPG), Marvel Tōkon (peleas), Star Wars: Galactic Racer (carreras), Orbitals (debut indie) y Big Walk, con dos premios.\n\nEntre los anuncios, The Duskbloods, lo nuevo de FromSoftware para Switch 2, sale el 18 de marzo, Clutch el 8 de marzo, Injustice 3 el 27 de abril, Back 4 Blood 2 el 27 de mayo y Armored Core Prisoner's Vigil y Judas en 2027. The Simpsons: Hit & Run vuelve en el verano boreal, y Spyro: A Realm Beyond y Lords of the Fallen II ya tienen día: 2 y 29 de abril.",
    fuente: "https://blog.playstation.com/2026/12/10/the-game-awards-2026-highlights-27-games-coming-to-playstation/",
    juegos: ["grand-theft-auto-vi", "the-duskbloods", "clutch", "injustice-3", "back-4-blood-2", "armored-core-prisoners-vigil", "judas", "the-simpsons-hit-and-run", "spyro-a-realm-beyond", "lords-of-the-fallen-ii", "the-legend-of-zelda-ocarina-of-time-switch-2", "phantom-blade-zero", "the-blood-of-dawnwalker", "marvel-tokon-fighting-souls", "star-wars-galactic-racer", "orbitals", "big-walk"]
  },
  {
    id: "ps-plus-catalogo-diciembre-2026",
    fecha: "2026-12-09",
    categoria: "SUSCRIPCIONES",
    titulo: "EL CATÁLOGO DE PS PLUS DE DICIEMBRE TRAE ASTRO BOT, MASS EFFECT LEGENDARY EDITION Y DYNASTY WARRIORS: ORIGINS",
    texto: "Sony anunció la tanda de diciembre para los planes Extra y Deluxe, que se juega desde el martes 15. Entran Astro Bot, el Juego del Año de 2024, la trilogía remasterizada de Mass Effect y Dynasty Warriors: Origins. The Alters ya está desde el 9, y el 22 se suman LEGO Party!, Marvel Cosmic Invasion y Tales of the Shire.\n\nDeluxe agrega dos más: el primer Ratchet & Clank, el de PS2, y Tetris Forever.",
    fuente: "https://blog.latam.playstation.com/2026/12/09/catalogo-de-juegos-de-playstation-plus-para-diciembre-astro-bot-mass-effect-legendary-edition-dynasty-warriors-origins-y-mas/",
    imagen: "https://image.api.playstation.com/vulcan/ap/rnd/202406/0500/0d05cb43413f28a641ac0c40fc272c70bbe194f6ade4b175.png",
    pagina: "/ps-plus-diciembre-2026"
  },
  {
    id: "marvels-iron-man-anunciado",
    fecha: "2026-12-03",
    categoria: "ANUNCIOS",
    titulo: "MARVEL'S IRON MAN SALE EN 2027 EN PS5, XBOX SERIES Y PC",
    texto: "Electronic Arts y Motive, el estudio del remake de Dead Space, presentaron oficialmente Marvel's Iron Man para PS5, Xbox Series y PC con un primer avance. El tráiler completo, que se mostró ese mismo día, confirmó que sale en 2027, todavía sin día, y EA anunció un Marvel's Iron Man Direct para el 20 de enero de 2027, en YouTube y Disney+.\n\nEl juego se había anunciado en 2022 como una aventura de acción en tercera persona para un jugador, y hasta ahora no se había visto nada.",
    fuente: "https://www.gematsu.com/2026/12/marvels-iron-man-announced-for-ps5-xbox-series-and-pc",
    juegos: ["marvels-iron-man"]
  },
  {
    id: "game-pass-diciembre-2026-primera-tanda",
    fecha: "2026-12-01",
    categoria: "SUSCRIPCIONES",
    titulo: "GAME PASS CIERRA EL AÑO CON HELA EL DÍA QUE SALE, THE OUTER WORLDS 2 EN PREMIUM Y SCHEDULE I",
    texto: "Xbox anunció la primera tanda de diciembre, que también es la última del año. Hoy entran The Outlast Trials y Hela: of Mice & Magic, de estreno; el 2, Crashout Crew, inKonbini y The Outer Worlds 2, que suma Premium; el 3 y el 4, FreeStyle Football 2 y A Game About Digging A Hole Together, los dos el día que salen. El 8 llegan The Grinch 2 y The Precinct, el 10 Schedule I, por primera vez en Xbox, y el 15 Doki Doki Literature Club Plus! y Luna Abyss.\n\nEl 17 se suma contenido descargable de Bethesda por sus 40 años, como Starfield: Shattered Space. El 15 se van For The King II, Lost Records: Bloom & Rage y Monster Sanctuary, entre otros.",
    fuente: "https://news.xbox.com/en-us/2026/12/01/xbox-game-pass-december-2026-wave-1/",
    juegos: ["hela-of-mice-and-magic", "freestyle-football-2", "the-grinch-2-saving-christmas"],
    pagina: "/game-pass-diciembre-2026"
  },
  {
    id: "silksong-sea-of-sorrow-11-diciembre",
    fecha: "2026-11-27",
    categoria: "ANUNCIOS",
    titulo: "HOLLOW KNIGHT: SILKSONG RECIBE SU PRIMERA EXPANSIÓN GRATIS EL 11 DE DICIEMBRE",
    texto: "Team Cherry anunció que Sea of Sorrow, la primera gran expansión de Silksong, sale el 11 de diciembre y es gratis para todos los que tengan el juego. Hornet sale a explorar islas, fuertes y cavernas por encima y por debajo de un océano abandonado de Pharloom, con personajes y jefes nuevos, y en el tráiler se la ve pescando y saliendo disparada de un cañón. La música vuelve a ser de Christopher Larkin.\n\nSilksong está en PS5, PS4, Xbox Series, Xbox One, Switch, Switch 2 y PC, y también en Game Pass.",
    fuente: "https://www.gematsu.com/2026/11/hollow-knight-silksong-free-expansion-sea-of-sorrow-launches-december-11",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030300/library_600x900_2x.jpg"
  },
  {
    id: "ps-plus-diciembre-2026",
    fecha: "2026-11-25",
    categoria: "SUSCRIPCIONES",
    titulo: "PS PLUS DE DICIEMBRE: TONY HAWK'S PRO SKATER 3+4, DRAGON BALL XENOVERSE 2 Y AMNESIA: THE BUNKER",
    texto: "Sony anunció los juegos mensuales de diciembre: Tony Hawk's Pro Skater 3+4 y Dragon Ball Xenoverse 2, en PS5 y PS4, y Amnesia: The Bunker, en PS4. Se reclaman del martes 1 de diciembre al lunes 4 de enero con cualquier plan.\n\nLos de noviembre —Dead Island 2, Tomb Raider IV – VI Remastered y Monster Train 2— se pueden agregar hasta el lunes 30.",
    fuente: "https://blog.latam.playstation.com/2026/11/25/juegos-mensuales-de-playstation-plus-de-diciembre-tony-hawks-pro-skater-34-dragon-ball-xenoverse-2-amnesia-the-bunker/",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2545710/9f78c849aa30728f62953b8dbedb05634027a169/library_600x900_2x.jpg",
    pagina: "/ps-plus-diciembre-2026"
  },
  {
    id: "ubisoft-despidos-noviembre-2026",
    fecha: "2026-11-19",
    categoria: "ANUNCIOS",
    titulo: "UBISOFT DESPIDE A 166 PERSONAS EN SUS ESTUDIOS DE MONTREAL Y QUEBEC",
    texto: "Ubisoft despidió a 166 personas entre Ubisoft Montreal y Ubisoft Quebec, dos de sus estudios más grandes, responsables de las sagas Assassin's Creed y Far Cry.",
    fuente: "https://www.gematsu.com/2026/11/ubisoft-lays-off-166-staff-at-montreal-and-quebec-studios",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2208920/library_600x900_2x.jpg"
  },
  {
    id: "the-game-awards-2026-nominados",
    fecha: "2026-11-17",
    categoria: "EVENTOS",
    titulo: "THE GAME AWARDS 2026: GTA VI, RESIDENT EVIL REQUIEM, CONTROL RESONANT Y 007 FIRST LIGHT, NOMINADOS A JUEGO DEL AÑO",
    texto: "Se conocieron los nominados de The Game Awards 2026, que se entregan el 10 de diciembre. Entre los candidatos a juego del año están Grand Theft Auto VI, que todavía no salió y suma ocho nominaciones, Resident Evil Requiem, Control Resonant y 007 First Light. Para juego más esperado compiten Fable, Final Fantasy VII Revelation y Resident Evil Veronica, entre otros.\n\nEn otras categorías aparecen Gears of War: E-Day, Forza Horizon 6, Ace Combat 8: Wings of Theve, Onimusha: Way of the Sword, Mewgenics y Denshattack. La votación del público ya está abierta en el sitio oficial de la ceremonia.",
    fuente: "https://news.xbox.com/en-us/2026/11/17/the-game-awards-2026-nominees-on-xbox/",
    juegos: ["grand-theft-auto-vi", "control-resonant", "007-first-light", "fable", "final-fantasy-vii-revelation", "resident-evil-veronica", "gears-of-war-e-day", "ace-combat-8-wings-of-theve", "onimusha-way-of-the-sword", "mewgenics", "denshattack"]
  },
  {
    id: "game-pass-noviembre-2026-segunda-tanda",
    fecha: "2026-11-17",
    categoria: "SUSCRIPCIONES",
    titulo: "GAME PASS SUMA THE OUTLAST TRIALS, SNIPER GHOST WARRIOR CONTRACTS 2 Y HELA EL DÍA QUE SALE",
    texto: "Xbox anunció la segunda tanda de noviembre. Hoy entra Paw Patrol: Dino World; el 24, Sniper Ghost Warrior Contracts 2; el 27, Arkheron en acceso anticipado y el día que sale, y el 1 de diciembre The Outlast Trials y Hela: of Mice & Magic, también de estreno. Entre el 18 y el 24 se suman High on Life 2, Call of the Elder Gods, Black Jacket y Motorslice.\n\nEl 30 se van Aliens: Dark Descent, Banishers: Ghosts of New Eden, Moving Out 2 y Star Trucker, entre otros.",
    fuente: "https://news.xbox.com/en-us/2026/11/17/xbox-game-pass-november-2026-wave-2/",
    juegos: ["paw-patrol-dino-world", "high-on-life-2", "hela-of-mice-and-magic"],
    pagina: "/game-pass-noviembre-2026"
  },
  {
    id: "firaxis-despidos-noviembre-2026",
    fecha: "2026-11-17",
    categoria: "ANUNCIOS",
    titulo: "FIRAXIS, EL ESTUDIO DE CIVILIZATION Y XCOM, DESPIDE A UN TERCIO DE SU GENTE",
    texto: "Firaxis Games, el estudio de 2K detrás de las sagas Civilization y XCOM, despidió a cerca de un tercio de su plantel.\n\nNo tenía ningún juego con fecha en el calendario.",
    fuente: "https://www.gematsu.com/2026/11/firaxis-games-lays-off-a-third-of-staff",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/289070/library_600x900_2x.jpg"
  },
  {
    id: "wolfenstein-3-anunciado",
    fecha: "2026-11-12",
    categoria: "ANUNCIOS",
    titulo: "MACHINEGAMES ANUNCIÓ WOLFENSTEIN 3",
    texto: "En el festejo por los 25 años de Xbox, Bethesda y MachineGames confirmaron que Wolfenstein 3, la continuación de The New Colossus de 2017, ya está en producción. Por ahora no tiene consolas ni fecha anunciadas.\n\nEs lo próximo de MachineGames después de Indiana Jones y el Gran Círculo.",
    fuente: "https://news.xbox.com/en-us/2026/11/12/xbox-25th-anniversary-news-recap/",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/612880/library_600x900_2x.jpg"
  },
  {
    id: "ps-plus-catalogo-noviembre-2026",
    fecha: "2026-11-10",
    categoria: "SUSCRIPCIONES",
    titulo: "EL CATÁLOGO DE PS PLUS DE NOVIEMBRE TRAE DEATH STRANDING 2, PIRATE YAKUZA IN HAWAII Y ATOMFALL",
    texto: "Sony anunció la tanda de noviembre para los planes Extra y Deluxe, que se juega desde el martes 17. Entran Death Stranding 2: On the Beach, Atomfall y Dragon Quest III HD-2D Remake, y el 24 se suman Like a Dragon: Pirate Yakuza in Hawaii, Trepang2, MotoGP 26 y Cricket 26. Hell Let Loose se adelanta y entra el 11.\n\nDeluxe agrega dos juegos más: el clásico Soul Reaver 2, de la saga Legacy of Kain, y Freedom Wars Remastered.",
    fuente: "https://blog.latam.playstation.com/2026/11/10/catalogo-de-juegos-de-playstation-plus-para-noviembre-death-stranding-2-on-the-beach-like-a-dragon-pirate-yakuza-in-hawaii-atomfall-dr/",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3280350/9b523fd411eeaefe80f238489745325a1cd2317f/library_capsule_2x.jpg",
    pagina: "/ps-plus-noviembre-2026"
  },
  {
    id: "god-of-war-laufey-mayo-2027",
    fecha: "2026-11-05",
    categoria: "RETRASOS",
    titulo: "GOD OF WAR LAUFEY SE VA AL 20 DE MAYO DE 2027",
    texto: "El nuevo God of War de Santa Monica Studio, protagonizado por Faye, la madre de Atreus, ya no sale el 16 de febrero: la nueva fecha es el 20 de mayo de 2027, sólo en PS5, y la PS Store ya la muestra.",
    fuente: "https://www.gematsu.com/2026/11/god-of-war-laufey-delayed-to-may-20-2027",
    juegos: ["god-of-war-laufey"]
  },
  {
    id: "game-pass-noviembre-2026-primera-tanda",
    fecha: "2026-11-03",
    categoria: "SUSCRIPCIONES",
    titulo: "GAME PASS SUMA FOOTBALL MANAGER 27, ESCAPE ACADEMY 2 Y WARHAMMER SURVIVORS EL DÍA UNO",
    texto: "Xbox anunció la primera tanda de noviembre. Entran el día que salen Football Manager 27, hoy en PC y el 10 en consolas, Escape Academy 2: Back 2 School el 5, Warhammer Survivors y Tanuki: Pon's Summer el 10, y Hope in the City el 11. Void/Breaker deja el Game Preview el 4, Thronefall llega a Xbox el 11 y John Carpenter's Toxic Commando se suma el 12.\n\nEl 15 entran a Essential ocho clásicos, entre ellos Banjo-Kazooie, Banjo-Tooie, Perfect Dark y los dos Viva Piñata, y se van 1000xResist, GoldenEye 007, Dragon Ball Xenoverse 2, Moonlighter y Wreckfest, entre otros.",
    fuente: "https://news.xbox.com/en-us/2026/11/03/xbox-game-pass-november-2026-wave-1/",
    juegos: ["football-manager-27", "escape-academy-2-back-2-school", "warhammer-survivors", "tanuki-pons-summer", "hope-in-the-city", "void-breaker", "thronefall"],
    pagina: "/game-pass-noviembre-2026"
  },
  {
    id: "the-elder-scrolls-vi-sentinel",
    fecha: "2026-11-03",
    categoria: "ANUNCIOS",
    titulo: "THE ELDER SCROLLS VI SE LLAMA SENTINEL",
    texto: "Ocho años después del anuncio de 2018, Bethesda le puso nombre al sexto Elder Scrolls: The Elder Scrolls VI: Sentinel. Lo reveló en el festejo por los 40 años de Bethesda Game Studios. No hay fecha ni consolas confirmadas.",
    fuente: "https://news.xbox.com/en-us/2026/11/03/the-elder-scrolls-vi-official-name-reveal/"
  },
  {
    id: "cierra-nagoshi-studio",
    fecha: "2026-11-02",
    categoria: "ANUNCIOS",
    titulo: "CIERRA NAGOSHI STUDIO, EL ESTUDIO DEL CREADOR DE YAKUZA",
    texto: "Nagoshi Studio, el estudio de Tokio que fundó Toshihiro Nagoshi, creador de la saga Yakuza, con el respaldo de NetEase, cerró. NetEase había dejado de financiarlo en mayo, y su primer juego, Gang of Dragon, no llegó a salir.\n\nNo tenía ningún juego con fecha en el calendario, así que no cambia nada de lo que viene.",
    fuente: "https://www.gematsu.com/2026/11/nagoshi-studio-shuts-down"
  },
  {
    id: "ps-plus-noviembre-2026",
    fecha: "2026-10-28",
    categoria: "SUSCRIPCIONES",
    titulo: "PS PLUS DE NOVIEMBRE: DEAD ISLAND 2, TOMB RAIDER IV – VI REMASTERED Y MONSTER TRAIN 2",
    texto: "Sony anunció los juegos mensuales de noviembre: Dead Island 2, en PS5 y PS4, la remasterización de la trilogía oscura de Tomb Raider, también en las dos consolas, y Monster Train 2, sólo en PS5. Se reclaman del martes 3 al lunes 30 de noviembre con cualquier plan.\n\nLos de octubre —F1 25, Hunt: Showdown 1896 y Earth Defense Force: World Brothers 2— se pueden agregar hasta el lunes 2.",
    fuente: "https://blog.latam.playstation.com/2026/10/28/juegos-mensuales-en-playstation-plus-de-noviembre-dead-island-2-tomb-raider-iv-vi-remastered-monster-train-2/",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/934700/library_600x900_2x.jpg",
    pagina: "/ps-plus-noviembre-2026"
  },
  {
    id: "indie-world-octubre-2026",
    fecha: "2026-10-28",
    categoria: "EVENTOS",
    titulo: "INDIE WORLD: WITCHBROOK SALE EL 28 DE ENERO Y SLIME RANCHER 2 LLEGA A SWITCH 2",
    texto: "Nintendo hizo un Indie World con más de veinte juegos para Switch 2 y Switch. Witchbrook, el simulador de vida de brujas de Chucklefish, sale el 28 de enero de 2027 también en PS5 y Xbox Series. Slime Rancher 2 llega a Switch 2 en enero, y Sword of the Sea, a Switch 2 y Xbox Series el 29 de octubre.\n\nCon día: Raccoin, Lost and Found Co. y Tanuki: Pon's Summer el 10 de noviembre, Spirit Crossing el 16, Everything is Crab el 26 de enero, Petal Runner el 8 de marzo, My Arms Are Longer Now el 11 y Super Battle Golf el 25. Bao Bao's Cozy Cleaning Services salió ese mismo día. Se anunciaron además R.E.P.O., City of None, Tenjutsu y Dumpster Gang, entre otros.",
    fuente: "https://www.nintendo.com/us/whatsnew/new-indie-world-showcase-features-cozy-and-chaotic-fun-for-nintendo-switch-2-and-nintendo-switch/",
    juegos: ["witchbrook", "slime-rancher-2-switch-2", "sword-of-the-sea", "raccoin-chaos-max-edition", "spirit-crossing", "everything-is-crab", "petal-runner", "my-arms-are-longer-now", "super-battle-golf", "repo", "city-of-none", "dumpster-gang"]
  },
  {
    id: "ea-cierra-bioware-2026",
    fecha: "2026-10-21",
    categoria: "ANUNCIOS",
    titulo: "ELECTRONIC ARTS CIERRA BIOWARE Y DESPIDE A 400 PERSONAS",
    texto: "Electronic Arts anunció que cierra BioWare, el estudio de Mass Effect y Dragon Age, como parte de un recorte de unas 400 personas.\n\nBioWare no tenía ningún juego con fecha en el calendario, así que no cambia nada de lo que viene.",
    fuente: "https://www.gematsu.com/2026/10/electronic-arts-to-lay-off-400-staff-shut-down-bioware"
  },
  {
    id: "game-pass-octubre-2026-segunda-tanda",
    fecha: "2026-10-20",
    categoria: "SUSCRIPCIONES",
    titulo: "GAME PASS SUMA FINAL FANTASY VII REMAKE Y CUATRO ESTRENOS EL DÍA UNO",
    texto: "Xbox anunció la segunda tanda de octubre. Entran el día que salen The Séance of Blake Manor el 27, Mouthwashing y Terrible Lizards el 29, y Pit of Goblin el 3 de noviembre. También se suman Final Fantasy VII Remake Intergrade el 29, Dodo Duckie el 22 y Plants vs. Zombies: Replanted, este último por EA Play.\n\nEl 31 se van varios clásicos de LucasArts —Day of the Tentacle, Full Throttle y Grim Fandango—, además de Deep Rock Galactic, Lego Star Wars: The Skywalker Saga y Wartales.",
    fuente: "https://news.xbox.com/en-us/2026/10/20/xbox-game-pass-october-2026-wave-2/",
    juegos: ["the-seance-of-blake-manor", "mouthwashing", "terrible-lizards", "pit-of-goblin", "dodo-duckie"],
    pagina: "/game-pass-octubre-2026"
  },
  {
    id: "ps-plus-catalogo-octubre-2026",
    fecha: "2026-10-14",
    categoria: "SUSCRIPCIONES",
    titulo: "EL CATÁLOGO DE PS PLUS DE OCTUBRE TRAE MAFIA: THE OLD COUNTRY, HORIZON FORBIDDEN WEST Y MYCOPUNK EL DÍA QUE SALE",
    texto: "Sony anunció la tanda de octubre para los planes Extra y Deluxe, que se juega desde el martes 20. Entran Mafia: The Old Country, Horizon Forbidden West, Poppy Playtime: Capítulo 2, The Midnight Walk, Tales of Arise con la expansión Beyond the Dawn y Monster Energy Supercross 25, y Deluxe suma Dino Crisis 2 y RollerCoaster Tycoon 3 Complete Edition.\n\nEl estreno es Mycopunk: ese mismo 20 deja el acceso anticipado en PC, debuta en PS5 y entra al catálogo el primer día. Deluxe agrega además pruebas por tiempo limitado de Resonance: A Plague Tale Legacy y Mortal Shell II.",
    fuente: "https://blog.latam.playstation.com/2026/10/14/catalogo-de-juegos-de-playstation-plus-para-octubre-mafia-el-viejo-continente-horizon-forbidden-west-mycopunk-y-mucho-mas/",
    juegos: ["mycopunk", "resonance-a-plague-tale-legacy", "mortal-shell-2"],
    pagina: "/ps-plus-octubre-2026"
  },
  {
    id: "game-pass-octubre-2026-primera-tanda",
    fecha: "2026-10-07",
    categoria: "SUSCRIPCIONES",
    titulo: "GAME PASS SUMA BATTLEFIELD 6 Y SEIS ESTRENOS EL DÍA UNO EN OCTUBRE",
    texto: "Xbox anunció la primera tanda de octubre. Seis juegos entran el mismo día que salen: Echo Weaver y Forever Ago el 8, Valor Mortis y Deep Dish Dungeon el 13, y Bluey's Happy Snaps y Chained Beasts el 15. El 8 llega también Neon Abyss 2, que ese día deja el acceso anticipado y debuta en consolas, y el 13 entra Battlefield 6.\n\nEl 15 se van, entre otros, Clair Obscur: Expedition 33, A Plague Tale: Requiem, Pacific Drive y Evil West. Gears of War: E-Day, que salió el 6, está en el servicio desde el primer día.",
    fuente: "https://news.xbox.com/en-us/2026/10/07/xbox-game-pass-october-2026-wave-1/",
    juegos: ["echo-weaver", "forever-ago", "valor-mortis", "deep-dish-dungeon", "blueys-happy-snaps", "chained-beasts", "neon-abyss-2", "gears-of-war-e-day"],
    pagina: "/game-pass-octubre-2026"
  },
  {
    id: "ps5-qssr-escalado-ia",
    fecha: "2026-10-01",
    categoria: "ANUNCIOS",
    titulo: "EL ESCALADO POR IA DE LA PS5 PRO LLEGA A LA PS5 COMÚN",
    texto: "Sony anunció QSSR, una versión más liviana de PSSR, el escalado por inteligencia artificial que hasta ahora era exclusivo de la PS5 Pro. Mejora el detalle y la estabilidad de la imagen en la PS5 común, aunque PSSR sigue siendo superior en la Pro. Nació de Project Amethyst, la colaboración de Sony con AMD.\n\nLos primeros juegos en usarlo son Marvel's Wolverine y Ghost of Yōtei, que ya tienen parches con QSSR como opción gráfica. Sony dice que va a estar disponible para todos los estudios que hacen juegos de PlayStation.",
    fuente: "https://blog.latam.playstation.com/2026/10/01/la-optimizacion-de-ia-llega-a-ps5/",
    juegos: ["marvels-wolverine", "ghost-of-yotei-complete-edition"]
  },
  {
    id: "ps-plus-mensuales-octubre-2026",
    fecha: "2026-09-30",
    categoria: "SUSCRIPCIONES",
    titulo: "LOS MENSUALES DE PS PLUS DE OCTUBRE: F1 25, HUNT: SHOWDOWN 1896 Y EARTH DEFENSE FORCE",
    texto: "Sony anunció los tres juegos mensuales de octubre: F1 25 y Hunt: Showdown 1896 en PS5, y Earth Defense Force: World Brothers 2 en PS5 y PS4. Se pueden reclamar desde el martes 6 de octubre hasta el lunes 2 de noviembre con cualquier plan, y una vez reclamados quedan mientras dure la suscripción. Ninguno es un estreno: los tres ya estaban a la venta.\n\nLos de septiembre, Sniper Elite: Resistance, MLB The Show 26, Wobbly Life y Chained Echoes, se pueden sumar a la biblioteca hasta el lunes 5 de octubre. Además, para Halloween hay paquetes de objetos de terror gratis con PS Plus, para quien tenga el juego, en Call of Duty: Warzone, Hunt: Showdown 1896 y Overwatch 2.",
    fuente: "https://blog.latam.playstation.com/2026/09/30/juegos-mensuales-en-playstation-plus-de-octubre-f1-25-hunt-showdown-1896-earth-defense-force-world-brothers-2/",
    pagina: "/ps-plus-octubre-2026",
    imagen: "https://image.api.playstation.com/vulcan/ap/rnd/202602/2009/ffb302a93b80b00487c680187bc959557d32fbaa39e51238.png"
  },
  {
    id: "xbox-reestructuracion-septiembre-2026",
    fecha: "2026-09-22",
    categoria: "ANUNCIOS",
    titulo: "XBOX RECORTA 268 PUESTOS Y PROPONE CERRAR NINJA THEORY",
    texto: "Xbox anunció una nueva ronda de despidos: 268 puestos entre Halo Studios, otros estudios propios y áreas de gestión. También reorganiza sus estudios. Activision pasa a encargarse del próximo Halo con un equipo nuevo, separado del de Call of Duty, y suma a Rare y World's Edge. Obsidian queda bajo Bethesda y sigue con Grounded y con un Fallout nuevo hecho junto a Bethesda Game Studios. Playground y Turn 10 se fusionan en un solo estudio dedicado a Forza y Fable.\n\nLo más grave es Ninja Theory, la de Hellblade: se cayeron dos acuerdos de venta y Xbox abrió la consulta con sus empleados para cerrarla, aunque dice que sigue buscando alternativas. Undead Labs, en cambio, se independizó con un editor nuevo y State of Decay 3 va a salir en Game Pass desde el primer día. Ninguno de los juegos con fecha en el calendario cambió.",
    fuente: "https://news.xbox.com/en-us/2026/09/22/continuing-our-reset/",
    juegos: ["fable", "halo-campaign-evolved", "grounded-2"]
  },
  {
    id: "pc-gaming-show-tokyo-direct-2026",
    fecha: "2026-09-20",
    categoria: "EVENTOS",
    titulo: "VUELVE LUFIA, Y CUATRO JUEGOS PONEN FECHA EN EL PC GAMING SHOW",
    texto: "El PC Gaming Show: Tokyo Direct de este domingo estuvo lleno de anuncios de PC, pero dejó cuatro que sí llegan a consola. El más inesperado fue Lufia I & II: The Sinistrals Saga, la recopilación de los dos JRPG de los noventa que TAITO prepara para PS5, Switch 2, Switch y PC, con 2027 como fecha.\n\nLos otros tres ya tienen día. Neon Abyss 2 deja el acceso anticipado el 8 de octubre y sale en PS5, Xbox y Switch. Mycopunk, el shooter cooperativo de Devolver Digital, hace lo mismo el 20 de octubre y ese día debuta en PS5. We Were Here Tomorrow, el capítulo nuevo de la serie de puzles para dos, sale también el 20 en PS5 y Xbox.",
    fuente: "https://www.youtube.com/watch?v=VjrxcYciRAY",
    juegos: ["lufia-i-ii-the-sinistrals-saga", "neon-abyss-2", "mycopunk", "we-were-here-tomorrow"]
  },
  {
    id: "xbox-tokyo-game-show-2026",
    fecha: "2026-09-17",
    categoria: "EVENTOS",
    titulo: "BILL SKARSGÅRD SERÁ EL PROTAGONISTA DE PHYSINT",
    texto: "Xbox hizo su transmisión del Tokyo Game Show y la cerró con Hideo Kojima en persona: el actor sueco Bill Skarsgård va a interpretar al protagonista de Physint, y se mostró un póster nuevo con él y Charlee Fraser. El juego sigue sin fecha ni consolas confirmadas.\n\nAntes hubo tráiler de la campaña de Call of Duty: Modern Warfare 4, que sale el 23 de octubre con acceso anticipado desde el 16 para quien lo reserve, gameplay nuevo de Wo Long 2 y de Bloodstained: The Scarlet Engagement, este último para 2027, y el mapa de Japón de Crazy Taxi: World Tour. La sorpresa fue Shape of Dreams, que salió ese mismo día en Xbox y PS5.",
    fuente: "https://news.xbox.com/en-us/2026/09/17/xbox-tokyo-game-show-2026-recap/",
    juegos: ["call-of-duty-modern-warfare-4", "wo-long-2-wings-of-ember", "shape-of-dreams"]
  },
  {
    id: "game-pass-septiembre-2026-segunda-tanda",
    fecha: "2026-09-15",
    categoria: "SUSCRIPCIONES",
    titulo: "GAME PASS SUMA DUNE: AWAKENING, MINECRAFT DUNGEONS II Y GEARS OF WAR: E-DAY",
    texto: "Xbox anunció la tanda de fin de septiembre y principios de octubre. Cinco llegan el mismo día que salen: Kernel Hearts el 17 de septiembre, Well Dweller el 22, Mad King Redemption el 23 en consolas, Minecraft Dungeons II el 29 y Gears of War: E-Day el 6 de octubre. Dune: Awakening entra el 22, el día de su estreno en consolas.\n\nEl resto son juegos que ya estaban a la venta y se suman al plan Premium, como Ninja Gaiden 4, Planet of Lana II y Call of Duty: Black Ops 6, que llega el 25.",
    fuente: "https://news.xbox.com/en-us/2026/09/15/xbox-game-pass-september-2026-wave-2/",
    juegos: ["gears-of-war-e-day", "minecraft-dungeons-2", "dune-awakening", "kernel-hearts", "well-dweller", "mad-king-redemption"]
  },
  {
    id: "blizzcon-2026-diablo-v-starcraft",
    fecha: "2026-09-12",
    categoria: "EVENTOS",
    titulo: "BLIZZARD ANUNCIÓ DIABLO V Y UN STARCRAFT QUE ES UN SHOOTER",
    texto: "La ceremonia de apertura de la BlizzCon trajo dos anuncios grandes, los dos lejanos. Diablo V sale en la primavera boreal de 2029 y arranca con Santuario ya caída y Diablo ganador. StarCraft vuelve en 2030, pero no como estrategia: es un shooter de mundo abierto con historia propia. Ninguno de los dos tiene consolas confirmadas.\n\nLo inmediato es Diablo IV, que el 15 de septiembre llega a Switch 2 como Age of Hatred Collection, el mismo día en que arranca una temporada por los treinta años de la saga con los Males Supremos de vuelta. La Amazona se suma como clase en la primera mitad de 2027.",
    fuente: "https://news.xbox.com/en-us/2026/09/12/blizzcon-2026-opening-ceremony/",
    juegos: ["diablo-4"]
  },
  {
    id: "level5-vision-2026-sueno",
    fecha: "2026-09-10",
    categoria: "EVENTOS",
    titulo: "LEVEL-5 VA A REHACER EL PRIMER PROFESOR LAYTON",
    texto: "En su segunda presentación del año, LEVEL5 VISION 2026 II «Sueño», el estudio anunció un remake de El profesor Layton y la villa misteriosa, el juego con el que arrancó la saga en la Nintendo DS en 2007. Sale en PS5, Switch 2, Switch y PC, sin fecha por ahora. En la misma transmisión mostraron un adelanto de Yo-kai Watch 2: Hado y un tráiler nuevo, más largo, de El profesor Layton y el Nuevo Mundo a vapor, que llega el 10 de diciembre.\n\nPara 2027 dejaron Snack World: Reloaded, una versión rehecha del RPG de mazmorras para PS5, Switch 2 y PC, y Holy Horror Mansion. También anunciaron Inazuma Eleven: Bold Revolution, secuela directa de Victory Road, y avisaron que guardan un «título importante» para los treinta años del estudio, que se cumplen en 2027. Ninguno de esos tiene día todavía.",
    fuente: "https://www.youtube.com/watch?v=z9nITMlt8Fk",
    juegos: ["professor-layton-nuevo-mundo-a-vapor"]
  },
  {
    id: "ps-plus-catalogo-septiembre-2026",
    fecha: "2026-09-09",
    categoria: "SUSCRIPCIONES",
    titulo: "EL CATÁLOGO DE PS PLUS DE SEPTIEMBRE SUMA RUNESCAPE: DRAGONWILDS EL DÍA QUE SALE",
    texto: "Sony anunció la tanda de septiembre para los planes Extra y Deluxe, que se puede jugar desde el 15. Entran RuneScape: Dragonwilds, WWE 2K26, Ball x Pit y Date Everything!, entre otros, y Deluxe suma además Mega Man X Command Mission y Metro Redux.\n\nEl que interesa acá es RuneScape: Dragonwilds, porque sale ese mismo 15 de septiembre: entra al servicio el día del estreno, igual que a Game Pass. Los demás son juegos que ya estaban a la venta.",
    fuente: "https://blog.latam.playstation.com/2026/09/09/catalogo-de-juegos-de-playstation-plus-para-septiembre-runescape-dragonwilds-wwe-2k26-ball-x-pit-date-everything-y-muchos-mas/",
    juegos: ["runescape-dragonwilds"]
  },
  {
    id: "physint-pasa-a-xbox-2026",
    fecha: "2026-09-09",
    categoria: "ANUNCIOS",
    titulo: "PHYSINT, LO NUEVO DE KOJIMA, PASA DE SONY A XBOX",
    texto: "Xbox Game Studios va a publicar Physint, el juego de acción y espionaje de Kojima Productions que hasta ahora estaba con PlayStation. Lo anunciaron Xbox y el propio estudio, y Kojima lo presentó como una ampliación del vínculo que ya tenían por OD. Sony se corre del proyecto.\n\nPhysint no tiene fecha ni se sabe en qué consolas sale, así que por ahora no hay nada que cargar. El acuerdo además se extiende a cine y televisión.",
    fuente: "https://news.xbox.com/en-us/2026/09/09/xbox-and-kojima-productions-expand-partnership-to-publish-physint/"
  },
  {
    id: "nintendo-direct-9-septiembre-2026",
    fecha: "2026-09-09",
    categoria: "EVENTOS",
    titulo: "EL DIRECT LLENÓ OCTUBRE, NOVIEMBRE Y DICIEMBRE DE SWITCH 2",
    texto: "Nintendo dedicó el Direct a lo que queda del año y a 2027, y lo del año se puede resumir en una frase: la Switch 2 se lleva casi todo lo grande que faltaba. El 16 de octubre llegan los tres remakes de Resident Evil —el 2, el 3 y el 4—, el 5 de noviembre Marvel's Guardians of the Galaxy en su Encore Edition, el 12 Pikmin 4 con un modo nuevo y con órdenes por voz para Oatchi, y el 4 de diciembre Monster Hunter Wilds. El profesor Layton y el Nuevo Mundo a vapor, que venía sin día, quedó para el 10 de diciembre.\n\nLo de 2027 fue más largo todavía: Metroid Ravenous el 28 de enero, Danganronpa 2×2 el 14, Tomb Raider: Legacy of Atlantis el 10 de febrero, Persona 4 Revival el 20 de mayo y Kirby and the World Beyond en primavera boreal, además de una versión de Persona 6 para la consola.",
    fuente: "https://www.nintendo.com/us/nintendo-direct/",
    juegos: ["resident-evil-4-switch-2", "monster-hunter-wilds-switch-2", "pikmin-4-switch-2", "professor-layton-nuevo-mundo-a-vapor"]
  },
  {
    id: "zelda-40-aniversario-direct-2026",
    fecha: "2026-09-08",
    categoria: "EVENTOS",
    titulo: "OCARINA OF TIME VUELVE EL 5 DE NOVIEMBRE",
    texto: "El Direct por los 40 años de The Legend of Zelda dejó tres anuncios. El grande es el remake de Ocarina of Time para Switch 2, que ya tiene fecha: 5 de noviembre. Eiji Aonuma lo mostró jugado durante un cuarto de hora y se ve que es un remake y no un port — gráficos y banda sonora rehechos, cinemáticas dobladas al español, diálogos que no estaban en el original, una habilidad para correr y una cronología para repasar por dónde va la aventura.\n\nEse mismo día sale una Nintendo Switch 2 con diseño de la edición 40.º aniversario de la saga. Y la película en imagen real, que llega en 2027, se va a llamar simplemente The Legend of Zelda. Mañana hay un segundo Direct, el general, de unos 45 minutos.",
    fuente: "https://www.nintendo.com/es-es/Juegos/Juegos-de-Nintendo-Switch-2/The-Legend-of-Zelda-Ocarina-of-Time-3115664.html",
    juegos: ["the-legend-of-zelda-ocarina-of-time-switch-2"]
  },
  {
    id: "nintendo-directs-8-y-9-septiembre-2026",
    fecha: "2026-09-04",
    categoria: "EVENTOS",
    titulo: "NINTENDO HACE DOS DIRECTS SEGUIDOS: EL 8 Y EL 9",
    texto: "El martes 8 va un Direct dedicado a los 40 años de The Legend of Zelda, de unos 30 minutos, y el miércoles 9 un Direct general de unos 45. Los dos a las 11 de la mañana de Argentina. Después del segundo hay un Nintendo Treehouse con jugabilidad de lo que hayan mostrado. De estas transmisiones suelen salir las fechas de los juegos de Switch y Switch 2 que todavía se anuncian por trimestre y no por día.",
    fuente: "https://www.nintendo.com/us/nintendo-direct/"
  },

  {
    id: "state-of-play-resumen-3-septiembre-2026",
    fecha: "2026-09-03",
    categoria: "EVENTOS",
    titulo: "LOS DOS STATE OF PLAY DEJARON MÁS DE 30 JUEGOS, Y CASI TODOS PARA 2027",
    texto: "Fueron dos transmisiones seguidas y el saldo es raro: de los treinta y pico de juegos que mostraron, casi ninguno sale este año. Final Fantasy VII Revelation, que cierra la trilogía, va al 8 de abril de 2027; Until Dawn 2 y Fate/EXTRA Record al 28 de enero de 2027; Gundam Rogue Orbit al 5 de marzo; Dragon Ball Xenoverse 3 y una expansión de Digimon Story: Time Stranger quedaron en «2027» sin día. Lo que sí toca lo que viene: Dragon Quest Monsters: The Withered World confirmó el 3 de diciembre, Final Fantasy Resonance ratificó el 22 de octubre y soltó el primer capítulo como demo —con Sephiroth anunciado en el elenco—, y la Edición Completa de Ghost of Yōtei llega el 1 de octubre con los dos modos nuevos adentro, Los más buscados y Ecos de Sekigahara. Las tres fechas que ya estaban anunciadas se ratificaron sin cambios.",
    fuente: "https://blog.latam.playstation.com/2026/09/03/state-of-play-y-state-of-play-japan-todos-los-anuncios-y-trailers/",
    juegos: ["dragon-quest-monsters-the-withered-world", "final-fantasy-resonance", "ghost-of-yotei-complete-edition", "digimon-story-time-stranger"]
  },

  {
    id: "no-rest-for-the-wicked-retraso-marzo-2027",
    fecha: "2026-09-02",
    categoria: "RETRASOS",
    titulo: "NO REST FOR THE WICKED SE VA A MARZO DE 2027",
    texto: "Moon Studios movió la versión 1.0 de octubre de 2026 a marzo de 2027, y el anuncio lo hicieron ellos mismos en Steam. El motivo que dan es que son un equipo chico y que el juego todavía no está donde lo quieren: los meses extra van a rendimiento, al sistema de clases y a pulir el conjunto. De paso prometen más betas cerradas y abiertas en el camino.",
    fuente: "https://store.steampowered.com/news/app/1371980",
    juegos: ["no-rest-for-the-wicked"]
  },

  {
    id: "game-pass-primera-quincena-septiembre-2026",
    fecha: "2026-09-01",
    categoria: "SUSCRIPCIONES",
    titulo: "GAME PASS ARRANCA SEPTIEMBRE CON SPEEDRUNNERS 2 EL DÍA UNO",
    texto: "Microsoft anunció la primera tanda de septiembre y varios entran el mismo día que salen: SpeedRunners 2: King of Speed el 3 y The Royal Writ el 10. Shelldiver ya está desde el 1, que es también el día que llegó a Xbox. El 15 se suma RuneScape: Dragonwilds y, el mismo día, TCG Card Shop Simulator abandona el acceso anticipado y estrena su 1.0 adentro del servicio. Completan la tanda Call of Duty: Black Ops Cold War, Virtua Fighter 5 R.E.V.O. World Stage —que no es un estreno: está en Xbox desde octubre de 2025 y ahora entra al catálogo— y Dice a Million, que en Xbox es solo para PC. Ojo con Aniimo el 16: no entra al servicio: lo que da es un paquete de recompensas para quien esté suscrito.",
    fuente: "https://news.xbox.com/en-us/2026/09/01/xbox-game-pass-update-september-wave-1/",
    juegos: ["speedrunners-2-king-of-speed", "the-royal-writ", "shelldiver", "runescape-dragonwilds", "tcg-card-shop-simulator", "aniimo"]
  },

  {
    id: "konami-press-start-3-septiembre-2026",
    fecha: "2026-09-01",
    categoria: "EVENTOS",
    titulo: "KONAMI TAMBIÉN TRANSMITE EL 3, CON CASTLEVANIA Y SILENT HILL",
    texto: "El mismo día que los dos State of Play, Konami hace su propio Press Start. Muestra tres juegos: Castlevania: Belmont's Curse, que sale el 15 de octubre; Silent Hill: Townfall, que sale el 24 de septiembre; y Rev. NOiR. La hora todavía no está clara porque el anuncio no aclara la zona horaria, y el enlace de abajo tiene el detalle. Jueves cargado: si va a moverse alguna fecha del último trimestre, es probable que se mueva ese día.",
    fuente: "https://www.gematsu.com/2026/08/konami-press-start-live-stream-set-for-september-3-featuring-castlevania-belmonts-curse-silent-hill-townfall-and-rev-noir",
    juegos: ["castlevania-belmonts-curse", "silent-hill-townfall"]
  },

  {
    id: "state-of-play-3-septiembre-2026",
    fecha: "2026-08-31",
    categoria: "EVENTOS",
    titulo: "DOS STATE OF PLAY SEGUIDOS EL 3 DE SEPTIEMBRE",
    texto: "Sony anunció dos transmisiones al hilo para el jueves 3, desde las 10 de la mañana de Argentina, por YouTube y Twitch. Primero el State of Play con novedades de PlayStation Studios y estudios asociados, que cierra con un vistazo largo a Final Fantasy VII Revelation, lo nuevo de Square Enix. Después el State of Play Japón, otra vez con Yuki Kaji de presentador, dedicado a juegos de estudios de Japón y Asia. Conviene tenerlo en el radar: de estas transmisiones suelen salir las fechas de lo que viene. Final Fantasy VII Revelation, por ahora, apunta a 2027.",
    fuente: "https://blog.latam.playstation.com/2026/08/31/state-of-play-y-state-of-play-japon-regresan-el-3-de-septiembre/",
    imagen: "https://images.igdb.com/igdb/image/upload/t_cover_big_2x/cocbgb.jpg",
    juegos: []
  },

  {
    id: "ps-plus-mensuales-septiembre-2026",
    fecha: "2026-08-26",
    categoria: "SUSCRIPCIONES",
    titulo: "LOS MENSUALES DE PS PLUS DE SEPTIEMBRE: SNIPER ELITE RESISTANCE Y TRES MÁS",
    texto: "Sony anunció los cuatro juegos mensuales de septiembre: Sniper Elite: Resistance en PS5 y PS4, MLB The Show 26 en PS5, Wobbly Life y Chained Echoes. Se pueden reclamar desde el martes 1 de septiembre hasta el lunes 5 de octubre, y una vez reclamados quedan mientras dure la suscripción. Ojo con la diferencia respecto del catálogo Extra y Deluxe, que es otra cosa: estos son los mensuales. Ninguno de los cuatro es un estreno: los cuatro ya estaban a la venta. Ojo con Wobbly Life, que se presta a confusión: la versión que entra a PS Plus es la de PlayStation, no la de Switch 2 que salió el 20 de agosto.",
    fuente: "https://blog.latam.playstation.com/2026/08/26/juegos-mensuales-en-playstation-plus-de-septiembre-sniper-elite-resistence-mlb-the-show-26-wobbly-life-chained-echoes/",
    juegos: ["wobbly-life"]
  },

  {
    id: "terranigma-vuelve-2027",
    fecha: "2026-08-25",
    categoria: "ANUNCIOS",
    titulo: "TERRANIGMA VUELVE EN 2027, TREINTA AÑOS DESPUÉS",
    texto: "Clear River Games, junto con Square Enix, anunció el regreso del RPG de acción de 1995. Sale en 2027 para PS5, PS4, Xbox, Switch 2, Switch y PC. Es uno de los clásicos de Super Nintendo que nunca llegó a América, y volver a ponerlo en circulación es noticia por sí solo.",
    fuente: "https://www.gematsu.com/",
    juegos: []
  },
  {
    id: "duskbloods-sin-fecha-2026",
    fecha: "2026-08-21",
    categoria: "ANUNCIOS",
    titulo: "NINTENDO DESMIENTE LA FECHA QUE CIRCULABA DE THE DUSKBLOODS",
    texto: "Un medio que probó The Duskbloods publicó una fecha de lanzamiento y Nintendo salió a decir que es inexacta: lo nuevo de FromSoftware para Switch 2 todavía no tiene día confirmado, y hasta que Nintendo lo anuncie no hay fecha que valga. La beta, esa sí, ya está en marcha para los seleccionados.",
    fuente: "https://vandal.elespanol.com/",
    juegos: []
  },
  {
    id: "game-pass-segunda-quincena-agosto-2026",
    fecha: "2026-08-18",
    categoria: "SUSCRIPCIONES",
    titulo: "GAME PASS CIERRA AGOSTO CON TRES ESTRENOS EL DÍA UNO",
    texto: "Microsoft anunció la segunda tanda del mes. Tres entran al servicio el mismo día que salen: Vapor World: Over the Mind, hoy, aunque en formato Game Preview y no como versión terminada; Blood Dungeon el 25, lo nuevo de los creadores de Nidhogg; y Resonance: A Plague Tale Legacy el 27. Starsand Island también se suma, el 20, pero salió el 18, así que no es estreno en el servicio. El resto de la tanda son juegos que ya existían.",
    fuente: "https://news.xbox.com/en-us/2026/08/18/xbox-game-pass-august-2026-wave-2/",
    juegos: ["vapor-world-over-the-mind", "blood-dungeon", "resonance-a-plague-tale-legacy", "starsand-island"]
  },
  {
    id: "xbox-anuncio-gamescom-2026",
    fecha: "2026-08-15",
    categoria: "RUMORES",
    titulo: "SEGÚN NATETHEHATE, XBOX GUARDA UN ANUNCIO PARA LA GAMESCOM",
    texto: "El filtrador NateTheHate dijo que Xbox tendría listo «un anuncio genial» para la Gamescom, que va del 26 al 30 de agosto. No dio nombres: sólo que sería un juego nuevo de una licencia que ya es de Microsoft, que no es The Elder Scrolls VI ni un remaster de Fallout, que no es un shooter, y que lo estaría haciendo un estudio que hoy no le pertenece. Él mismo aclaró que todavía está tratando de confirmar si el anuncio llega a la feria. Lo confirmado por Xbox es otra cosa: 25 juegos en el evento, entre ellos Gears of War: E-Day, y dos emisiones propias.",
    fuente: "https://vandal.elespanol.com/noticia/1350792356/xbox-tendria-preparado-un-anuncio-genial-de-una-de-sus-licencias-para-la-gamescom-segun-una-filtracion/",
    juegos: []
  },
  {
    id: "marvel-tokon-rocket-datamining",
    fecha: "2026-08-18",
    categoria: "RUMORES",
    titulo: "UN DATAMINING APUNTA A ROCKET RACCOON COMO DLC DE MARVEL TŌKON",
    texto: "El usuario Neoxon publicó en ResetEra capturas del código de la versión de PC de Marvel Tōkon: Fighting Souls. Según ese hallazgo, una línea de diálogo de Kamala Khan trataría a Rocket como «futuro DLC», y aparecerían además trajes «Legacy» y «Classic» para Hulk, Spider-Man, Green Goblin y Doctor Doom, más código de un pase de batalla que el juego hoy no tiene. Arc System Works no confirmó nada de esto, y que algo esté en los archivos no quiere decir que llegue: puede ser contenido descartado o provisional. Lo que sí es oficial es que el juego suma cuatro personajes descargables hasta septiembre de 2027, con Phoenix y Cíclope ya anunciados.",
    fuente: "https://vandal.elespanol.com/noticia/1350792352/marvel-tokon-podria-sumar-a-rocket-raccoon-un-datamining-revela-pase-de-batalla-y-nuevos-trajes/",
    juegos: ["marvel-tokon-fighting-souls"]
  },
  {
    id: "kingdom-hearts-iv-2027",
    fecha: "2026-08-17",
    categoria: "ANUNCIOS",
    titulo: "KINGDOM HEARTS IV SALE A FINES DE 2027",
    texto: "Square Enix puso fecha a Kingdom Hearts IV: finales de 2027. En el mismo anuncio se confirmó una serie de anime original de la saga. La colección de los juegos anteriores, esa sí, sigue en pie para el 8 de octubre.",
    fuente: "https://www.gematsu.com/",
    juegos: ["kingdom-hearts-collection"]
  },
  {
    id: "netflix-cierra-night-school-2026",
    fecha: "2026-08-14",
    categoria: "ANUNCIOS",
    titulo: "NETFLIX CIERRA NIGHT SCHOOL, EL ESTUDIO DE OXENFREE",
    texto: "Netflix cierra Night School Studio, el estudio de Oxenfree, y Moonloot Games. Es otro capítulo del repliegue de la compañía en videojuegos: había comprado Night School en 2021, cuando arrancaba su apuesta por el sector.",
    fuente: "https://www.gematsu.com/",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/388880/library_600x900.jpg",
    juegos: []
  },
  {
    id: "ps-plus-catalogo-agosto-2026",
    fecha: "2026-08-12",
    categoria: "SUSCRIPCIONES",
    titulo: "EL CATÁLOGO DE PS PLUS DE AGOSTO SUMA HELLDIVERS 2",
    texto: "Entran al catálogo de PlayStation Plus Helldivers 2, Kingdom Come: Deliverance 2, Vampire Survivors y Hell is Us, entre otros. Ojo con la diferencia: estos no son los juegos mensuales, que se reclaman y quedan para siempre, sino el catálogo de los planes Extra y Deluxe, que se puede jugar mientras dure la suscripción y mientras el juego siga ahí. Ninguno es un estreno: los cuatro ya estaban a la venta desde antes.",
    fuente: "https://blog.latam.playstation.com/",
    imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/library_600x900.jpg",
    juegos: []
  },
  {
    id: "direct-fire-emblem-agosto-2026",
    fecha: "2026-08-04",
    categoria: "EVENTOS",
    titulo: "UN DIRECT ENTERO PARA FIRE EMBLEM: FORTUNE'S WEAVE",
    texto: "Nintendo le dedicó veinte minutos a un solo juego. Se supo que la historia arranca con cuatro héroes compitiendo en los Juegos Heroicos de Dagsion, pero que el protagonista real es un héroe sin nombre que Sothis invoca cinco años en el futuro, con el mundo ya destruido, y que viaja al pasado para juntarlos. Se elige a uno de los cuatro y se puede cambiar de personaje sobre la marcha para ver las historias en paralelo. El combate es el de Three Houses, con una vuelta nueva: las Blaze Arts, ataques especiales que se pagan con vida propia en lugar de con durabilidad del arma. Sale el 17 de septiembre, solo en Switch 2.",
    fuente: "https://www.nintendo.com/us/nintendo-direct/8-4-2026/",
    juegos: ["fire-emblem-fortunes-weave"]
  },
  {
    id: "game-pass-agosto-2026",
    fecha: "2026-08-04",
    categoria: "SUSCRIPCIONES",
    titulo: "LO QUE ENTRA A GAME PASS EN AGOSTO",
    texto: "Diez juegos entre el 4 y el 18 de agosto. Dos llegan al servicio el mismo día que salen: Beast of Reincarnation el 4 y Monsters are Coming! el 6. Grounded 2 entra el 11 en formato Game Preview, pero sólo en Xbox y PC: su debut en PS5 es otra fecha y no tiene nada que ver con el servicio. Aparte, la beta de Gears of War: E-Day está disponible desde el 6 para Ultimate y PC Game Pass. Del otro lado, el 15 se van cuatro: Atlas Fallen, Aliens: Fireteam Elite, Firewatch y Menace.",
    fuente: "https://news.xbox.com/es-mx/",
    juegos: ["beast-of-reincarnation", "monsters-are-coming", "grounded-2", "gears-of-war-e-day"]
  },
  {
    id: "ps-plus-agosto-2026",
    fecha: "2026-07-28",
    categoria: "SUSCRIPCIONES",
    titulo: "BIG WALK ENTRA A PS PLUS EL MISMO DÍA QUE SALE",
    texto: "Los tres juegos mensuales de PlayStation Plus de agosto son Dying Light 2 Stay Human: Reloaded Edition, Big Walk y Signalis. Big Walk es el único de los tres que se estrena este mes: sale el 4 de agosto y entra al servicio ese mismo día, así que quien tenga la suscripción no lo paga aparte. Los otros dos son juegos que ya existían y se suman al catálogo.",
    fuente: "https://blog.latam.playstation.com/",
    juegos: ["big-walk"]
  }
];

if (typeof module !== "undefined" && module.exports) module.exports = NOTICIAS;
