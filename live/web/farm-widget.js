/* v1.29: widget pictures drawn here (Jameel Noori), so widget design can change by live update */
/* v1.26.77: widgets after the flock ends (End Date set; 2-house farms: all houses ended) */
window.hpWEnd=function(kind,d,W,H,g,small,done){
 const UR='"Jameel Noori","Noto Nastaliq Urdu",serif',NUM='"Roboto","Liberation Sans",Arial,sans-serif';
 const F=v=>Math.round(+v||0).toLocaleString("en-US"),m=Math.min(W,H);
 const rr=(x,y,w,h,q)=>{g.beginPath();g.roundRect(x,y,w,h,q)};
 const T=(t,x,y,sz,col,bold,al)=>{g.font=(bold?"800 ":"500 ")+sz+"px "+NUM;g.fillStyle=col;g.textAlign=al||"left";g.direction="ltr";g.fillText(t,x,y);return g.measureText(t).width};
 const U=(t,x,y,sz,col,al)=>{g.font="400 "+sz+"px "+UR;g.fillStyle=col;g.textAlign=al||"right";g.direction="rtl";g.fillText(t,x,y);return g.measureText(t).width};
 const fit=(t,sz,max,bold)=>{g.font=(bold?"800 ":"500 ")+sz+"px "+NUM;const w=g.measureText(t).width;return w>max?sz*max/w:sz};
 const E=(e,x,y,sz)=>{g.font=sz+"px sans-serif";g.textAlign="center";g.direction="ltr";g.fillStyle="#000";g.fillText(e,x,y)};
 const R0=m*.13;rr(0,0,W,H,R0);g.fillStyle="#fbf7ee";g.fill();g.save();rr(0,0,W,H,R0);g.clip();
 const uW=W/270,NEED={med:[150,112],p:[250,124],r:[200,112]}[kind==="med"||kind==="feed"?"med":d.money?"p":"r"],tall=H/uW>=118+NEED[0];
 const u=tall?uW:Math.min(uW,H/(84+NEED[1])),hh=tall?(kind!=="med"&&kind!=="feed"&&d.money?118*u+Math.max(0,H-(118+NEED[0])*u)*.4:Math.max(118*u,H*.5)):Math.max(84*u,Math.min(H*.45,H-NEED[1]*u));
 const C1={p:["#1f7a4d","#2fa56a","#7ccf8f"],m:["#6a3fb5","#8e5fd8","#c59af0"],r:["#b06a12","#d99a2b","#f0c36a"],f:["#5a3d1c","#8a5a26","#c99a52"]}[kind==="feed"?"f":kind==="med"?"m":d.money?"p":"r"];
 const hg=g.createLinearGradient(0,0,W,hh);hg.addColorStop(0,C1[0]);hg.addColorStop(.6,C1[1]);hg.addColorStop(1,C1[2]);g.fillStyle=hg;rr(0,-30*u,W,(small?H*.5:hh)+30*u,24*u);g.fill();
 const end=d.endD?d.endD.slice(8,10)+"/"+d.endD.slice(5,7):"";
 const hdr=(lab,big,sub,emo)=>{
  if(small){U(lab,W/2,H*.3,m*.14,"#fff","center");T(big,W/2,H*.75,fit(big,m*.26,W*.9,true),"#1f2a36",true,"center");return}
  const tz=(tall?14:12)*u,ty=tz*1.5;U(tall?"فلاک ختم "+end:lab+" · فلاک ختم "+end,W-14*u,ty,tz*1.15,"rgba(255,255,255,.95)");
  if(d.ts){const a=new Date(d.ts),p=v=>String(v).padStart(2,"0");T(p(a.getHours())+":"+p(a.getMinutes()),14*u,ty,tz,"rgba(255,255,255,.9)")}
  const pill=sub?20*u:0,top=ty+6*u,lh=tall?24*u:0,bz=fit(big,(tall?36:28)*u,W-(tall?100:80)*u,true),free=hh-top-lh-bz-pill-6*u,by=top+free/2+lh+bz*.85;
  if(tall)U(lab,W/2,by-bz*.95,18*u,"#fff","center");E(emo,26*u,by-bz*.25,(tall?28:20)*u);
  g.save();g.shadowColor="rgba(0,0,0,.2)";g.shadowBlur=6*u;T(big,W/2,by,bz,"#fff",true,"center");g.restore();
  if(sub){g.font="500 "+12*u+"px "+NUM;const sw=g.measureText(sub).width+18*u,sy=by+6*u;g.fillStyle="rgba(255,255,255,.2)";rr(W/2-sw/2,sy,sw,17*u,9*u);g.fill();T(sub,W/2,sy+12.5*u,12*u,"#fff",false,"center")}};
 // body pieces
 const rows=(L,y0,y1)=>{const n=L.length,rh=Math.min((y1-y0)/n,52*u);y0+=((y1-y0)-rh*n)/2,mx=Math.max(1,...L.map(x=>x[1]||0));
  L.forEach((x,i)=>{const y=y0+i*rh,iz=Math.min(rh*.62,24*u),cy=y+rh*.42,fz=Math.min(rh*.45,17*u);
   g.fillStyle=x[3]+"26";rr(W-16*u-iz,cy-iz/2,iz,iz,iz*.3);g.fill();E(x[2],W-16*u-iz/2,cy+iz*.33,iz*.6);
   U(x[0],W-22*u-iz,cy+fz*.35,fz*1.05,"#1f2a36");T(F(x[1]),16*u,cy+fz*.38,fz,"#1f2a36",true,"left");
   const by=cy+iz/2+2.5*u,bx=16*u+iz*1.3,bw=W-32*u-iz*1.3;if(rh>iz+7*u){g.fillStyle="rgba(0,0,0,.07)";rr(bx,by,bw,4*u,2*u);g.fill();g.fillStyle=x[3];rr(bx,by,Math.max(3*u,bw*(x[1]||0)/mx*.98),4*u,2*u);g.fill()}})};
 const boxes=(L,y,h)=>{const gap=8*u,n=L.length,bw=(W-32*u-gap*(n-1))/n;
  L.forEach((x,i)=>{const bx=W-16*u-(i+1)*bw-i*gap;g.fillStyle=x[2];rr(bx,y,bw,h,12*u);g.fill();
   const lz=Math.min(h*.3,(h>66*u?18:15)*u);U(x[0],bx+bw/2,y+h*.38,lz,x[3],"center");T(x[1],bx+bw/2,y+h*.82,fit(x[1],Math.min(h*.36,(h>66*u?24:18)*u),bw-8*u,true),x[3],true,"center")})};
 const body0=hh+(tall?10:6)*u,bot=H-(tall?12:8)*u;
 if(kind==="feed"){
  hdr("بچی فیڈ (بیگ)",String(Math.round((d.left||0)*10)/10),"","🌾");if(small){g.restore();return done()}
  const bh=Math.min(tall?84*u:64*u,(bot-body0-8*u)/2),y=body0+(bot-body0-2*bh-8*u)/2,B=v=>String(Math.round((v||0)*10)/10);
  boxes([["کل آئی",B(d.fin),"#dff3e6","#1f7a4d"],["کل کھائی",B(d.eat),"#fdf0d8","#b06a12"]],y,bh);
  boxes([["کل گئی",B(d.fout),"#fde4e1","#b3261e"],["فیڈ خرچہ",F(d.cost),"#ffffff","#1f2a36"]],y+bh+8*u,bh);
  g.restore();return done()}
 if(kind==="med"){
  hdr("میڈیسن بل","Rs "+F(d.total),d.expPct?d.expPct+"% of expenses":"","💊");if(small){g.restore();return done()}
  const bh=Math.min(tall?84*u:64*u,(bot-body0-8*u)/2),y=body0+(bot-body0-2*bh-8*u)/2;
  boxes([["خریدی",F(d.bought),"#efe7fb","#6a3fb5"],["آؤٹ / واپس",(d.out?"− ":"")+F(d.out),"#fde4e1","#b3261e"]],y,bh);
  boxes([["ڈیلر",F(d.dealers),"#ffffff","#1c5d93"],["اینٹریاں",F(d.entries),"#ffffff","#b06a12"]],y+bh+8*u,bh);
  g.restore();return done()}
 if(d.money){
  const pl=d.profit;hdr(pl>=0?"پرافٹ":"لاس","Rs "+F(Math.abs(pl)),d.sale?(Math.round(pl/d.sale*1000)/10)+"% of sale":"",pl>=0?"🏆":"📉");if(small){g.restore();return done()}
  const L=[["فیڈ",d.feed,"🌾","#e9a23b"],["میڈیسن",d.med,"💊","#8a5cd6"],["اخراجات",d.gen,"🧾","#3b7fd9"]];
  const FC=d.fcr!=null?d.fcr.toFixed(2):"…",MP=d.mp!=null?d.mp.toFixed(1)+"%":"…";
  if(tall){const bh=Math.min(60*u,(bot-body0)*.22),gap=8*u,cy=bot-bh,by=cy-gap-bh;
   rows(L,body0,by-gap);boxes([["کل سیل",F(d.sale),"#dff3e6","#1f7a4d"],["کل اخراجات",F(d.grand),"#fde4e1","#b3261e"]],by,bh);
   boxes([["موٹیلٹی",MP,"#ffffff","#b06a12"],["فائنل FCR",FC,"#ffffff","#1c5d93"]],cy,bh)}
  else{const bh=Math.min(44*u,(bot-body0)*.4);rows(L,body0,bot-bh-6*u);
   boxes([["کل سیل",F(d.sale),"#dff3e6","#1f7a4d"],["کل اخراجات",F(d.grand),"#fde4e1","#b3261e"],["FCR",FC,"#ffffff","#1c5d93"],["موٹیلٹی",MP,"#ffffff","#b06a12"]],bot-bh,bh)}
  g.restore();return done()}
 // Sale and Profit OFF for this farm: the flock report
 hdr("کل دن",String(d.days||"…"),"","🐔");if(small){g.restore();return done()}
 const FC=d.fcr!=null?d.fcr.toFixed(2):"…";
 const MO=F(d.mort)+(d.mp!=null?" · "+d.mp.toFixed(1)+"%":""),AV=d.avg?F(d.avg)+" g":"…",LF=d.left!=null?String(Math.round(d.left*10)/10):"…";
 if(tall){const bh=Math.min(80*u,(bot-body0-16*u)/3),y=body0+(bot-body0-3*bh-16*u)/2;
  boxes([["بکے پرندے",F(d.sold),"#dff3e6","#1f7a4d"],["موٹیلٹی",MO,"#fde4e1","#b3261e"]],y,bh);
  boxes([["اوسط وزن",AV,"#ffffff","#1f2a36"],["فائنل FCR",FC,"#ffffff","#1c5d93"]],y+bh+8*u,bh);
  boxes([["بچی فیڈ (بیگ)",LF,"#fdf0d8","#b06a12"]],y+2*bh+16*u,bh)}
 else{const bh=Math.min(48*u,(bot-body0-8*u)/2);
  boxes([["بکے پرندے",F(d.sold),"#dff3e6","#1f7a4d"],["موٹیلٹی",MO,"#fde4e1","#b3261e"],["فائنل FCR",FC,"#ffffff","#1c5d93"]],bot-2*bh-8*u,bh);
  boxes([["اوسط وزن",AV,"#ffffff","#1f2a36"],["بچی فیڈ (بیگ)",LF,"#fdf0d8","#b06a12"]],bot-bh,bh)}
 g.restore();return done()};

