/* v1.26.91 Labour Advance (her 2026-12-15): supervisor records advances he gives to labour (Bagri only).
   Entries: supmed docs kind:"ladv" {date,pid,name,amount,via,flock,by}. Names: farm phone publishes medusage/stk_lab_<flock> {kind:"lab",names:[{id,name}]} (names only, no salary).
   Salary Record: each labour row Advance + باقی; supervisor row Advance = farm advance to supervisor - labour advances. Totals/Final Salary unchanged. */
(function(){try{
const $l=id=>document.getElementById(id),E=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const on=()=>/گڑیانوال|bagri/i.test(typeof shedNm!=="undefined"?shedNm:"");
const VIA=["Cash","EasyPaisa","Jazz Cash","Bank"];
let SA=null,saSig="",LA=[],laSub=false,NM=[],nmSub="",edit=null,pick=null,via="Cash",pubSig="";
const cur=()=>LA.filter(x=>x.flock===flockId).sort((a,b)=>String(a.date||"").localeCompare(String(b.date||""))||String(a.createdAt||"").localeCompare(String(b.createdAt||"")));
const dm=d=>{d=String(d||"");return d.length>=10?d.slice(8,10)+"/"+d.slice(5,7):"..."};
window.laOn=()=>on()&&cur().length>0;
window.laSum=()=>{const m={};let t=0;cur().forEach(x=>{const a=Math.round(+x.amount||0);t+=a;if(x.pid)m[x.pid]=(m[x.pid]||0)+a});return {m,t}};
function sub(){if(laSub||typeof db==="undefined"||!db)return;laSub=true;db.collection("supmed").onSnapshot(s=>{LA=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.kind==="ladv");redraw()},e=>{laSub=false})}
function subNames(){const id="stk_lab_"+flockId;if(nmSub===id||!db||!flockId)return;nmSub=id;db.doc("medusage/"+id).onSnapshot(d=>{NM=(d.exists&&d.data().names)||[];if(!$l("laPage").hidden)draw()},e=>{nmSub=""});db.doc("medusage/stk_sadv_"+flockId).onSnapshot(d=>{SA=d.exists?(d.data().list||[]):[];if(!$l("laPage").hidden)draw()},e=>{})}
function people(){return (typeof sals!=="undefined"?sals:[]).filter(x=>x.kind==="person"&&!x.leave&&x.post!=="sup"&&!(typeof saOwn==="function"&&saOwn(x))).sort((a,b)=>(a.seq||0)-(b.seq||0)||(a.createdAt||"").localeCompare(b.createdAt||""))}
async function publish(){if(HPMODE!=="farm"||!(typeof canWrite!=="undefined"&&canWrite)||!db||!flockId||!on())return;if(typeof liveFlock!=="undefined"&&flockId!==liveFlock)return;
  const names=people().map(x=>({id:x.id,name:x.name||""})),sig=flockId+JSON.stringify(names);if(sig===pubSig)return;pubSig=sig;
  try{await db.doc("medusage/stk_lab_"+flockId).set({kind:"lab",flock:flockId,shed:"s1",names,updatedAt:new Date().toISOString()})}catch(e){pubSig=""}}
/* v1.26.95: supervisor's OWN advance (farm Supervisor Advance entries) -> medusage/stk_sadv_<flock>, view-only on sup Advance page */
function myAdv(){if(typeof sups==="undefined")return [];return sups.filter(x=>x.type!=="break"&&x.amount&&!x.nextFl).filter(x=>{const c=typeof cpOf==="function"?cpOf(x):null;return !(c&&c.role==="person"&&(typeof sals!=="undefined"?sals:[]).some(p=>p.id===c.person&&typeof saOwn==="function"&&saOwn(p)))}).map(x=>({date:x.date||"",via:x.via||"",amount:Math.round(+x.amount||0)})).sort((a,b)=>String(a.date).localeCompare(String(b.date)))}
async function pubAdv(){if(HPMODE!=="farm"||!(typeof canWrite!=="undefined"&&canWrite)||!db||!flockId||!on())return;if(typeof liveFlock!=="undefined"&&flockId!==liveFlock)return;
  const list=myAdv(),sig=flockId+JSON.stringify(list);if(sig===saSig)return;saSig=sig;
  try{await db.doc("medusage/stk_sadv_"+flockId).set({kind:"sadv",flock:flockId,shed:"s1",list,updatedAt:new Date().toISOString()})}catch(e){saSig=""}}
/* ---------- supervisor page ---------- */
const pg=document.createElement("div");pg.id="laPage";pg.hidden=true;pg.setAttribute("role","dialog");
pg.innerHTML=`<div class="mubar labar"><b class="en">💵 Labour Advance</b><button type="button" id="laBack" class="ur">‹ واپس</button></div>
<section class="lacard lamine"><h3 class="ur">میرا ایڈوانس</h3><div class="tablewrap"><table id="laMine" class="fdt"></table></div><div class="tablewrap"><table id="laMineSum" class="fdt lasum"></table></div></section>
<section class="lacard"><h3 class="en">New Entry</h3><div class="lalab ur">لیبر چُنیں</div><div id="laChips" class="lachips"></div>
<div class="la2"><label><span class="lalab ur">رقم</span><input id="laAmt" class="txt" inputmode="numeric" placeholder="Rs"></label><label><span class="lalab ur">تاریخ</span><input id="laDate" class="txt" type="date"></label></div>
<div class="lalab en" style="text-align:left">Via</div><span class="ckseg" id="laVia">${VIA.map(v=>`<button type="button" data-v="${v}">${v}</button>`).join("")}</span>
<div id="laMsg" class="lamsg ur"></div>
<button type="button" class="save" id="laSave"><span class="ur">محفوظ کریں</span></button>
<div class="la2" id="laEdBtns" hidden><button type="button" class="ghost" id="laCancel"><span class="ur">چھوڑیں</span></button><button type="button" class="ghost ladel" id="laDel"><span class="ur">ڈیلیٹ</span></button></div></section>
<section class="lacard"><h3 class="en">Advance Record</h3><div class="tablewrap"><table id="laRec" class="fdt"></table></div><div class="lalab ur" style="margin-top:12px">ہر بندے کا ٹوٹل</div><div class="tablewrap"><table id="laPer" class="fdt"></table></div></section>`;
document.body.appendChild(pg);
function recHtml(L,tap){if(!L.length)return `<tbody><tr><td class="empty ur" colspan="3">ابھی کوئی ایڈوانس نہیں</td></tr></tbody>`;const t=L.reduce((a,x)=>a+Math.round(+x.amount||0),0);
  return `<thead><tr><th>Date</th><th>Name</th><th class="amt">Amount (Rs)</th></tr></thead><tbody>`+L.map(x=>`<tr${tap?` data-la="${E(x.id)}"`:""}><td class="num">${dm(x.date)}</td><td class="w">${E(x.name)}<div class="lavia">${E(x.via||"")}</div></td><td class="num amt">${F(Math.round(+x.amount||0))}</td></tr>`).join("")+`<tr class="tot"><td colspan="2">Total</td><td class="num amt">${F(t)}</td></tr></tbody>`}
function perHtml(L){const m={};L.forEach(x=>{const k=x.name||"";m[k]=(m[k]||0)+Math.round(+x.amount||0)});const k=Object.keys(m);return k.length?"<tbody>"+k.map(n=>`<tr><td>${E(n)}</td><td class="num amt">${F(m[n])}</td></tr>`).join("")+"</tbody>":""}
function draw(){const L=cur();
  const names=NM.slice();L.forEach(x=>{if(x.pid&&!names.some(n=>n.id===x.pid)&&edit&&LA.find(y=>y.id===edit&&y.pid===x.pid))names.push({id:x.pid,name:x.name})});
  $l("laChips").innerHTML=names.length?names.map(n=>`<button type="button" class="lachip${pick&&pick.id===n.id?" on":""}" data-id="${E(n.id)}">${E(n.name)}</button>`).join(""):`<span class="ur lanone">فارم نے ابھی لیبر کے نام نہیں بھیجے</span>`;
  $l("laVia").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v===via));
  $l("laRec").innerHTML=recHtml(L,true);mineDraw(L);$l("laPer").innerHTML=perHtml(L);$l("laEdBtns").hidden=!edit;$l("laSave").firstChild.textContent=edit?"تبدیلی محفوظ کریں":"محفوظ کریں"}
