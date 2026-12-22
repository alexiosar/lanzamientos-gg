#!/usr/bin/env python3
"""Cosas que usan varios scripts. Hoy: pasar los títulos de MAYÚSCULAS a normales.

Los títulos viven en MAYÚSCULAS en datos/juegos.js porque así los muestra el sitio.
Pero fuera del sitio gritan: en un posteo de Bluesky y en un resultado de Google,
un título todo en mayúsculas se lee peor y desentona con el resto.

Convertirlo no es trivial: hay números romanos (DOOM II, no Doom Ii), siglas
(EA SPORTS, NBA 2K27), preposiciones que van en minúscula en medio de un título
(City of Wolves, no City Of Wolves) y caracteres con diacríticos que rompen la
detección de vocales (TŌKON). Por eso está acá y no duplicado en cada script.
"""
import json
import re
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent


def cargar_juegos():
    """El array JUEGOS de datos/juegos.js, ya como lista de diccionarios.

    Lo necesitan doce scripts y hasta el 02/09/2026 cada uno tenía su copia, en TRES
    variantes distintas. Daban lo mismo con el archivo de hoy, pero no son equivalentes:
    nueve cortaban con `.rstrip(";")` —o sea que se rompen si algún día se agrega algo
    después del array, como el `module.exports` que sí tiene datos/recomendados.js— y dos
    cortaban en el último `]`. Doce copias que sólo coinciden por casualidad son doce
    formas de que un cambio de formato rompa la mitad de los scripts y la otra no, en
    silencio.

    Esta versión es más firme que las tres: se ancla en la declaración `const JUEGOS`, así
    que no la confunde un `=` que aparezca antes en un comentario, y corta en el último `]`,
    así que no la molesta lo que venga después.

    El archivo es JavaScript, no JSON: las claves van sin comillas y hay que agregárselas.
    Van siempre al principio de una línea, que es lo que hace seguro al reemplazo.
    """
    src = (RAIZ / "datos" / "juegos.js").read_text(encoding="utf-8")
    inicio = src.index("[", src.index("const JUEGOS"))
    cuerpo = src[inicio:src.rindex("]") + 1]
    return json.loads(re.sub(r"^(\s*)([a-zA-Z_]\w*):", r'\1"\2":', cuerpo, flags=re.M))


def leer_noticias_propias():
    """Las de datos/noticias.js: PS Plus, Directs, cierres de estudios, rumores.

    Lo leen tres generadores (la página de noticias, los feeds y las fichas), así
    que vive acá: si el formato del archivo cambia, se toca en un solo lugar.
    """
    archivo = RAIZ / "datos" / "noticias.js"
    if not archivo.exists():
        return []
    src = archivo.read_text(encoding="utf-8")
    inicio = src.index("const NOTICIAS = [") + len("const NOTICIAS = ")
    fin = src.index("\n];", inicio) + 2
    # es JavaScript, no JSON: las claves van sin comillas
    cuerpo = re.sub(r'(\n\s*)([a-zA-Z_][a-zA-Z0-9_]*):', r'\1"\2":', src[inicio:fin])
    return json.loads(cuerpo)


MESES_ES = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO",
            "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"]


def leer_recomendados():
    """El objeto RECOMENDADOS de datos/recomendados.js, ya como diccionario.

    Trae `mes` y `juegos` (la selección en curso) y `anteriores`, la lista de meses ya
    cerrados con la misma forma. Lo leen dos generadores: el de las páginas de recomendados
    y el de las páginas de mes, que enlaza a la selección del mes que está mostrando.

    Se ancla en `const RECOMENDADOS` y no en el primer `=`, igual que cargar_juegos(): así
    un `=` dentro de un comentario de cabecera no la confunde.
    """
    archivo = RAIZ / "datos" / "recomendados.js"
    if not archivo.exists():
        return {"mes": None, "juegos": [], "anteriores": []}
    src = archivo.read_text(encoding="utf-8")
    inicio = src.index("{", src.index("const RECOMENDADOS"))
    cuerpo = src[inicio:src.rindex("}") + 1]
    return json.loads(re.sub(r"^(\s*)([a-zA-Z_]\w*):", r'\1"\2":', cuerpo, flags=re.M))


