/* farm-dr2.js - v1.26.97: new Daily Report layout (Bagri farm + Main). v1.26.98: slim navy summary strip; Windows = 2 columns (html.dr2w).
   Summary + 4 tabs (آج | ریکارڈ | FCR | فلاک); آج = 24-hour dial, yesterday strip, daily chart.
   Re-uses the existing sections; only moves visibility. */
try{(function(){
const $=id=>document.getElementById(id);
const N=n=>n==null||isNaN(n)?"—":Math.round(n).toLocaleString("en-US");
const mq=matchMedia("(max-width:999px)");const wide=()=>!mq.matches;
const H=document.documentElement;
let tab=sessionStorage.getItem("hp-dr2tab")||"today",chartK="m",key="";
const S=(p,w)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||1.8}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const IC={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',pill:'<g transform="rotate(-40 12 12)"><rect x="3" y="8" width="18" height="8" rx="4"/><path d="M12 8v8"/></g>'};
const ic=k=>S(IC[k]);
function bagri(){try{return /گڑیانوال|bagri/i.test(typeof shedNm!=="undefined"?shedNm:"")}catch(e){return false}}
function onNow(){try{return bagri()&&HPMODE!=="sup"&&typeof view!=="undefined"&&view==="daily"&&!document.body.classList.contains("supview")&&typeof flock!=="undefined"&&!!flock&&(typeof nHouses==="undefined"||nHouses<=1)}catch(e){return false}}
function ro(){return H.classList.contains("hpro")||(typeof canWrite!=="undefined"&&!canWrite)}
function build(){let w=$("dr2");if(w)return w;const v=$("vDaily");if(!v)return null;w=document.createElement("div");w.id="dr2";
 w.innerHTML=`<div class="dr2top" id="dr2Top"><div class="dr2hd"><button type="button" class="mn" data-x="menu" aria-label="Menu">${S('<path d="M4 7h16M4 12h16M4 17h16"/>',2)}</button><div class="tt"><b>روزانہ رپورٹ</b><small id="dr2Shed"></small></div><span class="sp"></span><button type="button" class="pl" data-x="fl" id="dr2Fl"></button><button type="button" class="pl dr2day" id="dr2Dy"></button><button type="button" class="lg" data-x="logo" aria-label="رپورٹس"><img src="img/logo-192.png" alt=""></button></div><div class="dr2sum" id="dr2Sum"></div></div><div class="dr2seg" role="tablist">${[["today","آج"],["rec","ریکارڈ"],["fcr","FCR"],["flk","فلاک"]].map(([k,t])=>`<button type="button" role="tab" data-t="${k}">${t}</button>`).join("")}</div><div id="dr2Today"></div>`;
 v.prepend(w);w.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-selected",b.dataset.t===tab?"true":"false"));
 $("dr2Top").addEventListener("click",e=>{const b=e.target.closest("[data-x]");if(!b)return;const x=b.dataset.x;if(x==="menu"){const m=$("hpMenu");if(m)m.click()}else if(x==="logo"){const l=$("hpLogoBtn");if(l)l.click()}else if(x==="fl"){const fb=$("flBar"),f=$("flBtn");if(fb&&!fb.hidden&&f){f.click();scrollTo(0,0)}else setTab("flk")}});
 w.querySelector(".dr2seg").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b)setTab(b.dataset.t)});
 $("dr2Today").addEventListener("click",e=>{const t=e.target.closest("[data-go]");if(!t)return;const g=t.dataset.go;
  if(g==="entry"){const ec=$("entryCard"),hh=$("histH");if(ec&&ec.classList.contains("hpfolded")&&hh)hh.click();setTimeout(()=>{const e2=$("entryCard");if(e2&&!e2.classList.contains("hpfolded"))e2.scrollIntoView({behavior:"smooth",block:"start"})},80)}
  else if(g==="sup"){const b=$("svOpen");if(b)b.click()}else if(g==="mu"){const b=$("muOpen");if(b)b.click()}
  else if(g==="cm"||g==="cf"){chartK=g==="cm"?"m":"f";key="";draw()}});
 return w}
