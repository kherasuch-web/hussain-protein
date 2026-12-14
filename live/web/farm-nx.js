/* farm-nx.js - v1.26.89 (her 2026-12-14):
   1) "اگلا فلاک" also for In Feed, Medicine (dealer In) and Supervisor Advance - same farms as General Spendings (nfOn).
      Kept OUT of this flock (store, cost, dealer total, Main, بقایا list, Usage stock, salary advance); moved into the new flock when it starts.
   2) Salary paid: each Final Salary block (labour/supervisor + each الگ person) gets "✓ تنخواہ دے دی" -> Date, Amount, Via. Totals unchanged. */
let fdNx=[],fdNxOn=false,mbNx=[],mbNxOn={},suNx=[],suNxOn=false,nxBusy=false;
const nxIsF=x=>x.nextFl&&x.kind==="in";
function nxF(){fdNx=feeds.filter(nxIsF);feeds=feeds.filter(x=>!nxIsF(x));nxMove()}
function nxM(){mbNx=medbuys.filter(x=>x.nextFl);medbuys=medbuys.filter(x=>!x.nextFl);nxMove()}
function nxS(){suNx=sups.filter(x=>x.nextFl&&x.type!=="break");sups=sups.filter(x=>!x.nextFl);nxMove()}
function nxTog(b,on){if(!b)return;b.textContent=on?"On":"Off";b.className=on?"save":"ghost";b.setAttribute("aria-pressed",on)}
function nxTab(L,h2,cell,unit){const tot=Math.round(L.reduce((a,x)=>a+(+(x.price??x.amount)||0),0));
  return `<thead><tr><th>Date</th><th>${h2}</th><th class="amt">Rs</th></tr></thead><tbody>`+L.map(x=>{const [m,s]=cell(x),v=x.price??x.amount;return `<tr data-nxid="${esc(x.id)}"><td class="num">${dmy(x.date)}</td><td class="w"><div>${m}</div>${s?`<div class="nxsub">${s}</div>`:""}</td><td class="num amt">${v?F(v):"..."}</td></tr>`}).join("")+`<tr class="tot"><td colspan="2">Total · ${unit(L)}</td><td class="num amt">${F(tot)}</td></tr></tbody>`}
const nxEnt=L=>F(L.length)+" entr"+(L.length>1?"ies":"y");
function nxBoxEl(id,after){let b=$(id);if(!b&&after){b=document.createElement("section");b.id=id;b.className="card nxbox";b.hidden=true;b.innerHTML=`<h2 class="en">Next Flock · <span class="ur">اگلا فلاک</span></h2><div class="tablewrap"><table class="fdt nxt"></table></div>`;after.after(b)}return b}
function nxRowEl(id,bid,beforeEl){let r=$(id);if(!r&&beforeEl){r=document.createElement("div");r.className="frow";r.id=id;r.hidden=true;r.innerHTML=`<span class="ur">اگلا فلاک</span><button class="ghost" id="${bid}" type="button" aria-pressed="false" style="min-width:110px">Off</button>`;beforeEl.before(r)}return r}
/* ---- In Feed ---- */
function nxDrawF(){const form=$("fdSave")&&$("fdSave").closest(".row");const r=nxRowEl("fdNxRow","fdNx",form);if(!r)return;
  const ed=fdEdit?(feeds.find(x=>x.id===fdEdit)||fdNx.find(x=>x.id===fdEdit)):null,k=ed?ed.kind:fdKind;
  r.hidden=!nfOn()||!canWrite||k!=="in";nxTog($("fdNx"),fdNxOn);
  const b=nxBoxEl("fdNxBox",$("fdSave").closest("section"));const L=dateOrder(fdNx);b.hidden=!nfOn()||!L.length||fdKind!=="in";if(b.hidden)return;
  b.querySelector("table").innerHTML=nxTab(L,"Bags · Type",x=>[F(x.bags)+(x.type?" · "+esc(x.type):""),esc([x.name,x.loc].filter(Boolean).join(" · "))],L=>F(r2(L.reduce((a,x)=>a+(+x.bags||0),0)))+" bags")}