function mineDraw(L){const A=SA||[],got=A.reduce((a,x)=>a+(+x.amount||0),0),gave=L.reduce((a,x)=>a+Math.round(+x.amount||0),0);
  $l("laMine").innerHTML=A.length?`<thead><tr><th>Date</th><th>Via</th><th class="amt">Amount (Rs)</th></tr></thead><tbody>`+A.map(x=>`<tr><td class="num">${dm(x.date)}</td><td>${E(x.via||"...")}</td><td class="num amt">${F(x.amount)}</td></tr>`).join("")+`<tr class="tot"><td colspan="2">Total</td><td class="num amt">${F(got)}</td></tr></tbody>`:`<tbody><tr><td class="empty ur" colspan="3">ابھی کوئی ایڈوانس نہیں</td></tr></tbody>`;
  $l("laMineSum").innerHTML=`<tbody><tr><td class="ur">ملا</td><td class="num amt">${F(got)}</td></tr><tr><td class="ur">لیبر کو دیا</td><td class="num amt">${F(gave)}</td></tr><tr class="tot"><td class="ur">میرے پاس</td><td class="num amt">${F(got-gave)}</td></tr></tbody>`}
function fill(x){edit=x?x.id:null;pick=x?{id:x.pid,name:x.name}:null;via=x&&x.via||"Cash";$l("laAmt").value=x?x.amount:"";$l("laDate").value=x?x.date:(typeof todayISO==="function"?todayISO():new Date().toISOString().slice(0,10));$l("laMsg").textContent="";$l("laDel").dataset.n="";draw()}
function msg(t,bad){const m=$l("laMsg");m.textContent=t;m.classList.toggle("bad",!!bad)}
window.laOpen=function(){sub();subNames();pg.hidden=false;fill(null);pg.scrollTop=0};
function close(){pg.hidden=true}
$l("laBack").addEventListener("click",close);
{const ob=window.hpBack;window.hpBack=function(){if(!pg.hidden){close();return true}return ob?ob():false}}
$l("laChips").addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(!b)return;pick={id:b.dataset.id,name:b.textContent};msg("");draw()});
$l("laVia").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;via=b.dataset.v;draw()});
$l("laRec").addEventListener("click",e=>{const t=e.target.closest("tr[data-la]");if(!t)return;const x=LA.find(y=>y.id===t.dataset.la);if(x){fill(x);pg.scrollTo({top:0,behavior:"smooth"})}});
$l("laCancel").addEventListener("click",()=>fill(null));
$l("laDel").addEventListener("click",async()=>{const b=$l("laDel");if(!edit)return;if(!b.dataset.n){b.dataset.n="1";msg("ڈیلیٹ کرنے کے لیے دوبارہ دبائیں",true);return}b.disabled=true;try{await db.doc("supmed/"+edit).delete();fill(null);msg("ڈیلیٹ ہو گیا")}catch(er){msg("ڈیلیٹ نہیں ہو سکا",true)}b.disabled=false});
$l("laSave").addEventListener("click",async()=>{if(!pick){msg("پہلے لیبر کا نام چُنیں",true);return}const a=Math.round(+String($l("laAmt").value).replace(/[, ]/g,""));if(!(a>0)){msg("رقم صرف نمبر میں لکھیں",true);return}const d=$l("laDate").value;if(!d){msg("تاریخ لکھیں",true);return}
  const now=new Date().toISOString(),id=edit||("la"+Date.now().toString(36)+Math.random().toString(36).slice(2,5)),old=edit?LA.find(x=>x.id===edit):null,b=$l("laSave");b.disabled=true;
  try{await db.doc("supmed/"+id).set({kind:"ladv",date:d,pid:pick.id,name:pick.name,amount:a,via,flock:flockId,by:HPMODE==="sup"?"sup":"farm",createdAt:old&&old.createdAt||now,updatedAt:now});const w=edit;fill(null);msg(w?"تبدیلی محفوظ ہو گئی":"محفوظ ہو گیا")}catch(er){msg("محفوظ نہیں ہو سکا، دوبارہ کوشش کریں",true)}b.disabled=false});
