/* farm-spend.js - moved out of farm.html (code clean-up). Loaded before the main farm script. Same code, same order. */
// ---------- Salary and Supervisor Advance PDFs ----------
function salaryPdf(toast){
  const people=sals.filter(x=>x.kind==="person").sort((a,b)=>(a.seq||0)-(b.seq||0)||(a.createdAt||"").localeCompare(b.createdAt||""));
  if(!people.length){toast("No salaries yet.",true);return}
  const X=saX(), C=saFeedCalc(), till=saPayDate()||todayISO(), own=people.filter(saOwn), tSal=r2(people.filter(x=>!saOwn(x)).reduce((a,x)=>a+saTotal(x),0));
  const adv=saSupAdv(), cach=X.caching||0, bird=X.birdfee||0, gross=Math.round(tSal+cach+C.amt+bird);
  let h=`<thead><tr><th>Sr</th><th>Name</th><th>Joining Date</th><th class="r">Salary</th><th class="r">Days (till ${dmy(till).slice(0,5)})</th><th class="r">Extra</th><th class="r">Total Salary</th></tr></thead><tbody>`;
  h+=people.map((x,i)=>{const d=saDays(x);return `<tr><td>${i+1}</td><td><span class="sp-${esc(x.post||"wk")}">${esc(x.name)}</span>${saOwn(x)?' <span class="septag">الگ</span>':""}${x.leave?" <b>(Left "+dmy(x.leave).slice(0,5)+")</b>":""}</td><td>${x.join?dmy(x.join).slice(0,5):"..."}</td><td class="r">${F(x.salary)}</td><td class="r">${d==null?"...":F(d)}</td><td class="r">${saEx(x)}</td><td class="r">${d==null&&!x.extra?"...":F(saTotal(x))}</td></tr>`}).join("");
  h+=`<tr class="bt"><td colspan="6">${own.length?"Total Salaries · Labour (Rs)":"Total Salaries (Rs)"}</td><td class="r">${F(tSal)}</td></tr>`;
  return billPdf({title:"Salary",info:[["Salary",saPayDate()?"Made with Salary Date "+dmy(saPayDate()):"Not made yet (counted till "+dmy(till)+")"],["Report Date",dmy(todayISO())]],
    table:h+"</tbody>",sum:[["Total Salaries",F(tSal)],["Caching",F(cach)],["Feed"+(C.rate!=null?" ("+F(C.bags)+" bags × "+F(C.rate)+")":""),F(C.amt)],["Bird Fee",F(bird)],["Total",F(gross)],["Less: Advance (Supervisor)","− "+F(adv)],[own.length?"Net Salary (Labour)":"Net Salary","Rs "+F(Math.round(gross-adv))],...sxPdfSum(Math.round(gross-adv)),...own.flatMap(x=>{const S=saTotal(x),A=saOwnAdv(x.id);return [[x.name+" · Salary"+(x.payDate?" ("+dmy(x.payDate)+")":" (till today)"),F(S)],[x.name+" · Less: Advance","− "+F(A)],[x.name+" · Net","Rs "+F(Math.round(S-A))]]}),...(own.length?[["Total Net Salary","Rs "+F(Math.round(gross-adv)+own.reduce((a,x)=>a+Math.round(saTotal(x)-saOwnAdv(x.id)),0))]]:[]),...(typeof spPdfSum==="function"?spPdfSum():[])],
    file:"Salary - "+dmy(till).replace(/\//g,"-")},toast);
}
function supPdf(toast){
  const list=dateOrder(sups), items=list.filter(x=>x.type!=="break");
  if(!items.length){toast("No supervisor payments yet.",true);return}
  const tot=r2(items.reduce((a,x)=>a+(x.amount||0),0)), ds=items.map(x=>x.date).filter(Boolean).sort(), dot=v=>v?esc(v):"...";
  let run=0,pg=0,n=0,h=`<thead><tr><th>Sr</th><th>Date</th><th class="r">Amount Given</th><th>Counterpart</th><th>Via</th></tr></thead><tbody>`;
  let pc=0;h+=list.map(x=>{if(x.type==="break"){const t=run-pg,c=pc;pg=run;pc=0;return `<tr class="bd"><td colspan="2" style="text-align:left">${pbN(c)}</td><td class="r">${F(r2(run))}</td><td colspan="2" style="text-align:center;font-style:normal;font-weight:700">Total: ${F(r2(t))}</td></tr>`}
    run+=x.amount||0;pc++;return `<tr><td>${++n}</td><td>${dmy(x.date)}</td><td class="r">${x.amount?F(x.amount):"..."}</td><td>${dot(x.cp)}</td><td>${dot(x.via)}</td></tr>`}).join("");
  {const tp=tpInfo(list);if(tp)h+=`<tr class="bd"><td colspan="2" style="text-align:left">${tpN(tp.n)}</td><td class="r">${F(r2(run))}</td><td colspan="2" style="text-align:center;font-style:normal;font-weight:700">Total: ${F(r2(tp.t))}</td></tr>`;}
  h+=`<tr class="bt"><td colspan="2">Total (Rs)</td><td class="r">${F(tot)}</td><td colspan="2"></td></tr>`;
  return billPdf({title:"Supervisor Advance",info:[["Dates",ds.length?dmy(ds[0])+" to "+dmy(ds[ds.length-1]):"..."],["Report Date",dmy(todayISO())]],
    table:h+"</tbody>",sum:[["Entries",F(items.length)],["Total Given","Rs "+F(Math.round(tot))]],file:"Supervisor Advance - "+dmy(todayISO()).replace(/\//g,"-")},toast);
}
function spFilter(){
  if(spDateOn){const a=$("spD1").value,b=$("spD2").value;if(!a&&!b)return null;
    const hit=spends.filter(x=>x.type!=="break"&&x.date&&(!a||x.date>=a)&&(!b||x.date<=b)).sort(byDate);
    const lab=(a?dmy(a):"start")+" to "+(b?dmy(b):"today");return {hit,lab,file:lab.replace(/\//g,"-"),none:"No entry between these dates."}}
  const qq=($("spQ").value||"").trim();if(!qq)return null;
  return {hit:spHits(qq.toLowerCase()),lab:'with "'+qq+'"',q:qq,file:qq,none:"No entry with this name."};
}
function spSearchPdf(toast){
  const f=spFilter();if(!f){toast("Write a name or pick dates first.",true);return}
  const qq=f.q||f.lab,hit=f.hit;
  if(!hit.length){toast(f.none,true);return}
  const dot=v=>v===null||v===undefined||v===""?"...":esc(v),tot=r2(hit.reduce((a,x)=>a+(x.amount||0),0)),ds=hit.map(x=>x.date).filter(Boolean).sort();
  /* v1.26.3: bill of one person (all rows have that Counterpart) -> no Counterpart column */
  const cq=f.q?spNorm(f.q):"",noCp=!!cq&&hit.every(x=>spNorm(x.cp)===cq||String(x.cp||"").split(",").some(p=>spNorm(p)===cq));
  let h=`<thead><tr><th>Sr</th><th>Date</th><th>Description</th><th>If Quantity</th>${noCp?"":"<th>If Counterpart</th>"}<th class="r">Spendings</th></tr></thead><tbody>`;
  h+=hit.map((x,i)=>`<tr><td>${i+1}</td><td>${dmy(x.date)}</td><td style="white-space:normal">${esc(x.desc).replace(/,(?=\S)/g,",\u200B")}</td><td>${dot(x.qty)}</td>${noCp?"":`<td style="white-space:normal">${dot(x.cp)}</td>`}<td class="r">${x.amount?F(x.amount):"..."}</td></tr>`).join("");
  h+=`<tr class="bt"><td colspan="${noCp?4:5}">Total (Rs)</td><td class="r">${F(tot)}</td></tr>`;
  /* v1.26.3: a name bill is headed with that person's name (as saved), a date list stays "Spendings" */
  const nm=f.q?(()=>{const q=spNorm(f.q);for(const x of hit)for(const v of [x.cp,x.desc]){const m=String(v||"").split(",").map(p=>p.trim()).find(p=>spNorm(p)===q)||(spNorm(v)===q?String(v).trim():"");if(m)return m}return f.q})():"";
  return billPdf({title:nm||"Spendings",info:[[f.q?"Search":"Dates chosen",qq],["Dates",ds.length?dmy(ds[0])+" to "+dmy(ds[ds.length-1]):"..."],["Report Date",dmy(todayISO())]],
    table:h+"</tbody>",sum:[["Entries",F(hit.length)],["Total Amount","Rs "+F(Math.round(tot))]],file:"Spendings - "+f.file,fit:1},toast);
}
function renderSpend(){try{nfDraw()}catch(e){}
  const list=dateOrder(spends);
  const items=list.filter(x=>x.type!=="break");
  const tot=items.reduce((a,x)=>a+(x.amount||0),0), mk=todayISO().slice(0,7);
  $("spTotal").textContent=rs(tot);$("spMonth").textContent=rs(items.filter(x=>(x.date||"").slice(0,7)===mk).reduce((a,x)=>a+(x.amount||0),0));$("spCount").textContent=F(items.length);
  const dot=v=>v===null||v===undefined||v===""?"...":v;
  let h="<thead><tr><th>Date</th><th>Description</th><th>If Quantity</th><th>If Counterpart</th><th style='text-align:right'>Spendings</th></tr></thead><tbody>";
  const f=spFilter();$("spQPdf").hidden=!f;
  if(f){
    const hit=f.hit,qt=r2(hit.reduce((a,x)=>a+(x.amount||0),0));
    h+=hit.map(x=>`<tr data-sp="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="dsc"><div>${esc(x.desc)}</div></td><td>${esc(dot(x.qty))}</td><td class="cpc">${esc(dot(x.cp))}</td><td class="num amt">${x.amount?F(x.amount):"..."}</td></tr>`).join("");
    h+=hit.length?`<tr class="tot"><td colspan="4">Total (Rs) · ${F(hit.length)} entr${hit.length>1?"ies":"y"} ${esc(f.lab)}</td><td class="num amt">${F(qt)}</td></tr>`:`<tr><td colspan="5" class="empty">${f.none}</td></tr>`;
    $("spTable").innerHTML=h+"</tbody>";
  }else{
  let run=0;
  h+=list.map(x=>{if(x.type!=="break")run+=x.amount||0;return x;}).map((x,i,arr)=>x.type==="break"?`<tr class="brk" data-sp="${esc(x.id)}"><td class="pbl">${pbN(arr.slice(arr.slice(0,i).map(y=>y.type).lastIndexOf("break")+1,i).filter(y=>y.type!=="break").length)}</td><td colspan="3" class="pbt">Total: ${F(r2(arr.slice(arr.slice(0,i).map(y=>y.type).lastIndexOf("break")+1,i).filter(y=>y.type!=="break").reduce((a,y)=>a+(y.amount||0),0)))}</td><td class="num amt">${F(r2(arr.slice(0,i).filter(y=>y.type!=="break").reduce((a,y)=>a+(y.amount||0),0)))}</td></tr>`:
    `<tr data-sp="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="dsc"><div>${esc(x.desc)}</div></td><td>${esc(dot(x.qty))}</td><td class="cpc">${esc(dot(x.cp))}</td><td class="num amt">${x.amount?F(x.amount):"..."}</td></tr>`).join("");
  {const tp=tpInfo(list);if(tp)h+=`<tr class="brk tp"><td class="pbl">${tpN(tp.n)}</td><td colspan="3" class="pbt">Total: ${F(r2(tp.t))}</td><td class="num amt">${F(r2(run))}</td></tr>`;}
  if(items.length)h+=`<tr class="tot"><td colspan="4">Total (Rs)</td><td class="num amt">${F(tot)}</td></tr>`;
  else h+=`<tr><td colspan="5" class="empty">No spendings yet.</td></tr>`;
  $("spTable").innerHTML=h+"</tbody>";
  }
  const uniq=k=>[...new Set(items.map(x=>x[k]).filter(Boolean))].sort();
  sugData.spDesc=uniq("desc");sugData.spCp=uniq("cp");
  const ed=spEdit?spends.find(x=>x.id===spEdit):null, isBrk=ed&&ed.type==="break";
  $("spTitle").textContent=isBrk?"Page Break selected":spEdit?"Edit Spending":"General Spendings";
  $("spCancel").hidden=$("spDel").hidden=!spEdit;
  $("spSave").disabled=!canWrite||isBrk;$("spBreak").hidden=!!spEdit;
}
function suFilter(){const L=sups.filter(x=>x.type!=="break");
  if(suDateOn){const a=$("suD1").value,b=$("suD2").value;if(!a&&!b)return null;const lab=(a?dmy(a):"start")+" to "+(b?dmy(b):"today");
    return {hit:L.filter(x=>x.date&&(!a||x.date>=a)&&(!b||x.date<=b)).sort(byDate),lab,file:lab.replace(/\//g,"-"),none:"No entry between these dates."}}
  const qq=($("suQ").value||"").trim();if(!qq)return null;const q=spNorm(qq);
  return {hit:L.filter(x=>[x.cp,x.via].some(v=>spNorm(v)===q||String(v||"").split(",").some(p=>spNorm(p)===q))).sort(byDate),lab:'with "'+qq+'"',q:qq,file:qq,none:"No entry with this name."}}
function suSearchPdf(){const t=(m,e)=>toast("suQToast",m,e),f=suFilter();if(!f){t("Write a name or pick dates first.",true);return}if(!f.hit.length){t(f.none,true);return}
  const hit=f.hit,tot=r2(hit.reduce((a,x)=>a+(x.amount||0),0)),ds=hit.map(x=>x.date).filter(Boolean).sort(),dot=v=>v?esc(v):"...";
  let h=`<thead><tr><th>Sr</th><th>Date</th><th class="r">Amount Given</th><th>Counterpart</th><th>Via</th></tr></thead><tbody>`+hit.map((x,i)=>`<tr><td>${i+1}</td><td>${dmy(x.date)}</td><td class="r">${x.amount?F(x.amount):"..."}</td><td>${dot(x.cp)}</td><td>${dot(x.via)}</td></tr>`).join("")+`<tr class="bt"><td colspan="2">Total (Rs)</td><td class="r">${F(tot)}</td><td colspan="2"></td></tr>`;
  return billPdf({title:f.q||"Supervisor Advance",info:[[f.q?"Search":"Dates chosen",f.q||f.lab],["Dates",ds.length?dmy(ds[0])+" to "+dmy(ds[ds.length-1]):"..."],["Report Date",dmy(todayISO())]],table:h+"</tbody>",sum:[["Entries",F(hit.length)],["Total Given","Rs "+F(Math.round(tot))]],file:"Supervisor Advance - "+f.file,fit:1},t)}
function renderSup(){
  const gen=spPart==="gen";
  $("spTabGen").setAttribute("aria-selected",gen);$("spTabSup").setAttribute("aria-selected",spPart==="sup");$("spTabSal").setAttribute("aria-selected",spPart==="sal");
  $("spGen").style.display=gen?"contents":"none";$("spSup").style.display=spPart==="sup"?"flex":"none";$("spSal").style.display=spPart==="sal"?"flex":"none";
  renderSal();
  const list=dateOrder(sups);
  const items=list.filter(x=>x.type!=="break"), sum=l=>r2(l.reduce((a,x)=>a+(x.amount||0),0)), tot=sum(items), mk=todayISO().slice(0,7), dot=v=>v?esc(v):"...";
  $("suTotal").textContent=rs(tot);$("suMonth").textContent=rs(sum(items.filter(x=>(x.date||"").slice(0,7)===mk)));$("suCount").textContent=F(items.length);
  let run=0,pgS=0,h=`<thead><tr><th>Date</th><th class="amt">Amount Given</th><th>Counterpart</th><th>Via</th></tr></thead><tbody>`;
  const sf=suFilter();$("suQPdf").hidden=!sf;
  if(sf){const hit=sf.hit,qt=sum(hit);h+=hit.map(x=>`<tr data-su="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="num amt">${x.amount?F(x.amount):"..."}</td><td class="w"><div>${dot(x.cp)}</div></td><td class="w"><div>${dot(x.via)}</div></td></tr>`).join("");
    h+=hit.length?`<tr class="tot"><td colspan="2">Total (Rs) · ${F(hit.length)} entr${hit.length>1?"ies":"y"} ${esc(sf.lab)}</td><td class="num amt" colspan="2" style="text-align:left">${F(qt)}</td></tr>`:`<tr><td colspan="4" class="empty">${sf.none}</td></tr>`;}
  else{
  let pcS=0;h+=list.map(x=>{if(x.type==="break"){const t=run-pgS,c=pcS;pgS=run;pcS=0;return `<tr class="brk" data-su="${esc(x.id)}"><td class="pbl">${pbN(c)}</td><td colspan="2" class="pbt">Total: ${F(r2(t))}</td><td class="num amt">${F(r2(run))}</td></tr>`}
    run+=x.amount||0;pcS++;return `<tr data-su="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="num amt">${x.amount?F(x.amount):"..."}</td><td class="w"><div>${dot(x.cp)}</div></td><td class="w"><div>${dot(x.via)}</div></td></tr>`}).join("");
  {const tp=tpInfo(list);if(tp)h+=`<tr class="brk tp"><td class="pbl">${tpN(tp.n)}</td><td colspan="2" class="pbt">Total: ${F(r2(tp.t))}</td><td class="num amt">${F(r2(run))}</td></tr>`;}
  h+=items.length?`<tr class="tot"><td>Total (Rs)</td><td class="num amt">${F(tot)}</td><td colspan="2"></td></tr>`:`<tr><td colspan="4" class="empty">No supervisor payments yet.</td></tr>`;}
  $("suTable").innerHTML=h+"</tbody>";
  const uniq=k=>[...new Set(items.map(x=>x[k]).filter(Boolean))].sort();
  sugData.suCp=uniq("cp");sugData.suVia=uniq("via");
  const ed=suEdit?sups.find(x=>x.id===suEdit):null,isBrk=ed&&ed.type==="break";
  $("suTitle").textContent=isBrk?"Page Break selected":suEdit?"Edit Supervisor Advance":"Supervisor Advance Section";
  if(document.activeElement!==$("suCpSel"))suCpDraw();
  $("suCancel").hidden=$("suDel").hidden=!suEdit;$("suSave").disabled=!canWrite||isBrk;$("suBreak").hidden=!!suEdit;
}
function saFeedShow(){
  const man=saFManOn();$("saFMan").textContent="Manual: "+(man?"On":"Off");$("saFMan").className=man?"save":"ghost";$("saFMan").setAttribute("aria-pressed",man);
  $("saFAuto").hidden=man;$("saFHandL").hidden=!man;
  const typing=document.activeElement&&document.activeElement.id==="saFRate", C=saFeedCalc(typing?xNum($("saFRate").value):undefined);
  $("saFAmt").textContent=F(C.amt);
  $("saFCalcBtn").textContent=saFOpen?"Hide Calculation ▲":"Show Calculation ▼";$("saFCalc").hidden=!saFOpen;
  $("saFCalc").innerHTML=`<div>Feed (Rs) counts by itself from the Feed tab:</div><div>In Feed <b>${F(C.bin)}</b> bags + Out Feed <b>${F(C.bout)}</b> bags = <b>${F(C.bags)}</b> bags</div>`+
    (C.rate!=null?`<div>${F(C.bags)} × ${F(C.rate)} = <b>Rs ${F(C.amt)}</b></div>`:C.old?`<div>No rate saved yet. Old amount: <b>Rs ${F(C.amt)}</b>. Write the Feed Rate and press Save Charges.</div>`:`<div>Write the Feed Rate and press Save Charges.</div>`);
}
/* v1.26.70: own-salary persons (counterpart linked to a Salary person) */
function cpOf(x){if(x.cpId){const c=suCps.find(c=>c.id===x.cpId);if(c)return c}const n=String(x.cp||"").trim().toLowerCase();return n?suCps.find(c=>String(c.name||"").trim().toLowerCase()===n)||null:null}
function saOwn(x){return !!x&&suCps.some(c=>c.role==="person"&&c.person===x.id)}
function saOwnAdv(pid){return Math.round(sups.filter(x=>x.type!=="break").reduce((a,x)=>{const c=cpOf(x);return a+(c&&c.role==="person"&&c.person===pid?(x.amount||0):0)},0))}
function saSupAdv(){return Math.round(sups.filter(x=>x.type!=="break").reduce((a,x)=>{const c=cpOf(x);return a+(c&&c.role==="person"&&sals.some(p=>p.id===c.person&&saOwn(p))?0:(x.amount||0))},0))}
function saQ(){const q=($("sqQ").value||"").trim(),a=$("sqD1").value,b=$("sqD2").value;if(!q&&!a&&!b)return null;
  const from=a||"",to=b||saPayDate()||todayISO(),ql=q.toLowerCase();
  const people=sals.filter(x=>x.kind==="person"&&(!q||String(x.name||"").toLowerCase().includes(ql))).sort((x,y)=>(x.seq||0)-(y.seq||0)||(x.createdAt||"").localeCompare(y.createdAt||""));
  const rows=people.map(x=>{const d=saDaysR(x,from,to);return {x,d,t:d==null?0:Math.round((x.salary||0)/30*d)}});
  const lab=(from?dmy(from):"Joining")+" to "+dmy(to);const sal=rows.reduce((a,r)=>a+r.t,0),X=saX(),ch=q?null:{c:X.caching||0,f:saFeedCalc().amt||0,b:X.birdfee||0};return {q,from,to,rows,sal,ch,tot:sal+(ch?Math.round(ch.c+ch.f+ch.b):0),lab,file:(q?q+" - ":"All Labour - ")+lab.replace(/\//g,"-")}}
function saQHtml(f){let h=`<thead><tr><th>Name</th><th>Joining Date</th><th class="amt">Salary</th><th class="amt">Days<br><small style="font-weight:400">${f.from?dmy(f.from).slice(0,5)+" – ":"till "}${dmy(f.to).slice(0,5)}</small></th><th class="amt">Total Salary</th></tr></thead><tbody>`;
  h+=f.rows.map(r=>`<tr data-sa="${esc(r.x.id)}"${r.x.leave?' class="left"':""}><td class="w"><div>${saNm(r.x,esc(r.x.name)+saLeftTag(r.x))}</div></td><td class="num">${r.x.join?dmy(r.x.join).slice(0,5):"..."}</td><td class="num amt">${F(r.x.salary)}</td><td class="num amt">${r.d==null?"...":F(r.d)}</td><td class="num amt">${F(r.t)}</td></tr>`).join("");
  return h+(f.rows.length?`<tr class="tot"><td colspan="4">Total Salaries (Rs)</td><td class="num amt">${F(f.sal)}</td></tr>`+(f.ch?`<tr><td colspan="4">Caching</td><td class="num amt">${F(f.ch.c)}</td></tr><tr><td colspan="4">Feed</td><td class="num amt">${F(f.ch.f)}</td></tr><tr><td colspan="4">Bird Fee</td><td class="num amt">${F(f.ch.b)}</td></tr><tr class="tot"><td colspan="4">Total (Rs)</td><td class="num amt">${F(f.tot)}</td></tr>`:""):`<tr><td colspan="5" class="empty">No worker with this name.</td></tr>`)+"</tbody>"}
function saQPdf(pt){const t=typeof pt==="function"?pt:(m,e)=>toast("sqToast",m,e),f=saQ();if(!f){t("Write a name or pick dates first.",true);return}if(!f.rows.length){t("No worker with this name.",true);return}
  let h=`<thead><tr><th>Sr</th><th>Name</th><th>Joining Date</th><th class="r">Salary</th><th class="r">Days</th><th class="r">Total Salary</th></tr></thead><tbody>`+f.rows.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.x.name)}${r.x.leave?" <b>(Left "+dmy(r.x.leave).slice(0,5)+")</b>":""}</td><td>${r.x.join?dmy(r.x.join).slice(0,5):"..."}</td><td class="r">${F(r.x.salary)}</td><td class="r">${r.d==null?"...":F(r.d)}</td><td class="r">${F(r.t)}</td></tr>`).join("")+`<tr class="bt"><td colspan="5">Total Salaries (Rs)</td><td class="r">${F(f.sal)}</td></tr>`;
  return billPdf({title:"Salary"+(f.q?" · "+f.q:" · All Labour"),info:[["Dates",f.lab],["Report Date",dmy(todayISO())]],table:h+"</tbody>",sum:f.ch?[["Workers",F(f.rows.length)],["Total Salaries",F(f.sal)],["Caching",F(f.ch.c)],["Feed",F(f.ch.f)],["Bird Fee",F(f.ch.b)],["Total","Rs "+F(f.tot)]]:[["Workers",F(f.rows.length)],["Total Salaries","Rs "+F(f.sal)]],file:"Salary - "+f.file,fit:1},t)}
function saOwnRows(own){const row=(l,v,c)=>`<tr${c?` class="${c}"`:""}><td>${l}</td><td class="num amt">${v}</td></tr>`;return own.map(x=>{const d=saDays(x),S=saTotal(x),A=saOwnAdv(x.id);return `<tr class="sahd"><td colspan="2"><b>${esc(x.name)}</b> · own salary</td></tr>`+row(x.payDate?"Salary Date":"Salary till today",dmy(x.payDate||todayISO()))+row("Salary"+(d!=null?" ("+F(x.salary)+" ÷ 30 × "+F(d)+")":"")+(x.extra?" + Extra":""),F(S))+row("Less: Advance","− "+F(A))+row(esc(x.name)+" Net",F(Math.round(S-A)),"tot")}).join("")}
function saOwnDraw(own){const b=$("saOwnBox");if(!b)return;const rw=canWrite;
  b.innerHTML=own.map(x=>`<div class="saown" data-p="${esc(x.id)}"><div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">${x.payDate?`<span class="legend" style="flex:1">${esc(x.name)}: salary made ${dmy(x.payDate)}</span>${rw?`<button class="ghost" type="button" data-oc="${esc(x.id)}">Clear ${esc(x.name)} Salary</button>`:""}`:(rw?`<button class="save" type="button" data-om="${esc(x.id)}">${esc(x.name)} Salary</button>`:`<span class="legend">${esc(x.name)}: salary not made yet</span>`)}</div><div class="row" data-ob="${esc(x.id)}" hidden style="gap:6px;align-items:center"><input type="date" class="txt" style="flex:1" value="${x.payDate||todayISO()}"><button class="save" type="button" data-ok="${esc(x.id)}">Make Salary</button><button class="ghost" type="button" data-no="${esc(x.id)}">Cancel</button></div></div>`).join("")}
function sxPdfSum(net){if(!sxOn()||!sxPdfOn())return [];const L=sxList();if(!L.length)return [];
  return [...L.map(x=>["Salary · "+(x.desc||"")+(x.date?" ("+dmy(x.date).slice(0,5)+")":""),F(Math.round(+x.amt||0))]),["Total Salary",F(sxTot())],["Total (with Salary)","Rs "+F(net+sxTot())]]}
function sxDraw(){const c=$("sxCard");if(!c)return;const on=sxOn();c.hidden=!on;if(!on)return;
  const L=sxList();$("sxTable").innerHTML=L.length?`<thead><tr><th>Date</th><th>Description</th><th class="amt">Rs</th></tr></thead><tbody>`+L.map(x=>`<tr data-sx="${esc(x.id)}"><td class="num">${x.date?dmy(x.date).slice(0,5):"..."}</td><td class="w">${esc(x.desc||"")}</td><td class="num amt">${F(Math.round(+x.amt||0))}</td></tr>`).join("")+`<tr class="tot"><td colspan="2">Total Salary (Rs)</td><td class="num amt">${F(sxTot())}</td></tr></tbody>`:"";
  $("sxOpen").hidden=!canWrite;}
function sxForm(x){sxEdit=x?x.id:null;$("sxForm").hidden=false;$("sxOpen").hidden=true;$("sxDate").value=x?x.date||"":todayISO();$("sxAmt").value=x?x.amt??"":"";$("sxDesc").value=x?x.desc||"":"";$("sxDel").hidden=!x;$("sxDel").dataset.n="";toast("sxToast","");$("sxAmt").focus()}
function sxClose(){sxEdit=null;$("sxForm").hidden=true;sxDraw()}
function renderSal(){
  const people=sals.filter(x=>x.kind==="person").sort((a,b)=>(a.seq||0)-(b.seq||0)||(a.createdAt||"").localeCompare(b.createdAt||""));
  const own=people.filter(saOwn),lab=people.filter(x=>!saOwn(x));
  const tSal=r2(lab.reduce((a,x)=>a+saTotal(x),0)), adv=saSupAdv();
  const X=saX(), cach=X.caching||0, feed=saFeedCalc().amt, bird=X.birdfee||0, gross=Math.round(tSal+cach+feed+bird), net=Math.round(gross-adv);
  const oS=x=>saTotal(x),oA=x=>saOwnAdv(x.id),oN=x=>Math.round(oS(x)-oA(x)),oNet=own.reduce((a,x)=>a+oN(x),0);
  $("saTot").textContent=rs(r2(people.reduce((a,x)=>a+saTotal(x),0)));$("saAdv").textContent=rs(adv+own.reduce((a,x)=>a+oA(x),0));$("saNet").textContent=rs(net+oNet+(sxOn()?sxTot():0));try{sxDraw()}catch(e){}
  const LAo=!!(window.laOn&&window.laOn()),LS=LAo?window.laSum():{m:{},t:0},lA=x=>saOwn(x)?oA(x):x.post==="sup"?Math.round(adv-LS.t):(LS.m[x.id]||0);
  let h=`<thead><tr><th>Name</th><th>Joining Date</th><th class="amt">Salary</th><th class="amt d1">1 Day</th><th class="amt">Days</th><th class="amt sax">Extra</th><th class="amt">Total Salary</th>${own.length||LAo?'<th class="amt">Advance</th><th class="amt">'+(LAo?"باقی":"Net")+'</th>':""}</tr></thead><tbody>`;
  const d1=x=>x.salary?Math.round(x.salary/30):0,d1T=people.filter(x=>!x.leave).reduce((a,x)=>a+d1(x),0);
  const till=saPayDate()||todayISO();h=h.replace("<th class=\"amt\">Days</th>","<th class=\"amt\">Days<br><small style=\"font-weight:400\">till "+dmy(till).slice(0,5)+"</small></th>");
  h+=people.map(x=>`<tr data-sa="${esc(x.id)}"${x.leave?' class="left"':""}><td class="w"><div>${saNm(x,x.leave?saLeftTag(x):esc(x.name))}</div></td><td class="num">${x.join?dmy(x.join).slice(0,5):"..."}</td><td class="num amt">${F(x.salary)}</td><td class="num amt d1">${d1(x)?F(d1(x)):"..."}</td><td class="num amt">${saDays(x)==null?"...":F(saDays(x))}</td><td class="num amt sax">${saEx(x)}</td><td class="num amt">${saDays(x)==null&&!x.extra?"...":F(saTotal(x))}</td>${LAo?`<td class="num amt saadv">${lA(x)?F(lA(x)):"..."}</td><td class="num amt ${saTotal(x)-lA(x)<0?"saadv":"salft"}">${F(Math.round(saTotal(x)-lA(x)))}</td>`:own.length?(saOwn(x)?`<td class="num amt">${oA(x)?F(oA(x)):"..."}</td><td class="num amt">${F(oN(x))}</td>`:'<td class="num amt">...</td><td class="num amt">...</td>'):""}</tr>`).join("");
  h+=people.length?`<tr class="tot"><td colspan="3">Total Salaries (Rs)</td><td class="num amt d1" title="All working staff, one day">${F(d1T)}</td><td></td><td class="sax"></td><td class="num amt"></td>${LAo?`<td></td><td></td>`:own.length?`<td class="num amt">${F(own.reduce((a,x)=>a+oA(x),0))}</td><td class="num amt">${F(own.reduce((a,x)=>a+oN(x),0))}</td>`:""}</tr>`:`<tr><td colspan="7" class="empty">No salaries yet.</td></tr>`;
  const sqf=saQ();$("saTable").innerHTML=sqf?saQHtml(sqf):h+"</tbody>";$("saTable").classList.toggle("noex",!sqf&&!people.some(x=>Math.round(+x.extra||0)));$("sqPdf").hidden=!sqf;
  const row=(l,v,c)=>`<tr${c?` class="${c}"`:""}><td>${l}</td><td class="num amt">${v}</td></tr>`;
  if(own.length)tSalLab=1;$("saFinal").innerHTML=`<thead><tr><th>Item</th><th class="amt">Rs</th></tr></thead><tbody>`+row(own.length?"Total Salaries (Labour)":"Total Salaries",F(tSal))+row("Caching",F(cach))+row("Feed",F(feed))+row("Bird Fee",F(bird))+row("Total",F(gross),"tot")+row("Less: Advance (Supervisor)","− "+F(adv))+row(own.length?"Net Salary (Labour)":"Net Salary",F(net),"tot")+(sxOn()&&sxTot()?row("Salary","+ "+F(sxTot()))+row("Total (with Salary)",F(net+sxTot()),"tot"):"")+saOwnRows(own)+(own.length?row("Total Net Salary",F(net+oNet+(sxOn()?sxTot():0)),"tot"):"")+"</tbody>";
  saOwnDraw(own);
  if(document.activeElement===null||!["saCach","saFRate","saBird","saFHand"].includes(document.activeElement.id)){$("saCach").value=X.caching??"";$("saFRate").value=X.feedrate??"";$("saBird").value=X.birdfee??"";$("saFHand").value=X.feedManual?(X.feed??""):""}
  saFeedShow();
  const pd=saPayDate();$("saPayShow").textContent=pd?"Salary made with Salary Date "+dmy(pd)+". Press Salary to change the date.":"Salary not made yet. Days and Total Salary are counted till today ("+dmy(todayISO())+") and go up by themselves every day. At the end of the flock press Salary and enter the date.";
  $("saMake").disabled=!(canWrite||salRW());$("saClear").hidden=!pd||!$("saPayBox").hidden;
  sugData.saName=[...new Set(people.map(x=>x.name).filter(Boolean))].sort();
  $("saTitle").textContent=saEdit?"Edit Salary":"Salary Section";
  $("saCancel").hidden=$("saDel").hidden=!saEdit;$("saSave").disabled=!canWrite;$("saXSave").disabled=!(canWrite||salRW());
}
function saCalc(){const sv=mNum($("saSal").value),ex=Math.round(mNum($("saExtra").value)),d=saDays({join:$("saJoin").value,leave:$("saLeave").value||null});$("saCalc").textContent=sv&&d!=null?"Days = "+F(d)+" · Total Salary = "+F(sv)+" ÷ 30 × "+F(d)+(ex?" + Extra "+F(ex):"")+" = Rs "+F(Math.round(sv/30*d)+ex):"Days and Total Salary count by themselves every day till today (Total Salary = Salary ÷ 30 × Days)."}
function saFill(x){
  $("saName").value=x&&x.name||"";$("saJoin").value=x&&x.join||"";$("saLeave").value=x&&x.leave||"";$("saSal").value=x&&x.salary?x.salary:"";$("saExtra").value=x&&x.extra?x.extra:"";$("saDelBox").hidden=true;saCalc();cks("saSepSeg",x&&saOwn(x)?"sep":"lab");cks("saPostSeg",x&&x.post||"wk");$("saSepL").hidden=$("saPostSeg").dataset.v==="sup";
}
function suFill(x){
  $("suDate").value=x?x.date:todayISO();$("suAmt").value=x&&x.amount?x.amount:"";$("suCp").value=x&&x.cp||"";$("suVia").value=x&&x.via||"";$("suDelBox").hidden=true;
  const c=x?cpOf(x):null;suCpDraw(c?c.id:(x&&x.cp?"old":""));cks("suViaSeg",x&&x.via||"");$("suNc").hidden=true;suNxOn=!!(x&&x.nextFl);try{nxDrawS()}catch(e){}
}
async function saSepSync(pid,name,sep,isSup){try{const mine=suCps.filter(c=>c.role==="person"&&c.person===pid);
  {const sc=suCps.filter(c=>c.role==="sup");const myS=sc.find(c=>c.person===pid);
   if(isSup){const t=myS||sc.find(c=>!c.person)||null;if(t){if(t.name!==name||t.person!==pid){const {id,...d}=t;await write(db.doc("supervisor/"+id),{...d,name,person:pid})}}else await write(db.doc("supervisor/cps_"+pid),{kind:"cp",name,role:"sup",person:pid,shed:"s1",createdAt:new Date().toISOString()})}
   else if(myS)await db.doc("supervisor/"+myS.id).delete()}
  if(sep){if(!mine.length){const id="cp"+Date.now().toString(36);await write(db.doc("supervisor/"+id),{kind:"cp",name,role:"person",person:pid,shed:"s1",createdAt:new Date().toISOString()})}
    else for(const c of mine)if(c.name!==name){const {id,...d}=c;await write(db.doc("supervisor/"+id),{...d,name})}}
  else for(const c of mine)await db.doc("supervisor/"+c.id).delete()}catch(e){console.log("saSep",e&&e.message)}}
function cpAuto(){try{if(cpAutoBusy||HPMODE!=="farm"||!canWrite||!db||!flockId)return;const nm=String((typeof supInfo!=="undefined"&&supInfo&&supInfo.name)||"").trim();if(!nm)return;
  if(suCps.some(c=>c.role==="sup")||sals.some(x=>x.kind==="person"&&x.post==="sup"))return;cpAutoBusy=true;write(db.doc("supervisor/cpsup_"+(typeof fwFlock==="function"?fwFlock():flockId)),{kind:"cp",name:nm,role:"sup",person:null,shed:"s1",createdAt:new Date().toISOString()}).finally(()=>{setTimeout(()=>{cpAutoBusy=false},3000)})}catch(e){cpAutoBusy=false}}
function suCpDraw(sel){const s=$("suCpSel");if(!s)return;if(sel===undefined)sel=s.value;const ed=suEdit?sups.find(x=>x.id===suEdit):null;
  const cs=[...suCps].sort((a,b)=>(a.role==="sup"?0:1)-(b.role==="sup"?0:1)||String(a.name).localeCompare(String(b.name)));
  s.innerHTML='<option value="">— Select —</option>'+cs.map(c=>`<option value="${esc(c.id)}">${esc(c.name)} (${esc(cpRole(c))})</option>`).join("")+(ed&&ed.cp&&!cpOf(ed)?`<option value="old">${esc(ed.cp)} (old)</option>`:"")+(canWrite&&!suCps.some(c=>c.role==="sup")?'<option value="__new">+ New Counterpart</option>':"");
  s.value=[...s.options].some(o=>o.value===sel)?sel:"";}
function spFill(x){
  $("spDate").value=x?x.date:todayISO();$("spDesc").value=x?x.desc||"":"";fitTA($("spDesc"));$("spQty").value=x&&x.qty?x.qty:"";
  $("spCp").value=x?x.cp||"":"";$("spAmt").value=x&&x.amount?x.amount:"";$("spDelBox").hidden=true;
  spNxOn=!!(x&&x.nextFl);nfDraw();
}
/* v1.26.105: Main switch "اگلا فلاک" per farm (farms/{id}.nextFl); not set yet = as before (Bagri on) */
function nfOn(){return HPMODE!=="sup"&&(typeof window.hpNfFlag==="boolean"?window.hpNfFlag:/گڑیانوال|bagri/i.test(typeof shedNm!=="undefined"?shedNm:""))}
function nfSplit(){spNx=spends.filter(x=>x.nextFl);spends=spends.filter(x=>!x.nextFl);nfMove()}
function nfDraw(){const r=$("spNxRow");if(!r)return;r.hidden=!nfOn()||!canWrite;const b=$("spNx");b.textContent=spNxOn?"On":"Off";b.className=spNxOn?"save":"ghost";b.setAttribute("aria-pressed",spNxOn);
  const box=$("spNxBox");if(!box)return;const L=dateOrder(spNx).filter(x=>x.type!=="break");box.hidden=!nfOn()||!L.length;if(box.hidden)return;
  const tot=Math.round(L.reduce((a,x)=>a+(x.amount||0),0)),dot=v=>v?esc(v):"...";
  $("spNxT").innerHTML=`<thead><tr><th>Date</th><th>Description</th><th class="amt">Rs</th></tr></thead><tbody>`+L.map(x=>{const sub=[x.qty,x.cp].filter(Boolean).map(esc).join(" · ");return `<tr data-nx="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="w"><div>${esc(x.desc||"")}</div>${sub?`<div class="nxsub">${sub}</div>`:""}</td><td class="num amt">${x.amount?F(x.amount):"..."}</td></tr>`}).join("")+`<tr class="tot"><td colspan="2">Total (Rs) · ${F(L.length)} entr${L.length>1?"ies":"y"}</td><td class="num amt">${F(tot)}</td></tr></tbody>`}
function nfMove(){try{if(nfBusy||!nfOn()||!canWrite||HPMODE!=="farm"||!db)return;const live=h1Flock||liveFlock;if(!live)return;
  const mv=(RAW.spendings||[]).filter(x=>x.nextFl&&x.flock&&x.flock!==live&&allFlocks.some(f=>f.id===live));if(!mv.length)return;
  nfBusy=true;Promise.all(mv.map(x=>{const {id,...d}=x;return db.doc("spendings/"+id).set({...d,flock:live,nextFl:false,nextFrom:x.flock})})).catch(e=>console.log("nfMove",e&&e.message)).finally(()=>{nfBusy=false})}catch(e){nfBusy=false}}
