/* farm-feed.js - moved out of farm.html (code clean-up). Loaded before the main farm script. Same code, same order. */
function fdLots(outs){const ins=feeds.filter(x=>x.kind==="in"),lots=[],T=[...new Set(ins.map(fdTy))];
  T.forEach(t=>{let o=outs.filter(x=>fdTy(x)===t).reduce((a,x)=>a+(x.bags||0),0);ins.filter(x=>fdTy(x)===t).sort(byDate).forEach(x=>{let b=x.bags||0;const k=Math.min(b,o);b-=k;o-=k;if(b>0)lots.push({t,date:x.date||"",seq:x.seq||0,b,r:fdUR(x)})})});
  return lots.sort((a,b)=>b.date.localeCompare(a.date)||b.seq-a.seq)}
function fdTake(lots,t,n){let v=0,b=0;lots.filter(l=>t==null||l.t===t).forEach(l=>{if(n<=0)return;const k=Math.min(l.b,n);n-=k;b+=k;v+=k*l.r;l.b-=k});return {b:r2(b),v}}
function fdCost(last){const ins=feeds.filter(x=>x.kind==="in"),outs=feeds.filter(x=>x.kind==="out"),done=!!wExtra.feedLeftDone,cc=done?null:ccGet();
  const T=[...new Set(ins.concat(outs).map(fdTy))].sort((a,b)=>!a?1:!b?-1:a.localeCompare(b)),sb={},sv={};
  const B=l=>l.reduce((a,x)=>a+(x.bags||0),0),P=l=>l.reduce((a,x)=>a+(x.price||0),0);
  if(!done&&!cc)return {mode:"normal",rows:[],cost:Math.round(P(ins)-P(outs))};
  if(cc){const lots=fdLots(outs);T.forEach(t=>{const n=fNum(cc[t]);if(!n)return;const r=fdTake(lots,t,n);sb[t]=r.b;sv[t]=r.v})}
  const rows=T.map(t=>{const fi=ins.filter(x=>fdTy(x)===t),fo=outs.filter(x=>fdTy(x)===t);return {t,eat:r2(B(fi)-B(fo)-(sb[t]||0)),cost:Math.round(P(fi)-P(fo)-(sv[t]||0))}});
  return {mode:done?"closed":"check",rows,cost:rows.reduce((a,x)=>a+x.cost,0),storeB:r2(Object.values(sb).reduce((a,b)=>a+b,0)),storeV:Math.round(Object.values(sv).reduce((a,b)=>a+b,0))}}
