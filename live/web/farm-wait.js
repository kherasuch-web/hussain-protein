/* v1.26.107 Waiting Amount (money given before the expense is written) + Spendings glass look.
   Waiting docs = spendings {type:"wait",date,amount,to}; kept OUT of spends (farm-core), so totals are unchanged.
   A General Spending can take money from one waiting line: fields wId (waiting doc id) + wAmt (part taken, never more than left).
   Left = amount - sum(wAmt of spendings with that wId). The "ویٹنگ" switch in the entry form shows only while some waiting money is left. */
try{(function(){
const $=id=>document.getElementById(id);if(!$("spSave"))return;
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const N=x=>Number(x||0).toLocaleString("en-US",{maximumFractionDigits:0});
const d5=iso=>{const m=String(iso||"").match(/^\d{4}-(\d\d)-(\d\d)$/);return m?m[2]+"/"+m[1]:String(iso||"")};
const canEdit=()=>typeof HPMODE!=="undefined"&&HPMODE==="farm"&&!document.documentElement.classList.contains("hpro");
const all=()=>(window.waAll||[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))||String(b.createdAt||"").localeCompare(String(a.createdAt||"")));
const uses=()=>{const a=[];try{(spends||[]).forEach(x=>{if(x.wId&&x.wAmt>0)a.push(x)})}catch(e){}try{(typeof spNx!=="undefined"?spNx:[]).forEach(x=>{if(x.wId&&x.wAmt>0)a.push(x)})}catch(e){}return a};
function lines(){const U=uses();return all().map(w=>{const u=U.filter(x=>x.wId===w.id);const used=u.reduce((s,x)=>s+(+x.wAmt||0),0);return {...w,used,left:Math.max(0,(+w.amount||0)-used),u}})}
let edId=null,pick=null,on=false,curEdit=null;
/* ---------- record heading button ---------- */
function btn(){const h=[...document.querySelectorAll("#vSpend h2.en, h2.en")].find(x=>x.textContent.indexOf("General Spendings Record")>=0);if(!h)return;let b=$("waBtn");
  if(!b){b=document.createElement("button");b.type="button";b.id="waBtn";b.innerHTML="⏳ <span class=\"en\">Waiting Amount</span>";["click","mousedown","touchstart"].forEach(ev=>b.addEventListener(ev,e=>e.stopPropagation()));b.addEventListener("click",openPg)}
  const f=$("frLockBtn");if(f&&f.parentNode===h){if(f.nextSibling!==b)f.after(b)}else if(b.parentNode!==h)h.appendChild(b)}
/* ---------- page ---------- */
const pg=document.createElement("div");pg.id="waPage";pg.hidden=true;pg.setAttribute("role","dialog");pg.setAttribute("dir","ltr");
pg.innerHTML=`<div class="wabar"><b class="en">⏳ Waiting Amount</b><button type="button" id="waBack" class="ur">واپس ›</button></div><div class="wabody">
<div class="watl"><div><small>Given</small><b id="waTG">0</b></div><div><small>Used</small><b id="waTU">0</b></div><div><small>Left</small><b id="waTL">0</b></div></div>
<div id="waForm" class="wafm" hidden><label>Date<input id="waDate" type="date" class="txt"></label><label>Amount (Rs)<input id="waAmt" class="txt" inputmode="decimal" placeholder="e.g. 20000"></label>
<label class="w">Given to<span class="sugw"><input id="waTo" class="txt" maxlength="80" autocomplete="off" placeholder="e.g. Shahid Sp"><span class="sug" id="sgWaTo" role="listbox" hidden></span></span></label>
<div class="w row"><button class="save" id="waSave" type="button">Save</button><button class="ghost" id="waCancel" type="button" hidden>Cancel edit</button><button class="ghost" id="waDel" type="button" hidden>Delete</button></div><div id="waToast" class="w toast"></div></div>
<section class="wacd"><div class="wahd"><b>Waiting Amount</b><button type="button" id="waNew" hidden>+ New</button></div><div id="waList"></div></section>
<section class="wacd" id="waUsedC" hidden><div class="wahd"><b>Used up</b></div><div id="waUsed"></div></section></div>`;
document.body.appendChild(pg);
try{attachSug($("waTo"),$("sgWaTo"),"spCp")}catch(e){}
function row(w,done){const sub=w.u.map(x=>d5(x.date)+" "+E(x.desc||"")+" "+N(x.wAmt)).join(" · ");
  return `<tr data-w="${E(w.id)}"${done?' class="u"':""}><td>${E(d5(w.date))}</td><td>${E(w.to||"…")}${sub?`<small>${sub}</small>`:""}</td><td class="r">${N(w.amount)}</td><td class="r${done?"":" g"}">${N(w.left)}</td></tr>`}
function draw(){const L=lines(),open=L.filter(w=>w.left>0),done=L.filter(w=>w.left<=0);
  const g=L.reduce((s,w)=>s+(+w.amount||0),0),u=L.reduce((s,w)=>s+w.used,0);
  $("waTG").textContent=N(g);$("waTU").textContent=N(u);$("waTL").textContent=N(g-u);
  const hd=`<tr><th>Date</th><th>Given to</th><th class="r">Given</th><th class="r">Left</th></tr>`;
  $("waList").innerHTML=open.length?`<table>${hd}${open.map(w=>row(w,false)).join("")}<tr class="tot"><td colspan="2">Total Left</td><td class="r">${N(open.reduce((s,w)=>s+(+w.amount||0),0))}</td><td class="r">${N(open.reduce((s,w)=>s+w.left,0))}</td></tr></table>`:`<div class="waem">…</div>`;
  $("waUsedC").hidden=!done.length;$("waUsed").innerHTML=done.length?`<table>${hd}${done.map(w=>row(w,true)).join("")}</table>`:"";
  const ce=canEdit();$("waNew").hidden=!ce||!$("waForm").hidden;}
function fill(w){edId=w?w.id:null;$("waDate").value=w?w.date||"":(typeof todayISO==="function"?todayISO():new Date().toISOString().slice(0,10));$("waAmt").value=w?w.amount||"":"";$("waTo").value=w?w.to||"":"";
  $("waCancel").hidden=!w;$("waDel").hidden=!w;$("waToast").textContent=""}
function showForm(w){if(!canEdit())return;$("waForm").hidden=false;fill(w||null);draw()}
function openPg(){pg.hidden=false;pg.scrollTop=0;$("waForm").hidden=true;if(canEdit()&&!all().length)showForm(null);draw()}
$("waBack").addEventListener("click",()=>{pg.hidden=true});
$("waNew").addEventListener("click",()=>showForm(null));
$("waCancel").addEventListener("click",()=>{fill(null);$("waForm").hidden=true;draw()});
pg.addEventListener("click",e=>{const tr=e.target.closest("tr[data-w]");if(!tr||!canEdit())return;const w=lines().find(x=>x.id===tr.dataset.w);if(w){showForm(w);$("waToast").textContent="Editing: change and Save, or Delete.";pg.scrollTop=0}});
const msg=(t,b)=>{const m=$("waToast");m.textContent=t;m.classList.toggle("bad",!!b)};
$("waSave").addEventListener("click",async()=>{if(!db||!canEdit())return;const date=$("waDate").value,amount=Math.round(mNum($("waAmt").value)||0),to=$("waTo").value.trim();
  if(!date||!(amount>0)||!to){msg("Date, Amount and Given to are required.",true);return}
  const old=edId?lines().find(x=>x.id===edId):null;if(old&&amount<old.used){msg("Already used Rs "+N(old.used)+". Amount cannot be less.",true);return}
  const id=edId||("wa"+Date.now().toString(36)+Math.random().toString(36).slice(2,6));
  $("waSave").disabled=true;const ok=await write(db.doc("spendings/"+id),{type:"wait",date,amount,to,shed:"s1",flock:(old&&old.flock)||flockId,createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()});$("waSave").disabled=false;
  if(ok){fill(null);$("waForm").hidden=true;msg("")}else msg("Could not save. Please try again.",true);draw()});
$("waDel").addEventListener("click",async()=>{if(!db||!edId)return;const w=lines().find(x=>x.id===edId);if(w&&w.used>0){msg("This amount is used in General Spendings. Remove it there first.",true);return}
  try{await db.doc("spendings/"+edId).delete();fill(null);$("waForm").hidden=true}catch(e){msg("Could not delete.",true)}draw()});
/* ---------- entry form switch ---------- */
const ch=document.createElement("span");ch.className="waIn";ch.id="waIn";ch.innerHTML=`<span class="wl ur">ویٹنگ</span><span class="tsw"></span>`;ch.setAttribute("role","switch");
const own=document.createElement("div");own.className="waOwn";own.id="waOwn";
const pk=document.createElement("div");pk.className="wapk";pk.id="waPk";pk.hidden=true;
["click","mousedown","touchstart"].forEach(ev=>ch.addEventListener(ev,e=>{e.stopPropagation();if(ev!=="click")return;e.preventDefault();on=!on;if(on&&!pick)autoPick();sync()},true));
pk.addEventListener("click",e=>{const r=e.target.closest("[data-w]");if(!r)return;pick=r.dataset.w;sync()});
function avail(){/* lines with money left, counting back what the entry being edited already took */
  const c=curEdit;return lines().map(w=>({...w,left:w.left+(c&&c.wId===w.id?(+c.wAmt||0):0)})).filter(w=>w.left>0)}
function autoPick(){const A=avail(),cp=($("spCp").value||"").trim().toLowerCase();const m=A.find(w=>String(w.to||"").trim().toLowerCase()===cp);pick=(m||A[0]||{}).id||null}
function place(){const fr=$("spFr")&&$("spFr").closest("label.frsw");const frVis=fr&&fr.offsetParent!==null&&getComputedStyle(fr).display!=="none";
  if(frVis){if(ch.parentNode!==fr)fr.appendChild(ch);own.hidden=true;if(pk.previousSibling!==fr)fr.after(pk)}
  else{const a=$("spAmt").closest("label");if(own.parentNode!==a.parentNode||own.previousSibling!==a)a.after(own);if(ch.parentNode!==own)own.appendChild(ch);own.hidden=false;if(pk.previousSibling!==own)own.after(pk)}}
function sync(){const A=avail();const show=A.length>0;place();ch.hidden=!show;{const fr=$("spFr")&&$("spFr").closest("label.frsw");if(fr)fr.classList.toggle("hasWa",show&&ch.parentNode===fr)}if(!show){own.hidden=true;on=false}
  ch.classList.toggle("on",on&&show);ch.setAttribute("aria-checked",on&&show?"true":"false");
  if(on&&pick&&!A.find(w=>w.id===pick))pick=null;if(on&&!pick)autoPick();
  pk.hidden=!(on&&show);pk.innerHTML=A.map(w=>`<div data-w="${E(w.id)}"${w.id===pick?' class="s"':""}><span>${w.id===pick?"●":"○"} ${E(w.to||"…")}</span><em>Left ${N(w.left)}</em></div>`).join("")}
window.waGet=()=>{const A=avail();if(on&&pick){const w=A.find(x=>x.id===pick);const amt=Math.round(mNum($("spAmt").value)||0);if(w&&amt>0)return {wId:w.id,wAmt:Math.min(amt,w.left)}}
  return curEdit&&curEdit.wId?{wId:null,wAmt:null}:{}};
/* add wId/wAmt to the General Spendings save (farm-core spreads frSet("spFr") into the doc) */
const oFS=window.frSet;window.frSet=id=>({...(oFS?oFS(id):{}),...(id==="spFr"?window.waGet():{})});
const oFill=spFill;spFill=function(x){oFill(x);curEdit=x||null;on=!!(x&&x.wId);pick=x&&x.wId?x.wId:null;sync()};
/* ---------- glass look on the Spendings page only ---------- */
function gl(){const v=$("vSpend");document.documentElement.classList.toggle("gl",!!v&&getComputedStyle(v).display!=="none"&&typeof view!=="undefined"&&view==="spend")}
const oSV=setView;setView=function(v){oSV(v);gl()};
const oRS=renderSpend;renderSpend=function(){const r=oRS.apply(this,arguments);try{btn();sync();if(!pg.hidden)draw()}catch(e){}return r};
["spCp"].forEach(i=>$(i).addEventListener("change",()=>{if(on&&!curEdit)autoPick();sync()}));
setTimeout(()=>{try{btn();sync();gl()}catch(e){}},0);
})()}catch(e){setTimeout(()=>{throw e})}