function setTab(t){tab=t;try{sessionStorage.setItem("hp-dr2tab",t)}catch(e){}H.dataset.dr2=t;const w=$("dr2");if(w)w.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-selected",b.dataset.t===t?"true":"false"));scrollTo(0,0)}
function arc(dayOk,nightOk){return `<svg viewBox="0 0 150 150" width="138" height="138" aria-hidden="true"><circle cx="75" cy="75" r="60" fill="none" stroke="#eef1f5" stroke-width="13"/>${dayOk?'<path d="M75 15 A60 60 0 0 1 75 135" fill="none" stroke="#e2ae4f" stroke-width="13" stroke-linecap="round"/>':'<path d="M75 15 A60 60 0 0 1 75 135" fill="none" stroke="#c3ccd6" stroke-width="2" stroke-dasharray="4 5"/>'}${nightOk?'<path d="M75 135 A60 60 0 0 1 75 15" fill="none" stroke="#3d5266" stroke-width="13" stroke-linecap="round"/>':'<path d="M75 135 A60 60 0 0 1 75 15" fill="none" stroke="#c3ccd6" stroke-width="2" stroke-dasharray="4 5"/>'}<circle cx="75" cy="15" r="5" fill="#fff" stroke="#132a40" stroke-width="2"/><circle cx="75" cy="135" r="5" fill="#132a40"/></svg>`}
function todayISO(){const d=new Date();return String(d.getDate()).padStart(2,"0")+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+d.getFullYear()}
function draw(){const w=build();if(!w)return;
 let hist=[];try{hist=compute(days)}catch(e){}
 const n=(typeof editDay!=="undefined"&&editDay!=null)?editDay:(typeof nextDay==="function"?nextDay():1);
 const raw=days.find(d=>d.day===n)||{},yr=hist.find(r=>r.day===n-1),yy=hist.find(r=>r.day===n-2);
 const mu=n=>{try{return window.hpMuDoc?window.hpMuDoc(n):null}catch(e){return null}};
 const wtr=d=>{const r=days.find(x=>x.day===d);if(r&&r.water!=null)return r.water;const m=mu(d);return m&&m.water!=null?m.water:null};
 const last=hist[hist.length-1]||{};const placed=+flock.placed||0;
 const mt=hist.reduce((a,r)=>a+(r.m24||0),0),ate=hist.reduce((a,r)=>a+(r.f24||0),0);
 const alive=last.bRem!=null?last.bRem:placed,store=last.fRem;
 const dOk=raw.fd!=null&&raw.md!=null,nOk=raw.fn!=null&&raw.mn!=null;
 const date=(typeof dateFor==="function"&&flock.start)?dateFor(n):"";
 const k=[(($("fiNo")||{}).value||""),typeof shedNm!=="undefined"?shedNm:"",wide(),days.length,flock.openFeed,flock.placed,document.querySelector("#vDaily section.fcr")?document.querySelector("#vDaily section.fcr").textContent.length:0,flockId,n,JSON.stringify(raw),hist.length,last.bRem,last.fRem,chartK,ro(),wtr(n-1),!!($("svOpen")&&!$("svOpen").hidden),!!($("muOpen")&&!$("muOpen").hidden)].join("|");if(k===key)return;key=k;
 let fcrV=null;try{const sec=document.querySelector("#vDaily section.fcr");if(sec)[...sec.querySelectorAll("tbody tr")].forEach(tr=>{const x=tr.querySelector(".fcrv");if(!x)return;const t=(x.textContent||"").trim();if(/^[0-9.]+$/.test(t))fcrV=t})/* v1.27.00: kg/bag FCR like phone FCR tab (was Intl) */}catch(e){}
 const SI={"زندہ":'<path d="M16 7h.01M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20M20 7l2 .5-2 .5M10 18v3M14 17.75V21M7 18a6 6 0 0 0 3.84-10.61"/>',"آئے چوزے":'<path d="M12 22c6.23-.05 7.87-5.57 7.5-10-.36-4.34-3.95-9.96-7.5-10-3.55.04-7.14 5.66-7.5 10-.37 4.43 1.27 9.95 7.5 10z"/>',"موٹیلٹی":'<path d="M22 17l-8.5-8.5-5 5L2 7M16 17h6v-6"/>',"فیڈ":'<path d="M6 4h12l1 4-1 12H6L5 8z"/><path d="M5 8h14M9 12h6"/>',"سٹور":'<path d="M3 21V9l9-6 9 6v12"/><path d="M7 21v-8h10v8M7 17h10"/>'};
 const cell=(l,v,c)=>`<div${c?` class="${c}"`:""}><b class="n">${v}</b><span>${l}</span></div>`;/* v1.26.101 classic: number over label */
 const fno=(($("fiNo")||{}).value||flock.no||"").toString().trim();$("dr2Shed").textContent=typeof shedNm!=="undefined"?shedNm:"";$("dr2Fl").innerHTML=`فلاک <b class="n">${fno||"—"}</b> ▾`;$("dr2Dy").innerHTML=`دن <b class="n">${n}</b> ▾`;
 const dn=days.length,of=+flock.openFeed||0,dc=(l,v)=>`<div class="dr2day" title="${l}"><span>${l}</span><b class="n">${v}</b>${wide()?"":" <i>›</i>"}</div>`;
 $("dr2Sum").innerHTML=cell("زندہ",N(alive),"big")+(wide()?cell("آئے چوزے",N(placed)):"")+cell("موٹیلٹی",N(mt),"r")+cell("فیڈ",N(ate))+cell("سٹور",N(store),"a");/* v1.26.101 no FCR in strip;: strip back to 1.26.99 cells */
 const isToday=date===todayISO(),pill=dOk&&nOk?'<span class="dr2pill ok">مکمل</span>':!dOk?'<span class="dr2pill amb">دن باقی</span>':'<span class="dr2pill amb">رات باقی</span>';
 const cta=ro()?"":`<button type="button" class="dr2cta" data-go="entry">${ic("pen")}${!dOk?"دن کی اینٹری لکھیں":!nOk?"رات کی اینٹری لکھیں":"اینٹری دیکھیں"}</button>`;
 const sv=$("svOpen")&&!$("svOpen").hidden?`<button type="button" class="dr2o" data-go="sup">${ic("user")}سپروائزر ڈیٹا</button>`:"";
 const mb=$("muOpen")&&!$("muOpen").hidden?`<button type="button" class="dr2o" data-go="mu"><span class="n">Medicine Usage</span>${ic("pill")}</button>`:"";
 const v=x=>x==null?'<b class="pd">—</b>':`<b class="n">${N(x)}</b>`;
 const sofar=(raw.fd||0)+(raw.fn||0);
 const dm=yr&&yy?yr.m24-yy.m24:null;
 const slots=Math.max(28,Math.ceil(Math.max(hist.length,n)/7)*7),vals=hist.map(r=>chartK==="m"?r.m24||0:r.f24||0),mx=Math.max(1,...vals);
 let bars="";for(let i=1;i<=slots;i++){const r=hist.find(x=>x.day===i);bars+=r?`<i class="${i===n?"t":"d"}" style="height:${Math.max(3,Math.round((chartK==="m"?r.m24||0:r.f24||0)/mx*60))}px"></i>`:"<i></i>"}
 let ax="";for(let i=1;i<=slots/7;i++)ax+=`<span>W${i}</span>`;
 $("dr2Today").innerHTML=`<div class="dr2card dr2dial"><div class="dr2th"><span class="h dr2day">${isToday?"آج · ":""}دن <b class="n">${n}</b> ›</span><span class="d n">${date}</span>${pill}</div>
 <div class="dr2dw"><div class="side"><div class="lb">${ic("sun")}دن</div><div class="v"><span>فیڈ</span>${v(raw.fd)}</div><div class="v"><span>موٹیلٹی</span>${v(raw.md)}</div></div>
 <div class="mid">${arc(dOk,nOk)}<div class="c"><span>${dOk&&nOk?"24 گھنٹے":"اب تک"}</span><b class="n">${N(sofar)}</b><span>بیگ</span></div></div>
 <div class="side"><div class="lb">${ic("moon")}رات</div><div class="v"><span>فیڈ</span>${v(raw.fn)}</div><div class="v"><span>موٹیلٹی</span>${v(raw.mn)}</div></div></div>
 ${cta?`<div class="dr2bar">${cta}</div>`:""}</div>
 ${sv||mb?`<div class="dr2two">${mb}${sv}</div>`:""}
 ${yr?`<div class="dr2card dr2cmp"><div><span>کل کی فیڈ</span><b class="n">${N(yr.f24)}</b> <small>بیگ</small></div><div><span>کل کی موٹیلٹی</span><b class="n">${N(yr.m24)}</b>${dm?` <em class="n ${dm>0?"up":"dn"}">${dm>0?"▲":"▼"} ${Math.abs(dm)}</em>`:""}</div><div><span>کل کا پانی</span><b class="n">${wtr(n-1)==null?"—":N(wtr(n-1))+" L"}</b></div></div>`:""}
 ${hist.length?`<div class="dr2card dr2ch"><div class="chh"><span>${chartK==="m"?"روزانہ موٹیلٹی":"روزانہ فیڈ"}</span><div class="chips"><button type="button" data-go="cm" class="${chartK==="m"?"on":""}">موٹیلٹی</button><button type="button" data-go="cf" class="${chartK==="f"?"on":""}">فیڈ</button></div></div><div class="bars" style="grid-template-columns:repeat(${slots},1fr)">${bars}</div><div class="ax n" style="grid-template-columns:repeat(${slots/7},1fr)">${ax}</div></div>`:""}`}
// Windows (v1.26.99): record full width (entry opens beside it from the heading chip); below, FCR cards full width with
// 3 buttons (ہفتہ کا وزن / فلاک کی معلومات / Final FCR) opening that part in a right panel. Everything is put back when off.
const PL=[];
const FB={w:["ہفتہ کا وزن",'<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>'],i:["فلاک کی معلومات",'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'],f:["Final FCR",'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>']};
const fcrSec=()=>document.querySelector("#vDaily section.fcr"),finSec=()=>document.querySelector('#vDaily section[aria-label="Final FCR"]');
function wOpen(o){const f=$("fcrForm"),h=document.querySelector('.hpxh[data-f="fcrForm"]');if(f&&h&&f.hidden===o)h.click()}
function panel(k){const B=$("dr2B");if(!B)return;const was=B.dataset.p||"";if(k===was)k="";B.dataset.p=k;
 B.querySelectorAll(".fbar button").forEach(b=>b.classList.toggle("on",b.dataset.p===k));
 if(was==="w"&&k!=="w")wOpen(false);if(k==="w")wOpen(true)}
function place(on){const w=$("dr2");if(!w)return;
 if(on&&!$("dr2G")){const R=document.createElement("div"),L=document.createElement("div"),g=document.createElement("div"),B=document.createElement("div"),RC=document.createElement("div");
  R.id="dr2R";L.id="dr2L";g.id="dr2G";B.id="dr2B";RC.id="dr2RC";g.append(R,L);B.append(RC);w.append(g,B);
  const mv=(el,to)=>{if(!el)return;const m=document.createComment("dr2");el.before(m);PL.push([el,m]);to.append(el)};
  mv($("entryCard"),R);mv($("histSec"),L);mv($("fcrForm"),RC);mv($("flockEnd"),RC);mv(finSec(),RC);mv(fcrSec(),B);
  const sec=fcrSec();if(sec){const bar=document.createElement("div");bar.className="fbar";
   bar.innerHTML=Object.entries(FB).filter(([k])=>!(k==="w"&&ro())).map(([k,[t,p]])=>`<button type="button" data-p="${k}">${S(p)}<span>${t}</span></button>`).join("");
   const h2=sec.querySelector("h2");if(h2)h2.after(bar);else sec.prepend(bar);bar.addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b)panel(b.dataset.p)})}}
 else if(!on&&$("dr2G")){panel("");const bar=document.querySelector("#vDaily .fbar");if(bar)bar.remove();while(PL.length){const[el,m]=PL.pop();m.replaceWith(el)}$("dr2G").remove();$("dr2B").remove()}}
