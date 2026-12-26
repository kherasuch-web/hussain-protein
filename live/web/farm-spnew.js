/* v1.26.105 Spendings new design (پرانا | نیا). One switch per device (localStorage hp-spd) changes the look of the whole
   Spendings section: General, Supervisor Advance, Salary. Data, forms, saves and totals are untouched: the new lists are
   built from the same tables the old design shows (those stay in the page, hidden, so the Full Report PDF is unchanged). */
try{(function(){
const $=id=>document.getElementById(id),H=document.documentElement,V=$("vSpend");if(!V)return;
const KEY="hp-spd",isNew=()=>{try{return localStorage.getItem(KEY)==="new"}catch(e){return false}};
const wide=()=>matchMedia("(min-width:1000px)").matches;
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const dd=s=>{const m=String(s||"").trim().match(/^(\d{1,2})\/(\d{1,2})(\/\d{2,4})?$/);return m?m[1].padStart(2,"0")+"/"+m[2].padStart(2,"0"):String(s||"").trim()};
const emp=s=>{s=String(s==null?"":s).trim();return !s||s==="..."||s==="…"};
const open=new Set();
/* ---------- top card + switch ---------- */
const top=document.createElement("div");top.id="spnTop";
top.className="spnSw";top.setAttribute("role","group");top.setAttribute("aria-label","Design");
top.innerHTML=`<button type="button" data-v="old">پرانا</button><button type="button" data-v="new">نیا</button>`;
/* the switch sits beside the record heading of the open part; the top of the page stays as it was */
function place(){const p=typeof spPart!=="undefined"?spPart:"gen",t=$({gen:"spTable",sup:"suTable",sal:"saTable"}[p]||"spTable");const ns=!/گڑیانوال|bagri/i.test(typeof shedNm!=="undefined"?shedNm:"");H.classList.toggle("spnosal",ns);top.hidden=ns&&p==="sal";const sec=t&&t.closest("section");const h=sec&&sec.querySelector("h2");if(h&&top.parentNode!==h)h.appendChild(top)}
top.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("button[data-v]");if(!b)return;try{localStorage.setItem(KEY,b.dataset.v==="new"?"new":"")}catch(x){}apply()});
const LAB={gen:["کل خرچ","اس ماہ","اندراج"],sup:["کل دیا","اس ماہ","اندراج"],sal:["کل سیلریاں","ایڈوانس","نیٹ سیلری"]};
const IDS={gen:["spTotal","spMonth","spCount"],sup:["suTotal","suMonth","suCount"],sal:["saTot","saAdv","saNet"]};
function sum(){return;const p=typeof spPart!=="undefined"&&IDS[spPart]?spPart:"gen";
  $("spnSum").innerHTML=IDS[p].map((id,i)=>{const el=$(id),lab=el&&el.previousElementSibling,fr=lab&&lab.dataset&&lab.dataset.fr;
    const v=el?el.textContent.replace(/^Rs\s*/,"").trim():"0";return `<div${i===0?' class="a"':""}><b>${E(v)}</b><span>${fr?"فرحان · بیلنس":LAB[p][i]}</span></div>`}).join("");
  try{$("spnFarm").textContent=typeof shedNm!=="undefined"?shedNm:""}catch(e){}}
/* ---------- list builders (from the old tables) ---------- */
function cellsOf(tr){const out=[];[...tr.cells].forEach(td=>{const n=td.colSpan||1;out.push({td,start:true});for(let i=1;i<n;i++)out.push({td,start:false})});return out}
const strip=(parts,dt)=>{const p=parts.map((x,i)=>[x,i]).filter(([x])=>!emp(x));return p.length?`<span class="spst">${p.map(([x,i])=>`<span${dt&&i===0?' class="sd"':""}>${E(x)}</span>`).join("")}</span>`:""};
function kRow(key,val,cls,first,stp,rest,dt){const id=key+":"+val,op=open.has(id);
  return `<div class="kr${cls?" "+cls:""}${op?" op":""}" data-k="${E(key)}" data-v="${E(val)}"><div class="dt">${E(dt||"")}</div><div class="t"><b>${first}</b>${stp}</div>${rest}</div>`}
function genList(tab,o){/* o:{key, date,desc,qty,cp,amt idx} */
  const tb=tab&&tab.tBodies[0];if(!tb)return "";let h="";
  [...tb.rows].forEach(tr=>{const c=[...tr.cells];
    if(tr.classList.contains("brk")){const a=cellsOf(tr);const lab=c[0]?c[0].textContent:"",pt=(c[1]?c[1].textContent:"").replace(/^Total:\s*/,""),run=c[c.length-1]?c[c.length-1].textContent:"";
      h+=`<div class="kpb${tr.classList.contains("tp")?" c":""}" data-k="${o.key}" data-v="${E(tr.dataset[o.ds]||"")}"><span>${E(lab)}</span><span>${E(pt)}</span><span>Σ ${E(run)}</span></div>`;return}
    if(tr.classList.contains("tot")){const v=c[c.length-1].textContent.trim()||(c[1]?c[1].textContent.trim():"");const lab=c[0].textContent;const amt=c.length>1&&/\d/.test(c[1].textContent)&&o.key==="su"?c[1].textContent:c[c.length-1].textContent;
      h+=`<div class="kft"><span>${E(lab)}</span><em>${E(amt||v)}</em></div>`;return}
    if(c.length===1){h+=`<div class="kem">${E(c[0].textContent)}</div>`;return}
    const g=i=>c[i]?c[i].textContent.trim():"";const dk=o.ds,val=tr.dataset[dk]!==undefined?tr.dataset[dk]:(tr.dataset.fr||"");const key=tr.dataset[dk]!==undefined?o.key:"fr";
    const cls=[...tr.classList].join(" ");
    h+=kRow(key,val,cls,E(g(o.d1)),strip(o.st.map(i=>i===o.date?dd(g(i)):g(i)),true),(o.qc!==undefined?`<div class="qk${emp(g(o.qc))?" nil":""}">${emp(g(o.qc))?"…":E(g(o.qc))}</div>`:"")+`<div class="cpk">${emp(g(o.cp))?'<span class="nil">…</span>':E(g(o.cp))}</div><div class="amk${emp(g(o.amt))?" nil":""}">${emp(g(o.amt))?"…":E(g(o.amt))}</div>`,dd(g(o.date)))});
  return h}
function drawGen(){const el=$("spnG");if(!el)return;
  el.innerHTML=`<div class="kh"><span class="hdt">Date</span><span>Entry</span><span class="hq">Qty</span><span>Counterpart</span><span>Spendings</span></div>`+genList($("spTable"),{key:"sp",ds:"sp",date:0,d1:1,st:[0,2],qc:2,cp:3,amt:4})}
function drawSup(){const el=$("spnA");if(!el)return;
  el.innerHTML=`<div class="kh"><span class="hdt">Date</span><span>Counterpart</span><span>Via</span><span>Amount Given</span></div>`+genList($("suTable"),{key:"su",ds:"su",date:0,d1:2,st:[0],cp:3,amt:1})}
function drawNx(){const el=$("spnN"),box=$("spNxBox");if(!el||!box)return;const L=typeof spNx!=="undefined"?dateOrder(spNx).filter(x=>x.type!=="break"):[];
  if(box.hidden||!L.length){el.innerHTML="";return}const F2=n=>typeof F==="function"?F(n):String(n);
  el.innerHTML=`<div class="kh"><span class="hdt">Date</span><span>Entry</span><span>Counterpart</span><span>Rs</span></div>`+L.map(x=>kRow("nx",x.id,"",E(x.desc||""),strip([dd(dmy(x.date)),x.qty||""],true),`<div class="cpk">${x.cp?E(x.cp):'<span class="nil">…</span>'}</div><div class="amk${x.amount?"":" nil"}">${x.amount?F2(x.amount):"…"}</div>`,dd(dmy(x.date)))).join("")+
    `<div class="kft"><span>Total (Rs) · ${F2(L.length)} entr${L.length>1?"ies":"y"}</span><em>${F2(Math.round(L.reduce((a,x)=>a+(x.amount||0),0)))}</em></div>`}
const SAL_STRIP=/^(Joining Date|1 Day|Extra)/i;
function drawSal(){const el=$("spnS"),t=$("saTable");if(!el||!t||!t.tHead)return;
  const ths=[...t.tHead.rows[0].cells],heads=ths.map(th=>th.textContent.trim()),sIdx=heads.map((h,i)=>SAL_STRIP.test(h)?i:-1).filter(i=>i>=0),keep=heads.map((h,i)=>i).filter(i=>i>0&&!sIdx.includes(i));
  const gt=`grid-template-columns:minmax(0,1.5fr) repeat(${keep.length},minmax(0,1fr))`;
  let h=`<div class="kh ks" style="${gt}"><span>${ths[0].innerHTML}</span>${keep.map(i=>`<span>${ths[i].innerHTML.replace("Total Salary","Total")}</span>`).join("")}</div>`;
  [...t.tBodies[0].rows].forEach(tr=>{const a=cellsOf(tr);
    if(tr.cells.length===1){h+=`<div class="kem">${E(tr.cells[0].textContent)}</div>`;return}
    if(!tr.dataset.sa){/* total rows (v1.26.106: one thin line; phone short label) */const lab=wide()?a[0].td.innerHTML:a[0].td.innerHTML.replace(/Total Salaries( · Labour)? \(Rs\)/,"Total$1"),extra=sIdx.filter(i=>a[i]&&a[i].start&&/\d/.test(a[i].td.textContent)).map(i=>`<small>${E(heads[i])} ${E(a[i].td.textContent.trim())}</small>`).join("");
      /* v1.26.106 her: total row shows 1 Day total in the Total column */const iD=heads.findIndex(x=>/^1 Day/.test(x)),iT=heads.findIndex(x=>/^Total Salary/.test(x)),dv=iD>=0&&a[iD]&&a[iD].start?a[iD].td.textContent.trim():"",tEmp=iT>=0&&a[iT]&&a[iT].start&&!/\d/.test(a[iT].td.textContent);
      if(tEmp&&/\d/.test(dv)){const lb=wide()?"Total Salaries · 1 Day (Rs)":"1 Day Total";h+=`<div class="kft ks sln${tr.classList.contains("tot")?"":" lt"}" style="${gt}"><span>${lb}</span>${keep.map(i=>`<em${/^Advance/.test(heads[i])?' class="adv"':""}>${i===iT?E(dv):(a[i]&&a[i].start&&i>0?a[i].td.innerHTML:"")}</em>`).join("")}</div>`;return}
      h+=`<div class="kft ks sln${tr.classList.contains("tot")?"":" lt"}" style="${gt}"><span>${lab}${extra}</span>${keep.map(i=>`<em${/^Advance/.test(heads[i])?' class="adv"':""}>${a[i]&&a[i].start&&i>0?a[i].td.innerHTML:""}</em>`).join("")}</div>`;return}
    const g=i=>a[i]&&a[i].start?a[i].td.textContent.trim():"";
    const st=sIdx.map(i=>{const v=g(i);if(emp(v))return "";return /^Joining/i.test(heads[i])?dd(v):heads[i].split(/\s*\n|\s{2,}/)[0]+" "+v});
    const id="sa:"+tr.dataset.sa,op=open.has(id);
    h+=`<div class="kr ks${tr.className?" "+E(tr.className):""}${op?" op":""}" style="${gt}" data-k="sa" data-v="${E(tr.dataset.sa)}"><div class="t"><b>${a[0].td.innerHTML}</b>${strip(st)}</div>${keep.map(i=>`<div class="num${a[i]&&a[i].td.classList.contains("saadv")?" adv":""}">${E(g(i))}</div>`).join("")}</div>`});
  el.innerHTML=h}
/* ---------- containers ---------- */
function mk(id,tableId){let el=$(id);if(el)return el;const t=$(tableId);if(!t)return null;const w=t.closest(".tablewrap")||t;el=document.createElement("div");el.id=id;el.className="spnL";w.after(el);return el}
let raf=0;function draw(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;place();if(!isNew())return;try{mk("spnG","spTable");mk("spnA","suTable");mk("spnN","spNxT");if(!H.classList.contains("spnosal")){mk("spnS","saTable");drawSal()}sum();drawGen();drawSup();drawNx()}catch(e){console.log("spnew",e&&e.message)}})}
function apply(){place();const on=isNew();H.classList.toggle("spn",on);top.querySelectorAll(".spnSw button").forEach(b=>b.classList.toggle("on",(b.dataset.v==="new")===on));if(on)draw()}
/* tap: name/description shows the date strip (phone); any other place works like the old row (edit) */
V.addEventListener("click",e=>{const r=e.target.closest(".spnL [data-k]");if(!r||e.target.closest(".lefttag"))return;
  const k=r.dataset.k,v=r.dataset.v;
  if(r.classList.contains("kr")&&!wide()&&e.target.closest(".t")){const id=k+":"+v;if(open.has(id))open.delete(id);else open.add(id);r.classList.toggle("op")}
  const tid={sp:"spTable",fr:"spTable",su:"suTable",sa:"saTable",nx:"spNxT"}[k];const sel=`tr[data-${k}="${CSS.escape(v)}"]`;const o=tid&&$(tid)&&$(tid).querySelector(sel);
  if(o)o.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true}))});
