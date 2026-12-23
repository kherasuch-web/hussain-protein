// v1.26.95 small changes (Bagri): Total typed with Rate empty -> Rate = Total / quantity (whole rupees, editable, saved)
(()=>{try{
const on=()=>HPMODE!=="sup"&&/گڑیانوال|bagri/i.test(typeof shedNm!=="undefined"?shedNm:"");
const num=s=>{const m=String(s||"").replace(/,/g,"").match(/\d+(\.\d+)?/);return m?parseFloat(m[0]):0};
const FIX=[["moQty","moRate","moPrice"],["gsQty","gsRate","gsPrice"],["fdBags","fdRate","fdTP"]];
function trio(t){
  if(!t||!t.id&&!t.dataset)return null;
  for(const [q,r,p] of FIX){if(t.id===q||t.id===r||t.id===p){const Q=$(q),R=$(r),P=$(p);return Q&&R&&P?{Q,R,P,role:t.id===q?"q":t.id===r?"r":"p"}:null}}
  const f=t.dataset&&t.dataset.f, isQ=/^mbQ_/.test(t.id||"");
  if(f!=="rate"&&f!=="price"&&!isQ)return null;
  let c=t.parentElement;while(c&&!(c.querySelector('[data-f="rate"]')&&c.querySelector('input[id^="mbQ_"]')))c=c.parentElement;
  if(!c)return null;
  return {Q:c.querySelector('input[id^="mbQ_"]'),R:c.querySelector('[data-f="rate"]'),P:c.querySelector('[data-f="price"]'),role:isQ?"q":f==="rate"?"r":"p"};
}
function calc(x){const q=num(x.Q.value),p=num(x.P.value);if(q>0&&p>0){x.R.value=String(Math.round(p/q));x.R.dataset.rc="1"}else if(x.R.dataset.rc==="1")x.R.value=""}
["input","change"].forEach(tp=>{document.addEventListener(tp,ev=>{if(!on())return;const x=trio(ev.target);if(!x||!x.R||!x.P)return;
  if(x.role==="r"){delete x.R.dataset.rc;return}
  if(x.role==="q"&&x.R.dataset.rc==="1")x.R.value=""; // so Rate x Qty does not overwrite the typed Total
},true);
document.addEventListener(tp,ev=>{if(!on())return;const x=trio(ev.target);if(!x||!x.R||!x.P||x.role==="r")return;
  if(x.role==="p"&&x.R.value.trim()&&x.R.dataset.rc!=="1")return;
  if(x.role==="q"&&x.R.dataset.rc!=="1")return;
  calc(x)})});
setInterval(()=>{try{const l=$("moMatL");if(l){const v=!(on()||$("moMat").checked);if(l.hidden!==v)l.hidden=v}}catch(e){}},1000);
}catch(e){setTimeout(()=>{throw e})}})();
/* v1.26.95 Farhan Account behind its own password (Bagri farm only; never on Main).
   Password hash in spendings/frpw_s1 {kind:"frpw",salt,h} (no shed -> never in lists). Account opens as own page; back = locked. */