// FCR weekly cards (phone FCR tab + Windows), built from the existing weekly table so every column stays, in the same order
let faK="";
function cards(){const sec=fcrSec();if(!sec)return;const tb=sec.querySelector("table");if(!tb)return;
 const th=[...tb.querySelectorAll("thead th")].map(x=>x.textContent.replace(/\s+/g," ").trim());
 const rows=[...tb.querySelectorAll("tbody tr[data-week]")];let ld=0;try{ld=Math.max(0,...days.map(d=>d.day))}catch(e){}
 const k=th.join("|")+tb.tBodies[0].innerHTML+ld;let A=$("fA");if(A&&k===faK&&A.parentElement===sec)return;faK=k;
 if(!A){A=document.createElement("div");A.id="fA"}const tw=tb.closest(".tablewrap")||tb;tw.after(A);
 const fc=th.map((t,i)=>/FCR/.test(t)?i:-1).filter(i=>i>=0),bi=th.findIndex(t=>/\(گرام\)$/.test(t)&&!/^Weekly/.test(t)),di=th.indexOf("فرق");
 const skip=new Set([0,...fc,bi,di].filter(i=>i>=0));
 const lb=t=>t.replace("(گرام)","(g)").replace("(کلو)","(kg)"),SL={"Total Bird":"کل برڈ","Weekly Feed":"ہفتہ فیڈ","Total Feed":"کل فیڈ","Weekly Mortality":"ہفتہ موٹیلٹی","Total Mortality":"کل موٹیلٹی","Remaining Bird":"باقی برڈ","Weekly Weight (g)":"ہفتہ وزن g","Total Weight (kg)":"کل وزن kg"},sl=t=>SL[lb(t)]||lb(t);
 const ring=(p,col,t)=>`<div class="rg"><svg viewBox="0 0 58 58"><g fill="none" stroke="#c5cfda" stroke-width="1"><ellipse cx="29" cy="29" rx="10" ry="23.5"/><path d="M29 5.5v47M5.5 29h47M9 17h40M9 41h40"/></g><circle cx="29" cy="29" r="25" fill="none" stroke="#eef1f5" stroke-width="2.5"/>${p>0?`<circle cx="29" cy="29" r="25" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="${(p*157.1).toFixed(1)} 157.1" transform="rotate(-90 29 29)"/>`:""}</svg><div class="c"><b class="n">${t}</b></div></div>`;
 let last=null;
 const html=rows.map(tr=>{const c=[...tr.cells].map(x=>(x.childNodes[0]&&x.childNodes[0].nodeType===3?x.childNodes[0].textContent:x.textContent).trim());const tg=[...tr.cells].map(x=>{const t=x.querySelector(".sale");return t?t.textContent.trim():""});/* v1.27.00: خود لکھی / سپروائزر tags */
  const w=+c[0],cur=tr.classList.contains("part"),p=cur?Math.max(0,Math.min(7,ld-(w-1)*7))/7:1,f=fc[0]!=null?c[fc[0]]||"—":"—",it=fc[1]!=null?c[fc[1]]||"—":"—";
  if(!cur&&/\d/.test(f))last={f,it,tw:c[th.findIndex(t=>/^Total Weight/.test(t))]};
  const dv=di>=0?c[di]:"",brd=bi>=0?`<span class="brd"><span class="bn n">${th[bi].replace(/\s*\(.*$/,"")}</span> <em class="n ${/^-/.test(dv)?"dn":/^\+/.test(dv)?"up":""}">${dv||"—"}</em></span>`:"";
  const cells=th.map((t,i)=>skip.has(i)?"":`<div><span><i class="ls">${String(sl(t)).replace(/\s+(kg|g)$/," <bdi dir=\"ltr\">($1)</bdi>")}</i></span><b class="n">${c[i]||"—"}</b>${tg[i]?`<em class="tg">${tg[i]}</em>`:""}</div>`).join("");
  return `<div class="node${cur?" cur":""}">${ring(p,cur?"#e2ae4f":"#15304a",it)}<div class="nb"><div class="nh"><span class="h">ہفتہ <span class="n">${w}</span></span><span class="chip"><b class="n">${f}</b></span>${cur&&p<1?`<span class="pill">دن <span class="n">${Math.round(p*7)}/7</span></span>`:""}${brd}</div><div class="c8">${cells}</div></div></div>`}).join("");
 A.innerHTML=rows.length?`<div class="dr2fh"><div class="sum"><div><span>FCR</span><b class="n">${last?last.f:"—"}</b></div><div><span>Intl</span><b class="n">${last?last.it:"—"}</b></div><div><span>کل وزن</span><b class="n">${last&&last.tw||"—"}</b></div></div><div class="dr2fb">${ro()?"":`<button type="button" data-y="w">+ ہفتہ کا وزن</button>`}<button type="button" data-y="f"><span class="n" dir="ltr">Final FCR · End Date</span></button></div></div><div class="tl">${html}</div>`:""}
