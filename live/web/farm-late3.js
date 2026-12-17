/* farm-late3.js - moved out of farm.html (code clean-up, part 2). Loaded at the same place as before. */
try{(function(){
const $=id=>document.getElementById(id);const LIMIT=3;let key="";
const N=n=>Math.round(n).toLocaleString("en-US");
function rows(){try{if(HPMODE!=="sup"&&!oldView&&typeof nHouses!=="undefined"&&nHouses>1){const s=mnSel.flock||"all";if(s==="all")return hsMerged();if(s!==curHouse){const D=mnH(s);if(D)return withH(D,()=>compute(days))}}return compute(days)}catch(e){return []}}
function hsMerged(){const by={};for(let h=1;h<=nHouses;h++){const D=mnH(h);if(!D)continue;const hh=withH(D,()=>compute(days).map(r=>({...r,iso:dayISO(r.day)})));
  for(const r of hh){const b=by[r.iso]||(by[r.iso]={iso:r.iso,date:r.date,m24:0,md:0,mn:0,f24:0,fd:0,fn:0,bRem:0,fRem:r.fRem,oEat:0,full:true});b.m24+=r.m24||0;b.md+=r.md||0;b.mn+=r.mn||0;b.f24=r2(b.f24+(r.f24||0));b.fd=r2(b.fd+(r.fd||0));b.fn=r2(b.fn+(r.fn||0));b.bRem+=r.bRem||0;b.fRem=r.fRem;if(!(r.fd>0&&r.fn>0))b.full=false}}
  const L=Object.values(by).sort((a,b)=>a.iso<b.iso?-1:1);L.forEach((r,i)=>{r.day=i+1;if(!r.full){r.fd=r.fd||0;r.fn=0}});return L}
function warnHTML(h){if(!h.length)return "";const last=h[h.length-1],eat=h.filter(r=>r.fd>0&&r.fn>0).slice(-3).map(r=>r.f24+(r.oEat||0));if(!eat.length)return "";
 const avg=eat.reduce((a,v)=>a+v,0)/eat.length,store=Math.max(0,last.fRem),left=store/avg;if(left>=LIMIT)return "";
 const lv=left<1?"red":left<2?"":"yel";return `<div class="hpFeedWarn ${lv}" role="alert"><i>⚠️</i><div class="fwt"><b>فیڈ منگوا لیں <small class="fwav">· اوسط <bdi>${N(avg)}</bdi> بیگ</small></b><span>اسٹور میں <bdi>${N(store)}</bdi> بیگ · تقریباً ${left<1?"<bdi>1</bdi> دن سے&nbsp;کم":"<bdi>"+Math.max(1,Math.round(left))+"</bdi>&nbsp;دن"}&nbsp;کی&nbsp;فیڈ</span></div></div>`}
function chartHTML(h){if(h.length<2)return "";
 const W=640,H=120,P=22,n=h.length,S=Math.max(28,Math.ceil(n/7)*7)/* v1.26.97: fixed 4-week axis, grows a week at a time */,bw=(W-P)/S,mx=Math.max(...h.map(r=>r.m24),1),fx=Math.max(...h.map(r=>r.f24),1);
 const hi=h.map((r,i)=>{const p=h.slice(Math.max(0,i-7),i).map(x=>x.m24);if(p.length<3)return false;const a=p.reduce((s,v)=>s+v,0)/p.length;return r.m24>=Math.max(10,a*1.8)});
 const lab=i=>(i===0||i===n-1||(n>14&&(i+1)%7===0)||(n<=14&&i%2===0))?`<text class="ax" x="${P+i*bw+bw/2}" y="${H+12}" text-anchor="middle">${h[i].day}</text>`:"";
 const grid=y=>`<line class="gl" x1="${P}" x2="${W}" y1="${y}" y2="${y}"/>`;
 let m=`<svg viewBox="0 0 ${W} ${H+16}" role="img" aria-label="روز کی مورٹیلٹی">${grid(4)}${grid(H/2)}${grid(H)}<text class="ax" x="0" y="10">${N(mx)}</text><text class="ax" x="0" y="${H}">0</text>`;
 h.forEach((r,i)=>{const bh=Math.max(1,r.m24/mx*(H-6));m+=`<rect class="bar${hi[i]?" hi":""}" data-day="${r.day}" x="${P+i*bw+bw*.15}" y="${H-bh}" width="${bw*.7}" height="${bh}" rx="2"><title>دن ${r.day}: ${N(r.m24)}</title></rect>${lab(i)}`});m+="</svg>";
 const pt=(r,i)=>[P+i*bw+bw/2,H-(r.f24/fx)*(H-8)];const pts=h.map(pt);
 let f=`<svg viewBox="0 0 ${W} ${H+16}" role="img" aria-label="روز کی فیڈ">${grid(4)}${grid(H/2)}${grid(H)}<text class="ax" x="0" y="10">${N(fx)}</text><text class="ax" x="0" y="${H}">0</text>`;
 const part=n>1&&!(h[n-1].fd>0&&h[n-1].fn>0),fp=part?pts.slice(0,-1):pts;
 f+=`<path class="fa" d="M${fp[0][0]},${H} L${fp.map(p=>p.join(",")).join(" L")} L${fp[fp.length-1][0]},${H} Z"/><path class="fl" d="M${fp.map(p=>p.join(",")).join(" L")}"/>${part?`<path class="fl fpart" d="M${pts[n-2].join(",")} L${pts[n-1].join(",")}"/>`:""}`;
 h.forEach((r,i)=>{f+=`<circle class="dot" data-day="${r.day}" cx="${pts[i][0]}" cy="${pts[i][1]}" r="${n>30?2.2:3}"><title>دن ${r.day}: ${N(r.f24)} بیگ</title></circle>${lab(i)}`});f+="</svg>";
 const last=h[h.length-1];
 return `<h3>روز کا حال</h3><div class="sub hpHelp">کسی دن پر ٹیپ کریں تو اس دن کی تفصیل نیچے آئے گی</div>
 <div class="gt"><span>روز کی مورٹیلٹی</span><b>آخری دن: <span style="font-family:"HPUS","Segoe UI",Roboto,Arial,sans-serif">${N(last.m24)}</span></b></div>${m}
 <div class="lg"><span><i style="background:#9cb8d3"></i>عام دن</span><span><i style="background:#d64545"></i>عام سے بہت زیادہ</span></div>
 <div id="hpChartInfo" hidden></div>
 <div class="gt"><span>روز کی کھائی گئی فیڈ (بیگ)</span><b>${(()=>{const c=h.filter(r=>r.fd>0&&r.fn>0),lc=c[c.length-1];return lc&&lc!==last?`آخری مکمل دن (${lc.day}): <span style="font-family:"HPUS","Segoe UI",Roboto,Arial,sans-serif">${N(lc.f24)}</span>`:`آخری دن: <span style="font-family:"HPUS","Segoe UI",Roboto,Arial,sans-serif">${N(last.f24)}</span>`})()}</b></div>${f}${h.length>1&&!(last.fd>0&&last.fn>0)?`<div class="lg"><span><i style="background:none;border-top:2px dashed #e08a1e;height:0;margin-top:4px"></i>دن ${last.day} ابھی ادھورا (رات کی فیڈ باقی)</span></div>`:""}`}
function up(){try{
 if(typeof flock==="undefined"||!flock||!Array.isArray(days))return;
 const h=rows(),k=[flockId,oldView,(typeof mnSel!=="undefined"&&mnSel.flock)||"",h.length,hpAllEnded(),h.length?h[h.length-1].fRem+"|"+h[h.length-1].m24+"|"+h[h.length-1].f24:""].join("~");if(k===key)return;key=k;
 const tiles=HPMODE==="sup"?document.querySelector("#vDaily>.flock"):$("mnTiles");if(tiles){const keep=$("hpChartInfo")&&!$("hpChartInfo").hidden?$("hpChartInfo").innerHTML:"";let c=$("hpChart");if(!c){c=document.createElement("section");c.id="hpChart";c.className="hpchart";tiles.after(c)}const x=chartHTML(h);c.innerHTML=x;c.hidden=!x;if(keep&&$("hpChartInfo")){$("hpChartInfo").innerHTML=keep;$("hpChartInfo").hidden=false}}
 const w=(oldView||flock.end||HPMODE==="sup"||hpAllEnded())?"":warnHTML(h);
 [["hpFWMain",tiles,"before"],["hpFWDaily",document.querySelector("#vDaily>.flock"),"after"]].forEach(([id,ref,how])=>{let e=$(id);if(!ref)return;if(!e){e=document.createElement("div");e.id=id;ref[how](e)}e.innerHTML=w;e.hidden=!w;e.style.display=w?"":"none"});
 hpFWPlace();
}catch(e){}}
/* v1.26.62: phone Main - feed warning sits in the flock button row */
function hpFWPlace(){try{const w=$("hpFWMain"),row=$("flRow"),v=$("vMain"),t=$("mnTiles");if(!w||!row||!v||!t)return;const on=matchMedia("(max-width:999px)").matches&&v.style.display==="flex"&&HPMODE!=="sup"&&!w.hidden;
 if(on){if(w.parentElement!==row)row.appendChild(w);w.classList.add("inrow");row.classList.add("fwin");row.classList.toggle("fwred",!!w.querySelector(".hpFeedWarn.red"))}else{row.classList.remove("fwin");if(w.parentElement!==v)t.before(w);w.classList.remove("inrow")}}catch(e){}}
(()=>{const go=()=>{const v=$("vMain");if(!v)return setTimeout(go,500);new MutationObserver(hpFWPlace).observe(v,{attributes:true,attributeFilter:["style"]});addEventListener("resize",hpFWPlace);hpFWPlace()};go()})();
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("#hpChart [data-day]");if(!t)return;const d=+t.dataset.day,r=rows().find(x=>x.day===d),box=$("hpChartInfo");if(!r||!box)return;
 $("hpChart").querySelectorAll("[data-day].sel").forEach(x=>x.classList.remove("sel"));$("hpChart").querySelectorAll(`[data-day="${d}"]`).forEach(x=>x.classList.add("sel"));
 const v=x=>x==null?"—":N(x);box.innerHTML=`<b>دن ${d}</b><span class="dt">${r.date}</span><span>مورٹیلٹی <b>${v(r.m24)}</b> <small>(دن ${v(r.md)}، رات ${v(r.mn)})</small></span><span>فیڈ <b>${v(r.f24)}</b> بیگ <small>(دن ${v(r.fd)}، رات ${v(r.fn)})</small></span><span>باقی برڈ <b>${v(r.bRem)}</b></span>`;box.hidden=false});
setInterval(up,1500);setTimeout(up,800);
})();
}catch(e){setTimeout(()=>{throw e})}
;
try{/* v1.25 Windows: Enter = next box; Enter in the last box = Save. Tab works as usual. Phones unchanged. */
(function(){const mq=matchMedia("(min-width:1000px)");
const vis=el=>el&&el.offsetParent!==null&&!el.disabled&&!el.readOnly&&getComputedStyle(el).visibility!=="hidden";
document.addEventListener("keydown",e=>{
 if(!mq.matches||e.key!=="Enter"||e.defaultPrevented||e.shiftKey||e.ctrlKey||e.altKey||e.isComposing)return;
 const t=e.target;if(!t||!t.matches||!t.matches("input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=search]),select,textarea"))return;
 const box=t.closest(".hpform")||t.closest(".card")||t.closest("section");if(!box)return;
 const save=[...box.querySelectorAll("button.save")].find(vis);if(!save)return;
 const f=[...box.querySelectorAll("input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=button]),select,textarea")].filter(x=>vis(x)&&(x.compareDocumentPosition(save)&Node.DOCUMENT_POSITION_FOLLOWING));
 const i=f.indexOf(t);if(i<0)return;e.preventDefault();
 if(i>-1&&i<f.length-1){f[i+1].focus();if(f[i+1].select&&f[i+1].type!=="date")try{f[i+1].select()}catch(x){}}
 else save.click();
});})();
}catch(e){setTimeout(()=>{throw e})}
