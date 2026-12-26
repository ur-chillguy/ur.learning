/* Tombol atau geseran kembali di APK. Tiap panggilan menutup satu lapisan atau naik satu tingkat, dan tidak menyusuri riwayat,
   karena tombol ← di halaman menambah riwayat sehingga jalan keluarnya makin panjang.
   Jawabannya false kalau sudah di lobi; saat itu APK mengecilkan diri. */
window.URMUNDUR=()=>{
 const lihat=(s,di=document)=>[...di.querySelectorAll(s)].find(e=>!e.disabled&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
 /* lapisan di atas halaman: konfirmasi keluar ujian, jendela soal Inggris, foto besar, kartu benda 3D */
 const tutup=lihat('#eQuit #qY')||lihat('.modal:not([hidden]) .x')||lihat('.jbesar .jx')||lihat('.jx[data-j=x]');
 if(tutup){tutup.click();return true}
 if(document.getElementById('home')){
  const v=document.getElementById('view');if(!v||v.hidden)return false;
  const naik=lihat('[data-j=up]',v);if(naik){naik.click();return true}
  const p=v.querySelector('a.pill[href^="#"]'),h=p&&p.getAttribute('href');location.hash=h&&h!==location.hash?h:'#/';return true;
 }
 /* Kelas Buddy dan Korea: tombol kembali di halaman itu; kalau tidak ada, pulang ke ruangnya */
 const b=lihat('.crumb .back,.gamebar .back')||lihat('#app [data-a=home]');if(b){b.click();return true}
 const r=document.querySelector('header a[href^="index.html"]');location.href=r?r.getAttribute('href'):'index.html';return true;
};