def ruta_recomendados(mes_key, datos=None):
    """La URL de la selección de ese mes, o None si ese mes no tiene lista.

    El mes en curso vive en /recomendados y los cerrados en /mejores-juegos-agosto-2026.
    Las dos formas se arman acá para que no haya dos lugares que sepan cómo se llama la URL.
    """
    datos = datos if datos is not None else leer_recomendados()
    if mes_key == datos.get("mes"):
        return "/recomendados"
    if any(a["mes"] == mes_key for a in (datos.get("anteriores") or [])):
        return f"/mejores-juegos-{MESES_ES[int(mes_key[5:7]) - 1].lower()}-{mes_key[:4]}"
    return None


PLATS = {"PS5": "PS5", "PS4": "PS4", "XBOX": "Xbox", "SWITCH2": "Switch 2", "SWITCH": "Switch"}
# Slug de URL de cada plataforma: /ps5-octubre-2026, /switch-2-octubre-2026.
PLAT_SLUG = {"PS5": "ps5", "PS4": "ps4", "XBOX": "xbox", "SWITCH2": "switch-2", "SWITCH": "switch"}

# Páginas por consola y mes (desde el 29/09/2026): "juegos de PS5 que salen en octubre" es
# una búsqueda que existe y que la página del mes, con todas las consolas mezcladas, no
# contesta de frente. Sólo se generan con al menos este número de juegos con día confirmado
# de esa consola en ese mes: con menos, la página es una lista de dos filas que no le sirve
# a nadie y que Google lee como contenido flaco. Y sólo del mes en curso en adelante, que
# es cuando se busca; los meses pasados ya tienen su página general.
MINIMO_PLAT_MES = 5
# Una página de mes general pide menos que una por consola, porque junta las cinco. Con
# uno o dos juegos con día es una página flaca (21/10/2026: Rustown abrió /junio-2027
# solo). Es 3 y no 5 para no borrar /abril-2027, que ya existía con tres y estaba en la
# lista de pedidos de indexación. Cuando el mes llega al mínimo, la página se arma sola.
MINIMO_MES = 3


# FICHAS FLACAS Y NOINDEX (05/10/2026)
#
# El 24/09/2026 Google lanzó su "September 2026 spam update" y el tráfico desde el buscador
# cayó a casi cero ese mismo día. Esa actualización castiga el "contenido en serie con poco
# valor": muchas páginas de plantilla con casi nada propio. De 499 fichas, 134 eran eso: dos
# líneas de descripción y ninguna noticia, crítica ni gameplay. Esas fichas siguen
# existiendo y enlazadas para la gente, pero llevan `noindex, follow` y salen del sitemap,
# para que Google evalúe el sitio por las páginas que sí tienen contenido. En cuanto una
# ficha suma una noticia, una crítica, un gameplay o una descripción más larga, vuelve sola
# al índice: no hay que acordarse de nada.
MIN_PALABRAS_FICHA = 45


def ficha_flaca(j):
    """True si la ficha casi no tiene contenido propio. La usan generar-fichas.py (para el
    noindex) y generar-sitemap.py (para sacarla), así deciden siempre lo mismo."""
    return (len((j.get("descripcion") or "").split()) < MIN_PALABRAS_FICHA
            and not j.get("noticias") and not j.get("critica") and not j.get("gameplay"))


# Primer mes con páginas por consola. Desde el 01/10/2026 los meses que pasan quedan como
# archivo ("juegos de PS5 que salieron en septiembre"), igual que las páginas de mes
# generales: borrarlas dejaba 404 en URLs que ya estaban en el sitemap. Hacia atrás no se
# generan (junio a agosto) porque la idea era medir antes de ampliarlas.
PRIMER_MES_PLAT = "2026-09"


def paginas_plataforma_mes(juegos):
    """{(plataforma, "AAAA-MM"): [juegos]} de las páginas por consola y mes que existen.

    Vive acá porque la usan dos generadores: el de meses, que arma las páginas y las enlaza
    desde la del mes, y el de plataformas, que enlaza desde /ps5 a "PS5 en octubre". Si
    cada uno decidiera por su cuenta cuáles existen, tarde o temprano uno enlazaría a una
    página que el otro no generó.
    """
    grupos = {}
    for j in juegos:
        mk = j["fecha"][:7]
        if mk < PRIMER_MES_PLAT:
            continue
        for p in j["plataformas"]:
            grupos.setdefault((p, mk), []).append(j)
    return {k: v for k, v in grupos.items()
            if sum(1 for j in v if not j.get("estimado")) >= MINIMO_PLAT_MES}