window.hpWidgetDraw=function(kind,d,wdp,hdp,K0){
 const K=K0||3,W=Math.round(wdp*K),H=Math.round(hdp*K),cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");
 const small=wdp<130||hdp<95,s=Math.min(W/177,H/140),ox=(W-177*s)/2,oy=(H-140*s)/2,X=x=>ox+x*s,Y=y=>oy+y*s,m=Math.min(W,H);
 const UR='"Jameel Noori","Noto Nastaliq Urdu",serif',NUM='"Roboto","Liberation Sans",Arial,sans-serif';
 const F=v=>Math.round(+v||0).toLocaleString("en-US");
 const INK="#1e2a38",SKY="#dcebf2",OCH="#c98b2b",RED="#b23a2b",LEAF="#3e7c59";
 const rr=(x,y,w,h,q)=>{g.beginPath();g.roundRect(x,y,w,h,q)};
 const T=(t,x,y,sz,col,bold,al)=>{g.font=(bold?"700 ":"500 ")+sz+"px "+NUM;g.fillStyle=col;g.textAlign=al||"left";g.direction="ltr";g.fillText(t,x,y);return g.measureText(t).width};
 const U=(t,x,y,sz,col,al)=>{g.font="400 "+sz+"px "+UR;g.fillStyle=col;g.textAlign=al||"right";g.direction="rtl";g.fillText(t,x,y);return g.measureText(t).width};
 const fit=(t,sz,max,bold)=>{g.font=(bold?"700 ":"500 ")+sz+"px "+NUM;const w=g.measureText(t).width;return w>max?sz*max/w:sz};
 const R0=m*.13;const shape=()=>rr(0,0,W,H,R0);
 const today=(()=>{const n=new Date();return n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0")})();
 const stamp=c=>{if(small||!d||!d.ts)return;const a=new Date(d.ts),n=new Date(),p=v=>String(v).padStart(2,"0");const tw=T((a.toDateString()===n.toDateString()?"":p(a.getDate())+"/"+p(a.getMonth()+1)+" ")+p(a.getHours())+":"+p(a.getMinutes()),X(10),Y(134),8*s,c);if(d.fn)U(d.fn,X(10)+tw+5*s,Y(134),8.5*s,c,"left")};
 const title={bird:"برڈ",feed:"فیڈ",exp:"اخراجات",med:"میڈیسن"}[kind];
 const done=()=>cv.toDataURL("image/png");
 if(d&&d.ended&&window.hpWEnd)return window.hpWEnd(kind,d,W,H,g,small,done);
 // ---------- BIRD: dawn sky, sun rises with the flock day ----------
 if(kind==="bird"){
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#f6e7c8");bg.addColorStop(1,SKY);g.fillStyle=bg;shape();g.fill();
  if(!d){U("ایپ کھولیں",W/2,H*.58,m*.16,INK,"center");return done()}
  let day=d.day;try{if(!d.end&&d.start)day=Math.floor((new Date(new Date().toDateString()+" 12:00")-new Date(d.start+"T12:00:00"))/864e5)+1}catch(e){}
  const mx=Math.max(40,day),f=Math.max(0,Math.min(1,day/mx));
  if(small){U("موٹیلٹی",W-m*.1,m*.24,m*.15,INK);T(F(d.mort),W/2,H*.68,fit(F(d.mort),m*.4,W*.8,true),INK,true,"center");U("دن "+day,W/2,H*.9,m*.13,"#5b6b7a","center");return done()}
  if(H>W*1.15&&!(d.hs&&d.hs.length>1)){const u=W/140,cx=W/2,hz=H*.66,sr=26*u,sy=H*.07+sr+(1-f)*10*u;
   g.save();shape();g.clip();g.fillStyle="#9fbfa1";g.beginPath();g.moveTo(0,hz);g.quadraticCurveTo(W*.3,hz-10*u,W*.6,hz-3*u);g.quadraticCurveTo(W*.85,hz+4*u,W,hz-5*u);g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fill();g.restore();
   const sg=g.createRadialGradient(cx,sy,2,cx,sy,sr);sg.addColorStop(0,"#ffd36b");sg.addColorStop(1,"#f29a3a");g.fillStyle=sg;g.beginPath();g.arc(cx,sy,sr,0,7);g.fill();
   T(String(day),cx,sy+7*u,fit(String(day),28*u,40*u,true),INK,true,"center");U("دن",cx,sy+19*u,10*u,"#5a3a10","center");
   if(d.lday)U("دن "+d.lday,W-9*u,16*u,11*u,"#3b4b5a");
   const rowY=[sy+sr+(hz-sy-sr)*.36,sy+sr+(hz-sy-sr)*.8];
   U("موٹیلٹی",W-9*u,rowY[0],14*u,INK);const bw=T(F(d.mort),9*u,rowY[0]+4*u,fit(F(d.mort),30*u,62*u,true),INK,true,"left");
   if(d.prev>=0&&d.prev!==d.mort){const dn=d.mort<d.prev;T((dn?"▼":"▲")+Math.abs(d.mort-d.prev),9*u+bw+4*u,rowY[0]+3*u,11*u,dn?LEAF:RED,true,"left")}
   U("فیڈ کھائی",W-9*u,rowY[1]-6*u,14*u,INK);U("بیگ",W-9*u,rowY[1]+9*u,10*u,"#3b4b5a");
   const fe=d.eat!=null?(Math.round(d.eat*10)/10).toLocaleString("en-US"):"…";T(fe,9*u,rowY[1]+4*u,fit(fe,30*u,62*u,true),INK,true,"left");
   const fresh=d.date===today,fy=hz+(H-hz)*.3;U("کل کی اینٹری",cx,fy,12*u,"#1f3324","center");
   const flag=(x,lab,ok)=>{const col=!fresh||ok==null?"#8a9aa8":ok?"#2f6d48":RED,y0=fy+8*u;g.strokeStyle=INK;g.lineWidth=1.6*u;g.beginPath();g.moveTo(x,y0+26*u);g.lineTo(x,y0);g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(x,y0);g.lineTo(x+17*u,y0+6*u);g.lineTo(x,y0+12*u);g.fill();U(lab,x+3*u,y0+40*u,11*u,"#1f3324","center")};
   if(d.supOk!=null){flag(W*.62,"فارم",d.farmOk);flag(W*.27,"سپروائزر",d.supOk)}else flag(W*.45,"فارم",d.farmOk);
   if(d.ts){const a2=new Date(d.ts),n2=new Date(),p=v=>String(v).padStart(2,"0");{const tw=T((a2.toDateString()===n2.toDateString()?"":p(a2.getDate())+"/"+p(a2.getMonth()+1)+" ")+p(a2.getHours())+":"+p(a2.getMinutes()),9*u,16*u,9*u,"#5b6b7a");if(d.fn)U(d.fn,9*u+tw+5*u,16*u,9.5*u,"#5b6b7a","left")}}
   return done()}
  if(d.hs&&d.hs.length>1){ /* v1.26.87: 2-house farm - one column per house */
   const hz=Y(90);g.save();shape();g.clip();g.fillStyle="#9fbfa1";g.beginPath();g.moveTo(0,hz);g.quadraticCurveTo(W*.3,hz-8*s,W*.6,hz-2*s);g.quadraticCurveTo(W*.85,hz+3*s,W,hz-4*s);g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fill();g.restore();
   const n=d.hs.length,cw=118/n,cx=i=>X(124-cw*(i+.5)),fresh=d.date===today;
   U("دن",X(168),Y(36),12*s,INK);U("موٹیلٹی",X(168),Y(58),13*s,INK);U("فیڈ کھائی",X(168),Y(80),12*s,INK);U("کل کی اینٹری",X(168),Y(110),10.5*s,"#1f3324");
   const dot=(x,y,ok)=>{g.fillStyle=!fresh||ok==null?"#8a9aa8":ok?"#2f6d48":RED;g.beginPath();g.arc(x,y,4.2*s,0,7);g.fill()};
   d.hs.forEach((h,i)=>{const x=cx(i);let dy=h.day;try{if(!h.end&&h.start)dy=Math.floor((new Date(new Date().toDateString()+" 12:00")-new Date(h.start+"T12:00:00"))/864e5)+1}catch(e){}
    if(i)(g.strokeStyle="rgba(30,42,56,.15)",g.lineWidth=1*s,g.beginPath(),g.moveTo(x+cw*s/2,Y(8)),g.lineTo(x+cw*s/2,Y(88)),g.stroke());
    U("ہاؤس "+h.h,x,Y(16),10.5*s,"#3b4b5a","center");T(String(dy),x,Y(37),fit(String(dy),13*s,cw*s*.8,true),INK,true,"center");
    const mw=T(F(h.mort),x,Y(60),fit(F(h.mort),19*s,cw*s*.62,true),INK,true,"center");
    if(h.prev>=0&&h.prev!==h.mort){const dn=h.mort<h.prev;T((dn?"▼":"▲")+Math.abs(h.mort-h.prev),x-mw/2-2*s,Y(59),8*s,dn?LEAF:RED,true,"right")}
    const fe=h.eat!=null?(Math.round(h.eat*10)/10).toLocaleString("en-US"):"…";T(fe,x,Y(81),fit(fe,15*s,cw*s*.8,true),INK,true,"center");
    if(h.supOk!=null){dot(x+7*s,Y(108),h.farmOk);dot(x-7*s,Y(108),h.supOk)}else dot(x,Y(108),h.farmOk)});
   if(d.hs.some(h=>h.supOk!=null))U("فارم · سپروائزر",X(168),Y(122),8.5*s,"#1f3324");
   stamp("#2f4a35");return done()}
  // horizon + sun (rises as flock grows)
  const hz=Y(88),cx=X(42),sr=22*s,sy=hz-6*s-f*34*s;
  g.save();rr(0,0,W,hz,0);g.clip();const sg=g.createRadialGradient(cx,sy,2,cx,sy,sr);sg.addColorStop(0,"#ffd36b");sg.addColorStop(1,"#f29a3a");g.fillStyle=sg;g.beginPath();g.arc(cx,sy,sr,0,7);g.fill();g.restore();
  g.save();shape();g.clip();g.fillStyle="#9fbfa1";g.beginPath();g.moveTo(0,hz);g.quadraticCurveTo(W*.3,hz-8*s,W*.6,hz-2*s);g.quadraticCurveTo(W*.85,hz+3*s,W,hz-4*s);g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fill();g.restore();
  T(String(day),cx,sy+5*s,fit(String(day),20*s,34*s,true),INK,true,"center");
  U("دن",cx,sy+16*s,9*s,"#5a3a10","center");
  const dl=d.lday?"دن "+d.lday:"";U(dl,X(168),Y(16),11*s,"#3b4b5a");
  U("موٹیلٹی",X(168),Y(36),13*s,INK);
  const bw=T(F(d.mort),X(112),Y(37),fit(F(d.mort),22*s,44*s,true),INK,true,"right");
  if(d.prev>=0&&d.prev!==d.mort){const dn=d.mort<d.prev;T((dn?"▼":"▲")+Math.abs(d.mort-d.prev),X(112)-bw-4*s,Y(37),10*s,dn?LEAF:RED,true,"right")}
  U("فیڈ کھائی",X(168),Y(58),13*s,INK);U("بیگ",X(168),Y(72),10*s,"#3b4b5a");
  const fe=d.eat!=null?(Math.round(d.eat*10)/10).toLocaleString("en-US"):"…";const ew=T(fe,X(112),Y(63),fit(fe,22*s,44*s,true),INK,true,"right");
  // yesterday entry: two flags on the grass
  const fresh=d.date===today;const flag=(x,lab,ok)=>{const col=!fresh||ok==null?"#8a9aa8":ok?"#2f6d48":RED;g.strokeStyle=INK;g.lineWidth=1.4*s;g.beginPath();g.moveTo(x,Y(112));g.lineTo(x,Y(92));g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(x,Y(92));g.lineTo(x+15*s,Y(97));g.lineTo(x,Y(102));g.fill();U(lab,x+2*s,Y(124),10*s,"#1f3324","center")};
  U("کل کی اینٹری",X(168),Y(112),11*s,"#1f3324");flag(X(98),"فارم",d.farmOk);if(d.supOk!=null)flag(X(68),"سپروائزر",d.supOk);
  stamp("#2f4a35");return done()}
 // ---------- FEED: a burlap sack that empties ----------
 if(kind==="feed"){
  g.fillStyle="#3a2a17";shape();g.fill();
  g.save();shape();g.clip();g.globalAlpha=.08;g.strokeStyle="#fff";g.lineWidth=1;for(let i=-H;i<W;i+=6*s){g.beginPath();g.moveTo(i,0);g.lineTo(i+H,H);g.stroke()}g.restore();g.globalAlpha=1;
  if(!d){U("ایپ کھولیں",W/2,H*.58,m*.16,"#f3e3c3","center");return done()}
  const left=d.per>0?Math.floor(d.bags/d.per):-1,low=left>=0&&left<=3;
  if(small){U("فیڈ باقی",W-m*.1,m*.24,m*.15,"#f3e3c3");T(left>=0?String(left):F(d.bags),W/2,H*.7,m*.42,low?"#ffcf7a":"#fff",true,"center");U(left>=0?"دن":"بیگ",W/2,H*.9,m*.13,"#e6cfa3","center");return done()}
  // sack
  const sx=X(14),sw=62*s,top=Y(16),bot=Y(118);
  const sack=()=>{g.beginPath();g.moveTo(sx+10*s,top+10*s);g.quadraticCurveTo(sx+sw/2,top,sx+sw-10*s,top+10*s);g.lineTo(sx+sw,bot-8*s);g.quadraticCurveTo(sx+sw/2,bot+4*s,sx,bot-8*s);g.closePath()};
  g.fillStyle="#e8d3a6";sack();g.fill();
  const lev=left>=0?Math.max(.05,Math.min(1,left/10)):.5,ly=bot-(bot-top-14*s)*lev;
  g.save();sack();g.clip();g.fillStyle=low?"#e0a33a":OCH;g.fillRect(sx,ly,sw,bot);g.restore();
  g.strokeStyle="#6b4a1f";g.lineWidth=2*s;sack();g.stroke();
  g.beginPath();g.moveTo(sx+18*s,top+6*s);g.lineTo(sx+sw-18*s,top+6*s);g.stroke();
  T(left>=0?String(left):"–",sx+sw/2,Y(78),30*s,"#3a2a17",true,"center");U("دن",sx+sw/2,Y(96),12*s,"#3a2a17","center");
  U("فیڈ باقی",X(168),Y(22),15*s,"#f3e3c3");
  /* v1.30.1: today's In / Out Feed, only when there was one */ const tio=d.date===today?[["آج آئی","#9fd8a8",d.tin],["آج گئی","#ffcf7a",d.tout]].filter(x=>x[2]):[];
  if(!tio.length){T(F(d.bags),X(168),Y(56),26*s,"#fff",true,"right");U("بیگ گودام میں",X(168),Y(72),11*s,"#e6cfa3");
   if(d.per>0){const pw=T(F(d.per),X(168),Y(92),12*s,"#fff",true,"right");U("روزانہ",X(168)-pw-4*s,Y(92),11*s,"#e6cfa3")}}
  else{const bw=T(F(d.bags),X(168),Y(48),22*s,"#fff",true,"right");U("بیگ",X(168)-bw-4*s,Y(48),11*s,"#e6cfa3");
   if(d.per>0){const pw=T(F(d.per),X(168),Y(63),10*s,"#fff",true,"right");U("روزانہ",X(168)-pw-3*s,Y(63),9.5*s,"#e6cfa3")}
   tio.forEach((x,i)=>{const y0=Y(70+i*19),y=y0+13*s;g.fillStyle="rgba(255,255,255,.07)";rr(X(84),y0,84*s,17*s,4*s);g.fill();
    let xr=X(165)-U(x[0],X(165),y,10*s,x[1])-4*s;xr-=T(F(x[2].b),xr,y,11*s,"#fff",true,"right")+4*s;
    const nm=x[2].n||"",room=xr-X(87);if(nm&&room>12*s){const lat=!/[\u0600-\u06FF]/.test(nm),z=lat?8.5*s:9*s;g.font=(lat?"500 "+z+"px "+NUM:"400 "+z+"px "+UR);let t=nm;while(t.length>1&&g.measureText(t+(t!==nm?"…":"")).width>room)t=t.slice(0,-1);if(t!==nm)t+="…";lat?T(t,xr,y,z,"#d8c49c",false,"right"):U(t,xr,y,z,"#d8c49c")}})}
  if(low){const y0=Y(tio.length?111:104),h=(tio.length?17:20)*s;g.save();rr(X(88),y0,80*s,h,4*s);g.clip();g.fillStyle="#ffcf3a";g.fillRect(X(88),y0,80*s,h);g.fillStyle="#2a1f10";for(let i=0;i<14;i++){g.beginPath();g.moveTo(X(88)+i*12*s,y0+h);g.lineTo(X(88)+i*12*s+6*s,y0+h);g.lineTo(X(88)+i*12*s+14*s,y0);g.lineTo(X(88)+i*12*s+8*s,y0);g.fill()}g.restore();
   g.fillStyle="#ffcf3a";rr(X(94),y0+3*s,68*s,h-6*s,3*s);g.fill();U("فیڈ منگوائیں",X(128),y0+h*.72,(tio.length?10:11)*s,"#2a1f10","center")}
  stamp("#c9b28a");return done()}
 // ---------- EXPENSES: where the money went (ring) + cost per kg ----------
 if(kind==="exp"){
  const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#2b2233");bg.addColorStop(1,"#191520");g.fillStyle=bg;shape();g.fill();
  if(!d){U("ایپ کھولیں",W/2,H*.58,m*.16,"#efe6d8","center");return done()}
  const fresh=d.date===today,t=fresh?d.today:0,c=d.cat||{};
  if(small){U("آج کا خرچ",W-m*.1,m*.24,m*.15,"#efe6d8");T(F(t),W/2,H*.66,fit(F(t),m*.32,W*.86,true),"#fff",true,"center");return done()}
  const P=[["فیڈ",c.feed,"#e0a33a"],["چوزہ و عام",c.gen,"#8fb3d9"],["دوائی",c.med,"#6fbf8e"],["لیبر",c.lab,"#d9736a"]].filter(x=>x[1]>0),tot=P.reduce((a,x)=>a+x[1],0)||1;
  const cx=X(44),cy=Y(64),R=34*s;let a0=-Math.PI/2;g.lineWidth=11*s;g.lineCap="butt";
  if(!P.length){g.strokeStyle="rgba(255,255,255,.15)";g.beginPath();g.arc(cx,cy,R,0,7);g.stroke()}
  P.forEach(x=>{const a1=a0+2*Math.PI*x[1]/tot;g.strokeStyle=x[2];g.beginPath();g.arc(cx,cy,R,a0+.02,a1-.02);g.stroke();a0=a1});
  const pb=d.cat&&d.cat.perKg?(Math.round(d.cat.perKg*100)/100).toLocaleString("en-US",{minimumFractionDigits:2}):"…";
  T(pb,cx,cy+3*s,fit(pb,15*s,46*s,true),"#fff",true,"center");U("فی کلو",cx,cy+16*s,9*s,"#cbbfae","center");
  U("فلاک کا خرچ",X(168),Y(18),13*s,"#efe6d8");T(F(d.total),X(168),Y(36),fit(F(d.total),16*s,80*s,true),"#fff",true,"right");
  P.forEach((x,i)=>{const y=Y(54+i*15);g.fillStyle=x[2];g.beginPath();g.arc(X(165),y-3*s,3*s,0,7);g.fill();const lw=U(x[0],X(159),y,10*s,"#e3d8c8");T(Math.round(x[1]/tot*100)+"%",X(96),y,10*s,"#fff",true,"left")});
  g.fillStyle="rgba(255,255,255,.08)";rr(X(90),Y(112),78*s,20*s,10*s);g.fill();
  const tw=T(F(t),X(160),Y(126),11*s,"#ffcf7a",true,"right");U("آج",X(160)-tw-4*s,Y(126),10*s,"#ffcf7a");
  stamp("rgba(255,255,255,.45)");return done()}
 // ---------- MEDICINE: weighing-scale dial (estimated weight) + supervisor's latest medicine ----------
 const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#16443a");bg.addColorStop(1,"#0c2a24");g.fillStyle=bg;shape();g.fill();
 if(!d){U("ایپ کھولیں",W/2,H*.58,m*.16,"#e6f2ec","center");return done()}
 const items=d.items||[];
 if(small){U("میڈیسن",W-m*.1,m*.24,m*.15,"#e6f2ec");T(d.in+" / "+d.out,W/2,H*.66,fit(d.in+" / "+d.out,m*.32,W*.85,true),"#fff",true,"center");U("آئی / گئی",W/2,H*.88,m*.12,"#a9cbbd","center");if(d.newN>0){g.fillStyle=RED;g.beginPath();g.arc(m*.16,m*.16,m*.09,0,7);g.fill();T(String(d.newN),m*.16,m*.16+m*.045,m*.11,"#fff",true,"center")}return done()}
 /* v1.30.1: medicine names are the main thing (readable from far); list fills any widget shape */
 {const u=Math.min(W,H*1.3)/177,hh=Math.max(H*.2,30*u),ff=Math.max(H*.12,18*u),eg=d.est&&d.est.g||0;
  const tw=U("میڈیسن · سپروائزر",W-9*u,hh*.62,13*u,"#e6f2ec");
  // small scale dial + weight (left of header)
  const r=hh*.34,cx=9*u+r,cy=hh*.5;g.fillStyle="#f3efe2";g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.strokeStyle="#c9b98f";g.lineWidth=1.6*u;g.stroke();
  if(eg){const a=Math.PI*.75+Math.PI*1.5*Math.min(1,eg/3500);g.strokeStyle=RED;g.lineWidth=1.6*u;g.lineCap="round";g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*r*.8,cy+Math.sin(a)*r*.8);g.stroke()}
  g.fillStyle=INK;g.beginPath();g.arc(cx,cy,1.8*u,0,7);g.fill();
  const wt=eg?F(eg)+" g":"…";T(wt,cx+r+5*u,cy+4.5*u,fit(wt,13*u,Math.max(30*u,W-9*u-tw-(cx+r+5*u)-8*u),true),"#fff",true,"left");

  // rows
  const L=(items.length?items:(d.last?[{k:"",t:d.last}]:[])).slice(0,3),top=hh+2*u,bot=H-ff,rh=(bot-top)/3;
  g.strokeStyle="rgba(255,255,255,.1)";g.lineWidth=1;g.beginPath();g.moveTo(9*u,hh);g.lineTo(W-9*u,hh);g.stroke();
  L.forEach((x,i)=>{const y0=top+i*rh,yc=y0+rh/2,out=x.k==="out",col=out?"#f2c27a":"#8fd1ae";
   if(i%2===0){g.fillStyle="rgba(255,255,255,.045)";rr(6*u,y0+1.5*u,W-12*u,rh-3*u,6*u);g.fill()}
   const fs=Math.min(rh*.42,24*u);T(out?"↑":"↓",W-11*u,yc+fs*.36,fs,col,true,"right");
   const dz=Math.min(fs*.62,11*u);g.font="500 "+dz+"px "+NUM;const dw=x.d?g.measureText(x.d).width+8*u:0;const nx=W-11*u-fs*.95;
   T(x.t,nx,yc+fs*.36,fit(x.t,fs,nx-12*u-dw,true),"#fff",true,"right");
   if(x.d)T(x.d,11*u,yc+fs*.3,dz,"#a9cbbd",false,"left")});
  if(!L.length)U("ابھی کوئی اینٹری نہیں",W/2,(top+bot)/2,13*u,"#a9cbbd","center");
  // footer: in / out counts
  const fy=H-ff*.32,fz=Math.min(ff*.5,11*u);let x=W-11*u;
  x-=U("آئی",x,fy,fz,"#8fd1ae")+3*u;x-=T(String(d.in),x,fy,fz,"#fff",true,"right")+12*u;
  x-=U("گئی",x,fy,fz,"#f2c27a")+3*u;T(String(d.out),x,fy,fz,"#fff",true,"right");
  if(eg&&d.est.gain)T("+"+F(d.est.gain)+" g/day",11*u,fy,fz*.9,"#8fd1ae",false,"left");
  if(d.newN>0){const bx=W/2-14*u;g.fillStyle=RED;rr(bx,fy-fz*.95,28*u,fz*1.3,fz*.65);g.fill();T(d.newN+" new",W/2,fy-fz*.05,fz*.75,"#fff",true,"center")}
  return done()}
 // scale dial (left)
 const cx=X(42),cy=Y(66),R=33*s,eg=d.est&&d.est.g||0,MX=3500;
 g.fillStyle="#f3efe2";g.beginPath();g.arc(cx,cy,R,0,7);g.fill();g.strokeStyle="#c9b98f";g.lineWidth=3*s;g.stroke();
 const A0=Math.PI*.75,A1=Math.PI*2.25,ang=v=>A0+(A1-A0)*Math.min(1,v/MX);
 for(let v=0;v<=MX;v+=250){const a=ang(v),big=v%1000===0,r1=R-3*s,r2=R-(big?10:6)*s;g.strokeStyle=INK;g.lineWidth=(big?1.6:.8)*s;g.beginPath();g.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);g.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);g.stroke();
  if(big){const rt=R-16*s;T(String(v/1000),cx+Math.cos(a)*rt,cy+Math.sin(a)*rt+3*s,8*s,"#5b6b7a",true,"center")}}
 if(eg){const a=ang(eg);g.strokeStyle=RED;g.lineWidth=2*s;g.lineCap="round";g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*(R-7*s),cy+Math.sin(a)*(R-7*s));g.stroke()}
 g.fillStyle=INK;g.beginPath();g.arc(cx,cy,3*s,0,7);g.fill();
 T(eg?F(eg)+" g":"…",cx,Y(116),11*s,"#fff",true,"center");
 U(eg?"اندازاً اوسط وزن":"وزن دن 28 کے بعد",cx,Y(127),8.5*s,"#cfe3d9","center");
 if(eg&&d.est.gain)T("+"+F(d.est.gain)+" g/day",X(84),Y(116),8*s,"#8fd1ae",false,"left");
 // right: medicine from supervisor
 U("میڈیسن · سپروائزر",X(168),Y(18),13*s,"#e6f2ec");
 if(d.newN>0){g.fillStyle=RED;rr(X(10),Y(8),26*s,14*s,7*s);g.fill();T(d.newN+" new",X(23),Y(18),8*s,"#fff",true,"center")}
 const io=(x,lab,n,col)=>{g.fillStyle="rgba(255,255,255,.08)";rr(x,Y(26),36*s,26*s,6*s);g.fill();T(String(n),x+18*s,Y(42),13*s,"#fff",true,"center");U(lab,x+18*s,Y(50),7.5*s,col,"center")};
 io(X(132),"آئی",d.in,"#8fd1ae");io(X(92),"گئی",d.out,"#f2c27a");
 const L=items.length?items:(d.last?[{k:"",t:d.last}]:[]);
 L.slice(0,3).forEach((x,i)=>{const y=Y(70+i*17);g.fillStyle=x.k==="out"?"#f2c27a":"#8fd1ae";T(x.k==="out"?"↑":"↓",X(166),y,11*s,g.fillStyle,true,"right");
  T(x.t,X(156),y,fit(x.t,9.5*s,x.d?46*s:72*s),"#fff",false,"right");if(x.d)T(x.d,X(84),y,7*s,"#a9cbbd",false,"left")});
 if(!L.length)U("ابھی کوئی اینٹری نہیں",X(166),Y(80),10*s,"#a9cbbd");
 return done()
};
