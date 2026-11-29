"""Publica un clip en TikTok a través de Zernio.

uso: python3 -I scripts/zernio-post.py VIDEO DESCRIPCION MODO
  MODO = dry | draft | public | at:2026-12-01T20:30:00 (hora de Madrid)
  PD_MUSIC=<clip.id> adjunta una pista de la biblioteca comercial de TikTok
  (para clips sin voz) y silencia el audio propio del vídeo.

La clave se lee del llavero de macOS (cuenta primerdown, servicio
zernio-api-key). La subida usa /media/upload-direct, que admite ~4,5 MB.
"""
import json,os,subprocess,sys,urllib.request,urllib.error
video,caption,mode=sys.argv[1],sys.argv[2],sys.argv[3]
KEY=subprocess.run(['security','find-generic-password','-a','primerdown','-s','zernio-api-key','-w'],capture_output=True,text=True,check=True).stdout.strip()
ACC='6b0c46827db84e68dfe57c30'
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
url='https://example.com/placeholder.mp4'
if mode!='dry':
    assert os.path.getsize(video)<4_400_000,'too big for upload-direct'
    cp=subprocess.run(['curl','-sS','--max-time','180','-X','POST','https://zernio.com/api/v1/media/upload-direct','-H','Authorization: Bearer '+KEY,'-F','file=@'+video+';type=video/mp4'],capture_output=True,text=True)
    up=json.loads(cp.stdout); print('upload',{k:up.get(k) for k in('contentType','size','error')})
    url=up['url']
body={'content':caption,'mediaItems':[{'type':'video','url':url}],'platforms':[{'platform':'tiktok','accountId':ACC}],
      'tiktokSettings':settings}
if mode.startswith('at:'): body['scheduledFor']=mode[3:]; body['timezone']='Europe/Madrid'
else: body['publishNow']=True
if mode=='dry': body['dryRun']=True
st,r=call('POST','/posts',body)
print('HTTP',st); print(json.dumps(r,ensure_ascii=False)[:1800])
