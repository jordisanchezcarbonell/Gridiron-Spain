"""Public SEO checks and IndexNow submissions only after a live sitemap change."""
import json
import subprocess
import sys
import time
import urllib.request
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

SITE = "https://primerdown.jordisanchezweb.es"


def fetch(url):
    with urllib.request.urlopen(url,timeout=20) as res:
        if res.status != 200 or res.url != url:
            raise ValueError("URL ausente o redirigida")
        return res.read()


def sitemap():
    tree = ET.fromstring(fetch(SITE+"/sitemap.xml"))
    pages = {}
    for entry in tree.findall("{*}url"):
        url = entry.findtext("{*}loc")
        if url and url.startswith(SITE+"/es/"):
            pages[url] = entry.findtext("{*}lastmod")
    if not pages:
        raise ValueError("Sitemap vacío")
    return pages


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonical = None
        self.alternates = set()
        self.noindex = False

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "link" and values.get("rel") == "canonical":
            self.canonical = values.get("href")
        if tag == "link" and values.get("rel") == "alternate":
            self.alternates.add(values.get("hreflang"))
        if tag == "meta" and values.get("name") == "robots":
            self.noindex = "noindex" in values.get("content","").lower()


def page(url):
    item = Page()
    item.feed(fetch(url).decode())
    return item


def audit():
    with Path("out/social/informe.md").open("a") as out:
        print("\n\n## SEO · producción", file=out)
        for path in ("nfl-hoy","agenda","reto","tt","media-kit"):
            url = SITE+"/es/"+path
            try:
                item = page(url)
                ok = item.canonical == url and item.noindex == (path == "tt")
                print(f"- {path} · {'OK' if ok else 'revisar canonical o robots'} · alternates {len(item.alternates)}", file=out)
            except (OSError,ValueError):
                print(f"- {path} · no disponible",file=out)
        print("Sin datos de Search Console ni de tráfico de Vercel.", file=out)


def submit(snapshot):
    before = json.loads(snapshot.read_text())
    for attempt in range(12):
        if attempt:
            time.sleep(20)
        after = sitemap()
        changed = [u for u in after if after[u] and before.get(u) != after[u]]
        if changed:
            valid = []
            for url in changed:
                if urlparse(url).query:
                    continue
                item = page(url)
                if item.canonical == url and not item.noindex:
                    valid.append(url)
            if valid:
                subprocess.run(["npm","run","indexnow","--",*valid],check=True)
            return
    print("Sin cambios visibles en el sitemap. No se ha enviado nada.")


if __name__ == "__main__":
    if sys.argv[1] == "audit":
        audit()
    elif sys.argv[1] == "snapshot":
        Path(sys.argv[2]).write_text(json.dumps(sitemap()))
    elif sys.argv[1] == "submit":
        submit(Path(sys.argv[2]))
