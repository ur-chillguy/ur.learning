"""Accept only known 24 kHz mono PCM and lesson IDs. No external file extraction."""
from pathlib import Path
from zipfile import ZipFile
import io, wave, subprocess, hashlib, sys, json, re, array, math
lines=json.loads(Path('lines.json').read_text())
out=Path('audio/kids')
approved=Path('voice/preview.json')
allowed=json.loads(approved.read_text())['clips'] if approved.exists() else {}
inspect='--inspect' in sys.argv
bank={}
clips={}
def process(key,raw):
    item=lines[int(key)]
    sha=hashlib.sha256(raw).hexdigest()
    if not inspect and allowed.get(str(key))!=sha: return
    with wave.open(io.BytesIO(raw)) as w:
        if (w.getnchannels(),w.getsampwidth(),w.getframerate(),w.getcomptype())!=(1,2,24000,'NONE'): raise ValueError('invalid wav')
        data=w.readframes(24_000*16)
    samples=array.array('h',data)
    if sys.byteorder!='little': samples.byteswap()
    length=len(samples)/24000
    peak=max(map(abs,samples),default=0)
    rms=math.sqrt(sum(x*x for x in samples)/max(1,len(samples)))
    if length<.19 or length>15 or peak<350 or rms<85 or sum(abs(x)>=32760 for x in samples)>len(samples)*.004:
        print('Rejected',key,item,length,peak,round(rms));return
    name='vs-'+sha[:16]
    clips[str(key)]=sha
    bank['|'.join(item)]=name
    if inspect:
        path=Path('/tmp/hear')
        path.mkdir(exist_ok=True)
        (path/(str(key)+'.raw')).write_bytes(data)
        print(key,item,round(length,2),peak,int(rms))
        return
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','s16le','-ar','24000','-ac','1','-i','pipe:0',
        '-af','loudnorm=I=-18:TP=-2:LRA=7,aresample=24000','-b:a','64k','-map_metadata','-1',str(out/(name+'.mp3'))],input=data,check=True)
for arg in sys.argv[1:]:
    if arg=='--inspect':continue
    with ZipFile(arg) as z:
        if len(z.infolist())>600 or z.getinfo('lines.json').file_size>100000:raise ValueError('archive too large')
        ids=json.loads(z.read('lines.json'))
        for k,text in ids.items():
            if not re.fullmatch(r'[0-9]{1,4}',k) or lines[int(k)]!=text or k in clips:raise ValueError('unknown prompt')
            member=z.getinfo('%04d.wav'%int(k))
            if member.file_size>800000:raise ValueError('oversize audio')
            process(k,z.read(member))
if inspect:
    Path('/tmp/clips.json').write_text(json.dumps(clips,indent=2))
else:
    if not clips or clips!=allowed:raise ValueError('hash mismatch or missing approved clips')
    Path('js/voice-bank.js').write_text('window.URVoiceBank='+json.dumps(bank,ensure_ascii=True)+';\n')
print('Total',len(clips))
