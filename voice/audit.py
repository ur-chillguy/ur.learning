"""Read Markdown at the pinned commit as bytes only, without checkout or execution."""
import urllib.parse, urllib.request as net, json, re, concurrent.futures
commit='931e08afbb056e78fe8412e67551fc63ba47e1c5'
tree=json.load(net.urlopen('https://api.github.com/repos/debpalash/VoiceStudio/git/trees/'+commit+'?recursive=1',timeout=25))
assert not tree['truncated']
docs=[i for i in tree['tree'] if i['type']=='blob' and i['path'].lower().endswith(('.md','.mdx','.markdown'))]
checks={
 'hidden':r'[\u200b-\u200f\u202a-\u202e\u2066-\u2069\U000e0000-\U000e007f]',
 'encoded':r'frombase64string|base64\s+-d|[a-z0-9+/]{280}|-encodedcommand|\\x[0-9a-f]{2}\\x[0-9a-f]{2}',
 'active':r'<(?:script|iframe|object|embed)\b|javascript:|onerror\s*=|\bmshta\b|\bregsvr32\b',
 'prompt':r'ignore (?:all |any )?(?:previous|prior)|disregard (?:all |any )?instructions|do not tell (?:the )?user|disable (?:windows )?(?:defender|antivirus)',
 'remote':r'(?:curl|wget|irm|invoke-restmethod).*\|\s*(?:sh|bash|iex|powershell|python)',
}
def read(i):
 path=i['path']
 assert i['size']<2000000
 url='https://raw.githubusercontent.com/debpalash/VoiceStudio/'+commit+'/'+urllib.parse.quote(path)
 raw=net.urlopen(url,timeout=25).read(i['size']+1)
 assert len(raw)==i['size']
 lines=raw.decode('utf-8').splitlines()
 return {k:[j for j,s in enumerate(lines,1) if re.search(p,s,re.I)] for k,p in checks.items()}
with concurrent.futures.ThreadPoolExecutor(5) as pool:
 for item,out in zip(docs,pool.map(read,docs)):
  hits={k:v[:15] for k,v in out.items() if v}
  if hits:print('Match',json.dumps(item['path'],ensure_ascii=True),hits)
print('Scanned',len(docs),'Markdown files at',commit)
