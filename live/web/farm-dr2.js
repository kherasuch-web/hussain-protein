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
 w.innerHTML=`<div class="dr2sum" id="dr2Sum"></div><div class="dr2seg" role="tablist">${[["today","آج"],["rec","ریکارڈ"],["fcr","FCR"],["flk","فلاک"]].map(([k,t])=>`<button type="button" role="tab" data-t="${k}">${t}</button>`).join("")}</div><div id="dr2Today"></div>`;
 v.prepend(w);w.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-selected",b.dataset.t===tab?"true":"false"));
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
 const k=[wide(),days.length,flock.openFeed,flock.placed,document.querySelector("#vDaily section.fcr")?document.querySelector("#vDaily section.fcr").textContent.length:0,flockId,n,JSON.stringify(raw),hist.length,last.bRem,last.fRem,chartK,ro(),wtr(n-1),!!($("svOpen")&&!$("svOpen").hidden),!!($("muOpen")&&!$("muOpen").hidden)].join("|");if(k===key)return;key=k;
 let fcrV=null;try{const sec=document.querySelector("#vDaily section.fcr");if(sec)[...sec.querySelectorAll("tbody tr")].forEach(tr=>{const x=tr.querySelector(".fcrv");if(!x)return;const t=(x.textContent||"").trim();if(/^[0-9.]+$/.test(t))fcrV=t})/* v1.27.00: kg/bag FCR like phone FCR tab (was Intl) */}catch(e){}
 const SI={"زندہ":'<path d="M16 7h.01M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20M20 7l2 .5-2 .5M10 18v3M14 17.75V21M7 18a6 6 0 0 0 3.84-10.61"/>',"آئے چوزے":'<path d="M12 22c6.23-.05 7.87-5.57 7.5-10-.36-4.34-3.95-9.96-7.5-10-3.55.04-7.14 5.66-7.5 10-.37 4.43 1.27 9.95 7.5 10z"/>',"موٹیلٹی":'<path d="M22 17l-8.5-8.5-5 5L2 7M16 17h6v-6"/>',"فیڈ":'<path d="M6 4h12l1 4-1 12H6L5 8z"/><path d="M5 8h14M9 12h6"/>',"سٹور":'<path d="M3 21V9l9-6 9 6v12"/><path d="M7 21v-8h10v8M7 17h10"/>'};
 const cell=(l,v,c)=>`<div${c?` class="${c}"`:""} title="${l}"><span${wide()&&SI[l]?' class="ic"':""}>${wide()&&SI[l]?S(SI[l]):l}</span><b class="n">${v}</b></div>`;
 const dn=days.length,of=+flock.openFeed||0,dc=(l,v)=>`<div class="dr2day" title="${l}"><span>${l}</span><b class="n">${v}</b>${wide()?"":" <i>›</i>"}</div>`;
 $("dr2Sum").innerHTML=wide()?cell("زندہ",N(alive),"big")+cell("آئے چوزے",N(placed))+cell("موٹیلٹی",N(mt))+cell("فیڈ",N(ate))+cell("سٹور",N(store))+cell("FCR",fcrV||"—")+cell("شروع کی فیڈ",N(of))+dc("درج دن",N(dn))
  :cell("زندہ",N(alive),"big")+cell("موٹیلٹی",N(mt))+cell("فیڈ",N(ate))+cell("سٹور",N(store))+`<div class="dr2sum2">${cell("آئے چوزے",N(placed))+cell("شروع کی فیڈ",N(of))+dc("درج دن",N(dn))}</div>`;/* v1.27.00: old flock strip cells back */
 const isToday=date===todayISO(),pill=dOk&&nOk?'<span class="dr2pill ok">مکمل</span>':!dOk?'<span class="dr2pill amb">دن باقی</span>':'<span class="dr2pill amb">رات باقی</span>';
 const cta=ro()?"":`<button type="button" class="dr2cta" data-go="entry">${ic("pen")}${!dOk?"دن کی اینٹری لکھیں":!nOk?"رات کی اینٹری لکھیں":"اینٹری دیکھیں"}</button>`;
 const sv=$("svOpen")&&!$("svOpen").hidden?`<button type="button" class="dr2o" data-go="sup">${ic("user")}سپروائزر</button>`:"";
 const mb=$("muOpen")&&!$("muOpen").hidden?`<button type="button" class="dr2o" data-go="mu">${ic("pill")}<span class="n">Usage</span></button>`:"";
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
 ${cta||sv||mb?`<div class="dr2bar">${cta}${sv}${mb}</div>`:""}</div>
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
 const lb=t=>t.replace("(گرام)","(g)").replace("(کلو)","(kg)"),SL={"Total Bird":"Total Bird","Weekly Feed":"Wk Feed","Total Feed":"Total Feed","Weekly Mortality":"Wk Mort.","Total Mortality":"Total Mort.","Remaining Bird":"Remaining","Weekly Weight (g)":"Wk Wt (g)","Total Weight (kg)":"Total Wt (kg)"},sl=t=>SL[lb(t)]||lb(t);
 const ring=(p,col,t)=>`<div class="rg"><svg viewBox="0 0 58 58"><g fill="none" stroke="#c5cfda" stroke-width="1"><ellipse cx="29" cy="29" rx="10" ry="23.5"/><path d="M29 5.5v47M5.5 29h47M9 17h40M9 41h40"/></g><circle cx="29" cy="29" r="25" fill="none" stroke="#eef1f5" stroke-width="2.5"/>${p>0?`<circle cx="29" cy="29" r="25" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="${(p*157.1).toFixed(1)} 157.1" transform="rotate(-90 29 29)"/>`:""}</svg><div class="c"><b class="n">${t}</b></div></div>`;
 let last=null;
 const html=rows.map(tr=>{const c=[...tr.cells].map(x=>(x.childNodes[0]&&x.childNodes[0].nodeType===3?x.childNodes[0].textContent:x.textContent).trim());const tg=[...tr.cells].map(x=>{const t=x.querySelector(".sale");return t?t.textContent.trim():""});/* v1.27.00: خود لکھی / سپروائزر tags */
  const w=+c[0],cur=tr.classList.contains("part"),p=cur?Math.max(0,Math.min(7,ld-(w-1)*7))/7:1,f=fc[0]!=null?c[fc[0]]||"—":"—",it=fc[1]!=null?c[fc[1]]||"—":"—";
  if(!cur&&/\d/.test(f))last={f,it,tw:c[th.findIndex(t=>/^Total Weight/.test(t))]};
  const dv=di>=0?c[di]:"",brd=bi>=0?`<span class="brd"><span class="bn">${th[bi].replace(/\s*\(.*$/,"")}</span><b class="n">${c[bi]||"—"} g</b><em class="n ${/^-/.test(dv)?"dn":/^\+/.test(dv)?"up":""}">${dv||"—"}</em></span>`:"";
  const cells=th.map((t,i)=>skip.has(i)?"":`<div><span><i class="lf">${lb(t)}</i><i class="ls">${sl(t)}</i></span><b class="n">${c[i]||"—"}</b>${tg[i]?`<em class="tg">${tg[i]}</em>`:""}</div>`).join("");
  return `<div class="node${cur?" cur":""}">${ring(p,cur?"#e2ae4f":"#15304a",it)}<div class="nb"><div class="nh"><span class="h">ہفتہ <span class="n">${w}</span></span><span class="chip"><b class="n">${f}</b></span>${cur&&p<1?`<span class="pill">دن <span class="n">${Math.round(p*7)}/7</span></span>`:""}${brd}</div><div class="c8">${cells}</div></div></div>`}).join("");
 A.innerHTML=rows.length?`<div class="sum"><div class="a"><span>FCR</span><b class="n">${last?last.f:"—"}</b></div><div class="a"><span>Intl</span><b class="n">${last?last.it:"—"}</b></div><div><span>کل وزن</span><b class="n">${last&&last.tw||"—"}</b></div></div><div class="tl">${html}</div>`:""}
