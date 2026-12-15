/* ur.learning: kota 3D low-poly (three.js r128). Logika jalan memakai koordinat peta 960x600. */
window.KK=window.KK||{};
KK.makeTown=function(host,P,hooks){
 const W=960,H=600,X=x=>(x-480)/10,Z=y=>(y-300)/10;
 const spot=p=>({x:p.x+p.w/2,y:p.y+p.h+20});
 const RECTS=P.map(p=>({x:p.x,y:p.y,w:p.w,h:p.h})).concat([{x:830,y:388,w:100,h:46},{x:210,y:40,w:40,h:155},{x:400,y:120,w:20,h:75},{x:520,y:0,w:20,h:195},{x:210,y:345,w:30,h:150},{x:520,y:330,w:20,h:165}]);
 const TREES=[[232,60],[820,50],[905,95],[835,150],[930,175],[790,385],[945,360],[820,470],[930,470],[880,565],[230,325],[25,318],[30,560],[360,565],[700,320],[560,565]];
 const TOP={home:10.6,bus:5.2,office:15.6,cafe:7.4,clinic:7.6,market:8.6};
 const pl={x:0,y:0,wp:[],auto:null,ph:0,mv:false,ang:0};
 const s0=spot(P[0]);pl.x=s0.x-30;pl.y=s0.y;
 const keys=new Set();
 let near=null,raf=0,last=0,T=0;
 const labs=document.createElement('div');labs.className='labs';host.appendChild(labs);
 const api={keys,ok:false,walkTo,setActive,labels,get near(){return near}};

 function blocked(px,py){
  if(px<12||px>W-12||py<44||py>H-6)return true;
  for(const r of RECTS){if(px+9>r.x&&px-9<r.x+r.w&&py+1>r.y&&py-7<r.y+r.h)return true}
  return false}
 function clear(a,b){const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/6);for(let i=1;i<=n;i++){if(blocked(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false}return true}
 function route(tx,ty){
  const G=20,C=W/G,Rw=H/G,ci=Math.min(C-1,Math.max(0,Math.floor(pl.x/G))),cj=Math.min(Rw-1,Math.max(0,Math.floor(pl.y/G)));
  const ti=Math.floor(tx/G),tj=Math.floor(ty/G),prev=new Map(),k=(i,j)=>j*C+i,q=[[ci,cj]];
  prev.set(k(ci,cj),-1);
  while(q.length){const [i,j]=q.shift();if(i===ti&&j===tj)break;
   for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){const ni=i+di,nj=j+dj;if(ni<0||nj<0||ni>=C||nj>=Rw||prev.has(k(ni,nj)))continue;if(blocked(ni*G+G/2,nj*G+G/2))continue;prev.set(k(ni,nj),k(i,j));q.push([ni,nj])}}
  if(!prev.has(k(ti,tj)))return null;
  const pts=[];let c=k(ti,tj);while(c!==-1){pts.unshift({x:(c%C)*G+G/2,y:Math.floor(c/C)*G+G/2});c=prev.get(c)}
  pts.push({x:tx,y:ty});
  const out=[];let from={x:pl.x,y:pl.y},i=0;
  while(i<pts.length){let j=pts.length-1;while(j>i&&!clear(from,pts[j]))j--;out.push(pts[j]);from=pts[j];i=j+1}
  return out}
 function walkTo(p){
  if(!api.ok)return hooks.onEnter(p);
  const s=spot(p);
  if(Math.hypot(s.x-pl.x,s.y-pl.y)<6)return hooks.onEnter(p);
  const r=route(s.x,s.y);if(r){pl.wp=r;pl.auto=p}}
 function labels(){labs.innerHTML=P.map(p=>`<div class="lab" data-id="${p.id}">${hooks.label(p)}</div>`).join('')}
 labels();

 const fail=()=>{host.insertAdjacentHTML('beforeend','<p class="nogl">Tampilan 3D tidak bisa dimuat di perangkat ini. Pilih tempat dari daftar di bawah untuk tetap bermain.</p>')};
 if(!window.THREE){fail();return api}
 let R;
 try{R=new THREE.WebGLRenderer({antialias:true});if(!R.getContext())throw 0}catch(e){fail();return api}
 api.ok=true;
 R.setPixelRatio(Math.min(2,window.devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
 host.insertBefore(R.domElement,labs);
 const scene=new THREE.Scene();scene.background=new THREE.Color('#a9def0');scene.fog=new THREE.Fog('#a9def0',95,190);
 const cam=new THREE.PerspectiveCamera(36,1.6,1,400);
 scene.add(new THREE.HemisphereLight('#ffffff','#4f7f45',.72));
 const sun=new THREE.DirectionalLight('#fff1d6',.85);sun.position.set(-38,70,34);sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-62,right:62,top:46,bottom:-46,near:1,far:200});sun.shadow.bias=-0.0006;scene.add(sun);

 const MC={};
 const mat=(c,o)=>{const k=c+(o?'t':'');return MC[k]||(MC[k]=new THREE.MeshStandardMaterial(Object.assign({color:c,flatShading:true,roughness:.85,metalness:0},o||{})))};
 const mesh=(geo,c,x,y,z,par,o)=>{const m=new THREE.Mesh(geo,mat(c,o));m.position.set(x,y,z);m.castShadow=!o;m.receiveShadow=true;(par||scene).add(m);return m};
 const box=(w,h,d,c,x,y,z,par,o)=>mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,par,o);
 const sph=(r,c,x,y,z,par)=>mesh(new THREE.IcosahedronGeometry(r,1),c,x,y,z,par);
 const cyl=(rt,rb,h,c,x,y,z,par,seg)=>mesh(new THREE.CylinderGeometry(rt,rb,h,seg||8),c,x,y,z,par);

 /* tanah, jalan, trotoar */
 const g0=new THREE.Mesh(new THREE.PlaneGeometry(220,160),mat('#7cc46a'));g0.rotation.x=-Math.PI/2;g0.receiveShadow=true;scene.add(g0);
 [[60,0,30,16],[-58,0,-22,12],[30,0,-30,10],[-20,0,34,14]].forEach(a=>{const m=new THREE.Mesh(new THREE.CircleGeometry(1,7),mat('#6db35b'));m.rotation.x=-Math.PI/2;m.scale.set(a[3],a[3]*.6,1);m.position.set(a[0],.02,a[2]);m.receiveShadow=true;scene.add(m)});
 const flat=(x0,x1,z0,z1,h,c)=>{const b=box(x1-x0,h,z1-z0,c,(x0+x1)/2,h/2,(z0+z1)/2);b.castShadow=false;return b};
 flat(-110,110,Z(205),Z(305),.1,'#d9d4c7');flat(-110,110,Z(505),Z(615),.1,'#d9d4c7');flat(X(420),X(520),-80,80,.11,'#d9d4c7');
 flat(-110,110,Z(225),Z(285),.14,'#4b5058');flat(-110,110,Z(525),Z(585),.14,'#4b5058');flat(X(440),X(500),-80,80,.15,'#4b5058');
 for(let x=-108;x<108;x+=5){if(x+2.6<X(430)||x>X(510)){flat(x,x+2.6,Z(254),Z(257),.16,'#f2f2f2');flat(x,x+2.6,Z(554),Z(557),.16,'#f2f2f2')}}
 for(let z=-78;z<78;z+=5){const zz=z*10+300;if((zz+26<215||zz>295)&&(zz+26<515||zz>595))flat(X(468),X(472),z,z+2.6,.17,'#f2f2f2')}
 for(let i=0;i<6;i++){flat(X(444+i*10),X(450+i*10),Z(188),Z(218),.17,'#f4f4f4');flat(X(444+i*10),X(450+i*10),Z(292),Z(322),.17,'#f4f4f4')}

 /* gedung */
 const picks=[];
 function bld(p){
  const g=new THREE.Group();g.userData.place=p;scene.add(g);picks.push(g);
  const x0=X(p.x),x1=X(p.x+p.w),z0=Z(p.y),z1=Z(p.y+p.h),cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0,f=z1;
  const win=(x,y,ww,hh,par)=>{box(ww+.4,hh+.4,.14,'#ffffff',x,y,f+.05,par);box(ww,hh,.2,'#9ad1f0',x,y,f+.08,par)};
  const door=(c,ww,hh)=>{box(ww,hh,.22,c,cx,hh/2,f+.08,g);box(ww+1.2,.24,1.2,'#cfc6b4',cx,.12,f+.6,g)};
  if(p.id==='home'){
   box(w,6,d,'#ffd6a5',cx,3,cz,g);box(1.3,3.4,1.3,'#7a4e2d',cx+w/4,8,cz-d/5,g);
   const sh=new THREE.Shape();sh.moveTo(-w/2-.7,0);sh.lineTo(w/2+.7,0);sh.lineTo(0,4.4);sh.lineTo(-w/2-.7,0);
   const rg=new THREE.ExtrudeGeometry(sh,{depth:d+1.4,bevelEnabled:false});mesh(rg,'#d1495b',cx,6,z0-.7,g);
   win(cx-w/3.3,3.4,2.8,2.4,g);win(cx+w/3.3,3.4,2.8,2.4,g);door('#8b5a3c',2.2,3.8);
   [[cx-w/2+1.2,'#ff6b4a'],[cx+w/2-1.2,'#ff8fab']].forEach(a=>{sph(.9,'#3f8f46',a[0],.6,f+.9,g);sph(.28,a[1],a[0]-.3,1.3,f+1.3,g);sph(.28,a[1],a[0]+.35,1.2,f+1.1,g)});
  }else if(p.id==='bus'){
   [[x0+.5,z0+.5],[x1-.5,z0+.5],[x0+.5,z1-.5],[x1-.5,z1-.5]].forEach(a=>box(.35,3.6,.35,'#264653',a[0],1.8,a[1],g));
   box(w+1,.4,d+.8,'#2a9d8f',cx,3.75,cz,g);box(w+1,.12,d+.8,'#4cc3b4',cx,4.0,cz,g);
   box(w-1,2.6,.12,'#bfeaf5',cx,2,z0+.45,g,{transparent:true,opacity:.5});
   box(w-4,.3,1.3,'#8b5a3c',cx,1.05,z0+1.6,g);box(.3,.9,.3,'#5e3b26',cx-w/2+3,.45,z0+1.6,g);box(.3,.9,.3,'#5e3b26',cx+w/2-3,.45,z0+1.6,g);
   cyl(.12,.12,4.6,'#555b63',x1+1.6,2.3,f-.4,g);const dsc=cyl(1,1,.18,'#ffd23f',x1+1.6,4.6,f-.4,g,16);dsc.rotation.x=Math.PI/2;
  }else if(p.id==='office'){
   box(w,14,d,'#8ecae6',cx,7,cz,g);box(w+.6,.6,d+.6,'#23577a',cx,14.3,cz,g);box(3.4,1.3,2.4,'#cfd8dc',cx+w/4,15.2,cz,g);
   for(const yy of [4.8,7.4,10,12.6])for(let c=0;c<4;c++){const xx=x0+w*(c+.5)/4;box(w/4-1.4,1.6,.14,'#e3f6fd',xx,yy,f+.06,g);for(let c2=0;c2<3;c2++)box(.14,1.6,d/3-1.4,'#e3f6fd',x1+.06,yy,z0+d*(c2+.5)/3,g)}
   box(6.4,3.4,.2,'#23577a',cx,1.7,f+.08,g);box(2.8,3,.24,'#5aa7cf',cx-1.5,1.5,f+.1,g);box(2.8,3,.24,'#5aa7cf',cx+1.5,1.5,f+.1,g);
   [x0+1.5,x1-1.5].forEach(xx=>{cyl(.5,.4,.9,'#c97c5d',xx,.45,f+1,g);sph(.8,'#3f8f46',xx,1.4,f+1,g)});
  }else if(p.id==='cafe'){
   box(w,5.6,d,'#f6bd60',cx,2.8,cz,g);box(w+.6,.8,d+.6,'#7a4e2d',cx,6,cz,g);
   for(let i=0;i<8;i++){const s=box(w/8,.12,2.6,i%2?'#ffffff':'#e63946',x0+w*(i+.5)/8,4.3,f+1.1,g);s.rotation.x=.42}
   win(cx-w/3.2,2.6,3,2.4,g);win(cx+w/3.2,2.6,3,2.4,g);door('#7a4e2d',2.2,3.6);
   cyl(.9,.9,.12,'#ffffff',x0+1.3,1.4,f+2.6,g,12);cyl(.12,.12,1.4,'#555b63',x0+1.3,.7,f+2.6,g);
   const um=mesh(new THREE.ConeGeometry(1.8,.9,8),'#2a9d8f',x0+1.3,3.3,f+2.6,g);cyl(.06,.06,2.8,'#555b63',x0+1.3,2,f+2.6,g);um.castShadow=true;
  }else if(p.id==='clinic'){
   box(w,6.6,d,'#f1faee',cx,3.3,cz,g);box(w+.6,.7,d+.6,'#457b9d',cx,6.95,cz,g);
   box(.9,3,.2,'#e63946',cx,4.9,f+.1,g);box(3,.9,.2,'#e63946',cx,4.9,f+.1,g);
   win(cx-w/3.2,3.2,2.8,2.2,g);win(cx+w/3.2,3.2,2.8,2.2,g);
   box(4.4,3.4,.2,'#457b9d',cx,1.7,f+.08,g);box(1.9,3.1,.24,'#a8dadc',cx-1,1.55,f+.1,g);box(1.9,3.1,.24,'#a8dadc',cx+1,1.55,f+.1,g);box(5.4,.24,1.2,'#cfc6b4',cx,.12,f+.6,g);
  }else if(p.id==='market'){
   box(w,.3,d,'#e9dcc6',cx,.15,cz,g);box(w,3.2,.4,'#d8c3a5',cx,1.6,z0+.2,g);
   [[x0+.4,z0+.4],[x1-.4,z0+.4],[x0+.4,z1-.4],[x1-.4,z1-.4]].forEach(a=>box(.5,4.6,.5,'#5e3b26',a[0],2.3,a[1],g));
   const rg=new THREE.ConeGeometry(1,1,4);rg.rotateY(Math.PI/4);const rf=mesh(rg,'#2a9d8f',cx,6.2,cz,g);rf.scale.set((w/2+1.2)/.707,3.2,(d/2+1.2)/.707);
   const fr=[['#f4a261','#e9c46a'],['#8ac926','#6a994e'],['#e63946','#ff8fab']],aw=['#e9c46a','#e76f51','#8ecae6'];
   for(let s=0;s<3;s++){const sx=x0+w*(s+.5)/3;box(w/3-1.6,1.1,2.4,'#8b5a3c',sx,.85,cz+d/5,g);
    for(let i=0;i<5;i++)sph(.42,fr[s][i%2],sx-2.4+i*1.2,1.75,cz+d/5,g);
    for(let i=0;i<4;i++){const a=box((w/3-1.6)/4,.1,1.6,i%2?'#ffffff':aw[s],sx-(w/3-1.6)*3/8+i*(w/3-1.6)/4,3.3,cz+d/5+1,g);a.rotation.x=.4}}
  }
  g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.userData.op=o.material.opacity}});
  g.userData.box={x0,x1,z0,z1,top:TOP[p.id],fade:1};
  return g}
 P.forEach(bld);
 function fadeBuildings(dt){
  const px=X(pl.x),pz=Z(pl.y),slope=36/52;
  picks.forEach(g=>{const b=g.userData.box,hide=px>b.x0-2&&px<b.x1+2&&b.z1>pz&&b.z0<pz+b.top*slope;
   const tgt=hide?.28:1;if(Math.abs(b.fade-tgt)<.01)return;b.fade+=(tgt-b.fade)*Math.min(1,dt*8);
   g.traverse(o=>{if(o.isMesh){o.material.opacity=o.userData.op*b.fade;o.material.depthWrite=b.fade>.95;o.castShadow=b.fade>.6}})})}

 /* taman, pohon, mobil */
 const pond=new THREE.Mesh(new THREE.CircleGeometry(1,24),mat('#5fa8cc'));pond.rotation.x=-Math.PI/2;pond.scale.set(6.3,3.7,1);pond.position.set(X(880),.06,Z(411));scene.add(pond);
 const pond2=new THREE.Mesh(new THREE.CircleGeometry(1,24),mat('#86cde8'));pond2.rotation.x=-Math.PI/2;pond2.scale.set(5.2,2.8,1);pond2.position.set(X(876),.08,Z(407));scene.add(pond2);
 box(5,.3,1.2,'#8b5a3c',X(905),.9,Z(150));box(5,1.2,.3,'#8b5a3c',X(905),1.5,Z(144));
 TREES.forEach(([x,y],i)=>{const s=.85+((i*37)%5)*.08,g=new THREE.Group();g.position.set(X(x),0,Z(y));g.scale.setScalar(s);scene.add(g);
  cyl(.3,.42,2,'#7a4e2d',0,1,0,g,6);mesh(new THREE.IcosahedronGeometry(2.2,0),i%3?'#3f8f46':'#2f7d3b',0,3.2,0,g);mesh(new THREE.IcosahedronGeometry(1.3,0),'#5fb35a',-.4,4.6,.3,g)});
 [[X(415),Z(210)],[X(525),Z(300)],[X(415),Z(510)],[X(525),Z(590)],[X(100),Z(300)],[X(760),Z(210)]].forEach(([x,z])=>{cyl(.12,.15,5,'#3d405b',x,2.5,z);const b=sph(.42,'#fff3b0',x,5.1,z);b.material=new THREE.MeshBasicMaterial({color:'#fff3b0'})});
 function car(c){const g=new THREE.Group();box(4.2,1.1,2.1,c,0,.95,0,g);box(2.3,1,1.9,'#dff3fb',-.3,1.95,0,g);box(2.4,.15,2,c,-.3,2.5,0,g);
  [[1.3,1],[1.3,-1],[-1.3,1],[-1.3,-1]].forEach(([x,z])=>{const w=cyl(.48,.48,.36,'#222',x,.48,z,g,10);w.rotation.x=Math.PI/2});scene.add(g);return g}
 const cars=[{g:car('#e63946'),ax:'x',v:10,lane:Z(270),p:-40},{g:car('#ffd23f'),ax:'x',v:-8,lane:Z(540),p:20},{g:car('#3a86ff'),ax:'z',v:7,lane:X(455),p:-10}];
 cars.forEach(c=>{if(c.ax==='z')c.g.rotation.y=-Math.PI/2;else if(c.v<0)c.g.rotation.y=Math.PI});

 /* orang */
 function person(L,pants,bag){
  const g=new THREE.Group(),legs=[],arms=[],top=L.coat?'#f8f9fa':(L.jacket||L.shirt);
  for(const sx of [-.25,.25]){const pv=new THREE.Group();pv.position.set(sx,1.05,0);box(.38,1.05,.4,pants,0,-.52,0,pv);g.add(pv);legs.push(pv)}
  box(1.02,1.15,.64,top,0,1.62,0,g);
  if(L.apron)box(.8,.85,.06,'#ffffff',0,1.45,.34,g);
  if(L.tie){box(.3,.8,.04,L.shirt,0,1.8,.33,g);box(.14,.7,.06,L.tie,0,1.74,.35,g)}
  if(L.steth)box(.5,.06,.06,'#264653',0,1.9,.35,g);
  if(bag)box(.8,.9,.4,'#ffd23f',0,1.65,-.5,g);
  for(const sx of [-.67,.67]){const pv=new THREE.Group();pv.position.set(sx,2.12,0);box(.3,1,.34,top,0,-.42,0,pv);box(.27,.24,.3,L.skin,0,-1.02,0,pv);g.add(pv);arms.push(pv)}
  const hd=new THREE.Group();hd.position.y=2.7;g.add(hd);
  if(L.hijab){sph(.56,L.hijab,0,0,-.04,hd);sph(.38,L.skin,0,-.04,.24,hd);box(1.12,.5,.76,L.hijab,0,-.55,-.02,hd);
   box(.08,.11,.05,'#1d1d1d',-.13,0,.61,hd);box(.08,.11,.05,'#1d1d1d',.13,0,.61,hd)}
  else{sph(.48,L.skin,0,0,0,hd);
   const hg=new THREE.SphereGeometry(.52,8,5,0,Math.PI*2,0,Math.PI/2);mesh(hg,L.cap||L.hair,0,.04,-.03,hd);
   if(L.cap)box(.62,.08,.5,L.cap,0,.1,.55,hd);
   if(L.long)box(.96,.9,.3,L.hair,0,-.4,-.3,hd);if(L.bun)sph(.24,L.hair,0,.48,-.3,hd);
   box(.09,.12,.05,'#1d1d1d',-.17,0,.45,hd);box(.09,.12,.05,'#1d1d1d',.17,0,.45,hd);
   if(L.glasses)box(.62,.05,.04,'#1d1d1d',0,.04,.48,hd)}
  g.userData={legs,arms};scene.add(g);return g}
 const me=person({skin:'#d9a47a',hair:'#2b1b12',shirt:'#ff6b4a'},'#264653',1);
 const npcs=P.map(p=>{const s=spot(p),g=person(p.L,'#3d405b');g.position.set(X(s.x+36),0,Z(s.y-2));return{g,p}});
 const mk=mesh(new THREE.ConeGeometry(.42,.8,4),'#ffd23f',0,0,0);mk.rotation.x=Math.PI;mk.castShadow=false;
 const ring=new THREE.Mesh(new THREE.RingGeometry(1.7,2.2,32),new THREE.MeshBasicMaterial({color:'#ffd23f',transparent:true,opacity:.9}));ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);
 const dest=new THREE.Mesh(new THREE.RingGeometry(.5,.8,24),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.8}));dest.rotation.x=-Math.PI/2;dest.visible=false;scene.add(dest);

 /* kamera, ukuran */
 let fct=1;const look=new THREE.Vector3(X(pl.x),0,Z(pl.y));
 function size(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();fct=cam.aspect<.9?1.55:cam.aspect<1.3?1.2:1}
 const ro=new ResizeObserver(size);ro.observe(host);

 /* klik */
 const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),0),hitP=new THREE.Vector3();
 R.domElement.addEventListener('click',e=>{
  const r=R.domElement.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);
  const h=ray.intersectObjects(picks,true)[0];
  if(h){let o=h.object;while(o&&!o.userData.place)o=o.parent;if(o)return walkTo(o.userData.place)}
  if(ray.ray.intersectPlane(plane,hitP)){const mx=hitP.x*10+480,my=hitP.z*10+300;if(!blocked(mx,my)){const rt=route(mx,my);if(rt){pl.wp=rt;pl.auto=null;dest.position.set(hitP.x,.2,hitP.z);dest.visible=true}}}});

 function update(dt){
  let vx=0,vy=0;
  if(hooks.canMove()){if(keys.has('l'))vx--;if(keys.has('r'))vx++;if(keys.has('u'))vy--;if(keys.has('d'))vy++}
  if(vx||vy){pl.wp=[];pl.auto=null;dest.visible=false}
  else if(pl.wp.length){const t=pl.wp[0],dx=t.x-pl.x,dy=t.y-pl.y,d=Math.hypot(dx,dy);
   if(d<4){pl.x=t.x;pl.y=t.y;pl.wp.shift();if(!pl.wp.length){dest.visible=false;if(pl.auto){const a=pl.auto;pl.auto=null;hooks.onEnter(a)}}}
   else{vx=dx/d;vy=dy/d}}
  const m=Math.hypot(vx,vy);pl.mv=m>0;
  if(m){vx/=m;vy/=m;const sp=170*dt;let mv=false;
   if(!blocked(pl.x+vx*sp,pl.y)){pl.x+=vx*sp;mv=true}
   if(!blocked(pl.x,pl.y+vy*sp)){pl.y+=vy*sp;mv=true}
   if(!mv){pl.wp=[];pl.auto=null;dest.visible=false}
   pl.ph+=dt*11;pl.ang=Math.atan2(vx,vy)}
  const n=P.find(p=>{const s=spot(p);return Math.hypot(s.x-pl.x,s.y-pl.y)<38})||null;
  if(n!==near){near=n;hooks.onNear(n);if(n){const s=spot(n);ring.position.set(X(s.x),.22,Z(s.y))}ring.visible=!!n}}
 const swing=(g,a)=>{g.userData.legs[0].rotation.x=a;g.userData.legs[1].rotation.x=-a;g.userData.arms[0].rotation.x=-a*.8;g.userData.arms[1].rotation.x=a*.8};
 const v3=new THREE.Vector3();
 function anim(dt){
  me.position.set(X(pl.x),0,Z(pl.y));
  let da=pl.ang-me.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));me.rotation.y+=da*Math.min(1,dt*12);
  swing(me,pl.mv?Math.sin(pl.ph)*.7:0);
  mk.position.set(me.position.x,4.3+Math.sin(T*4)*.25,me.position.z);mk.rotation.y=T*2;
  npcs.forEach(o=>{const tgt=near===o.p?Math.atan2(me.position.x-o.g.position.x,me.position.z-o.g.position.z):0;let d=tgt-o.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));o.g.rotation.y+=d*Math.min(1,dt*6);
   o.g.userData.arms[1].rotation.x=near===o.p?-2.4+Math.sin(T*8)*.3:0});
  ring.material.opacity=.6+Math.sin(T*5)*.3;
  cars.forEach(c=>{c.p+=c.v*dt;const lim=c.ax==='x'?100:70;if(c.p>lim)c.p=-lim;if(c.p<-lim)c.p=lim;
   if(c.ax==='x')c.g.position.set(c.p,0,c.lane);else c.g.position.set(c.lane,0,c.p)});
  const tx=Math.max(-26,Math.min(26,me.position.x)),tz=Math.max(-16,Math.min(20,me.position.z));
  const k=1-Math.exp(-dt*4);look.x+=(tx-look.x)*k;look.z+=(tz-look.z)*k;
  cam.position.set(look.x,52*fct,look.z+36*fct);cam.lookAt(look.x,0,look.z-1);fadeBuildings(dt)}
 function placeLabels(){
  const w=host.clientWidth,h=host.clientHeight;
  for(const el of labs.children){const p=P.find(q=>q.id===el.dataset.id);
   v3.set(X(p.x+p.w/2),TOP[p.id],Z(p.y+p.h/2)).project(cam);
   if(v3.z>1){el.style.display='none';continue}el.style.display='';
   el.style.transform=`translate(${((v3.x+1)/2*w).toFixed(1)}px,${((1-v3.y)/2*h).toFixed(1)}px) translate(-50%,-100%)`}}
 function frame(t){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);last=t;T+=dt;update(dt);anim(dt);R.render(scene,cam);placeLabels()}
 function setActive(on){if(on&&!raf){size();last=performance.now();raf=requestAnimationFrame(frame)}if(!on&&raf){cancelAnimationFrame(raf);raf=0;keys.clear();pl.wp=[];pl.auto=null;dest.visible=false}}
 return api};
