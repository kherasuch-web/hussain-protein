/* farm-boot.js - moved out of farm.html (code clean-up, part 2). Loaded at the same place as before. */
/* v1.26.86 error record: keep every JS error of this page (sent to the farm's errlog by farm-errlog.js, Main sees it) */
(function(){var Q=window.__hpErr=[];function add(m,src){try{if(Q.length<40)Q.push({msg:String(m||"").slice(0,300),src:String(src||"").slice(0,200),at:new Date().toISOString()});if(window.__hpErrFlush)window.__hpErrFlush()}catch(e){}}
addEventListener("error",function(e){if(!e||!e.message)return;add(e.message,(e.filename||"").split("/").pop()+":"+(e.lineno||0)+":"+(e.colno||0))});
addEventListener("unhandledrejection",function(e){var r=e&&e.reason;add("Promise: "+(r&&r.message||r),r&&r.stack?String(r.stack).split("\n")[1]:"")})})();
try{(function(){var b=document.getElementById("hpboot"),h=new Date().getHours(),done=false;if(h>=6&&h<18)b.className="day";
window.hpBootDone=function(){if(done)return;done=true;b.className+=" out";setTimeout(function(){b.remove()},400)};setTimeout(window.hpBootDone,10000);
document.addEventListener("DOMContentLoaded",function(){var a=document.getElementById("app");if(!a)return;var chk=function(){if(a.children.length&&!a.querySelector(".boot-wait"))window.hpBootDone()};new MutationObserver(chk).observe(a,{childList:true,subtree:true});chk()})})()
}catch(e){setTimeout(()=>{throw e})}