function tick(){const on=onNow(),ww=false;H.classList.toggle("dr2x",on&&wide());/* v1.26.101: Windows uses the same 4 tabs */if(on!==H.classList.contains("dr2")){H.classList.toggle("dr2",on);if(on)setTab(tab);else delete H.dataset.dr2}
 if(ww!==H.classList.contains("dr2w")){H.classList.toggle("dr2w",ww);if(on)build();place(ww);key=""}
 if(on){try{draw()}catch(e){}try{cards()}catch(e){}try{rec()}catch(e){}try{finfo()}catch(e){}if(ww){const g=$("dr2G"),ec=$("entryCard");if(g&&ec)g.classList.toggle("eo",!ec.classList.contains("hpfolded")&&!ro())}}}
// an entry opened from anywhere (record row tap, heading) shows on the آج tab
// v1.26.101 FCR buttons, compact phone record, flock info list
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#fA .dr2fb [data-y]");if(!b)return;
 if(b.dataset.y==="w"){const h=document.querySelector('.hpxh[data-f="fcrForm"]');if(h)h.click();const f=$("fcrForm");if(f&&!f.hidden)setTimeout(()=>f.scrollIntoView({behavior:"smooth",block:"start"}),60)}
 else{const on=H.dataset.dr2fin!=="1";if(on)H.dataset.dr2fin="1";else delete H.dataset.dr2fin;b.classList.toggle("on",on);const f=finSec();if(on&&f)setTimeout(()=>f.scrollIntoView({behavior:"smooth",block:"start"}),60)}});