function tick(){const on=onNow(),ww=on&&wide();if(on!==H.classList.contains("dr2")){H.classList.toggle("dr2",on);if(on)setTab(tab);else delete H.dataset.dr2}
 if(ww!==H.classList.contains("dr2w")){H.classList.toggle("dr2w",ww);if(on)build();place(ww);key=""}
 if(on){try{draw()}catch(e){}try{cards()}catch(e){}if(ww){const g=$("dr2G"),ec=$("entryCard");if(g&&ec)g.classList.toggle("eo",!ec.classList.contains("hpfolded")&&!ro())}}}
// an entry opened from anywhere (record row tap, heading) shows on the آج tab
const obs=()=>{const ec=$("entryCard");if(!ec)return setTimeout(obs,600);new MutationObserver(()=>{if(H.classList.contains("dr2")&&!H.classList.contains("dr2w")&&!ec.classList.contains("hpfolded")&&tab!=="today")setTab("today")}).observe(ec,{attributes:true,attributeFilter:["class"]})};obs();
mq.addEventListener("change",tick);setInterval(tick,1000);setTimeout(tick,500);
})()}catch(e){setTimeout(()=>{throw e})}

;try{document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".dr2day");if(!t||!window.hpDayOpen)return;const b=t.querySelector(".n");hpDayOpen(parseInt(((b||t).textContent||"").replace(/\D/g,""))||undefined)})}catch(e){}