/* ---------- farm / Main view (Salary tab + Supervisor Data) ---------- */
function viewHtml(){const L=cur(),adv=typeof saSupAdv==="function"?saSupAdv():0,t=L.reduce((a,x)=>a+Math.round(+x.amount||0),0);
  return `<h3 class="en lah">Supervisor · Labour Advance <span class="smro">View only</span></h3><div class="tablewrap"><table class="fdt">${recHtml(L,false)}</table></div>
  <div class="tablewrap"><table class="fdt lasum"><tbody><tr><td>Advance given to Supervisor</td><td class="num amt">${F(adv)}</td></tr><tr><td>Supervisor gave to Labour</td><td class="num amt">− ${F(t)}</td></tr><tr class="tot"><td>Supervisor kept</td><td class="num amt">${F(adv-t)}</td></tr></tbody></table></div>`}
function redraw(){try{if(!pg.hidden)draw()}catch(e){}
  try{const show=false;/* v1.26.106 her: date-wise detail stays on supervisor phone only */let c=$l("laSalCard");const fin=$l("saTable");if(!c&&fin){c=document.createElement("div");c.id="laSalCard";c.className="lasal";fin.closest(".tablewrap").after(c)}
    if(c){c.hidden=!show;if(show){const h=viewHtml();if(c.innerHTML!==h)c.innerHTML=h}}
    let s=$l("laSvCard");const sv=$l("svMed");if(!s&&sv){s=document.createElement("section");s.id="laSvCard";s.className="card";s.setAttribute("dir","ltr");sv.after(s)}
    if(s){s.hidden=!(show&&HPMODE==="farm");if(!s.hidden){const h=viewHtml();if(s.innerHTML!==h)s.innerHTML=h}}}catch(e){}
  try{if(typeof renderSal==="function"&&typeof view!=="undefined"&&view==="spend"&&cur().length!==window.__laN){window.__laN=cur().length;renderSal()}}catch(e){}}