let rcK="";
function rec(){const t=$("hist");if(!t)return;let R2=$("dr2RT");
 const th=[...t.querySelectorAll("thead th")].map(x=>x.textContent.trim()),feed=th[2]==="سٹور فیڈ",bird=th[2]==="سٹور برڈ";
 const k=wide()+"|"+t.className+"|"+t.innerHTML.length+"|"+(t.tBodies[0]?t.tBodies[0].innerHTML:"");if(k===rcK&&R2)return;rcK=k;
 if(!R2){R2=document.createElement("table");R2.id="dr2RT";t.after(R2);R2.addEventListener("click",e=>{const r=e.target.closest("tr[data-d]");if(!r)return;const o=t.querySelector(`tbody tr[data-day="${r.dataset.d}"]`);if(o)o.click()})}
 const on=!wide()&&(feed||bird);t.classList.toggle("dr2hid",on);R2.hidden=!on;if(!on){R2.innerHTML="";return}
 R2.className=t.classList.contains("hpall")?"hpall":"";
 const rows=[...t.querySelectorAll("tbody tr[data-day]")],z=x=>`<i class="${/^0$|^—$/.test(x)?"z":""}">${x}</i>`,tx=c=>c?(c.childNodes[0]&&c.childNodes[0].nodeType===3?c.childNodes[0].textContent:c.textContent).trim():"";
 const hd=feed?[["دن","تاریخ"],["سٹور فیڈ","ان|آؤٹ"],["24 گھنٹے","دن|رات"],["باقی","ٹوٹل"]]:[["دن","تاریخ"],["سٹور برڈ",""],["24 گھنٹے","دن|رات"],["بقایا برڈ","ٹوٹل موٹیلٹی"]];
 const H2=`<thead><tr>${hd.map(([a,b])=>`<th><b>${a}</b>${b?`<small>${b.split("|").map(x=>`<i>${x}</i>`).join("")}</small>`:""}</th>`).join("")}</tr></thead>`;
 const B=rows.map((r,ix)=>{const c=[...r.cells],v=i=>tx(c[i]),neg=i=>c[i]&&c[i].classList.contains("neg")?" neg":"",sale=c[7]&&c[7].querySelector(".sale")?c[7].querySelector(".sale").outerHTML:"";
  const d=v(0).slice(0,5),cls=(r.classList.contains("hpold")?"hpold ":"")+(ix===rows.length-1?"now":"");
  return feed?`<tr data-d="${r.dataset.day}" class="${cls}"><td class="dt"><b class="n">${v(1)}</b><small class="n">${d}</small></td><td><b class="n">${v(2)}</b><small class="n">${z(v(3))}${z(v(4))}</small></td><td><b class="n">${v(7)}</b><small class="n">${z(v(5))}${z(v(6))}</small></td><td><b class="n nv${neg(9)}">${v(9)}</b><small class="n"><i>${v(8)}</i></small></td></tr>`
   :`<tr data-d="${r.dataset.day}" class="${cls}"><td class="dt"><b class="n">${v(1)}</b><small class="n">${d}</small></td><td><b class="n">${v(2)}</b></td><td><b class="n">${v(5)}</b><small class="n">${z(v(3))}${z(v(4))}</small></td><td><b class="n nv${neg(7)}">${v(7)}</b><small class="n"><i>${v(6)}</i></small>${sale}</td></tr>`}).join("");
 R2.innerHTML=H2+"<tbody>"+B+"</tbody>"}