document.addEventListener("click",e=>{if(e.target.id==="fdNx"){fdNxOn=!fdNxOn;nxDrawF();return}
  const tr=e.target.closest("#fdNxBox tr[data-nxid]");if(!tr)return;const x=fdNx.find(y=>y.id===tr.dataset.nxid);if(!x||!canWrite)return;
  fdEdit=x.id;fdFill(x);toast("fdToast","Editing: change and Save, or Delete.");renderFeed();$("fdDate").scrollIntoView({behavior:"smooth",block:"center"})});
/* ---- Medicine (each dealer) ---- */
function nxDrawM(){document.querySelectorAll("#mbDealers .mbsec").forEach(el=>{const k=el.dataset.dealer,d=dealers.find(x=>x.id===k);
  const sv=el.querySelector('[data-act="save"]');if(!sv)return;let r=el.querySelector(".mbnxrow");
  if(!r){r=document.createElement("div");r.className="frow mbf mbnxrow";r.hidden=true;r.innerHTML=`<span class="ur">اگلا فلاک</span><button class="ghost" type="button" data-act="nxtog" aria-pressed="false" style="min-width:110px">Off</button>`;sv.closest(".row").before(r)}
  const ok=!!d&&nfOn()&&!mbElec(d);r.hidden=!ok||!canWrite;nxTog(r.querySelector("button"),!!mbNxOn[k]);
  let b=el.querySelector(".mbnxbox");if(!b){b=document.createElement("div");b.className="nxbox mbnxbox";b.hidden=true;b.innerHTML=`<h2 class="en">Next Flock · <span class="ur">اگلا فلاک</span></h2><div class="tablewrap"><table class="fdt nxt"></table></div>`;el.querySelector(".mbtab").closest(".tablewrap").after(b)}
  const L=ok?dateOrder(mbNx.filter(x=>x.dealer===k)):[];b.hidden=!L.length;if(b.hidden)return;
  b.querySelector("table").innerHTML=nxTab(L,"Medicine · Qty",x=>[esc(x.name)+(x.qty?" · "+esc(x.qty):""),x.trad&&!mbNoTrad(d)?esc(x.trad):""],nxEnt)})}
document.addEventListener("click",e=>{const tg=e.target.closest('#mbDealers [data-act="nxtog"]');const el=e.target.closest("#mbDealers .mbsec");if(!el)return;const k=el.dataset.dealer;
  if(tg){e.stopPropagation();mbNxOn[k]=!mbNxOn[k];nxDrawM();return}
  const tr=e.target.closest(".mbnxbox tr[data-nxid]");if(tr){e.stopPropagation();const x=mbNx.find(y=>y.id===tr.dataset.nxid);if(!x||!canWrite)return;mbEdit[k]=x.id;el._fill(x);mbNxOn[k]=true;const t=el.querySelector(".toast");if(t){t.textContent="Editing: change and Save, or Delete.";t.classList.remove("err")}renderMed();el.scrollIntoView({behavior:"smooth"});return}
  if(e.target.closest('tr[data-mb],[data-act="cancel"]'))mbNxOn[k]=false},true);
/* ---- Supervisor Advance ---- */
function nxDrawS(){const r=nxRowEl("suNxRow","suNx",$("suSave")&&$("suSave").closest(".row"));if(!r)return;r.hidden=!nfOn()||!canWrite;nxTog($("suNx"),suNxOn);
  const b=nxBoxEl("suNxBox",$("suSave").closest("section"));const L=dateOrder(suNx);b.hidden=!nfOn()||!L.length;if(b.hidden)return;
  b.querySelector("table").innerHTML=nxTab(L,"Counterpart · Via",x=>[esc(x.cp||""),esc(x.via||"")],nxEnt)}
document.addEventListener("click",e=>{if(e.target.id==="suNx"){suNxOn=!suNxOn;nxDrawS();return}
  const tr=e.target.closest("#suNxBox tr[data-nxid]");if(!tr)return;const x=suNx.find(y=>y.id===tr.dataset.nxid);if(!x||!canWrite)return;
  suEdit=x.id;suFill(x);toast("suToast","Editing: change and Save, or Delete.");renderSup();$("suDate").scrollIntoView({behavior:"smooth",block:"center"})});
{const w=(n,f)=>{const o=window[n];if(typeof o!=="function")return;window[n]=function(){const r=o.apply(this,arguments);try{f()}catch(e){console.log("nx",e&&e.message)}return r}};
  w("renderFeed",nxDrawF);w("renderMed",nxDrawM);w("renderSup",nxDrawS);}
