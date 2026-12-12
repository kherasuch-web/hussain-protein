/* farm-late2.js - moved out of farm.html (code clean-up, part 2). Loaded at the same place as before. */
try{(function(){
const $=id=>document.getElementById(id);let cur=0,wk=false;
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[m]);
const N=n=>Math.round(n).toLocaleString("en-US");
const iso=d=>{const t=new Date(flock.start+"T12:00:00");t.setDate(t.getDate()+d-1);return t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0")};
const dmy=x=>x.split("-").reverse().join("-");
const maxDay=()=>{try{return Math.max(1,todayDay())}catch(e){return 1}};
const maxWk=()=>Math.ceil(maxDay()/7);
const range=()=>{if(!wk)return [cur];const a=[];for(let d=cur*7-6;d<=Math.min(cur*7,maxDay());d++)a.push(d);return a};
const dset=()=>new Set(range().map(iso));
function draw(){
 const r=range(),ds=dset();
 $("hpDayT").textContent=(wk?"ہفتہ ":"دن ")+cur;if(wk)$("hpDayD").innerHTML=`دن ${r[0]} تا ${r[r.length-1]}<span class="rg" dir="ltr">${dmy(iso(r[0]))} → ${dmy(iso(r[r.length-1]))}</span>`;else $("hpDayD").textContent=dmy(iso(cur));
 $("hpDayPrev").disabled=cur<=1;$("hpDayNext").disabled=cur>=(wk?maxWk():maxDay());
 $("hpDayM").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",(x.dataset.m==="w")===wk));
 const fin=(typeof feeds!=="undefined"?feeds:[]).filter(x=>x.kind!=="out"&&ds.has(x.date));
 const sp=[...(typeof spends!=="undefined"?spends:[]),...(typeof sups!=="undefined"?sups:[])].filter(x=>x.type!=="break"&&ds.has(x.date));
 const md=(typeof medbuys!=="undefined"?medbuys:[]).filter(x=>ds.has(x.date)).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
 const fout=(typeof feeds!=="undefined"?feeds:[]).filter(x=>x.kind==="out"&&ds.has(x.date));
 const mo=(typeof medouts!=="undefined"?medouts:[]).filter(x=>ds.has(x.date)).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
 const dd=(typeof days!=="undefined"?days:[]).filter(x=>r.includes(x.day)),sm=(k)=>dd.reduce((a,x)=>a+(+x[k]||0),0);
 const vs=[...(typeof svehs!=="undefined"?svehs:[]),...(typeof kvehs!=="undefined"?kvehs:[])].filter(x=>ds.has(x.date)),gs=(typeof gsales!=="undefined"?gsales:[]).filter(x=>ds.has(x.date));
 const per=wk?` <span class="cnt">(${"{n}"})</span>`:"";
 let h="",k=0;
 if(dd.length){const mort=sm("md")+sm("mn"),fe=sm("fd")+sm("fn"),sold=sm("sold");h+=`<div class="ln go" data-go="daily" style="animation-delay:${k++*60}ms"><i class="d">📋</i><div><small>روزانہ رپورٹ${wk?` <span class="cnt">${dd.length} دن</span>`:""}</small><b>موت ${N(mort)} · فیڈ ${N(fe)} بیگ${sold?` · بکے ${N(sold)}`:""}</b></div><em class="ar">›</em></div>`}
 if(fin.length){const b=fin.reduce((a,x)=>a+(+x.bags||0),0);h+=`<div class="ln go" data-go="feed" style="animation-delay:${k++*60}ms"><i class="f">🌾</i><div><small>فیڈ آئی${wk?` <span class="cnt">${fin.length} بار</span>`:""}</small><b>${N(b)} بیگ</b></div><em class="ar">›</em></div>`}
 if(fout.length){const b=fout.reduce((a,x)=>a+(+x.bags||0),0);h+=`<div class="ln go" data-go="feedout" style="animation-delay:${k++*60}ms"><i class="f">🚚</i><div><small>فیڈ گئی${wk?` <span class="cnt">${fout.length} بار</span>`:""}</small><b>${N(b)} بیگ</b><ul>${fout.map(x=>`<li><span>${E(x.name||"—")}</span><span>${E(x.loc||"")}</span></li>`).join("")}</ul></div><em class="ar">›</em></div>`}
 if(vs.length||gs.length){h+=`<div class="ln go" data-go="sale" style="animation-delay:${k++*60}ms"><i class="s">🚛</i><div><small>سیل</small><b>${vs.length?N(vs.length)+" گاڑی":""}${vs.length&&gs.length?" · ":""}${gs.length?N(gs.length)+" جنرل سیل":""}</b></div><em class="ar">›</em></div>`}
 if(sp.length){const t=sp.reduce((a,x)=>a+(+x.amount||0),0);h+=`<div class="ln go" data-go="spend" style="animation-delay:${k++*60}ms"><i class="s">💵</i><div><small>خرچ${wk?` <span class="cnt">${sp.length} لائنیں</span>`:""}</small><b>Rs ${N(t)}</b></div><em class="ar">›</em></div>`}
 if(md.length)h+=`<div class="ln" style="animation-delay:${k++*60}ms"><i class="m">💊</i><div><small>میڈیسن آئی${wk?` <span class="cnt">${md.length} آئٹم</span>`:""}</small><ul>${md.map(x=>`<li class="go" data-dl="${E(x.dealer)}" data-id="${E(x.id)}" title="ڈیلر کا سیکشن کھولیں"><span>${wk?`<small class="dd">${E(x.date.slice(8))}/${E(x.date.slice(5,7))}</small> `:""}${E(x.name||"—")} <em>›</em></span><span>${E(x.qty||"")}</span></li>`).join("")}</ul></div></div>`;
 if(mo.length)h+=`<div class="ln go" data-go="medout" style="animation-delay:${k++*60}ms"><i class="m">💊</i><div><small>میڈیسن گئی${wk?` <span class="cnt">${mo.length} آئٹم</span>`:""}</small><ul>${mo.map(x=>`<li><span>${wk?`<small class="dd">${E(x.date.slice(8))}/${E(x.date.slice(5,7))}</small> `:""}${E(x.name||"—")}</span><span>${E(x.qty||"")}${x.to?" → "+E(x.to):""}</span></li>`).join("")}</ul></div><em class="ar">›</em></div>`;
 $("hpDayL").innerHTML=h||`<div class="none">${wk?"اس ہفتے":"اس دن"} کا کوئی ریکارڈ نہیں۔</div>`;
}
window.hpDayOpen=function(d,w){{const m=document.getElementById("hpDayM");if(m)m.style.display=""}if(typeof flock==="undefined"||!flock||!flock.start)return;wk=!!w;const day=Math.max(1,Math.min(+d||maxDay(),maxDay()));cur=wk?Math.ceil(day/7):day;draw();$("hpDay").hidden=false};
const close=()=>{$("hpDay").hidden=true};window.hpDayClose=()=>{if($("hpDay").hidden)return false;close();return true};
$("hpDayM").addEventListener("click",e=>{const x=e.target.closest("button");if(!x)return;const w=x.dataset.m==="w";if(w===wk)return;const first=wk?Math.min(cur*7,maxDay()):cur;wk=w;cur=wk?Math.ceil(first/7):first;draw()});
$("hpDay").addEventListener("click",e=>{if(e.target.dataset.x){close();return}
 const li=e.target.closest("li.go"),ln=e.target.closest(".ln.go");if(!li&&!ln)return;const ds=dset();/* v1.31 spday */if(ln&&ln.dataset.go==="spend"&&window.spDayShow){spDayShow(ds,($("hpDayT").textContent||"")+" · "+($("hpDayD").textContent||""),draw);return}close();
 const flash=rows=>{rows=rows.filter(Boolean);if(!rows.length)return;rows[0].scrollIntoView({behavior:"smooth",block:"center"});rows.forEach(r=>{r.classList.remove("hpflash");void r.offsetWidth;r.classList.add("hpflash")});setTimeout(()=>rows.forEach(r=>r.classList.remove("hpflash")),3000)};
 const sel=(root,attr,ids)=>ids.map(id=>root&&root.querySelector(`tr[${attr}="${CSS.escape(id)}"]`));
 if(li){const dl=li.dataset.dl;const nav=$("navMed");if(nav)nav.click();
  setTimeout(()=>{try{mbOpen=dl;renderMed();mbApplyOpen()}catch(err){}
   const sec=document.querySelector(`.mbsec[data-dealer="${CSS.escape(dl)}"]`);if(!sec)return;
   const ids=medbuys.filter(x=>x.dealer===dl&&ds.has(x.date)).map(x=>x.id);const rows=sel(sec,"data-mb",ids).filter(Boolean);
   if(rows.length)flash(rows);else sec.scrollIntoView({behavior:"smooth",block:"start"})},250);return}
 if(ln.dataset.go==="daily"){const nav=$("navDaily");if(nav)nav.click();return}
 if(ln.dataset.go==="sale"){const nav=$("navSale");if(nav)nav.click();return}
 if(ln.dataset.go==="feedout"){try{fdKind="out";fdEdit=null}catch(err){}const nav=$("navFeed");if(nav)nav.click();
  setTimeout(()=>{try{renderFeed()}catch(err){}flash(sel(document,"data-fd",feeds.filter(x=>x.kind==="out"&&ds.has(x.date)).map(x=>x.id)))},250);return}
 if(ln.dataset.go==="medout"){const nav=$("navMed");if(nav)nav.click();
  setTimeout(()=>{try{mbPartSet("out")}catch(err){}flash(sel(document,"data-mo",medouts.filter(x=>ds.has(x.date)).map(x=>x.id)))},250);return}
 if(ln.dataset.go==="feed"){try{fdKind="in";fdEdit=null}catch(err){}const nav=$("navFeed");if(nav)nav.click();
  setTimeout(()=>{try{renderFeed()}catch(err){}flash(sel(document,"data-fd",feeds.filter(x=>x.kind!=="out"&&ds.has(x.date)).map(x=>x.id)))},250);return}
 if(ln.dataset.go==="spend"){const g=spends.filter(x=>x.type!=="break"&&ds.has(x.date)),u=sups.filter(x=>x.type!=="break"&&ds.has(x.date));
  try{spPart=u.length>g.length?"sup":"gen"}catch(err){}const nav=$("navSpend");if(nav)nav.click();
  setTimeout(()=>{hpKeepSet(g.map(x=>"sp:"+x.id).concat(u.map(x=>"su:"+x.id)));flash([...sel(document,"data-sp",g.map(x=>x.id)),...sel(document,"data-su",u.map(x=>x.id))])},250)}
});
$("hpDayPrev").addEventListener("click",()=>{if(cur>1){cur--;draw()}});$("hpDayNext").addEventListener("click",()=>{if(cur<(wk?maxWk():maxDay())){cur++;draw()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
const dayNo=()=>{const v=parseInt((($("fDays")||{}).textContent||"").replace(/\D/g,""));return v||maxDay()};
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("#dkCh .chip:nth-child(2),.flock>div:has(#fDays)");if(!t)return;hpDayOpen(dayNo())});
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("#dkCh .chip:nth-child(1)");if(!t)return;const bar=$("flBar"),b=$("flBtn");if(!bar||bar.hidden||!b)return;e.stopPropagation();scrollTo({top:0,behavior:"smooth"});setTimeout(()=>{if(oldView&&$("flBack"))$("flBack").click();else b.click()},200)});
const mark=()=>{const a=document.querySelector("#dkCh .chip:nth-child(2)");if(a)a.classList.add("hpdaytap");const f=document.querySelector("#dkCh .chip:nth-child(1)"),fb=$("flBar");if(f)f.classList.toggle("hpdaytap",!!fb&&!fb.hidden);const b=$("fDays");if(b&&b.parentElement)b.parentElement.classList.add("hpdaytap")};setInterval(mark,1000);
})();
}catch(e){setTimeout(()=>{throw e})}
;
try{/* v1.26: 11:00 morning reminder on farm + supervisor phones when yesterday's day is not complete */(function(){
function plan(){try{
 if(!window.hpRemindSet||typeof flock==="undefined"||!flock||!flock.start||(typeof oldView!=="undefined"&&oldView))return;
 if(HPMODE!=="farm"&&HPMODE!=="sup"){hpRemindSet([]);return}
 if(flock.end){hpRemindSet([]);return}
 const done=n=>{const d=days.find(x=>x.day===n);if(!d)return false;if(HPMODE==="sup")return !!d.by&&!supMiss(d).length;return dayDone(d)};
 const now=new Date(),out=[];
 for(let k=0;k<3;k++){const at=new Date(now);at.setDate(at.getDate()+k);at.setHours(11,0,0,0);if(at<=now)continue;
  const t=Math.floor((new Date(at.toDateString()+" 12:00")-new Date(flock.start+"T12:00:00"))/864e5)+1,y=t-1;
  if(y>=1&&!done(y))out.push({at,day:y})}
 hpRemindSet(out.slice(0,2))}catch(e){}}
setInterval(plan,30000);document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")plan()});setTimeout(plan,6000);window.hpRemindPlan=plan;
})();
}catch(e){setTimeout(()=>{throw e})}
