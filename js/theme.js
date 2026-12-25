/* Lapisan tampilan bersama untuk Kids, English, dan Korean. Hanya gaya: tidak menyentuh soal, kunci, atau progres.
   Kalau berkas ini gagal dimuat, halaman tetap jalan dengan gaya bawaannya. */
(()=>{
const page=document.currentScript.dataset.page;
const F='ui-rounded,"Baloo 2","SF Pro Rounded","Segoe UI",system-ui,sans-serif';
const css={
kids:`
:root{font-family:${F};color:#1d2145;background:#f2f5ff;--ink:#1d2145;--muted:#5a6188;--paper:#fff;--line:#dfe5f7;--green:#14795a}
.brand b{color:#e8452c}.eyebrow{display:none}
.star-pill,.parent,.back,.crumb .back{border:0;background:#fff;border-radius:99px}.star-pill{background:#ffc533}.star-pill span:first-child{color:#1d2145}.parent{background:#e3e9ff}
.hero{background:#8fdcff;border:0;border-radius:34px}.hero h1{margin-top:0;text-wrap:balance}.hero p{color:#1d2145}
.hub:not(.mini) .hubcard:nth-child(5n+1){--bg:#ffc533!important}.hub:not(.mini) .hubcard:nth-child(5n+2){--bg:#7ce8c4!important}.hub:not(.mini) .hubcard:nth-child(5n+3){--bg:#ffa8c0!important}.hub:not(.mini) .hubcard:nth-child(5n+4){--bg:#a9c1ff!important}.hub:not(.mini) .hubcard:nth-child(5n){--bg:#ffb27a!important}
.hubcard,.mode,.world,.trip,.chapterBtn,.flash,.level,.grade,.subject,.stageCard,.playpanel,.choice,.audio,.primary,.sticker-piece,.mem{border-color:transparent;box-shadow:none}
.hubcard{border-radius:32px}.hubcard strong{display:none}.world{border-radius:28px}.world-copy{background:#fff}.mode,.level,.grade,.chapterBtn,.stageCard,.flash{background:#fff}
.primary{background:#1d2145;border-radius:99px}.audio{background:#ffc533;color:#1d2145;border-radius:99px}.secondary{background:#e3e9ff;border:0;border-radius:99px}
.playpanel{border-radius:34px;background:#fff}.choice{background:#eef2ff}.choice.good{border-color:#14a06f;background:#d3f7e6;box-shadow:none}.choice.wrong{border-color:#ffa21f;background:#fff0cf;box-shadow:none}
.track{background:#dfe5f7}.track i{background:#14a06f}
.grade[aria-pressed=true],.tile.active,.level[aria-pressed=true],.lit{background:#1d2145;border-color:#1d2145;box-shadow:none}
.tile{border-color:#dfe5f7;box-shadow:none}.trip{background:#1d2145;border-radius:28px}
.sticker-board{background:#e8edff;border:0}.sticker-tray{background:#ffe08a;border:0}.sticker-level,.tally div,.preview{background:#eef2ff}
.notice,.outing,.story{background:#fff;border-color:#c9d3f5}.footer{padding:25px 26px 34px}
button:focus-visible,a:focus-visible,summary:focus-visible{outline-color:#2b6bff}
@media(max-width:530px){.footer{padding:20px 14px 30px}}`,
english:`
:root{color-scheme:light;--bg:#f2f5ff;--ink:#1d2145;--sub:#5a6188;--acc:#2458e6;--sun:#ffc533;--deep:#fff;--pink:#1d2145;--soft:#5a6188;--line:#dfe5f7}
body,body *{font-family:${F.replace('"Baloo 2",','')}!important}
h1{color:#1d2145;letter-spacing:-.045em;font-weight:900}.vh h2,.paper h2,.sh h2{font-weight:900;letter-spacing:-.04em}
.tabs{padding:5px}.tab{font-weight:700}.tab[aria-current=page]{background:#1d2145;color:#fff}
.btn{background:#1d2145;border-radius:99px;padding-inline:24px}.sec{background:#e3e9ff;border-radius:99px}.say{background:#e3e9ff;color:#1d2145}.x{background:#e3e9ff}
.vh{--vh:#1b5e4b;background:var(--vh);color:#fff;border-radius:32px;padding:clamp(24px,4vw,46px);margin-block:10px 18px;gap:22px 30px}#v-kota .vh{--vh:#2458e6}#v-ujian .vh{--vh:#6a3fd6}
.vh h2{font-size:clamp(36px,5.4vw,60px);line-height:1;text-wrap:balance}.vh p{color:#fff;font-size:17px;margin-top:10px;max-width:56ch}
.seg{border-radius:18px;padding:10px 16px}.seg.lk{opacity:1;background:#ffffff26;color:#fff}.seg.lk small{color:#fff}
.ci{border-radius:28px;padding:22px 26px}.paper,.sheet,.exc{border-radius:28px}.exc h3{font-weight:900;letter-spacing:-.03em}
.lesb{border-radius:18px}.lesb .n{color:#2458e6}.lesb .okk{color:#14795a}.lesb.lk{opacity:1;background:#e6ebfb;color:#4c5379}.lesb.lk .n{color:#4c5379}.lesb.fin{border-color:#a9b8ea}
.pbar{background:#dfe5f7}.pbar i{background:#14a06f}.fx li,.cue{background:#fff3cf;border-radius:16px}.mt,.bub,.psg,.score,.essay{background:#eef2ff}.mt{border-radius:22px}
.opt{border-color:#dfe5f7;border-radius:18px}.chip,.ans,.gap,textarea,.qn{border-color:#cfd8f5}
.row{border-radius:20px}.row .t{color:#2458e6}.row .st{color:#9a6200}.disc{border-radius:20px}
#stage{border:0;border-radius:28px;box-shadow:none}.modal{background:#1d2145cc}
@media(max-width:600px){header .tabs{order:3;width:100%}.tab{flex:1;padding-inline:8px}.vh{border-radius:28px}.seg-wrap{flex-wrap:nowrap;overflow-x:auto;margin-inline:-24px;padding-inline:24px;max-width:calc(100% + 48px);width:calc(100% + 48px)}.seg{flex:none}}.seg-wrap{scrollbar-width:none}`,
korean:`
body{background:#f2f5ff;color:#1d2145;font-family:${F}}
header a{font-weight:900;letter-spacing:-.045em;font-size:24px}em{color:#e8452c}
.banner{background:#4b47c9;border-radius:34px}.banner:before{color:#ffc533;opacity:.95;font-size:clamp(150px,30vw,340px)}.banner small{display:none}.banner h1{margin-top:0;font-weight:900;text-wrap:balance}
button{border:0;border-radius:22px}.main,.banner button{background:#ffc533;color:#1d2145;border-radius:99px;padding-inline:24px}
.catalog button{padding:22px;border-radius:28px;min-height:150px}.catalog strong{font-size:25px;line-height:1.1;letter-spacing:-.03em;font-weight:900}
.catalog button:nth-child(3n+1){background:#d5d3ff}.catalog button:nth-child(3n+2){background:#ffd0dc}.catalog button:nth-child(3n){background:#b4f1dc}
.catalog small,.cards small{letter-spacing:0;text-transform:none;font-size:14px}
.box{border-radius:30px}.tiles button{background:#e3e9ff}.slot{background:#eef2ff}.bar{height:10px;background:#dfe5f7}.bar i{background:#14a06f}#msg,.dot{color:#b3301b}
button:focus-visible{outline-color:#2b6bff;outline-offset:2px}
@media(max-width:740px){.banner{padding-bottom:150px}.catalog button{min-height:0}}`
}[page];
if(css){const s=document.createElement('style');s.textContent=css;document.head.append(s)}
})();
/* Setelah progres digabung atau dibatalkan di tab lain, halaman ini dimuat ulang supaya tidak menulis data lamanya. */
(()=>{if(!window.addEventListener)return;const K="ur.learning-sebelum-v1",b=()=>{try{return localStorage.getItem(K)}catch(_){return null}},a=b(),c=()=>{if(b()!==a)location.reload()};window.addEventListener("storage",e=>{if(e.key===K)c()});window.addEventListener("pageshow",e=>{if(e.persisted)c()})})();
