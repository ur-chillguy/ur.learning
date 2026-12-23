from pathlib import Path
import subprocess, hashlib, concurrent.futures
repo='https://raw.githubusercontent.com/debpalash/VoiceStudio/931e08afbb056e78fe8412e67551fc63ba47e1c5/'
model='https://huggingface.co/k2-fsa/OmniVoice/resolve/3fc979d1cd72492cd679c5ac2611e0d7ac047ba1/'
files={
  "omnivoice/__init__.py": "2a6b7a3b1b3f8ef718550c1131bba33a7bffd8a4f365537a41393a7dcd6ef848",
  "omnivoice/models/omnivoice.py": "1f0fb2db07929b4aa1c4890ffe2a5a8df3c75b461d2c12f066775f28142b0a9b",
  "omnivoice/utils/audio.py": "80f17a795b8a7f69eaa5a485a06b8a57caed42d19b0155a4437ad4b4dc058dd5",
  "omnivoice/utils/duration.py": "26ac46336699397dcd26ad63aa1bc6a6136f1ef5656cc8153ce94cd6fa0428ad",
  "omnivoice/utils/lang_map.py": "ea947cc11cdf7dc8a3a84b2a91eb19f424986d0744dd39e3b195e8ec289bfd45",
  "omnivoice/utils/text.py": "27c08e95c6f2765ca7efc122ad63af44173727e5e1c9db8ab98a13791469fb77",
  "omnivoice/utils/voice_design.py": "3453c5d36548e95fa668972ba3e8a6e24f83546ca3946c1000ab684aa1d34109",
  "omnivoice/utils/safetensors_windows.py": "b91ad20ea46583237b0d1b0ab157d0f86d28168120f001b84039bd3884a22440"
}
def get(name):
    source=name in files
    base=repo if source else model
    path=Path('data' if source else 'model')/name
    path.parent.mkdir(parents=True,exist_ok=True)
    subprocess.run(['curl','--proto','=https','--proto-redir','=https','-fsSL','--retry','2','--max-time','240',base+name,'-o',str(path)],check=True)
    if source and hashlib.sha256(path.read_bytes()).hexdigest()!=files[name]: raise ValueError(name)
    print(name,path.stat().st_size,flush=True)
weights=['model.safetensors','config.json','tokenizer.json','tokenizer_config.json','audio_tokenizer/model.safetensors','audio_tokenizer/config.json','audio_tokenizer/preprocessor_config.json']
with concurrent.futures.ThreadPoolExecutor(5) as pool: list(pool.map(get,[*files,*weights]))
