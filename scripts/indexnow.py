#!/usr/bin/env python3
"""Le avisa a Bing (y a los demás buscadores de IndexNow) qué páginas cambiaron.

Corre solo en GitHub después de cada push: lo dispara .github/workflows/indexnow.yml.
Google no participa de IndexNow: para Google sigue el pedido a mano en Search Console.

Compara el datos/lastmod.json de un commit anterior con el actual, espera a que Cloudflare
termine de publicar y manda sólo las URLs nuevas, cambiadas o sacadas. La primera vez,
cuando el archivo de la clave todavía no existía en el commit anterior, manda todas.

La clave NO es secreta: el protocolo pide publicarla en la raíz del sitio, en
<clave>.txt. Sirve para demostrar que quien avisa es el dueño del dominio.

Uso (desde la raíz del proyecto):
    python3 scripts/indexnow.py --desde HEAD~1 --simular   # muestra qué mandaría
    python3 scripts/indexnow.py --desde HEAD~1             # lo que cambió desde ese commit
    python3 scripts/indexnow.py --todas                    # todo el sitemap
"""
import argparse
import json
import subprocess
import sys
import time
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
HOST = "lanzamientos.lat"
DOMINIO = f"https://{HOST}"
CLAVE = "268948e60a030fa62a9b7d59abd94aaa"
API = "https://api.indexnow.org/indexnow"
LASTMOD = "datos/lastmod.json"
ESPERA_MAX = 15 * 60  # segundos; el deploy de Cloudflare suele tardar menos de uno
CADA = 20
PAUSAS = (30, 60, 120)  # entre reintentos del envío


def curl(*args, entrada=None):
    """Devuelve (código HTTP, cuerpo). Con curl y no urllib, que en la Mac falla con SSL."""
    r = subprocess.run(["curl", "-sS", "--max-time", "60", "-w", "\n%{http_code}", *args],
                       input=entrada, capture_output=True, text=True)
    if r.returncode:
        return 0, r.stderr.strip()
    cuerpo, _, codigo = r.stdout.rpartition("\n")
    return int(codigo), cuerpo


def en_commit(ref, ruta):
    """Contenido de un archivo en un commit, o None si ahí no existía."""
    existe = subprocess.run(["git", "rev-parse", "--verify", "--quiet", f"{ref}^{{commit}}"],
                            cwd=RAIZ, capture_output=True)
    if existe.returncode:
        raise SystemExit(f"ERROR: no se encuentra el commit {ref}.")
    r = subprocess.run(["git", "show", f"{ref}:{ruta}"], cwd=RAIZ, capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else None


def huellas(texto):
    return {ruta: d["hash"] for ruta, d in json.loads(texto).items()}


def publicado(rutas, antes):
    """True cuando el sitio ya sirve la clave y la versión nueva de cada una de las rutas."""
    codigo, cuerpo = curl(f"{DOMINIO}/{CLAVE}.txt")
    if codigo != 200 or cuerpo.strip() != CLAVE:
        return False
    codigo, cuerpo = curl(f"{DOMINIO}/{LASTMOD}")
    if codigo != 200:
        return False
    try:
        vivo = huellas(cuerpo)
    except ValueError:
        return False
    return all(vivo.get(r) != antes.get(r) for r in rutas)


def main():
    p = argparse.ArgumentParser()
    grupo = p.add_mutually_exclusive_group(required=True)
    grupo.add_argument("--desde", metavar="COMMIT", help="manda lo que cambió desde ese commit")
    grupo.add_argument("--todas", action="store_true", help="manda todo el sitemap")
    p.add_argument("--simular", action="store_true", help="muestra la lista y no manda nada")
    a = p.parse_args()

    ahora = huellas((RAIZ / LASTMOD).read_text(encoding="utf-8"))
    todas = a.todas or en_commit(a.desde, f"{CLAVE}.txt") is None
    antes = {}
    if todas:
        rutas = sorted(ahora)
    else:
        antes = huellas(en_commit(a.desde, LASTMOD) or "{}")
        rutas = sorted(r for r in antes.keys() | ahora.keys() if antes.get(r) != ahora.get(r))

    print(f"{len(rutas)} URLs para avisar" + (" (todo el sitemap)" if todas else ""))
    for r in rutas[:15]:
        print(f"  {DOMINIO}{r}")
    if len(rutas) > 15:
        print(f"  … y {len(rutas) - 15} más")
    if a.simular or not rutas:
        return

    limite = time.monotonic() + ESPERA_MAX
    while not publicado([] if todas else rutas, antes):
        if time.monotonic() > limite:
            raise SystemExit("ERROR: el sitio no publicó la versión nueva a tiempo. No se mandó nada.")
        print("Esperando a que Cloudflare publique…", flush=True)
        time.sleep(CADA)

    pedido = {"host": HOST, "key": CLAVE, "keyLocation": f"{DOMINIO}/{CLAVE}.txt",
              "urlList": [DOMINIO + r for r in rutas]}
    for pausa in (*PAUSAS, None):
        codigo, cuerpo = curl("-X", "POST", API, "-H", "Content-Type: application/json; charset=utf-8",
                              "--data-binary", "@-", entrada=json.dumps(pedido))
        # Pasajeros: sin conexión, demasiados pedidos, error del servidor o clave que IndexNow
        # todavía está verificando (pasó en el primer envío, el 26/12/2026).
        pasajero = codigo in (0, 429) or codigo >= 500 or "SiteVerificationNotCompleted" in cuerpo
        if codigo in (200, 202) or not pasajero or pausa is None:
            break
        print(f"IndexNow respondió {codigo}; se reintenta en {pausa} segundos.", flush=True)
        time.sleep(pausa)
    if codigo not in (200, 202):
        raise SystemExit(f"ERROR: IndexNow respondió {codigo}: {cuerpo[:300]}")
    print(f"IndexNow recibió {len(rutas)} URLs (respuesta {codigo}).")


if __name__ == "__main__":
    sys.exit(main())
