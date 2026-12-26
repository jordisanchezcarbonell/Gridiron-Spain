"""Publica un clip en TikTok y, a la vez, en YouTube Shorts a través de Zernio.

uso: python3 -I scripts/zernio-post.py VIDEO DESCRIPCION MODO
  MODO = dry | draft | public | at:2026-12-01T20:30:00 (hora de Madrid)
  PD_MUSIC=<clip.id> adjunta una pista de la biblioteca comercial de TikTok
  (para clips sin voz) y silencia el audio propio del vídeo.
  PD_YT_TITLE=<texto> fija el título de YouTube (máx. 100 caracteres). Si no,
  se usa la primera línea de la descripción, recortada por frases completas.
  PD_NO_YT=1 publica solo en TikTok.

YouTube recibe el mismo vídeo a la misma hora, en la categoría Deportes, no
dirigido a niños y con el aviso de IA si TikTok lo lleva. Con PD_MUSIC no se
copia a YouTube: la música es de la biblioteca de TikTok y el vídeo va mudo.

En Actions se usa ZERNIO_API_KEY. En local se lee del llavero de macOS (cuenta primerdown, servicio
zernio-api-key). La subida usa /media/upload-direct, que admite ~4,5 MB.
"""
import json,os,re,subprocess,sys,urllib.request,urllib.error
video,caption,mode=sys.argv[1],sys.argv[2],sys.argv[3]
if mode not in ("dry","draft","public"):
    from datetime import datetime
    from zoneinfo import ZoneInfo
    if not mode.startswith("at:") or datetime.fromisoformat(mode[3:]).replace(tzinfo=ZoneInfo("Europe/Madrid")) <= datetime.now(ZoneInfo("Europe/Madrid")):
        raise SystemExit("Modo o fecha inválidos")
KEY=os.environ.get("ZERNIO_API_KEY") or subprocess.run(['security','find-generic-password','-a','primerdown','-s','zernio-api-key','-w'],capture_output=True,text=True,check=True).stdout.strip()
ACC='6b0c46827db84e68dfe57c30'
YT_ACC='6b268a22d64c18533eecc229'
def call(method,path,body=None):
    req=urllib.request.Request('https://zernio.com/api/v1'+path,method=method,data=json.dumps(body).encode() if body is not None else None,
        headers={'Authorization':'Bearer '+KEY,'Content-Type':'application/json','User-Agent':'curl/8'})
    try:
        with urllib.request.urlopen(req,timeout=120) as r: return r.status,json.load(r)
    except urllib.error.HTTPError as e:
        return e.code,json.loads(e.read() or b'{}')
settings={'privacyLevel':'PUBLIC_TO_EVERYONE','allowComment':True,'allowDuet':True,'allowStitch':True,
          'contentPreviewConfirmed':True,'expressConsentGiven':True,'videoMadeWithAi':True,'commercialContentType':'none'}
if mode=='draft': settings['draft']=True
MUSIC=os.environ.get('PD_MUSIC')
if MUSIC:
    settings['musicSoundInfo']={'musicSoundId':MUSIC,'musicSoundVolume':60}
    settings['videoOriginalSoundVolume']=0
    settings['videoMadeWithAi']=False
def yt_title(text):
    t=os.environ.get('PD_YT_TITLE') or text.strip().split('\n')[0].strip()
    if len(t)<=100: return t
    keep=''
    for part in re.findall(r'.+?(?:[.?!…](?=\s)|$)',t):
        if len(keep+part)>100: break
        keep+=part
    return keep.strip() or t[:100].rsplit(' ',1)[0].rstrip(' ,.;:')
url='https://example.com/placeholder.mp4'
if mode!='dry':
    assert os.path.getsize(video)<4_400_000,'too big for upload-direct'
    cp=subprocess.run(['curl','-sS','--max-time','180','-X','POST','https://zernio.com/api/v1/media/upload-direct','-H','Authorization: Bearer '+KEY,'-F','file=@'+video+';type=video/mp4'],capture_output=True,text=True)
    up=json.loads(cp.stdout); print('upload',{k:up.get(k) for k in('contentType','size','error')})
    url=up['url']
platforms=[{'platform':'tiktok','accountId':ACC}]
if not MUSIC and os.environ.get('PD_NO_YT')!='1':
    platforms.append({'platform':'youtube','accountId':YT_ACC,'platformSpecificData':{
        'title':yt_title(caption),'visibility':'public' if mode!='draft' else 'private','madeForKids':False,
        'containsSyntheticMedia':settings['videoMadeWithAi'],'categoryId':'17'}})
print('platforms',[p['platform'] for p in platforms],'youtube title:',platforms[-1]['platformSpecificData']['title'] if len(platforms)>1 else '-')
body={'content':caption,'mediaItems':[{'type':'video','url':url}],'platforms':platforms,
      'tiktokSettings':settings}
if mode.startswith('at:'): body['scheduledFor']=mode[3:]; body['timezone']='Europe/Madrid'
else: body['publishNow']=True
if mode=='dry': body['dryRun']=True
st,r=call('POST','/posts',body)
print('HTTP',st)
if not 200 <= st < 300:
    raise SystemExit(1)
