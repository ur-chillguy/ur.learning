"""VoiceStudio offline inference only. No host paths, network, secrets or voice samples."""
import json, time, random, torch, sys
import numpy as np
import soundfile as sf
from omnivoice import OmniVoice
torch.set_num_threads(4)
torch.manual_seed(814)
random.seed(814)
np.random.seed(814)
model=OmniVoice.from_pretrained('/model',device_map='cpu',dtype=torch.float32,local_files_only=True,load_asr=False)
lines=json.load(open('/data/lines.json'))
start,end=map(int,sys.argv[1:3])
records={}
def generate(ids):
    text=[lines[i][1].replace(' — ', ', ') for i in ids]
    lang=[lines[i][0] for i in ids]
    wavs=model.generate(text=text,language=lang,instruct=['female, young adult, moderate pitch']*len(ids),speed=0.9,num_step=14)
    for i,x in zip(ids,wavs):
        x=x.detach().cpu().float().numpy().reshape(-1)
        if not np.isfinite(x).all() or np.max(np.abs(x))<0.01: continue
        sf.write('/out/%04d.wav'%i,x,model.sampling_rate,subtype='PCM_16')
        records[str(i)]=lines[i]
    with open('/out/lines.json','w') as f: json.dump(records,f,ensure_ascii=False)
    print('Generated',len(records),'clips',round(time.monotonic()-begin,1),'s',flush=True)
begin=time.monotonic()
ids=sorted(range(start,min(end,len(lines))),key=lambda i:len(lines[i][1]))
for j in range(0,len(ids),10):
    if time.monotonic()-begin>620: break
    generate(ids[j:j+10])
