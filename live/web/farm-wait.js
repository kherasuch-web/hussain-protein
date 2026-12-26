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
const uses=()=>{const a=[],add=L=>{try{(L||[]).forEach(x=>{if(x.wId&&x.wAmt>0)a.push(x)})}catch(e){}};try{add(spends)}catch(e){}try{add(typeof spNx!=="undefined"?spNx:[])}catch(e){}try{add(typeof sups!=="undefined"?sups:[])}catch(e){}try{add(typeof suNx!=="undefined"?suNx:[])}catch(e){}return a};
function lines(){const U=uses();return all().map(w=>{const u=U.filter(x=>x.wId===w.id);const used=u.reduce((s,x)=>s+(+x.wAmt||0),0);return {...w,used,left:Math.max(0,(+w.amount||0)-used),u}})}
let edId=null;
/* ---------- record heading button ---------- */
function btn(){const h=[...document.querySelectorAll("#vSpend h2.en, h2.en")].find(x=>x.textContent.indexOf("General Spendings Record")>=0);if(!h)return;let b=$("waBtn");
  if(!b){b=document.createElement("button");b.type="button";b.id="waBtn";b.innerHTML="⏳ <span class=\"en\">Waiting Amount</span>";["click","mousedown","touchstart"].forEach(ev=>b.addEventListener(ev,e=>e.stopPropagation()));b.addEventListener("click",openPg)}
  const f=$("frLockBtn");if(f&&f.parentNode===h){if(f.nextSibling!==b)f.after(b)}else if(b.parentNode!==h)h.appendChild(b)}
/* ---------- page ---------- */
const pg=document.createElement("div");pg.id="waPage";pg.hidden=true;pg.setAttribute("role","dialog");pg.setAttribute("dir","ltr");
pg.innerHTML=`<div class="wabar"><b class="en">⏳ Waiting Amount</b><button type="button" id="waBack" class="ur">واپس ›</button></div><div class="wabody">
<div class="watl"><div><small>Given</small><b id="waTG">0</b></div><div><small>Used</small><b id="waTU">0</b></div><div><small>Left</small><b id="waTL">0</b></div></div>
<div id="waForm" class="wafm" hidden><label>Date<input id="waDate" type="date" class="txt"></label><label>Amount (Rs)<input id="waAmt" class="txt" inputmode="decimal" placeholder="e.g. 20000"></label>
<label class="w">Given to<select id="waTo" class="txt"></select></label>
<div class="w row"><button class="save" id="waSave" type="button">Save</button><button class="ghost" id="waCancel" type="button" hidden>Cancel edit</button><button class="ghost" id="waDel" type="button" hidden>Delete</button></div><div id="waToast" class="w toast"></div></div>
<section class="wacd"><div class="wahd"><b>Waiting Amount</b><button type="button" id="waNew" hidden>+ New</button></div><div id="waList"></div></section>
<section class="wacd" id="waUsedC" hidden><div class="wahd"><b>Used up</b></div><div id="waUsed"></div></section></div>`;
document.body.appendChild(pg);
/* Given to = labour / supervisor list (Supervisor Advance counterparts), supervisor first */
const cpList=()=>{let L=[];try{L=(typeof suCps!=="undefined"?suCps:[]).slice()}catch(e){}return L.sort((a,b)=>(a.role==="sup"?0:1)-(b.role==="sup"?0:1)||String(a.name).localeCompare(String(b.name)))};
function toOpts(cur){const L=cpList(),sel=$("waTo");const names=L.map(c=>String(c.name||""));let h=names.map(n=>`<option value="${E(n)}">${E(n)}</option>`).join("");
  if(cur&&!names.includes(cur))h+=`<option value="${E(cur)}">${E(cur)}</option>`;if(!h)h='<option value="">—</option>';sel.innerHTML=h;sel.value=cur||(names[0]||"")}
