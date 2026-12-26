/* v1.26.109 Entry forms (her 'ساری انٹریز پروفیشنل'): short fields in pairs, Advance Counterpart before Amount,
   Material chip inside Medicine Name. Only moves existing labels (ids/saves unchanged). */
try{(function(){
const $=id=>document.getElementById(id),L=id=>{const e=$(id);return e&&e.closest("label")};
function pair(a,b){const x=L(a),y=L(b);if(!x||!y||x.parentElement.classList.contains("fpair"))return;const d=document.createElement("div");d.className="fpair";x.before(d);d.append(x,y)}
function run(){
 /* her 2026-12-26: field order stays as before (no pairs, no reorder) */
 const m=$("moMatL"),n=L("moName");if(m&&n&&!n.parentElement.classList.contains("matw")){const w=document.createElement("div");w.className="matw";n.before(w);w.append(n,m);m.classList.add("matchip");[...m.childNodes].forEach(t=>{if(t.nodeType===3&&t.textContent.trim())t.textContent=" Material"})}
}
run();setTimeout(run,1500);
})()}catch(e){setTimeout(()=>{throw e})}