(()=>{try{
const $=id=>document.getElementById(id);
const on=()=>typeof frOn==="function"&&frOn()&&HPMODE==="farm";
function sha(s){const K=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];
  const b=unescape(encodeURIComponent(s)),l=b.length,w=[];for(let i=0;i<l;i++)w[i>>2]|=b.charCodeAt(i)<<(24-(i%4)*8);w[l>>2]|=0x80<<(24-(l%4)*8);w[((l+8>>6)+1)*16-1]=l*8;
  let H=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225];const r=(x,n)=>x>>>n|x<<(32-n);
  for(let j=0;j<w.length;j+=16){const W=[];let [a,b2,c,d,e,f,g,h]=H;for(let i=0;i<64;i++){W[i]=i<16?w[j+i]|0:(r(W[i-2],17)^r(W[i-2],19)^W[i-2]>>>10)+W[i-7]+(r(W[i-15],7)^r(W[i-15],18)^W[i-15]>>>3)+W[i-16]|0;
    const t1=h+(r(e,6)^r(e,11)^r(e,25))+(e&f^~e&g)+K[i]+W[i]|0,t2=(r(a,2)^r(a,13)^r(a,22))+(a&b2^a&c^b2&c)|0;h=g;g=f;f=e;e=d+t1|0;d=c;c=b2;b2=a;a=t1+t2|0}
    H=H.map((x,i)=>x+[a,b2,c,d,e,f,g,h][i]|0)}return H.map(x=>(x>>>0).toString(16).padStart(8,"0")).join("")}
const LK=()=>"hp-frpw|"+(typeof shedNm!=="undefined"?shedNm:"");
let PW=null;try{PW=JSON.parse(localStorage.getItem(LK())||"null")}catch(e){}
async function load(){try{const d=await db.doc("spendings/frpw_s1").get();PW=d.exists?{salt:d.data().salt,h:d.data().h}:null;localStorage.setItem(LK(),JSON.stringify(PW))}catch(e){}return PW}
async function savePw(p){const salt=Math.random().toString(36).slice(2,12),h=sha(salt+"|"+p);const ok=await write(db.doc("spendings/frpw_s1"),{kind:"frpw",salt,h,updatedAt:new Date().toISOString()});if(ok){PW={salt,h};localStorage.setItem(LK(),JSON.stringify(PW))}return ok}
const good=p=>PW&&sha(PW.salt+"|"+p)===PW.h;
window.frUnlocked=false;
/* page */
const pg=document.createElement("div");pg.id="frPage";pg.hidden=true;pg.setAttribute("role","dialog");pg.setAttribute("dir","ltr");
pg.innerHTML=`<div class="mubar frbar"><button type="button" id="frLogo" aria-label="PDF"><img src="img/logo-1024.png" alt=""></button><b class="en">👤 Farhan · Account</b><span class="frst ur">🔓 کھلا ہے</span><button type="button" id="frLockB" class="ur">🔒 لاک کریں</button><button type="button" id="frBack" class="ur">واپس ›</button></div><div id="frPgBody"></div>`;
document.body.appendChild(pg);
/* password sheet */
const sh=document.createElement("div");sh.id="frSheet";sh.hidden=true;sh.setAttribute("role","dialog");
sh.innerHTML=`<div class="frsbg"></div><div class="frsbox" dir="rtl"><div class="frsic">🔒</div><h3 class="en">Farhan Account</h3><p id="frsT" class="ur"></p>
<input id="frsA" type="password" class="txt" autocomplete="off" dir="ltr"><input id="frsB" type="password" class="txt" autocomplete="off" dir="ltr"><input id="frsC" type="password" class="txt" autocomplete="off" dir="ltr">
<div id="frsM" class="ur frsm"></div><button type="button" id="frsGo" class="save"><span class="ur">کھولیں</span></button>
<div class="frsl"><button type="button" id="frsF" class="ur">پاسورڈ بھول گئے؟</button><button type="button" id="frsCh" class="ur">پاسورڈ بدلیں</button></div><button type="button" id="frsX" class="ur frsx">بند کریں</button></div>`;
document.body.appendChild(sh);
let mode="enter";
const F3=(a,b,c)=>[["frsA",a],["frsB",b],["frsC",c]].forEach(([i,p])=>{const e=$(i);e.hidden=!p;e.value="";e.placeholder=p||""});
function sMode(m){mode=m;$("frsM").textContent="";$("frsM").classList.remove("bad");
  const T={enter:["فرحان اکاؤنٹ کا پاسورڈ لکھیں","پاسورڈ",0,0,"کھولیں"],set:["فرحان اکاؤنٹ کے لیے نیا پاسورڈ بنائیں","نیا پاسورڈ","دوبارہ لکھیں",0,"محفوظ کریں اور کھولیں"],
    change:["پرانا اور نیا پاسورڈ لکھیں","پرانا پاسورڈ","نیا پاسورڈ","نیا دوبارہ","پاسورڈ بدلیں"],forgot:["فارم کا لاگ ان پاسورڈ لکھیں (انٹرنیٹ چاہیے)","فارم لاگ ان پاسورڈ","نیا فرحان پاسورڈ","نیا دوبارہ","نیا پاسورڈ محفوظ کریں"]}[m];
  $("frsT").textContent=T[0];F3(T[1],T[2],T[3]);$("frsGo").firstChild.textContent=T[4];$("frsF").hidden=m!=="enter";$("frsCh").hidden=m!=="enter";setTimeout(()=>{try{$("frsA").focus()}catch(e){}},60)}
const msg=(t,b)=>{const m=$("frsM");m.textContent=t;m.classList.toggle("bad",!!b)};
async function ask(){if(!on())return;sh.hidden=false;await load();sMode(PW?"enter":"set")}
function closeSheet(){sh.hidden=true;F3(0,0,0)}
function open(){closeSheet();window.frUnlocked=true;const led=$("frLed");if(led&&led.parentNode!==$("frPgBody"))$("frPgBody").appendChild(led);pg.hidden=false;pg.scrollTop=0;try{renderSpend()}catch(e){}}
function lock(){window.frUnlocked=false;pg.hidden=true;try{$("fxForm").hidden=true}catch(e){}try{renderSpend()}catch(e){}}
$("frBack").onclick=lock;$("frLockB").onclick=lock;$("frLogo").onclick=()=>{try{pdfOpen()}catch(e){}};
{const ob=window.hpBack;window.hpBack=function(){if(!sh.hidden){closeSheet();return true}if(!pg.hidden){lock();return true}return ob?ob():false}}
$("frsX").onclick=closeSheet;sh.querySelector(".frsbg").onclick=closeSheet;$("frsF").onclick=()=>sMode("forgot");$("frsCh").onclick=()=>sMode("change");
sh.addEventListener("keydown",e=>{if(e.key==="Enter")$("frsGo").click()});
$("frsGo").onclick=async()=>{const a=$("frsA").value,b=$("frsB").value,c=$("frsC").value,btn=$("frsGo");
  const newOk=(p,q)=>{if(p.length<4){msg("نیا پاسورڈ کم از کم 4 حروف کا ہو",true);return false}if(p!==q){msg("دونوں نئے پاسورڈ ایک جیسے نہیں",true);return false}return true};
  if(mode==="enter"){if(good(a))open();else msg("پاسورڈ غلط ہے",true);return}
  btn.disabled=true;try{
  if(mode==="set"){if(newOk(a,b)){if(await savePw(a))open();else msg("محفوظ نہیں ہو سکا، دوبارہ کوشش کریں",true)}}
  else if(mode==="change"){if(!good(a))msg("پرانا پاسورڈ غلط ہے",true);else if(newOk(b,c)){if(await savePw(b)){msg("پاسورڈ بدل گیا");setTimeout(open,600)}else msg("محفوظ نہیں ہو سکا",true)}}
  else if(mode==="forgot"){if(!newOk(b,c)){}else{let ok=false;try{ok=await window.hpCheckPw(a)}catch(e){msg("انٹرنیٹ نہیں ہے، انٹرنیٹ آن کر کے دوبارہ کوشش کریں",true);return}
    if(!ok)msg("فارم کا لاگ ان پاسورڈ غلط ہے",true);else if(await savePw(b)){msg("نیا پاسورڈ محفوظ ہو گیا");setTimeout(open,600)}else msg("محفوظ نہیں ہو سکا",true)}}
  }finally{btn.disabled=false}};
/* button in General Spendings Record heading */
function btn(){const h=[...document.querySelectorAll("#vSpend h2.en, h2.en")].find(x=>x.textContent.indexOf("General Spendings Record")>=0);if(!h)return;let b=$("frLockBtn");
  if(!b){b=document.createElement("button");b.type="button";b.id="frLockBtn";b.innerHTML="🔒 <span class=\"en\">Farhan Account</span>";["click","mousedown","touchstart"].forEach(ev=>b.addEventListener(ev,e=>e.stopPropagation()));b.addEventListener("click",ask);h.appendChild(b)}
  const v=on();if(b.hidden===v)b.hidden=!v;if(!v&&!pg.hidden)lock()}
setInterval(()=>{try{btn()}catch(e){}},1000);btn();
/* PDF only while unlocked */
{const o=pdfItems;pdfItems=function(){const L=o.apply(this,arguments);try{if(!window.frUnlocked)return L.filter(x=>x.t!=="Farhan · Account")}catch(e){}return L}}
}catch(e){setTimeout(()=>{throw e})}})();
