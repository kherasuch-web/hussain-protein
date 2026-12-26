/* farm-late6.js - moved out of farm.html (code clean-up, part 2). Loaded at the same place as before. */
try{
(()=>{
const $m=id=>document.getElementById(id);
let MU=[], muDayN=null, muRows=[], muPickOpen=-1, muWipeSure=false, muDetail=null, muSub=false;
const muTest=()=>HPMODE==="farm"&&!!flockId&&flockId!==liveFlock&&(f1=>!!f1&&flockId===f1.id)(allFlocks.find(f=>f.no==1)||allFlocks[0]);
const muLive=()=>!!flock&&!!flockId&&((+((flock.raw||{}).no)||0)>=3||String(flock.start||"")>"2026-12-02");
const muBag=()=>/گڑیانوال|bagri/i.test(typeof shedNm!=="undefined"?shedNm:"");
const muOld=()=>!!(typeof cfgApp!=="undefined"&&cfgApp&&cfgApp.medOld); /* v1.26.90 farm switch 'پرانی میڈیسن' */
const muOn=()=>(HPMODE==="farm"||HPMODE==="sup")&&muBag()&&((muLive()&&!muOld())||muTest());
window.hpMuNew=()=>muOn()&&muLive()&&!muTest();
let STK={b:[],o:[]},stkLast="";
const UNITS=[[/^(l|ltr|ltrs|lt|liter|liters|litre|litres|لیٹر)$/,"Ltr"],[/^(ml|mls)$/,"ml"],[/^(kg|kgs|kilo|کلو)$/,"kg"],[/^(g|gm|gms|gram|grams|گرام)$/,"g"],[/^(bottle|bottles|btl|btls|bot|بوتل|بوتلیں)$/,"Bottle"],[/^(packet|packets|pkt|pkts|pckt|pckts|pkct|pack|packs|پیکٹ)$/,"Packet"],[/^(peti|petti|pети|پیٹی)$/,"Peti"],[/^(sachet|sachets|ساشے)$/,"Sachet"],[/^(box|boxes|ڈبہ|ڈبے|daby|dabay|dabba|dabbay|dabe)$/,"Daby"],[/^(vial|vials|vile|viles)$/,"Vial"],[/^(tab|tabs|tablet|tablets|tblt|tblts)$/,"Tab"],[/^(bag|bags|بوری)$/,"Bag"],[/^(cotton|cottons|carton|cartons|کاٹن)$/,"Cotton"],[/^(balty|balty|balti|bucket|buckets|بالٹی)$/,"Balty"],[/^(dose|doses)$/,"Dose"],[/^(pcs|pc|piece|pieces|عدد)$/,"Pcs"]];
function pq(s){s=String(s||"").replace(/,/g,"").trim().replace(/(\d+(?:\.\d+)?)\s*k\s+(?=[a-z])/i,(m,n)=>String(parseFloat(n)*1000)+" ");const m=s.match(/(\d+(?:\.\d+)?)\s*([A-Za-z؀-ۿ]+)?/);if(!m)return null;
  let u=(m[2]||"").toLowerCase().replace(/\.$/,"");for(const [re,v] of UNITS)if(re.test(u)){u=v;break}return {n:parseFloat(m[1]),u}}
const cu=t=>{const l=String(t||"").trim().toLowerCase().replace(/\.$/,"");for(const [re,v] of UNITS)if(re.test(l))return v;return String(t||"").trim()};
const normU=t=>{const m=String(t||"").trim().match(/^(\d+(?:\.\d+)?)\s*(.*)$/);return m&&m[2]?{f:parseFloat(m[1]),u:cu(m[2])}:{f:1,u:cu(t)}};
const normConv=c=>{if(!c)return c;const x=normU(c.u);return {n:(Number(c.n)||0)*x.f,u:x.u}};
const qn=v=>{const t=String(v==null?"":v).trim().replace(/,/g,".");return t===""?null:(/^\d*\.?\d+$/.test(t)?parseFloat(t):NaN)};
const nk=s=>String(s||"").toLowerCase().replace(/\s+/g," ").trim();
const fq=x=>Number(x).toLocaleString("en-US",{maximumFractionDigits:2});
let CFG={merge:{},conv:{},nm:{}},muNmOpen=false;
const resK=k=>{let n=0;while(CFG.merge&&CFG.merge[k]&&n<6){k=CFG.merge[k];n++}return k};
const isoFor=day=>{const d=new Date(flock.start+"T12:00:00");d.setDate(d.getDate()+day-1);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const nrm=p=>{if(!p)return p;if(p.u==="g")return {n:p.n/1000,u:"kg"};if(p.u==="ml")return {n:p.n/1000,u:"Ltr"};return p};
const SUB={kg:"g",Ltr:"ml"};
const fqu=(n,u)=>(SUB[u]&&n&&Math.abs(n)<1)?fq(n*1000)+" "+SUB[u]:fq(n)+" "+u;
const toBase=(q,eu,gu)=>SUB[gu]&&eu===SUB[gu]?q/1000:q;
function stock(upTo){
  const base=new Map(), bad=[], cut=upTo&&flock&&flock.start?isoFor(upTo):null;
  const nmD=new Set((typeof dealers!=="undefined"?dealers:[]).filter(d=>d.nomed).map(d=>d.id)),nmdK=new Set(),medK=new Set();
  const add=(x,sign)=>{const p=nrm(pq(x.qty));if(sign>0&&x.name&&p){(x.nm||nmD.has(x.dealer)?nmdK:medK).add(nk(x.name)+"|"+p.u)}if(cut&&x.date&&x.date>cut&&p&&base.has(nk(x.name)+"|"+p.u))return;if(!x.name||!String(x.name).trim())return;if(!p){bad.push(x.name+(x.qty?" ("+x.qty+")":""));return}
    const k=nk(x.name)+"|"+p.u;let r=base.get(k);if(!r){r={k,name:String(x.name).trim(),su:p.u,inn:0,out:0,trad:new Set()};base.set(k,r)}if(x.trad&&String(x.trad).trim())r.trad.add(String(x.trad).trim());
    if(cut&&x.date&&x.date>cut)return;if(sign>0)r.inn+=p.n;else r.out+=p.n};
  (HPMODE==="sup"?STK.b||[]:medbuys||[]).forEach(x=>add(x,1));(HPMODE==="sup"?STK.o||[]:typeof medouts!=="undefined"?medouts:[]).forEach(x=>add(x,-1));
  const g=new Map(), cv=k=>(CFG.conv||{})[k];
  const grp=fk=>{let r=g.get(fk);if(!r){const b=base.get(fk)||{k:fk,name:fk.split("|")[0],su:fk.split("|")[1]||""},c=cv(fk);r={k:fk,name:b.name,unit:c?c.u:b.su,inn:0,out:0,use:0,members:[],trad:new Set()};g.set(fk,r)}return r};
  const uOf=k=>{const c=cv(k),b=base.get(k);return c?c.u:(b?b.su:String(k).split("|")[1])};
  base.forEach(b=>{const c=cv(b.k),f=c?c.n:1;let fk=resK(b.k);if(uOf(fk)!==uOf(b.k))fk=b.k;const G=grp(fk);G.inn+=b.inn*f;G.out+=b.out*f;(b.trad||[]).forEach(t=>G.trad.add(t));G.members.push({k:b.k,name:b.name,su:b.su,conv:c||null})});
  MU.forEach(d=>{if(upTo&&d.day>upTo)return;(d.items||[]).forEach(it=>{const u=uq(it);grp(u.k).use+=u.q})});
  const l0=[...g.values()].map(r=>({...r,rem:Math.round((r.inn-r.out-r.use)*1000)/1000,trad:[...r.trad].join(", ")})).sort((a,b)=>a.name.localeCompare(b.name));
  const dn=x=>x.members.length&&x.members.every(m=>nmdK.has(m.k)&&!medK.has(m.k));l0.forEach(x=>{if(dn(x))x.dnm=1});
  const nmL=l0.filter(x=>x.dnm||(CFG.nm||{})[x.k]),l=l0.filter(x=>!x.dnm&&!(CFG.nm||{})[x.k]);
  return {l,bad,base,nmL}}
// a saved usage line in the unit its medicine is shown in now (after merge / packing change)
function muMatch(n,v){if(!v)return true;const z=t=>t.replace(/[^a-z0-9]/g,"");if(n.includes(v)||z(n).includes(z(v)))return true;const a=z(v);if(a.length<4)return false;return n.split(/[\s,·\/()-]+/).some(w=>z(w).startsWith(a.slice(0,4)))}
function uq(it){let ik=String(it.k||""),q=Number(it.q)||0,iu=it.unit;if(/\|g$/.test(ik)){ik=ik.slice(0,-2)+"|kg";q/=1000;iu="kg"}else if(/\|ml$/.test(ik)){ik=ik.slice(0,-3)+"|Ltr";q/=1000;iu="Ltr"}{const x=normU(iu);if(x.f!==1){q*=x.f}iu=x.u}it={...it,k:ik,unit:iu};const k=resK(it.k);const c=(CFG.conv||{})[it.k]||(CFG.conv||{})[k];if(c&&it.unit&&it.unit!==c.u&&it.unit===String(it.k).split("|")[1])q*=c.n;return {k,q}}
const cls=r=>r.rem<0?"out":(r.inn>0&&r.rem<=r.inn*0.2)?"low":"";
const dayList=()=>{let l=[];try{l=compute(days)}catch(e){}try{/* v1.26.91: today's not-yet-saved daily day can get its medicine first */const n=nextDay(),L=l.length?l[l.length-1].day:0;if(n>0&&n===L+1&&flock&&flock.start&&muLive())l=l.concat([{day:n,date:dateFor(n)}])}catch(e){}return l};
const muDoc=n=>MU.find(d=>d.day===n);window.hpMuDoc=n=>{try{return muDoc(n)}catch(e){return null}};
/* v1.26.102 (her 2026-12-18): 💊 Medicine Stock sheet in daily record (farm only) - used medicines: in / used / left */
window.hpMuStock=()=>{try{if(!(HPMODE==="farm"&&muOn()&&muLive()&&!muTest()))return null;sub();const st=stock(),last={};let L=0;const H={};MU.forEach(d=>{L=Math.max(L,d.day||0);(d.items||[]).forEach(i=>{const u=uq(i),k=u.k;if(!last[k]||d.day>last[k])last[k]=d.day;const h=(H[k]=H[k]||{});const r=(h[d.day]=h[d.day]||{day:d.day,d:0,n:0});r[i.t==="n"?"n":"d"]+=u.q})});const hist=k=>Object.values(H[k]||{}).sort((a,b)=>b.day-a.day);const iso=n=>{try{return isoFor(n)}catch(e){return ""}};return {l:st.l,last,L,ready:muSub,f:fqu,hist,iso}}catch(e){return null}};
const remFor=(st,k)=>{k=resK(k);const r=st.l.find(x=>x.k===k);if(!r)return null;const own=(muDoc(muDayN)||{items:[]}).items.map(uq).filter(i=>i.k===k).reduce((a,i)=>a+i.q,0);return {rem:r.rem+own,unit:r.unit}};
const ER=t=>({t,k:"",name:"",unit:"",u:"",q:""});
function rowsFrom(n){const d=muDoc(n);return d?(d.items||[]).map(i=>{const x=uq(i);return {t:i.t==="n"?"n":"d",k:x.k,name:i.name,unit:i.unit,u:i.eu||"",q:String(i.eq!=null?i.eq:i.q)}}):[]}
const fill=r=>{["d","n"].forEach(t=>{if(!r.some(x=>x.t===t))r.push(ER(t))});return r};
function msg(t,e){$m("muMsg").textContent=t||"";$m("muMsg").classList.toggle("err",!!e)}
function draw(){
  if($m("muPage").hidden)return;
  const dl=dayList(), st=stock(), sd=muDayN?stock(muDayN):st;
  if(!dl.length){$m("muDay").innerHTML="—";$m("muRows").innerHTML="";}
  const i=dl.findIndex(r=>r.day===muDayN), r=dl[i]||null;
  $m("muPrev").disabled=i<=0;$m("muNext").disabled=i<0||i>=dl.length-1;
  $m("muDay").innerHTML=r?`Day ${r.day}<small>${esc(r.date||"")}</small>${muDoc(r.day)?'<i class="u">✓ محفوظ</i>':""}${HPMODE==="farm"&&(muDoc(r.day)||{}).by==="sup"?'<i class="u musp">سپروائزر</i>':""}`:"—";
  const wv=d0=>{const d=muDoc(muDayN);return d&&d.water!=null?String(d.water):(r&&r.water!=null?String(r.water):"")};
  if(document.activeElement!==$m("muWater")&&!muWDirty)$m("muWater").value=wv();
  const prev=dl[i-1];$m("muCopy").textContent=prev?`⧉ پچھلے دن (Day ${prev.day}) والی کاپی کریں`:"⧉ پچھلا دن نہیں ہے";$m("muCopy").disabled=!prev||!muDoc(prev.day);
  $m("muSave").textContent=r?`Save Day ${r.day}`:"Save";$m("muSave").className="save en";$m("muSave").disabled=!r;
  const chips=t=>[...new Set(String(r?(t==="d"?r.medD:r.medN)||"":"").split(/[,،\/]+/).map(x=>x.trim()).filter(Boolean))].map(x=>`<button type="button" class="much" data-ch="${esc(x)}" data-t="${t}">${esc(x)}</button>`).join("")+recent(t);
  let h="";
  ["d","n"].forEach(t=>{h+=`<div class="part ${t}"><b>${t==="d"?"☀ Day Medicine":"🌙 Night Medicine"}</b>${chips(t)?`<div class="muchips" style="margin:0 0 8px">${chips(t)}</div>`:""}`;
  muRows.forEach((x,j)=>{if(x.t!==t)return;const rm=x.k?remFor(sd,x.k):null,gu=rm?rm.unit:x.unit,eu=x.u||gu;
    h+=`<div class="row"><button type="button" class="pick${x.k?"":" empty"}" data-p="${j}">${x.k?esc(x.name)+" ▼"+(rm?`<small dir="rtl">باقی <bdi dir="ltr">${fqu(rm.rem,rm.unit)}</bdi></small>`:""):"دوائی چُنیں ▼"}</button>
      <div class="q"><input inputmode="decimal" enterkeyhint="next" data-q="${j}" value="${esc(x.q)}" placeholder="Qty"></div>${SUB[gu]?`<div class="ut">${[gu,SUB[gu]].map(u=>`<button type="button" data-u="${j}" data-uv="${u}" class="${eu===u?"on":""}">${u}</button>`).join("")}</div>`:`<span class="ut1">${esc(gu||"")}</span>`}<button type="button" class="x" data-x="${j}" aria-label="ہٹائیں">✕</button>`;
    if(muPickOpen===j)h+=pickList(sd,x.t);
    h+=`<div class="warn" data-w="${j}" hidden></div>`;
    h+=`</div>`});
  h+=`<button type="button" class="add" data-add="${t}">+ اور دوائی</button></div>`});
  {const dd=r?muDoc(r.day):null,closed=!!dd&&!muEdit;$m("muForm").hidden=closed;$m("muSum").hidden=!closed;
   if(closed){const q=i=>`<span>${esc(i.name)} <i>${fq(i.eq!=null?i.eq:i.q)} ${esc(i.eu||i.unit||"")}</i></span>`,part=t=>(dd.items||[]).filter(i=>(i.t==="n"?"n":"d")===t).map(q).join(", ")||"—";
    $m("muSum").innerHTML=`<div class="sum"><div class="r d"><b>☀</b><div>${part("d")}</div></div><div class="r n"><b>🌙</b><div>${part("n")}</div></div><div class="r w"><b>💧</b><div>${dd.water!=null?fq(dd.water)+" Ltr":(r.water!=null?fq(r.water)+" Ltr":"—")}</div></div></div><button type="button" class="ed u" id="muEdit">✏ تبدیل کریں</button>`}}
  $m("muRows").innerHTML=h;muFit();muRows.forEach((_,j)=>warnRow(j,sd));
  // stock table
  const anyOut=st.l.some(x=>x.out);
  let t=`<table><thead><tr><th>Medicine</th><th class="n u">آئی</th>${anyOut?'<th class="n u">باہر گئی</th>':""}<th class="n u">استعمال</th><th class="n u">باقی</th></tr></thead><tbody>`;
  const sv=nk($m("muSQ").value);$m("muSQx").hidden=!sv;let shown=0;
  st.l.forEach(x=>{if(sv&&!muMatch(nk(x.name+" "+x.trad),sv))return;shown++;t+=`<tr class="st ${cls(x)}" data-s="${esc(x.k)}"><td>${esc(x.name)}${x.trad&&nk(x.trad)!==nk(x.name)?`<small class="tr">${esc(x.trad)}</small>`:""}</td><td class="n">${fqu(x.inn,x.unit)}</td>${anyOut?`<td class="n">${x.out?fqu(x.out,x.unit):"0"}</td>`:""}<td class="n">${x.use?fqu(x.use,x.unit):"0"}</td><td class="n">${fqu(x.rem,x.unit)}</td></tr>`;
    if(muDetail===x.k){const u=MU.slice().sort((a,b)=>a.day-b.day).map(d=>[d,(d.items||[]).map(uq).filter(i=>i.k===x.k).reduce((a,i)=>a+i.q,0)]).filter(p=>p[1]);
      const others=st.l.filter(y=>y.k!==x.k&&y.unit===x.unit);
      t+=`<tr class="det"><td colspan="${anyOut?5:4}">${u.length?u.map(([d,q])=>`Day ${d.day} (${esc(d.date||"")}): ${fqu(q,x.unit)}`).join("<br>"):'<span class="u">ابھی کوئی استعمال نہیں لکھا</span>'}
      <div class="mucfg">${x.members.map(m=>`<div class="cv" data-m="${esc(m.k)}"><span dir="ltr"><b class="u" dir="rtl">${x.members.length>1?`<bdi dir="ltr">${esc(m.name)}</bdi>: `:""}1 <bdi dir="ltr">${esc(m.su)}</bdi> میں کتنے؟</b> <input inputmode="decimal" class="cvn" value="${m.conv?m.conv.n:""}" placeholder="100"> <select class="cvu">${[...new Set(["Ltr","kg","Pcs","Bottle","Sachet","Tab","Vial","Packet",...(m.conv&&m.conv.u?[m.conv.u]:[])])].map(u=>`<option${m.conv&&m.conv.u===u?" selected":""}>${esc(u)}</option>`).join("")}</select> <button type="button" class="cvs">Save</button>${m.conv?' <button type="button" class="cvx u">ہٹائیں</button>':""}</span></div>`).join("")}
      <div class="mg" dir="rtl"><b class="u">اس دوائی کو ملائیں:</b> ${others.length?`<select class="mgs" dir="ltr"><option value="">— Medicine —</option>${others.map(y=>`<option value="${esc(y.k)}">${esc(y.name)} (${fqu(y.rem,y.unit)})</option>`).join("")}</select>`:'<small class="u">اسی پیمانے کی کوئی اور دوائی نہیں</small>'}</div>
      ${x.members.length>1?`<div class="mg">${x.members.filter(m=>m.k!==x.k).map(m=>`<button type="button" class="mgx" data-m="${esc(m.k)}">✕ <span class="u">الگ کریں:</span> ${esc(m.name)}</button>`).join(" ")}</div>`:""}
      <div class="mg"><button type="button" class="nmb" data-nm="${esc(x.k)}">📦 <span class="u">یہ دوائی نہیں، سامان ہے</span></button></div>
      <div class="mumt" id="muCMsg"></div></div></td></tr>`}});
  if(st.nmL.length){t+=`<tr class="nmh"><td colspan="${anyOut?5:4}"><button type="button" id="muNmT" class="u">📦 سامان (${st.nmL.length}) ${muNmOpen?"▲":"▼"}</button></td></tr>`;if(muNmOpen)st.nmL.forEach(x=>{t+=`<tr class="nmr"><td colspan="${anyOut?5:4}"><span>${esc(x.name)}</span>${x.dnm?"":` <button type="button" class="unm u" data-unm="${esc(x.k)}">↩ دوائی ہے</button>`}</td></tr>`})}
  if(!st.l.length)t+=`<tr><td colspan="5" class="u">Medicine سیکشن میں اس فلاک کی کوئی دوائی نہیں۔</td></tr>`;else if(!shown)t+=`<tr><td colspan="5" class="u">اس نام کی کوئی دوائی نہیں</td></tr>`;
  $m("muStock").innerHTML=t+"</tbody></table>";
  $m("muNote").innerHTML=st.bad.length?`⚠ No Quantity in Medicine section: ${st.bad.map(esc).join(", ")}`:"";
}
/* v1.26.103 (her 2026-12-19): easier medicine search - recent (last 3 days, with last qty) on top, then in stock, finished folded; match marked */
let muFinOpen=false;
function lastQ(k){k=resK(k);let b=null;MU.forEach(d=>{if(muDayN&&d.day>=muDayN)return;(d.items||[]).forEach(i=>{if(resK(uq(i).k)===k&&(!b||d.day>b.day))b={day:d.day,q:i.eq!=null?i.eq:i.q,u:i.eu||i.unit||""}})});return b}
function pickList(sd,t){const L=sd.l.filter(s=>s.inn>0||s.use>0),from=(muDayN||0)-3,rc=new Set();
 MU.forEach(d=>{if(!muDayN||d.day>=muDayN||d.day<from)return;(d.items||[]).forEach(i=>rc.add(resK(uq(i).k)))});
 const btn=(s,g)=>{const lq=g==="r"?lastQ(s.k):null;return `<button type="button" class="${g==="r"?"rc ":""}${s.inn<=0&&!s.use?"na":cls(s)==="out"?"ov":cls(s)==="low"?"lo":""}" data-k="${esc(s.k)}" data-g="${g}"${lq?` data-lq="${esc(String(lq.q))}" data-lu="${esc(lq.u)}"`:""} data-n="${esc(nk(s.name+" "+s.trad))}"><span><b class="mnm" data-raw="${esc(s.name)}">${esc(s.name)}</b>${s.trad&&nk(s.trad)!==nk(s.name)?`<i class="mutr"> · <span class="mnm" data-raw="${esc(s.trad)}">${esc(s.trad)}</span></i>`:""}</span><small dir="rtl">${lq?`کل دی <bdi dir="ltr" class="lq">${fq(lq.q)} ${esc(lq.u)}</bdi>`:s.inn<=0&&!s.use?"ابھی نہیں آئی":`باقی <bdi dir="ltr">${fqu(s.rem,s.unit)}</bdi>`}</small></button>`};
 const R=L.filter(s=>rc.has(resK(s.k))&&s.rem>0),S=L.filter(s=>!rc.has(resK(s.k))&&s.rem>0),F=L.filter(s=>s.rem<=0);
 if(!L.length)return '<div class="list"><button type="button" disabled>اس دن تک کوئی دوائی نہیں آئی تھی</button></div>';
 return `<div class="list"><input type="search" class="musq" placeholder="🔍 Medicine" autocomplete="off" enterkeyhint="search">`+
  (R.length?`<div class="mugh" data-gh="r">پچھلے 3 دن دی گئی</div>`+R.map(s=>btn(s,"r")).join(""):"")+
  (S.length?`<div class="mugh" data-gh="s">اسٹاک میں</div>`+S.map(s=>btn(s,"s")).join(""):"")+
  (F.length?`<button type="button" class="mufin" data-fin="1">${muFinOpen?"▾":"▸"} ختم ہو چکی (${F.length})</button><div class="mufl"${muFinOpen?"":" hidden"}>`+F.map(s=>btn(s,"f")).join("")+`</div>`:"")+`</div>`}
function muMark(list,v){list.querySelectorAll(".mnm").forEach(el=>{const r=el.dataset.raw||"";if(!v){el.textContent=r;return}const z=r.toLowerCase(),i=z.indexOf(v);el.innerHTML=i<0?esc(r):esc(r.slice(0,i))+"<mark>"+esc(r.slice(i,i+v.length))+"</mark>"+esc(r.slice(i+v.length))})}
function warnRow(j,st){const el=document.querySelector(`#muRows [data-w="${j}"]`),x=muRows[j];if(!el||!x)return;const q=qn(x.q);let t="";
  if(q!==null&&!(q>0))t="⚠ مقدار صرف نمبر میں لکھیں، جیسے 2 یا 0.5";
  else if(x.k&&muRows.findIndex(y=>y.k&&y.t===x.t&&resK(y.k)===resK(x.k))!==j)t="⚠ یہ دوائی اوپر بھی چُنی ہوئی ہے، ایک ہی لائن میں ٹوٹل لکھیں";
  else if(x.k&&q>0){const rm=remFor(st||stock(muDayN),x.k);if(rm){const eu=x.u||rm.unit,qb=toBase(q,eu,rm.unit),tot=muRows.filter(y=>y.k&&resK(y.k)===resK(x.k)).reduce((a,y)=>{const v=qn(y.q);return a+(v>0?toBase(v,y.u||rm.unit,rm.unit):0)},0);if(tot>rm.rem+1e-9)t=`⚠ باقی صرف <bdi dir="ltr">${fqu(rm.rem,rm.unit)}</bdi> ہے، آپ نے <bdi dir="ltr">${fqu(tot,rm.unit)}</bdi> لکھا ہے (اینٹری پھر بھی محفوظ ہو جائے گی)`}}
  else if(!x.k&&q>0)t="⚠ پہلے دوائی چُنیں";
  el.innerHTML=t;el.hidden=!t}
let muDirty=false,muNavOk=false,muWDirty=false,muEdit=true;
function navGuard(){if(!muDirty||muNavOk){muNavOk=false;return true}muNavOk=true;msg("⚠ یہ دن ابھی محفوظ نہیں ہوا۔ Save دبائیں، یا تبدیلی چھوڑنے کیلئے دوبارہ دبائیں۔",true);setTimeout(()=>{muNavOk=false},6000);return false}
function goDay(n){muDirty=false;muWDirty=false;muNavOk=false;muDayN=n;muEdit=!muDoc(n);muRows=fill(rowsFrom(n));muPickOpen=-1;msg("");$m("muWater").value="";draw()}
function sub(){if(muSub||!db)return;muSub=true;db.collection("medusage").onSnapshot(s=>{const all=s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.flock===flockId);MU=all.filter(x=>!x.kind);{const k=all.find(x=>x.kind==="stk");STK=k?{b:k.b||[],o:k.o||[]}:{b:[],o:[]}}if(typeof tab!=="undefined"&&tab==="tmed")try{render()}catch(e){}const c=all.find(x=>x.kind==="cfg");CFG=c?{merge:c.merge||{},nm:c.nm||{},conv:Object.fromEntries(Object.entries(c.conv||{}).map(([k,v])=>[k,normConv(v)]))}:{merge:{},conv:{},nm:{}};if(document.activeElement&&document.activeElement.closest&&document.activeElement.closest(".mucfg"))return;draw()},e=>{})}
window.muOpenPage=function(){if(!muOn())return;sub();const pg=$m("muPage");pg.classList.toggle("live",!muTest());pg.classList.toggle("sup",HPMODE==="sup");{const b=pg.querySelector(".mubar b");let w=b.querySelector(".muwho");const bn=document.querySelector(".hpsupb"),t=HPMODE==="sup"?(bn&&bn.textContent.trim()||"Supervisor"):"";if(t&&!w){w=document.createElement("small");w.className="muwho";b.appendChild(w)}if(w)w.textContent=t}pg.hidden=false;const dl=dayList();
  const free=dl.find(r=>!muDoc(r.day));goDay((free||dl[dl.length-1]||{}).day||null);$m("muPage").scrollTop=0};
function close(){$m("muPage").hidden=true;muPickOpen=-1;muWipeSure=false}
// button beside "سپروائزر ڈیٹا"
const btn=document.createElement("button");btn.type="button";btn.className="svbtn";btn.id="muOpen";btn.hidden=true;btn.textContent="💊 Medicine Usage";
$m("svOpen").before(btn);btn.addEventListener("click",()=>window.muOpenPage());
const tb=document.createElement("button");tb.type="button";tb.setAttribute("role","tab");tb.id="tTMed";tb.className="en";tb.hidden=true;tb.setAttribute("aria-selected","false");tb.textContent="Test Medicine";$m("tMed").before(tb);
tb.addEventListener("click",()=>{if(!muOn())return;sub();tab="tmed";["tFeed","tBird","tMed"].forEach(i=>$m(i).setAttribute("aria-selected","false"));tb.setAttribute("aria-selected","true");render()});
const nm=(d,tm)=>t=>{const a=[...new Set((d?d.items||[]:[]).filter(i=>(i.t==="n"?"n":"d")===t).map(i=>tm[resK(uq(i).k)]||String(i.name||"").trim()))].map(esc);const c=a.map(x=>x.trim().split(/\s+/).map((w,i)=>i?w.charAt(0).toUpperCase()+w.slice(1):w).join("")),n=Math.ceil(c.length/3),L=Array.from({length:n},()=>({a:[],w:0}));c.slice().sort((x,y)=>y.length-x.length).forEach(x=>{const l=L.filter(l=>l.a.length<3).sort((p,q)=>p.w-q.w)[0];l.a.push(x);l.w+=x.length});return n?L.map(l=>l.a.join(",")).join("<br>"):"—"};
const or=render;render=function(){const r=or.apply(this,arguments);if(tab==="tmed"){tb.setAttribute("aria-selected","true");const hist=dayList(),tm={};stock().l.forEach(x=>{const t=String(x.trad||"").split(",")[0].trim();if(t)tm[x.k]=t});
  $m("hist").innerHTML=`<thead><tr><th class="en">Date</th><th class="en">Day</th><th class="en">Day Medicine</th><th class="en">Night Medicine</th><th class="en">Water (Ltr)</th></tr></thead><tbody>`+hist.map(r=>{const d=muDoc(r.day),f=nm(d,tm),w=d&&d.water!=null?d.water:r.water;return `<tr data-mu="${r.day}"><td class="num">${r.date}</td><td class="num">${r.day}${HPMODE==="farm"&&d&&d.by==="sup"?'<i class="u musp">سپروائزر</i>':""}</td><td class="medt"><div class="en mu3">${f("d")}</div></td><td class="medt"><div class="en mu3">${f("n")}</div></td><td class="num">${w!=null?F(w):"—"}</td></tr>`}).join("")+"</tbody>";try{hpHistCut()}catch(e){}}else tb.setAttribute("aria-selected","false");return r};
$m("hist").addEventListener("click",e=>{const t=e.target.closest("tr[data-mu]");if(!t||tab!=="tmed")return;e.stopPropagation();window.muOpenPage();goDay(+t.dataset.mu)},true);
setInterval(()=>{const on=muOn();
  if(on&&HPMODE==="farm"&&muLive()&&db&&typeof canWrite!=="undefined"&&canWrite){const nmD=new Set((typeof dealers!=="undefined"?dealers:[]).filter(d=>d.nomed).map(d=>d.id)),m=x=>({name:x.name||"",trad:x.trad||"",qty:x.qty||"",date:x.date||"",...(nmD.has(x.dealer)?{nm:1}:{})}),o={b:(medbuys||[]).map(m),o:(typeof medouts!=="undefined"?medouts:[]).map(m)},j=flockId+JSON.stringify(o);if(j!==stkLast){stkLast=j;db.doc("medusage/stk_"+flockId).set({kind:"stk",flock:flockId,shed:"s1",...o,updatedAt:new Date().toISOString()}).catch(()=>{stkLast=""})}}
  if(HPMODE==="sup"){const nv=$m("smNav");let u=$m("smNavU");if(nv&&!u){u=document.createElement("button");u.type="button";u.id="smNavU";u.innerHTML='<i>💉</i><span class="en">Usage</span>';u.addEventListener("click",()=>window.muOpenPage());nv.appendChild(u)}if(u&&u.hidden===on)u.hidden=!on}
  if(btn.hidden===on)btn.hidden=!on;if(tb.hidden===on)tb.hidden=!on;
  /* v1.26.90 (her 2026-12-15): new way = Usage only (daily name section + old Medicine tab hidden, Usage tab named Medicine); 'پرانی میڈیسن' On = old way */
  {const nw=on&&muLive()&&!muTest(),sec=document.querySelector(".sec.med"),tm=$m("tMed");if(tm&&tm.hidden!==nw)tm.hidden=nw;
   const l=nw?"Medicine":muTest()?"Test Medicine":"Med Usage";if(tb.textContent!==l)tb.textContent=l;if(nw&&tab==="med")tb.click();
   /* v1.26.91 (her): switch sits in daily report beside Medicine heading; new way = '💊 میڈیسن لکھیں' button opens Usage for the form's day */
   const sm=document.querySelector(".sec.med"),h=sm&&sm.querySelector("h3");if(sm&&h&&!$m("muOldB")){const w=document.createElement("span");w.id="muOldW";w.className="muoldw";w.innerHTML='<span class="ur">پرانی میڈیسن</span><button type="button" id="muOldB">Off</button>';h.appendChild(w);
     const d=document.createElement("div");d.className="mudy";d.innerHTML='<button type="button" class="addsale" id="muDayB"><span class="ur">💊 میڈیسن لکھیں</span></button><div id="muDayNm" class="mudnm"></div>';h.after(d);
     $m("muDayB").addEventListener("click",()=>{const n=typeof editDay!=="undefined"&&editDay!=null?editDay:(typeof nextDay==="function"?nextDay():null);window.muOpenPage();if(n!=null&&dayList().some(r=>r.day===n))goDay(n)});
     $m("muOldB").addEventListener("click",async()=>{if(!(typeof canWrite!=="undefined"&&canWrite)||HPMODE!=="farm"||!db)return;const b=$m("muOldB");b.disabled=true;try{await db.doc("config/app").set({...cfgApp,medOld:!muOld()})}catch(e){}b.disabled=false})}
   if(sm){if(sm.style.display==="none")sm.style.display="";sm.classList.toggle("munw",nw);const show=HPMODE==="farm"&&muBag()&&muLive()&&!muTest(),w=$m("muOldW");if(w&&w.hidden===show)w.hidden=!show;const b=$m("muOldB"),o=muOld();if(b){b.textContent=o?"On":"Off";b.className=o?"save":"ghost";b.disabled=!(typeof canWrite!=="undefined"&&canWrite)}
     if(nw){const n=typeof editDay!=="undefined"&&editDay!=null?editDay:(typeof nextDay==="function"?nextDay():null),dc=n!=null?muDoc(n):null,g=t=>[...new Set((dc&&dc.items||[]).filter(i=>(i.t==="n"?"n":"d")===t).map(i=>String(i.name||"").trim()).filter(Boolean))].map(esc).join(", "),dd=g("d"),nn=g("n"),ht=dc?(dd?'<span class="ur">دن:</span> <bdi dir="ltr">'+dd+'</bdi>':"")+(nn?' &nbsp; <span class="ur">رات:</span> <bdi dir="ltr">'+nn+'</bdi>':"")+(dc.water!=null?' &nbsp; <span class="ur">پانی:</span> <bdi dir="ltr">'+F(dc.water)+'</bdi>':""):"",e=$m("muDayNm");if(e&&e.innerHTML!==ht)e.innerHTML=ht}}}
  if(!on&&tab==="tmed"){tab="med";try{setTab("med")}catch(e){}}if(on)sub();if(!on&&!$m("muPage").hidden)close()},700);
$m("muBack").addEventListener("click",()=>{if(navGuard())close()});
const ob=window.hpBack;window.hpBack=function(){if(!$m("muPage").hidden){if(navGuard())close();return true}return ob?ob():false};
$m("muPrev").addEventListener("click",()=>{if(!navGuard())return;const dl=dayList(),i=dl.findIndex(r=>r.day===muDayN);if(i>0)goDay(dl[i-1].day)});
$m("muNext").addEventListener("click",()=>{if(!navGuard())return;const dl=dayList(),i=dl.findIndex(r=>r.day===muDayN);if(i>=0&&i<dl.length-1)goDay(dl[i+1].day)});
$m("muCopy").addEventListener("click",()=>{const dl=dayList(),i=dl.findIndex(r=>r.day===muDayN),p=dl[i-1];if(!p)return;const r=rowsFrom(p.day);if(!r.length){msg("پچھلے دن کا کوئی استعمال محفوظ نہیں۔",true);return}muRows=fill(r);muDirty=true;muPickOpen=-1;msg("کاپی ہو گیا۔ مقدار دیکھ لیں، پھر Save دبائیں۔");draw()});
function muFit(){if(!matchMedia("(min-width:1000px)").matches)return;document.querySelectorAll("#muRows .muchips").forEach(c=>{const W=c.getBoundingClientRect().right;[...c.children].forEach(b=>{b.hidden=false});[...c.children].forEach(b=>{if(b.getBoundingClientRect().right>W+1)b.hidden=true})})}
addEventListener("resize",()=>{try{muFit()}catch(e){}});
function recent(t){const sd=stock(muDayN),have=new Set(muRows.filter(x=>x.t===t&&x.k).map(x=>resK(x.k))),seen=new Set(),out=[];
 MU.filter(d=>d.kind!=="cfg"&&d.flock===flockId&&d.day<muDayN).sort((a,b)=>b.day-a.day).forEach(d=>(d.items||[]).forEach(i=>{if((i.t==="n"?"n":"d")!==t||out.length>=8)return;const k=resK(uq(i).k);if(seen.has(k)||have.has(k))return;seen.add(k);const st=sd.l.find(y=>resK(y.k)===k);if(!st||st.rem<=0)return;out.push(st)}));
 return out.map(st=>`<button type="button" class="much mur" data-rk="${esc(st.k)}" data-t="${t}" title="${esc(st.trad||st.name)}">${esc(st.name)}</button>`).join("")}
const lastU=k=>{k=resK(k);let best=null;MU.forEach(d=>(d.items||[]).forEach(i=>{if(i.eu&&resK(uq(i).k)===k&&(!best||d.day>best.day||(d.day===best.day)))best={day:d.day,u:i.eu}}));return best?best.u:""};
const addRow=t=>{muRows.push(ER(t));return muRows.length-1};
$m("muRows").addEventListener("click",e=>{const p=e.target.closest("[data-p]"),k=e.target.closest("[data-k]"),x=e.target.closest("[data-x]"),ad=e.target.closest("[data-add]"),ut=e.target.closest("[data-uv]"),ch=e.target.closest("[data-ch]");
  if(ad){muPickOpen=addRow(ad.dataset.add);draw();const q=document.querySelector("#muRows .musq");if(q){q.focus();setTimeout(()=>{try{q.parentNode.scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}},350)}return}
  if(ut){const j=+ut.dataset.u;muRows[j].u=ut.dataset.uv;muDirty=true;ut.parentNode.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b===ut));warnRow(j);return}
  const rk=e.target.closest("[data-rk]");if(rk){const t=rk.dataset.t,s=stock().l.find(y=>y.k===rk.dataset.rk);if(!s)return;let j=muRows.findIndex(y=>y.t===t&&!y.k);if(j<0)j=addRow(t);Object.assign(muRows[j],{k:s.k,name:s.name,unit:s.unit,u:lastU(s.k)||SUB[remFor(stock(muDayN),s.k)?remFor(stock(muDayN),s.k).unit:s.unit]||""});muDirty=true;muPickOpen=-1;draw();const i=document.querySelector(`#muRows [data-q="${j}"]`);if(i)i.focus();return}
  if(ch){const t=ch.dataset.t;let j=muRows.findIndex(y=>y.t===t&&!y.k);if(j<0)j=addRow(t);muPickOpen=j;draw();const q=document.querySelector("#muRows .musq");if(q){q.value=ch.dataset.ch;q.dispatchEvent(new Event("input",{bubbles:true}));q.scrollIntoView({block:"center"})}return}
  if(p){const j=+p.dataset.p;muPickOpen=muPickOpen===j?-1:j;draw();const q=document.querySelector("#muRows .musq");if(q){q.focus();setTimeout(()=>{try{q.parentNode.scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}},350)}return}
  {const fb=e.target.closest("[data-fin]");if(fb){muFinOpen=!muFinOpen;const fl=fb.nextElementSibling;if(fl)fl.hidden=!muFinOpen;fb.textContent=(muFinOpen?"▾":"▸")+fb.textContent.slice(1);return}}
  if(k&&muPickOpen>=0){const s=stock().l.find(y=>y.k===k.dataset.k);if(s){Object.assign(muRows[muPickOpen],{k:s.k,name:s.name,unit:s.unit,u:lastU(s.k)||SUB[remFor(stock(muDayN),s.k)?remFor(stock(muDayN),s.k).unit:s.unit]||""});if(k.dataset.lq!=null&&!muRows[muPickOpen].q){muRows[muPickOpen].q=k.dataset.lq;if(k.dataset.lu)muRows[muPickOpen].u=k.dataset.lu}muDirty=true;const j=muPickOpen;muPickOpen=-1;draw();const i=document.querySelector(`#muRows [data-q="${j}"]`);if(i)i.focus()}return}
  if(x){muDirty=true;muRows.splice(+x.dataset.x,1);muRows=fill(muRows);muPickOpen=-1;draw()}});
{const Q=sel=>document.querySelector("#muRows "+sel),rowsOf=t=>muRows.map((x,j)=>x.t===t?j:-1).filter(j=>j>=0),
 fp=j=>{const b=Q(`[data-p="${j}"]`);if(b)b.focus()},fq=j=>{const i=Q(`[data-q="${j}"]`);if(i){i.focus();i.select()}},
 openPick=(j,ch)=>{muPickOpen=j;draw();const q=Q(".musq");if(q){q.focus();if(ch){q.value=ch;q.dispatchEvent(new Event("input",{bubbles:true}))}q.scrollIntoView({block:"nearest"})}},
 toPart=t=>{const l=rowsOf(t);if(l.length){const j=l[0];muRows[j].k?fq(j):fp(j);(Q(`[data-p="${j}"]`)||{}).scrollIntoView&&Q(`[data-p="${j}"]`).scrollIntoView({block:"center"})}else openPick(addRow(t))};
 $m("muPage").addEventListener("keydown",e=>{if($m("muForm").hidden)return;const t=e.target,K=e.key;
  if(t.id==="muWater"){if(K==="Enter"){e.preventDefault();e.stopPropagation();$m("muSave").click()}return}
  const sq=t.closest&&t.closest(".musq");
  if(sq){const bs=[...sq.parentNode.querySelectorAll("button[data-k]:not([hidden])")];let i=bs.findIndex(b=>b.classList.contains("hl"));
   if(K==="ArrowDown"||K==="ArrowUp"){e.preventDefault();e.stopPropagation();if(!bs.length)return;bs.forEach(b=>b.classList.remove("hl"));i=K==="ArrowDown"?Math.min(i+1,bs.length-1):Math.max(i-1,0);bs[i].classList.add("hl");bs[i].scrollIntoView({block:"nearest"})}
   else if(K==="Enter"){e.preventDefault();e.stopPropagation();const b=bs[i>=0?i:0];if(b)b.click()}
   else if(K==="Escape"){e.preventDefault();e.stopPropagation();const j=muPickOpen;muPickOpen=-1;draw();fp(j)}return}
  const pb=t.closest&&t.closest("[data-p]"),qi=t.closest&&t.closest("[data-q]");if(!pb&&!qi)return;
  const j=+(pb?pb.dataset.p:qi.dataset.q),tp=muRows[j].t,l=rowsOf(tp),at=l.indexOf(j);
  if(K==="ArrowRight"&&pb){e.preventDefault();e.stopPropagation();fq(j)}
  else if(K==="ArrowLeft"&&qi){e.preventDefault();e.stopPropagation();fp(j)}
  else if(K==="ArrowDown"){e.preventDefault();e.stopPropagation();if(at<l.length-1){const n=l[at+1];qi&&muRows[n].k?fq(n):fp(n)}else if(muRows[j].k)openPick(addRow(tp));else openPick(j)}
  else if(K==="ArrowUp"){e.preventDefault();e.stopPropagation();if(at>0){const n=l[at-1];qi?fq(n):fp(n)}}
  else if(K==="Enter"){e.preventDefault();e.stopPropagation();if(tp==="d")toPart("n");else{const w=$m("muWater");w.focus();w.select();w.scrollIntoView({block:"center"})}}
  else if(pb&&K.length===1&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&K!==" "){e.preventDefault();e.stopPropagation();openPick(j,K)}});}
$m("muSum").addEventListener("click",e=>{if(!e.target.closest("#muEdit"))return;muEdit=true;muRows=fill(rowsFrom(muDayN));msg("");draw()});
$m("muWater").addEventListener("input",()=>{muWDirty=true;muDirty=true});
$m("muSQ").addEventListener("input",()=>draw());$m("muSQx").addEventListener("click",()=>{$m("muSQ").value="";draw()});
$m("muRows").addEventListener("input",e=>{const sq=e.target.closest(".musq");if(sq){const v=nk(sq.value);let n=0;sq.parentNode.querySelectorAll("button[data-n]").forEach(b=>{const ok=muMatch(b.dataset.n,v);b.hidden=!ok;if(ok)n++});{const P=sq.parentNode,fl=P.querySelector(".mufl"),fb=P.querySelector(".mufin");if(fl)fl.hidden=!(v||muFinOpen);if(fb)fb.hidden=!!v;P.querySelectorAll(".mugh").forEach(g=>{g.hidden=!!v&&!P.querySelector(`button[data-g="${g.dataset.gh}"]:not([hidden])`)});muMark(P,v)}let em=sq.parentNode.querySelector(".muem");if(!n&&!em){em=document.createElement("div");em.className="muem u";em.textContent="اس نام کی کوئی دوائی نہیں";sq.after(em)}if(em)em.hidden=!!n;return}
  const q=e.target.closest("[data-q]");if(!q)return;muRows[+q.dataset.q].q=q.value;muDirty=true;warnRow(+q.dataset.q)});
$m("muSave").addEventListener("click",async()=>{const r=dayList().find(x=>x.day===muDayN);if(!r||!db)return;
  if(muRows.some(x=>{const q=qn(x.q);return q!==null&&!(q>0)})){msg("کسی لائن میں مقدار ٹھیک نہیں، صرف نمبر لکھیں (جیسے 2 یا 0.5)۔",true);return}
  if(muRows.some(x=>!x.k&&qn(x.q)>0)){msg("جس لائن میں مقدار لکھی ہے، اس کی دوائی بھی چُنیں۔",true);return}
  const wq=qn($m("muWater").value);if(wq!==null&&!(wq>=0)){msg("پانی صرف نمبر میں لکھیں۔",true);return}
  const sd0=stock(muDayN),items=muRows.filter(x=>x.k&&qn(x.q)>0).map(x=>{const rm=remFor(sd0,x.k),gu=rm?rm.unit:x.unit,eu=x.u||gu,eq=qn(x.q);return {t:x.t,k:x.k,name:x.name,unit:gu,q:toBase(eq,eu,gu),eu,eq}});const had=!!muDoc(r.day);
  const ref=db.doc("medusage/"+flockId+"_"+pad(r.day));$m("muSave").disabled=true;
  const wSave=muWDirty?wq:(muDoc(r.day)||{}).water;try{if(items.length||wSave!=null)await ref.set({...(muTest()?{test:true}:{}),by:HPMODE==="sup"?"sup":"farm",flock:flockId,shed:"s1",day:r.day,date:r.date||"",items,water:wSave==null?null:wSave,updatedAt:new Date().toISOString()});else if(had)await ref.delete();muDirty=false;muWDirty=false;muEdit=!(items.length||wSave!=null);if(!muEdit)muRows=fill(rowsFrom(r.day));msg(items.length||wSave!=null?"✓ Day "+r.day+" محفوظ ہو گیا۔":had?"Day "+r.day+" کا استعمال ہٹا دیا۔":"کوئی دوائی نہیں لکھی۔")}
  catch(e){msg("محفوظ نہیں ہو سکا، دوبارہ کوشش کریں۔",true)}$m("muSave").disabled=false;draw()});
async function saveCfg(m){const ref=db.doc("medusage/cfg_"+flockId);try{await ref.set({...(muTest()?{test:true}:{}),kind:"cfg",flock:flockId,shed:"s1",merge:CFG.merge||{},conv:CFG.conv||{},nm:CFG.nm||{},updatedAt:new Date().toISOString()});const el=$m("muCMsg");if(el)el.textContent=m||"✓ محفوظ";muDetail=null}catch(e){const el=$m("muCMsg");if(el){el.textContent="محفوظ نہیں ہو سکا۔";el.classList.add("err")}}draw()}
$m("muStock").addEventListener("change",e=>{const s=e.target.closest(".mgs");if(!s||!s.value||!muDetail)return;CFG.merge={...(CFG.merge||{}),[muDetail]:s.value};muDetail=s.value;saveCfg("✓ دوائیاں مل گئیں۔")});
$m("muStock").addEventListener("click",e=>{
  const cs=e.target.closest(".cvs"),cx=e.target.closest(".cvx"),mx=e.target.closest(".mgx");
  if(cs){const r=cs.closest(".cv"),n=parseFloat(r.querySelector(".cvn").value),u=r.querySelector(".cvu").value.trim();if(!(n>0)||!u){const el=$m("muCMsg");el.textContent="نمبر اور پیمانہ دونوں لکھیں، جیسے 12 Bottle";el.classList.add("err");return}
    CFG.conv={...(CFG.conv||{}),[r.dataset.m]:normConv({n,u})};saveCfg("✓ پیمانہ محفوظ ہو گیا۔");return}
  if(cx){const r=cx.closest(".cv"),c={...(CFG.conv||{})};delete c[r.dataset.m];CFG.conv=c;saveCfg("پیمانہ ہٹا دیا۔");return}
  if(mx){const m={...(CFG.merge||{})};delete m[mx.dataset.m];CFG.merge=m;saveCfg("الگ کر دیا۔");return}
  const nb=e.target.closest(".nmb"),ub=e.target.closest(".unm");
  if(nb){CFG.nm={...(CFG.nm||{}),[nb.dataset.nm]:true};saveCfg("📦 سامان میں چلا گیا۔");return}
  if(ub){const m={...(CFG.nm||{})};delete m[ub.dataset.unm];CFG.nm=m;saveCfg("واپس دوائی بن گئی۔");return}
  if(e.target.closest("#muNmT")){muNmOpen=!muNmOpen;draw();return}
  if(e.target.closest(".mucfg"))return;
});
$m("muStock").addEventListener("dblclick",e=>{if(e.target.closest(".mucfg"))return;const t=e.target.closest("tr.st");if(!t)return;muDetail=muDetail===t.dataset.s?null:t.dataset.s;draw()});
$m("muWipe").addEventListener("click",async()=>{const b=$m("muWipe");if(!muWipeSure){muWipeSure=true;b.classList.add("sure");b.textContent="پکا؟ ہاں، سارا ٹیسٹ ڈیٹا مٹائیں";setTimeout(()=>{if(muWipeSure){muWipeSure=false;b.classList.remove("sure");b.textContent="🗑 ٹیسٹ ڈیٹا مٹائیں"}},6000);return}
  muWipeSure=false;b.classList.remove("sure");b.textContent="🗑 ٹیسٹ ڈیٹا مٹائیں";let ok=true;for(const d of [...MU.slice(),{id:"cfg_"+flockId}]){try{await db.doc("medusage/"+d.id).delete()}catch(e){ok=false}}
  $m("muWMsg").textContent=ok?"✓ سارا ٹیسٹ ڈیٹا مٹ گیا۔":"کچھ ڈیٹا نہیں مٹ سکا، دوبارہ دبائیں۔";goDay(muDayN)});
})();

}catch(e){setTimeout(()=>{throw e})}
;

