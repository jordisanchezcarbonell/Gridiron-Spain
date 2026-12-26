"""Private Madrid calendar, metrics and guarded distribution for Primer Down."""
import argparse
import os
import json
import subprocess
import urllib.request
from datetime import datetime, timedelta, time, date
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path("out/social")
MADRID = ZoneInfo("Europe/Madrid")
ACCOUNTS = {"tiktok": "6b0c46827db84e68dfe57c30", "youtube": "6b268a22d64c18533eecc229"}


def get(path):
    key = os.environ.get("ZERNIO_API_KEY") or subprocess.check_output(["security", "find-generic-password", "-a", "primerdown",
                                   "-s", "zernio-api-key", "-w"]).decode().strip()
    req = urllib.request.Request("https://zernio.com/api/v1/" + path,
                                 headers={"Authorization": "Bearer " + key, "User-Agent": "curl/8"})
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.load(response)


def pages(endpoint):
    posts = {}
    page = 1
    while True:
        response = get(f"{endpoint}&limit=50&page={page}")
        info = response["pagination"]
        if info["page"] != page or page > 100:
            raise ValueError("Paginación incompleta")
        for post in response["posts"]:
            posts[post["_id"]] = post
        # Totals can lag behind new posts. Confirm the end with an extra
        # empty page when over count, never accept fewer than advertised.
        if page >= info["pages"] and not info.get("nextCursor"):
            if len(posts) < info["total"]:
                raise ValueError("Lectura incompleta")
            if len(posts) == info["total"] or not response["posts"]:
                return list(posts.values())
        page += 1


def local_day(value):
    dt = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if not dt.tzinfo:
        raise ValueError("Falta zona horaria")
    return dt.astimezone(MADRID).date()


def own(platform):
    account = platform["accountId"]
    if isinstance(account, dict):
        account = account["_id"]
    return account and account == ACCOUNTS.get(platform["platform"])


def queue():
    slots = {}
    for post in pages("posts?order=desc"):
        for channel in post["platforms"]:
            if not own(channel):
                continue
            stamp = channel.get("publishedAt") or channel.get("scheduledFor") or post.get("scheduledFor")
            if not stamp and post["status"] == "draft":
                continue
            day = local_day(stamp)
            status = channel["status"]
            if post["status"] == "scheduled" and status == "pending":
                status = "scheduled"
            slots.setdefault(day, []).append((channel["platform"], status, post["content"]))
    return slots


def report(today):
    slots = queue()
    start = today - timedelta(days=today.weekday()+14)
    lines = [f"# Primer Down · {today}", "", "## Cola · Madrid"]
    for i in range(8):
        day = today + timedelta(days=i)
        entries = slots.get(day, [])
        label = ", ".join(f"{n} ({s})" for n,s,_ in entries) or "libre"
        if len(set(n for n,_,_ in entries)) < len(entries):
            label += " · revisar duplicado"
        lines.append(f"- {day} · {label}")
    lines.append("\nVistas e interacciones acumuladas por fecha de publicación. — indica falta de datos.")
    lines.append("\n## Pruebas recomendadas")
    for net in ACCOUNTS:
        posts = [p for p in pages("analytics?platform="+net)
                 if p.get("publishedAt") and any(own(ch) and ch["platform"]==net for ch in p["platforms"])]
        recent = [p for p in posts if start <= local_day(p["publishedAt"]) < start+timedelta(days=14)]
        viewed = [p for p in recent if p["analytics"].get("views")]
        if viewed:
            def rate(p):
                m = p["analytics"]
                return sum(m.get(k) or 0 for k in ("shares", "saves", "comments")) / m["views"]
            best = max(viewed, key=rate)
            if rate(best):
                title = " ".join(best["content"].split())[:65].replace("<","&lt;")
                lines.append(f"- {net} · Probar otro tema con el formato de «{title}». Comparar interacciones por mil vistas con {1000*rate(best):.1f}.")
        for week in [start,start+timedelta(days=7)]:
            group = [p for p in posts if week <= local_day(p["publishedAt"]) < week+timedelta(days=7)]
            lines.append(f"\n## {net} · semana del {week} · {len(group)} piezas")
            for p in sorted(group,key=lambda p:p["analytics"].get("views") or 0,reverse=True):
                metrics = p["analytics"]
                def number(key):
                    return metrics[key] if metrics.get(key) is not None else "—"
                title = " ".join(p["content"].split())[:72].replace("<","&lt;")
                lines.append(f"- {number('views')} vistas · {number('shares')} compartidos · "
                             f"{number('saves')} guardados · {number('comments')} comentarios · "
                             f"{number('completionRate')} finalización · {title}")
    ROOT.mkdir(parents=True,exist_ok=True)
    file = ROOT / "informe.md"
    tmp = file.with_suffix(".tmp")
    tmp.write_text("\n".join(lines)+"\n")
    tmp.replace(file)
    print(file)