function row(w,done){const sub=w.u.map(x=>d5(x.date)+" "+E(x.desc||(x.counterpart||x.cp||x.name?"Advance · "+(x.counterpart||x.cp||x.name):"Advance"))+" "+N(x.wAmt)).join(" · ");
  return `<tr data-w="${E(w.id)}"${done?' class="u"':""}><td>${E(d5(w.date))}</td><td>${E(w.to||"…")}${sub?`<small>${sub}</small>`:""}</td><td class="r">${N(w.amount)}</td><td class="r${done?"":" g"}">${N(w.left)}</td></tr>`}
function draw(){const L=lines(),open=L.filter(w=>w.left>0),done=L.filter(w=>w.left<=0);
  const g=L.reduce((s,w)=>s+(+w.amount||0),0),u=L.reduce((s,w)=>s+w.used,0);
  $("waTG").textContent=N(g);$("waTU").textContent=N(u);$("waTL").textContent=N(g-u);
  const hd=`<tr><th>Date</th><th>Given to</th><th class="r">Given</th><th class="r">Left</th></tr>`;
  $("waList").innerHTML=open.length?`<table>${hd}${open.map(w=>row(w,false)).join("")}<tr class="tot"><td colspan="2">Total Left</td><td class="r">${N(open.reduce((s,w)=>s+(+w.amount||0),0))}</td><td class="r">${N(open.reduce((s,w)=>s+w.left,0))}</td></tr></table>`:`<div class="waem">…</div>`;
  $("waUsedC").hidden=!done.length;$("waUsed").innerHTML=done.length?`<table>${hd}${done.map(w=>row(w,true)).join("")}</table>`:"";
  const ce=canEdit();$("waNew").hidden=!ce||!$("waForm").hidden;}
