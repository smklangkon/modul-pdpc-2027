// Kira bilangan peranti dan lawatan sahaja. Tiada nama, tiada akaun, tiada pengenalan peranti dihantar.
(()=>{
  const A="https://abacus.jasoncameron.dev/hit/smklangkon-modul-pdpc-2027/",P="kira-pdpc27-";
  if(location.hostname!=="smklangkon.github.io"||navigator.webdriver)return;
  let L,S;try{L=localStorage;S=sessionStorage;if(L.getItem(P+"abai"))return}catch{return}
  const hari=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kuching"});
  const kerja=[];
  if(!L.getItem(P+"peranti"))kerja.push(["peranti",()=>L.setItem(P+"peranti","1")]);
  if(L.getItem(P+"hari")!==hari)kerja.push(["aktif-"+hari,()=>L.setItem(P+"hari",hari)]);
  if(!S.getItem(P+"sesi"))kerja.push(["lawatan",()=>S.setItem(P+"sesi","1")]);
  const tunggu=ms=>new Promise(r=>setTimeout(r,ms));
  // Satu kelas berkongsi satu wifi: had 30 permintaan setiap 10 saat, jadi cuba lagi pada masa rawak.
  (async()=>{for(const [k,siap] of kerja)for(let i=0;i<5;i++){
    await tunggu(i?8000+Math.random()*20000:Math.random()*1500);
    try{const r=await fetch(A+k,{referrerPolicy:"no-referrer",credentials:"omit",cache:"no-store"});if(r.ok){siap();break}}catch{}
  }})();
})();