let fiK="";
function finfo(){const fe=$("flockEnd");if(!fe)return;const g=id=>$(id),val=id=>((g(id)||{}).value||"").toString().trim();
 const br=g("fiBr"),brt=br&&br.selectedIndex>0?br.options[br.selectedIndex].text:"",gr=(g("fiGr")||{dataset:{}}).dataset.v,grt=gr==="a"?"A Grade":gr==="s"?"Starter":"";
 let st="";try{st=flock.start&&typeof dateFor==="function"?dateFor(1):""}catch(e){}
 const it=[["فلاک نمبر",val("fiNo")],["آغاز",st],["آئے چوزے",val("fiPl")?N(+val("fiPl")):""],["نسل (چوزہ)",brt],["شروع کی فیڈ",val("fiFd")],["چوزوں کی کمپنی",val("fiCo"),1],["اوسط وزن",val("fiDow")?val("fiDow")+" g":""],["قسم",grt]];
 const k=JSON.stringify(it);let L=$("dr2Fi");if(k===fiK&&L)return;fiK=k;
 if(!L){L=document.createElement("div");L.id="dr2Fi";const f=$("fiForm");(f||fe.querySelector("h2")).after(L)}
 L.innerHTML=it.map(([a,b,u])=>`<div><span>${a}</span><b class="${u?"u":"n"}">${b||"—"}</b></div>`).join("")}
const obs=()=>{const ec=$("entryCard");if(!ec)return setTimeout(obs,600);new MutationObserver(()=>{if(H.classList.contains("dr2")&&!H.classList.contains("dr2w")&&!ec.classList.contains("hpfolded")&&tab!=="today")setTab("today")}).observe(ec,{attributes:true,attributeFilter:["class"]})};obs();
mq.addEventListener("change",tick);setInterval(tick,1000);setTimeout(tick,500);
})()}catch(e){setTimeout(()=>{throw e})}

;try{document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".dr2day");if(!t||!window.hpDayOpen)return;const b=t.querySelector(".n");hpDayOpen(parseInt(((b||t).textContent||"").replace(/\D/g,""))||undefined)})}catch(e){}

