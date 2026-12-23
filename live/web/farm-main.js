/* farm-main.js - moved out of farm.html (code clean-up). Loaded before the main farm script. Same code, same order. */
// v1.29: Flock Comparison PDF (all flocks side by side). Opens each flock in turn (same maths as Main), then comes back.
async function flockCmpData(prog){
  const back=flockId,money=moneyOK(),wait=ms=>new Promise(r=>setTimeout(r,ms));
  const val=(id,re)=>{const t=$(id);if(!t)return "";const r=[...t.querySelectorAll("tr")].find(r=>r.cells.length>1&&re.test((r.cells[0].textContent||"").trim()));return r?(r.cells[1].textContent||"").trim():""};
  const num=x=>{const m=String(x||"").replace(/,/g,"").match(/-?\d+(\.\d+)?/);return m?+m[0]:null};
  const res=[];
  try{
    for(let i=0;i<allFlocks.length;i++){const f=allFlocks[i];
      prog(i+1,allFlocks.length);
      if(flockId!==f.id)openFlock(f.id);
      for(let k=0;k<60&&!(flock&&flockId===f.id&&(days.length||k>25));k++)await wait(100);
      await wait(900);renderMain();
      const h=compute(days),last=h[h.length-1]||null,placed=flock.placed||0,mort=last?last.mTot:0,wk=weekRows(h).filter(r=>r.fcr!=null).pop(),M=window.__mn||{},C=costKg(M.alive||0,M.grand||0);
      {let cs=0;const sd={};days.forEach(d=>{sd[d.day]=(sd[d.day]||0)+(d.sold||0)});var _arr=h.map(r=>{cs+=sd[r.day]||0;return {day:r.day,m:r.mTot,f:r2(r.fTot),s:cs}}),_wr=weekRows(h).map(w=>({to:w.to,fcr:w.fcr,wt:w.wt,totW:w.totW,tFeed:w.tFeed})),_bag=f.bagKg||flock.bagKg||50}
      res.push({arr:_arr,wr:_wr,bag:_bag,no:f.no||(i+1),live:f.id===liveFlock,start:f.start,end:last?dateFor(last.day):"",day:last?last.day:0,placed,mort,mp:placed?mort/placed*100:0,
        sold:days.reduce((a,d)=>a+(d.sold||0),0),eat:last?r2(last.fTot):0,wt:C.g||null,fcr:wk?wk.fcr:null,ifc:wk&&wk.totW?wk.tFeed*(f.bagKg||50)/wk.totW:null,kg:num(val("mnSale",/^Weight Sold/)),sale:M.sRs||0,grand:M.grand||0,ck:C.cost||null,co:f.company||"",br:f.breed||"",gr:f.grade||"",dow:f.dow??null});
    }
  }finally{if(flockId!==back)openFlock(back);await wait(400);try{renderMain()}catch(e){}}
  return res}
/* v1.26.105: compare every flock up to the same day as the running flock (her ask: full comparison AND same day) */
function flockCmpDay(res){const lv=res.find(r=>r.live);return lv&&lv.day?lv.day:0}
function flockCmpCut(r,N){const a=(r.arr||[]).filter(x=>x.day<=N),l=a[a.length-1]||null,w=(r.wr||[]).filter(x=>x.to<=N&&x.fcr!=null).pop()||null,wtw=(r.wr||[]).filter(x=>x.to<=N&&x.wt).pop()||null;
  return {...r,day:l?l.day:0,mort:l?l.m:0,mp:r.placed&&l?l.m/r.placed*100:0,sold:l?l.s:0,eat:l?l.f:0,wt:wtw?wtw.wt:null,fcr:w?w.fcr:null,ifc:w&&w.totW?w.tFeed*(r.bag||50)/w.totW:null}}