function renderFeed(){
  const all=feeds.slice().sort((a,b)=>(a.seq||0)-(b.seq||0)||(a.createdAt||"").localeCompare(b.createdAt||""));
  const sum=l=>r2(l.reduce((a,x)=>a+(x.bags||0),0));
  const ins=all.filter(x=>x.kind==="in"), outs=all.filter(x=>x.kind==="out"), tIn=sum(ins), tOut=sum(outs);
  const val=l=>r2(l.reduce((a,x)=>a+(x.price||0),0));
  $("fdInT").textContent=F(tIn);$("fdOutT").textContent=F(tOut);$("fdBal").textContent=F(r2(tIn-tOut));
  $("fdInV").textContent=F(Math.round(val(ins)));$("fdOutV").textContent=F(Math.round(val(outs)));$("fdCount").textContent=F((()=>{try{const h=compute(days),l=h[h.length-1];return l?l.fTot:0}catch(e){return 0}})());
  const isIn=fdKind==="in", list=isIn?ins:outs, dot=v=>v?esc(v):"...";
  $("fdTabIn").setAttribute("aria-selected",isIn);$("fdTabOut").setAttribute("aria-selected",!isIn);
  {const wI=$("fdTable").parentElement,wO=$("fdTableOut").parentElement,hI=wI.previousElementSibling,hO=wO.previousElementSibling,sc=wI.parentElement;if(sc&&hI&&hO&&(isIn?sc.firstElementChild!==hI:sc.firstElementChild!==hO)){if(isIn){sc.prepend(hI,wI);wI.after(hO,wO)}else{sc.prepend(hO,wO);wO.after(hI,wI)}const a=isIn?hI:hO,c=isIn?hO:hI;a.style.marginTop="0";c.style.marginTop="8px"}}
  $("lfBags").textContent=isIn?"In Feed (bags)":"Out Feed (bags)";$("lfName").textContent=isIn?"C/S Name":"Name";$("lfLoc").textContent=isIn?"C/S Location":"Location";
  $("fdName").placeholder=isIn?"Company or source name":"Which feed / sent to whom";$("fdLoc").placeholder=isIn?"Place it came from":"Place it went to";
  $("fdTitle").textContent=(fdEdit?"Edit ":"")+(isIn?"In Feed":"Out Feed");
  const avR=l=>{const q=l.filter(x=>x.rate>0),b=q.reduce((a,x)=>a+(+x.bags||0),0);return b?Math.round(q.reduce((a,x)=>a+x.rate*(+x.bags||0),0)/b):0};
  const recTable=(isIn,list)=>{
  let h=`<thead><tr><th>Date</th><th class="amt">${isIn?"In Feed":"Out Feed"}</th><th>Type</th><th>${isIn?"C/S Name":"Name"}</th><th>${isIn?"C/S Location":"Location"}</th><th class="amt">Rate</th><th class="amt">TPrice</th></tr></thead><tbody>`;
  h+=list.map(x=>`<tr data-fd="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="num amt">${F(x.bags)}</td><td class="w"><div>${dot(x.type)}</div></td><td class="w"><div>${dot(x.name)}</div></td><td class="w"><div>${dot(x.loc)}</div></td><td class="num amt">${x.rate?F(x.rate):"..."}</td><td class="num amt">${x.price?F(x.price):"..."}${x.priceManual?'<br><small class="mn">manual</small>':""}</td></tr>`).join("");
  if(list.length){const S=[...new Set(list.map(x=>(x.name||"").trim()))].sort((a,b)=>!a?1:!b?-1:a.localeCompare(b));h+=S.map(n=>{const l=list.filter(x=>(x.name||"").trim()===n),a=avR(l);return `<tr class="fdavg"><td colspan="3">${n?esc(n):"..."} · Avg</td><td class="num amt" colspan="2">${F(sum(l))} bags</td><td class="num amt"><b>${a?F(a):"..."}</b></td><td class="num amt">${F(val(l))}</td></tr>`}).join("")}
  h+=list.length?`<tr class="tot"><td>Total</td><td class="num amt">${F(sum(list))}</td><td colspan="3">bags · Avg Rate</td><td class="num amt">${avR(list)?F(avR(list)):"..."}</td><td class="num amt">${F(val(list))}</td></tr>`:`<tr><td colspan="7" class="empty">No ${isIn?"In":"Out"} Feed entries yet.</td></tr>`;
  if(isIn&&list.length){const E=fdEaten(list);if(E)h+=`<tr class="tot fdeat"><td>Eaten Feed</td><td class="num amt">${F(E.b)}</td><td colspan="3">bags · Avg Rate</td><td class="num amt">${F(E.r)}</td><td class="num amt">${F(E.v)}</td></tr>`}
  return h+"</tbody>"};
  $("fdTable").innerHTML=recTable(true,ins);$("fdTableOut").innerHTML=recTable(false,outs);
  const types=[...new Set(all.map(x=>x.type||""))].sort((a,b)=>!a?1:!b?-1:a.localeCompare(b));
  let t=`<thead><tr><th>Type</th><th class="amt">In</th><th class="amt">Out</th><th class="amt">Balance</th><th class="amt">In Rs</th><th class="amt">Avg Rate</th><th class="amt">Out Rs</th></tr></thead><tbody>`;
  t+=types.map(ty=>{const fi=ins.filter(x=>(x.type||"")===ty),fo=outs.filter(x=>(x.type||"")===ty),i=sum(fi),o=sum(fo);return `<tr><td class="w"><div>${dot(ty)}</div></td><td class="num amt">${F(i)}</td><td class="num amt">${F(o)}</td><td class="num amt">${F(r2(i-o))}</td><td class="num amt">${F(val(fi))}</td><td class="num amt fdav">${avR(fi)?F(avR(fi)):"..."}</td><td class="num amt">${F(val(fo))}</td></tr>`}).join("");
  t+=all.length?`<tr class="tot"><td>Total</td><td class="num amt">${F(tIn)}</td><td class="num amt">${F(tOut)}</td><td class="num amt">${F(r2(tIn-tOut))}</td><td class="num amt">${F(val(ins))}</td><td class="num amt">${avR(ins)?F(avR(ins)):"..."}</td><td class="num amt">${F(val(outs))}</td></tr>`:`<tr><td colspan="7" class="empty">No feed entries yet.</td></tr>`;
  $("fdTypeTable").innerHTML=t+"</tbody>";
  const uniq=(l,k)=>[...new Set(l.map(x=>x[k]).filter(Boolean))].sort();
  sugData.fdType=uniq(all,"type");sugData.fdName=uniq(list,"name");sugData.fdLoc=uniq(all,"loc");
  $("fdCancel").hidden=$("fdDel").hidden=!fdEdit;$("fdSave").disabled=!canWrite;
  renderFq();
}
function fqFilter(){const all=fdSorted();
  if(fqDateOn){const a=$("fqD1").value,b=$("fqD2").value;if(!a&&!b)return null;const ok=x=>x.date&&(!a||x.date>=a)&&(!b||x.date<=b),lab=(a?dmy(a):"start")+" to "+(b?dmy(b):"today"),h=all.filter(ok);
    return {inn:h.filter(x=>x.kind==="in"),out:h.filter(x=>x.kind==="out"),lab,file:lab.replace(/\//g,"-")}}
  const qq=($("fqQ").value||"").trim(),q=spNorm(qq);if(!q)return null;const h=all.filter(x=>[x.name,x.loc,x.type].some(v=>spNorm(v).includes(q)));
  return {inn:h.filter(x=>x.kind==="in"),out:h.filter(x=>x.kind==="out"),lab:'"'+qq+'"',q:qq,file:qq}}
function fdEaten(list){try{const q=list.filter(x=>x.rate>0),qb=q.reduce((a,x)=>a+(+x.bags||0),0),av=qb?q.reduce((a,x)=>a+x.rate*(+x.bags||0),0)/qb:0;
  const hh=compute(days),ll=hh[hh.length-1],FCx=fdCost(ll);let b=ll?r2(ll.fTot):0,v;
  if(FCx.mode!=="normal"){const b2=r2(FCx.rows.reduce((a,x)=>a+(x.eat||0),0));if(b2>0)b=b2;v=FCx.cost}else v=Math.round(b*Math.round(av));
  return b>0?{b,v,r:Math.round(v/b)}:null}catch(e){return null}}
function fdTab(list,isIn,pdf,empty){const dot=v=>v?esc(v):"...",R=pdf?' class="r"':' class="num amt"',n=l=>F(l.length)+(l.length===1?" entry":" entries");
  let h=`<thead><tr>${pdf?"<th>Sr</th>":""}<th>Date</th><th${R}>${isIn?"In Feed":"Out Feed"}</th><th>Type</th><th>${isIn?"C/S Name":"Name"}</th><th>${isIn?"C/S Location":"Location"}</th><th${R}>Rate</th><th${R}>TPrice</th></tr></thead><tbody>`;
  h+=list.map((x,i)=>`<tr${pdf?"":` data-fq="${esc(x.id)}"`}>${pdf?`<td>${i+1}</td>`:""}<td${pdf?"":' class="num"'}>${dmy(x.date)}</td><td${R}>${F(x.bags)}</td><td>${dot(x.type)}</td><td>${dot(x.name)}</td><td>${dot(x.loc)}</td><td${R}>${x.rate?F(x.rate):"..."}</td><td${R}>${x.price?F(x.price):"..."}</td></tr>`).join("");
  h+=list.length?`<tr class="${pdf?"bt":"tot"}"><td${pdf?' colspan="2"':""}>Total · ${n(list)}</td><td${R}>${F(fdBags(list))}</td><td colspan="4">bags</td><td${R}>${F(fdRs(list))}</td></tr>`:`<tr><td colspan="${pdf?8:7}" class="empty">${empty||"Nothing found."}</td></tr>`;
  if(isIn&&pdf&&list.length&&window.__fdEat){const E=fdEaten(list);if(E)h+=`<tr class="bt"><td colspan="2">Eaten Feed</td><td class="r">${F(E.b)}</td><td colspan="3">bags · Avg Rate</td><td class="r">${F(E.r)}</td><td class="r">${F(E.v)}</td></tr>`}
  return h+"</tbody>"}
function renderFq(){const f=fqFilter(),on=!!f;$("fqRes").style.display=on?"flex":"none";
  document.querySelectorAll('#vFeed>section.card[aria-label="Add feed entry"],#vFeed>section[aria-label="Feed record"],#vFeed>section[aria-label="Feed by type"]').forEach(e=>on?e.style.setProperty("display","none","important"):e.style.removeProperty("display"));
  if(on){$("fqIn").innerHTML=fdTab(f.inn,true,0,"Nothing found in In Feed.");$("fqOut").innerHTML=fdTab(f.out,false,0,"Nothing found in Out Feed.");
    {const bb=r2(fdBags(f.inn)-fdBags(f.out)),br=Math.round(fdRs(f.inn)-fdRs(f.out));$("fqBal").innerHTML=`<tbody><tr class="tot"><td colspan="2">Balance · ${esc(f.lab)} (In − Out)</td></tr><tr class="tot"><td class="num amt">${F(bb)} bags</td><td class="num amt">Rs ${F(br)}</td></tr></tbody>`;$("fqBal").parentElement.hidden=!f.inn.length&&!f.out.length}$("fqInH").textContent="In Feed · "+f.lab;$("fqOutH").textContent="Out Feed · "+f.lab;$("fqPdf").hidden=!f.inn.length&&!f.out.length}}
function fdTypeRows(ins,outs){const all=ins.concat(outs),types=[...new Set(all.map(x=>x.type||""))].sort((a,b)=>!a?1:!b?-1:a.localeCompare(b));
  let t=`<thead><tr><th colspan="3">Type</th><th class="r">In</th><th class="r">Out</th><th class="r">Balance</th><th class="r">In Rs</th><th class="r">Out Rs</th></tr></thead><tbody>`;
  t+=types.map(ty=>{const fi=ins.filter(x=>(x.type||"")===ty),fo=outs.filter(x=>(x.type||"")===ty),i=fdBags(fi),o=fdBags(fo);return `<tr><td colspan="3">${ty?esc(ty):"..."}</td><td class="r">${F(i)}</td><td class="r">${F(o)}</td><td class="r">${F(r2(i-o))}</td><td class="r">${F(fdRs(fi))}</td><td class="r">${F(fdRs(fo))}</td></tr>`}).join("");
  t+=`<tr class="bt"><td colspan="3">Total</td><td class="r">${F(fdBags(ins))}</td><td class="r">${F(fdBags(outs))}</td><td class="r">${F(r2(fdBags(ins)-fdBags(outs)))}</td><td class="r">${F(fdRs(ins))}</td><td class="r">${F(fdRs(outs))}</td></tr>`;
  return t+"</tbody>"}
function fdPdf(kind,tt,f,day){window.__fdEat=kind!=="q"&&!day;const t=typeof tt==="function"?tt:(m,e)=>toast(kind==="q"?"fqToast":"fdToast",m,e),all=fdSorted().filter(x=>!day||x.date===day);
  if(day&&!all.length){t("No feed on "+dmy(day)+".",true);return}
  if(kind==="q"){f=f||fqFilter();if(!f){t("Write a name or pick dates first.",true);return}if(!f.inn.length&&!f.out.length){t("Nothing found.",true);return}}
  const ins=kind==="q"?f.inn:all.filter(x=>x.kind==="in"),outs=kind==="q"?f.out:all.filter(x=>x.kind==="out");
  if(kind==="in"&&!ins.length){t("No In Feed entries yet.",true);return}if(kind==="out"&&!outs.length){t("No Out Feed entries yet.",true);return}if(!ins.length&&!outs.length){t("No feed entries yet.",true);return}
  const useIn=kind!=="out"&&ins.length,useOut=kind!=="in"&&outs.length,parts=[];
  if(useIn)parts.push((kind==="in"?"":fdHd("In Feed"))+fdTab(ins,true,1));
  if(useOut)parts.push((kind==="out"?"":fdHd("Out Feed"))+fdTab(outs,false,1));
  if(kind==="all")parts.push(fdHd("Feed by Type")+fdTypeRows(ins,outs));
  const tb=parts.join(fdGap).replace(/<\/?tbody>/g,""),used=(useIn?ins:[]).concat(useOut?outs:[]);
  const title=kind==="q"?((useOut&&useIn?"Feed":useOut?"Out Feed":"In Feed")+(f.q?" - "+f.q:"")):kind==="in"?"In Feed":kind==="out"?"Out Feed":"Feed Report";
  const sum=[];if(useIn)sum.push(["In Feed",F(fdBags(ins))+" bags · Rs "+F(Math.round(fdRs(ins)))]);if(useOut)sum.push(["Out Feed",F(fdBags(outs))+" bags · Rs "+F(Math.round(fdRs(outs)))]);
  if(kind==="all")sum.push(["Balance",F(r2(fdBags(ins)-fdBags(outs)))+" bags"]);if(kind==="q")sum.push(["Balance (In − Out)",F(r2(fdBags(useIn?ins:[])-fdBags(useOut?outs:[])))+" bags · Rs "+F(Math.round(fdRs(useIn?ins:[])-fdRs(useOut?outs:[])))]);
  const info=(kind==="q"?[[f.q?"Search":"Dates chosen",f.q||f.lab]]:[]).concat([[day?"Bill":"Dates",day?"Feed of "+dmy(day)+" (one day)":fdDates(used)],["Report Date",dmy(todayISO())]]);
  return billPdf({title,info,table:tb,sum,file:(kind==="q"?(useOut&&useIn?"Feed - ":useOut?"Out Feed - ":"In Feed - ")+f.file:title+" - "+(day?dmy(day):dmy(todayISO())).replace(/\//g,"-")),fit:1},t)}
function fdParties(){const m=new Map();fdSorted().forEach(x=>{const k=fdPk(x.name);if(k&&!m.has(k))m.set(k,fdCo(x.name))});return [...m].map(([k,name])=>({k,name})).sort((a,b)=>a.name.localeCompare(b.name))}
function fdPart(k,day){const L=fdSorted().filter(x=>fdPk(x.name)===k&&(!day||x.date===day));const ins=L.filter(x=>x.kind==="in"),outs=L.filter(x=>x.kind==="out");
  return {L,ins,outs,ib:fdBags(ins),ir:fdRs(ins),ob:fdBags(outs),or:fdRs(outs)}}
// by source (bracket name): one line each, only when the company has more than one source
function fdSrcRows(P){const m=new Map();P.L.forEach(x=>{const k=fdSrc(x.name)||"(no source)";const o=m.get(k)||{ib:0,ir:0,ob:0,or:0};if(x.kind==="in"){o.ib+=x.bags||0;o.ir+=x.price||0}else{o.ob+=x.bags||0;o.or+=x.price||0}m.set(k,o)});
  if(m.size<2)return "";return fdHd("By Source (name in bracket)")+`<thead><tr><th>Sr</th><th colspan="2">Source</th><th class="r">In (bags)</th><th class="r">In (Rs)</th><th class="r">Out (bags)</th><th class="r" colspan="2">Out (Rs)</th></tr></thead>`+
  [...m].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,o],i)=>`<tr><td>${i+1}</td><td colspan="2">${esc(k)}</td><td class="r">${o.ib?F(r2(o.ib)):""}</td><td class="r">${o.ir?F(Math.round(o.ir)):""}</td><td class="r">${o.ob?F(r2(o.ob)):""}</td><td class="r" colspan="2">${o.or?F(Math.round(o.or)):""}</td></tr>`).join("")}
function fdPartyBill(k,day,t){const p=fdParties().find(x=>x.k===k),P=fdPart(k,day);if(!p||!P.L.length){t("No feed"+(day?" on "+dmy(day):"")+" for this company.",true);return}
  return billPdf({title:p.name,info:[["Bill",day?"Feed of "+dmy(day)+" (one day)":"Complete ("+fdDates(P.L)+")"],["Bill Date",dmy(todayISO())]],table:fdPartTab(P),sum:fdPartSum(P),fit:1,
    file:"Feed Bill - "+p.name+" - "+(day?dmy(day).replace(/\//g,"-"):"Complete")},t)}
function fdAllBill(day,t){const ps=fdParties().map(p=>({p,P:fdPart(p.k,day)})).filter(x=>x.P.L.length);
  if(!ps.length){t("No feed"+(day?" on "+dmy(day):"")+" yet.",true);return}
  const G={ib:0,ir:0,ob:0,or:0};ps.forEach(({P})=>{G.ib+=P.ib;G.ir+=P.ir;G.ob+=P.ob;G.or+=P.or});
  let h=`<thead><tr><th>Sr</th><th>Company</th><th class="r">In (bags)</th><th class="r">In (Rs)</th><th class="r">Out (bags)</th><th class="r">Out (Rs)</th><th>Balance</th></tr></thead><tbody>`+
    ps.map(({p,P},i)=>`<tr><td>${i+1}</td><td>${esc(p.name)}</td><td class="r">${P.ib?F(P.ib):""}</td><td class="r">${P.ir?F(Math.round(P.ir)):""}</td><td class="r">${P.ob?F(P.ob):""}</td><td class="r">${P.or?F(Math.round(P.or)):""}</td><td>${esc(fdBal(P))}</td></tr>`).join("")+
    `<tr class="bt"><td colspan="2">Total · All Companies</td><td class="r">${F(r2(G.ib))}</td><td class="r">${F(Math.round(G.ir))}</td><td class="r">${F(r2(G.ob))}</td><td class="r">${F(Math.round(G.or))}</td><td></td></tr></tbody>`;
  const all=ps.flatMap(x=>x.P.L);
  return billPdf({title:"All Companies · Feed Bill",info:[["Bill",day?"Feed of "+dmy(day)+" (one day)":"Complete ("+fdDates(all)+")"],["Bill Date",dmy(todayISO())]],table:h,
    sum:[["Companies",F(ps.length)],["In Feed",F(r2(G.ib))+" bags · Rs "+F(Math.round(G.ir))],["Out Feed",F(r2(G.ob))+" bags · Rs "+F(Math.round(G.or))]],
    more:ps.map(({p,P})=>({h:p.name+" · "+fdBal(P),table:fdPartTab(P)})),file:"Feed Bill - All Companies - "+(day?dmy(day).replace(/\//g,"-"):"Complete")},t)}
function fdFill(x){
  $("fdDate").value=x?x.date:todayISO();$("fdBags").value=x&&x.bags!=null?x.bags:"";
  $("fdType").value=x&&x.type||"";$("fdName").value=x&&x.name||"";$("fdLoc").value=x&&x.loc||"";
  $("fdRate").value=x&&x.rate?x.rate:"";$("fdTP").value=x&&x.priceManual&&x.price?x.price:"";fdTPhint();$("fdDelBox").hidden=true;
  fdNxOn=!!(x&&x.nextFl);try{nxDrawF()}catch(e){}
}
function fqOpen(e){const r=e.target.closest("tr[data-fq]");if(!r)return;const x=feeds.find(y=>y.id===r.dataset.fq);if(!x)return;$("fqQ").value="";if(fqDateOn)$("fqCal").click();renderFq();
  const row=document.querySelector(`#vFeed tr[data-fd="${x.id}"]`);if(row){row.scrollIntoView({block:"center"});if(canWrite)row.click()}}
function fdTPhint(){const b=fNum($("fdBags").value),r=mNum($("fdRate").value);$("fdTP").placeholder=b&&r?"Auto: Rs "+F(Math.round(b*r)):"Auto: bags × Rate"}
/* feed that came INTO this house from another house on a calendar date */
function fdrXin(iso){try{if(!(nHouses>1)||!flock||!fdrLiveMine())return 0;const me=fdrMe();let t=0;
  for(const h in HSF){if(h===me)continue;const e=HSF[h];if(!e.start)continue;for(const d of e.days){if(!d.outT||hsfIso(e.start,d.day)!==iso)continue;for(const l of d.outT)if(String(l.h)===me)t+=+l.q||0}}return r2(t)}catch(e){return 0}}
function fdrXinLines(){const out=[];try{if(!(nHouses>1)||!flock||!fdrLiveMine())return out;const me=fdrMe();
  for(const h in HSF){if(h===me)continue;const e=HSF[h];if(!e.start)continue;for(const d of e.days){if(!d.outT)continue;const iso=hsfIso(e.start,d.day);for(const l of d.outT)if(String(l.h)===me)out.push({iso,from:h,n:l.n,t:l.t,q:+l.q||0})}}}catch(e){}return out}
function fdrMsg(upto,h){if(!(nHouses>1))return [];const xi=r2(upto.reduce((a,x)=>a+(x.xi||0),0)),xo=r2(upto.reduce((a,x)=>a+(+x.xo||0),0)),me=+(h||curHouse),o=nHouses===2?String(me===1?2:1).padStart(2,"0"):"";
  const M=[];if(xi)M.push("Feed from House"+(o?" ("+o+")":"")+"="+String(xi)+"bag");if(xo)M.push("Feed to House"+(o?" ("+o+")":"")+"="+String(xo)+"bag");return M}
function fdrEntry(e){if(!fdrOn())return e;const I=fdrClean(FDR.inT),O=fdrClean(FDR.outT),D=fdrClean(FDR.fdT),N=fdrClean(FDR.fnT);
  e.inT=I;e.outT=O;e.fdT=D;e.fnT=N;e.in=fdrSum(I);e.out=fdrSum(O.filter(l=>!l.h));e.xo=fdrSum(O.filter(l=>l.h));
  e.fd=D.length?fdrSum(D):null;e.fn=N.length?fdrSum(N):null;return e}
function fdrLoad(r){const c=a=>(a||[]).map(l=>({...l}));
  FDR={inT:c(r&&r.inT),outT:c(r&&r.outT),fdT:c(r&&r.fdT),fnT:c(r&&r.fnT)};
  /* old day written without types: keep its numbers in a line with no type, user picks the type */
  if(r){if(!FDR.inT.length&&r.in>0)FDR.inT=[{n:"",t:"",q:r.in}];if(!FDR.outT.length&&r.out>0)FDR.outT=[{n:"",t:"",q:r.out,h:0}];
    if(!FDR.fdT.length&&r.fd>0)FDR.fdT=[{n:"",t:"",q:r.fd}];if(!FDR.fnT.length&&r.fn>0)FDR.fnT=[{n:"",t:"",q:r.fn}]}
  if(!FDR.inT.length)FDR.inT=[{n:"",t:"",q:""}];if(!FDR.fdT.length)FDR.fdT=[{n:"",t:"",q:""}];if(!FDR.fnT.length)FDR.fnT=[{n:"",t:"",q:""}];
  fdrDraw()}
/* Feed Room of the open house: typed stock (room) + movements of days after room.day */
function fdrRoom(){const room=(flock&&flock.raw&&flock.raw.room)||null,from=room?+room.day||0:0,M={},row=k=>M[k]||(M[k]={k,o:0,i:0,out:0,xi:0,xo:0,e:0});
  if(room)for(const l of room.items||[])row(fdrK(l.n,l.t)).o+=+l.q||0;else if(+flock.openFeed>0)row(" · ").o+=+flock.openFeed;
  for(const d of days){if(d.day<=from)continue;
    const add=(arr,tot,f)=>{let s2=0;for(const l of arr||[]){row(fdrK(l.n,l.t))[f]+=+l.q||0;s2+=+l.q||0}const rest=r2((+tot||0)-s2);if(rest>0)row(" · ")[f]+=rest};
    add(d.inT,d.in,"i");add((d.outT||[]).filter(l=>!l.h),d.out,"out");add((d.outT||[]).filter(l=>l.h),d.xo,"xo");add(d.fdT,d.fd,"e");add(d.fnT,d.fn,"e")}
  const fromIso=room?dayISO(from):"";
  for(const l of fdrXinLines()){if(fromIso&&l.iso<=fromIso)continue;row(fdrK(l.n,l.t)).xi+=l.q}
  const rows=Object.values(M).map(x=>({...x,b:r2(x.o+x.i+x.xi-x.out-x.xo-x.e)}));
  rows.sort((a,b)=>(a.k===" · ")-(b.k===" · ")||a.k.localeCompare(b.k));return {room,from,rows}}
function fdrTypes(){const S=new Set();try{for(const x of fdrRoom().rows)if(x.k!==" · ")S.add(x.k)}catch(e){}
  for(const l of FDR.inT)if(String(l.n||l.t||"").trim())S.add(fdrK(l.n,l.t));return [...S]}
function fdrDraw(){const ed=$("fdrEd"),on=fdrOn();ed.hidden=!on;const g=ed.previousElementSibling;if(g&&g.classList.contains("grid"))g.hidden=on;if(!on){ed.innerHTML="";return}
  const T=fdrTypes(),me=+fdrMe(),others=[];for(let h=1;h<=nHouses;h++)if(h!==me&&hsLive(h))others.push(h);
  const opt=v=>`<option value="">— ٹائپ —</option>`+[...new Set([...T,...(v&&v!==" · "?[v]:[])])].map(k=>`<option${k===v?" selected":""}>${esc(k)}</option>`).join("");
  const sel=(a,i,l)=>`<select class="fdrsel" data-a="${a}" data-i="${i}">${opt(l.n||l.t?fdrK(l.n,l.t):"")}</select>`;
  const q=(a,i,l)=>`<input class="fdrq num" inputmode="decimal" data-a="${a}" data-i="${i}" value="${l.q===""||l.q==null?"":l.q}" placeholder="0">`;
  const del=(a,i)=>`<button type="button" class="fdrx" data-a="${a}" data-i="${i}" aria-label="ہٹائیں">×</button>`;
  const step=(a,i,l)=>`<span class="fdrst"><button type="button" class="fdrm" data-a="${a}" data-i="${i}" data-d="-1">−</button>${q(a,i,l)}<button type="button" class="fdrm" data-a="${a}" data-i="${i}" data-d="1">+</button></span>`;
  let h=`<div class="fdrbox"><div class="fdrhd">ان فیڈ (نئی آئی)<span class="en">Bags</span></div>`;
  FDR.inT.forEach((l,i)=>{h+=`<div class="fdrl">${q("inT",i,l)}<span class="fdrw"><input class="fdrn" data-a="inT" data-i="${i}" data-f="n" value="${esc(l.n||"")}" placeholder="Name" autocomplete="off"><div class="sug" hidden></div></span><span class="fdrw"><input class="fdrn" data-a="inT" data-i="${i}" data-f="t" value="${esc(l.t||"")}" placeholder="Type" autocomplete="off"><div class="sug" hidden></div></span>${del("inT",i)}</div>`});
  const xi=fdrXin(dayISO(editDay??nextDay()));
  h+=`<button type="button" class="fdradd" data-a="inT">+ Type</button>${xi?`<div class="fdrauto"><span>House ${nHouses===2?(me===1?2:1):""} سے آئی</span><b class="num">${xi}</b></div>`:""}</div>`;
  h+=`<div class="fdrbox"><div class="fdrhd">آؤٹ فیڈ (باہر گئی)<span class="en">Bags</span></div>`;
  FDR.outT.forEach((l,i)=>{const hh=+l.h||0;h+=`<div class="fdrol"><div class="fdrseg"><button type="button" class="fdrh${hh?"":" on"}" data-i="${i}" data-h="0">فارم سے باہر</button>${others.map(o=>`<button type="button" class="fdrh en${hh===o?" on":""}" data-i="${i}" data-h="${o}">House ${o}</button>`).join("")}</div><div class="fdrl">${q("outT",i,l)}${sel("outT",i,l)}${del("outT",i)}</div></div>`});
  h+=`<button type="button" class="fdradd" data-a="outT">+ Out</button></div>`;
  for(const [a,nm] of [["fdT","دن کی فیڈ"],["fnT","رات کی فیڈ"]]){h+=`<div class="fdrbox"><div class="fdrhd">${nm}<span class="fdrtot num">${fdrSum(FDR[a])||""}</span></div>`;
    FDR[a].forEach((l,i)=>{h+=`<div class="fdrl">${sel(a,i,l)}${step(a,i,l)}${FDR[a].length>1?del(a,i):""}</div>`});h+=`<button type="button" class="fdradd" data-a="${a}">+ Type</button></div>`}
  ed.innerHTML=h;fdrSync(!fdrUser);fdrUser=false;
  ed.querySelectorAll(".fdrn").forEach(inp=>{const box=inp.nextElementSibling,id=inp.dataset.f==="n"?"fdName":"fdType";
    try{const ex=new Set(sugData[id]);for(const x of fdrRoom().rows){const [n,t]=x.k.split(" · ");const v=id==="fdName"?n:t;if(v&&!ex.has(v)){sugData[id].push(v);ex.add(v)}}}catch(e){}
    attachSug(inp,box,id)})}
function fdrSync(quiet){try{if(!fdrOn())return;const e=fdrEntry({});$("iIn").value=e.in;$("iOut").value=e.out;$("iFDay").value=e.fd==null?"":e.fd;$("iFNight").value=e.fn==null?"":e.fn;if(!quiet)["iIn","iOut","iFDay","iFNight"].forEach(id=>$(id).dispatchEvent(new Event("input",{bubbles:true})))}catch(x){}}
function fdrSet(a,i,f,v){const l=FDR[a][i];if(!l)return;if(f==="k"){const [n,t]=String(v).split(" · ");l.n=v?n:"";l.t=v?(t||""):""}else l[f]=v}
function fdrCardDraw(){const c=$("fdrCard"),on=nHouses>1&&!!flock;$("tRoom").hidden=!on;if(!on&&tab==="room")tab="feed";
  const show=on&&tab==="room";c.hidden=!show;const tw=$("hist").closest(".tablewrap");if(tw)tw.hidden=show;["dlyPdf","bsPdf"].forEach(id=>{const x=$(id);if(x)x.hidden=show});
  const hm=$("histMore");if(hm&&show)hm.hidden=true;
  if(!show){c.innerHTML="";return}
  const R0=fdrRoom(),me=fdrMe(),L=compute(days),last=L.length?L[L.length-1]:null,rem=last?last.fRem:r2(flock.openFeed||0),items=(R0.room&&R0.room.items)||[];
  const live=fdrOn();let h="";
  if(live)h+=`<button type="button" class="fdropen" id="fdrOpenB">${fdrFormOpen?"▲":"+"} موجود فیڈ</button>`;
  if(live&&fdrFormOpen){const ed=fdrEditK?items.find(l=>fdrK(l.n,l.t)===fdrEditK):null;
    h+=`<div class="fdrbox"><div class="fdrhd">موجود فیڈ لکھیں<span class="en">${R0.room?"Day "+R0.from:""}</span></div>
    <label class="fdrlb">Name<span class="fdrw"><input id="fdrRn" value="${esc(ed?ed.n:"")}" autocomplete="off"><div class="sug" hidden></div></span></label>
    <div class="fdrl"><label class="fdrlb">Type<span class="fdrw"><input id="fdrRt" value="${esc(ed?ed.t:"")}" autocomplete="off"><div class="sug" hidden></div></span></label><label class="fdrlb">Bags<input id="fdrRq" class="num" inputmode="decimal" value="${ed?ed.q:""}"></label></div>
    <button type="button" class="save" id="fdrRsave">محفوظ کریں</button><div class="toast" id="fdrRtoast" role="status"></div></div>`}
  if(live&&items.length){h+=`<div class="fdrbox"><div class="fdrhd">موجود فیڈ · House ${me}<span class="en">Day ${R0.from}</span></div>`;
    for(const l of items)h+=`<div class="fdrit"><span class="fdrpill"><i class="en">${esc(l.n||"")}</i><b class="en">${esc(l.t||"")}</b></span><b class="num">${l.q}</b><button type="button" class="fdrie" data-k="${esc(fdrK(l.n,l.t))}">✎</button></div>`;
    const tot=fdrSum(items);let remAt=r2(flock.openFeed||0);for(const x of L)if(x.day<=R0.from)remAt=x.fRem;
    h+=`<div class="fdrit fdrsum"><span>کل موجود</span><b class="num">${tot}</b></div><div class="fdrchk${Math.abs(tot-remAt)<0.01?" ok":""}"><span>روزانہ رپورٹ بقایا · Day ${R0.from}</span><b class="num">${remAt}${Math.abs(tot-remAt)<0.01?" ✓":""}</b></div></div>`}
  const rows=R0.rows,T=k=>r2(rows.reduce((a,x)=>a+x[k],0));
  h+=`<div class="fdrbox"><div class="fdrhd">فیڈ روم · House ${me}<span class="en">Bags</span></div>`;
  if(!rows.length)h+=`<div class="fdrnone">—</div>`;
  else{h+=`<div class="tablewrap"><table class="fdrtab"><thead><tr><th>Feed</th><th>شروع</th><th>آئی</th><th>گئی</th><th>ہاؤس سے</th><th>ہاؤس کو</th><th>کھائی</th><th>بقایا</th></tr></thead><tbody>`;
    const z=v=>v?`<td class="num">${r2(v)}</td>`:`<td class="num fdrz">0</td>`;
    for(const x of rows){const [n,t]=x.k.split(" · ");h+=`<tr><td class="fdrnm">${x.k===" · "?`<b>بغیر ٹائپ</b>`:`<i class="en">${esc(n)}</i><b class="en">${esc(t)}</b>`}</td>${z(x.o)}${z(x.i)}${z(x.out)}${z(x.xi)}${z(x.xo)}${z(x.e)}<td class="fdrbq"><span class="num">${x.b}</span></td></tr>`}
    h+=`</tbody><tfoot><tr><td>کل</td><td class="num">${T("o")}</td><td class="num">${T("i")}</td><td class="num">${T("out")}</td><td class="num">${T("xi")}</td><td class="num">${T("xo")}</td><td class="num">${T("e")}</td><td class="num"><b>${T("b")}</b></td></tr></tfoot></table></div>`;
    h+=`<div class="fdrchk${Math.abs(T("b")-rem)<0.01?" ok":""}"><span>روزانہ رپورٹ بقایا</span><b class="num">${rem}${Math.abs(T("b")-rem)<0.01?" ✓":""}</b></div>`}
  h+=`</div>`;c.innerHTML=h;
  if(live&&fdrFormOpen){attachSug($("fdrRn"),$("fdrRn").nextElementSibling,"fdName");attachSug($("fdrRt"),$("fdrRt").nextElementSibling,"fdType")}}