/* ---- move into the new flock (farm phone, like nfMove) ---- */
const nxNm=s=>String(s||"").trim().toLowerCase();
function nxMove(){try{if(nxBusy||!nfOn()||!canWrite||HPMODE!=="farm"||!db)return;const live=h1Flock||liveFlock;if(!live||!allFlocks.some(f=>f.id===live))return;
  const mv=[];["feedlog","medbuy","supervisor"].forEach(c=>(RAW[c]||[]).forEach(x=>{if(x.nextFl&&x.flock&&x.flock!==live&&(c!=="feedlog"||x.kind==="in"))mv.push([c,x])}));if(!mv.length)return;
  nxBusy=true;(async()=>{const now=new Date().toISOString(),fl=y=>(y.flock||legacyFlock||h1Flock||liveFlock);
    for(const [c,x] of mv){try{const {id,...d}=x;const o={...d,flock:live,nextFl:false,nextFrom:x.flock,updatedAt:now};
      if(c==="medbuy"){const od=(RAW.dealers||[]).find(y=>y.id===x.dealer),L=(RAW.dealers||[]).filter(y=>y.shed==="s1"&&!/^prevstore/.test(y.id)&&fl(y)===live);
        let nd=od?L.find(y=>nxNm(y.name)===nxNm(od.name)):null;
        if(!nd&&od){const did="nxd"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),{id:_i,...dd}=od;nd={...dd,flock:live,seq:L.reduce((m,y)=>Math.max(m,y.seq||0),0)+1,createdAt:now};await db.doc("dealers/"+did).set(nd);nd.id=did;(RAW.dealers=RAW.dealers||[]).push(nd)}
        o.dealer=nd?nd.id:MB_WFN.id}
      if(c==="supervisor")o.seq=Date.now()%1e7;
      await db.doc(c+"/"+id).set(o)}catch(e){console.log("nxMove",e&&e.message)}}
  })().finally(()=>{nxBusy=false})}catch(e){nxBusy=false}}
/* ---- Salary paid (per Final Salary block) ---- */
const SPV=["Cash","EasyPaisa","Jazz Cash","Bank"];let spEd=null;
function spBlocks(){const people=sals.filter(x=>x.kind==="person"),own=people.filter(saOwn),lab=people.filter(x=>!saOwn(x));
  const X=saX(),tSal=r2(lab.reduce((a,x)=>a+saTotal(x),0)),gross=Math.round(tSal+(X.caching||0)+saFeedCalc().amt+(X.birdfee||0)),net=Math.round(gross-saSupAdv())+(sxOn()?sxTot():0);
  const sc=suCps.find(c=>c.role==="sup"),sp=people.find(x=>x.post==="sup");
  const B=[{k:"lab",nm:(sp&&sp.name)||(sc&&sc.name)||"Supervisor",net}];own.forEach(x=>B.push({k:x.id,nm:x.name,net:Math.round(saTotal(x)-saOwnAdv(x.id))}));return B}
