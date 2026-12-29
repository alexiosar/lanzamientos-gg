// INTRODUCCIÓN DE LAS PÁGINAS DE MES
//
// Un párrafo propio arriba de la lista de /noviembre-2026 y las demás (no en las de cada
// consola, porque nombra juegos de todas). Existe desde el 02/10/2026: esas páginas eran
// sólo una lista de enlaces, y la búsqueda que reciben —"juegos que salen en noviembre"—
// pide que alguien diga qué es lo importante del mes. Con GTA VI en noviembre, esa
// respuesta vale más que la lista.
//
// Campos:
//   mes    "AAAA-MM"
//   intro  un párrafo que NOMBRA JUEGOS y días, como el intro de los recomendados. Sólo
//          datos que estén en datos/juegos.js; nada sobre el sitio.
//
// Se escribe en la rutina mensual al estrenar un mes, y se repasa si un juego nombrado
// cambia de fecha: el generador avisa si el texto nombra un juego que ya no está en ese
// mes. Un mes sin intro se genera igual, sin el párrafo.
// Comentarios dentro del arreglo no: el lector de Python no los acepta.

const MESES_INTRO = [
  {
    mes: "2026-06",
    intro: "El cierre de junio trajo uno de los puntajes más altos del año: el 24 salió Deltarune: Chapter 5 en Switch 2 y PS5, con 96 en la crítica, y el 25 llegó Star Fox, el remake de Star Fox 64 para Switch 2, con 81. Esa misma semana salieron The Necromancer's Tale, con 77, Gecko Gods, con 73, y el 30 Momento, con 78, en las cuatro consolas."
  },
  {
    mes: "2026-07",
    intro: "Julio tuvo 88 lanzamientos. Entre los estrenos, lo mejor puntuado fue DOOM: The Dark Ages | Revelations, con 91, el 7; después vinieron DENSHATTACK!, con 88, y The Mermaid Mask, con 85. El 9 coincidieron Assassin's Creed Black Flag Resynced y Granblue Fantasy: Relink – Endless Ragnarok, los dos con 83, y en Switch 2 Rhythm Heaven Groove y Splatoon Raiders sacaron 82. El 28 llegó Halo: Campaign Evolved, con 80, también en PS5. Entre las versiones nuevas de juegos que ya existían, Dispatch sacó 87 en Xbox y Star Ocean: The Second Story R 86 en Switch 2."
  },
  {
    mes: "2026-08",
    intro: "Agosto tuvo 63 lanzamientos y arrancó fuerte: el 4 salió Big Walk, el juego de caminar en cooperativo de los creadores de Untitled Goose Game, con 91. El 6 Marvel Tōkon: Fighting Souls sacó 85 en PS5, y el 27 coincidieron Metal Gear Solid: Master Collection Vol. 2, con 85, y Star Wars Zero Company, con 84. También fue un mes de llegadas a Switch 2: Lies of P el 6, Oblivion Remastered el 11 y Elden Ring el 28. Grounded 2 debutó en PS5 el 11, y Kynseed llegó a consolas con 89."
  },
  {
    mes: "2026-09",
    intro: "Septiembre fue el mes más cargado del año, con 112 lanzamientos. Entre los estrenos, lo mejor puntuado fue Trails in the Sky 2nd Chapter, con 90, seguido por Fire Emblem: Fortune's Weave y Well Dweller, con 89; Onimusha: Way of the Sword sacó 85, Control Resonant y The Blood of Dawnwalker 83, y Silent Hill: Townfall 81. Marvel's Wolverine se quedó en 75. Entre las versiones nuevas de juegos que ya existían, The Witcher 3 Remastered para Switch 2 y Maestro llegaron a 93."
  },
  {
    mes: "2026-10",
    intro: "Octubre trae más de cien juegos. Arrancó con Ace Combat 8: Wings of Theve, que debutó con 88 en la crítica, y el 6 siguen Gears of War: E-Day, Star Wars: Galactic Racer y la colección de Kingdom Hearts, que en Switch 2 llega el 8. El 15 sale Castlevania: Belmont's Curse, el 22 Final Fantasy Resonance y Nintendo Switch Sports Resort, el 23 Call of Duty: Modern Warfare 4, y el 29 cierran Phantom Blade Zero y la remasterización de The Wolf Among Us."
  },
  {
    mes: "2026-11",
    intro: "Noviembre gira alrededor de un solo día: el 19 sale Grand Theft Auto VI en PS5 y Xbox, después de dos retrasos. Antes, el 5 es el turno de Switch 2, con la nueva versión de The Legend of Zelda: Ocarina of Time, Stellar Blade y Guardians of the Galaxy el mismo día. El 10 sale Football Manager 27 y el 12 llegan a Switch 2 Metaphor: ReFantazio y Pikmin 4 con la Academia Dandori. El 3 abre el mes la remasterización de Godzilla: Destroy All Monsters Melee."
  },
  {
    mes: "2026-12",
    intro: "Diciembre arranca cargado: el 3 coinciden Rayman Legends Retold, Dragon Quest Monsters: El Reino Marchito, la edición de Switch 2 de Xenoblade Chronicles 3 y SOMBRAS: Negative Frames, y el 4 Monster Hunter Wilds llega a Switch 2. El 10 es el día más fuerte del mes, con El profesor Layton y el Nuevo Mundo a vapor, Attack on Titan 3 y Stage Tour, el regreso de los juegos de guitarra de plástico de la mano de los creadores de Guitar Hero. Los últimos estrenos del año son Blightstone, un roguelike táctico, el 28 en PS5, PS4, Xbox y Switch, y Ghost Keeper, el 29 en Xbox."
  },
  {
    mes: "2027-01",
    intro: "Enero de 2027 tiene su semana fuerte a mitad de mes: el 14 salen Danganronpa 2x2 y Terranigma, el clásico de rol de Super Nintendo que vuelve por primera vez desde 1995, y el 15 llegan Stranger Than Heaven (lo nuevo del estudio de Like a Dragon), Ananta (el mundo abierto gratuito de NetEase) y Titan Quest II. El 21 vuelve Broken Sword con la versión renovada de Las Fuerzas del Mal. El cierre es el 28, con Until Dawn 2 en PS5, Metroid Ravenous en Switch 2, Tropico 7 y Fate/EXTRA Record."
  },
  {
    mes: "2027-02",
    intro: "Febrero de 2027 es de los meses más fuertes del año. El 23 llega Fable a Xbox y PS5, y antes, el 4, salen Metro 2039 y Romancing SaGa 3: Destinies United, y el 12 Tomb Raider: Legacy of Atlantis. El 18 es el turno de Persona 4 Revival, y el 25 cierran Warhammer 40,000: Dark Heresy, que iba a salir en enero, la edición de Switch 2 de Hyrule Warriors: La era del cataclismo y Atelier Karia."
  },
  {
    mes: "2027-03",
    intro: "Marzo de 2027 arranca fuerte: el 4 salen Wo Long 2: Wings of Ember, Trine 6: Together in Time y Eternal Anima, y el 5 Gundam Rogue Orbit. El 8 es el turno de Clutch, el juego de autos en mundo abierto del director de Forza Horizon 5, el 9 llega Grave Seasons, un simulador de granja con un asesino serial sobrenatural suelto en el pueblo, y el 11 salen The Talos Principle 3 y Road Kings. El 18 es la fecha grande de Switch 2: The Duskbloods, lo nuevo de FromSoftware. Un día después sale la Anniversary Edition de Resident Evil Requiem, con la historia nueva Ecos de Spencer."
  },
  {
    mes: "2027-04",
    intro: "Abril de 2027 arranca el 2 con Spyro: A Realm Beyond, de Toys for Bob. El 7 sale EXODUS, el RPG de ciencia ficción de Archetype Entertainment, y el 8 Final Fantasy VII Revelation en PS5, Xbox y Switch 2. El 21 llega Melty Blood: Twi-Lumina, el 23 vuelve Mega Man con Dual Override, en el que también se juega con Proto Man, y el cierre es fuerte: el 27 sale Injustice 3 y el 29 Lords of the Fallen II."
  },
  {
    mes: "2027-05",
    intro: "Mayo de 2027 gira alrededor del 20, cuando sale God of War: Laufey en PS5, con la madre de Atreus como protagonista. Antes, el 13, llegan dos de Nippon Ichi y NIS America: The Grimm Reapress and the Drearytale Monster y The Eminence in Shadow: Phantom Echoes, el roguelite del anime. Al final del mes, el 27 sale Back 4 Blood 2 y el 28 Sword & Fairy: The Twin Blades, el remake de un clásico del rol chino."
  }
];

if (typeof module !== "undefined" && module.exports) module.exports = MESES_INTRO;
