# LANZAMIENTOS.LAT

Calendario de lanzamientos de videojuegos en español para PS5, PS4, Xbox, Switch y Switch 2.
Sitio 100% estático: HTML, CSS y JavaScript puro, sin frameworks ni proceso de build.

**Dominio:** https://lanzamientos.lat
**Contacto:** contacto@lanzamientos.lat (Email Routing de Cloudflare, reenvía a la casilla personal)

## Índice

<!-- Se mantiene a mano: no lo genera ningún script. Al agregar o renombrar un `##` o un
     `###` hay que sumar o corregir su línea acá.

     Las anclas son las que arma GitHub solo: minúsculas, sin puntuación, los espacios pasan
     a guiones y **los acentos se conservan**. Ojo con dos casos que parecen erratas y no lo
     son: lo que se borra deja su espacio, así que "Pendientes / ideas" da
     `pendientes--ideas` y "con `${...}` en" da `con--en`, los dos con guión doble.

     Para comprobarlas sin adivinar, se le pasan los encabezados a la API de GitHub y se leen
     los id que devuelve:
         grep -E '^#{2,3} ' README.md | grep -v '^## Índice' > /tmp/t.md
         python3 -c "import json;print(json.dumps({'text':open('/tmp/t.md').read()}))" > /tmp/p.json
         curl -s -X POST https://api.github.com/markdown --data @/tmp/p.json \
           | grep -o 'id="user-content-[^"]*"'
-->

