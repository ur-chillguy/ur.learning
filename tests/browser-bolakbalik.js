/* Browser QA: tiap halaman harus tampil sama, baik baru dibuka maupun setelah keluar-masuk ruang lain.
   Menangkap gaya satu ruang yang bocor ke ruang lain. Sudut h1 dilewati karena berubah saat judul mendapat fokus. Loaded only by a disposable local test harness. */
(async()=>{
 const out=document.getElementById('result'),q=new URLSearchParams(location.search),W=+q.get('w')||1280,tidur=t=>new Promise(r=>setTimeout(r,t));
 const RUTE=['','#/pra','#/kiddy','#/sekolah','#/bahasa','#/tempat','#/pra/5/a','#/pra/5/a/6/1','#/main','#/main/anak','#/main/sekolah','#/komputer/mulai','#/komputer/balap/kata','#/komputer/mulai/ko9','#/math/tk','#/math/sd','#/science/sd','#/arab','#/jepang','#/mandarin','#/progres'];
 const KOTOR=['#/pra','#/pra/5/a','#/pra/5/a/6/1','#/komputer/balap/kata','#/komputer/mulai/ko9','#/math/tk','#/science/sd','#/jepang','#/kiddy','#/progres'];
 const SIFAT=['display','position','paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','backgroundColor','backgroundImage','color','fontSize','fontWeight','gridTemplateColumns','flexDirection','alignItems','gap','borderRadius','borderTopWidth','textAlign','overflowX','minHeight','maxWidth'];
 const buka=u=>new Promise((ok,no)=>{const f=document.createElement('iframe');f.width=W;f.height=900;const t=setTimeout(()=>no(Error('timeout '+u)),15000);f.onload=()=>{clearTimeout(t);ok(f)};f.src='./index.html'+u;document.body.appendChild(f)});
 const tenang=async f=>{let a=-1,s=0;for(let i=0;i<60&&s<4;i++){await tidur(80);const n=f.contentDocument.body.innerHTML.length;s=Math.abs(n-a)<40?s+1:0;a=n}};
 const potret=f=>{const m={},d=f.contentDocument;if(d.activeElement)d.activeElement.blur();d.body.querySelectorAll('*').forEach(e=>{if(e.ownerSVGElement||!e.getClientRects().length||e.closest('.kp'))return;const k=e.tagName.toLowerCase()+'.'+(e.getAttribute('class')||'')+'<'+(e.parentNode.getAttribute&&e.parentNode.getAttribute('class')||e.parentNode.tagName);if(m[k])return;const c=f.contentWindow.getComputedStyle(e);m[k]=SIFAT.map(s=>c[s])});m['html']=[d.documentElement.className];m['jenjang']=[[...d.querySelectorAll('.seg a b')].map(x=>x.textContent).join(', ')];return m};
 try{
  localStorage.clear();const beda=[],bersih={};
  for(let i=0;i<RUTE.length;i+=4)await Promise.all(RUTE.slice(i,i+4).map(async r=>{const f=await buka(r);await tenang(f);bersih[r]=potret(f);f.remove()}));
  const f=await buka('');await tenang(f);const ke=async r=>{f.contentWindow.location.hash=r||'#/';await tidur(60);await tenang(f)};
  for(const r of KOTOR)await ke(r);
  let n=0;for(const r of RUTE){await ke(r);const a=bersih[r],b=potret(f);for(const k in a){if(!b[k])continue;n++;a[k].forEach((v,i)=>{if(v!==b[k][i]&&!(k.startsWith('h1.')&&SIFAT[i]==='borderRadius'))beda.push((r||'lobi')+' '+k+' '+(k==='html'?'class':k==='jenjang'?'':SIFAT[i])+': '+v+' -> '+b[k][i])})}}
  out.textContent=(beda.length?'FAIL '+beda.length+' beda\n'+beda.slice(0,200).join('\n'):'PASS')+'\nhalaman '+RUTE.length+', elemen '+n+', lebar '+W;
 }catch(e){out.textContent='FAIL '+e.message}
})();
