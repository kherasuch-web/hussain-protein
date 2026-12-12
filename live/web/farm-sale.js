/* farm-sale.js - moved out of farm.html (code clean-up). Loaded before the main farm script. Same code, same order. */
function slOneRow(d,g,x,n,M,C){const dot=v=>v?F(v):"...";return `<tr><td>${n}</td><td>${dmy(x.date)}</td><td>${x.veh?esc(x.veh):"..."}</td><td class="r">${F(x.empty)}</td><td class="r">${F(x.load)}</td><td class="r">${F(slSaafi(x))}</td>${M?`<td class="r">${dot(g.rate)}</td><td class="r">${g.rate?F(g.price):"..."}</td>`:""}${C?`<td class="r">${dot(g.recv)}</td><td class="r">${g.ok?F(g.rem):"..."}</td>`:""}</tr>`}
function kdOneRow(g,x,n,M){const dot=v=>v?F(v):"...";return `<tr><td>${n}</td><td>${dmy(x.date)}</td><td>${x.veh?esc(x.veh):"..."}</td><td class="r">${F(kdTot(x))}</td>${M?`<td class="r">${dot(g.rate)}</td><td class="r">${g.rate?F(g.price):"..."}</td>`:""}</tr>`}
function saleBill(d,date,toast,withRate){
  // without withRate the bill shows only vehicles and weights (no rate or money)
  const T=slTotals(d.id), M=!!withRate, C=M&&slCash(d.id), gs=date?T.groups.filter(g=>g.date===date):T.groups;
  if(!gs.length){toast("No sale to this dealer"+(date?" on "+dmy(date):"")+" yet.",true);return}
  const dot=v=>v?F(v):"...";let n=0;
  let h=`<thead><tr><th>Sr</th><th>Date</th><th>Vehicle No</th><th class="r">Empty (kg)</th><th class="r">Load (kg)</th><th class="r">Saafi (kg)</th>${M?'<th class="r">Rate</th><th class="r">Total Price</th>':""}${C?'<th class="r">Received</th><th class="r">Remaining</th>':""}</tr></thead><tbody>`;
  gs.forEach(g=>{if(slOne(g)){h+=slOneRow(d,g,g.v[0],++n,M,C);return}h+=g.v.map(x=>`<tr><td>${++n}</td><td>${dmy(x.date)}</td><td>${x.veh?esc(x.veh):"..."}${x.cpk==="c"?" (CP only)":slCpKg(x)>0?" (CP "+F(slCpKg(x))+")":""}</td><td class="r">${F(x.empty)}</td><td class="r">${F(x.load)}</td><td class="r">${F(slSaafi(x))}</td>${M?"<td></td><td></td>":""}${C?`<td class="r">${x.cash?F(x.cash):""}</td><td></td>`:""}</tr>`).join("");
    h+=slDayRows(d,g,C,1,M?undefined:false)});
  const kg=r2(gs.reduce((a,g)=>a+g.kg,0)),rkg=r2(gs.reduce((a,g)=>a+g.rkg,0)),ckg=r2(gs.reduce((a,g)=>a+g.ckg,0)),price=r2(gs.reduce((a,g)=>a+g.price,0)),recv=r2(gs.reduce((a,g)=>a+g.recv,0)),nv=gs.reduce((a,g)=>a+g.v.length,0);
  if(!date&&n>1)h+=`<tr class="bt"><td colspan="5">Total · ${esc(d.name)}</td><td class="r">${F(kg)}</td>${M?`<td class="r">${rkg&&price?F(r2(price/rkg)):""}</td><td class="r">${F(price)}</td>`:""}${C?`<td class="r">${F(recv)}</td><td class="r">${F(r2(price-recv))}</td>`:""}</tr>`;
  const sum=[["Vehicles",F(nv)],["Saafi Weight",F(kg)+" kg"]];if(ckg)sum.push(["Normal Weight",F(r2(kg-ckg))+" kg"],["CP Weight",F(ckg)+" kg"]);
  if(M){if(date){if(gs[0].ckg){if(gs[0].nkg>0)sum.push(["Normal Rate (per kg)",gs[0].rate?"Rs "+F(gs[0].rate):"..."]);sum.push(["CP Rate (per kg)",gs[0].crate?"Rs "+F(gs[0].crate):"..."])}else sum.push(["Rate (per kg)",gs[0].rate?"Rs "+F(gs[0].rate):"..."])}else sum.push(["Average Rate (per kg)",rkg&&price?"Rs "+F(r2(price/rkg)):"..."]);
    sum.push(["Total Price","Rs "+F(Math.round(price))]);if(C)sum.push(["Received","Rs "+F(Math.round(recv))],["Remaining","Rs "+F(Math.round(price-recv))])}
  return billPdf({title:d.name,info:[["Bill",date?"Sale of "+dmy(date)+" (one day)":"Complete sale ("+dmy(gs[0].date)+" to "+dmy(gs[gs.length-1].date)+")"],["Bill Date",dmy(todayISO())]],
    table:h+"</tbody>",sum,file:"Sale Bill - "+d.name+" - "+(date?dmy(date).replace(/\//g,"-"):"Complete")},toast);
}
function allSaleDates(){return [...new Set(svehs.map(x=>x.date).concat(kvehs.map(x=>x.date)).filter(Boolean))].sort().reverse()}
function allBill(date,toast,opt){
  const M=allRate,dot=v=>v?F(v):"...",pick=T=>date?T.groups.filter(g=>g.date===date):T.groups;
  const V=sdealers.slice().sort((a,b)=>(a.seq||0)-(b.seq||0)).map(d=>({d,gs:pick(slTotals(d.id)),C:M&&slCash(d.id)})).filter(x=>x.gs.length);
  const K=kdDealerList().map(d=>({d,gs:pick(kdTotals(d.dk))})).filter(x=>x.gs.length);
  const GS=allGen?gsList().filter(x=>!date||x.date===date):[];
  if(!V.length&&!K.length&&!GS.length){toast("No sale"+(date?" on "+dmy(date):"")+" yet.",true);return}
  const tot=gs=>({kg:r2(gs.reduce((a,g)=>a+g.kg,0)),rkg:r2(gs.reduce((a,g)=>a+g.rkg,0)),price:r2(gs.reduce((a,g)=>a+g.price,0)),recv:r2(gs.reduce((a,g)=>a+(g.recv||0),0)),n:gs.reduce((a,g)=>a+g.v.length,0)});
  const anyC=V.some(x=>x.C);let sr=0;const G={kg:0,price:0,recv:0,n:0,rem:0};
  const rateTxt=(t,gs)=>date&&!gs[0].ckg?dot(gs[0].rate):(t.rkg&&t.price?F(r2(t.price/t.rkg)):"...");
  const row=(x,type)=>{const t=tot(x.gs);G.kg+=t.kg;G.price+=t.price;G.n+=t.n;if(x.C){G.recv+=t.recv;G.rem+=t.price-t.recv}
    return `<tr><td>${++sr}</td><td>${esc(x.d.name)}</td><td>${type}</td><td class="r">${F(t.n)}</td><td class="r">${F(t.kg)}</td>${M?`<td class="r">${rateTxt(t,x.gs)}</td><td class="r">${t.price?F(t.price):"..."}</td>`:""}${anyC?(x.C?`<td class="r">${F(t.recv)}</td><td class="r">${F(r2(t.price-t.recv))}</td>`:"<td></td><td></td>"):""}</tr>`};
  let h=`<thead><tr><th>Sr</th><th>Dealer</th><th>Sale</th><th class="r">Vehicles</th><th class="r">Weight (kg)</th>${M?`<th class="r">${date?"Rate":"Avg Rate"}</th><th class="r">Total Price</th>`:""}${anyC?'<th class="r">Received</th><th class="r">Remaining</th>':""}</tr></thead><tbody>`;
  h+=V.map(x=>row(x,"Vehicle")).join("")+K.map(x=>row(x,"Kanda")).join("");
  if(GS.length){const gp=r2(GS.reduce((a,x)=>a+(x.price||0),0));G.price+=gp;h+=`<tr><td>${++sr}</td><td>${esc(GS.map(x=>(x.mat||"General")+(x.qty?" · "+x.qty:"")).join(", "))}</td><td>General</td><td class="r"></td><td class="r"></td>${M?`<td></td><td class="r">${gp?F(gp):"..."}</td>`:""}${anyC?"<td></td><td></td>":""}</tr>`}
  h+=`<tr class="bt"><td colspan="3">Total · All Dealers</td><td class="r">${F(G.n)}</td><td class="r">${F(r2(G.kg))}</td>${M?`<td></td><td class="r">${F(r2(G.price))}</td>`:""}${anyC?`<td class="r">${F(r2(G.recv))}</td><td class="r">${F(r2(G.rem))}</td>`:""}</tr></tbody>`;
  const more=[];
  V.forEach(({d,gs,C})=>{let n=0,t=tot(gs);let b=`<thead><tr><th>Sr</th><th>Date</th><th>Vehicle No</th><th class="r">Empty (kg)</th><th class="r">Load (kg)</th><th class="r">Saafi (kg)</th>${M?'<th class="r">Rate</th><th class="r">Total Price</th>':""}${C?'<th class="r">Received</th><th class="r">Remaining</th>':""}</tr></thead><tbody>`;
    gs.forEach(g=>{if(slOne(g)){b+=slOneRow(d,g,g.v[0],++n,M,C);return}b+=g.v.map(x=>`<tr><td>${++n}</td><td>${dmy(x.date)}</td><td>${x.veh?esc(x.veh):"..."}${x.cpk==="c"?" (CP only)":slCpKg(x)>0?" (CP "+F(slCpKg(x))+")":""}</td><td class="r">${F(x.empty)}</td><td class="r">${F(x.load)}</td><td class="r">${F(slSaafi(x))}</td>${M?"<td></td><td></td>":""}${C?`<td class="r">${x.cash?F(x.cash):""}</td><td></td>`:""}</tr>`).join("");
      b+=slDayRows(d,g,C,1,M?undefined:false)});
    if(n>1)b+=`<tr class="bt"><td colspan="5">Total · ${esc(d.name)}</td><td class="r">${F(t.kg)}</td>${M?`<td class="r">${t.rkg&&t.price?F(r2(t.price/t.rkg)):""}</td><td class="r">${F(t.price)}</td>`:""}${C?`<td class="r">${F(t.recv)}</td><td class="r">${F(r2(t.price-t.recv))}</td>`:""}</tr>`;
    more.push({h:d.name+" · Vehicle Sale",table:b+"</tbody>"})});
  K.forEach(({d,gs})=>{let n=0,t=tot(gs);let b=`<thead><tr><th>Sr</th><th>Date</th><th>Vehicle No</th><th class="r">Total Weight (kg)</th>${M?'<th class="r">Rate</th><th class="r">Total Price</th>':""}</tr></thead><tbody>`;
    gs.forEach(g=>{if(g.v.length===1&&!g.ckg){b+=kdOneRow(g,g.v[0],++n,M);return}b+=g.v.map(x=>`<tr><td>${++n}</td><td>${dmy(x.date)}</td><td>${x.veh?esc(x.veh):"..."}${kdCpKg(x)>0?" (CP "+F(kdCpKg(x))+")":""}</td><td class="r">${F(kdTot(x))}</td>${M?"<td></td><td></td>":""}</tr>`).join("");
      b+=kdDayRows(d,g,1,M?undefined:false)});
    if(n>1)b+=`<tr class="bt"><td colspan="3">Total · ${esc(d.name)}</td><td class="r">${F(t.kg)}</td>${M?`<td class="r">${t.rkg&&t.price?F(r2(t.price/t.rkg)):""}</td><td class="r">${F(t.price)}</td>`:""}</tr>`;
    more.push({h:d.name+" · Kanda Sale",table:b+"</tbody>"})});
  if(GS.length){let n=0;more.push({h:"General Sale",table:`<thead><tr><th>Sr</th><th>Date</th><th>Material</th><th>Quantity</th>${M?'<th class="r">Rate</th><th class="r">Total Price</th>':""}</tr></thead><tbody>`+GS.map(x=>`<tr><td>${++n}</td><td>${dmy(x.date)}</td><td>${esc(x.mat||"...")}</td><td>${esc(x.qty||"...")}</td>${M?`<td class="r">${x.rate?F(x.rate):"..."}</td><td class="r">${x.price?F(x.price):"..."}</td>`:""}</tr>`).join("")+(GS.length>1&&M?`<tr class="bt"><td colspan="5">Total · General Sale</td><td class="r">${F(r2(GS.reduce((a,x)=>a+(x.price||0),0)))}</td></tr>`:"")+"</tbody>"})}
  const ds=[...V,...K].flatMap(x=>x.gs.map(g=>g.date)).concat(GS.map(x=>x.date)).sort();
  const sum=[["Dealers",F(V.length+K.length)+(GS.length?" + General Sale":"")],["Vehicles",F(G.n)],["Total Weight",F(r2(G.kg))+" kg"]];
  if(M){sum.push(["Total Price","Rs "+F(Math.round(G.price))]);if(anyC)sum.push(["Received (cash dealers)","Rs "+F(Math.round(G.recv))],["Remaining (cash dealers)","Rs "+F(Math.round(G.rem))])}
  if(opt)return billPdf({title:opt.title,info:opt.info.concat([["Bill Date",dmy(todayISO())]]),table:h,more,sum,file:opt.file},toast);
  return billPdf({title:"All Dealers · Sale Bill",info:[["Bill",date?"Sale of "+dmy(date)+" (one day)":"Complete sale ("+dmy(ds[0])+" to "+dmy(ds[ds.length-1])+")"],["Bill Date",dmy(todayISO())]],
    table:h,more,file:"Sale Bill - All Dealers - "+(date?dmy(date).replace(/\//g,"-"):"Complete")},toast);
}
function kdDealerList(){const m=new Map();kvehs.forEach(x=>{const k=x.dk||kdKey(x.dealer);if(k&&!m.has(k))m.set(k,x.dealer)});return [...m].map(([dk,name])=>({dk,name})).sort((a,b)=>a.name.localeCompare(b.name))}
function kdTotals(dk){
  const list=kvehs.filter(x=>(x.dk||kdKey(x.dealer))===dk).sort((a,b)=>(a.date||"").localeCompare(b.date||"")||(a.seq||0)-(b.seq||0)||(a.createdAt||"").localeCompare(b.createdAt||""));
  const by={};list.forEach(x=>(by[x.date]=by[x.date]||[]).push(x));
  const groups=Object.keys(by).sort().map(date=>{const v=by[date],kg=r2(v.reduce((a,x)=>a+kdTot(x),0)),ckg=r2(v.reduce((a,x)=>a+kdCpKg(x),0)),nkg=r2(kg-ckg),rate=kdRateOf(dk,date),crate=kdCpRateOf(dk,date),nprice=rate?Math.round(nkg*rate):0,cprice=crate?Math.round(ckg*crate):0;return {date,v,kg,ckg,nkg,rate,crate,nprice,cprice,price:nprice+cprice,ok:kg>0&&(nkg<=0||rate>0)&&(ckg<=0||crate>0),rkg:r2((rate?nkg:0)+(crate?ckg:0))}});
  return {groups,kg:r2(groups.reduce((a,g)=>a+g.kg,0)),rkg:r2(groups.reduce((a,g)=>a+g.rkg,0)),price:r2(groups.reduce((a,g)=>a+g.price,0)),n:list.length};
}
function kdKeepUndo(txt,docs){kdUndoDocs=docs;$("kdUndoTxt").textContent=txt;$("kdUndoBar").hidden=false}
function kdT(m,e){const b=$("kdToast");b.textContent=m;b.classList.toggle("err",!!e)}
function kdFlags(){return [...document.querySelectorAll("#kdW .kdcp")].map(b=>kdSt()==="c"||b.classList.contains("on"))}
function kdCpSet(v){const w=$("kdCpk"),b=w.querySelector("button");w.dataset.v=v;b.classList.toggle("on",!!v);b.textContent=v?"CP ✓":"CP";b.setAttribute("aria-pressed",!!v);document.querySelectorAll("#kdW .kdcp").forEach(x=>{x.hidden=!v;if(!v){x.classList.remove("on");x.closest("tr").classList.remove("kdcpr")}})}
function kdWRows(vals,fl){fl=fl||kdFlags();const on=!!$("kdCpk").dataset.v;
  $("kdW").innerHTML=vals.map((v,i)=>`<tr${on&&fl[i]?' class="kdcpr"':""}><td class="num">Weight ${i+1}</td><td><div style="display:flex;gap:6px"><input class="txt kdw" inputmode="decimal" placeholder="Write weight ${i+1}" value="${v==null?"":esc(String(v))}"><button type="button" class="ghost kdcp${on&&fl[i]?" on":""}"${on?"":" hidden"}>CP</button><button type="button" class="ghost kdneg" title="Make minus" style="min-width:44px;padding:0 8px">−</button></div></td></tr>`).join("");
  kdSum();
}
function kdVals(){return [...document.querySelectorAll("#kdW .kdw")].map(i=>i.value)}
function kdSum(){
  const ws=kdVals().map(wNum).filter(v=>v!=null), tot=r2(ws.reduce((a,v)=>a+v,0)), neg=ws.filter(v=>v<0).length;
  document.querySelectorAll("#kdW .kdw").forEach(i=>{const v=wNum(i.value);i.style.color=v!=null&&v<0?"#b42318":"";i.style.fontWeight=v!=null&&v<0?"700":""});
  const r=mNum($("kdRate").value);
  const fl=kdFlags(),cp=kdSt()?r2(kdVals().reduce((a,v,i)=>{const n=wNum(v);return a+(n!=null&&fl[i]?n:0)},0)):0;
  $("kdSum").textContent=ws.length?"Total: "+F(tot)+" kg · "+F(ws.length)+" weight"+(ws.length>1?"s":"")+(neg?" ("+neg+" minus)":"")+(kdSt()?" · Normal "+F(r2(tot-cp))+" kg · CP "+F(cp)+" kg"+(cp>0&&mNum($("kdCpa").value)?" · CP Birds "+F(Math.round(cp*1000/mNum($("kdCpa").value))):""):r?" · Rs "+F(Math.round(tot*r)):""):"Write the first weight.";
}
function kdAutoRate(force){const dk=kdKey($("kdDl").value),r=kdRateOf(dk,$("kdDate").value);if(force||!$("kdRate").value||$("kdRate").dataset.auto==="1"){$("kdRate").value=r||"";$("kdRate").dataset.auto="1"}
  /* v1.26.65: CP rate box when the vehicle has CP; CP-only (all weights CP) hides the normal rate */
  const c=kdCpRateOf(dk,$("kdDate").value);if(force||!$("kdCpr").value||$("kdCpr").dataset.auto==="1"){$("kdCpr").value=c||"";$("kdCpr").dataset.auto="1"}kdCprShow()}
function kdCprShow(){const st=kdSt();$("kdCprL").hidden=!st;$("kdRateL").hidden=st==="c"}
function kdFill(x,keep){
  if(!keep){$("kdDate").value=x?x.date:todayISO();$("kdDl").value=x?x.dealer||"":""}
  $("kdV").value=x&&x.veh||"";$("kdD").value=x&&x.drv||"";$("kdM").value=x&&x.mob||"";
  {const st=x&&x.cpk?x.cpk:x&&x.wc&&x.wc.some(Boolean)?"nc":"";stSet($("kdSt"),st);$("kdCpaL").hidden=!st;$("kdCpa").value=x&&x.cpa?x.cpa:"";kdCpSet(st==="nc"?"on":"")}kdWRows(x&&x.w&&x.w.length?x.w:[""],x&&x.wc?x.wc.map(Boolean):[]);kdAutoRate(true);
  $("kdTitle").textContent=x?"Kanda Sale · Edit Vehicle":"Kanda Sale · New Vehicle";
  $("kdEditRow").hidden=!x;$("kdCancel").hidden=false;$("kdDelBox").hidden=true;$("kdAfter").hidden=!x;$("kdVToast").textContent="";
}
function kdSection(d){
  const el=document.createElement("section");el.className="card kdsec";el.dataset.dk=d.dk;
  el.innerHTML=`<button type="button" class="mbhead" aria-expanded="false"><h2 class="en"><span class="chev" aria-hidden="true">▶</span><span class="mbdname"></span></h2><span class="daybadge num mbdtot"></span></button><div class="mbbody" hidden>
    <div class="tablewrap"><table class="fdt sltab"></table></div>

    <div class="row"><button class="ghost" type="button" data-act="pdf">⬇ Download Dealer Bill</button></div>
    <div data-box="pdf" hidden style="display:none;flex-direction:column;gap:8px;border:1px dashed var(--line);border-radius:10px;padding:10px">
      <div class="row"><button class="ghost" type="button" data-act="pdfrate" aria-pressed="false">Rate in Bill: Off</button></div>
      <label>Day for one-day bill<select data-f="pdfday"></select></label>
      <div class="row"><button class="save" type="button" data-act="pdfday">This Day only</button><button class="save" type="button" data-act="pdfall">Complete (all dates)</button></div><div class="toast pdftoast" role="status"></div></div>
    <div class="row" style="justify-content:flex-end"><button class="danger" type="button" data-act="ddel">Delete Dealer</button></div>
    <div data-box="ddel" hidden style="display:none;flex-direction:column;gap:8px"><div class="legend" style="color:#b42318">This deletes this dealer's ALL Kanda vehicles and rates. It cannot be undone.</div><div class="row"><button class="danger" type="button" data-act="ddelyes">Yes, delete dealer</button><button class="ghost" type="button" data-act="ddelno">No</button></div><div class="toast ddtoast" role="status"></div></div></div>`;
  const q=s=>el.querySelector(s);
  el.addEventListener("click",async ev=>{
    if(ev.target.closest(".mbhead")){kdOpen=kdOpen===d.dk?null:d.dk;kdApplyOpen();return}
    const tr=ev.target.closest("tr[data-kv]");
    if(tr){const x=kvehs.find(y=>y.id===tr.dataset.kv);if(!x)return;kdEdit=x.id;kdLast=x.id;kdFill(x);kdT("Editing: change weights and press Calculate Weight, or Delete.");$("kdForm").scrollIntoView({behavior:"smooth"});return}
    const b=ev.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
    if(a==="ddel"||a==="ddelno"){const x=q('[data-box="ddel"]'),o=a==="ddel";x.hidden=!o;x.style.display=o?"flex":"none";return}
    if(a==="ddelyes"&&db){b.disabled=true;const keep=[...kvehs.filter(y=>(y.dk||kdKey(y.dealer))===d.dk).map(x=>["kandav/"+x.id,x]),...krates.filter(y=>y.dk===d.dk).map(x=>["kandarate/"+x.id,x])].map(([p,x])=>{const {id:_,...dd}=x;return [p,dd]});try{for(const x of kvehs.filter(y=>(y.dk||kdKey(y.dealer))===d.dk))await db.doc("kandav/"+x.id).delete();for(const x of krates.filter(y=>y.dk===d.dk))await db.doc("kandarate/"+x.id).delete();
      const cur=kvehs.find(y=>y.id===(kdEdit||kdLast));if(cur&&(cur.dk||kdKey(cur.dealer))===d.dk){kdEdit=null;kdLast=null;kdFill(null);kdT("Dealer deleted.")}}catch(e){q(".ddtoast").textContent="Could not delete. Please try again.";b.disabled=false;return}kdKeepUndo("Deleted dealer "+d.name+" with all its Kanda vehicles.",keep);renderKanda();return}
    if(a==="pdf"){const x=q('[data-box="pdf"]');const o=x.style.display==="none";x.style.display=o?"flex":"none";x.hidden=!o;return}
    if(a==="pdfrate"){const on=el.dataset.prate!=="1";el.dataset.prate=on?"1":"";b.textContent="Rate in Bill: "+(on?"On":"Off");b.className=on?"save":"ghost";b.setAttribute("aria-pressed",on);return}
    if(a==="pdfday"||a==="pdfall"){const pt=(m,e)=>{const x=q(".pdftoast");x.textContent=m;x.classList.toggle("err",!!e)};
      if(a==="pdfday"&&!q('[data-f="pdfday"]').value){pt("No sale date yet.",true);return}
      b.disabled=true;await kdDealerBill(d,a==="pdfday"?q('[data-f="pdfday"]').value:null,pt,el.dataset.prate==="1");b.disabled=false}
  });
  return el;
}
function sqFilter(){const qq=($("sxQ").value||"").trim(),q=spNorm(qq),a=sqDateOn?$("sxD1").value:"",b=sqDateOn?$("sxD2").value:"";if(!q&&!a&&!b)return null;
  const inD=x=>x.date&&(!a||x.date>=a)&&(!b||x.date<=b),dn=id=>((sdealers.find(d=>d.id===id)||{}).name||""),has=(...v)=>!q||v.some(t=>spNorm(t).includes(q));
  const sv=svehs.filter(x=>inD(x)&&has(dn(x.dealer),x.veh,x.drv,x.mob)),kv=kvehs.filter(x=>inD(x)&&has(x.dealer,x.veh,x.drv,x.mob)),gs=gsales.filter(x=>inD(x)&&has(x.mat,x.qty,x.name,x.buyer));
  const dl=(a||b)?(a?dmy(a):"start")+" to "+(b?dmy(b):"today"):"";return {sv,kv,gs,q:qq,dl,lab:[qq?'"'+qq+'"':"",dl].filter(Boolean).join(" · "),file:[qq,dl.replace(/\//g,"-")].filter(Boolean).join(" ")}}
function sqWith(f,fn){const s0=svehs,k0=kvehs,g0=gsales;svehs=f.sv;kvehs=f.kv;gsales=f.gs;try{return fn()}finally{svehs=s0;kvehs=k0;gsales=g0}}
function renderSq(){const f=sqFilter(),on=!!f;$("sxRes").style.display=on?"flex":"none";
  if(on){["slPartV","slPartK","slPartG"].forEach(i=>$(i).style.display="none");}
  else{$("slPartV").style.display=slPart==="v"?"contents":"none";$("slPartK").style.display=slPart==="k"?"contents":"none";$("slPartG").style.display=slPart==="g"?"contents":"none";return}
  const R=' class="num amt"',rows=[],T={n:0,kg:0,ckg:0,price:0};
  sqWith(f,()=>{sdealers.slice().sort((a,b)=>(a.seq||0)-(b.seq||0)).forEach(d=>{const t=slTotals(d.id);if(t.n)rows.push({k:"v|"+d.id,name:d.name,type:"Vehicle",n:t.n,kg:t.kg,ckg:t.ckg,price:t.price})});
    kdDealerList().forEach(d=>{const t=kdTotals(d.dk);if(t.n)rows.push({k:"k|"+d.dk,name:d.name,type:"Kanda",n:t.n,kg:t.kg,ckg:r2(t.groups.reduce((a,g)=>a+g.ckg,0)),price:t.price})})});
  if(f.gs.length)rows.push({k:"g|",name:f.gs.map(x=>x.mat||"General").join(", "),type:"General",n:0,kg:0,ckg:0,price:r2(f.gs.reduce((a,x)=>a+(x.price||0),0))});
  rows.forEach(r=>{T.n+=r.n;T.kg+=r.kg;T.ckg+=r.ckg;T.price+=r.price});const anyC=rows.some(r=>r.ckg);
  $("sxH").textContent="Sale · "+f.lab;
  $("sxSum").innerHTML=`<thead><tr><th>Dealer</th><th>Sale</th><th${R}>Vehicles</th><th${R}>Weight (kg)</th>${anyC?`<th${R}>CP (kg)</th>`:""}<th${R}>Total Price</th></tr></thead><tbody>`+(rows.length?rows.map(r=>`<tr data-sq="${esc(r.k)}"><td>${esc(r.name)}</td><td>${r.type}</td><td${R}>${r.n?F(r.n):""}</td><td${R}>${r.kg?F(r.kg):""}</td>${anyC?`<td${R}>${r.ckg?F(r.ckg):""}</td>`:""}<td${R}>${r.price?F(Math.round(r.price)):"..."}</td></tr>`).join("")+`<tr class="tot"><td colspan="2">Total</td><td${R}>${F(T.n)}</td><td${R}>${F(r2(T.kg))}</td>${anyC?`<td${R}>${F(r2(T.ckg))}</td>`:""}<td${R}>${F(Math.round(T.price))}</td></tr>`:`<tr><td colspan="${anyC?6:5}" class="empty">Nothing found.</td></tr>`)+"</tbody>";
  const V=f.sv.map(x=>({k:"v|"+x.dealer,date:x.date,dl:(sdealers.find(d=>d.id===x.dealer)||{}).name||"...",t:"Vehicle",veh:x.veh,drv:x.drv,mob:x.mob,kg:slSaafi(x),ckg:slCpKg(x)})).concat(f.kv.map(x=>({k:"k|"+(x.dk||kdKey(x.dealer)),date:x.date,dl:x.dealer,t:"Kanda",veh:x.veh,drv:x.drv,mob:x.mob,kg:kdTot(x),ckg:kdCpKg(x)}))).sort((a,b)=>a.date.localeCompare(b.date));
  $("sxVH").hidden=$("sxV").parentElement.hidden=!V.length;
  $("sxV").innerHTML=`<thead><tr><th>Date</th><th>Dealer</th><th>Vehicle No</th><th>Driver</th><th${R}>Weight (kg)</th></tr></thead><tbody>`+V.map(x=>`<tr data-sq="${esc(x.k)}"><td class="num">${dmy(x.date)}</td><td>${esc(x.dl)}${x.t==="Kanda"?" <small>(Kanda)</small>":""}</td><td>${x.veh?esc(x.veh):"..."}${x.ckg>0?` <span class="cptag">CP ${F(x.ckg)}</span>`:""}</td><td>${x.drv?esc(x.drv):"..."}${x.mob?`<br><small class="num">${esc(x.mob)}</small>`:""}</td><td${R}>${F(x.kg)}</td></tr>`).join("")+"</tbody>";
  $("sxPdf").hidden=!rows.length}
function sqPdf(tt){const t=typeof tt==="function"?tt:(m,e)=>toast("sxToast",m,e),f=sqFilter();if(!f){t("Write a name or pick dates first.",true);return}if(!f.sv.length&&!f.kv.length&&!f.gs.length){t("Nothing found.",true);return}
  const info=[];if(f.q)info.push(["Search",f.q+" (dealer, vehicle, driver)"]);if(f.dl)info.push(["Dates",f.dl]);
  const r0=allRate,g0=allGen;allRate=true;allGen=true;try{return sqWith(f,()=>allBill(null,t,{title:"Sale · "+(f.q||f.dl),info,file:"Sale - "+f.file}))}finally{allRate=r0;allGen=g0}}
function sqOpen(e){const r=e.target.closest("tr[data-sq]");if(!r)return;const [p,id]=r.dataset.sq.split("|");$("sxQ").value="";if(sqDateOn)$("sxCal").click();
  slPart=p;if(p==="v")slOpen=id;if(p==="k")kdOpen=id;renderSale();setTimeout(()=>{const el=p==="v"?document.querySelector(`.slsec[data-sd="${CSS.escape(id)}"]`):p==="k"?document.querySelector(`.kdsec[data-dk="${CSS.escape(id)}"]`):$("slPartG");if(el&&el.scrollIntoView)el.scrollIntoView({block:"start"})},60)}
function kdApplyOpen(){document.querySelectorAll(".kdsec").forEach(el=>{const o=el.dataset.dk===kdOpen;el.classList.toggle("open",o);el.querySelector(".mbbody").hidden=!o;el.querySelector(".mbhead").setAttribute("aria-expanded",o)})}
function renderKanda(){
  hsDraw();$("slTabV").setAttribute("aria-selected",slPart==="v");$("slTabK").setAttribute("aria-selected",slPart==="k");$("slTabG").setAttribute("aria-selected",slPart==="g");
  $("slPartV").style.display=slPart==="v"?"contents":"none";$("slPartK").style.display=slPart==="k"?"contents":"none";$("slPartG").style.display=slPart==="g"?"contents":"none";
  renderGen();try{renderSq()}catch(e){}
  const ds=kdDealerList(), wrap=$("kdDealers");
  wrap.querySelectorAll(".kdsec").forEach(el=>{if(!ds.some(d=>d.dk===el.dataset.dk))el.remove()});
  ds.forEach(d=>{let el=wrap.querySelector(`.kdsec[data-dk="${CSS.escape(d.dk)}"]`);if(!el)el=kdSection(d);wrap.appendChild(el);
    const T=kdTotals(d.dk);el.querySelector(".mbdname").textContent=d.name;el.querySelector(".mbdtot").textContent=rs(T.price);
    let h=`<thead><tr><th>Date</th><th>Vehicle No</th><th class="drvc">Driver</th><th class="amt">Weight (kg)</th><th class="amt">Rate</th><th class="amt">Total Price</th></tr></thead><tbody>`;
    T.groups.forEach(g=>{
      h+=g.v.map(x=>`<tr data-kv="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="w"><div>${x.veh?esc(x.veh):"..."}${kdCpKg(x)>0?' <span class="cptag">CP '+F(kdCpKg(x))+'</span>':""}</div></td><td class="w drvc"><div>${x.drv?esc(x.drv):"..."}${x.mob?`<br><small class="num">${esc(x.mob)}</small>`:""}</div></td><td class="num amt">${F(kdTot(x))}</td><td></td><td></td></tr>`).join("");
      h+=kdDayRows(d,g);
    });
    h+=`<tr class="tot"><td colspan="3" class="dcs">Total · ${esc(d.name)}</td><td class="num amt">${F(T.kg)}</td><td class="num amt"></td><td class="num amt">${F(T.price)}</td></tr>`;
    el.querySelector(".sltab").innerHTML=h+"</tbody>";
    const ps=el.querySelector('[data-f="pdfday"]'),pv=ps.value,pds=T.groups.map(g=>g.date).reverse(),po=pds.map(x=>`<option value="${x}">${dmy(x)}</option>`).join("");
    if(ps.dataset.o!==po){ps.innerHTML=po;ps.dataset.o=po;if(pds.includes(pv))ps.value=pv}
  });
  const A=kdAllTot();$("kdAll").textContent=rs(A.price);$("kdKg").textContent=F(A.kg);$("kdCount").textContent=F(A.n);
  {const L=kvehs.map(x=>x.date).filter(Boolean).sort().pop();let n=0,kg=0,p=0,ok=true;if(L)kdDealerList().forEach(d=>{const g=kdTotals(d.dk).groups.find(x=>x.date===L);if(g){n+=g.v.length;kg+=g.kg;p+=g.price;if(!g.ok)ok=false}});
   $("kdLive").hidden=!L;$("kdCountD").innerHTML=L?"<em>"+L.slice(8,10)+"/"+L.slice(5,7)+"</em><b>"+F(Math.round(kg))+" Kg</b><b>"+n+" Vehicles</b>":""}
  $("kdEmpty").hidden=ds.length>0;kdApplyOpen();
  $("kdCalc").disabled=!canWrite;document.querySelectorAll('.kdsec [data-act="ddel"]').forEach(b=>b.hidden=!canWrite);$("kdDel").hidden=!canWrite;
  sugData.kdDl=[...new Set([...kvehs.map(x=>x.dealer),...sdealers.map(x=>x.name)].filter(Boolean))].sort();
  sugData.slVeh=[...new Set([...sugData.slVeh,...kvehs.map(x=>x.veh)].filter(Boolean))].sort();
  sugData.slDrv=[...new Set([...sugData.slDrv,...kvehs.map(x=>x.drv)].filter(Boolean))].sort();
  sugData.slMob=[...new Set([...sugData.slMob,...kvehs.map(x=>x.mob)].filter(Boolean))].sort();
}
function kdDayRows(d,g,bill,M){
  const pl=n=>F(n)+" vehicle"+(n>1?"s":""),cv=g.v.filter(x=>kdCpKg(x)>0).length,nv=g.v.filter(x=>kdTot(x)-kdCpKg(x)>0).length,cs=bill?"":' class="dcs"',nm=bill?"r":"num amt",dot=v=>v?F(v):"...";
  const rt=(t,v)=>bill?`<td class="r">${dot(v)}</td>`:`<td class="num amt hprt" data-rt="${t}|${esc(d.dk)}|${g.date}">${dot(v)}</td>`;
  const money=(t,r,p)=>M===false?"":rt(t,r)+`<td class="${nm}">${r?F(p):"..."}</td>`;
  if(!g.ckg)return `<tr class="${bill?"bd":"sld"}"><td colspan="3"${cs}>${dmy(g.date)} · Total (${pl(g.v.length)})</td><td class="${nm}">${F(g.kg)}</td>${money("k",g.rate,g.price)}</tr>`;
  let h="";
  if(g.nkg>0)h+=`<tr class="${bill?"bd":"sld"}"><td colspan="3"${cs}>${dmy(g.date)} · Normal (${pl(nv)})</td><td class="${nm}">${F(g.nkg)}</td>${money("k",g.rate,g.nprice)}</tr>`;
  h+=`<tr class="${bill?"bd bcp":"sld slcp"}"><td colspan="3"${cs}>${dmy(g.date)} · CP (${pl(cv)})</td><td class="${nm}">${F(g.ckg)}</td>${money("kc",g.crate,g.cprice)}</tr>`;
  h+=`<tr class="${bill?"bd":"sld sltot"}"><td colspan="3"${cs}>${dmy(g.date)} · Total (${pl(g.v.length)})</td><td class="${nm}">${F(g.kg)}</td>${M===false?"":`<td class="${nm}"></td><td class="${nm}">${g.ok?F(g.price):"..."}</td>`}</tr>`;
  return h}
function kdDealerBill(d,date,toast,withRate){
  const T=kdTotals(d.dk), M=!!withRate, gs=date?T.groups.filter(g=>g.date===date):T.groups;
  if(!gs.length){toast("No Kanda sale to this dealer"+(date?" on "+dmy(date):"")+" yet.",true);return}
  const dot=v=>v?F(v):"...";let n=0;
  let h=`<thead><tr><th>Sr</th><th>Date</th><th>Vehicle No</th><th class="r">Total Weight (kg)</th>${M?'<th class="r">Rate</th><th class="r">Total Price</th>':""}</tr></thead><tbody>`;
  gs.forEach(g=>{h+=g.v.map(x=>`<tr><td>${++n}</td><td>${dmy(x.date)}</td><td>${x.veh?esc(x.veh):"..."}${kdCpKg(x)>0?" (CP "+F(kdCpKg(x))+")":""}</td><td class="r">${F(kdTot(x))}</td>${M?"<td></td><td></td>":""}</tr>`).join("");
    h+=kdDayRows(d,g,1,M?undefined:false)});
  const kg=r2(gs.reduce((a,g)=>a+g.kg,0)),rkg=r2(gs.reduce((a,g)=>a+g.rkg,0)),ckg=r2(gs.reduce((a,g)=>a+g.ckg,0)),price=r2(gs.reduce((a,g)=>a+g.price,0)),nv=gs.reduce((a,g)=>a+g.v.length,0);
  if(!date)h+=`<tr class="bt"><td colspan="3">Grand Total · ${esc(d.name)}</td><td class="r">${F(kg)}</td>${M?`<td class="r">${rkg&&price?F(r2(price/rkg)):""}</td><td class="r">${F(price)}</td>`:""}</tr>`;
  const sum=[["Vehicles",F(nv)],["Total Weight",F(kg)+" kg"]];if(ckg)sum.push(["Normal Weight",F(r2(kg-ckg))+" kg"],["CP Weight",F(ckg)+" kg"]);
  if(M){if(date){if(gs[0].ckg){if(gs[0].nkg>0)sum.push(["Normal Rate (per kg)",gs[0].rate?"Rs "+F(gs[0].rate):"..."]);sum.push(["CP Rate (per kg)",gs[0].crate?"Rs "+F(gs[0].crate):"..."])}else sum.push(["Rate (per kg)",gs[0].rate?"Rs "+F(gs[0].rate):"..."])}else sum.push(["Average Rate (per kg)",rkg&&price?"Rs "+F(r2(price/rkg)):"..."]);sum.push(["Total Price","Rs "+F(Math.round(price))])}
  return billPdf({title:d.name,info:[["Bill",date?"Kanda sale of "+dmy(date)+" (one day)":"Complete Kanda sale ("+dmy(gs[0].date)+" to "+dmy(gs[gs.length-1].date)+")"],["Bill Date",dmy(todayISO())]],
    table:h+"</tbody>",sum,file:"Kanda Bill - "+d.name+" - "+(date?dmy(date).replace(/\//g,"-"):"Complete")},toast);
}
function kdVehBill(x,toast,withRate){
  const tot=kdTot(x), rate=kdRateOf(x.dk||kdKey(x.dealer),x.date), M=!!withRate;
  let h=`<thead><tr><th>Weight No</th><th class="r">Weight (kg)</th></tr></thead><tbody>`+(x.w||[]).map((v,i)=>`<tr><td>Weight ${i+1}</td><td class="r"${v<0?' style="color:#b42318"':""}>${wTxt(v)}</td></tr>`).join("")+
    `<tr class="bt"><td>Total Weight · ${F((x.w||[]).length)} weight${(x.w||[]).length>1?"s":""}</td><td class="r">${F(tot)}</td></tr></tbody>`;
  const info=[["Bill","Vehicle bill · "+dmy(x.date)],["Vehicle No",x.veh||"..."]];
  if(x.drv||x.mob)info.push(["Driver",[x.drv,x.mob].filter(Boolean).join(" · ")]);info.push(["Bill Date",dmy(todayISO())]);
  const sum=[["Weights",F((x.w||[]).length)],["Total Weight",F(tot)+" kg"]];
  if(M){sum.push(["Rate (per kg)",rate?"Rs "+F(rate):"..."],["Total Price",rate?"Rs "+F(Math.round(tot*rate)):"..."])}
  return billPdf({title:x.dealer,info,table:h,sum,file:"Kanda Vehicle Bill - "+x.dealer+" - "+(x.veh||"vehicle")+" - "+dmy(x.date).replace(/\//g,"-")},toast);
}
// ---------- General Sale: other things sold from the farm (manure, empty bags, ...) ----------
function gsFill(x){$("gsDate").value=x?x.date:todayISO();$("gsMat").value=x&&x.mat||"";$("gsQty").value=x&&x.qty||"";$("gsRate").value=x&&x.rate?x.rate:"";$("gsPrice").value=x&&x.price?x.price:"";$("gsDelBox").hidden=true}
function gsAuto(){const m=$("gsQty").value.replace(/,/g,"").match(/\d+(\.\d+)?/),r=mNum($("gsRate").value);if(m&&r)$("gsPrice").value=String(r2(parseFloat(m[0])*r))}
function renderGen(){
  const list=gsList(), tot=gsTotal(), mk=todayISO().slice(0,7), dot=v=>v?esc(v):"...";
  $("gsAll").textContent=rs(tot);$("gsMonth").textContent=rs(r2(list.filter(x=>(x.date||"").slice(0,7)===mk).reduce((a,x)=>a+(x.price||0),0)));$("gsCount").textContent=F(list.length);
  let h=`<thead><tr><th>Date</th><th>Material</th><th>Quantity</th><th class="amt">Rate</th><th class="amt">Total Price</th></tr></thead><tbody>`;
  h+=list.map(x=>`<tr data-gs="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="w"><div>${dot(x.mat)}</div></td><td class="w"><div>${dot(x.qty)}</div></td><td class="num amt">${x.rate?F(x.rate):"..."}</td><td class="num amt">${x.price?F(x.price):"..."}</td></tr>`).join("");
  h+=list.length?`<tr class="tot"><td colspan="4">Total (Rs)</td><td class="num amt">${F(tot)}</td></tr>`:`<tr><td colspan="5" class="empty">No general sale yet.</td></tr>`;
  $("gsTable").innerHTML=h+"</tbody>";
  sugData.gsMat=[...new Set(list.map(x=>x.mat).filter(Boolean))].sort();
  $("gsTitle").textContent=gsEdit?"Edit General Sale":"General Sale";$("gsCancel").hidden=$("gsDel").hidden=!gsEdit;$("gsSave").disabled=!canWrite;
}
function gsPdf(toast){
  const list=gsList();if(!list.length){toast("No general sale yet.",true);return}
  const tot=gsTotal(), dot=v=>v?esc(v):"...";
  let h=`<thead><tr><th>Sr</th><th>Date</th><th>Material</th><th>Quantity</th><th class="r">Rate</th><th class="r">Total Price</th></tr></thead><tbody>`;
  h+=list.map((x,i)=>`<tr><td>${i+1}</td><td>${dmy(x.date)}</td><td>${dot(x.mat)}</td><td>${dot(x.qty)}</td><td class="r">${x.rate?F(x.rate):"..."}</td><td class="r">${x.price?F(x.price):"..."}</td></tr>`).join("");
  h+=`<tr class="bt"><td colspan="5">Total (Rs)</td><td class="r">${F(tot)}</td></tr>`;
  return billPdf({title:"General Sale",info:[["Dates",dmy(list[0].date)+" to "+dmy(list[list.length-1].date)],["Report Date",dmy(todayISO())]],
    table:h+"</tbody>",sum:[["Entries",F(list.length)],["Total","Rs "+F(Math.round(tot))]],file:"General Sale - "+dmy(todayISO()).replace(/\//g,"-")},toast);
}
// ---------- Bird Sale PDF, Final FCR, Daily Report PDF ----------
function birdSaleRows(){const hist=compute(days);let run=0;return hist.filter(r=>r.sold>0).map(r=>{run+=r.sold;const iso=dayISO(r.day);return {iso,day:r.day,kg:saleKgOn(iso),avgW:r.avgW>0?r.avgW:null,sold:r.sold,run}})}
function birdSalePdf(toast){
  const R=birdSaleRows();if(!R.length){toast("No bird sale in the daily report yet.",true);return}
  const kg=r2(R.reduce((a,x)=>a+x.kg,0)), n=R.reduce((a,x)=>a+x.sold,0);
  let h=`<thead><tr><th>Sr</th><th>Date</th><th>Day</th><th class="r">Weight Sold (kg)</th><th class="r">Average Weight (kg)</th><th class="r">Birds Sold</th><th class="r">Total Sold</th></tr></thead><tbody>`;
  h+=R.map((x,i)=>`<tr><td>${i+1}</td><td>${dmy(x.iso)}</td><td>${x.day}</td><td class="r">${F(x.kg)}</td><td class="r">${x.avgW?x.avgW.toFixed(3):"typed"}</td><td class="r">${F(x.sold)}</td><td class="r">${F(x.run)}</td></tr>`).join("");
  h+=`<tr class="bt"><td colspan="3">Total</td><td class="r">${F(kg)}</td><td class="r">${n?(kg/n).toFixed(3):""}</td><td class="r">${F(n)}</td><td></td></tr>`;
  return billPdf({title:"Bird Sale",info:[["Flock Start",dmy(flock.start)],["Report Date",dmy(todayISO())]],table:h+"</tbody>",
    sum:[["Sale Days",F(R.length)],["Weight Sold","kg "+F(kg)],["Birds Sold",F(n)],["Birds Sold = Weight Sold ÷ Average Weight",""]],file:"Bird Sale - "+dmy(todayISO()).replace(/\//g,"-")},toast);
}
function slTotals(dl){
  const list=svehs.filter(x=>x.dealer===dl), dates=[...new Set(list.map(x=>x.date))].sort();
  const groups=dates.map(date=>{const v=list.filter(x=>x.date===date).sort((a,b)=>(a.seq||0)-(b.seq||0)),kg=r2(v.reduce((a,x)=>a+slSaafi(x),0)),ckg=r2(v.reduce((a,x)=>a+slCpKg(x),0)),nkg=r2(kg-ckg),rate=slRate(dl,date),crate=slCpRate(dl,date),recv=slRecv(dl,date),nprice=Math.round(nkg*rate),cprice=Math.round(ckg*crate),price=nprice+cprice,ok=kg>0&&(nkg<=0||rate>0)&&(ckg<=0||crate>0),rkg=r2((rate?nkg:0)+(crate?ckg:0));return {date,v,kg,ckg,nkg,rate,crate,nprice,cprice,price,ok,rkg,recv,rem:r2(price-recv)}});
  const price=r2(groups.reduce((a,g)=>a+g.price,0)),recv=r2(groups.reduce((a,g)=>a+g.recv,0));
  return {groups,kg:r2(groups.reduce((a,g)=>a+g.kg,0)),rkg:r2(groups.reduce((a,g)=>a+g.rkg,0)),ckg:r2(groups.reduce((a,g)=>a+g.ckg,0)),price,recv,rem:r2(price-recv),n:list.length};
}
/* one date of a dealer: Total line, or Normal + CP + Total lines when the date has CP */
function slDayRows(d,g,C,bill,M){
  const pl=n=>F(n)+" vehicle"+(n>1?"s":""),nv=g.v.filter(x=>slSaafi(x)-slCpKg(x)>0).length,cv=g.v.filter(x=>slCpKg(x)>0).length,cs=bill?"":' class="dcs"',nm=bill?"r":"num amt",dot=v=>v?F(v):"...";
  const rt=(t,v)=>bill?`<td class="r">${dot(v)}</td>`:`<td class="num amt hprt" data-rt="${t}|${esc(d.id)}|${g.date}">${dot(v)}</td>`;
  const cash=C?(bill?`<td class="r">${dot(g.recv)}</td><td class="r">${g.ok?F(g.rem):"..."}</td>`:`<td class="num amt hprt" data-rt="r|${esc(d.id)}|${g.date}">${g.recv?F(g.recv):"..."}</td><td class="num amt${g.rem<0?" neg":""}">${g.ok?F(g.rem):"..."}</td>`):"",ex=C?"<td></td><td></td>":"",tr=c=>bill?`<tr class="${c}">`:`<tr class="${c}">`;
  const money=(r,p)=>M===false?"":rt(r[0],r[1])+`<td class="${nm}">${r[1]?F(p):"..."}</td>`;
  if(!g.ckg)return `${tr(bill?"bd":"sld")}<td colspan="5"${cs}>${dmy(g.date)} · Total (${pl(g.v.length)})</td><td class="${nm}">${F(g.kg)}</td>${money(["v",g.rate],g.price)}${cash}</tr>`;
  let h="";
  if(g.nkg>0)h+=`${tr(bill?"bd":"sld")}<td colspan="5"${cs}>${dmy(g.date)} · Normal (${pl(nv)})</td><td class="${nm}">${F(g.nkg)}</td>${money(["v",g.rate],g.nprice)}${M===false?"":ex}</tr>`;
  h+=`${tr(bill?"bd bcp":"sld slcp")}<td colspan="5"${cs}>${dmy(g.date)} · CP (${pl(cv)})</td><td class="${nm}">${F(g.ckg)}</td>${money(["c",g.crate],g.cprice)}${M===false?"":ex}</tr>`;
  h+=`${tr(bill?"bd":"sld sltot")}<td colspan="5"${cs}>${dmy(g.date)} · Total (${pl(g.v.length)})</td><td class="${nm}">${F(g.kg)}</td>${M===false?"":`<td${bill?' class="r"':' class="num amt"'}></td><td class="${nm}">${g.ok?F(g.price):"..."}</td>`}${cash}</tr>`;
  return h;
}
function slApplyOpen(){document.querySelectorAll(".slsec").forEach(el=>{const o=el.dataset.sd===slOpen;el.classList.toggle("open",o);el.querySelector(".mbbody").hidden=!o;el.querySelector(".mbhead").setAttribute("aria-expanded",o)})}
function saleSection(d){
  const k=d.id, el=document.createElement("section");el.className="card slsec";el.dataset.sd=k;
  el.innerHTML=`<button type="button" class="mbhead" aria-expanded="false"><h2 class="en"><span class="chev" aria-hidden="true">▶</span><span class="mbdname"></span></h2><span class="daybadge num mbdtot"></span></button><div class="mbbody" hidden>
    <div class="slpair"><label>Date<input class="txt" type="date" data-f="date"></label>
    <label class="vstl">Vehicle No${sugIn("slV_"+k,"Vehicle number",40,"slVeh")}<button type="button" class="stchip" data-st="" data-f="cpk">Normal ▾</button></label></div>
    <div class="slpair"><label>Driver Name${sugIn("slD_"+k,"Name of the driver",40,"slDrv")}</label>
    <label>Driver Mobile No${sugIn("slM_"+k,"e.g. 0300-1234567",20,"slMob")}</label></div>
    <div class="grid"><label>Empty Weight (kg)<input class="txt" inputmode="decimal" data-f="empty" placeholder="Before loading"></label>
    <label data-cpw hidden class="cpwl">Weight after CP load (kg)<input class="txt" inputmode="decimal" data-f="cpw" placeholder="After CP birds loaded"></label>
    <label>Load Weight (kg)<input class="txt" inputmode="decimal" data-f="load" placeholder="After loading"></label>
    <label data-cpa hidden class="cpwl">CP Average (g)<input class="txt" inputmode="numeric" data-f="cpa" placeholder="e.g. 1200"></label></div>
    <div class="slcalc" data-f="calc"></div>
    <label data-nrate>Rate (Rs per kg) · for this date<input class="txt" inputmode="decimal" data-f="rate" placeholder="Rate of this dealer on this date"></label>
    <label data-cpr hidden class="cpwl">CP Rate (Rs per kg) · for this date<input class="txt" inputmode="decimal" data-f="cprate" placeholder="CP rate on this date"></label>
    <label data-cashonly hidden>Received (Rs) · for this date<input class="txt" inputmode="decimal" data-f="recv" placeholder="Cash received on this date"></label>
    <div class="slcalc" data-f="rem" data-cashonly hidden></div>
    <div class="row"><button class="save" type="button" data-act="save">Save Vehicle</button><button class="ghost" type="button" data-act="next">+ Next Vehicle</button><button class="ghost" type="button" data-act="del" hidden>Delete</button></div>
    <div class="row"><button class="ghost" type="button" data-act="cash" aria-pressed="false">Cash: Off</button><button class="ghost" type="button" data-act="srate">Save Rate / Received only</button></div>
    <div class="row" data-box="del" hidden><button class="danger" type="button" data-act="delyes">Yes, delete</button><button class="ghost" type="button" data-act="delno">No</button></div>
    <div class="toast" role="status"></div>
    <h2 class="en" style="margin-top:6px">Record</h2>
    <div class="tablewrap"><table class="fdt sltab"></table></div>

    <div class="row"><button class="ghost" type="button" data-act="pdf">⬇ Download PDF Bill</button></div>
    <div data-box="pdf" hidden style="display:none;flex-direction:column;gap:8px;border:1px dashed var(--line);border-radius:10px;padding:10px"><label>Day for one-day bill<select data-f="pdfday"></select></label>
      <div class="row"><button class="ghost" type="button" data-act="pdfrate" aria-pressed="false">Rate in Bill: Off</button></div>
      <div class="row"><button class="save" type="button" data-act="pdfday">This Day only</button><button class="save" type="button" data-act="pdfall">Complete (all dates)</button></div><div class="toast pdftoast" role="status"></div></div>
    <div class="row" style="justify-content:space-between"><button class="ghost" type="button" data-addsdealer="1">+ Add New Dealer</button><button class="danger" type="button" data-act="ddel">Delete Dealer</button></div>
    <div data-box="ddel" hidden style="display:none;flex-direction:column;gap:8px"><div class="legend" style="color:#b42318">This deletes the dealer and ALL its entries. It cannot be undone.</div><div class="row"><button class="danger" type="button" data-act="ddelyes">Yes, delete dealer</button><button class="ghost" type="button" data-act="ddelno">No</button></div></div></div>`;
  el.querySelectorAll("input[data-sk]").forEach(inp=>attachSug(inp,inp.nextElementSibling,inp.dataset.sk));
  try{hpSplit(el.querySelector(".mbbody"))}catch(e){}
  const q=sel=>el.querySelector(sel), f=n=>n==="veh"?q("#slV_"+k):n==="drv"?q("#slD_"+k):n==="mob"?q("#slM_"+k):q(`[data-f="${n}"]`);
  f("mob").inputMode="tel";
  // same driver as before -> his mobile number comes by itself
  const drvMob=()=>{const nm=f("drv").value.trim().toLowerCase();if(!nm||f("mob").value.trim())return;const o=svehs.slice().reverse().find(x=>(x.drv||"").toLowerCase()===nm&&x.mob);if(o)f("mob").value=o.mob};
  f("drv").addEventListener("change",drvMob);f("drv").addEventListener("blur",()=>setTimeout(drvMob,200));
  const t=(m,e)=>{const b=q(".toast");b.textContent=m;b.classList.toggle("err",!!e)};
  const cpK=()=>f("cpk").dataset.st||"",setK=v=>{stSet(f("cpk"),v);q("[data-cpw]").hidden=v!=="nc";q("[data-cpa]").hidden=!v;cpShow()};
  /* v1.26.65: CP rate in the vehicle form; normal rate hidden for a CP-only vehicle when the date has no normal vehicle */
  const cpShow=()=>{const v=cpK(),dt=f("date").value,g=slTotals(k).groups.find(x=>x.date===dt),oth=g?g.v.filter(x=>x.id!==slEdit[k]):[];q("[data-cpr]").hidden=!(v||oth.some(x=>x.cpk));q("[data-nrate]").hidden=v==="c"&&!oth.some(x=>x.cpk!=="c")};
  const calc=()=>{const e=mNum(f("empty").value),l=mNum(f("load").value),r=mNum(f("rate").value),k=cpK(),c=mNum(f("cpw").value),a=mNum(f("cpa").value);
    if(k&&e&&l){const ck=k==="c"?r2(l-e):c?r2(c-e):0;const cr=mNum(f("cprate").value);f("calc").innerHTML=(k==="nc"?(c?`CP: ${F(c)} − ${F(e)} = <b class="cpv">${F(ck)} kg</b> · Normal: ${F(l)} − ${F(c)} = <b>${F(r2(l-c))} kg</b>`:"Write the weight after CP load."):`CP: <b class="cpv">${F(ck)} kg</b>`)+(ck>0&&a?` · CP Birds <b class="cpv">${F(Math.round(ck*1000/a))}</b>`:"")+(ck>0&&cr?` · CP at Rs ${F(cr)} = <b class="cpv">Rs ${F(Math.round(ck*cr))}</b>`:"");return}
    f("calc").innerHTML=e&&l?`Saafi Weight: <b>${F(r2(l-e))} kg</b>`+(r?` · at Rs ${F(r)} = <b>Rs ${F(Math.round((l-e)*r))}</b>`:""):"Saafi Weight is made from Load − Empty."};
  const rateFor=force=>{const dt=f("date").value;if(force||(!f("rate").value&&document.activeElement!==f("rate"))){const r=slRate(k,dt);f("rate").value=r?F(r):""}if(force||(!f("recv").value&&document.activeElement!==f("recv"))){const v=slRecv(k,dt);f("recv").value=v?F(v):""}if(force||(!f("cprate").value&&document.activeElement!==f("cprate"))){const c=slCpRate(k,dt);f("cprate").value=c?F(c):""}cpShow();remCalc()};
  const remCalc=()=>{const dt=f("date").value,tp=slTotals(k).groups.find(g=>g.date===dt),r=mNum(f("rate").value),kg=tp?tp.kg:0,price=Math.round(kg*r),rv=mNum(f("recv").value);f("rem").innerHTML=kg&&r?`This date: Total Price <b>Rs ${F(price)}</b> · Received <b>Rs ${F(rv)}</b> · Remaining <b>Rs ${F(r2(price-rv))}</b>`:"Remaining = Total Price of the date − Received."};
  const fill=(x,keepDate)=>{if(!keepDate)f("date").value=x?x.date:todayISO();f("veh").value=x&&x.veh||"";f("drv").value=x&&x.drv||"";f("mob").value=x&&x.mob||"";f("empty").value=x&&x.empty!=null?x.empty:"";f("load").value=x&&x.load!=null?x.load:"";setK(x&&x.cpk||"");f("cpw").value=x&&x.cpw!=null?x.cpw:"";f("cpa").value=x&&x.cpa?x.cpa:"";q('[data-box="del"]').hidden=true;if(!keepDate)rateFor(true);calc()};
  el._fill=fill;el._rate=rateFor;fill(null);
  ["empty","load","rate","cpw","cpa","cprate"].forEach(n=>f(n).addEventListener("input",calc));f("cpk").addEventListener("stchange",()=>{setK(cpK());calc()});["rate","recv"].forEach(n=>f(n).addEventListener("input",remCalc));f("date").addEventListener("change",()=>{rateFor(true);calc()});
  const saveRate=async(date,r,rv,cr)=>{if(r===slRate(k,date)&&rv===slRecv(k,date)&&(!cr||cr===slCpRate(k,date)))return true;
    const o0=srates.find(x=>x.dealer===k&&x.date===date);return write(db.doc("salerate/"+(o0?o0.id:k+"_"+date)),{...noId(o0),dealer:k,date,rate:r||null,recv:rv||null,...(cr?{cprate:cr}:{}),shed:"s1",flock:o0&&o0.flock?o0.flock:flockId,updatedAt:new Date().toISOString()})};
  el.addEventListener("click",async ev=>{
    if(ev.target.closest(".mbhead")){slOpen=slOpen===k?null:k;slApplyOpen();if(slOpen)el.scrollIntoView({behavior:"smooth",block:"start"});return}
    const b=ev.target.closest("[data-act]"), tr=ev.target.closest("tr[data-sv]");
    if(tr){const x=svehs.find(y=>y.id===tr.dataset.sv);if(!x)return;slEdit[k]=x.id;fill(x);t("Editing vehicle: change and Save, or Delete.");renderSale();return}
    if(!b)return;const a=b.dataset.act;
    if(a==="pdf"){const bx=q('[data-box="pdf"]'),o=bx.hidden;bx.hidden=!o;bx.style.display=o?"flex":"none";return}
    if(a==="pdfrate"){const on=el.dataset.prate!=="1";el.dataset.prate=on?"1":"";b.textContent="Rate in Bill: "+(on?"On":"Off");b.className=on?"save":"ghost";b.setAttribute("aria-pressed",on);return}
    if(a==="pdfday"||a==="pdfall"){const pt=(m,e)=>{const x=q(".pdftoast");x.textContent=m;x.classList.toggle("err",!!e)},d=sdealers.find(x=>x.id===k);if(!d)return;
      if(a==="pdfday"&&!f("pdfday").value){pt("No sale date yet.",true);return}b.disabled=true;await saleBill(d,a==="pdfday"?f("pdfday").value:null,pt,el.dataset.prate==="1");b.disabled=false;return}
    if(a==="ddel"){q('[data-box="ddel"]').hidden=false;q('[data-box="ddel"]').style.display="flex"}
    if(a==="ddelno"){q('[data-box="ddel"]').hidden=true;q('[data-box="ddel"]').style.display="none"}
    if(a==="ddelyes"&&db){b.disabled=true;try{for(const x of svehs.filter(y=>y.dealer===k))await db.doc("salev/"+x.id).delete();for(const x of srates.filter(y=>y.dealer===k))await db.doc("salerate/"+x.id).delete();await db.doc("saledealers/"+k).delete();if(slOpen===k)slOpen=null}catch(e){b.disabled=false;t("Could not delete. Please try again.",true)}renderSale();return}
    if(a==="cash"&&db){const on=!slCash(k);b.disabled=true;const {id:_i,...d}=sdealers.find(x=>x.id===k);await write(db.doc("saledealers/"+k),{...d,cash:on});b.disabled=false;renderSale();return}
    if(a==="srate"&&db){if(!f("date").value){t("Please choose the date.",true);return}if(!slTotals(k).groups.some(g=>g.date===f("date").value)){t("No vehicle on this date yet. Save a vehicle first.",true);return}b.disabled=true;const ok=await saveRate(f("date").value,mNum(f("rate").value),mNum(f("recv").value),q("[data-cpr]").hidden?0:mNum(f("cprate").value));b.disabled=false;t(ok?"Rate / Received saved for "+dmy(f("date").value)+".":"Could not save. Please try again.",!ok);renderSale();return}
    if(a==="next"){slEdit[k]=null;fill(null,true);t("Write the next vehicle of this date.");renderSale();setTimeout(()=>f("veh").focus(),50)}
    if(a==="del")q('[data-box="del"]').hidden=false;
    if(a==="delno")q('[data-box="del"]').hidden=true;
    if(a==="delyes"&&db&&slEdit[k]){try{await db.doc("salev/"+slEdit[k]).delete();t("Deleted.");slEdit[k]=null;fill(null,true)}catch(e){t("Could not delete.",true)}renderSale()}
    if(a==="save"){
      const date=f("date").value, e=mNum(f("empty").value), l=mNum(f("load").value), r=mNum(f("rate").value);
      if(!date){t("Please choose the date.",true);return}
      if(!e||!l){t("Write Empty Weight and Load Weight.",true);return}
      if(l<=e){t("Load Weight must be more than Empty Weight.",true);return}
      const ck=cpK(),cw=mNum(f("cpw").value),ca=mNum(f("cpa").value);if(ck==="nc"&&!(cw>e&&cw<l)){t("Weight after CP load must be more than Empty and less than Load.",true);return}
      if(ck&&!ca){t("Write the CP Average (g).",true);return}
      if(!db)return;
      const id=slEdit[k]||("sv"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)), old=slEdit[k]?svehs.find(x=>x.id===slEdit[k]):null;
      b.disabled=true;
      let ok=await write(db.doc("salev/"+id),{dealer:k,date,veh:f("veh").value.trim(),drv:f("drv").value.trim(),mob:f("mob").value.trim(),empty:e,load:l,cpk:ck||null,cpw:ck==="nc"?cw:null,cpa:ck?ca:null,seq:old&&old.seq?old.seq:svehs.reduce((m,x)=>Math.max(m,x.seq||0),0)+1,shed:"s1",flock:flockId,createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()});
      if(ok)ok=await saveRate(date,r,mNum(f("recv").value),ck?mNum(f("cprate").value):0);
      b.disabled=false;
      if(ok){t((slEdit[k]?"Updated. ":"Saved: "+F(r2(l-e))+" kg. ")+"Write the next vehicle, or press + Next Vehicle.");slEdit[k]=null;fill(null,true)}else t("Could not save. Please try again.",true);
      renderSale();
    }
  });
  return el;
}
// v1.18: Main (view only) with the "Set sale rates" right sets rates for vehicle sale, kanda sale and general sale
function renderRates(){
  const card=$("rtCard"),on=HPMODE==="ro"&&!!window.hpRates&&!oldView&&!!flockId;card.hidden=!on;if(!on)return;
  {let miss=0;sdealers.forEach(d=>slTotals(d.id).groups.forEach(g=>{if(g.nkg>0&&!g.rate)miss++;if(g.ckg>0&&!g.crate)miss++}));kdDealerList().forEach(d=>kdTotals(d.dk).groups.forEach(g=>{if(g.nkg>0&&!g.rate)miss++;if(g.ckg>0&&!g.crate)miss++}));gsales.forEach(x=>{if(!x.price)miss++});
   $("rtBad").hidden=!miss;$("rtBad").textContent=miss+" without rate";$("rtOpen").hidden=!$("rtBox").hidden}
  if(card.contains(document.activeElement)&&document.activeElement.tagName==="INPUT")return;
  const row=(key,title,sub,rate,extra)=>`<div class="rtrow${key[0]==="g"?" g":""}" data-rt="${esc(key)}"><div class="rti">${title}<small>${sub}</small></div><input class="num" inputmode="decimal" placeholder="Rate" aria-label="Rate" value="${rate?rate:""}" data-rf="rate">${extra||""}<button type="button" class="save" data-rf="ok">Save</button></div>`;
  const noR='<span class="no">No rate yet</span>';
  let h="";
  const vs=[];sdealers.forEach(d=>slTotals(d.id).groups.forEach(g=>vs.push({d,g})));vs.sort((a,b)=>b.g.date.localeCompare(a.g.date));
  if(vs.length)h+='<div class="rth">Vehicle Sale</div>'+vs.map(({d,g})=>(g.nkg>0?row("v|"+d.id+"|"+g.date,esc(d.name)+" · "+dmy(g.date)+(g.ckg?" · Normal":""),F(g.nkg)+" kg · "+(g.rate?rs(g.nprice):noR),g.rate):"")+(g.ckg>0?row("c|"+d.id+"|"+g.date,esc(d.name)+" · "+dmy(g.date)+" · CP",F(g.ckg)+" kg · "+(g.crate?rs(g.cprice):noR),g.crate):"")).join("");
  const ks=[];kdDealerList().forEach(d=>kdTotals(d.dk).groups.forEach(g=>ks.push({d,g})));ks.sort((a,b)=>b.g.date.localeCompare(a.g.date));
  if(ks.length)h+='<div class="rth">Kanda Sale</div>'+ks.map(({d,g})=>(g.nkg>0?row("k|"+d.dk+"|"+g.date,esc(d.name)+" · "+dmy(g.date)+(g.ckg?" · Normal":""),F(g.nkg)+" kg · "+(g.rate?rs(g.nprice):noR),g.rate):"")+(g.ckg>0?row("kc|"+d.dk+"|"+g.date,esc(d.name)+" · "+dmy(g.date)+" · CP",F(g.ckg)+" kg · "+(g.crate?rs(g.cprice):noR),g.crate):"")).join("");
  const gs=gsales.slice().sort((a,b)=>(b.date||"").localeCompare(a.date||""));
  if(gs.length)h+='<div class="rth">General Sale</div>'+gs.map(x=>row("g|"+x.id,esc(x.mat||"")+" · "+dmy(x.date),esc(x.qty||"")+" · "+(x.price?rs(x.price):noR),x.rate,`<input class="num rtp" inputmode="decimal" placeholder="Price" aria-label="Total price" value="${x.price||""}" data-rf="price">`)).join("");
  $("rtList").innerHTML=h||'<p class="en rtnote">No sale entered yet.</p>';
}
async function saveRateRow(el){
  const [t,a,b]=el.dataset.rt.split("|"),r=mNum(el.querySelector('[data-rf="rate"]').value),now=new Date().toISOString(),btn=el.querySelector('[data-rf="ok"]');
  let ok=false;btn.disabled=true;
  if(t==="v"||t==="c"){if(!r){btn.disabled=false;return toast("rtToast","Please write the rate.",true)}const old=srates.find(x=>x.dealer===a&&x.date===b);ok=await write(db.doc("salerate/"+(old?old.id:a+"_"+b)),{...noId(old),dealer:a,date:b,...(t==="c"?{cprate:r,rate:old&&old.rate||null}:{rate:r}),recv:old&&old.recv?old.recv:null,shed:"s1",flock:old&&old.flock?old.flock:flockId,updatedAt:now})}
  else if(t==="k"||t==="kc"){if(!r){btn.disabled=false;return toast("rtToast","Please write the rate.",true)}const old=krates.find(x=>x.dk===a&&x.date===b),nm=(kdDealerList().find(d=>d.dk===a)||{}).name||a;ok=await write(db.doc("kandarate/"+(old?old.id:encodeURIComponent(a).replace(/[.%]/g,"_")+"_"+b)),{...noId(old),dk:a,dealer:old&&old.dealer?old.dealer:nm,date:b,...(t==="kc"?{cprate:r,rate:old&&old.rate||null}:{rate:r}),shed:"s1",flock:old&&old.flock?old.flock:flockId,updatedAt:now})}
  else{const x=gsales.find(y=>y.id===a),pr=Math.round(mNum(el.querySelector('[data-rf="price"]').value));if(!x){btn.disabled=false;return}if(!pr){btn.disabled=false;return toast("rtToast","Please write the total price.",true)}ok=await write(db.doc("gensale/"+a),{...noId(x),rate:r||null,price:pr,updatedAt:now})}
  btn.disabled=false;
  if(ok){document.activeElement&&document.activeElement.blur&&document.activeElement.blur();toast("rtToast","Rate saved ✓");renderSale()}else toast("rtToast","Could not save. Please try again.",true);
}
function renderSale(){
  const wrap=$("slDealers"), ds=sdealers.slice().sort((a,b)=>(a.seq||0)-(b.seq||0));
  wrap.querySelectorAll(".slsec").forEach(el=>{if(!ds.some(d=>d.id===el.dataset.sd))el.remove()});
  ds.forEach(d=>{let el=wrap.querySelector(`.slsec[data-sd="${d.id}"]`);if(!el)el=saleSection(d);wrap.appendChild(el)});
  let allKg=0,allRs=0,allN=0;
  ds.forEach(d=>{
    const el=wrap.querySelector(`.slsec[data-sd="${d.id}"]`), T=slTotals(d.id);allKg+=T.kg;allRs+=T.price;allN+=T.n;
    el.querySelector(".mbdname").textContent=(slEdit[d.id]?"Edit · ":"")+d.name;el.querySelector(".mbdtot").textContent=rs(T.price);
    const C=slCash(d.id), cols=C?10:8, ex=C?"<td></td><td></td>":"";
    el.querySelectorAll("[data-cashonly]").forEach(x=>x.hidden=!C);const cb=el.querySelector('[data-act="cash"]');cb.textContent=C?"Cash: On":"Cash: Off";cb.setAttribute("aria-pressed",C);cb.className=C?"save":"ghost";const sr=el.querySelector('[data-act="srate"]');if(sr)sr.textContent=C?"Save Rate / Received only":"Save Rate only";
    let h=`<thead><tr><th>Date</th><th>Vehicle No</th><th class="drvc">Driver</th><th class="amt">Empty (kg)</th><th class="amt">Load (kg)</th><th class="amt">Saafi (kg)</th><th class="amt">Rate</th><th class="amt">Total Price</th>${C?'<th class="amt">Received</th><th class="amt">Remaining</th>':""}</tr></thead><tbody>`;
    T.groups.forEach(g=>{
      h+=g.v.map(x=>`<tr data-sv="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="w"><div>${x.veh?esc(x.veh):"..."}${slCpTag(x)}</div></td><td class="w drvc"><div>${x.drv?esc(x.drv):"..."}${x.mob?`<br><small class="num">${esc(x.mob)}</small>`:""}</div></td><td class="num amt">${F(x.empty)}</td><td class="num amt">${F(x.load)}</td><td class="num amt">${F(slSaafi(x))}</td><td></td><td></td>${C?`<td class="num amt vcash">${x.cash?"💵 "+F(x.cash):""}</td><td></td>`:""}</tr>`).join("");
      h+=slDayRows(d,g,C);
    });
    h+=T.n?`<tr class="tot"><td colspan="5" class="dcs">Total · ${esc(d.name)}</td><td class="num amt">${F(T.kg)}</td><td class="num amt"></td><td class="num amt">${F(T.price)}</td>${C?`<td class="num amt">${F(T.recv)}</td><td class="num amt">${F(T.rem)}</td>`:""}</tr>`:`<tr><td colspan="${cols}" class="empty">No sale to this dealer yet.</td></tr>`;
    el.querySelector(".sltab").innerHTML=h+"</tbody>";
    const ps=el.querySelector('[data-f="pdfday"]'),pv=ps.value,pds=T.groups.map(g=>g.date).reverse(),po=pds.map(x=>`<option value="${x}">${dmy(x)}</option>`).join("")||'<option value="">No sale yet</option>';
    if(ps.dataset.o!==po){ps.innerHTML=po;ps.dataset.o=po;if(pds.includes(pv))ps.value=pv}
    el.querySelector('[data-act="del"]').hidden=!slEdit[d.id];el.querySelector('[data-act="save"]').disabled=!canWrite;el._rate();
  });
  $("slAll").textContent=rs(r2(allRs));$("slKg").textContent=F(r2(allKg));$("slCount").textContent=F(allN);
  /* v1.26.65: live figures of the last sale day under each tile */
  {const L=svehs.map(x=>x.date).filter(Boolean).sort().pop();let n=0,kg=0,p=0,ok=true;if(L)sdealers.forEach(d=>{const g=slTotals(d.id).groups.find(x=>x.date===L);if(g){n+=g.v.length;kg+=g.kg;p+=g.price;if(!g.ok)ok=false}});
   $("slLive").hidden=!L;$("slCountD").innerHTML=L?"<em>"+L.slice(8,10)+"/"+L.slice(5,7)+"</em><b>"+F(Math.round(kg))+" Kg</b><b>"+n+" Vehicles</b>":""}
  $("slFirst").hidden=!$("slNewBox").hidden;$("slFirstNote").hidden=ds.length>0;slApplyOpen();
  sugData.slVeh=[...new Set(svehs.map(x=>x.veh).filter(Boolean))].sort();sugData.slDrv=[...new Set(svehs.map(x=>x.drv).filter(Boolean))].sort();sugData.slMob=[...new Set(svehs.map(x=>x.mob).filter(Boolean))].sort();
  renderKanda();renderRates();
}