- [Estructura del proyecto](#estructura-del-proyecto)
- [Cómo agregar un juego](#cómo-agregar-un-juego)
  - [Fuentes de datos habituales](#fuentes-de-datos-habituales)
  - [El resumen de la crítica (campo `critica`)](#el-resumen-de-la-crítica-campo-critica)
  - [Carátulas (campo `imagen`)](#carátulas-campo-imagen)
  - [Qué entra al calendario y qué no (regla decidida el 13/08/2026)](#qué-entra-al-calendario-y-qué-no-regla-decidida-el-13082026)
  - [Un juego que sale en varias fechas (regla decidida el 01/08/2026)](#un-juego-que-sale-en-varias-fechas-regla-decidida-el-01082026)
  - [Y el mismo juego cargado dos veces (regla decidida el 26/08/2026)](#y-el-mismo-juego-cargado-dos-veces-regla-decidida-el-26082026)
  - [Si se borra o se renombra un juego, va un redirect](#si-se-borra-o-se-renombra-un-juego-va-un-redirect)
  - [Después de CUALQUIER cambio en datos/juegos.js](#después-de-cualquier-cambio-en-datosjuegosjs)
- [Funcionalidades](#funcionalidades)
  - [Una página por mes (`/septiembre-2026`, desde el 01/09/2026)](#una-página-por-mes-septiembre-2026-desde-el-01092026)
  - [Recomendados del mes (`/recomendados`, desde el 31/08/2026)](#recomendados-del-mes-recomendados-desde-el-31082026)
  - [Los meses pasados tienen su página (`/mejores-juegos-agosto-2026`, desde el 08/09/2026)](#los-meses-pasados-tienen-su-página-mejores-juegos-agosto-2026-desde-el-08092026)
  - [Mis juegos (`/mis-juegos`, desde el 02/09/2026)](#mis-juegos-mis-juegos-desde-el-02092026)
- [Difusión: RSS y datos abiertos](#difusión-rss-y-datos-abiertos)
- [SEO y redes](#seo-y-redes)
  - [Los títulos de las fichas apuntan a la cola larga (decidido el 17/08/2026)](#los-títulos-de-las-fichas-apuntan-a-la-cola-larga-decidido-el-17082026)
- [Lo que comparten los scripts vive en comun.py (desde el 02/09/2026)](#lo-que-comparten-los-scripts-vive-en-comunpy-desde-el-02092026)
  - [Y `norm()`, que eran DOS funciones con el mismo nombre](#y-norm-que-eran-dos-funciones-con-el-mismo-nombre)
- [El menú y el pie se tocan en un solo lugar (desde el 02/09/2026)](#el-menú-y-el-pie-se-tocan-en-un-solo-lugar-desde-el-02092026)
- [Nunca dejar URLs con `${...}` en el JavaScript](#nunca-dejar-urls-con--en-el-javascript)
- [URLs limpias (importante)](#urls-limpias-importante)
- [Deploy](#deploy)
- [Mantenimiento](#mantenimiento)
- [Desarrollo local](#desarrollo-local)
- [Pendientes / ideas](#pendientes--ideas)
  - [Ideas del usuario del 27/08/2026 (sin empezar)](#ideas-del-usuario-del-27082026-sin-empezar)

## Estructura del proyecto

```
├── index.html                  Página principal (calendario)
├── css/style.css               Todos los estilos (temas oscuro y claro)
├── js/main.js                  Lógica del calendario: filtros, buscador, fichas, modal
├── js/favoritos.js             La estrella y la lista guardada en el navegador (sin cuentas)
├── mis-juegos.html             Los juegos que guardó quien visita (noindex: es de cada uno)
├── datos/juegos.js             Base de datos: array JUEGOS con todos los lanzamientos
├── juegos/{id}.html            Fichas estáticas pre-generadas (una por juego, NO editar
│                               a mano: se regeneran con scripts/generar-fichas.py)
├── juegos/juego.html           Ficha dinámica (?id=) — solo fallback para links viejos
├── scripts/generar-fichas.py   Regenera las fichas estáticas desde juegos.js
├── noticias.html               Todas las novedades en una página (generada, NO editar a mano)
├── datos/noticias.js           Noticias que NO cuelgan de un lanzamiento (PS Plus, Directs…)
├── scripts/generar-noticias.py Regenera noticias.html mezclando juegos.js y noticias.js
├── acerca.html                 Página "Acerca de" (qué es el sitio, fuentes, independencia)
├── privacidad.html             Política de privacidad
├── terminos.html               Términos de uso
├── scripts/generar-feeds.py    Regenera rss.xml y la API pública (api/*.json)
├── rss.xml                     Feed de novedades (generado, no editar a mano)
├── api/juegos.json             API pública: calendario completo (generada)
├── api/proximos.json           API pública: próximos 30 días (generada)
├── api/openapi.yaml            Contrato de la API en OpenAPI 3.1. **Se escribe a mano**: si
│                               cambian los campos de juegos.js hay que actualizarlo (ver
│                               difusion/directorios-api.md para el chequeo)
├── _headers                    CORS abierto para /api/* (Cloudflare)
├── api.html                    Documentación de la API pública (enlace canónico: /api)
├── scripts/cargar-meta-trailers.py  Fecha de subida de cada trailer (para el marcado de video)
├── datos/trailers-meta.json    Caché de esas fechas. **Commitearla**: si se pierde hay que
│                               volver a bajar ~1 MB por trailer
├── scripts/comun.py           Lo que comparten varios scripts: leer juegos.js, noticias.js y
│                               recomendados.js, saber qué URL le toca a la selección de cada
│                               mes, y pasar títulos de MAYÚSCULAS a minúsculas respetando
│                               siglas y números romanos. **cargar_juegos() se importa de acá**
├── scripts/plantilla.py        Cabecera, menú, pie y script de tema de los 5 generadores.
│                               **Al tocar el menú va acá**, y también en las 9 páginas
│                               sueltas, que siguen con su copia a mano
├── scripts/novedades-steam.py  Lo que anuncian los estudios en Steam (juegos chicos)
├── scripts/verificar-lanzados.py  Juegos dados por lanzados que capaz no salieron
├── scripts/verificar-titulos.py   Mayúsculas de los títulos en redes contra el nombre de Steam
├── scripts/verificar-proximos.py  Los próximos 14 días contra las tiendas de Xbox y Nintendo
├── scripts/buscar-eshop.py     Consulta la eShop: por nombre o todo lo que sale en un rango de fechas
├── scripts/buscar-youtube.py   Busca videos, verifica ids con oEmbed y lista lo último de un canal
├── scripts/buscar-xbox.py      Consulta el catálogo de Xbox por API: existencia y fecha
├── scripts/verificar-enlaces.py  Chequea que las carátulas y trailers cargados sigan vivos
├── scripts/verificar-duplicados.py  Juegos cargados dos veces con id distinto
├── scripts/verificar-estimados.py  Fechas estimadas vencidas (corre en la diaria)
├── scripts/verificar-favoritos.py  Que la estrella siga enchufada (corre en la diaria)
├── datos/recomendados.js       La selección del mes, elegida a mano, más los meses cerrados
│                               en `anteriores`
├── scripts/generar-recomendados.py  Genera recomendados.html y una
│                               mejores-juegos-{mes}-{año}.html por cada mes ya cerrado
├── datos/suscripciones.js      PS Plus y Game Pass de cada mes, tanda por tanda
├── datos/meses.js             el párrafo de introducción de cada página de mes
├── scripts/generar-suscripciones.py  Genera /ps-plus-{mes}-{año} y /game-pass-{mes}-{año}
├── scripts/generar-meses.py    Genera una página por mes (/septiembre-2026…) y, desde el
│                               29/09/2026, una por consola y mes (/ps5-octubre-2026…)
├── scripts/post-diario.py      Arma el texto del posteo diario para X y Bluesky (no publica)
├── scripts/cargar-duraciones.py  Carga el campo `duracion` desde HowLongToBeat
├── scripts/generar-imagenes-redes.py  Regenera el avatar y la portada de los perfiles
├── redes/avatar.png            Avatar de @lanzamientoslat (400x400, generado)
├── redes/portada.png           Portada de los perfiles (1500x500, generada)
├── difusion/                   Material de difusión (PR a directorios, textos). No es del sitio.
├── scripts/generar-sitemap.py  Regenera sitemap.xml a partir de juegos.js
├── scripts/indexnow.py         Le avisa a Bing qué páginas cambiaron (corre solo en GitHub)
├── .github/workflows/indexnow.yml  Lo que dispara indexnow.py después de cada push
├── 268948e60a030fa62a9b7d59abd94aaa.txt  Clave de IndexNow. Es pública a propósito: no borrar
├── sitemap.xml                 Mapa del sitio para Google (generado, no editar a mano)
├── datos/lastmod.json          Huella y fecha de cambio de cada URL. **Commitearlo**: si se
│                               pierde, todas las fechas del sitemap se resetean al día que
│                               se regenere y el sitemap miente hasta que el contenido cambie.
├── robots.txt                  Permite indexación y declara el sitemap
├── 404.html                    Página de error propia (sugiere juegos parecidos al slug).
│                               Requiere "not_found_handling": "404-page" en wrangler.jsonc:
│                               sin eso Cloudflare devuelve un 404 vacío.
├── favicon.svg                 Ícono del sitio (pestañas y favoritos)
├── og-image.png                Imagen que aparece al compartir el link en redes (1200x630)
├── worker/index.js             Worker de Cloudflare: sólo atiende /votos ("¿LO VAS A JUGAR?")
├── js/votos.js                 Los tres botones de la ficha y sus barras de resultado
├── .assetsignore               Deja el código del Worker fuera de los archivos públicos
└── wrangler.jsonc              Configuración de deploy en Cloudflare (assets + Worker de votos)
```

## Cómo agregar un juego

Editar `datos/juegos.js` y agregar un objeto al array `JUEGOS`:

```js
{
  id: "nombre-del-juego",        // único, en minúsculas con guiones (se usa en la URL)
  titulo: "NOMBRE DEL JUEGO",    // en mayúsculas
  fecha: "2026-07-15",           // formato AAAA-MM-DD
  relanzamiento: null,           // opcional: para ports/re-lanzamientos, aclara dónde ya
                                 // está el juego, ej: "En PC desde 2024" (se muestra ↺ bajo la fecha)
  duracion: null,                // opcional: horas según HowLongToBeat,
                                 // ej: "28,5 h (historia) · 58,5 h (completo)"
  estimado: true,                // opcional: juego anunciado sin día confirmado.
  fechaEstimada: "OCTUBRE 2026", // `fecha` debe ser el ÚLTIMO día del mes (ancla de orden);
                                 // se muestra en un bloque "SIN FECHA CONFIRMADA" al final
                                 // del mes, sin cuenta regresiva ni botón de agendar.
  plataformas: ["PS5", "XBOX", "SWITCH2", "SWITCH", "PS4"],  // las que correspondan
  genero: ["ACCION", "RPG"],     // los filtros de género se generan solos
  desarrollador: "ESTUDIO",
  descripcion: "Texto normal en minúsculas...",
  trailer: "https://youtube.com/embed/XXXXXXX",   // formato /embed/, no /watch — o null:
                                                  // el botón VER TRAILER se oculta solo
  gameplay: {                    // opcional: un youtubero hispano jugándolo (ver abajo)
    video: "https://youtube.com/embed/XXXXXXX",
    canal: "L0k0hGaming",
    canalUrl: "https://www.youtube.com/@l0k0hgaming"
  },
  metacritic: null,              // número (ej: 82) o null; lo baja y lo refresca actualizar.py
  metacriticUsuarios: null,      // puntaje de los usuarios, de 0 a 10 (ej: 2.6); ídem
  metacriticVotos: null,         // sobre cuántos votos se calculó ese puntaje; ídem
  critica: "...",                // opcional: resumen propio de lo que dijo la prensa
  // metacriticSlug: "..."       // sólo si el id NO es el slug de Metacritic (ver abajo)
  imagen: null,                  // URL de carátula o null (ver abajo)
  noticias: [                    // opcional: se puede omitir el campo entero
    {
      fecha: "2026-07-10",
      titulo: "TÍTULO CORTO EN MAYÚSCULAS",
      texto: "Detalle de la noticia en texto normal."
    }
  ],
  gamepass: false,               // true muestra el badge GAME PASS
  psplus: false,                 // true muestra el badge PS PLUS
  alta: "2026-08-07"             // día que entró al calendario; lo sella actualizar.py solo
}
```

Todos los campos opcionales (`metacritic`, `imagen`, `noticias`, `trailer`) se ocultan solos
si están en `null` o ausentes — no rompen nada.

### Fuentes de datos habituales

- **Lista de lanzamientos**: releases.com (bloquea robots: para cargarlo con Claude hace
  falta la extensión de Chrome, o copiar y pegar la lista). Filtrar: solo consolas; sin
  parches de temporada ni packs de contenido.

  **Las reediciones retro sí entran** (decidido el 25/08/2026). Arcade Archives, Console
  Archives, EGGCONSOLE y las líneas parecidas sacan un juego casi todas las semanas, y durante
  un tiempo se las dejó afuera por volumen. Se cambió de opinión con los datos de Search
  Console en la mano: son juegos de consola, con fecha y precio, sobre los que **nadie escribe
  en español**, que es exactamente donde el sitio convierte. Son unas cincuenta páginas al año
  sin competencia. Se cargan como cualquier otro juego, con `relanzamiento` aclarando de qué
  año es el original.

  **Sólo de acá en adelante** (decidido el 24/09/2026). Entre junio y septiembre salieron
  unas cuarenta que nunca se cargaron. El usuario decidió no ir a buscarlas: se cargan las
  que salgan desde el 24/09, que es cuando la regla empezó a cumplirse de verdad. El barrido
  semanal no tiene que marcar como faltantes las anteriores a esa fecha.

  Salen casi siempre los jueves, y la PS Store y la tienda de Xbox las publican **el mismo
  día**, no antes. Por eso se cargan en la rutina diaria del jueves, cuando ya tienen ficha y
  carátula. La eShop suele tardar más, así que la versión de Switch 2 puede quedar para
  después, anotada en la tabla de pendientes.
- **Descripción en español, géneros y desarrollador**: API de Steam
  (`store.steampowered.com/api/appdetails?appids=NUMERO&l=spanish`). La descripción de la
  tienda es **materia prima, no texto final**: se reescribe con las reglas de la sección
  "Las descripciones ya no se copian de la tienda".
- **Carátulas**: CDN de Steam (ver abajo) o, para exclusivos de Nintendo, la API de búsqueda
  de la eShop europea (`searching.nintendo-europe.com`, campo `image_url_sq_s`).
- **Trailers**: búsqueda en YouTube (`youtube.com/results?search_query=NOMBRE+official+trailer`
  responde a peticiones con User-Agent de navegador; el primer resultado está en el JSON
  embebido como `videoRenderer`). Validar siempre que el título del video corresponda al
  juego antes de cargar el ID. Los videos de Steam ya no sirven: son streaming DASH/HLS,
  no reproducibles en un iframe.
- **Gameplays en español** (campo `gameplay`, ver más abajo): el RSS de cada canal,
  `youtube.com/feeds/videos.xml?channel_id=UC...`, devuelve los últimos 15 videos con id,
  título y fecha, sin clave ni límite. El `channel_id` sale de la página del canal
  (`externalId":"UC...` en el HTML, pidiéndolo con User-Agent de navegador), y de ahí
  también el handle `@` para `canalUrl`. Para juegos más viejos que esos 15 videos hay que
  ir a la búsqueda, igual que con los trailers.
  **Validar siempre con oEmbed** antes de cargar nada:
  `youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json` devuelve el
  título y el canal reales, que es la única forma de confirmar que el id no quedó pegado de
  otro video. Anda desde `curl` aunque youtube.com esté bloqueado en el navegador.
- **Duración**: HowLongToBeat, con `python3 scripts/cargar-duraciones.py --aplicar`.
  Ya no hace falta cargarla a mano. El buscador de HLTB bloquea peticiones ingenuas, pero
  su propia web usa un protocolo público de dos pasos que el script replica: pide un token
  a `/api/bleed/init` y con él hace un POST a `/api/bleed`. Solo carga el resultado cuando
  el título coincide en un 82% o más, así que no mete la duración de otro juego; lo que
  queda por debajo lo lista como dudoso y no lo toca.
  **Si algún día devuelve 403 en todo**, el endpoint rotó: hay que mirar los chunks de
  `/_next/static/` en howlongtobeat.com, buscar la llamada `fetch` de la búsqueda y
  actualizar `init()` y `buscar()` en el script.
  Solo tiene sentido para juegos ya jugados en alguna plataforma (lanzados o ports); los
  estrenos no tienen datos, y los MMO dan cifras engañosas (Final Fantasy XIV está en la
  lista `EXCLUIDOS` del script por eso).
- **Puntajes**: Metacritic (solo puntajes reales de Metacritic, no OpenCritic). Las páginas
  `metacritic.com/game/SLUG/` responden a peticiones con User-Agent de navegador; el
  Metascore está en el campo `"ratingValue"` del JSON-LD embebido. Los indies chicos suelen
  quedar "TBD" (necesitan al menos 4 reseñas de críticos para tener puntaje).

  **El puntaje de usuarios** (campo `metacriticUsuarios`, de 0 a 10) sale de la misma página,
  del `data-testid="global-score-value"` que viene después del encabezado `User score`.
  Ojo con dos trampas, las dos ya resueltas en `actualizar.py` pero fáciles de volver a pisar:

  1. **Los dos puntajes usan el mismo `data-testid`**, primero el de crítica y después el de
     usuarios. Hay que anclarse en el encabezado y buscar sólo en la ventana que le sigue: si
     un juego no tiene votos, en su bloque no hay ningún valor y la búsqueda sigue de largo
     hasta el Metascore de más abajo. Así The Sinking City 2 devolvía 79, su nota de prensa.
  2. **El slug puede ser de otro juego.** `final-fantasy-xiv-online` es el lanzamiento fallido
     de 2010 (49 de crítica, 3.9 de usuarios), no A Realm Reborn, que es lo que llega a
     Switch 2. Antes de creerle a una página se compara su Metascore con el que ya tenemos
     guardado: si difieren en más de 15 puntos es otro juego y se descarta con un aviso. Para
     esos casos está el campo opcional **`metacriticSlug`**, que apunta al slug correcto
     (FFXIV usa `final-fantasy-xiv-online-a-realm-reborn`).

  **Con pocos votos, el puntaje de usuarios no se muestra** (desde el 18/08/2026). Metacritic
  publica el número sin decir sobre cuántos votos se calculó, y un 6.8 sacado de nueve votos al
  lado de un 73 de la prensa aparenta una controversia que no existe: cualquiera lo mueve. Por
  eso se guarda también `metacriticVotos` —del texto "Based on N User Ratings" de la misma
  página— y `generar-fichas.py` oculta el badge por debajo de `MIN_VOTOS` (hoy 20). Al 18/08/2026
  eso deja 41 puntajes a la vista y esconde 23. Cuando se muestra, el conteo va en el `title`
  del badge.

  **Ojo con confundir votos con reseñas escritas**: el endpoint de reseñas devuelve sólo las
  que tienen texto —Voidtrain tenía 5— mientras que el puntaje se calcula sobre todos los votos
  —21 en ese mismo caso—. El número que vale para decidir si un puntaje significa algo es el
  segundo.

  **Los puntajes se refrescan, no se congelan** (desde el 18/08/2026). Hasta ese día el de
  crítica se bajaba una sola vez y quedaba fijo para siempre; al agregar el de usuarios se vio
  que 39 de 82 se habían movido, algunos mucho: Palworld estaba en 86 y hoy es 78, Deltarune
  Chapter 5 estaba en 86 y hoy es 96. Un puntaje viejo en un sitio que se vende por exacto es
  igual de malo que una fecha vieja. Como la página ya se pide para el puntaje de usuarios, el
  refresco no cuesta ni un pedido más. Se sigue refrescando hasta 90 días después del
  lanzamiento (`DIAS_REFRESCO`): el de crítica se planta a los pocos días, pero el de usuarios
  se mueve durante semanas, que es justo cuando pasan las review bombs.

  Las noticias que dicen "debuta con 87" **no se corrigen** cuando el puntaje se mueve: eran
  ciertas el día que se escribieron y así se leen.

### El resumen de la crítica (campo `critica`)

Dos o tres frases en español contando qué elogia y qué le reprocha la prensa a un juego,
escritas **leyendo las reseñas**, no copiándolas. Sale en la ficha, arriba de las novedades.

**Las ediciones nuevas de un juego viejo llevan el puntaje del original, con la aclaración**
(decidido por el usuario el 06/11/2026). Elden Ring en Switch 2 muestra el 96 de PS5 de 2022 y
la crítica empieza diciendo "Las reseñas son de la versión de PS5 de 2022". Si la edición
principal está en el calendario, la crítica NO se copia: va una versión corta y propia ("El
puntaje es el de la versión de PS5, que salió en julio: ..."), ver "Un juego que sale en
varias fechas". En los dos casos va `metacriticSlug` con la
dirección del original, porque el id de la ficha tiene sufijo (`-switch-2`, `-xbox`…) y en
Metacritic no existe. Ese día se cargaron así 23 ediciones. Si Metacritic después le abre
página propia a la edición, como hizo con el remake de Ocarina of Time
(`the-legend-of-zelda-ocarina-of-time-2026`), se cambia el slug. **Al cargar una edición con
sufijo, poner `metacriticSlug` desde el alta**: sin él, `actualizar.py` no encuentra la página.

**Va después de `metacriticUsuarios` y `metacriticVotos`, nunca entre ellos y `metacritic`.**
Hasta el 05/11/2026 se cargaba pegado a `metacritic:`, y `actualizar.py`, que buscaba el
puntaje de usuarios justo en esa posición, escribía uno nuevo y dejaba el viejo más abajo: 53
fichas terminaron con dos `metacriticUsuarios`, y como en JavaScript gana el último, unas 30
mostraban "sin puntaje" teniendo uno. Ese día se limpiaron y el script pasó a borrar todos
los de la ficha antes de escribir el suyo, así que el orden ya no rompe nada, pero conviene
respetarlo.

**Por qué escrito y no copiado** (decidido el 18/08/2026): copiar los extractos de Metacritic
o las reseñas de sus usuarios tiene tres problemas. Los extractos los redacta Metacritic y las
reseñas de usuarios las escriben personas, y sus términos prohíben reproducirlas: hoy les
tomamos un número, que es un dato, y copiar texto sería republicar su contenido. Nadie lo
mantendría, porque son 337 juegos a mano. Y sobre todo haría daño donde más duele: el problema
del sitio es autoridad —posición media 27,7—, y texto copiado de otro lado en cientos de fichas
es exactamente el patrón que Google clasifica como contenido raspado. Un resumen propio en
español, en cambio, no existe en ningún otro lado.

**Cómo se escribe uno.** Las reseñas se leen del backend de Metacritic, que devuelve JSON
limpio con medio, nota y extracto, de a 10 por pedido:

```
https://backend.metacritic.com/reviews/metacritic/critic/games/SLUG/web
  ?offset=0&limit=10&filterBySentiment=all
  &componentName=x&componentDisplayName=x&componentType=ReviewList
```

Cambiando `critic` por `user` salen las de los jugadores, que son las que explican una brecha
como la de EA Sports College Football 27 (77 de prensa contra 2.6 de jugadores). Hay que
paginar con `offset`: la página ordena por nota descendente, así que las primeras diez son
siempre las mejores y sin paginar el resumen sale falseado hacia lo bueno.

Reglas del texto: nada de citas textuales ni de nombres de medios salvo que agreguen algo;
se cuenta el consenso, y **siempre el reparo además del elogio**, que es lo que lo hace útil.
Cuando la brecha con los jugadores es grande, se explica de dónde sale. No se ponen números de
puntaje adentro del texto: se mueven solos y dejarían el resumen viejo.

Si algún día se quiere una cita textual, que sea de crítica y nunca de usuarios, de una línea,
entre comillas, con el nombre del medio y enlace a **su** reseña, no a Metacritic.

**Un juego partido en varias entradas lleva el mismo resumen en todas**, aunque alguna no tenga
puntaje todavía: The Relic: First Guardian está tres veces en el calendario —PS5, Xbox y
Switch 2— y las reseñas son del mismo juego. Si más adelante alguna edición se reseña aparte y
sale distinta, ahí se separan los textos.

### El gameplay en español (campo `gameplay`, desde el 07/09/2026)

El trailer oficial lo hizo la editora para vender: tres segundos por escena, todo en su mejor
momento y nunca la parte aburrida. Para decidir si un juego te gusta hace falta verlo jugado
de verdad, y en español. Eso es lo que va abajo del trailer, en el bloque **GAMEPLAY EN
ESPAÑOL**, con el nombre del canal y el enlace.

**Es material de otro y se acredita siempre.** El bloque no existe sin el crédito visible y sin
el enlace al canal. La cuenta cierra para los dos lados: el sitio le da al lector el video que
le falta, y el canal se lleva las reproducciones y un enlace permanente. Los canales de
gameplay largo viven de que los compartan, así que esto es exactamente lo que piden.

**Qué video se elige, por orden:**

1. **El primero de la serie, no el que salga primero en la búsqueda.** Los canales que suben
   un juego entero lo parten en directos numerados. Va el `#1` —el de "Impresiones / Primeros
   Pasos"— porque desde ahí YouTube ofrece el resto. Linkear la parte 4 arranca al lector con
   spoilers y sin contexto.
2. **Que sea gameplay comentado, no reseña ni reacción.** Un canal puede tener las tres cosas
   sobre el mismo juego y los títulos se parecen. Si el video es alguien opinando sobre un
   trailer, no sirve.
3. **Español, y mejor si es un canal que ya nombramos.** Al 08/09/2026:

   | Canal | Handle / id | Qué cubre |
   |---|---|---|
   | L0k0hGaming | `@l0k0hgaming` · `UCHybEMsTlz5LLR7MxOOfGjw` | **Primera opción siempre.** Sube juegos enteros en directo y tiene casi todo lo grande. De los 8 recomendados de agosto tenía 6. |
   | Puerta al Sótano | `@Dan-PuertaAlSotano` · `UCWDq7BN8dlM-15JrrabxmTg` | Lo de Nintendo, con gameplay comentado |
   | Arándana | `@Arandana` · `UCOJMH2to2lRy8S8L1RMiKKA` | Directos numerados, mucho Switch 2 y retro |
   | Shinbu | `@ShinbuIE` · `UCXmjsTNeeBF5ZFjUmcFSDZQ` | Captain Tsubasa / Supercampeones, es su especialidad |
   | alexelcapo | `UCdRx6BjmUwdP7pfGIYPRHaQ` | Directos de lo grande |

   Caith_Sith (`UCQrWS87-KWTTEpEl7sp_KjA`) **no** sirve: es de reacciones y opinión, y su
   canal de partidas, Caith Plays, no sube nada desde septiembre de 2025.

   Fuera de esos, cualquier canal hispano con un "Juego Completo" decente — **pero mirarle la
   descripción del canal antes.** El 08/09/2026 DarkPlayer GamingTV aparecía primero para dos
   juegos con títulos que decían "Gameplay Español Parte 1", y su propia descripción aclara
   "gameplays… sin comentarios mayormente". Un gameplay mudo incumple el punto 2 y el bloque
   se llama GAMEPLAY EN ESPAÑOL justamente por la voz.

   **Las búsquedas van con `scripts/buscar-youtube.py`**: `"texto"` para buscar,
   `--canal UCHybEMsTlz5LLR7MxOOfGjw` para ver lo último de L0k0h, y `--verificar ID` antes de
   cargar cualquier video.

   **Truco para encontrar comentados:** buscar los que YouTube marca como "Transmitido". Un
   directo siempre tiene a alguien hablando, y además suele venir numerado, así que resuelve
   el punto 1 al mismo tiempo.
4. **Sólo juegos ya lanzados.** Antes del estreno no hay gameplay real, sólo demos y previews
   que después no se parecen a lo que sale.

**Se cargan primero en los recomendados del mes**, que son las fichas más visitadas. Poner uno
en los 376 juegos es trabajo manual sin vuelta: cada video hay que mirarlo para saber si es el
que corresponde. Al 08/09/2026 hay 13: los 8 de agosto y 5 de septiembre.

**Un mes cerrado se cubre entero de una sentada**, y es el mejor momento: los juegos ya
salieron, los canales ya subieron sus series completas y no hay que volver. Agosto se hizo así
el 08/09/2026 — seis búsquedas al canal de Loko y dos a mano para lo que no había jugado.

**Tanda del 11/11/2026: todos los juegos ya lanzados con 85 o más** (23, de Thronefall a
Titanium Court). Quedan 77 fichas con gameplay. Para los ports y ediciones vale un video de
cualquier versión, porque el juego es el mismo. DarkPlayer GamingTV se descartó otra vez para
Call of Duty: Modern Warfare 4 (sin comentarios); fue el directo de TATA. La próxima tanda
sigue por los de 80 a 84 (unos 65).

`verificar-enlaces.py` los revisa junto con los trailers, en su propia sección. Se caen más
seguido que los oficiales: un canal se pasa a privado, hace limpieza o le cae un strike, y el
video desaparece sin que nadie avise.

### Carátulas (campo `imagen`)

**La forma que queremos es 2:3 vertical**, que es la de las cajas y la que usa releases.com,
que normaliza todo a 200×300 en su propio CDN. Con tres formas distintas —vertical, apaisada
de 460×215 y cuadrada de Nintendo— las tarjetas quedan disparejas por más que el CSS ayude.

**Antes de ir a los bancos de arte, probar la tienda donde el juego sale.** Se pasó por alto
hasta el 02/09/2026: si Steam no tiene vertical se saltaba directo a SteamGridDB, que necesita
clave, y sin la clave a mano el juego se quedaba con la apaisada. Pero **Xbox publica arte 2:3
propio y no pide autenticación**:

```
https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=<STORE_ID>&market=US&languages=en-us&MS-CV=x.1
```

El `<STORE_ID>` es el código de la URL de la tienda (`.../games/store/shelldiver/9N51NR4GX891`).
En la respuesta, dentro de `LocalizedProperties[0].Images`, la que sirve es la de
`ImagePurpose: "Poster"`: viene en 1440×2160 o 720×1080, o sea 2:3 exacto. El servicio
redimensiona por query, así que conviene pedirla del tamaño del resto del sitio:

```
<uri>?w=600&h=900&format=jpg
```

Ojo con el `market`/`languages`: con `market=AR&languages=es-AR` la API devuelve un JSON sin
la clave `Products`. Con `market=US&languages=en-us` responde bien.

Esa misma respuesta trae `CMSVideos` con el tráiler, pero en DASH y HLS: el sitio embebe
YouTube o mp4 de Steam, así que no sirve tal cual.

**La PS Store no siempre ayuda:** en un juego anunciado y todavía sin salir sube capturas y
arte 16:9, y la caja recién cuando se acerca el lanzamiento. Aerial_Knight's Mr Freezy el
02/09/2026 tenía 41 imágenes en su ficha y las 41 eran 16:9.

Cuando la tienda no tiene vertical, la busca `scripts/caratulas-verticales.py` en SteamGridDB,
un banco de portadas subidas por la comunidad. **La clave va en `SGDB_API_KEY`, nunca en el
repo, que es público.** El 26/08/2026 esa pasada llevó las verticales de 168 a 251 de 361.

Dos reglas del buscador que salieron de revisar las primeras 118 a ojo, y conviene no
aflojarlas:

- **El nombre tiene que parecerse de verdad** (coincidencia exacta o 90% de similitud). La
  primera versión aceptaba que un nombre estuviera contenido en el otro, y The Caribou Trail
  se llevó la portada de un juego llamado «'the», porque "the" está adentro de
  "thecariboutrail".
- **Y el año tiene que cuadrar** con nuestra fecha o con lo que diga `relanzamiento`. Hay dos
  Star Fox en el banco, el de 1993 y el de 2026: sin mirar el año, el remake de Switch 2 se
  llevaba la caja original de Super Nintendo.

Con esas dos reglas quedan afuera los que tienen nombre de expansión o de edición —DOOM: The
Dark Ages Revelations, Disney Dreamlight Valley: Honeyglow Woods— porque el banco sólo tiene
el juego base. Está bien que queden afuera: se conserva la apaisada, que es del juego correcto.

**Antes de aplicar en masa, mirar las imágenes.** El script tiene `--json` para volcar lo que
encontró y armar una hoja de contacto; así aparecieron los dos errores de arriba.

Lo que SteamGridDB no encuentra lo busca `scripts/caratulas-igdb.py` en IGDB, que es una base
de datos y no un banco de arte: ahí cada expansión y cada edición tiene su ficha con su tapa,
que es justo lo que faltaba. Se autentica con una aplicación de Twitch —IGDB es de Twitch— y
las credenciales van en `IGDB_CLIENT_ID` e `IGDB_CLIENT_SECRET`, **nunca en el repo**. El
26/08/2026 cubrió 96 de los 110 que quedaban y las verticales llegaron a 347 de 361.

Hereda las dos reglas de nombre y año, con una diferencia: el año se compara contra todas las
fechas de la ficha y no contra la primera, porque IGDB guarda una por plataforma y en un port
la primera es la de PC de hace años.

Y suma una tercera regla propia: **la tapa tiene que ser más alta que ancha.** IGDB acepta
cualquier imagen en ese campo y algunas son iconos cuadrados, que recortados a 2:3 pierden un
tercio del alto y quedan peor que la apaisada que venían a reemplazar.

Ojo con la proporción, que no es idéntica: IGDB entrega 528x704, o sea 3:4, contra el 2:3 de
Steam. Se le recorta un 11% de ancho y en un arte de tapa no se nota, pero no es lo mismo.

**Los 8 que quedaban al 02/09/2026 no tienen arte en ningún lado, y está chequeado.** Vale la
pena dejarlo escrito porque desde afuera parece que falta correr algo:

| Juego | SteamGridDB | IGDB |
|---|---|---|
| route16r, flying-fire-shark-toaplan-arcade-garage, marupoyo-the-round-chicks-adventure, danger-mouse, power-racing-bundle-4, aerial-knights-mr-freezy | la ficha existe, **0 grids** en cualquier medida | sin resultados o icono cuadrado |
| spooky-spirit-shooting-gallery, sesame-street-amigos-y-risas | el banco devuelve **otro juego** (Spooky's Jump Scare Mansion, Sesame Street Sports) y el matcher lo rechaza bien | ídem |

Dos cosas que se descartaron ahí y conviene no volver a intentar:

- **No es el filtro de tamaño.** `mejor_grid()` pide `dimensions=600x900` y SteamGridDB también
  sirve 342x482 y 660x930, así que parecía que aflojando eso aparecían. No: se consultó sin
  filtro de medida y los seis primeros tienen **cero** grids de cualquier tamaño.
- **No es el matcher.** Los dos que sí tienen arte son homónimos, y rechazarlos es justo para
  lo que existe la regla del nombre.

Queda esperar a que la tienda publique la caja. Mr Freezy es el caso típico: PS5 sin salir, la
PS Store todavía con puras capturas 16:9 y Steam sin `library_600x900`.

Los que ni siquiera así aparecen se buscan a mano, y casi siempre es porque el nombre no
coincide: nosotros escribimos el título en castellano y la base lo tiene en inglés («El
Profesor Layton y el Nuevo Mundo a Vapor» es «Professor Layton and the New World of Steam»,
«Dragon Quest Monsters: El Reino Marchito» es «The Withered World»), o el editor le agrega un
subtítulo que nosotros no ponemos («Let's Sing ABBA» está como «Let's Sing Presents: Abba»).
Buscando el nombre en inglés aparecen enseguida. No conviene aflojar el matcher para cubrir
esto: la búsqueda a mano es de una vez y las reglas flojas meten portadas equivocadas.

**Las carátulas vienen en tres formas y no se pueden unificar** (al 11/08/2026: 146
verticales 2:3 de `library_600x900`, 145 apaisadas 460×215 de `header`, 24 cuadradas de la
eShop). Se probó conseguir la vertical de las 145 apaisadas: **solo 6 la tenían**. Steam
publica el arte vertical recién cuando la ficha de la tienda está completa, así que un indie
sin lanzar no la tiene en ningún lado.

Cómo lo trata el sitio, decidido el 11/08/2026:

- **Grilla, miniaturas y ficha**: se recorta (`object-fit: cover`). Las cuadrículas quedan
  parejas, a costa de que una apaisada muestre solo su franja central.
- **Destacado**: es uno solo por página, así que ahí la caja toma la proporción de la
  imagen y se ve entera. `formaCaratula()` en `js/main.js` deduce la forma por la URL y le
  pone la clase; el CSS tiene una caja por forma. En móvil, si es apaisada el bloque se
  apila (imagen arriba a lo ancho, texto abajo) porque al lado dejaba el título en 93px.

**Buscar SIEMPRE primero la vertical.** El orden es `library_600x900.jpg` → si da 404,
`header_image` de `appdetails`. El 11/08/2026 se cargaron 6 juegos con el header pudiendo
tener la vertical, porque el script tomó `header_image` sin probar la otra:

```
https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/<appid>/library_600x900.jpg
```

Vale la pena reintentarlo cada tanto sobre las que quedaron apaisadas: Steam publica la
vertical recién cuando la ficha de la tienda está completa, así que un juego que hoy no la
tiene puede tenerla cerca de su lanzamiento.


- **Juegos en Steam**: buscar el juego en store.steampowered.com, copiar el número de la URL
  (`store.steampowered.com/app/1290760/...` → `1290760`) y usar:
  `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/NUMERO/library_600x900.jpg`
  (carátula vertical). Si no existe (juegos muy nuevos), en la página del juego en Steam
  se puede copiar la URL del banner horizontal (`header.jpg`).
- **Exclusivos de Nintendo**: usar la imagen cuadrada de la ficha del juego en nintendo.com.
- **Exclusivos de PlayStation**: la ficha del juego en store.playstation.com trae varias imágenes
  de `image.api.playstation.com`. La que sirve es la **vertical de 2:3** —se reconoce midiéndolas:
  la buena da 764×1146 con `?w=600&thumb=false`, y las demás son 764×430 apaisadas—. Es fácil
  agarrar la apaisada sin darse cuenta, porque es la primera que aparece en la página.
- Sirve cualquier URL de imagen o un archivo local del proyecto.
- El sitio detecta solo la orientación: las verticales se muestran a 120px y las
  horizontales más anchas (230px) para que no queden diminutas.
- **Preferir siempre `library_600x900`.** Hoy 114 juegos la tienen, 107 usan la cápsula
  horizontal de Steam y 19 la cuadrada de la eShop. La vertical es la única que llena el
  marco 3/4 de la vista grilla sin recorte. Ojo: para los juegos que hoy usan `header.jpg`
  la vertical directamente no existe (probadas las 107, dan 404), así que no vale la pena
  reintentarlas en masa — sí conviene chequearla al cargar un juego nuevo.
- En la vista grilla las carátulas horizontales y cuadradas quedan recortadas al centro por
  el `object-fit: cover` del marco 3/4. Se probó mostrarlas enteras sobre un fondo difuminado
  (julio 2026) y **se descartó**: no gustó el resultado. La grilla queda con recorte.
- **La miniatura de las listas sale de una sola variable, `--mini`** (en `:root`), y de ahí
  la usan el calendario, el ranking y "próximos 7 días". El alto es 1.5 veces el ancho, o sea
  2:3, la forma de las carátulas de Steam. **Para cambiarle el tamaño se toca la variable y
  nada más**, porque las tres grillas de móvil la usan como ancho de columna.

  Pasó de 64 a 80px el 08/09/2026, a pedido del usuario, y con las esquinas apenas
  redondeadas —`border-radius: 4px`—. A 64 la carátula se leía como un ícono y no aportaba
  a distinguir una fila de la de al lado, que es para lo único que está ahí.

  **El radio se queda en 4px y no crece.** El sitio es de estética terminal y todo lo demás
  va en ángulo recto: un radio grande convierte la carátula en ícono de aplicación, que es
  otro sitio. Por el mismo motivo las carátulas grandes —la grilla, el destacado, los
  recomendados y la ficha— siguen en escuadra: ahí la imagen es el contenido, no un
  distintivo al costado de un texto.

### Qué entra al calendario y qué no (regla decidida el 13/08/2026)

El sitio es un **calendario de lanzamientos de juegos para consolas**. Dos cosas quedan afuera,
y las dos se colaron alguna vez:

**1. Lo que sale solo en PC.** Aunque la prensa lo cubra y tenga fecha firme. Creepshow estuvo
cargado con fecha en PS5, PS4, Xbox y Switch hasta que salió, el 13/08/2026, únicamente en
Steam. Antes de cargar un juego con plataformas de consola, que aparezca en la PS Store o en
la eShop; si no está en ninguna, no hay versión de consola todavía.

**2. El contenido descargable.** La vara: **si Metacritic lo evalúa como producto propio, es
un juego; si no, es DLC.** Con eso, Deltarune: Chapter 5 se queda (tiene su propio 86) y
Mafia: The Old Country - Man of Honor se fue (es una expansión de 10 dólares que necesita el
juego base). En el barrido semanal ya se descartan por esto Vampire Survivors: Legacy of the
Bloodmoon, Dragon Ball Xenoverse 2 - Future Saga Chapter 4 y similares.

**3. Los juegos de relleno de las tiendas (decidido el 09/10/2026).** Simuladores genéricos,
solitarios, packs de minijuegos y similares que entran a la tienda sin anuncio ni cobertura:
Cleaning Simulator, Weekend Solitaire: Voyage, Supercar Collection Simulator, Tingus Goose,
Swarm Me, My Recycling Center 2. Aparecen de a quince en el "Next Week on Xbox" de cada
viernes y en los barridos. **No se cargan**: tendrían una descripción floja, nadie los busca,
y sumarlos de a montones es el contenido en serie y de poco valor que el sitio intenta no
tener desde la caída del 24/09 (ver la sección de SEO). La vara práctica: si no hay un
anuncio, un tráiler de lanzamiento de su estudio o editora, ni cobertura en Gematsu o en los
blogs oficiales, no entra. Un indie chico con anuncio propio, como DESOLUS o Creepy Tale:
Snow Child, sí entra.

**Si hay que borrar un juego ya cargado:** además de sacarlo de `datos/juegos.js`, agregar su
URL a `_redirects` apuntando a la portada. `generar-fichas.py` borra la ficha sola, pero Google
ya tiene esa URL indexada y sin la redirección queda un 404.

### Un juego que sale en varias fechas (regla decidida el 01/08/2026)

Pasa seguido: un juego sale primero en unas consolas y meses después en otras. La regla es
**una entrada por lanzamiento**, no por juego.

- Se crea una **entrada nueva** cuando la segunda fecha trae plataformas que no estaban en la
  primera. El `id` lleva un sufijo que aclara cuál es (`-xbox`, `-switch-2`, `-consolas`).
- La entrada nueva **siempre** lleva `relanzamiento` apuntando a la anterior, con fecha y
  plataformas: *"En PS5 y Switch desde el 23 de julio de 2026 — esta fecha corresponde a la
  edición de Xbox"*.
- La entrada vieja **no** debe listar plataformas que todavía no salieron. Es el error que
  tenía Avatar Legends: figuraba en Xbox desde julio cuando esa versión llegaba en septiembre.
- La `descripcion` de la segunda entrada **no se copia tal cual**: se reescribe explicando qué
  aporta esa edición. Son dos páginas del mismo juego y el contenido duplicado juega en contra
  de la indexación, que es justo el problema que estamos peleando.
- Si el juego original es viejo y **no está en el calendario** (Elden Ring en Switch 2,
  Xenoblade 2), alcanza con una sola entrada y el campo `relanzamiento`. No hace falta inventar
  una entrada para el lanzamiento de 2022.

**Por qué así:** el sitio es un calendario y su eje es la fecha. Si alguien filtra por PS5 y
mira octubre, tiene que encontrar el juego que llega a su consola en octubre. Con una sola
entrada fechada en el primer lanzamiento, ese juego desaparece del mes que le importa.

**Casos ya normalizados con esta regla:** Steins;Gate Re:Boot, Avatar Legends: The Fighting
Game y PAW Patrol: Dino World.

**La entrada de cada edición lleva texto propio, nunca copiado de la otra** (desde el
06/11/2026). Dos páginas con la misma descripción y la misma crítica son, para Google,
contenido duplicado a escala, justo lo que vigila la actualización contra spam que nos tiró
el 24/09. La descripción de la edición arranca por lo suyo (qué consola, cuándo llega respecto
de las demás, qué trae) y cuenta el juego con otras palabras; la crítica, si el puntaje es el
de otra versión, va en una o dos frases propias que lo aclaren. Ese día se reescribieron 11
descripciones y 9 críticas que estaban copiadas. Para revisarlo: comparar los primeros 120
caracteres de `descripcion` y un tramo de `critica` entre todas las fichas; no tiene que haber
repetidos.

### Y el mismo juego cargado dos veces (regla decidida el 26/08/2026)

El reverso del caso anterior. El 26/08/2026 apareció SESAME STREET: AMIGOS Y RISAS por
duplicado: mismo título, misma fecha, mismas plataformas y el mismo appid de Steam, con dos
ids distintos —uno armado con el nombre en castellano y otro con el nombre en inglés—. El
barrido semanal del 10/08 lo cargó de nuevo dieciséis días después del primero y no se dio
cuenta **porque compara por id, y el id era distinto**. En el sitio se veía como dos juegos,
con dos fichas y dos URLs en el sitemap compitiendo entre sí.

Es de los errores que no se notan mirando: las dos fichas están bien hechas, el problema es
que existan las dos. Y no se detecta mirando el id, que es justo lo que falló.

Lo busca `scripts/verificar-duplicados.py`, que corre solo en la rutina diaria. **Para acusar
a alguien exige las dos cosas a la vez:**

| Que sea el mismo producto | Y que ocupe el mismo lugar |
|---|---|
| El título normalizado, o el appid de Steam de la carátula | La misma fecha, o plataformas que se pisan |

La segunda columna es la que hace que sirva. Con el título repetido solo saltan los cinco
ports legítimos de la sección anterior —The Relic: First Guardian está tres veces a propósito,
en PS5, Xbox y Switch 2— y una alarma que grita todos los días por algo correcto se termina
ignorando. Con las dos condiciones juntas, al 26/08/2026 el único grupo que sale es el que
había que encontrar.

El trailer repetido tampoco alcanza, aunque lo parezca: Toy Story 3: Complete Edition y
Disney/Pixar Toy Story: Retro Roundup salen el mismo día y comparten video, y son dos juegos
distintos. El video es el anuncio conjunto de Atari, que presenta los dos a la vez.

**Cuando aparece uno:** se verifica en la tienda que sean el mismo producto y no dos
ediciones, se queda **el de `alta` más vieja** —que es el que Google pudo llegar a indexar—,
se borra la ficha del otro en `juegos/` y se le agrega un 301 en `_redirects`.

### Si se borra o se renombra un juego, va un redirect

`generar-fichas.py` borra las fichas de los juegos que ya no están en `datos/juegos.js`, así
que su URL empieza a devolver 404. Si Google la tenía indexada —y las tiene: descubre las
fichas por el sitemap— lo reporta como error de indexación. Pasó el 23/08/2026: la validación
de "No se ha encontrado (404)" falló por dos ids viejos.

La regla, en `_redirects`:

- **Juego que se sacó del calendario** (era sólo de PC, era DLC): redirect a la portada.
- **Juego que cambió de id** y sigue en el calendario: redirect **a su ficha nueva**, no a la
  portada. `doom-dark-ages` → `doom-the-dark-ages-revelations`, `granblue-fantasy-relink` →
  `granblue-fantasy-relink-endless-ragnarok`.
- **Y SIEMPRE las dos formas de la URL**, con y sin `.html`. `_redirects` compara la ruta
  exacta, así que una regla para `/juegos/x` no atrapa `/juegos/x.html`.

Esa última costó otro mes. El 06/09/2026 Search Console listaba tres 404 vivos —
`sesame-street-friends-fun.html`, `mafia-the-old-country-man-of-honor.html` y
`granblue-fantasy-relink.html`— mientras esas mismas URLs **sin** extensión redirigían
perfecto. Mientras la ficha existe no se nota, porque Cloudflare resuelve `/juegos/x.html`
sirviendo el archivo; el día que se borra, la variante con extensión se queda sin nada que
servir y sin regla que la atrape. Y Google las tiene indexadas de cuando el sitio usaba la
extensión. Desde ese día el generador exige las dos y las nombra por separado si falta alguna.

**Desde el 27/08/2026 el generador avisa solo.** Cuando borra una ficha, mira si `_redirects`
la cubre, y si no, lo dice en el reporte diario. No puede no borrarla —el juego ya no está—
pero puede no callarse, que es lo que fallaba: el borrado era silencioso.

Ese silencio costó dos meses. El 23/06/2026, antes de que existiera esta regla, se sacaron
del calendario cinco juegos de 2025 y sus fichas desaparecieron sin más: `gta-vi`,
`mario-kart-world`, `metroid-prime-4`, `split-fiction` y `elden-ring-nightreign`. Google ya
las tenía indexadas y las siguió pidiendo. **Las tres validaciones de "No se ha encontrado
(404)" que se pidieron en agosto —el 7, el 16 y el 23— fallaron por esas cinco URLs**, y no
había forma de darse cuenta mirando el sitio: las páginas que sí existen respondían bien.

`gta-vi` era el caso caro: no se había ido del calendario, sólo cambió de id a
`grand-theft-auto-vi`. Dos meses de 404 en la URL del juego más buscado que tiene el sitio.

**Antes de arreglar nada, mirar la columna "Último rastreo".** La mitad de lo que Search
Console muestra en rojo ya está resuelto y él todavía no volvió a mirar. El 06/09/2026, de
las cinco URLs con "Error de redirección", las cinco tenían último rastreo del 27 de agosto,
que es **exactamente el día** en que se subieron sus reglas: Google pasó mientras el cambio
entraba y se quedó con esa foto. Y de los cinco 404, dos eran fantasmas viejos: `/juegos/`,
rastreada el 30 de julio y arreglada después, y una URL con `${plataformaSlug(...)}` sin
interpolar, rastreada el 25 de julio y corregida en el commit `4043c9e`.

El método que funciona: pedir la lista de URLs de la fila, probarlas con `curl` contra el
sitio en vivo, y recién ahí decidir. Lo que sigue roto se arregla; lo que ya está bien se
resuelve pidiendo validación y esperando.

Para auditar el pasado, que es como se encontraron: comparar todos los ids que existieron
alguna vez en el historial de `datos/juegos.js` contra las fichas de hoy y contra `_redirects`.
`git log --diff-filter=D --name-only --pretty=format: -- 'juegos/*.html'` sirve para lo mismo
si las fichas se borraron en un commit propio.

### Después de CUALQUIER cambio en datos/juegos.js

Regenerar las fichas estáticas y el sitemap:

```
python3 scripts/generar-fichas.py
python3 scripts/generar-noticias.py
python3 scripts/generar-sitemap.py
```

Luego commit y deploy. Las fichas estáticas (`juegos/{id}.html`) contienen los datos
renderizados, así que **cualquier** edición de datos (noticias, puntajes, trailers)
requiere regenerarlas. El generador también borra las fichas de juegos eliminados.

`generar-noticias.py` va en la lista porque `noticias.html` también sale de `juegos.js`:
si se agrega una noticia a un juego y no se regenera, la ficha la muestra pero la página
de novedades no. Lo mismo al tocar `datos/noticias.js`. La rutina diaria corre los cuatro
generadores sola, así que esto sólo hace falta en una edición suelta.

## Funcionalidades

- **Calendario agrupado por mes y día**, con desplegables. Se abre solo el mes actual
  y hace scroll automático al día de hoy (o al más próximo).
- **Layout de dos columnas** (desktop): calendario a la izquierda, filtros en una barra
  lateral derecha fija (sticky) que acompaña el scroll. En pantallas de menos de 900px
  vuelve a una columna con los filtros arriba.
- **Miniaturas de carátula** (40px) en todas las listas: calendario, ranking, próximos
  7 días y páginas de plataforma. Con `loading="lazy"` solo cargan las visibles
  (~25 de 160 al abrir), así el peso inicial casi no cambia.
- **Juego destacado** en la portada: banner con el próximo lanzamiento notable (se elige
  solo: el futuro más cercano con noticias; si no hay, el más cercano con carátula), con
  carátula, fecha y cuenta regresiva. Se oculta al filtrar o buscar.
- **Página de noticias** (`/noticias`): todas las novedades del sitio en una sola página,
  ordenadas por fecha, cada una con enlace al juego del que habla. Mezcla dos fuentes: el
  campo `noticias` de cada juego en `datos/juegos.js` (puntajes de estreno, ediciones,
  retrasos de un título) y `datos/noticias.js` (lo que no cuelga de un lanzamiento). Se
  muestran las 60 más recientes; las anteriores siguen en la ficha de su juego.

  Es la única parte del sitio que da una razón para volver más de una vez por mes, así que
  se genera **estática** y no con JavaScript: sólo sirve si Google la indexa. En el sitemap
  va con `changefreq: daily` y prioridad 0.8, la segunda más alta después de la portada.

  Formato de una entrada de `datos/noticias.js`:

  ```js
  {
    id: "ps-plus-agosto-2026",   // va en la URL; minúsculas y guiones
    fecha: "2026-07-28",         // la del anuncio, NO la del día que se carga
    categoria: "SUSCRIPCIONES",  // SUSCRIPCIONES | RETRASOS | ANUNCIOS | EVENTOS | RUMORES
    titulo: "…",                 // en mayúsculas, como el resto del sitio
    texto: "…",                  // uno o dos párrafos
    fuente: "https://…",         // siempre la oficial si existe; sale como "FUENTE ↗"
    juegos: ["big-walk"],        // opcional: ids de juegos.js, se enlazan solos
    imagen: "https://…"          // opcional: sólo si `juegos` está vacío (ver abajo)
  }
  ```

  Los ids de `juegos` tienen que existir en `datos/juegos.js`: si no, el enlace no se dibuja
  y la noticia queda huérfana sin avisar.

  **Una noticia con `juegos` también sale en la ficha de cada uno** (desde el 18/08/2026), no
  sólo en `/noticias`. El que busca "marvel tokon" en Google cae en la ficha, y ahí es donde
  tiene que encontrar lo último que se dijo del juego. En la ficha van mezcladas con las
  novedades propias y ordenadas por fecha, pero con su categoría al lado del título —y los
  rumores, con el borde punteado— para que se vea que son de otra clase. Siguen sin tocar
  ningún dato del juego.

  **Toda noticia lleva una imagen en la tarjeta.** Si cita un juego del calendario se usa
  su carátula sola —no hay que cargar nada— y la miniatura enlaza a la ficha. El campo
  `imagen` es para las que no citan ninguno, y se elige lo relacionado, en este orden:

  1. **La carátula del juego del que trata**, aunque no esté en el calendario: "Netflix
     cierra el estudio de Oxenfree" lleva la de Oxenfree; el catálogo de PS Plus, la de su
     juego más fuerte. Se saca de Steam igual que las demás (`library_600x900.jpg`), así
     que es estable, gratis y encaja con el resto del sitio.
  2. **Un evento con video** (un Direct, un State of Play): la miniatura de YouTube del
     video, `https://i.ytimg.com/vi/<id>/hqdefault.jpg`, el mismo mecanismo que ya usan los
     trailers. Sirve más que un logo genérico, porque es la portada de ese Direct concreto.
  3. Si no hay nada de eso, se deja sin imagen. Mejor una tarjeta sin foto que una foto que
     no dice nada. Los logos sueltos de plataformas o estudios no se usan: son de terceros
     y no se pueden servir desde una URL estable como las carátulas.

  La miniatura de una `imagen` propia va sin enlace (`<span>`, no `<a>`): no hay ficha
  adonde mandar al lector.

- **Juegos sin fecha confirmada**: los anunciados para un mes o trimestre sin día exacto
  aparecen en un bloque "SIN FECHA CONFIRMADA" al final de su mes (borde punteado), con la
  ventana anunciada. No aparecen en "Próximos 7 días" ni como destacado, y sus fichas no
  ofrecen cuenta regresiva ni agendar. Cuando se confirme la fecha: poner el día real en
  `fecha` y borrar `estimado`/`fechaEstimada`.
- **Bloque "Próximos 7 días"** arriba del calendario: lista los lanzamientos de la semana
  que viene (respeta los filtros; se oculta si no hay ninguno o en la vista ranking).
- **Indicadores por día**: `[ HOY ]` (amarillo, parpadea), `[ PRÓXIMO ]` (el primer día
  con lanzamientos después de hoy) y `[ YA DISPONIBLE ]` (verde, días pasados).
- **Filtros por plataforma, año y género** (los de año y los de género se generan solos
  desde los datos, y la fila de año se esconde cuando hay un solo año cargado).
- **URLs compartibles**: todos los filtros se reflejan en la URL y se pueden combinar —
  `?plat=PS5&gen=RPG&anio=2027&q=texto&vista=grilla|ranking`. Al cambiar un filtro la URL se actualiza sola
  (sin recargar), así cualquier vista se comparte copiando la barra de direcciones. Los
  parámetros inválidos se ignoran sin romper nada.
- **Buscador**: filtra en vivo por título, desarrollador o género (es texto libre, no hay
  botones por estudio), y abre todos los meses mientras se busca.
- **Páginas por plataforma** (`ps5.html`, `ps4.html`, `xbox.html`, `switch-2.html`,
  `switch.html`): listados estáticos pre-renderizados por plataforma, indexables por Google
  para búsquedas tipo "lanzamientos PS5". El menú del sitio apunta a ellas; cada una linkea
  al calendario interactivo. Se regeneran con `scripts/generar-plataformas.py` (la rutina
  diaria lo hace sola).
- **Filtros conscientes del tramo** (`enRangoDePagina()` en `js/main.js`): cada página sabe
  qué parte del calendario muestra —la portada del mes actual en adelante, el archivo lo
  anterior— y los botones de género se arman con los géneros que existen **en ese tramo**.
  Ofrecer los de la portada dentro del archivo mandaría a un filtro vacío, y al revés se
  esconderían géneros que sí están: al 07/09/2026, ISOMETRICO y WWII solo existen en el
  archivo y TERROR solo en los meses que vienen.
  Si un filtro no da resultados de un lado pero sí del otro, el mensaje ofrece el cruce
  ("BUSCAR EN EL ARCHIVO →" o "VER EN EL CALENDARIO →") **conservando el filtro en la URL**.
- **Archivo automático** (`archivo.html`): la portada muestra solo el mes actual en
  adelante; los meses pasados se mueven solos al archivo (link punteado arriba del
  calendario). No requiere mantenimiento: es un filtro por fecha, no hay que mover datos.

  **El archivo tiene la misma columna de filtros que la portada** (desde el 07/09/2026).
  Antes no la tenía y el filtro se perdía al cruzar: alguien filtraba DEPORTES, tocaba "VER
  ARCHIVO" y le aparecían todos los meses viejos sin filtrar y sin manera de volver a
  filtrar. Ahora el link al archivo se lleva la query string —el archivo lee los mismos
  `?plat`, `?gen`, `?q` y `?vista`— y la columna está para poder cambiarlo desde ahí.

  El encabezado del archivo (el "volver", el h1 y la nota de alcance) va **afuera** de
  `.layout`, no adentro de `.col-principal`: en móvil la barra de filtros sube arriba de
  todo con `order: -1`, y adentro de la columna el título de la página quedaba enterrado
  bajo un bloque de filtros.

  **El ranking se acota distinto en cada página.** En la portada considera todos los juegos,
  archivados incluidos, porque es "lo mejor del calendario" y no "lo mejor de lo que viene".
  En el archivo se limita a los meses pasados: el que entra ahí está mirando lo que ya salió,
  y un ranking con estrenos futuros mezclados no es lo que fue a buscar.
- **Botón ⇗ COMPARTIR** en todas las fichas: menú nativo del celular (WhatsApp, X, etc.)
  o copia del link en desktop, siempre apuntando a la ficha estática (con su carátula
  en la tarjeta social).
- **Vista ⊞ GRILLA**: mosaico de carátulas grandes **agrupado por día**, con el puntaje de
  Metacritic sobre la portada y una franja "HOY" en los que salen hoy. Respeta filtros,
  búsqueda y el archivo (mismo conjunto que el calendario). Columnas automáticas: ~5 en
  desktop, 2 en móvil.

  **El rótulo de día es de septiembre de 2026** y salió de que el usuario dijo que la grilla
  le parecía más linda que el calendario *"con la salvedad de la línea de diferencia de
  fechas"*. Tenía razón: antes cada tarjeta llevaba su propia fecha abajo, así que en un día
  con veinte lanzamientos la misma fecha se escribía veinte veces y aun así no se veía dónde
  terminaba un día y empezaba el otro. Ahora la fecha se dice una vez, ocupando la fila
  entera de la grilla —`grid-column: 1 / -1`, porque un rótulo del ancho de una columna se
  lee como una tarjeta más—, y la tarjeta se queda con lo suyo, que es la carátula.

  El rótulo lleva la clase `dia-label`, la misma del calendario, **a propósito**: así hereda
  los estilos de `[ HOY ]`, `[ PRÓXIMO ]` y `[ YA DISPONIBLE ]` en vez de tener una copia que
  se desincroniza. `grilla-sep` sólo agrega que ocupe la fila entera y la línea de abajo.

  Los estimados van agrupados al final bajo `SIN FECHA CONFIRMADA`, con la misma etiqueta que
  usa el calendario. Antes se mezclaban entre los confirmados con su etiqueta en chiquito, o
  sea que la grilla hacía pasar por fecha lo que es una estimación.

  **Lo que la grilla sigue sin tener**, y hay que saberlo antes de proponerla como vista por
  omisión: la estrella de favoritos y la ficha desplegable. Las dos existen sólo en el
  calendario, así que quien usa la grilla pierde funciones sin que nada se lo diga.
- **Vista ★ RANKING**: selector "VISTA" arriba de los filtros; lista los juegos con puntaje
  de Metacritic ordenados de mejor a peor. Respeta los filtros de plataforma/género y el
  buscador, y tiene su propio selector de período (TODO EL CALENDARIO / ESTE MES /
  ÚLTIMOS 30 DÍAS). Crece solo a medida que se cargan puntajes.
- **Cuenta regresiva**: en las fichas de juegos futuros, debajo de la fecha
  (`▸ FALTAN X DÍAS`, `▸ FALTA 1 DÍA`, `▸ ¡SALE HOY!` parpadeante). Se oculta en los
  ya lanzados. Funciona en la ficha desplegable y en la página +INFO.
- **Botón ◷ AGENDAR**: en juegos futuros, descarga un archivo .ics (evento de día completo)
  para agendar el lanzamiento en Google Calendar / Apple Calendar / Outlook. Se genera
  en el navegador, sin backend. Desaparece cuando el juego ya salió.
- **PWA instalable**: `manifest.json` + íconos (192/512). En el celular se puede "Agregar
  a la pantalla de inicio" y el sitio abre como app, a pantalla completa y con su ícono.
- **Accesibilidad**: tipografía en unidades relativas (base 14px, mínimo 11px — escala si
  el usuario agranda la letra del navegador); navegación completa por teclado (Tab llega a
  filas de juegos y meses, Enter/Espacio los abre, Escape cierra el modal, foco visible);
  se respeta "reducir movimiento" del sistema (sin parpadeos); botones más grandes en móvil.
- **Analytics**: Cloudflare Web Analytics activado desde el panel (inyección automática,
  sin cookies). Métricas de visitas en Cloudflare → Analytics & Logs → Web Analytics.
  Ojo al verificar: el beacon **no aparece con `curl`**, ni siquiera poniendo User-Agent de
  navegador. Cloudflare lo inyecta sólo para peticiones que reconoce como navegador real, así
  que para comprobar que está hay que mirar `document.scripts` desde el navegador. Decidido
  el 01/08/2026 **no** sumar Google Analytics: obligaría a un cartel de cookies (hoy la
  política de privacidad promete que el sitio no usa cookies propias), pesa cientos de KB, y
  responde una pregunta —qué hace quien llega— que todavía no es el problema.
- **Ficha desplegable** al hacer clic en un juego: carátula, datos, Metacritic, descripción,
  tags, trailer en modal y link a la ficha completa.
- **Carátula en caja fija (200x220)** tanto en la ficha desplegable como en la estática, con
  `object-fit: contain`. El alto tiene que estar reservado antes de que la imagen cargue: si
  no, al llegar empuja todo hacia abajo y eso cuenta como CLS, una de las métricas que Google
  usa como señal. Hasta el 01/08/2026 había además una clase `.apaisada` que cambiaba el ancho
  de 160 a 280px **en el `onload`**, o sea que el salto estaba garantizado por diseño y sólo
  se disimulaba con la caché. Se eliminó. No volver a dimensionar carátulas según
  `naturalWidth` después de cargar.
- **Ficha individual** (`juegos/juego.html?id=...`): igual que la desplegable más la sección
  **ÚLTIMAS NOVEDADES** (noticias del juego) y el trailer embebido.
- **Juegos relacionados** al pie de cada ficha: dos bloques de hasta 6 juegos cada uno,
  **JUEGOS RELACIONADOS** (elegidos por géneros compartidos, con bonus por plataforma en
  común y fecha cercana) y **MÁS LANZAMIENTOS DE `<MES>`**. Los arma `generar-fichas.py`
  con las funciones `relacionados()` y `mismo_mes()`. Existe porque hasta julio de 2026
  cada ficha era un callejón sin salida: 247 páginas con cero enlaces entre sí, y la única
  salida era volver al calendario. Ahora cada ficha ofrece 12 caminos.
- **Badge de Metacritic** con color según puntaje: verde ≥ 75, amarillo 50–74, rojo < 50.
- **Tipografía**: Space Mono (monoespaciada con negrita real). La negrita (700) jerarquiza
  nombres de juego, encabezados de mes y títulos; la metadata (fechas, plataformas, labels)
  va en peso normal (400). Toda la jerarquía vive en css/style.css, así que las fichas y
  páginas generadas la heredan sin regenerar.
- **Tema oscuro/claro**: botón ☾/☀ en la esquina superior derecha. Si el usuario nunca tocó
  el botón, el sitio sigue el modo del sistema operativo (como X: cambia solo de día/noche
  si el sistema tiene apariencia automática); al tocar el botón, esa elección se guarda en
  localStorage y manda sobre el sistema. El tema claro es blanco puro con su propia paleta
  de acentos oscurecidos para mantener el contraste.
- **★ NUEVO**: marca los juegos que entraron al calendario en los últimos 7 días, y solo si
  todavía no salieron (en los ya disponibles se apaga sola). Sale del campo `alta`, que
  `actualizar.py` sella con la fecha del día en cualquier juego que aparezca sin él.

  Hasta el 07/08/2026 esto era un booleano `nuevo` que se ponía a mano al cargar el juego y
  que nadie apagaba nunca: terminó encendido en 283 de 292 juegos, o sea que la estrella
  estaba en casi todo el calendario y no distinguía nada. Las fechas de alta de los 292
  juegos se recuperaron del historial de git, así que son reales y no una fecha inventada.

  El campo `alta` queda fuera de la huella con la que `generar-sitemap.py` calcula `lastmod`:
  no cambia nada de lo que se ve en la página, y si entrara en la huella el día que se agregó
  el campo Google habría leído que las 304 URLs cambiaron a la vez.

### Una página por mes (`/septiembre-2026`, desde el 01/09/2026)

**Por qué existen.** Al 01/09/2026 el sitio tenía 361 páginas indexadas y 4.870 impresiones,
pero 32 clics: posición media 28, o sea que aparece en la página 3 de resultados. Eso no se
arregla con funciones nuevas sino con páginas que apunten a búsquedas donde la competencia
sea flaca. *"Juegos que salen en septiembre de 2026"* es una de esas: existe, se repite doce
veces por año y tenemos el dato verificado para contestarla. El sitio no tenía dónde
recibirla.

**No suman mantenimiento.** Salen enteras de `datos/juegos.js` y se regeneran con la rutina
diaria: ningún campo nuevo que alguien tenga que llenar. Es la diferencia con la idea de los
precios, que serían datos nuevos y envejecen en horas.

Los meses pasados también se generan, y ese es el otro motivo: los juegos lanzados salen de
la portada con sus puntajes y sus resúmenes de crítica, y hasta ahora nadie los miraba.

**El enlace interno importa más que el sitemap.** Cada mes del calendario termina con *"ver
todos los juegos de…"*. Sin eso Google las encontraría sólo por el sitemap, que es la forma
más débil de descubrir una página.

**Y un mes con menos de 3 juegos con día tampoco (desde el 21/10/2026).** Ese día Rustown, con
fecha el 30/06/2027, abrió solo una `/junio-2027` con un único juego con día: una página flaca,
justo lo que se evita desde la caída de Google. El mínimo es `MINIMO_MES` en `comun.py` y vale
3, no 5 como el de las páginas por consola, para no borrar `/abril-2027`, que ya existía con
tres juegos y estaba en la lista de pedidos de indexación. `main.js` usa la misma cuenta
(`tienePaginaMes`) para mostrar o no el enlace "VER TODOS LOS JUEGOS DE…", sobre todos los
juegos y no sobre los filtrados por consola. Si un mes baja del mínimo, el generador borra la
página vieja. Cuando el mes llega a tres, la página se arma sola.

**Un mes de puros estimados no tiene página (desde el 09/09/2026).** Los estimados se anclan
al último día de su ventana, así que un "2027" sin día queda en `2027-12-31` y todos se
amontonan en diciembre. Con los once anuncios de 2027 del Direct eso armó una
`/diciembre-2027` titulada *"juegos que salen en diciembre de 2027"* donde ninguno salía en
diciembre — el cuerpo decía bien SIN FECHA CONFIRMADA, pero el `<h1>`, el `<title>` y la
meta descripción mentían, que es justo lo que Google lee. Ahora el generador saltea el mes
si no tiene ni un lanzamiento con día, lo avisa al final, y `main.js` esconde el enlace
"VER TODOS LOS JUEGOS DE…" de esos meses para no mandar a un 404. Los juegos no se pierden:
siguen en la portada, en el filtro de año y en su ficha.

**Cuidado con el "mejor puntuado" del subtítulo:** se calcula sólo entre los ya lanzados. Un
port trae el puntaje del original, así que sin ese filtro un mes futuro anunciaba un mejor
puntuado que todavía no había salido — septiembre decía "Maestro con 93" el día que se
generó. Es el mismo cuidado que ya tenían el ranking y el destacado.

### Recomendados del mes (`/recomendados`, desde el 31/08/2026)

**La lista también manda el "PRÓXIMO DESTACADO" de la portada** (desde el 01/09/2026). Antes
el destacado era *el próximo lanzamiento que tuviera noticias*, y eso no medía lo que
parecía: tener noticias habla de cobertura previa, no de que el juego valga la pena. El
01/09 el destacado era Avatar Legends en Xbox —el port de un juego de julio, que arrastra la
noticia de aquel lanzamiento— por delante de cuatro recomendados que salían antes. Un banner
que dice "PRÓXIMO DESTACADO" está afirmando algo, y ahora lo afirma la lista elegida a mano.

Por eso `index.html` carga `datos/recomendados.js`. Si la lista no está cargada, o si los
recomendados del mes ya salieron todos, se cae a la regla vieja.

La selección de lo que vale la pena de cada mes, **elegida a mano**. Vive en
`datos/recomendados.js` y la arma `scripts/generar-recomendados.py`.

**Por qué no la calcula un script:** el ranking ordena por puntaje de Metacritic y sólo
muestra juegos ya lanzados, así que del mes que arranca no puede decir nada — y es justo del
mes que arranca de lo que la gente quiere que le digan algo. Con 106 juegos en septiembre de
2026, una lista por fecha no ayuda a decidir qué mirar. Si se pudiera calcular, ya lo haría
el ranking.

**Lo único que justifica la página es el texto.** Sin la línea de por qué está cada juego, son
doce carátulas que ya están en el calendario. Los datos duros —carátula, fecha, plataformas—
se leen de `datos/juegos.js`, así que no hay nada duplicado y un retraso se refleja solo.

**Al cambiar de mes** se arma la lista nueva y se actualiza el campo `mes`. Va en la rutina
mensual. Dos avisos que imprime el generador y conviene mirar:

- si un recomendado ya no sale en el mes de la lista (se retrasó), lo dice — y eso **no se ve
  mirando la página**, porque la tarjeta sigue igual de prolija con la fecha nueva;
- si la selección quedó vieja, la página lo dice en vez de hacerla pasar por actual.
  Adelantarse **no** es un problema: a fin de agosto la de septiembre ya tiene que estar.

### Los meses pasados tienen su página (`/mejores-juegos-agosto-2026`, desde el 08/09/2026)

Hasta el 08/09/2026 los meses viejos se dejaban **comentados** dentro de
`datos/recomendados.js`, "así queda registro". Registro sin página es lo mismo que nada: la
selección de agosto era trabajo ya hecho que no leía nadie. Y no envejece como parece —
cuando el mes terminó los puntajes están, así que **la misma lista dice más que el día que
se escribió**. Además contesta una búsqueda que existe doce veces por año, *"mejores juegos
de agosto de 2026"*, y el sitio no tenía dónde recibirla.

**Cómo se cargan.** En `datos/recomendados.js`, al lado de `mes` y `juegos`, va `anteriores`:
una lista de `{ mes, juegos }` con exactamente la misma forma. Cada entrada se convierte en
su propia página.

| | URL | Archivo |
|---|---|---|
| Mes en curso (`mes`) | `/recomendados` | `recomendados.html` |
| Meses cerrados (`anteriores`) | `/mejores-juegos-agosto-2026` | `mejores-juegos-agosto-2026.html` |

**Un mes no va en `mes` y en `anteriores` a la vez.** Serían dos URLs con el mismo contenido,
que es justo el problema que estamos peleando con la indexación. El generador lo avisa e
ignora la copia de `anteriores`, pero la que tiene que estar bien es la fuente.

**El párrafo de arriba se escribe a mano y nombra juegos.** Va en el campo `intro` de cada
mes. La primera versión la armaba el generador y explicaba en qué se diferencia esta página
del ranking del sitio: *"el ranking del sitio ya hace eso y no dice por qué… en cada caso
decimos qué tiene y qué se le reprocha"*. El usuario la frenó el 08/09/2026 y tenía razón por
partida doble. **Le habla al lector de nosotros cuando vino a leer de juegos**, y de paso está
justificando la lista, que es lo que se hace cuando la lista no se sostiene sola. La de agosto
arranca con Metal Gear Solid 4 saliendo de la PS3 después de dieciocho años. Eso es lo que
alguien quiere leer.

Vale para todo el sitio, no sólo para acá: **el texto habla de los juegos, nunca de cómo
funciona el sitio.** Si hace falta explicar por qué una sección existe, el problema es la
sección.

**El barrido del 08/09/2026.** Se revisaron todos los textos que lee un visitante y salieron
quince. La forma más común era colgarle al dato una frase sobre el calendario, que además lo
debilita: *"es el puntaje más bajo del calendario"* dice menos que *"uno de los puntajes más
bajos del año"*, porque el primero sólo compara contra lo que nosotros cargamos. Otras eran
puro mecanismo — *"va a aparecer en la ficha, porque los puntajes de un port se cargan
aparte"*, *"acá las fechas se cambian cuando las confirma la tienda"*, *"actualizaremos la
ficha en cuanto haya detalles"* — y ninguna sobrevive a la pregunta de qué le aporta al que
está mirando ese juego. También caían ahí *"nuestra lista"*, *"los que tenemos cargados"* y
*"queda fuera del alcance de este calendario"*, que se dice mejor con la fecha: *"sale en
2027"*.

**Qué NO se toca.** La ayuda de una pantalla vacía, el 404, el pie de /noticias y las páginas
que tratan del sitio (`/acerca`, `/api`, `/widget`, `/privacidad`, `/terminos`) hablan del
sitio porque ese es su tema o su función. La regla es para el contenido editorial: fichas,
noticias, recomendados, avisos del calendario.

**Las descripciones ya no se copian de la tienda (cambiado el 14/09/2026).** Antes se dejaban
como las daba Steam o la eShop, y eso llenó el calendario de texto de editora en español de
España: "¡Sumérgete!", "Únete", "podrás", "construid y explorad", marcas registradas y signos
de exclamación, al lado de fichas escritas en rioplatense. El 14/09 se reescribieron **unas
140**. La tienda sigue siendo la fuente de los datos, pero el texto se escribe acá:

- Impersonal o con voseo ("se juega como", "sos Glimmer"), nunca con tú ni vosotros.
- Sin signos de exclamación, sin ™ ni ®, sin adjetivos de folleto ("épico", "definitivo",
  "emocionante", "inolvidable").
- **Sólo con lo que dice la fuente.** Reescribir no es inventar: si la tienda no dice que un
  juego es por turnos o que se juega en primera persona, la descripción tampoco.
- Qué es, de qué se trata y qué lo hace distinto. Dos a cuatro oraciones.

Para encontrar las que se escapen, alcanza con buscar en `datos/juegos.js` las formas de tú
al principio de una oración (Descubre, Explora, Conviértete, Ponte) y los "¡".

**Eso no alcanza para las copias en tercera persona** (corregido el 08/10/2026). Ese día la
búsqueda de tú y "¡" dio el catálogo casi limpio, pero comparar cada descripción contra la
de Steam encontró **16 copiadas**, varias textuales: Onimusha, Wo Long, Metaphor, The Sinking
City 2, No Rest for the Wicked, Kusan, Elden Ring y Lies of P en Switch 2, y Danger Mouse,
que estaba en inglés. Se reescribieron todas. El método: el appid sale de la URL de la
carátula (`/apps/<appid>/`), se pide `appdetails` con `l=spanish`, y se mide qué parte de los
grupos de seis palabras seguidas de nuestra descripción aparece en el texto de Steam. Desde
0,4 es copia; entre 0,15 y 0,3 suele ser una frase suelta y hay que mirarla. Steam corta si
se le pide rápido: con una pausa de 1,6 segundos los 214 juegos pasan sin fallas.

**Y tampoco alcanza para las traducciones al voseo** (15/10/2026). Ese día aparecieron 36
descripciones copiadas que la comparación con Steam en español no ve, porque son el texto en
inglés traducido y pasado al voseo: "Unite a un equipo…", "Hacé trucos, girá y deslizate…",
"¿Alguna vez te preguntaste…?". Una más estaba en inglés sin traducir (Muchi Muchi Pork). Las
señales que las delatan: arrancar con un imperativo (Unite, Metete, Viví, Acompañá, Reclutá),
preguntas retóricas, "te espera", "te sumerge", "aclamado", "única", "alocada", y "Bienvenido
a…". El voseo narrativo propio ("Sos Glimmer, un pajarito…") está permitido; el problema es el
folleto traducido. Se reescribieron todas desde la tienda en inglés.

Si un mes se carga sin `intro` sale una línea genérica de respaldo, para que no quede un
hueco. Es respaldo, no la opción normal: no puede nombrar un juego.

**El puntaje se muestra sólo si el juego ya salió**, en las dos. Es el mismo cuidado que
tienen el ranking, el destacado y las páginas de mes: un port arrastra la nota del original,
así que sin ese filtro `/recomendados` mostraría The Witcher 3 en Switch 2 con su 92 de 2015
tres semanas antes de que salga. Eso no es un puntaje, es un espejismo.

**Los botones de mes son lo que hace que existan de verdad.** Van arriba de todo, abajo del
"volver al calendario", con el mismo cuadrado que los filtros de la portada, y están en las
dos páginas. Sin ellos `/mejores-juegos-agosto-2026` colgaría sólo del sitemap, que es la
forma más débil de que Google descubra una página, y el que llegara ahí no tendría cómo ir a
la selección del mes en curso.

**Y cada página de mes enlaza a la suya.** `/agosto-2026` lleva a `/mejores-juegos-agosto-2026`
y `/septiembre-2026` a `/recomendados`, con un botón abajo del subtítulo. Son las dos páginas
del sitio que hablan del mismo mes, y la elegida a mano da lo que un listado de 64 juegos por
fecha no puede dar. `comun.ruta_recomendados()` es la que sabe qué URL le toca a cada mes, y
la usan los dos generadores: la forma de la URL se escribe en un solo lugar.

**Al cambiar de mes**, el que termina se mueve a `anteriores` y se arma la lista nueva en
`mes`. Va en la rutina mensual, junto con el resto del cambio de mes.

### Mis juegos (`/mis-juegos`, desde el 02/09/2026)

Una lista de favoritos que cada visitante guarda con la estrella. Vive en
`js/favoritos.js` y la página es `mis-juegos.html`.

**Sin cuentas, y es a propósito.** La idea original era "que la gente pueda crear una cuenta
y agregar sus juegos favoritos", pero ahí hay dos cosas distintas pegadas y sólo una es la
interesante. Los favoritos no necesitan cuentas: van en `localStorage`, igual que la
preferencia de tema. Las cuentas sí romperían lo que hace que este sitio se pueda mantener
solo — el sitio es estático y todo se regenera desde `datos/juegos.js`; una base de datos
sería la única parte que no, y si se rompe la gente pierde sus listas. Además obliga a
reescribir `/privacidad`, que hoy dice que no hay cuentas ni datos personales, y deja la
función atrás de un registro que la mayoría no completa. Con 32 clics en agosto, eso la
usaría nadie.

**Lo que se pierde** es la sincronización entre dispositivos y la lista se va si limpian los
datos de navegación. Lo primero se tapa con el botón *copiar link de la lista*, que arma
`/mis-juegos?lista=id,id,id`; al abrirlo en el otro aparato se **une** con lo que ya haya
(unir nunca destruye nada). Sólo entran ids que existan en el calendario: el link lo escribe
cualquiera.

**Lo que las cuentas darían de verdad** —avisar por mail cuando sale el juego— ya estaba
resuelto sin cuentas: el `.ics` de cada ficha, y ahora *agendar todos* en un solo archivo.
El recordatorio lo da el calendario que la persona ya usa.

Detalles que se pagan si se olvidan:

- **La estrella no va dentro de un `<a>`.** Un `<button>` adentro de un enlace es contenido
  interactivo anidado y el navegador parte el DOM. Por eso está en las filas del calendario
  (que son `div`), en la ficha desplegable y en la página del juego, pero **no** en la grilla
  ni en las filas de `/ps5` y `/septiembre-2026`, que son enlaces enteros. En `/mis-juegos`
  el enlace envuelve sólo carátula y nombre, y la estrella queda afuera.
- **La ficha de juego sale siempre "sin guardar"**, y `favPintar()` la corrige al cargar. Es
  un archivo estático y cacheable: al revés, una página cacheada mentiría.
- **En móvil `.juego-fila` es una grilla** con las posiciones puestas a mano. Un hijo sin
  ubicar cae en la primera celda libre — la columna de la miniatura, 64px. La estrella tiene
  su propia columna.
- **Un id huérfano no se borra.** Si `datos/juegos.js` no cargó, `JUEGOS` no existe y podar
  le vaciaría la lista a alguien por un problema de red. Se filtra al mostrar (`favIds()`),
  que es lo que mantiene el contador del menú de acuerdo con la página.
- **`/mis-juegos` va con `noindex`**: el contenido lo pone cada visitante, así que para
  Google está siempre vacía.

## Difusión: RSS y datos abiertos

Sin redes sociales, la estrategia es que otros encuentren y enlacen el sitio:

- **RSS** (`/rss.xml`): las últimas 40 novedades, mezclando las noticias de cada juego con
  las propias de `datos/noticias.js`, para lectores de feeds,
  agregadores y bots. Enlazado con autodiscovery en el `<head>` de todas las páginas y
  desde el footer.
- **API pública** (`/api/juegos.json` y `/api/proximos.json`): el calendario en JSON, con
  CORS abierto, sin registro ni clave. Documentada en "Acerca de" con licencia de uso libre
  citando la fuente. La apuesta: si alguien construye algo con estos datos, enlaza al sitio,
  y esos enlaces son lo que falta para ganar autoridad en Google.
- Ambos se regeneran con `scripts/generar-feeds.py` (incluido en la rutina diaria).

## SEO y redes

### La caída del 24/09/2026 y el noindex de las páginas flacas (05/10/2026)

El 24/09/2026 el tráfico desde Google pasó de ~600 impresiones diarias a ~30 y los clics a
cero. El 29/09 se descartó todo lo técnico y se leyó como una sacudida de rankings. El 05/10
apareció la causa probable: el **September 2026 spam update** de Google empezó ese mismo
24/09, cerca del mediodía de la costa este de EE. UU., con un despliegue de hasta dos semanas
(anuncio: https://status.search.google.com/incidents/XhUDXP7A67iHCD2kmbVu). El usuario revisó
Acciones manuales y Problemas de seguridad en Search Console: vacíos, así que es algorítmico.

**Ojo con lo que se sabe y lo que no (corregido el 07/10/2026).** Google sólo dijo que el
update es global y va contra sitios que violan sus políticas de spam; **no dijo qué conducta
castiga**. Que el problema sean las páginas de plantilla con poco contenido es una deducción
nuestra: de esas políticas, las que mejor encajan con este sitio son "scaled content abuse"
(muchas páginas en serie con poco valor propio) y "doorway pages" (páginas puerta), descritas
en https://developers.google.com/search/docs/essentials/spam-policies. Lo que sí es un hecho
es la coincidencia de fechas. El noindex de abajo es una medida de precaución con esa lectura,
no la respuesta a un diagnóstico de Google.

Lo que se hizo, sin borrar nada para la gente:

- **Las fichas flacas llevan `noindex, follow` y salen del sitemap.** Flaca = menos de 45
  palabras de descripción y ni noticias, ni crítica, ni gameplay (`ficha_flaca()` en
  `comun.py`, la única definición; la usan `generar-fichas.py` y `generar-sitemap.py`). Eran
  134 de 499. **Vuelven solas al índice** en cuanto suman cualquiera de esas cosas: cargar
  una noticia en un juego chico ahora también es recuperar una página para Google.
- **Las páginas por consola y mes también llevan `noindex, follow`** y salen del sitemap:
  son un subconjunto de plantilla de la página del mes, que es como Google describe una
  "página puerta".
  Siguen enlazadas desde `/ps5` y desde cada mes.

Según Google, la recuperación de un spam update lleva **meses**, y la evaluación conviene
hacerla una semana después de que termine el despliegue. No esperar que el gráfico suba en
días. Lo que más ayuda es lo que el sitio ya hace: crítica, noticias, introducciones de mes
y gameplay, todo escrito a mano.

### Los títulos de las fichas apuntan a la cola larga (decidido el 17/08/2026)

Los datos de Search Console a 3 meses fueron concluyentes: **los 13 clics vinieron todos de
búsquedas de un juego puntual**, casi siempre con la consola adentro — `grounded 2 ps5 cuando
sale`, `he-man ps5`, `yet another zombie survivors ps5` — y varias con 1 impresión y 1 clic,
o sea 100% de acierto. Las dos búsquedas amplias (`próximos lanzamientos videojuegos`,
`juegos lanzamientos`) sumaron 254 impresiones y **cero** clics: ahí el sitio está en la
posición 28, peleando contra medios grandes.

Conclusión: en Google el producto no es el calendario, son las fichas. Por eso el `<title>`
de cada ficha es `{Nombre} en {consolas}: fecha de salida`, con el nombre del sitio sólo si
entra. Antes era `NOMBRE — LANZAMIENTOS.LAT`: ni la consola ni la intención aparecían.

- **Va en minúsculas** (`comun.titulo`): en una lista de resultados, un título todo en
  mayúsculas se lee como si gritara. El H1 de la página sigue en mayúsculas, que es el diseño.
- **Dos consolas, o tres si entran, y "salida" en vez de "lanzamiento"**, porque Google corta
  cerca de los 60 caracteres. Medido sobre los 331 juegos, esa fórmula deja la mediana en 56 y
  baja de 316 a 76 los títulos que se pasan. Lo único que nunca se recorta es el nombre del
  juego: es el término por el que la gente busca.
- **Las consolas van en orden de lo que se busca: PS5, Switch, Xbox, Switch 2, PS4**
  (`ORDEN_TITULO` en `generar-fichas.py`, desde el 09/11/2026). Antes iban las dos primeras en
  el orden de carga, y 36 fichas que salen en PS5 no lo nombraban mientras 43 ponían PS4 antes
  que Xbox o Switch. El orden sale del CSV de Search Console de agosto a noviembre: las
  consultas con "ps5" sumaron 2.718 impresiones; con "switch", 746; "xbox", 442; "switch 2",
  316, y "ps4", 285. Si la tercera consola entra en 60 caracteres, se nombra aunque eso deje
  afuera el nombre del sitio: la consola es parte de la búsqueda y la marca no. Cambiaron 215
  títulos; ahora los 422 juegos con PS5 la nombran. **Medir en el CSV de las semanas
  siguientes** si suben las impresiones de búsquedas "juego + xbox" y "juego + switch".
- **La descripción (`<meta name="description">`) arranca con la respuesta** (desde el
  09/11/2026): "Ova Magica sale el 10 de noviembre de 2026 en PS5, Switch, Xbox, Switch 2 y
  PS4." y después la sinopsis, hasta unos 160 caracteres. Antes decía "fecha de salida,
  plataformas, puntaje y trailer": prometía la fecha sin darla. Pasa sola a "salió" el día del
  lanzamiento, y con fecha estimada dice "se espera para el cuarto trimestre de 2026".
- **Cada ficha enlaza a su página de mes** ("MÁS JUEGOS DE NOVIEMBRE 2026 →", debajo de la
  fecha), sólo si el juego tiene día y el mes tiene página, con el mismo criterio que
  `generar-meses.py`. Las páginas de mes son lo mejor posicionado que tenemos ("juegos que
  salen en noviembre 2026", posición 5) y ninguna ficha las enlazaba: desde ese día son 575
  enlaces internos.
- **Breadcrumbs para Google (10/11/2026).** Fichas y páginas de mes llevan un
  `BreadcrumbList` (lo arma `migas_ld()` en `comun.py`): *Lanzamientos › Noviembre 2026 ›
  Juego* en las fichas, *Lanzamientos › Noviembre 2026 › PS5* en las de consola y mes. Una
  ficha sin página de mes (fecha estimada o mes flaco) queda en *Lanzamientos › Juego*, con
  el mismo criterio que el enlace de arriba. Google muestra esa ruta en el resultado en
  lugar de la URL.
- **Las fichas no cargan `datos/juegos.js` (10/11/2026).** Lo bajaban entero —287 KB
  comprimido, 37 veces la ficha— sólo para compartir, agendar y el contador de MIS JUEGOS.
  Ahora cada ficha lleva escritos sus cuatro datos (`const JUEGO = {...}`) y
  `favoritos.js` funciona sin la lista, como en las páginas de mes. Si una ficha nueva
  necesita otro dato del juego, va en `juego_js` de `generar-fichas.py`, no volviendo a
  cargar el archivo entero.
- **Las fichas NO enlazan a las páginas de consola y mes.** Se probó el 10/11/2026 (804
  enlaces) y se sacó el 16/11: esas páginas llevan `noindex` desde el 05/10 por parecerse a
  "páginas puerta", y llenarlas de enlaces internos hacía que Google gastara rastreo en
  páginas que no puede indexar, justo cuando el sitio no consigue que le rastreen las fichas
  nuevas. Antes de enlazar algo en masa, mirar que no tenga `noindex`.
- **La portada y las páginas de plataforma no se tocaron.** Compiten por las búsquedas
  amplias, esa pelea está perdida por ahora y cambiarles el título no mueve nada.


- Meta de verificación de Google Search Console en el `<head>` de `index.html`.
- `sitemap.xml` con la portada + una URL por juego (regenerar con el script, ver arriba).
- **`lastmod` por URL** (desde el 03/08/2026): es la señal con la que Google decide a qué
  páginas vale la pena volver. Sin ese dato trata las 302 URLs como igual de estáticas y no se
  entera de que una ficha se actualizó con una noticia nueva. **No se pone la fecha de hoy en
  todo**: eso diría que las 292 fichas cambian a diario, que es falso y le hace perder la
  confianza al dato. `generar-sitemap.py` guarda una huella del contenido de cada URL en
  `datos/lastmod.json` y sólo mueve la fecha cuando esa huella cambia de verdad. La portada y
  las páginas de plataforma dependen de todo el calendario, así que cualquier juego nuevo o
  corregido las marca como modificadas; las fichas, sólo si cambió esa ficha.

  La huella de una ficha es **su HTML generado**, no su bloque en `datos/juegos.js`. Hasta el
  18/08/2026 era el bloque, que alcanzaba porque la ficha no dependía de nada más; desde que
  muestra las noticias de `datos/noticias.js` que la citan, un rumor nuevo cambia la página
  sin tocar el bloque, y con el bloque como huella ese cambio no llegaba nunca al sitemap.
  Al cambiar la base de la huella hubo que resembrar `datos/lastmod.json` con la huella del
  HTML tal como estaba en el commit anterior: si no, las 337 fichas habrían saltado a la
  fecha de hoy de una y el sitemap le habría mentido a Google sobre todas.
- `robots.txt` que permite indexar todo y apunta al sitemap.
- **Open Graph**: al compartir la portada aparece la tarjeta con `og-image.png`; al
  compartir una ficha (`/juegos/{id}.html`) aparece **la carátula y datos de ese juego**
  (las fichas son HTML estático pre-generado, los scrapers no necesitan ejecutar JS).
- **Datos estructurados (JSON-LD)**: la portada declara `WebSite` y cada ficha inyecta
  `VideoGame` (nombre, fecha, plataformas, desarrollador, imagen) para que Google entienda
  el contenido. Ojo: el test de rich results de Google muestra "0 elementos" porque
  `VideoGame` no genera resultados enriquecidos específicos — es normal, no es un error.
  Para ver los datos detectados usar validator.schema.org con la URL de la portada.
- Tras un deploy con juegos nuevos: Search Console → Sitemaps → enviar `sitemap.xml`.

## Lo que comparten los scripts vive en comun.py (desde el 02/09/2026)

`cargar_juegos()` estaba copiado en doce scripts, **en tres variantes distintas**. Con el
archivo de hoy las tres daban lo mismo, pero no son equivalentes: nueve cortaban el array con
`.rstrip(";")` y dos en el último `]`. O sea que el día que el formato cambie —por ejemplo si
se le agrega un `module.exports` al final, como ya tiene `datos/recomendados.js`— se rompe la
mitad de los scripts y la otra mitad no, en silencio.

Ahora está una sola vez en `scripts/comun.py`, en una versión más firme que las tres: se
ancla en la declaración `const JUEGOS` (así no la confunde un `=` que aparezca antes en un
comentario) y corta en el último `]` (así no la molesta lo que venga después).

**Lo que el lector NO sabe hacer: comentarios.** Convierte el JS en JSON poniéndole comillas
a las claves, y ahí se acabó el parecido entre los dos formatos. Una línea `//` **adentro**
del array rompe los doce scripts de una, con un `JSONDecodeError` que nombra un número de
línea y nada más. Pasó el 08/09/2026 al querer dejar anotado por qué Fountains perdía la PS5.
Los comentarios van en la cabecera del archivo, arriba de `const JUEGOS`, o en este README —
que es donde de todos modos se busca el porqué de una regla. Vale igual para
`datos/recomendados.js`, que se lee de la misma manera.

Con el mismo criterio viven ahí `leer_recomendados()` y `ruta_recomendados()`: la segunda dice
qué URL le toca a la selección de un mes —`/recomendados` si es el mes en curso,
`/mejores-juegos-agosto-2026` si ya cerró— y la usan el generador de recomendados y el de las
páginas de mes. Es una sola función porque **la forma de la URL no puede estar escrita en dos
lugares**: si se cambia en uno, el otro genera enlaces a páginas que no existen.

**Cómo verificar un cambio acá.** Antes de tocar, cargar los doce módulos y hashear lo que
devuelve cada `cargar_juegos()`; después de tocar, repetir y comparar. Eso es lo que atrapó
que al limpiar imports se había borrado el `import sys` que necesitaba `sys.path.insert` en
cinco scripts. Después, regenerar todo y hacer `diff` contra una copia previa: las 386
páginas y el sitemap tienen que salir byte a byte iguales, y lo único que puede cambiar son
las marcas de tiempo de `api/*.json` y el `lastBuildDate` del RSS.

### Y `norm()`, que eran DOS funciones con el mismo nombre

Estaba en cuatro scripts y parecía el mismo caso, pero no lo era. Tres hacían una cosa y el
cuarto otra:

| | qué devuelve con `DOOM: The Dark Ages` |
|---|---|
| carátulas (×2) y duplicados | `doomthedarkages` |
| `cargar-duraciones.py` | `doom the dark ages` |

Las tres primeras aplastan todo en una sola tira para preguntar **si dos entradas son el
mismo producto**; ahí la puntuación estorba. La cuarta conserva las palabras porque su
resultado va a un `SequenceMatcher` contra un umbral de 0.82, y los espacios cambian el
puntaje: unificarlas habría cambiado **qué juegos reciben duración** y cuáles quedan como
dudosos, sin que nada lo avisara.

Dos funciones distintas compartiendo nombre es peor que tenerlas duplicadas: invita a
unificarlas. Así que las tres iguales pasaron a `comun.clave_titulo()` y la cuarta se quedó
donde está, renombrada a `titulo_en_palabras()` y con el motivo escrito en su docstring.

**La moraleja para la próxima:** antes de unificar dos funciones que se llaman igual, correr
las dos sobre los mismos datos y comparar. Acá alcanzó con pasarles los 371 títulos del
calendario y hashear la salida; el hash de la cuarta ya venía distinto del de las otras tres.

## El menú y el pie se tocan en un solo lugar (desde el 02/09/2026)

Vivían en catorce copias —cinco generadores más nueve páginas sueltas— y siempre fallaban
igual: se cambia en trece lugares y el catorceavo queda distinto. Pasó tres veces en dos
días: `/noticias` salió sin el enlace a RECOMENDADOS (el reemplazo no coincidió porque ahí
ese enlace llevaba `class="activo"`), `/recomendados` salió con el "volver" sin estilo, y el
enlace de Cafecito hubo que ponerlo catorce veces.

Ahora los cinco generadores lo sacan de `scripts/plantilla.py`: `cabecera(activo)`, `pie(rss)`
y `script_tema()`. **Para agregar algo al menú se toca `NAV` y listo.**

Consolidar encontró dos errores que ya estaban y nadie había visto:

- **Las cinco páginas de plataforma tenían el menú en otro orden.** Iteraban su propia lista
  `PLATAFORMAS`, así que mostraban PS5 · PS4 · XBOX · SWITCH 2 · SWITCH, mientras las otras
  396 páginas del sitio mostraban PS5 · XBOX · SWITCH 2 · SWITCH · PS4. Ahora todas iguales.
- **`generar-fichas.py` tenía el año del copyright escrito a mano** (`&copy; 2026`). El 1 de
  enero, las 371 fichas iban a decir el año pasado hasta que alguien lo notara. Ahora se
  calcula, como en los otros cuatro.

**Lo que NO cubre, y hay que tener presente:** las nueve páginas escritas a mano (`index`,
`archivo`, `acerca`, `api`, `widget`, `privacidad`, `terminos`, `404`, `mis-juegos`) siguen
con su copia. No hay dónde meterles esto sin proceso de build. Si algún día molesta, el
camino es generarlas también — **no** resolverlo con JavaScript, que deja el menú fuera del
HTML y por lo tanto fuera de Google.

Cómo verificar un cambio acá: guardar una copia de las páginas generadas antes de tocar,
regenerar y hacer `diff`. Es lo que dejó ver que las 371 fichas sólo cambiaban en dos
detalles cosméticos, y que las de plataforma cambiaban en el orden del menú.

## Nunca dejar URLs con `${...}` en el JavaScript

**Los enlaces internos van sin `.html`.** El sitio se sirve en `/ps5` y `/juegos/<id>`;
si un enlace apunta a `ps5.html`, Cloudflare responde con un **307** y Googlebot come una
redirección en vez de llegar a la página. En agosto de 2026 eso puso 188 URLs en "Página con
redirección" de Search Console. El 307 además es temporal, así que Google no consolida las
señales como con una permanente, y no lo podemos cambiar: lo genera Cloudflare.
Vale para `js/main.js`, los dos generadores y la navegación de las páginas estáticas.
Se comprueba con: `grep -oh 'href="[^"]*\.html' juegos/*.html *.html` — tiene que dar vacío.

Por eso la vista previa local usa `scripts/servidor-local.py` y no `python3 -m http.server`:
hace falta un servidor que resuelva `/ps5` a `ps5.html`, como hace Cloudflare.

Googlebot escanea el código JS en busca de enlaces y **rastrea literales sin evaluar**.
Un `href="/juegos/${j.id}"` dentro de una plantilla, o un `"https://lanzamientos.lat/juegos/${id}"`
en una función, termina generando 404 reales en Search Console
(pasó en julio 2026 con `/juegos/$%7BplataformaSlug(j.plataformas[0])%7D`).
Regla: construir las URLs por concatenación (`location.origin + "/juegos/" + id`) o dentro
de una interpolación completa (`${"/juegos/" + j.id}`), nunca como texto plano con `${}` adentro.

## URLs limpias (importante)

Cloudflare redirige automáticamente las URLs `.html` a versiones sin extensión
(`/ps5.html` → 307 → `/ps5`). Por eso **todo lo que ve Google usa URLs limpias**:
sitemap, canonicals, og:url, JSON-LD y los links de compartir/agendar. Los links
internos relativos del sitio sí usan `.html` (para que funcionen en el servidor de
desarrollo local, que no redirige); en producción Cloudflare los resuelve con una
redirección invisible. No volver a poner URLs `.html` en el sitemap ni en canonicals:
generan el aviso "Página con redirección" en Search Console.

## Deploy

Cloudflare (Wrangler) con `wrangler.jsonc`: sube toda la carpeta como assets estáticos, más
un Worker chico que sólo atiende `/votos`. El `.assetsignore` deja afuera `worker/`; los
demás archivos que no son del sitio (`scripts/`, `README.md`) se siguen subiendo, y excluirlos
queda pendiente.

### IndexNow: el aviso a Bing (desde el 26/12/2026)

En cada push que cambia `datos/lastmod.json`, GitHub corre `scripts/indexnow.py`: compara la
versión anterior con la nueva, espera a que Cloudflare publique y le manda a IndexNow sólo las
URLs nuevas, cambiadas o sacadas del sitemap. La primera vez manda todas. No hay cupo diario
como en Search Console ni nada que hacer a mano. **Google no usa IndexNow**: para Google sigue
el pedido a mano.

- `datos/lastmod.json` y el `.txt` de la clave **tienen que seguir publicados**: el script los
  lee del sitio para saber si el deploy terminó. No sumarlos a `.assetsignore`.
- Si falla, se ve en la pestaña *Actions* del repositorio, y *Re-run jobs* lo repite igual.
- Que IndexNow acepte una URL no garantiza que Bing la indexe. El efecto se mira en Bing
  Webmaster Tools y en el Referer de Cloudflare.

### "¿LO VAS A JUGAR?" (desde el 15/09/2026)

Cada ficha tiene tres botones, SÍ / TAL VEZ / NO, y debajo el porcentaje de cada respuesta.
Salió de una charla sobre abrir comentarios en las fichas: se descartaron porque con el
tráfico de hoy casi todas las cajas quedarían vacías, porque moderarlos sería una rutina
diaria más y porque las opciones gratis cargan publicidad (Disqus) o piden cuenta de GitHub
(Giscus). Los votos dan una señal parecida sin nada que moderar. Los comentarios se
reconsideran con la lectura de métricas del 1 de octubre.

**Cómo funciona:**
- `worker/index.js` es un Worker que recibe sólo lo que no es un archivo. Si la ruta es
  `/votos/<id>` responde; si no, le devuelve el pedido a los assets, así el 404 sigue siendo
  el de siempre.
- Los votos viven en un **Durable Object con SQLite**. Se eligió así y no D1 ni KV porque
  **no hay que crear nada en el panel de Cloudflare**: la base se crea sola en el primer
  deploy con la migración `v1` de `wrangler.jsonc`. Esa migración no se edita ni se borra
  nunca; un cambio de esquema va en una migración nueva.
- Sin cuentas. El navegador genera un identificador al azar y lo manda con el voto, y eso
  permite cambiar de opinión sin sumar dos veces. Tocar otra vez la opción elegida borra el
  voto.
- Sólo acepta ids que existen en `api/juegos.json` y POST desde el propio dominio.
- **Límite de 60 votos por hora por IP.** No es un voto por IP a propósito: en la región
  muchas conexiones móviles comparten IP pública entre miles de personas. La IP no se guarda:
  se anota un hash con una sal que cambia cada día, y la fila se borra a la hora.
- Los porcentajes aparecen recién con **5 votos**. Con menos, un "100% SÍ" no dice nada.
- El bloque **sale oculto** en el HTML y `js/votos.js` lo muestra sólo si `/votos` responde.
  Por eso con `scripts/servidor-local.py` no se ve: ese servidor no corre el Worker.

**Probarlo en local:** `npx wrangler dev` (está como `worker` en `.claude/launch.json`, en el
puerto 8787). Sirve el sitio y el Worker juntos, con una base local en `.wrangler/state`,
que no se commitea.

**Si aparece abuso**, el paso siguiente es Turnstile, el control antibots gratis de
Cloudflare. Eso sí requiere crear el widget en el panel y cargar la clave secreta como
variable del Worker, por eso no se hizo de entrada.

`/privacidad` explica los votos: si se cambia qué se guarda, hay que actualizarla.

## Mantenimiento

El sitio se mantiene con tres rutinas. En una sesión de Claude alcanza con decir
"rutina diaria", "rutina semanal" o "rutina mensual" — los métodos están documentados
en este archivo y en la sección "Fuentes de datos habituales".

**Diaria (o día por medio, ~10 min):**
1. `python3 scripts/actualizar.py` — refresca puntajes de Metacritic, regenera fichas y
   sitemap, y reporta: debuts con puntaje, lanzamientos de hoy/mañana (candidatos a
   noticias) y faltantes. Este paso no necesita a Claude.

   **Mirar los tres chequeos del medio**, que reportan fuerte pero no frenan el deploy:
   duplicados, fechas estimadas y favoritos. Los tres cubren el mismo tipo de error —**el que
   no se ve mirando el sitio**— y por eso corren todos los días: ninguno toca la red.

   El de estimados salió del 02/09/2026, cuando el usuario encontró a ojo tres juegos que
   decían "AGOSTO 2026" con agosto terminado. **Un estimado vencido no se ve roto:** la fila
   sale prolija, en su bloque "SIN FECHA CONFIRMADA", afirmando que algo sale en un mes que ya
   pasó, y cuanto más viejo es el dato más convincente parece. Cuando salte uno, **no asumir
   que se retrasó**: de aquellos tres, uno ya había salido, otro había salido ocho meses
   ANTES de lo que decíamos y el tercero nunca tuvo esa fecha. Hay que ir a la tienda.

   **Y mirar el cuarto, el de los próximos 14 días contra las tiendas** (`verificar-proximos.py`,
   desde el 05/10/2026). A diferencia de los otros tres, toca la red: pregunta a Xbox y a la
   eShop por cada juego con día de las próximas dos semanas y avisa si la tienda tiene otra
   fecha, dice "sin día" o la ficha de Microsoft es sólo de PC. Salió de la revisión de los
   "dados por lanzados", donde el error más común resultó ser **el retraso que nadie cargó**
   (Don't Fret, Steins;Gate). La primera corrida encontró uno más en el acto: Pardon My
   French Toast, que figuraba el 15/10 y las dos tiendas de Nintendo tenían el 29. Las
   alertas se verifican igual a mano: Xbox a veces da como fecha el día en que abrió la
   reserva, y lo que "no encuentra" no prueba nada (nombres traducidos, signos raros).
   PlayStation no entra porque la PS Store no responde sin navegador.

   **Mirar el final.** Si dice `⚠⚠ N PASO(S) FALLARON`, no subir. Son dos cosas distintas:
   un **generador** que falla deja su página como estaba —se ve bien y está vieja, que es
   por qué nadie lo nota—, y `verificar-favoritos.py` avisa de algo peor: que la estrella
   de favoritos se desenchufó y **la portada puede quedar en blanco**. `js/main.js` llama a
   `favBotonHtml()` en medio del render y esa función vive en `js/favoritos.js`; si se
   renombra o el script deja de cargarse, el calendario no se dibuja. Ese chequeo no toca
   la red, así que corre todos los días.
2. Cargar noticias de los lanzamientos del día y eventos (debuts, Game Pass, betas).
   Las de **un juego** van en su campo `noticias` dentro de `datos/juegos.js`; las que **no
   cuelgan de un lanzamiento** (PS Plus y Game Pass del mes, un Direct, un cierre de estudio)
   van en `datos/noticias.js`. La página `/noticias` mezcla las dos y las ordena por fecha.

   `actualizar.py` recuerda al final cuántas noticias propias hay y hace cuánto se cargó la
   última. Lo que conviene mirar, en este orden: **retrasos** (son lo que más se busca y lo
   que más le importa a un calendario: además de la noticia, hay que corregir la fecha del
   juego), **Directs y State of Play**, y los **juegos del mes** de PS Plus y Game Pass.
   Si no pasó nada que valga la pena, no se fuerza: una entrada floja vale menos que ninguna.

   **Las fuentes que hay que abrir.** Sin esta lista el paso es reactivo: `actualizar.py`
   dice qué juegos salen y cuáles debutaron con puntaje, y se busca cada uno por su nombre.
   Eso encuentra lo que le pasa a los juegos **ya cargados** y se pierde todo lo de afuera —
   así se nos pasó el catálogo de PS Plus de agosto hasta el 13/08/2026, y así faltaba Ghost
   of Yōtei: Edición Completa, anunciada el día anterior en el blog de PlayStation.

   | Fuente | Qué buscar ahí |
   |---|---|
   | [blog.latam.playstation.com](https://blog.latam.playstation.com/) | PS Plus, fechas nuevas de PS5, informes de jugabilidad. Es oficial y está en español. |
   | [news.xbox.com](https://news.xbox.com/es-mx/) | Game Pass y anuncios de Xbox. |
   | [Gematsu](https://www.gematsu.com/) | **Retrasos y fechas nuevas de consola.** Es el que primero los levanta, y son justo el material que le falta a `datos/noticias.js`. **Usar el feed, no la página:** `https://www.gematsu.com/feed` con `curl`. La portada está detrás de una verificación anti-bot que el 27 y el 28/08/2026 no dejó pasar al navegador, y esa no se saltea. El feed responde 200, trae las 20 últimas con fecha y es más cómodo de leer. |
   | [nintendo.com/us/nintendo-direct](https://www.nintendo.com/us/nintendo-direct/) | Directs y sus anuncios. |
   | [Vandal](https://vandal.elespanol.com/) y [3DJuegos](https://www.3djuegos.com/) | **Radar, no fuente de verdad.** Cubren mucho más que las anteriores, en español y con el criterio de qué le importa al público hispanohablante: rumores, ediciones, coberturas que Gematsu no toca por su sesgo japonés. |

   **Descubrir no es verificar.** Cualquiera de estas fuentes sirve para enterarse de que
   algo pasó, pero antes de tocar una fecha o una plataforma hay que verlo en la tienda.
   Esa doble pasada es la que atrapó que Creepshow salía solo en PC y que Nioh 3: Hell
   Rising era DLC. **Vale para todo: fechas, plataformas y juegos nuevos.** El 19/08/2026,
   de 31 datos que traían las fuentes, 14 no los respaldaba ninguna tienda.

   **Cómo verificar rápido, y en este orden:**

   1. **Nintendo primero, porque tiene API y responde diez juegos de una.** Buscando por
      nombre, o preguntando qué sale en un rango de fechas —esto último es lo que descarta
      un lanzamiento inventado—:

      ```
      https://searching.nintendo-europe.com/en/select?q=NOMBRE&fq=type:GAME&wt=json&rows=5
        &fl=title,dates_released_dts,system_names_txt,image_url_sq_s,publisher
      ```

      Devuelve una fila por plataforma, así que sirve igual para confirmar una fecha que
      para saber si un juego sale en Switch, en Switch 2 o en las dos.

      **Está armado en `scripts/buscar-eshop.py`** (desde el 16/09/2026; antes se reescribía en
      cada sesión en una carpeta temporal que se borraba sola):
      `python3 scripts/buscar-eshop.py "Nombre"` o `--rango 2026-10-01 2026-10-31`. Si no
      aparece, probar en nintendo.com/us/search con el navegador: la de EE.UU. a veces lo
      tiene antes (Moros Protocol, Ratatan).

   2. **Steam para lo demás que exista en PC**: `appdetails` da fecha, descripción en
      español, géneros y desarrollador. Su campo `type` es el que separa un juego de una
      expansión.

   3. **Xbox tiene API, y responde sin navegador** (desde el 17/09/2026):
      `python3 scripts/buscar-xbox.py "Nombre"`. Devuelve la fecha del catálogo de Microsoft;
      `9998-12-30` significa "sin día". El 17/09 resolvió en un minuto veinte juegos que antes
      había que abrir de a uno.

   4. **PS Store al final, de a uno.** Sus buscadores se arman con JavaScript, así
      que hay que **navegar de verdad** a cada búsqueda: pedir la página con `fetch` devuelve
      una cáscara vacía y parece que el juego no existe. En la PS Store el estado "Announced"
      con fecha ya es confirmación suficiente.

   **Si ninguna tienda lo tiene, no se carga y no se corrige.** Un dato sin respaldo es
   exactamente lo que este calendario no puede permitirse.

   Tres cosas salen de ahí, y conviene no quedarse solo con la primera:
   - una **noticia** (de un juego o propia);
   - a veces un **juego que falta** en el calendario;
   - a veces una **corrección de fecha o de plataformas** de uno que ya está.

   Ojo con el catálogo de PS Plus: los planes Extra y Deluxe suman juegos viejos, que **no
   son estrenos**. Van como noticia, pero no llevan `psplus: true`, que está reservado para
   los que debutan en el servicio el día que salen.

   **Los rumores van con categoría `RUMORES` y no tocan los datos.** Nunca modifican `fecha`,
   `plataformas` ni ningún campo del juego: viven dentro de la noticia, nombrando quién lo
   reportó y en condicional. La regla completa, con el motivo, está en la cabecera de
   `datos/noticias.js`. En la página se distinguen solas: la etiqueta va con borde punteado.
2 bis. `python3 scripts/novedades-steam.py` — **lo que anuncian los propios estudios.**

   Trae las novedades de la página de Steam de cada juego que está por salir o salió hace
   menos de 30 días. Es fuente primaria: no es un medio contando lo que dijo el estudio, es
   el estudio. El appid sale de la URL de la carátula, así que no hay nada que cargar: 316
   de los 349 juegos lo tienen.

   **Para qué sirve, con números.** El 20/08/2026 los juegos chicos eran los que mejor
   rendían en Google —"sombras: negative frames" tenía 20% de CTR contra 0,6% del sitio
   entero— y son justo los que las webs grandes no cubren. En su primera corrida encontró
   cuatro fechas que ninguna otra fuente nos había dado, las cuatro de juegos que teníamos
   como estimados: Crimson Moon (1 de septiembre), TOEM 2 (29), Woodo (16) y Hunting
   Simulator 3 (29 de octubre).

   El script guarda lo que ya mostró en `datos/novedades-steam.json`, así cada día aparece
   sólo lo nuevo. Cuando un anuncio de fecha nombra un día distinto al que tenemos, lo avisa
   al final con ⚠.

   **La mayoría de lo que publica un estudio no es noticia para un calendario**: notas de
   parche, concursos, descuentos, un vinilo. El filtro mira sólo el título y descarta eso; se
   puede ver todo con `--todos`. Si algo se cuela y no aporta, no se carga: una entrada floja
   vale menos que ninguna.

   **Sólo cubre Steam.** Los exclusivos de Nintendo y PlayStation quedan afuera y siguen
   dependiendo de las fuentes de arriba.
3. `python3 scripts/post-diario.py` — imprime los textos para X y Bluesky con el conteo de
   caracteres de cada red. No publica nada: se copia y se pega. Correrlo **después** de
   cargar las noticias, así el texto sale con los datos del día.

   **Son dos posteos por día desde el 18/09/2026.** El primero es informativo y se elige
   entre A (lanzamientos del día), B (lo que viene en la semana) y C (cuenta regresiva). El
   segundo es siempre la D, **"¿Lo vas a jugar?"**: invita a votar en la ficha de un juego que
   sale en los próximos 30 días. Nació porque en la primera semana los votos casi no se
   usaron: el botón está en la ficha, pero nadie llega a la ficha a votar si no se lo piden.
   El juego rota por día y nunca repite el de la cuenta regresiva. Cuando junta 5 votos, el
   posteo cita el porcentaje de "sí", que es lo que da ganas de entrar a ver el resto.
4. Commit y deploy.

**Mensual, además — suscripciones:**

Esto no lo cubre ningún script y es el agujero por el que se escapó Big Walk: durante meses
el calendario tuvo **292 juegos y cero con el badge de PS Plus**, y tres juegos de agosto
entraban a Game Pass el día del estreno sin tenerlo marcado. Los servicios anuncian una vez
por mes y hay que ir a buscarlo:

- **PS Plus**, a fin de mes: [blog.latam.playstation.com](https://blog.latam.playstation.com/).
  Los juegos mensuales se anuncian unos días antes de que empiecen, en general **el último
  miércoles del mes, cerca del mediodía de Argentina**: una rutina diaria de ese miércoles
  hecha a la mañana todavía no los encuentra, así que hay que volver a mirar después.
- **Game Pass**, dos veces por mes: [news.xbox.com](https://news.xbox.com/es-mx/).

De cada anuncio salen tres cosas: marcar `psplus: true` o `gamepass: true` en los juegos del
calendario que aparezcan (solo los que **se estrenan** en el servicio; el catálogo viejo no
va, porque esto es un calendario de lanzamientos), una entrada en `datos/noticias.js` con
categoría `SUSCRIPCIONES`, y **la tanda completa en `datos/suscripciones.js`** (desde el
29/09/2026). De ahí salen `/ps-plus-octubre-2026` y `/game-pass-octubre-2026`, una página por
servicio y por mes, porque "PS Plus octubre 2026" es una búsqueda que vuelve todos los meses.
Ahí sí van **todos** los juegos de la tanda, estén o no en el calendario, porque quien lo
busca quiere la lista entera: los del calendario llevan su `id` y enlazan a la ficha, los
demás van con `id: null` y su propia `imagen` vertical: casi ningún juego de suscripción está
en el calendario, y sin carátula la tarjeta queda vacía. Primero Steam `library_600x900`; si
Steam no la tiene (F1 25 no la tiene), la PS Store suele tener una de 444×666 entre las
imágenes de la ficha. En la noticia va la carátula del juego más fuerte. Cada anuncio es una tanda nueva dentro del mes (mensuales,
catálogo Extra y Premium, primera y segunda tanda de Game Pass). Un mes sin tandas no genera
página. Lo arma `scripts/generar-suscripciones.py` y la página del mes lo enlaza sola.

A la página se llega por tres lados, y los tres se mantienen solos (desde el 30/09/2026):
la **noticia** del anuncio lleva `pagina: "/ps-plus-octubre-2026"` y su tarjeta enlaza
primero ahí (en el RSS, el ítem apunta a esa página); la **portada** tiene un bloque "PS PLUS
Y GAME PASS" en la columna lateral, que `generar-suscripciones.py` reescribe entre los
marcadores `SUSCRIPCIONES:INICIO` y `SUSCRIPCIONES:FIN` de `index.html` con las páginas del
mes en curso y del siguiente (el siguiente porque el anuncio sale antes de que empiece el
mes); y la **página del mes** y las de PS5/PS4/Xbox de ese mes, con un botón. Por eso en
`actualizar.py` las suscripciones se generan antes que las noticias.

**Semanal, también — mirar qué pide la gente (desde el 29/09/2026):** el usuario pasa una
captura de Search Console → Rendimiento → Comparar "últimos 7 días contra los 7 anteriores",
pestañas **Páginas** y **Consultas**. Sirve para poner el esfuerzo donde hay búsquedas: una
ficha que gana impresiones (NASCAR 26 a fines de septiembre) merece novedades, gameplay y
crítica antes que otra que nadie mira, y una consulta que aparece sin página que la conteste
(por ejemplo "juegos ps5 octubre") es la pista de qué página falta. Una vez por semana
alcanza: con estos volúmenes, los datos de un día son ruido.

**Páginas por consola y mes (desde el 29/09/2026; con `noindex` desde el 05/10/2026, ver "La
caída del 24/09/2026" en la sección de SEO):** `/ps5-octubre-2026`,
`/switch-2-noviembre-2026` y así, para búsquedas como "juegos de PS5 de octubre". Las arma
`generar-meses.py` sin ningún dato nuevo: desde septiembre de 2026 en adelante (`PRIMER_MES_PLAT`), y sólo cuando
esa consola tiene al menos 5 juegos con día confirmado ese mes (`MINIMO_PLAT_MES` en
`comun.py`). Con menos, la página sería una lista de dos filas que Google lee como
contenido flaco. Se enlazan desde la página del mes y desde `/ps5`, `/xbox`, etc. Los meses que pasan **quedan
como archivo** ("juegos de PS5 que salieron en septiembre"), igual que las páginas de mes
generales: lo decidió el usuario el 01/10/2026, cuando el cambio de mes borró las cuatro de
septiembre. Sólo se borra una si la consola baja de 5 juegos con día ese mes. Se decidió empezar así y **medir antes de
ampliarlas**: si en un mes no reciben impresiones, se revisa si valen la pena.

**Semanal:**
5. Barrido de releases.com de **todos los meses ya cargados en el calendario**, no solo del
   mes en curso y el siguiente.

   **Ya no hace falta la extensión de Chrome**: desde el 10/08/2026 el barrido se hace con el
   navegador de la app. `curl` sigue dando 403, pero el navegador carga bien.

   **El panel del navegador tiene que tener tamaño real** (`resize_window` a 1280×1600 antes
   de empezar). Si `window.innerHeight` es 0, releases.com renderiza apenas los primeros
   juegos y el resto nunca carga: el 19/08/2026 una página devolvió 8 juegos con el panel sin
   tamaño y 47 con el panel dimensionado. Un barrido hecho así parece completo y no lo está.
   Después de cargar hay que hacer scroll al fondo en un bucle hasta que deje de crecer.

   `fetch()` desde la página no sirve: devuelve el HTML inicial, sin lo que carga después.

   Cada página se raspa con este selector, que devuelve fecha, título y plataformas de cada
   juego:

   ```js
   document.querySelectorAll('.RWP-Calendar-Group')          // cada bloque de fecha
   //   dentro: .RWPCC-CalendarItems-CardControl             // cada juego
   //   el nombre: a.RWPCC-CalendarItems-CardControl-Name
   ```

   Conviene acumular en `localStorage` entre navegaciones y volcar todo al final.

   **Al cruzar los resultados, "Switch 2" contiene "Switch".** Si se busca la etiqueta
   `Switch` sin sacar antes `Switch 2`, todo juego de Switch 2 aparece como si también saliera
   en Switch: el 19/08/2026 eso infló la lista de diferencias de plataforma de 49 a 107, todas
   falsas. Hay que quitar `Switch 2` de la cadena y recién entonces buscar `Switch`.

   **Dos trampas al comparar con el calendario:**
   - releases.com mezcla **expansiones y DLC** con los juegos. Antes de cargar algo, mirar el
     `type` en la API de Steam: el 10/08 casi entra "Jurassic World Evolution 3: Crocodilia
     Coast", que es una expansión de un juego de 2025.
   - Comparar por **título en inglés falla** con los que tenemos en español: Dragon Quest
     Monsters figuraba como "The Withered World" y nosotros lo teníamos como "El reino
     marchito". Comparar también por `id` antes de dar uno por faltante. releases.com sigue sumando
   juegos a meses futuros después de que los cargamos, así que un mes barrido una vez queda
   desactualizado en pocas semanas. Hay que buscar dos cosas:
   - juegos nuevos que no estén en `datos/juegos.js`;
   - cambios de fecha y de plataformas de los que ya están (las fechas se adelantan y se
     atrasan; ej. Hot Wheels Infinite Rush pasó del 24 al 10 de septiembre).

   **releases.com también inventa lanzamientos que no existen.** El 19/08/2026 listaba Super
   Mario Sunshine para Switch 2 el 13/08 y Minecraft para Switch 2 el 27/10, y ninguno de los
   dos aparece en la eShop en esas fechas: son juegos que llegan por Nintendo Classics o por
   una actualización gratuita, no lanzamientos. La eShop europea sirve para verificarlo de una,
   preguntando qué sale en un rango de fechas:

   ```
   https://searching.nintendo-europe.com/en/select?q=*&wt=json&rows=40
     &fq=type:GAME AND dates_released_dts:[2026-10-25T00:00:00Z TO 2026-10-29T00:00:00Z]
     &fl=title,dates_released_dts,system_names_txt,image_url_sq_s,publisher
   ```

   Si un juego que releases.com anuncia para una fecha no está en esa lista, no se carga.

   **Y no inventar la URL de la carátula.** Con el appid a mano da tentación armar
   `.../apps/<appid>/library_600x900.jpg` de memoria, pero muchos juegos no tienen la
   vertical y esa URL da 404. El 28/08/2026 cayeron así cuatro de ocho juegos nuevos
   —Flamecraft, Train Sim World 7, Graveyard Keeper 2 y Transport Fever 3—. Las agarró
   `verificar-enlaces.py` antes del deploy, pero el camino corto es dejar `imagen: null`
   y correr `caratulas-igdb.py`, que las busca donde sí existen.

   **Y parte lanzamientos en dos.** Octopath Traveler y Octopath Traveler II figuraban como dos
   juegos distintos el 1 de octubre; la eShop muestra un solo producto, el bundle de los dos,
   que ya teníamos cargado. Lo mismo con Dragon's Dogma 2, que es Dragon's Dogma 2: Dark Arisen.

   **Cotejar por id, no por nombre.** Al cruzar lo que devuelve releases.com contra
   `datos/juegos.js`, la comparación por título genera **falsos faltantes**: releases.com
   escribe "Diablo 4" y nosotros "DIABLO IV" (arábigo contra romano), o lista "Dragon Quest
   Monsters: The Withered World" mientras nosotros tenemos el título en español ("El Reino
   Marchito"). Las dos veces el juego ya estaba cargado. El costo es tiempo revisando de
   más, nunca datos duplicados, porque el chequeo por id lo frena antes de escribir. Si un
   juego "falta" y es de una saga conocida, buscarlo también por su nombre en el otro idioma
   y por el número en la otra grafía antes de darlo por nuevo.

   **releases.com no sirve para los meses lejanos.** El 25/08/2026 tenía diez juegos de consola
   en todo noviembre y diciembre, y los diez ya estaban cargados: el problema no era nuestro
   barrido, era la fuente. Para esos meses conviene preguntarle a la eShop por rango de fechas,
   que devuelve el catálogo de Nintendo completo:

   ```
   https://searching.nintendo-europe.com/en/select?q=*&wt=json&rows=200
     &fq=type:GAME AND dates_released_dts:[2026-11-01T00:00:00Z TO 2026-11-30T00:00:00Z]
     &fl=title,dates_released_dts,system_names_txt,publisher,image_url_sq_s,nsuid_txt
     &sort=dates_released_dts asc
   ```

   Ojo con dos cosas: devuelve **una fila por plataforma**, hay que juntar por título; y la
   fecha **31 de diciembre es un comodín** que significa "en 2026, sin día". Esos van con
   `estimado: true`. Un `nsuid_txt` propio confirma que es un producto de la tienda y no una
   incorporación al catálogo de Nintendo Switch Online.

   URLs del barrido: `https://www.releases.com/calendar/games?at=2026-Sep-01` y variantes
   (`-Sep-09`, `-Sep-18`, `-Sep-26`…). Cada carga muestra ~10 días, así que hacen falta 3 o 4
   por mes. Al final de cada mes aparecen los bloques "Estimated <mes>" y "Estimated Q<n>":
   esos van con `estimado: true` y `fechaEstimada`.
5 bis. **Verificar antes de escribir.** Todo lo que devuelve el barrido —juegos nuevos,
   fechas y plataformas— pasa por la misma comprobación en tienda que la rutina diaria, con
   el orden y las trampas que están explicadas ahí (paso 2, "Descubrir no es verificar").
   Vale la pena agrupar por tienda: Nintendo se resuelve en una consulta para diez juegos y
   PS Store y Xbox hay que caminarlas de a una.

   La proporción del 19/08/2026 da una idea de por qué: de 13 juegos "faltantes", 9 no
   existían como lanzamiento; de 18 diferencias de plataforma verificadas, 6 no las respaldaba
   ninguna tienda.

   **Diferencias descartadas: dejarlas anotadas.** El barrido las vuelve a marcar cada semana,
   así que si no queda escrito que ya se verificaron se pierde el trabajo. Las del barrido del
   10/09/2026, todas comprobadas el 11/09 y **ninguna se aplica**:

   | Juego | Lo que decía releases.com | Lo que dice la tienda |
   |---|---|---|
   | Forever Ago | + Switch 2 | No está en la eShop ni en Nintendo US. Xbox sí, y ya lo teníamos |
   | Castlevania: Belmont's Curse | + Switch 2 | La eShop y Nintendo US sólo tienen la de Switch |
   | Ratatan | + PS4, PS5, Xbox | La PS Store no lo encuentra y Xbox da cero resultados |
   | Tenebris Somnia | + Switch | No está en la eShop ni en Nintendo US |
   | ONE PIECE: Grand Gourmet | + PS5, Xbox | No está en la PS Store ni en la de Xbox |
   | Remothered: Red Nun's Legacy | + Switch 2 | No está en ninguna tienda de Nintendo |
   | Godzilla: Destroy All Monsters Melee Remastered | + Switch | Nintendo US lo vende sólo como producto de Switch 2 |
   | Barbie Rewind | + PS5, Switch | Nintendo no lo tiene. La PS Store tiene la ficha pero no dice qué consola: el PS5 que figura en el calendario queda por confirmar cuando publiquen el producto |
   | SOMBRAS: Negative Frames | + Xbox | La tienda de Xbox no lo lista — **Cargado el 18/12**: ya se vende ahí, con fecha del 3/12 (Xbox Wire dice 21/12) |

   De ese mismo barrido **sí** eran ciertas, y ya están aplicadas: Dynasty Warriors 3
   Complete Edition Remastered (PS5), Silver Pines (Xbox), Order of the Sinking Star
   (Switch 2), Echo Weaver (PS4 y Switch 2, además del PS5 que ya tenía), Castlevania:
   Belmont's Curse (Xbox), Toy Story 3 Complete Edition (PS5), Tales of Eternia Remastered
   (PS5, Switch y Switch 2), Tenebris Somnia (Xbox), Final Fantasy Resonance (Switch y Xbox),
   ONE PIECE: Grand Gourmet (Switch) y Hasbro Games Junior Collection (Switch).

   **Ratatan estaba mal cargado de antes** y lo destapó este repaso: figuraba en Switch y para
   el 15 de octubre, pero Nintendo lo vende como producto de **Switch 2** y con fecha del
   **14**. Quedó corregido. El barrido no lo marcó porque sólo compara plataformas que sobran,
   nunca las que están de más en el calendario.
   **Barrido del 17/09/2026.** releases.com ya **carga todo en una sola página**: con el panel
   a 1280×1600 y scroll hasta el fondo, una visita devolvió 813 entradas desde el 15 de
   septiembre hasta 2030, así que no hace falta recorrer semana por semana. Cruzado contra
   `api/juegos.json` dio 181 "faltantes", de los que la gran mayoría eran de PC, sin fecha
   ("Estimated 2026") o títulos que ya teníamos en español.

   **Se cargaron 20**, todos verificados en tienda: God of War: Laufey, Fable, Persona 4
   Revival, Stranger than Heaven, Warhammer 40,000: Boltgun 2, Tropico 7, Road Kings, TankRat,
   Wandering Sword, Sonic Pico Park, Prinny Party, Ranger's Path, Kingdom of Night, Chained
   Beasts, Agefield High (dos entradas, PS5 y Xbox), 9 R.I.P. sequel, Fading Echo, The
   Posthumous Investigation y Hope in the City. **Faltaban juegos grandes de 2027** porque ese
   año se cargó desde el Direct y los estimados, nunca con un barrido completo.

   **Dos casos dudosos encontrados por `verificar-lanzados.py`. El usuario decidió dejarlos
   como están (17/09/2026), así que no hay que volver a marcarlos:**
   - **Steins;Gate Re:Boot figura salido en Xbox el 20/08**, pero la tienda de Xbox no lo
     tiene con ningún nombre, y Steam lo da como lanzado en PC el 19/08. Todo indica que ese
     día salió sólo en PC, que por la regla de siempre no entra.
   - **Disney Dreamlight Valley: Honeyglow Woods es un pack de expansión**, como dice su propia
     descripción. Xbox lo vende también como "Edición Honeyglow Woods", el juego base con el
     pack, pero lo que salió el 08/07 es contenido nuevo para un juego de 2022. Por la regla
     del DLC no debería estar.
   **Barrido del 24/09/2026: la página ya no carga todo con scroll.** Esa semana mostraba
   sólo lo que quedaba del trimestre y cortaba en los bloques "Estimated", por más scroll que
   se hiciera. Lo que sí anda es el endpoint que la propia página usa para traer cada día,
   que se puede llamar con `fetch` desde una pestaña abierta en releases.com (pestaña
   abierta, no `curl`, que sigue dando 403):

   ```js
   // Code: un día (Y2026-M10-D8), un mes estimado (Y2026-M10), un trimestre (Y2026-Q4)
   // o un año (Y2027). Un día sin juegos no devuelve grupo.
   fetch(`/partial/Releases.Www.PL.Calendar.Group?Code=${code}&Category=games` +
         `&Section=Calendar&Interval=Dates&Direction=Forward&GroupMode=Feed`,
         {method: 'POST', headers: {'X-Requested-With': 'XMLHttpRequest'}})
   // plataformas completas: .RWPCC-CalendarItems-TypeAndVersionsControl-Version
   // (en pantalla se cortan con "+2", pero en el HTML están todas)
   ```

   Hay que recorrer un día por vez, del día de hoy al último mes cargado, más los códigos de
   los meses, trimestres y años estimados: unos 230 pedidos, que tardan un par de minutos.
   El navegador corta cualquier script que pase de 45 segundos, así que el recorrido se
   lanza sin esperarlo, guarda el avance en `window` y se consulta después.

   **Resultado:** 659 entradas. **Se cargaron 9**, todos verificados en tienda:
   Middle-earth: Shadow of Mordor y Shadow of War (las dos para Switch 2), Keep Driving
   (Xbox), Deck of Haunts (Xbox), Quern - Undying Thoughts (Switch), BeamNG.drive (PS5),
   The Ascent Ultimate Edition (Switch 2), Eternal Anima (PS5) y EXODUS (PS5 y Xbox).
   **Plataformas sumadas:** Xbox a Sesame Street: Alegría y Amigos, Horse Club Ride West,
   Romancing SaGa 3 y Final Fantasy VII Revelation; PS5 a Horse Club; PS4 a Bluey's Happy
   Snaps. **Tomb Raider: Legacy of Atlantis** estaba el 10/02 en Switch 2 y el lanzamiento
   es el 12 en las tres consolas: el 10 es el acceso anticipado de la Deluxe.

   Diferencias del mismo barrido que **no respalda ninguna tienda**, comprobadas el 24/09:

   | Juego | Lo que decía releases.com | Lo que dice la tienda |
   |---|---|---|
   | Chained Beasts | + Xbox, Switch | No está en la tienda de Xbox ni en la eShop |
   | Cotton Reboot! High Tension! | + PS4, Switch | No está en la eShop |
   | Rogue Reigns · Stage Tour · Wo Long 2 | + Switch 2 | Ninguno está en la eShop |
   | Sonic Pico Park · Fate/EXTRA Record · Muramasa: Revenant Blades | + Switch y Switch 2 | Ninguno está en la eShop |
   | Danganronpa 2x2 | + Switch, Switch 2, Xbox | Xbox cargado el 10/12 (14/1). Switch y Switch 2: **cargados el 22/12** |
   | Wandering Sword | + Switch, Xbox, Switch 2 | Ídem |
   | Dragon Quest Monsters: The Withered World | + Xbox | Xbox no lo lista |
   | Silent Hill: Townfall | + Switch 2 y Xbox el 24/03/2027 | Ni la eShop ni Xbox lo tienen. Coincide con el fin de la exclusividad de seis meses, pero sin tienda no se carga |
   | The Wolf Among Us Remastered | + PS4 | La PS Store lo tiene sólo para PS5 |
   | It Takes Two | Switch 2 el 15/10 | No hay ninguna edición nueva en Nintendo |
   | Magical Craft · Million Depth | Switch | No están en la eShop ni en Nintendo US |
   | Path of Exile 2 | PS5 y Xbox el 11/12 | Es la versión 1.0 de un juego que ya está en consolas desde 2024, en acceso anticipado: no es un lanzamiento nuevo |
   | Jurassic World Evolution 3: Prehistoric East · BALL x PIT: Risen Ballbylon · Cairn: Deep Water | — | Expansiones |


   **Barrido del 08/10/2026** (mismo método, del 8/10 al 30/04/2027 más los códigos de mes,
   trimestre y año): 521 entradas, 366 de consola. **Se cargaron 6**, todos verificados en
   tienda: YAR: Forgotten Throne (PS5 y Xbox), Just Dance: Decades of Hits (Xbox), Frankenstein:
   Awakening of Horror (PS5 y PS4), Hazard Levels (PS5 y Xbox), BrokenLore: ASCEND (PS5, estimado
   enero de 2027) y la Holiday Play Edition de Rudolph the Red-Nosed Reindeer (Switch 2).
   **Plataformas sumadas:** Switch a Sturmjäger y PS5 a Ultimate Admiral: Dreadnoughts. Casi
   todas las demás diferencias ya estaban en las tablas de descartes de arriba o en la de
   pendientes. Se comparó contra `api/juegos.json` del sitio publicado, que se puede leer
   con `fetch` desde la misma pestaña de releases.com: así el cruce se hace entero en el
   navegador, sin copiar 366 filas a mano. **Ojo:** salir de releases.com a otra página
   borra lo que quedó en `window`; verificar en las tiendas después de anotar el cruce.
   **Barrido del 15/10/2026** (mismo método, del 15/10 al 30/04/2027 más los códigos de mes,
   trimestre y año): 523 entradas, 364 de consola. **Se cargaron 5**, todos verificados en
   tienda: Dog Man: Bark in Action (PS5, PS4, Xbox y Switch, 27/10), Hunter's Moon (PS5, 26/10),
   Planted! (PS5 y Xbox, 29/10), Terrible Lizards (Xbox, 29/10) y The End of the Sun (Xbox,
   4/11). **Corregidos:** Whirlight pasa de estimado a 12/11 (eShop), Sonic Pico Park del 11 al
   12/11 (PS Store), y se sumó Xbox a Escape Academy 2 y a Warrior Cats. Los trimestres y los
   "2027" sin mes quedan para el backlog de la mensual (paso 12 bis). Diferencias de este
   barrido que **no respalda ninguna tienda**, además de las que ya estaban en las tablas:

   | Juego | Lo que decía releases.com | Lo que dice la tienda |
   |---|---|---|
   | Warhammer 40,000: Boltgun (Switch 2) · Hell is Us (Switch 2) · Cities: Skylines (Switch 2) · Harold Halibut · Eriksholm · Bubble Bobble 4 Friends: The Baron is Back · Shin chan (los dos) · Castlebound · Outbreak: Dead City · Piece by Piece | Switch o Switch 2, con día | Ninguno está en la eShop europea |
   | Supermarket Simulator · Among Us Story: On Guard · Rogue Reigns (28/10) | Con día | No están en la PS Store ni en la tienda de Xbox |
   | VOID/BREAKER | + Xbox el 4/11 | Xbox lo vende como "versión preliminar" (Game Preview): es acceso anticipado, no un lanzamiento |
   | Arizona Sunshine Remake | PS5, Xbox y Switch 2 el 21/01/2027 | **Cargado el 10/12** como Arizona Sunshine (PS5 y Xbox, 21/1): es una versión sin visor, en tercera persona. Switch 2: la eShop no lo lista |
   | Reshine · Gravhounds · RACCOIN | Con día o mes | Las tiendas los listan sin fecha |
   | Frostpunk | + Switch 2 | La eShop sólo tiene la de Switch, que ya está cargada |
   | Terrible Lizards (PS5) | + PS5 | La PS Store tiene el 29/10 pero no dice qué consola. Quedó cargado sólo en Xbox |
   | Crimson Desert Enhanced · DayZ Badlands · BALL x PIT: Risen Ballbylon · Cairn: Deep Water · Lightyear Frontier | — | Expansiones, actualizaciones o un 1.0 de un juego que ya estaba en consola |

   **Barrido del 22/10/2026** (del 22/10 al 30/04/2027 más los códigos de mes): 282 entradas.
   **Se cargaron 6**: Demons' Night Fever (PS5 y Switch, 22/10), Duskpunk (PS5, 20/10), The
   Walking Trade (PS5 y Xbox, 23/10), Gothic 3 Classic (PS5 y Xbox, 24/11), Guns of Eschaton
   (PS5 y Xbox, 8/12) y la versión de Switch 2 de Remothered: Red Nun's Legacy (3/12, entrada
   aparte). Se sumó Xbox a Yet Another Zombie Survivors, a la venta desde el 20/08. **No se
   cargaron**: Hitman: Absolution, Cult of the Lamb, Riders Republic y Shadow of the Tomb Raider
   en Switch 2, Tingus Goose, Tape to Tape, Hillthorn, Lelu y Kloa, porque la eShop no los lista;
   Ancestors (PS5, Xbox y Switch 2 el 8/12), porque la de Xbox es la de 2019 y no hay ficha
   nueva; y Tomb Raider: Definitive Survivor Trilogy (Switch 2, 22/10), que la eShop lista con
   número de paquete (7007) sin decir qué trae: el Definitive Edition ya está en Switch 2 desde
   noviembre de 2025, y Rise y Shadow no tienen ficha propia. Revisar en la próxima semanal.

   **Barrido del 05/11/2026: releases.com estaba caído** (error 524 de Cloudflare: el servidor
   de origen no respondía, ni la portada ni el endpoint de los días). Se hizo sólo la parte de
   Nintendo, con la consulta por rango de la eShop europea del 5/11 al 30/06/2027 (63 juegos).
   **Se cargaron 5**, todos confirmados también en Nintendo US: Where the Seeds Fall (PS5 y
   Switch 2, 5/11), Waltz and Jam (PS5 y Switch 2, 3/12: el PS5 lo respalda el tráiler del
   canal de PlayStation, aunque la ficha de la PS Store todavía no diga la consola), Aeruta
   (Switch, 9/12), Astonishia Story (Switch, 11/02/2027) y la edición de Switch de Gennady
   (estimada para el cuarto trimestre: la eShop la lista para 2026 sin día). **No se cargaron**:
   DECAPOLICE (la eShop lo tiene en 2026 pero sin `nsuid`, o sea sin producto), Pocket Wheels
   (2026 sin día en la eShop europea; Nintendo US no lo tiene), Gloomgrave, Plinko Plonko Plunko
   y 28 Days Train Wreck Survivor (relleno). La fecha de la eShop europea para Dragon Quest
   Monsters (1/12) es la del acceso anticipado de la Deluxe; la normal sigue el 3/12. **PS Store
   y Xbox quedaron sin barrer: repetir el barrido completo en la semanal del 12/11.**

   **Barrido del 08/12/2026: releases.com detrás de una verificación de Cloudflare** que el
   navegador no pasó sola (y que no se saltea). Era la primera semanal desde el 05/11. Se hizo
   otra vez por la eShop europea, del 8/12 al 30/06/2027 (91 filas), cotejando a mano los que el
   cruce por nombre daba por faltantes (Layton y Attack on Titan 3 están con su nombre en
   español). **Se cargaron 8**, todos verificados en tienda: las ediciones de Switch 2 de
   Ancestors (8/12; el 09/12 se le sumaron PS5, que la PS Store tiene como producto aparte, y Xbox Series,
   que llega como mejora gratuita de la ficha de 2019 según el anuncio del estudio, y la ficha pasó a
   `/juegos/ancestors-the-humankind-odyssey`), Palia (8/12), Riders Republic (9/12) y Yooka-Laylee and the Impossible
   Lair: Definitive Edition (15/12; la PS Store no tiene la de PS5), Armatus (PS5 y Switch 2,
   7/1; Xbox sin día), Nubby's Number Factory (Xbox y Switch, 14/1; PS5 sin fecha), Temtem:
   Swarm en Switch (21/1) y The Eminence in Shadow: Phantom Echoes (PS5 y Switch 2, 13/5).
   **Corregidos:** Switch y Switch 2 sumados a Fate/EXTRA Record y a Spyder: Agent 8, y Switch
   sacado de Aeterna Lucis (ni la eShop europea ni Nintendo US tienen versión de Switch 1; la
   de Switch 2 salió el 3/12 en América y sale el 14/12 en Europa). **No se cargaron**, por
   relleno o por ser muy chicos: Parcel Simulator, Guidus Zero, Farm Love Legend, Royal Secret
   Love, Play-Doh Create ABCs, Mombo Combo Legacy, Twigs Adventure 64, Cat Me If You Can, United
   Skies, Brew & Dash, Full Throttle, Liquid Cat, Vector Trek, Seedbo, Clovalia, Forgotten
   Treasures, Polarity War, Miracles of Jesus, Battle Toy Cars, Egypt Farm, Phel the Penguin,
   Climb the Tsunami Obby, Mars Clicker, Breaking Gates, Deck of Robin Hood, Heidi's Legacy,
   Gloomgrave, CODE Bunny, Sokobomb, Feed the Deep, The Golden Seam y Dragon Dragon Fire Fire
   Deluxe. Quedan para mirar: Orpheus: To Hell and Back (Switch, 10/12), PICROSS S CLIMAX
   (Switch 2, 10/12), YAMIGATARI: FOR3ST (Switch, 9/12), Elements Destiny (Switch, 15/12),
   Sovereign Tower (Switch, 14/1), StarVaders (Switch, 14/1; en la PS Store sólo aparece su pack
   de apoyo, del 2/12) y Ooe (Switch, 24/12). Las diferencias de un día con la eShop europea
   (Layton, Tomb Raider: Legacy of Atlantis, Final Fantasy VII Revelation) son de huso horario o
   de región. **PS Store y Xbox quedaron otra vez sin barrer.**

   **Barrido del 10/12/2026: PS Store y Xbox**, sin releases.com (sigue detrás de la
   verificación de Cloudflare y no se insiste). Xbox: la grilla de xbox.com ordenada por fecha de
   salida, de la más lejana a la más cercana (`/en-US/games/browse?orderby=ReleaseDate+desc`, 23
   veces "Load more": 575 productos, de mayo de 2027 a octubre de 2026), con las fechas sacadas
   de displaycatalog en lotes de 20 ids y cruzadas por nombre contra el calendario. PS Store: la
   categoría de preventas (`/en-us/category/3bf499d7-7acf-4931-97dd-2667494ee2c9/1`), que es
   una selección de Sony de 55 productos y no el catálogo entero. **Se cargaron 7**: Titan Quest
   II (PS5 y Xbox, 15/1; esperaba en pendientes desde el 23/09 a que una tienda tuviera día),
   Broken Sword - Las Fuerzas del Mal: Reforged (PS5, Xbox y Switch, 21/1), Arizona Sunshine (PS5
   y Xbox, 21/1: la versión sin visor, en tercera persona), Curse of the Crimson Stag (Xbox,
   18/1; PS5 sin día), Quasimorph (Xbox, 17/12; PS5 sin día), Cast n Chill (Xbox, 21/12; PS5 sin
   día) y Monster Jam Mania (Xbox, 18/2, anunciado ese mismo día; las demás tiendas todavía no lo
   listan). Danganronpa 2x2 suma Xbox (14/1). **No se cargaron**: Gaelco Sports Collection
   (Xbox 21/1, la PS Store sigue sin día), Space Grunts: Chrono Shard, Mad Games Tycoon 2, Halver,
   Haul Yeah!, Rock, Paper, Rumble, Bad Magpie, PBA Pro Bowling 2027, Alphadia F y Dragon Ruins
   II (chicos o reediciones sin cobertura), y los simuladores y juegos de relleno de PlayWay,
   Ultimate Games, eastasiasoft y similares (Pharmacy Store Simulator, Village Merchant, Fell &
   Sell, Animal Shelter 2, I Am Jesus Christ, Winter Resort Simulator 3, Meat Grinder y otros).
   Heidi's Legacy ya estaba descartado. Las dos fechas de Xbox que no coinciden con las nuestras
   son de otros productos: Romancing SaGa 3 tiene una segunda ficha para el 16/2 (la nuestra, del
   4/2, es la principal) y el "Halloween" del 21/1 es Halloween Hellweave, otro juego.

   **Las reediciones de HAMSTER que faltaban** (unas cuarenta entre junio y septiembre, con
   cuatro cargadas) **no se van a buscar**: el usuario decidió el 24/09 cargarlas sólo de
   ahí en adelante. Está explicado en "Fuentes de datos habituales".
6. Trailers, carátulas y campo `relanzamiento` de lo que se haya agregado.
   Y los títulos: `python3 scripts/verificar-titulos.py --desde <fecha de la semanal anterior>`
   compara cómo sale cada juego nuevo en los posteos y en la pestaña contra el nombre de
   Steam. Las grafías con mayúsculas en el medio (BeamNG.drive, DuneCrawl, CloverPit) no se
   deducen de las MAYÚSCULAS de la base y van a mano en `CASO_PROPIO` o `TITULO_EXACTO` de
   `comun.py`; hasta el 19/10/2026 se descubrían recién al ver el posteo. Los nombres
   oficiales todo en mayúsculas (SOMA, ELDEN RING) quedan en formato título a propósito.
7. **Backlog de carátulas y trailers:** reintentar los que `actualizar.py` lista bajo
   "Faltantes". Suelen ser juegos que todavía no tenían ficha en Steam ni en la eShop cuando
   se cargaron; a medida que las tiendas publican assets, aparecen. Es un minuto de trabajo.
8. Regenerar todo (`generar-fichas`, `generar-plataformas`, `generar-feeds`, `generar-sitemap`)
   y verificar que las carátulas y los trailers nuevos devuelvan HTTP 200 antes del deploy.

8 bis. **Juegos dados por lanzados que capaz nunca salieron:**
   `python3 scripts/verificar-lanzados.py`.

   Es el error más caro que puede cometer un calendario y **no se ve mirando el sitio**: la
   ficha queda igual de prolija con la fecha equivocada. En agosto de 2026 aparecieron tres,
   cada uno por casualidad y por un camino distinto: Rivage figuraba salido el 13/08 y la
   PlayStation Store decía 22/09; Ratatan figuraba salido el 16/07 y no estaba en ninguna
   tienda; BloodRayne figuraba salido el 29/07 y su editor decía octubre.

   Hace dos pasadas:

   - **La confiable**: si Steam devuelve `coming_soon: true` para un juego que damos por
     lanzado, la fecha está mal. Ojo con una trampa que ya está resuelta en el script: si el
     juego **ya tiene puntaje**, salió, y ese `coming_soon` es de la versión de PC, que a
     veces llega después que la de consola. Culdcept Begins tiene 76 desde julio y en Steam
     figura para el cuarto trimestre.
   - **La de revisar a mano**: juegos lanzados hace más de tres semanas sin puntaje de
     crítica, sin puntaje de usuarios, sin noticias y sin duración. La mayoría son indies que
     no miró nadie —Flesh Made Fear está en la PS Store a 19,99 y es de esos— pero es la única
     forma de agarrar a los que no están en Steam, que es el caso de Ratatan y BloodRayne. Se
     verifica en la tienda de su plataforma; si no aparece en ninguna, la fecha está mal.

   **La primera revisión completa de esa lista, el 05/10/2026, encontró cinco errores en 39
   juegos**, y la mayoría eran del mismo tipo:

   - **Retrasos que nadie cargó.** Steins;Gate Re:Boot figuraba en Xbox el 20/08, que era la
     fecha oficial hasta que la versión de Xbox se pasó al 29/10 con el resto de las
     consolas; Don't Fret se pasó del 1/10 al "invierno de 2026" el 12/08; las versiones de
     consola de OVA Magica no salieron el 8/09. Ninguno tenía noticias, así que ningún
     chequeo diario los miraba. Steins;Gate además tenía una segunda entrada para las otras
     consolas el mismo 29/10: se fusionaron en la más vieja, con 301 desde la otra.
   - **Microsoft Store no es Xbox.** Pariente del anterior, encontrado unos días antes: Solo
     Leveling: Arise Overdrive figuraba como ya salido en Xbox porque la ficha de Microsoft
     Store era la de **PC** (`Windows.Desktop`). Antes de dar por buena una fecha de la
     tienda de Microsoft, mirar la plataforma en `displaycatalog` (`AllowedPlatforms`), o que
     `buscar-xbox.py` lo encuentre como juego de consola.
   - **Plataformas de más.** Geppy-X figuraba en Xbox, donde sólo existe la demo (y le
     faltaban PS5 y Switch, que sí salieron); BrokenLore: DON'T LIE sólo está en PS5.

   El resto de la lista estaba bien: indies que salieron y nadie reseñó.
9. **Enlaces vivos:** `python3 scripts/verificar-enlaces.py`. Comprueba que las 315
   carátulas y los 293 trailers cargados sigan respondiendo. Las URLs se rompen solas —Steam
   reorganiza sus CDN, un estudio borra su video— y **no se nota mirando el sitio**: una
   carátula caída muestra el mismo marcador que un juego que todavía no tiene, y un trailer
   roto sólo se ve si alguien entra a esa ficha y le da play. La primera corrida, el
   11/08/2026, encontró tres carátulas en 404 y un id de YouTube truncado a 10 caracteres.
   Reintenta antes de dar algo por roto, así que si marca algo, está roto de verdad.

**Mensual (fin de mes):**
9. Cargar el mes siguiente completo desde releases.com (el que todavía no existe en el
   calendario). A partir de ahí ese mes entra en el barrido semanal del punto 5.
   **Y escribirle la introducción en `datos/meses.js`** (desde el 02/10/2026): un párrafo
   que nombre los juegos fuertes del mes y sus días, como el intro de los recomendados. Va
   arriba de la lista en `/noviembre-2026` y las demás, que antes eran sólo enlaces y no
   contestaban "qué sale en noviembre". Si un juego nombrado cambia de mes,
   `generar-meses.py` lo avisa (busca el título completo dentro del texto), y hay que
   corregir el párrafo.
10. Duraciones: `python3 scripts/cargar-duraciones.py --aplicar`. Recorre **todos** los
    ports sin `duracion`, no solo los del mes nuevo, así que cubre el mes recién cargado y
    el backlog de una sola pasada. Tarda unos minutos (consulta de a uno, con pausa).
11. Repasar los "dudosos" que imprima el script: son títulos que coincidieron poco o que
    HLTB todavía no tiene cronometrados. Los que valgan la pena se cargan a mano.
12. **Backlog de noticias:** buscar noticias para los ~10 juegos mejor puntuados que no
    tengan el campo `noticias`. Se prioriza por puntaje porque son los que aparecen en el
    ranking y concentran las visitas. La diaria solo cubre lanzamientos de hoy/mañana, así
    que sin este paso los juegos viejos se quedan en cero para siempre.
12 bis. **Backlog de fechas estimadas:** los "Estimated Q3/Q4" de releases.com que el barrido
    semanal deja afuera. Al 10/08/2026 quedan ~35, casi todos de Q4. Son los más caros de
    cargar porque Steam no los encuentra —son juegos muy chicos o que en PC se llaman
    distinto—, así que hay que ir a la eShop o a la web del estudio de a uno. Van con
    `estimado: true` y su ancla de fin de trimestre. Vale la pena hacerlo de a tandas
    chicas: muchas de esas fechas se van a mover igual antes de confirmarse.
13. **Recomendados:** en `datos/recomendados.js`, mover el mes que termina de `mes` a
    `anteriores` —tal cual está, no se reescriben los textos— y armar la lista nueva en
    `mes`. El mes que se archiva se convierte solo en su página
    `/mejores-juegos-<mes>-<año>`, y esa página vale más que cuando se escribió porque los
    puntajes ya están. **Ojo con dejar el mismo mes en los dos lugares:** serían dos URLs
    con el mismo contenido. El generador lo avisa, pero conviene no llegar a eso.

    **La lista del mes que viene se puede publicar unos días antes** (decidido el 25/09/2026:
    octubre se publicó ese día para compartirlo en redes antes de que arranque el mes). Se
    hace el mismo movimiento de siempre, sólo que antes: el mes en curso pasa a `anteriores`
    y el nuevo entra en `mes`. La página del mes archivado no dice "el mes ya pasó" hasta que
    termina de verdad. Si se elige pero todavía no se quiere publicar, va en `proximo`, que
    los generadores ignoran. En cualquier caso, en la rutina mensual mirar si algún juego de
    la lista cambió de fecha y se fue del mes.
14. Evaluar archivo/limpieza de meses viejos del calendario.
15. Repasar la sección "Pendientes / ideas" de este archivo.

**Cuál usar si falta un juego de un mes ya cargado:** la semanal. La mensual solo estrena
meses nuevos; la semanal es la que vuelve sobre lo ya cargado y tapa los huecos.

**Cobertura por campo — qué rutina mantiene qué**

Regla del proyecto: **todo lo que se desactualiza solo tiene que estar en una rutina.**
Si algo no está en esta tabla, no lo mantiene nadie.

| Qué | Al cargar el juego | Después, quién lo mantiene |
|---|---|---|
| `metacritic` (y con eso el ranking) | — | **Diaria, automática.** `actualizar.py` busca puntaje para cualquier juego ya lanzado con `metacritic: null`, y **refresca el de los que ya lo tienen**: no queda congelado |
| `metacriticUsuarios` y `metacriticVotos` | — | **Diaria, automática.** Misma pasada, misma página: sin pedidos de más |
| `critica` (resumen de la prensa) | Diaria, paso 2, cuando el juego debuta con puntaje | Mensual, con el backlog que lista `actualizar.py`. Al 18/08/2026 están los 86 con puntaje: el backlog vuelve a llenarse solo cada vez que un juego debuta |
| `noticias` de un juego | Diaria, paso 2 (lanzamientos de hoy y mañana, y debuts con puntaje) | Mensual, paso 12 (los mejor puntuados que sigan sin noticias) |
| `datos/noticias.js` (PS Plus, Game Pass, Directs, retrasos) | Diaria, paso 2 | Diaria: `actualizar.py` avisa hace cuántos días se cargó la última |
| Noticias y fechas de los juegos chicos | Diaria, paso 2 bis | Diaria: `novedades-steam.py`, con lo que anuncia el propio estudio |
| `gamepass` y `psplus` | Al cargar, si ya se sabe | **Mensual, sección "suscripciones"** |
| `fecha` y `plataformas` (cambian solas) | — | Semanal, paso 5 (barrido de releases.com) |
| Juegos nuevos | Semanal, paso 5 | Mensual, paso 9 (estrena el mes siguiente) |
| `estimado` / `fechaEstimada` | Semanal, paso 5 | Mensual, paso 12 bis (backlog de Q3/Q4) |
| `imagen` y `trailer` | Semanal, paso 6 | Semanal, paso 7 (los que faltan) |
| **Que esas URLs sigan vivas** | — | **Semanal, paso 9:** `python3 scripts/verificar-enlaces.py` |
| **Que un juego dado por lanzado haya salido** | — | **Semanal, paso 8 bis:** `python3 scripts/verificar-lanzados.py` |
| **Que un juego no esté cargado dos veces** | — | **Diaria, automática** (`verificar-duplicados.py` dentro de `actualizar.py`) |
| **Recomendados del mes** (`datos/recomendados.js`) | — | **Mensual, paso 13:** mover el mes que termina a `anteriores` y armar la lista del que entra |
| `duracion` (HLTB) | Mensual, paso 10 | Mensual, paso 10 (recorre todos, no solo los nuevos) |
| `descripcion`, `genero`, `desarrollador` | Semanal / Mensual, al cargar | — (no se desactualizan) |
| Datos estructurados del trailer | — | Diaria, automática (`cargar-meta-trailers.py`) |
| `alta` | — | Diaria, automática (`actualizar.py` la sella) |
| `sitemap` y `lastmod` | — | Diaria, automática |

**Lo que NO cubre ninguna rutina, a propósito:** la difusión (posteos, mensajes a feeds y
blogs, directorios de API). Eso vive en `difusion/`, con su propio registro y sus fechas.
El posteo diario sí está en la rutina diaria, paso 3.

## Desarrollo local

Servidor local para previsualizar (cualquiera sirve, es un sitio estático):

```
python3 -m http.server 8080
```

y abrir http://localhost:8080

## Pendientes / ideas

### Ideas del usuario del 27/08/2026 (sin empezar)

- **Anunciados sin respaldo de tienda — revisar en la semanal (actualizado el 23/10/2026).**
  Los trajo Gematsu y **ninguno se cargó**, porque ninguna tienda de consola los lista. No es
  que estén mal: es que todavía no aparecieron. Se revisan de nuevo en cada semanal y entran
  en cuanto la tienda los tome.

  | Juego | Lo que dice la fuente | Qué falta |
  |---|---|---|
  | Beyond the Dark: Nightwatch | Switch 2, 22 de octubre | No está en la eShop, ni en PS Store, ni en Xbox |
  | Airframe Ultra | 5 de noviembre | Steam confirma el día, pero es la fecha de PC. Ninguna tienda de consola lo lista, y la página de Steam no nombra consolas |
  | Yomawari: The Long Night Collection (PS5) | PS5, 5 de noviembre en occidente | La PS Store de AR y la de US sólo tienen la de PS4 |
  | Yomawari: Lost in the Dark (PS5) | PS5, 5 de noviembre en occidente | Ídem |
  | Tianji: Shadow of the Ancients | PS5, Switch 2, Switch y PC | No tiene fecha, así que no hay fila de calendario que hacer |
  | Terranigma | 14 de enero de 2027 en PS5, Xbox, Switch 2 y Switch (Gematsu, 16/09) | La PS Store dice "por determinar", Xbox lo lista sin fecha, Steam dice "próximamente" y la eShop no lo tiene — **Cargado el 15/12**: la PS Store y la eShop ya tienen el 14/1 (PS5, Switch 2 y Switch); Xbox sigue sin día |
  | Kernel Hearts (Switch 2) | Anunciado junto con PS5 | **Ya está cargado en Xbox y PS5.** La de PS5 apareció a la venta el 1/10, con reseñas de PS5 desde el 28/09; se sumó a la misma entrada porque no se sabe si salió otro día. La eShop no lo lista |
  | Earth Defense Force 6 (Switch 2) | 28 de enero de 2027 (Gematsu, 17/09) | Ni la eShop europea ni la de EE.UU. lo listan |
  | Kingdom of Night (PS5) | 5 de noviembre (Gematsu, 17/09) | **Ya está cargado en Xbox y Switch.** Desde el 08/10 la PS Store tiene el día, pero la ficha no dice qué consola |
  | Tropico 7 (Switch 2) | Mismo día que PS5 y Xbox, 28 de enero de 2027 (Gematsu, 17/09) | **Ya está cargado en PS5 y Xbox.** Switch 2: **cargado el 22/12** (Special Edition en la eShop) |
  | Sandwalkers (PS) | 24 de septiembre | **Ya está cargado en Xbox**: el Next Week on Xbox del 18/09 lo confirmó para Series X\|S ese día. La PS Store lo tiene con la misma fecha pero con la lista de plataformas vacía, así que no se sabe si es PS5 o PS4. La eShop no lo lista |
  | Ananta | 15 de enero de 2027 (releases.com) | La PS Store lo tiene para PS5 pero sin fecha |
  | Just Dance: Decades of Hits (PS5 y Switch) | 13 de octubre (releases.com) | **Resuelto el 18/10:** la PS Store y Nintendo US lo tienen desde el 13, y se sumaron a la ficha. Se puede sacar de la tabla |
  | Colorbound (Switch 2, Switch y PS4) | 12 de octubre (releases.com) | **Ya está cargado en PS5 y Xbox.** Xbox y Steam confirman el día; la PS Store tiene la ficha de PS5 sin día. Las demás no tienen ficha |
  | Lufia I & II: The Sinistrals Saga (Switch 2 y Switch) | 2027 (PC Gaming Show, 20/09) | **Ya está cargado como estimado.** La PS Store lo tiene para PS5 con "2027"; la eShop no lo lista |
  | Console Archives: Karate Champ (Switch 2) | 24 de septiembre (Gematsu, 23/09) | **Ya está cargado en PS5**, que ese día ya lo tenía a la venta. Ni la eShop europea ni la de Nintendo US lo listan |
  | Arcade Archives 2: Xevious 3D/G (Switch 2) | 24 de septiembre (Gematsu, 23/09) | **Ya está cargado en PS5 y Xbox**, las dos con el juego a la venta. Ni la eShop europea ni la de Nintendo US lo listan |
  | Heartworm (Switch 2 y Switch) | 1 de octubre en las seis plataformas (Gematsu, 23/09) | **Ya está cargado en PS5, PS4 y Xbox**, que salieron ese día. La eShop no tiene ninguna de las dos versiones de Nintendo |
  | Titan Quest II | 19 de enero de 2027 en PS5 y Xbox (Gematsu, 23/09) | **Cargado el 10/12**: la PS Store y Xbox lo tienen para el 15 de enero |
  | Harvest Moon: Echoes of Teradea (Switch 2) | 15 de octubre (Natsume, 25/08) | La de Switch ya está en la eShop desde el 24/09. La de Switch 2 sigue cargada por el comunicado de Natsume, pero todavía sin ficha de tienda |
  | Deck of Haunts (Switch y Switch 2) | 8 de octubre (DANGEN, 24/09) | **Ya está cargado en PS5 y Xbox**: el anuncio del 24/09 confirmó que la ficha sin plataforma de la PS Store es la de PS5. La eShop no lo lista |
  | Fangtopia | 26 de octubre en PS5 y Switch 2 (releases.com) | La PS Store tiene la fecha pero no la plataforma, y Nintendo no lo lista |
  | The House of Tesla: Definitive Edition | 19 de noviembre en PS4 y PS5 (releases.com) | La PS Store tiene la fecha pero no la plataforma |
  | Eternal Anima (Switch 2 y Xbox) | 4 de marzo de 2027 | **Ya está cargado en PS5.** Se mostró en el Nintendo Direct del 9/09, pero la eShop y Xbox no lo listan |
  | Alpha Nomos | 12 de octubre en PS5 y Xbox (Gematsu, 24/09; Next Week on Xbox, 9/10) | Xbox Wire lo confirma para el 12, pero el buscador de la tienda de Xbox no lo encuentra y la PS Store lo lista sin fecha |
  | Curse of Resthaven · Time to Wake Up | Octubre (releases.com) | Las tiendas los tienen pero sin fecha |
  | Remothered: Tormented Fathers Remastered y Broken Porcelain Remastered | Primer trimestre de 2027 en PS5, Xbox y otras (Gematsu, 29/09) | Xbox lista el primero sin fecha, y ni la PS Store ni la eShop los tienen todavía |
  | Mycopunk (Xbox) | 20 de octubre | **Ya está cargado en PS5.** Gematsu dice "PlayStation 5 y…" y la tienda de Xbox no lo encuentra, así que no se sabe si hay versión de Xbox |
  | Prinny Party: Going Overboard! (Switch 2) | 11 de noviembre | **Ya está cargado en PS5 y Switch**: la eShop sumó la de Switch el 24/09. La de Switch 2 sigue sin ficha de tienda |
  | Persona 4 Revival (Switch 2) | 20 de mayo de 2027 (Nintendo Direct) | **Ya está cargado en PS5 y Xbox.** Mayo de 2027 todavía no es un mes del calendario |
  | Queen's Domain (Switch 2) | 30 de octubre (Gematsu, 30/09) | **Ya está cargado en las tres.** Xbox confirma el día desde el 08/10, igual que Steam; la PS Store dice "por determinar" y la eShop no lo lista |
  | Deep Rock Galactic: Survivor (Switch 2) | 7 de octubre en PS5, Switch 2 y Switch (Gematsu, 29/09) | **Ya está cargado en las tres.** La PS Store confirma el 7 para PS5; la de Switch figura en Nintendo US para el 9, y la de Switch 2 no tiene ficha de tienda todavía |
  | Console Archives Chack'n Pop (Switch 2) | 1 de octubre (Gematsu, 30/09) | **Ya está cargado en PS5**, que el 1/10 ya lo tenía a la venta. La eShop no lo lista |
  | Arcade Archives 2 Balloon Bomber (Switch 2) | 1 de octubre (Gematsu, 30/09) | **Ya está cargado en PS5, PS4 y Xbox**, las tres a la venta el 1/10. La eShop no lo lista |
  | Moadra (Switch) | 22 de octubre (Gematsu, 1/10) | **Ya está cargado en las tres.** PS5 y Xbox confirman el día; la eShop y Nintendo US no lo listan |
  | ASYLUM (PS5, PS4 y Switch) | 30 de octubre (Gematsu, 30/09) | **Ya está cargado en las cuatro.** Xbox confirma el día; la PS Store dice "por determinar" y la eShop no lo lista |
  | Grave Seasons (Xbox y Switch) | 9 de marzo de 2027 (Gematsu, 30/09) | **Ya está cargado.** La PS Store y Steam confirman el día; Xbox lo lista sin día y la eShop no lo tiene. Gematsu corta la lista de consolas en "Switch…", así que puede haber versión de Switch 2 |
  | Football Manager 27 (PS5) | 10 de noviembre (Gematsu, 30/09) | **Ya está cargado en PS5 y Xbox.** Steam y, desde el 08/10, Xbox confirman el día; la PS Store no lo tiene |
  | Gaelco Sports Collection | 22 de octubre (Gematsu, 1/10) | **No se cargó**: la PS Store y Steam dicen "octubre de 2026" sin día, y el 08/10 Xbox lo lista para el **21 de enero de 2027**. Las fuentes no coinciden; esperar a que la PS Store ponga el día |
  | Croc 2: Kingdom of the Gobbos | 29 de octubre (Gematsu y Steam, 1/10) | **Ya está cargado en PS5, PS4 y Xbox.** Steam confirma el día; la PS Store dice "por determinar" y Xbox lo lista sin día. La eShop no lo tiene |
  | Sturmjäger | 14 de enero de 2027 (releases.com) | **Ya está cargado en PS5, Xbox y Switch**: la eShop lo sumó con el mismo día el 08/10. Se puede sacar de la tabla |
  | Nomad Drive | 20 de octubre en PS5 (releases.com, 08/10) | La PS Store lo tiene "por determinar" y Xbox no lo lista |
  | Fountains (Switch 2) | 24 de septiembre (eShop, 08/10) | **Cargado el 08/10 como entrada aparte** (`fountains-switch-2`): la eShop la vende como producto propio, una semana después de la de Switch. Se puede sacar de la tabla |
  | The Road of Dust and Sorrow · Waltz and Jam | 3 de diciembre (Gematsu, 8/10) | La PS Store tiene el día pero la ficha no dice qué consola, igual que Fangtopia. Waltz and Jam se anunció también para Switch 2, que la eShop no lista |
  | SULFUR (PS5 y PS4) | 28 de octubre (Xbox Wire, 23/10) | **Ya está cargado en Xbox.** La PS Store lo lista sin fecha |
  | Rockbeasts | Enero de 2027 (Gematsu, 8/10) | La PS Store y Xbox lo listan sin fecha |
  | PRISON OF HUSKS | 27 de enero de 2027 en PS5 (Gematsu, 8/10) | La PS Store dice "2027" a secas |
  | Psikyo Memories | 18 de febrero de 2027 en PS5 y Switch 2 (Gematsu, 5/10) | **No se cargó**: ni la PS Store ni la eShop ni Nintendo US lo listan todavía |
  | DuneCrawl (Switch 2 y Switch) | Más adelante en 2026 (Gematsu, 5/10) | **Ya está cargado en PS5 y Xbox**, que salen el 19/10. Las de Nintendo no tienen día ni ficha |
  | Steins;Gate Re:Boot (Xbox, Switch 2 y Switch) | 29 de octubre (Spike Chunsoft; RPG Site, Xbox retrasado desde el 20/08) | **Ya está cargado en las cinco.** La PS Store tiene el día pero no la plataforma; Xbox y las tiendas de Nintendo no lo listan todavía |
  | Geppy-X (Xbox) | Salió el 16/07 en PS5, PS4 y Switch | En Xbox sólo está la demo. Se sacó Xbox de la ficha el 05/10 |
  | BrokenLore: DON'T LIE (Xbox) | Salió el 10/09 en PS5 | La tienda de Xbox no lo tiene. Se sacó Xbox de la ficha el 05/10 |
  | Angelian Trigger | PS5 en 2027 (Gematsu, 6/10) | **No se cargó**: la PS Store no lo lista. En PC sale el 10/12 |
  | Arcade Archives 2: Fighting Golf (Switch) | 8 de octubre (Gematsu, 7/10) | **Ya está cargado en PS5, PS4 y Xbox**, que lo listan desde el 8. La eShop no lo tiene |
  | Arcade Archives 2: Thundercade (Switch 2) | 15 de octubre (Gematsu, 14/10) | **Ya está cargado en PS5, PS4 y Xbox**, las tres a la venta el 15. La eShop no lo tiene |
  | Console Archives: The Drug Store (Switch 2) | 15 de octubre (Gematsu, 14/10) | **Ya está cargado en PS5**, a la venta el 15. La eShop no lo tiene |
  | Red Rooster | PS5, Xbox, Switch 2 y PC (Gematsu, 14/10) | Recién anunciado: sin fecha y sin ficha en ninguna tienda |
  | Forge of the Fae | Marzo de 2027 en PS5, Xbox, PS4 y otras (Gematsu, 15/10) | Ni la PS Store ni Xbox lo listan, y Steam dice "por anunciar" |
  | Lair of the Leviathan · Drova II: Torn Lands | PS5, Xbox, PS4, Xbox One, Switch y PC (Gematsu, 15/10) | Sin fecha, así que no hay fila de calendario que hacer |
  | Reverie in the Moonlight | 19 de noviembre en Switch 2 y Switch (Gematsu, 15/10) | La eShop no lo lista. En PC salió en noviembre de 2025 |
  | Hokko Spaces | 29 de octubre en Switch (Gematsu, 15/10) | La eShop no lo lista; Steam confirma el día para PC |
  | PEAK | 22 de octubre en PS5 y Xbox | **Cargado el 23/10 en PS5 y Xbox.** Xbox lo vende desde el 22 (el buscador no lo encuentra por nombre; sí el autosuggest del catálogo, `9NMKF7LPVX44`). La PS Store argentina todavía no lo listaba; el PS5 sale del anuncio de PlayStation |
  | Usual June (Xbox) | Xbox Series y PC (Gematsu, 16/10); Steam dice 20/01/2027 | La tienda de Xbox no lo lista |
  | Coral Island (Switch 2) | Este invierno boreal, con la versión 1.4 (Gematsu, 16/10) | Sin día ni ficha en la eShop |
  | Vixen 357 (Xbox y Switch) · HorrorVale: Deadluxe Edition (Switch) | 23/10 y 31/10 (Gematsu, 16/10) | **Ya están cargados en PlayStation** (y HorrorVale en Xbox). La eShop no tiene ninguno, y Xbox no lista Vixen 357 |
  | Mortal Sin (PS) | 21 de octubre | **Ya está cargado en Xbox.** La PS Store tiene la fecha pero no dice para qué consola |
  | The Wolf Among Us Remastered (Switch 2 y Switch) | Se retrasó sin fecha (Gematsu, 16/10) | **Se sacaron Switch y Switch 2 de la ficha el 16/10**: sigue el 29/10 en PS5 y Xbox |
  | No, I'm not a Human (Switch) · Arctic Eggs (PS5 y Switch) · Buckshot Roulette (PS5, PS4 y Switch) | CRITICAL REFLEX, 20/10, sin fecha | **Mouthwashing ya está en las cuatro** (la eShop sumó la de Switch el 29/10), y No, I'm not a Human en PS5 y Xbox. Arctic Eggs y Buckshot Roulette no tienen ficha de consola nueva |
  | Shrek 2 Remastered (Switch 2 y Switch) · The Apothecary Diaries (Switch 2 y Switch) | 10/11/2026 y 18/03/2027 | **Ya están cargados en PlayStation** (y Shrek en Xbox). La eShop no tiene ninguno |
  | A Game About Digging a Hole Together · Pit of Goblin (PS5) | 4/12 y 3/11 | **Ya están cargados en Xbox.** La PS Store tiene fichas, pero no dicen para qué consola |
  | Croak | Marzo de 2027 en Xbox y Game Pass (ID@Xbox, 20/10) | La tienda de Xbox no lo encuentra |
  | Pratfall | PS5, Xbox y Switch 2 (Gematsu, 21/10) | Sin fecha. Xbox lo lista sin día |
  | Console Archives: Raiden Project · Arcade Archives 2: Ace Driver Victory Lap (Switch 2) | 22 de octubre (Gematsu, 21/10) | **Ya están cargados**: Raiden en PS5 y Ace Driver en PS5, PS4 y Xbox. La eShop no tiene las de Switch 2 |
  | Pocket Mirror ~ GoldenerTraum · Do Not Feed the Monkeys 2099 (Switch) · RV There Yet? (Switch 2) · TAMAGOTORI Deluxe (Xbox One) | 21-29 de octubre (Gematsu, 21-22/10) | **Ya están cargados en PlayStation.** La eShop no tiene ninguno y Xbox no encuentra TAMAGOTORI |
  | Blue Prince (Switch 2) | Abrió el Indie World del 28/10 | **No va**: la eShop y Nintendo US lo tienen a la venta desde el 3 de marzo de 2026, antes de que el calendario arrancara. The Outlast Trials (Switch 2) se cargó el 02/11 |
  | Floor Plan: Slap Out Of It! | Primavera boreal de 2027 (Indie World, 28/10) | Sin ficha propia en Steam ni carátula vertical. Kowloon's Gate Suzaku se cargó el 02/11 (con la imagen cuadrada de la eShop) |
  | HYPERyuki y Haunted Paws (PS5 y Xbox) | Xbox y la PS Store los listan | **Al 02/11 siguen sin día en las dos.** RACCOIN sumó Xbox y Prehistoric Isle sumó Xbox y Switch el 02/11 |
  | Lilac (Switch) · TAITO Milestones 5 · AYAKASHI Fishing Folktails · BAKUDO (Switch 2) | 5/11, sin fecha, mediados de 2027 y 2027 (Gematsu, 28-29/10) | Lilac son novelas visuales sin datos claros; falta revisarlos en la semanal |
  | Console Archives MARL JONG (PS5 y Switch 2) | 29/10 | **Descartado (29/10, decisión del usuario)**: mahjong con el texto sólo en japonés. Los de HAMSTER con texto sólo en japonés no entran |
  | Silver Palace (PS5) · Shelterra the Skyworld (PS5) | Cargados el 1/11 y el 30/10 | **Silver Palace ya tiene su tapa vertical de IGDB** (05/11). Resonance of Fate, Frankenstein y Kowloon's Gate ya tienen la tapa de IGDB. Shelterra quedó sólo en Xbox: la PS Store tiene el 6/11 sin decir consola |
  | The Duskbloods (Switch 2) | FromSoftware la retrasó a 2027 (Gematsu, 29/10) | Nunca estuvo cargada; entra cuando tenga fecha o trimestre, con carátula de SteamGridDB o IGDB — **Cargado el 22/12** con el 18/3; la fecha se anunció el 10/12 y se había pasado por alto |
  | Petit Planet (Switch 2) | 2027 (Gematsu, 1/11) | No está en Steam ni en las tiendas de consola: falta carátula |
  | Silly Polly Beast (Switch 2) · Bill & Ted's Excellent Adventure: Arcade · Tales of Tuscany · The Backworld | Noviembre, sin fecha, 22/02/2027 y segundo trimestre de 2027 (Gematsu, 2-3/11) | Silly Polly Beast salió en Xbox en octubre de 2025 y la eShop no tiene la de Switch 2; Bill & Ted no tiene fecha; Tales of Tuscany y The Backworld no figuran en ninguna tienda de consola |
  | Thrifty Business (Switch) · DAMON and BABY (Switch 2) · Wonderfall | Sin fecha, sin fecha y 9 de diciembre (Gematsu, 4-5/11) | Thrifty Business y la de Switch 2 de DAMON and BABY no tienen día ni ficha en la eShop; Wonderfall sale sólo en PC |
  | Lost and Found Co. (Switch y Switch 2) | 10 de noviembre (Indie World, 28/10) | El 10/11 no apareció en ninguna eShop: quedó estimado para noviembre. Cargarle el día cuando aparezca |
  | Wish Upon a Llama (PS5, Xbox, PS4, Switch) | 9 de diciembre (Gematsu, 9/11) | Al 10/11 ninguna tienda de consola lo lista |
  | Arcade Archives 2 Shot Rider (Switch 2) · Console Archives Nobunaga Oda den (PS5, Switch 2) | 12 de noviembre (Gematsu, 11/11) | **Shot Rider ya está cargado** en PS5, PS4 y Xbox; la eShop no tiene la de Switch 2. **Nobunaga Oda den queda afuera**: la PS Store avisa que el texto es sólo en japonés |
  | Station to Station (Switch 2) | 26 de noviembre (Gematsu, 12/11) | Cargado en PS5, que ya tiene el día. La eShop todavía no lista la de Switch 2: sumarla cuando aparezca |
  | Commandos: Origins (Switch 2) · Forest Escape: Last Train (PS5) · Lucky Luke: The Lonesome Cowboy Collection | 15 de diciembre, sin fecha y sin fecha (Gematsu, 12-13/11) | La eShop de América no tiene Commandos; Forest Escape y Lucky Luke figuran en las tiendas sin día. Wolfenstein 3 va como noticia hasta que tenga año |
  | Console Archives The Firemen 2 · Arcade Archives 2 TX-1 V.8 | 19 de noviembre (Gematsu, 18/11) | **Ninguno entra**: The Firemen 2 tiene el texto sólo en japonés (lo avisa la PS Store) y TX-1 V.8 es una variante de TX-1, que tampoco está cargado; una ficha casi igual a otra no suma. Calame sale sólo en PC |
  | Marvel's Iron Man · Gal Gun Triple Collection (Switch) · Funghi Days (Switch 2) · State of Decay 3 · Zaleste | Sin fecha, abril de 2027, 22/4/2027, PC en acceso anticipado y 2027 en Japón (Gematsu, 2-3/12) | Iron Man va como noticia propia hasta que tenga año (el tráiler completo es el 3/12 a las 13, hora argentina). Gal Gun y Funghi Days todavía no figuran en la eShop de América; State of Decay 3 sale primero sólo en PC y Zaleste no estaba cargado |
  | Resident Evil Requiem: Anniversary Edition (Switch 2) · Arcade Archives 2 Gaiapolis (Switch 2, Switch) · Console Archives Raiden DX · Inazuma Eleven RE · Shade of the Marionette: The Story of Piyorita · AfterZero: The Last Drive · HARUKA: Beyond the Stars · Sugar Lies (Switch) · WHITE ALBUM2 Visual Enhanced (Switch) · Raiden I•II•DX Collection | 19/3/2027, 24/12, 24/12, sin fecha, sin fecha, sin fecha, 2027, 28/4/2027, sin fecha y sin fecha (PS Blog y Gematsu, 22-25/12) | Requiem **se cargó en PS5 y Xbox**: la eShop no lista la Anniversary Edition, y la fecha que da Xbox (23/12) es la de la reserva. Gaiapolis **se cargó en PS5, PS4 y Xbox**; la eShop no lo tiene. **Raiden DX queda afuera**: la PS Store avisa que el texto es sólo en japonés. Inazuma va como noticia (retrasado sin fecha). Piyorita y AfterZero están en las tiendas sin día; HARUKA y Sugar Lies no figuran en ninguna tienda occidental; WHITE ALBUM2 y la colección de Raiden recién se anunciaron |
  | Schedule I (Xbox) · Second Stone · Demon Turf – Nintendo Switch 2 Edition · KILLUMINATE · Magical Girl Taboo Village (Switch) | 10/12, sin fecha, 22/12, otoño de 2027 y más adelante (Xbox Wire, PS Blog y Gematsu, 1/12) | Schedule I llega a Xbox el 10 con Game Pass, pero la tienda de Xbox todavía no lo lista: cargarlo cuando aparezca (ya figura en la página de Game Pass de diciembre). Second Stone no tiene fecha; la edición de Switch 2 de Demon Turf **se cargó el 26/12** (salió el 22 y ya está en la eShop); KILLUMINATE sólo dice otoño de 2027 y Taboo Village llega a Switch sin fecha. Del 28 al 30/11 Gematsu no se pudo revisar (Cloudflare) |
  | Corpse Party II: Darkness Distortion (PS5, PS4, Switch 2, Switch) · Nickelodeon Cozy Adventures (PS5, Xbox, Switch 2, Switch) · Lenin Street Geek Shop · Switch de Nitro Kid | 22/7/2027, sin fecha, 22/1/2027 y 19/1/2027 (Gematsu, 7-8/12) | **Corpse Party II se retrasó al 22 de julio de 2027 y suma Switch 2**, pero la PS Store lo tiene como "Announced" sin fecha y no figura en la eShop ni en Xbox: cargarlo cuando alguna tienda tenga el día. Nickelodeon Cozy Adventures está en Xbox y Steam sin fecha. Lenin Street Geek Shop sólo figura en Steam (simulador de tienda: probablemente relleno). Nitro Kid se cargó en PS5 y Xbox; sumar Switch cuando aparezca en la eShop. **Cassette Beasts 2002**: el estudio anunció el 4/3/2027 en Steam (3/12), pero la PS Store y Xbox siguen con marzo sin día; pasarlo a fecha cuando alguna tienda lo tenga |
  | Cairn (Xbox) · Nickelodeon Cozy Adventures (PS5) · Storyteller: Special Edition (Xbox, Switch 2) · Arcade Archives 2 Space Chaser (PS5, Switch 2) · Console Archives Front Line · Xplorite · Gunny Ascend · SOPA: Tale of the Stolen Potato (Switch) · Memory of Memorie · Llamalandia · METEORA · RollerCoaster Tycoon Wonderworks | Primavera boreal de 2027, primavera de 2027, 20/1/2027, 10/12, 10/12, 18/3/2027, 11/2/2027, 5/2/2027, marzo de 2027, sin fecha, primavera de 2027 y 21/1/2027 en acceso anticipado (Xbox Wire, PS Blog y Gematsu, 8-9/12) | Ninguno tiene respaldo de tienda con día: Cairn y Nickelodeon están en Xbox sin día; Storyteller sólo tiene fecha en la PS Store (cargado en PS5); Space Chaser sólo en Xbox (cargado ahí); Front Line, Xplorite, Gunny Ascend, SOPA y METEORA no figuran en ninguna tienda de consola; Memory of Memorie (PS Store, marzo) es una aventura de productividad, cerca del relleno; RollerCoaster Tycoon Wonderworks parece sólo de PC. El feed de Gematsu salta del 8/12 a las 13:25 al 8/12 a las 19:09: ese rato no se pudo revisar |
  | Design and Conjure · Rizz Dungeon: Skeleton Key to My Heart · Star Wars: Knights of the Old Republic Remake · Lost & Found: A This Bed We Made Story (PS5) | 23/4/2027, 9/2/2027, sin fecha y 9/12 (Gematsu, 9-10/12) | Design and Conjure tiene el 23/4 sólo en Steam; Xbox lo lista sin día y no está en la PS Store ni en la eShop: cargarlo cuando una tienda de consola tenga el día. Rizz Dungeon no figura en ninguna tienda de consola. KOTOR Remake: apareció la página de Microsoft Store con tráiler, sin fecha. Lost & Found es una historia corta (6,99 dólares) del universo de This Bed We Made, que no está en el calendario |
  | It Takes Another Two · Ace Attorney: Next Chapter · BioShock Memento Mori · Atomic Heart: The Cube · The Fall of Sil Myrrha · The Witcher IV · BioShock (remake) | 2028, sin fecha, sin fecha, sin fecha, sin fecha, 2028 y 2028 (The Game Awards, PS Blog y Xbox Wire, 10/12) | Ninguno tiene fecha en 2027: It Takes Another Two figura en Steam para 2028 y Ace Attorney: Next Chapter sin fecha (PS5, Xbox y Switch 2). Cargados de la misma noche: Armored Core Prisoner's Vigil, Back 4 Blood 2 (27/5), Injustice 3 (27/4), Judas, Crossfire, Dawnfire, Tales of the Abyss Reprise, The Simpsons: Hit & Run (verano boreal), Nekome: Nazi Hunter (primer trimestre) y Sword & Fairy: The Twin Blades (28/5, PS5). Spyro y Lords of the Fallen II tienen día. El feed de Gematsu salta del 10/12 a las 13:04 al 11/12 a las 02:30 (la página 2 da 403): ese rato se cubrió con los resúmenes de PS Blog y Xbox Wire |
  | Vivid World (Switch, Switch 2) · SUNSOFT is Back! Retro Game Selection 2 (PS5) · Wandering Sword (Xbox, Switch 2, Switch) · Romance of the Three Kingdoms XV · Dead Rising Wreckoning | 28/12, sin día, 18/3/2027, sin fecha y 2028 (Gematsu y PS Blog, 11-14/12) | Vivid World no está en la eShop de Estados Unidos: cargarlo cuando aparezca. SUNSOFT 2 se cargó en Switch (16/12); la PS Store lo tiene sin día. Wandering Sword se corrigió en PS5 (18/3); las otras consolas no figuran en las tiendas. De Romance XV sólo se leyó el anuncio en el feed. Cerrados hoy: Switch de Nitro Kid (19/1) y Xbox de Armatus (7/1). Siguen sin día en la PS Store: Quasimorph, Cast n Chill, Curse of the Crimson Stag y Gaelco Sports Collection. Del resumen de Xbox del 14 al 18/12 sólo entró PBA Pro Bowling 2027 |
  | Crushed Nuts · Mago: Hyperdelicious Edition · Xbox, Switch y Switch 2 de Whisk · Xbox de WheelMates | Ya salió, 28/1/2027, 18/2/2027 y 17/2/2027 (Gematsu, 15/12) | Crushed Nuts (poncle) dice estar disponible en PS5, Xbox y Switch, pero no figura en ninguna de las tres tiendas. Mago no aparece en la PS Store ni en la eShop. Whisk y WheelMates se cargaron sólo en PS5, que es la única tienda con día. Cast n Chill sumó PS5 por el PlayStation Blog (21/12), aunque la PS Store todavía no tiene fecha |
  | Gungrave G.O.R.E: Blood Heat · Aliens: Fireteam Elite 2 (Switch 2) · Rideshare "Stimulator" · Trails beyond the Horizon II · Tainted Grail: A King Foretold · ReVamp (PS5, Switch 2, Switch) · Storybook Series: The Liar Princess / The Cruel King · Console Archives Nekozamurai · Company of Heroes: Definitive Edition · DokeV | 25/3/2027, 9/3/2027, 9/2/2027, sin día, sin día, sin día, sin día, 17/12, 11/2/2027 y 2028 (Gematsu, 15-17/12) | Gungrave: la PS Store y Steam dicen sólo "2027" y Xbox no lo tiene. Aliens 2 en Switch 2: la eShop todavía no lo lista. Rideshare: la PS Store y Xbox lo tienen sin día. Trails beyond the Horizon II, Tainted Grail, ReVamp y Storybook Series no tienen día en ninguna tienda. **Nekozamurai no entra**: el texto está sólo en japonés. Company of Heroes DE sólo figura en Steam. DokeV es de 2028. Lo que falta sumar a fichas ya cargadas el 17/12: Into the Dead en Xbox (sin día), Ridge Racer 2 en Switch 2 (**sumado el 18/12**), Toxic Crusaders en Switch, Monster Jam Mania en Switch 2 y Switch, y Crimson Stag en Switch |
  | Time Commando · Paper Perjury · CALX (Switch) · Lucky Luke: The Lonesome Cowboy Collection (Switch 2, Switch) · StarVaders (PS5) · Solateria (PS5) · Project Sanguis · Lost Order · Saturday AM: Battle Manga · Rideshare, Gungrave y Corpse Party II | 14/1/2027, 15/2/2027 en Xbox, 21/1/2027, 13/1/2027, sin día, sin día, sin confirmar, 2027, 2027 y sin cambios (PS Store, Xbox y prensa, 22/12) | **Time Commando** (el de 1996) tiene el 14/1 en la PS Store y Xbox, pero el editor no lo anunció y no hay tráiler: cargarlo cuando lo anuncie. Paper Perjury es una reedición chica de 2024. CALX se cargó en PS5 y Xbox: el estudio confirma el 21/1 para todas, la PS Store dice 2027 y la eShop no lo tiene. Lucky Luke se cargó en PS5, PS4 y Xbox; la eShop no lo tiene. Project Sanguis (Mikami) tiene fechas que se contradicen entre medios. **La fecha de Dumpster Gang en Xbox (3/12) es la de PC**: en consolas sigue en marzo |
  | Ever After Again: A Stories Adventure (PS5, Xbox) · Warhounds (PS5) · Die in the Dungeon (PS5) · Rabi x Laby: The Forgotten Story · KONOSUBA: Prosperity to This Beloved Town! · Bounty Sisters 2 · Gold Mining Simulator: Definitive Edition · Infernal Reaper · Sokobear Goo · Merge Match March · Just a Stupid Room | 28/1/2027, sin día, sin día, 22/4/2027 en Japón, 28/2/2027 en Japón, sin día, 22/12, 23/12, 22/12, 23/12 y 24/12 (Gematsu y Xbox Wire, 17-18/12) | Ever After Again se cargó sólo en Switch 2, la única tienda con día; la PS Store y Xbox lo tienen sin fecha. Warhounds es exclusivo de Xbox por al menos un mes (lo dice el estudio en Steam) y la PS Store ya lo lista sin día. Die in the Dungeon en PS5, sin día. Rabi x Laby y KONOSUBA tienen fecha sólo en Japón. Bounty Sisters 2, sin fecha. Los otros cinco salen en Xbox y **no entran**: relleno sin cobertura |
  | DragonSword: Awakening (PS5, Switch 2) · Hank: Drowning On Dry Land (Switch 2) · Thank You For Your Application (PS5, Xbox, Switch 2) · Slime Rancher 2 (Switch 2) | Sin fecha, 15/1/2027, sin fecha y 12/1/2027 (Nintendo Everything y Steam, 29-30/12) | DragonSword: HOUND13 confirmó que prepara las dos versiones, sin día. Hank es una aventura de un par de horas, sin español ni ficha en la eShop de Estados Unidos. Thank You For Your Application se cargó en Switch, la única consola con día (10/3). Slime Rancher 2: confirmar el 12/1 cuando la eShop lo liste (Nintendo Life dice 13/1) |
  | Ever Fables (PS5, Xbox, Switch 2) · Even the Student Council Has Its Holes! · File.BMR.01208 y DISCOPUP (Switch) · Rideshare "Stimulator" · Time Commando | Sin fecha, sin fecha, 28/12, sin fecha y 14/1/2027 (Gematsu, eShop y PS Store, 26-28/12) | Ever Fables recién se anunció y no está en ninguna tienda. El de Entergram es sólo para Japón. File.BMR y DISCOPUP son chicos y sin cobertura. Time Commando sigue igual: día en la PS Store y Xbox, sin anuncio ni tráiler. Revisados el 28/12 y sin cambios en las tiendas: Ever After Again (PS5, Xbox), Warhounds y Die in the Dungeon (PS5), Cassette Beasts 2002, Gungrave, Corpse Party II, Quasimorph, Piyorita, AfterZero y Tainted Grail |
  | Doom Breaker · Everbloom (PS5, Xbox) · Fourteen Years of Flames · Dispatch Season 2 · Survival Machine (Xbox) · Marvel's Iron Man | Sin fecha, 2027, sin fecha, sin fecha ni plataformas, 4/12 y 2027 (Gematsu, Xbox Wire y prensa, 4-7/12) | Ninguno tiene día, salvo Survival Machine, que ya salió en Xbox el 4 (en PC desde junio). Dispatch Season 2 va como noticia en la ficha de Dispatch. **Iron Man se cargó el 28/12**, cuando apareció en la PS Store y en Xbox (2027, sin día); tiene un Direct el 20/1. Sanitarium Enhanced sale en Switch "poco después" del 15/12: sumar Switch cuando tenga día. Rayman Origins: Enhanced Edition sigue sin PS5 en la PS Store. El feed de Gematsu arranca el 4/12 a las 2: lo de la tarde del 3/12 no se pudo revisar (Cloudflare) |
  | Resumen de Xbox del 30/11 al 4/12 · The Streamer's Alt Account Labyrinth · Radio Rain, The Botanist and the Translator y Blokkan (Team Cherry Presents) | 30/11 a 4/12, sin fecha en Switch y sólo PC (Xbox Wire y Gematsu, 27/11) | Del resumen de Xbox entraron Winx Club: Moonlight Quest y Rayman Origins: Enhanced Edition (en la PS Store de Estados Unidos todavía no figura solo: sumar PS5 cuando aparezca); el resto es relleno. El 3/12 de Dumpster Gang es la fecha de PC: en consolas sigue en marzo de 2027. Labyrinth llega a Switch más adelante, sin fecha; los tres de Team Cherry Presents salen sólo en PC |
  | Console Archives Mezase!! SENKYU-OH · Retail Hell · Hack '95 · Funghi Days · Digimon Alysion | 26/11, sin fecha, 2027, sin fecha y ya salió (Gematsu, 26/11) | **Ninguno entra por ahora**: SENKYU-OH tiene el texto sólo en japonés (lo avisa la PS Store); Retail Hell no tiene fecha en consolas; Hack '95 es de 2027 y no confirma consolas; Funghi Days (Nameko) no tiene fecha; Digimon Alysion es para celulares. Dirt Dash, en cambio, sí quedó cargado |
  | Yooka-Laylee and the Impossible Lair: Definitive Edition (PS5, Switch 2) · Daisenryaku SSB2 · Dinghai: The Ocean Pillar · Arcade Archives 2 Dirt Dash · Console Archives Mezase!! SENKYU-OH | Sin fecha, ya salió (25/11), 3/12, 26/11 y 26/11 (Gematsu, 25/11) | Yooka-Laylee no tiene fecha; Daisenryaku es un juego de guerra de nicho; Dinghai no confirma consolas. Los dos de HAMSTER se miran el 26 (Senkyu-oh probablemente sea sólo en japonés) |
  | ~~Caladrius 2: Dark Element~~ (cargado el 29/12) · Temtem: Swarm (Switch) · Dual Orb Collection (Switch) · Saihate Station: Twilight Edition (Switch) · Ugly Within · BrokenLore: Don't Play y Miki-chan (Switch 2) | 27/01, 21/01, 18/03 de 2027 y sin fecha (Gematsu, 20/11) | Ninguno figura todavía en las tiendas de consola de América; los demás no tienen fecha. El resumen de Xbox del 23 al 27/11 es todo relleno salvo lo ya cargado |
  | Ao Oni: The Horror of Blueberry Onsen Plus y Ao Oni 2 (PS5) · Homura Hime (PS5) · Girls' Frontline: The Lunasia Covenant · The First Zombie | 17/12, 2027, 2027 y 16/12 (Gematsu, 18-19/11) | Los Ao Oni todavía no figuran en la PS Store de Estados Unidos; Homura Hime y Girls' Frontline no tienen trimestre; The First Zombie sale sólo en PC |
  | MLB The Show 27 · Mercenaries Grace · Book Nook (Switch) | Anunciado sin fecha ni consolas; 25/11 sólo en Japón; "más adelante" (Gematsu, 16-17/11) | MLB The Show 27 entra cuando Sony dé fecha (la saga suele salir en marzo) |
  | Netcode Warriors (PS5) · Girls und Panzer Hakunetsu! Mahjong Tag Battle Desu! | 2027 sin fecha y sin fecha (Gematsu, 14-15/11) | Netcode Warriors todavía no tiene trimestre; el de Girls und Panzer es un mahjong anunciado sólo para Japón |
  | Next Week on Xbox del 16 al 20/11 | — | Fuera por relleno: Unicorn Academy, Dark Rail, Vice: Magic City Mayhem, Time Machine: Hidden Objects, Cats in Wonderland, Drill Drill Drill, Geo Book, ReactorX 4, Ritebound y Tanks Sweet Tanks |
  | Renai, Hajimemashite · Sakuna Chronicles | 25/03/2027 sólo en Japón y sin fecha (Gematsu, 12/11) | Novela visual sólo para Japón; Sakuna Chronicles sólo tiene teasers |
  | Crystals of Irm · Shade of the Marionette | 21/01/2027 y sin fecha (Gematsu, 10-11/11) | Crystals of Irm sale sólo en PC; Shade of the Marionette sólo tiene tráiler, sin consolas ni fecha |
  | Whirlight (PS5 y Xbox) | — | El 06/11 pasó al 21/01/2027 por la eShop de América (la europea sigue con el 12/11). Xbox lo lista sin día y la PS Store no tiene fecha |
  | Console Archives Elevator Action (Switch 2) · Arcade Archives 2 Exzisus (Switch 2) | 5 de noviembre | **Ya están cargados** en PS5 (Elevator Action) y en PS5, PS4 y Xbox (Exzisus). La eShop no tiene las de Switch 2 |
  | Hyperspace Neptunia: Unlimited (carátula) | 2027 (Idea Factory International, 3/11) | Cargado con la portada japonesa de la PS Store: cambiarla cuando salga la occidental |
  | Bad Ice-Cream Resort · Bad Ice-Cream Triple Scoop · Mobile Suit Gundam: Battle Operation 3 | Anunciados el 27 y el 28/10 (Gematsu) | Sin fecha |
  | Meiji Tokyo Renka Twilight Kiss (Switch) · The Binding of Isaac: Repentance+ (Switch 2) | 29/10 y 19/11 (eShop) | Meiji no tiene tráiler oficial en inglés; Isaac está en la eShop pero sin tráiler ni anuncio de Nicalis. Frog Sqwad, SNØ, One Turn Kill, The Last Cat in the Universe y The Zibbo Show se cargaron el 02/11 |
  | Next of Kin: Epiphany · Unpetrified · K-Pop Rising · Unicorn Academy: Island of Magic · Lost Sock Simulator 3000 · Pinballoid Crush · Cat-Astrophy · MANIC MINER · PixelHeroScramble Plus · PUCKOFF: RELOADED | eShop o Xbox, 30/10 al 30/11 | **Relleno probable (02/11)**: sin anuncio ni cobertura, y casi todos sólo en Switch. Quedan afuera salvo que aparezca prensa |
  | Spyder: Agent 8 (Switch 2) | 11 de febrero de 2027 (Gematsu, 8/10) | **Ya está cargado en PS5 y Xbox**, que confirman el día. La eShop no lo tiene |
  | My Friendly Neighborhood (Switch 2) | 22 de octubre (Gematsu, 6/10) | **No se cargó**: la eShop y Nintendo US no lo listan. Salió en 2025 en las otras consolas, así que entra con `relanzamiento` |
  | At Fate's End | 2027 (Gematsu, 6/10; antes 2026) | **Ya está cargado como estimado 2027 en PS5 y Xbox.** La PS Store dice "2027"; Xbox lo lista sin día y sin plataforma, pero se presentó en el Xbox Games Showcase 2025 |
  | Eternal Palace Sakura (Switch) | 5 de noviembre (Gematsu, 30/09) | Steam tiene el 4 de noviembre para PC; la eShop y Nintendo US no lo listan |
  | Aeterna Lucis | 3 de diciembre (Gematsu, 10/09) | **Ya está cargado**, pero como estimado a fin de año. La PS Store lo tiene con fecha "2026" a secas y Xbox no lo lista. Cuando la tienda ponga el día, sacarle `estimado` |

  Los dos Yomawari, cuando entren, van con `relanzamiento`: son juegos de 2018 y 2022 que
  nunca estuvieron en este calendario, así que alcanza una entrada por juego.

  Del LEVEL5 VISION del 10/09 salieron además Snack World: Reloaded, Holy Horror Mansion,
  Villion: Code, el remake de Layton y la villa misteriosa, Inazuma Eleven: Bold Revolution y
  Gley Lancer: Overdrive. Ninguno tiene día, así que no hay fila que hacer: quedan contados en
  la noticia del evento y se cargan cuando aparezca la fecha.

- **2027 ya está cargado y tiene su filtro (09/09/2026).** El Direct de Nintendo del 9 de
  septiembre puso seis fechas de 2027 de una sentada, y ahí se resolvió la pregunta que
  quedaba pendiente: **cómo se lee el calendario con dos años adentro.** La respuesta fue
  una fila de filtro más, `FILTRAR POR AÑO`, con TODOS / 2026 / 2027.

  **Los botones salen de los años que existen**, igual que los de género, y **la fila entera
  se esconde sola cuando hay un solo año**: un filtro con una única opción no filtra nada y
  ocupa lugar. Por eso en `/archivo`, que es todo 2026, no se ve.

  Esto también arregla el ranking, que era la otra mitad del problema: era una lista por
  puntaje sobre todo el calendario y con dos años dejaba de significar nada sin decir de
  cuál. Ahora se filtra por año y su propio selector de período sigue funcionando encima.

  Se agregó a `index.html` y a `archivo.html`, viaja en la URL como `?anio=2027` y se suma a
  `sinFiltros`, así el destacado de la portada no aparece cuando hay un año elegido.

- **Carátulas: las tres que faltaban (BloodRayne, Harvest Moon, Flying Fire Shark) ya están
  cargadas (revisado el 01/10/2026).** Queda el método, para la próxima que falte:

  **Dónde buscar, en este orden:** Steam (`/search/?term=` incluye los "próximamente", que la
  API `storesearch` se saltea) → eShop europea (`searching.nintendo-europe.com`) → ficha de
  PlayStation (`playstation.com/en-us/games/<slug>/`, de donde salen las `image.api.playstation.com`)
  → sitio de la distribuidora.
- **Trailers faltantes (1), al 08/09/2026: Power Racing Bundle 4.** Es un paquete barato de
  la eShop y SuperPowerUpGames no tiene canal de YouTube: de los bundles anteriores sólo hay
  gameplays de terceros, ninguno oficial. Se revisa cerca del lanzamiento (25/12/2026) y si
  sigue sin nada, se deja así. **Un trailer de otro juego de la serie no sirve**, que es la
  tentación cuando la búsqueda devuelve "Power Racing Bundle 2".

  Los otros nueve se cargaron ese día y de ahí salió el método que conviene repetir: buscar
  por **nombre del juego + estudio**, no sólo por el nombre. Así aparece el canal del
  desarrollador o de la editora, que es de donde tiene que salir el video — las búsquedas a
  secas devuelven primero recopiladores tipo TrailerWorlds o Ultimate Game Database, que
  suben el mismo trailer pero se caen cuando les llega un reclamo. Cuando el estudio no
  subió nada, el canal oficial de PlayStation o de Xbox tiene el trailer de anuncio, que es
  lo que resolvió Train Sim World 7.

  **Repaso del 16/09/2026: de 11 sin trailer se cargaron 4**, todos de canales oficiales
  (Nintendo of America, Wild River, ReRolled Studio y FWgames). De los 7 que quedaban:
  - **Down Pit, Monster Nursery y Tarot Tokens** tienen su trailer de la eShop, pero sólo
    subido por *jimfish*, un canal que resube trailers de Nintendo. **Se cargaron el
    18/09/2026** por decisión del usuario, como excepción a la regla de arriba: son juegos
    baratos de la eShop cuyos estudios no suben nada a YouTube, así que la alternativa no era
    un video oficial sino ninguno. El riesgo de que se caigan lo cubre `verificar-enlaces.py`
    en la semanal. **La excepción vale sólo cuando el estudio y la editora no tienen canal**:
    si hay trailer oficial, se usa el oficial.
  - **Power Racing Bundle 4, Rally & Hypercar Bundle, Screaming Halls: Horror y Rainbow
    Islands CS** no tienen ningún video en YouTube. Los tres primeros son de los baratos de la
    eShop, que casi nunca suben uno; Rainbow Islands CS es de Taito y puede aparecer cerca del
    estreno del 8 de octubre.

  **Carátulas cuadradas.** Down Pit, Rally & Hypercar Bundle, Power Racing Bundle 4 y Spooky
  Spirit Shooting Gallery quedaron con la imagen cuadrada de la eShop (revisado de nuevo el
  05/11/2026; la página de Nintendo US sólo tiene la imagen apaisada, con el logo demasiado
  ancho para recortarla). Route 16R y Danger Mouse sí la consiguieron ese día: Steam les sumó
  la `library_capsule`. Las otras: se probaron Steam, SteamGridDB, IGDB y la eShop y no hay vertical en
  ninguno. Xbox no aplica, porque son juegos que sólo salen en Switch. La caja de la ficha las muestra
  enteras, con márgenes arriba y abajo.
- Duraciones (HLTB): quedan 23 ports sin cargar, todos porque HLTB todavía no tiene tiempos
  cronometrados (indies muy chicos). Reintentar en las mensuales con el script.
  **La de GTA VI se resolvió el 01/08/2026 buscándola en el sitio oficial de Rockstar**
  (`rockstargames.com/VI/-/opengraph-image.jpg`): cuando un juego sale en tienda propia y no
  aparece en Steam, conviene mirar la web oficial de la editora antes de darlo por perdido.
- Cuando falta la carátula, el sitio muestra un marcador con la marca ▸ y el texto
  "SIN CARÁTULA" (clases `grilla-vacia`, `mini-vacia` y `portada-vacia` en css/style.css).
  Está hecho con pseudo-elementos y no con una imagen para que el color siga al tema. Como los
  pseudo-elementos no funcionan sobre un `<img>`, cuando una URL falla `sinCaratula()` en
  js/main.js reemplaza el elemento por un `<span>`.
- Noticias en más juegos (hoy tienen 66 de 274). El paso 12 de la mensual ya bajó los mejor
  puntuados sin noticias hasta 72; de ahí para abajo son indies chicos con poca cobertura.
- Samson: A Tyndalston Story (estimado septiembre 2026, PS5/Xbox): no está en Steam ni en la
  eShop, así que no hay carátula ni descripción de origen. Queda fuera hasta conseguir assets.
- **Bloque "Estimated" de releases.com: prácticamente vaciado (18/08/2026).** De los ~35 que
  quedaban a principios de agosto, los barridos semanales fueron absorbiendo casi todos: al
  18/08 quedaban **dos**, y se cargaron (Samson y Vapor World: Over the Mind). El resto de lo
  que sigue en esos bloques es PC, DLC, o cosas que no son lanzamientos. Lo descartado a
  propósito, para no volver a mirarlo:
  - **Fallout 76** en PS5 y Xbox no es un lanzamiento: es la actualización gratuita a versión
    nativa para quien ya tiene el juego. Mismo criterio que la versión de Switch 2 de
    Gobliiins Collection.
  - **Vampire Survivors: Legacy of the Bloodmoon**, **Dragon Ball Xenoverse 2 Chapter 4** y
    **Banchou Tactics** son DLC.
  - **Silent Planet** y **Ari Buktu and the Anytime Elevator**: no se pudo confirmar el juego.
    Steam devuelve otro título ("Silent Shark") o directamente nada.
  - **Another Eden: The Cat Beyond Time and Space**: no está claro si es el mismo producto que
    "Another Eden Begins", que ya está cargado para el 17/09.

- Difusión (idea pendiente del usuario): mails a medios y creadores en español desde
  contacto@lanzamientos.lat, y listados en directorios/GitHub. Sin redes sociales.
- El bloque de novedades en la portada quedó descartado (empuja el calendario hacia abajo).
  La página `/noticias` sí se hizo, el 09/08/2026: ver "Funcionalidades".
- Si algún día se cargan datos desde una API externa: escapar HTML antes de inyectar
  con `innerHTML` (hoy no hace falta porque los datos son propios).