def ruta_plataforma_mes(plataforma, mes_key):
    return f"/{PLAT_SLUG[plataforma]}-{MESES_ES[int(mes_key[5:7]) - 1].lower()}-{mes_key[:4]}"


def migas_ld(pasos):
    """El marcado de breadcrumbs para Google: `pasos` es una lista de (nombre, ruta)
    desde la portada hasta la página. Google muestra esa ruta en el resultado en lugar
    de la URL (Lanzamientos › Noviembre 2026 › Juego)."""
    datos = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i, "name": nombre, "item": "https://lanzamientos.lat" + ruta}
            for i, (nombre, ruta) in enumerate([("Lanzamientos", "/")] + pasos, 1)
        ],
    }
    return f'<script type="application/ld+json">{json.dumps(datos, ensure_ascii=False)}</script>'
# Palabras que no se capitalizan en medio de un título
MINUSCULAS = {"of", "the", "and", "in", "on", "a", "an", "to", "for", "from", "at", "by",
              "de", "del", "la", "el", "los", "las", "y", "en", "un", "una", "por", "con",
              "vs"}
ROMANOS = re.compile(r"^(?:[IVXLC]+)$", re.I)
ORDINAL = re.compile(r"^\d+(ST|ND|RD|TH)$", re.I)
# Siglas y marcas con vocales que igual van en mayúscula (las que no tienen vocales
# —FC, HD, MXGP, VS— se detectan solas). Ampliar si aparece alguna nueva.
SIGLAS = {"EA", "NBA", "LEGO", "TOEM", "DLC", "MLB", "NFL", "NHL", "PBA", "UFC", "WWE", "AEW"}
# Marcas que se escriben con una mayúscula adentro y no al principio. No hay regla que
# las deduzca desde MAYÚSCULAS: van a mano. "IRACING" no es ni Iracing ni IRACING.
CASO_PROPIO = {"IRACING": "iRacing", "PLAYSTATION": "PlayStation", "XBOX": "Xbox",
               "MOTOGP": "MotoGP", "MXGP": "MXGP", "MYSTBOUND": "Mystbound",
               "RETROSPACE": "RetroSpace", "WHEELMATES": "WheelMates",
               # Sin vocales pasaría por sigla: "MR. Sleepy Man".
               "MR": "Mr", "MRS": "Mrs", "DR": "Dr",
               # La grafía oficial lleva la "e" en minúscula después del guion.
               "MIDDLEEARTH": "Middle-earth",
               # Mayúsculas en el medio de la palabra, tal como las escribe Steam. Salieron
               # el 19/10/2026 de comparar todos los títulos contra el nombre de Steam: la
               # regla daba "Beamng.Drive" y "Dunecrawl" en los posteos.
               "BEAMNGDRIVE": "BeamNG.drive", "DUNECRAWL": "DuneCrawl",
               "GRIMKEEP": "GrimKeep", "CLOVERPIT": "CloverPit",
               "REFANTAZIO": "ReFantazio", "AEREA": "AereA", "GOLDENERTRAUM": "GoldenerTraum",
               "HYPERYUKI": "HYPERyuki",
               "STARVADERS": "StarVaders", "CALX": "CALX"}
# Cuando la palabra suelta es ambigua, la excepción va por título completo. "SIN" acá es
# el nombre del juego de 1998, pero en español es una preposición: si estuviera en
# CASO_PROPIO, cualquier título con "sin" saldría "SiN".
TITULO_EXACTO = {
    "SIN: RELOADED": "SiN: Reloaded",
    # "[I~III]" junta dos romanos con un signo en el medio: el limpiador lo lee como "IIII"
    # y salía "[I~Iii]" en la pestaña y en el posteo del día.
    "KINGDOM HEARTS COLLECTION [I~III]": "Kingdom Hearts Collection [I~III]",
    "1000XRESIST": "1000xRESIST",
    "CAST N CHILL": "Cast n Chill",
    "DANGANRONPA 2X2": "Danganronpa 2x2",
    "WARRANTS: A READY OR NOT STORY": "Warrants: A Ready or Not Story",
    # "kun" es un honorífico japonés y va en minúscula; después de un guion no se
    # puede deducir, porque Yog-Sothoth sí lleva mayúscula.
    "TRUCK-KUN IS SUPPORTING ME FROM ANOTHER WORLD?!":
        "Truck-kun Is Supporting Me from Another World?!",
    # "Freestyle" suelto es una palabra común (Monster Truck Freestyle); la mayúscula del
    # medio es sólo de este juego. "is" en minúscula es la grafía oficial de Hell is Us.
    "FREESTYLE FOOTBALL 2": "FreeStyle Football 2",
    "HELL IS US": "Hell is Us",
    "LOVE IS A ROGUELITE": "Love is a Roguelite",
    "NO, I'M NOT A HUMAN": "No, I'm not a Human",
}


