/* v1.26.86 error record: errors caught by farm-boot.js go to farms/{farm}/errlog (farm + supervisor phones).
   Main (view only) sees them in the 👤 menu: "خرابیاں (n)" -> list of the last 7 days. Nothing shows when there are none. */
(function(){
  const $=i=>document.getElementById(i),seen=new Set();let sent=0;
  const ver=()=>{const m=(document.body.innerText.match(/Hussain Protein · v([\d.]+)/)||[])[1];return m||""};
  const skip=m=>/ResizeObserver loop|Script error\.?$|Failed to fetch|NetworkError|Load failed|permission|offline|network/i.test(m);
  function flush(){if(typeof db==="undefined"||!db||HPMODE==="ro")return;const Q=window.__hpErr||[];
    while(Q.length){const e=Q.shift();const k=e.msg+"|"+e.src;if(seen.has(k)||skip(e.msg)||sent>=20)continue;seen.add(k);sent++;
      const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
      try{db.doc("errlog/"+id).set({...e,mode:HPMODE,page:typeof view!=="undefined"?view:"",ver:ver(),phone:/Android/.test(navigator.userAgent)?"Android":/Windows/.test(navigator.userAgent)?"Windows":"Other"}).catch(()=>{})}catch(x){}}}
  window.__hpErrFlush=()=>setTimeout(flush,0);setTimeout(flush,8000);setInterval(flush,60000);
  /* ---- Main: menu item + sheet ---- */
  if(window.hpMode!=="ro")return;let list=[];
  const E=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const st=document.createElement("style");st.textContent=`#hpErrS{position:fixed;inset:0;z-index:9000;background:rgba(10,25,40,.5);display:flex;align-items:flex-end;justify-content:center}#hpErrS[hidden]{display:none}
#hpErrS .bx{background:#fff;width:100%;max-width:640px;max-height:80vh;overflow:auto;border-radius:16px 16px 0 0;padding:12px 14px 16px}
#hpErrS h3{margin:0 0 8px;font:400 22px "Jameel Noori",serif;color:#17324d;direction:rtl}#hpErrS table{width:100%;table-layout:fixed;border-collapse:collapse;font:12.5px "Segoe UI",Roboto,Arial,sans-serif}
#hpErrS td:first-child{width:34%}#hpErrS td{border-top:1px solid #e3e9ef;padding:6px 4px;vertical-align:top}#hpErrS td{white-space:normal!important}#hpErrS td.m{word-break:break-word}#hpErrS small{color:#6b7a88}
#hpErrS .x{display:block;width:100%;margin-top:10px;border:1px solid #c9d3dd;background:#fff;border-radius:10px;padding:8px;font:400 19px "Jameel Noori",serif}
@media(min-width:1000px){#hpErrS{align-items:center}#hpErrS .bx{border-radius:16px}}`;document.head.appendChild(st);
  const sh=document.createElement("div");sh.id="hpErrS";sh.hidden=true;sh.innerHTML='<div class="bx"><h3>خرابیاں (پچھلے 7 دن)</h3><table id="hpErrT"></table><button type="button" class="x">بند کریں</button></div>';document.body.appendChild(sh);
  sh.addEventListener("click",e=>{if(e.target===sh||e.target.classList.contains("x"))sh.hidden=true});
  const ic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l10 18H2zM12 10v5M12 18h.01"/></svg>';
  function item(){const items=$("hpItems"),out=$("hpOut");if(!items||!out)return null;let it=$("hpErrI");
    if(!it){it=document.createElement("button");it.type="button";it.className="si";it.id="hpErrI";items.insertBefore(it,out);
      it.onclick=()=>{$("hpSheet").hidden=true;draw();sh.hidden=false}}return it}
  const sup=m=>m==="sup"?"سپروائزر":"فارم";
  function draw(){const t=$("hpErrT");if(!t)return;t.innerHTML=list.map(x=>{const d=new Date(x.at);const dd=isNaN(d)?"":d.toLocaleString("en-GB",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
    return `<tr><td>${E(dd)}<br><small>${E(sup(x.mode))} · ${E(x.phone)}${x.ver?" · v"+E(x.ver):""}</small></td><td class="m">${E(x.msg)}<br><small>${E(x.page)} · ${E(x.src)}</small></td></tr>`}).join("")}
  /* phone Main has no 👤 bar: the same button sits at the end of the logo sheet */
  function pBtn(){const ps=$("pdfSheet"),pl=$("pdfList");if(!ps||!pl)return;let b=$("hpErrP");const menuOk=$("hpMenu")&&$("hpMenu").offsetParent;
    if(!list.length||menuOk){if(b)b.remove();return}
    if(!b||b.parentNode!==pl.parentNode){if(b)b.remove();b=document.createElement("button");b.type="button";b.id="hpErrP";b.className="x";
      b.style.cssText='display:flex;align-items:center;gap:8px;width:100%;margin:10px 0 0;border:1px solid #c9d3dd;background:#fff;border-radius:12px;padding:9px 12px;font:400 20px "Jameel Noori",serif;color:#17324d;direction:rtl';
      b.onclick=()=>{ps.hidden=true;draw();sh.hidden=false};pl.parentNode.insertBefore(b,pl.nextSibling)}
    b.innerHTML=ic.replace('<svg','<svg width="20" height="20"')+'<span>خرابیاں ('+list.length+')</span>'}
  {const ps=$("pdfSheet");if(ps)new MutationObserver(()=>{if(!ps.hidden)pBtn()}).observe(ps,{attributes:true,attributeFilter:["hidden"]})}
  function upd(){const it=item();if(it){it.hidden=!list.length;it.innerHTML=ic+'<span>خرابیاں ('+list.length+')</span>'}pBtn();if(!sh.hidden)draw()}
  function watch(){if(typeof db==="undefined"||!db)return setTimeout(watch,1500);
    db.collection("errlog").onSnapshot(s=>{const lim=Date.now()-7*864e5;list=s.docs.map(d=>d.data()).filter(x=>Date.parse(x.at)>lim).sort((a,b)=>String(b.at).localeCompare(String(a.at))).slice(0,100);upd()},()=>{})}
  watch();
})();
/* v1.26.87: Main phone - which farm the home-screen widgets show (end of logo sheet) */
(function(){try{
  if(typeof HPMODE==="undefined"||HPMODE==="farm"||HPMODE==="sup")return;
  const $=i=>document.getElementById(i),me=new URLSearchParams(location.search).get("farm");if(!me)return;
  const get=()=>{try{return localStorage.getItem("hp-wfarm")||""}catch(e){return ""}};
  function btn(){const ps=$("pdfSheet"),pl=$("pdfList");if(!ps||!pl)return;let b=$("hpWfP");
    if(matchMedia("(min-width:1000px)").matches){if(b)b.remove();return}
    if(!b||!b.isConnected){b=document.createElement("button");b.type="button";b.id="hpWfP";b.className="x";
      b.onclick=()=>{try{if(get()===me)localStorage.removeItem("hp-wfarm");else localStorage.setItem("hp-wfarm",me)}catch(e){}draw();try{window.hpWidgetPlan&&hpWidgetPlan()}catch(e){}};
      const e=$("hpErrP");(e||pl).after(b)}
    draw()}
  function draw(){const b=$("hpWfP");if(!b)return;const on=get()===me;
    b.style.cssText='display:flex;align-items:center;gap:8px;width:100%;margin:10px 0 0;border:1px solid '+(on?'#1f7a4d':'#c9d3dd')+';background:'+(on?'#e6f4ec':'#fff')+';border-radius:12px;padding:9px 12px;font:400 20px "Jameel Noori",serif;color:'+(on?'#1f7a4d':'#17324d')+';direction:rtl';
    b.innerHTML='<span style="font-size:18px">📱</span><span>'+(on?'✓ ویجٹ میں یہی فارم':'ویجٹ میں یہ فارم دکھائیں')+'</span>'}
  const ps=$("pdfSheet");if(ps)new MutationObserver(()=>{if(!ps.hidden)setTimeout(btn,0)}).observe(ps,{attributes:true,attributeFilter:["hidden"]});
}catch(e){setTimeout(()=>{throw e})}})();
