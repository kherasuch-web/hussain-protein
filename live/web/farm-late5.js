/* farm-late5.js - moved out of farm.html (code clean-up, part 2). Loaded at the same place as before. */
try{
(function(){
const $=i=>document.getElementById(i),K=()=>"hp-cc-"+flockId;
const load=()=>{try{return JSON.parse(localStorage.getItem(K())||"{}")}catch(e){return {}}},keep=o=>{try{localStorage.setItem(K(),JSON.stringify(o))}catch(e){}};
const B=l=>l.reduce((a,x)=>a+(x.bags||0),0),P=l=>l.reduce((a,x)=>a+(x.price||0),0);
function types(){return [...new Set(feeds.filter(x=>x.kind==="in").map(fdTy))].sort((a,b)=>!a?1:!b?-1:a.localeCompare(b))}
function draw(){const T=types(),v=load(),bq=wExtra.feedLeftDone;
  $("ccBody").innerHTML=`<div class="tablewrap"><table class="fdt"><thead><tr><th>Type</th><th class="amt">In</th><th class="amt">Out</th><th class="amt">Left (bags)</th></tr></thead><tbody>${T.map(t=>{const i=B(feeds.filter(x=>x.kind==="in"&&fdTy(x)===t)),o=B(feeds.filter(x=>x.kind==="out"&&fdTy(x)===t));return `<tr><td class="w"><div>${esc(t||"...")}</div></td><td class="num amt">${F(r2(i))}</td><td class="num amt">${F(r2(o))}</td><td class="amt"><input class="txt ccl" inputmode="decimal" data-t="${esc(t)}" value="${bq?0:(v[t]!=null?v[t]:"")}" placeholder="0"></td></tr>`}).join("")||'<tr><td colspan="4" class="empty">No In Feed entries yet.</td></tr>'}
  <tr class="tot"><td>Total</td><td></td><td></td><td class="num amt" id="ccTot">0</td></tr></tbody></table></div><div id="ccChk"></div><div class="tablewrap"><table class="fdt mntab" id="ccRes"></table></div><div class="legend" id="ccNote"></div><button type="button" class="save" id="ccGo" style="width:100%;margin-top:10px;font-family:'Jameel Noori','Segoe UI',serif;font-size:18px">Main میں دکھائیں</button>`;$("ccGo").onclick=apply;
  $("ccBody").querySelectorAll("input.ccl").forEach(i=>i.addEventListener("input",calc));calc()}
function calc(){const ins=[...document.querySelectorAll("#ccBody input.ccl")],o={},lots=fdLots(feeds.filter(x=>x.kind==="out"));let tot=0,cost=0;const rows=[];
  ins.forEach(i=>{const t=i.dataset.t,n=fNum(i.value);o[t]=i.value;tot+=n;const r=fdTake(lots,t,n),fi=feeds.filter(x=>x.kind==="in"&&fdTy(x)===t),fo=feeds.filter(x=>x.kind==="out"&&fdTy(x)===t);
    const eat=r2(B(fi)-B(fo)-n),c=Math.round(P(fi)-P(fo)-r.v);cost+=c;rows.push([esc(t||"...")+" · "+F(eat)+" bags eaten",F(c)])});
  if(!wExtra.feedLeftDone)keep(o);tot=r2(tot);$("ccTot").textContent=F(tot);
  const h=compute(days),L=h[h.length-1],st=L?r2(L.fRem):0,d=r2(tot-st);
  $("ccChk").innerHTML=Math.abs(d)<0.01?`<div class="ur ok">✓ بقایا ${F(tot)} بوری = روز کی رپورٹ کا Feed In Store ${F(st)}</div>`:`<div class="ur bad">روز کی رپورٹ میں Feed In Store ${F(st)} بوری ہے، آپ نے ${F(tot)} لکھی ہیں۔ ${F(Math.abs(d))} بوری کا فرق ہے۔</div>`;
  const M=window.__mn||{},R=(l,v,c="")=>`<tr class="${c}"><td>${l}</td><td class="num amt">${v}</td></tr>`,g=Math.round((M.grand||0)-(M.feedC||0)+cost),pl=Math.round((M.sRs||0)-g);
  $("ccRes").innerHTML="<tbody>"+rows.map(r=>R(r[0],r[1])).join("")+R("Feed Cost (exact)",F(cost),"tot")+R(M.fdW?"Main now (written total)":"Main now (In − Out)",F(M.feedC||0),"mut")+R("Grand Total Expenses",F(g))+R("Cost per Bird",M.fb>0?F(r2(g/M.fb)):"...")+(showPL?R(pl>=0?"Profit":"Loss",F(Math.abs(pl)),"tot"):R("Profit / Loss","...","tot"))+"</tbody>";
  $("ccNote").textContent=showPL?"":'Profit / Loss shows when "Calculate Profit" is on.'}
function apply(){const o={};document.querySelectorAll("#ccBody input.ccl").forEach(i=>{o[i.dataset.t]=i.value});try{localStorage.setItem(ccKey(),JSON.stringify(o))}catch(e){}$("ccSheet").hidden=true;renderMain()}
function lab(){const b=$("ccBtn");if(!b)return;const on=!!ccGet()&&!wExtra.feedLeftDone;b.textContent=on?"Clear Cost":"Check Cost";b.classList.toggle("ccon",on);b.hidden=!!wExtra.feedLeftDone}
const _rmn=renderMain;renderMain=function(){const x=_rmn.apply(this,arguments);try{lab()}catch(e){}return x};
$("ccBtn").addEventListener("click",e=>{e.stopPropagation();if(!flock)return;if(ccGet()){try{localStorage.removeItem(ccKey())}catch(x){}renderMain();return}draw();$("ccSheet").hidden=false});
(()=>{const v=$("vMain");if(!v)return;const t=document.createElement("button");t.type="button";t.id="fcTop";t.hidden=true;t.className="en";t.title="Flock Comparison";t.innerHTML="📊<small>Compare</small>";v.prepend(t);t.addEventListener("click",()=>$("fcBtn").click());const sync=()=>{t.hidden=$("fcBtn").hidden||document.body.classList.contains("oldview");if(!t.hidden&&t.offsetWidth)v.style.setProperty("--fcw",(t.offsetWidth+14)+"px")};new MutationObserver(sync).observe($("fcBtn"),{attributes:true,attributeFilter:["hidden"]});new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:["class"]});addEventListener("resize",sync);sync()})();
$("fcX").addEventListener("click",()=>{$("fcSheet").hidden=true});
$("fcSheet").addEventListener("click",e=>{if(e.target.id==="fcSheet")$("fcSheet").hidden=true});
$("fcBtn").addEventListener("click",async()=>{const b=$("fcBtn"),bd=$("fcBody");if(b.disabled)return;b.disabled=true;$("fcSheet").hidden=false;bd.innerHTML='<div id="fcWait">Flock …</div>';
  try{const res=await flockCmpData((i,n)=>{const w=$("fcWait");if(w)w.textContent="Flock "+i+" of "+n+"…"});const cw=Math.max(320,Math.min(860,bd.clientWidth)),N=flockCmpDay(res);let md=window.__fcMode||"full";if(!N)md="full";
    const show=()=>{const H=flockCmpHtml(res,cw,md);bd.innerHTML=(N?`<div class="fcseg" role="tablist"><button type="button" data-m="full" aria-selected="${md==="full"}">پورا فلاک</button><button type="button" data-m="day" aria-selected="${md==="day"}">دن ${N} تک</button></div>`:"")+'<div class="tablewrap">'+H.tables+"</div>"+H.charts;
      bd.querySelectorAll(".fcseg button").forEach(x=>x.addEventListener("click",()=>{md=window.__fcMode=x.dataset.m;show()}))};show()}
  catch(e){bd.innerHTML='<div id="fcWait">Could not make the comparison. Please try again.</div>'}finally{b.disabled=false}});
$("ccX").addEventListener("click",()=>{$("ccSheet").hidden=true});
$("ccSheet").addEventListener("click",e=>{if(e.target.id==="ccSheet")$("ccSheet").hidden=true});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("ccSheet").hidden=true});
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
(function(){
const pop=document.getElementById("msgPop");if(!pop)return;const card=pop.firstElementChild;

let x=0,y=0,sx=0,sy=0,on=false;const set=()=>{card.style.transform=`translate(${x}px,${y}px)`};
const start=e=>{if(e.target.closest("button"))return;const pr=e.target.closest("pre");if(pr&&pr.scrollHeight>pr.clientHeight+2)return;on=true;sx=e.clientX-x;sy=e.clientY-y;try{e.target.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()};
const move=e=>{if(!on)return;const r=card.getBoundingClientRect(),W=innerWidth,H=innerHeight;let nx=e.clientX-sx,ny=e.clientY-sy;
  const bx=r.left-x,by=r.top-y;nx=Math.min(Math.max(nx,-bx-r.width+80),W-bx-80);ny=Math.min(Math.max(ny,-by),H-by-60);x=nx;y=ny;set()};
const end=()=>{on=false};
card.addEventListener("pointerdown",start);card.addEventListener("pointermove",move);card.addEventListener("pointerup",end);card.addEventListener("pointercancel",end);
// new copy -> card starts in the middle again
new MutationObserver(()=>{if(!pop.hidden){x=0;y=0;set()}}).observe(pop,{attributes:true,attributeFilter:["hidden"]});
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
/* v1.26.14 flock close (her rules 2026-11-18):
   - End Date saved = flock closed: view only, only RATES and the leftover (بقایا) can change.
   - New flock started = old flock fully closed (old view, already view only).
   - Leftover medicine written in the close box -> Out Medicine "بقایا" rows; rate by Medicine Name from the last purchase.
   - Medicine used = In - Out - leftover, or written by hand (wExtra.medUsed).
   - Clearing End Date removes the بقایا rows and opens the flock again.
   - Keep feed on farm: new flock gets those bags in In Feed; leftover medicine goes to the new flock Previous Store Medicine (Manual Off). */
(function(){
const $=i=>document.getElementById(i);
const nk=v=>String(v||"").toLowerCase().replace(/\s+/g,"");
const qn=v=>{const m=String(v||"").replace(/,/g,"").match(/\d+(\.\d+)?/);return m?parseFloat(m[0]):0};
const isClosed=()=>HPMODE!=="sup"&&!oldView&&!!flockId&&flockId===liveFlock&&!!(wExtra&&wExtra.finalEnd);
window.hpClosed=isClosed;
/* ---------- lock ---------- */
let mt=0;function lkMsg(m){let e=$("lkMsg");if(!e){e=document.createElement("div");e.id="lkMsg";document.body.appendChild(e)}e.textContent=m||"فلاک بند ہے (End Date لگی ہے)۔ اب صرف ریٹ اور بقایا بدل سکتے ہیں۔";e.hidden=false;clearTimeout(mt);mt=setTimeout(()=>e.hidden=true,3500)}
const RK=new Set(["rate","price","priceManual","updatedAt","savedAt","feedrate","feed","feedManual","rateAuto"]);
function allowed(p,d,del){if(!isClosed())return true;const a=String(p).split("/"),E=wExtra.finalEnd;
  /* v1.26.73: after End Date the whole flock stays editable till Lock flock; only dates after End Date are refused (except General Sale, Spendings, Supervisor Advance) */
  if(a[0]==="spendings"||a[0]==="supervisor"||a[0]==="gensale"||a[0]==="salary")return true; /* v1.26.92 (her 2026-12-15): salary is paid after flock end -> salary dates after End Date allowed till Lock */
  if(d&&d.nextFl)return true; /* v1.26.89 next-flock entries are written after End Date */
  if(a[0]==="flocks"){if(a[1]!==flockId||a.length<4||a[2]!=="days"||del)return true;const di=dayISO(+a[3]);if(di>E){lkMsg("End Date ("+dmy(E)+") کے بعد کا دن نہیں لکھ سکتے۔");return false}return true}
  if(!FLOCKED.has(a[0])||a.length!==2)return true;
  const ex0=(RAW[a[0]]||[]).find(x=>x.id===a[1]);if(ex0&&ex0.flock&&ex0.flock!==flockId)return true;if(!ex0&&d&&d.flock&&d.flock!==flockId)return true;
  if(del||!d||d.baq||!d.date||d.date<=E)return true;
  if(a[0]==="medout"||(a[0]==="feedlog"&&d.kind==="out"))return true; /* v1.26.86 (her 2026-12-12): medicine + feed go out after End Date, written in the ended flock till Lock */
  if(ex0&&ex0.date===d.date)return true;
  lkMsg("End Date ("+dmy(E)+") کے بعد کی تاریخ نہیں لکھ سکتے۔");return false;
  if(a[0]==="spendings"||a[0]==="supervisor")return true;
  if(nHouses>1&&FARMWIDE.has(a[0]))return true; /* v1.26.70: farm-level sections stay open till all houses end */ /* v1.26.66: General Spendings + Supervisor Advance stay open after End Date (Lock flock still blocks) */
  if(a[0]==="flocks"){if(a[1]!==flockId)return true;if(a.length===2)return false;return a[2]==="weeks"&&a[3]==="extra"}
  if(!FLOCKED.has(a[0])||a.length!==2)return true;
  const ex=(RAW[a[0]]||[]).find(x=>x.id===a[1]);
  if(ex&&ex.flock&&ex.flock!==flockId)return true;
  if(!ex){if(del)return true;if(d&&d.flock&&d.flock!==flockId)return true;return !!(d&&d.baq)||a[0]==="salerate"||a[0]==="kandarate"}
  if(ex.baq)return true;if(del)return false;
  const ks=new Set([...Object.keys(ex),...Object.keys(d||{})]);ks.delete("id");
  for(const k of ks){if(RK.has(k))continue;if(JSON.stringify(ex[k]??null)!==JSON.stringify((d||{})[k]??null))return false}
  return true}
const lockReady=setInterval(()=>{if(!db)return;clearInterval(lockReady);const _doc=db.doc.bind(db);
  db.doc=p=>{const r=_doc(p);if(r&&r.set){const st=r.set.bind(r);r.set=d=>allowed(p,d,false)?st(d):Promise.reject({code:"locked"})}
    if(r&&r.delete){const dl=r.delete.bind(r);r.delete=()=>allowed(p,null,true)?dl():Promise.reject({code:"locked"})}return r}},100);
function lkBar(){let b=$("lkBar");if(!b){b=document.createElement("div");b.id="lkBar";b.hidden=true;const hd=document.querySelector("header");if(hd)hd.after(b);else document.body.prepend(b)}
  const on=isClosed();b.hidden=!on;if(!(wExtra&&wExtra.fullLock))document.body.classList.remove("lkview");
  if(on&&!(wExtra&&wExtra.fullLock)){const t=`End Date ${dmy(wExtra.finalEnd)} · Lock کرنے پر فلاک بند ہوگا`;if(b.textContent!==t)b.innerHTML=`<span>${t}</span>`}lkPlace()}
/* v1.26.86 (her 2026-12-12): phone Main - the End Date / Lock note sits in the flock button row, like the feed warning */
function lkPlace(){const b=$("lkBar"),row=$("flRow"),v=$("vMain");if(!b||!row||!v)return;const on=matchMedia("(max-width:999px)").matches&&HPMODE!=="sup"&&!b.hidden;
  if(on){if(b.parentElement!==row)row.appendChild(b);b.classList.add("inrow");row.classList.add("lkin")}
  else{row.classList.remove("lkin");b.classList.remove("inrow");if(b.parentElement===row){const hd=document.querySelector("header");if(hd)hd.after(b);else document.body.prepend(b)}}}
(()=>{const go=()=>{const v=$("vMain");if(!v)return setTimeout(go,500);const mo=new MutationObserver(()=>{try{lkPlace()}catch(e){}});document.querySelectorAll("[id^=v]").forEach(e=>{if(/^v[A-Z]/.test(e.id))mo.observe(e,{attributes:true,attributeFilter:["style","hidden"]})});mo.observe($("lkBar")||v,{attributes:true,attributeFilter:["hidden"]});lkPlace();addEventListener("resize",()=>{try{lkPlace()}catch(e){}})};go()})();
/* ---------- leftover medicine (close box) ---------- */
let lmRows=null,lmPick=null,lmManual=false;
const baqMo=()=>medouts.filter(x=>x.baq);
function buys(){return medbuys.filter(x=>x.dealer!==MB_STORE.id&&x.name)}
const dName=id=>id===MB_WFN.id?"Waiting For Note":((dealers.find(d=>d.id===id)||{}).name||"...");
function lastBuy(name,dealer){const L=buys().filter(x=>nk(x.name)===nk(name)&&(!dealer||x.dealer===dealer)).sort(byDate);return L[L.length-1]||null}
function sugs(){const by={};buys().forEach(x=>{const k=nk(x.name);(by[k]=by[k]||[]).push(x)});const out=[];
  Object.values(by).forEach(L=>{const ds=[...new Set(L.map(x=>x.dealer))];if(ds.length<2)out.push(L[0].name);else ds.forEach(d=>{const b=lastBuy(L[0].name,d);out.push(L[0].name+" · "+dName(d)+(b&&b.rate?" · "+F(b.rate):""))})});
  medbuys.filter(x=>x.dealer===MB_STORE.id&&x.name&&!by[nk(x.name)]).forEach(x=>out.push(x.name));
  return [...new Set(out)].sort()}
function rowsInit(){if(lmRows&&(lmRows.length||baqMo().length||!(window.rmSupRows&&rmSupRows().length)))return;if(!baqMo().length&&window.rmSupRows){const S=rmSupRows();if(S.length){lmRows=S;lmManual=wExtra.medUsed!=null&&wExtra.medUsed!=="";return}}lmRows=baqMo().sort(byDate).map(x=>({rk:x.rk||null,sup:!!x.sup,name:x.name,trad:x.trad||"",qty:x.qty||"",rate:x.rate||0,price:x.price||0,src:x.src||null,rateAuto:x.rateAuto!==false,dealer:x.dealer||""}));lmManual=wExtra.medUsed!=null&&wExtra.medUsed!==""}
function medIn(){const mdW=flock&&flock.raw&&flock.raw.medTotal||0;return Math.round(mdW||storeTot()+medbuys.filter(mbCounted).reduce((a,x)=>a+(x.price||0),0))}
function usedAuto(left){const out=r2(medouts.filter(x=>!x.baq&&!x.mat).reduce((a,x)=>a+(x.price||0),0));return {inn:medIn(),out,left,used:Math.round(medIn()-out-left)}}
let lmEd=null;
function lmG(){try{const G=window.rmGroups?rmGroups():[];return G.concat(pmG(G))}catch(e){return []}}
/* v1.26.90 (her 2026-12-15): medicine of the PREVIOUS flock (opened bottle / packet not counted) - farm can write بقایا for it too */
function pmG(G,fid){try{fid=fid||flockId;const L=allFlocks.filter(f=>(+f.house||1)===1),i=L.findIndex(f=>f.id===fid);if(i<1)return [];const pid=L[i-1].id;
  const fw=x=>x.flock||legacyFlock||h1Flock||liveFlock,have=new Set((G||[]).map(g=>nk(g.name))),by={};
  const nmD=new Set((RAW.dealers||[]).filter(d=>d.nomed).map(d=>d.id));
  (RAW.medbuy||[]).filter(x=>fw(x)===pid&&x.name&&String(x.name).trim()&&!x.mat&&!nmD.has(x.dealer)&&x.dealer!==MB_WFN.id).slice().sort(byDate).forEach(x=>{const u=bqU(x.qty).toLowerCase(),k=nk(x.name)+"|"+u;(by[k]=by[k]||[]).push(x)});
  return Object.entries(by).filter(([k,L])=>!have.has(nk(L[0].name))).map(([k,L])=>{const last=L[L.length-1],d=(RAW.dealers||[]).find(y=>y.id===last.dealer);
    return {k:"p:"+k,prev:true,name:String(last.name).trim(),trad:(L.find(x=>x.trad)||{}).trad||"",ut:bqU(last.qty),last:last.id,dealer:last.dealer,src:last.dealer==="prevstore"?"Previous Store":(d&&d.name)||"...",qd:String(last.qty||"..."),rate:last.rate||0}}).sort((a,b)=>a.name.localeCompare(b.name))}catch(e){return []}}
window.pmG=pmG;
function lmRate(g){const b=medbuys.find(x=>x.id===g.last)||(RAW.medbuy||[]).find(x=>x.id===g.last)||{};return b.rate||0}
function lmList(){const G0=lmG();if(!G0.length)return "";let tot=0;const G=G0.filter(g=>!g.prev),PG=G0.filter(g=>g.prev);
  const row=g=>{const r=lmRate(g),w=lmRows.find(x=>x.rk===g.k);let cell;
    if(lmEd===g.k)cell=`<span class="lqed"><input class="txt" id="lqIn" inputmode="decimal" value="${w?esc(w.qty):""}" placeholder="${esc(g.ut||"")}"><button type="button" class="lqok" data-lqok="${g.k}">✓</button></span>`;
    else if(w){tot+=w.price||0;cell=`<button type="button" class="lqv" data-lq="${g.k}">${esc(w.qty)}</button>${w.sup?'<small class="lqsup">سپروائزر</small>':""}`}
    else cell=`<button type="button" class="lqb" data-lq="${g.k}">بقایا لکھیں</button>`;
    return `<tr><td>${esc(g.name)}<span class="lqs">${esc(g.src)} · ${esc(g.qd)} · Rate ${r?F(r):"..."}</span></td><td class="amt">${cell}</td><td class="num amt">${w&&w.price?F(w.price):"..."}</td></tr>`};const rows=G.map(row).join(""),prows=PG.map(row).join("");
  return `<div class="tablewrap"><table class="fdt" id="lqTab"><thead><tr><th>Medicine</th><th class="amt ur">بقایا</th><th class="amt">Value</th></tr></thead><tbody>${rows}${prows?`<tr class="lqph" data-lqtog="1"><td colspan="3"><span>${window.lqPOpen?"▼":"▶"}</span> <span class="ur">پچھلے فلاک کی میڈیسن</span> <b>${PG.length}</b></td></tr>${window.lqPOpen?prows:""}`:""}<tr class="tot"><td colspan="2">Total Remaining Value (Rs)</td><td class="num amt">${F(Math.round(tot))}</td></tr></tbody></table></div>`}
function lmSet(k,v){const g=lmG().find(x=>x.k===k);const i=lmRows.findIndex(x=>x.rk===k);v=String(v||"").trim();
  if(!g){lmEd=null;lmBox();return}
  if(!v||!(parseFloat(v.replace(/,/g,""))>0)){if(i>=0)lmRows.splice(i,1);lmEd=null;lmBox();return}
  let n=parseFloat(v.replace(/,/g,"").match(/\d+(\.\d+)?/)[0]),u=bqU(v);const gu=g.ut||"";
  if(u&&gu){const c=bqC(n,u,gu);if(c==null){toast("fcToast","یونٹ نہیں ملا: "+gu+" میں لکھیں",true);return}n=c}
  n=Math.round(n*1000)/1000;const r=lmRate(g),row={rk:k,sup:false,name:g.name,trad:g.trad||"",qty:F(n)+(gu?" "+gu:""),rate:r,price:r?Math.round(r*n):0,src:g.last,dealer:g.dealer,rateAuto:true};
  if(i>=0)lmRows[i]=row;else lmRows.push(row);lmEd=null;lmBox()}
function lmListBind(P){{const t=P.querySelector("[data-lqtog]");if(t)t.onclick=()=>{window.lqPOpen=!window.lqPOpen;lmEd=null;lmBox()}}P.querySelectorAll("[data-lq]").forEach(b=>b.onclick=()=>{lmEd=b.dataset.lq;lmBox();const i=$("lqIn");if(i){i.focus();i.select()}});
  const ok=P.querySelector("[data-lqok]");if(ok){const i=$("lqIn");ok.onclick=()=>lmSet(ok.dataset.lqok,i.value);i.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();lmSet(ok.dataset.lqok,i.value)}else if(e.key==="Escape"){lmEd=null;lmBox()}})}}
window.lmBox=function(){const P=$("lmPart");if(!P)return;rowsInit();
  const left=Math.round(lmRows.reduce((a,x)=>a+(x.price||0),0)),U=usedAuto(left);
  const sN=window.rmSupRows?rmSupRows().length:0;P.innerHTML=`<h3>بچی ہوئی میڈیسن</h3>${sN?`<button type="button" class="lmadd" id="lmSupB">⬇ سپروائزر کی بقایا لسٹ ڈالیں (${sN})</button>`:""}${lmList()}<div class="legend ur">جو میڈیسن بچ گئی ہو وہ لکھیں (کچھ نہ بچا ہو تو خالی چھوڑ دیں)۔ یہ Out Medicine میں "بقایا" بن کر جائے گی اور اگلے فلاک میں Previous Store Medicine میں آ جائے گی۔ ریٹ Medicine Name کی آخری خرید سے۔</div>
  <div class="lmf"><label class="en">Medicine Name<span class="sugw"><input id="lmName" class="txt" maxlength="100" autocomplete="off" placeholder="Name written on the medicine" data-sk="lmName"><span class="sug" role="listbox" hidden></span></span></label><label class="en">Traditional Name <span class="lmauto">✓ auto</span><input id="lmTrad" class="txt" maxlength="100"></label></div>
  <div class="lmf3"><label class="en">Quantity<input id="lmQty" class="txt" maxlength="40" placeholder="e.g. 2 Kg"></label><label class="en">Rate <span class="lmauto">✓ auto</span><input id="lmRate" class="txt" inputmode="decimal"></label><label class="en">Total <span class="lmauto">✓ auto</span><input id="lmTot" class="txt" inputmode="decimal"></label></div>
  <div class="lmsrc" id="lmSrc"></div><button type="button" class="lmadd" id="lmAdd">+ یہ میڈیسن لسٹ میں ڈالیں</button>
  <div class="tablewrap"><table class="fdt"><thead><tr><th>Medicine Name</th><th>Traditional Name</th><th>Quantity</th><th class="amt">Rate</th><th class="amt">Total</th><th></th></tr></thead><tbody>
  ${lmRows.map((x,i)=>x.rk?"":`<tr><td>${esc(x.name)}</td><td>${x.trad?esc(x.trad):"..."}</td><td>${x.qty?esc(x.qty):"..."}</td><td class="num amt">${x.rate?F(x.rate):"..."}</td><td class="num amt">${x.price?F(x.price):"..."}</td><td><button type="button" class="lmx" data-lmx="${i}">✕</button></td></tr>`).join("")||'<tr><td colspan="6" class="empty">کوئی میڈیسن نہیں لکھی۔</td></tr>'}
  ${lmRows.length?`<tr class="tot"><td colspan="4">Total · ${lmRows.length} items</td><td class="num amt">${F(left)}</td><td></td></tr>`:""}</tbody></table></div>
  <div class="tablewrap" style="margin-top:10px"><table class="fdt lmu"><thead><tr><th>Medicine cost</th><th class="amt">Rs</th></tr></thead><tbody>
  <tr><td>In (all dealers + store)</td><td class="num amt">${F(U.inn)}</td></tr><tr><td>Out Medicine</td><td class="num amt neg">− ${F(U.out)}</td></tr><tr><td>Left (بقایا)</td><td class="num amt neg">− ${F(U.left)}</td></tr>
  <tr class="${lmManual?"mut":"tot"}"><td>Used (auto)</td><td class="num amt">${F(U.used)}</td></tr>${lmManual?`<tr class="tot"><td>Used <span class="lmtag">خود لکھی</span></td><td class="num amt">${F(wExtra.medUsed)}</td></tr>`:""}</tbody></table></div>
  <label class="ur lmman">Used خود لکھیں (Rs) · خالی چھوڑیں تو خود حساب<input id="lmUsed" class="txt" inputmode="decimal" value="${wExtra.medUsed!=null&&wExtra.medUsed!==""?F(wExtra.medUsed):""}" placeholder="${F(U.used)}"></label>`;
  sugData.lmName=sugs();const ni=$("lmName");attachSug(ni,ni.nextElementSibling,"lmName");
  ni.nextElementSibling.addEventListener("click",()=>setTimeout(pick,0));ni.addEventListener("change",pick);
  $("lmQty").addEventListener("input",tot);$("lmRate").addEventListener("input",()=>{lmPick&&(lmPick.manual=true);tot()});$("lmTot").addEventListener("input",()=>{lmPick&&(lmPick.manualTot=true)});
  $("lmAdd").onclick=add;lmListBind(P);{const sb=$("lmSupB");if(sb)sb.onclick=()=>{lmRows=rmSupRows();lmBox()}}P.querySelectorAll("[data-lmx]").forEach(b=>b.onclick=()=>{lmRows.splice(+b.dataset.lmx,1);lmBox()})};
function pick(){const v=$("lmName").value.trim();if(!v)return;const a=v.split(" · ");let name=a[0],dl=null;
  if(a.length>1){const d=[MB_WFN,...dealers].find(x=>x.name===a[1]||(x.id===MB_WFN.id&&a[1]==="Waiting For Note"));dl=d?d.id:null}
  $("lmName").value=name;const b=lastBuy(name,dl);lmPick={src:b?b.id:null,dealer:b?b.dealer:"",manual:false,manualTot:false};
  if(b){$("lmTrad").value=b.trad||"";$("lmRate").value=b.rate?F(b.rate):"";$("lmSrc").textContent="Rate = last purchase · "+dmy(b.date)+" · "+dName(b.dealer)+" · "+(b.qty||"")+(b.rate?" · Rs "+F(b.rate):" · rate not written yet")}
  else{const st=medbuys.filter(x=>x.dealer===MB_STORE.id&&nk(x.name)===nk(name)).pop();if(st&&!$("lmTrad").value)$("lmTrad").value=st.trad||"";$("lmRate").value="";$("lmSrc").innerHTML='<span style="font-family:\'Jameel Noori\',serif;color:#b3412e;font-size:16px">'+(st?"یہ میڈیسن اس فلاک میں کسی ڈیلر سے نہیں آئی، صرف Previous Store میں تھی۔ ":"")+'ریٹ خود لکھیں۔</span>'}tot()}
function tot(){const r=xNum($("lmRate").value),q=qn($("lmQty").value);if(!(lmPick&&lmPick.manualTot))$("lmTot").value=r&&q?F(Math.round(r*q)):""}
function add(){const name=$("lmName").value.trim();if(!name){$("lmName").focus();return}
  if(!lmPick){const b=lastBuy(name);lmPick={src:b?b.id:null,dealer:b?b.dealer:"",manual:!!$("lmRate").value.trim(),manualTot:!!$("lmTot").value.trim()};if(b&&!$("lmRate").value.trim()&&b.rate){$("lmRate").value=F(b.rate);tot()}if(b&&!$("lmTrad").value.trim())$("lmTrad").value=b.trad||""}
  const rate=xNum($("lmRate").value),price=xNum($("lmTot").value)||Math.round(rate*qn($("lmQty").value));
  lmRows.push({name,trad:$("lmTrad").value.trim(),qty:$("lmQty").value.trim(),rate,price,src:lmPick&&lmPick.src||null,dealer:lmPick&&lmPick.dealer||"",rateAuto:!(lmPick&&(lmPick.manual||lmPick.manualTot))});lmPick=null;lmBox();setTimeout(()=>$("lmName")&&$("lmName").focus(),0)}
window.lmExtra=function(){const v=$("lmUsed")?$("lmUsed").value.trim():"";return {medLeftDone:true,medUsed:v?xNum(v):null}};
window.lmSave=async function(end){rowsInit();if($("lmName")&&$("lmName").value.trim())add();let ok=true;const now=new Date().toISOString();
  for(const x of baqMo()){try{await db.doc("medout/"+x.id).delete()}catch(e){ok=false}}
  for(const x of lmRows){const id="mobq"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    ok=await write(db.doc("medout/"+id),{date:end,name:x.name,trad:x.trad,qty:x.qty,to:"بقایا",rate:x.rate||0,price:x.price||0,baq:true,rk:x.rk||null,sup:!!x.sup,src:x.src,dealer:x.dealer,rateAuto:x.rateAuto,shed:"s1",flock:flockId,createdAt:now,updatedAt:now})&&ok}
  lmRows=null;return ok};
window.lmSumTxt=function(){const L=baqMo(),v=Math.round(L.reduce((a,x)=>a+(x.price||0),0));return " · بچی میڈیسن: "+(L.length?F(L.length)+" (Rs "+F(v)+")":"کچھ نہیں")+(wExtra.medUsed?" · Used خود لکھی Rs "+F(wExtra.medUsed):"")};
/* rates change later -> leftover rates follow (feed: newest lot rate; medicine: last purchase rate unless written by hand) */
let auT=0,auBusy=false;function autoRates(){clearTimeout(auT);auT=setTimeout(async()=>{if(auBusy||!isClosed()||!canWrite||HPMODE!=="farm"||!db)return;auBusy=true;try{
  const lots=fdLots(feeds.filter(x=>x.kind==="out"&&!x.baq));const now=new Date().toISOString();
  for(const x of feeds.filter(x=>x.baq).sort((a,b)=>(a.seq||0)-(b.seq||0))){const r=fdTake(lots,fdTy(x),x.bags||0),rate=r.b?Math.round(r.v/r.b):0,price=Math.round(r.v);
    if(rate&&(rate!==x.rate||price!==x.price)){const {id,...d}=x;await write(db.doc("feedlog/"+id),{...d,rate,price,updatedAt:now})}}
  for(const x of baqMo()){if(x.rateAuto===false||!x.src)continue;const b=medbuys.find(y=>y.id===x.src);if(!b||!b.rate)continue;const price=Math.round(b.rate*qn(x.qty));
    if(b.rate!==x.rate||price!==x.price){const {id,...d}=x;await write(db.doc("medout/"+id),{...d,rate:b.rate,price,updatedAt:now})}}
  }catch(e){console.log("auErr",e.message)}auBusy=false},1500)}
/* End Date cleared -> remove بقایا rows, flock opens again */
const _se=saveExtra;saveExtra=async function(patch,tid){const had=!!wExtra.finalEnd;
  if(patch&&"finalEnd" in patch&&!patch.finalEnd&&had){const bf=feeds.filter(x=>x.baq),bm=baqMo();
    const bak=(bf.length||bm.length||wExtra.feedLeftDone||wExtra.medLeftDone)?{f:bf.map(x=>({...x})),m:bm.map(x=>({...x})),x:{feedLeftDone:!!wExtra.feedLeftDone,feedLeftTo:wExtra.feedLeftTo||"",feedLeftLoc:wExtra.feedLeftLoc||"",feedLeftKeep:wExtra.feedLeftKeep!==false,medLeftDone:!!wExtra.medLeftDone,medUsed:wExtra.medUsed??null}}:null;
    for(const x of bf){try{await db.doc("feedlog/"+x.id).delete()}catch(e){}}
    for(const x of bm){try{await db.doc("medout/"+x.id).delete()}catch(e){}}patch={...patch,feedLeftDone:false,medLeftDone:false,...(bak?{baqBak:bak}:{})};lmRows=null}
  const bk=patch&&patch.finalEnd&&!had&&wExtra.baqBak;
  const r=await _se.call(this,patch,tid);
  if(r&&bk){const E=patch.finalEnd;let ok=true;
    for(const x of bk.f||[]){const {id,...d}=x;try{await db.doc("feedlog/"+id).set({...d,date:E,flock:flockId})}catch(e){ok=false}}
    for(const x of bk.m||[]){const {id,...d}=x;try{await db.doc("medout/"+id).set({...d,date:E,flock:flockId})}catch(e){ok=false}}
    if(ok){lmRows=null;await _se.call(this,{...patch,...(bk.x||{}),finalEnd:E,baqBak:null})}}
  return r};
/* v1.26.86 (her 2026-12-12): medicine / feed that goes out AFTER the بقایا was written comes off that بقایا by itself.
   The first written amount stays in q0 / b0 (and its value in p0); delete the out entry and the بقایا goes back. More out than بقایا = red row. */
const bqU=v=>String(v||"").replace(/,/g,"").replace(/-?\d+(\.\d+)?/,"").trim();
const bqC=(n,from,to)=>{const f=from.toLowerCase(),t=to.toLowerCase();if(f===t)return n;if((f==="g"||f==="gm"||f==="gram")&&t==="kg")return n/1000;if(f==="kg"&&(t==="g"||t==="gm"||t==="gram"))return n*1000;if(f==="ml"&&(t==="ltr"||t==="l"||t==="liter"||t==="litre"))return n/1000;if((f==="ltr"||f==="l"||f==="liter"||f==="litre")&&t==="ml")return n*1000;if(!f||!t)return n;return null};
const bqT=x=>Date.parse(x.createdAt||0)||0;
const bqR=n=>Math.round(n*1000)/1000;
function bqPlan(){const W=[];
  /* medicine */
  const mb=baqMo().filter(x=>x.flock===flockId).sort((a,b)=>bqT(a)-bqT(b));const used={};
  for(const x of mb){const q0=x.q0!=null?x.q0:x.qty,b0=qn(q0),u=bqU(q0),p0=x.p0!=null?x.p0:(x.price||0);if(!b0)continue;
    let sub=0;for(const o of medouts){if(o.baq||o.flock!==flockId||nk(o.name)!==nk(x.name)||bqT(o)<=bqT(x))continue;const c=bqC(qn(o.qty),bqU(o.qty),u);if(c==null)continue;
      const left=c-(used[o.id]||0);if(left<=0)continue;const t=Math.min(left,b0-sub);if(t<=0&&mb.indexOf(x)<mb.length-1)continue;used[o.id]=(used[o.id]||0)+Math.max(0,t);sub+=Math.max(0,t)}
    W.push({col:"medout",x,b0,u,q0,p0,sub})}
  /* any out still not used = more than بقایا -> last line of that name goes red */
  for(const o of medouts){if(o.baq||o.flock!==flockId)continue;const L=W.filter(w=>w.col==="medout"&&nk(w.x.name)===nk(o.name)&&bqT(o)>bqT(w.x));if(!L.length)continue;const w=L[L.length-1];const c=bqC(qn(o.qty),bqU(o.qty),w.u);if(c!=null&&c-(used[o.id]||0)>1e-9)w.over=true}
  /* feed (by type) */
  const fb=feeds.filter(x=>x.baq&&x.flock===flockId).sort((a,b)=>bqT(a)-bqT(b));const fu={};
  for(const x of fb){const b0=x.b0!=null?x.b0:(x.bags||0),p0=x.p0!=null?x.p0:(x.price||0);if(!b0)continue;let sub=0;
    for(const o of feeds){if(o.baq||o.kind!=="out"||o.flock!==flockId||fdTy(o)!==fdTy(x)||bqT(o)<=bqT(x))continue;const left=(o.bags||0)-(fu[o.id]||0);if(left<=0)continue;const t=Math.min(left,b0-sub);if(t<=0)continue;fu[o.id]=(fu[o.id]||0)+t;sub+=t}
    W.push({col:"feedlog",x,b0,p0,sub})}
  for(const o of feeds){if(o.baq||o.kind!=="out"||o.flock!==flockId)continue;const L=W.filter(w=>w.col==="feedlog"&&fdTy(w.x)===fdTy(o)&&bqT(o)>bqT(w.x));if(!L.length)continue;if((o.bags||0)-(fu[o.id]||0)>1e-9)L[L.length-1].over=true}
  return W}
window.bqPlan=bqPlan;
let bqT0=0,bqBusy=false;function bqSync(){clearTimeout(bqT0);bqT0=setTimeout(async()=>{if(bqBusy||!isClosed()||!canWrite||HPMODE!=="farm"||!db)return;bqBusy=true;try{const now=new Date().toISOString();
  for(const w of bqPlan()){const {id,...d}=w.x;const over=!!w.over;
    if(w.col==="medout"){const n=bqR(Math.max(0,w.b0-w.sub));const qty=w.sub?(n+(w.u?" "+w.u:"")):w.q0;const price=w.sub?Math.round(d.rate?d.rate*n:w.p0*n/w.b0):w.p0;
      const nd=w.sub||over?{...d,qty,price,q0:w.q0,p0:w.p0,oSub:bqR(w.sub),oOver:over}:{...d,qty:w.q0,price:w.p0,q0:null,p0:null,oSub:null,oOver:null};
      if(nd.qty!==d.qty||nd.price!==d.price||!!nd.oOver!==!!d.oOver||(nd.q0??null)!==(d.q0??null)||(nd.oSub??null)!==(d.oSub??null))await write(db.doc("medout/"+id),{...nd,updatedAt:now})}
    else{const n=bqR(Math.max(0,w.b0-w.sub));const price=w.sub?Math.round(d.rate?d.rate*n:w.p0*n/w.b0):w.p0;
      const nd=w.sub||over?{...d,bags:n,price,b0:w.b0,p0:w.p0,oSub:bqR(w.sub),oOver:over}:{...d,bags:w.b0,price:w.p0,b0:null,p0:null,oSub:null,oOver:null};
      if(nd.bags!==d.bags||nd.price!==d.price||!!nd.oOver!==!!d.oOver||(nd.b0??null)!==(d.b0??null)||(nd.oSub??null)!==(d.oSub??null))await write(db.doc("feedlog/"+id),{...nd,updatedAt:now})}}
  }catch(e){console.log("bqErr",e.message)}bqBusy=false},1200)}
/* show "پہلے 5 · آؤٹ 2" under the بقایا quantity, red row when more went out */
const bqSub=(cell,first,out,over)=>{if(!cell||cell.querySelector(".bqo"))return;cell.insertAdjacentHTML("beforeend",`<small class="bqo${over?" red":""}">پہلے ${esc(String(first))} · آؤٹ ${F(out)}${over?" (زیادہ)":""}</small>`)};
function bqTag(){document.querySelectorAll("#moTable tr[data-mo]").forEach(r=>{const x=medouts.find(y=>y.id===r.dataset.mo);if(!x||!x.baq||x.q0==null)return;r.classList.toggle("bqover",!!x.oOver);bqSub(r.cells[3],qn(x.q0),x.oSub||0,x.oOver)});
  document.querySelectorAll("#fdTableOut tr[data-fd],#fdTable tr[data-fd]").forEach(r=>{const x=feeds.find(y=>y.id===r.dataset.fd);if(!x||!x.baq||x.b0==null)return;r.classList.toggle("bqover",!!x.oOver);bqSub(r.cells[1],x.b0,x.oSub||0,x.oOver)})}
/* Out Medicine table: tag بقایا rows */
function tagMo(){document.querySelectorAll("#moTable tr[data-mo]").forEach(r=>{const x=medouts.find(y=>y.id===r.dataset.mo);if(x&&x.baq){r.classList.add("hpbaq");const c=r.cells[1];if(c&&!c.querySelector(".bqt2"))c.insertAdjacentHTML("beforeend",'<span class="bqt2">بقایا</span>')}})}
if(typeof renderMedOut==="function"){const _m=renderMedOut;renderMedOut=function(){const x=_m.apply(this,arguments);try{tagMo();bqTag()}catch(e){}autoRates();bqSync();return x}}
const _rf=renderFeed;renderFeed=function(){const x=_rf.apply(this,arguments);autoRates();bqSync();try{bqTag()}catch(e){}lkBar();return x};
const _rd=render;render=function(){const x=_rd.apply(this,arguments);try{lkBar()}catch(e){}return x};
/* ---------- new flock: carry kept feed + leftover medicine ---------- */
let prev=null,cyT=0;
$("confirmNew").addEventListener("click",()=>{if(!flockId||HPMODE!=="farm")return;const keep=wExtra.feedLeftDone&&wExtra.feedLeftKeep!==false;
  const fb=keep?feeds.filter(x=>x.baq&&x.bags):[],mb=medouts.filter(x=>x.baq);
  prev={id:flockId,no:flock&&flock.raw&&flock.raw.no,feed:fb.map(x=>({...x})),med:mb.map(x=>({...x}))};
  const n=r2(fb.reduce((a,x)=>a+(x.bags||0),0));if(n&&!$("sFeed").value)$("sFeed").value=n});
$("sGo").addEventListener("click",()=>{const P=prev;if(!P||(!P.feed.length&&!P.med.length))return;const t0=Date.now();
  const iv=setInterval(async()=>{if(Date.now()-t0>20000){clearInterval(iv);return}if(!liveFlock||liveFlock===P.id)return;clearInterval(iv);prev=null;cyT=Date.now();
    const nf=liveFlock,start=$("sStart").value||todayISO(),now=new Date().toISOString(),from="From previous Flock"+(P.no?" ("+P.no+")":"");let seq=Date.now()%100000;
    for(const x of P.feed){const id="fdcy"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
      try{await db.doc("feedlog/"+id).set({kind:"in",date:start,bags:x.bags,type:x.type||"",name:from,loc:x.loc||"",rate:x.rate||0,price:x.price||0,priceManual:false,carry:true,fromFlock:P.id,seq:++seq,shed:"s1",flock:nf,createdAt:now,updatedAt:now})}catch(e){}}
    if(P.med.length){const did="prevstore";
      try{await db.doc("dealers/prevstore_"+nf).set({kind:"store",total:null,manual:false,shed:"s0",flock:nf,updatedAt:now})}catch(e){}
      for(const x of P.med){const id="mbcy"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
        try{await db.doc("medbuy/"+id).set({dealer:did,date:start,name:x.name||"",trad:x.trad||"",qty:x.qty||"",rate:x.rate||0,price:x.price||0,carry:true,fromFlock:P.id,fromKey:cyK(x),seq:++seq,shed:"s1",flock:nf,createdAt:now})}catch(e){}}}
  },400)});
/* v1.26.90 (her 2026-12-15): the farm phone keeps the new flock's Previous Store Medicine in step with the previous flock's بقایا lines
   (also when the 20-second carry above did not finish, or بقایا is written later). Each line comes once (fromKey); only carried lines are touched. */
const cyK=x=>[nk(x.name),String(x.qty||"").replace(/\s+/g,"").toLowerCase(),+x.rate||0,nk(x.trad)].join("|");
let cyBusy=false,cySig="";
function cyPrev(id){const L=allFlocks.filter(f=>(+f.house||1)===1),i=L.findIndex(f=>f.id===id);return i>0?{lf:L[i],P:L[i-1]}:null}
async function cyAuto(){if(cyBusy||prev||Date.now()-cyT<90000||HPMODE!=="farm"||!canWrite||!db||oldView)return;cyBusy=true;
  try{const live=h1Flock||liveFlock;if(!live||!RAW.medout||!RAW.medbuy||!RAW.feedlog)return;
    const pp=cyPrev(live);if(!pp)return;const {lf,P}=pp;if(String(lf.start||"")<"2026-12-01")return;
    const fw=x=>x.flock||legacyFlock||h1Flock||liveFlock;
    const med=RAW.medout.filter(x=>x.baq&&fw(x)===P.id),car=RAW.medbuy.filter(x=>x.carry&&fw(x)===live&&x.dealer==="prevstore"&&(!x.fromFlock||x.fromFlock===P.id));
    let fd=RAW.feedlog.filter(x=>x.baq&&x.bags&&fw(x)===P.id);const fdDone=RAW.feedlog.some(x=>fw(x)===live&&(x.carry||/^From previous Flock/.test(x.name||"")));
    const sig=live+"|"+med.map(cyK).sort().join(",")+"|"+car.map(x=>x.fromKey||cyK(x)).sort().join(",")+"|"+fd.length+fdDone;
    if(sig!==cySig){cySig=sig;return} /* act only when the same twice in a row (a save on another phone rewrites the lines) */
    const want={};med.forEach(x=>{const k=cyK(x);(want[k]=want[k]||[]).push(x)});const have={};car.forEach(x=>{const k=x.fromKey||cyK(x);(have[k]=have[k]||[]).push(x)});
    const add=[],del=[];Object.keys(want).forEach(k=>{const n=want[k].length-(have[k]||[]).length;for(let i=0;i<n;i++)add.push(want[k][i])});
    Object.keys(have).forEach(k=>{const n=have[k].length-(want[k]||[]).length;for(let i=0;i<n;i++)del.push(have[k][have[k].length-1-i])});
    let doF=fd.length&&!fdDone;if(!add.length&&!del.length&&!doF)return;
    if(doF){const ex=(await db.doc("flocks/"+P.id+"/weeks/extra").get()).data()||{};if(!(ex.feedLeftDone&&ex.feedLeftKeep!==false))doF=false}
    const start=lf.start||todayISO(),now=new Date().toISOString(),pno=P.no||(P.raw&&P.raw.no),from="From previous Flock"+(pno?" ("+pno+")":"");let seq=Date.now()%100000;
    if(doF)for(const x of fd){const id="fdcy"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
      await db.doc("feedlog/"+id).set({kind:"in",date:start,bags:x.bags,type:x.type||"",name:from,loc:x.loc||"",rate:x.rate||0,price:x.price||0,priceManual:false,carry:true,fromFlock:P.id,seq:++seq,shed:"s1",flock:live,createdAt:now,updatedAt:now})}
    if(add.length&&!(RAW.dealers||[]).some(y=>y.id==="prevstore_"+live))await db.doc("dealers/prevstore_"+live).set({kind:"store",total:null,manual:false,shed:"s0",flock:live,updatedAt:now});
    for(const x of add){const id="mbcy"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
      await db.doc("medbuy/"+id).set({dealer:"prevstore",date:start,name:x.name||"",trad:x.trad||"",qty:x.qty||"",rate:x.rate||0,price:x.price||0,carry:true,fromFlock:P.id,fromKey:cyK(x),seq:++seq,shed:"s1",flock:live,createdAt:now})}
    for(const x of del)await db.doc("medbuy/"+x.id).delete();
  }catch(e){console.log("cyAuto",e&&e.message)}finally{cyBusy=false}}
setTimeout(()=>{cyAuto();setInterval(cyAuto,30000)},10000);

/* ---------- supervisor: leftover medicine box when birds reach 0 ---------- */
function supNeed(){if(HPMODE!=="sup"||!flock)return false;const h=compute(days),l=h[h.length-1];return !!(l&&flock.placed&&l.bRem<=0)||!!(wExtra&&wExtra.finalEnd)}
function slBox(){if(HPMODE!=="sup")return;let b=$("slBox");if(!b){b=document.createElement("div");b.id="slBox";b.hidden=true;b.dir="ltr";const bn=document.querySelector(".hpsupb"),sr=$("srBox");if(sr&&sr.parentNode)sr.after(b);else if(bn)bn.after(b);else $("vDaily").prepend(b);
    b.addEventListener("click",slClick)}
  const on=supNeed();b.hidden=!on;if(!on)return;const L=smList("left"),items=L.filter(x=>x.name),none=L.some(x=>x.none);
  if(b.dataset.k===JSON.stringify(L.map(x=>x.id+x.updatedAt))&&b.innerHTML)return;b.dataset.k=JSON.stringify(L.map(x=>x.id+x.updatedAt));
  b.innerHTML=`<h3>🐔 چوزے ختم ہو گئے · بقایا میڈیسن لکھیں</h3><div class="ur" style="font-size:15px;color:#6a5000;line-height:1.9">اسٹور میں جو میڈیسن بچ گئی ہے وہ ایک ایک کر کے لکھیں۔ کچھ نہ بچا ہو تو "کچھ نہیں بچا" دبائیں۔</div>
  <div class="slf"><label class="en">Medicine Name<span class="sugw"><input id="slName" class="txt" maxlength="100" autocomplete="off" placeholder="Name written on the medicine" data-sk="smName"><span class="sug" role="listbox" hidden></span></span></label><label class="en">Traditional Name<span class="sugw"><input id="slTrad" class="txt" maxlength="100" autocomplete="off" data-sk="smTrad"><span class="sug" role="listbox" hidden></span></span></label></div>
  <div class="slf"><label class="en">Quantity<input id="slQty" class="txt" maxlength="40" placeholder="e.g. 2 Kg"></label><span></span></div>
  <button type="button" class="slsave" data-sl="save">بقایا میڈیسن سیو کریں</button><div class="toast" id="slToast" role="status"></div>
  ${items.length?`<div class="tablewrap" style="margin-top:8px"><table class="fdt"><thead><tr><th>Medicine Name</th><th>Traditional Name</th><th>Quantity</th><th></th></tr></thead><tbody>${items.map(x=>`<tr><td>${esc(x.name)}</td><td>${x.trad?esc(x.trad):"..."}</td><td>${x.qty?esc(x.qty):"..."}</td><td><button type="button" class="slx" data-slx="${esc(x.id)}">✕</button></td></tr>`).join("")}<tr class="tot"><td colspan="4">${items.length} entr${items.length>1?"ies":"y"}</td></tr></tbody></table></div>`:""}
  ${none&&!items.length?'<div class="ur slok">✓ آپ نے بتایا: کوئی میڈیسن نہیں بچی</div>':`<button type="button" class="slnone" data-sl="none">کچھ نہیں بچا ✓</button>`}`;
  b.querySelectorAll("input[data-sk]").forEach(i=>{if(!sugData[i.dataset.sk])sugData[i.dataset.sk]=[];attachSug(i,i.nextElementSibling,i.dataset.sk)})}
async function slClick(e){const x=e.target.closest("[data-slx]"),a=e.target.closest("[data-sl]");if(!db)return;const now=new Date().toISOString();
  if(x){try{await db.doc("supmed/"+x.dataset.slx).delete()}catch(er){}return}if(!a)return;
  if(a.dataset.sl==="none"){for(const y of smList("left").filter(y=>y.none)){try{await db.doc("supmed/"+y.id).delete()}catch(er){}}
    try{await db.doc("supmed/sl"+Date.now().toString(36)).set({kind:"left",none:true,date:todayISO(),name:"",trad:"",qty:"",party:"",flock:flockId||null,createdAt:now,updatedAt:now})}catch(er){}return}
  const name=$("slName").value.trim();if(!name){toast("slToast","Medicine Name لکھیں۔",true);$("slName").focus();return}a.disabled=true;
  try{await db.doc("supmed/sl"+Date.now().toString(36)+Math.random().toString(36).slice(2,5)).set({kind:"left",date:todayISO(),name,trad:$("slTrad").value.trim(),qty:$("slQty").value.trim(),party:"",flock:flockId||null,createdAt:now,updatedAt:now});
    for(const y of smList("left").filter(y=>y.none)){try{await db.doc("supmed/"+y.id).delete()}catch(er){}}}catch(er){toast("slToast","سیو نہیں ہو سکا۔",true)}a.disabled=false}
/* farm: Supervisor Data shows his leftover list (view only) */
function svLeft(){const s=$("svMed");if(!s||HPMODE==="sup")return;let t=$("svMedLeft");if(!t){s.insertAdjacentHTML("beforeend",'<h3 class="en">Leftover Medicine (<span style="font-family:\'Jameel Noori\',serif">بقایا</span>)</h3><div class="tablewrap"><table id="svMedLeft" class="fdt"></table></div>');t=$("svMedLeft")}
  const L=smList("left"),items=L.filter(x=>x.name),dot=v=>v?esc(v):"...";
  t.innerHTML=`<thead><tr><th>Date</th><th>Medicine Name</th><th>Traditional Name</th><th>Quantity</th></tr></thead><tbody>`+(items.length?items.map(x=>`<tr><td class="num">${dmy(x.date)}</td><td>${dot(x.name)}</td><td>${dot(x.trad)}</td><td>${dot(x.qty)}</td></tr>`).join("")+`<tr class="tot"><td colspan="4">${items.length} entr${items.length>1?"ies":"y"}</td></tr>`:`<tr><td colspan="4" class="empty">${L.some(x=>x.none)?"Supervisor: nothing left.":"Nothing yet."}</td></tr>`)+"</tbody>"}
const _rs=renderSupMed;renderSupMed=function(){const x=_rs.apply(this,arguments);try{svLeft();slBox()}catch(e){console.log("slErr",e.message)}return x};
const _r2=render;render=function(){const x=_r2.apply(this,arguments);try{slBox()}catch(e){}return x};
setTimeout(()=>{try{lkBar();svLeft();slBox()}catch(e){}},500);
setInterval(()=>{try{autoRates();lkBar()}catch(e){}},5000);
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{/* v1.26.15 next */
(function(){
const $=i=>document.getElementById(i);
/* 1. cost check: now the only copy, in farm-main.js costKg (part 2 clean-up) */
/* ---------- 2. entries open for edit only on double tap ---------- */
const DT='tr[data-day],tr[data-dv],tr[data-fd],tr[data-kv],tr[data-mb],tr[data-mo],tr[data-sa],tr[data-sp],tr[data-su],tr[data-sv],tr[data-wv],tr[data-gs]';
let last=null,lt=0,ht=0;
document.addEventListener("click",e=>{
  if(e.target.closest("button,a,input,select,textarea,label,[data-act]"))return;
  const tr=e.target.closest(DT);if(!tr||tr.closest("#hpDay"))return;
  const now=Date.now();if(last===tr&&now-lt<550){last=null;return}
  last=tr;lt=now;e.stopPropagation();e.preventDefault();
},true);
/* ---------- 3. lock flock (farm password) ---------- */
const full=()=>HPMODE!=="sup"&&!!flockId&&!!(wExtra&&wExtra.finalEnd&&wExtra.fullLock);
window.hpFullLock=full;
let act=0;["pointerdown","keydown"].forEach(t=>document.addEventListener(t,()=>act=Date.now(),true));
function blocked(p,d){if(!full())return false;const a=String(p).split("/");
  if(a[0]==="flocks"){if(a[1]!==flockId)return false;if(a[2]==="weeks"&&a[3]==="extra"&&d&&!d.fullLock)return false;return true}
  if(!FLOCKED.has(a[0]))return false;
  const ex=(RAW[a[0]]||[]).find(x=>x.id===a[1]);if((d&&d.nextFl)||(!d&&ex&&ex.nextFl))return false;const fl=ex?ex.flock:(d&&d.flock);
  return !fl||fl===flockId}
let mt=0;function msg(){if(Date.now()-act>2500)return;let e=$("lkMsg");if(!e){e=document.createElement("div");e.id="lkMsg";document.body.appendChild(e)}
  e.textContent="فلاک لاک ہے۔ کچھ بدلنا ہو تو Main میں Unlock کریں (فارم پاسورڈ)۔";e.hidden=false;clearTimeout(mt);mt=setTimeout(()=>e.hidden=true,3500)}
const ready=setInterval(()=>{if(!db)return;clearInterval(ready);const _doc=db.doc.bind(db);
  db.doc=p=>{const r=_doc(p);if(r&&r.set){const st=r.set.bind(r);r.set=d=>blocked(p,d)?(msg(),Promise.reject({code:"locked"})):st(d)}
    if(r&&r.delete){const dl=r.delete.bind(r);r.delete=()=>blocked(p,null)?(msg(),Promise.reject({code:"locked"})):dl()}return r}},120);
function bar(){const b=$("lkBar");if(!b||!full())return;
  const t=`🔒 فلاک لاک ہے · ${dmy(wExtra.fullLock)} · کچھ نہیں بدل سکتے۔ کھولنے کے لیے Main میں Unlock کریں۔`;
  if(b.textContent!==t)b.innerHTML=`<span>${t}</span>`;b.hidden=false;document.body.classList.toggle("lkview",HPMODE==="farm")}
function line(){const vm=$("vMain");if(!vm)return;let l=$("flLine");
  if(!l){l=document.createElement("div");l.id="flLine";l.dir="ltr";vm.appendChild(l);
    l.addEventListener("click",e=>{const b=e.target.closest("button");if(b)ask(b.dataset.k)})}
  const show=!!flockId&&!!(wExtra&&wExtra.finalEnd)&&HPMODE!=="sup";if(l.hidden!==!show)l.hidden=!show;if(!show)return;
  const ro=document.documentElement.classList.contains("hpro")||!canWrite;let h;
  if(wExtra.fullLock)h=`<span class="tx">🔒 <b class="ok">Locked</b> · ${dmy(wExtra.fullLock)}</span>`+(ro?"":`<button type="button" class="ul" data-k="un">🔓 Unlock</button>`);
  else{const ck=(ok,t)=>`<span class="${ok?"":"no"}">${ok?"✓":"○"} ${t}</span>`;
    h=`<span class="tx">${ck(1,"End Date")} ${ck(!!(wExtra.feedLeftDone||wExtra.medLeftDone),"Leftover")}</span>`+(ro?"":`<button type="button" class="lk" data-k="lk">🔒 Lock flock</button>`)}
  if(l.dataset.h!==h){l.dataset.h=h;l.innerHTML=h}}
function ask(k){let m=$("flPw");if(!m){m=document.createElement("div");m.id="flPw";document.body.appendChild(m)}
  m.innerHTML=`<div class="bx"><h4>${k==="lk"?"🔒 Lock flock":"🔓 Unlock flock"}</h4><input type="password" id="flPwI" placeholder="Farm password" autocomplete="current-password"><div class="er" id="flPwE"></div><div class="rw"><button type="button" class="go">${k==="lk"?"Lock":"Unlock"}</button><button type="button" class="cn">Cancel</button></div></div>`;
  m.hidden=false;const i=$("flPwI");i.focus();
  const go=async()=>{const pw=i.value;if(!pw){$("flPwE").textContent="Write the farm password.";return}
    const bt=m.querySelector(".go");bt.disabled=true;$("flPwE").textContent="Checking...";
    let ok=false;try{ok=window.hpCheckPw?await window.hpCheckPw(pw):false}catch(e){$("flPwE").textContent=e&&e.net?"Internet is needed to check the password.":"Wrong password.";bt.disabled=false;return}
    if(!ok){$("flPwE").textContent="Wrong password.";bt.disabled=false;return}
    const r=await saveExtra({fullLock:k==="lk"?todayISO():null});
    if(!r){$("flPwE").textContent="Could not save. Please try again.";bt.disabled=false;return}
    m.hidden=true;try{renderMain()}catch(e){}tick()};
  m.querySelector(".go").onclick=go;i.onkeydown=e=>{if(e.key==="Enter")go()};m.querySelector(".cn").onclick=()=>m.hidden=true}
let mo=null;function tick(){try{line();bar();const b=$("lkBar");if(b&&!mo){mo=new MutationObserver(()=>{try{bar()}catch(e){}});mo.observe(b,{childList:true,subtree:true,characterData:true})}}catch(e){}}
const _rm=renderMain;renderMain=function(){const x=_rm.apply(this,arguments);tick();return x};
const _rd=render;render=function(){const x=_rd.apply(this,arguments);tick();return x};
setTimeout(tick,600);setInterval(tick,3000);
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{/* v1.26.16 supbtn */
(function(){
const $=i=>document.getElementById(i),mq=matchMedia("(min-width:1000px)");
const ts=v=>typeof v==="number"?v:(Date.parse(v||0)||0);
const ls=(k,d)=>{try{const v=localStorage.getItem(k);if(v!=null)return +v}catch(e){}return d};
const svg='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>';
function make(){let b=$("supBtn");if(b)return b;const row=$("flRow");if(!row)return null;
  b=document.createElement("button");b.type="button";b.id="supBtn";b.innerHTML=svg+"<span>سپروائزر</span>";row.appendChild(b);
  b.addEventListener("click",()=>{if(view!=="daily")setView("daily");const bx=$("smBox");if(bx&&!bx.hidden)bx.click();else setSupView(true)});return b}
function up(){const b=make();if(!b)return;
  const show=HPMODE==="farm"&&!!flockId&&!oldView&&!supView&&view==="daily"&&!!(supInfo&&supInfo.name);if(b.hidden!==!show)b.hidden=!show;if(!show)return;
  const D=Object.values(supd).filter(d=>d.flock===flockId&&d.day&&ts(d.savedAt)>ls("hp-sdseen",Date.now()-2*864e5)).length>0;
  const M=supmeds.filter(x=>x.kind!=="ladv"&&(!x.flock||x.flock===flockId)&&Date.parse(x.createdAt||0)>ls("hp-smseen",0)).length>0;
  const c=D&&M?"sdm":D?"sd":M?"sm":"";if(b.className!==c)b.className=c;
  const t=D&&M?"Daily + Medicine":D?"Daily report":M?"Medicine":"Supervisor";if(b.title!==t)b.title=t}
/* flock list beside the top chip */
function pop(chip){let p=$("flPop");if(!p){p=document.createElement("div");p.id="flPop";p.hidden=true;document.body.appendChild(p);
    p.addEventListener("click",e=>{const x=e.target.closest("[data-fl]");if(!x)return;p.hidden=true;openFlock(x.dataset.fl)})}
  if(!p.hidden){p.hidden=true;return}
  const L=$("flList");p.innerHTML=L?L.innerHTML:"";if(!p.innerHTML.trim())return;
  const r=chip.getBoundingClientRect();p.style.left=(r.right+8)+"px";p.style.top=r.top+"px";p.style.height=r.height+"px";p.hidden=false}
document.addEventListener("click",e=>{if(!mq.matches)return;const c=e.target.closest&&e.target.closest("#dkCh .chip:nth-child(1)");
  if(!c){const p=$("flPop");if(p&&!p.hidden&&!e.target.closest("#flPop"))p.hidden=true;return}
  if(oldView)return;e.stopPropagation();e.preventDefault();pop(c)},true);
addEventListener("scroll",()=>{const p=$("flPop");if(p)p.hidden=true},{passive:true});
setTimeout(up,600);setInterval(up,1000);
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{(function(){
/* farm password before deleting a Sale/Kanda dealer or a vehicle that is already in Sale */
const $=i=>document.getElementById(i);let pass=null;
const T='.slsec [data-act="delyes"],.slsec [data-act="ddelyes"],.kdsec [data-act="ddelyes"],#kdDelYes';
function info(b){const sec=b.closest(".slsec,.kdsec"),nm=sec?(sec.querySelector(".mbdname")||{}).textContent||"":"";
  if(b.dataset.act==="ddelyes")return ["Delete dealer "+nm.trim(),"This dealer and ALL its vehicles will be deleted."];
  const v=b.id==="kdDelYes"?($("kdV")||{}).value:(sec&&sec.querySelector('[id^="slVeh"],input[data-f="veh"]')||{}).value;
  return ["Delete vehicle"+(v?" "+v:""),(nm.trim()?nm.trim()+" · ":"")+"This sale entry will be deleted."]}
function ask(b){const sc0=b.closest(".slsec,.kdsec"),act=b.dataset.act,key=sc0?(sc0.classList.contains("slsec")?'.slsec[data-sd="'+CSS.escape(sc0.dataset.sd)+'"]':'.kdsec[data-dk="'+CSS.escape(sc0.dataset.dk)+'"]'):null;let m=$("flPw");if(!m){m=document.createElement("div");m.id="flPw";document.body.appendChild(m)}
  const [h,d]=info(b);const esc=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  m.className="del";m.innerHTML=`<div class="bx"><h4>🗑 ${esc(h)}</h4><p class="ds">${esc(d)}</p><input type="password" id="flPwI" placeholder="Farm password" autocomplete="current-password"><div class="er" id="flPwE"></div><div class="rw"><button type="button" class="go">Delete</button><button type="button" class="cn">Cancel</button></div></div>`;
  m.hidden=false;const i=$("flPwI");i.focus();
  const go=async()=>{const pw=i.value;if(!pw){$("flPwE").textContent="Write the farm password.";return}
    const bt=m.querySelector(".go");bt.disabled=true;$("flPwE").textContent="Checking...";
    let ok=false;try{ok=window.hpCheckPw?await window.hpCheckPw(pw):false}catch(e){$("flPwE").textContent=e&&e.net?"Internet is needed to check the password.":"Wrong password.";bt.disabled=false;return}
    if(!ok){$("flPwE").textContent="Wrong password.";bt.disabled=false;return}
    m.hidden=true;m.className="";let nb=b;if(!b.isConnected){if(b.id)nb=$(b.id);else if(key){const sc=document.querySelector(key);nb=sc&&sc.querySelector('[data-act="'+act+'"]')}}
    if(!nb){return}pass=nb;nb.click();pass=null};
  m.querySelector(".go").onclick=go;i.onkeydown=e=>{if(e.key==="Enter")go()};m.querySelector(".cn").onclick=()=>{m.hidden=true;m.className=""}}
document.addEventListener("click",e=>{const b=e.target.closest(T);if(!b||b===pass)return;e.stopImmediatePropagation();e.preventDefault();ask(b)},true);
})();
}catch(e){setTimeout(()=>{throw e})}
;
try{/* v1.26.22 sale: rate double-tap, bill asks to delete not-arrived numbers, auto fill from vehicle number, driver notes */
(function(){
const $=i=>document.getElementById(i);
const RO=()=>document.documentElement.classList.contains("hpro");
const canRate=()=>RO()?document.documentElement.classList.contains("hprw"):!!canWrite;
const farmW=()=>!!canWrite&&!RO();
const nowI=()=>new Date().toISOString();
const nv=v=>String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
let tst;function say(m,e){let b=$("hpRtT");if(!b){b=document.createElement("div");b.id="hpRtT";b.setAttribute("role","status");document.body.appendChild(b)}b.textContent=m;b.className=e?"err":"";b.hidden=false;clearTimeout(tst);tst=setTimeout(()=>b.hidden=true,2600)}
/* ---------- 1. rate (and cash received) by double tap on the date Total line ---------- */
let busy=false,pend=false;
const _rs=renderSale;renderSale=function(){if(busy){pend=true;return}return _rs.apply(this,arguments)};
const _rk=renderKanda;renderKanda=function(){if(busy){pend=true;return}return _rk.apply(this,arguments)};
const rer=()=>{busy=false;pend=false;try{renderSale()}catch(e){}try{if(view==="main")renderMain()}catch(e){}};
const cur=(t,a,b)=>t==="v"?slRate(a,b):t==="c"?slCpRate(a,b):t==="r"?slRecv(a,b):t==="kc"?kdCpRateOf(a,b):kdRateOf(a,b);
let lk="",lt=0;
document.addEventListener("click",e=>{if(busy&&!e.target.closest("td.hprted")){rer();return}const td=e.target.closest("td.hprt");if(!td||td.classList.contains("hprted"))return;
  const now=Date.now(),k=td.dataset.rt;if(lk===k&&now-lt<550){lk="";openRt(td)}else{lk=k;lt=now}});
function openRt(td){
  if(!canRate()){say(RO()?"Only a Main with the Set sale rates right can set rates.":"You can only view this.",1);return}
  const [t,a,b]=td.dataset.rt.split("|"),v=cur(t,a,b);busy=true;
  td.classList.add("hprted");td.innerHTML=`<span class="hprte"><input inputmode="decimal" value="${v?v:""}" placeholder="${t==="r"?"Received":"Rate"}" aria-label="${t==="r"?"Received":"Rate"} ${dmy(b)}"><button type="button" class="ok" aria-label="Save">✓</button><button type="button" class="x" aria-label="Cancel">✕</button></span>`;
  const i=td.querySelector("input");setTimeout(()=>{i.focus();i.select()},30);
  const go=async()=>{const r=mNum(i.value)||null;if((r||0)===(v||0)){rer();return}
    td.querySelector(".ok").disabled=true;let ok=false;
    try{if(t==="v"||t==="r"||t==="c"){const old=srates.find(x=>x.dealer===a&&x.date===b);
        ok=await write(db.doc("salerate/"+(old?old.id:a+"_"+b)),{...noId(old),dealer:a,date:b,rate:t==="v"?r:(old&&old.rate||null),recv:t==="r"?r:(old&&old.recv||null),...(t==="c"?{cprate:r}:{}),shed:"s1",flock:old&&old.flock?old.flock:flockId,updatedAt:nowI()})}
      else{const old=krates.find(x=>x.dk===a&&x.date===b),nm=(kdDealerList().find(d=>d.dk===a)||{}).name||a;
        ok=await write(db.doc("kandarate/"+(old?old.id:encodeURIComponent(a).replace(/[.%]/g,"_")+"_"+b)),{...noId(old),dk:a,dealer:old&&old.dealer?old.dealer:nm,date:b,...(t==="kc"?{cprate:r,rate:old&&old.rate||null}:{rate:r}),shed:"s1",flock:old&&old.flock?old.flock:flockId,updatedAt:nowI()})}}catch(e){ok=false}
    rer();say(ok?(t==="r"?"Received":"Rate")+(r?" saved ✓ ":" removed · ")+dmy(b):"Could not save. Please try again.",!ok)};
  td.querySelector(".ok").addEventListener("click",ev=>{ev.stopPropagation();go()});
  td.querySelector(".x").addEventListener("click",ev=>{ev.stopPropagation();rer()});
  i.addEventListener("keydown",ev=>{if(ev.key==="Enter"){ev.preventDefault();go()}else if(ev.key==="Escape")rer()});
  i.addEventListener("click",ev=>ev.stopPropagation());
}
/* ---------- 3. a day bill asks to delete that dealer's numbers that never came ---------- */
function ask(list,del,name,date){if(!list||!list.length)return;
  let m=$("hpAskDv");if(!m){m=document.createElement("div");m.id="hpAskDv";m.hidden=true;m.setAttribute("role","dialog");document.body.appendChild(m)}
  m.innerHTML=`<div class="bx"><div class="ur">یہ گاڑیاں نہیں آئیں:</div><div class="en">${esc(name)} · ${dmy(date)}</div><div class="nums">${list.map(x=>esc(x.veh)).join(" · ")}</div><div class="ur">کیا انہیں لسٹ سے ڈیلیٹ کر دیں؟</div><div class="bt"><button type="button" class="y">ہاں، ڈیلیٹ کریں</button><button type="button" class="n">نہیں، رہنے دیں</button></div></div>`;
  m.hidden=false;
  m.querySelector(".n").onclick=()=>{m.hidden=true};
  m.querySelector(".y").onclick=async ev=>{ev.target.disabled=true;const n=await del(list.map(x=>x.id));m.hidden=true;say(n+" number"+(n===1?"":"s")+" deleted ✓")}}
const _sb=saleBill;saleBill=function(d,date){const r=_sb.apply(this,arguments);
  if(r&&date&&farmW()&&window.hpDvOpen)Promise.resolve(r).then(()=>ask(window.hpDvOpen(d.id,date),window.hpDvDel,d.name,date)).catch(()=>{});return r};
const _kb=kdDealerBill;kdDealerBill=function(d,date){const r=_kb.apply(this,arguments);
  if(r&&date&&farmW()&&window.hpKvOpen)Promise.resolve(r).then(()=>ask(window.hpKvOpen(d.dk,date),window.hpKvDel,d.name,date)).catch(()=>{});return r};
/* ---------- 4. a vehicle number we know fills driver, mobile and dealer; last empty weight as a hint ---------- */
const recs=()=>[...(RAW.salev||svehs||[]),...(RAW.kandav||kvehs||[]),...((window.hpWvAll&&window.hpWvAll())||[])];
const by=A=>A.sort((x,y)=>((x.date||"")+(x.createdAt||"")).localeCompare((y.date||"")+(y.createdAt||"")))[A.length-1]||null;
const lastRec=veh=>{const n=nv(veh);return n?by(recs().filter(x=>nv(x.veh)===n)):null};
const lastEmpty=veh=>{const n=nv(veh);if(!n)return 0;const x=by(recs().filter(x=>nv(x.veh)===n&&x.empty));return x?x.empty:0};
const lastDl=veh=>{const n=nv(veh);if(!n)return null;return by([...(RAW.saledv||[]),...((window.hpDvAll&&window.hpDvAll())||[]),...(RAW.salev||svehs||[])].filter(x=>nv(x.veh)===n&&x.dealer&&sdealers.some(d=>d.id===x.dealer)))};
const lastKd=veh=>{const n=nv(veh);if(!n)return null;return by([...((window.hpKvAll&&window.hpKvAll())||[]),...(RAW.kandav||kvehs||[])].filter(x=>nv(x.veh)===n&&x.dealer))};
function forms(){const L=[{v:$("wvVeh"),d:$("wvDrv"),m:$("wvMob"),e:$("wvEmpty")},{v:$("kdV"),d:$("kdD"),m:$("kdM"),kd:$("kdDl")},{v:$("dvVeh"),sel:$("dvDl")},{v:$("kvVeh"),kd:$("kvDl")}];
  document.querySelectorAll(".slsec").forEach(el=>{const k=CSS.escape(el.dataset.sd);L.push({v:el.querySelector("#slV_"+k),d:el.querySelector("#slD_"+k),m:el.querySelector("#slM_"+k),e:el.querySelector('[data-f="empty"]')})});
  return L.filter(f=>f.v)}
const tg=(i,on)=>{i.classList.toggle("hpauto",on);const l=i.closest("label");if(l)l.classList.toggle("hpautol",on)};
const setA=(i,val)=>{if(!i||!val)return;if(String(i.value).trim()&&i.dataset.hpa!=="1")return;i.value=val;i.dataset.hpa="1";tg(i,true)};
const unA=i=>{if(i&&i.dataset.hpa==="1"){if(i.tagName!=="SELECT")i.value="";i.dataset.hpa="";tg(i,false)}};
function onVeh(e){const f=forms().find(x=>x.v===e.target);
  if(!f){const t=e.target;if(t&&t.dataset&&t.dataset.hpa==="1"&&e.isTrusted){t.dataset.hpa="";tg(t,false)}dots();return}
  const vv=e.target.value,x=lastRec(vv);
  if(f.e){if(f.e.dataset.ph0==null)f.e.dataset.ph0=f.e.placeholder;const le=lastEmpty(vv);f.e.placeholder=le?"last time "+F(le):f.e.dataset.ph0}
  [f.d,f.m].forEach(i=>{if(!x)unA(i)});
  if(x){setA(f.d,x.drv);setA(f.m,x.mob)}
  if(f.kd){const k=lastKd(vv);if(k)setA(f.kd,k.dealer);else unA(f.kd)}
  if(f.sel){const k=lastDl(vv);if(k&&(!f.sel.value||f.sel.dataset.hpa==="1")){f.sel.value=k.dealer;f.sel.dataset.hpa="1";tg(f.sel,true)}else if(!k)unA(f.sel)}
  dots()}
document.addEventListener("input",onVeh);document.addEventListener("change",onVeh);
/* ---------- 5. driver notes (kept with the driver's mobile number, or his name) ---------- */
let NOTES=[];
const mk=(nm,mb)=>{const d=String(mb||"").replace(/\D/g,"");if(d.length>=7)return "m"+d.slice(-10);const n=String(nm||"").trim().toLowerCase().replace(/\s+/g," ").replace(/[\/.#$\[\]]/g,"");return n?"n_"+n.replace(/ /g,"_"):""};
const noteFor=(nm,mb)=>{const a=mk("",mb),b=mk(nm,"");return (a&&NOTES.find(x=>x.id===a))||(b&&NOTES.find(x=>x.id===b))||null};
function dots(){
  forms().forEach(f=>{if(!f.d)return;const w=f.d.parentElement;if(!w||!w.classList.contains("sugw"))return;
    let b=w.querySelector(".hpnb");if(!b){w.classList.add("hpnw");b=document.createElement("button");b.type="button";b.className="hpnb";b.textContent="📝";b.setAttribute("aria-label","Note about this driver");w.appendChild(b);b._f=f}
    b._f=f;b.classList.toggle("has",!!noteFor(f.d.value,f.m&&f.m.value))});
  forms().forEach(f=>[f.d,f.m,f.kd,f.sel,f.e].forEach(i=>{if(i&&i.classList.contains("hpauto")&&!String(i.value).trim()){tg(i,false);i.dataset.hpa=""}}));
  // record tables: small 📝 beside a driver who has a note
  document.querySelectorAll(".sltab tr[data-sv],.sltab tr[data-kv]").forEach(tr=>{const td=tr.querySelector("td.drvc");if(!td)return;
    const x=tr.dataset.sv?svehs.find(y=>y.id===tr.dataset.sv):kvehs.find(y=>y.id===tr.dataset.kv);const n=x&&(x.drv||x.mob)?noteFor(x.drv,x.mob):null,old=td.querySelector(".hpdn");
    if(!n){if(old)old.remove();return}if(old)return;
    const dv=td.querySelector("div")||td,b=document.createElement("button");b.type="button";b.className="hpdn";b.textContent="📝";b.setAttribute("aria-label","Note about "+(x.drv||"driver"));b.dataset.nm=x.drv||"";b.dataset.mb=x.mob||"";
    if(dv.firstChild&&dv.firstChild.nextSibling)dv.insertBefore(b,dv.firstChild.nextSibling);else dv.appendChild(b)})}
const _rs2=renderSale;renderSale=function(){const r=_rs2.apply(this,arguments);try{dots()}catch(e){}return r};
function box(){let m=$("hpNote");if(!m){m=document.createElement("div");m.id="hpNote";m.hidden=true;m.setAttribute("role","dialog");document.body.appendChild(m)}return m}
function openNote(anchor,nm,mb,edit){const m=box(),n=noteFor(nm,mb),key=(n&&n.id)||mk(nm,mb),w=farmW();
  if(!key){say("Write the driver name or mobile first.",1);return}
  const who=esc(nm||(n&&n.name)||"")+(mb?" · "+esc(mb):"");
  m.innerHTML=`<div class="nh">📝 ${who||"Driver"}</div><div class="ur nv">${n?esc(n.note):""}</div><textarea aria-label="Note about the driver" hidden></textarea>
    <div class="nr vw"${w?"":" hidden"}><button type="button" class="ed">✏ Edit</button><button type="button" class="cl">✕</button></div>
    <div class="nr ew" hidden><button type="button" class="sv">✓ Save</button><button type="button" class="cl">✕</button>${n?'<button type="button" class="dl">Delete note</button>':""}</div>`;
  const ta=m.querySelector("textarea"),ed=on=>{m.querySelector(".nv").hidden=on;ta.hidden=!on;m.querySelector(".vw").hidden=on||!w;m.querySelector(".ew").hidden=!on;if(on){ta.value=n?n.note:"";setTimeout(()=>ta.focus(),30)}};
  ed(!!(edit&&w)&&true);if(!n&&!w){m.querySelector(".nv").textContent="..."}
  m.querySelectorAll(".cl").forEach(b=>b.onclick=()=>m.hidden=true);
  const e1=m.querySelector(".ed");if(e1)e1.onclick=()=>ed(true);
  m.querySelector(".sv").onclick=async()=>{const t=ta.value.trim();let ok;
    if(!t){if(!n){m.hidden=true;return}try{await db.doc("drvnote/"+key).delete();ok=true}catch(e){ok=false}}
    else ok=await write(db.doc("drvnote/"+key),{name:nm||(n&&n.name)||"",mob:mb||(n&&n.mob)||"",note:t,updatedAt:nowI()});
    m.hidden=true;say(ok?(t?"Note saved ✓":"Note deleted"):"Could not save. Please try again.",!ok)};
  const dl=m.querySelector(".dl");if(dl)dl.onclick=async()=>{if(dl.textContent!=="Yes, delete"){dl.textContent="Yes, delete";return}let ok=true;try{await db.doc("drvnote/"+key).delete()}catch(e){ok=false}m.hidden=true;say(ok?"Note deleted":"Could not delete.",!ok)};
  m.hidden=false;const r=anchor.getBoundingClientRect(),W=m.offsetWidth,H=m.offsetHeight;
  let x=Math.min(Math.max(12,r.right-W),innerWidth-W-12),y=r.bottom+6;if(y+H>innerHeight-12)y=Math.max(12,r.top-H-6);m.style.left=x+"px";m.style.top=y+"px"}
document.addEventListener("click",e=>{
  const b=e.target.closest(".hpnb,.hpdn");
  if(b){e.stopPropagation();e.preventDefault();if(b.classList.contains("hpnb")){const f=b._f;openNote(b,f.d.value.trim(),f.m?f.m.value.trim():"",true)}else openNote(b,b.dataset.nm,b.dataset.mb,false);return}
  const m=$("hpNote");if(m&&!m.hidden&&!e.target.closest("#hpNote"))m.hidden=true},true);
const sub=()=>{if(!db){setTimeout(sub,400);return}db.collection("drvnote").onSnapshot(q=>{NOTES=q.docs.map(d=>({id:d.id,...d.data()}));try{dots()}catch(e){}},e=>{})};sub();
setInterval(()=>{if(typeof view!=="undefined"&&view==="sale")try{dots()}catch(e){}},1500);
})();

}catch(e){setTimeout(()=>{throw e})}