def plat(p):
    return PLATS.get(p, p)


def plats(j, maximo=4):
    ps = [plat(p) for p in j["plataformas"]]
    return "/".join(ps[:maximo]) + ("+" if len(ps) > maximo else "")


def _sin_diacriticos(t):
    """TŌKON -> TOKON. Sin esto, la Ō no cuenta como vocal y el título se toma por
    sigla: 'Marvel Tōkon' terminaba escrito 'Marvel TŌKon'."""
    return "".join(c for c in unicodedata.normalize("NFD", t)
                   if unicodedata.category(c) != "Mn")


def clave_titulo(t):
    """El título reducido a una sola tira de letras y números, para preguntar si dos
    entradas son EL MISMO producto.

        'DOOM: The Dark Ages'  ->  'doomthedarkages'
        'Marvel Tōkon'         ->  'marveltokon'

    Se le van los acentos, los dos puntos, los guiones y los espacios, así que aguanta
    que un banco de datos escriba el mismo juego con otra puntuación. La usan los dos
    buscadores de carátulas y el detector de duplicados, y hasta el 02/09/2026 la tenían
    copiada las tres.

    OJO: `cargar-duraciones.py` tiene otra parecida y NO es esta. Aquella conserva las
    palabras separadas porque alimenta un SequenceMatcher con umbral 0.82, y aplastar
    los espacios le cambia el puntaje —o sea, cambia qué juegos reciben duración—. Son
    dos funciones distintas que compartían nombre, que es peor que estar duplicadas:
    invita a unificarlas y romper la otra sin que se note.
    """
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(ch for ch in t if unicodedata.category(ch) != "Mn")
    return re.sub(r"[^a-z0-9]", "", t)


def titulo(j):
    """Los títulos están en MAYÚSCULAS en la base; en redes gritan demasiado."""
    # La clave se compara en mayúsculas porque algunos títulos ya están guardados con su
    # grafía propia (1000xRESIST) y otros en MAYÚSCULAS como el resto.
    if j["titulo"].upper() in TITULO_EXACTO:
        return TITULO_EXACTO[j["titulo"].upper()]
    palabras = j["titulo"].split()
    salida = []
    for i, p in enumerate(palabras):
        nucleo = p.strip(":()!?¡¿,.-'’")
        limpio = re.sub(r"[^A-Za-z0-9]", "", _sin_diacriticos(nucleo))
        if limpio.upper() in CASO_PROPIO:
            salida.append(p.replace(nucleo, CASO_PROPIO[limpio.upper()]))
        elif not limpio:
            salida.append(p)
        elif ROMANOS.match(limpio) and limpio.upper() in {
                "II", "III", "IV", "VI", "VII", "VIII", "IX", "XI", "XII", "XIII",
                "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"}:
            salida.append(p.upper())          # DOOM II, no Doom Ii
        elif ORDINAL.match(limpio):
            salida.append(p[:-2] + p[-2:].lower())   # 2ND -> 2nd
        elif i > 0 and limpio.lower() in MINUSCULAS and not palabras[i - 1].endswith(":"):
            salida.append(p.lower())          # City of Wolves, no City Of Wolves
        elif limpio.upper() in SIGLAS or not re.search(r"[AEIOUY]", limpio, re.I) \
                or (re.search(r"\d", limpio) and len(limpio) <= 5):
            salida.append(p.upper())          # EA SPORTS FC 27, NBA 2K27, X/X-2 HD
        else:
            # capitaliza cada tramo: RE:BUILD -> Re:Build, no Re:build. El patrón es \w
            # y no [A-Za-z] para que TŌKON quede "Tōkon" y no "TŌKon".
            # Se baja todo y se suben sólo los arranques de palabra. La letra que sigue
            # a un apóstrofo no arranca palabra: sin esa excepción DON'T FRET salía
            # "Don'T Fret" y DANTE'S, "Dante'S". Y no alcanza con no capitalizarla,
            # porque lo que la regex no toca queda como estaba, o sea en mayúscula.
            salida.append(re.sub(r"(?<![\w'’])(\w)", lambda m: m.group(1).upper(), p.lower()))
    return " ".join(salida)
