/* farm-late4.js - moved out of farm.html (code clean-up, part 2). Loaded at the same place as before. */
try{
(function(){
let cur=null,pick=null;const $=i=>document.getElementById(i),sh=$("wfnSheet");
const close=()=>{sh.hidden=true;cur=null};
window.wfnMove=function(id){const x=medbuys.find(y=>y.id===id);if(!x||!canWrite)return;cur=x;pick=null;
  $("wfnT").textContent=x.name+(x.qty?" · "+x.qty:"");$("wfnS").textContent=dmy(x.date)+" · Which dealer is it from?";
  const ds=dealers.slice().sort((a,b)=>(a.seq||0)-(b.seq||0));
  $("wfnList").innerHTML=ds.map(d=>`<button type="button" data-d="${esc(d.id)}">${esc(d.name)}</button>`).join("")+`<button type="button" class="nw" data-d="__new">+ New Dealer</button>`;
  $("wfnNewRow").hidden=true;$("wfnNew").value="";$("wfnRate").value=x.rate||"";delete $("wfnRate").dataset.rc;$("wfnPrice").value=x.price||"";$("wfnToast").textContent="";$("wfnGo").textContent="↪ Move";sh.hidden=false};
$("wfnList").addEventListener("click",e=>{const b=e.target.closest("[data-d]");if(!b)return;pick=b.dataset.d;$("wfnList").querySelectorAll("button").forEach(x=>x.classList.toggle("sel",x===b));
  $("wfnNewRow").hidden=pick!=="__new";if(pick==="__new")setTimeout(()=>$("wfnNew").focus(),50);
  $("wfnGo").textContent="↪ Move to "+(pick==="__new"?"new dealer":b.textContent)});
const autoT=()=>{const m=String(cur&&cur.qty||"").replace(/,/g,"").match(/\d+(\.\d+)?/),r=mNum($("wfnRate").value);if(m&&r)$("wfnPrice").value=String(Math.round(parseFloat(m[0])*r*100)/100)};
$("wfnRate").addEventListener("input",()=>{delete $("wfnRate").dataset.rc;autoT()});
/* v1.26.106: Total typed (Rate empty or auto) -> Rate = Total / quantity number (whole rupees), same as other medicine forms (Bagri) */
$("wfnPrice").addEventListener("input",()=>{const R=$("wfnRate");if(HPMODE==="sup"||!/گڑیانوال|bagri/i.test(typeof shedNm!=="undefined"?shedNm:""))return;if(R.value.trim()&&R.dataset.rc!=="1")return;
  const m=String(cur&&cur.qty||"").replace(/,/g,"").match(/\d+(\.\d+)?/),p=mNum($("wfnPrice").value);
  if(m&&parseFloat(m[0])>0&&p>0){R.value=String(Math.round(p/parseFloat(m[0])));R.dataset.rc="1"}else if(R.dataset.rc==="1")R.value=""});
sh.addEventListener("click",e=>{if(e.target.closest("[data-wclose]"))close()});
$("wfnGo").addEventListener("click",async()=>{const t=(m,er)=>{$("wfnToast").textContent=m;$("wfnToast").classList.toggle("err",!!er)};
  if(!cur||!db)return;if(!pick){t("Please choose the dealer.",true);return}
  const b=$("wfnGo");b.disabled=true;let did=pick;
  try{
    if(pick==="__new"){const name=$("wfnNew").value.trim();if(!name){t("Please write the dealer name.",true);b.disabled=false;return}
      const same=dealers.find(d=>d.name.toLowerCase()===name.toLowerCase());
      if(same)did=same.id;else{did="dl"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
        const ok=await write(db.doc("dealers/"+did),{name,src:false,seq:dealers.reduce((m,x)=>Math.max(m,x.seq||0),0)+1,shed:"s1",createdAt:new Date().toISOString()});if(!ok){t("Could not save. Please try again.",true);b.disabled=false;return}}}
    const {id,...r}=cur;const rate=mNum($("wfnRate").value)||null,price=mNum($("wfnPrice").value)||null;
    const ok=await write(db.doc("medbuy/"+id),{...r,dealer:did,rate,price,movedFrom:"wfn",updatedAt:new Date().toISOString()});
    if(!ok){t("Could not move. Please try again.",true);b.disabled=false;return}
    close();renderMed();
  }finally{b.disabled=false}});
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{(function(){const mq=matchMedia("(max-width:999px)");
function mv(){const b=document.getElementById("hpLogoBtn"),bar=document.querySelector(".hpbar"),row=document.getElementById("flRow");if(!b||!bar||!row)return;
 if(mq.matches&&!document.body.classList.contains("nobar")){if(b.parentElement!==bar)bar.insertBefore(b,bar.firstChild)}else if(b.parentElement!==row)row.insertBefore(b,row.firstChild)}
mq.addEventListener("change",mv);const go=()=>{mv();new MutationObserver(mv).observe(document.body,{attributes:true,attributeFilter:["class"]})};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();
}catch(e){setTimeout(()=>{throw e})}
;
try{/* v1.26.4: spendings lines opened from the day summary stay yellow until you leave Spendings */
(function(){let keep=new Set();
const apply=()=>{document.querySelectorAll("#vSpend tr[data-sp],#vSpend tr[data-su]").forEach(r=>{const k=(r.dataset.sp!=null?"sp:"+r.dataset.sp:"su:"+r.dataset.su);r.classList.toggle("hpkeep",keep.has(k))})};
window.hpKeepSet=ids=>{keep=new Set(ids);apply()};
const v=document.getElementById("vSpend");if(v)new MutationObserver(()=>{if(keep.size)apply()}).observe(v,{subtree:true,childList:true});
setInterval(()=>{if(keep.size&&v&&v.style.display==="none"){keep.clear();apply()}},500);
})();
}catch(e){setTimeout(()=>{throw e})}
;
try{
(function(){
const $=i=>document.getElementById(i);let DV=[],WV=[],dvAll=false,dvEd=null,wvSel=null,wvSure="";
const nv=v=>String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
const nowI=()=>new Date().toISOString();
const sd=d=>d?d.slice(8,10)+"/"+d.slice(5,7):"...";
const dn=id=>{const d=sdealers.find(x=>x.id===id);return d?d.name:"..."};
const dvL=()=>DV.filter(inF),wvL=()=>WV.filter(inF);
// v1.26.27: a waiting vehicle belongs ONLY to the NEWEST dealer-list line of that number+dealer, not to older lines
const own=(x,w)=>{const n=nv(x.veh);if(nv(w.veh)!==n||w.dealer!==x.dealer)return false;const S=dvL().filter(y=>nv(y.veh)===n&&y.dealer===x.dealer).sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0);return S[0]&&S[0].id===x.id};
// v1.26.39: each sale vehicle matches ONE list line (oldest open line of same number+dealer dated up to 1 day after the sale)
const d1=d=>{try{return new Date(Date.parse(d+"T00:00:00Z")+864e5).toISOString().slice(0,10)}catch(e){return d}};
const dvM=()=>{const S=new Set(),E=dvL().slice().sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);svehs.slice().sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0).forEach(v=>{const lim=d1(v.date),n=nv(v.veh);const e=E.find(x=>!S.has(x.id)&&x.dealer===v.dealer&&nv(x.veh)===n&&x.date<=lim);if(e)S.add(e.id)});return S};
const st=x=>{if(wvL().some(w=>own(x,w)))return"p";return dvM().has(x.id)?"s":"n"};
const tt=(id,m,e)=>{const b=$(id);b.textContent=m||"";b.classList.toggle("err",!!e)};
function opts(sel,keep){const v=keep!=null?keep:sel.value;sel.innerHTML='<option value="">Choose dealer</option>'+sdealers.slice().sort((a,b)=>(a.seq||0)-(b.seq||0)).map(d=>`<option value="${esc(d.id)}">${esc(d.name)}</option>`).join("");sel.value=v}
// which dealer list line matches this number (not yet in sale)
function look(veh){const n=nv(veh);if(!n)return null;const L=dvL().filter(x=>nv(x.veh)===n);return L.find(x=>st(x)==="n")||L.find(x=>st(x)!=="s")||null}
function check(){const c=$("wvChk");wvSure="";$("wvSave").textContent=wvSel?(mNum($("wvLoad").value)?"Save Load & Move to Sale":"Save Change"):"Save Empty Weight";
  if(wvSel){const v=$("wvVeh").value.trim(),m=v&&look(v),dl=$("wvDl").value;if(m&&dl&&dl!==m.dealer){c.className="wvchk bad";c.textContent="🔴 "+v+" belongs to "+dn(m.dealer)+", not "+dn(dl)+".";c.hidden=false}else c.hidden=true;return}
  const v=$("wvVeh").value.trim();if(!v){c.hidden=true;return}
  const m=look(v),dl=$("wvDl").value;
  if(m&&(!dl||dl===m.dealer)){c.className="wvchk ok";c.textContent="✅ This vehicle is from "+dn(m.dealer);c.hidden=false}
  else if(m){c.className="wvchk bad";c.textContent="🔴 "+v+" belongs to "+dn(m.dealer)+", not "+dn(dl)+".";c.hidden=false}
  else{c.className="wvchk bad";c.textContent="🔴 This number was NOT sent by any dealer. Add it in Dealer Vehicles first.";c.hidden=false}}
function render(){
  if(!$("dvTable"))return;
  opts($("dvDl"));opts($("wvDl"));
  const ord={p:0,n:1,s:2};let L=dvL().map(x=>({...x,_s:st(x)})).sort((a,b)=>(b.date>a.date?1:b.date<a.date?-1:0)||ord[a._s]-ord[b._s]);
  const lab={p:'<span class="stp lp">⚖ Load pending</span>',n:'<span class="stp wait">⏳ Not arrived</span>',s:'<span class="stp ok">✓ In Sale</span>'};
  const dvLast=L.filter(x=>x._s==="s").reduce((m,x)=>x.date>m?x.date:m,""),dvOld=L.filter(x=>x._s==="s"&&x.date!==dvLast).length;const L0=L;L=dvAll?L0:L0.filter(x=>x._s!=="s"||x.date===dvLast);
  $("dvTable").innerHTML='<thead><tr><th>Date</th><th>Vehicle No</th><th>Dealer</th><th>Status</th></tr></thead><tbody>'+(L.length?L.map((x,i)=>(i&&L[i-1].date!==x.date?'<tr class="hpgap"><td colspan="4"></td></tr>':'')+`<tr data-dv="${esc(x.id)}" class="${x._s==="s"?"dim":""}"><td class="num">${sd(x.date)}</td><td>${esc(x.veh)}</td><td>${esc(dn(x.dealer))}</td><td class="st ${x._s}">${lab[x._s]}</td></tr>`).join(""):'')+(dvOld?`<tr class="dvmore"><td colspan="4"><button type="button" class="ghost" id="dvAllB">${dvAll?"▲ Hide old vehicles":"▼ Show old vehicles ("+dvOld+")"}</button></td></tr>`:"")+"</tbody>";
  $("dvTable").parentElement.hidden=!L.length;const nOpen=L.filter(x=>x._s!=="s").length;$("dvCnt").textContent=nOpen+" waiting";$("dvCnt").hidden=!nOpen;
  const W=wvL().slice().sort((a,b)=>(a.createdAt||"")<(b.createdAt||"")?-1:1);
  $("wvTable").innerHTML='<thead><tr><th>Date</th><th>Vehicle No</th><th>Dealer</th><th class="amt">Empty (kg)</th><th class="amt">Load</th></tr></thead><tbody>'+(W.length?W.map(x=>`<tr data-wv="${esc(x.id)}" class="${wvSel===x.id?"sel":""}"><td class="num">${sd(x.date)}</td><td>${esc(x.veh)}</td><td>${esc(dn(x.dealer))}</td><td class="num amt">${F(x.empty)}</td><td class="lp">${wvSel===x.id?"writing...":canWrite&&!document.documentElement.classList.contains("hpro")?"tap to add":"pending"}</td></tr>`).join(""):'')+"</tbody>";$("wvTable").parentElement.hidden=!W.length;
  $("wvCnt").textContent=W.length;$("wvCnt").hidden=!W.length;
  sugData.dvVeh=[...new Set(L.filter(x=>x._s==="n").map(x=>x.veh))];
}
window.wvRender=render;
window.hpDvAll=()=>DV;window.hpWvAll=()=>WV;
window.hpDvOpen=(dl,date)=>dvL().filter(x=>x.dealer===dl&&x.date<=d1(date)&&st(x)==="n");
window.hpDvDel=async ids=>{let n=0;for(const id of ids){try{await db.doc("saledv/"+id).delete();DV=DV.filter(x=>x.id!==id);n++}catch(e){}}render();return n};
const _rs=renderSale;renderSale=function(){_rs.apply(this,arguments);try{render()}catch(e){}};
// dealer vehicle list
function dvFill(x){dvEd=x?x.id:null;$("dvDate").value=x?x.date:($("dvDate").value||todayISO());if(x)$("dvDl").value=x.dealer;$("dvVeh").value=x?x.veh:"";$("dvCancel").hidden=$("dvDel").hidden=!x;$("dvDel").textContent="Delete";$("dvSave").textContent=x?"Save Change":"Add Vehicle"}
$("dvSave").addEventListener("click",async()=>{if(!db||!canWrite)return;const date=$("dvDate").value,dl=$("dvDl").value,veh=$("dvVeh").value.trim();
  if(!date){tt("dvToast","Please choose the date.",1);return}if(!dl){tt("dvToast","Please choose the dealer.",1);return}if(!veh){tt("dvToast","Please write the vehicle number.",1);return}
  if(!dvEd&&dvL().some(x=>nv(x.veh)===nv(veh)&&x.dealer===dl&&st(x)!=="s")){tt("dvToast","This number is already in the list.",1);return}
  const old=dvEd&&DV.find(x=>x.id===dvEd),id=dvEd||("dv"+Date.now().toString(36)+Math.random().toString(36).slice(2,6));
  const b=$("dvSave");b.disabled=true;const ok=await write(db.doc("saledv/"+id),{date,dealer:dl,veh,shed:"s1",flock:flockId,createdAt:old&&old.createdAt||nowI(),updatedAt:nowI()});b.disabled=false;
  if(!ok){tt("dvToast","Could not save. Please try again.",1);return}
  tt("dvToast",(dvEd?"Changed: ":"Added: ")+veh+" · "+dn(dl)+". Write the next number.");dvFill(null);$("dvDl").value=dl;render();setTimeout(()=>$("dvVeh").focus(),50)});
$("dvCancel").addEventListener("click",()=>{tt("dvToast","");dvFill(null);render()});
$("dvDel").addEventListener("click",async()=>{if(!dvEd||!db)return;const b=$("dvDel");if(b.textContent!=="Yes, delete"){b.textContent="Yes, delete";return}
  try{await db.doc("saledv/"+dvEd).delete();DV=DV.filter(x=>x.id!==dvEd);tt("dvToast","Deleted.")}catch(e){tt("dvToast","Could not delete.",1)}dvFill(null);render()});
$("dvTable").addEventListener("click",e=>{if(e.target.closest("#dvAllB")){dvAll=!dvAll;render();return}const tr=e.target.closest("tr[data-dv]");if(!tr||!canWrite||document.documentElement.classList.contains("hpro"))return;const x=DV.find(y=>y.id===tr.dataset.dv);if(!x)return;dvFill(x);tt("dvToast","Editing "+x.veh+": change and Save, or Delete.")});
// waiting vehicles
function wvMode(x){const was=wvSel;wvSel=x?x.id:null;if(x){$("wvDate").value=x.date||"";$("wvVeh").value=x.veh||"";$("wvDl").value=x.dealer||"";$("wvDrv").value=x.drv||"";$("wvMob").value=x.mob||"";$("wvEmpty").value=x.empty||"";stSet($("wvSt"),x.cpk||"");$("wvCpa").value=x.cpa||""}else if(was)wvClear();$("wvCpw").value="";wvK();document.querySelectorAll('#wvForm [data-wv="l"]').forEach(l=>l.hidden=!x);
  $("wvSel").hidden=!x;if(x)$("wvSel").textContent=x.veh+" · "+dn(x.dealer)+" · Empty "+F(x.empty)+" kg"+(x.drv?" · "+x.drv:"");
  wvCash(false);$("wvLoad").value="";$("wvCalc").hidden=true;$("wvCancel").hidden=$("wvDel").hidden=!x;$("wvDel").textContent="Delete";check();render()}
/* v1.26.65: CP rate box (cash on + CP status) */
const wvCpr=()=>{const x=WV.find(y=>y.id===wvSel),on=!!$("wvCashB").dataset.on&&!!$("wvSt").dataset.st;$("wvCprL").hidden=!on;if(on&&x&&!$("wvCpr").value){const c=slCpRate(x.dealer,$("wvDate").value||x.date);$("wvCpr").value=c?F(c):""}if(!on)$("wvCpr").value=""};
function wvCash(on){const x=WV.find(y=>y.id===wvSel);$("wvRateL").hidden=$("wvRecvL").hidden=!on;$("wvCashB").classList.toggle("on",!!on);$("wvCashB").dataset.on=on?"1":"";if(on&&x){const r=slRate(x.dealer,$("wvDate").value||x.date);$("wvRate").value=r?F(r):"";$("wvRecv").value="";setTimeout(()=>$("wvRecv").focus(),30)}else{$("wvRate").value="";$("wvRecv").value=""}wvCpr();try{wvCalcUp()}catch(e){}}
$("wvCashB").addEventListener("click",()=>wvCash(!$("wvCashB").dataset.on));
function wvK(){const v=$("wvSt").dataset.st;$("wvCpwL").hidden=!(wvSel&&v==="nc");$("wvCpaL").hidden=!v}
$("wvSt").addEventListener("stchange",()=>{wvK();wvCpr();wvCalcUp();check()});
function wvClear(){stSet($("wvSt"),"");$("wvCpa").value="";wvK();$("wvVeh").value="";$("wvDrv").value="";$("wvMob").value="";$("wvEmpty").value="";$("wvDl").value="";if(!$("wvDate").value)$("wvDate").value=todayISO()}
$("wvVeh").addEventListener("input",()=>{const m=look($("wvVeh").value);if(m){$("wvDl").value=m.dealer;if(!wvSel&&m.date)$("wvDate").value=m.date}check()});
$("wvVeh").addEventListener("change",()=>{const m=look($("wvVeh").value);if(m){$("wvDl").value=m.dealer;if(!wvSel&&m.date)$("wvDate").value=m.date}check()});
$("wvDl").addEventListener("change",check);
const drvMob=()=>{const nm=$("wvDrv").value.trim().toLowerCase();if(!nm||$("wvMob").value.trim())return;const o=svehs.concat(WV).slice().reverse().find(x=>(x.drv||"").toLowerCase()===nm&&x.mob);if(o)$("wvMob").value=o.mob};
$("wvDrv").addEventListener("change",drvMob);$("wvDrv").addEventListener("blur",()=>setTimeout(drvMob,200));
const wvCalcUp=()=>{const x=WV.find(y=>y.id===wvSel),l=mNum($("wvLoad").value),em=mNum($("wvEmpty").value);$("wvCalc").hidden=!(x&&l&&em);if(x&&l&&em){const kg=r2(l-em),on=$("wvCashB").dataset.on,r=mNum($("wvRate").value),rv=mNum($("wvRecv").value),tp=Math.round(kg*r);const st=$("wvSt").dataset.st,c=mNum($("wvCpw").value),a=mNum($("wvCpa").value),ck=st==="c"?kg:st==="nc"&&c?r2(c-em):0;$("wvCalc").innerHTML=`Saafi Weight = ${F(l)} − ${F(em)} = <b>${F(kg)} kg</b>`+(st==="nc"&&c?` · CP <b class="cpv">${F(ck)} kg</b> · Normal <b>${F(r2(l-c))} kg</b>`:st==="c"?' · <b class="cpv">all CP</b>':"")+(ck>0&&a?` · CP Birds <b class="cpv">${F(Math.round(ck*1000/a))}</b>`:"")+(on&&r?`<br>Total Price = ${F(kg)} × ${F(r)} = <b>Rs ${F(tp)}</b>`+(rv?`<br>Received <b>Rs ${F(rv)}</b> · Remaining <b>Rs ${F(tp-rv)}</b>`:""):"")}};
["wvRate","wvRecv","wvCpw","wvCpa"].forEach(i=>$(i).addEventListener("input",()=>wvCalcUp()));
$("wvLoad").addEventListener("input",()=>{wvCalcUp();check()});$("wvEmpty").addEventListener("input",wvCalcUp);
$("wvSave").addEventListener("click",async()=>{if(!db||!canWrite)return;const b=$("wvSave");
  if(wvSel){const x0=WV.find(y=>y.id===wvSel);if(!x0)return;{const v=$("wvVeh").value.trim()||x0.veh,d=$("wvDl").value||x0.dealer,m=look(v),k="e|"+nv(v)+"|"+d;if(m&&m.dealer!==d){tt("wvToast","This vehicle belongs to "+dn(m.dealer)+". Choose "+dn(m.dealer)+", or change its dealer in Dealer Vehicles first.",1);return}}const l=mNum($("wvLoad").value);
    const x={...x0,date:$("wvDate").value||x0.date,veh:$("wvVeh").value.trim()||x0.veh,dealer:$("wvDl").value||x0.dealer,drv:$("wvDrv").value.trim(),mob:$("wvMob").value.trim(),empty:mNum($("wvEmpty").value)||x0.empty,cpk:$("wvSt").dataset.st||null,cpa:$("wvSt").dataset.st?mNum($("wvCpa").value)||null:null};
    if(!l){const ch=["date","veh","dealer","drv","mob","empty","cpk","cpa"].some(k=>(x[k]||"")!==(x0[k]||""));
      if(!ch){tt("wvToast","Write the Load Weight.",1);return}
      b.disabled=true;const {id,...dd}=x;const ok=await write(db.doc("salewait/"+x0.id),{...dd,updatedAt:nowI()});b.disabled=false;
      if(!ok){tt("wvToast","Could not save. Please try again.",1);return}
      const i=WV.findIndex(y=>y.id===x0.id);if(i>=0)WV[i]={...x};tt("wvToast","Changed: "+x.veh+" · Empty "+F(x.empty)+" kg. Write the Load Weight when it is loaded.");wvMode(null);render();return}
    if(l<=x.empty){tt("wvToast","Load Weight must be more than Empty Weight.",1);return}
    const ck=x.cpk||"",cw=mNum($("wvCpw").value);if(ck==="nc"&&!(cw>x.empty&&cw<l)){tt("wvToast","Weight after CP load must be more than Empty and less than Load.",1);return}
    if(ck&&!x.cpa){tt("wvToast","Write the CP Average (g).",1);return}
    if(!sdealers.some(d=>d.id===x.dealer)){tt("wvToast","This dealer is not in Sale any more.",1);return}
    b.disabled=true;const sid="sv"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    let ok=await write(db.doc("salev/"+sid),{dealer:x.dealer,date:x.date,veh:x.veh,drv:x.drv||"",mob:x.mob||"",empty:x.empty,load:l,cpk:ck||null,cpw:ck==="nc"?cw:null,cpa:ck?x.cpa:null,seq:svehs.reduce((m,y)=>Math.max(m,y.seq||0),0)+1,shed:"s1",flock:x.flock||flockId,createdAt:nowI(),updatedAt:nowI(),fromWait:1,cash:($("wvCashB").dataset.on&&mNum($("wvRecv").value))||null});
    let cashMsg="";if(ok&&$("wvCashB").dataset.on){const r=mNum($("wvRate").value),rv=mNum($("wvRecv").value),cr=$("wvCprL").hidden?0:mNum($("wvCpr").value);if(r||rv||cr){const old=srates.find(y=>y.dealer===x.dealer&&y.date===x.date),{id:_o,...od}=old||{};
      const ok2=await write(db.doc("salerate/"+(old?old.id:x.dealer+"_"+x.date)),{...od,dealer:x.dealer,date:x.date,rate:r||(old&&old.rate)||null,recv:r2(((old&&old.recv)||0)+(rv||0))||null,...(cr?{cprate:cr}:{}),shed:"s1",flock:x.flock||flockId,updatedAt:nowI()});
      if(ok2&&!slCash(x.dealer)){const dd=sdealers.find(y=>y.id===x.dealer);if(dd){const {id:_d,...d2}=dd;await write(db.doc("saledealers/"+x.dealer),{...d2,cash:true})}}
      cashMsg=ok2?(rv?" · Cash Rs "+F(rv)+" received":"")+(r?" · Rate "+F(r):""):" · Cash NOT saved, write it in the dealer."}}
    if(ok){try{await db.doc("salewait/"+x.id).delete()}catch(e){}WV=WV.filter(y=>y.id!==x.id)}
    b.disabled=false;if(!ok){tt("wvToast","Could not save. Please try again.",1);return}
    tt("wvToast","✅ "+x.veh+" moved to "+dn(x.dealer)+" sale · Saafi "+F(r2(l-x.empty))+" kg"+cashMsg);wvMode(null);renderSale();return}
  const date=$("wvDate").value,veh=$("wvVeh").value.trim(),dl=$("wvDl").value,e=mNum($("wvEmpty").value);
  if(!date){tt("wvToast","Please choose the date.",1);return}if(!veh){tt("wvToast","Please write the vehicle number.",1);return}
  if(!dl){tt("wvToast","Please choose the dealer.",1);return}if(!e){tt("wvToast","Write the Empty Weight.",1);return}
  if(wvL().some(x=>nv(x.veh)===nv(veh))){tt("wvToast","This vehicle is already waiting.",1);return}
  const m=look(veh),key=nv(veh)+"|"+dl;
  if(!m){tt("wvToast","This number is not in Dealer Vehicles. Add it there first, then write the weight.",1);return}
  if(m.dealer!==dl){tt("wvToast","This vehicle belongs to "+dn(m.dealer)+". Choose "+dn(m.dealer)+", or change its dealer in Dealer Vehicles first.",1);return}
  b.disabled=true;const id="wv"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const st0=$("wvSt").dataset.st,ca0=mNum($("wvCpa").value);
  const ok=await write(db.doc("salewait/"+id),{date,dealer:dl,veh,cpk:st0||null,cpa:st0&&ca0?ca0:null,drv:$("wvDrv").value.trim(),mob:$("wvMob").value.trim(),empty:e,listed:!!(m&&m.dealer===dl),shed:"s1",flock:flockId,createdAt:nowI()});
  b.disabled=false;if(!ok){tt("wvToast","Could not save. Please try again.",1);return}
  tt("wvToast","Saved: "+veh+" · Empty "+F(e)+" kg. Write the next vehicle.");wvClear();check();render();setTimeout(()=>$("wvVeh").focus(),50)});
$("wvCancel").addEventListener("click",()=>{tt("wvToast","");wvMode(null)});
$("wvDel").addEventListener("click",async()=>{if(!wvSel||!db)return;const b=$("wvDel");if(b.textContent!=="Yes, delete"){b.textContent="Yes, delete";return}
  try{await db.doc("salewait/"+wvSel).delete();WV=WV.filter(x=>x.id!==wvSel);tt("wvToast","Deleted.")}catch(e){tt("wvToast","Could not delete.",1)}wvMode(null)});
$("wvTable").addEventListener("click",e=>{const tr=e.target.closest("tr[data-wv]");if(!tr||!canWrite||document.documentElement.classList.contains("hpro"))return;const x=WV.find(y=>y.id===tr.dataset.wv);if(!x)return;tt("wvToast","Write the Load Weight of "+x.veh+".");wvMode(x);setTimeout(()=>$("wvLoad").focus(),80)});
[["wvVeh"],["wvDrv"],["wvMob"]].forEach(([i])=>{const inp=$(i);if(!sugData[inp.dataset.sk])sugData[inp.dataset.sk]=[];attachSug(inp,inp.nextElementSibling,inp.dataset.sk)});
$("dvDate").value=todayISO();$("wvDate").value=todayISO();
// live data
const sub=()=>{if(!db){setTimeout(sub,400);return}
  db.collection("saledv").onSnapshot(q=>{DV=q.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");if(view==="sale")render()},e=>{});
  db.collection("salewait").onSnapshot(q=>{WV=q.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");if(wvSel&&!WV.some(x=>x.id===wvSel))wvMode(null);if(view==="sale")render()},e=>{})};
sub();
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
(function(){
const $=i=>document.getElementById(i);let KV=[],kvAll=false,kvEd=null,sure="";
const nv=v=>String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"");const nowI=()=>new Date().toISOString();const sd=d=>d?d.slice(8,10)+"/"+d.slice(5,7):"...";
const L=()=>KV.filter(inF);const ro=()=>!canWrite||document.documentElement.classList.contains("hpro");
const d1=d=>{try{return new Date(Date.parse(d+"T00:00:00Z")+864e5).toISOString().slice(0,10)}catch(e){return d}};
const kvM=()=>{const S=new Set(),E=L().slice().sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);kvehs.slice().sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0).forEach(v=>{const lim=d1(v.date),n=nv(v.veh),k=v.dk||kdKey(v.dealer);const e=E.find(x=>!S.has(x.id)&&x.dk===k&&nv(x.veh)===n&&x.date<=lim);if(e)S.add(e.id)});return S};
const st=x=>kvM().has(x.id)?"s":"n";
const tt=(m,e)=>{const b=$("kvToast");b.textContent=m||"";b.classList.toggle("err",!!e)};
function look(veh){const n=nv(veh);if(!n)return null;const A=L().filter(x=>nv(x.veh)===n);return A.find(x=>st(x)==="n")||null}
function check(){const c=$("kdChk");sure="";if(kdEdit){c.hidden=true;return}const v=$("kdV").value.trim();if(!v){c.hidden=true;return}
  const m=look(v),dl=$("kdDl").value.trim();
  if(m&&(!dl||kdKey(dl)===m.dk)){c.className="wvchk ok";c.textContent="✅ This vehicle is from "+m.dealer;c.hidden=false}
  else if(m){c.className="wvchk bad";c.textContent="🔴 "+v+" belongs to "+m.dealer+", not "+dl+".";c.hidden=false}
  else{c.className="wvchk bad";c.textContent="🔴 This number was NOT sent by any dealer. Add it in Kanda Dealer Vehicles first.";c.hidden=false}
  $("kdCalc").textContent="Calculate Weight"}
function render(){if(!$("kvTable"))return;let A=L().map(x=>({...x,_s:st(x)})).sort((a,b)=>(b.date>a.date?1:b.date<a.date?-1:0)||(a._s==="s")-(b._s==="s"));
  const kvLast=A.filter(x=>x._s==="s").reduce((m,x)=>x.date>m?x.date:m,""),kvOld=A.filter(x=>x._s==="s"&&x.date!==kvLast).length,nW=A.filter(x=>x._s==="n").length;if(!kvAll)A=A.filter(x=>x._s!=="s"||x.date===kvLast);
  $("kvTable").innerHTML='<thead><tr><th>Date</th><th>Vehicle No</th><th>Dealer</th><th>Status</th></tr></thead><tbody>'+(A.length?A.map((x,i)=>(i&&A[i-1].date!==x.date?'<tr class="hpgap"><td colspan="4"></td></tr>':'')+`<tr data-kv="${esc(x.id)}" class="${x._s==="s"?"dim":""}"><td class="num">${sd(x.date)}</td><td>${esc(x.veh)}</td><td>${esc(x.dealer)}</td><td class="st ${x._s==="s"?"ok":"wait"}" >${x._s==="s"?'<span class="stp ok">✓ In Sale</span>':'<span class="stp wait">⏳ Not arrived</span>'}</td></tr>`).join(""):'')+"</tbody>";$("kvTable").parentElement.hidden=!A.length;
  if(kvOld){const tb=$("kvTable").tBodies[0];if(tb)tb.insertAdjacentHTML("beforeend",`<tr class="dvmore"><td colspan="4"><button type="button" class="ghost" id="kvAllB">${kvAll?"▲ Hide old vehicles":"▼ Show old vehicles ("+kvOld+")"}</button></td></tr>`)}
  const n=nW;$("kvCnt").textContent=n+" waiting";$("kvCnt").hidden=!n}
window.kvRender=render;
window.hpKvOpen=(dk,date)=>L().filter(x=>x.dk===dk&&x.date<=d1(date)&&st(x)==="n");
window.hpKvDel=async ids=>{let n=0;for(const id of ids){try{await db.doc("kandadv/"+id).delete();KV=KV.filter(x=>x.id!==id);n++}catch(e){}}render();return n};
window.hpKvAll=()=>KV;
const _rk=renderKanda;renderKanda=function(){_rk.apply(this,arguments);try{render();check()}catch(e){}};
function fill(x){kvEd=x?x.id:null;$("kvDate").value=x?x.date:($("kvDate").value||todayISO());if(x)$("kvDl").value=x.dealer;$("kvVeh").value=x?x.veh:"";$("kvCancel").hidden=$("kvDel").hidden=!x;$("kvDel").textContent="Delete";$("kvSave").textContent=x?"Save Change":"Add Vehicle"}
$("kvSave").addEventListener("click",async()=>{if(!db||ro())return;const date=$("kvDate").value,dealer=$("kvDl").value.trim(),veh=$("kvVeh").value.trim();
  if(!date){tt("Please choose the date.",1);return}if(!dealer){tt("Please write the dealer name.",1);return}if(!veh){tt("Please write the vehicle number.",1);return}
  const dk=kdKey(dealer);if(!kvEd&&L().some(x=>nv(x.veh)===nv(veh)&&x.dk===dk&&st(x)==="n")){tt("This number is already in the list.",1);return}
  const old=kvEd&&KV.find(x=>x.id===kvEd),id=kvEd||("kq"+Date.now().toString(36)+Math.random().toString(36).slice(2,6));
  const b=$("kvSave");b.disabled=true;const ok=await write(db.doc("kandadv/"+id),{date,dealer,dk,veh,shed:"s1",flock:flockId,createdAt:old&&old.createdAt||nowI(),updatedAt:nowI()});b.disabled=false;
  if(!ok){tt("Could not save. Please try again.",1);return}
  tt((kvEd?"Changed: ":"Added: ")+veh+" · "+dealer+". Write the next number.");fill(null);$("kvDl").value=dealer;render();setTimeout(()=>$("kvVeh").focus(),50)});
$("kvCancel").addEventListener("click",()=>{tt("");fill(null);render()});
$("kvDel").addEventListener("click",async()=>{if(!kvEd||!db)return;const b=$("kvDel");if(b.textContent!=="Yes, delete"){b.textContent="Yes, delete";return}
  try{await db.doc("kandadv/"+kvEd).delete();KV=KV.filter(x=>x.id!==kvEd);tt("Deleted.")}catch(e){tt("Could not delete.",1)}fill(null);render()});
$("kvTable").addEventListener("click",e=>{if(e.target.closest("#kvAllB")){kvAll=!kvAll;render();return}const tr=e.target.closest("tr[data-kv]");if(!tr||ro())return;const x=KV.find(y=>y.id===tr.dataset.kv);if(!x)return;fill(x);tt("Editing "+x.veh+": change and Save, or Delete.")});
attachSug($("kvDl"),$("kvDl").nextElementSibling,"kdDl");
// Kanda form: vehicle number is checked against the list
const auto=()=>{if(kdEdit)return;const m=look($("kdV").value);if(m&&!$("kdDl").value.trim()){$("kdDl").value=m.dealer;$("kdDl").dispatchEvent(new Event("input",{bubbles:true}))}check()};
$("kdV").addEventListener("input",auto);$("kdV").addEventListener("change",auto);$("kdDl").addEventListener("input",check);$("kdDl").addEventListener("change",check);
$("kdForm").addEventListener("click",e=>{if(e.target.id!=="kdCalc"||kdEdit||!$("kdV").value.trim())return;
  const m=look($("kdV").value),dl=$("kdDl").value.trim(),key=nv($("kdV").value)+"|"+kdKey(dl);
  if(m&&kdKey(dl)===m.dk)return;
  if(!m){e.stopPropagation();e.preventDefault();kdT("This number is not in Kanda Dealer Vehicles. Add it there first.",true);return}
  if(sure===key){sure="";$("kdCalc").textContent="Calculate Weight";return}
  e.stopPropagation();e.preventDefault();sure=key;$("kdCalc").textContent="Calculate anyway? (Are you sure?)";kdT(m?"This vehicle belongs to "+m.dealer+". Check the dealer.":"This number was not sent by any dealer. Check it.",true)},true);
$("kvDate").value=todayISO();
const sub=()=>{if(!db){setTimeout(sub,400);return}db.collection("kandadv").onSnapshot(q=>{KV=q.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.shed==="s1");if(view==="sale")render()},e=>{})};sub();
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
(function(){
const $=i=>document.getElementById(i);
const ts=v=>typeof v==="number"?v:(Date.parse(v||0)||0);
const K="hp-sdseen";const seenD=()=>{try{const v=localStorage.getItem(K);if(v!=null)return +v}catch(e){}return Date.now()-2*864e5};
const markD=()=>{const m=Object.values(supd).filter(d=>d.flock===flockId).map(d=>ts(d.savedAt)).reduce((a,b)=>Math.max(a,b),0);if(m)try{localStorage.setItem(K,String(m))}catch(e){}};
// phone: close button at top of Daily entry
function btn(){const e=$("entryCard");if(!e||$("hpDClose"))return;const hd=e.querySelector(":scope>.dayhead");if(!hd)return;
  const b=document.createElement("button");b.type="button";b.id="hpDClose";b.textContent="▲ اینٹری بند کریں";
  b.onclick=()=>{e.classList.add("hpfolded");const h=$("histH");if(h)setTimeout(()=>h.scrollIntoView({behavior:"smooth",block:"start"}),50)};hd.appendChild(b)}
btn();
// headline: supervisor sent day N (+ medicine)
function hl(){const bx=$("smBox");if(!bx||HPMODE!=="farm"||!flockId)return;
  if(!bx.querySelector(".hltx")){const w=document.createElement("div");w.className="hltx";bx.prepend(w);w.append(bx.querySelector("b"));const m=document.createElement("span");m.className="hlmed";w.append(m);w.append(bx.querySelector("small"))}
  const sn=seenD(),D=Object.values(supd).filter(d=>d.flock===flockId&&d.day&&ts(d.savedAt)>sn).sort((a,b)=>a.day-b.day);
  let sm=0;try{sm=+(localStorage.getItem("hp-smseen")||0)}catch(e){}
  const M=supmeds.filter(x=>x.kind!=="ladv"&&(!x.flock||x.flock===flockId)&&Date.parse(x.createdAt||0)>sm);
  if(supView||(!D.length&&!M.length)){bx.hidden=true;return}
  const who=supInfo.name||"سپروائزر",b=bx.querySelector("b"),med=bx.querySelector(".hlmed"),sm2=bx.querySelector("small");
  const last=[...D.map(d=>ts(d.savedAt)),...M.map(x=>Date.parse(x.createdAt||0))].reduce((a,c)=>Math.max(a,c),0),dt=new Date(last);
  if(D.length){const n=D.map(d=>d.day);b.textContent=who+" نے دن "+(n.length>3?n[0]+" سے "+n[n.length-1]:n.join("، "))+" کا ڈیٹا بھیجا ہے";med.textContent=M.length?"+ "+M.length+" میڈیسن":""}
  else{b.textContent=who+" نے میڈیسن کی "+M.length+" نئی اینٹری"+(M.length>1?"اں":"")+" بھیجی ہیں";med.textContent=""}
  med.hidden=!med.textContent;
  sm2.textContent=last?String(dt.getDate()).padStart(2,"0")+"-"+String(dt.getMonth()+1).padStart(2,"0")+"-"+dt.getFullYear()+" · "+dt.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}):"";
  bx.dataset.only=D.length?"":"med";bx.hidden=false}
window.hpSupHl=hl;
const _r=render;render=function(){const x=_r.apply(this,arguments);try{btn();hl()}catch(e){}return x};
const _m=renderSupMed;renderSupMed=function(){const x=_m.apply(this,arguments);try{hl()}catch(e){}return x};
const _l=supLoad;supLoad=function(){const x=_l.apply(this,arguments);try{markD();hl()}catch(e){}return x};
const open=e=>{const bx=$("smBox");if(!bx||bx.hidden)return;e.stopPropagation();const med=bx.dataset.only==="med";markD();setSupView(true);bx.hidden=true;
  if(med)setTimeout(()=>{const m=$("svMed");if(m)m.scrollIntoView({behavior:"smooth",block:"start"})},300)};
const bx=$("smBox");if(bx){bx.addEventListener("click",open,true)}
// medicine counts as seen once the farm leaves Supervisor Data (New tags stay while looking)
let pend=0;const _sv=setSupView;setSupView=function(on){if(on){markD();pend=supmeds.map(x=>Date.parse(x.createdAt||0)).reduce((a,c)=>Math.max(a,c),0)}else if(pend){try{if(pend>+(localStorage.getItem("hp-smseen")||0))localStorage.setItem("hp-smseen",String(pend))}catch(e){}pend=0}return _sv.apply(this,arguments)};
try{hl()}catch(e){}
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
(function(){
const ts=v=>typeof v==="number"?v:(Date.parse(v||0)||0);
const _rb=renderSupBox;renderSupBox=function(day){const x=_rb.apply(this,arguments);try{const box=$("supBox");box.classList.remove("thin");if(box.hidden)return x;
  const sd=supd[flockId+"_"+pad(day)];let seen=0;try{seen=+(localStorage.getItem("hp-sdseen")||0)}catch(e){}
  /* v1.26.103: already saved on ANY farm device after the sup sent it -> small line (not big box) on other devices too */const own=(typeof days!=="undefined"?days:[]).find(d=>d.day===day);if(sd&&(ts(sd.savedAt)<=seen||(own&&own.savedAt&&ts(own.savedAt)>=ts(sd.savedAt)))){box.classList.add("thin");$("supTxt").textContent="سپروائزر کا دن "+day;
    const f=(sd.fd||0)+(sd.fn||0),m=(sd.md||0)+(sd.mn||0);$("supSum").textContent="Feed "+F(f)+" · Mortality "+F(m)}}catch(e){}return x};
$("supLoad").addEventListener("click",()=>setTimeout(()=>{try{const sd=supd[flockId+"_"+pad(editDay??nextDay())];if(sd&&ts(sd.savedAt)>+(localStorage.getItem("hp-sdseen")||0))localStorage.setItem("hp-sdseen",String(ts(sd.savedAt)));renderSupBox(editDay??nextDay());window.hpSupHl&&hpSupHl()}catch(e){}},50));
try{render()}catch(e){}
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
/* v1.26.12 search follows tab: In tab -> only In entries, Out tab -> only Out (screen + PDF); tabs stay visible while searching */
(function(){
const $=i=>document.getElementById(i);
const cut=(f,out)=>{if(f){if(out)f.inn=[];else f.out=[]}return f};
const _m=mqFilter;mqFilter=function(){return cut(_m.apply(this,arguments),mbPart==="out")};
/* v1.26.43 (her ask): Feed search shows In AND Out + Balance, whatever tab */
const show=(ids,on)=>ids.forEach(i=>{const e=$(i);if(!e)return;const w=e.tagName==="TABLE"?e.parentElement:e;w.style.display=on?"":"none"});
const _rm=renderMq;renderMq=function(){const x=_rm.apply(this,arguments);const out=mbPart==="out";show(["mqInH","mqIn"],!out);show(["mqOutH","mqOut"],out);const lg=document.querySelector("#mqRes>.legend");if(lg)lg.style.display=out?"none":"";return x};

try{renderMq();renderFq()}catch(e){}
})();

}catch(e){setTimeout(()=>{throw e})}
;
try{
(function(){
const $=i=>document.getElementById(i);
const urd=(m,bad)=>`<div class="ur ${bad?"fcbad":"fcok"}">${m}</div>`;
let open=false;
function lastDay(){const h=compute(days);return h[h.length-1]||null}
function types(){return [...new Set(feeds.filter(x=>x.kind==="in").map(fdTy))].sort((a,b)=>!a?1:!b?-1:a.localeCompare(b))}
function bal(t){const B=k=>feeds.filter(x=>x.kind===k&&!x.baq&&fdTy(x)===t).reduce((a,x)=>a+(x.bags||0),0);return {i:r2(B("in")),o:r2(B("out"))}}
function check(){const ls=[...document.querySelectorAll("#fcBox input.fcl")];if(!ls.length)return;let tot=0,val=0;const lots=fdLots(feeds.filter(x=>x.kind==="out"&&!x.baq));
  ls.forEach(i=>{const n=fNum(i.value);tot+=n;const r=fdTake(lots,i.dataset.t,n);val+=r.v;const c=i.closest("tr").querySelector(".fcr");if(c)c.textContent=n&&r.b?F(Math.round(r.v/r.b)):"..."});
  tot=r2(tot);$("fcTot").textContent=F(tot);$("fcVal").textContent=F(Math.round(val));
  const L=lastDay(),st=L?r2(L.fRem):0,d=r2(tot-st);
  $("fcChk").innerHTML=Math.abs(d)<0.01?urd("✓ ٹوٹل بچی "+F(tot)+" بوری = روز کی رپورٹ کا Feed In Store "+F(st)):urd("روز کی رپورٹ میں Feed In Store "+F(st)+" بوری ہے، آپ نے "+F(tot)+" لکھی ہیں۔ "+F(Math.abs(d))+" بوری کا فرق ہے۔",1)}
function box(){const b=$("fcBox");if(!open||!canWrite||HPMODE!=="farm"){b.hidden=true;return}
  const T=types(),old={};feeds.filter(x=>x.baq).forEach(x=>old[fdTy(x)]=(old[fdTy(x)]||0)+(x.bags||0));
  const to=(feeds.find(x=>x.baq)||{}).name||wExtra.feedLeftTo||"",loc=(feeds.find(x=>x.baq)||{}).loc||wExtra.feedLeftLoc||"",keep=wExtra.feedLeftKeep!==false;
  b.innerHTML=`<h3 dir="rtl">فلاک کلوز · بچی ہوئی فیڈ</h3><div class="legend ur">ہر قسم کی بچی بوریاں لکھیں (کچھ نہ بچا ہو تو 0)۔ یہ Out Feed میں "بقایا" بن کر End Date پر چلی جائیں گی۔ ریٹ: سب سے نئی آئی فیڈ کا۔</div>
  <div class="tablewrap"><table class="fdt" id="fcTab"><thead><tr><th>Type</th><th class="amt">In</th><th class="amt">Out</th><th class="amt">Left (bags)</th><th class="amt">Rate</th></tr></thead><tbody>
  ${T.map(t=>{const x=bal(t);return `<tr><td class="w"><div>${esc(t||"...")}</div></td><td class="num amt">${F(x.i)}</td><td class="num amt">${F(x.o)}</td><td class="amt"><input class="txt fcl" inputmode="decimal" data-t="${esc(t)}" value="${old[t]!=null?old[t]:""}" placeholder="0"></td><td class="num amt fcr">...</td></tr>`}).join("")||'<tr><td colspan="5" class="empty">No In Feed entries.</td></tr>'}
  <tr class="tot"><td>Total</td><td></td><td></td><td class="num amt" id="fcTot">0</td><td class="num amt">Rs <span id="fcVal">0</span></td></tr></tbody></table></div>
  <div class="fc2"><label class="ur">کہاں گئی<input id="fcTo" class="txt" maxlength="60" value="${esc(to)}" placeholder="مثلاً اگلا فلاک"></label><label class="ur">Location<input id="fcLoc" class="txt" maxlength="60" value="${esc(loc)}" placeholder="مثلاً فارم کا اسٹور"></label></div>
  <label class="fckeep ur"><input type="checkbox" id="fcKeep"${keep?" checked":""}><span><b>فیڈ فارم پر ہی رہے گی (اگلے فلاک میں)</b><small>نیا فلاک شروع کرنے پر یہ بوریاں خود اس کی In Feed میں آ جائیں گی (اسی Type اور ریٹ سے)</small></span></label>
  <div id="lmPart"></div>
  <div id="fcChk"></div><div class="row" style="margin-top:8px;gap:8px"><button class="save" id="fcGo" type="button" style="font-family:'Jameel Noori',serif">بقایا سیو کریں</button><button class="ghost" id="fcNo" type="button" style="font-family:'Jameel Noori',serif">بند کریں</button></div><div class="toast" id="fcToast" role="status"></div>`;
  b.hidden=false;b.querySelectorAll("input.fcl").forEach(i=>i.addEventListener("input",check));$("fcGo").onclick=save;$("fcNo").onclick=()=>{open=false;fcRender()};check();try{window.lmBox&&lmBox()}catch(e){console.log("lmErr",e.message)}}
function sum(){const e=$("fcSum");if(!flockId){e.hidden=true;return}const done=!!wExtra.feedLeftDone,end=wExtra.finalEnd;
  if(done){const bq=feeds.filter(x=>x.baq),n=r2(bq.reduce((a,x)=>a+(x.bags||0),0));e.className="";e.innerHTML=`<span>✓ بچی ہوئی فیڈ: ${n?F(n)+" بوری Out ہو گئی"+(bq[0]&&bq[0].name?" ("+esc(bq[0].name)+")":""):"کچھ نہیں بچی"} · فیڈ کا خرچ اب اصل ہے${window.lmSumTxt?lmSumTxt():""}</span>`+(canWrite&&HPMODE==="farm"?'<button type="button" id="fcEdit">بدلیں</button>':"");e.hidden=open}
  else if(end){e.className="todo";e.innerHTML='<span>بچی ہوئی فیڈ ابھی نہیں لکھی۔ تب تک فیڈ کا خرچ ساری In − Out ہے۔</span>'+(canWrite&&HPMODE==="farm"?'<button type="button" id="fcEdit">ابھی لکھیں</button>':"");e.hidden=open}
  else e.hidden=true;
  const b=$("fcEdit");if(b)b.onclick=()=>{open=true;fcRender();$("fcBox").scrollIntoView({behavior:"smooth",block:"start"})}}
async function save(){const end=wExtra.finalEnd;if(!end){toast("fcToast","پہلے End Date سیو کریں۔",true);return}
  const ins=[...document.querySelectorAll("#fcBox input.fcl")],to=$("fcTo").value.trim(),loc=$("fcLoc").value.trim(),keep=$("fcKeep").checked;$("fcGo").disabled=true;
  const lots=fdLots(feeds.filter(x=>x.kind==="out"&&!x.baq));let seq=feeds.reduce((m,x)=>Math.max(m,x.seq||0),0),ok=true;const now=new Date().toISOString();
  for(const x of feeds.filter(x=>x.baq)){try{await db.doc("feedlog/"+x.id).delete()}catch(e){ok=false}}
  for(const i of ins){const n=fNum(i.value);if(!n)continue;const t=i.dataset.t,r=fdTake(lots,t,n),rate=r.b?Math.round(r.v/r.b):0;
    const id="fdbq"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    ok=await write(db.doc("feedlog/"+id),{kind:"out",date:end,bags:n,type:t,name:to||"بقایا",loc,rate,price:Math.round(r.v),priceManual:false,baq:true,seq:++seq,shed:"s1",flock:flockId,createdAt:now,updatedAt:now})&&ok}
  if(window.lmSave)ok=await lmSave(end)&&ok;
  ok=await saveExtra({feedLeftDone:true,feedLeftTo:to,feedLeftLoc:loc,feedLeftKeep:keep,feedLeftAt:now,...(window.lmExtra?lmExtra():{})})&&ok;
  $("fcGo").disabled=false;if(ok){open=false;fcRender()}else toast("fcToast","سیو نہیں ہو سکا، دوبارہ کوشش کریں۔",true)}
function tag(){document.querySelectorAll("#fdTableOut tr[data-fd]").forEach(r=>{const x=feeds.find(y=>y.id===r.dataset.fd);if(x&&x.baq){r.classList.add("hpbaq");const c=r.cells[3];if(c&&!c.querySelector(".bqt"))c.insertAdjacentHTML("beforeend",'<span class="bqt">بقایا</span>')}})}
function fcRender(){try{sum();box()}catch(e){console.log("fcErr",e.message)}}
window.fcRender=fcRender;
const _rf=renderFinal;renderFinal=function(){const x=_rf.apply(this,arguments);fcRender();return x};
const _fe=renderFeed;renderFeed=function(){const x=_fe.apply(this,arguments);try{tag()}catch(e){};fcRender();return x};
// Save End Date -> open the leftover box (if not done yet)
$("ffSave").addEventListener("click",()=>setTimeout(()=>{if(!wExtra.finalEnd){open=false;fcRender();return}if(!wExtra.feedLeftDone){open=true;fcRender();const b=$("fcBox");if(b&&!b.hidden)b.scrollIntoView({behavior:"smooth",block:"start"})}},700));
// New flock: remind if leftover feed not written
const w=$("fcWarn");
$("newFlock").addEventListener("click",()=>{if(wExtra.feedLeftDone||!feeds.some(x=>x.kind==="in")){w.hidden=true;return}
  w.innerHTML='<span>⚠ بچی ہوئی فیڈ ابھی نہیں لکھی۔ پہلے Final FCR میں End Date اور بچی فیڈ لکھیں، ورنہ اس فلاک کا فیڈ خرچ ساری In − Out رہے گا۔</span><button type="button" id="fcWGo">ابھی لکھیں</button>';w.hidden=false;
  $("fcWGo").onclick=()=>{w.hidden=true;$("confirmNo").click();setView("daily");open=!!wExtra.finalEnd;fcRender();setTimeout(()=>{const c=wExtra.finalEnd?$("fcBox"):$("ffEnd");if(c)c.scrollIntoView({behavior:"smooth",block:"center"});if(!wExtra.finalEnd)$("ffEnd").focus()},300)}});
["confirmNo","confirmNew"].forEach(i=>$(i).addEventListener("click",()=>{w.hidden=true}));
fcRender();
})();

}catch(e){setTimeout(()=>{throw e})}
