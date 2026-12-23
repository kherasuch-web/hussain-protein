/* farm-late1.js - moved out of farm.html (code clean-up, part 2). Loaded at the same place as before. */
try{(function(){const mq=matchMedia("(min-width:1000px)");
function place(){const q=document.getElementById("spQ"),b=document.getElementById("spBreak");if(!q||!b)return;const row=q.parentElement,t=document.getElementById("spQToast"),form=b.closest("section"),rec=document.getElementById("spTable").closest(".tablewrap");
 /* v1.26.3: search always sits on top of the record (phone + Windows), so it shows even when the entry is closed and in Main view */
 if(row.parentElement===form){rec.before(row);row.after(t);row.classList.remove("spqdesk")}}
mq.addEventListener("change",place);if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",place);else place()})();
}catch(e){setTimeout(()=>{throw e})}
;
try{(function(){const mq=matchMedia("(min-width:1000px)");let L=null,busy=false;
function lay(){const m=document.getElementById("vMain");if(!m||busy)return;busy=true;const y0=scrollY;
 if(!L)L=[...m.querySelectorAll(":scope>section.card")].filter(c=>c.id!=="supCard");
 let cols=[...m.querySelectorAll(":scope>.mncol")];
 if(mq.matches){if(cols.length<2){cols=[0,1].map(()=>{const d=document.createElement("div");d.className="mncol";m.appendChild(d);return d})}
  const V=L.filter(c=>!c.hidden&&getComputedStyle(c).display!=="none");
  L.filter(c=>!V.includes(c)).forEach(c=>{if(c.parentElement!==cols[0])cols[0].appendChild(c)});
  // v1.26.3: every card goes under the shorter column, so both sides stay level (no big empty space)
  // v1.26.26 (her ask): ONE column, big cards one below another, fixed order (no jumping / gaps)
  // v1.26.30 (her pick): chart full width on top, then TWO FIXED columns: 1 Flock | 2 Feed Summary, 3 Income | 4 Expenses, 5 Result (right)
  const ch=document.getElementById("hpChart");if(ch&&ch.nextElementSibling!==cols[0])m.insertBefore(ch,cols[0]);
  const RK=[["Flock",0],["Feed Summary",1],["Income",0],["Expenses",1],["Result",1]],rk=c=>{const t=(c.querySelector("h2")||{}).textContent||"";const i=RK.findIndex(x=>t.includes(x[0]));return i<0?[99,0]:[i,RK[i][1]]};
  const S=V.slice().sort((x,y)=>rk(x)[0]-rk(y)[0]),noInc=!S.some(c=>rk(c)[0]===2),side=c=>noInc&&rk(c)[0]===1?0:noInc&&rk(c)[0]===3?1:rk(c)[1];
  /* v1.26.94: cards flow like newspaper columns (CSS columns) - browser balances both sides, no empty gaps whatever the data */
  {const want=S,now=[...cols[0].children].filter(c=>S.includes(c));if(want.length!==now.length||want.some((c,i)=>now[i]!==c))want.forEach(c=>cols[0].appendChild(c))}
  m.classList.add("mnflow");cols[1].hidden=true}
 else if(cols.length){m.classList.remove("mnflow");for(const c of L)m.insertBefore(c,cols[0]);const ch=document.getElementById("hpChart"),t=document.getElementById("mnTiles");if(ch&&t)t.after(ch);cols.forEach(d=>d.remove())}
 if(scrollY!==y0)scrollTo(0,y0);
 setTimeout(()=>{busy=false},0)}
mq.addEventListener("change",lay);
const go=()=>{lay();const m=document.getElementById("vMain");if(!m)return;new MutationObserver(lay).observe(m,{subtree:true,attributes:true,attributeFilter:["hidden","style"]});new MutationObserver(lay).observe(m,{childList:true});
 let t=0;const ro=new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(lay,120)});(L||[]).forEach(c=>ro.observe(c))};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();
}catch(e){setTimeout(()=>{throw e})}
;
try{(function(){if(new URLSearchParams(location.search).has("ro"))document.documentElement.classList.add("hpro");
const mq=matchMedia("(min-width:1000px)");
const strip=h=>{const b=document.createElement("button");b.type="button";b.className="hpfold"+(h?" h":"");b.title="اینٹری کھولیں";b.innerHTML='<span class="ic">✏️</span><span class="vt">اینٹری<br> کھولیں</span>';return b};
function forms(){const L=[];const e=document.getElementById("entryCard");if(e)L.push([e,0]);
 for(const id of ["spGen","spSup","spSal"]){const f=document.querySelector("#"+id+">.card:has(label)");if(f)L.push([f,0])}
 const fd=document.querySelector('section[aria-label="Add feed entry"]');if(fd)L.push([fd,1]);
 document.querySelectorAll(".mbbody>.hpform").forEach(f=>L.push([f,0]));const mo=document.getElementById("moForm");if(mo)L.push([mo,0]);
 for(const q of ["#dvForm","#wvForm","#kvForm","#kdForm",'section[aria-label="Add general sale"]',"#smForm"]){const x=document.querySelector(q);if(x)L.push([x,0])}return L}
/* v1.26.43: supervisor data waiting -> daily entry opens by itself (Windows) */
const supOn=f=>{if(f.id!=="entryCard")return false;const b=document.getElementById("supBox");return !!b&&!b.hidden&&!b.classList.contains("thin")};
const fold=(f,on)=>{f.classList.toggle("hpfolded",!!on);setTimeout(sync,0)};
// which heading opens which entry. pre(set): for Feed, In/Out heading also picks the In/Out tab
function heads(f){const r=[];if(f.id==="entryCard"){const h=document.getElementById("histH");if(h)r.push([h])}
 else if(f.parentElement&&/^sp(Gen|Sup|Sal)$/.test(f.parentElement.id)){const n=f.parentElement.querySelector(":scope>section:not(.card):not(.sumrow) h2");if(n)r.push([n])}
 else if(f.matches('section[aria-label="Add feed entry"]')){document.querySelectorAll('#vFeed section[aria-label="Feed record"]>h2').forEach(h=>{const out=/Out/.test(h.textContent),tab=document.getElementById(out?"fdTabOut":"fdTabIn");
   r.push([h,set=>{const on=tab&&tab.getAttribute("aria-selected")==="true";if(set&&tab&&!on)tab.click();return on}])})}
 else if(f.id==="moForm"){const h=document.querySelector('#moPart section[aria-label="Out medicine record"]>h2');if(h)r.push([h])}
 else if(f.id==="dvForm"||f.id==="wvForm"||f.id==="kvForm"){const h=document.getElementById(f.id==="dvForm"?"dvH":f.id==="kvForm"?"kvH":"wvH");if(h)r.push([h])}
 else if(f.id==="kdForm"){const h=document.getElementById("kdRecH");if(h)r.push([h])}
 else if(f.matches('section[aria-label="Add general sale"]')){const h=document.querySelector('section[aria-label="General sale record"]>h2');if(h)r.push([h])}
 else if(f.id==="smForm"){document.querySelectorAll('section[aria-label="Supervisor medicine record"]>h2').forEach(h=>{const out=/Out/.test(h.textContent),tab=document.getElementById(out?"smTabOut":"smTabIn");
   r.push([h,set=>{const on=tab&&tab.getAttribute("aria-selected")==="true";if(set&&tab&&!on)tab.click();return on}])})}
 else if(f.classList.contains("hpform")){const h=f.parentElement.querySelector(":scope>.hprec>h2");if(h)r.push([h])}
 return r}
function sync(){for(const [f] of forms())heads(f).forEach(([h,pre])=>{let ch=h.querySelector(".hpch");if(!ch){if(!h.dataset.hphb)return;ch=document.createElement("span");ch.className="hpch";h.prepend(ch)}const open=!f.classList.contains("hpfolded")&&(!pre||pre());h.classList.toggle("on",open);ch.textContent=open?"▲ اینٹری بند کریں":"✏️ نئی اینٹری"})}
// tables that do not fit get a scroll bar
setInterval(()=>{sync();if(!mq.matches)return;document.querySelectorAll(".tablewrap").forEach(w=>{const t=w.querySelector("table");if(!t||!w.getClientRects().length)return;const wide=t.scrollWidth>w.clientWidth+1;if(wide!==w.classList.contains("hpwide"))w.classList.toggle("hpwide",wide)})},700);
function setup(){for(const [f,h] of forms()){if(f.dataset.hpf)continue;f.dataset.hpf=1;
 const s=strip(h);f.before(s);s.onclick=()=>{fold(f,false);const i=f.querySelector("input:not([type=date]),textarea");if(i)i.focus()};
 const bx=document.createElement("button");bx.type="button";bx.className="hpbotx";bx.textContent="▲ اینٹری بند کریں";bx.onclick=()=>{fold(f,true);const h=(heads(f)[0]||[])[0]||f.previousElementSibling;if(h)setTimeout(()=>{const r=h.getBoundingClientRect();if(r.top<0||r.top>innerHeight)h.scrollIntoView({behavior:"smooth",block:"center"})},60)};f.appendChild(bx);
 const x=document.createElement("button");x.type="button";x.className="hpfoldx";x.textContent="چھپائیں ⇥";x.onclick=()=>fold(f,true);
 const hd=f.querySelector(":scope>.dayhead");if(hd)hd.appendChild(x);else{const r=document.createElement("div");r.className="hpfxrow";r.appendChild(x);f.prepend(r)}
 fold(f,!supOn(f));
 heads(f).forEach(([hd,pre])=>{if(hd.dataset.hphb)return;hd.dataset.hphb=1;hd.classList.add("hphb");hd.setAttribute("role","button");hd.tabIndex=0;
  const ch=document.createElement("span");ch.className="hpch";hd.prepend(ch);
  const go=()=>{const open=f.classList.contains("hpfolded")||(pre&&!pre());if(pre)pre(true);fold(f,!open);if(open){const i=f.querySelector("input:not([type=date]),textarea");if(i)i.focus({preventScroll:true})}sync()};
  hd.addEventListener("click",go);hd.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})});
 // tapping a record row to edit opens the form again
 new MutationObserver(()=>{if([...f.querySelectorAll("[id$=Cancel],[data-act=cancel],.slsec [data-act=del]")].some(b=>!b.closest("[hidden]"))||supOn(f)||/ترمیم/.test((f.querySelector("h2")||{}).textContent||""))fold(f,false)}).observe(f,{subtree:true,attributes:true,attributeFilter:["hidden"],childList:true,characterData:true})}}
mq.addEventListener("change",()=>forms().forEach(([f])=>fold(f,true)));
new MutationObserver(setup).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup);else setup()})();
}catch(e){setTimeout(()=>{throw e})}
;
try{/* v1.25 suggestion 2: Windows always light colours */(function(){if(matchMedia("(min-width:1000px)").matches)document.documentElement.dataset.theme="light"})();
}catch(e){setTimeout(()=>{throw e})}
;
try{(function(){
function init(){const card=document.getElementById("supCard"),items=document.getElementById("hpItems"),out=document.getElementById("hpOut");if(!card||!items||!out||document.getElementById("hpSup"))return;
 const ic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5l1.5 1.5L21 2.5"/><path d="M17 11h4M17 14h3"/></svg>';
 const it=document.createElement("button");it.type="button";it.className="si";it.id="hpSup";it.hidden=true;it.innerHTML=ic+'<span>Supervisor Login</span>';items.insertBefore(it,out);
 const sh=document.createElement("div");sh.id="supSheet";sh.hidden=true;sh.innerHTML='<div class="sb"></div><div class="sp" role="dialog" aria-label="Supervisor"><div class="hd"><b>Supervisor Login</b><button type="button" aria-label="Close">✕</button></div><div class="bd"></div></div>';document.body.append(sh);
 const mark=document.createComment("supCard");card.before(mark);
 const open=v=>{if(v)sh.querySelector(".bd").append(card);else mark.after(card);sh.hidden=!v};
 sh.querySelector(".sb").onclick=sh.querySelector(".hd button").onclick=()=>open(false);
 it.onclick=()=>{if(window.hpSheetClose)window.hpSheetClose();open(true)};
 window.hpSupOpen=()=>!sh.hidden;window.hpSupClose=()=>open(false);
 let busy=false;const sync=()=>{if(busy)return;busy=true;try{const on=!card.hidden&&!document.body.classList.contains("oldview");it.hidden=!on;
  const h=card.querySelector("#scHead"),req=!!(h&&h.classList.contains("req")),nm=h?h.querySelector("span").textContent.split(" · ")[0]:"Supervisor Login";
  if(it.querySelector("span").textContent!==nm)it.querySelector("span").textContent=nm;sh.querySelector(".hd b").textContent=nm;
  [it,document.getElementById("hpMenu")].forEach(e=>{if(!e)return;let d=e.querySelector(".hpdot");if(req&&on&&!d){d=document.createElement("i");d.className="hpdot";e.append(d)}else if((!req||!on)&&d)d.remove()})}finally{busy=false}};
 new MutationObserver(sync).observe(card,{attributes:true,attributeFilter:["hidden","class"],childList:true,subtree:true});new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:["class"]});sync()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();setTimeout(init,1500)})();
}catch(e){setTimeout(()=>{throw e})}
;
try{(function(){const mq=matchMedia("(min-width:1000px)");
function init(){const bar=document.querySelector(".hpbar"),nav=document.querySelector(".topnav");if(!bar||!nav||document.getElementById("dkTitle"))return;
 const t=bar.querySelector(".t"),h=document.createElement("div");h.id="dkTitle";t.prepend(h);
 const c=document.createElement("div");c.id="dkChips";bar.insertBefore(c,document.getElementById("hpMenu"));
 const ch=document.createElement("span");ch.id="dkCh";c.append(ch);
 const f=document.createElement("div");f.id="dkFoot";nav.append(f);
 const s=document.getElementById("hpSync"),place=()=>{if(!s)return;if(mq.matches){if(s.parentElement!==c)c.append(s)}else if(s.parentElement!==t){const fm=document.getElementById("hpFarm");fm?fm.after(s):t.append(s)}};
 mq.addEventListener("change",place);place();
 const e=v=>String(v).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[m]);let last="";
 function up(){const sel=nav.querySelector("[aria-selected=true]"),fl=((document.getElementById("flBtn")||{}).textContent||"").trim(),d=((document.getElementById("fDays")||{}).textContent||"").trim(),farm=((document.getElementById("hpFarm")||{}).textContent||"").trim(),key=[sel&&sel.id,fl,d,farm].join("|");
  if(key===last)return;last=key;
  h.innerHTML=sel?"<i>"+sel.querySelector("svg").outerHTML+"</i><span>"+e(sel.querySelector(".tl").textContent)+"</span>":"";
  ch.innerHTML=(fl?'<span class="chip">🐣 '+e(fl)+"</span>":"")+(d?'<span class="chip">📅 دن '+e(d)+"</span>":"");
  f.innerHTML='<div class="av">'+e(farm[0]||"ف")+'</div><div class="ft"><b>'+e(farm)+"</b><small>"+e(fl)+(d?" · دن "+e(d):"")+'</small></div><span class="dot" title="Online"></span>'}
 up();setInterval(up,700)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();setTimeout(init,1500)})();
}catch(e){setTimeout(()=>{throw e})}
;
try{(function(){const f=()=>{const on=window.hpMode==="ro"&&!!window.hpRates;document.documentElement.classList.toggle("hprw",on);["saCach","saBird","saFHand"].forEach(id=>{const e=document.getElementById(id);if(e)e.readOnly=on});const sb=document.getElementById("saXSave");if(sb&&window.hpMode==="ro")sb.textContent=on?"Save Feed Rate":"Save Charges"};addEventListener("hprates",f);f()})();
}catch(e){setTimeout(()=>{throw e})}
;
try{/* v1.26: first letter of each dealer for the list, and tips for the slim sidebar */(function(){
function up(){document.querySelectorAll(".mbsec>.mbhead h2,.slsec>.mbhead h2,.kdsec>.mbhead h2").forEach(h=>{const n=((h.querySelector(".mbdname")||h).textContent||"").trim();const i=(n.match(/[A-Za-z0-9؀-ۿ]/)||["•"])[0].toUpperCase();if(h.dataset.ini!==i)h.dataset.ini=i});
 document.querySelectorAll(".topnav button").forEach(b=>{const t=((b.querySelector(".tl")||{}).textContent||"").trim();if(t&&b.dataset.tip!==t)b.dataset.tip=t})}
new MutationObserver(()=>{clearTimeout(up.t);up.t=setTimeout(up,60)}).observe(document.documentElement,{childList:true,subtree:true});if(document.readyState!=="loading")up();else document.addEventListener("DOMContentLoaded",up)})();
}catch(e){setTimeout(()=>{throw e})}