def schedule(day, now):
    folder = ROOT / day.isoformat()
    draft = json.loads((folder/"draft.json").read_text())
    slot = datetime.combine(day, time(20,30), MADRID)
    if draft["day"] != day.isoformat() or not now < slot <= now+timedelta(days=8):
        raise ValueError("Fecha fuera de ventana")
    if (folder/"scheduled.json").exists():
        raise ValueError("Ya programado")
    active = {a["_id"] for a in get("accounts")["accounts"]
              if a["isActive"] and a["enabled"] and not a["needsReconnection"]}
    if not set(ACCOUNTS.values()) <= active:
        raise ValueError("Cuenta no disponible")
    slots = queue()
    lock = folder/"reservation.json"
    if lock.exists():
        # A previous POST may have succeeded before the read cache caught up.
        rows = slots.get(day,[])
        if len(rows)==2 and {n for n,s,c in rows if s=="scheduled" and draft["cards"][0] in c}==set(ACCOUNTS):
            lock.rename(folder/"scheduled.json")
            print("Programación anterior confirmada",day)
            return
        raise ValueError("Reserva pendiente. No reenviar")
    topic = draft["cards"][1 if draft["kind"] == "Hora peninsular" else 0]
    if day in slots or any(topic in text for entries in slots.values() for _,_,text in entries):
        raise ValueError("Día ocupado o tema repetido")
    video = folder/"vertical.mp4"
    if not 0 < video.stat().st_size < 4400000:
        raise ValueError("Tamaño de vídeo inválido")
    # Keep a reservation even after a timeout. Never retry a write blindly.
    with lock.open("x") as f:
        json.dump({"slot":slot.isoformat(),"key":draft["key"]},f)
    caption = draft["captions"]["tiktok"].split("\nhttps://")[0] + "\n#PrimerDown #FutbolAmericano"
    if draft["kind"] == "El reto":
        caption += " #NFL" if "NFL" in caption else ""
    # Both channels share this caption. Do not assign YouTube traffic to TikTok.
    caption += "\n" + draft["captions"]["tiktok"].splitlines()[-1].replace("utm_source=tiktok", "utm_source=vertical")
    env = {k:v for k,v in os.environ.items() if not k.startswith("PD_")}
    env["PD_YT_TITLE"] = draft["cards"][0][:98]
    try:
        result = subprocess.run(["python3","-I","scripts/zernio-post.py",str(video),caption,
                                 "at:"+slot.replace(tzinfo=None).isoformat()],
                                env=env,capture_output=True,timeout=300)
        print("Proceso",result.returncode, result.stdout.decode().splitlines()[-1:][0][:9] if result.stdout else "")
    finally:
        # Fetch the scheduled subset separately because the total for all
        # posts can lag behind a successful write.
        rows = []
        for post in pages("posts?status=scheduled"):
            for ch in post["platforms"]:
                if own(ch) and ch["status"] in ("pending","scheduled") and post["status"]=="scheduled":
                    timestamp = ch.get("scheduledFor") or post["scheduledFor"]
                    if datetime.fromisoformat(timestamp.replace("Z","+00:00")) == slot:
                        rows.append((ch["platform"],"scheduled",post["content"]))
        print([(n,s) for n,s,_ in rows])
        if len(rows)!=2 or {n for n,s,c in rows if s=="scheduled" and caption in c}!=set(ACCOUNTS):
            raise RuntimeError("Revisar la cola antes de cualquier reintento")
        lock.rename(folder/"scheduled.json")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--schedule",type=date.fromisoformat)
    args = parser.parse_args()
    now = datetime.now(MADRID)
    if args.schedule:
        schedule(args.schedule,now)
    else:
        report(now.date())