/* ---------- v1.29: chick info (company, breed, day-old weight, A Grade / Starter) ---------- */
const CKGR={a:"A Grade",s:"Starter"};
function ckNum(v){const n=parseFloat(String(v||"").replace(/,/g,""));return n>0?Math.round(n*10)/10:null}
function ckSet(id,v){const e=$(id);if(!e)return;e.dataset.v=v||"";e.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v===v))}
document.addEventListener("click",e=>{const b=e.target.closest(".ckseg button");if(!b)return;const g=b.parentElement;ckSet(g.id,g.dataset.v===b.dataset.v?"":b.dataset.v)});
let ckOpen=false;
function ckRows(){const R=flock&&flock.raw||{},B=BREEDS[R.breed],g=CKGR[R.grade],d=R.dow!=null&&R.dow!==""?+R.dow:null,dash="—";
  const sum=[g,d!=null?F(d)+" g":""].filter(Boolean).join(" · ")||(B?B.n:"")||(R.company?esc(R.company):"")||dash;
  const sub=(l,v)=>`<tr class="cksub"><td>${l}</td><td class="num amt">${v}</td></tr>`;
  return `<tr class="ckrow"><td><span class="ckhd">Chick Info</span><span class="ckar"> ${ckOpen?"▾":"▸"}</span></td><td class="num amt">${sum}</td></tr>`+
    sub("Chick Company",R.company?esc(R.company):dash)+sub("Breed",B?B.n:dash)+sub("Chick Type",g||dash)+
    sub("Day-old Weight",d!=null?F(d)+" g"+`<div class="lwsub">7-day target ${F(Math.round(d*4.5))} g</div>`:dash)+
    (R.ckBy?sub("Written by",R.ckBy==="sup"?"Supervisor":"Farm"):"")}