V.addEventListener("dblclick",e=>{const r=e.target.closest(".spnL [data-k]");if(!r)return;const k=r.dataset.k,tid={fr:"spTable"}[k];if(!tid)return;const o=$(tid).querySelector(`tr[data-${k}="${CSS.escape(r.dataset.v)}"]`);if(o)o.dispatchEvent(new MouseEvent("dblclick",{bubbles:true}))});
/* redraw when the old tables or tiles change */
const mo=new MutationObserver(()=>draw());
["spTable","suTable","saTable","spNxT","spTotal","spMonth","spCount","suTotal","suMonth","suCount","saTot","saAdv","saNet"].forEach(id=>{const el=$(id);if(el)mo.observe(el,{childList:true,subtree:true,characterData:true})});
["spTabGen","spTabSup","spTabSal","spNxBox"].forEach(id=>{const el=$(id);if(el)mo.observe(el,{attributes:true})});
{const l=$("spCount")&&$("spCount").previousElementSibling;if(l)mo.observe(l,{childList:true,characterData:true,subtree:true,attributes:true})}
apply();
/* ---------- PDF: General Spendings with the date / quantity strip on every row ---------- */
const sStyle='display:inline-block;font-size:.82em;color:#6b7785;margin-left:8px;white-space:nowrap';
function pdfRows(list,noCp,withBreaks){let run=0,pg=0,pc=0,n=0;const cs=noCp?3:4;
  return list.map(x=>{if(x.type==="break"){if(!withBreaks)return "";const t=run-pg,c=pc;pg=run;pc=0;return `<tr class="bd"><td colspan="${cs-1}" style="text-align:left">${pbN(c)} · Total: ${F(r2(t))}</td><td class="r">Σ ${F(r2(run))}</td></tr>`}
    run+=x.amount||0;pc++;n++;const st=[dmy(x.date).slice(0,5),x.qty||""].filter(Boolean).map(E).join(" &nbsp;|&nbsp; ");
    return `<tr><td>${n}</td><td style="white-space:normal">${E(x.desc||"").replace(/,(?=\S)/g,",\u200B")}<span style="${sStyle}">${st}</span></td>${noCp?"":`<td style="white-space:normal">${x.cp?E(x.cp):"..."}</td>`}<td class="r">${x.amount?F(x.amount):"..."}</td></tr>`}).join("")}