function flockCmpHtml(res,cw,mode){const money=moneyOK();
  if(mode==="day"){const N=flockCmpDay(res);if(!N)return {tables:"",charts:""};const R=res.map(r=>flockCmpCut(r,N));
    const D=[["Up to Day",r=>r.day?"Day "+r.day+(r.day<N?" (flock ended)":""):"..."],["Chicks Placed",r=>F(r.placed)],["Chick Company",r=>r.co?esc(r.co):"..."],["Breed",r=>BREEDS[r.br]?BREEDS[r.br].n:"..."],["Chick Type",r=>CKGR[r.gr]||"..."],["Day-old Weight (g)",r=>r.dow!=null?F(r.dow):"..."],["Total Mortality",r=>F(r.mort)],["Mortality %",r=>r.mp.toFixed(2)+"%"],["Birds Sold",r=>F(r.sold)],["Feed Eaten (bags)",r=>F(r.eat)],["Weekly Weight (g)",r=>r.wt?F(r.wt):"..."],["FCR",r=>r.fcr==null?"...":r.fcr.toFixed(2)],["FCR International",r=>r.ifc==null?"...":r.ifc.toFixed(2)]];
    const cols2=(a,n)=>{const o=[];for(let i=0;i<a.length;i+=n)o.push(a.slice(i,i+n));return o};
    const tb=g=>`<table class="fdt"><thead><tr><th>Same day · Day ${N}</th>${g.map(r=>`<th class="num">Flock ${esc(String(r.no))}${r.live?" (running)":""}</th>`).join("")}</tr></thead><tbody>${D.map(([l,fn])=>`<tr><td>${l}</td>${g.map(r=>`<td class="num">${fn(r)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const L2=r=>"Flock "+r.no;
    return {tables:cols2(R,5).map(tb).join("<div style='height:10px'></div>"),charts:rptBars("Mortality % · up to Day "+N,"%",R.map(r=>({l:L2(r),v:r2(r.mp)})),"#d64545",1,cw)+rptBars("FCR · up to Day "+N,"",R.filter(r=>r.fcr!=null).map(r=>({l:L2(r),v:r2(r.fcr)})),"#1c5d93",1,cw)}}
  const cols=(a,n)=>{const o=[];for(let i=0;i<a.length;i+=n)o.push(a.slice(i,i+n));return o};
  const rowsDef=[["Flock Start",r=>dmy(r.start).replace(/\//g,"-")],["Last Day",r=>r.end?r.end+" · Day "+r.day:"..."],["Chicks Placed",r=>F(r.placed)],["Chick Company",r=>r.co?esc(r.co):"..."],["Breed",r=>BREEDS[r.br]?BREEDS[r.br].n:"..."],["Chick Type",r=>CKGR[r.gr]||"..."],["Day-old Weight (g)",r=>r.dow!=null?F(r.dow):"..."],["Total Mortality",r=>F(r.mort)],["Mortality %",r=>r.mp.toFixed(2)+"%"],["Birds Sold",r=>F(r.sold)],["Feed Eaten (bags)",r=>F(r.eat)],["Average Weight (g)",r=>r.wt?F(r.wt):"..."],["FCR",r=>r.fcr==null?"...":r.fcr.toFixed(2)],["FCR International",r=>r.ifc==null?"...":r.ifc.toFixed(2)]]
    .concat(money?[["Weight Sold (kg)",r=>r.kg?F(r.kg):"..."],["Total Sale (Rs)",r=>F(r.sale)],["Total Expenses (Rs)",r=>F(r.grand)],["Cost per kg",r=>r.ck?F(r.ck):"..."],["Profit / Loss (Rs)",r=>{const p=Math.round(r.sale-r.grand);return (p<0?"− ":"")+F(Math.abs(p))},1]]:[["Total Expenses (Rs)",r=>F(r.grand)],["Cost per kg",r=>r.ck?F(r.ck):"..."]]);
  const tbl=g=>`<table class="fdt"><thead><tr><th></th>${g.map(r=>`<th class="num">Flock ${esc(String(r.no))}${r.live?" (running)":""}</th>`).join("")}</tr></thead><tbody>${rowsDef.map(([l,fn,t])=>`<tr${t?' class="tot"':""}><td>${l}</td>${g.map(r=>`<td class="num">${fn(r)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const L=r=>"Flock "+r.no;
  const charts=rptBars("Mortality % · by flock","%",res.map(r=>({l:L(r),v:r2(r.mp)})),"#d64545",1,cw)+rptBars("FCR · by flock","",res.filter(r=>r.fcr!=null).map(r=>({l:L(r),v:r2(r.fcr)})),"#1c5d93",1,cw)+
    (money?rptBars("Profit / Loss (Rs thousand) · by flock","",res.map(r=>({l:L(r),v:Math.round((r.sale-r.grand)/1000)})),"#2e8b57",1,cw):"");
  return {tables:cols(res,5).map(tbl).join("<div style='height:10px'></div>"),charts}}
async function flockCmpPdf(toast){
  const dl=window.claude?.use?await window.claude.use("downloads"):null;
  if(!dl){toast("PDF download is not available here.",true);return}
  if(!allFlocks.length){toast("No flock yet.",true);return}
  try{await pdfLibs()}catch(e){toast("Could not load the PDF maker. Please close and open the app again.",true);return}
  const res=await flockCmpData((i,n)=>toast("Flock "+i+" of "+n+"…")),H=flockCmpHtml(res),H2=flockCmpHtml(res,undefined,"day");
  const inner=`<div class="rh"><span class="rlogo"><img src="img/logo-1024.png" alt=""><b>HUSSAIN PROTEIN GROUP</b></span><div><div class="u">${esc(shedNm)}</div><small>Flock Comparison · ${res.length} flocks · Report ${dmy(todayISO()).replace(/\//g,"-")}</small></div></div>
    <h3>Flock Comparison · Full Flock</h3>${H.tables}${H.charts}${H2.tables?`<h3>Flock Comparison · Same Day (Day ${flockCmpDay(res)})</h3>${H2.tables}${H2.charts}`:""}
    <div class="rfoot">Hussain Protein · Report made on ${dmy(todayISO())}</div>`;
  return rptPdf(inner,"Flock Comparison - "+dmy(todayISO()).replace(/\//g,"-"),dl,toast);
}
function mnTileGo(t){const [v,part]=t.split(":");setView(v);if(part==="fcr")setTimeout(()=>{const f=document.querySelector("section.card.fcr");if(f)f.scrollIntoView({behavior:"smooth",block:"start"})},250);else scrollTo({top:0,behavior:"smooth"})}
function mnTiles(){
  const el=$("mnTiles");if(!el)return;
  const val=l=>{for(const tr of document.querySelectorAll("#vMain tr")){const c=tr.querySelectorAll("td");if(c.length>=2&&c[0].textContent.trim().startsWith(l))return c[c.length-1].textContent.trim()}return "..."};
  el.innerHTML=MT.map(([n,l,c,p],i)=>{const v=val(l),pc=(v.match(/\(([^)]*)\)/)||[])[1];const two=/^H\d/.test(v),vv=two?v.replace(/H\d+\s*/g,""):v;return `<div class="mt" role="button" tabindex="0" data-tgo="${MTGO[i]||""}" style="--c:${c}"><span class="mi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg></span><small>${n}${two?" <i class=\"hs2\">H1 · H2</i>":""}</small><b class="num${two?" two":""}">${esc(vv.replace(/\s*\(.*$/,""))}${pc?`<em>${esc(pc)}</em>`:""}</b></div>`}).join("");
  mkBar();
}
/* v1.26.57 Market Rates bar under the Main tiles (Main always; a farm only when Main turned Rates on) */
function mkBar(){const el=$("mnTiles");if(!el)return;let b=$("mkBar");const on=HPMODE==="ro"||(HPMODE==="farm"&&farmRates);
  if(!on){if(b)b.remove();return}
  if(!b){b=document.createElement("a");b.id="mkBar";b.href="rates.html";el.insertAdjacentElement("afterend",b)}
  if(!window.hpMarket&&window.hpMarketWatch)window.hpMarketWatch();const m=window.hpMarket;b.innerHTML=`<span class="mki">📈</span><b>Rates</b><span class="ur">مارکیٹ ریٹ</span>${m?`<span class="mkv">${esc(m.city)} <b>${esc(m.rate)}</b>${m.ch?`<i class="${m.ch>0?"mkup":"mkdn"}">${m.ch>0?"▲":"▼"}${Math.abs(m.ch)}</i>`:""} <small>${esc(m.date.slice(8)+"/"+m.date.slice(5,7))}</small></span>`:""}<span class="mkc">›</span>`}
function mnLoad(h){const id=hsLive(h);if(!id||!db)return null;const c=mnHC[id];if(c&&c.d&&Date.now()-c.t<60000)return c.d;
  if(!(c&&c.busy)){mnHC[id]={...(c||{}),busy:1};(async()=>{try{const ref=db.doc("flocks/"+id),fs=await hsOnce(ref);const fd=fs.exists?fs.data():{};
    const dd=(await hsOnce(ref.collection("days"))).docs.map(x=>x.data()).filter(x=>x&&x.day&&!dayEmpty(x)).sort((a,b)=>a.day-b.day);const wk={};let we={};
    (await hsOnce(ref.collection("weeks"))).docs.forEach(x=>{const y=x.data();if(x.id==="extra")we=y||{};else if(y&&y.week)wk[y.week]=y});
    mnHC[id]={t:Date.now(),d:{fid:id,flock:{start:fd.start,placed:fd.placed||0,openFeed:fd.openFeed||0,bagKg:fd.bagKg||50,raw:fd},days:dd,weeks:wk,wExtra:we}};if(view==="main")renderMain()}catch(e){mnHC[id]={t:Date.now(),d:null}}})()}
  return c&&c.d||null}
function mnH(h){const id=hsLive(h);if(!id)return null;if(id===flockId)return {fid:flockId,flock,days,weeks,wExtra};return mnLoad(h)}
function mnRefilter(){const g=k=>(RAW[k]||[]).filter(inF);svehs=g("salev");kvehs=g("kandav");krates=g("kandarate");gsales=(RAW.gensale||[]).filter(inFW);srates=g("salerate")}
/* v1.26.88 بقایا feed (Out Feed baq rows after End Date) leaves the store */
function baqBags(){try{return r2((typeof feeds!=="undefined"?feeds:[]).filter(x=>x.baq).reduce((a,x)=>a+(+x.bags||0),0))}catch(e){return 0}}
function withH(d,fn){if(!d||d.fid===flockId)return fn();const sv={flock,days,weeks,wExtra,flockId};flock=d.flock;days=d.days;weeks=d.weeks;wExtra=d.wExtra;flockId=d.fid;mnRefilter();
  try{return fn()}finally{flock=sv.flock;days=sv.days;weeks=sv.weeks;wExtra=sv.wExtra;flockId=sv.flockId;mnRefilter()}}
function mnStats(){const hist=compute(days),last=hist[hist.length-1]||null,sold=days.reduce((a,d)=>a+(d.sold||0),0),mort=last?last.mTot:0,end=!!(wExtra&&wExtra.finalEnd),aliveR=last?last.bRem:flock.placed;
  const wk=weekRows(hist).filter(r=>r.fcr!=null).pop();const fIn=r2(flock.openFeed+days.reduce((a,d)=>a+(d.in||0),0)),fOut=r2(days.reduce((a,d)=>a+(d.out||0),0));
  const SL=sdealers.map(d=>slTotals(d.id)),vKg=r2(SL.reduce((a,x)=>a+x.kg,0)),vRs=Math.round(SL.reduce((a,x)=>a+x.price,0)),KD=kdAllTot(),GS=gsTotal(),rKg=r2(SL.reduce((a,x)=>a+(x.rkg||0),0)+(KD.rkg||0));
  const C=costKg(end?0:aliveR,0);let lw=0,lwE=0;try{if(!end&&aliveR>0&&(last?last.day:0)>28){lw=C.aKg||0;const e=estW();if(e)lwE=Math.round(e.g*aliveR/1000)}}catch(e){}
  return {start:flock.start,day:last?last.day:null,placed:flock.placed||0,mort,sold,alive:end?0:aliveR,short:end?aliveR:0,fcr:wk?wk.fcr:null,wk:wk?wk.w:null,fIn,eat:last?last.fTot:0,fOut,store:last?last.fRem:flock.openFeed,
    sN:SL.reduce((a,x)=>a+x.n,0)+KD.n,vKg,vRs,kKg:KD.kg,kRs:Math.round(KD.price),kN:KD.n,GS,sKg:r2(vKg+KD.kg),bRs:Math.round(vRs+KD.price),sRs:Math.round(vRs+KD.price),rKg,C,end,lw,lwE}}
function mnSegs(){document.querySelectorAll(".mnhs").forEach(e=>{if(nHouses<2){e.innerHTML="";return}const p=e.dataset.p,v=mnSel[p]||(p==="flock"?"all":curHouse);let h="";for(let i=1;i<=nHouses;i++)h+=`<button type="button" class="ur${v===i?" on":""}" dir="rtl" data-h="${i}">ہاؤس ${i}</button>`;h+=`<button type="button" class="ur${v==="all"?" on":""}" data-h="all">کل</button>`;e.innerHTML=h})}
function renderMain(){
  if(!flock)return;
  if(nHouses<2){window.__mnOv=null;mnSegs();return renderMain0()}
  const D={},S={};for(let h=1;h<=nHouses;h++){D[h]=mnH(h);S[h]=D[h]?withH(D[h],mnStats):null}
  const HS=Object.keys(S).filter(h=>S[h]).map(Number),sumK=k=>HS.reduce((a,h)=>a+(S[h][k]||0),0);
  const C={g:null,src:"",aKg:r2(HS.reduce((a,h)=>a+(S[h].C.aKg||0),0)),sKg:r2(HS.reduce((a,h)=>a+(S[h].C.sKg||0),0))};C.kg=Math.round(C.aKg+C.sKg);
  const GSf=gsTotal();window.__mnOv={sRs:sumK("sRs")+GSf,sKg:r2(sumK("sKg")),alive:sumK("alive"),soldB:sumK("sold"),fb:Math.max(0,sumK("placed")-sumK("mort")),C};
  const fs=mnSel.flock||"all",ss=mnSel.sale||curHouse,part={};
  if(fs!=="all"&&fs!==curHouse&&D[fs]){withH(D[fs],renderMain0);part.flock=$("mnFlock").innerHTML;part.feed=$("mnFeed").innerHTML}
  if(ss!=="all"&&ss!==curHouse&&D[ss]){withH(D[ss],renderMain0);part.sale=$("mnSale").innerHTML}
  renderMain0();mnSegs();
  const row=(l,v,o={})=>`<tr${o.go?` data-go="${o.go}"`:""} class="${o.c||""}"><td>${l}</td><td class="num amt${o.neg?" neg":""}">${v}</td></tr>`,dot="...";
  const per=f=>HS.map(h=>"H"+h+" "+f(S[h],h)).join(" · ");
  if(fs==="all"){const pl=sumK("placed"),mo=sumK("mort");
    $("mnFlock").innerHTML="<tbody>"+row("Shed",'<span class="urf">'+esc($("shedName").textContent)+"</span>")+row("Houses",F(HS.length))+row("Flock Start",per(x=>x.start?dmy(x.start).slice(0,5):dot))+row("Day",per(x=>x.day!=null?F(x.day):dot))+row("Chicks Placed",F(pl))+
      row("Total Mortality",F(mo)+(pl?" ("+(mo/pl*100).toFixed(2)+"%)":""))+row("Birds Sold",F(sumK("sold")))+row("Birds Alive",F(sumK("alive")),{c:"tot"})+(sumK("short")?row("Birds Short (کمی)",F(sumK("short")),{neg:true}):"")+
      (sumK("lw")?row("Live Weight",F(Math.round(sumK("lw")))+" kg"+`<div class="lwsub">${per(x=>x.lw?F(Math.round(x.lw))+" kg":"...")}</div>`):"")+(sumK("lwE")?row("Today Weight (estimate)",F(sumK("lwE"))+" kg"+`<div class="lwsub">${per(x=>x.lwE?F(x.lwE)+" kg":"...")}</div>`,{c:"tot"}):"")+
      row("FCR",per(x=>x.fcr!=null?x.fcr.toFixed(2):dot))+"</tbody>";
    $("mnFeed").innerHTML="<tbody>"+row("Feed In (with opening store)",F(r2(sumK("fIn"))))+row("Feed Eaten",F(r2(sumK("eat"))))+row("Feed Out",F(r2(sumK("fOut")+baqBags())))+row("Feed In Store",F(r2(sumK("fIn")-sumK("fOut")-sumK("eat")-baqBags())),{c:"tot"})+"</tbody>"}
  else if(part.flock){$("mnFlock").innerHTML=part.flock;$("mnFeed").innerHTML=part.feed}
  if(ss==="all"){const bRs=sumK("bRs"),rKg=sumK("rKg");
    $("mnSale").innerHTML="<tbody>"+row("Vehicles",F(sumK("sN")),{go:"sale"})+row("Weight Sold (kg)",F(r2(sumK("sKg"))),{go:"sale"})+HS.map(h=>row("ہاؤس "+h+" · kg / Rs",F(S[h].sKg)+" kg · "+F(S[h].sRs),{c:"sub",go:"sale"})).join("")+row("Average Rate (Rs per kg)",rKg&&bRs?F(r2(bRs/rKg)):dot,{go:"sale"})+(GSf?row("General Sale (Rs) · farm",F(GSf),{c:"sub",go:"sale"}):"")+row("Total Sale (Rs)",F(sumK("sRs")+GSf),{c:"tot",go:"sale"})+"</tbody>"}
  else if(part.sale)$("mnSale").innerHTML=part.sale;
  {const fsT=r2(sumK("fIn")-sumK("fOut")-sumK("eat")-baqBags());for(const tr of document.querySelectorAll("#mnFeed tr")){const c=tr.querySelectorAll("td");if(c.length>=2&&c[0].textContent.trim().startsWith("Feed In Store"))c[c.length-1].textContent=F(fsT)}} /* one farm store in every house view */
  mnTiles();
}
function renderMain0(){
  if(!flock)return;
  const hist=compute(days), last=hist[hist.length-1]||null, dot="...";
  const row=(l,v,o={})=>`<tr${o.go?` data-go="${o.go}"`:""} class="${o.c||""}"><td>${l}</td><td class="num amt${o.neg?" neg":""}">${v}</td></tr>`;
  const sold=days.reduce((a,d)=>a+(d.sold||0),0), mort=last?last.mTot:0, alive=last?last.bRem:flock.placed;
  const wk=weekRows(hist).filter(r=>r.fcr!=null).pop();
  $("mnFlock").innerHTML="<tbody>"+row("Shed",'<span class="urf">'+esc($("shedName").textContent)+"</span>")+row("Flock Start",dateFor(1))+row("Day",last?F(last.day):dot)+row("Chicks Placed",F(flock.placed))+ckRows()+
    row("Total Mortality",F(mort)+(flock.placed?" ("+(mort/flock.placed*100).toFixed(2)+"%)":""))+row("Birds Sold",F(sold))+(wExtra&&wExtra.finalEnd?row("Birds Alive","0",{c:"tot"})+(alive?row("Birds Short (کمی)",F(alive),{neg:alive>0}):""):row("Birds Alive",F(alive),{c:"tot"}))+(()=>{if(!(alive>0)||(wExtra&&wExtra.finalEnd)||todayDay()<=28)return "";const w=costKg(alive,0);const e=typeof oldView!=="undefined"&&oldView?null:estW();return row("Live Weight",w.aKg?F(Math.round(w.aKg))+" kg"+`<div class="lwsub">avg ${F(w.g)} g · ${esc(w.src)}</div>`:"...")+(e?row("Today Weight (estimate)",F(Math.round(e.g*alive/1000))+" kg"+`<div class="lwsub">avg ${F(e.g)} g · day ${e.day} · +${F(e.gain)} g/day</div>`,{c:"tot"}):"")})()+
    row("FCR"+(wk?" (week "+wk.w+")":""),wk?wk.fcr.toFixed(2):dot)+row("FCR International",wk&&wk.totW?(wk.tFeed*(flock.bagKg||50)/wk.totW).toFixed(2):dot)+"</tbody>";
  const fIn=r2(flock.openFeed+days.reduce((a,d)=>a+(d.in||0),0)), fOut=r2(days.reduce((a,d)=>a+(d.out||0),0));
  $("mnFeed").innerHTML="<tbody>"+row("Feed In (with opening store)",F(fIn),{go:"daily"})+row("Feed Eaten",F(last?last.fTot:0),{go:"daily"})+row("Feed Out",F(r2(fOut+baqBags())),{go:"daily"})+row("Feed In Store",F(r2((last?last.fRem:flock.openFeed)-baqBags())),{c:"tot",go:"daily",neg:last&&last.fRem-baqBags()<0})+"</tbody>";
  const SL=sdealers.map(d=>slTotals(d.id)), sRcv=Math.round(sdealers.reduce((a,d,i)=>a+(d.cash?SL[i].recv:0),0)), sCashRs=Math.round(sdealers.reduce((a,d,i)=>a+(d.cash?SL[i].price:0),0)), vKg=r2(SL.reduce((a,x)=>a+x.kg,0)), vRs=Math.round(SL.reduce((a,x)=>a+x.price,0)), KD=kdAllTot(), sKg=r2(vKg+KD.kg), GS=gsTotal(), bRs=Math.round(vRs+KD.price), sRs=Math.round(bRs+GS), sN=SL.reduce((a,x)=>a+x.n,0)+KD.n, rKg=r2(SL.reduce((a,x)=>a+(x.rkg||0),0)+(KD.rkg||0));
  $("mnSale").innerHTML="<tbody>"+row("Vehicles",F(sN),{go:"sale"})+row("Weight Sold (kg)",F(sKg),{go:"sale"})+(KD.n?row("Vehicle Sale (Saafi kg)",F(vKg),{c:"sub",go:"sale"})+row("Kanda Sale (kg)",F(KD.kg),{c:"sub",go:"sale"}):"")+row("Average Rate (Rs per kg)",rKg&&bRs?F(r2(bRs/rKg)):dot,{go:"sale"})+(KD.n||GS?row("Vehicle Sale (Rs)",F(vRs),{c:"sub",go:"sale"})+(KD.n?row("Kanda Sale (Rs)",F(KD.price),{c:"sub",go:"sale"}):""):"")+(GS?row("General Sale (Rs)",F(GS),{c:"sub",go:"sale"}):"")+row("Total Sale (Rs)",F(sRs),{c:"tot",go:"sale"})+(sdealers.some(d=>d.cash)?row("Cash Received",F(sRcv),{c:"sub",go:"sale"})+row("Cash Remaining",F(r2(sCashRs-sRcv)),{c:"sub",go:"sale"}):"")+"</tbody>";
  const sum=(l,k)=>Math.round(l.reduce((a,x)=>a+(x[k]||0),0));
  const gen=sum(spends.filter(x=>x.type!=="break"),"amount");
  const fdIn=sum(feeds.filter(x=>x.kind==="in"),"price"), fdOut=sum(feeds.filter(x=>x.kind==="out"),"price"), fdW=flock&&flock.raw&&flock.raw.feedTotal||0, FC=fdCost(last), feedC=Math.round(fdW||FC.cost);
  const mdW=flock&&flock.raw&&flock.raw.medTotal||0, mdU=wExtra&&wExtra.medUsed||0, med=mdU?Math.round(mdU):Math.round((mdW||storeTot()+sum(medbuys.filter(mbCounted),"price"))-moTot());
  const adv=sum(sups.filter(x=>x.type!=="break"),"amount");
  const X=saX(), people=sals.filter(x=>x.kind==="person");
  const pay=saPayDate()||todayISO(), sal=r2(people.reduce((a,x)=>a+saTotal(x,pay),0));
  const sxT=sxOn()?sxTot():0,lab=Math.round(sal+(X.caching||0)+saFeedCalc().amt+(X.birdfee||0)+sxT), net=Math.round(lab-adv);
  const grand=Math.round(gen+feedC+med+lab);
  $("mnExp").innerHTML="<tbody>"+row("General (incl. chicks)",F(gen),{go:"spend:gen"})+
    (fdW?row("Feed (written total)",F(feedC),{go:"feed"}):(FC.mode==="normal"?row("Feed (In − Out)",F(feedC),{go:"feed"})+row("In value",F(fdIn),{c:"sub",go:"feed"})+row("Out value","− "+F(fdOut),{c:"sub",go:"feed"}):row(FC.mode==="check"?"Feed (Check Cost · eaten)":"Feed (eaten · flock closed)",F(feedC),{go:"feed"})+FC.rows.filter(x=>x.eat||x.cost).map(x=>row(esc(x.t||"...")+" · "+F(x.eat)+" bags eaten",F(x.cost),{c:"sub",go:"feed"})).join("")+(FC.mode==="check"&&FC.storeB?row("Left · "+F(FC.storeB)+" bags (not in cost)",F(FC.storeV),{c:"sub",go:"feed"}):"")))+
    row(mdU?"Medicine (used · written)":mdW?"Medicine (written total)":"Medicine (store + dealers)",F(med),{go:"med"})+
    row("Labour (salary till "+dmy(pay)+")",F(lab),{go:"spend:sal"})+(sxT?row("incl. Salary",F(sxT),{c:"sub",go:"spend:sal"}):"")+
    row("Advance (paid)",F(adv),{c:"sub",go:"spend:sup"})+
    row("Net Salary (to pay)",F(net),{c:"sub",go:"spend:sal",neg:net<0})+
    row("Grand Total (Rs)",F(grand),{c:"tot big"})+"</tbody>";
  $("mnGrand").textContent=rs(grand);window.__mn={grand,feedC,sRs,alive,soldB:sold,fb:Math.max(0,(flock.placed||0)-(mort||0)),fdW:!!fdW};
  const OV=window.__mnOv||null;const sRsP=OV?OV.sRs:sRs,sKgP=OV?OV.sKg:sKg;if(OV){window.__mn.alive=OV.alive;window.__mn.soldB=OV.soldB;window.__mn.fb=OV.fb;window.__mn.sRs=OV.sRs}
  const pl=Math.round(sRsP-grand);
  window.hpGrandExp=grand;{let pk=0;try{pk=costKg(alive,grand).cost||0}catch(e){}window.hpExpCat={feed:feedC,gen,med,lab,perKg:pk}}$("mnRes").innerHTML="<tbody>"+row("Total Sale"+(OV?" (all houses)":""),F(sRsP))+row("Grand Total Expenses","− "+F(grand))+(showPL?row(pl>=0?"Profit":"Loss",F(Math.abs(pl)),{c:"tot big",neg:pl<0}):row("Profit / Loss",dot,{c:"tot big"}))+
    (()=>{const al=window.__mn.alive,C=OV&&OV.C?{...OV.C,cost:OV.C.kg?r2(grand/OV.C.kg):0}:costKg(al,grand);const ts=(l,v)=>`<tr class="twsub"><td>${l}</td><td class="num amt">${v}</td></tr>`;const oN=(wExtra&&wExtra.finalEnd?0:al)+(window.__mn.soldB||0),oG=C.kg&&oN>0?Math.round(C.kg*1000/oN):0;return `<tr class="twrow"><td><span class="ckhd">Total Weight</span><span class="twar"> ${window.twOpen?"▾":"▸"}</span></td><td class="num amt">${C.kg?F(C.kg)+" kg":dot}</td></tr>`+ts("Overall Average (all birds)",oG?F(oG)+" g":dot)+ts("Average Weight"+(C.src?" ("+C.src+")":""),C.g?F(C.g)+" g":dot)+ts("Alive Birds"+(C.g?" ("+(C.g/1000).toFixed(3)+" × "+F(al)+")":""),C.aKg?F(Math.round(C.aKg))+" kg":dot)+ts("Sold (Vehicle + Kanda)",C.sKg?F(Math.round(C.sKg))+" kg":dot)+row("Cost per kg",C.cost?F(C.cost):dot,{c:"tot"})})()+
    row("Cost per Bird",window.__mn.fb>0?F(r2(grand/window.__mn.fb)):dot)+row("Cost per kg Sold",showPL&&sKgP?F(r2(grand/sKgP)):dot)+"</tbody>"+
    (showPL?"":`<tbody class="hpHelp"><tr><td colspan="2" style="color:var(--muted);font-size:11px">Press "Calculate Profit" to count Profit / Loss.</td></tr></tbody>`);
  if(document.activeElement!==$("mnAvgW"))$("mnAvgW").value=wExtra.costAvgW||"";$("mnAvgSave").disabled=!canWrite;
  const pb=$("plBtn");if(pb){pb.textContent=showPL?"Hide Profit":"Calculate Profit";pb.className=showPL?"ghost":"save"}
  mnTiles();
  // v1.22: the farm login sees Sale and Profit on Main only when the main login allows it (per farm)
  const mo=moneyOK();$("mnSaleCard").hidden=$("mnResCard").hidden=!mo;if($("fcBtn"))$("fcBtn").hidden=allFlocks.length<2;$("mnExpH").textContent=(mo?"4":"3")+". Expenses";
}
// cost per kg of live weight: average weight typed in Main, else the last weekly weight of the FCR section
/* v1.26.43: today's average weight estimate from the growth between the last two weekly weights */
function estW(){const W=Object.values(weeks).filter(x=>x.weight>0&&x.week).sort((a,b)=>a.week-b.week);if(W.length<2||!flock||!flock.start)return null;
  const a=W[W.length-2],b=W[W.length-1],gain=(b.weight-a.weight)/((b.week-a.week)*7);if(!(gain>0))return null;
  const day=todayDay();if(day<=28)return null;const ahead=Math.max(0,Math.min(14,day-b.week*7));
  return {g:Math.round(b.weight+gain*ahead),gain:Math.round(gain),day,from:b.week}}
function soldKgTo(D){return r2(svehs.filter(x=>!D||!x.date||x.date<=D).reduce((a,x)=>a+slSaafi(x),0)+kvehs.filter(x=>!D||!x.date||x.date<=D).reduce((a,x)=>a+kdTot(x),0))}
/* cost check: newest average weight (sale day or FCR week). From v1.26.15 (the older copy was never used) */
function costKg(alive,grand){
  if(wExtra&&wExtra.finalEnd)alive=0; // v1.29: flock ended -> leftover birds count 0, only sold weight
  const typed=wExtra.costAvgW>0?wExtra.costAvgW:null;
  const wk=Object.values(weeks).filter(x=>x.weight>0).sort((a,b)=>b.week-a.week)[0]||null;
  let sl=null;try{const h=compute(days).filter(r=>r.avgW>0);sl=h.length?h[h.length-1]:null}catch(e){}
  let g=null,src="";
  if(typed){g=typed;src="written"}
  else if(sl&&(!wk||sl.day>=wk.week*7)){g=Math.round(sl.avgW*1000);src="sale · day "+sl.day}
  else if(wk){g=wk.weight;src="week "+wk.week}
  const aKg=g&&alive>0?r2(g*alive/1000):0,sKg=soldKgTo(),kg=g||sKg?Math.round(aKg+sKg):0;return {g,src,aKg,sKg,kg,cost:kg?r2(grand/kg):0}}