/* v1.26.102 (her 2026-12-18): '💊 اسٹاک' chip beside پچھلا ریکارڈ -> used medicines: آئی | استعمال | بچی. Farm only. Vaccine (name/trad has vac / ویکسین) = used once -> ختم. */
;try{(function(){
const $=id=>document.getElementById(id),E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const isVac=x=>/vac|ویکسین|ویکسن/i.test((x.name||"")+" "+(x.trad||""));
function rows(){const S=window.hpMuStock&&window.hpMuStock();if(!S)return null;
 const R=S.l.filter(x=>x.use>0).map(x=>{const v=isVac(x),inn=x.inn-x.out,rem=Math.round((inn-x.use)*1000)/1000,lu=S.last[x.k]||0;
  const st=v?"v":inn<=0?"bad":rem<0?"over":rem<=0?"end":lu===S.L?"on":lu===S.L-1?"y":"used";const H=S.hist?S.hist(x.k):[];let sk=0;for(let n=lu;H.some(r=>r.day===n&&r.d+r.n>0);n--)sk++;const lr=H.find(r=>r.day===lu)||{};return {...x,v,inn,rem,lu,st,sk,ls:lr.n>0?"رات":"دن"}});
 const o={on:0,y:0.5,used:1,over:2,bad:2,end:3,v:4};R.sort((a,b)=>o[a.st]-o[b.st]||b.lu-a.lu||a.name.localeCompare(b.name));return {R,f:S.f}}
const TG={on:["چل رہی","on"],end:["ختم","end"],bad:["یونٹ؟","bad"]};
let DK="";function hist(x,f){const S=window.hpMuStock();if(!S||!S.hist)return "";const H=S.hist(x.k),dm=n=>{const i=S.iso(n);return i&&typeof dmy==="function"?dmy(i):""};let td=0,tn=0;H.forEach(r=>{td+=r.d;tn+=r.n});const q=v=>v>0?f(v,x.unit):"—";
 return `<div class="rc"><div class="rh"><span>دن</span><span>تاریخ</span><span>دن</span><span>رات</span><span>کل</span></div><div class="rl">`+H.map(r=>`<div class="rr"><b class="en">${r.day}</b><span class="en">${dm(r.day).slice(0,5)}</span><span class="en">${q(r.d)}</span><span class="en">${q(r.n)}</span><b class="en">${q(r.d+r.n)}</b></div>`).join("")+`</div><div class="rt"><span>ٹوٹل · ${H.length} دن</span><span class="en">${q(td)}</span><span class="en">${q(tn)}</span><b class="en">${q(td+tn)}</b></div></div>`}
let MF="a";function draw(){const sh=$("dr2Ms");if(!sh||sh.hidden)return;const D0=rows(),b=sh.querySelector(".bd");if(!D0){b.innerHTML="";return}
 const S=window.hpMuStock(),MODE="s";D0.R.forEach(x=>{let d=0,n=0;(S&&S.hist?S.hist(x.k):[]).forEach(r=>{d+=r.d;n+=r.n});x.dU=d;x.nU=n});
 const D=MODE==="f"&&MF!=="a"?{f:D0.f,R:D0.R.filter(x=>(MF==="d"?x.dU:x.nU)>0).map(x=>({...x,use:MF==="d"?x.dU:x.nU}))}:D0;
 const {R,f}=D,c=k=>R.filter(x=>k.includes(x.st)).length,inn=x=>x.inn>0?f(x.inn,x.unit):"—";
 const row=x=>{const p=x.inn>0?Math.max(0,Math.min(1,x.rem/x.inn)):0;return `<div class="ar${x.k===DK?" op":""}${x.st==="bad"||x.st==="over"?" red":""}" data-k="${E(x.k)}"><div class="an"><b class="en">${E(x.name)}</b>${x.st==="on"?'<i class="dt"></i>':""}${x.st==="on"||x.st==="y"?`<small class="mrn">${x.sk>1?`<bdi class="en">${x.sk}</bdi> دن سے · `:""}آخری بار: دن <bdi class="en">${x.lu}</bdi>، ${x.ls}</small>`:""}${x.st==="bad"?'<i class="tg bad">یونٹ؟</i>':""}${x.trad&&x.trad.toLowerCase()!==x.name.toLowerCase()?`<small class="en">${E(x.trad)}</small>`:""}<i class="msm"><i style="width:${Math.round(p*100)}%"></i></i></div><span class="c en">${inn(x)}</span><span class="c en">${f(x.use,x.unit)}${MODE==="s"&&x.dU>0&&x.nU>0?`<small class="dn2"><i>دن</i> ${f(x.dU,x.unit)}<br><i>رات</i> ${f(x.nU,x.unit)}</small>`:MODE==="s"?`<small class="dn2"><i>${x.dU>0?"دن":"رات"}</i></small>`:""}</span><b class="c en">${f(x.rem,x.unit)}</b></div>`+(x.k===DK?hist(x,f):"")};
 const grp=(t,L)=>L.length?`<div class="ag"><div class="agh"><span>${t} <i class="en">${L.length}</i></span><span class="c">آئی</span><span class="c">استعمال</span><span class="c">بچی</span></div>${L.map(row).join("")}</div>`:"";
 const V=R.filter(x=>x.st==="v"),vk=V.find(x=>x.k===DK);
 const h=`<div class="sm"><div><b class="n">${R.length}</b><span>استعمال ہوئیں</span></div><div><b class="n">${c(["on"])}</b><span>آج چل رہی</span></div><div><b class="n">${c(["y"])}</b><span>کل تک چلی</span></div><div><b class="n">${c(["end","v"])}</b><span>ختم</span></div></div>`+(MODE==="f"?`<div class="msf">${[["a","سب"],["d","دن"],["n","رات"]].map(([k,t])=>`<button type="button" data-mf="${k}" class="${MF===k?"on":""}">${t} <i class="en">${k==="a"?D0.R.length:D0.R.filter(x=>(k==="d"?x.dU:x.nU)>0).length}</i></button>`).join("")}</div>`:"")+
 (R.length?((V.length?`<div class="vg"><span class="vh">ویکسین</span>${V.map(x=>`<span class="vc${x.k===DK?" op":""}" data-k="${E(x.k)}"><b class="en">${E(x.name)}</b><small class="en">${f(x.inn>0?x.inn:x.use,x.unit)}</small><em>ڈن</em></span>`).join("")}</div>${vk?`<div class="ag vr">${hist(vk,f)}</div>`:""}`:"")+grp("آج چل رہی",R.filter(x=>x.st==="on"))+grp("کل تک چلی",R.filter(x=>x.st==="y"))+grp("باقی",R.filter(x=>["used","over","bad"].includes(x.st)))+grp("ختم",R.filter(x=>x.st==="end")))
  :`<p class="em">ابھی کوئی دوائی استعمال نہیں لکھی</p>`);
 if(b.dataset.k!==h){b.dataset.k=h;b.innerHTML=h}}
function open(){let sh=$("dr2Ms");if(!sh){sh=document.createElement("div");sh.id="dr2Ms";sh.hidden=true;sh.innerHTML=`<div class="bg" data-x="1"></div><div class="pn" role="dialog" aria-label="میڈیسن اسٹاک"><div class="hd"><b>میڈیسن اسٹاک</b><button type="button" data-x="1" aria-label="بند کریں">✕</button></div><div class="bd"></div></div>`;document.body.appendChild(sh);sh.addEventListener("click",e=>{if(e.target.closest("[data-x]")){sh.hidden=true;return}const mf=e.target.closest("[data-mf]");if(mf){MF=mf.dataset.mf;DK="";draw();return}const r=e.target.closest("[data-k]");if(r){DK=DK===r.dataset.k?"":r.dataset.k;draw()}})}
 DK="";sh.hidden=false;draw()}
window.hpMsOpen=open;
{const ob=window.hpBack;window.hpBack=function(){const s=$("dr2Ms");if(s&&!s.hidden){if(DK){DK="";draw();return true}s.hidden=true;return true}return ob?ob():false}}
function tick(){const hh=document.querySelector("#histSec>.histhd");if(!hh)return;let b=$("dr2MsB");
 const on=document.documentElement.classList.contains("dr2")&&!!(window.hpMuStock&&window.hpMuStock());
 if(!b&&on){b=document.createElement("button");b.type="button";b.id="dr2MsB";b.className="dr2msb";b.innerHTML='<span>💊</span>اسٹاک';b.addEventListener("click",open);const h=$("histH");(h||hh.firstChild).after(b)}
 if(b&&b.hidden===on)b.hidden=!on;if(!on){const s=$("dr2Ms");if(s)s.hidden=true}draw();wl(hh)}
/* v1.26.104 (her): feed warning / End Date-Lock note = thin strip coming out of the stock chip, same heading row */
const IC={r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18v.5"/></svg>',l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'};
function wl(hh){let w=$("dr2Wl");const H=document.documentElement,on=H.classList.contains("dr2");let k="",t="",h="";
 if(on){const fw=document.querySelector("#hpFWDaily:not([hidden]) .hpFeedWarn"),lk=$("lkBar");
  if(fw){const sp=fw.querySelector(".fwt span"),bd=sp?[...sp.querySelectorAll("bdi")].map(x=>x.textContent):[];if(bd.length){k=fw.classList.contains("red")?"r":"a";h=`فیڈ منگوا لیں · <bdi>${E(bd[0])}</bdi> بیگ · <bdi>${E(bd[1]||"")}</bdi> دن${/سے/.test(sp.textContent)?" سے کم":""}`}}
  else if(lk&&!lk.hidden){const m=(lk.textContent||"").match(/\d{1,2}[-\/]\d{1,2}[-\/]\d{4}/);if(m){k="l";h=`فلاک ختم <bdi>${E(m[0])}</bdi> · لاک نہیں`}}}
 if(!h){if(w)w.remove();return}
 const x=k+"|"+h;if(!w){w=document.createElement("span");w.id="dr2Wl";w.setAttribute("role","status")}
 const after=$("dr2MsB")&&!$("dr2MsB").hidden?$("dr2MsB"):$("histH");if(after&&w.previousElementSibling!==after)after.after(w);
 if(w.dataset.k!==x){w.dataset.k=x;w.className="dr2wl "+(k==="r"?"r":"l");w.innerHTML=(k==="r"||k==="a"?IC.r:IC.l)+`<span>${h}</span>`}}
setInterval(tick,1000);setTimeout(tick,600);
/* PDF in logo sheet (rule: all PDFs there) */
const pdf=pt=>{const D=rows();if(!D||!D.R.length){pt&&pt("No medicine used yet.",true);return}const {R,f}=D,st={on:"In use",end:"Finished",v:"Vaccine · Finished",bad:"Unit?",over:"Over used"};
 const h=`<thead><tr><th>Sr</th><th>Medicine</th><th>Traditional</th><th class="r">In</th><th class="r">Used</th><th class="r">Left</th><th>Status</th></tr></thead><tbody>`+R.map((x,i)=>`<tr><td>${i+1}</td><td>${E(x.name)}</td><td>${E(x.trad||"")}</td><td class="r">${x.inn>0?f(x.inn,x.unit):"—"}</td><td class="r">${f(x.v&&x.inn>0?x.inn:x.use,x.unit)}</td><td class="r">${x.v?"—":f(x.rem,x.unit)}</td><td>${st[x.st]||""}</td></tr>`).join("")+"</tbody>";
 return billPdf({title:"Medicine Stock",info:[["Report Date",typeof dmy==="function"?dmy(todayISO()):""]],table:h,sum:[["Medicines used",String(R.length)],["In use",String(R.filter(x=>x.st==="on").length)],["Finished",String(R.filter(x=>x.st==="end"||x.st==="v").length)]],file:"Medicine Stock",fit:1},pt)};
try{const o=pdfItems;pdfItems=function(){const L=o.apply(this,arguments);try{if(view==="daily"&&document.documentElement.classList.contains("dr2")&&window.hpMuStock&&window.hpMuStock()){const D=rows();if(D&&D.R.length)L.push({k:"m",c:"#0f6b73",t:"Medicine Stock",sub:"استعمال ہونے والی دوائیاں · آئی، استعمال، بچی",run:pdf})}}catch(e){}return L}}catch(e){}
})()}catch(e){setTimeout(()=>{throw e})}
/* v1.26.104: Windows - supervisor button sits inside the navy top card beside the logo */
(function(){const $=i=>document.getElementById(i),H=document.documentElement;
function mv(){const b=$("supBtn"),t=$("dr2Top");if(!b)return;const inT=b.parentNode===t;
  if(t&&H.classList.contains("dr2x")){if(!inT)t.appendChild(b)}else if(inT){const r=$("flRow");if(r)r.appendChild(b)}}
setInterval(mv,1000);setTimeout(mv,700);})();