function genPdf(toast){const list=dateOrder(spends),items=list.filter(x=>x.type!=="break");if(!items.length){toast("No spendings yet.",true);return}
  const tot=r2(items.reduce((a,x)=>a+(x.amount||0),0)),ds=items.map(x=>x.date).filter(Boolean).sort();
  let h=`<thead><tr><th>Sr</th><th>Entry</th><th>Counterpart</th><th class="r">Spendings</th></tr></thead><tbody>`+pdfRows(list,false,true);
  {const tp=tpInfo(list);if(tp)h+=`<tr class="bd"><td colspan="3" style="text-align:left">${tpN(tp.n)} · Total: ${F(r2(tp.t))}</td><td class="r">Σ ${F(r2(items.reduce((a,x)=>a+(x.amount||0),0)))}</td></tr>`}
  h+=`<tr class="bt"><td colspan="3">Total (Rs)</td><td class="r">${F(tot)}</td></tr>`;
  return billPdf({title:"General Spendings",info:[["Dates",ds.length?dmy(ds[0])+" to "+dmy(ds[ds.length-1]):"..."],["Report Date",dmy(todayISO())]],table:h+"</tbody>",sum:[["Entries",F(items.length)],["Total Spendings","Rs "+F(Math.round(tot))]],file:"General Spendings - "+dmy(todayISO()).replace(/\//g,"-"),fit:1},toast)}
if(typeof spSearchPdf==="function"){const old=spSearchPdf;spSearchPdf=function(toast){if(!isNew())return old.apply(this,arguments);
  const f=spFilter();if(!f){toast("Write a name or pick dates first.",true);return}const hit=f.hit;if(!hit.length){toast(f.none,true);return}
  const tot=r2(hit.reduce((a,x)=>a+(x.amount||0),0)),ds=hit.map(x=>x.date).filter(Boolean).sort();
  const cq=f.q?spNorm(f.q):"",noCp=!!cq&&hit.every(x=>spNorm(x.cp)===cq||String(x.cp||"").split(",").some(p=>spNorm(p)===cq));
  let h=`<thead><tr><th>Sr</th><th>Entry</th>${noCp?"":"<th>Counterpart</th>"}<th class="r">Spendings</th></tr></thead><tbody>`+pdfRows(hit,noCp,false)+`<tr class="bt"><td colspan="${noCp?2:3}">Total (Rs)</td><td class="r">${F(tot)}</td></tr>`;
  const nm=f.q?(()=>{const q=spNorm(f.q);for(const x of hit)for(const v of [x.cp,x.desc]){const m=String(v||"").split(",").map(p=>p.trim()).find(p=>spNorm(p)===q)||(spNorm(v)===q?String(v).trim():"");if(m)return m}return f.q})():"";
  return billPdf({title:nm||"Spendings",info:[[f.q?"Search":"Dates chosen",f.q||f.lab],["Dates",ds.length?dmy(ds[0])+" to "+dmy(ds[ds.length-1]):"..."],["Report Date",dmy(todayISO())]],table:h+"</tbody>",sum:[["Entries",F(hit.length)],["Total Amount","Rs "+F(Math.round(tot))]],file:"Spendings - "+f.file,fit:1},toast)}}
if(typeof pdfItems==="function"){const o=pdfItems;pdfItems=function(){const L=o.apply(this,arguments);try{if(view==="spend"&&isNew()&&spends.some(x=>x.type!=="break")){const i=L.findIndex(x=>x.k==="s"&&x.hint);L.splice(i<0?0:i,0,{k:"g",c:"#17324d",t:"General Spendings",sub:"سب اخراجات، ہر انٹری کے نیچے تاریخ اور مقدار",run:t=>genPdf(t)})}}catch(e){}return L}}
})()}catch(e){setTimeout(()=>{throw e})}
