/* farm-med.js - moved out of farm.html (code clean-up). Loaded before the main farm script. Same code, same order. */
function medBill(d,toast){
  if(mbElec(d)){const L=elSp(d),dot=v=>v?esc(v):"...",tot=r2(L.reduce((a,x)=>a+(x.amount||0),0));if(!L.length){toast("No entry for this electrician yet.",true);return}
    let h=`<thead><tr><th>Sr</th><th>Date</th><th>Description</th><th>Qty</th><th class="r">Amount (Rs)</th></tr></thead><tbody>`+L.map((x,i)=>`<tr><td>${i+1}</td><td>${dmy(x.date)}</td><td>${dot(x.desc)}</td><td>${dot(x.qty)}</td><td class="r">${x.amount?F(x.amount):"..."}</td></tr>`).join("")+`<tr class="bt"><td colspan="4">Total (Rs) · ${esc(d.name)}</td><td class="r">${F(tot)}</td></tr>`;
    const ds=L.map(x=>x.date).filter(Boolean).sort();
    return billPdf({title:"Electrician Bill",info:[["Electrician",d.name],["Bill",ds.length?"Complete ("+dmy(ds[0])+" to "+dmy(ds[ds.length-1])+")":"Complete"],["Bill Date",dmy(todayISO())]],table:h+"</tbody>",sum:[["Entries",F(L.length)],["Total Amount","Rs "+F(Math.round(tot))]],file:"Electrician Bill - "+d.name},toast)}
  const isSt=d.id===MB_STORE.id, list=medbuys.filter(x=>x.dealer===d.id).sort(byDate), dot=v=>v?esc(v):"...";
  const tot=isSt?storeTot():r2(list.reduce((a,x)=>a+(x.price||0),0));
  if(!list.length&&!tot){toast("No medicine in this section yet.",true);return}
  const sf=mbSelf(d),nt=mbNoTrad(d);
  let h=`<thead><tr><th>Sr</th><th>Date</th><th>Medicine Name</th>${nt?"":"<th>Traditional Name</th>"}${sf?"<th>Source</th>":""}<th>Quantity</th>${isSt?"":'<th class="r">Rate</th><th class="r">Total Price</th>'}</tr></thead><tbody>`;
  h+=list.map((x,i)=>`<tr><td>${i+1}</td><td>${dmy(x.date)}</td><td>${esc(x.name)}</td>${nt?"":`<td>${dot(x.trad)}</td>`}${sf?`<td>${dot(x.src)}</td>`:""}<td>${dot(x.qty)}</td>${isSt?"":`<td class="r">${x.rate?F(x.rate):"..."}</td><td class="r">${x.price?F(x.price):"..."}</td>`}</tr>`).join("");
  h+=`<tr class="bt"><td colspan="${(isSt?4:6)+(sf?1:0)-(nt?1:0)}">Total (Rs) · ${esc(d.name)}</td><td class="r">${tot?F(tot):"..."}</td></tr>`;
  const ds=list.map(x=>x.date).filter(Boolean).sort();
  return billPdf({title:"Medicine Bill",info:[["Dealer",d.name],["Bill",ds.length?"Complete ("+dmy(ds[0])+" to "+dmy(ds[ds.length-1])+")":"Complete"],["Bill Date",dmy(todayISO())]],
    table:h+"</tbody>",sum:[["Items",F(list.length)],["Total Amount","Rs "+F(Math.round(tot))]],file:"Medicine Bill - "+d.name},toast);
}
// v1.22: Medicine Report = one combined bill of ALL dealers (+ Previous Store), each dealer with its own total
function medReport(toast,day){
  const ds=[MB_WFN,MB_STORE,...dealers.filter(d=>!d.nomed).sort((a,b)=>(a.seq||0)-(b.seq||0))], all=medbuys.filter(x=>!day||x.date===day).sort(byDate), dot=v=>v?esc(v):"...";
  // v1.26.29: one-day bill leaves out the written Store Total (it is not of one day)
  const parts=ds.map(d=>{const isSt=d.id===MB_STORE.id,list=all.filter(x=>x.dealer===d.id);return {d,isSt,list,tot:isSt?(day?0:storeTot()):r2(list.reduce((a,x)=>a+(x.price||0),0))}}).filter(p=>p.list.length||p.tot);
  if(!parts.length){toast("No medicine"+(day?" on "+dmy(day):"")+" yet.",true);return}
  let h=`<thead><tr><th>Sr</th><th>Date</th><th>Medicine Name</th><th>Traditional Name</th><th>Quantity</th><th class="r">Rate</th><th class="r">Total Price</th></tr></thead><tbody>`,n=0;
  parts.forEach(p=>{h+=`<tr class="bd"><td colspan="7">${esc(p.d.name)}</td></tr>`;
    h+=p.list.map(x=>`<tr><td>${++n}</td><td>${dmy(x.date)}</td><td>${esc(x.name)}${x.src&&mbSelf(p.d)&&!mbNoTrad(p.d)?`<br><small>From: ${esc(x.src)}</small>`:""}</td><td>${mbNoTrad(p.d)?(x.src?"From: "+esc(x.src):"..."):dot(x.trad)}</td><td>${dot(x.qty)}</td><td class="r">${p.isSt?"":x.rate?F(x.rate):"..."}</td><td class="r">${p.isSt?"":x.price?F(x.price):"..."}</td></tr>`).join("");
    h+=`<tr class="bt"><td colspan="6">Total (Rs) · ${esc(p.d.name)}</td><td class="r">${p.tot?F(Math.round(p.tot)):"..."}</td></tr>`});
  const grand=Math.round(parts.reduce((a,p)=>a+p.tot,0)), ds2=all.map(x=>x.date).filter(Boolean);
  const sum=parts.map(p=>[p.d.name,"Rs "+F(Math.round(p.tot))]);sum.push(["Grand Total (all dealers)","Rs "+F(grand)]);
  const mdW=!day&&flock&&flock.raw&&flock.raw.medTotal;if(mdW)sum.push(["Medicine (written total)","Rs "+F(Math.round(mdW))]);
  return billPdf({title:"Medicine Report",info:[["Dealers",F(parts.filter(p=>!p.isSt).length)],day?["Bill","Medicine of "+dmy(day)+" (one day)"]:["Dates",ds2.length?dmy(ds2[0])+" to "+dmy(ds2[ds2.length-1]):"..."],["Report Date",dmy(todayISO())]],
    table:h+"</tbody>",sum,file:"Medicine Report - "+(day?dmy(day):dmy(todayISO())).replace(/\//g,"-")},toast);
}
function mbApplyOpen(){document.querySelectorAll(".mbsec").forEach(el=>{const o=el.dataset.dealer===mbOpen;el.classList.toggle("open",o);el.querySelector(".mbbody").hidden=!o;el.querySelector(".mbhead").setAttribute("aria-expanded",o)})}
function dealerSection(d){
  const k=d.id, el=document.createElement("section");el.className="card mbsec";el.dataset.dealer=k;
  el.innerHTML=`<button type="button" class="mbhead" aria-expanded="false"><h2 class="en"><span class="chev" aria-hidden="true">▶</span><span class="mbdname"></span></h2><span class="daybadge num mbdtot"></span></button><div class="mbbody" hidden>
    <label class="mbf">Date<input class="txt" type="date" data-f="date"></label>
    <label class="mbf">Medicine Name${sugIn("mbN_"+k,"Name written on the medicine",100,"mbName")}</label>
    <label class="mbf" data-tradl>Traditional Name${sugIn("mbT_"+k,"Formula / common name",100,"mbTrad")}</label>
    <label class="mbf">Quantity${sugIn("mbQ_"+k,"e.g. 5 Ltr, 2 Kg, 10 Pcs",40,"mbQty")}</label>
    <label class="mbf" data-srcl>Source (from which farm)${sugIn("mbS_"+k,"e.g. Kunjah Farm",80,"mbSrc")}</label>
    <label class="mbf">Rate (Rs)<input class="txt" inputmode="decimal" data-f="rate" placeholder="Rate per unit"></label>
    <label class="mbf">Total Price (Rs)<input class="txt" inputmode="decimal" data-f="price" placeholder="Fills itself from Rate × Quantity"></label>
    <label class="mbf mbmatl"><input type="checkbox" data-f="mat"> Material (not medicine)</label>
    <div class="row mbf"><button class="save" type="button" data-act="save">Save</button><button class="ghost" type="button" data-act="cancel" hidden>Cancel edit</button><button class="ghost" type="button" data-act="del" hidden>Delete</button></div>
    <label class="elf">Date<input class="txt" type="date" data-f="edate"></label>
    <label class="elf">Description<input class="txt" maxlength="300" data-f="edesc" placeholder="Work / item"></label>
    <label class="elf">Quantity<input class="txt" maxlength="40" data-f="eqty" placeholder="e.g. 2 Pcs, 20 m"></label>
    <label class="elf">Amount (Rs)<input class="txt" inputmode="decimal" data-f="eamt" placeholder="e.g. 2500"></label>
    <div class="row elf"><button class="save" type="button" data-act="elsave">Save</button></div>
    <div class="row" data-srcrow><button class="ghost srctog" type="button" data-act="srctog">Source column: Off</button><button class="ghost srctog" type="button" data-act="nmtog">⚡ Electrician: Off</button><label class="mbbtnl"><span class="ur">بٹن نام</span><input class="mbbtnin" type="text" maxlength="30" placeholder="..."></label></div>
    <div class="row" data-box="del" hidden><button class="danger" type="button" data-act="delyes">Yes, delete</button><button class="ghost" type="button" data-act="delno">No</button></div>
    <div class="toast" role="status"></div>
    <h2 class="en" style="margin-top:6px">Record</h2>
    <div class="tablewrap"><table class="fdt mbtab"></table></div>
    <div class="legend">Double-tap a row to edit or delete it.</div>
    <div class="row"><button class="ghost" type="button" data-act="pdf">⬇ Download PDF Bill</button></div><div class="toast pdftoast" role="status"></div>
    <div class="row" style="justify-content:space-between"><button class="ghost" type="button" data-adddealer="1">+ Add New Dealer</button><button class="danger" type="button" data-act="ddel">Delete Dealer</button></div>
    <div data-box="ddel" hidden style="display:none;flex-direction:column;gap:8px"><div class="legend" style="color:#b42318">This deletes the dealer and ALL its entries. It cannot be undone.</div><div class="row"><button class="danger" type="button" data-act="ddelyes">Yes, delete dealer</button><button class="ghost" type="button" data-act="ddelno">No</button></div></div></div>`;
  el.querySelector('[data-act="ddel"]').remove();el.querySelector('[data-box="ddel"]').remove();
  if(k===MB_WFN.id){el.classList.add("wfn");el.querySelector("[data-adddealer]").remove();el.querySelector("[data-srcrow]").remove();/* v1.26.3: Traditional Name kept here too (her ask) */el.querySelector(".legend").textContent="Double-tap a row to edit. Tap ↪ Move when you know the dealer.";el.querySelector('[data-f="price"]').placeholder="Optional (write if known)"}
  hpSplit(el.querySelector(".mbbody"));
  if(k===MB_STORE.id){el.querySelector("[data-adddealer]").remove();el.querySelectorAll('[data-f="rate"],[data-f="price"]').forEach(i=>i.closest("label").classList.add("stRP"));
    el.querySelector(".mbbody").insertAdjacentHTML("afterbegin",`<div class="stmrow"><button type="button" class="srctog" data-act="stman">Manual: Off</button><button type="button" class="srctog strpb" data-act="strp" hidden>ریٹ دیکھیں</button><span class="stmnote"></span></div>`);
    el.querySelector(".mbbody").insertAdjacentHTML("beforeend",`<div class="mbstot" style="border-top:1px solid var(--line,#ddd);padding-top:12px;display:flex;flex-direction:column;gap:10px">
      <label>Store Total (Rs) · written by user<input class="txt" inputmode="decimal" data-f="stot" placeholder="Total amount of store medicine"></label>
      <div class="legend mbsum"></div>
      <div class="row"><button class="save" type="button" data-act="stsave">Save Total</button><button class="ghost" type="button" data-act="stclear">Clear Total</button></div>
      <div class="toast mbsttoast" role="status"></div></div>`)}
  el.querySelectorAll("input[data-sk]").forEach(inp=>attachSug(inp,inp.nextElementSibling,inp.dataset.sk));
  const q=sel=>el.querySelector(sel), fld=f=>({date:q('[data-f="date"]'),name:q("#mbN_"+k),trad:q("#mbT_"+k),qty:q("#mbQ_"+k),src:q("#mbS_"+k),rate:q('[data-f="rate"]'),price:q('[data-f="price"]')})[f];
  const t=(m,e)=>{const b=q(".toast");b.textContent=m;b.classList.toggle("err",!!e)};
  const fill=x=>{fld("date").value=x?x.date:todayISO();["name","trad","qty","src"].forEach(f=>{if(fld(f))fld(f).value=x&&x[f]||""});if(fld("rate"))fld("rate").value=x&&x.rate?x.rate:"";if(fld("price"))fld("price").value=x&&x.price?x.price:"";q('[data-box="del"]').hidden=true;{const m=q('[data-f="mat"]');if(m)m.checked=!!(x&&x.mat)}};
  el._fill=fill;fill(null);
  // rate x quantity -> total price (quantity like "5 Ltr": first number is used)
  const autoTot=()=>{if(!fld("rate")||!fld("price"))return;const m=fld("qty").value.replace(/,/g,"").match(/\d+(\.\d+)?/),r=mNum(fld("rate").value);
    if(m&&r)fld("price").value=String(Math.round(parseFloat(m[0])*r*100)/100)};
  if(fld("rate")){fld("rate").addEventListener("input",autoTot);fld("qty").addEventListener("input",autoTot);fld("qty").addEventListener("change",autoTot)}
  {const bi=el.querySelector(".mbbtnin");if(bi)bi.addEventListener("change",async()=>{const d=dealers.find(x=>x.id===k);if(!d||!db)return;const v=bi.value.trim()||null;if((d.btn||null)===v)return;const {id:_i,...rest}=d;const ok=await write(db.doc("dealers/"+k),{...rest,btn:v,updatedAt:new Date().toISOString()});if(!ok)t("Could not save. Please try again.",true);renderMed();if(typeof maRender==="function")try{maRender()}catch(e){}})}
  el.addEventListener("click",async ev=>{
    if(ev.target.closest(".mbhead")){mbOpen=mbOpen===k?null:k;mbApplyOpen();if(mbOpen)el.scrollIntoView({behavior:"smooth",block:"start"});return}
    const mvb=ev.target.closest("[data-mv]");if(mvb){wfnMove(mvb.dataset.mv);return}
    const b=ev.target.closest("[data-act]"), tr=ev.target.closest("tr[data-mb]");
    if(tr){const x=medbuys.find(y=>y.id===tr.dataset.mb);if(!x)return;mbEdit[k]=x.id;fill(x);t("Editing: change and Save, or Delete.");renderMed();el.scrollIntoView({behavior:"smooth"});return}
    if(!b)return;const a=b.dataset.act;
    if(a==="cancel"){mbEdit[k]=null;fill(null);t("");renderMed()}
    if(a==="strp"){window.stShowRP=!window.stShowRP;renderMed();return}
    if(a==="pdf"){const pt=(m,e)=>{const x=q(".pdftoast");x.textContent=m;x.classList.toggle("err",!!e)},d=k===MB_STORE.id?MB_STORE:dealers.find(x=>x.id===k);if(!d)return;b.disabled=true;await medBill(d,pt);b.disabled=false;return}

    if((a==="stsave"||a==="stclear")&&db){const tb=q(".mbsttoast"),v=a==="stsave"?mNum(q('[data-f="stot"]').value):null;
      if(a==="stsave"&&!v){tb.textContent="Please write the store total.";tb.classList.add("err");return}
      b.disabled=true;const ok=await write(db.doc("dealers/"+storeId()),{kind:"store",total:v,manual:true,shed:"s0",updatedAt:new Date().toISOString()});b.disabled=false;
      tb.classList.toggle("err",!ok);tb.textContent=ok?(v?"Saved: "+rs(v):"Total cleared."):"Could not save. Please try again.";if(ok&&!v)q('[data-f="stot"]').value="";renderMed();return}
    if(a==="stman"&&db){b.disabled=true;const on=!stMan();const ok=await write(db.doc("dealers/"+storeId()),{kind:"store",total:mbStore&&mbStore.total||null,manual:on,shed:"s0",updatedAt:new Date().toISOString()});b.disabled=false;if(!ok)t("Could not save. Please try again.",true);renderMed();return}
    if(a==="nmtog"&&db){const d=dealers.find(x=>x.id===k);if(!d)return;const {id:_i,...rest}=d;b.disabled=true;const ok=await write(db.doc("dealers/"+k),{...rest,nomed:d.nomed?null:true,nomedAt:d.nomed?null:new Date().toISOString(),updatedAt:new Date().toISOString()});b.disabled=false;if(!ok)t("Could not save. Please try again.",true);renderMed();return}
    if(a==="srctog"&&db){const d=dealers.find(x=>x.id===k);if(!d)return;const {id:_i,...rest}=d;b.disabled=true;const ok=await write(db.doc("dealers/"+k),{...rest,src:!mbSelf(d),updatedAt:new Date().toISOString()});b.disabled=false;if(!ok)t("Could not save. Please try again.",true);renderMed();return}
    if(a==="del")q('[data-box="del"]').hidden=false;
    if(a==="delno")q('[data-box="del"]').hidden=true;
    if(a==="elsave"&&db){const d=dealers.find(x=>x.id===k);if(!d)return;const g=f=>q('[data-f="'+f+'"]'),date=g("edate").value,desc=g("edesc").value.trim(),amount=mNum(g("eamt").value)||null;
      if(!date||!desc){t("Date and Description are required.",true);return}
      const id="sp"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),now=new Date().toISOString();b.disabled=true;
      const ok=await write(db.doc("spendings/"+id),{date,desc,qty:g("eqty").value.trim(),cp:d.name,amount,seq:nextSeq(),shed:"s1",flock:flockId,createdAt:now,updatedAt:now});b.disabled=false;
      if(ok){t("Saved: "+desc+(amount?" · "+rs(amount):""));["edesc","eqty","eamt"].forEach(f=>g(f).value="")}else t("Could not save. Please try again.",true);renderMed();return}
    if(a==="delyes"&&db&&mbEdit[k]){try{await db.doc("medbuy/"+mbEdit[k]).delete();t("Deleted.");mbEdit[k]=null;mbNxOn[k]=false;fill(null)}catch(e){t("Could not delete.",true)}renderMed()}
    if(a==="save"){
      const date=fld("date").value,name=fld("name").value.trim(),price=fld("price")?mNum(fld("price").value):0;
      if(!date||!name){t("Date and Medicine Name are required.",true);return}
      if(!db)return;
      const id=mbEdit[k]||("mb"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)), old=mbEdit[k]?(medbuys.find(x=>x.id===mbEdit[k])||mbNx.find(x=>x.id===mbEdit[k])):null;
      const data={...(nfOn()&&k!==MB_WFN.id&&k!==MB_STORE.id?{nextFl:!!mbNxOn[k]}:{}),dealer:k,date,name,trad:mbNoTrad(dealers.find(x=>x.id===k))||!fld("trad")?(old&&old.trad||""):fld("trad").value.trim(),qty:fld("qty").value.trim(),src:mbSelf(dealers.find(x=>x.id===k))?(fld("src").value.trim()||null):(old&&old.src||null),rate:fld("rate")?mNum(fld("rate").value)||null:null,price:price||null,mat:(q('[data-f="mat"]')&&q('[data-f="mat"]').checked)||null,
        seq:old&&old.seq?old.seq:medbuys.reduce((m,x)=>Math.max(m,x.seq||0),0)+1,shed:"s1",flock:flockId,createdAt:old&&old.createdAt?old.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
      b.disabled=true;const ok=await write(db.doc("medbuy/"+id),data);b.disabled=false;
      if(ok){t(mbEdit[k]?"Updated.":"Saved: "+name+(price?" · "+rs(price):""));mbEdit[k]=null;mbNxOn[k]=false;fill(null)}else t("Could not save. Please try again.",true);
      renderMed();
    }
  });
  return el;
}
async function mbSrcMove(){if(mbMoving||HPMODE!=="farm"||!db||!RAW.dealers||!RAW.medbuy)return;
  const farmLike=/farm|فارم|kunjah|کنجاہ|pur\b|پور|\sF$/i;
  for(const d of RAW.dealers){if(d.srcMoved||!mbSelf(d))continue;mbMoving=true;
    const l=RAW.medbuy.filter(x=>x.dealer===d.id&&!x.src&&x.trad&&farmLike.test(x.trad.trim()));
    const put=async(p,v)=>{try{await db.doc(p).set(v);return true}catch(e){return false}};
    let ok=true;for(const x of l){const {id,...r}=x;ok=(await put("medbuy/"+id,{...r,src:x.trad.trim(),trad:"",updatedAt:new Date().toISOString()}))&&ok}
    if(ok){const {id,...r}=d;await put("dealers/"+id,{...r,src:true,srcMoved:true,updatedAt:new Date().toISOString()})}
    mbMoving=false}}
function moFill(x){$("moDate").value=x?x.date:todayISO();$("moName").value=x&&x.name||"";$("moTrad").value=x&&x.trad||"";$("moQty").value=x&&x.qty||"";$("moTo").value=x&&x.to||"";
  $("moRate").value=x&&x.rate?x.rate:"";$("moPrice").value=x&&x.price?x.price:"";$("moCancel").hidden=$("moDel").hidden=!x;$("moDelBox").hidden=true;$("moTitle").textContent=x?"Edit Out Medicine":"Out Medicine";$("moMat").checked=!!(x&&x.mat);$("moMatL").hidden=!(nfOn()||x&&x.mat)}
function moAuto(){const m=$("moQty").value.replace(/,/g,"").match(/\d+(\.\d+)?/),r=mNum($("moRate").value);if(m&&r)$("moPrice").value=String(Math.round(parseFloat(m[0])*r*100)/100)}
function mbPartSet(k){mbPart=k;renderMed()}
function mqFilter(){
  if(mqDateOn){const a=$("mqD1").value,b=$("mqD2").value;if(!a&&!b)return null;const ok=x=>x.date&&(!a||x.date>=a)&&(!b||x.date<=b),lab=(a?dmy(a):"start")+" to "+(b?dmy(b):"today");
    return {inn:medbuys.filter(ok).sort(byDate),out:medouts.filter(ok).sort(byDate),lab,file:lab.replace(/\//g,"-")}}
  const q=spNorm($("mqQ").value);if(!q)return null;const ok=x=>[x.name,x.trad].some(v=>spNorm(v).includes(q));
  return {inn:medbuys.filter(ok).sort(byDate),out:medouts.filter(ok).sort(byDate),lab:'"'+$("mqQ").value.trim()+'"',q:$("mqQ").value.trim(),file:$("mqQ").value.trim()}}
function mqTables(f,pdf){const dot=v=>v?esc(v):"...",sum=l=>r2(l.reduce((a,x)=>a+(x.price||0),0)),R=pdf?' class="r"':' class="num amt"',n=l=>F(l.length)+(l.length===1?" entry":" entries");
  let a=`<thead><tr>${pdf?"<th>Sr</th>":""}<th>Date</th><th>Dealer</th><th>Medicine Name</th><th>Traditional Name</th><th>Quantity</th><th${R}>Rate</th><th${R}>Total Price</th></tr></thead><tbody>`;
  a+=f.inn.map((x,i)=>`<tr${pdf?"":` data-mq="${esc(x.dealer)}"`}>${pdf?`<td>${i+1}</td>`:""}<td${pdf?"":' class="num"'}>${dmy(x.date)}</td><td>${esc(mqDName(x.dealer))}</td><td>${dot(x.name)}</td><td>${dot(x.trad)}</td><td>${dot(x.qty)}</td><td${R}>${x.rate&&x.dealer!==MB_STORE.id?F(x.rate):"..."}</td><td${R}>${x.price&&x.dealer!==MB_STORE.id?F(x.price):"..."}</td></tr>`).join("");
  const inT=sum(f.inn.filter(x=>x.dealer!==MB_STORE.id));
  a+=f.inn.length?`<tr class="${pdf?"bt":"tot"}"><td colspan="${pdf?7:6}">Total (Rs) · ${n(f.inn)}</td><td${R}>${F(inT)}</td></tr>`:`<tr><td colspan="${pdf?8:7}" class="empty">Nothing found in In Medicine.</td></tr>`;
  let b=`<thead><tr>${pdf?"<th>Sr</th>":""}<th>Date</th><th>To</th><th>Medicine Name</th><th>Traditional Name</th><th>Quantity</th><th${R}>Rate</th><th${R}>Total Price</th></tr></thead><tbody>`;
  b+=f.out.map((x,i)=>`<tr>${pdf?`<td>${i+1}</td>`:""}<td${pdf?"":' class="num"'}>${dmy(x.date)}</td><td>${dot(x.to)}</td><td>${dot(x.name)}</td><td>${dot(x.trad)}</td><td>${dot(x.qty)}</td><td${R}>${x.rate?F(x.rate):"..."}</td><td${R}>${x.price?F(x.price):"..."}</td></tr>`).join("");
  const outT=sum(f.out);
  b+=f.out.length?`<tr class="${pdf?"bt":"tot"}"><td colspan="${pdf?7:6}">Total (Rs) · ${n(f.out)}</td><td${R}>${F(outT)}</td></tr>`:`<tr><td colspan="${pdf?8:7}" class="empty">Nothing found in Out Medicine.</td></tr>`;
  return {a:a+"</tbody>",b:b+"</tbody>",inT,outT}}
function renderMq(){const f=mqFilter(),on=!!f;$("mqRes").style.display=on?"flex":"none";
  if(on){["moPart","mbDealers","mbWfnWarn","mbFirst","mbNewBox"].forEach(i=>{const e=$(i);if(e)e.style.setProperty("display","none","important")});
    const t=mqTables(f);$("mqIn").innerHTML=t.a;$("mqOut").innerHTML=t.b;$("mqInH").textContent="In Medicine · "+f.lab;$("mqOutH").textContent="Out Medicine · "+f.lab;$("mqPdf").hidden=!f.inn.length&&!f.out.length}
  else if(mqWasOn){["moPart","mbDealers","mbWfnWarn","mbFirst","mbNewBox"].forEach(i=>{const e=$(i);if(e)e.style.removeProperty("display")});$("vMed").querySelector("nav.tabs").style.display="";mqWasOn=false;renderMedOut()}
  if(on)mqWasOn=true}
// v1.26.6 fix: only undo the search hiding once, then put back the In / Out tab view (before, Out Medicine and dealers both showed)
function mqPdf(tt){const t=typeof tt==="function"?tt:(m,e)=>toast("mqToast",m,e),f=mqFilter();if(!f){t("Write a name or pick dates first.",true);return}if(!f.inn.length&&!f.out.length){t("Nothing found.",true);return}
  const x=mqTables(f,1),ds=[...f.inn,...f.out].map(x=>x.date).filter(Boolean).sort();
  const tb=(f.inn.length?`<thead><tr><th colspan="8" style="text-align:left">In Medicine</th></tr></thead>`+x.a:"")+(f.out.length?(f.inn.length?"<tr><td colspan=\"8\" style=\"border:0;height:10px\"></td></tr>":"")+`<thead><tr><th colspan="8" style="text-align:left">Out Medicine</th></tr></thead>`+x.b:"");
  return billPdf({title:(f.out.length&&!f.inn.length?"Out Medicine":"In Medicine")+(f.q?" - "+f.q:""),info:[[f.q?"Search":"Dates chosen",f.q||f.lab],["Dates",ds.length?dmy(ds[0])+" to "+dmy(ds[ds.length-1]):"..."],["Report Date",dmy(todayISO())]],
    table:tb.replace(/<\/?tbody>/g,""),sum:[["In Medicine","Rs "+F(Math.round(x.inT))+" · "+F(f.inn.length)],["Out Medicine","Rs "+F(Math.round(x.outT))+" · "+F(f.out.length)]].filter(r=>r[0]==="In Medicine"?f.inn.length:f.out.length),file:(f.out.length&&!f.inn.length?"Out Medicine - ":"In Medicine - ")+f.file,fit:1},t)}
function renderMedOut(){
  const out=mbPart==="out";$("mbTabIn").setAttribute("aria-selected",!out);$("mbTabOut").setAttribute("aria-selected",out);
  $("moPart").style.display=out?"flex":"none";["mbDealers","mbWfnWarn"].forEach(i=>{const e=$(i);if(e){if(out)e.style.setProperty("display","none","important");else e.style.removeProperty("display")}});
  if(out){$("mbFirst").style.display="none";$("mbNewBox").style.display="none"}else{$("mbFirst").style.display="";$("mbNewBox").style.display=""}
  $("moAllT").textContent=(medouts.length?"– ":"")+rs(moTot());
  sugData.moTo=[...new Set(medouts.map(x=>x.to).filter(Boolean))].sort();
  const dot=v=>v?esc(v):"...",list=medouts.slice().sort(byDate);
  let h="<thead><tr><th>Date</th><th>Medicine Name</th><th>Traditional Name</th><th>Quantity</th><th>To</th><th style='text-align:right'>Rate</th><th style='text-align:right'>Total Price</th></tr></thead><tbody>";
  h+=list.map(x=>`<tr data-mo="${esc(x.id)}"${moEdit===x.id?' class="editing"':""}><td class="num">${dmy(x.date)}</td><td>${dot(x.name)}</td><td>${dot(x.trad)}</td><td>${dot(x.qty)}</td><td>${dot(x.to)}</td><td class="num amt">${x.rate?F(x.rate):"..."}</td><td class="num amt">${x.price?F(x.price):"..."}</td></tr>`).join("");
  h+=list.length?`<tr class="tot"><td colspan="6">Total (Rs) · ${F(list.length)} entr${list.length>1?"ies":"y"}</td><td class="num amt">${F(moAllTot())}</td></tr>`:`<tr><td colspan="7" class="empty">No out medicine yet.</td></tr>`;
  $("moTable").innerHTML=h+"</tbody>";$("moPdf").hidden=!list.length;
  renderMq();
}
function moPdf(tt){const t=typeof tt==="function"?tt:(m,e)=>toast("moPdfToast",m,e),list=medouts.slice().sort(byDate);if(!list.length){t("No out medicine yet.",true);return}
  const dot=v=>v?esc(v):"...",ds=list.map(x=>x.date).filter(Boolean).sort();
  let h=`<thead><tr><th>Sr</th><th>Date</th><th>Medicine Name</th><th>Traditional Name</th><th>Quantity</th><th>To</th><th class="r">Rate</th><th class="r">Total Price</th></tr></thead><tbody>`;
  h+=list.map((x,i)=>`<tr><td>${i+1}</td><td>${dmy(x.date)}</td><td>${dot(x.name)}</td><td>${dot(x.trad)}</td><td>${dot(x.qty)}</td><td>${dot(x.to)}</td><td class="r">${x.rate?F(x.rate):"..."}</td><td class="r">${x.price?F(x.price):"..."}</td></tr>`).join("");
  h+=`<tr class="bt"><td colspan="7">Total (Rs)</td><td class="r">${F(moAllTot())}</td></tr>`;
  return billPdf({title:"Out Medicine",info:[["Dates",ds.length?dmy(ds[0])+" to "+dmy(ds[ds.length-1]):"..."],["Report Date",dmy(todayISO())]],table:h+"</tbody>",sum:[["Entries",F(list.length)],["Total","Rs "+F(Math.round(moAllTot()))]],file:"Out Medicine - "+dmy(todayISO()).replace(/\//g,"-"),fit:1},t)}
function smFill(x){$("smDate").value=x?x.date:todayISO();["Name","Trad","Qty","Party"].forEach(f=>$("sm"+f).value=x&&x[f.toLowerCase()]||"");$("smCancel").hidden=$("smDel").hidden=!x;$("smDelBox").hidden=true}
function smTable(k,ed){const dot=v=>v?esc(v):"...",L=smList(k),seen=+(localStorage.getItem("hp-smseen")||0),nw=x=>HPMODE==="farm"&&Date.parse(x.createdAt||0)>seen;
  let h=`<thead><tr><th>Date</th><th>Medicine Name</th><th>Traditional Name</th><th>Quantity</th><th>${k==="in"?"From":"To"}</th></tr></thead><tbody>`;
  h+=L.map(x=>`<tr${ed?` data-sm="${esc(x.id)}"`:""}${nw(x)?' class="smnew"':""}><td class="num">${dmy(x.date)}${nw(x)?' <b class="smnw">New</b>':""}</td><td>${dot(x.name)}</td><td>${dot(x.trad)}</td><td>${dot(x.qty)}</td><td>${dot(x.party)}</td></tr>`).join("");
  return h+(L.length?`<tr class="tot"><td colspan="5">${F(L.length)} entr${L.length>1?"ies":"y"}</td></tr>`:`<tr><td colspan="5" class="empty">Nothing yet.</td></tr>`)+"</tbody>"}
function srOpenEl(id){const el=$(id);if(!el)return;if(!el.offsetParent){const v=$(/^sm/.test(id)?"vSupMed":"vDaily"),c=v&&v.querySelector(".hphb:not(.on) .hpch");if(c)c.click()}setTimeout(()=>{el.scrollIntoView({behavior:"smooth",block:"center"});try{el.focus({preventScroll:true})}catch(e){}},80)}
function srGo(id){const x=supnotes.find(y=>y.id===id);if(!x||!flock)return;
  if(/Medicine/.test(x.kind)){smShow(true);smKind=/Out/.test(x.kind)?"out":"in";smEdit=null;smFill(null);$("smDate").value=x.date;renderSupMed();srOpenEl("smName");return}
  smShow(false);const day=Math.round((Date.parse(x.date+"T12:00:00")-Date.parse(flock.start+"T12:00:00"))/864e5)+1,d=days.find(y=>y.day===day);
  if(d&&day!==nextDay()){editDay=d.day;fillForm(d);toast("toast","دن "+d.day+" ("+dmy(x.date)+") کھل گیا: لکھ کر محفوظ کریں")}
  render();srOpenEl(x.kind==="In Feed"?"iIn":x.kind==="Out Feed"?"iOut":"iFDay")}
function renderSupRem(){try{
  const mine=supnotes.filter(x=>!flockId||!x.flock||x.flock===flockId).sort((a,b)=>(b.createdAt||"").localeCompare(a.createdAt||""));
  if(HPMODE==="sup"){let box=$("srBox");if(!box){box=document.createElement("div");box.id="srBox";box.hidden=true;box.addEventListener("click",srDone)}const open=mine.filter(x=>!x.done);const bn=document.querySelector(".hpsupb");if(bn){if(bn.nextElementSibling!==box)bn.after(box)}else if(box.parentElement!==$("vDaily"))$("vDaily").prepend(box);
    box.innerHTML=open.map(x=>`<div class="sritem"><div class="h">🔔 فارم یاد دلا رہا ہے</div><div class="m">${srHtml(x)}</div>${x.note||x.createdAt?`<div class="d" dir="ltr">${x.note?"Note: "+esc(x.note)+" · ":""}sent ${esc(srTime(x.createdAt))}</div>`:""}<div class="srrow"><button type="button" class="srgo" data-srgo="${esc(x.id)}">✏ ابھی لکھیں</button><button type="button" data-srdone="${esc(x.id)}">${(SRT[x.kind]||[0,"✓ ہو گیا"])[1]}</button></div></div>`).join("");box.hidden=!open.length;return}
  if(HPMODE!=="farm")return;
  let h=`<thead><tr><th>Sent</th><th>What</th><th>Date</th><th>Note</th><th>Status</th></tr></thead><tbody>`;
  h+=mine.length?mine.map(x=>`<tr><td class="num">${esc(srTime(x.createdAt))}</td><td>${esc(x.kind)}</td><td class="num">${dmy(x.date)}</td><td>${x.note?esc(x.note):"..."}</td><td>${x.done?`<b class="srok">✓ Done ${esc(srTime(x.doneAt))}</b>`:`<b class="srwait">⏳ Waiting</b>`}${canWrite?` <button type="button" class="srdel" data-srdel="${esc(x.id)}" title="Delete">✕</button>`:""}</td></tr>`).join(""):`<tr><td colspan="5" class="empty">No reminders yet.</td></tr>`;
  $("srList").innerHTML=h+"</tbody>";$("srOpen").hidden=!canWrite;
}catch(e){}}
function srPick(k){srKind=k;document.querySelectorAll("#srKinds button").forEach(b=>b.classList.toggle("on",b.dataset.k===k))}
function srText(){const d=$("srDate").value,n=$("srNote").value.trim();return "🔔 یاد دہانی: "+(d?dmy(d):"")+" کی "+srUr(srKind)+" کی اینٹری ایپ میں کریں"+(n?"\n"+n:"")}
function renderSupMed(){renderSupRem();try{
  if(HPMODE==="sup"){const i=smList("in"),o=smList("out"),all=[...i,...o].sort(byDate);
    const en=n=>F(n)+(n===1?" entry":" entries");$("smInN").textContent=en(i.length);$("smOutN").textContent=en(o.length);$("smLast").textContent=all.length?dmy(all[all.length-1].date).slice(0,5):"...";
    $("smTabIn").setAttribute("aria-selected",smKind==="in");$("smTabOut").setAttribute("aria-selected",smKind==="out");
    $("smTitle").textContent=(smEdit?"Edit ":"")+(smKind==="in"?"In Medicine":"Out Medicine");$("smPartyL").textContent=smKind==="in"?"From (dealer / farm)":"To (which farm / person)";$("smParty").placeholder=smKind==="in"?"e.g. Dr Umair":"e.g. Kunjah Farm";
    $("smTabIn2").innerHTML=smTable("in",1);$("smTabOut2").innerHTML=smTable("out",1);
    const u=k=>[...new Set(supmeds.map(x=>x[k]).filter(Boolean))].sort();sugData.smName=u("name");sugData.smTrad=u("trad");sugData.smQty=u("qty");sugData.smParty=u("party");return}
  if(HPMODE!=="farm")return;
  $("svMedIn").innerHTML=smTable("in");$("svMedOut").innerHTML=smTable("out");
  const seen=+(localStorage.getItem("hp-smseen")||0),nw=supmeds.filter(x=>x.kind!=="ladv"&&(!x.flock||x.flock===flockId)&&Date.parse(x.createdAt||0)>seen),bx=$("smBox");
  if(nw.length&&!supView){const last=nw.map(x=>x.createdAt).sort().pop(),d=new Date(last);bx.querySelector("b").textContent=(supInfo.name||"سپروائزر")+" نے میڈیسن کی "+nw.length+" نئی اینٹری"+(nw.length>1?"اں":"")+" بھیجی ہیں";
    bx.querySelector("small").textContent=dmy(last.slice(0,10))+" · "+d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});bx.hidden=false}else bx.hidden=true;
}catch(e){}}
function smShow(on){smOn=on;setTimeout(renderSupRem,0);$("vSupMed").style.display=on?"flex":"none";$("vDaily").style.display=on?"none":"contents";$("smNavD").classList.toggle("on",!on);$("smNavM").classList.toggle("on",on);if(on){smFill(null);renderSupMed()}scrollTo(0,0)}
function renderMed(){
  const wrap=$("mbDealers"), ds=[MB_WFN,MB_STORE,...dealers.slice().sort((a,b)=>(a.seq||0)-(b.seq||0))];
  {const nw=medbuys.filter(x=>x.dealer===MB_WFN.id).length;let wb=$("mbWfnWarn");if(!wb){wb=document.createElement("div");wb.id="mbWfnWarn";wb.className="wfnwarn";wb.setAttribute("role","status");wrap.before(wb);wb.addEventListener("click",()=>{mbOpen=MB_WFN.id;mbApplyOpen();wrap.querySelector(".mbsec.wfn").scrollIntoView({behavior:"smooth",block:"start"})})}
   wb.hidden=!nw;wb.textContent="⚠ "+nw+" medicine"+(nw>1?"s":"")+" waiting for source"}
  wrap.querySelectorAll(".mbsec").forEach(el=>{if(!ds.some(d=>d.id===el.dataset.dealer))el.remove()});
  ds.forEach(d=>{let el=wrap.querySelector(`.mbsec[data-dealer="${d.id}"]`);if(!el){el=dealerSection(d)}wrap.appendChild(el)});
  const all=medbuys.slice().sort(byDate), dot=v=>v?esc(v):"...", sum=l=>r2(l.reduce((a,x)=>a+(x.price||0),0));
  ds.forEach(d=>{
    const el=wrap.querySelector(`.mbsec[data-dealer="${d.id}"]`), list=all.filter(x=>x.dealer===d.id), isSt=d.id===MB_STORE.id, EL=mbElec(d), esl=EL?elSp(d):[], tot=isSt?storeTot():EL?r2(esl.reduce((a,x)=>a+(x.amount||0),0)):sum(list);
    el.classList.toggle("elec",EL);if(EL){const ed=el.querySelector('[data-f="edate"]');if(ed&&!ed.value)ed.value=todayISO()}el.querySelectorAll(".legend").forEach(g=>{if(/Double-tap/.test(g.textContent))g.style.display=EL?"none":""});
    const isM0=isSt&&stMan(),isM=isM0&&!window.stShowRP;if(isSt){const rb=el.querySelector(".strpb");if(rb){rb.hidden=!isM0;rb.textContent=window.stShowRP?"ریٹ چھپائیں":"ریٹ دیکھیں";rb.classList.toggle("on",!!window.stShowRP)}el.classList.toggle("stman",isM0);const sb=el.querySelector('[data-act="stman"]');if(sb){sb.textContent="Manual: "+(isM0?"On ✓":"Off");sb.classList.toggle("on",isM0);sb.disabled=!canWrite}el.querySelector(".stmnote").textContent=isM0?"One total written by you. Rate / Total of lines hidden (kept).":"Each line has Rate and Total. Section total = sum of lines.";}
    if(isSt){const inp=el.querySelector('[data-f="stot"]');if(document.activeElement!==inp)inp.value=mbStore&&mbStore.total?F(mbStore.total):"";
      el.querySelector(".mbsum").textContent=mbStore&&mbStore.total?"":"No Store Total written yet.";el.querySelector(".mbsum").hidden=!!(mbStore&&mbStore.total);}
    el.querySelector(".mbdname").textContent=(mbEdit[d.id]?"Edit · ":"")+d.name+(EL?" (Electrician)":"");el.querySelector(".mbdtot").textContent=rs(tot);
    const isW=d.id===MB_WFN.id,mvOk=isW&&canWrite;
    const sf=!isW&&mbSelf(d),nt=mbNoTrad(d),sl=el.querySelector("[data-srcl]"),tl=el.querySelector("[data-tradl]");if(sl){if(sf)sl.style.removeProperty("display");else sl.style.setProperty("display","none","important")}if(tl){if(nt)tl.style.setProperty("display","none","important");else tl.style.removeProperty("display")}
    const sr=el.querySelector("[data-srcrow]");if(sr){if(isSt)sr.remove();else{const sb=sr.querySelector(".srctog");sb.textContent="Source column: "+(sf?"On ✓":"Off");sb.classList.toggle("on",sf);sb.disabled=!canWrite;const nb=sr.querySelector('[data-act="nmtog"]');if(nb){const on=!!d.nomed;nb.textContent="⚡ Electrician: "+(on?"On ✓":"Off");nb.classList.toggle("on",on);nb.disabled=!canWrite}const bi=sr.querySelector(".mbbtnin");if(bi){if(document.activeElement!==bi)bi.value=d.btn||"";bi.placeholder=String(d.name||"").trim().split(/\s+/)[0]||"...";bi.disabled=!canWrite}}}
    let h=`<thead><tr><th>Date</th><th>Medicine Name</th>${nt?"":"<th>Traditional Name</th>"}${sf?"<th>Source</th>":""}<th>Quantity</th>${isM?"":`<th class="amt">Rate</th><th class="amt">Total Price</th>`}${mvOk?"<th></th>":""}</tr></thead><tbody>`;
    h+=list.map(x=>`<tr data-mb="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="w"><div>${esc(x.name)}${x.mat?' <span class="mattag">Material</span>':""}</div></td>${nt?"":`<td class="w"><div>${dot(x.trad)}</div></td>`}${sf?`<td class="w"><div>${dot(x.src)}</div></td>`:""}<td class="w"><div>${dot(x.qty)}</div></td>${isM?"":`<td class="num amt">${x.rate?F(x.rate):"..."}</td><td class="num amt">${x.price?F(x.price):"..."}</td>`}${mvOk?`<td><button type="button" class="wfnmv" data-mv="${esc(x.id)}">↪ Move</button></td>`:""}</tr>`).join("");
    h+=(list.length||(isSt&&tot))?`<tr class="tot"><td colspan="${(isM?3:5)+(sf?1:0)-(nt?1:0)}">Total (Rs) · ${esc(d.name)}</td><td class="num amt">${isSt&&!tot?"...":F(tot)}</td>${mvOk?"<td></td>":""}</tr>`:`<tr><td colspan="${(isM?4:6)+(sf?1:0)-(nt?1:0)+(mvOk?1:0)}" class="empty">${isW?"Nothing waiting.":d.id===MB_STORE.id?"No store medicine yet.":"No medicine from this dealer yet."}</td></tr>`;
    if(EL){h=`<thead><tr><th>Date</th><th>Description</th><th>Qty</th><th class="amt">Amount (Rs)</th></tr></thead><tbody>`+esl.map(x=>`<tr><td class="num">${dmy(x.date)}</td><td class="w dsc"><div>${dot(x.desc)}</div></td><td class="w"><div>${dot(x.qty)}</div></td><td class="num amt">${x.amount?F(x.amount):"..."}</td></tr>`).join("")+(esl.length?`<tr class="tot"><td colspan="3">Total (Rs) · ${esc(d.name)}</td><td class="num amt">${F(tot)}</td></tr>`:`<tr><td colspan="4" class="empty">No General Spendings entry with Counterpart "${esc(d.name)}" yet.</td></tr>`)}
    el.querySelector(".mbtab").innerHTML=h+"</tbody>";
    const ed=!!mbEdit[d.id];el.querySelector('[data-act="cancel"]').hidden=el.querySelector('[data-act="del"]').hidden=!ed;el.querySelector('[data-act="save"]').disabled=!canWrite;
  });
  $("mbAll").textContent=rs(r2(storeTot()+sum(all.filter(mbCounted))-moTot()));renderMedOut();$("mbDCount").textContent=F(dealers.length);$("mbCount").textContent=F(all.length);
  $("mbFirst").hidden=!$("mbNewBox").hidden;$("mbFirstNote").hidden=dealers.length>0;mbApplyOpen();
  const uniq=k=>[...new Set(all.map(x=>x[k]).filter(Boolean))].sort();
  sugData.mbName=uniq("name");sugData.mbTrad=uniq("trad");sugData.mbQty=uniq("qty");sugData.mbSrc=uniq("src");
}
async function srDone(e){const g=e.target.closest("[data-srgo]");if(g){srGo(g.dataset.srgo);return}const b=e.target.closest("[data-srdone]");if(!b)return;b.disabled=true;
  const {id,...old}=supnotes.find(x=>x.id===b.dataset.srdone)||{};if(!id){b.disabled=false;return}const ok=await write(db.doc("supnote/"+id),{...old,done:true,doneAt:new Date().toISOString()});if(!ok)b.disabled=false}
function fitMed(){["iMedD","iMedN"].forEach(id=>fitTA($(id)))}
