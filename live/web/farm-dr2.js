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
 const k=[wide(),document.querySelector("#vDaily>section.fcr")?document.querySelector("#vDaily>section.fcr").textContent.length:0,flockId,n,JSON.stringify(raw),hist.length,last.bRem,last.fRem,chartK,ro(),wtr(n-1),!!($("svOpen")&&!$("svOpen").hidden),!!($("muOpen")&&!$("muOpen").hidden)].join("|");if(k===key)return;key=k;
 let fcrV=null;try{const sec=document.querySelector("#vDaily>section.fcr");if(sec)[...sec.querySelectorAll("tbody tr")].forEach(tr=>{const c=tr.cells;if(!c||c.length<3)return;const t=(c[c.length-1].textContent||"").trim();if(/^[0-9.]+$/.test(t))fcrV=t})}catch(e){}
 const cell=(l,v,c)=>`<div${c?` class="${c}"`:""}><span>${l}</span><b class="n">${v}</b></div>`;
 $("dr2Sum").innerHTML=cell("زندہ",N(alive),"big")+(wide()?cell("آئے چوزے",N(placed)):"")+cell("موٹیلٹی",N(mt))+cell("فیڈ",N(ate))+cell("سٹور",N(store))+(wide()?cell("FCR",fcrV||"—"):"");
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
 $("dr2Today").innerHTML=`<div class="dr2card dr2dial"><div class="dr2th"><span class="h">${isToday?"آج · ":""}دن <b class="n">${n}</b></span><span class="d n">${date}</span>${pill}</div>
 <div class="dr2dw"><div class="side"><div class="lb">${ic("sun")}دن</div><div class="v"><span>فیڈ</span>${v(raw.fd)}</div><div class="v"><span>موٹیلٹی</span>${v(raw.md)}</div></div>
 <div class="mid">${arc(dOk,nOk)}<div class="c"><span>${dOk&&nOk?"24 گھنٹے":"اب تک"}</span><b class="n">${N(sofar)}</b><span>بیگ</span></div></div>
 <div class="side"><div class="lb">${ic("moon")}رات</div><div class="v"><span>فیڈ</span>${v(raw.fn)}</div><div class="v"><span>موٹیلٹی</span>${v(raw.mn)}</div></div></div>
 ${cta||sv||mb?`<div class="dr2bar">${cta}${sv}${mb}</div>`:""}</div>
 ${yr?`<div class="dr2card dr2cmp"><div><span>کل کی فیڈ</span><b class="n">${N(yr.f24)}</b> <small>بیگ</small></div><div><span>کل کی موٹیلٹی</span><b class="n">${N(yr.m24)}</b>${dm?` <em class="n ${dm>0?"up":"dn"}">${dm>0?"▲":"▼"} ${Math.abs(dm)}</em>`:""}</div><div><span>کل کا پانی</span><b class="n">${wtr(n-1)==null?"—":N(wtr(n-1))+" L"}</b></div></div>`:""}
 ${hist.length?`<div class="dr2card dr2ch"><div class="chh"><span>${chartK==="m"?"روزانہ موٹیلٹی":"روزانہ فیڈ"}</span><div class="chips"><button type="button" data-go="cm" class="${chartK==="m"?"on":""}">موٹیلٹی</button><button type="button" data-go="cf" class="${chartK==="f"?"on":""}">فیڈ</button></div></div><div class="bars" style="grid-template-columns:repeat(${slots},1fr)">${bars}</div><div class="ax n" style="grid-template-columns:repeat(${slots/7},1fr)">${ax}</div></div>`:""}`}
// Windows: move today/entry/flock info into a right column and record/FCR into a left column; put back when off
const PL=[];
function place(on){const w=$("dr2");if(!w)return;
 if(on&&!$("dr2R")){const R=document.createElement("div"),L=document.createElement("div");R.id="dr2R";L.id="dr2L";const g=document.createElement("div");g.id="dr2G";g.append(R,L);w.append(g);
  const mv=(el,to)=>{if(!el)return;const m=document.createComment("dr2");el.before(m);PL.push([el,m]);to.append(el)};
  mv($("dr2Today"),R);mv($("entryCard"),R);mv($("flockEnd"),R);mv($("histSec"),L);mv(document.querySelector("#vDaily>section.fcr"),L);mv(document.querySelector('#vDaily>section[aria-label="Final FCR"]'),L)}
 else if(!on&&$("dr2G")){while(PL.length){const[el,m]=PL.pop();m.replaceWith(el)}const T=$("dr2Today");if(T&&T.parentElement!==w)w.append(T);$("dr2G").remove()}}
function tick(){const on=onNow(),ww=on&&wide();if(on!==H.classList.contains("dr2")){H.classList.toggle("dr2",on);if(on)setTab(tab);else delete H.dataset.dr2}
 if(ww!==H.classList.contains("dr2w")){H.classList.toggle("dr2w",ww);if(on)build();place(ww);key=""}
 if(on){try{draw()}catch(e){}}}
// an entry opened from anywhere (record row tap, heading) shows on the آج tab
const obs=()=>{const ec=$("entryCard");if(!ec)return setTimeout(obs,600);new MutationObserver(()=>{if(H.classList.contains("dr2")&&!H.classList.contains("dr2w")&&!ec.classList.contains("hpfolded")&&tab!=="today")setTab("today")}).observe(ec,{attributes:true,attributeFilter:["class"]})};obs();
mq.addEventListener("change",tick);setInterval(tick,1000);setTimeout(tick,500);
})()}catch(e){setTimeout(()=>{throw e})}
