/* farm-pdf.js - moved out of farm.html (code clean-up). Loaded before the main farm script. Same code, same order. */
async function finalPoster(toast){
  const dl=window.claude?.use?await window.claude.use("downloads"):null;
  if(!dl){toast("Download is not available here.",true);return}
  if(!flock){toast("No flock started yet.",true);return}
  const X=finalFcr();if(X.going){toast("سیل جاری ہے۔ پہلے End Date سیو کریں۔",true);return}if(!X.kg){toast("No sale yet. The Final FCR needs the sold weight.",true);return}
  toast("Making poster… please wait");
  try{await pdfLibs()}catch(e){toast("Could not load the picture maker. Please close and open the app again.",true);return}
  let t=0;try{t=(parseInt(localStorage.getItem("hpg-poster")||"-1",10)+1)%PT.length;localStorage.setItem("hpg-poster",String(t))}catch(e){}
  const th=PT[t], end=X.end||todayISO(), Fz=x=>Number(x).toLocaleString("en-US");
  const dayN=Math.round((new Date(end+"T12:00:00")-new Date(flock.start+"T12:00:00"))/864e5)+1;
  const cards=[["ٹوٹل چوزہ",Fz(X.placed),"chick"],["ٹوٹل موٹیلٹی",Fz(X.mort),"dead"],["باقی چوزہ",Fz(X.rem),"chick"],["ٹوٹل وزن",Fz(Math.round(X.kg))+"<small>کلو</small>","kg"],["ٹوٹل فیڈ",Fz(X.feed)+"<small>بیگ</small>","bag"],["ایوریج",(X.avg?Fz(Math.round(X.avg*1000)):"...")+"<small>گرام</small>","scale"]];
  const host=document.createElement("div");host.style.cssText="position:fixed;left:-20000px;top:0;width:1024px;height:1536px;overflow:hidden";
  host.innerHTML=`<div class="hpo ${th.cls}" style="--bg:${th.bg};--hd:${th.hd};--gold:${th.gold};--dayb:${th.dayb};--ftc:${th.ftc}">
  <div class="hd"><img src="img/logo-1024.png" alt=""><div class="t"><div class="b">حسین پروٹین گروپ</div><div class="f">${esc(shedNm)}</div><div class="e">FINAL FCR · COMPLETE FLOCK</div></div></div>
  <div class="day"><span class="u">فائنل ایف سی آر</span><span class="num">Day ${dayN}</span></div>
  <div class="grid">${cards.map(([l,v,ic],i)=>`<div class="c" style="--k:${th.k[i]};--kb:${th.kb[i]}"><div class="ic">${PI[ic](th.k[i])}</div><div class="x"><div class="l">${l}</div><div class="v num">${v}</div></div></div>`).join("")}
  <div class="c fcr" style="--k:${th.k[6]};--kb:${th.kb[6]}"><div class="ic">${PI.chart(th.k[6])}</div><div class="x"><div class="l">ایف سی آر</div><div class="v num">${X.fcr?X.fcr.toFixed(2):"..."}</div></div></div></div>
  <div class="ft">معیاری پولٹری ـ صحت مند مستقبل<span class="d">Flock ${dmy(flock.start).replace(/\//g,"-")} to ${dmy(end).replace(/\//g,"-")} · Hussain Protein</span></div></div>`;
  document.body.appendChild(host);
  try{
    await Promise.all([...host.querySelectorAll("img")].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r})));
    try{await document.fonts.ready}catch(e){}
    const cv=await html2canvas(host.querySelector(".hpo"),{scale:1,width:1024,height:1536,backgroundColor:"#ffffff",useCORS:true,logging:false});
    const blob=await new Promise(r=>cv.toBlob(r,"image/jpeg",0.9));
    const file="Final FCR Poster - "+dmy(end).replace(/\//g,"-")+".jpg";
    await dl.save({filename:file,data:blob,mimeType:"image/jpeg"});
    toast("Poster ready: "+file+" (design "+(t+1)+")");
  }catch(e){toast("Could not make the poster. Please try again.",true)}
  finally{host.remove()}
}
async function billPdf(o,toast){
  const dl=window.claude?.use?await window.claude.use("downloads"):null;
  if(!dl){toast("PDF download is not available here.",true);return}
  toast("Making PDF bill…");
  try{await pdfLibs()}catch(e){toast("Could not load the PDF maker. Please close and open the app again.",true);return}
  const W=794,H=1123,PX=40,PY=36, box=document.createElement("div");
  box.className="billpg";box.style.cssText=`position:fixed;left:-20000px;top:0;width:${W}px;background:#fff;color:#111;padding:${PY}px ${PX}px;box-sizing:border-box`;
  box.innerHTML=`<div class="blogo"><img src="img/logo-1024.png" alt=""></div><div class="bh1">Hussain Protein</div>${shedNm?`<div class="bh2">${esc(shedNm)}</div>`:""}<div class="bh3">${esc(o.title)}</div>
    <table class="binfo"><tbody>${o.info.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table>
    <table class="btab${o.fit?" fit":""}">${o.table}</table>${o.sum?`<table class="bsum"><tbody>${o.sum.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table>`:""}${(o.more||[]).map(m=>`<div class="bsec">${esc(m.h)}</div><table class="btab">${m.table}</table>`).join("")}
    <div class="bfoot">Hussain Protein · Bill made on ${dmy(todayISO())}</div>`;
  // text cells keep a fixed width: long name lists go to the next line after a comma, never off the page
  box.querySelectorAll(".btab td:not(.r)").forEach(td=>{if(td.textContent.length>14&&!td.hasAttribute("colspan")){td.classList.add("bw");const w=document.createTreeWalker(td,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())n.nodeValue=n.nodeValue.replace(/,(?=\S)/g,",\u200B")}});
  document.body.appendChild(box);
  try{
    if(document.fonts&&document.fonts.ready)await document.fonts.ready;
    await Promise.all([...box.querySelectorAll("img")].map(i=>i.decode?i.decode().catch(()=>{}):null));
    box.querySelectorAll("table").forEach(t=>{let f=12.5;while(t.scrollWidth>W-2*PX+1&&f>8){f-=.5;t.style.fontSize=f+"px"}});
    const top=box.getBoundingClientRect().top, total=box.offsetHeight, ph=H-2*PY;
    const cuts=[...box.querySelectorAll(".btab tr,.bsum,.bfoot,.binfo")].map(e=>Math.round(e.getBoundingClientRect().bottom-top));
    const real=[...box.querySelectorAll(".btab tr,.bsum,.binfo,.bsec")].map(e=>Math.round(e.getBoundingClientRect().bottom-top)),lastReal=Math.max(0,...real);
    const pages=[];let pos=0;
    while(pos<total-1){if(pos&&lastReal<=pos+2)break;const lim=pos+(pos?ph:H-PY);if(total<=lim){pages.push([pos,total]);break}
      const c=cuts.filter(y=>y>pos+40&&y<=lim);const end=c.length?Math.max(...c):lim;pages.push([pos,end]);pos=end}
    const cv=await html2canvas(box,{scale:2,backgroundColor:"#ffffff",logging:false,windowWidth:W});
    // v1.26.7: a one-page bill gets a page only as tall as the bill (no empty half page); longer bills stay A4
    const A4W=595.28,pk0=A4W/W,one=pages.length===1?Math.max(320,Math.round((pages[0][1]-pages[0][0]+PY)*pk0+26)):0;
    const k=cv.width/W, pdf=new jspdf.jsPDF({unit:"pt",format:one?[A4W,one]:"a4",orientation:one&&one<A4W?"l":"p"}), pw=pdf.internal.pageSize.getWidth(), pk=pw/W;
    pages.forEach(([a,b],i)=>{if(i){const lh=i===pages.length-1?Math.max(200,Math.round((b-a+2*PY)*pk0+26)):0;if(lh&&lh<841)pdf.addPage([A4W,lh],lh<A4W?"l":"p");else pdf.addPage("a4","p")}const c=document.createElement("canvas");c.width=cv.width;c.height=Math.round((b-a)*k);
      const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(cv,0,Math.round(a*k),cv.width,c.height,0,0,c.width,c.height);
      pdf.addImage(c.toDataURL("image/jpeg",0.92),"JPEG",0,i?PY*pk:0,pw,(b-a)*pk);
      pdf.setFontSize(9);pdf.setTextColor(120);pdf.text("Page "+(i+1)+" of "+pages.length,pw/2,pdf.internal.pageSize.getHeight()-14,{align:"center"})});
    const blob=pdf.output("blob");
    try{await dl.save({filename:o.file.replace(/[\\/:*?"<>|]+/g,"-")+".pdf",data:blob});toast("PDF bill ready: "+o.file+".pdf")}
    catch(e){toast(e&&e.code==="declined"?"Download cancelled.":"Could not download the PDF. Please try again.",!(e&&e.code==="declined"))}
  }catch(e){toast("Could not make the PDF. Please try again.",true)}
  finally{box.remove()}
}
// ---------- full farm report (Main tab button; farm and main login) ----------
async function dailyPdf(toast){
  const dl=window.claude?.use?await window.claude.use("downloads"):null;
  if(!dl){toast("PDF download is not available here.",true);return}
  if(!flock){toast("No flock started yet.",true);return}
  toast("Making daily report… please wait");
  try{await pdfLibs()}catch(e){toast("Could not load the PDF maker. Please close and open the app again.",true);return}
  render();
  const T=id=>{const t=$(id);return t?`<table class="${t.className}">${t.innerHTML}</table>`:""};
  const oldTab=tab, histOf=k=>{tab=k;render();return T("hist")};
  const hFeed=histOf("feed"),hBird=histOf("bird"),hMed=histOf("med");tab=oldTab;render();
  const inner=`<div class="rh"><span class="rlogo"><img src="img/logo-1024.png" alt=""><b>HUSSAIN PROTEIN</b></span><div><div class="u">${esc(shedNm)}</div><small>Daily Report · Flock start ${dateFor(1)} · ${dmy(todayISO()).replace(/\//g,"-")}</small></div></div>
    <h3 class="ur">روزانہ رپورٹ: فیڈ (بیگ)</h3><div class="rtl">${hFeed}</div>
    <h3 class="ur">روزانہ رپورٹ: برڈ</h3><div class="rtl">${hBird}</div>
    <h3>Used Medicine</h3>${hMed}
    <h3 class="ur">FCR (ہفتہ وار)</h3><div class="rtl">${T("fcrTable")}</div>
    <h3>Final FCR (Complete Flock)</h3>${T("ffTable")}
    <div class="rfoot">Hussain Protein · Daily report made on ${dmy(todayISO())}</div>`;
  return rptPdf(inner,"Daily Report - "+dmy(todayISO()).replace(/\//g,"-"),dl,toast);
}
async function fcrPdf(toast){
  const dl=window.claude?.use?await window.claude.use("downloads"):null;
  if(!dl){toast("PDF download is not available here.",true);return}
  if(!flock){toast("No flock started yet.",true);return}
  const fin=$("fcrFin").checked, wk=$("fcrWk").checked;
  if(!wk&&!fin){toast("پہلے ویکلی یا فائنل ایف سی آر پر ٹِک لگائیں۔",true);return}
  if(fin&&finalFcr().going){toast("سیل جاری ہے۔ پہلے End Date سیو کریں۔",true);return}
  if(fin&&!wk&&!finalFcr().kg){toast("No sale yet. The Final FCR needs the sold weight.",true);return}
  toast("Making FCR PDF… please wait");
  try{await pdfLibs()}catch(e){toast("Could not load the PDF maker. Please close and open the app again.",true);return}
  render();
  const T=id=>{const t=$(id);return t?`<table class="${t.className}">${t.innerHTML}</table>`:""}, X=fin?finalFcr():null;
  const inner=`<div class="rh"><span class="rlogo"><img src="img/logo-1024.png" alt=""><b>HUSSAIN PROTEIN</b></span><div><div class="u">${esc(shedNm)}</div><small>FCR Report · Flock start ${dateFor(1)} · ${dmy(todayISO()).replace(/\//g,"-")}</small></div></div>
    ${wk?`<h3 class="ur">FCR (ہفتہ وار)</h3><div class="rtl">${T("fcrTable")}</div>
    <p style="font-size:13px">Total Weight (kg) = Average Weight (g) × Remaining Bird ÷ 1000 + Sold Weight (Vehicle + Kanda) · FCR = Total Weight (kg) ÷ Total Feed (bags)</p>`:""}
    ${fin?`<h3>Final FCR (Complete Flock)</h3>${T("ffTable")}<p style="font-size:13px">FCR = Total Weight ÷ Total Feed${X.fcr?" = "+F(X.kg)+" ÷ "+F(X.feed)+" = <b>"+X.fcr.toFixed(2)+"</b>":""}</p>`:""}
    <div class="rfoot">Hussain Protein · FCR report made on ${dmy(todayISO())}</div>`;
  return rptPdf(inner,(fin&&wk?"FCR Report with Final - ":fin?"Final FCR Report - ":"FCR Report - ")+dmy(todayISO()).replace(/\//g,"-"),dl,toast);
}
/* v1.26.43: full report graphs - daily mortality, daily feed eaten, weekly average weight */
function rptBars(title,unit,pts,color,line,cw){if(!pts.length)return "";const W=cw||720,H=190,L=46,B=26,T=16,mx=Math.max(...pts.map(p=>p.v),1),n=pts.length,bw=(W-L-8)/n,y=v=>T+(H-T-B)*(1-v/mx);
  let g=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:4px 0 10px">`;
  [0,.5,1].forEach(f=>{const v=mx*f,yy=y(v);g+=`<line x1="${L}" x2="${W-4}" y1="${yy}" y2="${yy}" stroke="#e3e9ef"/><text x="${L-6}" y="${yy+4}" font-size="11" text-anchor="end" fill="#6b7b8b">${F(Math.round(v))}</text>`});
  if(line){let d="";const ls=Math.max(1,Math.ceil(n/16)),rr=n>16?2.6:4;pts.forEach((p,i)=>{const cx=L+bw*i+bw/2;d+=(i?"L":"M")+cx.toFixed(1)+" "+y(p.v).toFixed(1);g+=`<circle cx="${cx.toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="${rr}" fill="${color}"/>`;if(i%ls&&i!==n-1&&i!==pts.findIndex(q=>q.v===mx))return;g+=`<text x="${cx.toFixed(1)}" y="${(y(p.v)-8).toFixed(1)}" font-size="11" text-anchor="middle" fill="#173f66">${F(p.v)}</text>`});g+=`<path d="${d}" fill="none" stroke="${color}" stroke-width="2.5"/>`}
  else pts.forEach((p,i)=>{const x=L+bw*i+bw*.12,h=Math.max(0,H-B-y(p.v));g+=`<rect x="${x.toFixed(1)}" y="${y(p.v).toFixed(1)}" width="${(bw*.76).toFixed(1)}" height="${h.toFixed(1)}" fill="${color}" rx="1.5"/>`});
  const st=Math.max(1,Math.ceil(n/16));pts.forEach((p,i)=>{if(i%st&&i!==n-1)return;g+=`<text x="${(L+bw*i+bw/2).toFixed(1)}" y="${H-8}" font-size="11" text-anchor="middle" fill="#6b7b8b">${esc(p.l)}</text>`});
  const tot=unit==="g"?"":` · Total ${F(r2(pts.reduce((a,p)=>a+p.v,0)))} ${unit}`;
  return `<h4 style="font-size:15px;color:#173f66">Graph · ${esc(title)}${tot}</h4>`+g+"</svg>"}
function rptCharts(){const h=compute(days);const m=h.map(r=>({l:String(r.day),v:r.m24||0})),f=h.map(r=>({l:String(r.day),v:r2(r.f24||0)}));
  const w=Object.values(weeks).filter(x=>x.weight>0&&x.week).sort((a,b)=>a.week-b.week).map(x=>({l:"Week "+x.week,v:x.weight}));
  const out=rptBars("Daily Mortality (birds) · by day","birds",m,"#d64545",1)+rptBars("Daily Feed Eaten (bags) · by day","bags",f,"#1c5d93",1)+rptBars("Average Weight (g) · by week","g",w,"#2e8b57",1);
  return out}
async function fullReport(withMoney,toast){
  const dl=window.claude?.use?await window.claude.use("downloads"):null;
  if(!dl){toast("PDF download is not available here.",true);return}
  if(!flock){toast("No flock started yet.",true);return}
  toast("Making full report… please wait");
  try{await pdfLibs()}catch(e){toast("Could not load the PDF maker. Please close and open the app again.",true);return}
  // make sure every section is drawn with the latest data
  renderMain();render();renderSpend();renderSup();renderSal();renderFeed();renderMed();renderSale();
  const T=id=>{const t=$(id);return t?`<table class="${t.className}">${t.innerHTML}</table>`:""};
  const oldTab=tab, histOf=k=>{tab=k;render();return T("hist")};
  const hFeed=histOf("feed"),hBird=histOf("bird"),hMed=histOf("med");tab=oldTab;render();
  let res=T("mnRes");
  if(!withMoney){const d=document.createElement("div");d.innerHTML=res;d.querySelectorAll("tr").forEach(r=>{const k=(r.cells[0]||{}).textContent||"";if(!/^(Grand Total Expenses|Cost per Bird|Average Weight|Birds \(chicks|Total Weight|Cost per kg$)/.test(k))r.remove()});res=d.innerHTML}
  const secs=(sel)=>[...document.querySelectorAll(sel)].map(el=>{const t=el.querySelector("table").cloneNode(true);t.querySelectorAll(".drvc").forEach(c=>c.remove());t.querySelectorAll(".dcs").forEach(c=>c.colSpan-=1);return `<h4>${esc(el.querySelector(".mbdname").textContent)} · ${esc(el.querySelector(".mbdtot").textContent)}</h4><table class="${t.className}">${t.innerHTML}</table>`}).join("");
  const inner=`<div class="rh"><span class="rlogo"><img src="img/logo-1024.png" alt=""><b>HUSSAIN PROTEIN GROUP</b></span><div><div class="u">${esc(shedNm)}</div><small>Flock start ${dateFor(1)} · Report ${dmy(todayISO()).replace(/\//g,"-")}</small></div></div>
        <div class="rsum"><h3>Main Summary</h3>${T("mnFlock")}</div>
    <div class="rsum"><h3>Feed Summary (bags)</h3>${T("mnFeed")}</div>
    ${withMoney?`<div class="rsum"><h3>Income (Sale)</h3>${T("mnSale")}</div>`:""}
    <div class="rsum"><h3>Expenses · ${esc($("mnGrand").textContent)}</h3>${T("mnExp")}</div>
    <div class="rsum"><h3>Result</h3>${res}</div>
    ${weAccRows().length?`<div class="rsum"><h3>Weight Estimate Record</h3>${T("weAccT")}</div>`:""}
    ${rptCharts()}
    <h3 class="ur">روزانہ رپورٹ: فیڈ (بیگ)</h3><div class="rtl">${hFeed}</div>
    <h3 class="ur">روزانہ رپورٹ: برڈ</h3><div class="rtl">${hBird}</div>
    <h3>Daily Medicine</h3>${hMed}
    <h3 class="ur">FCR (ہفتہ وار)</h3><div class="rtl">${T("fcrTable")}</div>
    <h3>Final FCR (Complete Flock)</h3>${T("ffTable")}
    <h3>Spendings</h3>${T("spTable")}
    <h3>Supervisor Advance</h3>${T("suTable")}
    <h3>Salary</h3>${T("saTable").replace(/<t[hd][^>]*\bd1\b[^>]*>[\s\S]*?<\/t[hd]>/g,"")}${T("saFinal")}
    <h3>Feed · In</h3>${T("fdTable")}<h3>Feed · Out</h3>${T("fdTableOut")}<h3>Feed by Type</h3>${T("fdTypeTable")}
    <h3>Medicine · ${esc($("mbAll").textContent)}</h3>${secs("#mbDealers .mbsec")}${medouts.length?`<h3>Out Medicine · ${esc($("moAllT").textContent)}</h3>${T("moTable")}`:""}
    ${withMoney?`<h3>Sale · ${esc($("slAll").textContent)}</h3>${secs("#slDealers .slsec")||"<p>No sale yet.</p>"}${kvehs.length?`<h3>Kanda Sale · ${esc($("kdAll").textContent)}</h3>${secs("#kdDealers .kdsec")}`:""}${gsales.length?`<h3>General Sale · ${esc($("gsAll").textContent)}</h3>${T("gsTable")}`:""}`:""}
    <div class="rfoot">Hussain Protein · Report made on ${dmy(todayISO())}</div>`;
  return rptPdf(inner,"Hussain Protein Report - "+dmy(todayISO()).replace(/\//g,"-"),dl,toast);
}
async function rptPdf(inner,file,dl,toast){
  const W=794,H=1123,PX=34,PY=32, box=document.createElement("div");
  box.className="rptpg";box.style.cssText=`position:fixed;left:-20000px;top:0;width:${W}px;background:#fff;padding:${PY}px ${PX}px;box-sizing:border-box`;
  box.innerHTML=inner;
  box.querySelectorAll("[data-go],[data-day],[data-week],[data-mb],[data-sv]").forEach(e=>{e.removeAttribute("data-go")});
  document.body.appendChild(box);
  try{
    // long name lists stay inside their fixed-width cell: next line after a comma, never mid-word
    box.querySelectorAll("td.w,td.medt,td.dsc,td.cpc").forEach(td=>{const w=document.createTreeWalker(td,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())n.nodeValue=n.nodeValue.replace(/,(?=\S)/g,",\u200B")});
    if(document.fonts&&document.fonts.ready)await document.fonts.ready;
    await Promise.all([...box.querySelectorAll("img")].map(i=>i.decode?i.decode().catch(()=>{}):null));
    const top=box.getBoundingClientRect().top, total=box.offsetHeight, ph=H-2*PY;
    const cuts=[...box.querySelectorAll("tr,h3,h4,.rfoot")].map(e=>Math.round((e.tagName==="H3"||e.tagName==="H4"?e.getBoundingClientRect().top:e.getBoundingClientRect().bottom)-top));
    const real=[...box.querySelectorAll("tr,h3,h4")].map(e=>Math.round(e.getBoundingClientRect().bottom-top)),lastReal=Math.max(0,...real);
    const pages=[];let pos=0;
    while(pos<total-1){if(pos&&lastReal<=pos+2)break;const lim=pos+(pos?ph:H-PY);if(total<=lim){pages.push([pos,total]);break}
      const c=cuts.filter(y=>y>pos+40&&y<=lim);const end=c.length?Math.max(...c):lim;pages.push([pos,end]);pos=end}
    const cv=await html2canvas(box,{scale:2,backgroundColor:"#ffffff",logging:false,windowWidth:W});
    // v1.26.7: a one-page report also gets a page only as tall as the content
    const A4W=595.28,pk0=A4W/W,one=pages.length===1?Math.max(320,Math.round((pages[0][1]-pages[0][0]+PY)*pk0+26)):0;
    const k=cv.width/W, pdf=new jspdf.jsPDF({unit:"pt",format:one?[A4W,one]:"a4",orientation:one&&one<A4W?"l":"p"}), pw=pdf.internal.pageSize.getWidth(), pk=pw/W;
    pages.forEach(([a,b],i)=>{if(i){const lh=i===pages.length-1?Math.max(200,Math.round((b-a+2*PY)*pk0+26)):0;if(lh&&lh<841)pdf.addPage([A4W,lh],lh<A4W?"l":"p");else pdf.addPage("a4","p")}const c=document.createElement("canvas");c.width=cv.width;c.height=Math.round((b-a)*k);
      const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(cv,0,Math.round(a*k),cv.width,c.height,0,0,c.width,c.height);
      pdf.addImage(c.toDataURL("image/jpeg",0.9),"JPEG",0,i?PY*pk:0,pw,(b-a)*pk);
      pdf.setFontSize(9);pdf.setTextColor(120);pdf.text("Page "+(i+1)+" of "+pages.length,pw/2,pdf.internal.pageSize.getHeight()-14,{align:"center"})});
    try{await dl.save({filename:file+".pdf",data:pdf.output("blob")});toast("Report ready: "+file+".pdf")}
    catch(e){toast(e&&e.code==="declined"?"Download cancelled.":"Could not download the PDF. Please try again.",!(e&&e.code==="declined"))}
  }catch(e){toast("Could not make the report. Please try again.",true)}
  finally{box.remove()}
}
function finalFcrPdf(toast){
  const X=finalFcr();if(X.going){toast("سیل جاری ہے۔ پہلے End Date سیو کریں۔",true);return}if(!X.kg){toast("No sale yet. The Final FCR needs the sold weight.",true);return}
  return billPdf({title:"Final FCR",info:[["Flock Start",dmy(flock.start)],["End Date",X.end?dmy(X.end):"..."],["Report Date",dmy(todayISO())]],
    table:finalFcrTable(X).replace(/ class="num amt"/g,' class="r"').replace(/<tr class="tot">/,'<tr class="bt">').replace('<th class="amt">','<th class="r">'),
    sum:[["FCR = Total Weight ÷ Total Feed",F(X.kg)+" ÷ "+F(X.feed)+" = "+X.fcr.toFixed(2)],["Average Weight = Total Weight ÷ Remaining Bird",X.avg?X.avg.toFixed(3)+" kg":"..."]],
    file:"Final FCR - "+dmy(X.end||todayISO()).replace(/\//g,"-")},toast);
}
function pdfItems(){
  const L=[],it=(k,c,t,sub,run,o={})=>L.push({k,c,t,sub,run,...o}),txt=(e,s)=>{const x=e&&e.querySelector(s);return x?x.textContent.trim():""};
  if(view==="main")it("r","#1c5d93","Full Report PDF","اس فارم کا مکمل ریکارڈ ایک PDF میں",pt=>fullReport(moneyOK(),pt));
  if(view==="main"&&allFlocks.length>1)it("c","#173f66","Flock Comparison","سب فلاکوں کا موازنہ · ایک PDF",pt=>flockCmpPdf(pt));
  if(view==="daily"){
    it("d","#1c5d93","روزانہ رپورٹ","فیڈ، برڈ، میڈیسن، FCR",pt=>dailyPdf(pt));
    it("b","#1f7a4d","برڈ سیل","بیچے گئے برڈز کی لسٹ",birdSalePdf);
    it("f","#8a5a12","FCR PDF","ہفتہ وار FCR ٹیبل",fcrPdf,{opt:"fcr"});
    it("x","#5b4fa8","Final FCR PDF","فلاک کا آخری FCR",finalFcrPdf);
    it("j","#6b2fa0","Final FCR Poster","تصویر (JPG) واٹس ایپ کیلئے، ہر بار نیا ڈیزائن",finalPoster,{jpg:1});
  }
  if(view==="spend"){
    const sf=spFilter(),q=sf?(sf.q||sf.lab):"";if(q)it("q","#0f6b73","Spendings · "+q,sf.q?"تلاش والی لسٹ کی PDF":"ان تاریخوں کے اخراجات کی PDF",spSearchPdf);
    it("s","#1c5d93","Spendings","اوپر تلاش میں نام لکھیں (مثلاً Petrol)، پھر یہاں اس کی PDF",null,{hint:1,hide:!!q});
    if(window.frOn&&frOn())it("h","#6b3fa0","Farhan · Account","فرحان کو ملی رقم اور خرچ، بیلنس کے ساتھ",t=>frPdf(t));
    it("u","#8a5a12","Supervisor Advance","سپروائزر کو دی گئی رقم",supPdf);
    {const f=spPart==="sal"&&saQ();if(f)it("q","#0f6b73","Salary · "+(f.q||"All Labour"),"تلاش والی تنخواہ کی PDF · "+f.lab,saQPdf)}
    it("u","#1f7a4d","Salary","تنخواہ کی پوری شیٹ",salaryPdf);
  }
  if(view==="med"){
    const mf=mqFilter(),mq=mf?(mf.q||mf.lab):"";if(mq)it("q","#0f6b73","Medicine · "+mq,mf.q?"تلاش والی میڈیسن کی PDF (اِن + آؤٹ)":"ان تاریخوں کی میڈیسن کی PDF (اِن + آؤٹ)",mqPdf);
    it("m","#b3412e","Medicine Report ⭐","سب ڈیلرز کا ایک مشترکہ بل",null,{star:1,opt:"days",days:()=>fdDays(medbuys),run2:(d,m)=>medReport(m,d)});
    if(medouts.length)it("o","#8a5a12","Out Medicine","باہر دی گئی میڈیسن کی لسٹ",moPdf);
    if(medbuys.length)it("a","#17324d","All Medicine","سب میڈیسن کی لسٹ، ریٹ اور قیمت کے ساتھ",(t)=>window.maPdf(t));
    const ds=[...document.querySelectorAll("#mbDealers .mbsec")].filter(e=>{const t=txt(e,".mbdtot");return e.querySelector(".mbtab tr[data-mb]")||(t&&t!=="Rs 0")});
    if(ds.length)L.push({g:"ڈیلر بل"});
    ds.forEach(e=>it("","#1c5d93",txt(e,".mbdname").replace(/^Edit · /,""),txt(e,".mbdtot"),viaBtn(e.querySelector('[data-act="pdf"]'),e.querySelector(".pdftoast")),{av:1}));
  }
  if(view==="sale"){const sf=sqFilter();if(sf&&(sf.sv.length||sf.kv.length||sf.gs.length))it("q","#0f6b73","Sale · "+(sf.q||sf.dl),"تلاش والی سیل کا بل",pt=>sqPdf(pt))}
  if(view==="feed"){
    const ff=fqFilter(),fq=ff?(ff.q||ff.lab):"";if(fq)it("q","#0f6b73","Feed · "+fq,ff.q?"تلاش والی فیڈ کی PDF (اِن + آؤٹ)":"ان تاریخوں کی فیڈ کی PDF (اِن + آؤٹ)",pt=>fdPdf("q",pt));
    it("r","#b3412e","Feed Report ⭐","In Feed + Out Feed + Feed by Type، ایک PDF میں",null,{star:1,opt:"days",days:()=>fdDays(feeds),run2:(d,m)=>fdPdf("all",m,null,d)});
    const fps=fdParties();if(fps.length){it("","#173f66","سب کمپنیوں کا بل","کمپنی وار · اِن، آؤٹ اور فرق",null,{opt:"days",days:()=>fdDays(feeds),run2:(d,m)=>fdAllBill(d,m)})}
    if(feeds.some(x=>x.kind==="in"))it("i","#1f7a4d","In Feed","آنے والی فیڈ کی لسٹ",pt=>fdPdf("in",pt));
    if(feeds.some(x=>x.kind==="out"))it("o","#8a5a12","Out Feed","باہر جانے والی فیڈ کی لسٹ",pt=>fdPdf("out",pt));
    if(fps.length){L.push({g:"کمپنی بل"});fps.forEach(p=>{const P=fdPart(p.k);it("","#1c5d93",p.name,(P.ins.length?"In "+F(P.ib):"")+(P.ins.length&&P.outs.length?" · ":"")+(P.outs.length?"Out "+F(P.ob):"")+" bags"+(P.ir||P.or?" · "+fdBal(P):""),null,{av:1,opt:"days",days:()=>fdDays(P.L),run2:(d,m)=>fdPartyBill(p.k,d,m)})})}
  }
  if(view==="sale"){
    it("g","#0f6b73","General Sale PDF","جنرل سیل کی پوری لسٹ",gsPdf);
    if(!$("kdAfter").hidden){const x=kvehs.find(y=>y.id===kdLast);if(x)it("v","#8a5a12","Vehicle Bill · "+(x.veh||"vehicle"),"Kanda · "+(x.dealer||"")+" · "+dmy(x.date),viaBtn($("kdVBill"),$("kdVToast")),{opt:"veh"})}
    const sec=[...document.querySelectorAll("#slDealers .slsec")].map(e=>[e,"Sale"]).concat([...document.querySelectorAll("#kdDealers .kdsec")].map(e=>[e,"Kanda"]));
    const has=e=>{const o=[...e.querySelectorAll('[data-f="pdfday"] option')].filter(o=>o.value);return o.length>0};
    const ok=sec.filter(([e])=>has(e));
    if(allSaleDates().length){L.push({g:"سب ڈیلرز"});it("","#173f66","سب ڈیلرز کا بل","گاڑی + کنڈا · خلاصہ اور ہر ڈیلر کی تفصیل",null,{opt:"all"})}
    if(ok.length)L.push({g:"ڈیلر بل"});
    ok.forEach(([e,kind])=>it("","#1c5d93",txt(e,".mbdname").replace(/^Edit · /,""),kind+" · "+txt(e,".mbdtot"),null,{av:1,opt:"dealer",sec:e}));
  }
  return L;
}
function pdfCard(x,i){
  const w=document.createElement("div");w.className="it";w.style.animationDelay=Math.min(i*45,400)+"ms";
  const b=document.createElement("button");b.type="button";b.className="pc";b.style.setProperty("--c",x.c);
  const icon=x.av?`<span class="av">${esc((x.t||"?").trim().charAt(0).toUpperCase())}</span>`:`<span class="pi">${PSV(PIC[x.k]||PIC.r)}</span>`;
  b.innerHTML=`${icon}<span class="pt"><b>${esc(x.t)}</b><small>${esc(x.sub||"")}</small></span><span class="pd${x.opt?" sm":""}">${x.opt?"▾":x.hint?"":PDOWN}</span>`;
  if(x.hint){b.querySelector(".pd").remove();b.style.cursor="default";b.style.borderRightColor="#c5d1dd"}
  w.appendChild(b);
  const sm=b.querySelector("small"),pd=b.querySelector(".pd"),sub=x.sub||"";
  const go=async(run,msgEl,cardEl)=>{if(pdfBusy)return;pdfBusy=true;const tgt=cardEl||b;let last="",err=false;
    tgt.classList.remove("ok","bad");tgt.classList.add("busy");if(!x.opt)pd.innerHTML=PSPIN;
    const show=(m,e)=>{last=m||last;err=!!e;if(msgEl){msgEl.textContent=m||"";msgEl.className="dmsg"+(e?" bad":"")}else sm.textContent=m||sub};
    show(x.jpg?"تصویر بن رہی ہے…":"PDF بن رہی ہے…");
    document.querySelectorAll("#pdfList .pc,#pdfList .ch").forEach(e=>e.disabled=true);
    try{await run(show)}catch(e){show("Could not make it. Please try again.",true)}
    pdfBusy=false;document.querySelectorAll("#pdfList .pc,#pdfList .ch").forEach(e=>e.disabled=false);
    tgt.classList.remove("busy");
    const cancel=/cancel/i.test(last)&&!err;
    if(err){tgt.classList.add("bad");if(!x.opt)pd.innerHTML=PDOWN}
    else if(cancel){show(sub);if(!x.opt)pd.innerHTML=PDOWN;if(msgEl)msgEl.textContent=""}
    else{const m=x.jpg?"✓ تصویر بن گئی":"✓ PDF بن گئی";if(msgEl){msgEl.textContent=m;msgEl.className="dmsg ok"}else{b.classList.add("ok");sm.textContent=m;pd.innerHTML=PTICK}}};
  if(x.hint)return w;
  if(!x.opt){b.onclick=()=>go(x.run);return w}
  // cards with choices open below
  const op=document.createElement("div");op.className="dop";op.hidden=true;w.appendChild(op);w.classList.add("dc");
  b.onclick=()=>{const o=op.hidden;document.querySelectorAll("#pdfList .dop").forEach(e=>{e.hidden=true;e.parentNode.classList.remove("open");const p=e.parentNode.querySelector(".pd.sm");if(p)p.textContent="▾"});op.hidden=!o;w.classList.toggle("open",o);pd.textContent=o?"▴":"▾"};
  const msg='<div class="dmsg"></div>',tg=(on,t)=>`<button type="button" class="tg${on?" on":""}">${t} <i></i></button>`;
  if(x.opt==="fcr"){
    op.innerHTML=tg($("fcrWk").checked,"ویکلی FCR")+tg($("fcrFin").checked,"فائنل FCR")+`<button type="button" class="ch on" data-go>${PDOWN} PDF</button>`+msg;
    const [t1,t2]=op.querySelectorAll(".tg"),bx=[$("fcrWk"),$("fcrFin")];
    [t1,t2].forEach((t,k)=>t.onclick=()=>{bx[k].checked=!bx[k].checked;bx[k].dispatchEvent(new Event("change"));t.classList.toggle("on",bx[k].checked)});
    op.querySelector("[data-go]").onclick=()=>{if(!bx[0].checked&&!bx[1].checked){const m=op.querySelector(".dmsg");m.textContent="ویکلی یا فائنل میں سے کم از کم ایک چنیں۔";m.className="dmsg bad";return}go(x.run,op.querySelector(".dmsg"),w)};
  }
  if(x.opt==="veh"){
    const r=$("kdVRate");op.innerHTML=tg(r.dataset.on==="1","ریٹ بل میں")+`<button type="button" class="ch on" data-go>${PDOWN} Vehicle Bill</button>`+msg;
    const t=op.querySelector(".tg");t.onclick=()=>{r.click();t.classList.toggle("on",r.dataset.on==="1")};
    op.querySelector("[data-go]").onclick=()=>go(x.run,op.querySelector(".dmsg"),w);
  }
  if(x.opt==="days"){const dd=x.days();
    op.innerHTML=`<button type="button" class="ch on" data-a="all">${PDOWN} مکمل بل</button>`+(dd.length?`<div style="display:flex;gap:8px;flex-basis:100%;align-items:center"><select aria-label="دن">${dd.map(d=>`<option value="${d}">${dmy(d)}</option>`).join("")}</select><button type="button" class="ch" data-a="day">📅 ایک دن کا بل</button></div>`:"")+msg;
    const s2=op.querySelector("select");
    op.querySelectorAll("[data-a]").forEach(c=>c.onclick=()=>go(m=>x.run2(c.dataset.a==="day"?s2.value:null,m),op.querySelector(".dmsg"),w));
  }
  if(x.opt==="all"){
    op.innerHTML=`<button type="button" class="ch on" data-a="all">${PDOWN} مکمل بل</button>`+tg(allRate,"ریٹ بل میں")+(gsList().length?tg(allGen,"جنرل سیل بل میں"):"")+
      `<div style="display:flex;gap:8px;flex-basis:100%;align-items:center"><select aria-label="دن">${allSaleDates().map(d=>`<option value="${d}">${dmy(d)}</option>`).join("")}</select><button type="button" class="ch" data-a="day">📅 ایک دن کا بل</button></div>`+msg;
    const tgs=op.querySelectorAll(".tg"),t=tgs[0];t.onclick=()=>{allRate=!allRate;t.classList.toggle("on",allRate)};if(tgs[1])tgs[1].onclick=()=>{allGen=!allGen;tgs[1].classList.toggle("on",allGen)};
    const s2=op.querySelector("select");
    op.querySelectorAll("[data-a]").forEach(c=>c.onclick=()=>go(m=>allBill(c.dataset.a==="day"?s2.value:null,m),op.querySelector(".dmsg"),w));
  }
  if(x.opt==="dealer"){
    const e=x.sec,sel=e.querySelector('[data-f="pdfday"]'),rb=e.querySelector('[data-act="pdfrate"]'),tst=e.querySelector('[data-box="pdf"] .pdftoast');
    op.innerHTML=`<button type="button" class="ch on" data-a="pdfall">${PDOWN} مکمل بل</button>`+tg(e.dataset.prate==="1","ریٹ بل میں")+
      `<div style="display:flex;gap:8px;flex-basis:100%;align-items:center"><select aria-label="دن">${sel.innerHTML}</select><button type="button" class="ch" data-a="pdfday">📅 ایک دن کا بل</button></div>`+msg;
    const s2=op.querySelector("select");s2.value=sel.value;
    const t=op.querySelector(".tg");t.onclick=()=>{rb.click();t.classList.toggle("on",e.dataset.prate==="1")};
    op.querySelectorAll("[data-a]").forEach(c=>c.onclick=()=>{sel.value=s2.value;go(viaBtn(e.querySelector(`[data-act="${c.dataset.a}"]`),tst),op.querySelector(".dmsg"),w)});
  }
  return w;
}
function pdfOpen(){
  if(supView)return;
  const lb=$("hpLogoBtn");lb.classList.add("act");setTimeout(()=>lb.classList.remove("act"),220);
  const L=pdfItems().filter(x=>!x.hide),box=$("pdfList");box.innerHTML="";let n=0;
  $("pdfSub").textContent=(PNAME[view]||"")+" · جو چاہیں ٹچ کریں";
  L.forEach(x=>{if(x.g){const g=document.createElement("div");g.className="gh it";g.style.animationDelay=Math.min(n++*45,400)+"ms";g.textContent=x.g;box.appendChild(g)}else box.appendChild(pdfCard(x,n++))});
  if(!L.length)box.innerHTML=`<div class="none it">اس صفحے پر کوئی PDF نہیں۔<br>دوسرے صفحے پر جا کر لوگو دبائیں۔</div>`;
  const sh=$("pdfSheet");sh.classList.remove("out");sh.hidden=false;
}
function pdfClose(){const sh=$("pdfSheet");if(sh.hidden||sh.classList.contains("out"))return;sh.classList.add("out");setTimeout(()=>{sh.hidden=true;sh.classList.remove("out")},200)}