const spPays=k=>dateOrder(sals.filter(x=>x.kind==="spay"&&x.blk===k));
function spDraw(){let box=$("spayBox");const fin=$("saFinal");if(!fin)return;if(!box){box=document.createElement("div");box.id="spayBox";fin.closest(".tablewrap").after(box)}
  const people=sals.filter(x=>x.kind==="person");box.style.display=people.length?"":"none";if(!people.length){box.innerHTML="";return}const rw=canWrite||salRW(),B=spBlocks(),many=B.length>1;
  box.innerHTML=B.map(b=>{const L=spPays(b.k),paid=Math.round(L.reduce((a,x)=>a+(+x.amount||0),0)),left=b.net-paid,nm=many?" · "+esc(b.nm):"";
    const f=spEd&&spEd.blk===b.k?spEd:null;
    return `<div class="spay" data-blk="${esc(b.k)}">${L.map(x=>`<div class="spline" data-spid="${esc(x.id)}">✓ <bdi class="ur">دی گئی</bdi>${nm} · ${dmy(x.date)} · Rs ${F(x.amount)}${x.via?" · "+esc(x.via):""}</div>`).join("")}
      ${L.length&&left>0?`<div class="spleft"><bdi class="ur">باقی</bdi> Rs ${F(left)}</div>`:""}
      ${f?`<div class="spform"><div class="row" style="gap:8px"><label style="flex:1">Date<input type="date" class="txt" data-sp="date" value="${esc(f.date)}"></label><label style="flex:1">Amount (Rs)<input class="txt" inputmode="decimal" data-sp="amt" value="${f.amount??""}"></label></div>
        <label class="ckl">Via<span class="ckseg en" id="spVia_${esc(b.k)}" data-v="${esc(f.via||"")}">${SPV.map(v=>`<button type="button" data-v="${v}"${f.via===v?' class="on"':""}>${v}</button>`).join("")}</span></label>
        <div class="row"><button class="save" type="button" data-spa="save">Save</button><button class="ghost" type="button" data-spa="cancel">Cancel</button>${f.id?'<button class="ghost" type="button" data-spa="del" style="color:#b42318">Delete</button>':""}</div></div>`
      :rw?`<button class="ghost spbtn" type="button" data-spa="new">${L.length?'+ <bdi class="ur">اور ادائیگی</bdi>':'✓ <bdi class="ur">تنخواہ دے دی</bdi>'}${nm}</button>`:""}</div>`}).join("")+'<div class="toast" id="spToast" role="status"></div>'}
document.addEventListener("click",async e=>{const bx=e.target.closest("#spayBox .spay");if(!bx)return;const k=bx.dataset.blk,rw=canWrite||salRW();if(!rw)return;
  const ln=e.target.closest("[data-spid]");if(ln){const x=sals.find(y=>y.id===ln.dataset.spid);if(x){spEd={...x};spDraw()}return}
  const a=e.target.closest("[data-spa]");if(!a)return;const act=a.dataset.spa;
  if(act==="new"){const b=spBlocks().find(y=>y.k===k),L=spPays(k),left=b?b.net-Math.round(L.reduce((s,x)=>s+(+x.amount||0),0)):0;spEd={blk:k,date:todayISO(),amount:left>0?left:"",via:""};spDraw();return}
  if(act==="cancel"){spEd=null;spDraw();return}
  if(!db)return;
  if(act==="del"&&spEd&&spEd.id){a.disabled=true;try{await db.doc("salary/"+spEd.id).delete();spEd=null;toast("spToast","Deleted.")}catch(er){toast("spToast","Could not delete.",true)}a.disabled=false;spDraw();return}
  if(act==="save"){const date=bx.querySelector('[data-sp="date"]').value,amount=mNum(bx.querySelector('[data-sp="amt"]').value),via=($("spVia_"+k)||{dataset:{}}).dataset.v||"";
    if(!date||!amount){toast("spToast","Date and Amount are required.",true);return}
    const id=spEd&&spEd.id||("spy"+Date.now().toString(36)+Math.random().toString(36).slice(2,5)),now=new Date().toISOString();a.disabled=true;
    const ok=await write(db.doc("salary/"+id),{kind:"spay",blk:k,date,amount,via,shed:"s1",flock:fwFlock(),createdAt:spEd&&spEd.createdAt||now,updatedAt:now});a.disabled=false;
    if(ok){spEd=null;spDraw();toast("spToast","Saved: Rs "+F(amount))}else toast("spToast","Could not save. Please try again.",true)}});
{const o=window.renderSal;if(typeof o==="function")window.renderSal=function(){const r=o.apply(this,arguments);try{spDraw()}catch(e){console.log("spay",e&&e.message)}return r}}
/* salary PDF: paid lines after the totals */
function spPdfSum(){try{const B=spBlocks(),many=B.length>1,out=[];B.forEach(b=>{const L=spPays(b.k);if(!L.length)return;const paid=Math.round(L.reduce((a,x)=>a+(+x.amount||0),0));
  L.forEach(x=>out.push(["Paid"+(many?" · "+b.nm:"")+" ("+dmy(x.date)+(x.via?" · "+x.via:"")+")","Rs "+F(x.amount)]));if(b.net-paid>0)out.push(["Remaining"+(many?" · "+b.nm:""),"Rs "+F(b.net-paid)])});return out}catch(e){return []}}