document.addEventListener("click",e=>{const r=e.target.closest("#mnFlock tr.ckrow");if(!r)return;ckOpen=!ckOpen;$("mnFlock").classList.toggle("ckopen",ckOpen);const a=r.querySelector(".ckar");if(a)a.textContent=" "+(ckOpen?"▾":"▸")});
/* company suggestions: names used in earlier flocks */
function ckCos(list){sugData.ckCo=[...new Set(list.map(x=>(x.company||"").trim()).filter(Boolean))].sort()}
sugData.ckCo=[];
["sCo","fiCo"].forEach(id=>{const i=$(id);if(!i)return;const w=document.createElement("span");w.className="sugw";i.parentNode.insertBefore(w,i);w.appendChild(i);const b=document.createElement("span");b.className="sug";b.setAttribute("role","listbox");b.hidden=true;w.appendChild(b);i.setAttribute("autocomplete","off");attachSug(i,b,"ckCo")});
setInterval(()=>{if(HPMODE!=="sup"&&allFlocks.length)ckCos(allFlocks)},3000);
/* supervisor: first screen of a new flock until chick info is written (only the empty fields) */
let ckSupCos=false;
function ckMissing(){const R=flock&&flock.raw;if(!R||!R.ck)return [];const m=[];if(!(R.company||"").trim())m.push("co");if(!R.breed)m.push("br");if(R.dow==null||R.dow==="")m.push("dow");if(!R.grade)m.push("gr");return m}
function ckBox(){if(HPMODE!=="sup")return;let b=$("ckBox");const m=typeof oldView!=="undefined"&&oldView?[]:ckMissing();
  if(!b){b=document.createElement("div");b.id="ckBox";b.hidden=true;document.body.appendChild(b);b.addEventListener("click",ckSave)}
  const on=m.length>0;b.hidden=!on;document.body.classList.toggle("ckneed",on);if(!on){b.dataset.k="";return}
  if(b.dataset.k===m.join()+flockId)return;b.dataset.k=m.join()+flockId;
  if(!ckSupCos&&db){ckSupCos=true;try{db.collection("ckco").onSnapshot(s=>ckCos(s.docs.map(d=>d.data())),()=>{})}catch(e){}}
  const opt=Object.entries(BREEDS).map(([k,v])=>`<option value="${k}">${esc(v.n)}</option>`).join("");
  b.innerHTML=`<div class="ckc" dir="rtl"><div class="ckt">${esc($("shedName").textContent)}</div><h2>چوزے کی معلومات</h2>
   ${m.includes("co")?`<label>چوزوں کی کمپنی<span class="sugw"><input id="ckCo" class="txt" maxlength="40" autocomplete="off"><span class="sug" role="listbox" hidden></span></span></label>`:""}
   ${m.includes("br")?`<label>نسل (چوزہ)<select id="ckBr"><option value="">—</option>${opt}</select></label>`:""}
   ${m.includes("dow")?`<label>اوسط وزن (گرام)<input id="ckDow" inputmode="decimal"></label>`:""}
   ${m.includes("gr")?`<label class="ckl">قسم${'<span class="ckseg en" id="ckGr" data-v=""><button type="button" data-v="a">A Grade</button><button type="button" data-v="s">Starter</button></span>'}</label>`:""}
   <button type="button" class="save" data-ck="save">محفوظ کریں</button><div class="toast" id="ckToast" role="status"></div></div>`;
  const ci=$("ckCo");if(ci)attachSug(ci,ci.nextElementSibling,"ckCo")}