window.laRedraw=redraw;
{const o=renderSal;renderSal=function(){const r=o.apply(this,arguments);try{redraw()}catch(e){}return r}}
/* PDF in logo sheet (Salary tab) */
window.laPdf=function(pt){const L=cur();if(!L.length){pt&&pt("No labour advance yet.",true);return}const adv=typeof saSupAdv==="function"?saSupAdv():0,t=L.reduce((a,x)=>a+Math.round(+x.amount||0),0);
  const h=`<thead><tr><th>Sr</th><th>Date</th><th>Name</th><th>Via</th><th class="r">Amount (Rs)</th></tr></thead><tbody>`+L.map((x,i)=>`<tr><td>${i+1}</td><td>${typeof dmy==="function"?dmy(x.date):x.date}</td><td>${E(x.name)}</td><td>${E(x.via||"")}</td><td class="r">${F(Math.round(+x.amount||0))}</td></tr>`).join("")+`<tr class="bt"><td colspan="4">Total</td><td class="r">${F(t)}</td></tr></tbody>`;
  const m={};L.forEach(x=>{m[x.name]=(m[x.name]||0)+Math.round(+x.amount||0)});
  return billPdf({title:"Labour Advance (Supervisor)",info:[["Report Date",dmy(todayISO())]],table:h,sum:[...Object.keys(m).map(n=>[n,F(m[n])]),["Advance given to Supervisor",F(adv)],["Supervisor gave to Labour",F(t)],["Supervisor kept","Rs "+F(adv-t)]],file:"Labour Advance",fit:1},pt)};
{const o=pdfItems;pdfItems=function(){const L=o.apply(this,arguments);try{if(false&&view==="spend"&&on()&&cur().length)L.push({k:"l",c:"#8a5a12",t:"Labour Advance",sub:"سپروائزر کا لیبر کو دیا گیا ایڈوانس",run:window.laPdf})}catch(e){}return L}}
/* sup nav button + loops */
setInterval(()=>{try{const ok=on();if(ok){sub();if(HPMODE==="sup")subNames()}
  if(HPMODE==="sup"){const nv=$l("smNav");let u=$l("smNavA");if(nv&&!u){u=document.createElement("button");u.type="button";u.id="smNavA";u.innerHTML='<i>💵</i><span class="en">Advance</span>';u.addEventListener("click",()=>window.laOpen());nv.appendChild(u)}if(u&&u.hidden===ok)u.hidden=!ok}
  if(ok){publish();pubAdv()}redraw()}catch(e){}},2000);
}catch(e){setTimeout(()=>{throw e})}})();