function fill(w){edId=w?w.id:null;$("waDate").value=w?w.date||"":(typeof todayISO==="function"?todayISO():new Date().toISOString().slice(0,10));$("waAmt").value=w?w.amount||"":"";toOpts(w?w.to||"":"");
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
/* ---------- entry form switch (General Spendings + Supervisor Advance) ---------- */
const FS={};
function mk(k,amtId,frId,cpId,only){const st={on:false,pick:null,cur:null};FS[k]=st;
const ch=document.createElement("span");ch.className="waIn";ch.id="waIn"+k;ch.innerHTML=`<span class="wl ur">ویٹنگ</span><span class="tsw"></span>`;ch.setAttribute("role","switch");
const own=document.createElement("div");own.className="waOwn";own.id="waOwn"+k;
const pk=document.createElement("div");pk.className="wapk";pk.id="waPk"+k;pk.hidden=true;
["click","mousedown","touchstart"].forEach(ev=>ch.addEventListener(ev,e=>{e.stopPropagation();if(ev!=="click")return;e.preventDefault();st.on=!st.on;if(st.on&&!st.pick)autoPick();sync()},true));
pk.addEventListener("click",e=>{const r=e.target.closest("[data-w]");if(!r)return;st.pick=r.dataset.w;sync()});
function avail(){const c=st.cur;return lines().map(w=>({...w,left:w.left+(c&&c.wId===w.id?(+c.wAmt||0):0)})).filter(w=>w.left>0&&(!only||only(w,cpv())))}
function cpv(){const c=$(cpId);if(!c)return"";if(c.tagName==="SELECT"){let n="";try{const d=(typeof suCps!=="undefined"?suCps:[]).find(x=>x.id===c.value);n=d?d.name:""}catch(e){}return String(n).trim().toLowerCase()}return String(c.value).trim().toLowerCase()}
function autoPick(){const A=avail(),cp=cpv();const m=A.find(w=>String(w.to||"").trim().toLowerCase()===cp);st.pick=(m||A[0]||{}).id||null}
function frRow(){const f=$(frId);const fr=f&&f.closest("label.frsw");return fr&&!fr.hidden&&fr.style.display!=="none"&&getComputedStyle(fr).display!=="none"?fr:null}
/* v1.26.109 her design: switch sits small inside the Description box (General) / Amount Given box (Advance) */
function place(){const t=$(k===""?"spDesc":amtId),a=t&&t.closest("label");if(!a)return;a.classList.add("wain");if(ch.parentNode!==a)a.appendChild(ch);own.hidden=true;if(pk.previousSibling!==a)a.after(pk)}
function sync(){const A=avail();const show=A.length>0&&canEdit();place();ch.hidden=!show;{const f=$(frId),fr=f&&f.closest("label.frsw");if(fr)fr.classList.remove("hasWa")}if(!show){own.hidden=true;st.on=false}
  ch.classList.toggle("on",st.on&&show);ch.setAttribute("aria-checked",st.on&&show?"true":"false");
  if(st.on&&st.pick&&!A.find(w=>w.id===st.pick))st.pick=null;if(st.on&&!st.pick)autoPick();
  pk.hidden=!(st.on&&show);pk.innerHTML=A.map(w=>`<div data-w="${E(w.id)}"${w.id===st.pick?' class="s"':""}><span>${w.id===st.pick?"●":"○"} ${E(w.to||"…")}</span><em>Left ${N(w.left)}</em></div>`).join("")}
st.sync=sync;
st.get=()=>{const A=avail();if(st.on&&st.pick){const w=A.find(x=>x.id===st.pick);const amt=Math.round(mNum($(amtId).value)||0);if(w&&amt>0)return {wId:w.id,wAmt:Math.min(amt,w.left)}}
  return st.cur&&st.cur.wId?{wId:null,wAmt:null}:{}};
st.fill=x=>{st.cur=x||null;st.on=!!(x&&x.wId);st.pick=x&&x.wId?x.wId:null;sync()};
[cpId].forEach(i=>{const c=$(i);if(c)c.addEventListener("change",()=>{if(st.on&&!st.cur)autoPick();sync()})});
return st}
const G=mk("","spAmt","spFr","spCp"),S=$("suSave")?mk("S","suAmt","suFr","suCpSel",(w,cp)=>{/* Supervisor Advance: only waiting money given to a supervisor counterpart (the chosen one, if chosen) */
  const nm=String(w.to||"").trim().toLowerCase();let L=[];try{L=(typeof suCps!=="undefined"?suCps:[]).map(c=>String(c.name||"").trim().toLowerCase())}catch(e){}
  return !!cp&&nm===cp&&L.includes(nm)}):null;
const syncAll=()=>{G.sync();if(S)S.sync()};
window.waGet=G.get;
/* add wId/wAmt to the saves (farm-core spreads frSet("spFr") / frSet("suFr") into the doc) */
const oFS=window.frSet;window.frSet=id=>({...(oFS?oFS(id):{}),...(id==="spFr"?G.get():id==="suFr"&&S?S.get():{})});
const oFill=spFill;spFill=function(x){oFill(x);G.fill(x)};
if(S&&typeof suFill==="function"){const oSu=suFill;suFill=function(x){oSu(x);S.fill(x)}}
/* ---------- glass look on the Spendings page only ---------- */
function gl(){const v=$("vSpend");document.documentElement.classList.toggle("gl",!!v&&getComputedStyle(v).display!=="none"&&typeof view!=="undefined"&&view==="spend")}
const oSV=setView;setView=function(v){oSV(v);gl()};
const oRS=renderSpend;renderSpend=function(){const r=oRS.apply(this,arguments);try{btn();syncAll();if(!pg.hidden)draw()}catch(e){}return r};
if(typeof renderSup==="function"){const oRU=renderSup;renderSup=function(){const r=oRU.apply(this,arguments);try{syncAll()}catch(e){}return r}}
document.addEventListener("click",e=>{if(e.target.closest("#vSpend .tabs button,#vSpend h2"))setTimeout(()=>{try{syncAll()}catch(x){}},60)},true);
setTimeout(()=>{try{btn();syncAll();gl()}catch(e){}},0);
})()}catch(e){setTimeout(()=>{throw e})}