async function ckSave(e){if(!e.target.closest("[data-ck]")||!flock||!db)return;const m=ckMissing(),R=flock.raw,o={};
  if(m.includes("co")){o.company=$("ckCo").value.trim();if(!o.company){toast("ckToast","کمپنی کا نام لکھیں۔",true);return}}
  if(m.includes("br")){o.breed=$("ckBr").value;if(!o.breed){toast("ckToast","نسل چنیں۔",true);return}}
  if(m.includes("dow")){o.dow=ckNum($("ckDow").value);if(!o.dow||o.dow>100){toast("ckToast","اوسط وزن درست لکھیں۔",true);return}}
  if(m.includes("gr")){o.grade=$("ckGr").dataset.v;if(!o.grade){toast("ckToast","قسم چنیں۔",true);return}}
  o.ckBy="sup";const ok=await write(db.doc("flocks/"+flockId),{...R,...o});
  if(!ok){toast("ckToast","محفوظ نہیں ہو سکا، دوبارہ کوشش کریں۔",true);return}
  flock.raw={...R,...o};ckBox();if(view==="main")renderMain()}

;
try{
/* ---------- v1.29: table zoom (two fingers / Ctrl + wheel) ---------- */
(function(){
  const TZ=new WeakMap();let pin=null;
  const tblOf=w=>w&&w.querySelector(":scope>table");
  function minZ(w,t){const z=+t.style.zoom||1,nat=Math.max(w.scrollWidth,t.getBoundingClientRect().width)/z;return nat>0?Math.min(1,(w.clientWidth-1)/nat):1}
  function chip(w,z){let c=w.previousElementSibling;if(!c||!c.classList.contains("tzChip")){c=document.createElement("div");c.className="tzChip";c.innerHTML='<button type="button" class="en">100%</button>';w.before(c);c.firstChild.addEventListener("click",()=>setZ(w,1))}c.hidden=Math.abs(z-1)<.01}
  function setZ(w,z){const t=tblOf(w);if(!t)return;z=Math.max(minZ(w,t),Math.min(2,z));if(Math.abs(z-1)<.04)z=1;t.style.zoom=z===1?"":String(z);TZ.set(w,z);chip(w,z)}
  const dist=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
  document.addEventListener("touchstart",e=>{if(e.touches.length!==2)return;const w=e.target.closest&&e.target.closest(".tablewrap");if(!w||!tblOf(w))return;
    const z0=TZ.get(w)||1;pin={w,d:dist(e),z0,snap:z0<1?1:null}},{passive:true});
  document.addEventListener("touchmove",e=>{if(!pin||e.touches.length!==2)return;e.preventDefault();let z=pin.z0*dist(e)/pin.d;
    if(pin.snap&&z>1&&pin.z0<1){z=1}setZ(pin.w,z)},{passive:false});
  document.addEventListener("touchend",e=>{if(pin&&e.touches.length<2)pin=null},{passive:true});
  document.addEventListener("wheel",e=>{if(!e.ctrlKey)return;const w=e.target.closest&&e.target.closest(".tablewrap");if(!w||!tblOf(w))return;e.preventDefault();
    const z=TZ.get(w)||1,n=z*(e.deltaY<0?1.1:1/1.1);setZ(w,z<1&&n>1?1:n)},{passive:false});
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{document.addEventListener("click",e=>{const r=e.target.closest("#mnRes tr.twrow");if(!r)return;window.twOpen=!window.twOpen;document.getElementById("mnRes").classList.toggle("twopen",window.twOpen);const a=r.querySelector(".twar");if(a)a.textContent=" "+(window.twOpen?"▾":"▸")});
}catch(e){setTimeout(()=>{throw e})}
;
try{/* v1.29 design D2: day = d2, night = d2k */(function(){const h=document.documentElement,m=matchMedia("(prefers-color-scheme:dark)"),u=()=>{let tm="";try{tm=localStorage.getItem("hp-theme")||""}catch(e){}const l=tm==="day"?true:tm==="night"?false:(h.dataset.theme==="light"||!m.matches);h.classList.toggle("d2",l);h.classList.toggle("d2k",!l)};u();try{m.addEventListener("change",u)}catch(e){}
/* v1.26.101: ☰ menu item دن / رات (خودکار → دن → رات), saved on this phone */
const TL={"":"خودکار","day":"دن","night":"رات"},TN={"":"day","day":"night","night":""};
const ico='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/></svg>';
const item=()=>{const items=document.getElementById("hpItems"),out=document.getElementById("hpOut");if(!items||!out)return setTimeout(item,800);let it=document.getElementById("hpThemeI");
 const lab=()=>{let tm="";try{tm=localStorage.getItem("hp-theme")||""}catch(e){}it.innerHTML=ico+`<span>دن / رات: ${TL[tm]||"خودکار"}</span>`};
 if(!it){it=document.createElement("button");it.type="button";it.className="si";it.id="hpThemeI";items.insertBefore(it,out);
  it.addEventListener("click",()=>{let tm="";try{tm=localStorage.getItem("hp-theme")||""}catch(e){}const nx=TN[tm]??"";try{nx?localStorage.setItem("hp-theme",nx):localStorage.removeItem("hp-theme")}catch(e){}u();lab()})}
 lab()};item();})();
/* v1.26.106: ☰ menu item اگلا فلاک: آن/آف on the FARM phone -> farms/{id}/cfg/nf {nextFl}; when it exists it wins over Main's farm-doc switch (all phones read it) */
(function(){if(window.hpMode==="sup")return;
const apply=v=>{window.hpNfCfg=v;const d=window.hpNfDoc,nv=typeof v==="boolean"?v:(typeof d==="boolean"?d:null);if(nv===window.hpNfFlag)return;window.hpNfFlag=nv;
 try{if(view==="spend"){renderSpend();renderSup()}if(view==="feed")renderFeed();if(view==="med")renderMed()}catch(e){}};
const sub=()=>{if(typeof db==="undefined"||!db)return setTimeout(sub,800);db.doc("cfg/nf").onSnapshot(s=>{const d=s.exists?s.data():null;apply(d&&typeof d.nextFl==="boolean"?d.nextFl:undefined)},()=>{})};sub();
if(window.hpMode!=="farm")return;
const ico='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';
const cur=()=>typeof nfOn==="function"?!!nfOn():!!window.hpNfFlag;
const go=()=>{const items=document.getElementById("hpItems"),th=document.getElementById("hpThemeI");if(!items||!th)return setTimeout(go,800);let it=document.getElementById("hpNfI");
 const lab=()=>{it.innerHTML=ico+`<span>اگلا فلاک: ${cur()?"آن":"آف"}</span>`};
 if(!it){it=document.createElement("button");it.type="button";it.className="si";it.id="hpNfI";th.after(it);
  it.addEventListener("click",()=>{const v=!cur();apply(v);lab();db.doc("cfg/nf").set({nextFl:v,at:new Date().toISOString()}).catch(()=>{})});
  setInterval(lab,1500)}
 lab()};go();})();
}catch(e){setTimeout(()=>{throw e})}
;
try{/* v1.30 swipe: finger swipe left/right moves to the next/previous tab of the nearest tab strip */
(function(){let x0=0,y0=0,t0=0,el=null;
const vis=e=>e&&e.offsetParent!==null;
const strip=t=>{for(let a=t;a&&a!==document.body;a=a.parentElement){const s=[...a.querySelectorAll(".tabs:not(.topnav)")].filter(vis);if(s.length)return s.sort((p,q)=>Math.abs(p.getBoundingClientRect().top-t.getBoundingClientRect().top)-Math.abs(q.getBoundingClientRect().top-t.getBoundingClientRect().top))[0]}return null};
const canScroll=(t,dx)=>{for(let a=t;a&&a!==document.body;a=a.parentElement){if(a.scrollWidth>a.clientWidth+2){const st=getComputedStyle(a).overflowX;if(st==="auto"||st==="scroll"){const L=Math.abs(a.scrollLeft),M=a.scrollWidth-a.clientWidth;if(M>0)return true}}}return false};
document.addEventListener("touchstart",e=>{if(e.touches.length!==1){el=null;return}const t=e.target;if(t.closest("input,textarea,select,.topnav,#hpChart,canvas,[role=dialog]")){el=null;return}el=t;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true});
document.addEventListener("touchend",e=>{if(!el)return;const t=el;el=null;const c=e.changedTouches[0],dx=c.clientX-x0,dy=c.clientY-y0;
  if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*2||Date.now()-t0>700)return;
  if(canScroll(t,dx))return;
  const s=strip(t);if(!s)return;const B=[...s.querySelectorAll("button,[role=tab]")].filter(vis);if(B.length<2)return;
  const cur=B.find(b=>b.getAttribute("aria-selected")==="true"||b.classList.contains("on")||b.classList.contains("active"));if(!cur)return;
  const X=b=>b.getBoundingClientRect().left;B.sort((a,b)=>X(a)-X(b));const i=B.indexOf(cur),n=dx<0?B[i+1]:B[i-1];if(n){n.click();try{s.scrollIntoView({block:"nearest"})}catch(_){}}},{passive:true});
})();
}catch(e){setTimeout(()=>{throw e})}
;
try{/* v1.30 remaining medicine */
(function(){
const $=i=>document.getElementById(i);
const nk=v=>String(v||"").toLowerCase().replace(/\s+/g,"");
const qn2=v=>{const m=String(v||"").replace(/,/g,"").match(/\d+(\.\d+)?/);return m?parseFloat(m[0]):0};
const UM={kg:"kg",kgs:"kg",kilo:"kg",kilogram:"kg",g:"g",gm:"g",gms:"g",gr:"g",gram:"g",grams:"g",ltr:"l",ltrs:"l",lt:"l",l:"l",litre:"l",liter:"l",litres:"l",liters:"l",ml:"ml",mls:"ml"};
const U=q=>{const u=String(q||"").replace(/[\d.,]+/g," ").trim().toLowerCase().replace(/\s+/g,"");return UM[u]||u.replace(/s$/,"")};
const UT=q=>String(q||"").replace(/^[\s\d.,]+/,"").trim();
function conv(n,f,t){if(!f||f===t)return n;if(f==="g"&&t==="kg")return n/1000;if(f==="kg"&&t==="g")return n*1000;if(f==="ml"&&t==="l")return n/1000;if(f==="l"&&t==="ml")return n*1000;return null}
const nf=n=>F(Math.round(n*1000)/1000);
const hash=t=>{let h=5381;for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))>>>0;return h.toString(36)};
const dName=id=>id===MB_STORE.id?"Previous Store Medicine":(typeof MB_WFN!=="undefined"&&id===MB_WFN.id)?"Waiting For Note":((dealers.find(d=>d.id===id)||{}).name||"...");
const dm=d=>d?dmy(d).slice(0,5):"";
/* lines: same Medicine Name + unit + rate + dealer = one line; Out Medicine (not بقایا) is taken off */
function rmGroups(){const by={};
  medbuys.filter(x=>x.name&&String(x.name).trim()&&rmIsMed(x)).slice().sort(byDate).forEach(x=>{const k=nk(x.name)+"|"+U(x.qty)+"|"+(x.rate||0)+"|"+x.dealer;(by[k]=by[k]||[]).push(x)});
  const G=Object.values(by).map(L=>{const f=L[0],last=L[L.length-1],ids=L.map(x=>x.id);const q=L.reduce((a,x)=>a+qn2(x.qty),0);
    return {k:hash(ids.slice().sort().join(",")),ids,name:String(f.name).trim(),trad:(L.find(x=>x.trad)||{}).trad||"",q,hasN:L.some(x=>qn2(x.qty)),u:U(last.qty),ut:UT(last.qty),txt:L.length===1?(f.qty||""):"",rate:f.rate||0,dealer:f.dealer,src:dName(f.dealer),dates:[...new Set(L.map(x=>dm(x.date)).filter(Boolean))].join(", "),last:last.id,ld:last.date||""}});
  medouts.filter(x=>!x.baq&&x.name).forEach(o=>{let n=qn2(o.qty);const ou=U(o.qty);if(!n)return;
    G.filter(g=>nk(g.name)===nk(o.name)&&g.hasN).sort((a,b)=>(b.ld||"").localeCompare(a.ld||"")).forEach(g=>{if(n<=0)return;const c=conv(n,ou,g.u);if(c==null)return;const t=Math.min(g.q,c);g.q-=t;n-=conv(t,g.u,ou)||t})});
  G.forEach(g=>{g.q=Math.round(g.q*1000)/1000;g.qd=g.hasN?nf(g.q)+(g.ut?" "+g.ut:""):(g.txt||"...")});
  return G.filter(g=>!g.hasN||g.q>0).sort((a,b)=>a.name.localeCompare(b.name)||a.src.localeCompare(b.src))}
window.rmGroups=rmGroups;
const rlDoc=()=>supmeds.find(x=>x.kind==="rlist"&&x.flock===flockId)||null;
const rmEntries=()=>supmeds.filter(x=>x.kind==="left"&&x.rk&&x.flock===flockId);
const rmOnNow=()=>!!rlDoc()&&!!(wExtra&&wExtra.finalEnd);
/* farm: publish the list for the supervisor (no rate, no price) */
let pubBusy=false;async function rmPub(){if(pubBusy||HPMODE!=="farm"||!canWrite||!db||!flockId||flockId!==liveFlock)return;const id="rl_"+flockId,ex=supmeds.find(x=>x.id===id);
  pubBusy=true;try{if(!(wExtra&&wExtra.finalEnd)){if(ex)await db.doc("supmed/"+id).delete()}
  else{const items=rmGroups().map(g=>({k:g.k,name:g.name,trad:g.trad,qty:g.qd,u:g.u,ut:g.ut,src:g.src,dates:g.dates}));
    const SS=o=>JSON.stringify(o,(q,v)=>v&&typeof v==="object"&&!Array.isArray(v)?Object.keys(v).sort().reduce((r,x)=>(v[x]!==undefined&&(r[x]=v[x]),r),{}):v),sig=id+"|"+wExtra.finalEnd+"|"+SS(items); /* v1.26.76: key-order safe compare; same list never re-sent */
    if(sig!==window.__rmSig&&(!ex||SS(ex.items)!==SS(items)||ex.date!==wExtra.finalEnd)){window.__rmSig=sig;await db.doc("supmed/"+id).set({kind:"rlist",baq:true,flock:flockId,date:wExtra.finalEnd,items,name:"",updatedAt:new Date().toISOString()})}else window.__rmSig=sig}}catch(e){console.log("rmPub",e&&e.message)}pubBusy=false}
/* farm: supervisor's remaining lines with dealer rate (empty when the dealer line has no rate) */
function rmRows(){const G=rmGroups();return rmEntries().map(e=>{const g=G.find(x=>x.k===e.rk)||G.find(x=>nk(x.name)===nk(e.name)&&x.src===e.src&&(!U(e.qty)||conv(1,U(e.qty),x.u)!=null))||null;
  const n=qn2(e.qty),eu=U(e.qty);if(!g)return {e,g:null,n,bad:0,rate:0,val:0,qty:e.qty};const c=conv(n,eu,g.u);
  if(c==null)return {e,g,n,bad:1,rate:0,val:0,qty:e.qty};const b=medbuys.find(x=>x.id===g.last)||{},rate=b.rate||0;
  return {e,g,n,c,bad:0,rate,val:rate?Math.round(rate*c):0,qty:eu&&eu!==g.u?nf(c)+" "+g.ut:(eu?e.qty:nf(n)+" "+g.ut)}}).sort((a,b)=>String(a.e.name).localeCompare(String(b.e.name)))}
window.rmSupRows=function(){return rmRows().filter(r=>r.n>0).map(r=>({rk:r.g&&!r.bad?r.g.k:null,sup:true,name:r.e.name,trad:r.e.trad||"",qty:r.qty,rate:r.bad?0:r.rate,price:r.bad?0:r.val,src:r.bad||!r.g?null:r.g.last,dealer:r.g?r.g.dealer:"",rateAuto:!r.bad&&!!r.g}))};
/* ---------- All Medicine tab ---------- */
function maPart(){let p=$("maPart");if(!p){p=document.createElement("section");p.id="maPart";p.setAttribute("aria-label","All Medicine");$("moPart").after(p)}return p}
function rmIsMed(x){return !x.mat&&!(typeof dealers!=="undefined"&&dealers.some(d=>d.id===x.dealer&&d.nomed))}
function maSrcB(n,id){n=String(n||"");const dd=id&&(dealers||[]).find(x=>x.id===id),f=(dd&&dd.btn||"").trim()||n.trim().split(/\s+/)[0]||"";return f&&f!==n.trim()?`<button type="button" class="masrc" data-full="${esc(n)}">${esc(f)}…</button>`:esc(n)}
function maRP(x){const hid=x.dealer===MB_STORE&&typeof stMan==='function'&&stMan(),r=hid?0:+x.rate||0,pr=hid?0:+x.price||0;return {r,pr}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#maTable .masrc");if(!b)return;e.stopPropagation();const o=b.dataset.open==="1";if(!b.dataset.short)b.dataset.short=b.textContent;b.textContent=o?b.dataset.short:b.dataset.full;b.dataset.open=o?"0":"1"},true);
function maRender(){const p=maPart(),dot=v=>v?esc(v):"...",L=medbuys.filter(x=>x.name&&rmIsMed(x)).slice().sort(byDate);
  let h="",ha=`<h2 class="en">All Medicine</h2><div class="tablewrap hpwide"><table class="fdt" id="maTable"><thead><tr><th class="maw">Date</th><th>Medicine Name</th><th class="maw">Traditional Name</th><th>Quantity</th><th class="amt">Rate</th><th class="amt">Total Price</th><th class="maw">Source</th></tr></thead><tbody>`+
    (L.map(x=>{const q=maRP(x);return `<tr><td class="num maw">${dmy(x.date)}</td><td>${esc(x.name).replace(/,(?=\S)/g,",\u200B")}<span class="rmsub masub">${dmy(x.date).replace(/\/20(\d\d)$/,"/$1")} · ${x.trad&&x.trad.trim().toLowerCase()!==String(x.name).trim().toLowerCase()?esc(x.trad)+" · ":""}${maSrcB(dName(x.dealer),x.dealer)}</span></td><td class="maw">${dot(x.trad)}</td><td>${dot(x.qty)}</td><td class="num amt">${q.r?F(q.r):"..."}</td><td class="num amt">${q.pr?F(q.pr):"..."}</td><td class="maw">${esc(dName(x.dealer))}</td></tr>`}).join("")||'<tr><td colspan="7" class="empty">No medicine yet.</td></tr>')+
    (L.length?`<tr class="tot"><td class="maw"></td><td colspan="2">Total (Rs) · ${F(L.length)} entr${L.length>1?"ies":"y"}</td><td class="maw"></td><td></td><td class="num amt">${F(L.reduce((a,x)=>a+maRP(x).pr,0))}</td><td class="maw"></td></tr>`:"")+`</tbody></table></div>`;
  if(rlDoc()){const R=rmRows(),N=(rlDoc().items||[]).length,tot=R.reduce((a,r)=>a+(r.val||0),0);
    h+=`<h2 class="en">Remaining Medicine <span style="font-size:13px;color:#4a6782">· Supervisor · ${F(R.length)} / ${F(N)}</span></h2><div class="tablewrap hpwide"><table class="fdt" id="rmTable"><thead><tr><th>Medicine</th><th class="amt">Remaining</th><th class="amt">Rate</th><th class="amt">Value</th></tr></thead><tbody>`+
      (R.map(r=>`<tr${r.bad?' class="rmbad"':""}><td>${esc(r.e.name)}<span class="rmsub">${esc(r.g?r.g.src:(r.e.src||""))}${r.g?" · "+esc(r.g.qd):""}</span></td><td class="num amt">${esc(r.e.qty||"...")}</td><td class="num amt">${r.bad?"...":r.rate?F(r.rate):"..."}</td><td class="num amt">${r.bad?"⚠ unit":r.val?F(r.val):"..."}</td></tr>`).join("")||'<tr><td colspan="4" class="empty">Nothing yet.</td></tr>')+
      (R.length?`<tr class="tot"><td colspan="3">Total Remaining Value (Rs)</td><td class="num amt">${F(tot)}</td></tr>`:"")+`</tbody></table></div>`}
  p.innerHTML=h+ha}
window.maPdf=function(tt){const t=typeof tt==="function"?tt:(m,e)=>toast("mqToast",m,e),L=medbuys.filter(x=>x.name&&rmIsMed(x)).slice().sort(byDate);if(!L.length){t("No medicine yet.",true);return}
  const dot=v=>v?esc(v):"...",ds=L.map(x=>x.date).filter(Boolean).sort();
  const h=`<thead><tr><th>Sr</th><th>Date</th><th>Medicine Name</th><th>Traditional Name</th><th>Quantity</th><th>Rate</th><th>Total Price</th><th>Source</th></tr></thead><tbody>`+L.map((x,i)=>{const q=maRP(x);return `<tr><td>${i+1}</td><td>${dmy(x.date)}</td><td>${esc(x.name)}</td><td>${dot(x.trad)}</td><td>${dot(x.qty)}</td><td>${q.r?F(q.r):"..."}</td><td>${q.pr?F(q.pr):"..."}</td><td>${esc(dName(x.dealer))}</td></tr>`}).join("")+"</tbody>";
  return billPdf({title:"All Medicine",info:[["Dates",ds.length?dmy(ds[0])+" to "+dmy(ds[ds.length-1]):"..."],["Report Date",dmy(todayISO())]],table:h,sum:[["Entries",F(L.length)],["Total (Rs)",F(L.reduce((a,x)=>a+maRP(x).pr,0))]],file:"All Medicine - "+dmy(todayISO()).replace(/\//g,"-")},t)};
if(typeof renderMedOut==="function"){const _mo=renderMedOut;renderMedOut=function(){const x=_mo.apply(this,arguments);try{
  const all=mbPart==="all",p=maPart(),qb=document.querySelector(".mqbar");$("mbTabAll").setAttribute("aria-selected",all);
  if(all){$("mbTabIn").setAttribute("aria-selected",false);$("mbTabOut").setAttribute("aria-selected",false);["mbDealers","mbWfnWarn"].forEach(i=>{const e=$(i);if(e)e.style.setProperty("display","none","important")});
    ["mbFirst","mbNewBox","moPart"].forEach(i=>{const e=$(i);if(e)e.style.display="none"});if(qb)qb.style.display="none";const r=$("mqRes");if(r)r.style.display="none";p.style.display="flex";maRender()}
  else{p.style.display="none";if(qb)qb.style.display=""}}catch(e){console.log("maErr",e.message)}rmPub();return x}}
$("mbTabAll").addEventListener("click",()=>mbPartSet("all"));
/* ---------- supervisor: بقایا page ---------- */
let rmOn=false,rmEd=null,lastSg="";
function rmPage(){let p=$("vSupRem");if(!p){p=document.createElement("section");p.id="vSupRem";p.dir="ltr";p.setAttribute("aria-label","Remaining medicine");$("vSupMed").after(p);p.addEventListener("click",rmClick)}return p}
function rmNav(){const n=$("smNav");if(!n)return;let b=$("smNavR");if(!b){b=document.createElement("button");b.type="button";b.id="smNavR";b.innerHTML='<i>📦</i><span>بقایا میڈیسن</span>';n.appendChild(b);b.addEventListener("click",()=>rmShow())}
  const on=rmOnNow();b.hidden=!on;document.body.classList.toggle("hprl",on);
  let pr=$("rmPrompt");if(!pr){pr=document.createElement("div");pr.id="rmPrompt";pr.hidden=true;const bn=document.querySelector(".hpsupb");if(bn)bn.after(pr);else $("vDaily").prepend(pr);pr.addEventListener("click",()=>rmShow())}
  const N=on?(rlDoc().items||[]).length:0,w=on?new Set(rmEntries().map(e=>e.rk)).size:0;pr.hidden=!on||rmOn;if(on)pr.innerHTML=`<span>📦 بقایا میڈیسن لکھیں</span><b>${F(w)} / ${F(N)}</b>`;
  if(!on&&rmOn){rmOn=false;rmPage().style.display="none";if(typeof smShow==="function")smShow(false)}}
function rmShow(){rmOn=true;$("vSupMed").style.display="none";$("vDaily").style.display="none";rmPage().style.display="flex";["smNavD","smNavM"].forEach(i=>{const e=$(i);if(e)e.classList.remove("on")});const b=$("smNavR");if(b)b.classList.add("on");rmRender();rmNav();scrollTo(0,0)}
if(typeof smShow==="function"){const _ss=smShow;smShow=function(){rmOn=false;const p=$("vSupRem");if(p)p.style.display="none";const b=$("smNavR");if(b)b.classList.remove("on");const x=_ss.apply(this,arguments);try{rmNav()}catch(e){}return x}}
function rmRender(){if(!rmOn)return;const p=rmPage(),rl=rlDoc();if(!rl){p.innerHTML="";return}const I=rl.items||[],E={};rmEntries().forEach(e=>E[e.rk]=e);const w=I.filter(it=>E[it.k]).length;
  p.innerHTML=`<div class="rmtiles"><div><small>Medicines</small><b>${F(I.length)}</b></div><div><small>Written</small><b>${F(w)}</b></div><div><small>Left to write</small><b>${F(I.length-w)}</b></div></div><div class="rmcard">`+
    I.map(it=>{const e=E[it.k];return `<div class="rmi"><div class="nm"><b>${esc(it.name)}</b><i>${[it.trad,it.src,it.dates].filter(Boolean).map(esc).join(" · ")}</i></div><span class="q">${esc(it.qty||"...")}</span><button type="button" class="rmb${e?" ok":""}" data-rk="${esc(it.k)}">${e?`بقایا<bdi dir="ltr">${esc(e.qty)}</bdi>`:"بقایا لکھیں"}</button></div>`+
      (rmEd===it.k?`<div class="rmed" dir="ltr"><input id="rmIn" inputmode="text" maxlength="30" value="${e?esc(e.qty):""}" placeholder="e.g. 2 ${esc(it.ut||"Kg")}"><button type="button" class="sv" data-rs="${esc(it.k)}">✓ Save</button>${e?`<button type="button" class="dl" data-rd="${esc(e.id)}">✕</button>`:`<button type="button" class="cx" data-rc="1">✕</button>`}</div>`:"")}).join("")+`</div><div class="toast" id="rmToast" role="status"></div>`;
  const i=$("rmIn");if(i){i.focus();i.addEventListener("keydown",ev=>{if(ev.key==="Enter"){ev.preventDefault();const b=p.querySelector("[data-rs]");if(b)b.click()}})}}
async function rmClick(ev){const b=ev.target.closest("button");if(!b||!db)return;const rl=rlDoc();if(!rl)return;
  if(b.dataset.rk){rmEd=rmEd===b.dataset.rk?null:b.dataset.rk;rmRender();return}
  if(b.dataset.rc){rmEd=null;rmRender();return}
  if(b.dataset.rd){b.disabled=true;try{await db.doc("supmed/"+b.dataset.rd).delete()}catch(e){}rmEd=null;rmRender();return}
  if(b.dataset.rs){const it=(rl.items||[]).find(x=>x.k===b.dataset.rs);if(!it)return;let v=$("rmIn").value.trim().replace(/\s+/g," ");
    if(!/\d/.test(v)){toast("rmToast","مقدار اور یونٹ لکھیں، جیسے 2 "+(it.ut||"Kg"),true);$("rmIn").focus();return}
    if(!/[^\d.,\s]/.test(v)&&it.ut)v=v+" "+it.ut;
    const id="rm_"+flockId+"_"+it.k,ex=supmeds.find(x=>x.id===id),now=new Date().toISOString();b.disabled=true;
    try{await db.doc("supmed/"+id).set({kind:"left",rk:it.k,name:it.name,trad:it.trad||"",qty:v,src:it.src||"",party:"",date:todayISO(),flock:flockId||null,createdAt:ex&&ex.createdAt||now,updatedAt:now});rmEd=null}catch(e){toast("rmToast","سیو نہیں ہو سکا۔",true)}
    b.disabled=false;rmRender()}}
if(typeof renderSupMed==="function"){const _rs=renderSupMed;renderSupMed=function(){const x=_rs.apply(this,arguments);try{if(HPMODE==="sup"){rmNav();rmRender()}else{if(mbPart==="all")maRender();const sg=JSON.stringify(rmEntries().map(e=>e.id+e.updatedAt)),fb=$("fcBox"),ae=document.activeElement;if(sg!==lastSg){lastSg=sg;if(fb&&!fb.hidden&&window.lmBox&&!(ae&&fb.contains(ae)))lmBox()}}rmPub()}catch(e){console.log("rmErr",e.message)}return x}}
setInterval(()=>{try{if(HPMODE==="sup")rmNav();else rmPub()}catch(e){}},4000);
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
/* v1.31 table heading stays (her 2026-12-01): phone lists fill the screen above the bottom tabs; when the list starts scrolling, the page brings the list to the top so its heading row stays visible until the list ends. */
(function(){

const mq=matchMedia("(max-width:999px)");
function navH(){const n=document.querySelector(".topnav");const h=n&&getComputedStyle(n).display!=="none"?n.getBoundingClientRect().height:0;document.documentElement.style.setProperty("--hpnavh",Math.round(h)+"px")}
addEventListener("resize",navH);setTimeout(navH,1500);setTimeout(navH,5000);
/* v1.32 (her 2026-12-01 19:10): the heading row stays WHERE IT IS (no jump to the top); the list is cut to end just above the bottom tabs, so it scrolls under its heading until its last row */
let raf=0;function fit(){raf=0;if(!mq.matches)return;const nb=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hpnavh"))||76,H=innerHeight-nb-6;
  document.querySelectorAll(".tablewrap").forEach(w=>{if(!w.offsetParent||w.closest("#spDayBox"))return;const t=w.getBoundingClientRect().top;if(t>=H||t<-40)return;const m=Math.max(220,Math.round(H-Math.max(t,0)));if(Math.abs((parseFloat(w.style.maxHeight)||0)-m)>2)w.style.maxHeight=m+"px"})}
const q=()=>{if(!raf)raf=requestAnimationFrame(fit)};addEventListener("scroll",q,{passive:true});addEventListener("resize",q);document.addEventListener("click",()=>setTimeout(q,300),true);setInterval(q,1500);
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
/* v1.31 feed tab shows own record only (her 2026-12-01): In tab = In Feed Record, Out tab = Out Feed Record; search still shows In+Out together. */
(function(){
function hd(w){let e=w&&w.previousElementSibling;while(e&&e.tagName!=="H2")e=e.previousElementSibling;return e}
function fix(){const a=document.getElementById("fdTable"),b=document.getElementById("fdTableOut");if(!a||!b)return;const out=fdKind==="out";
  [[a.parentElement,!out],[b.parentElement,out]].forEach(([w,show])=>{[w,hd(w)].forEach(e=>{if(!e)return;if(show)e.style.removeProperty("display");else e.style.setProperty("display","none","important")})})}
if(typeof renderFeed==="function"){const _r=renderFeed;renderFeed=function(){const x=_r.apply(this,arguments);try{fix()}catch(e){console.log("fdtab",e.message)}return x}}
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
/* v1.31 sup sold sync: the farm's day doc keeps 'sold' equal to what the farm shows (sale written after the day was saved),
   so the supervisor's phone (reads stored sold) takes out every sale. */
(function(){const done={};
function sync(){try{if(typeof HPMODE==="undefined"||HPMODE!=="farm"||(typeof canWrite!=="undefined"&&!canWrite))return;if(!flockId||!days||!days.length)return;
  if(typeof liveFlock!=="undefined"&&liveFlock&&flockId!==liveFlock)return;
  days.forEach(d=>{if(!(d.avgW>0))return;const v=soldOf(d);if(v===(d.sold||0))return;const k=flockId+"_"+d.day+"_"+v;if(done[k])return;done[k]=1;
    db.doc("flocks/"+flockId+"/days/"+String(d.day).padStart(3,"0")).set({sold:v},{merge:true}).catch(e=>console.log("supsold",e.message))})}catch(e){console.log("supsold",e.message)}}
if(typeof render==="function"){const _r=render;render=function(){const x=_r.apply(this,arguments);setTimeout(sync,300);return x}}
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
/* v1.31 Material: medicine entries marked Material are General Spendings (auto rows, read-only there). */
(function(){

window.matMerge=function(){try{const nmd=id=>(dealers||[]).some(d=>d.id===id&&d.nomed),dn=id=>{const d=(dealers||[]).find(x=>x.id===id);return d?d.name:(id===MB_STORE.id?"Store":"")};
  spends=spends.filter(x=>!x.virt).concat(medbuys.filter(x=>x.name&&x.mat&&!nmd(x.dealer)).map(x=>({id:"mat_"+x.id,virt:true,mb:x.id,date:x.date,desc:x.name,qty:x.qty||"",cp:(dn(x.dealer)||"Medicine")+" · Material",amount:x.price||0,seq:100000+(x.seq||0),shed:"s1",flock:x.flock,createdAt:x.createdAt}))).concat((typeof medouts!=="undefined"?medouts:[]).filter(x=>x.name&&x.mat&&!x.baq&&x.price).map(x=>({id:"mato_"+x.id,virt:true,mo:x.id,date:x.date,desc:x.name,qty:x.qty||"",cp:"Material Out"+(x.to?" · "+x.to:""),amount:-x.price,seq:100000+(x.seq||0),shed:"s1",flock:x.flock,createdAt:x.createdAt})))}catch(e){console.log("matMerge",e.message)}};
if(typeof renderSpend==="function"){const _r=renderSpend;renderSpend=function(){const x=_r.apply(this,arguments);try{document.querySelectorAll('#spTable tr[data-sp^="mat_"]').forEach(r=>r.classList.add("matrow"));document.querySelectorAll('#spTable tr[data-sp^="mato_"]').forEach(r=>r.classList.add("matout"))}catch(e){}return x}}
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
/* v1.31 spday: all spendings of the chosen day/week in one table inside the day-summary sheet */
(function(){

const dm=d=>{const p=String(d||"").split("-");return p.length===3?p[2]+"/"+p[1]+"/"+p[0].slice(2):d};
function rows(ds){const g=(typeof spends!=="undefined"?spends:[]).filter(x=>x.type!=="break"&&ds.has(x.date)).map(x=>({k:"sp:"+x.id,id:x.id,a:"sp",date:x.date,sec:x.virt?"m":"g",d:x.desc||"",sub:x.virt?String(x.cp||"").replace(/ · Material$/,""):[x.qty,x.cp].filter(v=>v&&v!=="...").join(" · "),amt:+x.amount||0,seq:x.seq||0}));
  const u=(typeof sups!=="undefined"?sups:[]).filter(x=>x.type!=="break"&&ds.has(x.date)).map(x=>({k:"su:"+x.id,id:x.id,a:"su",date:x.date,sec:"s",d:x.cp||"Supervisor",sub:x.via||"",amt:+x.amount||0,seq:x.seq||0}));
  return g.concat(u).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.sec<b.sec?-1:a.sec>b.sec?1:a.seq-b.seq)}
const SN={g:"General",m:"Material",s:"Advance"},SNP={g:"General",m:"Material",s:"Supervisor Advance"};
window.spDayShow=function(ds,label,back){const L=$("hpDayL"),M=$("hpDayM");if(!L)return;const R=rows(ds),tot=R.reduce((a,x)=>a+x.amt,0),one=ds.size===1;
  if(M)M.style.display="none";
  L.innerHTML=`<div id="spDayBox"><h3>💵 خرچ</h3><div class="dts">${(()=>{const dd=[...ds].sort();return one?dm(dd[0]):dm(dd[0])+" – "+dm(dd[dd.length-1])})()}</div><div class="tablewrap"><table id="spDayT"><colgroup>${one?"":'<col class="cd">'}<col class="cs"><col><col class="ca"></colgroup><thead><tr>${one?"":"<th>Date</th>"}<th>Section</th><th>Description</th><th class="amt">Rs</th></tr></thead><tbody>`+
   (R.map(x=>`<tr data-k="${esc(x.k)}">${one?"":`<td>${dm(x.date).slice(0,5)}</td>`}<td><span class="sec ${x.sec}">${SN[x.sec]}</span></td><td>${esc(x.d)}${x.sub?`<span class="sub">${esc(x.sub)}</span>`:""}</td><td class="amt">${x.amt?F(x.amt):"..."}</td></tr>`).join("")||`<tr><td colspan="4">No spendings.</td></tr>`)+
   (R.length?`<tr class="tot"><td colspan="${one?2:3}">Total (Rs) · ${F(R.length)} entr${R.length>1?"ies":"y"}</td><td class="amt">${F(tot)}</td></tr>`:"")+`</tbody></table></div>
   <div class="row2"><button type="button" class="ghost" id="spDayBack">‹ خلاصہ</button><button type="button" class="save" id="spDayPdf">⬇ Download PDF</button></div></div>`;
  $("spDayBack").onclick=e=>{e.stopPropagation();if(M)M.style.display="";back()};
  $("spDayPdf").onclick=e=>{e.stopPropagation();const h=`<thead><tr><th>Sr</th><th>Date</th><th>Section</th><th>Description</th><th>Rs</th></tr></thead><tbody>`+R.map((x,i)=>`<tr><td>${i+1}</td><td>${dmy(x.date)}</td><td>${SNP[x.sec]}</td><td>${esc(x.d)}${x.sub?" · "+esc(x.sub):""}</td><td>${x.amt?F(x.amt):"..."}</td></tr>`).join("")+"</tbody>";
    const dd=[...ds].sort();billPdf({title:"Spendings · "+(one?dmy(dd[0]):dmy(dd[0])+" to "+dmy(dd[dd.length-1])),info:[["Dates",one?dmy(dd[0]):dmy(dd[0])+" to "+dmy(dd[dd.length-1])],["Report Date",dmy(todayISO())]],table:h,sum:[["Entries",F(R.length)],["Total (Rs)",F(tot)]],file:"Spendings - "+dmy(dd[0]).replace(/\//g,"-")},(m,er)=>{try{toast("spToast",m,er)}catch(_){}})};
  L.querySelectorAll("#spDayT tr[data-k]").forEach(tr=>tr.onclick=e=>{e.stopPropagation();const x=R.find(y=>y.k===tr.dataset.k);if(!x)return;$("hpDay").hidden=true;if(M)M.style.display="";
    try{spPart=x.a==="su"?"sup":"gen"}catch(_){}const nav=$("navSpend");if(nav)nav.click();
    setTimeout(()=>{try{renderSpend()}catch(_){}hpKeepSet([x.k]);const r=document.querySelector(`tr[data-${x.a}="${CSS.escape(x.id)}"]`);if(r){r.scrollIntoView({behavior:"smooth",block:"center"});r.classList.remove("hpflash");void r.offsetWidth;r.classList.add("hpflash")}},300)});
};
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
(function(){const nav=document.querySelector(".topnav");if(!nav)return;
 const m=document.getElementById("navMain");if(m&&!m.querySelector(".nvlogo")){const i=document.createElement("img");i.className="nvlogo";i.src="img/logo-192.png";i.alt="";m.appendChild(i);m.setAttribute("aria-label","Main")}
 if(!document.getElementById("navRates")){const b=document.createElement("button");b.type="button";b.id="navRates";b.className="en";b.setAttribute("aria-selected","false");
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-6"/></svg><span class="tl">Rates</span>';
  b.addEventListener("click",()=>{window.hpRatesOpen?window.hpRatesOpen():location.href="rates.html"});nav.appendChild(b)}
 const upd=()=>document.documentElement.classList.toggle("hprates",(HPMODE==="ro"&&!!(window.hpMR&&window.hpMR.rv))||(HPMODE==="farm"&&farmRates));addEventListener("hpmr",upd);
 const old=mkBar;mkBar=function(){upd();return old.apply(this,arguments)};upd();
 const sm=document.getElementById("smNav");if(sm){const g=id=>{const x=document.querySelector("#"+id+" svg");return x?x.outerHTML:""};
  const d=sm.querySelector("#smNavD i"),md=sm.querySelector("#smNavM i");if(d)d.innerHTML=g("navDaily");if(md)md.innerHTML=g("navMed")}
})();

}catch(e){setTimeout(()=>{throw e})}
;

/* ---------- v1.26.59 supervisor: فیڈ page (view only, no rate / price) ---------- */
let sfOn=false,sfKind="in";
function sfPage(){let p=$("vSupFeed");if(!p){p=document.createElement("section");p.id="vSupFeed";p.dir="ltr";p.setAttribute("aria-label","Feed");$("vSupMed").after(p);
  p.addEventListener("click",e=>{const t=e.target.closest("[data-sfk]");if(t){sfKind=t.dataset.sfk;sfRender()}})}return p}
function sfHide(){sfOn=false;const p=$("vSupFeed");if(p)p.style.display="none";const b=$("smNavF");if(b)b.classList.remove("on")}
function sfShow(){sfOn=true;["vSupMed","vDaily","vSupRem"].forEach(i=>{const e=$(i);if(e)e.style.display="none"});sfPage().style.display="flex";
  ["smNavD","smNavM","smNavR"].forEach(i=>{const e=$(i);if(e)e.classList.remove("on")});$("smNavF").classList.add("on");if(typeof rmOn!=="undefined")rmOn=false;sfRender();scrollTo(0,0)}
function sfRender(){if(!sfOn)return;const p=sfPage(),B=v=>F(Math.round((+v||0)*100)/100),dot=v=>v?esc(v):"...";
  const ins=feeds.filter(x=>x.kind!=="out"),outs=feeds.filter(x=>x.kind==="out"),sum=a=>a.reduce((t,x)=>t+(+x.bags||0),0),ti=sum(ins),to=sum(outs);
  const L=(sfKind==="out"?outs:ins).slice().sort((a,b)=>(a.date||"").localeCompare(b.date||"")||(a.seq||0)-(b.seq||0));
  const types=[...new Set(feeds.map(x=>x.type||""))].sort();
  p.innerHTML=`<div class="rmtiles"><div><small>Total In</small><b>${B(ti)}</b><span>bags</span></div><div><small>Total Out</small><b>${B(to)}</b><span>bags</span></div><div><small>Balance</small><b>${B(ti-to)}</b><span>bags</span></div></div>
  <div class="sftabs" role="tablist"><button type="button" data-sfk="in" class="${sfKind!=="out"?"on":""}">In Feed</button><button type="button" data-sfk="out" class="${sfKind==="out"?"on":""}">Out Feed</button></div>
  <div class="rmcard"><h3>${sfKind==="out"?"Out Feed Record":"In Feed Record"}</h3><div class="tablewrap"><table class="sft"><thead><tr><th>Date</th><th class="r">Bags</th><th>Type</th><th>${sfKind==="out"?"Name":"Company / Source"}</th><th>${sfKind==="out"?"Location":"Location"}</th></tr></thead><tbody>
  ${L.length?L.map(x=>`<tr><td>${x.date?dmy(x.date):"..."}</td><td class="r">${B(x.bags)}</td><td>${dot(x.type)}</td><td>${dot(x.name)}</td><td>${dot(x.loc)}</td></tr>`).join("")+`<tr class="tot"><td>Total (${F(L.length)})</td><td class="r">${B(sum(L))}</td><td colspan="3"></td></tr>`:`<tr><td colspan="5" class="sfe">No entry yet</td></tr>`}</tbody></table></div></div>
  ${types.length?`<div class="rmcard"><h3>Feed by Type</h3><div class="tablewrap"><table class="sft"><thead><tr><th>Type</th><th class="r">In</th><th class="r">Out</th><th class="r">Balance</th></tr></thead><tbody>
  ${types.map(t=>{const i=sum(ins.filter(x=>(x.type||"")===t)),o=sum(outs.filter(x=>(x.type||"")===t));return `<tr><td>${dot(t)}</td><td class="r">${B(i)}</td><td class="r">${B(o)}</td><td class="r">${B(i-o)}</td></tr>`}).join("")}
  <tr class="tot"><td>Total</td><td class="r">${B(ti)}</td><td class="r">${B(to)}</td><td class="r">${B(ti-to)}</td></tr></tbody></table></div></div>`:""}`}
if(HPMODE==="sup"&&$("smNav")){const b=document.createElement("button");b.type="button";b.id="smNavF";b.innerHTML='<i>🌾</i><span>فیڈ</span>';const r=$("smNavR");if(r)r.before(b);else $("smNav").appendChild(b);b.addEventListener("click",sfShow);
  if(typeof smShow==="function"){const _s=smShow;smShow=function(){sfHide();return _s.apply(this,arguments)}}
  if(typeof rmShow==="function"){const _r=rmShow;rmShow=function(){sfHide();return _r.apply(this,arguments)}}}

;
try{(function(){const sup=()=>{const w=document.getElementById("wSup");return w&&!w.hidden};
function set(h,open){const f=document.getElementById(h.dataset.f);if(!f)return;f.hidden=!open;h.classList.toggle("on",open);h.querySelector(".hpch").textContent=open?"▲ بند کریں":(h.dataset.f==="fcrForm"?"✏️ ہفتہ کا وزن":"✏️ معلومات")}
function init(){document.querySelectorAll(".hpxh").forEach(h=>{if(h.dataset.ok)return;h.dataset.ok=1;const c=document.createElement("span");c.className="hpch";h.prepend(c);set(h,false);h.setAttribute("role","button");h.tabIndex=0;
 const go=()=>{if(document.documentElement.classList.contains("hpro"))return;const o=document.getElementById(h.dataset.f).hidden;set(h,o);if(o){const i=document.getElementById(h.dataset.f).querySelector("input,select");if(i)i.focus({preventScroll:true})}};
 h.addEventListener("click",go);h.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})});
 const w=document.getElementById("wSup");if(w)new MutationObserver(()=>{if(sup()){const h=document.querySelector('.hpxh[data-f="fcrForm"]');if(h)set(h,true)}}).observe(w,{attributes:true,attributeFilter:["hidden"]})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init()})();
}catch(e){setTimeout(()=>{throw e})}
;
try{
(()=>{
const $f=id=>document.getElementById(id);
window.frRecv=[];window.frAcc=[];
const frNew=()=>!!flock&&!!flockId&&((+((flock.raw||{}).no)||0)>=3||String(flock.start||"")>"2026-12-02");
const frOn=window.frOn=()=>HPMODE==="farm"&&/گڑیانوال|bagri/i.test(typeof shedNm!=="undefined"?shedNm:"")&&frNew();
window.frSet=id=>{if(!frOn())return {};const c=!!$f(id).checked,a=$f(id+"A"),v=c&&a?Math.round(mNum(a.value)||0):0;return {fr:c,frAmt:v>0?v:null}}; /* v1.26.93 frAmt = Farhan part (empty = full amount) */
let frMode=false,frEdit=null,frSure=false;
function sw(id,before){const l=document.createElement("label");l.className="frsw";l.innerHTML=`<span>👤 Farhan</span><input type="checkbox" id="${id}" checked>`;before.before(l);
  const a=document.createElement("input");a.id=id+"A";a.className="fram";a.setAttribute("inputmode","decimal");a.placeholder="Rs";l.querySelector("span").after(a);
  ["click","mousedown","touchstart"].forEach(ev=>a.addEventListener(ev,e=>e.stopPropagation()));a.addEventListener("click",e=>e.preventDefault(),true);
  const syn=()=>{a.style.visibility=!$f(id).checked?"hidden":""};$f(id).addEventListener("change",syn);l._syn=syn;return l}
function init(){
  const spCard=$f("spSave").closest("section.card"),suCard=$f("suSave").closest("section.card");
  const s1=sw("spFr",$f("spDate").closest("label")),s2=sw("suFr",$f("suDate").closest("label"));
  const seg=document.createElement("div");seg.className="frseg";seg.innerHTML='<button type="button" id="frSegS" aria-pressed="true">Spending</button><button type="button" id="frSegR" aria-pressed="false">Received Amount</button>';
  spCard.querySelector(".dayhead").after(seg);
  const fm=document.createElement("div");fm.id="frForm";
  fm.innerHTML=`<label for="frDate">Date<input id="frDate" type="date" class="txt"></label>
<label for="frAmt">Received Amount (Rs)<input id="frAmt" class="txt" inputmode="decimal" placeholder="e.g. 50000"></label>
<label for="frSrc">Source<span class="sugw"><input id="frSrc" class="txt" maxlength="80" autocomplete="off" placeholder="e.g. Bagri Farm, Bank, Cash"><span class="sug" id="sgFrSrc" role="listbox" hidden></span></span></label>
<div class="row"><button class="save" id="frSave" type="button">Save</button><button class="ghost" id="frCancel" type="button" hidden>Cancel edit</button><button class="ghost" id="frDel" type="button" hidden>Delete</button></div>`;
  seg.after(fm);
  try{attachSug($f("frSrc"),$f("sgFrSrc"),"frSrc")}catch(e){}
  const led=document.createElement("section");led.className="card";led.id="frLed";led.hidden=true;led.setAttribute("aria-label","Farhan account");
  led.innerHTML='<div class="frhd"><h2 class="en">👤 Farhan · Account</h2><span class="frbt"><button type="button" class="ghost" id="frAddR">+ Received</button><button type="button" class="ghost" id="frAddX">+ Account Entry</button><button type="button" class="ghost ur" id="frSet" hidden>حساب برابر</button></span></div>'+
  '<div id="fxForm" hidden><b id="fxTi"></b><label for="fxDate">Date<input id="fxDate" type="date" class="txt"></label><label for="fxDesc">Description<span class="sugw"><input id="fxDesc" class="txt" maxlength="120" autocomplete="off"><span class="sug" id="sgFxDesc" role="listbox" hidden></span></span></label><label for="fxSrc" id="fxSrcL">Source<span class="sugw"><input id="fxSrc" class="txt" maxlength="80" autocomplete="off" placeholder="Name"><span class="sug" id="sgFxSrc" role="listbox" hidden></span></span><select id="fxVia" aria-label="Via"><option>Cash</option><option>EasyPaisa</option><option>Jazz Cash</option><option>Bank</option></select></label><label for="fxAmt">Amount (Rs)<input id="fxAmt" class="txt" inputmode="decimal"></label><div class="frow" id="fxNxRow" hidden><span class="ur">اگلا فلاک</span><button class="ghost" id="fxNx" type="button" aria-pressed="false" style="min-width:110px">Off</button></div>'+
  '<div class="row"><button class="save" id="fxSave" type="button">Save</button><button class="ghost" id="fxCancel" type="button">Cancel</button><button class="ghost" id="fxDel" type="button" hidden>Delete</button></div><p class="toast" id="fxToast" role="status"></p></div>'+
  '<div class="frt"><div><small>Received</small><b class="num pl" id="frR">0</b></div><div><small>Farm Spent</small><b class="num mi" id="frS">0</b></div><div><small>Account Spent</small><b class="num mi" id="frX">0</b></div><div><small>Balance</small><b class="num" id="frB">0</b></div></div><div class="row spbar frqbar" style="gap:6px;align-items:center"><input id="frQ" class="txt" type="search" autocomplete="off" placeholder="Search (description, source, via, amount)" style="flex:1"><span id="frDR" hidden><small>From</small><input id="frD1" type="date"><small>To</small><input id="frD2" type="date"></span><button class="spcal" id="frCal" type="button" aria-pressed="false" aria-label="Search by dates">📅</button></div><div class="frqs" id="frQS" hidden></div><div class="tablewrap"><table id="frTab" class="fdt"></table></div><button class="save pdfbtn" id="frQPdf" type="button" hidden>⬇ Download Search PDF</button><div class="toast pdftoast" id="frQToast" role="status"></div><section id="frNxBox" class="card nxbox" hidden><h2 class="en">Next Flock · <span class="ur">اگلا فلاک</span></h2><div class="tablewrap"><table id="frNxT" class="fdt"></table></div></section>';
  $f("spTable").closest("section").after(led);
  const setMode=m=>{frMode=m;spCard.classList.toggle("frrecv",m);$f("frSegS").setAttribute("aria-pressed",!m);$f("frSegR").setAttribute("aria-pressed",m);if(m&&!frEdit)rFill(null)};
  $f("frSegS").onclick=()=>{frEdit=null;setMode(false)};$f("frSegR").onclick=()=>{if(spEdit){spEdit=null;spFill(null);renderSpend()}setMode(true)};
  window.frSetMode=setMode;
  /* v1.26.93 Farhan account entries (type frx): not farm spending, only minus Farhan balance */
  let fxEdit=null,fxSure=false,fxK="x",fxNxOn=false;const fxNxDraw=()=>{const r=$f("fxNxRow"),b=$f("fxNx");r.hidden=!(typeof nfOn==="function"&&nfOn());b.textContent=fxNxOn?"On":"Off";b.className=fxNxOn?"save":"ghost";b.setAttribute("aria-pressed",fxNxOn)};
  const fxShow=(x,k)=>{fxNxOn=!!(x&&x.nextFl);fxNxDraw();fxK=k||"x";fxEdit=x?x.id:null;fxSure=false;$f("fxForm").hidden=false;$f("fxTi").textContent=(x?"Edit ":"")+(fxK==="r"?"Received":"Account Entry");$f("fxDesc").closest("label").hidden=fxK==="r";$f("fxSrcL").hidden=fxK!=="r";$f("fxSrc").value=x&&x.src||"";$f("fxVia").value=x&&x.via||"Cash";$f("fxDate").value=x?x.date:todayISO();$f("fxDesc").value=x&&x.desc||"";$f("fxAmt").value=x&&x.amount?x.amount:"";$f("fxDel").hidden=!x;$f("fxDel").textContent="Delete";$f("fxToast").textContent=""};
  const fxHide=()=>{fxEdit=null;$f("fxForm").hidden=true};
  try{attachSug($f("fxDesc"),$f("sgFxDesc"),"fxDesc");attachSug($f("fxSrc"),$f("sgFxSrc"),"frSrc")}catch(e){}
  $f("frAddX").onclick=()=>{fxShow(null,"x");$f("fxDesc").focus()};
  $f("frAddR").onclick=()=>{fxShow(null,"r");$f("fxAmt").focus()};
  /* v1.26.105 settle: form opens prefilled with the left balance; Save makes balance 0 (her pick) */
  $f("frSet").onclick=()=>{const B=Math.round(window.frBal||0);if(!B)return;if(B>0){fxShow(null,"x");$f("fxDesc").value="حساب برابر"}else{fxShow(null,"r");$f("fxSrc").value="حساب برابر"}$f("fxAmt").value=Math.abs(B);$f("fxTi").textContent=B>0?"حساب برابر · Farhan returns":"حساب برابر · Paid to Farhan"};
  $f("fxCancel").onclick=fxHide;$f("fxNx").onclick=()=>{fxNxOn=!fxNxOn;fxNxDraw()};
  $f("fxSave").onclick=async()=>{const R_=fxK==="r",date=$f("fxDate").value,desc=$f("fxDesc").value.trim(),src=$f("fxSrc").value.trim(),amount=Math.round(mNum($f("fxAmt").value)||0);
    if(!date||!amount||(!R_&&!desc)){toast("fxToast",R_?"Date and Amount are required.":"Date, Description and Amount are required.",true);return}if(!db)return;
    const id=fxEdit||((R_?"fr":"fx")+Date.now().toString(36)+Math.random().toString(36).slice(2,6)),old=fxEdit?(R_?frRecv:frAcc).find(x=>x.id===fxEdit):null;
    const nx=typeof nfOn==="function"&&nfOn()?{nextFl:fxNxOn}:{};const via=$f("fxVia").value||"Cash",data=R_?{...nx,type:"recv",date,amount,src,via,fr:true,shed:"s1",flock:flockId,createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}:{...nx,type:"frx",date,desc,amount,fr:true,shed:"s1",flock:flockId,createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
    $f("fxSave").disabled=true;const ok=await write(db.doc("spendings/"+id),data);$f("fxSave").disabled=false;
    if(ok){fxHide();toast("spToast",(old?"Updated: ":"Saved: ")+(R_?"Received":desc)+" · "+rs(amount))}else toast("fxToast","Could not save. Please try again.",true)};
  $f("fxDel").onclick=async()=>{if(!fxEdit)return;if(!fxSure){fxSure=true;$f("fxDel").textContent="Yes, delete";return}
    try{await db.doc("spendings/"+fxEdit).delete();fxHide();toast("spToast","Deleted.")}catch(e){toast("fxToast","Could not delete.",true)}};
  $f("frNxBox").addEventListener("click",e=>{const t=e.target.closest("tr[data-nf]");if(!t||!canWrite||HPMODE==="ro")return;const x=frRecv.find(y=>y.id===t.dataset.nf)||frAcc.find(y=>y.id===t.dataset.nf);if(x)fxShow(x,x.type==="recv"?"r":"x")});
  $f("frTab").addEventListener("click",e=>{const t=e.target.closest("tr[data-fx],tr[data-fr]");if(!t||!canWrite||HPMODE==="ro")return;if(t.dataset.fr){const x=frRecv.find(y=>y.id===t.dataset.fr);if(x)fxShow(x,"r");return}const x=frAcc.find(y=>y.id===t.dataset.fx);if(x)fxShow(x,"x")});
  const rFill=x=>{$f("frDate").value=x?x.date:todayISO();$f("frAmt").value=x&&x.amount?x.amount:"";$f("frSrc").value=x&&x.src||"";$f("frCancel").hidden=$f("frDel").hidden=!x;frSure=false;$f("frDel").textContent="Delete";$f("spTitle").textContent=x?"Edit Received Amount":"General Spendings"};
  window.frFill=rFill;
  $f("frSave").onclick=async()=>{const date=$f("frDate").value,amount=mNum($f("frAmt").value),src=$f("frSrc").value.trim();
    if(!date||!amount){toast("spToast","Date and Received Amount are required.",true);return}if(!db)return;
    const id=frEdit||("fr"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)),old=frEdit?frRecv.find(x=>x.id===frEdit):null;
    const data={type:"recv",date,amount,src,fr:true,shed:"s1",flock:flockId,createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
    $f("frSave").disabled=true;const ok=await write(db.doc("spendings/"+id),data);$f("frSave").disabled=false;
    if(ok){toast("spToast",(frEdit?"Updated: ":"Saved: Received ")+rs(amount)+(src?" · "+src:""));frEdit=null;rFill(null)}else toast("spToast","Could not save. Please try again.",true)};
  $f("frCancel").onclick=()=>{frEdit=null;rFill(null);toast("spToast","")};
  $f("frDel").onclick=async()=>{if(!frEdit)return;if(!frSure){frSure=true;$f("frDel").textContent="Yes, delete";return}
    try{await db.doc("spendings/"+frEdit).delete();toast("spToast","Deleted.");frEdit=null;rFill(null)}catch(e){toast("spToast","Could not delete.",true)}};
  $f("spTable").addEventListener("dblclick",e=>{const t=e.target.closest("tr[data-fr]");if(!t||!canWrite||HPMODE==="ro")return;const x=frRecv.find(y=>y.id===t.dataset.fr);if(!x)return;frEdit=x.id;setMode(true);rFill(x);toast("spToast","Editing: change and Save, or Delete.");spCard.scrollIntoView({behavior:"smooth",block:"start"})});
  const oSF=spFill;spFill=function(x){if(x&&frMode){frEdit=null;window.frSetMode(false)}oSF(x);const c=$f("spFr");if(c)c.checked=x?!!x.fr:true;const a=$f("spFrA");if(a)a.value=x&&x.frAmt?x.frAmt:"";s1._syn()};
  const oUF=suFill;suFill=function(x){oUF(x);const c=$f("suFr");if(c)c.checked=x?!!x.fr:true;const a=$f("suFrA");if(a)a.value=x&&x.frAmt?x.frAmt:"";s2._syn()};
  const oRS=renderSpend;renderSpend=function(){const r=oRS.apply(this,arguments);try{post()}catch(e){console.log("fr",e.message)}return r};
  const oRU=renderSup;renderSup=function(){const r=oRU.apply(this,arguments);try{postSu()}catch(e){}return r};
  setInterval(()=>{const on=frOn();s1.hidden=s2.hidden=!on;seg.hidden=true;if(frMode)setMode(false);s1._syn();s2._syn();if(!on&&frMode)setMode(false);if(view==="spend"&&led.hidden===on)try{post()}catch(e){}},800);
}
function ledger(){const L=[...frRecv.filter(x=>!x.nextFl).map(x=>({date:x.date,c:x.createdAt||"",d:"Received",sub:[x.src,x.via].filter(Boolean).join(" · "),a:x.amount||0,k:"r",id:x.id})),
  ...frAcc.filter(x=>!x.nextFl).map(x=>({date:x.date,c:x.createdAt||"",d:x.desc||"",sub:"",a:-(x.amount||0),k:"x",id:x.id})),
  ...spends.filter(x=>x.fr&&x.type!=="break"&&!x.virt).map(x=>({date:x.date,c:x.createdAt||"",d:x.desc||"",sub:x.cp||"",a:-(x.frAmt>0?x.frAmt:(x.amount||0)),na:!x.amount&&!(x.frAmt>0),k:"s"})),
  ...sups.filter(x=>x.fr&&x.type!=="break").map(x=>({date:x.date,c:x.createdAt||"",d:"Supervisor Advance",sub:x.cp||"",a:-(x.frAmt>0?x.frAmt:(x.amount||0)),na:!x.amount&&!(x.frAmt>0),k:"u"}))]
  .sort((a,b)=>(a.date||"").localeCompare(b.date||"")||a.c.localeCompare(b.c));
  /* v1.26.105: balance left in earlier flocks comes in as the first line "Previous Balance" (her ask) */
  try{const o=frOpen();if(o)L.unshift({date:(flock&&flock.start)||"",c:"",d:"Previous Balance"+(o.no?" (Flock "+o.no+")":""),sub:"",a:o.a,k:"o"})}catch(e){}
  let b=0;L.forEach(x=>{b+=x.a;x.bal=b});return L}
function frOwn(fid){let b=0,n=0;(window.RAW&&RAW.spendings||(typeof RAW!=="undefined"?RAW.spendings:[])||[]).forEach(x=>{if(x.flock!==fid||x.nextFl||!x.fr||x.type==="break"||x.virt)return;n++;b+=x.type==="recv"?(x.amount||0):-(x.type==="frx"?(x.amount||0):(x.frAmt>0?x.frAmt:(x.amount||0)))});
  ((typeof RAW!=="undefined"&&RAW.supervisor)||[]).forEach(x=>{if(x.flock!==fid||x.nextFl||!x.fr||x.type==="break"||x.kind==="cp")return;n++;b-=x.frAmt>0?x.frAmt:(x.amount||0)});return {b,n}}
function frOpen(){if(!flockId||typeof allFlocks==="undefined")return null;const cur=allFlocks.find(f=>f.id===flockId);if(!cur)return null;
  const prev=allFlocks.filter(f=>f.id!==flockId&&String(f.start||"")<String(cur.start||""));let a=0,n=0,no="";prev.forEach(f=>{const r=frOwn(f.id);if(r.n){a+=r.b;n+=r.n;no=f.no||no}});return n?{a:Math.round(a),no}:null}
window.frLedger=ledger;
function nxBox(){const b=$f("frNxBox");if(!b)return;const L=[...frRecv,...frAcc].filter(x=>x.nextFl).sort((a,c)=>(a.date||"").localeCompare(c.date||""));b.hidden=!L.length||!(typeof nfOn==="function"&&nfOn());if(b.hidden)return;
  $f("frNxT").innerHTML='<thead><tr><th>Date</th><th>Detail</th><th class="amt">Amount</th></tr></thead><tbody>'+L.map(x=>{const r=x.type==="recv";return `<tr data-nf="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="w"><div>${esc(r?"Received":x.desc||"")}${r&&(x.src||x.via)?`<small>${esc([x.src,x.via].filter(Boolean).join(" · "))}</small>`:""}</div></td><td class="num amt ${r?"pl":"mi"}">${(r?"+":"−")+F(x.amount||0)}</td></tr>`}).join("")+"</tbody>"}
function post(){const on=frOn(),led=$f("frLed");led.hidden=!on;try{window.frQBind&&frQBind()}catch(e){}try{nxBox()}catch(e){}
  const tile=$f("spCount"),lab=tile&&tile.previousElementSibling;
  if(!on||!window.frUnlocked){if(lab&&lab.dataset.fr){lab.textContent="Entries";delete lab.dataset.fr}return}
  const L=ledger(),O=L.filter(x=>x.k==="o").reduce((a,x)=>a+x.a,0),R=L.filter(x=>x.a>0&&x.k!=="o").reduce((a,x)=>a+x.a,0),X=0-L.filter(x=>x.k==="x").reduce((a,x)=>a+x.a,0)+0,S=-L.filter(x=>x.a<0&&x.k!=="x"&&x.k!=="o").reduce((a,x)=>a+x.a,0)+0,B=O+R-S-X;
  $f("frAddR").parentNode.hidden=!canWrite||HPMODE==="ro";window.frBal=B;$f("frSet").hidden=!Math.round(B);if(!canWrite||HPMODE==="ro")$f("fxForm").hidden=true;
  if(lab){lab.textContent="Farhan · Balance";lab.dataset.fr=1}tile.textContent=rs(B);
  $f("frR").textContent=F(R);$f("frS").textContent=F(S);$f("frX").textContent=F(X);$f("frB").textContent=F(B);
  const FQ=frQOn()?L.filter(frMatch):null;frQSum(FQ);$f("frTab").innerHTML='<thead><tr><th>Date</th><th>Detail</th><th class="amt">Amount</th><th class="amt">Balance</th></tr></thead><tbody>'+((FQ||L).length?(FQ||L).map(x=>`<tr${x.k==="x"?` class="frx" data-fx="${x.id}"`:x.k==="r"?` class="frr" data-fr="${x.id}"`:""}><td class="num">${dmy(x.date)}</td><td class="w"><div>${esc(x.d)}${x.k==="x"?' <span class="fxtag">Account</span>':""}${x.sub?`<small>${esc(x.sub)}</small>`:""}</div></td><td class="num amt ${x.a>0?"pl":"mi"}">${x.na?"...":(x.a>0?"+":"−")+F(Math.abs(x.a))}</td><td class="num amt">${F(x.bal)}</td></tr>`).join(""):(FQ?'<tr><td colspan="4" class="empty">No matching entries.</td></tr>':'<tr><td colspan="4" class="empty">No entries yet.</td></tr>'))+"</tbody>";
  // colour Farhan rows + show Received rows in the General list (not counted in spendings)
  const tb=$f("spTable").tBodies[0];if(!tb)return;
  tb.querySelectorAll("tr[data-sp]").forEach(r=>{const x=spends.find(y=>y.id===r.dataset.sp);r.classList.remove("frrow")});
  if(typeof spFilter==="function"&&spFilter())return;
  tb.querySelectorAll("tr[data-fr]").forEach(r=>r.remove());if(1){sugData.frSrc=[...new Set(frRecv.map(x=>x.src).filter(Boolean))].sort();sugData.fxDesc=[...new Set(frAcc.map(x=>x.desc).filter(Boolean))].sort();return}const rows=[...tb.querySelectorAll("tr[data-sp]")].filter(r=>!r.classList.contains("brk"));
  frRecv.slice().sort((a,b)=>(a.date||"").localeCompare(b.date||"")).forEach(x=>{const tr=document.createElement("tr");tr.className="frrcv";tr.dataset.fr=x.id;
    tr.innerHTML=`<td class="num">${dmy(x.date)}</td><td class="dsc"><div>Received Amount</div></td><td>...</td><td class="cpc">${esc(x.src||"...")}</td><td class="num amt">+${F(x.amount||0)}</td>`;
    const nx=rows.find(r=>{const y=spends.find(z=>z.id===r.dataset.sp);return y&&(y.date||"")>(x.date||"")});
    if(nx)nx.before(tr);else{const t=tb.querySelector("tr.tot")||null;const tp=tb.querySelector("tr.tp");tb.insertBefore(tr,tp||t)}});
  sugData.frSrc=[...new Set(frRecv.map(x=>x.src).filter(Boolean))].sort();sugData.fxDesc=[...new Set(frAcc.map(x=>x.desc).filter(Boolean))].sort()}
function postSu(){const tb=$f("suTable").tBodies[0];if(!tb)return;tb.querySelectorAll("tr[data-su]").forEach(r=>{const x=sups.find(y=>y.id===r.dataset.su);r.classList.remove("frrow")});if(view==="spend")try{post()}catch(e){}}
/* v1.26.106 Farhan account search (her ask: like spendings search) */
let frDOn=false;const frQv=()=>{const q=$f("frQ");return q?q.value.trim().toLowerCase():""};
function frQOn(){return !!frQv()||(frDOn&&!!($f("frD1").value||$f("frD2").value))}
function frMatch(x){if(x.k==="o")return false;const q=frQv(),d1=frDOn?$f("frD1").value:"",d2=frDOn?$f("frD2").value:"";
  if(d1&&(x.date||"")<d1)return false;if(d2&&(x.date||"")>d2)return false;if(!q)return true;
  const amt=String(Math.abs(Math.round(x.a||0))),qn=q.replace(/,/g,"");
  return [x.d,x.sub,x.k==="x"?"account":"",x.k==="r"?"received":""].join(" ").toLowerCase().includes(q)||(/^\d+$/.test(qn)&&amt.includes(qn))}
function frQLab(){const q=$f("frQ").value.trim(),d1=frDOn?$f("frD1").value:"",d2=frDOn?$f("frD2").value:"";return [q,d1||d2?(d1?dmy(d1):"…")+" – "+(d2?dmy(d2):"…"):""].filter(Boolean).join(" · ")}
function frQSum(FQ){const el=$f("frQS"),pb=$f("frQPdf");if(!el)return;el.hidden=!FQ;pb.hidden=!FQ||!FQ.length;if(!FQ)return;
  const R=FQ.filter(x=>x.a>0).reduce((a,x)=>a+x.a,0),S=-FQ.filter(x=>x.a<0).reduce((a,x)=>a+x.a,0)+0;
  el.innerHTML=`<span>${F(FQ.length)} entr${FQ.length===1?"y":"ies"}</span><span class="pl">Received ${F(R)}</span><span class="mi">Spent ${F(S)}</span><b>Net ${(R-S<0?"− ":"")+F(Math.abs(R-S))}</b>`}
window.frQPdf=function(toast){const L=ledger().filter(frMatch);if(!L.length){toast&&toast("No matching entries.",true);return}const R=L.filter(x=>x.a>0).reduce((a,x)=>a+x.a,0),S=-L.filter(x=>x.a<0).reduce((a,x)=>a+x.a,0)+0;
  return billPdf({title:"Farhan · "+frQLab(),fit:1,info:[["Search",frQLab()],["Bill Date",dmy(todayISO())]],
    table:'<thead><tr><th>Sr</th><th>Date</th><th>Detail</th><th>Source / Counterpart</th><th class="r">Amount</th></tr></thead><tbody>'+L.map((x,i)=>`<tr><td>${i+1}</td><td>${dmy(x.date)}</td><td>${esc(x.d)}${x.k==="x"?" (Account)":""}</td><td>${esc(x.sub||"...")}</td><td class="r">${x.na?"...":(x.a>0?"+":"-")+F(Math.abs(x.a))}</td></tr>`).join("")+"</tbody>",
    sum:[["Entries",F(L.length)],["Received","Rs "+F(R)],["Spent","Rs "+F(S)],["Net",(R-S<0?"− ":"")+"Rs "+F(Math.abs(R-S))]],file:"Farhan - search"},toast)};
window.frQBind=function(){if(!$f("frQ")||$f("frQ").dataset.b)return;$f("frQ").dataset.b=1;const re=()=>{try{post()}catch(e){}};
  ["frQ","frD1","frD2"].forEach(i=>$f(i).addEventListener("input",re));
  $f("frCal").addEventListener("click",()=>{frDOn=!frDOn;const b=$f("frCal");b.setAttribute("aria-pressed",frDOn);b.classList.toggle("on",frDOn);$f("frQ").hidden=frDOn;$f("frDR").hidden=!frDOn;if(!frDOn){$f("frD1").value="";$f("frD2").value=""}re()});
  $f("frQPdf").addEventListener("click",()=>window.frQPdf((m,e)=>{const t=$f("frQToast");t.textContent=m;t.classList.toggle("err",!!e)}))};
{const o=pdfItems;pdfItems=function(){const L=o.apply(this,arguments);try{if(view==="spend"&&window.frUnlocked&&frQOn())L.push({k:"f",c:"#6b3fa0",t:"Farhan · "+frQLab(),sub:"فرحان اکاؤنٹ · سرچ",run:window.frQPdf})}catch(e){}return L}}
window.frPdf=function(toast){const L=ledger(),O=L.filter(x=>x.k==="o").reduce((a,x)=>a+x.a,0),R=L.filter(x=>x.a>0&&x.k!=="o").reduce((a,x)=>a+x.a,0),X=0-L.filter(x=>x.k==="x").reduce((a,x)=>a+x.a,0)+0,S=-L.filter(x=>x.a<0&&x.k!=="x"&&x.k!=="o").reduce((a,x)=>a+x.a,0)+0;
  return billPdf({title:"Farhan · Account",fit:1,info:[["Account","Farhan · whole flock"],["Bill Date",dmy(todayISO())]],
    table:'<thead><tr><th>Sr</th><th>Date</th><th>Detail</th><th>Source / Counterpart</th><th class="r">Amount</th><th class="r">Balance</th></tr></thead><tbody>'+L.map((x,i)=>`<tr><td>${i+1}</td><td>${dmy(x.date)}</td><td>${esc(x.d)}${x.k==="x"?" (Account)":""}</td><td>${esc(x.sub||"...")}</td><td class="r">${x.na?"...":(x.a>0?"+":"-")+F(Math.abs(x.a))}</td><td class="r">${F(x.bal)}</td></tr>`).join("")+"</tbody>",
    sum:[...(O?[["Previous Balance",(O<0?"− ":"")+"Rs "+F(Math.abs(O))]]:[]),["Received","Rs "+F(R)],["Farm Spent","Rs "+F(S)],["Account Spent","Rs "+F(X)],["Balance","Rs "+F(O+R-S-X)]]},toast)};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init()})();

}catch(e){setTimeout(()=>{throw e})}
;
/* v1.26.67 weight estimate accuracy: estimate (from weekly weights known that day) vs sale average weight */
function weEstAt(D){const W=Object.values(weeks).filter(x=>x.weight>0&&x.week&&x.week*7<=D).sort((a,b)=>a.week-b.week);if(W.length<2||D<=28)return null;
  const a=W[W.length-2],b=W[W.length-1],gain=(b.weight-a.weight)/((b.week-a.week)*7);if(!(gain>0))return null;return Math.round(b.weight+gain*Math.max(0,Math.min(14,D-b.week*7)))}
function weAccRows(){if(!flock)return [];return compute(days).filter(r=>r.avgW>0).map(r=>{const e=weEstAt(r.day),act=Math.round(r.avgW*1000);if(!e)return null;const d=act-e;return {day:r.day,iso:dayISO(r.day),e,act,d,pct:Math.abs(d)/act*100}}).filter(Boolean)}
function weAccDraw(){const box=document.getElementById("weAcc");if(!box)return;const R=weAccRows();box.hidden=!R.length;if(!R.length)return;
  const av=R.reduce((a,r)=>a+r.pct,0)/R.length,sg=v=>(v>0?"+":v<0?"−":"")+F(Math.abs(v));
  document.getElementById("weAccT").innerHTML="<thead><tr><th>Sale</th><th>Estimate (g)</th><th>Actual (g)</th><th>Diff</th></tr></thead><tbody>"+
    R.map(r=>`<tr><td>Day ${r.day}<br><small>${dmy(r.iso).slice(0,5)}</small></td><td class="num">${F(r.e)}</td><td class="num">${F(r.act)}</td><td class="num ${r.d>=0?"wp":"wn"}">${sg(r.d)} g<br><small>${r.pct.toFixed(1)}%</small></td></tr>`).join("")+
    `<tr class="tot"><td colspan="3">Average difference ${av.toFixed(1)}% · Accuracy</td><td class="num wp">${Math.round(100-av)}%</td></tr></tbody>`}
if(typeof renderMain==="function"){const _rmW=renderMain;renderMain=function(){const x=_rmW.apply(this,arguments);try{weAccDraw()}catch(e){console.log("weAcc",e.message)}return x}}

;
/* v1.26.68: move salary + supervisor advance written in house 2+ onto house 1 (one time, farm phone) */
let hsFwBusy=false;function hsFwMove(){try{if(hsFwBusy||HPMODE!=="farm"||!canWrite||!db||nHouses<2||!h1Flock)return;
  const others=new Set();for(let h=2;h<=nHouses;h++){const id=hsLive(h);if(id&&id!==h1Flock)others.add(id)}if(!others.size)return;
  const mv=[];[...FARMWIDE].forEach(c=>(RAW[c]||[]).forEach(x=>{if(x.flock&&others.has(x.flock)&&!/^prevstore/.test(x.id)&&!(x.kind==="extras"&&(RAW.salary||[]).some(y=>y.id==="extras_"+h1Flock)))mv.push([c,x])}));if(!mv.length)return;
  hsFwBusy=true;Promise.all(mv.map(([c,x])=>{const {id,...d}=x;return db.doc(c+"/"+id).set({...d,flock:h1Flock,movedFrom:x.flock})})).catch(e=>console.log("fwMove",e&&e.message)).finally(()=>{hsFwBusy=false})}catch(e){hsFwBusy=false}}
setInterval(hsFwMove,5000);

;

/* v1.26.73 flock ended: no feed warning, vehicle lists fold into one button, Live Sale strip hidden */
function hpAllEnded(){try{if(!(wExtra&&wExtra.finalEnd))return false;if(!(nHouses>1))return true;const me=String((flock&&flock.raw&&flock.raw.house)||1);
  for(let h=1;h<=nHouses;h++){if(String(h)===me)continue;const e=HSF[String(h)];if(!e||(e.start&&!e.end))return false}return true}catch(e){return false}}
const EFO={};
function hpEndFold(){try{const end=typeof HPMODE!=="undefined"&&HPMODE!=="sup"&&!!(typeof wExtra!=="undefined"&&wExtra&&wExtra.finalEnd);
  document.documentElement.classList.toggle("hpended",end);
  [["dvCard","dvH","dvTable"],["wvCard","wvH","wvTable"],["kvCard","kvH","kvTable"]].forEach(([c,hd,t])=>{const C=$(c),H=$(hd),T=$(t);if(!C||!H)return;
    let b=H.querySelector(".effold");if(!end){C.classList.remove("effd");C.classList.remove("efopen");if(b)b.hidden=true;return}
    let n=T&&T.tBodies[0]?T.tBodies[0].querySelectorAll("tr:not(.hpgap):not(.dvmore)").length:0;const m=T&&T.querySelector(".dvmore button");if(m){const x=(m.textContent.match(/\((\d+)\)/)||[])[1];if(x)n+=+x}
    if(!b){b=document.createElement("span");b.className="effold";H.appendChild(b);H.addEventListener("click",ev=>{if(!C.classList.contains("effd"))return;EFO[c]=!EFO[c];hpEndFold()})}
    b.hidden=false;const o=!!EFO[c];const tx="("+n+") "+(o?"▾":"▸");if(b.textContent!==tx)b.textContent=tx;C.classList.add("effd");C.classList.toggle("efopen",o);C.classList.toggle("efnone",!n)})}catch(e){}}
setInterval(hpEndFold,600);


/* v1.26.104: Usage unit = switch; tapping anywhere on it switches to the other unit */
;try{document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("#muPage .ut");if(!t)return;const bs=[...t.querySelectorAll("button")];if(bs.length<2)return;const o=bs.find(x=>!x.classList.contains("on"));if(!o||e.target.closest("button")===o)return;e.stopPropagation();e.preventDefault();o.click()},true)}catch(e){}
