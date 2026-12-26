"""Cloud entry points. Never print account data, captions or private metrics."""
import os
import json
import runpy
import sys
import urllib.request
from datetime import datetime, time
from pathlib import Path

api = runpy.run_path("automation/social/report.py")
root = api["ROOT"]


def output(key, value):
    with open(os.environ["GITHUB_OUTPUT"], "a") as out:
        print(f"{key}={value}", file=out)


def preflight(now):
    today = now.date()
    slots = api["queue"]()
    root.mkdir(exist_ok=True, parents=True)
    (root/"history.json").write_text(json.dumps([text for rows in slots.values() for _,_,text in rows]))
    output("day", today.isoformat())
    ready = today not in slots and now.time() < time(20, 15)
    output("free", str(ready).lower())
    if not ready:
        print("Día ocupado o ventana cerrada. No enviar.")


def review(folder):
    draft = json.loads((folder/"draft.json").read_text())
    if not draft["links"] or draft["day"] != folder.name:
        raise ValueError("Lote sin fuentes o fecha incorrecta")
    if not 0 < (folder/"vertical.mp4").stat().st_size < 4400000:
        raise ValueError("Vídeo no apto")
    for link in [draft["captions"]["youtube"].splitlines()[-1], *draft["links"]]:
        if not link.startswith("https://"):
            raise ValueError("Enlace no seguro")
        with urllib.request.urlopen(urllib.request.Request(link, headers={"User-Agent":"PrimerDown/1.0"}),timeout=15) as result:
            if result.status != 200 or not result.read(256):
                raise ValueError("Fuente no disponible")
    output("ready","true")


if __name__ == "__main__":
    action = sys.argv[1]
    now = datetime.now(api["MADRID"])
    if action == "preflight":
        preflight(now)
    elif action == "review":
        folder = root / now.date().isoformat()
        if folder.is_dir():
            review(folder)
        else:
            print("Sin novedad verificada")
    elif action == "report":
        api["report"](now.date())
    else:
        raise ValueError("Acción desconocida")