;try{(function(){/* SAMPLE money band + row split */
const N=t=>+(String(t||"").replace(/[^0-9.\-−]/g,"").replace("−","-"))||0;
function val(lbl){const r=[...document.querySelectorAll("#mnRes tr")].find(r=>(r.cells[0]||{}).textContent.trim().startsWith(lbl));return r?r.cells[r.cells.length-1].textContent.trim():""}
function draw(){const m=document.getElementById("vMain");if(!m)return;
 m.querySelectorAll("table.mntab:not(#weAccT)").forEach(t=>{const n=t.tBodies[0]?[...t.tBodies[0].rows].filter(r=>!r.hidden&&getComputedStyle(r).display!=="none").length:0;t.style.setProperty("--r",Math.ceil(n/2))});
 let b=document.getElementById("mnMoney");const ch=document.getElementById("hpChart");if(!ch)return;
 if(!b){b=document.createElement("div");b.id="mnMoney";}
 if(b.previousElementSibling!==ch&&b.nextElementSibling!==ch)ch.after(b);/* v1.26.105: Windows keeps band above chart (lay) - no ping-pong that moved the page up */
 const pv=val("Profit"),S=N(val("Total Sale")),E=Math.abs(N(val("Grand Total"))),P=S-E,pk=/\d/.test(pv),ck=val("Cost per kg"),F=v=>Math.round(v).toLocaleString("en-US");
 const pe=S>0?Math.min(100,E/Math.max(S,E)*100):100;
 const h=`<div><small>Total Sale (Rs)</small><b>${F(S)}</b></div><div><small>Expenses (Rs)</small><b>${F(E)}</b></div><div class="${!pk?"":P>=0?"pf":"ls"}"><small>Profit / Loss (Rs)</small><b>${pk?F(Math.abs(P)):"..."}</b></div><div><small>Cost per kg</small><b>${ck||"..."}</b></div>${pk?`<div class="bar"><i class="e" style="width:${pe}%"></i><i class="p" style="width:${Math.max(0,100-pe)}%"></i></div><div class="lg"><span>■ Expenses ${S?Math.round(E/S*100):0}% of sale</span>${pk?''+`<span style="color:#7be0a4">■ ${P>=0?"Profit":"Loss"} ${S?Math.abs(Math.round(P/S*100)):0}%</span>`:""}</div>`:""}`;
 if(b.innerHTML!==h)b.innerHTML=h}
setInterval(draw,1500)})()}catch(e){setTimeout(()=>{throw e})}
