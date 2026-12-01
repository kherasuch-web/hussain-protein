(()=>{var Ky=Object.defineProperty;var ks=(r,e)=>()=>(r&&(e=r(r=0)),e);var $d=(r,e)=>{for(var t in e)Ky(r,t,{get:e[t],enumerable:!0})};var Mr,cs,kE,DE,NE,Ra,Mn,Ct,Fg,Ug,Rh,R0,xE,OE,VE,kh,Ph,P0,Bg,qg,Ch,C0,Fr=ks(()=>{(function(r){r.Unimplemented="UNIMPLEMENTED",r.Unavailable="UNAVAILABLE"})(Mr||(Mr={}));cs=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},kE=r=>{var e,t;return r!=null&&r.androidBridge?"android":!((t=(e=r==null?void 0:r.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},DE=r=>{let e=r.CapacitorCustomPlatform||null,t=r.Capacitor||{},n=t.Plugins=t.Plugins||{},i=()=>e!==null?e.name:kE(r),s=()=>i()!=="web",o=m=>{let v=h.get(m);return!!(v!=null&&v.platforms.has(i())||c(m))},c=m=>{var v;return(v=t.PluginHeaders)===null||v===void 0?void 0:v.find(b=>b.name===m)},u=m=>r.console.error(m),h=new Map,f=(m,v={})=>{let b=h.get(m);if(b)return console.warn(`Capacitor plugin "${m}" already registered. Cannot register plugins twice.`),b.proxy;let R=i(),k=c(m),P,L=async()=>(!P&&R in v?P=typeof v[R]=="function"?P=await v[R]():P=v[R]:e!==null&&!P&&"web"in v&&(P=typeof v.web=="function"?P=await v.web():P=v.web),P),j=(g,w)=>{var y,I;if(k){let T=k==null?void 0:k.methods.find(_=>w===_.name);if(T)return T.rtype==="promise"?_=>t.nativePromise(m,w.toString(),_):(_,le)=>t.nativeCallback(m,w.toString(),_,le);if(g)return(y=g[w])===null||y===void 0?void 0:y.bind(g)}else{if(g)return(I=g[w])===null||I===void 0?void 0:I.bind(g);throw new cs(`"${m}" plugin is not implemented on ${R}`,Mr.Unimplemented)}},U=g=>{let w,y=(...I)=>{let T=L().then(_=>{let le=j(_,g);if(le){let Ae=le(...I);return w=Ae==null?void 0:Ae.remove,Ae}else throw new cs(`"${m}.${g}()" is not implemented on ${R}`,Mr.Unimplemented)});return g==="addListener"&&(T.remove=async()=>w()),T};return y.toString=()=>`${g.toString()}() { [capacitor code] }`,Object.defineProperty(y,"name",{value:g,writable:!1,configurable:!1}),y},O=U("addListener"),q=U("removeListener"),G=(g,w)=>{let y=O({eventName:g},w),I=async()=>{let _=await y;q({eventName:g,callbackId:_},w)},T=new Promise(_=>y.then(()=>_({remove:I})));return T.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await I()},T},E=new Proxy({},{get(g,w){switch(w){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return k?G:O;case"removeListener":return q;default:return U(w)}}});return n[m]=E,h.set(m,{name:m,proxy:E,platforms:new Set([...Object.keys(v),...k?[R]:[]])}),E};return t.convertFileSrc||(t.convertFileSrc=m=>m),t.getPlatform=i,t.handleError=u,t.isNativePlatform=s,t.isPluginAvailable=o,t.registerPlugin=f,t.Exception=cs,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},NE=r=>r.Capacitor=DE(r),Ra=NE(typeof globalThis!="undefined"?globalThis:typeof self!="undefined"?self:typeof window!="undefined"?window:typeof global!="undefined"?global:{}),Mn=Ra.registerPlugin,Ct=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let s=this.windowListeners[e];s&&!s.registered&&this.addWindowListener(s),n&&this.sendRetainedArgumentsForEvent(e);let o=async()=>this.removeListener(e,t);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let i=this.listeners[e];if(!i){if(n){let s=this.retainedEventArguments[e];s||(s=[]),s.push(t),this.retainedEventArguments[e]=s}return}i.forEach(s=>s(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:n=>{this.notifyListeners(t,n)}}}unimplemented(e="not implemented"){return new Ra.Exception(e,Mr.Unimplemented)}unavailable(e="not available"){return new Ra.Exception(e,Mr.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let i=n.indexOf(t);i!==-1&&this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(n=>{this.notifyListeners(e,n)}))}},Fg=r=>encodeURIComponent(r).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ug=r=>r.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),Rh=class extends Ct{async getCookies(){let e=document.cookie,t={};return e.split(";").forEach(n=>{if(n.length<=0)return;let[i,s]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Ug(i).trim(),s=Ug(s).trim(),t[i]=s}),t}async setCookie(e){try{let t=Fg(e.key),n=Fg(e.value),i=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",s=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${n||""}${i}; path=${s}; ${o};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{let e=document.cookie.split(";")||[];for(let t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}},R0=Mn("CapacitorCookies",{web:()=>new Rh}),xE=async r=>new Promise((e,t)=>{let n=new FileReader;n.onload=()=>{let i=n.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>t(i),n.readAsDataURL(r)}),OE=(r={})=>{let e=Object.keys(r);return Object.keys(r).map(i=>i.toLocaleLowerCase()).reduce((i,s,o)=>(i[s]=r[e[o]],i),{})},VE=(r,e=!0)=>r?Object.entries(r).reduce((n,i)=>{let[s,o]=i,c,u;return Array.isArray(o)?(u="",o.forEach(h=>{c=e?encodeURIComponent(h):h,u+=`${s}=${c}&`}),u.slice(0,-1)):(c=e?encodeURIComponent(o):o,u=`${s}=${c}`),`${n}&${u}`},"").substr(1):null,kh=(r,e={})=>{let t=Object.assign({method:r.method||"GET",headers:r.headers},e),i=OE(r.headers)["content-type"]||"";if(typeof r.data=="string")t.body=r.data;else if(i.includes("application/x-www-form-urlencoded")){let s=new URLSearchParams;for(let[o,c]of Object.entries(r.data||{}))s.set(o,c);t.body=s.toString()}else if(i.includes("multipart/form-data")||r.data instanceof FormData){let s=new FormData;if(r.data instanceof FormData)r.data.forEach((c,u)=>{s.append(u,c)});else for(let c of Object.keys(r.data))s.append(c,r.data[c]);t.body=s;let o=new Headers(t.headers);o.delete("content-type"),t.headers=o}else(i.includes("application/json")||typeof r.data=="object")&&(t.body=JSON.stringify(r.data));return t},Ph=class extends Ct{async request(e){let t=kh(e,e.webFetchExtra),n=VE(e.params,e.shouldEncodeUrlParams),i=n?`${e.url}?${n}`:e.url,s=await fetch(i,t),o=s.headers.get("content-type")||"",{responseType:c="text"}=s.ok?e:{};o.includes("application/json")&&(c="json");let u,h;switch(c){case"arraybuffer":case"blob":h=await s.blob(),u=await xE(h);break;case"json":u=await s.json();break;case"document":case"text":default:u=await s.text()}let f={};return s.headers.forEach((m,v)=>{f[v]=m}),{data:u,headers:f,status:s.status,url:s.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}},P0=Mn("CapacitorHttp",{web:()=>new Ph});(function(r){r.Dark="DARK",r.Light="LIGHT",r.Default="DEFAULT"})(Bg||(Bg={}));(function(r){r.StatusBar="StatusBar",r.NavigationBar="NavigationBar"})(qg||(qg={}));Ch=class extends Ct{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}},C0=Mn("SystemBars",{web:()=>new Ch})});var Dh,Pa,Nh=ks(()=>{(function(r){r.Documents="DOCUMENTS",r.Data="DATA",r.Library="LIBRARY",r.Cache="CACHE",r.External="EXTERNAL",r.ExternalStorage="EXTERNAL_STORAGE",r.ExternalCache="EXTERNAL_CACHE",r.LibraryNoCloud="LIBRARY_NO_CLOUD",r.Temporary="TEMPORARY"})(Dh||(Dh={}));(function(r){r.UTF8="utf8",r.ASCII="ascii",r.UTF16="utf16"})(Pa||(Pa={}))});var zg={};$d(zg,{FilesystemWeb:()=>Ca});function jg(r){let e=r.split("/").filter(n=>n!=="."),t=[];return e.forEach(n=>{n===".."&&t.length>0&&t[t.length-1]!==".."?t.pop():t.push(n)}),t.join("/")}function FE(r,e){r=jg(r),e=jg(e);let t=r.split("/"),n=e.split("/");return r!==e&&t.every((i,s)=>i===n[s])}var Ca,Gg=ks(()=>{Fr();Nh();Ca=class r extends Ct{constructor(){super(...arguments),this.DB_VERSION=1,this.DB_NAME="Disc",this._writeCmds=["add","put","delete"],this.downloadFile=async e=>{var t,n;let i=kh(e,e.webFetchExtra),s=await fetch(e.url,i),o;if(!e.progress)o=await s.blob();else if(!(s!=null&&s.body))o=new Blob;else{let u=s.body.getReader(),h=0,f=[],m=s.headers.get("content-type"),v=parseInt(s.headers.get("content-length")||"0",10);for(;;){let{done:k,value:P}=await u.read();if(k)break;f.push(P),h+=(P==null?void 0:P.length)||0;let L={url:e.url,bytes:h,contentLength:v};this.notifyListeners("progress",L)}let b=new Uint8Array(h),R=0;for(let k of f)typeof k!="undefined"&&(b.set(k,R),R+=k.length);o=new Blob([b.buffer],{type:m||void 0})}return{path:(await this.writeFile({path:e.path,directory:(t=e.directory)!==null&&t!==void 0?t:void 0,recursive:(n=e.recursive)!==null&&n!==void 0?n:!1,data:o})).uri,blob:o}}}readFileInChunks(e,t){throw this.unavailable("Method not implemented.")}async initDb(){if(this._db!==void 0)return this._db;if(!("indexedDB"in window))throw this.unavailable("This browser doesn't support IndexedDB");return new Promise((e,t)=>{let n=indexedDB.open(this.DB_NAME,this.DB_VERSION);n.onupgradeneeded=r.doUpgrade,n.onsuccess=()=>{this._db=n.result,e(n.result)},n.onerror=()=>t(n.error),n.onblocked=()=>{console.warn("db blocked")}})}static doUpgrade(e){let n=e.target.result;switch(e.oldVersion){case 0:case 1:default:n.objectStoreNames.contains("FileStorage")&&n.deleteObjectStore("FileStorage"),n.createObjectStore("FileStorage",{keyPath:"path"}).createIndex("by_folder","folder")}}async dbRequest(e,t){let n=this._writeCmds.indexOf(e)!==-1?"readwrite":"readonly";return this.initDb().then(i=>new Promise((s,o)=>{let h=i.transaction(["FileStorage"],n).objectStore("FileStorage")[e](...t);h.onsuccess=()=>s(h.result),h.onerror=()=>o(h.error)}))}async dbIndexRequest(e,t,n){let i=this._writeCmds.indexOf(t)!==-1?"readwrite":"readonly";return this.initDb().then(s=>new Promise((o,c)=>{let m=s.transaction(["FileStorage"],i).objectStore("FileStorage").index(e)[t](...n);m.onsuccess=()=>o(m.result),m.onerror=()=>c(m.error)}))}getPath(e,t){let n=t!==void 0?t.replace(/^[/]+|[/]+$/g,""):"",i="";return e!==void 0&&(i+="/"+e),t!==""&&(i+="/"+n),i}async clear(){(await this.initDb()).transaction(["FileStorage"],"readwrite").objectStore("FileStorage").clear()}async readFile(e){let t=this.getPath(e.directory,e.path),n=await this.dbRequest("get",[t]);if(n===void 0)throw Error("File does not exist.");return{data:n.content?n.content:""}}async writeFile(e){let t=this.getPath(e.directory,e.path),n=e.data,i=e.encoding,s=e.recursive,o=await this.dbRequest("get",[t]);if(o&&o.type==="directory")throw Error("The supplied path is a directory.");let c=t.substr(0,t.lastIndexOf("/"));if(await this.dbRequest("get",[c])===void 0){let m=c.indexOf("/",1);if(m!==-1){let v=c.substr(m);await this.mkdir({path:v,directory:e.directory,recursive:s})}}if(!i&&!(n instanceof Blob)&&(n=n.indexOf(",")>=0?n.split(",")[1]:n,!this.isBase64String(n)))throw Error("The supplied data is not valid base64 content.");let h=Date.now(),f={path:t,folder:c,type:"file",size:n instanceof Blob?n.size:n.length,ctime:h,mtime:h,content:n};return await this.dbRequest("put",[f]),{uri:f.path}}async appendFile(e){let t=this.getPath(e.directory,e.path),n=e.data,i=e.encoding,s=t.substr(0,t.lastIndexOf("/")),o=Date.now(),c=o,u=await this.dbRequest("get",[t]);if(u&&u.type==="directory")throw Error("The supplied path is a directory.");if(await this.dbRequest("get",[s])===void 0){let m=s.indexOf("/",1);if(m!==-1){let v=s.substr(m);await this.mkdir({path:v,directory:e.directory,recursive:!0})}}if(!i&&!this.isBase64String(n))throw Error("The supplied data is not valid base64 content.");if(u!==void 0){if(u.content instanceof Blob)throw Error("The occupied entry contains a Blob object which cannot be appended to.");u.content!==void 0&&!i?n=btoa(atob(u.content)+atob(n)):n=u.content+n,c=u.ctime}let f={path:t,folder:s,type:"file",size:n.length,ctime:c,mtime:o,content:n};await this.dbRequest("put",[f])}async deleteFile(e){let t=this.getPath(e.directory,e.path);if(await this.dbRequest("get",[t])===void 0)throw Error("File does not exist.");if((await this.dbIndexRequest("by_folder","getAllKeys",[IDBKeyRange.only(t)])).length!==0)throw Error("Folder is not empty.");await this.dbRequest("delete",[t])}async mkdir(e){let t=this.getPath(e.directory,e.path),n=e.recursive,i=t.substr(0,t.lastIndexOf("/")),s=(t.match(/\//g)||[]).length,o=await this.dbRequest("get",[i]),c=await this.dbRequest("get",[t]);if(s===1)throw Error("Cannot create Root directory");if(c!==void 0)throw Error("Current directory does already exist.");if(!n&&s!==2&&o===void 0)throw Error("Parent directory must exist");if(n&&s!==2&&o===void 0){let f=i.substr(i.indexOf("/",1));await this.mkdir({path:f,directory:e.directory,recursive:n})}let u=Date.now(),h={path:t,folder:i,type:"directory",size:0,ctime:u,mtime:u};await this.dbRequest("put",[h])}async rmdir(e){let{path:t,directory:n,recursive:i}=e,s=this.getPath(n,t),o=await this.dbRequest("get",[s]);if(o===void 0)throw Error("Folder does not exist.");if(o.type!=="directory")throw Error("Requested path is not a directory");let c=await this.readdir({path:t,directory:n});if(c.files.length!==0&&!i)throw Error("Folder is not empty");for(let u of c.files){let h=`${t}/${u.name}`;(await this.stat({path:h,directory:n})).type==="file"?await this.deleteFile({path:h,directory:n}):await this.rmdir({path:h,directory:n,recursive:i})}await this.dbRequest("delete",[s])}async readdir(e){let t=this.getPath(e.directory,e.path),n=await this.dbRequest("get",[t]);if(e.path!==""&&n===void 0)throw Error("Folder does not exist.");let i=await this.dbIndexRequest("by_folder","getAllKeys",[IDBKeyRange.only(t)]);return{files:await Promise.all(i.map(async o=>{let c=await this.dbRequest("get",[o]);return c===void 0&&(c=await this.dbRequest("get",[o+"/"])),{name:o.substring(t.length+1),type:c.type,size:c.size,ctime:c.ctime,mtime:c.mtime,uri:c.path}}))}}async getUri(e){let t=this.getPath(e.directory,e.path),n=await this.dbRequest("get",[t]);return n===void 0&&(n=await this.dbRequest("get",[t+"/"])),{uri:(n==null?void 0:n.path)||t}}async stat(e){let t=this.getPath(e.directory,e.path),n=await this.dbRequest("get",[t]);if(n===void 0&&(n=await this.dbRequest("get",[t+"/"])),n===void 0)throw Error("Entry does not exist.");return{name:n.path.substring(t.length+1),type:n.type,size:n.size,ctime:n.ctime,mtime:n.mtime,uri:n.path}}async rename(e){await this._copy(e,!0)}async copy(e){return this._copy(e,!1)}async requestPermissions(){return{publicStorage:"granted"}}async checkPermissions(){return{publicStorage:"granted"}}async _copy(e,t=!1){let{toDirectory:n}=e,{to:i,from:s,directory:o}=e;if(!i||!s)throw Error("Both to and from must be provided");n||(n=o);let c=this.getPath(o,s),u=this.getPath(n,i);if(c===u)return{uri:u};if(FE(c,u))throw Error("To path cannot contain the from path");let h;try{h=await this.stat({path:i,directory:n})}catch{let R=i.split("/");R.pop();let k=R.join("/");if(R.length>0&&(await this.stat({path:k,directory:n})).type!=="directory")throw new Error("Parent directory of the to path is a file")}if(h&&h.type==="directory")throw new Error("Cannot overwrite a directory with a file");let f=await this.stat({path:s,directory:o}),m=async(b,R,k)=>{let P=this.getPath(n,b),L=await this.dbRequest("get",[P]);L.ctime=R,L.mtime=k,await this.dbRequest("put",[L])},v=f.ctime?f.ctime:Date.now();switch(f.type){case"file":{let b=await this.readFile({path:s,directory:o});t&&await this.deleteFile({path:s,directory:o});let R;!(b.data instanceof Blob)&&!this.isBase64String(b.data)&&(R=Pa.UTF8);let k=await this.writeFile({path:i,directory:n,data:b.data,encoding:R});return t&&await m(i,v,f.mtime),k}case"directory":{if(h)throw Error("Cannot move a directory over an existing object");try{await this.mkdir({path:i,directory:n,recursive:!1}),t&&await m(i,v,f.mtime)}catch{}let b=(await this.readdir({path:s,directory:o})).files;for(let R of b)await this._copy({from:`${s}/${R.name}`,to:`${i}/${R.name}`,directory:o,toDirectory:n},t);t&&await this.rmdir({path:s,directory:o})}}return{uri:u}}isBase64String(e){try{return btoa(atob(e))==e}catch{return!1}}};Ca._debug=!0});var Kg={};$d(Kg,{ShareWeb:()=>xh});var xh,Wg=ks(()=>{Fr();xh=class extends Ct{async canShare(){return typeof navigator=="undefined"||!navigator.share?{value:!1}:{value:!0}}async share(e){if(typeof navigator=="undefined"||!navigator.share)throw this.unavailable("Share API not available in this browser");return await navigator.share({title:e.title,text:e.text,url:e.url}),{}}}});var zd=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let i=r.charCodeAt(n);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(i=65536+((i&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Wy=function(r){let e=[],t=0,n=0;for(;t<r.length;){let i=r[t++];if(i<128)e[n++]=String.fromCharCode(i);else if(i>191&&i<224){let s=r[t++];e[n++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=r[t++],o=r[t++],c=r[t++],u=((i&7)<<18|(s&63)<<12|(o&63)<<6|c&63)-65536;e[n++]=String.fromCharCode(55296+(u>>10)),e[n++]=String.fromCharCode(56320+(u&1023))}else{let s=r[t++],o=r[t++];e[n++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},Gd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let i=0;i<r.length;i+=3){let s=r[i],o=i+1<r.length,c=o?r[i+1]:0,u=i+2<r.length,h=u?r[i+2]:0,f=s>>2,m=(s&3)<<4|c>>4,v=(c&15)<<2|h>>6,b=h&63;u||(b=64,o||(v=64)),n.push(t[f],t[m],t[v],t[b])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(zd(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):Wy(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let i=0;i<r.length;){let s=t[r.charAt(i++)],c=i<r.length?t[r.charAt(i)]:0;++i;let h=i<r.length?t[r.charAt(i)]:64;++i;let m=i<r.length?t[r.charAt(i)]:64;if(++i,s==null||c==null||h==null||m==null)throw new lc;let v=s<<2|c>>4;if(n.push(v),h!==64){let b=c<<4&240|h>>2;if(n.push(b),m!==64){let R=h<<6&192|m;n.push(R)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},lc=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Hy=function(r){let e=zd(r);return Gd.encodeByteArray(e,!0)},oi=function(r){return Hy(r).replace(/\./g,"")},dc=function(r){try{return Gd.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Qy(){if(typeof self!="undefined")return self;if(typeof window!="undefined")return window;if(typeof global!="undefined")return global;throw new Error("Unable to locate global object.")}var Jy=()=>Qy().__FIREBASE_DEFAULTS__,Yy=()=>{if(typeof process=="undefined"||typeof process.env=="undefined")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},Xy=()=>{if(typeof document=="undefined")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&dc(r[1]);return e&&JSON.parse(e)},fc=()=>{try{return Jy()||Yy()||Xy()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}};var Kd=()=>{var r;return(r=fc())===null||r===void 0?void 0:r.config},Wd=r=>{var e;return(e=fc())===null||e===void 0?void 0:e[`_${r}`]};var Ds=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};function Hd(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},n=e||"demo-project",i=r.iat||0,s=r.sub||r.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o=Object.assign({iss:`https://securetoken.google.com/${n}`,aud:n,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},r);return[oi(JSON.stringify(t)),oi(JSON.stringify(o)),""].join(".")}function Ee(){return typeof navigator!="undefined"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Qd(){return typeof window!="undefined"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ee())}function Zy(){var r;let e=(r=fc())===null||r===void 0?void 0:r.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Jd(){return typeof navigator!="undefined"&&navigator.userAgent==="Cloudflare-Workers"}function Yd(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function Xd(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Zd(){let r=Ee();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function pc(){return!Zy()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Ns(){try{return typeof indexedDB=="object"}catch{return!1}}function ef(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(n);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var e_="FirebaseError",Ke=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=e_,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Tt.prototype.create)}},Tt=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?t_(s,n):"Error",c=`${this.serviceName}: ${o} (${i}).`;return new Ke(i,c,n)}};function t_(r,e){return r.replace(n_,(t,n)=>{let i=e[n];return i!=null?String(i):`<${n}?>`})}var n_=/\{\$([^}]+)}/g;function Ot(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let i of t){if(!n.includes(i))return!1;let s=r[i],o=e[i];if(jd(s)&&jd(o)){if(!Ot(s,o))return!1}else if(s!==o)return!1}for(let i of n)if(!t.includes(i))return!1;return!0}function jd(r){return r!==null&&typeof r=="object"}function xs(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function jn(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[i,s]=n.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function zn(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}function tf(r,e){let t=new hc(r,e);return t.subscribe.bind(t)}var hc=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let i;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");r_(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:n},i.next===void 0&&(i.next=uc),i.error===void 0&&(i.error=uc),i.complete===void 0&&(i.complete=uc);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console!="undefined"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function r_(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function uc(){}var hT=4*60*60*1e3;function $e(r){return r&&r._delegate?r._delegate:r}var Ye=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var un="[DEFAULT]";var mc=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new Ds;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&n.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(s_(e))try{this.getOrInitializeService({instanceIdentifier:un})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});n.resolve(s)}catch{}}}}clearInstance(e=un){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=un){return this.instances.has(e)}getOptions(e=un){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[s,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);n===c&&o.resolve(i)}return i}onInit(e,t){var n;let i=this.normalizeInstanceIdentifier(t),s=(n=this.onInitCallbacks.get(i))!==null&&n!==void 0?n:new Set;s.add(e),this.onInitCallbacks.set(i,s);let o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let i of n)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:i_(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=un){return this.component?this.component.multipleInstances?e:un:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function i_(r){return r===un?void 0:r}function s_(r){return r.instantiationMode==="EAGER"}var Os=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new mc(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var o_=[],X;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(X||(X={}));var a_={debug:X.DEBUG,verbose:X.VERBOSE,info:X.INFO,warn:X.WARN,error:X.ERROR,silent:X.SILENT},c_=X.INFO,u_={[X.DEBUG]:"log",[X.VERBOSE]:"log",[X.INFO]:"info",[X.WARN]:"warn",[X.ERROR]:"error"},l_=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),i=u_[e];if(i)console[i](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Vt=class{constructor(e){this.name=e,this._logLevel=c_,this._logHandler=l_,this._userLogHandler=null,o_.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in X))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?a_[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,X.DEBUG,...e),this._logHandler(this,X.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,X.VERBOSE,...e),this._logHandler(this,X.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,X.INFO,...e),this._logHandler(this,X.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,X.WARN,...e),this._logHandler(this,X.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,X.ERROR,...e),this._logHandler(this,X.ERROR,...e)}};var h_=(r,e)=>e.some(t=>r instanceof t),nf,rf;function d_(){return nf||(nf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function f_(){return rf||(rf=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var sf=new WeakMap,yc=new WeakMap,of=new WeakMap,gc=new WeakMap,vc=new WeakMap;function p_(r){let e=new Promise((t,n)=>{let i=()=>{r.removeEventListener("success",s),r.removeEventListener("error",o)},s=()=>{t(lt(r.result)),i()},o=()=>{n(r.error),i()};r.addEventListener("success",s),r.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&sf.set(t,r)}).catch(()=>{}),vc.set(e,r),e}function m_(r){if(yc.has(r))return;let e=new Promise((t,n)=>{let i=()=>{r.removeEventListener("complete",s),r.removeEventListener("error",o),r.removeEventListener("abort",o)},s=()=>{t(),i()},o=()=>{n(r.error||new DOMException("AbortError","AbortError")),i()};r.addEventListener("complete",s),r.addEventListener("error",o),r.addEventListener("abort",o)});yc.set(r,e)}var _c={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return yc.get(r);if(e==="objectStoreNames")return r.objectStoreNames||of.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return lt(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function af(r){_c=r(_c)}function g_(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(Vs(this),e,...t);return of.set(n,e.sort?e.sort():[e]),lt(n)}:f_().includes(r)?function(...e){return r.apply(Vs(this),e),lt(sf.get(this))}:function(...e){return lt(r.apply(Vs(this),e))}}function y_(r){return typeof r=="function"?g_(r):(r instanceof IDBTransaction&&m_(r),h_(r,d_())?new Proxy(r,_c):r)}function lt(r){if(r instanceof IDBRequest)return p_(r);if(gc.has(r))return gc.get(r);let e=y_(r);return e!==r&&(gc.set(r,e),vc.set(e,r)),e}var Vs=r=>vc.get(r);function uf(r,e,{blocked:t,upgrade:n,blocking:i,terminated:s}={}){let o=indexedDB.open(r,e),c=lt(o);return n&&o.addEventListener("upgradeneeded",u=>{n(lt(o.result),u.oldVersion,u.newVersion,lt(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var __=["get","getKey","getAll","getAllKeys","count"],v_=["put","add","delete","clear"],wc=new Map;function cf(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(wc.get(e))return wc.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,i=v_.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(i||__.includes(t)))return;let s=async function(o,...c){let u=this.transaction(o,i?"readwrite":"readonly"),h=u.store;return n&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return wc.set(e,s),s}af(r=>({...r,get:(e,t,n)=>cf(e,t)||r.get(e,t,n),has:(e,t)=>!!cf(e,t)||r.has(e,t)}));var Ec=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(w_(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};function w_(r){let e=r.getComponent();return(e==null?void 0:e.type)==="VERSION"}var Tc="@firebase/app",lf="0.10.13";var bt=new Vt("@firebase/app"),I_="@firebase/app-compat",E_="@firebase/analytics-compat",T_="@firebase/analytics",b_="@firebase/app-check-compat",A_="@firebase/app-check",S_="@firebase/auth",R_="@firebase/auth-compat",P_="@firebase/database",C_="@firebase/data-connect",k_="@firebase/database-compat",D_="@firebase/functions",N_="@firebase/functions-compat",x_="@firebase/installations",O_="@firebase/installations-compat",V_="@firebase/messaging",L_="@firebase/messaging-compat",M_="@firebase/performance",F_="@firebase/performance-compat",U_="@firebase/remote-config",B_="@firebase/remote-config-compat",q_="@firebase/storage",$_="@firebase/storage-compat",j_="@firebase/firestore",z_="@firebase/vertexai-preview",G_="@firebase/firestore-compat",K_="firebase",W_="10.14.1";var H_="[DEFAULT]",Q_={[Tc]:"fire-core",[I_]:"fire-core-compat",[T_]:"fire-analytics",[E_]:"fire-analytics-compat",[A_]:"fire-app-check",[b_]:"fire-app-check-compat",[S_]:"fire-auth",[R_]:"fire-auth-compat",[P_]:"fire-rtdb",[C_]:"fire-data-connect",[k_]:"fire-rtdb-compat",[D_]:"fire-fn",[N_]:"fire-fn-compat",[x_]:"fire-iid",[O_]:"fire-iid-compat",[V_]:"fire-fcm",[L_]:"fire-fcm-compat",[M_]:"fire-perf",[F_]:"fire-perf-compat",[U_]:"fire-rc",[B_]:"fire-rc-compat",[q_]:"fire-gcs",[$_]:"fire-gcs-compat",[j_]:"fire-fst",[G_]:"fire-fst-compat",[z_]:"fire-vertex","fire-js":"fire-js",[K_]:"fire-js-all"};var bc=new Map,J_=new Map,Ac=new Map;function hf(r,e){try{r.container.addComponent(e)}catch(t){bt.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Lt(r){let e=r.name;if(Ac.has(e))return bt.debug(`There were multiple attempts to register component ${e}.`),!1;Ac.set(e,r);for(let t of bc.values())hf(t,r);for(let t of J_.values())hf(t,r);return!0}function Ls(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function Mt(r){return r.settings!==void 0}var Y_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ln=new Tt("app","Firebase",Y_);var Sc=class{constructor(e,t,n){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Ye("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ln.create("app-deleted",{appName:this._name})}};var Gn=W_;function Cc(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n=Object.assign({name:H_,automaticDataCollectionEnabled:!1},e),i=n.name;if(typeof i!="string"||!i)throw ln.create("bad-app-name",{appName:String(i)});if(t||(t=Kd()),!t)throw ln.create("no-options");let s=bc.get(i);if(s){if(Ot(t,s.options)&&Ot(n,s.config))return s;throw ln.create("duplicate-app",{appName:i})}let o=new Os(i);for(let u of Ac.values())o.addComponent(u);let c=new Sc(t,n,o);return bc.set(i,c),c}function ot(r,e,t){var n;let i=(n=Q_[r])!==null&&n!==void 0?n:r;t&&(i+=`-${t}`);let s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){let c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),bt.warn(c.join(" "));return}Lt(new Ye(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var X_="firebase-heartbeat-database",Z_=1,ai="firebase-heartbeat-store",Ic=null;function mf(){return Ic||(Ic=uf(X_,Z_,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(ai)}catch(t){console.warn(t)}}}}).catch(r=>{throw ln.create("idb-open",{originalErrorMessage:r.message})})),Ic}async function ev(r){try{let t=(await mf()).transaction(ai),n=await t.objectStore(ai).get(gf(r));return await t.done,n}catch(e){if(e instanceof Ke)bt.warn(e.message);else{let t=ln.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});bt.warn(t.message)}}}async function df(r,e){try{let n=(await mf()).transaction(ai,"readwrite");await n.objectStore(ai).put(e,gf(r)),await n.done}catch(t){if(t instanceof Ke)bt.warn(t.message);else{let n=ln.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});bt.warn(n.message)}}}function gf(r){return`${r.name}!${r.options.appId}`}var tv=1024,nv=30*24*60*60*1e3,Rc=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Pc(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=ff();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s)?void 0:(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{let c=new Date(o.date).valueOf();return Date.now()-c<=nv}),this._storage.overwrite(this._heartbeatsCache))}catch(n){bt.warn(n)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=ff(),{heartbeatsToSend:n,unsentEntries:i}=rv(this._heartbeatsCache.heartbeats),s=oi(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return bt.warn(t),""}}};function ff(){return new Date().toISOString().substring(0,10)}function rv(r,e=tv){let t=[],n=r.slice();for(let i of r){let s=t.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),pf(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),pf(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}var Pc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ns()?ef().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await ev(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return df(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return df(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function pf(r){return oi(JSON.stringify({version:2,heartbeats:r})).length}function iv(r){Lt(new Ye("platform-logger",e=>new Ec(e),"PRIVATE")),Lt(new Ye("heartbeat",e=>new Rc(e),"PRIVATE")),ot(Tc,lf,r),ot(Tc,lf,"esm2017"),ot("fire-js","")}iv("");var yf=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},_f={};var Ft,kc;(function(){var r;function e(E,g){function w(){}w.prototype=g.prototype,E.D=g.prototype,E.prototype=new w,E.prototype.constructor=E,E.C=function(y,I,T){for(var _=Array(arguments.length-2),le=2;le<arguments.length;le++)_[le-2]=arguments[le];return g.prototype[I].apply(y,_)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(n,t),n.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(E,g,w){w||(w=0);var y=Array(16);if(typeof g=="string")for(var I=0;16>I;++I)y[I]=g.charCodeAt(w++)|g.charCodeAt(w++)<<8|g.charCodeAt(w++)<<16|g.charCodeAt(w++)<<24;else for(I=0;16>I;++I)y[I]=g[w++]|g[w++]<<8|g[w++]<<16|g[w++]<<24;g=E.g[0],w=E.g[1],I=E.g[2];var T=E.g[3],_=g+(T^w&(I^T))+y[0]+3614090360&4294967295;g=w+(_<<7&4294967295|_>>>25),_=T+(I^g&(w^I))+y[1]+3905402710&4294967295,T=g+(_<<12&4294967295|_>>>20),_=I+(w^T&(g^w))+y[2]+606105819&4294967295,I=T+(_<<17&4294967295|_>>>15),_=w+(g^I&(T^g))+y[3]+3250441966&4294967295,w=I+(_<<22&4294967295|_>>>10),_=g+(T^w&(I^T))+y[4]+4118548399&4294967295,g=w+(_<<7&4294967295|_>>>25),_=T+(I^g&(w^I))+y[5]+1200080426&4294967295,T=g+(_<<12&4294967295|_>>>20),_=I+(w^T&(g^w))+y[6]+2821735955&4294967295,I=T+(_<<17&4294967295|_>>>15),_=w+(g^I&(T^g))+y[7]+4249261313&4294967295,w=I+(_<<22&4294967295|_>>>10),_=g+(T^w&(I^T))+y[8]+1770035416&4294967295,g=w+(_<<7&4294967295|_>>>25),_=T+(I^g&(w^I))+y[9]+2336552879&4294967295,T=g+(_<<12&4294967295|_>>>20),_=I+(w^T&(g^w))+y[10]+4294925233&4294967295,I=T+(_<<17&4294967295|_>>>15),_=w+(g^I&(T^g))+y[11]+2304563134&4294967295,w=I+(_<<22&4294967295|_>>>10),_=g+(T^w&(I^T))+y[12]+1804603682&4294967295,g=w+(_<<7&4294967295|_>>>25),_=T+(I^g&(w^I))+y[13]+4254626195&4294967295,T=g+(_<<12&4294967295|_>>>20),_=I+(w^T&(g^w))+y[14]+2792965006&4294967295,I=T+(_<<17&4294967295|_>>>15),_=w+(g^I&(T^g))+y[15]+1236535329&4294967295,w=I+(_<<22&4294967295|_>>>10),_=g+(I^T&(w^I))+y[1]+4129170786&4294967295,g=w+(_<<5&4294967295|_>>>27),_=T+(w^I&(g^w))+y[6]+3225465664&4294967295,T=g+(_<<9&4294967295|_>>>23),_=I+(g^w&(T^g))+y[11]+643717713&4294967295,I=T+(_<<14&4294967295|_>>>18),_=w+(T^g&(I^T))+y[0]+3921069994&4294967295,w=I+(_<<20&4294967295|_>>>12),_=g+(I^T&(w^I))+y[5]+3593408605&4294967295,g=w+(_<<5&4294967295|_>>>27),_=T+(w^I&(g^w))+y[10]+38016083&4294967295,T=g+(_<<9&4294967295|_>>>23),_=I+(g^w&(T^g))+y[15]+3634488961&4294967295,I=T+(_<<14&4294967295|_>>>18),_=w+(T^g&(I^T))+y[4]+3889429448&4294967295,w=I+(_<<20&4294967295|_>>>12),_=g+(I^T&(w^I))+y[9]+568446438&4294967295,g=w+(_<<5&4294967295|_>>>27),_=T+(w^I&(g^w))+y[14]+3275163606&4294967295,T=g+(_<<9&4294967295|_>>>23),_=I+(g^w&(T^g))+y[3]+4107603335&4294967295,I=T+(_<<14&4294967295|_>>>18),_=w+(T^g&(I^T))+y[8]+1163531501&4294967295,w=I+(_<<20&4294967295|_>>>12),_=g+(I^T&(w^I))+y[13]+2850285829&4294967295,g=w+(_<<5&4294967295|_>>>27),_=T+(w^I&(g^w))+y[2]+4243563512&4294967295,T=g+(_<<9&4294967295|_>>>23),_=I+(g^w&(T^g))+y[7]+1735328473&4294967295,I=T+(_<<14&4294967295|_>>>18),_=w+(T^g&(I^T))+y[12]+2368359562&4294967295,w=I+(_<<20&4294967295|_>>>12),_=g+(w^I^T)+y[5]+4294588738&4294967295,g=w+(_<<4&4294967295|_>>>28),_=T+(g^w^I)+y[8]+2272392833&4294967295,T=g+(_<<11&4294967295|_>>>21),_=I+(T^g^w)+y[11]+1839030562&4294967295,I=T+(_<<16&4294967295|_>>>16),_=w+(I^T^g)+y[14]+4259657740&4294967295,w=I+(_<<23&4294967295|_>>>9),_=g+(w^I^T)+y[1]+2763975236&4294967295,g=w+(_<<4&4294967295|_>>>28),_=T+(g^w^I)+y[4]+1272893353&4294967295,T=g+(_<<11&4294967295|_>>>21),_=I+(T^g^w)+y[7]+4139469664&4294967295,I=T+(_<<16&4294967295|_>>>16),_=w+(I^T^g)+y[10]+3200236656&4294967295,w=I+(_<<23&4294967295|_>>>9),_=g+(w^I^T)+y[13]+681279174&4294967295,g=w+(_<<4&4294967295|_>>>28),_=T+(g^w^I)+y[0]+3936430074&4294967295,T=g+(_<<11&4294967295|_>>>21),_=I+(T^g^w)+y[3]+3572445317&4294967295,I=T+(_<<16&4294967295|_>>>16),_=w+(I^T^g)+y[6]+76029189&4294967295,w=I+(_<<23&4294967295|_>>>9),_=g+(w^I^T)+y[9]+3654602809&4294967295,g=w+(_<<4&4294967295|_>>>28),_=T+(g^w^I)+y[12]+3873151461&4294967295,T=g+(_<<11&4294967295|_>>>21),_=I+(T^g^w)+y[15]+530742520&4294967295,I=T+(_<<16&4294967295|_>>>16),_=w+(I^T^g)+y[2]+3299628645&4294967295,w=I+(_<<23&4294967295|_>>>9),_=g+(I^(w|~T))+y[0]+4096336452&4294967295,g=w+(_<<6&4294967295|_>>>26),_=T+(w^(g|~I))+y[7]+1126891415&4294967295,T=g+(_<<10&4294967295|_>>>22),_=I+(g^(T|~w))+y[14]+2878612391&4294967295,I=T+(_<<15&4294967295|_>>>17),_=w+(T^(I|~g))+y[5]+4237533241&4294967295,w=I+(_<<21&4294967295|_>>>11),_=g+(I^(w|~T))+y[12]+1700485571&4294967295,g=w+(_<<6&4294967295|_>>>26),_=T+(w^(g|~I))+y[3]+2399980690&4294967295,T=g+(_<<10&4294967295|_>>>22),_=I+(g^(T|~w))+y[10]+4293915773&4294967295,I=T+(_<<15&4294967295|_>>>17),_=w+(T^(I|~g))+y[1]+2240044497&4294967295,w=I+(_<<21&4294967295|_>>>11),_=g+(I^(w|~T))+y[8]+1873313359&4294967295,g=w+(_<<6&4294967295|_>>>26),_=T+(w^(g|~I))+y[15]+4264355552&4294967295,T=g+(_<<10&4294967295|_>>>22),_=I+(g^(T|~w))+y[6]+2734768916&4294967295,I=T+(_<<15&4294967295|_>>>17),_=w+(T^(I|~g))+y[13]+1309151649&4294967295,w=I+(_<<21&4294967295|_>>>11),_=g+(I^(w|~T))+y[4]+4149444226&4294967295,g=w+(_<<6&4294967295|_>>>26),_=T+(w^(g|~I))+y[11]+3174756917&4294967295,T=g+(_<<10&4294967295|_>>>22),_=I+(g^(T|~w))+y[2]+718787259&4294967295,I=T+(_<<15&4294967295|_>>>17),_=w+(T^(I|~g))+y[9]+3951481745&4294967295,E.g[0]=E.g[0]+g&4294967295,E.g[1]=E.g[1]+(I+(_<<21&4294967295|_>>>11))&4294967295,E.g[2]=E.g[2]+I&4294967295,E.g[3]=E.g[3]+T&4294967295}n.prototype.u=function(E,g){g===void 0&&(g=E.length);for(var w=g-this.blockSize,y=this.B,I=this.h,T=0;T<g;){if(I==0)for(;T<=w;)i(this,E,T),T+=this.blockSize;if(typeof E=="string"){for(;T<g;)if(y[I++]=E.charCodeAt(T++),I==this.blockSize){i(this,y),I=0;break}}else for(;T<g;)if(y[I++]=E[T++],I==this.blockSize){i(this,y),I=0;break}}this.h=I,this.o+=g},n.prototype.v=function(){var E=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);E[0]=128;for(var g=1;g<E.length-8;++g)E[g]=0;var w=8*this.o;for(g=E.length-8;g<E.length;++g)E[g]=w&255,w/=256;for(this.u(E),E=Array(16),g=w=0;4>g;++g)for(var y=0;32>y;y+=8)E[w++]=this.g[g]>>>y&255;return E};function s(E,g){var w=c;return Object.prototype.hasOwnProperty.call(w,E)?w[E]:w[E]=g(E)}function o(E,g){this.h=g;for(var w=[],y=!0,I=E.length-1;0<=I;I--){var T=E[I]|0;y&&T==g||(w[I]=T,y=!1)}this.g=w}var c={};function u(E){return-128<=E&&128>E?s(E,function(g){return new o([g|0],0>g?-1:0)}):new o([E|0],0>E?-1:0)}function h(E){if(isNaN(E)||!isFinite(E))return m;if(0>E)return P(h(-E));for(var g=[],w=1,y=0;E>=w;y++)g[y]=E/w|0,w*=4294967296;return new o(g,0)}function f(E,g){if(E.length==0)throw Error("number format error: empty string");if(g=g||10,2>g||36<g)throw Error("radix out of range: "+g);if(E.charAt(0)=="-")return P(f(E.substring(1),g));if(0<=E.indexOf("-"))throw Error('number format error: interior "-" character');for(var w=h(Math.pow(g,8)),y=m,I=0;I<E.length;I+=8){var T=Math.min(8,E.length-I),_=parseInt(E.substring(I,I+T),g);8>T?(T=h(Math.pow(g,T)),y=y.j(T).add(h(_))):(y=y.j(w),y=y.add(h(_)))}return y}var m=u(0),v=u(1),b=u(16777216);r=o.prototype,r.m=function(){if(k(this))return-P(this).m();for(var E=0,g=1,w=0;w<this.g.length;w++){var y=this.i(w);E+=(0<=y?y:4294967296+y)*g,g*=4294967296}return E},r.toString=function(E){if(E=E||10,2>E||36<E)throw Error("radix out of range: "+E);if(R(this))return"0";if(k(this))return"-"+P(this).toString(E);for(var g=h(Math.pow(E,6)),w=this,y="";;){var I=O(w,g).g;w=L(w,I.j(g));var T=((0<w.g.length?w.g[0]:w.h)>>>0).toString(E);if(w=I,R(w))return T+y;for(;6>T.length;)T="0"+T;y=T+y}},r.i=function(E){return 0>E?0:E<this.g.length?this.g[E]:this.h};function R(E){if(E.h!=0)return!1;for(var g=0;g<E.g.length;g++)if(E.g[g]!=0)return!1;return!0}function k(E){return E.h==-1}r.l=function(E){return E=L(this,E),k(E)?-1:R(E)?0:1};function P(E){for(var g=E.g.length,w=[],y=0;y<g;y++)w[y]=~E.g[y];return new o(w,~E.h).add(v)}r.abs=function(){return k(this)?P(this):this},r.add=function(E){for(var g=Math.max(this.g.length,E.g.length),w=[],y=0,I=0;I<=g;I++){var T=y+(this.i(I)&65535)+(E.i(I)&65535),_=(T>>>16)+(this.i(I)>>>16)+(E.i(I)>>>16);y=_>>>16,T&=65535,_&=65535,w[I]=_<<16|T}return new o(w,w[w.length-1]&-2147483648?-1:0)};function L(E,g){return E.add(P(g))}r.j=function(E){if(R(this)||R(E))return m;if(k(this))return k(E)?P(this).j(P(E)):P(P(this).j(E));if(k(E))return P(this.j(P(E)));if(0>this.l(b)&&0>E.l(b))return h(this.m()*E.m());for(var g=this.g.length+E.g.length,w=[],y=0;y<2*g;y++)w[y]=0;for(y=0;y<this.g.length;y++)for(var I=0;I<E.g.length;I++){var T=this.i(y)>>>16,_=this.i(y)&65535,le=E.i(I)>>>16,Ae=E.i(I)&65535;w[2*y+2*I]+=_*Ae,j(w,2*y+2*I),w[2*y+2*I+1]+=T*Ae,j(w,2*y+2*I+1),w[2*y+2*I+1]+=_*le,j(w,2*y+2*I+1),w[2*y+2*I+2]+=T*le,j(w,2*y+2*I+2)}for(y=0;y<g;y++)w[y]=w[2*y+1]<<16|w[2*y];for(y=g;y<2*g;y++)w[y]=0;return new o(w,0)};function j(E,g){for(;(E[g]&65535)!=E[g];)E[g+1]+=E[g]>>>16,E[g]&=65535,g++}function U(E,g){this.g=E,this.h=g}function O(E,g){if(R(g))throw Error("division by zero");if(R(E))return new U(m,m);if(k(E))return g=O(P(E),g),new U(P(g.g),P(g.h));if(k(g))return g=O(E,P(g)),new U(P(g.g),g.h);if(30<E.g.length){if(k(E)||k(g))throw Error("slowDivide_ only works with positive integers.");for(var w=v,y=g;0>=y.l(E);)w=q(w),y=q(y);var I=G(w,1),T=G(y,1);for(y=G(y,2),w=G(w,2);!R(y);){var _=T.add(y);0>=_.l(E)&&(I=I.add(w),T=_),y=G(y,1),w=G(w,1)}return g=L(E,I.j(g)),new U(I,g)}for(I=m;0<=E.l(g);){for(w=Math.max(1,Math.floor(E.m()/g.m())),y=Math.ceil(Math.log(w)/Math.LN2),y=48>=y?1:Math.pow(2,y-48),T=h(w),_=T.j(g);k(_)||0<_.l(E);)w-=y,T=h(w),_=T.j(g);R(T)&&(T=v),I=I.add(T),E=L(E,_)}return new U(I,E)}r.A=function(E){return O(this,E).h},r.and=function(E){for(var g=Math.max(this.g.length,E.g.length),w=[],y=0;y<g;y++)w[y]=this.i(y)&E.i(y);return new o(w,this.h&E.h)},r.or=function(E){for(var g=Math.max(this.g.length,E.g.length),w=[],y=0;y<g;y++)w[y]=this.i(y)|E.i(y);return new o(w,this.h|E.h)},r.xor=function(E){for(var g=Math.max(this.g.length,E.g.length),w=[],y=0;y<g;y++)w[y]=this.i(y)^E.i(y);return new o(w,this.h^E.h)};function q(E){for(var g=E.g.length+1,w=[],y=0;y<g;y++)w[y]=E.i(y)<<1|E.i(y-1)>>>31;return new o(w,E.h)}function G(E,g){var w=g>>5;g%=32;for(var y=E.g.length-w,I=[],T=0;T<y;T++)I[T]=0<g?E.i(T+w)>>>g|E.i(T+w+1)<<32-g:E.i(T+w);return new o(I,E.h)}n.prototype.digest=n.prototype.v,n.prototype.reset=n.prototype.s,n.prototype.update=n.prototype.u,kc=_f.Md5=n,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=h,o.fromString=f,Ft=_f.Integer=o}).apply(typeof yf!="undefined"?yf:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var Ms=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},At={};var Dc,sv,Kn,Nc,ci,Fs,xc,Oc,Vc;(function(){var r,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,l,d){return a==Array.prototype||a==Object.prototype||(a[l]=d.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ms=="object"&&Ms];for(var l=0;l<a.length;++l){var d=a[l];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var n=t(this);function i(a,l){if(l)e:{var d=n;a=a.split(".");for(var p=0;p<a.length-1;p++){var A=a[p];if(!(A in d))break e;d=d[A]}a=a[a.length-1],p=d[a],l=l(p),l!=p&&l!=null&&e(d,a,{configurable:!0,writable:!0,value:l})}}function s(a,l){a instanceof String&&(a+="");var d=0,p=!1,A={next:function(){if(!p&&d<a.length){var C=d++;return{value:l(C,a[C]),done:!1}}return p=!0,{done:!0,value:void 0}}};return A[Symbol.iterator]=function(){return A},A}i("Array.prototype.values",function(a){return a||function(){return s(this,function(l,d){return d})}});var o=o||{},c=this||self;function u(a){var l=typeof a;return l=l!="object"?l:a?Array.isArray(a)?"array":l:"null",l=="array"||l=="object"&&typeof a.length=="number"}function h(a){var l=typeof a;return l=="object"&&a!=null||l=="function"}function f(a,l,d){return a.call.apply(a.bind,arguments)}function m(a,l,d){if(!a)throw Error();if(2<arguments.length){var p=Array.prototype.slice.call(arguments,2);return function(){var A=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(A,p),a.apply(l,A)}}return function(){return a.apply(l,arguments)}}function v(a,l,d){return v=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:m,v.apply(null,arguments)}function b(a,l){var d=Array.prototype.slice.call(arguments,1);return function(){var p=d.slice();return p.push.apply(p,arguments),a.apply(this,p)}}function R(a,l){function d(){}d.prototype=l.prototype,a.aa=l.prototype,a.prototype=new d,a.prototype.constructor=a,a.Qb=function(p,A,C){for(var V=Array(arguments.length-2),se=2;se<arguments.length;se++)V[se-2]=arguments[se];return l.prototype[A].apply(p,V)}}function k(a){let l=a.length;if(0<l){let d=Array(l);for(let p=0;p<l;p++)d[p]=a[p];return d}return[]}function P(a,l){for(let d=1;d<arguments.length;d++){let p=arguments[d];if(u(p)){let A=a.length||0,C=p.length||0;a.length=A+C;for(let V=0;V<C;V++)a[A+V]=p[V]}else a.push(p)}}class L{constructor(l,d){this.i=l,this.j=d,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function j(a){return/^[\s\xa0]*$/.test(a)}function U(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function O(a){return O[" "](a),a}O[" "]=function(){};var q=U().indexOf("Gecko")!=-1&&!(U().toLowerCase().indexOf("webkit")!=-1&&U().indexOf("Edge")==-1)&&!(U().indexOf("Trident")!=-1||U().indexOf("MSIE")!=-1)&&U().indexOf("Edge")==-1;function G(a,l,d){for(let p in a)l.call(d,a[p],p,a)}function E(a,l){for(let d in a)l.call(void 0,a[d],d,a)}function g(a){let l={};for(let d in a)l[d]=a[d];return l}let w="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function y(a,l){let d,p;for(let A=1;A<arguments.length;A++){p=arguments[A];for(d in p)a[d]=p[d];for(let C=0;C<w.length;C++)d=w[C],Object.prototype.hasOwnProperty.call(p,d)&&(a[d]=p[d])}}function I(a){var l=1;a=a.split(":");let d=[];for(;0<l&&a.length;)d.push(a.shift()),l--;return a.length&&d.push(a.join(":")),d}function T(a){c.setTimeout(()=>{throw a},0)}function _(){var a=te;let l=null;return a.g&&(l=a.g,a.g=a.g.next,a.g||(a.h=null),l.next=null),l}class le{constructor(){this.h=this.g=null}add(l,d){let p=Ae.get();p.set(l,d),this.h?this.h.next=p:this.g=p,this.h=p}}var Ae=new L(()=>new jr,a=>a.reset());class jr{constructor(){this.next=this.g=this.h=null}set(l,d){this.h=l,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let D,M=!1,te=new le,Ie=()=>{let a=c.Promise.resolve(void 0);D=()=>{a.then(wt)}};var wt=()=>{for(var a;a=_();){try{a.h.call(a.g)}catch(d){T(d)}var l=Ae;l.j(a),100>l.h&&(l.h++,a.next=l.g,l.g=a)}M=!1};function ke(){this.s=this.s,this.C=this.C}ke.prototype.s=!1,ke.prototype.ma=function(){this.s||(this.s=!0,this.N())},ke.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Se(a,l){this.type=a,this.g=this.target=l,this.defaultPrevented=!1}Se.prototype.h=function(){this.defaultPrevented=!0};var py=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,l=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let d=()=>{};c.addEventListener("test",d,l),c.removeEventListener("test",d,l)}catch{}return a}();function zr(a,l){if(Se.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var d=this.type=a.type,p=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=l,l=a.relatedTarget){if(q){e:{try{O(l.nodeName);var A=!0;break e}catch{}A=!1}A||(l=null)}}else d=="mouseover"?l=a.fromElement:d=="mouseout"&&(l=a.toElement);this.relatedTarget=l,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:my[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&zr.aa.h.call(this)}}R(zr,Se);var my={2:"touch",3:"pen",4:"mouse"};zr.prototype.h=function(){zr.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var Gr="closure_listenable_"+(1e6*Math.random()|0),gy=0;function yy(a,l,d,p,A){this.listener=a,this.proxy=null,this.src=l,this.type=d,this.capture=!!p,this.ha=A,this.key=++gy,this.da=this.fa=!1}function fs(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function ps(a){this.src=a,this.g={},this.h=0}ps.prototype.add=function(a,l,d,p,A){var C=a.toString();a=this.g[C],a||(a=this.g[C]=[],this.h++);var V=Ba(a,l,p,A);return-1<V?(l=a[V],d||(l.fa=!1)):(l=new yy(l,this.src,C,!!p,A),l.fa=d,a.push(l)),l};function Ua(a,l){var d=l.type;if(d in a.g){var p=a.g[d],A=Array.prototype.indexOf.call(p,l,void 0),C;(C=0<=A)&&Array.prototype.splice.call(p,A,1),C&&(fs(l),a.g[d].length==0&&(delete a.g[d],a.h--))}}function Ba(a,l,d,p){for(var A=0;A<a.length;++A){var C=a[A];if(!C.da&&C.listener==l&&C.capture==!!d&&C.ha==p)return A}return-1}var qa="closure_lm_"+(1e6*Math.random()|0),$a={};function $h(a,l,d,p,A){if(p&&p.once)return zh(a,l,d,p,A);if(Array.isArray(l)){for(var C=0;C<l.length;C++)$h(a,l[C],d,p,A);return null}return d=Ka(d),a&&a[Gr]?a.K(l,d,h(p)?!!p.capture:!!p,A):jh(a,l,d,!1,p,A)}function jh(a,l,d,p,A,C){if(!l)throw Error("Invalid event type");var V=h(A)?!!A.capture:!!A,se=za(a);if(se||(a[qa]=se=new ps(a)),d=se.add(l,d,p,V,C),d.proxy)return d;if(p=_y(),d.proxy=p,p.src=a,p.listener=d,a.addEventListener)py||(A=V),A===void 0&&(A=!1),a.addEventListener(l.toString(),p,A);else if(a.attachEvent)a.attachEvent(Kh(l.toString()),p);else if(a.addListener&&a.removeListener)a.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return d}function _y(){function a(d){return l.call(a.src,a.listener,d)}let l=vy;return a}function zh(a,l,d,p,A){if(Array.isArray(l)){for(var C=0;C<l.length;C++)zh(a,l[C],d,p,A);return null}return d=Ka(d),a&&a[Gr]?a.L(l,d,h(p)?!!p.capture:!!p,A):jh(a,l,d,!0,p,A)}function Gh(a,l,d,p,A){if(Array.isArray(l))for(var C=0;C<l.length;C++)Gh(a,l[C],d,p,A);else p=h(p)?!!p.capture:!!p,d=Ka(d),a&&a[Gr]?(a=a.i,l=String(l).toString(),l in a.g&&(C=a.g[l],d=Ba(C,d,p,A),-1<d&&(fs(C[d]),Array.prototype.splice.call(C,d,1),C.length==0&&(delete a.g[l],a.h--)))):a&&(a=za(a))&&(l=a.g[l.toString()],a=-1,l&&(a=Ba(l,d,p,A)),(d=-1<a?l[a]:null)&&ja(d))}function ja(a){if(typeof a!="number"&&a&&!a.da){var l=a.src;if(l&&l[Gr])Ua(l.i,a);else{var d=a.type,p=a.proxy;l.removeEventListener?l.removeEventListener(d,p,a.capture):l.detachEvent?l.detachEvent(Kh(d),p):l.addListener&&l.removeListener&&l.removeListener(p),(d=za(l))?(Ua(d,a),d.h==0&&(d.src=null,l[qa]=null)):fs(a)}}}function Kh(a){return a in $a?$a[a]:$a[a]="on"+a}function vy(a,l){if(a.da)a=!0;else{l=new zr(l,this);var d=a.listener,p=a.ha||a.src;a.fa&&ja(a),a=d.call(p,l)}return a}function za(a){return a=a[qa],a instanceof ps?a:null}var Ga="__closure_events_fn_"+(1e9*Math.random()>>>0);function Ka(a){return typeof a=="function"?a:(a[Ga]||(a[Ga]=function(l){return a.handleEvent(l)}),a[Ga])}function De(){ke.call(this),this.i=new ps(this),this.M=this,this.F=null}R(De,ke),De.prototype[Gr]=!0,De.prototype.removeEventListener=function(a,l,d,p){Gh(this,a,l,d,p)};function Me(a,l){var d,p=a.F;if(p)for(d=[];p;p=p.F)d.push(p);if(a=a.M,p=l.type||l,typeof l=="string")l=new Se(l,a);else if(l instanceof Se)l.target=l.target||a;else{var A=l;l=new Se(p,a),y(l,A)}if(A=!0,d)for(var C=d.length-1;0<=C;C--){var V=l.g=d[C];A=ms(V,p,!0,l)&&A}if(V=l.g=a,A=ms(V,p,!0,l)&&A,A=ms(V,p,!1,l)&&A,d)for(C=0;C<d.length;C++)V=l.g=d[C],A=ms(V,p,!1,l)&&A}De.prototype.N=function(){if(De.aa.N.call(this),this.i){var a=this.i,l;for(l in a.g){for(var d=a.g[l],p=0;p<d.length;p++)fs(d[p]);delete a.g[l],a.h--}}this.F=null},De.prototype.K=function(a,l,d,p){return this.i.add(String(a),l,!1,d,p)},De.prototype.L=function(a,l,d,p){return this.i.add(String(a),l,!0,d,p)};function ms(a,l,d,p){if(l=a.i.g[String(l)],!l)return!0;l=l.concat();for(var A=!0,C=0;C<l.length;++C){var V=l[C];if(V&&!V.da&&V.capture==d){var se=V.listener,Pe=V.ha||V.src;V.fa&&Ua(a.i,V),A=se.call(Pe,p)!==!1&&A}}return A&&!p.defaultPrevented}function Wh(a,l,d){if(typeof a=="function")d&&(a=v(a,d));else if(a&&typeof a.handleEvent=="function")a=v(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(a,l||0)}function Hh(a){a.g=Wh(()=>{a.g=null,a.i&&(a.i=!1,Hh(a))},a.l);let l=a.h;a.h=null,a.m.apply(null,l)}class wy extends ke{constructor(l,d){super(),this.m=l,this.l=d,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:Hh(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Kr(a){ke.call(this),this.h=a,this.g={}}R(Kr,ke);var Qh=[];function Jh(a){G(a.g,function(l,d){this.g.hasOwnProperty(d)&&ja(l)},a),a.g={}}Kr.prototype.N=function(){Kr.aa.N.call(this),Jh(this)},Kr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Wa=c.JSON.stringify,Iy=c.JSON.parse,Ey=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function Ha(){}Ha.prototype.h=null;function Yh(a){return a.h||(a.h=a.i())}function Xh(){}var Wr={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Qa(){Se.call(this,"d")}R(Qa,Se);function Ja(){Se.call(this,"c")}R(Ja,Se);var sn={},Zh=null;function gs(){return Zh=Zh||new De}sn.La="serverreachability";function ed(a){Se.call(this,sn.La,a)}R(ed,Se);function Hr(a){let l=gs();Me(l,new ed(l))}sn.STAT_EVENT="statevent";function td(a,l){Se.call(this,sn.STAT_EVENT,a),this.stat=l}R(td,Se);function Fe(a){let l=gs();Me(l,new td(l,a))}sn.Ma="timingevent";function nd(a,l){Se.call(this,sn.Ma,a),this.size=l}R(nd,Se);function Qr(a,l){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},l)}function Jr(){this.g=!0}Jr.prototype.xa=function(){this.g=!1};function Ty(a,l,d,p,A,C){a.info(function(){if(a.g)if(C)for(var V="",se=C.split("&"),Pe=0;Pe<se.length;Pe++){var ne=se[Pe].split("=");if(1<ne.length){var Ne=ne[0];ne=ne[1];var xe=Ne.split("_");V=2<=xe.length&&xe[1]=="type"?V+(Ne+"="+ne+"&"):V+(Ne+"=redacted&")}}else V=null;else V=C;return"XMLHTTP REQ ("+p+") [attempt "+A+"]: "+l+`
`+d+`
`+V})}function by(a,l,d,p,A,C,V){a.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+A+"]: "+l+`
`+d+`
`+C+" "+V})}function Un(a,l,d,p){a.info(function(){return"XMLHTTP TEXT ("+l+"): "+Sy(a,d)+(p?" "+p:"")})}function Ay(a,l){a.info(function(){return"TIMEOUT: "+l})}Jr.prototype.info=function(){};function Sy(a,l){if(!a.g)return l;if(!l)return null;try{var d=JSON.parse(l);if(d){for(a=0;a<d.length;a++)if(Array.isArray(d[a])){var p=d[a];if(!(2>p.length)){var A=p[1];if(Array.isArray(A)&&!(1>A.length)){var C=A[0];if(C!="noop"&&C!="stop"&&C!="close")for(var V=1;V<A.length;V++)A[V]=""}}}}return Wa(d)}catch{return l}}var ys={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},rd={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Ya;function _s(){}R(_s,Ha),_s.prototype.g=function(){return new XMLHttpRequest},_s.prototype.i=function(){return{}},Ya=new _s;function Dt(a,l,d,p){this.j=a,this.i=l,this.l=d,this.R=p||1,this.U=new Kr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new id}function id(){this.i=null,this.g="",this.h=!1}var sd={},Xa={};function Za(a,l,d){a.L=1,a.v=Es(It(l)),a.m=d,a.P=!0,od(a,null)}function od(a,l){a.F=Date.now(),vs(a),a.A=It(a.v);var d=a.A,p=a.R;Array.isArray(p)||(p=[String(p)]),wd(d.i,"t",p),a.C=0,d=a.j.J,a.h=new id,a.g=Fd(a.j,d?l:null,!a.m),0<a.O&&(a.M=new wy(v(a.Y,a,a.g),a.O)),l=a.U,d=a.g,p=a.ca;var A="readystatechange";Array.isArray(A)||(A&&(Qh[0]=A.toString()),A=Qh);for(var C=0;C<A.length;C++){var V=$h(d,A[C],p||l.handleEvent,!1,l.h||l);if(!V)break;l.g[V.key]=V}l=a.H?g(a.H):{},a.m?(a.u||(a.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,l)):(a.u="GET",a.g.ea(a.A,a.u,null,l)),Hr(),Ty(a.i,a.u,a.A,a.l,a.R,a.m)}Dt.prototype.ca=function(a){a=a.target;let l=this.M;l&&Et(a)==3?l.j():this.Y(a)},Dt.prototype.Y=function(a){try{if(a==this.g)e:{let xe=Et(this.g);var l=this.g.Ba();let $n=this.g.Z();if(!(3>xe)&&(xe!=3||this.g&&(this.h.h||this.g.oa()||Rd(this.g)))){this.J||xe!=4||l==7||(l==8||0>=$n?Hr(3):Hr(2)),ec(this);var d=this.g.Z();this.X=d;t:if(ad(this)){var p=Rd(this.g);a="";var A=p.length,C=Et(this.g)==4;if(!this.h.i){if(typeof TextDecoder=="undefined"){on(this),Yr(this);var V="";break t}this.h.i=new c.TextDecoder}for(l=0;l<A;l++)this.h.h=!0,a+=this.h.i.decode(p[l],{stream:!(C&&l==A-1)});p.length=0,this.h.g+=a,this.C=0,V=this.h.g}else V=this.g.oa();if(this.o=d==200,by(this.i,this.u,this.A,this.l,this.R,xe,d),this.o){if(this.T&&!this.K){t:{if(this.g){var se,Pe=this.g;if((se=Pe.g?Pe.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!j(se)){var ne=se;break t}}ne=null}if(d=ne)Un(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,tc(this,d);else{this.o=!1,this.s=3,Fe(12),on(this),Yr(this);break e}}if(this.P){d=!0;let st;for(;!this.J&&this.C<V.length;)if(st=Ry(this,V),st==Xa){xe==4&&(this.s=4,Fe(14),d=!1),Un(this.i,this.l,null,"[Incomplete Response]");break}else if(st==sd){this.s=4,Fe(15),Un(this.i,this.l,V,"[Invalid Chunk]"),d=!1;break}else Un(this.i,this.l,st,null),tc(this,st);if(ad(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),xe!=4||V.length!=0||this.h.h||(this.s=1,Fe(16),d=!1),this.o=this.o&&d,!d)Un(this.i,this.l,V,"[Invalid Chunked Response]"),on(this),Yr(this);else if(0<V.length&&!this.W){this.W=!0;var Ne=this.j;Ne.g==this&&Ne.ba&&!Ne.M&&(Ne.j.info("Great, no buffering proxy detected. Bytes received: "+V.length),ac(Ne),Ne.M=!0,Fe(11))}}else Un(this.i,this.l,V,null),tc(this,V);xe==4&&on(this),this.o&&!this.J&&(xe==4?Od(this.j,this):(this.o=!1,vs(this)))}else zy(this.g),d==400&&0<V.indexOf("Unknown SID")?(this.s=3,Fe(12)):(this.s=0,Fe(13)),on(this),Yr(this)}}}catch{}finally{}};function ad(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Ry(a,l){var d=a.C,p=l.indexOf(`
`,d);return p==-1?Xa:(d=Number(l.substring(d,p)),isNaN(d)?sd:(p+=1,p+d>l.length?Xa:(l=l.slice(p,p+d),a.C=p+d,l)))}Dt.prototype.cancel=function(){this.J=!0,on(this)};function vs(a){a.S=Date.now()+a.I,cd(a,a.I)}function cd(a,l){if(a.B!=null)throw Error("WatchDog timer not null");a.B=Qr(v(a.ba,a),l)}function ec(a){a.B&&(c.clearTimeout(a.B),a.B=null)}Dt.prototype.ba=function(){this.B=null;let a=Date.now();0<=a-this.S?(Ay(this.i,this.A),this.L!=2&&(Hr(),Fe(17)),on(this),this.s=2,Yr(this)):cd(this,this.S-a)};function Yr(a){a.j.G==0||a.J||Od(a.j,a)}function on(a){ec(a);var l=a.M;l&&typeof l.ma=="function"&&l.ma(),a.M=null,Jh(a.U),a.g&&(l=a.g,a.g=null,l.abort(),l.ma())}function tc(a,l){try{var d=a.j;if(d.G!=0&&(d.g==a||nc(d.h,a))){if(!a.K&&nc(d.h,a)&&d.G==3){try{var p=d.Da.g.parse(l)}catch{p=null}if(Array.isArray(p)&&p.length==3){var A=p;if(A[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<a.F)Rs(d),As(d);else break e;oc(d),Fe(18)}}else d.za=A[1],0<d.za-d.T&&37500>A[2]&&d.F&&d.v==0&&!d.C&&(d.C=Qr(v(d.Za,d),6e3));if(1>=hd(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else cn(d,11)}else if((a.K||d.g==a)&&Rs(d),!j(l))for(A=d.Da.g.parse(l),l=0;l<A.length;l++){let ne=A[l];if(d.T=ne[0],ne=ne[1],d.G==2)if(ne[0]=="c"){d.K=ne[1],d.ia=ne[2];let Ne=ne[3];Ne!=null&&(d.la=Ne,d.j.info("VER="+d.la));let xe=ne[4];xe!=null&&(d.Aa=xe,d.j.info("SVER="+d.Aa));let $n=ne[5];$n!=null&&typeof $n=="number"&&0<$n&&(p=1.5*$n,d.L=p,d.j.info("backChannelRequestTimeoutMs_="+p)),p=d;let st=a.g;if(st){let Cs=st.g?st.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Cs){var C=p.h;C.g||Cs.indexOf("spdy")==-1&&Cs.indexOf("quic")==-1&&Cs.indexOf("h2")==-1||(C.j=C.l,C.g=new Set,C.h&&(rc(C,C.h),C.h=null))}if(p.D){let cc=st.g?st.g.getResponseHeader("X-HTTP-Session-Id"):null;cc&&(p.ya=cc,ce(p.I,p.D,cc))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-a.F,d.j.info("Handshake RTT: "+d.R+"ms")),p=d;var V=a;if(p.qa=Md(p,p.J?p.ia:null,p.W),V.K){dd(p.h,V);var se=V,Pe=p.L;Pe&&(se.I=Pe),se.B&&(ec(se),vs(se)),p.g=V}else Nd(p);0<d.i.length&&Ss(d)}else ne[0]!="stop"&&ne[0]!="close"||cn(d,7);else d.G==3&&(ne[0]=="stop"||ne[0]=="close"?ne[0]=="stop"?cn(d,7):sc(d):ne[0]!="noop"&&d.l&&d.l.ta(ne),d.v=0)}}Hr(4)}catch{}}var Py=class{constructor(a,l){this.g=a,this.map=l}};function ud(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function ld(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function hd(a){return a.h?1:a.g?a.g.size:0}function nc(a,l){return a.h?a.h==l:a.g?a.g.has(l):!1}function rc(a,l){a.g?a.g.add(l):a.h=l}function dd(a,l){a.h&&a.h==l?a.h=null:a.g&&a.g.has(l)&&a.g.delete(l)}ud.prototype.cancel=function(){if(this.i=fd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function fd(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let l=a.i;for(let d of a.g.values())l=l.concat(d.D);return l}return k(a.i)}function Cy(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map!="undefined"&&a instanceof Map||typeof Set!="undefined"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var l=[],d=a.length,p=0;p<d;p++)l.push(a[p]);return l}l=[],d=0;for(p in a)l[d++]=a[p];return l}function ky(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map!="undefined"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set!="undefined"&&a instanceof Set)){if(u(a)||typeof a=="string"){var l=[];a=a.length;for(var d=0;d<a;d++)l.push(d);return l}l=[],d=0;for(let p in a)l[d++]=p;return l}}}function pd(a,l){if(a.forEach&&typeof a.forEach=="function")a.forEach(l,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,l,void 0);else for(var d=ky(a),p=Cy(a),A=p.length,C=0;C<A;C++)l.call(void 0,p[C],d&&d[C],a)}var md=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Dy(a,l){if(a){a=a.split("&");for(var d=0;d<a.length;d++){var p=a[d].indexOf("="),A=null;if(0<=p){var C=a[d].substring(0,p);A=a[d].substring(p+1)}else C=a[d];l(C,A?decodeURIComponent(A.replace(/\+/g," ")):"")}}}function an(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof an){this.h=a.h,ws(this,a.j),this.o=a.o,this.g=a.g,Is(this,a.s),this.l=a.l;var l=a.i,d=new ei;d.i=l.i,l.g&&(d.g=new Map(l.g),d.h=l.h),gd(this,d),this.m=a.m}else a&&(l=String(a).match(md))?(this.h=!1,ws(this,l[1]||"",!0),this.o=Xr(l[2]||""),this.g=Xr(l[3]||"",!0),Is(this,l[4]),this.l=Xr(l[5]||"",!0),gd(this,l[6]||"",!0),this.m=Xr(l[7]||"")):(this.h=!1,this.i=new ei(null,this.h))}an.prototype.toString=function(){var a=[],l=this.j;l&&a.push(Zr(l,yd,!0),":");var d=this.g;return(d||l=="file")&&(a.push("//"),(l=this.o)&&a.push(Zr(l,yd,!0),"@"),a.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&a.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&a.push("/"),a.push(Zr(d,d.charAt(0)=="/"?Oy:xy,!0))),(d=this.i.toString())&&a.push("?",d),(d=this.m)&&a.push("#",Zr(d,Ly)),a.join("")};function It(a){return new an(a)}function ws(a,l,d){a.j=d?Xr(l,!0):l,a.j&&(a.j=a.j.replace(/:$/,""))}function Is(a,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);a.s=l}else a.s=null}function gd(a,l,d){l instanceof ei?(a.i=l,My(a.i,a.h)):(d||(l=Zr(l,Vy)),a.i=new ei(l,a.h))}function ce(a,l,d){a.i.set(l,d)}function Es(a){return ce(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function Xr(a,l){return a?l?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Zr(a,l,d){return typeof a=="string"?(a=encodeURI(a).replace(l,Ny),d&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Ny(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var yd=/[#\/\?@]/g,xy=/[#\?:]/g,Oy=/[#\?]/g,Vy=/[#\?@]/g,Ly=/#/g;function ei(a,l){this.h=this.g=null,this.i=a||null,this.j=!!l}function Nt(a){a.g||(a.g=new Map,a.h=0,a.i&&Dy(a.i,function(l,d){a.add(decodeURIComponent(l.replace(/\+/g," ")),d)}))}r=ei.prototype,r.add=function(a,l){Nt(this),this.i=null,a=Bn(this,a);var d=this.g.get(a);return d||this.g.set(a,d=[]),d.push(l),this.h+=1,this};function _d(a,l){Nt(a),l=Bn(a,l),a.g.has(l)&&(a.i=null,a.h-=a.g.get(l).length,a.g.delete(l))}function vd(a,l){return Nt(a),l=Bn(a,l),a.g.has(l)}r.forEach=function(a,l){Nt(this),this.g.forEach(function(d,p){d.forEach(function(A){a.call(l,A,p,this)},this)},this)},r.na=function(){Nt(this);let a=Array.from(this.g.values()),l=Array.from(this.g.keys()),d=[];for(let p=0;p<l.length;p++){let A=a[p];for(let C=0;C<A.length;C++)d.push(l[p])}return d},r.V=function(a){Nt(this);let l=[];if(typeof a=="string")vd(this,a)&&(l=l.concat(this.g.get(Bn(this,a))));else{a=Array.from(this.g.values());for(let d=0;d<a.length;d++)l=l.concat(a[d])}return l},r.set=function(a,l){return Nt(this),this.i=null,a=Bn(this,a),vd(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[l]),this.h+=1,this},r.get=function(a,l){return a?(a=this.V(a),0<a.length?String(a[0]):l):l};function wd(a,l,d){_d(a,l),0<d.length&&(a.i=null,a.g.set(Bn(a,l),k(d)),a.h+=d.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],l=Array.from(this.g.keys());for(var d=0;d<l.length;d++){var p=l[d];let C=encodeURIComponent(String(p)),V=this.V(p);for(p=0;p<V.length;p++){var A=C;V[p]!==""&&(A+="="+encodeURIComponent(String(V[p]))),a.push(A)}}return this.i=a.join("&")};function Bn(a,l){return l=String(l),a.j&&(l=l.toLowerCase()),l}function My(a,l){l&&!a.j&&(Nt(a),a.i=null,a.g.forEach(function(d,p){var A=p.toLowerCase();p!=A&&(_d(this,p),wd(this,A,d))},a)),a.j=l}function Fy(a,l){let d=new Jr;if(c.Image){let p=new Image;p.onload=b(xt,d,"TestLoadImage: loaded",!0,l,p),p.onerror=b(xt,d,"TestLoadImage: error",!1,l,p),p.onabort=b(xt,d,"TestLoadImage: abort",!1,l,p),p.ontimeout=b(xt,d,"TestLoadImage: timeout",!1,l,p),c.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=a}else l(!1)}function Uy(a,l){let d=new Jr,p=new AbortController,A=setTimeout(()=>{p.abort(),xt(d,"TestPingServer: timeout",!1,l)},1e4);fetch(a,{signal:p.signal}).then(C=>{clearTimeout(A),C.ok?xt(d,"TestPingServer: ok",!0,l):xt(d,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(A),xt(d,"TestPingServer: error",!1,l)})}function xt(a,l,d,p,A){try{A&&(A.onload=null,A.onerror=null,A.onabort=null,A.ontimeout=null),p(d)}catch{}}function By(){this.g=new Ey}function qy(a,l,d){let p=d||"";try{pd(a,function(A,C){let V=A;h(A)&&(V=Wa(A)),l.push(p+C+"="+encodeURIComponent(V))})}catch(A){throw l.push(p+"type="+encodeURIComponent("_badmap")),A}}function ti(a){this.l=a.Ub||null,this.j=a.eb||!1}R(ti,Ha),ti.prototype.g=function(){return new Ts(this.l,this.j)},ti.prototype.i=function(a){return function(){return a}}({});function Ts(a,l){De.call(this),this.D=a,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}R(Ts,De),r=Ts.prototype,r.open=function(a,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=l,this.readyState=1,ri(this)},r.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(l.body=a),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,ni(this)),this.readyState=0},r.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,ri(this)),this.g&&(this.readyState=3,ri(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream!="undefined"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Id(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function Id(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}r.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var l=a.value?a.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!a.done}))&&(this.response=this.responseText+=l)}a.done?ni(this):ri(this),this.readyState==3&&Id(this)}},r.Ra=function(a){this.g&&(this.response=this.responseText=a,ni(this))},r.Qa=function(a){this.g&&(this.response=a,ni(this))},r.ga=function(){this.g&&ni(this)};function ni(a){a.readyState=4,a.l=null,a.j=null,a.v=null,ri(a)}r.setRequestHeader=function(a,l){this.u.append(a,l)},r.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],l=this.h.entries();for(var d=l.next();!d.done;)d=d.value,a.push(d[0]+": "+d[1]),d=l.next();return a.join(`\r
`)};function ri(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Ts.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Ed(a){let l="";return G(a,function(d,p){l+=p,l+=":",l+=d,l+=`\r
`}),l}function ic(a,l,d){e:{for(p in d){var p=!1;break e}p=!0}p||(d=Ed(d),typeof a=="string"?d!=null&&encodeURIComponent(String(d)):ce(a,l,d))}function de(a){De.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}R(de,De);var $y=/^https?$/i,jy=["POST","PUT"];r=de.prototype,r.Ha=function(a){this.J=a},r.ea=function(a,l,d,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);l=l?l.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Ya.g(),this.v=this.o?Yh(this.o):Yh(Ya),this.g.onreadystatechange=v(this.Ea,this);try{this.B=!0,this.g.open(l,String(a),!0),this.B=!1}catch(C){Td(this,C);return}if(a=d||"",d=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var A in p)d.set(A,p[A]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(let C of p.keys())d.set(C,p.get(C));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(d.keys()).find(C=>C.toLowerCase()=="content-type"),A=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(jy,l,void 0))||p||A||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[C,V]of d)this.g.setRequestHeader(C,V);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Sd(this),this.u=!0,this.g.send(a),this.u=!1}catch(C){Td(this,C)}};function Td(a,l){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=l,a.m=5,bd(a),bs(a)}function bd(a){a.A||(a.A=!0,Me(a,"complete"),Me(a,"error"))}r.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,Me(this,"complete"),Me(this,"abort"),bs(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),bs(this,!0)),de.aa.N.call(this)},r.Ea=function(){this.s||(this.B||this.u||this.j?Ad(this):this.bb())},r.bb=function(){Ad(this)};function Ad(a){if(a.h&&typeof o!="undefined"&&(!a.v[1]||Et(a)!=4||a.Z()!=2)){if(a.u&&Et(a)==4)Wh(a.Ea,0,a);else if(Me(a,"readystatechange"),Et(a)==4){a.h=!1;try{let V=a.Z();e:switch(V){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var d;if(!(d=l)){var p;if(p=V===0){var A=String(a.D).match(md)[1]||null;!A&&c.self&&c.self.location&&(A=c.self.location.protocol.slice(0,-1)),p=!$y.test(A?A.toLowerCase():"")}d=p}if(d)Me(a,"complete"),Me(a,"success");else{a.m=6;try{var C=2<Et(a)?a.g.statusText:""}catch{C=""}a.l=C+" ["+a.Z()+"]",bd(a)}}finally{bs(a)}}}}function bs(a,l){if(a.g){Sd(a);let d=a.g,p=a.v[0]?()=>{}:null;a.g=null,a.v=null,l||Me(a,"ready");try{d.onreadystatechange=p}catch{}}}function Sd(a){a.I&&(c.clearTimeout(a.I),a.I=null)}r.isActive=function(){return!!this.g};function Et(a){return a.g?a.g.readyState:0}r.Z=function(){try{return 2<Et(this)?this.g.status:-1}catch{return-1}},r.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.Oa=function(a){if(this.g){var l=this.g.responseText;return a&&l.indexOf(a)==0&&(l=l.substring(a.length)),Iy(l)}};function Rd(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function zy(a){let l={};a=(a.g&&2<=Et(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<a.length;p++){if(j(a[p]))continue;var d=I(a[p]);let A=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let C=l[A]||[];l[A]=C,C.push(d)}E(l,function(p){return p.join(", ")})}r.Ba=function(){return this.m},r.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function ii(a,l,d){return d&&d.internalChannelParams&&d.internalChannelParams[a]||l}function Pd(a){this.Aa=0,this.i=[],this.j=new Jr,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=ii("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=ii("baseRetryDelayMs",5e3,a),this.cb=ii("retryDelaySeedMs",1e4,a),this.Wa=ii("forwardChannelMaxRetries",2,a),this.wa=ii("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new ud(a&&a.concurrentRequestLimit),this.Da=new By,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}r=Pd.prototype,r.la=8,r.G=1,r.connect=function(a,l,d,p){Fe(0),this.W=a,this.H=l||{},d&&p!==void 0&&(this.H.OSID=d,this.H.OAID=p),this.F=this.X,this.I=Md(this,null,this.W),Ss(this)};function sc(a){if(Cd(a),a.G==3){var l=a.U++,d=It(a.I);if(ce(d,"SID",a.K),ce(d,"RID",l),ce(d,"TYPE","terminate"),si(a,d),l=new Dt(a,a.j,l),l.L=2,l.v=Es(It(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=l.v,d=!0),d||(l.g=Fd(l.j,null),l.g.ea(l.v)),l.F=Date.now(),vs(l)}Ld(a)}function As(a){a.g&&(ac(a),a.g.cancel(),a.g=null)}function Cd(a){As(a),a.u&&(c.clearTimeout(a.u),a.u=null),Rs(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function Ss(a){if(!ld(a.h)&&!a.s){a.s=!0;var l=a.Ga;D||Ie(),M||(D(),M=!0),te.add(l,a),a.B=0}}function Gy(a,l){return hd(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=l.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=Qr(v(a.Ga,a,l),Vd(a,a.B)),a.B++,!0)}r.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;let A=new Dt(this,this.j,a),C=this.o;if(this.S&&(C?(C=g(C),y(C,this.S)):C=this.S),this.m!==null||this.O||(A.H=C,C=null),this.P)e:{for(var l=0,d=0;d<this.i.length;d++){t:{var p=this.i[d];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(l+=p,4096<l){l=d;break e}if(l===4096||d===this.i.length-1){l=d+1;break e}}l=1e3}else l=1e3;l=Dd(this,A,l),d=It(this.I),ce(d,"RID",a),ce(d,"CVER",22),this.D&&ce(d,"X-HTTP-Session-Id",this.D),si(this,d),C&&(this.O?l="headers="+encodeURIComponent(String(Ed(C)))+"&"+l:this.m&&ic(d,this.m,C)),rc(this.h,A),this.Ua&&ce(d,"TYPE","init"),this.P?(ce(d,"$req",l),ce(d,"SID","null"),A.T=!0,Za(A,d,null)):Za(A,d,l),this.G=2}}else this.G==3&&(a?kd(this,a):this.i.length==0||ld(this.h)||kd(this))};function kd(a,l){var d;l?d=l.l:d=a.U++;let p=It(a.I);ce(p,"SID",a.K),ce(p,"RID",d),ce(p,"AID",a.T),si(a,p),a.m&&a.o&&ic(p,a.m,a.o),d=new Dt(a,a.j,d,a.B+1),a.m===null&&(d.H=a.o),l&&(a.i=l.D.concat(a.i)),l=Dd(a,d,1e3),d.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),rc(a.h,d),Za(d,p,l)}function si(a,l){a.H&&G(a.H,function(d,p){ce(l,p,d)}),a.l&&pd({},function(d,p){ce(l,p,d)})}function Dd(a,l,d){d=Math.min(a.i.length,d);var p=a.l?v(a.l.Na,a.l,a):null;e:{var A=a.i;let C=-1;for(;;){let V=["count="+d];C==-1?0<d?(C=A[0].g,V.push("ofs="+C)):C=0:V.push("ofs="+C);let se=!0;for(let Pe=0;Pe<d;Pe++){let ne=A[Pe].g,Ne=A[Pe].map;if(ne-=C,0>ne)C=Math.max(0,A[Pe].g-100),se=!1;else try{qy(Ne,V,"req"+ne+"_")}catch{p&&p(Ne)}}if(se){p=V.join("&");break e}}}return a=a.i.splice(0,d),l.D=a,p}function Nd(a){if(!a.g&&!a.u){a.Y=1;var l=a.Fa;D||Ie(),M||(D(),M=!0),te.add(l,a),a.v=0}}function oc(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=Qr(v(a.Fa,a),Vd(a,a.v)),a.v++,!0)}r.Fa=function(){if(this.u=null,xd(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=Qr(v(this.ab,this),a)}},r.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Fe(10),As(this),xd(this))};function ac(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function xd(a){a.g=new Dt(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var l=It(a.qa);ce(l,"RID","rpc"),ce(l,"SID",a.K),ce(l,"AID",a.T),ce(l,"CI",a.F?"0":"1"),!a.F&&a.ja&&ce(l,"TO",a.ja),ce(l,"TYPE","xmlhttp"),si(a,l),a.m&&a.o&&ic(l,a.m,a.o),a.L&&(a.g.I=a.L);var d=a.g;a=a.ia,d.L=1,d.v=Es(It(l)),d.m=null,d.P=!0,od(d,a)}r.Za=function(){this.C!=null&&(this.C=null,As(this),oc(this),Fe(19))};function Rs(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Od(a,l){var d=null;if(a.g==l){Rs(a),ac(a),a.g=null;var p=2}else if(nc(a.h,l))d=l.D,dd(a.h,l),p=1;else return;if(a.G!=0){if(l.o)if(p==1){d=l.m?l.m.length:0,l=Date.now()-l.F;var A=a.B;p=gs(),Me(p,new nd(p,d)),Ss(a)}else Nd(a);else if(A=l.s,A==3||A==0&&0<l.X||!(p==1&&Gy(a,l)||p==2&&oc(a)))switch(d&&0<d.length&&(l=a.h,l.i=l.i.concat(d)),A){case 1:cn(a,5);break;case 4:cn(a,10);break;case 3:cn(a,6);break;default:cn(a,2)}}}function Vd(a,l){let d=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(d*=2),d*l}function cn(a,l){if(a.j.info("Error code "+l),l==2){var d=v(a.fb,a),p=a.Xa;let A=!p;p=new an(p||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||ws(p,"https"),Es(p),A?Fy(p.toString(),d):Uy(p.toString(),d)}else Fe(2);a.G=0,a.l&&a.l.sa(l),Ld(a),Cd(a)}r.fb=function(a){a?(this.j.info("Successfully pinged google.com"),Fe(2)):(this.j.info("Failed to ping google.com"),Fe(1))};function Ld(a){if(a.G=0,a.ka=[],a.l){let l=fd(a.h);(l.length!=0||a.i.length!=0)&&(P(a.ka,l),P(a.ka,a.i),a.h.i.length=0,k(a.i),a.i.length=0),a.l.ra()}}function Md(a,l,d){var p=d instanceof an?It(d):new an(d);if(p.g!="")l&&(p.g=l+"."+p.g),Is(p,p.s);else{var A=c.location;p=A.protocol,l=l?l+"."+A.hostname:A.hostname,A=+A.port;var C=new an(null);p&&ws(C,p),l&&(C.g=l),A&&Is(C,A),d&&(C.l=d),p=C}return d=a.D,l=a.ya,d&&l&&ce(p,d,l),ce(p,"VER",a.la),si(a,p),p}function Fd(a,l,d){if(l&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=a.Ca&&!a.pa?new de(new ti({eb:d})):new de(a.pa),l.Ha(a.J),l}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function Ud(){}r=Ud.prototype,r.ua=function(){},r.ta=function(){},r.sa=function(){},r.ra=function(){},r.isActive=function(){return!0},r.Na=function(){};function Ps(){}Ps.prototype.g=function(a,l){return new Ge(a,l)};function Ge(a,l){De.call(this),this.g=new Pd(l),this.l=a,this.h=l&&l.messageUrlParams||null,a=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(a?a["X-WebChannel-Content-Type"]=l.messageContentType:a={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(a?a["X-WebChannel-Client-Profile"]=l.va:a={"X-WebChannel-Client-Profile":l.va}),this.g.S=a,(a=l&&l.Sb)&&!j(a)&&(this.g.m=a),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!j(l)&&(this.g.D=l,a=this.h,a!==null&&l in a&&(a=this.h,l in a&&delete a[l])),this.j=new qn(this)}R(Ge,De),Ge.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Ge.prototype.close=function(){sc(this.g)},Ge.prototype.o=function(a){var l=this.g;if(typeof a=="string"){var d={};d.__data__=a,a=d}else this.u&&(d={},d.__data__=Wa(a),a=d);l.i.push(new Py(l.Ya++,a)),l.G==3&&Ss(l)},Ge.prototype.N=function(){this.g.l=null,delete this.j,sc(this.g),delete this.g,Ge.aa.N.call(this)};function Bd(a){Qa.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var l=a.__sm__;if(l){e:{for(let d in l){a=d;break e}a=void 0}(this.i=a)&&(a=this.i,l=l!==null&&a in l?l[a]:void 0),this.data=l}else this.data=a}R(Bd,Qa);function qd(){Ja.call(this),this.status=1}R(qd,Ja);function qn(a){this.g=a}R(qn,Ud),qn.prototype.ua=function(){Me(this.g,"a")},qn.prototype.ta=function(a){Me(this.g,new Bd(a))},qn.prototype.sa=function(a){Me(this.g,new qd)},qn.prototype.ra=function(){Me(this.g,"b")},Ps.prototype.createWebChannel=Ps.prototype.g,Ge.prototype.send=Ge.prototype.o,Ge.prototype.open=Ge.prototype.m,Ge.prototype.close=Ge.prototype.close,Vc=At.createWebChannelTransport=function(){return new Ps},Oc=At.getStatEventTarget=function(){return gs()},xc=At.Event=sn,Fs=At.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ys.NO_ERROR=0,ys.TIMEOUT=8,ys.HTTP_ERROR=6,ci=At.ErrorCode=ys,rd.COMPLETE="complete",Nc=At.EventType=rd,Xh.EventType=Wr,Wr.OPEN="a",Wr.CLOSE="b",Wr.ERROR="c",Wr.MESSAGE="d",De.prototype.listen=De.prototype.K,Kn=At.WebChannel=Xh,sv=At.FetchXmlHttpFactory=ti,de.prototype.listenOnce=de.prototype.L,de.prototype.getLastError=de.prototype.Ka,de.prototype.getLastErrorCode=de.prototype.Ba,de.prototype.getStatus=de.prototype.Z,de.prototype.getResponseJson=de.prototype.Oa,de.prototype.getResponseText=de.prototype.oa,de.prototype.send=de.prototype.ea,de.prototype.setWithCredentials=de.prototype.Ha,Dc=At.XhrIo=de}).apply(typeof Ms!="undefined"?Ms:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var vf="@firebase/firestore";var _e=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};_e.UNAUTHENTICATED=new _e(null),_e.GOOGLE_CREDENTIALS=new _e("google-credentials-uid"),_e.FIRST_PARTY=new _e("first-party-uid"),_e.MOCK_USER=new _e("mock-user");var Sr="10.14.0";var In=new Vt("@firebase/firestore");function Yn(){return In.logLevel}function x(r,...e){if(In.logLevel<=X.DEBUG){let t=e.map(Dl);In.debug(`Firestore (${Sr}): ${r}`,...t)}}function pe(r,...e){if(In.logLevel<=X.ERROR){let t=e.map(Dl);In.error(`Firestore (${Sr}): ${r}`,...t)}}function or(r,...e){if(In.logLevel<=X.WARN){let t=e.map(Dl);In.warn(`Firestore (${Sr}): ${r}`,...t)}}function Dl(r){if(typeof r=="string")return r;try{return function(t){return JSON.stringify(t)}(r)}catch{return r}}function z(r="Unexpected state"){let e=`FIRESTORE (${Sr}) INTERNAL ASSERTION FAILED: `+r;throw pe(e),new Error(e)}function K(r,e){r||z()}function $(r,e){return r}var N={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},F=class extends Ke{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var Qe=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var Hs=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},qc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(_e.UNAUTHENTICATED))}shutdown(){}},$c=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},jc=class{constructor(e){this.t=e,this.currentUser=_e.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){K(this.o===void 0);let n=this.i,i=u=>this.i!==n?(n=this.i,t(u)):Promise.resolve(),s=new Qe;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new Qe,e.enqueueRetryable(()=>i(this.currentUser))};let o=()=>{let u=s;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},c=u=>{x("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(x("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new Qe)}},0),o()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.i!==e?(x("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(K(typeof n.accessToken=="string"),new Hs(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return K(e===null||typeof e=="string"),new _e(e)}},zc=class{constructor(e,t,n){this.l=e,this.h=t,this.P=n,this.type="FirstParty",this.user=_e.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);let e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}},Gc=class{constructor(e,t,n){this.l=e,this.h=t,this.P=n}getToken(){return Promise.resolve(new zc(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable(()=>t(_e.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Kc=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Wc=class{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){K(this.o===void 0);let n=s=>{s.error!=null&&x("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let o=s.token!==this.R;return this.R=s.token,x("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>n(s))};let i=s=>{x("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){let s=this.A.getImmediate({optional:!0});s?i(s):x("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(K(typeof t.token=="string"),this.R=t.token,new Kc(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function av(r){let e=typeof self!="undefined"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}var Qs=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length,n="";for(;n.length<20;){let i=av(40);for(let s=0;s<i.length;++s)n.length<20&&i[s]<t&&(n+=e.charAt(i[s]%e.length))}return n}};function J(r,e){return r<e?-1:r>e?1:0}function ar(r,e,t){return r.length===e.length&&r.every((n,i)=>t(n,e[i]))}function wp(r){return r+"\0"}var me=class r{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new F(N.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new F(N.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new F(N.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new F(N.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor(1e6*(e-1e3*t));return new r(t,n)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?J(this.nanoseconds,e.nanoseconds):J(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){let e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};var W=class r{constructor(e){this.timestamp=e}static fromTimestamp(e){return new r(e)}static min(){return new r(new me(0,0))}static max(){return new r(new me(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var Js=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&z(),n===void 0?n=e.length-t:n>e.length-t&&z(),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let i=0;i<n;i++){let s=e.get(i),o=t.get(i);if(s<o)return-1;if(s>o)return 1}return e.length<t.length?-1:e.length>t.length?1:0}},oe=class r extends Js{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new F(N.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(i=>i.length>0))}return new r(t)}static emptyPath(){return new r([])}},cv=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Te=class r extends Js{construct(e,t,n){return new r(e,t,n)}static isValidIdentifier(e){return cv.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),r.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new r(["__name__"])}static fromServerFormat(e){let t=[],n="",i=0,s=()=>{if(n.length===0)throw new F(N.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},o=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new F(N.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new F(N.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=u,i+=2}else c==="`"?(o=!o,i++):c!=="."||o?(n+=c,i++):(s(),i++)}if(s(),o)throw new F(N.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new r(t)}static emptyPath(){return new r([])}};var B=class r{constructor(e){this.path=e}static fromPath(e){return new r(oe.fromString(e))}static fromName(e){return new r(oe.fromString(e).popFirst(5))}static empty(){return new r(oe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&oe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return oe.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new oe(e.slice()))}};var cr=class{constructor(e,t,n,i){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=i}};function Hc(r){return r.fields.find(e=>e.kind===2)}function dn(r){return r.fields.filter(e=>e.kind!==2)}cr.UNKNOWN_ID=-1;var rr=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var Ii=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,tt.min())}};function Ip(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,i=W.fromTimestamp(n===1e9?new me(t+1,0):new me(t,n));return new tt(i,B.empty(),e)}function Ep(r){return new tt(r.readTime,r.key,-1)}var tt=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(W.min(),B.empty(),-1)}static max(){return new r(W.max(),B.empty(),-1)}};function Nl(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=B.comparator(r.documentKey,e.documentKey),t!==0?t:J(r.largestBatchId,e.largestBatchId))}var Tp="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Ys=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function Yt(r){if(r.code!==N.FAILED_PRECONDITION||r.message!==Tp)throw r;x("LocalStore","Unexpectedly lost primary lease")}var S=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&z(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r((n,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(n,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(n,i)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):r.reject(t)}static resolve(e){return new r((t,n)=>{t(e)})}static reject(e){return new r((t,n)=>{n(e)})}static waitFor(e){return new r((t,n)=>{let i=0,s=0,o=!1;e.forEach(c=>{++i,c.next(()=>{++s,o&&s===i&&t()},u=>n(u))}),o=!0,s===i&&t()})}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next(i=>i?r.resolve(i):n());return t}static forEach(e,t){let n=[];return e.forEach((i,s)=>{n.push(t.call(this,i,s))}),this.waitFor(n)}static mapArray(e,t){return new r((n,i)=>{let s=e.length,o=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next(f=>{o[h]=f,++c,c===s&&n(o)},f=>i(f))}})}static doWhile(e,t){return new r((n,i)=>{let s=()=>{e()===!0?t().next(()=>{s()},i):n()};s()})}};var Xs=class r{constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.V=new Qe,this.transaction.oncomplete=()=>{this.V.resolve()},this.transaction.onabort=()=>{t.error?this.V.reject(new vn(e,t.error)):this.V.resolve()},this.transaction.onerror=n=>{let i=xl(n.target.error);this.V.reject(new vn(e,i))}}static open(e,t,n,i){try{return new r(t,e.transaction(i,n))}catch(s){throw new vn(t,s)}}get m(){return this.V.promise}abort(e){e&&this.V.reject(e),this.aborted||(x("SimpleDb","Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}g(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new Jc(t)}},ur=class r{constructor(e,t,n){this.name=e,this.version=t,this.p=n,r.S(Ee())===12.2&&pe("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}static delete(e){return x("SimpleDb","Removing database:",e),fn(window.indexedDB.deleteDatabase(e)).toPromise()}static D(){if(!Ns())return!1;if(r.v())return!0;let e=Ee(),t=r.S(e),n=0<t&&t<10,i=bp(e),s=0<i&&i<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||s)}static v(){var e;return typeof process!="undefined"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.C)==="YES"}static F(e,t){return e.store(t)}static S(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}async M(e){return this.db||(x("SimpleDb","Opening database:",this.name),this.db=await new Promise((t,n)=>{let i=indexedDB.open(this.name,this.version);i.onsuccess=s=>{let o=s.target.result;t(o)},i.onblocked=()=>{n(new vn(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},i.onerror=s=>{let o=s.target.error;o.name==="VersionError"?n(new F(N.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?n(new F(N.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):n(new vn(e,o))},i.onupgradeneeded=s=>{x("SimpleDb",'Database "'+this.name+'" requires upgrade from version:',s.oldVersion);let o=s.target.result;this.p.O(o,i.transaction,s.oldVersion,this.version).next(()=>{x("SimpleDb","Database upgrade to version "+this.version+" complete")})}})),this.N&&(this.db.onversionchange=t=>this.N(t)),this.db}L(e){this.N=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,i){let s=t==="readonly",o=0;for(;;){++o;try{this.db=await this.M(e);let c=Xs.open(this.db,e,s?"readonly":"readwrite",n),u=i(c).next(h=>(c.g(),h)).catch(h=>(c.abort(h),S.reject(h))).toPromise();return u.catch(()=>{}),await c.m,u}catch(c){let u=c,h=u.name!=="FirebaseError"&&o<3;if(x("SimpleDb","Transaction failed with error:",u.message,"Retrying:",h),this.close(),!h)return Promise.reject(u)}}}close(){this.db&&this.db.close(),this.db=void 0}};function bp(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var Qc=class{constructor(e){this.B=e,this.k=!1,this.q=null}get isDone(){return this.k}get K(){return this.q}set cursor(e){this.B=e}done(){this.k=!0}$(e){this.q=e}delete(){return fn(this.B.delete())}},vn=class extends F{constructor(e,t){super(N.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function Xt(r){return r.name==="IndexedDbTransactionError"}var Jc=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(x("SimpleDb","PUT",this.store.name,e,t),n=this.store.put(t,e)):(x("SimpleDb","PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),fn(n)}add(e){return x("SimpleDb","ADD",this.store.name,e,e),fn(this.store.add(e))}get(e){return fn(this.store.get(e)).next(t=>(t===void 0&&(t=null),x("SimpleDb","GET",this.store.name,e,t),t))}delete(e){return x("SimpleDb","DELETE",this.store.name,e),fn(this.store.delete(e))}count(){return x("SimpleDb","COUNT",this.store.name),fn(this.store.count())}U(e,t){let n=this.options(e,t),i=n.index?this.store.index(n.index):this.store;if(typeof i.getAll=="function"){let s=i.getAll(n.range);return new S((o,c)=>{s.onerror=u=>{c(u.target.error)},s.onsuccess=u=>{o(u.target.result)}})}{let s=this.cursor(n),o=[];return this.W(s,(c,u)=>{o.push(u)}).next(()=>o)}}G(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new S((i,s)=>{n.onerror=o=>{s(o.target.error)},n.onsuccess=o=>{i(o.target.result)}})}j(e,t){x("SimpleDb","DELETE ALL",this.store.name);let n=this.options(e,t);n.H=!1;let i=this.cursor(n);return this.W(i,(s,o,c)=>c.delete())}J(e,t){let n;t?n=e:(n={},t=e);let i=this.cursor(n);return this.W(i,t)}Y(e){let t=this.cursor({});return new S((n,i)=>{t.onerror=s=>{let o=xl(s.target.error);i(o)},t.onsuccess=s=>{let o=s.target.result;o?e(o.primaryKey,o.value).next(c=>{c?o.continue():n()}):n()}})}W(e,t){let n=[];return new S((i,s)=>{e.onerror=o=>{s(o.target.error)},e.onsuccess=o=>{let c=o.target.result;if(!c)return void i();let u=new Qc(c),h=t(c.primaryKey,c.value,u);if(h instanceof S){let f=h.catch(m=>(u.done(),S.reject(m)));n.push(f)}u.isDone?i():u.K===null?c.continue():c.continue(u.K)}}).next(()=>S.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e.H?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function fn(r){return new S((e,t)=>{r.onsuccess=n=>{let i=n.target.result;e(i)},r.onerror=n=>{let i=xl(n.target.error);t(i)}})}var wf=!1;function xl(r){let e=ur.S(Ee());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new F("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return wf||(wf=!0,setTimeout(()=>{throw n},0)),n}}return r}var Yc=class{constructor(e,t){this.asyncQueue=e,this.Z=t,this.task=null}start(){this.X(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}X(e){x("IndexBackfiller",`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{x("IndexBackfiller",`Documents written: ${await this.Z.ee()}`)}catch(t){Xt(t)?x("IndexBackfiller","Ignoring IndexedDB error during index backfill: ",t):await Yt(t)}await this.X(6e4)})}},Xc=class{constructor(e,t){this.localStore=e,this.persistence=t}async ee(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.te(t,e))}te(e,t){let n=new Set,i=t,s=!0;return S.doWhile(()=>s===!0&&i>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!n.has(o))return x("IndexBackfiller",`Processing collection: ${o}`),this.ne(e,o,i).next(c=>{i-=c,n.add(o)});s=!1})).next(()=>t-i)}ne(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(i=>this.localStore.localDocuments.getNextDocuments(e,t,i,n).next(s=>{let o=s.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this.re(i,s)).next(c=>(x("IndexBackfiller",`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c))).next(()=>o.size)}))}re(e,t){let n=e;return t.changes.forEach((i,s)=>{let o=Ep(s);Nl(o,n)>0&&(n=o)}),new tt(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};var Ve=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.ie(n),this.se=n=>t.writeSequenceNumber(n))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.se&&this.se(e),e}};Ve.oe=-1;function Go(r){return r==null}function Ei(r){return r===0&&1/r==-1/0}function Ap(r){return typeof r=="number"&&Number.isInteger(r)&&!Ei(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function Ue(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=If(e)),e=uv(r.get(t),e);return If(e)}function uv(r,e){let t=e,n=r.length;for(let i=0;i<n;i++){let s=r.charAt(i);switch(s){case"\0":t+="";break;case"":t+="";break;default:t+=s}}return t}function If(r){return r+""}function ht(r){let e=r.length;if(K(e>=2),e===2)return K(r.charAt(0)===""&&r.charAt(1)===""),oe.emptyPath();let t=e-2,n=[],i="";for(let s=0;s<e;){let o=r.indexOf("",s);switch((o<0||o>t)&&z(),r.charAt(o+1)){case"":let c=r.substring(s,o),u;i.length===0?u=c:(i+=c,u=i,i=""),n.push(u);break;case"":i+=r.substring(s,o),i+="\0";break;case"":i+=r.substring(s,o+1);break;default:z()}s=o+2}return new oe(n)}var Ef=["userId","batchId"];function js(r,e){return[r,Ue(e)]}function Sp(r,e,t){return[r,Ue(e),t]}var lv={},hv=["prefixPath","collectionGroup","readTime","documentId"],dv=["prefixPath","collectionGroup","documentId"],fv=["collectionGroup","readTime","prefixPath","documentId"],pv=["canonicalId","targetId"],mv=["targetId","path"],gv=["path","targetId"],yv=["collectionId","parent"],_v=["indexId","uid"],vv=["uid","sequenceNumber"],wv=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],Iv=["indexId","uid","orderedDocumentKey"],Ev=["userId","collectionPath","documentId"],Tv=["userId","collectionPath","largestBatchId"],bv=["userId","collectionGroup","largestBatchId"],Rp=["mutationQueues","mutations","documentMutations","remoteDocuments","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries"],Av=[...Rp,"documentOverlays"],Pp=["mutationQueues","mutations","documentMutations","remoteDocumentsV14","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries","documentOverlays"],Cp=Pp,Ol=[...Cp,"indexConfiguration","indexState","indexEntries"],Sv=Ol,Rv=[...Ol,"globals"];var Ti=class extends Ys{constructor(e,t){super(),this._e=e,this.currentSequenceNumber=t}};function be(r,e){let t=$(r);return ur.F(t._e,e)}function Tf(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function Rr(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function kp(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}var ue=class r{constructor(e,t){this.comparator=e,this.root=t||ft.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,ft.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,ft.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let i=this.comparator(e,n.key);if(i===0)return t+n.left.size;i<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){let e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new nr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new nr(this.root,e,this.comparator,!1)}getReverseIterator(){return new nr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new nr(this.root,e,this.comparator,!0)}},nr=class{constructor(e,t,n,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?n(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},ft=class r{constructor(e,t,n,i,s){this.key=e,this.value=t,this.color=n!=null?n:r.RED,this.left=i!=null?i:r.EMPTY,this.right=s!=null?s:r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,i,s){return new r(e!=null?e:this.key,t!=null?t:this.value,n!=null?n:this.color,i!=null?i:this.left,s!=null?s:this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let i=this,s=n(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,n),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,n)),i.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return r.EMPTY;n=i.right.min(),i=i.copy(n.key,n.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw z();let e=this.left.check();if(e!==this.right.check())throw z();return e+(this.isRed()?0:1)}};ft.EMPTY=null,ft.RED=!0,ft.BLACK=!1;ft.EMPTY=new class{constructor(){this.size=0}get key(){throw z()}get value(){throw z()}get color(){throw z()}get left(){throw z()}get right(){throw z()}copy(e,t,n,i,s){return this}insert(e,t,n){return new ft(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var ae=class r{constructor(e){this.comparator=e,this.data=new ue(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let i=n.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Zs(this.data.getIterator())}getIteratorFrom(e){return new Zs(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=n.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},Zs=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function Wn(r){return r.hasNext()?r.getNext():void 0}var at=class r{constructor(e){this.fields=e,e.sort(Te.comparator)}static empty(){return new r([])}unionWith(e){let t=new ae(Te.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ar(this.fields,e.fields,(t,n)=>t.isEqual(n))}};var eo=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var ve=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(i){try{return atob(i)}catch(s){throw typeof DOMException!="undefined"&&s instanceof DOMException?new eo("Invalid base64 string: "+s):s}}(e);return new r(t)}static fromUint8Array(e){let t=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);return n}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return J(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};ve.EMPTY_BYTE_STRING=new ve("");var Pv=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Rt(r){if(K(!!r),typeof r=="string"){let e=0,t=Pv.exec(r);if(K(!!t),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:he(r.seconds),nanos:he(r.nanos)}}function he(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function zt(r){return typeof r=="string"?ve.fromBase64String(r):ve.fromUint8Array(r)}function Vl(r){var e,t;return((t=(((e=r==null?void 0:r.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Ll(r){let e=r.mapValue.fields.__previous_value__;return Vl(e)?Ll(e):e}function bi(r){let e=Rt(r.mapValue.fields.__local_write_time__.timestampValue);return new me(e.seconds,e.nanos)}var Zc=class{constructor(e,t,n,i,s,o,c,u,h){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h}},lr=class r{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new r("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};var $t={mapValue:{fields:{__type__:{stringValue:"__max__"}}}},zs={nullValue:"NULL_VALUE"};function En(r){return"nullValue"in r?0:"booleanValue"in r?1:"integerValue"in r||"doubleValue"in r?2:"timestampValue"in r?3:"stringValue"in r?5:"bytesValue"in r?6:"referenceValue"in r?7:"geoPointValue"in r?8:"arrayValue"in r?9:"mapValue"in r?Vl(r)?4:Dp(r)?9007199254740991:Ko(r)?10:11:z()}function pt(r,e){if(r===e)return!0;let t=En(r);if(t!==En(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return r.booleanValue===e.booleanValue;case 4:return bi(r).isEqual(bi(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let o=Rt(i.timestampValue),c=Rt(s.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(r,e);case 5:return r.stringValue===e.stringValue;case 6:return function(i,s){return zt(i.bytesValue).isEqual(zt(s.bytesValue))}(r,e);case 7:return r.referenceValue===e.referenceValue;case 8:return function(i,s){return he(i.geoPointValue.latitude)===he(s.geoPointValue.latitude)&&he(i.geoPointValue.longitude)===he(s.geoPointValue.longitude)}(r,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return he(i.integerValue)===he(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let o=he(i.doubleValue),c=he(s.doubleValue);return o===c?Ei(o)===Ei(c):isNaN(o)&&isNaN(c)}return!1}(r,e);case 9:return ar(r.arrayValue.values||[],e.arrayValue.values||[],pt);case 10:case 11:return function(i,s){let o=i.mapValue.fields||{},c=s.mapValue.fields||{};if(Tf(o)!==Tf(c))return!1;for(let u in o)if(o.hasOwnProperty(u)&&(c[u]===void 0||!pt(o[u],c[u])))return!1;return!0}(r,e);default:return z()}}function Ai(r,e){return(r.values||[]).find(t=>pt(t,e))!==void 0}function Gt(r,e){if(r===e)return 0;let t=En(r),n=En(e);if(t!==n)return J(t,n);switch(t){case 0:case 9007199254740991:return 0;case 1:return J(r.booleanValue,e.booleanValue);case 2:return function(s,o){let c=he(s.integerValue||s.doubleValue),u=he(o.integerValue||o.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(r,e);case 3:return bf(r.timestampValue,e.timestampValue);case 4:return bf(bi(r),bi(e));case 5:return J(r.stringValue,e.stringValue);case 6:return function(s,o){let c=zt(s),u=zt(o);return c.compareTo(u)}(r.bytesValue,e.bytesValue);case 7:return function(s,o){let c=s.split("/"),u=o.split("/");for(let h=0;h<c.length&&h<u.length;h++){let f=J(c[h],u[h]);if(f!==0)return f}return J(c.length,u.length)}(r.referenceValue,e.referenceValue);case 8:return function(s,o){let c=J(he(s.latitude),he(o.latitude));return c!==0?c:J(he(s.longitude),he(o.longitude))}(r.geoPointValue,e.geoPointValue);case 9:return Af(r.arrayValue,e.arrayValue);case 10:return function(s,o){var c,u,h,f;let m=s.fields||{},v=o.fields||{},b=(c=m.value)===null||c===void 0?void 0:c.arrayValue,R=(u=v.value)===null||u===void 0?void 0:u.arrayValue,k=J(((h=b==null?void 0:b.values)===null||h===void 0?void 0:h.length)||0,((f=R==null?void 0:R.values)===null||f===void 0?void 0:f.length)||0);return k!==0?k:Af(b,R)}(r.mapValue,e.mapValue);case 11:return function(s,o){if(s===$t.mapValue&&o===$t.mapValue)return 0;if(s===$t.mapValue)return 1;if(o===$t.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=o.fields||{},f=Object.keys(h);u.sort(),f.sort();for(let m=0;m<u.length&&m<f.length;++m){let v=J(u[m],f[m]);if(v!==0)return v;let b=Gt(c[u[m]],h[f[m]]);if(b!==0)return b}return J(u.length,f.length)}(r.mapValue,e.mapValue);default:throw z()}}function bf(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return J(r,e);let t=Rt(r),n=Rt(e),i=J(t.seconds,n.seconds);return i!==0?i:J(t.nanos,n.nanos)}function Af(r,e){let t=r.values||[],n=e.values||[];for(let i=0;i<t.length&&i<n.length;++i){let s=Gt(t[i],n[i]);if(s)return s}return J(t.length,n.length)}function hr(r){return eu(r)}function eu(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?function(t){let n=Rt(t);return`time(${n.seconds},${n.nanos})`}(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?function(t){return zt(t).toBase64()}(r.bytesValue):"referenceValue"in r?function(t){return B.fromName(t).toString()}(r.referenceValue):"geoPointValue"in r?function(t){return`geo(${t.latitude},${t.longitude})`}(r.geoPointValue):"arrayValue"in r?function(t){let n="[",i=!0;for(let s of t.values||[])i?i=!1:n+=",",n+=eu(s);return n+"]"}(r.arrayValue):"mapValue"in r?function(t){let n=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let o of n)s?s=!1:i+=",",i+=`${o}:${eu(t.fields[o])}`;return i+"}"}(r.mapValue):z()}function Ml(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function tu(r){return!!r&&"integerValue"in r}function Si(r){return!!r&&"arrayValue"in r}function Sf(r){return!!r&&"nullValue"in r}function Rf(r){return!!r&&"doubleValue"in r&&isNaN(Number(r.doubleValue))}function Gs(r){return!!r&&"mapValue"in r}function Ko(r){var e,t;return((t=(((e=r==null?void 0:r.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function mi(r){if(r.geoPointValue)return{geoPointValue:Object.assign({},r.geoPointValue)};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:Object.assign({},r.timestampValue)};if(r.mapValue){let e={mapValue:{fields:{}}};return Rr(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=mi(n)),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=mi(r.arrayValue.values[t]);return e}return Object.assign({},r)}function Dp(r){return(((r.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}var Np={mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{}}}}};function Cv(r){return"nullValue"in r?zs:"booleanValue"in r?{booleanValue:!1}:"integerValue"in r||"doubleValue"in r?{doubleValue:NaN}:"timestampValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in r?{stringValue:""}:"bytesValue"in r?{bytesValue:""}:"referenceValue"in r?Ml(lr.empty(),B.empty()):"geoPointValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in r?{arrayValue:{}}:"mapValue"in r?Ko(r)?Np:{mapValue:{}}:z()}function kv(r){return"nullValue"in r?{booleanValue:!1}:"booleanValue"in r?{doubleValue:NaN}:"integerValue"in r||"doubleValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in r?{stringValue:""}:"stringValue"in r?{bytesValue:""}:"bytesValue"in r?Ml(lr.empty(),B.empty()):"referenceValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in r?{arrayValue:{}}:"arrayValue"in r?Np:"mapValue"in r?Ko(r)?{mapValue:{}}:$t:z()}function Pf(r,e){let t=Gt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function Cf(r,e){let t=Gt(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}var We=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!Gs(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=mi(t)}setAll(e){let t=Te.emptyPath(),n={},i=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,n,i),n={},i=[],t=c.popLast()}o?n[c.lastSegment()]=mi(o):i.push(c.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,n,i)}delete(e){let t=this.field(e.popLast());Gs(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return pt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let i=t.mapValue.fields[e.get(n)];Gs(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,n){Rr(t,(i,s)=>e[i]=s);for(let i of n)delete e[i]}clone(){return new r(mi(this.value))}};function xp(r){let e=[];return Rr(r.fields,(t,n)=>{let i=new Te([t]);if(Gs(n)){let s=xp(n.mapValue).fields;if(s.length===0)e.push(i);else for(let o of s)e.push(i.child(o))}else e.push(i)}),new at(e)}var Ce=class r{constructor(e,t,n,i,s,o,c){this.key=e,this.documentType=t,this.version=n,this.readTime=i,this.createTime=s,this.data=o,this.documentState=c}static newInvalidDocument(e){return new r(e,0,W.min(),W.min(),W.min(),We.empty(),0)}static newFoundDocument(e,t,n,i){return new r(e,1,t,W.min(),n,i,0)}static newNoDocument(e,t){return new r(e,2,t,W.min(),W.min(),We.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,W.min(),W.min(),We.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(W.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=We.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=We.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=W.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Kt=class{constructor(e,t){this.position=e,this.inclusive=t}};function kf(r,e,t){let n=0;for(let i=0;i<r.position.length;i++){let s=e[i],o=r.position[i];if(s.field.isKeyField()?n=B.comparator(B.fromName(o.referenceValue),t.key):n=Gt(o,t.data.field(s.field)),s.dir==="desc"&&(n*=-1),n!==0)break}return n}function Df(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!pt(r.position[t],e.position[t]))return!1;return!0}var dr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function Dv(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}var to=class{},Z=class r extends to{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new iu(e,t,n):t==="array-contains"?new au(e,n):t==="in"?new no(e,n):t==="not-in"?new cu(e,n):t==="array-contains-any"?new uu(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new su(e,n):new ou(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Gt(t,this.value)):t!==null&&En(this.value)===En(t)&&this.matchesComparison(Gt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return z()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},ie=class r extends to{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new r(e,t)}matches(e){return fr(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}};function fr(r){return r.op==="and"}function nu(r){return r.op==="or"}function Fl(r){return Op(r)&&fr(r)}function Op(r){for(let e of r.filters)if(e instanceof ie)return!1;return!0}function ru(r){if(r instanceof Z)return r.field.canonicalString()+r.op.toString()+hr(r.value);if(Fl(r))return r.filters.map(e=>ru(e)).join(",");{let e=r.filters.map(t=>ru(t)).join(",");return`${r.op}(${e})`}}function Vp(r,e){return r instanceof Z?function(n,i){return i instanceof Z&&n.op===i.op&&n.field.isEqual(i.field)&&pt(n.value,i.value)}(r,e):r instanceof ie?function(n,i){return i instanceof ie&&n.op===i.op&&n.filters.length===i.filters.length?n.filters.reduce((s,o,c)=>s&&Vp(o,i.filters[c]),!0):!1}(r,e):void z()}function Lp(r,e){let t=r.filters.concat(e);return ie.create(t,r.op)}function Mp(r){return r instanceof Z?function(t){return`${t.field.canonicalString()} ${t.op} ${hr(t.value)}`}(r):r instanceof ie?function(t){return t.op.toString()+" {"+t.getFilters().map(Mp).join(" ,")+"}"}(r):"Filter"}var iu=class extends Z{constructor(e,t,n){super(e,t,n),this.key=B.fromName(n.referenceValue)}matches(e){let t=B.comparator(e.key,this.key);return this.matchesComparison(t)}},su=class extends Z{constructor(e,t){super(e,"in",t),this.keys=Fp("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},ou=class extends Z{constructor(e,t){super(e,"not-in",t),this.keys=Fp("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function Fp(r,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(n=>B.fromName(n.referenceValue))}var au=class extends Z{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Si(t)&&Ai(t.arrayValue,this.value)}},no=class extends Z{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Ai(this.value.arrayValue,t)}},cu=class extends Z{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ai(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&!Ai(this.value.arrayValue,t)}},uu=class extends Z{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Si(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>Ai(this.value.arrayValue,n))}};var lu=class{constructor(e,t=null,n=[],i=[],s=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=i,this.limit=s,this.startAt=o,this.endAt=c,this.ue=null}};function hu(r,e=null,t=[],n=[],i=null,s=null,o=null){return new lu(r,e,t,n,i,s,o)}function Tn(r){let e=$(r);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>ru(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>function(s){return s.field.canonicalString()+s.dir}(n)).join(","),Go(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>hr(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>hr(n)).join(",")),e.ue=t}return e.ue}function $i(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!Dv(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!Vp(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!Df(r.startAt,e.startAt)&&Df(r.endAt,e.endAt)}function ro(r){return B.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function io(r,e){return r.filters.filter(t=>t instanceof Z&&t.field.isEqual(e))}function Nf(r,e,t){let n=zs,i=!0;for(let s of io(r,e)){let o=zs,c=!0;switch(s.op){case"<":case"<=":o=Cv(s.value);break;case"==":case"in":case">=":o=s.value;break;case">":o=s.value,c=!1;break;case"!=":case"not-in":o=zs}Pf({value:n,inclusive:i},{value:o,inclusive:c})<0&&(n=o,i=c)}if(t!==null){for(let s=0;s<r.orderBy.length;++s)if(r.orderBy[s].field.isEqual(e)){let o=t.position[s];Pf({value:n,inclusive:i},{value:o,inclusive:t.inclusive})<0&&(n=o,i=t.inclusive);break}}return{value:n,inclusive:i}}function xf(r,e,t){let n=$t,i=!0;for(let s of io(r,e)){let o=$t,c=!0;switch(s.op){case">=":case">":o=kv(s.value),c=!1;break;case"==":case"in":case"<=":o=s.value;break;case"<":o=s.value,c=!1;break;case"!=":case"not-in":o=$t}Cf({value:n,inclusive:i},{value:o,inclusive:c})>0&&(n=o,i=c)}if(t!==null){for(let s=0;s<r.orderBy.length;++s)if(r.orderBy[s].field.isEqual(e)){let o=t.position[s];Cf({value:n,inclusive:i},{value:o,inclusive:t.inclusive})>0&&(n=o,i=t.inclusive);break}}return{value:n,inclusive:i}}var pr=class{constructor(e,t=null,n=[],i=[],s=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=i,this.limit=s,this.limitType=o,this.startAt=c,this.endAt=u,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}};function Up(r,e,t,n,i,s,o,c){return new pr(r,e,t,n,i,s,o,c)}function ji(r){return new pr(r)}function Of(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function Nv(r){return r.collectionGroup!==null}function gi(r){let e=$(r);if(e.ce===null){e.ce=[];let t=new Set;for(let s of e.explicitOrderBy)e.ce.push(s),t.add(s.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new ae(Te.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(h=>{h.isInequality()&&(c=c.add(h.field))})}),c})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.ce.push(new dr(s,n))}),t.has(Te.keyField().canonicalString())||e.ce.push(new dr(Te.keyField(),n))}return e.ce}function Je(r){let e=$(r);return e.le||(e.le=xv(e,gi(r))),e.le}function xv(r,e){if(r.limitType==="F")return hu(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(i=>{let s=i.dir==="desc"?"asc":"desc";return new dr(i.field,s)});let t=r.endAt?new Kt(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new Kt(r.startAt.position,r.startAt.inclusive):null;return hu(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function du(r,e,t){return new pr(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function Wo(r,e){return $i(Je(r),Je(e))&&r.limitType===e.limitType}function Bp(r){return`${Tn(Je(r))}|lt:${r.limitType}`}function Xn(r){return`Query(target=${function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(i=>Mp(i)).join(", ")}]`),Go(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(i=>hr(i)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(i=>hr(i)).join(",")),`Target(${n})`}(Je(r))}; limitType=${r.limitType})`}function zi(r,e){return e.isFoundDocument()&&function(n,i){let s=i.key.path;return n.collectionGroup!==null?i.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(s):B.isDocumentKey(n.path)?n.path.isEqual(s):n.path.isImmediateParentOf(s)}(r,e)&&function(n,i){for(let s of gi(n))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(r,e)&&function(n,i){for(let s of n.filters)if(!s.matches(i))return!1;return!0}(r,e)&&function(n,i){return!(n.startAt&&!function(o,c,u){let h=kf(o,c,u);return o.inclusive?h<=0:h<0}(n.startAt,gi(n),i)||n.endAt&&!function(o,c,u){let h=kf(o,c,u);return o.inclusive?h>=0:h>0}(n.endAt,gi(n),i))}(r,e)}function qp(r){return r.collectionGroup||(r.path.length%2==1?r.path.lastSegment():r.path.get(r.path.length-2))}function $p(r){return(e,t)=>{let n=!1;for(let i of gi(r)){let s=Ov(i,e,t);if(s!==0)return s;n=n||i.field.isKeyField()}return 0}}function Ov(r,e,t){let n=r.field.isKeyField()?B.comparator(e.key,t.key):function(s,o,c){let u=o.data.field(s),h=c.data.field(s);return u!==null&&h!==null?Gt(u,h):z()}(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return z()}}var mt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[i,s]of n)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),i=this.inner[n];if(i===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let i=0;i<n.length;i++)if(this.equalsFn(n[i][0],e))return n.length===1?delete this.inner[t]:n.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Rr(this.inner,(t,n)=>{for(let[i,s]of n)e(i,s)})}isEmpty(){return kp(this.inner)}size(){return this.innerSize}};var Vv=new ue(B.comparator);function He(){return Vv}var jp=new ue(B.comparator);function fi(...r){let e=jp;for(let t of r)e=e.insert(t.key,t);return e}function zp(r){let e=jp;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function dt(){return yi()}function Gp(){return yi()}function yi(){return new mt(r=>r.toString(),(r,e)=>r.isEqual(e))}var Lv=new ue(B.comparator),Mv=new ae(B.comparator);function Y(...r){let e=Mv;for(let t of r)e=e.add(t);return e}var Fv=new ae(J);function Ul(){return Fv}function Bl(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ei(e)?"-0":e}}function Kp(r){return{integerValue:""+r}}function Uv(r,e){return Ap(e)?Kp(e):Bl(r,e)}var mr=class{constructor(){this._=void 0}};function Bv(r,e,t){return r instanceof bn?function(i,s){let o={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Vl(s)&&(s=Ll(s)),s&&(o.fields.__previous_value__=s),{mapValue:o}}(t,e):r instanceof Wt?Hp(r,e):r instanceof Ht?Qp(r,e):function(i,s){let o=Wp(i,s),c=Vf(o)+Vf(i.Pe);return tu(o)&&tu(i.Pe)?Kp(c):Bl(i.serializer,c)}(r,e)}function qv(r,e,t){return r instanceof Wt?Hp(r,e):r instanceof Ht?Qp(r,e):t}function Wp(r,e){return r instanceof An?function(n){return tu(n)||function(s){return!!s&&"doubleValue"in s}(n)}(e)?e:{integerValue:0}:null}var bn=class extends mr{},Wt=class extends mr{constructor(e){super(),this.elements=e}};function Hp(r,e){let t=Jp(e);for(let n of r.elements)t.some(i=>pt(i,n))||t.push(n);return{arrayValue:{values:t}}}var Ht=class extends mr{constructor(e){super(),this.elements=e}};function Qp(r,e){let t=Jp(e);for(let n of r.elements)t=t.filter(i=>!pt(i,n));return{arrayValue:{values:t}}}var An=class extends mr{constructor(e,t){super(),this.serializer=e,this.Pe=t}};function Vf(r){return he(r.integerValue||r.doubleValue)}function Jp(r){return Si(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}var fu=class{constructor(e,t){this.field=e,this.transform=t}};function $v(r,e){return r.field.isEqual(e.field)&&function(n,i){return n instanceof Wt&&i instanceof Wt||n instanceof Ht&&i instanceof Ht?ar(n.elements,i.elements,pt):n instanceof An&&i instanceof An?pt(n.Pe,i.Pe):n instanceof bn&&i instanceof bn}(r.transform,e.transform)}var pu=class{constructor(e,t){this.version=e,this.transformResults=t}},Ze=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Ks(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}var gr=class{};function Yp(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new yr(r.key,Ze.none()):new Qt(r.key,r.data,Ze.none());{let t=r.data,n=We.empty(),i=new ae(Te.comparator);for(let s of e.fields)if(!i.has(s)){let o=t.field(s);o===null&&s.length>1&&(s=s.popLast(),o=t.field(s)),o===null?n.delete(s):n.set(s,o),i=i.add(s)}return new gt(r.key,n,new at(i.toArray()),Ze.none())}}function jv(r,e,t){r instanceof Qt?function(i,s,o){let c=i.value.clone(),u=Mf(i.fieldTransforms,s,o.transformResults);c.setAll(u),s.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(r,e,t):r instanceof gt?function(i,s,o){if(!Ks(i.precondition,s))return void s.convertToUnknownDocument(o.version);let c=Mf(i.fieldTransforms,s,o.transformResults),u=s.data;u.setAll(Xp(i)),u.setAll(c),s.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(r,e,t):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,t)}function _i(r,e,t,n){return r instanceof Qt?function(s,o,c,u){if(!Ks(s.precondition,o))return c;let h=s.value.clone(),f=Ff(s.fieldTransforms,u,o);return h.setAll(f),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),null}(r,e,t,n):r instanceof gt?function(s,o,c,u){if(!Ks(s.precondition,o))return c;let h=Ff(s.fieldTransforms,u,o),f=o.data;return f.setAll(Xp(s)),f.setAll(h),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(m=>m.field))}(r,e,t,n):function(s,o,c){return Ks(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(r,e,t)}function zv(r,e){let t=null;for(let n of r.fieldTransforms){let i=e.data.field(n.field),s=Wp(n.transform,i||null);s!=null&&(t===null&&(t=We.empty()),t.set(n.field,s))}return t||null}function Lf(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!function(n,i){return n===void 0&&i===void 0||!(!n||!i)&&ar(n,i,(s,o)=>$v(s,o))}(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}var Qt=class extends gr{constructor(e,t,n,i=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},gt=class extends gr{constructor(e,t,n,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function Xp(r){let e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}}),e}function Mf(r,e,t){let n=new Map;K(r.length===t.length);for(let i=0;i<t.length;i++){let s=r[i],o=s.transform,c=e.data.field(s.field);n.set(s.field,qv(o,c,t[i]))}return n}function Ff(r,e,t){let n=new Map;for(let i of r){let s=i.transform,o=t.data.field(i.field);n.set(i.field,Bv(s,o,e))}return n}var yr=class extends gr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},so=class extends gr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var Ri=class{constructor(e,t,n,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=i}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&jv(s,e,n[i])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=_i(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=_i(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=Gp();return this.mutations.forEach(i=>{let s=e.get(i.key),o=s.overlayedDocument,c=this.applyToLocalView(o,s.mutatedFields);c=t.has(i.key)?null:c;let u=Yp(o,c);u!==null&&n.set(i.key,u),o.isValidDocument()||o.convertToNoDocument(W.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Y())}isEqual(e){return this.batchId===e.batchId&&ar(this.mutations,e.mutations,(t,n)=>Lf(t,n))&&ar(this.baseMutations,e.baseMutations,(t,n)=>Lf(t,n))}},mu=class r{constructor(e,t,n,i){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=i}static from(e,t,n){K(e.mutations.length===n.length);let i=function(){return Lv}(),s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,n[o].version);return new r(e,t,n,i)}};var Pi=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var gu=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var ge,ee;function Gv(r){switch(r){default:return z();case N.CANCELLED:case N.UNKNOWN:case N.DEADLINE_EXCEEDED:case N.RESOURCE_EXHAUSTED:case N.INTERNAL:case N.UNAVAILABLE:case N.UNAUTHENTICATED:return!1;case N.INVALID_ARGUMENT:case N.NOT_FOUND:case N.ALREADY_EXISTS:case N.PERMISSION_DENIED:case N.FAILED_PRECONDITION:case N.ABORTED:case N.OUT_OF_RANGE:case N.UNIMPLEMENTED:case N.DATA_LOSS:return!0}}function Zp(r){if(r===void 0)return pe("GRPC error has no .code"),N.UNKNOWN;switch(r){case ge.OK:return N.OK;case ge.CANCELLED:return N.CANCELLED;case ge.UNKNOWN:return N.UNKNOWN;case ge.DEADLINE_EXCEEDED:return N.DEADLINE_EXCEEDED;case ge.RESOURCE_EXHAUSTED:return N.RESOURCE_EXHAUSTED;case ge.INTERNAL:return N.INTERNAL;case ge.UNAVAILABLE:return N.UNAVAILABLE;case ge.UNAUTHENTICATED:return N.UNAUTHENTICATED;case ge.INVALID_ARGUMENT:return N.INVALID_ARGUMENT;case ge.NOT_FOUND:return N.NOT_FOUND;case ge.ALREADY_EXISTS:return N.ALREADY_EXISTS;case ge.PERMISSION_DENIED:return N.PERMISSION_DENIED;case ge.FAILED_PRECONDITION:return N.FAILED_PRECONDITION;case ge.ABORTED:return N.ABORTED;case ge.OUT_OF_RANGE:return N.OUT_OF_RANGE;case ge.UNIMPLEMENTED:return N.UNIMPLEMENTED;case ge.DATA_LOSS:return N.DATA_LOSS;default:return z()}}(ee=ge||(ge={}))[ee.OK=0]="OK",ee[ee.CANCELLED=1]="CANCELLED",ee[ee.UNKNOWN=2]="UNKNOWN",ee[ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ee[ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ee[ee.NOT_FOUND=5]="NOT_FOUND",ee[ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",ee[ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",ee[ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",ee[ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ee[ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ee[ee.ABORTED=10]="ABORTED",ee[ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",ee[ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",ee[ee.INTERNAL=13]="INTERNAL",ee[ee.UNAVAILABLE=14]="UNAVAILABLE",ee[ee.DATA_LOSS=15]="DATA_LOSS";var Uf=null;function Kv(){return new TextEncoder}var Wv=new Ft([4294967295,4294967295],0);function Bf(r){let e=Kv().encode(r),t=new kc;return t.update(e),new Uint8Array(t.digest())}function qf(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Ft([t,n],0),new Ft([i,s],0)]}var yu=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new yn(`Invalid padding: ${t}`);if(n<0)throw new yn(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new yn(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new yn(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=Ft.fromNumber(this.Ie)}Ee(e,t,n){let i=e.add(t.multiply(Ft.fromNumber(n)));return i.compare(Wv)===1&&(i=new Ft([i.getBits(0),i.getBits(1)],0)),i.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;let t=Bf(e),[n,i]=qf(t);for(let s=0;s<this.hashCount;s++){let o=this.Ee(n,i,s);if(!this.de(o))return!1}return!0}static create(e,t,n){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new r(s,i,t);return n.forEach(c=>o.insert(c)),o}insert(e){if(this.Ie===0)return;let t=Bf(e),[n,i]=qf(t);for(let s=0;s<this.hashCount;s++){let o=this.Ee(n,i,s);this.Ae(o)}}Ae(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},yn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Ci=class r{constructor(e,t,n,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let i=new Map;return i.set(e,ki.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(W.min(),i,new ue(J),He(),Y())}},ki=class r{constructor(e,t,n,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,Y(),Y(),Y())}};var ir=class{constructor(e,t,n,i){this.Re=e,this.removedTargetIds=t,this.key=n,this.Ve=i}},oo=class{constructor(e,t){this.targetId=e,this.me=t}},ao=class{constructor(e,t,n=ve.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=i}},co=class{constructor(){this.fe=0,this.ge=jf(),this.pe=ve.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=Y(),t=Y(),n=Y();return this.ge.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:n=n.add(i);break;default:z()}}),new ki(this.pe,this.ye,e,t,n)}Ce(){this.we=!1,this.ge=jf()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,K(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}},_u=class{constructor(e){this.Le=e,this.Be=new Map,this.ke=He(),this.qe=$f(),this.Qe=new ue(J)}Ke(e){for(let t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(let t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,t=>{let n=this.Ge(t);switch(e.state){case 0:this.ze(t)&&n.De(e.resumeToken);break;case 1:n.Oe(),n.Se||n.Ce(),n.De(e.resumeToken);break;case 2:n.Oe(),n.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(n.Ne(),n.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),n.De(e.resumeToken));break;default:z()}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach((n,i)=>{this.ze(i)&&t(i)})}He(e){let t=e.targetId,n=e.me.count,i=this.Je(t);if(i){let s=i.target;if(ro(s))if(n===0){let o=new B(s.path);this.Ue(t,o,Ce.newNoDocument(o,W.min()))}else K(n===1);else{let o=this.Ye(t);if(o!==n){let c=this.Ze(e),u=c?this.Xe(c,e,o):1;if(u!==0){this.je(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,h)}Uf==null||Uf.et(function(f,m,v,b,R){var k,P,L,j,U,O;let q={localCacheCount:f,existenceFilterCount:m.count,databaseId:v.database,projectId:v.projectId},G=m.unchangedNames;return G&&(q.bloomFilter={applied:R===0,hashCount:(k=G==null?void 0:G.hashCount)!==null&&k!==void 0?k:0,bitmapLength:(j=(L=(P=G==null?void 0:G.bits)===null||P===void 0?void 0:P.bitmap)===null||L===void 0?void 0:L.length)!==null&&j!==void 0?j:0,padding:(O=(U=G==null?void 0:G.bits)===null||U===void 0?void 0:U.padding)!==null&&O!==void 0?O:0,mightContain:E=>{var g;return(g=b==null?void 0:b.mightContain(E))!==null&&g!==void 0&&g}}),q}(o,e.me,this.Le.tt(),c,u))}}}}Ze(e){let t=e.me.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:i=0},hashCount:s=0}=t,o,c;try{o=zt(n).toUint8Array()}catch(u){if(u instanceof eo)return or("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new yu(o,i,s)}catch(u){return or(u instanceof yn?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.Ie===0?null:c}Xe(e,t,n){return t.me.count===n-this.nt(e,t.targetId)?0:2}nt(e,t){let n=this.Le.getRemoteKeysForTarget(t),i=0;return n.forEach(s=>{let o=this.Le.tt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Ue(t,s,null),i++)}),i}rt(e){let t=new Map;this.Be.forEach((s,o)=>{let c=this.Je(o);if(c){if(s.current&&ro(c.target)){let u=new B(c.target.path);this.ke.get(u)!==null||this.it(o,u)||this.Ue(o,u,Ce.newNoDocument(u,e))}s.be&&(t.set(o,s.ve()),s.Ce())}});let n=Y();this.qe.forEach((s,o)=>{let c=!0;o.forEachWhile(u=>{let h=this.Je(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(n=n.add(s))}),this.ke.forEach((s,o)=>o.setReadTime(e));let i=new Ci(e,t,this.Qe,this.ke,n);return this.ke=He(),this.qe=$f(),this.Qe=new ue(J),i}$e(e,t){if(!this.ze(e))return;let n=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,n),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,n){if(!this.ze(e))return;let i=this.Ge(e);this.it(e,t)?i.Fe(t,1):i.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),n&&(this.ke=this.ke.insert(t,n))}removeTarget(e){this.Be.delete(e)}Ye(e){let t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new co,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new ae(J),this.qe=this.qe.insert(e,t)),t}ze(e){let t=this.Je(e)!==null;return t||x("WatchChangeAggregator","Detected inactive target",e),t}Je(e){let t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new co),this.Le.getRemoteKeysForTarget(e).forEach(t=>{this.Ue(e,t,null)})}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}};function $f(){return new ue(B.comparator)}function jf(){return new ue(B.comparator)}var Hv={asc:"ASCENDING",desc:"DESCENDING"},Qv={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Jv={and:"AND",or:"OR"},vu=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function wu(r,e){return r.useProto3Json||Go(e)?e:{value:e}}function _r(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function em(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Yv(r,e){return _r(r,e.toTimestamp())}function Be(r){return K(!!r),W.fromTimestamp(function(t){let n=Rt(t);return new me(n.seconds,n.nanos)}(r))}function ql(r,e){return Iu(r,e).canonicalString()}function Iu(r,e){let t=function(i){return new oe(["projects",i.projectId,"databases",i.database])}(r).child("documents");return e===void 0?t:t.child(e)}function tm(r){let e=oe.fromString(r);return K(lm(e)),e}function uo(r,e){return ql(r.databaseId,e.path)}function wn(r,e){let t=tm(e);if(t.get(1)!==r.databaseId.projectId)throw new F(N.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new F(N.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new B(im(t))}function nm(r,e){return ql(r.databaseId,e)}function rm(r){let e=tm(r);return e.length===4?oe.emptyPath():im(e)}function Eu(r){return new oe(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function im(r){return K(r.length>4&&r.get(4)==="documents"),r.popFirst(5)}function zf(r,e,t){return{name:uo(r,e),fields:t.value.mapValue.fields}}function Xv(r,e,t){let n=wn(r,e.name),i=Be(e.updateTime),s=e.createTime?Be(e.createTime):W.min(),o=new We({mapValue:{fields:e.fields}}),c=Ce.newFoundDocument(n,i,s,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function Zv(r,e){let t;if("targetChange"in e){e.targetChange;let n=function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:z()}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(h,f){return h.useProto3Json?(K(f===void 0||typeof f=="string"),ve.fromBase64String(f||"")):(K(f===void 0||f instanceof Buffer||f instanceof Uint8Array),ve.fromUint8Array(f||new Uint8Array))}(r,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(h){let f=h.code===void 0?N.UNKNOWN:Zp(h.code);return new F(f,h.message||"")}(o);t=new ao(n,i,s,c||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let i=wn(r,n.document.name),s=Be(n.document.updateTime),o=n.document.createTime?Be(n.document.createTime):W.min(),c=new We({mapValue:{fields:n.document.fields}}),u=Ce.newFoundDocument(i,s,o,c),h=n.targetIds||[],f=n.removedTargetIds||[];t=new ir(h,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let i=wn(r,n.document),s=n.readTime?Be(n.readTime):W.min(),o=Ce.newNoDocument(i,s),c=n.removedTargetIds||[];t=new ir([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let i=wn(r,n.document),s=n.removedTargetIds||[];t=new ir([],s,i,null)}else{if(!("filter"in e))return z();{e.filter;let n=e.filter;n.targetId;let{count:i=0,unchangedNames:s}=n,o=new gu(i,s),c=n.targetId;t=new oo(c,o)}}return t}function lo(r,e){let t;if(e instanceof Qt)t={update:zf(r,e.key,e.value)};else if(e instanceof yr)t={delete:uo(r,e.key)};else if(e instanceof gt)t={update:zf(r,e.key,e.data),updateMask:sw(e.fieldMask)};else{if(!(e instanceof so))return z();t={verify:uo(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>function(s,o){let c=o.transform;if(c instanceof bn)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Wt)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Ht)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof An)return{fieldPath:o.field.canonicalString(),increment:c.Pe};throw z()}(0,n))),e.precondition.isNone||(t.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:Yv(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:z()}(r,e.precondition)),t}function Tu(r,e){let t=e.currentDocument?function(s){return s.updateTime!==void 0?Ze.updateTime(Be(s.updateTime)):s.exists!==void 0?Ze.exists(s.exists):Ze.none()}(e.currentDocument):Ze.none(),n=e.updateTransforms?e.updateTransforms.map(i=>function(o,c){let u=null;if("setToServerValue"in c)K(c.setToServerValue==="REQUEST_TIME"),u=new bn;else if("appendMissingElements"in c){let f=c.appendMissingElements.values||[];u=new Wt(f)}else if("removeAllFromArray"in c){let f=c.removeAllFromArray.values||[];u=new Ht(f)}else"increment"in c?u=new An(o,c.increment):z();let h=Te.fromServerFormat(c.fieldPath);return new fu(h,u)}(r,i)):[];if(e.update){e.update.name;let i=wn(r,e.update.name),s=new We({mapValue:{fields:e.update.fields}});if(e.updateMask){let o=function(u){let h=u.fieldPaths||[];return new at(h.map(f=>Te.fromServerFormat(f)))}(e.updateMask);return new gt(i,s,o,t,n)}return new Qt(i,s,t,n)}if(e.delete){let i=wn(r,e.delete);return new yr(i,t)}if(e.verify){let i=wn(r,e.verify);return new so(i,t)}return z()}function ew(r,e){return r&&r.length>0?(K(e!==void 0),r.map(t=>function(i,s){let o=i.updateTime?Be(i.updateTime):Be(s);return o.isEqual(W.min())&&(o=Be(s)),new pu(o,i.transformResults||[])}(t,e))):[]}function sm(r,e){return{documents:[nm(r,e.path)]}}function om(r,e){let t={structuredQuery:{}},n=e.path,i;e.collectionGroup!==null?(i=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=nm(r,i);let s=function(h){if(h.length!==0)return um(ie.create(h,"and"))}(e.filters);s&&(t.structuredQuery.where=s);let o=function(h){if(h.length!==0)return h.map(f=>function(v){return{field:Zn(v.field),direction:nw(v.dir)}}(f))}(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=wu(r,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(h){return{before:h.inclusive,values:h.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(h){return{before:!h.inclusive,values:h.position}}(e.endAt)),{_t:t,parent:i}}function am(r){let e=rm(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,i=null;if(n>0){K(n===1);let f=t.from[0];f.allDescendants?i=f.collectionId:e=e.child(f.collectionId)}let s=[];t.where&&(s=function(m){let v=cm(m);return v instanceof ie&&Fl(v)?v.getFilters():[v]}(t.where));let o=[];t.orderBy&&(o=function(m){return m.map(v=>function(R){return new dr(er(R.field),function(P){switch(P){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(R.direction))}(v))}(t.orderBy));let c=null;t.limit&&(c=function(m){let v;return v=typeof m=="object"?m.value:m,Go(v)?null:v}(t.limit));let u=null;t.startAt&&(u=function(m){let v=!!m.before,b=m.values||[];return new Kt(b,v)}(t.startAt));let h=null;return t.endAt&&(h=function(m){let v=!m.before,b=m.values||[];return new Kt(b,v)}(t.endAt)),Up(e,i,o,s,c,"F",u,h)}function tw(r,e){let t=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return z()}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function cm(r){return r.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=er(t.unaryFilter.field);return Z.create(n,"==",{doubleValue:NaN});case"IS_NULL":let i=er(t.unaryFilter.field);return Z.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=er(t.unaryFilter.field);return Z.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=er(t.unaryFilter.field);return Z.create(o,"!=",{nullValue:"NULL_VALUE"});default:return z()}}(r):r.fieldFilter!==void 0?function(t){return Z.create(er(t.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return z()}}(t.fieldFilter.op),t.fieldFilter.value)}(r):r.compositeFilter!==void 0?function(t){return ie.create(t.compositeFilter.filters.map(n=>cm(n)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return z()}}(t.compositeFilter.op))}(r):z()}function nw(r){return Hv[r]}function rw(r){return Qv[r]}function iw(r){return Jv[r]}function Zn(r){return{fieldPath:r.canonicalString()}}function er(r){return Te.fromServerFormat(r.fieldPath)}function um(r){return r instanceof Z?function(t){if(t.op==="=="){if(Rf(t.value))return{unaryFilter:{field:Zn(t.field),op:"IS_NAN"}};if(Sf(t.value))return{unaryFilter:{field:Zn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Rf(t.value))return{unaryFilter:{field:Zn(t.field),op:"IS_NOT_NAN"}};if(Sf(t.value))return{unaryFilter:{field:Zn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Zn(t.field),op:rw(t.op),value:t.value}}}(r):r instanceof ie?function(t){let n=t.getFilters().map(i=>um(i));return n.length===1?n[0]:{compositeFilter:{op:iw(t.op),filters:n}}}(r):z()}function sw(r){let e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function lm(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}var vr=class r{constructor(e,t,n,i,s=W.min(),o=W.min(),c=ve.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var ho=class{constructor(e){this.ct=e}};function ow(r,e){let t;if(e.document)t=Xv(r.ct,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=B.fromSegments(e.noDocument.path),i=Rn(e.noDocument.readTime);t=Ce.newNoDocument(n,i),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return z();{let n=B.fromSegments(e.unknownDocument.path),i=Rn(e.unknownDocument.version);t=Ce.newUnknownDocument(n,i)}}return e.readTime&&t.setReadTime(function(i){let s=new me(i[0],i[1]);return W.fromTimestamp(s)}(e.readTime)),t}function Gf(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:fo(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=function(s,o){return{name:uo(s,o.key),fields:o.data.value.mapValue.fields,updateTime:_r(s,o.version.toTimestamp()),createTime:_r(s,o.createTime.toTimestamp())}}(r.ct,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:Sn(e.version)};else{if(!e.isUnknownDocument())return z();n.unknownDocument={path:t.path.toArray(),version:Sn(e.version)}}return n}function fo(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function Sn(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Rn(r){let e=new me(r.seconds,r.nanoseconds);return W.fromTimestamp(e)}function pn(r,e){let t=(e.baseMutations||[]).map(s=>Tu(r.ct,s));for(let s=0;s<e.mutations.length-1;++s){let o=e.mutations[s];if(s+1<e.mutations.length&&e.mutations[s+1].transform!==void 0){let c=e.mutations[s+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(s+1,1),++s}}let n=e.mutations.map(s=>Tu(r.ct,s)),i=me.fromMillis(e.localWriteTimeMs);return new Ri(e.batchId,i,t,n)}function pi(r){let e=Rn(r.readTime),t=r.lastLimboFreeSnapshotVersion!==void 0?Rn(r.lastLimboFreeSnapshotVersion):W.min(),n;return n=function(s){return s.documents!==void 0}(r.query)?function(s){return K(s.documents.length===1),Je(ji(rm(s.documents[0])))}(r.query):function(s){return Je(am(s))}(r.query),new vr(n,r.targetId,"TargetPurposeListen",r.lastListenSequenceNumber,e,t,ve.fromBase64String(r.resumeToken))}function hm(r,e){let t=Sn(e.snapshotVersion),n=Sn(e.lastLimboFreeSnapshotVersion),i;i=ro(e.target)?sm(r.ct,e.target):om(r.ct,e.target)._t;let s=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Tn(e.target),readTime:t,resumeToken:s,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:i}}function dm(r){let e=am({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?du(e,e.limit,"L"):e}function Lc(r,e){return new Pi(e.largestBatchId,Tu(r.ct,e.overlayMutation))}function Kf(r,e){let t=e.path.lastSegment();return[r,Ue(e.path.popLast()),t]}function Wf(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:Sn(n.readTime),documentKey:Ue(n.documentKey.path),largestBatchId:n.largestBatchId}}var bu=class{getBundleMetadata(e,t){return Hf(e).get(t).next(n=>{if(n)return function(s){return{id:s.bundleId,createTime:Rn(s.createTime),version:s.version}}(n)})}saveBundleMetadata(e,t){return Hf(e).put(function(i){return{bundleId:i.id,createTime:Sn(Be(i.createTime)),version:i.version}}(t))}getNamedQuery(e,t){return Qf(e).get(t).next(n=>{if(n)return function(s){return{name:s.name,query:dm(s.bundledQuery),readTime:Rn(s.readTime)}}(n)})}saveNamedQuery(e,t){return Qf(e).put(function(i){return{name:i.name,readTime:Sn(Be(i.readTime)),bundledQuery:i.bundledQuery}}(t))}};function Hf(r){return be(r,"bundles")}function Qf(r){return be(r,"namedQueries")}var po=class r{constructor(e,t){this.serializer=e,this.userId=t}static lt(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return ui(e).get(Kf(this.userId,t)).next(n=>n?Lc(this.serializer,n):null)}getOverlays(e,t){let n=dt();return S.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&n.set(i,s)})).next(()=>n)}saveOverlays(e,t,n){let i=[];return n.forEach((s,o)=>{let c=new Pi(t,o);i.push(this.ht(e,c))}),S.waitFor(i)}removeOverlaysForBatchId(e,t,n){let i=new Set;t.forEach(o=>i.add(Ue(o.getCollectionPath())));let s=[];return i.forEach(o=>{let c=IDBKeyRange.bound([this.userId,o,n],[this.userId,o,n+1],!1,!0);s.push(ui(e).j("collectionPathOverlayIndex",c))}),S.waitFor(s)}getOverlaysForCollection(e,t,n){let i=dt(),s=Ue(t),o=IDBKeyRange.bound([this.userId,s,n],[this.userId,s,Number.POSITIVE_INFINITY],!0);return ui(e).U("collectionPathOverlayIndex",o).next(c=>{for(let u of c){let h=Lc(this.serializer,u);i.set(h.getKey(),h)}return i})}getOverlaysForCollectionGroup(e,t,n,i){let s=dt(),o,c=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return ui(e).J({index:"collectionGroupOverlayIndex",range:c},(u,h,f)=>{let m=Lc(this.serializer,h);s.size()<i||m.largestBatchId===o?(s.set(m.getKey(),m),o=m.largestBatchId):f.done()}).next(()=>s)}ht(e,t){return ui(e).put(function(i,s,o){let[c,u,h]=Kf(s,o.mutation.key);return{userId:s,collectionPath:u,documentId:h,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:lo(i.ct,o.mutation)}}(this.serializer,this.userId,t))}};function ui(r){return be(r,"documentOverlays")}var Au=class{Pt(e){return be(e,"globals")}getSessionToken(e){return this.Pt(e).get("sessionToken").next(t=>{let n=t==null?void 0:t.value;return n?ve.fromUint8Array(n):ve.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Pt(e).put({name:"sessionToken",value:t.toUint8Array()})}};var St=class{constructor(){}It(e,t){this.Tt(e,t),t.Et()}Tt(e,t){if("nullValue"in e)this.dt(t,5);else if("booleanValue"in e)this.dt(t,10),t.At(e.booleanValue?1:0);else if("integerValue"in e)this.dt(t,15),t.At(he(e.integerValue));else if("doubleValue"in e){let n=he(e.doubleValue);isNaN(n)?this.dt(t,13):(this.dt(t,15),Ei(n)?t.At(0):t.At(n))}else if("timestampValue"in e){let n=e.timestampValue;this.dt(t,20),typeof n=="string"&&(n=Rt(n)),t.Rt(`${n.seconds||""}`),t.At(n.nanos||0)}else if("stringValue"in e)this.Vt(e.stringValue,t),this.ft(t);else if("bytesValue"in e)this.dt(t,30),t.gt(zt(e.bytesValue)),this.ft(t);else if("referenceValue"in e)this.yt(e.referenceValue,t);else if("geoPointValue"in e){let n=e.geoPointValue;this.dt(t,45),t.At(n.latitude||0),t.At(n.longitude||0)}else"mapValue"in e?Dp(e)?this.dt(t,Number.MAX_SAFE_INTEGER):Ko(e)?this.wt(e.mapValue,t):(this.St(e.mapValue,t),this.ft(t)):"arrayValue"in e?(this.bt(e.arrayValue,t),this.ft(t)):z()}Vt(e,t){this.dt(t,25),this.Dt(e,t)}Dt(e,t){t.Rt(e)}St(e,t){let n=e.fields||{};this.dt(t,55);for(let i of Object.keys(n))this.Vt(i,t),this.Tt(n[i],t)}wt(e,t){var n,i;let s=e.fields||{};this.dt(t,53);let o="value",c=((i=(n=s[o].arrayValue)===null||n===void 0?void 0:n.values)===null||i===void 0?void 0:i.length)||0;this.dt(t,15),t.At(he(c)),this.Vt(o,t),this.Tt(s[o],t)}bt(e,t){let n=e.values||[];this.dt(t,50);for(let i of n)this.Tt(i,t)}yt(e,t){this.dt(t,37),B.fromName(e).path.forEach(n=>{this.dt(t,60),this.Dt(n,t)})}dt(e,t){e.At(t)}ft(e){e.At(2)}};St.vt=new St;function aw(r){if(r===0)return 8;let e=0;return!(r>>4)&&(e+=4,r<<=4),!(r>>6)&&(e+=2,r<<=2),!(r>>7)&&(e+=1),e}function Jf(r){let e=64-function(n){let i=0;for(let s=0;s<8;++s){let o=aw(255&n[s]);if(i+=o,o!==8)break}return i}(r);return Math.ceil(e/8)}var Su=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Ct(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Ft(n.value),n=t.next();this.Mt()}xt(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Ot(n.value),n=t.next();this.Nt()}Lt(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Ft(n);else if(n<2048)this.Ft(960|n>>>6),this.Ft(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Ft(480|n>>>12),this.Ft(128|63&n>>>6),this.Ft(128|63&n);else{let i=t.codePointAt(0);this.Ft(240|i>>>18),this.Ft(128|63&i>>>12),this.Ft(128|63&i>>>6),this.Ft(128|63&i)}}this.Mt()}Bt(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Ot(n);else if(n<2048)this.Ot(960|n>>>6),this.Ot(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Ot(480|n>>>12),this.Ot(128|63&n>>>6),this.Ot(128|63&n);else{let i=t.codePointAt(0);this.Ot(240|i>>>18),this.Ot(128|63&i>>>12),this.Ot(128|63&i>>>6),this.Ot(128|63&i)}}this.Nt()}kt(e){let t=this.qt(e),n=Jf(t);this.Qt(1+n),this.buffer[this.position++]=255&n;for(let i=t.length-n;i<t.length;++i)this.buffer[this.position++]=255&t[i]}Kt(e){let t=this.qt(e),n=Jf(t);this.Qt(1+n),this.buffer[this.position++]=~(255&n);for(let i=t.length-n;i<t.length;++i)this.buffer[this.position++]=~(255&t[i])}$t(){this.Ut(255),this.Ut(255)}Wt(){this.Gt(255),this.Gt(255)}reset(){this.position=0}seed(e){this.Qt(e.length),this.buffer.set(e,this.position),this.position+=e.length}zt(){return this.buffer.slice(0,this.position)}qt(e){let t=function(s){let o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,s,!1),new Uint8Array(o.buffer)}(e),n=(128&t[0])!=0;t[0]^=n?255:128;for(let i=1;i<t.length;++i)t[i]^=n?255:0;return t}Ft(e){let t=255&e;t===0?(this.Ut(0),this.Ut(255)):t===255?(this.Ut(255),this.Ut(0)):this.Ut(t)}Ot(e){let t=255&e;t===0?(this.Gt(0),this.Gt(255)):t===255?(this.Gt(255),this.Gt(0)):this.Gt(e)}Mt(){this.Ut(0),this.Ut(1)}Nt(){this.Gt(0),this.Gt(1)}Ut(e){this.Qt(1),this.buffer[this.position++]=e}Gt(e){this.Qt(1),this.buffer[this.position++]=~e}Qt(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let i=new Uint8Array(n);i.set(this.buffer),this.buffer=i}},Ru=class{constructor(e){this.jt=e}gt(e){this.jt.Ct(e)}Rt(e){this.jt.Lt(e)}At(e){this.jt.kt(e)}Et(){this.jt.$t()}},Pu=class{constructor(e){this.jt=e}gt(e){this.jt.xt(e)}Rt(e){this.jt.Bt(e)}At(e){this.jt.Kt(e)}Et(){this.jt.Wt()}},mn=class{constructor(){this.jt=new Su,this.Ht=new Ru(this.jt),this.Jt=new Pu(this.jt)}seed(e){this.jt.seed(e)}Yt(e){return e===0?this.Ht:this.Jt}zt(){return this.jt.zt()}reset(){this.jt.reset()}};var gn=class r{constructor(e,t,n,i){this.indexId=e,this.documentKey=t,this.arrayValue=n,this.directionalValue=i}Zt(){let e=this.directionalValue.length,t=e===0||this.directionalValue[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.directionalValue,0),t!==e?n.set([0],this.directionalValue.length):++n[n.length-1],new r(this.indexId,this.documentKey,this.arrayValue,n)}};function Ut(r,e){let t=r.indexId-e.indexId;return t!==0?t:(t=Yf(r.arrayValue,e.arrayValue),t!==0?t:(t=Yf(r.directionalValue,e.directionalValue),t!==0?t:B.comparator(r.documentKey,e.documentKey)))}function Yf(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}var mo=class{constructor(e){this.Xt=new ae((t,n)=>Te.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.en=e.orderBy,this.tn=[];for(let t of e.filters){let n=t;n.isInequality()?this.Xt=this.Xt.add(n):this.tn.push(n)}}get nn(){return this.Xt.size>1}rn(e){if(K(e.collectionGroup===this.collectionId),this.nn)return!1;let t=Hc(e);if(t!==void 0&&!this.sn(t))return!1;let n=dn(e),i=new Set,s=0,o=0;for(;s<n.length&&this.sn(n[s]);++s)i=i.add(n[s].fieldPath.canonicalString());if(s===n.length)return!0;if(this.Xt.size>0){let c=this.Xt.getIterator().getNext();if(!i.has(c.field.canonicalString())){let u=n[s];if(!this.on(c,u)||!this._n(this.en[o++],u))return!1}++s}for(;s<n.length;++s){let c=n[s];if(o>=this.en.length||!this._n(this.en[o++],c))return!1}return!0}an(){if(this.nn)return null;let e=new ae(Te.comparator),t=[];for(let n of this.tn)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new rr(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new rr(n.field,0))}for(let n of this.en)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new rr(n.field,n.dir==="asc"?0:1)));return new cr(cr.UNKNOWN_ID,this.collectionId,t,Ii.empty())}sn(e){for(let t of this.tn)if(this.on(t,e))return!0;return!1}on(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}_n(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};function fm(r){var e,t;if(K(r instanceof Z||r instanceof ie),r instanceof Z){if(r instanceof no){let i=((t=(e=r.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map(s=>Z.create(r.field,"==",s)))||[];return ie.create(i,"or")}return r}let n=r.filters.map(i=>fm(i));return ie.create(n,r.op)}function cw(r){if(r.getFilters().length===0)return[];let e=Du(fm(r));return K(pm(e)),Cu(e)||ku(e)?[e]:e.getFilters()}function Cu(r){return r instanceof Z}function ku(r){return r instanceof ie&&Fl(r)}function pm(r){return Cu(r)||ku(r)||function(t){if(t instanceof ie&&nu(t)){for(let n of t.getFilters())if(!Cu(n)&&!ku(n))return!1;return!0}return!1}(r)}function Du(r){if(K(r instanceof Z||r instanceof ie),r instanceof Z)return r;if(r.filters.length===1)return Du(r.filters[0]);let e=r.filters.map(n=>Du(n)),t=ie.create(e,r.op);return t=go(t),pm(t)?t:(K(t instanceof ie),K(fr(t)),K(t.filters.length>1),t.filters.reduce((n,i)=>$l(n,i)))}function $l(r,e){let t;return K(r instanceof Z||r instanceof ie),K(e instanceof Z||e instanceof ie),t=r instanceof Z?e instanceof Z?function(i,s){return ie.create([i,s],"and")}(r,e):Xf(r,e):e instanceof Z?Xf(e,r):function(i,s){if(K(i.filters.length>0&&s.filters.length>0),fr(i)&&fr(s))return Lp(i,s.getFilters());let o=nu(i)?i:s,c=nu(i)?s:i,u=o.filters.map(h=>$l(h,c));return ie.create(u,"or")}(r,e),go(t)}function Xf(r,e){if(fr(e))return Lp(e,r.getFilters());{let t=e.filters.map(n=>$l(r,n));return ie.create(t,"or")}}function go(r){if(K(r instanceof Z||r instanceof ie),r instanceof Z)return r;let e=r.getFilters();if(e.length===1)return go(e[0]);if(Op(r))return r;let t=e.map(i=>go(i)),n=[];return t.forEach(i=>{i instanceof Z?n.push(i):i instanceof ie&&(i.op===r.op?n.push(...i.filters):n.push(i))}),n.length===1?n[0]:ie.create(n,r.op)}var Nu=class{constructor(){this.un=new Di}addToCollectionParentIndex(e,t){return this.un.add(t),S.resolve()}getCollectionParents(e,t){return S.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return S.resolve()}deleteFieldIndex(e,t){return S.resolve()}deleteAllFieldIndexes(e){return S.resolve()}createTargetIndexes(e,t){return S.resolve()}getDocumentsMatchingTarget(e,t){return S.resolve(null)}getIndexType(e,t){return S.resolve(0)}getFieldIndexes(e,t){return S.resolve([])}getNextCollectionGroupToUpdate(e){return S.resolve(null)}getMinOffset(e,t){return S.resolve(tt.min())}getMinOffsetFromCollectionGroup(e,t){return S.resolve(tt.min())}updateCollectionGroup(e,t,n){return S.resolve()}updateIndexEntries(e,t){return S.resolve()}},Di=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),i=this.index[t]||new ae(oe.comparator),s=!i.has(n);return this.index[t]=i.add(n),s}has(e){let t=e.lastSegment(),n=e.popLast(),i=this.index[t];return i&&i.has(n)}getEntries(e){return(this.index[e]||new ae(oe.comparator)).toArray()}};var Us=new Uint8Array(0),xu=class{constructor(e,t){this.databaseId=t,this.cn=new Di,this.ln=new mt(n=>Tn(n),(n,i)=>$i(n,i)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.cn.has(t)){let n=t.lastSegment(),i=t.popLast();e.addOnCommittedListener(()=>{this.cn.add(t)});let s={collectionId:n,parent:Ue(i)};return Zf(e).put(s)}return S.resolve()}getCollectionParents(e,t){let n=[],i=IDBKeyRange.bound([t,""],[wp(t),""],!1,!0);return Zf(e).U(i).next(s=>{for(let o of s){if(o.collectionId!==t)break;n.push(ht(o.parent))}return n})}addFieldIndex(e,t){let n=li(e),i=function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map(u=>[u.fieldPath.canonicalString(),u.kind])}}(t);delete i.indexId;let s=n.add(i);if(t.indexState){let o=Qn(e);return s.next(c=>{o.put(Wf(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return s.next()}deleteFieldIndex(e,t){let n=li(e),i=Qn(e),s=Hn(e);return n.delete(t.indexId).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=li(e),n=Hn(e),i=Qn(e);return t.j().next(()=>n.j()).next(()=>i.j())}createTargetIndexes(e,t){return S.forEach(this.hn(t),n=>this.getIndexType(e,n).next(i=>{if(i===0||i===1){let s=new mo(n).an();if(s!=null)return this.addFieldIndex(e,s)}}))}getDocumentsMatchingTarget(e,t){let n=Hn(e),i=!0,s=new Map;return S.forEach(this.hn(t),o=>this.Pn(e,o).next(c=>{i&&(i=!!c),s.set(o,c)})).next(()=>{if(i){let o=Y(),c=[];return S.forEach(s,(u,h)=>{x("IndexedDbIndexManager",`Using index ${function(U){return`id=${U.indexId}|cg=${U.collectionGroup}|f=${U.fields.map(O=>`${O.fieldPath}:${O.kind}`).join(",")}`}(u)} to execute ${Tn(t)}`);let f=function(U,O){let q=Hc(O);if(q===void 0)return null;for(let G of io(U,q.fieldPath))switch(G.op){case"array-contains-any":return G.value.arrayValue.values||[];case"array-contains":return[G.value]}return null}(h,u),m=function(U,O){let q=new Map;for(let G of dn(O))for(let E of io(U,G.fieldPath))switch(E.op){case"==":case"in":q.set(G.fieldPath.canonicalString(),E.value);break;case"not-in":case"!=":return q.set(G.fieldPath.canonicalString(),E.value),Array.from(q.values())}return null}(h,u),v=function(U,O){let q=[],G=!0;for(let E of dn(O)){let g=E.kind===0?Nf(U,E.fieldPath,U.startAt):xf(U,E.fieldPath,U.startAt);q.push(g.value),G&&(G=g.inclusive)}return new Kt(q,G)}(h,u),b=function(U,O){let q=[],G=!0;for(let E of dn(O)){let g=E.kind===0?xf(U,E.fieldPath,U.endAt):Nf(U,E.fieldPath,U.endAt);q.push(g.value),G&&(G=g.inclusive)}return new Kt(q,G)}(h,u),R=this.In(u,h,v),k=this.In(u,h,b),P=this.Tn(u,h,m),L=this.En(u.indexId,f,R,v.inclusive,k,b.inclusive,P);return S.forEach(L,j=>n.G(j,t.limit).next(U=>{U.forEach(O=>{let q=B.fromSegments(O.documentKey);o.has(q)||(o=o.add(q),c.push(q))})}))}).next(()=>c)}return S.resolve(null)})}hn(e){let t=this.ln.get(e);return t||(e.filters.length===0?t=[e]:t=cw(ie.create(e.filters,"and")).map(n=>hu(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.ln.set(e,t),t)}En(e,t,n,i,s,o,c){let u=(t!=null?t.length:1)*Math.max(n.length,s.length),h=u/(t!=null?t.length:1),f=[];for(let m=0;m<u;++m){let v=t?this.dn(t[m/h]):Us,b=this.An(e,v,n[m%h],i),R=this.Rn(e,v,s[m%h],o),k=c.map(P=>this.An(e,v,P,!0));f.push(...this.createRange(b,R,k))}return f}An(e,t,n,i){let s=new gn(e,B.empty(),t,n);return i?s:s.Zt()}Rn(e,t,n,i){let s=new gn(e,B.empty(),t,n);return i?s.Zt():s}Pn(e,t){let n=new mo(t),i=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,i).next(s=>{let o=null;for(let c of s)n.rn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o})}getIndexType(e,t){let n=2,i=this.hn(t);return S.forEach(i,s=>this.Pn(e,s).next(o=>{o?n!==0&&o.fields.length<function(u){let h=new ae(Te.comparator),f=!1;for(let m of u.filters)for(let v of m.getFlattenedFilters())v.field.isKeyField()||(v.op==="array-contains"||v.op==="array-contains-any"?f=!0:h=h.add(v.field));for(let m of u.orderBy)m.field.isKeyField()||(h=h.add(m.field));return h.size+(f?1:0)}(s)&&(n=1):n=0})).next(()=>function(o){return o.limit!==null}(t)&&i.length>1&&n===2?1:n)}Vn(e,t){let n=new mn;for(let i of dn(e)){let s=t.data.field(i.fieldPath);if(s==null)return null;let o=n.Yt(i.kind);St.vt.It(s,o)}return n.zt()}dn(e){let t=new mn;return St.vt.It(e,t.Yt(0)),t.zt()}mn(e,t){let n=new mn;return St.vt.It(Ml(this.databaseId,t),n.Yt(function(s){let o=dn(s);return o.length===0?0:o[o.length-1].kind}(e))),n.zt()}Tn(e,t,n){if(n===null)return[];let i=[];i.push(new mn);let s=0;for(let o of dn(e)){let c=n[s++];for(let u of i)if(this.fn(t,o.fieldPath)&&Si(c))i=this.gn(i,o,c);else{let h=u.Yt(o.kind);St.vt.It(c,h)}}return this.pn(i)}In(e,t,n){return this.Tn(e,t,n.position)}pn(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].zt();return t}gn(e,t,n){let i=[...e],s=[];for(let o of n.arrayValue.values||[])for(let c of i){let u=new mn;u.seed(c.zt()),St.vt.It(o,u.Yt(t.kind)),s.push(u)}return s}fn(e,t){return!!e.filters.find(n=>n instanceof Z&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){let n=li(e),i=Qn(e);return(t?n.U("collectionGroupIndex",IDBKeyRange.bound(t,t)):n.U()).next(s=>{let o=[];return S.forEach(s,c=>i.get([c.indexId,this.uid]).next(u=>{o.push(function(f,m){let v=m?new Ii(m.sequenceNumber,new tt(Rn(m.readTime),new B(ht(m.documentKey)),m.largestBatchId)):Ii.empty(),b=f.fields.map(([R,k])=>new rr(Te.fromServerFormat(R),k));return new cr(f.indexId,f.collectionGroup,b,v)}(c,u))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,i)=>{let s=n.indexState.sequenceNumber-i.indexState.sequenceNumber;return s!==0?s:J(n.collectionGroup,i.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){let i=li(e),s=Qn(e);return this.yn(e).next(o=>i.U("collectionGroupIndex",IDBKeyRange.bound(t,t)).next(c=>S.forEach(c,u=>s.put(Wf(u.indexId,this.uid,o,n)))))}updateIndexEntries(e,t){let n=new Map;return S.forEach(t,(i,s)=>{let o=n.get(i.collectionGroup);return(o?S.resolve(o):this.getFieldIndexes(e,i.collectionGroup)).next(c=>(n.set(i.collectionGroup,c),S.forEach(c,u=>this.wn(e,i,u).next(h=>{let f=this.Sn(s,u);return h.isEqual(f)?S.resolve():this.bn(e,s,u,h,f)}))))})}Dn(e,t,n,i){return Hn(e).put({indexId:i.indexId,uid:this.uid,arrayValue:i.arrayValue,directionalValue:i.directionalValue,orderedDocumentKey:this.mn(n,t.key),documentKey:t.key.path.toArray()})}vn(e,t,n,i){return Hn(e).delete([i.indexId,this.uid,i.arrayValue,i.directionalValue,this.mn(n,t.key),t.key.path.toArray()])}wn(e,t,n){let i=Hn(e),s=new ae(Ut);return i.J({index:"documentKeyIndex",range:IDBKeyRange.only([n.indexId,this.uid,this.mn(n,t)])},(o,c)=>{s=s.add(new gn(n.indexId,t,c.arrayValue,c.directionalValue))}).next(()=>s)}Sn(e,t){let n=new ae(Ut),i=this.Vn(t,e);if(i==null)return n;let s=Hc(t);if(s!=null){let o=e.data.field(s.fieldPath);if(Si(o))for(let c of o.arrayValue.values||[])n=n.add(new gn(t.indexId,e.key,this.dn(c),i))}else n=n.add(new gn(t.indexId,e.key,Us,i));return n}bn(e,t,n,i,s){x("IndexedDbIndexManager","Updating index entries for document '%s'",t.key);let o=[];return function(u,h,f,m,v){let b=u.getIterator(),R=h.getIterator(),k=Wn(b),P=Wn(R);for(;k||P;){let L=!1,j=!1;if(k&&P){let U=f(k,P);U<0?j=!0:U>0&&(L=!0)}else k!=null?j=!0:L=!0;L?(m(P),P=Wn(R)):j?(v(k),k=Wn(b)):(k=Wn(b),P=Wn(R))}}(i,s,Ut,c=>{o.push(this.Dn(e,t,n,c))},c=>{o.push(this.vn(e,t,n,c))}),S.waitFor(o)}yn(e){let t=1;return Qn(e).J({index:"sequenceNumberIndex",reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,i,s)=>{s.done(),t=i.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((o,c)=>Ut(o,c)).filter((o,c,u)=>!c||Ut(o,u[c-1])!==0);let i=[];i.push(e);for(let o of n){let c=Ut(o,e),u=Ut(o,t);if(c===0)i[0]=e.Zt();else if(c>0&&u<0)i.push(o),i.push(o.Zt());else if(u>0)break}i.push(t);let s=[];for(let o=0;o<i.length;o+=2){if(this.Cn(i[o],i[o+1]))return[];let c=[i[o].indexId,this.uid,i[o].arrayValue,i[o].directionalValue,Us,[]],u=[i[o+1].indexId,this.uid,i[o+1].arrayValue,i[o+1].directionalValue,Us,[]];s.push(IDBKeyRange.bound(c,u))}return s}Cn(e,t){return Ut(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(ep)}getMinOffset(e,t){return S.mapArray(this.hn(t),n=>this.Pn(e,n).next(i=>i||z())).next(ep)}};function Zf(r){return be(r,"collectionParents")}function Hn(r){return be(r,"indexEntries")}function li(r){return be(r,"indexConfiguration")}function Qn(r){return be(r,"indexState")}function ep(r){K(r.length!==0);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let i=r[n].indexState.offset;Nl(i,e)<0&&(e=i),t<i.largestBatchId&&(t=i.largestBatchId)}return new tt(e.readTime,e.documentKey,t)}var tp={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Xe=class r{constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}};function mm(r,e,t){let n=r.store("mutations"),i=r.store("documentMutations"),s=[],o=IDBKeyRange.only(t.batchId),c=0,u=n.J({range:o},(f,m,v)=>(c++,v.delete()));s.push(u.next(()=>{K(c===1)}));let h=[];for(let f of t.mutations){let m=Sp(e,f.key.path,t.batchId);s.push(i.delete(m)),h.push(f.key)}return S.waitFor(s).next(()=>h)}function yo(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw z();e=r.noDocument}return JSON.stringify(e).length}Xe.DEFAULT_COLLECTION_PERCENTILE=10,Xe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Xe.DEFAULT=new Xe(41943040,Xe.DEFAULT_COLLECTION_PERCENTILE,Xe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Xe.DISABLED=new Xe(-1,0,0);var _o=class r{constructor(e,t,n,i){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=i,this.Fn={}}static lt(e,t,n,i){K(e.uid!=="");let s=e.isAuthenticated()?e.uid:"";return new r(s,t,n,i)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Bt(e).J({index:"userMutationsIndex",range:n},(i,s,o)=>{t=!1,o.done()}).next(()=>t)}addMutationBatch(e,t,n,i){let s=tr(e),o=Bt(e);return o.add({}).next(c=>{K(typeof c=="number");let u=new Ri(c,t,n,i),h=function(b,R,k){let P=k.baseMutations.map(j=>lo(b.ct,j)),L=k.mutations.map(j=>lo(b.ct,j));return{userId:R,batchId:k.batchId,localWriteTimeMs:k.localWriteTime.toMillis(),baseMutations:P,mutations:L}}(this.serializer,this.userId,u),f=[],m=new ae((v,b)=>J(v.canonicalString(),b.canonicalString()));for(let v of i){let b=Sp(this.userId,v.key.path,c);m=m.add(v.key.path.popLast()),f.push(o.put(h)),f.push(s.put(b,lv))}return m.forEach(v=>{f.push(this.indexManager.addToCollectionParentIndex(e,v))}),e.addOnCommittedListener(()=>{this.Fn[c]=u.keys()}),S.waitFor(f).next(()=>u)})}lookupMutationBatch(e,t){return Bt(e).get(t).next(n=>n?(K(n.userId===this.userId),pn(this.serializer,n)):null)}Mn(e,t){return this.Fn[t]?S.resolve(this.Fn[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){let i=n.keys();return this.Fn[t]=i,i}return null})}getNextMutationBatchAfterBatchId(e,t){let n=t+1,i=IDBKeyRange.lowerBound([this.userId,n]),s=null;return Bt(e).J({index:"userMutationsIndex",range:i},(o,c,u)=>{c.userId===this.userId&&(K(c.batchId>=n),s=pn(this.serializer,c)),u.done()}).next(()=>s)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]),n=-1;return Bt(e).J({index:"userMutationsIndex",range:t,reverse:!0},(i,s,o)=>{n=s.batchId,o.done()}).next(()=>n)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,-1],[this.userId,Number.POSITIVE_INFINITY]);return Bt(e).U("userMutationsIndex",t).next(n=>n.map(i=>pn(this.serializer,i)))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=js(this.userId,t.path),i=IDBKeyRange.lowerBound(n),s=[];return tr(e).J({range:i},(o,c,u)=>{let[h,f,m]=o,v=ht(f);if(h===this.userId&&t.path.isEqual(v))return Bt(e).get(m).next(b=>{if(!b)throw z();K(b.userId===this.userId),s.push(pn(this.serializer,b))});u.done()}).next(()=>s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new ae(J),i=[];return t.forEach(s=>{let o=js(this.userId,s.path),c=IDBKeyRange.lowerBound(o),u=tr(e).J({range:c},(h,f,m)=>{let[v,b,R]=h,k=ht(b);v===this.userId&&s.path.isEqual(k)?n=n.add(R):m.done()});i.push(u)}),S.waitFor(i).next(()=>this.xn(e,n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,i=n.length+1,s=js(this.userId,n),o=IDBKeyRange.lowerBound(s),c=new ae(J);return tr(e).J({range:o},(u,h,f)=>{let[m,v,b]=u,R=ht(v);m===this.userId&&n.isPrefixOf(R)?R.length===i&&(c=c.add(b)):f.done()}).next(()=>this.xn(e,c))}xn(e,t){let n=[],i=[];return t.forEach(s=>{i.push(Bt(e).get(s).next(o=>{if(o===null)throw z();K(o.userId===this.userId),n.push(pn(this.serializer,o))}))}),S.waitFor(i).next(()=>n)}removeMutationBatch(e,t){return mm(e._e,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.On(t.batchId)}),S.forEach(n,i=>this.referenceDelegate.markPotentiallyOrphaned(e,i))))}On(e){delete this.Fn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return S.resolve();let n=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),i=[];return tr(e).J({range:n},(s,o,c)=>{if(s[0]===this.userId){let u=ht(s[1]);i.push(u)}else c.done()}).next(()=>{K(i.length===0)})})}containsKey(e,t){return gm(e,this.userId,t)}Nn(e){return ym(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:-1,lastStreamToken:""})}};function gm(r,e,t){let n=js(e,t.path),i=n[1],s=IDBKeyRange.lowerBound(n),o=!1;return tr(r).J({range:s,H:!0},(c,u,h)=>{let[f,m,v]=c;f===e&&m===i&&(o=!0),h.done()}).next(()=>o)}function Bt(r){return be(r,"mutations")}function tr(r){return be(r,"documentMutations")}function ym(r){return be(r,"mutationQueues")}var wr=class r{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new r(0)}static kn(){return new r(-1)}};var Ou=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.qn(e).next(t=>{let n=new wr(t.highestTargetId);return t.highestTargetId=n.next(),this.Qn(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.qn(e).next(t=>W.fromTimestamp(new me(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.qn(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.qn(e).next(i=>(i.highestListenSequenceNumber=t,n&&(i.lastRemoteSnapshotVersion=n.toTimestamp()),t>i.highestListenSequenceNumber&&(i.highestListenSequenceNumber=t),this.Qn(e,i)))}addTargetData(e,t){return this.Kn(e,t).next(()=>this.qn(e).next(n=>(n.targetCount+=1,this.$n(t,n),this.Qn(e,n))))}updateTargetData(e,t){return this.Kn(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>Jn(e).delete(t.targetId)).next(()=>this.qn(e)).next(n=>(K(n.targetCount>0),n.targetCount-=1,this.Qn(e,n)))}removeTargets(e,t,n){let i=0,s=[];return Jn(e).J((o,c)=>{let u=pi(c);u.sequenceNumber<=t&&n.get(u.targetId)===null&&(i++,s.push(this.removeTargetData(e,u)))}).next(()=>S.waitFor(s)).next(()=>i)}forEachTarget(e,t){return Jn(e).J((n,i)=>{let s=pi(i);t(s)})}qn(e){return np(e).get("targetGlobalKey").next(t=>(K(t!==null),t))}Qn(e,t){return np(e).put("targetGlobalKey",t)}Kn(e,t){return Jn(e).put(hm(this.serializer,t))}$n(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.qn(e).next(t=>t.targetCount)}getTargetData(e,t){let n=Tn(t),i=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),s=null;return Jn(e).J({range:i,index:"queryTargetsIndex"},(o,c,u)=>{let h=pi(c);$i(t,h.target)&&(s=h,u.done())}).next(()=>s)}addMatchingKeys(e,t,n){let i=[],s=qt(e);return t.forEach(o=>{let c=Ue(o.path);i.push(s.put({targetId:n,path:c})),i.push(this.referenceDelegate.addReference(e,n,o))}),S.waitFor(i)}removeMatchingKeys(e,t,n){let i=qt(e);return S.forEach(t,s=>{let o=Ue(s.path);return S.waitFor([i.delete([n,o]),this.referenceDelegate.removeReference(e,n,s)])})}removeMatchingKeysForTargetId(e,t){let n=qt(e),i=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(i)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),i=qt(e),s=Y();return i.J({range:n,H:!0},(o,c,u)=>{let h=ht(o[1]),f=new B(h);s=s.add(f)}).next(()=>s)}containsKey(e,t){let n=Ue(t.path),i=IDBKeyRange.bound([n],[wp(n)],!1,!0),s=0;return qt(e).J({index:"documentTargetsIndex",H:!0,range:i},([o,c],u,h)=>{o!==0&&(s++,h.done())}).next(()=>s>0)}ot(e,t){return Jn(e).get(t).next(n=>n?pi(n):null)}};function Jn(r){return be(r,"targets")}function np(r){return be(r,"targetGlobal")}function qt(r){return be(r,"targetDocuments")}function rp([r,e],[t,n]){let i=J(r,t);return i===0?J(e,n):i}var Vu=class{constructor(e){this.Un=e,this.buffer=new ae(rp),this.Wn=0}Gn(){return++this.Wn}zn(e){let t=[e,this.Gn()];if(this.buffer.size<this.Un)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();rp(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},Lu=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.jn=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Hn(6e4)}stop(){this.jn&&(this.jn.cancel(),this.jn=null)}get started(){return this.jn!==null}Hn(e){x("LruGarbageCollector",`Garbage collection scheduled in ${e}ms`),this.jn=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.jn=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Xt(t)?x("LruGarbageCollector","Ignoring IndexedDB error during garbage collection: ",t):await Yt(t)}await this.Hn(3e5)})}},Mu=class{constructor(e,t){this.Jn=e,this.params=t}calculateTargetCount(e,t){return this.Jn.Yn(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return S.resolve(Ve.oe);let n=new Vu(t);return this.Jn.forEachTarget(e,i=>n.zn(i.sequenceNumber)).next(()=>this.Jn.Zn(e,i=>n.zn(i))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Jn.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Jn.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(x("LruGarbageCollector","Garbage collection skipped; disabled"),S.resolve(tp)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(x("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),tp):this.Xn(e,t))}getCacheSize(e){return this.Jn.getCacheSize(e)}Xn(e,t){let n,i,s,o,c,u,h,f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(m=>(m>this.params.maximumSequenceNumbersToCollect?(x("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),i=this.params.maximumSequenceNumbersToCollect):i=m,o=Date.now(),this.nthSequenceNumber(e,i))).next(m=>(n=m,c=Date.now(),this.removeTargets(e,n,t))).next(m=>(s=m,u=Date.now(),this.removeOrphanedDocuments(e,n))).next(m=>(h=Date.now(),Yn()<=X.DEBUG&&x("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${i} in `+(c-o)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${m} documents in `+(h-u)+`ms
Total Duration: ${h-f}ms`),S.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:m})))}};function uw(r,e){return new Mu(r,e)}var Fu=class{constructor(e,t){this.db=e,this.garbageCollector=uw(this,t)}Yn(e){let t=this.er(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(i=>n+i))}er(e){let t=0;return this.Zn(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Zn(e,t){return this.tr(e,(n,i)=>t(i))}addReference(e,t,n){return Bs(e,n)}removeReference(e,t,n){return Bs(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return Bs(e,t)}nr(e,t){return function(i,s){let o=!1;return ym(i).Y(c=>gm(i,c,s).next(u=>(u&&(o=!0),S.resolve(!u)))).next(()=>o)}(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),i=[],s=0;return this.tr(e,(o,c)=>{if(c<=t){let u=this.nr(e,o).next(h=>{if(!h)return s++,n.getEntry(e,o).next(()=>(n.removeEntry(o,W.min()),qt(e).delete(function(m){return[0,Ue(m.path)]}(o))))});i.push(u)}}).next(()=>S.waitFor(i)).next(()=>n.apply(e)).next(()=>s)}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return Bs(e,t)}tr(e,t){let n=qt(e),i,s=Ve.oe;return n.J({index:"documentTargetsIndex"},([o,c],{path:u,sequenceNumber:h})=>{o===0?(s!==Ve.oe&&t(new B(ht(i)),s),s=h,i=u):s=Ve.oe}).next(()=>{s!==Ve.oe&&t(new B(ht(i)),s)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function Bs(r,e){return qt(r).put(function(n,i){return{targetId:0,path:Ue(n.path),sequenceNumber:i}}(e,r.currentSequenceNumber))}var vo=class{constructor(){this.changes=new mt(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Ce.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?S.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var Uu=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return hn(e).put(n)}removeEntry(e,t,n){return hn(e).delete(function(s,o){let c=s.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],fo(o),c[c.length-1]]}(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.rr(e,n)))}getEntry(e,t){let n=Ce.newInvalidDocument(t);return hn(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(hi(t))},(i,s)=>{n=this.ir(t,s)}).next(()=>n)}sr(e,t){let n={size:0,document:Ce.newInvalidDocument(t)};return hn(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(hi(t))},(i,s)=>{n={document:this.ir(t,s),size:yo(s)}}).next(()=>n)}getEntries(e,t){let n=He();return this._r(e,t,(i,s)=>{let o=this.ir(i,s);n=n.insert(i,o)}).next(()=>n)}ar(e,t){let n=He(),i=new ue(B.comparator);return this._r(e,t,(s,o)=>{let c=this.ir(s,o);n=n.insert(s,c),i=i.insert(s,yo(o))}).next(()=>({documents:n,ur:i}))}_r(e,t,n){if(t.isEmpty())return S.resolve();let i=new ae(op);t.forEach(u=>i=i.add(u));let s=IDBKeyRange.bound(hi(i.first()),hi(i.last())),o=i.getIterator(),c=o.getNext();return hn(e).J({index:"documentKeyIndex",range:s},(u,h,f)=>{let m=B.fromSegments([...h.prefixPath,h.collectionGroup,h.documentId]);for(;c&&op(c,m)<0;)n(c,null),c=o.getNext();c&&c.isEqual(m)&&(n(c,h),c=o.hasNext()?o.getNext():null),c?f.$(hi(c)):f.done()}).next(()=>{for(;c;)n(c,null),c=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,t,n,i,s){let o=t.path,c=[o.popLast().toArray(),o.lastSegment(),fo(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],u=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return hn(e).U(IDBKeyRange.bound(c,u,!0)).next(h=>{s==null||s.incrementDocumentReadCount(h.length);let f=He();for(let m of h){let v=this.ir(B.fromSegments(m.prefixPath.concat(m.collectionGroup,m.documentId)),m);v.isFoundDocument()&&(zi(t,v)||i.has(v.key))&&(f=f.insert(v.key,v))}return f})}getAllFromCollectionGroup(e,t,n,i){let s=He(),o=sp(t,n),c=sp(t,tt.max());return hn(e).J({index:"collectionGroupIndex",range:IDBKeyRange.bound(o,c,!0)},(u,h,f)=>{let m=this.ir(B.fromSegments(h.prefixPath.concat(h.collectionGroup,h.documentId)),h);s=s.insert(m.key,m),s.size===i&&f.done()}).next(()=>s)}newChangeBuffer(e){return new Bu(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return ip(e).get("remoteDocumentGlobalKey").next(t=>(K(!!t),t))}rr(e,t){return ip(e).put("remoteDocumentGlobalKey",t)}ir(e,t){if(t){let n=ow(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(W.min())))return n}return Ce.newInvalidDocument(e)}};function _m(r){return new Uu(r)}var Bu=class extends vo{constructor(e,t){super(),this.cr=e,this.trackRemovals=t,this.lr=new mt(n=>n.toString(),(n,i)=>n.isEqual(i))}applyChanges(e){let t=[],n=0,i=new ae((s,o)=>J(s.canonicalString(),o.canonicalString()));return this.changes.forEach((s,o)=>{let c=this.lr.get(s);if(t.push(this.cr.removeEntry(e,s,c.readTime)),o.isValidDocument()){let u=Gf(this.cr.serializer,o);i=i.add(s.path.popLast());let h=yo(u);n+=h-c.size,t.push(this.cr.addEntry(e,s,u))}else if(n-=c.size,this.trackRemovals){let u=Gf(this.cr.serializer,o.convertToNoDocument(W.min()));t.push(this.cr.addEntry(e,s,u))}}),i.forEach(s=>{t.push(this.cr.indexManager.addToCollectionParentIndex(e,s))}),t.push(this.cr.updateMetadata(e,n)),S.waitFor(t)}getFromCache(e,t){return this.cr.sr(e,t).next(n=>(this.lr.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.cr.ar(e,t).next(({documents:n,ur:i})=>(i.forEach((s,o)=>{this.lr.set(s,{size:o,readTime:n.get(s).readTime})}),n))}};function ip(r){return be(r,"remoteDocumentGlobal")}function hn(r){return be(r,"remoteDocumentsV14")}function hi(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function sp(r,e){let t=e.documentKey.path.toArray();return[r,fo(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function op(r,e){let t=r.path.toArray(),n=e.path.toArray(),i=0;for(let s=0;s<t.length-2&&s<n.length-2;++s)if(i=J(t[s],n[s]),i)return i;return i=J(t.length,n.length),i||(i=J(t[t.length-2],n[n.length-2]),i||J(t[t.length-1],n[n.length-1]))}var qu=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var wo=class{constructor(e,t,n,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=i}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(n=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(n!==null&&_i(n.mutation,i,at.empty(),me.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,Y()).next(()=>n))}getLocalViewOfDocuments(e,t,n=Y()){let i=dt();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,n).next(s=>{let o=fi();return s.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let n=dt();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,Y()))}populateOverlays(e,t,n){let i=[];return n.forEach(s=>{t.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,n,i){let s=He(),o=yi(),c=function(){return yi()}();return t.forEach((u,h)=>{let f=n.get(h.key);i.has(h.key)&&(f===void 0||f.mutation instanceof gt)?s=s.insert(h.key,h):f!==void 0?(o.set(h.key,f.mutation.getFieldMask()),_i(f.mutation,h,f.mutation.getFieldMask(),me.now())):o.set(h.key,at.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((h,f)=>o.set(h,f)),t.forEach((h,f)=>{var m;return c.set(h,new qu(f,(m=o.get(h))!==null&&m!==void 0?m:null))}),c))}recalculateAndSaveOverlays(e,t){let n=yi(),i=new ue((o,c)=>o-c),s=Y();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let h=t.get(u);if(h===null)return;let f=n.get(u)||at.empty();f=c.applyToLocalView(h,f),n.set(u,f);let m=(i.get(c.batchId)||Y()).add(u);i=i.insert(c.batchId,m)})}).next(()=>{let o=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,f=u.value,m=Gp();f.forEach(v=>{if(!s.has(v)){let b=Yp(t.get(v),n.get(v));b!==null&&m.set(v,b),s=s.add(v)}}),o.push(this.documentOverlayCache.saveOverlays(e,h,m))}return S.waitFor(o)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,i){return function(o){return B.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Nv(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,i):this.getDocumentsMatchingCollectionQuery(e,t,n,i)}getNextDocuments(e,t,n,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,i).next(s=>{let o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,i-s.size):S.resolve(dt()),c=-1,u=s;return o.next(h=>S.forEach(h,(f,m)=>(c<m.largestBatchId&&(c=m.largestBatchId),s.get(f)?S.resolve():this.remoteDocumentCache.getEntry(e,f).next(v=>{u=u.insert(f,v)}))).next(()=>this.populateOverlays(e,h,s)).next(()=>this.computeViews(e,u,h,Y())).next(f=>({batchId:c,changes:zp(f)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new B(t)).next(n=>{let i=fi();return n.isFoundDocument()&&(i=i.insert(n.key,n)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,n,i){let s=t.collectionGroup,o=fi();return this.indexManager.getCollectionParents(e,s).next(c=>S.forEach(c,u=>{let h=function(m,v){return new pr(v,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)}(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,n,i).next(f=>{f.forEach((m,v)=>{o=o.insert(m,v)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,n,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,s,i))).next(o=>{s.forEach((u,h)=>{let f=h.getKey();o.get(f)===null&&(o=o.insert(f,Ce.newInvalidDocument(f)))});let c=fi();return o.forEach((u,h)=>{let f=s.get(u);f!==void 0&&_i(f.mutation,h,at.empty(),me.now()),zi(t,h)&&(c=c.insert(u,h))}),c})}};var $u=class{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return S.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,function(i){return{id:i.id,version:i.version,createTime:Be(i.createTime)}}(t)),S.resolve()}getNamedQuery(e,t){return S.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,function(i){return{name:i.name,query:dm(i.bundledQuery),readTime:Be(i.readTime)}}(t)),S.resolve()}};var ju=class{constructor(){this.overlays=new ue(B.comparator),this.Ir=new Map}getOverlay(e,t){return S.resolve(this.overlays.get(t))}getOverlays(e,t){let n=dt();return S.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&n.set(i,s)})).next(()=>n)}saveOverlays(e,t,n){return n.forEach((i,s)=>{this.ht(e,t,s)}),S.resolve()}removeOverlaysForBatchId(e,t,n){let i=this.Ir.get(n);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.Ir.delete(n)),S.resolve()}getOverlaysForCollection(e,t,n){let i=dt(),s=t.length+1,o=new B(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>n&&i.set(u.getKey(),u)}return S.resolve(i)}getOverlaysForCollectionGroup(e,t,n,i){let s=new ue((h,f)=>h-f),o=this.overlays.getIterator();for(;o.hasNext();){let h=o.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>n){let f=s.get(h.largestBatchId);f===null&&(f=dt(),s=s.insert(h.largestBatchId,f)),f.set(h.getKey(),h)}}let c=dt(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((h,f)=>c.set(h,f)),!(c.size()>=i)););return S.resolve(c)}ht(e,t,n){let i=this.overlays.get(n.key);if(i!==null){let o=this.Ir.get(i.largestBatchId).delete(n.key);this.Ir.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(n.key,new Pi(t,n));let s=this.Ir.get(t);s===void 0&&(s=Y(),this.Ir.set(t,s)),this.Ir.set(t,s.add(n.key))}};var zu=class{constructor(){this.sessionToken=ve.EMPTY_BYTE_STRING}getSessionToken(e){return S.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,S.resolve()}};var Ni=class{constructor(){this.Tr=new ae(ye.Er),this.dr=new ae(ye.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){let n=new ye(e,t);this.Tr=this.Tr.add(n),this.dr=this.dr.add(n)}Rr(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vr(new ye(e,t))}mr(e,t){e.forEach(n=>this.removeReference(n,t))}gr(e){let t=new B(new oe([])),n=new ye(t,e),i=new ye(t,e+1),s=[];return this.dr.forEachInRange([n,i],o=>{this.Vr(o),s.push(o.key)}),s}pr(){this.Tr.forEach(e=>this.Vr(e))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){let t=new B(new oe([])),n=new ye(t,e),i=new ye(t,e+1),s=Y();return this.dr.forEachInRange([n,i],o=>{s=s.add(o.key)}),s}containsKey(e){let t=new ye(e,0),n=this.Tr.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},ye=class{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return B.comparator(e.key,t.key)||J(e.wr,t.wr)}static Ar(e,t){return J(e.wr,t.wr)||B.comparator(e.key,t.key)}};var Gu=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new ae(ye.Er)}checkEmpty(e){return S.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,i){let s=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new Ri(s,t,n,i);this.mutationQueue.push(o);for(let c of i)this.br=this.br.add(new ye(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return S.resolve(o)}lookupMutationBatch(e,t){return S.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,i=this.vr(n),s=i<0?0:i;return S.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return S.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return S.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new ye(t,0),i=new ye(t,Number.POSITIVE_INFINITY),s=[];return this.br.forEachInRange([n,i],o=>{let c=this.Dr(o.wr);s.push(c)}),S.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new ae(J);return t.forEach(i=>{let s=new ye(i,0),o=new ye(i,Number.POSITIVE_INFINITY);this.br.forEachInRange([s,o],c=>{n=n.add(c.wr)})}),S.resolve(this.Cr(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,i=n.length+1,s=n;B.isDocumentKey(s)||(s=s.child(""));let o=new ye(new B(s),0),c=new ae(J);return this.br.forEachWhile(u=>{let h=u.key.path;return!!n.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.wr)),!0)},o),S.resolve(this.Cr(c))}Cr(e){let t=[];return e.forEach(n=>{let i=this.Dr(n);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){K(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let n=this.br;return S.forEach(t.mutations,i=>{let s=new ye(i.key,t.batchId);return n=n.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.br=n})}On(e){}containsKey(e,t){let n=new ye(t,0),i=this.br.firstAfterOrEqual(n);return S.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,S.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){let t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Ku=class{constructor(e){this.Mr=e,this.docs=function(){return new ue(B.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,i=this.docs.get(n),s=i?i.size:0,o=this.Mr(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return S.resolve(n?n.document.mutableCopy():Ce.newInvalidDocument(t))}getEntries(e,t){let n=He();return t.forEach(i=>{let s=this.docs.get(i);n=n.insert(i,s?s.document.mutableCopy():Ce.newInvalidDocument(i))}),S.resolve(n)}getDocumentsMatchingQuery(e,t,n,i){let s=He(),o=t.path,c=new B(o.child("")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:f}}=u.getNext();if(!o.isPrefixOf(h.path))break;h.path.length>o.length+1||Nl(Ep(f),n)<=0||(i.has(f.key)||zi(t,f))&&(s=s.insert(f.key,f.mutableCopy()))}return S.resolve(s)}getAllFromCollectionGroup(e,t,n,i){z()}Or(e,t){return S.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new Wu(this)}getSize(e){return S.resolve(this.size)}},Wu=class extends vo{constructor(e){super(),this.cr=e}applyChanges(e){let t=[];return this.changes.forEach((n,i)=>{i.isValidDocument()?t.push(this.cr.addEntry(e,i)):this.cr.removeEntry(n)}),S.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}};var Hu=class{constructor(e){this.persistence=e,this.Nr=new mt(t=>Tn(t),$i),this.lastRemoteSnapshotVersion=W.min(),this.highestTargetId=0,this.Lr=0,this.Br=new Ni,this.targetCount=0,this.kr=wr.Bn()}forEachTarget(e,t){return this.Nr.forEach((n,i)=>t(i)),S.resolve()}getLastRemoteSnapshotVersion(e){return S.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return S.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),S.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Lr&&(this.Lr=t),S.resolve()}Kn(e){this.Nr.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.kr=new wr(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,S.resolve()}updateTargetData(e,t){return this.Kn(t),S.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,S.resolve()}removeTargets(e,t,n){let i=0,s=[];return this.Nr.forEach((o,c)=>{c.sequenceNumber<=t&&n.get(c.targetId)===null&&(this.Nr.delete(o),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)}),S.waitFor(s).next(()=>i)}getTargetCount(e){return S.resolve(this.targetCount)}getTargetData(e,t){let n=this.Nr.get(t)||null;return S.resolve(n)}addMatchingKeys(e,t,n){return this.Br.Rr(t,n),S.resolve()}removeMatchingKeys(e,t,n){this.Br.mr(t,n);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),S.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),S.resolve()}getMatchingKeysForTargetId(e,t){let n=this.Br.yr(t);return S.resolve(n)}containsKey(e,t){return S.resolve(this.Br.containsKey(t))}};var Io=class{constructor(e,t){this.qr={},this.overlays={},this.Qr=new Ve(0),this.Kr=!1,this.Kr=!0,this.$r=new zu,this.referenceDelegate=e(this),this.Ur=new Hu(this),this.indexManager=new Nu,this.remoteDocumentCache=function(i){return new Ku(i)}(n=>this.referenceDelegate.Wr(n)),this.serializer=new ho(t),this.Gr=new $u(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new ju,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.qr[e.toKey()];return n||(n=new Gu(t,this.referenceDelegate),this.qr[e.toKey()]=n),n}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,n){x("MemoryPersistence","Starting transaction:",e);let i=new Qu(this.Qr.next());return this.referenceDelegate.zr(),n(i).next(s=>this.referenceDelegate.jr(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Hr(e,t){return S.or(Object.values(this.qr).map(n=>()=>n.containsKey(e,t)))}},Qu=class extends Ys{constructor(e){super(),this.currentSequenceNumber=e}},Eo=class r{constructor(e){this.persistence=e,this.Jr=new Ni,this.Yr=null}static Zr(e){return new r(e)}get Xr(){if(this.Yr)return this.Yr;throw z()}addReference(e,t,n){return this.Jr.addReference(n,t),this.Xr.delete(n.toString()),S.resolve()}removeReference(e,t,n){return this.Jr.removeReference(n,t),this.Xr.add(n.toString()),S.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),S.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach(i=>this.Xr.add(i.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(i=>{i.forEach(s=>this.Xr.add(s.toString()))}).next(()=>n.removeTargetData(e,t))}zr(){this.Yr=new Set}jr(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return S.forEach(this.Xr,n=>{let i=B.fromPath(n);return this.ei(e,i).next(s=>{s||t.removeEntry(i,W.min())})}).next(()=>(this.Yr=null,t.apply(e)))}updateLimboDocument(e,t){return this.ei(e,t).next(n=>{n?this.Xr.delete(t.toString()):this.Xr.add(t.toString())})}Wr(e){return 0}ei(e,t){return S.or([()=>S.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}};var Ju=class{constructor(e){this.serializer=e}O(e,t,n,i){let s=new Xs("createOrUpgrade",t);n<1&&i>=1&&(function(u){u.createObjectStore("owner")}(e),function(u){u.createObjectStore("mutationQueues",{keyPath:"userId"}),u.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",Ef,{unique:!0}),u.createObjectStore("documentMutations")}(e),ap(e),function(u){u.createObjectStore("remoteDocuments")}(e));let o=S.resolve();return n<3&&i>=3&&(n!==0&&(function(u){u.deleteObjectStore("targetDocuments"),u.deleteObjectStore("targets"),u.deleteObjectStore("targetGlobal")}(e),ap(e)),o=o.next(()=>function(u){let h=u.store("targetGlobal"),f={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:W.min().toTimestamp(),targetCount:0};return h.put("targetGlobalKey",f)}(s))),n<4&&i>=4&&(n!==0&&(o=o.next(()=>function(u,h){return h.store("mutations").U().next(f=>{u.deleteObjectStore("mutations"),u.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",Ef,{unique:!0});let m=h.store("mutations"),v=f.map(b=>m.put(b));return S.waitFor(v)})}(e,s))),o=o.next(()=>{(function(u){u.createObjectStore("clientMetadata",{keyPath:"clientId"})})(e)})),n<5&&i>=5&&(o=o.next(()=>this.ni(s))),n<6&&i>=6&&(o=o.next(()=>(function(u){u.createObjectStore("remoteDocumentGlobal")}(e),this.ri(s)))),n<7&&i>=7&&(o=o.next(()=>this.ii(s))),n<8&&i>=8&&(o=o.next(()=>this.si(e,s))),n<9&&i>=9&&(o=o.next(()=>{(function(u){u.objectStoreNames.contains("remoteDocumentChanges")&&u.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&i>=10&&(o=o.next(()=>this.oi(s))),n<11&&i>=11&&(o=o.next(()=>{(function(u){u.createObjectStore("bundles",{keyPath:"bundleId"})})(e),function(u){u.createObjectStore("namedQueries",{keyPath:"name"})}(e)})),n<12&&i>=12&&(o=o.next(()=>{(function(u){let h=u.createObjectStore("documentOverlays",{keyPath:Ev});h.createIndex("collectionPathOverlayIndex",Tv,{unique:!1}),h.createIndex("collectionGroupOverlayIndex",bv,{unique:!1})})(e)})),n<13&&i>=13&&(o=o.next(()=>function(u){let h=u.createObjectStore("remoteDocumentsV14",{keyPath:hv});h.createIndex("documentKeyIndex",dv),h.createIndex("collectionGroupIndex",fv)}(e)).next(()=>this._i(e,s)).next(()=>e.deleteObjectStore("remoteDocuments"))),n<14&&i>=14&&(o=o.next(()=>this.ai(e,s))),n<15&&i>=15&&(o=o.next(()=>function(u){u.createObjectStore("indexConfiguration",{keyPath:"indexId",autoIncrement:!0}).createIndex("collectionGroupIndex","collectionGroup",{unique:!1}),u.createObjectStore("indexState",{keyPath:_v}).createIndex("sequenceNumberIndex",vv,{unique:!1}),u.createObjectStore("indexEntries",{keyPath:wv}).createIndex("documentKeyIndex",Iv,{unique:!1})}(e))),n<16&&i>=16&&(o=o.next(()=>{t.objectStore("indexState").clear()}).next(()=>{t.objectStore("indexEntries").clear()})),n<17&&i>=17&&(o=o.next(()=>{(function(u){u.createObjectStore("globals",{keyPath:"name"})})(e)})),o}ri(e){let t=0;return e.store("remoteDocuments").J((n,i)=>{t+=yo(i)}).next(()=>{let n={byteSize:t};return e.store("remoteDocumentGlobal").put("remoteDocumentGlobalKey",n)})}ni(e){let t=e.store("mutationQueues"),n=e.store("mutations");return t.U().next(i=>S.forEach(i,s=>{let o=IDBKeyRange.bound([s.userId,-1],[s.userId,s.lastAcknowledgedBatchId]);return n.U("userMutationsIndex",o).next(c=>S.forEach(c,u=>{K(u.userId===s.userId);let h=pn(this.serializer,u);return mm(e,s.userId,h).next(()=>{})}))}))}ii(e){let t=e.store("targetDocuments"),n=e.store("remoteDocuments");return e.store("targetGlobal").get("targetGlobalKey").next(i=>{let s=[];return n.J((o,c)=>{let u=new oe(o),h=function(m){return[0,Ue(m)]}(u);s.push(t.get(h).next(f=>f?S.resolve():(m=>t.put({targetId:0,path:Ue(m),sequenceNumber:i.highestListenSequenceNumber}))(u)))}).next(()=>S.waitFor(s))})}si(e,t){e.createObjectStore("collectionParents",{keyPath:yv});let n=t.store("collectionParents"),i=new Di,s=o=>{if(i.add(o)){let c=o.lastSegment(),u=o.popLast();return n.put({collectionId:c,parent:Ue(u)})}};return t.store("remoteDocuments").J({H:!0},(o,c)=>{let u=new oe(o);return s(u.popLast())}).next(()=>t.store("documentMutations").J({H:!0},([o,c,u],h)=>{let f=ht(c);return s(f.popLast())}))}oi(e){let t=e.store("targets");return t.J((n,i)=>{let s=pi(i),o=hm(this.serializer,s);return t.put(o)})}_i(e,t){let n=t.store("remoteDocuments"),i=[];return n.J((s,o)=>{let c=t.store("remoteDocumentsV14"),u=function(m){return m.document?new B(oe.fromString(m.document.name).popFirst(5)):m.noDocument?B.fromSegments(m.noDocument.path):m.unknownDocument?B.fromSegments(m.unknownDocument.path):z()}(o).path.toArray(),h={prefixPath:u.slice(0,u.length-2),collectionGroup:u[u.length-2],documentId:u[u.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};i.push(c.put(h))}).next(()=>S.waitFor(i))}ai(e,t){let n=t.store("mutations"),i=_m(this.serializer),s=new Io(Eo.Zr,this.serializer.ct);return n.U().next(o=>{let c=new Map;return o.forEach(u=>{var h;let f=(h=c.get(u.userId))!==null&&h!==void 0?h:Y();pn(this.serializer,u).keys().forEach(m=>f=f.add(m)),c.set(u.userId,f)}),S.forEach(c,(u,h)=>{let f=new _e(h),m=po.lt(this.serializer,f),v=s.getIndexManager(f),b=_o.lt(f,this.serializer,v,s.referenceDelegate);return new wo(i,b,m,v).recalculateAndSaveOverlaysForDocumentKeys(new Ti(t,Ve.oe),u).next()})})}};function ap(r){r.createObjectStore("targetDocuments",{keyPath:mv}).createIndex("documentTargetsIndex",gv,{unique:!0}),r.createObjectStore("targets",{keyPath:"targetId"}).createIndex("queryTargetsIndex",pv,{unique:!0}),r.createObjectStore("targetGlobal")}var Mc="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",Yu=class r{constructor(e,t,n,i,s,o,c,u,h,f,m=17){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.ui=s,this.window=o,this.document=c,this.ci=h,this.li=f,this.hi=m,this.Qr=null,this.Kr=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Pi=null,this.inForeground=!1,this.Ii=null,this.Ti=null,this.Ei=Number.NEGATIVE_INFINITY,this.di=v=>Promise.resolve(),!r.D())throw new F(N.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Fu(this,i),this.Ai=t+"main",this.serializer=new ho(u),this.Ri=new ur(this.Ai,this.hi,new Ju(this.serializer)),this.$r=new Au,this.Ur=new Ou(this.referenceDelegate,this.serializer),this.remoteDocumentCache=_m(this.serializer),this.Gr=new bu,this.window&&this.window.localStorage?this.Vi=this.window.localStorage:(this.Vi=null,f===!1&&pe("IndexedDbPersistence","LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.mi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new F(N.FAILED_PRECONDITION,Mc);return this.fi(),this.gi(),this.pi(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Ur.getHighestSequenceNumber(e))}).then(e=>{this.Qr=new Ve(e,this.ci)}).then(()=>{this.Kr=!0}).catch(e=>(this.Ri&&this.Ri.close(),Promise.reject(e)))}yi(e){return this.di=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ri.L(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.ui.enqueueAndForget(async()=>{this.started&&await this.mi()}))}mi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>qs(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.wi(e).next(t=>{t||(this.isPrimary=!1,this.ui.enqueueRetryable(()=>this.di(!1)))})}).next(()=>this.Si(e)).next(t=>this.isPrimary&&!t?this.bi(e).next(()=>!1):!!t&&this.Di(e).next(()=>!0))).catch(e=>{if(Xt(e))return x("IndexedDbPersistence","Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return x("IndexedDbPersistence","Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.ui.enqueueRetryable(()=>this.di(e)),this.isPrimary=e})}wi(e){return di(e).get("owner").next(t=>S.resolve(this.vi(t)))}Ci(e){return qs(e).delete(this.clientId)}async Fi(){if(this.isPrimary&&!this.Mi(this.Ei,18e5)){this.Ei=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let n=be(t,"clientMetadata");return n.U().next(i=>{let s=this.xi(i,18e5),o=i.filter(c=>s.indexOf(c)===-1);return S.forEach(o,c=>n.delete(c.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Vi)for(let t of e)this.Vi.removeItem(this.Oi(t.clientId))}}pi(){this.Ti=this.ui.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.mi().then(()=>this.Fi()).then(()=>this.pi()))}vi(e){return!!e&&e.ownerId===this.clientId}Si(e){return this.li?S.resolve(!0):di(e).get("owner").next(t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)){if(this.vi(t)&&this.networkEnabled)return!0;if(!this.vi(t)){if(!t.allowTabSynchronization)throw new F(N.FAILED_PRECONDITION,Mc);return!1}}return!(!this.networkEnabled||!this.inForeground)||qs(e).U().next(n=>this.xi(n,5e3).find(i=>{if(this.clientId!==i.clientId){let s=!this.networkEnabled&&i.networkEnabled,o=!this.inForeground&&i.inForeground,c=this.networkEnabled===i.networkEnabled;if(s||o&&c)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&x("IndexedDbPersistence",`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Kr=!1,this.Li(),this.Ti&&(this.Ti.cancel(),this.Ti=null),this.Bi(),this.ki(),await this.Ri.runTransaction("shutdown","readwrite",["owner","clientMetadata"],e=>{let t=new Ti(e,Ve.oe);return this.bi(t).next(()=>this.Ci(t))}),this.Ri.close(),this.qi()}xi(e,t){return e.filter(n=>this.Mi(n.updateTimeMs,t)&&!this.Ni(n.clientId))}Qi(){return this.runTransaction("getActiveClients","readonly",e=>qs(e).U().next(t=>this.xi(t,18e5).map(n=>n.clientId)))}get started(){return this.Kr}getGlobalsCache(){return this.$r}getMutationQueue(e,t){return _o.lt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new xu(e,this.serializer.ct.databaseId)}getDocumentOverlayCache(e){return po.lt(this.serializer,e)}getBundleCache(){return this.Gr}runTransaction(e,t,n){x("IndexedDbPersistence","Starting transaction:",e);let i=t==="readonly"?"readonly":"readwrite",s=function(u){return u===17?Rv:u===16?Sv:u===15?Ol:u===14?Cp:u===13?Pp:u===12?Av:u===11?Rp:void z()}(this.hi),o;return this.Ri.runTransaction(e,i,s,c=>(o=new Ti(c,this.Qr?this.Qr.next():Ve.oe),t==="readwrite-primary"?this.wi(o).next(u=>!!u||this.Si(o)).next(u=>{if(!u)throw pe(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.ui.enqueueRetryable(()=>this.di(!1)),new F(N.FAILED_PRECONDITION,Tp);return n(o)}).next(u=>this.Di(o).next(()=>u)):this.Ki(o).next(()=>n(o)))).then(c=>(o.raiseOnCommittedEvent(),c))}Ki(e){return di(e).get("owner").next(t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)&&!this.vi(t)&&!(this.li||this.allowTabSynchronization&&t.allowTabSynchronization))throw new F(N.FAILED_PRECONDITION,Mc)})}Di(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return di(e).put("owner",t)}static D(){return ur.D()}bi(e){let t=di(e);return t.get("owner").next(n=>this.vi(n)?(x("IndexedDbPersistence","Releasing primary lease."),t.delete("owner")):S.resolve())}Mi(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(pe(`Detected an update time that is in the future: ${e} > ${n}`),!1))}fi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Ii=()=>{this.ui.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.mi()))},this.document.addEventListener("visibilitychange",this.Ii),this.inForeground=this.document.visibilityState==="visible")}Bi(){this.Ii&&(this.document.removeEventListener("visibilitychange",this.Ii),this.Ii=null)}gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Pi=()=>{this.Li();let t=/(?:Version|Mobile)\/1[456]/;pc()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.ui.enterRestrictedMode(!0),this.ui.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Pi))}ki(){this.Pi&&(this.window.removeEventListener("pagehide",this.Pi),this.Pi=null)}Ni(e){var t;try{let n=((t=this.Vi)===null||t===void 0?void 0:t.getItem(this.Oi(e)))!==null;return x("IndexedDbPersistence",`Client '${e}' ${n?"is":"is not"} zombied in LocalStorage`),n}catch(n){return pe("IndexedDbPersistence","Failed to get zombied client id.",n),!1}}Li(){if(this.Vi)try{this.Vi.setItem(this.Oi(this.clientId),String(Date.now()))}catch(e){pe("Failed to set zombie client id.",e)}}qi(){if(this.Vi)try{this.Vi.removeItem(this.Oi(this.clientId))}catch{}}Oi(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function di(r){return be(r,"owner")}function qs(r){return be(r,"clientMetadata")}function vm(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}var Xu=class r{constructor(e,t,n,i){this.targetId=e,this.fromCache=t,this.$i=n,this.Ui=i}static Wi(e,t){let n=Y(),i=Y();for(let s of t.docChanges)switch(s.type){case 0:n=n.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new r(e,t.fromCache,n,i)}};var Zu=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var To=class{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return pc()?8:bp(Ee())>0?6:4}()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,n,i){let s={result:null};return this.Yi(e,t).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.Zi(e,t,i,n).next(o=>{s.result=o})}).next(()=>{if(s.result)return;let o=new Zu;return this.Xi(e,t,o).next(c=>{if(s.result=c,this.zi)return this.es(e,t,o,c.size)})}).next(()=>s.result)}es(e,t,n,i){return n.documentReadCount<this.ji?(Yn()<=X.DEBUG&&x("QueryEngine","SDK will not create cache indexes for query:",Xn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),S.resolve()):(Yn()<=X.DEBUG&&x("QueryEngine","Query:",Xn(t),"scans",n.documentReadCount,"local documents and returns",i,"documents as results."),n.documentReadCount>this.Hi*i?(Yn()<=X.DEBUG&&x("QueryEngine","The SDK decides to create cache indexes for query:",Xn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Je(t))):S.resolve())}Yi(e,t){if(Of(t))return S.resolve(null);let n=Je(t);return this.indexManager.getIndexType(e,n).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=du(t,null,"F"),n=Je(t)),this.indexManager.getDocumentsMatchingTarget(e,n).next(s=>{let o=Y(...s);return this.Ji.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,n).next(u=>{let h=this.ts(t,c);return this.ns(t,h,o,u.readTime)?this.Yi(e,du(t,null,"F")):this.rs(e,h,t,u)}))})))}Zi(e,t,n,i){return Of(t)||i.isEqual(W.min())?S.resolve(null):this.Ji.getDocuments(e,n).next(s=>{let o=this.ts(t,s);return this.ns(t,o,n,i)?S.resolve(null):(Yn()<=X.DEBUG&&x("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Xn(t)),this.rs(e,o,t,Ip(i,-1)).next(c=>c))})}ts(e,t){let n=new ae($p(e));return t.forEach((i,s)=>{zi(e,s)&&(n=n.add(s))}),n}ns(e,t,n,i){if(e.limit===null)return!1;if(n.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Xi(e,t,n){return Yn()<=X.DEBUG&&x("QueryEngine","Using full collection scan to execute query:",Xn(t)),this.Ji.getDocumentsMatchingQuery(e,t,tt.min(),n)}rs(e,t,n,i){return this.Ji.getDocumentsMatchingQuery(e,n,i).next(s=>(t.forEach(o=>{s=s.insert(o.key,o)}),s))}};var el=class{constructor(e,t,n,i){this.persistence=e,this.ss=t,this.serializer=i,this.os=new ue(J),this._s=new mt(s=>Tn(s),$i),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(n)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new wo(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.os))}};function wm(r,e,t,n){return new el(r,e,t,n)}async function Im(r,e){let t=$(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let i;return t.mutationQueue.getAllMutationBatches(n).next(s=>(i=s,t.ls(e),t.mutationQueue.getAllMutationBatches(n))).next(s=>{let o=[],c=[],u=Y();for(let h of i){o.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}for(let h of s){c.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}return t.localDocuments.getDocuments(n,u).next(h=>({hs:h,removedBatchIds:o,addedBatchIds:c}))})})}function lw(r,e){let t=$(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let i=e.batch.keys(),s=t.cs.newChangeBuffer({trackRemovals:!0});return function(c,u,h,f){let m=h.batch,v=m.keys(),b=S.resolve();return v.forEach(R=>{b=b.next(()=>f.getEntry(u,R)).next(k=>{let P=h.docVersions.get(R);K(P!==null),k.version.compareTo(P)<0&&(m.applyToRemoteDocument(k,h),k.isValidDocument()&&(k.setReadTime(h.commitVersion),f.addEntry(k)))})}),b.next(()=>c.mutationQueue.removeMutationBatch(u,m))}(t,n,e,s).next(()=>s.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,i,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,function(c){let u=Y();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u}(e))).next(()=>t.localDocuments.getDocuments(n,i))})}function Em(r){let e=$(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Ur.getLastRemoteSnapshotVersion(t))}function hw(r,e){let t=$(r),n=e.snapshotVersion,i=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{let o=t.cs.newChangeBuffer({trackRemovals:!0});i=t.os;let c=[];e.targetChanges.forEach((f,m)=>{let v=i.get(m);if(!v)return;c.push(t.Ur.removeMatchingKeys(s,f.removedDocuments,m).next(()=>t.Ur.addMatchingKeys(s,f.addedDocuments,m)));let b=v.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(m)!==null?b=b.withResumeToken(ve.EMPTY_BYTE_STRING,W.min()).withLastLimboFreeSnapshotVersion(W.min()):f.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(f.resumeToken,n)),i=i.insert(m,b),function(k,P,L){return k.resumeToken.approximateByteSize()===0||P.snapshotVersion.toMicroseconds()-k.snapshotVersion.toMicroseconds()>=3e8?!0:L.addedDocuments.size+L.modifiedDocuments.size+L.removedDocuments.size>0}(v,b,f)&&c.push(t.Ur.updateTargetData(s,b))});let u=He(),h=Y();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,f))}),c.push(dw(s,o,e.documentUpdates).next(f=>{u=f.Ps,h=f.Is})),!n.isEqual(W.min())){let f=t.Ur.getLastRemoteSnapshotVersion(s).next(m=>t.Ur.setTargetsMetadata(s,s.currentSequenceNumber,n));c.push(f)}return S.waitFor(c).next(()=>o.apply(s)).next(()=>t.localDocuments.getLocalViewOfDocuments(s,u,h)).next(()=>u)}).then(s=>(t.os=i,s))}function dw(r,e,t){let n=Y(),i=Y();return t.forEach(s=>n=n.add(s)),e.getEntries(r,n).next(s=>{let o=He();return t.forEach((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(W.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):x("LocalStore","Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)}),{Ps:o,Is:i}})}function fw(r,e){let t=$(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function bo(r,e){let t=$(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let i;return t.Ur.getTargetData(n,e).next(s=>s?(i=s,S.resolve(i)):t.Ur.allocateTargetId(n).next(o=>(i=new vr(e,o,"TargetPurposeListen",n.currentSequenceNumber),t.Ur.addTargetData(n,i).next(()=>i))))}).then(n=>{let i=t.os.get(n.targetId);return(i===null||n.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.os=t.os.insert(n.targetId,n),t._s.set(e,n.targetId)),n})}async function Ir(r,e,t){let n=$(r),i=n.os.get(e),s=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",s,o=>n.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!Xt(o))throw o;x("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}n.os=n.os.remove(e),n._s.delete(i.target)}function tl(r,e,t){let n=$(r),i=W.min(),s=Y();return n.persistence.runTransaction("Execute query","readwrite",o=>function(u,h,f){let m=$(u),v=m._s.get(f);return v!==void 0?S.resolve(m.os.get(v)):m.Ur.getTargetData(h,f)}(n,o,Je(e)).next(c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,n.Ur.getMatchingKeysForTargetId(o,c.targetId).next(u=>{s=u})}).next(()=>n.ss.getDocumentsMatchingQuery(o,e,t?i:W.min(),t?s:Y())).next(c=>(Am(n,qp(e),c),{documents:c,Ts:s})))}function Tm(r,e){let t=$(r),n=$(t.Ur),i=t.os.get(e);return i?Promise.resolve(i.target):t.persistence.runTransaction("Get target data","readonly",s=>n.ot(s,e).next(o=>o?o.target:null))}function bm(r,e){let t=$(r),n=t.us.get(e)||W.min();return t.persistence.runTransaction("Get new document changes","readonly",i=>t.cs.getAllFromCollectionGroup(i,e,Ip(n,-1),Number.MAX_SAFE_INTEGER)).then(i=>(Am(t,e,i),i))}function Am(r,e,t){let n=r.us.get(e)||W.min();t.forEach((i,s)=>{s.readTime.compareTo(n)>0&&(n=s.readTime)}),r.us.set(e,n)}function cp(r,e){return`firestore_clients_${r}_${e}`}function up(r,e,t){let n=`firestore_mutations_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}function Fc(r,e){return`firestore_targets_${r}_${e}`}var Ao=class r{constructor(e,t,n,i){this.user=e,this.batchId=t,this.state=n,this.error=i}static Rs(e,t,n){let i=JSON.parse(n),s,o=typeof i=="object"&&["pending","acknowledged","rejected"].indexOf(i.state)!==-1&&(i.error===void 0||typeof i.error=="object");return o&&i.error&&(o=typeof i.error.message=="string"&&typeof i.error.code=="string",o&&(s=new F(i.error.code,i.error.message))),o?new r(e,t,i.state,s):(pe("SharedClientState",`Failed to parse mutation state for ID '${t}': ${n}`),null)}Vs(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},vi=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static Rs(e,t){let n=JSON.parse(t),i,s=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return s&&n.error&&(s=typeof n.error.message=="string"&&typeof n.error.code=="string",s&&(i=new F(n.error.code,n.error.message))),s?new r(e,n.state,i):(pe("SharedClientState",`Failed to parse target state for ID '${e}': ${t}`),null)}Vs(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},So=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Rs(e,t){let n=JSON.parse(t),i=typeof n=="object"&&n.activeTargetIds instanceof Array,s=Ul();for(let o=0;i&&o<n.activeTargetIds.length;++o)i=Ap(n.activeTargetIds[o]),s=s.add(n.activeTargetIds[o]);return i?new r(e,s):(pe("SharedClientState",`Failed to parse client data for instance '${e}': ${t}`),null)}},nl=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static Rs(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(pe("SharedClientState",`Failed to parse online state: ${e}`),null)}},xi=class{constructor(){this.activeTargetIds=Ul()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},wi=class{constructor(e,t,n,i,s){this.window=e,this.ui=t,this.persistenceKey=n,this.ps=i,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.ys=this.ws.bind(this),this.Ss=new ue(J),this.started=!1,this.bs=[];let o=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=s,this.Ds=cp(this.persistenceKey,this.ps),this.vs=function(u){return`firestore_sequence_number_${u}`}(this.persistenceKey),this.Ss=this.Ss.insert(this.ps,new xi),this.Cs=new RegExp(`^firestore_clients_${o}_([^_]*)$`),this.Fs=new RegExp(`^firestore_mutations_${o}_(\\d+)(?:_(.*))?$`),this.Ms=new RegExp(`^firestore_targets_${o}_(\\d+)$`),this.xs=function(u){return`firestore_online_state_${u}`}(this.persistenceKey),this.Os=function(u){return`firestore_bundle_loaded_v2_${u}`}(this.persistenceKey),this.window.addEventListener("storage",this.ys)}static D(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.Qi();for(let n of e){if(n===this.ps)continue;let i=this.getItem(cp(this.persistenceKey,n));if(i){let s=So.Rs(n,i);s&&(this.Ss=this.Ss.insert(s.clientId,s))}}this.Ns();let t=this.storage.getItem(this.xs);if(t){let n=this.Ls(t);n&&this.Bs(n)}for(let n of this.bs)this.ws(n);this.bs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.vs,JSON.stringify(e))}getAllActiveQueryTargets(){return this.ks(this.Ss)}isActiveQueryTarget(e){let t=!1;return this.Ss.forEach((n,i)=>{i.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.qs(e,"pending")}updateMutationState(e,t,n){this.qs(e,t,n),this.Qs(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let i=this.storage.getItem(Fc(this.persistenceKey,e));if(i){let s=vi.Rs(e,i);s&&(n=s.state)}}return t&&this.Ks.fs(e),this.Ns(),n}removeLocalQueryTarget(e){this.Ks.gs(e),this.Ns()}isLocalQueryTarget(e){return this.Ks.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Fc(this.persistenceKey,e))}updateQueryState(e,t,n){this.$s(e,t,n)}handleUserChange(e,t,n){t.forEach(i=>{this.Qs(i)}),this.currentUser=e,n.forEach(i=>{this.addPendingMutation(i)})}setOnlineState(e){this.Us(e)}notifyBundleLoaded(e){this.Ws(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.ys),this.removeItem(this.Ds),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return x("SharedClientState","READ",e,t),t}setItem(e,t){x("SharedClientState","SET",e,t),this.storage.setItem(e,t)}removeItem(e){x("SharedClientState","REMOVE",e),this.storage.removeItem(e)}ws(e){let t=e;if(t.storageArea===this.storage){if(x("SharedClientState","EVENT",t.key,t.newValue),t.key===this.Ds)return void pe("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.ui.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.Cs.test(t.key)){if(t.newValue==null){let n=this.Gs(t.key);return this.zs(n,null)}{let n=this.js(t.key,t.newValue);if(n)return this.zs(n.clientId,n)}}else if(this.Fs.test(t.key)){if(t.newValue!==null){let n=this.Hs(t.key,t.newValue);if(n)return this.Js(n)}}else if(this.Ms.test(t.key)){if(t.newValue!==null){let n=this.Ys(t.key,t.newValue);if(n)return this.Zs(n)}}else if(t.key===this.xs){if(t.newValue!==null){let n=this.Ls(t.newValue);if(n)return this.Bs(n)}}else if(t.key===this.vs){let n=function(s){let o=Ve.oe;if(s!=null)try{let c=JSON.parse(s);K(typeof c=="number"),o=c}catch(c){pe("SharedClientState","Failed to read sequence number from WebStorage",c)}return o}(t.newValue);n!==Ve.oe&&this.sequenceNumberHandler(n)}else if(t.key===this.Os){let n=this.Xs(t.newValue);await Promise.all(n.map(i=>this.syncEngine.eo(i)))}}}else this.bs.push(t)})}}get Ks(){return this.Ss.get(this.ps)}Ns(){this.setItem(this.Ds,this.Ks.Vs())}qs(e,t,n){let i=new Ao(this.currentUser,e,t,n),s=up(this.persistenceKey,this.currentUser,e);this.setItem(s,i.Vs())}Qs(e){let t=up(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Us(e){let t={clientId:this.ps,onlineState:e};this.storage.setItem(this.xs,JSON.stringify(t))}$s(e,t,n){let i=Fc(this.persistenceKey,e),s=new vi(e,t,n);this.setItem(i,s.Vs())}Ws(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Os,t)}Gs(e){let t=this.Cs.exec(e);return t?t[1]:null}js(e,t){let n=this.Gs(e);return So.Rs(n,t)}Hs(e,t){let n=this.Fs.exec(e),i=Number(n[1]),s=n[2]!==void 0?n[2]:null;return Ao.Rs(new _e(s),i,t)}Ys(e,t){let n=this.Ms.exec(e),i=Number(n[1]);return vi.Rs(i,t)}Ls(e){return nl.Rs(e)}Xs(e){return JSON.parse(e)}async Js(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.no(e.batchId,e.state,e.error);x("SharedClientState",`Ignoring mutation for non-active user ${e.user.uid}`)}Zs(e){return this.syncEngine.ro(e.targetId,e.state,e.error)}zs(e,t){let n=t?this.Ss.insert(e,t):this.Ss.remove(e),i=this.ks(this.Ss),s=this.ks(n),o=[],c=[];return s.forEach(u=>{i.has(u)||o.push(u)}),i.forEach(u=>{s.has(u)||c.push(u)}),this.syncEngine.io(o,c).then(()=>{this.Ss=n})}Bs(e){this.Ss.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}ks(e){let t=Ul();return e.forEach((n,i)=>{t=t.unionWith(i.activeTargetIds)}),t}},Ro=class{constructor(){this.so=new xi,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,n){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new xi,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var rl=class{_o(e){}shutdown(){}};var Po=class{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){x("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(let e of this.ho)e(0)}lo(){x("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(let e of this.ho)e(1)}static D(){return typeof window!="undefined"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var $s=null;function Uc(){return $s===null?$s=function(){return 268435456+Math.round(2147483648*Math.random())}():$s++,"0x"+$s.toString(16)}var pw={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};var il=class{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}};var Oe="WebChannelConnection",sl=class extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;let n=t.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Do=n+"://"+t.host,this.vo=`projects/${i}/databases/${s}`,this.Co=this.databaseId.database==="(default)"?`project_id=${i}`:`project_id=${i}&database_id=${s}`}get Fo(){return!1}Mo(t,n,i,s,o){let c=Uc(),u=this.xo(t,n.toUriEncodedString());x("RestConnection",`Sending RPC '${t}' ${c}:`,u,i);let h={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(h,s,o),this.No(t,u,h,i).then(f=>(x("RestConnection",`Received RPC '${t}' ${c}: `,f),f),f=>{throw or("RestConnection",`RPC '${t}' ${c} failed with error: `,f,"url: ",u,"request:",i),f})}Lo(t,n,i,s,o,c){return this.Mo(t,n,i,s,o)}Oo(t,n,i){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Sr}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,o)=>t[o]=s),i&&i.headers.forEach((s,o)=>t[o]=s)}xo(t,n){let i=pw[t];return`${this.Do}/v1/${n}:${i}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,n,i){let s=Uc();return new Promise((o,c)=>{let u=new Dc;u.setWithCredentials(!0),u.listenOnce(Nc.COMPLETE,()=>{try{switch(u.getLastErrorCode()){case ci.NO_ERROR:let f=u.getResponseJson();x(Oe,`XHR for RPC '${e}' ${s} received:`,JSON.stringify(f)),o(f);break;case ci.TIMEOUT:x(Oe,`RPC '${e}' ${s} timed out`),c(new F(N.DEADLINE_EXCEEDED,"Request time out"));break;case ci.HTTP_ERROR:let m=u.getStatus();if(x(Oe,`RPC '${e}' ${s} failed with status:`,m,"response text:",u.getResponseText()),m>0){let v=u.getResponseJson();Array.isArray(v)&&(v=v[0]);let b=v==null?void 0:v.error;if(b&&b.status&&b.message){let R=function(P){let L=P.toLowerCase().replace(/_/g,"-");return Object.values(N).indexOf(L)>=0?L:N.UNKNOWN}(b.status);c(new F(R,b.message))}else c(new F(N.UNKNOWN,"Server responded with status "+u.getStatus()))}else c(new F(N.UNAVAILABLE,"Connection failed."));break;default:z()}}finally{x(Oe,`RPC '${e}' ${s} completed.`)}});let h=JSON.stringify(i);x(Oe,`RPC '${e}' ${s} sending request:`,i),u.send(t,"POST",h,n,15)})}Bo(e,t,n){let i=Uc(),s=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Vc(),c=Oc(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.Oo(u.initMessageHeaders,t,n),u.encodeInitMessageHeaders=!0;let f=s.join("");x(Oe,`Creating RPC '${e}' stream ${i}: ${f}`,u);let m=o.createWebChannel(f,u),v=!1,b=!1,R=new il({Io:P=>{b?x(Oe,`Not sending because RPC '${e}' stream ${i} is closed:`,P):(v||(x(Oe,`Opening RPC '${e}' stream ${i} transport.`),m.open(),v=!0),x(Oe,`RPC '${e}' stream ${i} sending:`,P),m.send(P))},To:()=>m.close()}),k=(P,L,j)=>{P.listen(L,U=>{try{j(U)}catch(O){setTimeout(()=>{throw O},0)}})};return k(m,Kn.EventType.OPEN,()=>{b||(x(Oe,`RPC '${e}' stream ${i} transport opened.`),R.yo())}),k(m,Kn.EventType.CLOSE,()=>{b||(b=!0,x(Oe,`RPC '${e}' stream ${i} transport closed`),R.So())}),k(m,Kn.EventType.ERROR,P=>{b||(b=!0,or(Oe,`RPC '${e}' stream ${i} transport errored:`,P),R.So(new F(N.UNAVAILABLE,"The operation could not be completed")))}),k(m,Kn.EventType.MESSAGE,P=>{var L;if(!b){let j=P.data[0];K(!!j);let U=j,O=U.error||((L=U[0])===null||L===void 0?void 0:L.error);if(O){x(Oe,`RPC '${e}' stream ${i} received error:`,O);let q=O.status,G=function(w){let y=ge[w];if(y!==void 0)return Zp(y)}(q),E=O.message;G===void 0&&(G=N.INTERNAL,E="Unknown error status: "+q+" with message "+O.message),b=!0,R.So(new F(G,E)),m.close()}else x(Oe,`RPC '${e}' stream ${i} received:`,j),R.bo(j)}}),k(c,xc.STAT_EVENT,P=>{P.stat===Fs.PROXY?x(Oe,`RPC '${e}' stream ${i} detected buffering proxy`):P.stat===Fs.NOPROXY&&x(Oe,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{R.wo()},0),R}};function Sm(){return typeof window!="undefined"?window:null}function Ws(){return typeof document!="undefined"?document:null}function Ho(r){return new vu(r,!0)}var Co=class{constructor(e,t,n=1e3,i=1.5,s=6e4){this.ui=e,this.timerId=t,this.ko=n,this.qo=i,this.Qo=s,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();let t=Math.floor(this.Ko+this.zo()),n=Math.max(0,Date.now()-this.Uo),i=Math.max(0,t-n);i>0&&x("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,i,()=>(this.Uo=Date.now(),e())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}};var ko=class{constructor(e,t,n,i,s,o,c,u){this.ui=e,this.Ho=n,this.Jo=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Co(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===N.RESOURCE_EXHAUSTED?(pe(t.toString()),pe("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===N.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;let e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,i])=>{this.Yo===t&&this.P_(n,i)},n=>{e(()=>{let i=new F(N.UNKNOWN,"Fetching auth token failed: "+n.message);return this.I_(i)})})}P_(e,t){let n=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo(()=>{n(()=>this.listener.Eo())}),this.stream.Ro(()=>{n(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(i=>{n(()=>this.I_(i))}),this.stream.onMessage(i=>{n(()=>++this.e_==1?this.E_(i):this.onNext(i))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(e){return x("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget(()=>this.Yo===e?t():(x("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},ol=class extends ko{constructor(e,t,n,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,i,o),this.serializer=s}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();let t=Zv(this.serializer,e),n=function(s){if(!("targetChange"in s))return W.min();let o=s.targetChange;return o.targetIds&&o.targetIds.length?W.min():o.readTime?Be(o.readTime):W.min()}(e);return this.listener.d_(t,n)}A_(e){let t={};t.database=Eu(this.serializer),t.addTarget=function(s,o){let c,u=o.target;if(c=ro(u)?{documents:sm(s,u)}:{query:om(s,u)._t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=em(s,o.resumeToken);let h=wu(s,o.expectedCount);h!==null&&(c.expectedCount=h)}else if(o.snapshotVersion.compareTo(W.min())>0){c.readTime=_r(s,o.snapshotVersion.toTimestamp());let h=wu(s,o.expectedCount);h!==null&&(c.expectedCount=h)}return c}(this.serializer,e);let n=tw(this.serializer,e);n&&(t.labels=n),this.a_(t)}R_(e){let t={};t.database=Eu(this.serializer),t.removeTarget=e,this.a_(t)}},al=class extends ko{constructor(e,t,n,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,i,o),this.serializer=s}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return K(!!e.streamToken),this.lastStreamToken=e.streamToken,K(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){K(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();let t=ew(e.writeResults,e.commitTime),n=Be(e.commitTime);return this.listener.g_(n,t)}p_(){let e={};e.database=Eu(this.serializer),this.a_(e)}m_(e){let t={streamToken:this.lastStreamToken,writes:e.map(n=>lo(this.serializer,n))};this.a_(t)}};var cl=class extends class{}{constructor(e,t,n,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=i,this.y_=!1}w_(){if(this.y_)throw new F(N.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,n,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Mo(e,Iu(t,n),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===N.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new F(N.UNKNOWN,s.toString())})}Lo(e,t,n,i,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Lo(e,Iu(t,n),i,o,c,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===N.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new F(N.UNKNOWN,o.toString())})}terminate(){this.y_=!0,this.connection.terminate()}},ul=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(pe(t),this.D_=!1):x("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}};var ll=class{constructor(e,t,n,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=s,this.k_._o(o=>{n.enqueueAndForget(async()=>{Zt(this)&&(x("RemoteStore","Restarting streams for network reachability change."),await async function(u){let h=$(u);h.L_.add(4),await Gi(h),h.q_.set("Unknown"),h.L_.delete(4),await Qo(h)}(this))})}),this.q_=new ul(n,i)}};async function Qo(r){if(Zt(r))for(let e of r.B_)await e(!0)}async function Gi(r){for(let e of r.B_)await e(!1)}function Jo(r,e){let t=$(r);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),Gl(t)?zl(t):Cr(t).r_()&&jl(t,e))}function Er(r,e){let t=$(r),n=Cr(t);t.N_.delete(e),n.r_()&&Rm(t,e),t.N_.size===0&&(n.r_()?n.o_():Zt(t)&&t.q_.set("Unknown"))}function jl(r,e){if(r.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(W.min())>0){let t=r.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Cr(r).A_(e)}function Rm(r,e){r.Q_.xe(e),Cr(r).R_(e)}function zl(r){r.Q_=new _u({getRemoteKeysForTarget:e=>r.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>r.N_.get(e)||null,tt:()=>r.datastore.serializer.databaseId}),Cr(r).start(),r.q_.v_()}function Gl(r){return Zt(r)&&!Cr(r).n_()&&r.N_.size>0}function Zt(r){return $(r).L_.size===0}function Pm(r){r.Q_=void 0}async function mw(r){r.q_.set("Online")}async function gw(r){r.N_.forEach((e,t)=>{jl(r,e)})}async function yw(r,e){Pm(r),Gl(r)?(r.q_.M_(e),zl(r)):r.q_.set("Unknown")}async function _w(r,e,t){if(r.q_.set("Online"),e instanceof ao&&e.state===2&&e.cause)try{await async function(i,s){let o=s.cause;for(let c of s.targetIds)i.N_.has(c)&&(await i.remoteSyncer.rejectListen(c,o),i.N_.delete(c),i.Q_.removeTarget(c))}(r,e)}catch(n){x("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Do(r,n)}else if(e instanceof ir?r.Q_.Ke(e):e instanceof oo?r.Q_.He(e):r.Q_.We(e),!t.isEqual(W.min()))try{let n=await Em(r.localStore);t.compareTo(n)>=0&&await function(s,o){let c=s.Q_.rt(o);return c.targetChanges.forEach((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let f=s.N_.get(h);f&&s.N_.set(h,f.withResumeToken(u.resumeToken,o))}}),c.targetMismatches.forEach((u,h)=>{let f=s.N_.get(u);if(!f)return;s.N_.set(u,f.withResumeToken(ve.EMPTY_BYTE_STRING,f.snapshotVersion)),Rm(s,u);let m=new vr(f.target,u,h,f.sequenceNumber);jl(s,m)}),s.remoteSyncer.applyRemoteEvent(c)}(r,t)}catch(n){x("RemoteStore","Failed to raise snapshot:",n),await Do(r,n)}}async function Do(r,e,t){if(!Xt(e))throw e;r.L_.add(1),await Gi(r),r.q_.set("Offline"),t||(t=()=>Em(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{x("RemoteStore","Retrying IndexedDB access"),await t(),r.L_.delete(1),await Qo(r)})}function Cm(r,e){return e().catch(t=>Do(r,t,e))}async function Pr(r){let e=$(r),t=Jt(e),n=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;vw(e);)try{let i=await fw(e.localStore,n);if(i===null){e.O_.length===0&&t.o_();break}n=i.batchId,ww(e,i)}catch(i){await Do(e,i)}km(e)&&Dm(e)}function vw(r){return Zt(r)&&r.O_.length<10}function ww(r,e){r.O_.push(e);let t=Jt(r);t.r_()&&t.V_&&t.m_(e.mutations)}function km(r){return Zt(r)&&!Jt(r).n_()&&r.O_.length>0}function Dm(r){Jt(r).start()}async function Iw(r){Jt(r).p_()}async function Ew(r){let e=Jt(r);for(let t of r.O_)e.m_(t.mutations)}async function Tw(r,e,t){let n=r.O_.shift(),i=mu.from(n,e,t);await Cm(r,()=>r.remoteSyncer.applySuccessfulWrite(i)),await Pr(r)}async function bw(r,e){e&&Jt(r).V_&&await async function(n,i){if(function(o){return Gv(o)&&o!==N.ABORTED}(i.code)){let s=n.O_.shift();Jt(n).s_(),await Cm(n,()=>n.remoteSyncer.rejectFailedWrite(s.batchId,i)),await Pr(n)}}(r,e),km(r)&&Dm(r)}async function lp(r,e){let t=$(r);t.asyncQueue.verifyOperationInProgress(),x("RemoteStore","RemoteStore received new credentials");let n=Zt(t);t.L_.add(3),await Gi(t),n&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await Qo(t)}async function hl(r,e){let t=$(r);e?(t.L_.delete(2),await Qo(t)):e||(t.L_.add(2),await Gi(t),t.q_.set("Unknown"))}function Cr(r){return r.K_||(r.K_=function(t,n,i){let s=$(t);return s.w_(),new ol(n,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(r.datastore,r.asyncQueue,{Eo:mw.bind(null,r),Ro:gw.bind(null,r),mo:yw.bind(null,r),d_:_w.bind(null,r)}),r.B_.push(async e=>{e?(r.K_.s_(),Gl(r)?zl(r):r.q_.set("Unknown")):(await r.K_.stop(),Pm(r))})),r.K_}function Jt(r){return r.U_||(r.U_=function(t,n,i){let s=$(t);return s.w_(),new al(n,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(r.datastore,r.asyncQueue,{Eo:()=>Promise.resolve(),Ro:Iw.bind(null,r),mo:bw.bind(null,r),f_:Ew.bind(null,r),g_:Tw.bind(null,r)}),r.B_.push(async e=>{e?(r.U_.s_(),await Pr(r)):(await r.U_.stop(),r.O_.length>0&&(x("RemoteStore",`Stopping write stream with ${r.O_.length} pending writes`),r.O_=[]))})),r.U_}var dl=class r{constructor(e,t,n,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=i,this.removalCallback=s,this.deferred=new Qe,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,i,s){let o=Date.now()+n,c=new r(e,t,o,i,s);return c.start(n),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new F(N.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Yo(r,e){if(pe("AsyncQueue",`${e}: ${r}`),Xt(r))return new F(N.UNAVAILABLE,`${e}: ${r}`);throw r}var No=class r{constructor(e){this.comparator=e?(t,n)=>e(t,n)||B.comparator(t.key,n.key):(t,n)=>B.comparator(t.key,n.key),this.keyedMap=fi(),this.sortedSet=new ue(this.comparator)}static emptySet(e){return new r(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=n.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};var xo=class{constructor(){this.W_=new ue(B.comparator)}track(e){let t=e.doc.key,n=this.W_.get(t);n?e.type!==0&&n.type===3?this.W_=this.W_.insert(t,e):e.type===3&&n.type!==1?this.W_=this.W_.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.W_=this.W_.remove(t):e.type===1&&n.type===2?this.W_=this.W_.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):z():this.W_=this.W_.insert(t,e)}G_(){let e=[];return this.W_.inorderTraversal((t,n)=>{e.push(n)}),e}},Tr=class r{constructor(e,t,n,i,s,o,c,u,h){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,n,i,s){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new r(e,t,No.emptySet(t),o,n,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Wo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==n[i].type||!t[i].doc.isEqual(n[i].doc))return!1;return!0}};var fl=class{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some(e=>e.J_())}},pl=class{constructor(){this.queries=hp(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,n){let i=$(t),s=i.queries;i.queries=hp(),s.forEach((o,c)=>{for(let u of c.j_)u.onError(n)})})(this,new F(N.ABORTED,"Firestore shutting down"))}};function hp(){return new mt(r=>Bp(r),Wo)}async function Kl(r,e){let t=$(r),n=3,i=e.query,s=t.queries.get(i);s?!s.H_()&&e.J_()&&(n=2):(s=new fl,n=e.J_()?0:1);try{switch(n){case 0:s.z_=await t.onListen(i,!0);break;case 1:s.z_=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(o){let c=Yo(o,`Initialization of query '${Xn(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.j_.push(e),e.Z_(t.onlineState),s.z_&&e.X_(s.z_)&&Hl(t)}async function Wl(r,e){let t=$(r),n=e.query,i=3,s=t.queries.get(n);if(s){let o=s.j_.indexOf(e);o>=0&&(s.j_.splice(o,1),s.j_.length===0?i=e.J_()?0:1:!s.H_()&&e.J_()&&(i=2))}switch(i){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function Aw(r,e){let t=$(r),n=!1;for(let i of e){let s=i.query,o=t.queries.get(s);if(o){for(let c of o.j_)c.X_(i)&&(n=!0);o.z_=i}}n&&Hl(t)}function Sw(r,e,t){let n=$(r),i=n.queries.get(e);if(i)for(let s of i.j_)s.onError(t);n.queries.delete(e)}function Hl(r){r.Y_.forEach(e=>{e.next()})}var ml,dp;(dp=ml||(ml={})).ea="default",dp.Cache="cache";var Oi=class{constructor(e,t,n){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=n||{}}X_(e){if(!this.options.includeMetadataChanges){let n=[];for(let i of e.docChanges)i.type!==3&&n.push(i);e=new Tr(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;let n=t!=="Offline";return(!this.options._a||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;let t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=Tr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==ml.Cache}};var Oo=class{constructor(e){this.key=e}},Vo=class{constructor(e){this.key=e}},gl=class{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=Y(),this.mutatedKeys=Y(),this.Aa=$p(e),this.Ra=new No(this.Aa)}get Va(){return this.Ta}ma(e,t){let n=t?t.fa:new xo,i=t?t.Ra:this.Ra,s=t?t.mutatedKeys:this.mutatedKeys,o=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((f,m)=>{let v=i.get(f),b=zi(this.query,m)?m:null,R=!!v&&this.mutatedKeys.has(v.key),k=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations),P=!1;v&&b?v.data.isEqual(b.data)?R!==k&&(n.track({type:3,doc:b}),P=!0):this.ga(v,b)||(n.track({type:2,doc:b}),P=!0,(u&&this.Aa(b,u)>0||h&&this.Aa(b,h)<0)&&(c=!0)):!v&&b?(n.track({type:0,doc:b}),P=!0):v&&!b&&(n.track({type:1,doc:v}),P=!0,(u||h)&&(c=!0)),P&&(b?(o=o.add(b),s=k?s.add(f):s.delete(f)):(o=o.delete(f),s=s.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){let f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),s=s.delete(f.key),n.track({type:1,doc:f})}return{Ra:o,fa:n,ns:c,mutatedKeys:s}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,i){let s=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;let o=e.fa.G_();o.sort((f,m)=>function(b,R){let k=P=>{switch(P){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return z()}};return k(b)-k(R)}(f.type,m.type)||this.Aa(f.doc,m.doc)),this.pa(n),i=i!=null&&i;let c=t&&!i?this.ya():[],u=this.da.size===0&&this.current&&!i?1:0,h=u!==this.Ea;return this.Ea=u,o.length!==0||h?{snapshot:new Tr(this.query,e.Ra,s,o,e.mutatedKeys,u===0,h,!1,!!n&&n.resumeToken.approximateByteSize()>0),wa:c}:{wa:c}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new xo,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach(t=>this.Ta=this.Ta.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ta=this.Ta.delete(t)),this.current=e.current)}ya(){if(!this.current)return[];let e=this.da;this.da=Y(),this.Ra.forEach(n=>{this.Sa(n.key)&&(this.da=this.da.add(n.key))});let t=[];return e.forEach(n=>{this.da.has(n)||t.push(new Vo(n))}),this.da.forEach(n=>{e.has(n)||t.push(new Oo(n))}),t}ba(e){this.Ta=e.Ts,this.da=Y();let t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return Tr.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}},yl=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},_l=class{constructor(e){this.key=e,this.va=!1}},vl=class{constructor(e,t,n,i,s,o){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.Ca={},this.Fa=new mt(c=>Bp(c),Wo),this.Ma=new Map,this.xa=new Set,this.Oa=new ue(B.comparator),this.Na=new Map,this.La=new Ni,this.Ba={},this.ka=new Map,this.qa=wr.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}};async function Rw(r,e,t=!0){let n=Xo(r),i,s=n.Fa.get(e);return s?(n.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.Da()):i=await Nm(n,e,t,!0),i}async function Pw(r,e){let t=Xo(r);await Nm(t,e,!0,!1)}async function Nm(r,e,t,n){let i=await bo(r.localStore,Je(e)),s=i.targetId,o=r.sharedClientState.addLocalQueryTarget(s,t),c;return n&&(c=await Ql(r,e,s,o==="current",i.resumeToken)),r.isPrimaryClient&&t&&Jo(r.remoteStore,i),c}async function Ql(r,e,t,n,i){r.Ka=(m,v,b)=>async function(k,P,L,j){let U=P.view.ma(L);U.ns&&(U=await tl(k.localStore,P.query,!1).then(({documents:E})=>P.view.ma(E,U)));let O=j&&j.targetChanges.get(P.targetId),q=j&&j.targetMismatches.get(P.targetId)!=null,G=P.view.applyChanges(U,k.isPrimaryClient,O,q);return wl(k,P.targetId,G.wa),G.snapshot}(r,m,v,b);let s=await tl(r.localStore,e,!0),o=new gl(e,s.Ts),c=o.ma(s.documents),u=ki.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",i),h=o.applyChanges(c,r.isPrimaryClient,u);wl(r,t,h.wa);let f=new yl(e,t,o);return r.Fa.set(e,f),r.Ma.has(t)?r.Ma.get(t).push(e):r.Ma.set(t,[e]),h.snapshot}async function Cw(r,e,t){let n=$(r),i=n.Fa.get(e),s=n.Ma.get(i.targetId);if(s.length>1)return n.Ma.set(i.targetId,s.filter(o=>!Wo(o,e))),void n.Fa.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(i.targetId),n.sharedClientState.isActiveQueryTarget(i.targetId)||await Ir(n.localStore,i.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(i.targetId),t&&Er(n.remoteStore,i.targetId),br(n,i.targetId)}).catch(Yt)):(br(n,i.targetId),await Ir(n.localStore,i.targetId,!0))}async function kw(r,e){let t=$(r),n=t.Fa.get(e),i=t.Ma.get(n.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),Er(t.remoteStore,n.targetId))}async function Dw(r,e,t){let n=Zl(r);try{let i=await function(o,c){let u=$(o),h=me.now(),f=c.reduce((b,R)=>b.add(R.key),Y()),m,v;return u.persistence.runTransaction("Locally write mutations","readwrite",b=>{let R=He(),k=Y();return u.cs.getEntries(b,f).next(P=>{R=P,R.forEach((L,j)=>{j.isValidDocument()||(k=k.add(L))})}).next(()=>u.localDocuments.getOverlayedDocuments(b,R)).next(P=>{m=P;let L=[];for(let j of c){let U=zv(j,m.get(j.key).overlayedDocument);U!=null&&L.push(new gt(j.key,U,xp(U.value.mapValue),Ze.exists(!0)))}return u.mutationQueue.addMutationBatch(b,h,L,c)}).next(P=>{v=P;let L=P.applyToLocalDocumentSet(m,k);return u.documentOverlayCache.saveOverlays(b,P.batchId,L)})}).then(()=>({batchId:v.batchId,changes:zp(m)}))}(n.localStore,e);n.sharedClientState.addPendingMutation(i.batchId),function(o,c,u){let h=o.Ba[o.currentUser.toKey()];h||(h=new ue(J)),h=h.insert(c,u),o.Ba[o.currentUser.toKey()]=h}(n,i.batchId,t),await en(n,i.changes),await Pr(n.remoteStore)}catch(i){let s=Yo(i,"Failed to persist write");t.reject(s)}}async function xm(r,e){let t=$(r);try{let n=await hw(t.localStore,e);e.targetChanges.forEach((i,s)=>{let o=t.Na.get(s);o&&(K(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1),i.addedDocuments.size>0?o.va=!0:i.modifiedDocuments.size>0?K(o.va):i.removedDocuments.size>0&&(K(o.va),o.va=!1))}),await en(t,n,e)}catch(n){await Yt(n)}}function fp(r,e,t){let n=$(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let i=[];n.Fa.forEach((s,o)=>{let c=o.view.Z_(e);c.snapshot&&i.push(c.snapshot)}),function(o,c){let u=$(o);u.onlineState=c;let h=!1;u.queries.forEach((f,m)=>{for(let v of m.j_)v.Z_(c)&&(h=!0)}),h&&Hl(u)}(n.eventManager,e),i.length&&n.Ca.d_(i),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function Nw(r,e,t){let n=$(r);n.sharedClientState.updateQueryState(e,"rejected",t);let i=n.Na.get(e),s=i&&i.key;if(s){let o=new ue(B.comparator);o=o.insert(s,Ce.newNoDocument(s,W.min()));let c=Y().add(s),u=new Ci(W.min(),new Map,new ue(J),o,c);await xm(n,u),n.Oa=n.Oa.remove(s),n.Na.delete(e),Xl(n)}else await Ir(n.localStore,e,!1).then(()=>br(n,e,t)).catch(Yt)}async function xw(r,e){let t=$(r),n=e.batch.batchId;try{let i=await lw(t.localStore,e);Yl(t,n,null),Jl(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await en(t,i)}catch(i){await Yt(i)}}async function Ow(r,e,t){let n=$(r);try{let i=await function(o,c){let u=$(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",h=>{let f;return u.mutationQueue.lookupMutationBatch(h,c).next(m=>(K(m!==null),f=m.keys(),u.mutationQueue.removeMutationBatch(h,m))).next(()=>u.mutationQueue.performConsistencyCheck(h)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(h,f,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,f)).next(()=>u.localDocuments.getDocuments(h,f))})}(n.localStore,e);Yl(n,e,t),Jl(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await en(n,i)}catch(i){await Yt(i)}}async function Vw(r,e){let t=$(r);Zt(t.remoteStore)||x("SyncEngine","The network is disabled. The task returned by 'awaitPendingWrites()' will not complete until the network is enabled.");try{let n=await function(o){let c=$(o);return c.persistence.runTransaction("Get highest unacknowledged batch id","readonly",u=>c.mutationQueue.getHighestUnacknowledgedBatchId(u))}(t.localStore);if(n===-1)return void e.resolve();let i=t.ka.get(n)||[];i.push(e),t.ka.set(n,i)}catch(n){let i=Yo(n,"Initialization of waitForPendingWrites() operation failed");e.reject(i)}}function Jl(r,e){(r.ka.get(e)||[]).forEach(t=>{t.resolve()}),r.ka.delete(e)}function Yl(r,e,t){let n=$(r),i=n.Ba[n.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),n.Ba[n.currentUser.toKey()]=i}}function br(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Ma.get(e))r.Fa.delete(n),t&&r.Ca.$a(n,t);r.Ma.delete(e),r.isPrimaryClient&&r.La.gr(e).forEach(n=>{r.La.containsKey(n)||Om(r,n)})}function Om(r,e){r.xa.delete(e.path.canonicalString());let t=r.Oa.get(e);t!==null&&(Er(r.remoteStore,t),r.Oa=r.Oa.remove(e),r.Na.delete(t),Xl(r))}function wl(r,e,t){for(let n of t)n instanceof Oo?(r.La.addReference(n.key,e),Lw(r,n)):n instanceof Vo?(x("SyncEngine","Document no longer in limbo: "+n.key),r.La.removeReference(n.key,e),r.La.containsKey(n.key)||Om(r,n.key)):z()}function Lw(r,e){let t=e.key,n=t.path.canonicalString();r.Oa.get(t)||r.xa.has(n)||(x("SyncEngine","New document in limbo: "+t),r.xa.add(n),Xl(r))}function Xl(r){for(;r.xa.size>0&&r.Oa.size<r.maxConcurrentLimboResolutions;){let e=r.xa.values().next().value;r.xa.delete(e);let t=new B(oe.fromString(e)),n=r.qa.next();r.Na.set(n,new _l(t)),r.Oa=r.Oa.insert(t,n),Jo(r.remoteStore,new vr(Je(ji(t.path)),n,"TargetPurposeLimboResolution",Ve.oe))}}async function en(r,e,t){let n=$(r),i=[],s=[],o=[];n.Fa.isEmpty()||(n.Fa.forEach((c,u)=>{o.push(n.Ka(u,e,t).then(h=>{var f;if((h||t)&&n.isPrimaryClient){let m=h?!h.fromCache:(f=t==null?void 0:t.targetChanges.get(u.targetId))===null||f===void 0?void 0:f.current;n.sharedClientState.updateQueryState(u.targetId,m?"current":"not-current")}if(h){i.push(h);let m=Xu.Wi(u.targetId,h);s.push(m)}}))}),await Promise.all(o),n.Ca.d_(i),await async function(u,h){let f=$(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",m=>S.forEach(h,v=>S.forEach(v.$i,b=>f.persistence.referenceDelegate.addReference(m,v.targetId,b)).next(()=>S.forEach(v.Ui,b=>f.persistence.referenceDelegate.removeReference(m,v.targetId,b)))))}catch(m){if(!Xt(m))throw m;x("LocalStore","Failed to update sequence numbers: "+m)}for(let m of h){let v=m.targetId;if(!m.fromCache){let b=f.os.get(v),R=b.snapshotVersion,k=b.withLastLimboFreeSnapshotVersion(R);f.os=f.os.insert(v,k)}}}(n.localStore,s))}async function Mw(r,e){let t=$(r);if(!t.currentUser.isEqual(e)){x("SyncEngine","User change. New user:",e.toKey());let n=await Im(t.localStore,e);t.currentUser=e,function(s,o){s.ka.forEach(c=>{c.forEach(u=>{u.reject(new F(N.CANCELLED,o))})}),s.ka.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await en(t,n.hs)}}function Fw(r,e){let t=$(r),n=t.Na.get(e);if(n&&n.va)return Y().add(n.key);{let i=Y(),s=t.Ma.get(e);if(!s)return i;for(let o of s){let c=t.Fa.get(o);i=i.unionWith(c.view.Va)}return i}}async function Uw(r,e){let t=$(r),n=await tl(t.localStore,e.query,!0),i=e.view.ba(n);return t.isPrimaryClient&&wl(t,e.targetId,i.wa),i}async function Bw(r,e){let t=$(r);return bm(t.localStore,e).then(n=>en(t,n))}async function qw(r,e,t,n){let i=$(r),s=await function(c,u){let h=$(c),f=$(h.mutationQueue);return h.persistence.runTransaction("Lookup mutation documents","readonly",m=>f.Mn(m,u).next(v=>v?h.localDocuments.getDocuments(m,v):S.resolve(null)))}(i.localStore,e);s!==null?(t==="pending"?await Pr(i.remoteStore):t==="acknowledged"||t==="rejected"?(Yl(i,e,n||null),Jl(i,e),function(c,u){$($(c).mutationQueue).On(u)}(i.localStore,e)):z(),await en(i,s)):x("SyncEngine","Cannot apply mutation batch with id: "+e)}async function $w(r,e){let t=$(r);if(Xo(t),Zl(t),e===!0&&t.Qa!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),i=await pp(t,n.toArray());t.Qa=!0,await hl(t.remoteStore,!0);for(let s of i)Jo(t.remoteStore,s)}else if(e===!1&&t.Qa!==!1){let n=[],i=Promise.resolve();t.Ma.forEach((s,o)=>{t.sharedClientState.isLocalQueryTarget(o)?n.push(o):i=i.then(()=>(br(t,o),Ir(t.localStore,o,!0))),Er(t.remoteStore,o)}),await i,await pp(t,n),function(o){let c=$(o);c.Na.forEach((u,h)=>{Er(c.remoteStore,h)}),c.La.pr(),c.Na=new Map,c.Oa=new ue(B.comparator)}(t),t.Qa=!1,await hl(t.remoteStore,!1)}}async function pp(r,e,t){let n=$(r),i=[],s=[];for(let o of e){let c,u=n.Ma.get(o);if(u&&u.length!==0){c=await bo(n.localStore,Je(u[0]));for(let h of u){let f=n.Fa.get(h),m=await Uw(n,f);m.snapshot&&s.push(m.snapshot)}}else{let h=await Tm(n.localStore,o);c=await bo(n.localStore,h),await Ql(n,Vm(h),o,!1,c.resumeToken)}i.push(c)}return n.Ca.d_(s),i}function Vm(r){return Up(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function jw(r){return function(t){return $($(t).persistence).Qi()}($(r).localStore)}async function zw(r,e,t,n){let i=$(r);if(i.Qa)return void x("SyncEngine","Ignoring unexpected query state notification.");let s=i.Ma.get(e);if(s&&s.length>0)switch(t){case"current":case"not-current":{let o=await bm(i.localStore,qp(s[0])),c=Ci.createSynthesizedRemoteEventForCurrentChange(e,t==="current",ve.EMPTY_BYTE_STRING);await en(i,o,c);break}case"rejected":await Ir(i.localStore,e,!0),br(i,e,n);break;default:z()}}async function Gw(r,e,t){let n=Xo(r);if(n.Qa){for(let i of e){if(n.Ma.has(i)&&n.sharedClientState.isActiveQueryTarget(i)){x("SyncEngine","Adding an already active target "+i);continue}let s=await Tm(n.localStore,i),o=await bo(n.localStore,s);await Ql(n,Vm(s),o.targetId,!1,o.resumeToken),Jo(n.remoteStore,o)}for(let i of t)n.Ma.has(i)&&await Ir(n.localStore,i,!1).then(()=>{Er(n.remoteStore,i),br(n,i)}).catch(Yt)}}function Xo(r){let e=$(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=xm.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Fw.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Nw.bind(null,e),e.Ca.d_=Aw.bind(null,e.eventManager),e.Ca.$a=Sw.bind(null,e.eventManager),e}function Zl(r){let e=$(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=xw.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Ow.bind(null,e),e}var Pn=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Ho(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return wm(this.persistence,new To,e.initialUser,this.serializer)}Ga(e){return new Io(Eo.Zr,this.serializer)}Wa(e){return new Ro}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Pn.provider={build:()=>new Pn};var Lo=class extends Pn{constructor(e,t,n){super(),this.Ja=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Ja.initialize(this,e),await Zl(this.Ja.syncEngine),await Pr(this.Ja.remoteStore),await this.persistence.yi(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}za(e){return wm(this.persistence,new To,e.initialUser,this.serializer)}ja(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new Lu(n,e.asyncQueue,t)}Ha(e,t){let n=new Xc(t,this.persistence);return new Yc(e.asyncQueue,n)}Ga(e){let t=vm(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?Xe.withCacheSize(this.cacheSizeBytes):Xe.DEFAULT;return new Yu(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,Sm(),Ws(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Wa(e){return new Ro}},Il=class extends Lo{constructor(e,t){super(e,t,!1),this.Ja=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Ja.syncEngine;this.sharedClientState instanceof wi&&(this.sharedClientState.syncEngine={no:qw.bind(null,t),ro:zw.bind(null,t),io:Gw.bind(null,t),Qi:jw.bind(null,t),eo:Bw.bind(null,t)},await this.sharedClientState.start()),await this.persistence.yi(async n=>{await $w(this.Ja.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}Wa(e){let t=Sm();if(!wi.D(t))throw new F(N.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=vm(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new wi(t,e.asyncQueue,n,e.clientId,e.initialUser)}},Cn=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>fp(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=Mw.bind(null,this.syncEngine),await hl(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new pl}()}createDatastore(e){let t=Ho(e.databaseInfo.databaseId),n=function(s){return new sl(s)}(e.databaseInfo);return function(s,o,c,u){return new cl(s,o,c,u)}(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return function(n,i,s,o,c){return new ll(n,i,s,o,c)}(this.localStore,this.datastore,e.asyncQueue,t=>fp(this.syncEngine,t,0),function(){return Po.D()?new Po:new rl}())}createSyncEngine(e,t){return function(i,s,o,c,u,h,f){let m=new vl(i,s,o,c,u,h);return f&&(m.Qa=!0),m}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(i){let s=$(i);x("RemoteStore","RemoteStore shutting down."),s.L_.add(5),await Gi(s),s.k_.shutdown(),s.q_.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Cn.provider={build:()=>new Cn};var Vi=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):pe("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var El=class{constructor(e,t,n,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this.databaseInfo=i,this.user=_e.UNAUTHENTICATED,this.clientId=Qs.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(n,async o=>{x("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(n,o=>(x("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new Qe;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=Yo(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}};async function Bc(r,e){r.asyncQueue.verifyOperationInProgress(),x("FirestoreClient","Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async i=>{n.isEqual(i)||(await Im(e.localStore,i),n=i)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function mp(r,e){r.asyncQueue.verifyOperationInProgress();let t=await Kw(r);x("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>lp(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,i)=>lp(e.remoteStore,i)),r._onlineComponents=e}async function Kw(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){x("FirestoreClient","Using user provided OfflineComponentProvider");try{await Bc(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(i){return i.name==="FirebaseError"?i.code===N.FAILED_PRECONDITION||i.code===N.UNIMPLEMENTED:!(typeof DOMException!="undefined"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(t))throw t;or("Error using user provided cache. Falling back to memory cache: "+t),await Bc(r,new Pn)}}else x("FirestoreClient","Using default OfflineComponentProvider"),await Bc(r,new Pn);return r._offlineComponents}async function Lm(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(x("FirestoreClient","Using user provided OnlineComponentProvider"),await mp(r,r._uninitializedComponentsProvider._online)):(x("FirestoreClient","Using default OnlineComponentProvider"),await mp(r,new Cn))),r._onlineComponents}function Mm(r){return Lm(r).then(e=>e.syncEngine)}async function Mo(r){let e=await Lm(r),t=e.eventManager;return t.onListen=Rw.bind(null,e.syncEngine),t.onUnlisten=Cw.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Pw.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=kw.bind(null,e.syncEngine),t}function Ww(r,e,t={}){let n=new Qe;return r.asyncQueue.enqueueAndForget(async()=>function(s,o,c,u,h){let f=new Vi({next:v=>{f.Za(),o.enqueueAndForget(()=>Wl(s,m));let b=v.docs.has(c);!b&&v.fromCache?h.reject(new F(N.UNAVAILABLE,"Failed to get document because the client is offline.")):b&&v.fromCache&&u&&u.source==="server"?h.reject(new F(N.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(v)},error:v=>h.reject(v)}),m=new Oi(ji(c.path),f,{includeMetadataChanges:!0,_a:!0});return Kl(s,m)}(await Mo(r),r.asyncQueue,e,t,n)),n.promise}function Hw(r,e,t={}){let n=new Qe;return r.asyncQueue.enqueueAndForget(async()=>function(s,o,c,u,h){let f=new Vi({next:v=>{f.Za(),o.enqueueAndForget(()=>Wl(s,m)),v.fromCache&&u.source==="server"?h.reject(new F(N.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(v)},error:v=>h.reject(v)}),m=new Oi(c,f,{includeMetadataChanges:!0,_a:!0});return Kl(s,m)}(await Mo(r),r.asyncQueue,e,t,n)),n.promise}function Fm(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}var gp=new Map;function Um(r,e,t){if(!t)throw new F(N.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function Qw(r,e,t,n){if(e===!0&&n===!0)throw new F(N.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function yp(r){if(!B.isDocumentKey(r))throw new F(N.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function _p(r){if(B.isDocumentKey(r))throw new F(N.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function eh(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=function(n){return n.constructor?n.constructor.name:null}(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":z()}function et(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new F(N.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=eh(r);throw new F(N.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}var Fo=class{constructor(e){var t,n;if(e.host===void 0){if(e.ssl!==void 0)throw new F(N.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new F(N.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Qw("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Fm((n=e.experimentalLongPollingOptions)!==null&&n!==void 0?n:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new F(N.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new F(N.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new F(N.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(n,i){return n.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Ar=class{constructor(e,t,n,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Fo({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new F(N.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new F(N.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Fo(e),e.credentials!==void 0&&(this._authCredentials=function(n){if(!n)return new qc;switch(n.type){case"firstParty":return new Gc(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new F(N.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let n=gp.get(t);n&&(x("ComponentProvider","Removing Datastore"),gp.delete(t),n.terminate())}(this),Promise.resolve()}};function Bm(r,e,t,n={}){var i;let s=(r=et(r,Ar))._getSettings(),o=`${e}:${t}`;if(s.host!=="firestore.googleapis.com"&&s.host!==o&&or("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),r._setSettings(Object.assign(Object.assign({},s),{host:o,ssl:!1})),n.mockUserToken){let c,u;if(typeof n.mockUserToken=="string")c=n.mockUserToken,u=_e.MOCK_USER;else{c=Hd(n.mockUserToken,(i=r._app)===null||i===void 0?void 0:i.options.projectId);let h=n.mockUserToken.sub||n.mockUserToken.user_id;if(!h)throw new F(N.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");u=new _e(h)}r._authCredentials=new $c(new Hs(c,u))}}var Li=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},je=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new jt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}},jt=class r extends Li{constructor(e,t,n){super(e,t,ji(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new je(this.firestore,null,new B(e))}withConverter(e){return new r(this.firestore,e,this._path)}};function Ki(r,e,...t){if(r=$e(r),Um("collection","path",e),r instanceof Ar){let n=oe.fromString(e,...t);return _p(n),new jt(r,null,n)}{if(!(r instanceof je||r instanceof jt))throw new F(N.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(oe.fromString(e,...t));return _p(n),new jt(r.firestore,null,n)}}function kr(r,e,...t){if(r=$e(r),arguments.length===1&&(e=Qs.newId()),Um("doc","path",e),r instanceof Ar){let n=oe.fromString(e,...t);return yp(n),new je(r,null,new B(n))}{if(!(r instanceof je||r instanceof jt))throw new F(N.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(oe.fromString(e,...t));return yp(n),new je(r.firestore,r instanceof jt?r.converter:null,new B(n))}}var Uo=class{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new Co(this,"async_queue_retry"),this.Vu=()=>{let n=Ws();n&&x("AsyncQueue","Visibility state changed to "+n.visibilityState),this.t_.jo()},this.mu=e;let t=Ws();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;let t=Ws();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise(()=>{});let t=new Qe;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Pu.push(e),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!Xt(e))throw e;x("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(e){let t=this.mu.then(()=>(this.du=!0,e().catch(n=>{this.Eu=n,this.du=!1;let i=function(o){let c=o.message||"";return o.stack&&(c=o.stack.includes(o.message)?o.stack:o.message+`
`+o.stack),c}(n);throw pe("INTERNAL UNHANDLED ERROR: ",i),n}).then(n=>(this.du=!1,n))));return this.mu=t,t}enqueueAfterDelay(e,t,n){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);let i=dl.createAndSchedule(this,e,t,n,s=>this.yu(s));return this.Tu.push(i),i}fu(){this.Eu&&z()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(let t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then(()=>{this.Tu.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(let t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()})}Du(e){this.Ru.push(e)}yu(e){let t=this.Tu.indexOf(e);this.Tu.splice(t,1)}};function vp(r){return function(t,n){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of n)if(s in i&&typeof i[s]=="function")return!0;return!1}(r,["next","error","complete"])}var yt=class extends Ar{constructor(e,t,n,i){super(e,t,n,i),this.type="firestore",this._queue=new Uo,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Uo(e),this._firestoreClient=void 0,await e}}};function qm(r,e,t){t||(t="(default)");let n=Ls(r,"firestore");if(n.isInitialized(t)){let i=n.getImmediate({identifier:t}),s=n.getOptions(t);if(Ot(s,e))return i;throw new F(N.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new F(N.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new F(N.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return n.initialize({options:e,instanceIdentifier:t})}function Wi(r){if(r._terminated)throw new F(N.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||Jw(r),r._firestoreClient}function Jw(r){var e,t,n;let i=r._freezeSettings(),s=function(c,u,h,f){return new Zc(c,u,h,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Fm(f.experimentalLongPollingOptions),f.useFetchStreams)}(r._databaseId,((e=r._app)===null||e===void 0?void 0:e.options.appId)||"",r._persistenceKey,i);r._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((n=i.localCache)===null||n===void 0)&&n._onlineComponentProvider)&&(r._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),r._firestoreClient=new El(r._authCredentials,r._appCheckCredentials,r._queue,s,r._componentsProvider&&function(c){let u=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(u),_online:u}}(r._componentsProvider))}function $m(r){return function(t){let n=new Qe;return t.asyncQueue.enqueueAndForget(async()=>Vw(await Mm(t),n)),n.promise}(Wi(r=et(r,yt)))}var Mi=class r{constructor(e){this._byteString=e}static fromBase64String(e){try{return new r(ve.fromBase64String(e))}catch(t){throw new F(N.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new r(ve.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}};var Fi=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new F(N.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Te(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Bo=class{constructor(e){this._methodName=e}};var Ui=class{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new F(N.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new F(N.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return J(this._lat,e._lat)||J(this._long,e._long)}};var Bi=class{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(n,i){if(n.length!==i.length)return!1;for(let s=0;s<n.length;++s)if(n[s]!==i[s])return!1;return!0}(this._values,e._values)}};var Yw=/^__.*__$/,Tl=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new gt(e,this.data,this.fieldMask,t,this.fieldTransforms):new Qt(e,this.data,t,this.fieldTransforms)}};function jm(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw z()}}var bl=class r{constructor(e,t,n,i,s,o){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=i,s===void 0&&this.vu(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new r(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;let n=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Fu({path:n,xu:!1});return i.Ou(e),i}Nu(e){var t;let n=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Fu({path:n,xu:!1});return i.vu(),i}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return qo(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(jm(this.Cu)&&Yw.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}},Al=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||Ho(e)}Qu(e,t,n,i=!1){return new bl({Cu:e,methodName:t,qu:n,path:Te.emptyPath(),xu:!1,ku:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Xw(r){let e=r._freezeSettings(),t=Ho(r._databaseId);return new Al(r._databaseId,!!e.ignoreUndefinedProperties,t)}function Zw(r,e,t,n,i,s={}){let o=r.Qu(s.merge||s.mergeFields?2:0,e,t,i);Wm("Data must be an object, but it was:",o,n);let c=Gm(n,o),u,h;if(s.merge)u=new at(o.fieldMask),h=o.fieldTransforms;else if(s.mergeFields){let f=[];for(let m of s.mergeFields){let v=eI(e,m,t);if(!o.contains(v))throw new F(N.INVALID_ARGUMENT,`Field '${v}' is specified in your field mask but missing from your input data.`);nI(f,v)||f.push(v)}u=new at(f),h=o.fieldTransforms.filter(m=>u.covers(m.field))}else u=null,h=o.fieldTransforms;return new Tl(new We(c),u,h)}function zm(r,e){if(Km(r=$e(r)))return Wm("Unsupported field value:",e,r),Gm(r,e);if(r instanceof Bo)return function(n,i){if(!jm(i.Cu))throw i.Bu(`${n._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Bu(`${n._methodName}() is not currently supported inside arrays`);let s=n._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return function(n,i){let s=[],o=0;for(let c of n){let u=zm(c,i.Lu(o));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),o++}return{arrayValue:{values:s}}}(r,e)}return function(n,i){if((n=$e(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return Uv(i.serializer,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){let s=me.fromDate(n);return{timestampValue:_r(i.serializer,s)}}if(n instanceof me){let s=new me(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:_r(i.serializer,s)}}if(n instanceof Ui)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof Mi)return{bytesValue:em(i.serializer,n._byteString)};if(n instanceof je){let s=i.databaseId,o=n.firestore._databaseId;if(!o.isEqual(s))throw i.Bu(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:ql(n.firestore._databaseId||i.databaseId,n._key.path)}}if(n instanceof Bi)return function(o,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:o.toArray().map(u=>{if(typeof u!="number")throw c.Bu("VectorValues must only contain numeric values.");return Bl(c.serializer,u)})}}}}}}(n,i);throw i.Bu(`Unsupported field value: ${eh(n)}`)}(r,e)}function Gm(r,e){let t={};return kp(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Rr(r,(n,i)=>{let s=zm(i,e.Mu(n));s!=null&&(t[n]=s)}),{mapValue:{fields:t}}}function Km(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof me||r instanceof Ui||r instanceof Mi||r instanceof je||r instanceof Bo||r instanceof Bi)}function Wm(r,e,t){if(!Km(t)||!function(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}(t)){let n=eh(t);throw n==="an object"?e.Bu(r+" a custom object"):e.Bu(r+" "+n)}}function eI(r,e,t){if((e=$e(e))instanceof Fi)return e._internalPath;if(typeof e=="string")return Hm(r,e);throw qo("Field path arguments must be of type string or ",r,!1,void 0,t)}var tI=new RegExp("[~\\*/\\[\\]]");function Hm(r,e,t){if(e.search(tI)>=0)throw qo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new Fi(...e.split("."))._internalPath}catch{throw qo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function qo(r,e,t,n,i){let s=n&&!n.isEmpty(),o=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||o)&&(u+=" (found",s&&(u+=` in field ${n}`),o&&(u+=` in document ${i}`),u+=")"),new F(N.INVALID_ARGUMENT,c+r+u)}function nI(r,e){return r.some(t=>t.isEqual(e))}var $o=class{constructor(e,t,n,i,s){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new je(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Sl(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Qm("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Sl=class extends $o{data(){return super.data()}};function Qm(r,e){return typeof e=="string"?Hm(r,e):e instanceof Fi?e._internalPath:e._delegate._internalPath}function Jm(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new F(N.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Rl=class{convertValue(e,t="none"){switch(En(e)){case 0:return null;case 1:return e.booleanValue;case 2:return he(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(zt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw z()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return Rr(e,(i,s)=>{n[i]=this.convertValue(s,t)}),n}convertVectorValue(e){var t,n,i;let s=(i=(n=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||n===void 0?void 0:n.values)===null||i===void 0?void 0:i.map(o=>he(o.doubleValue));return new Bi(s)}convertGeoPoint(e){return new Ui(he(e.latitude),he(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":let n=Ll(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(bi(e));default:return null}}convertTimestamp(e){let t=Rt(e);return new me(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=oe.fromString(e);K(lm(n));let i=new lr(n.get(1),n.get(3)),s=new B(n.popFirst(5));return i.isEqual(t)||pe(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function rI(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}var _n=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},jo=class extends $o{constructor(e,t,n,i,s,o){super(e,t,n,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new sr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(Qm("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}},sr=class extends jo{data(e={}){return super.data(e)}},zo=class{constructor(e,t,n,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new _n(i.hasPendingWrites,i.fromCache),this.query=n}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new sr(this._firestore,this._userDataWriter,n.key,n,new _n(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new F(N.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(c=>{let u=new sr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new _n(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(c=>s||c.type!==3).map(c=>{let u=new sr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new _n(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,f=-1;return c.type!==0&&(h=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),f=o.indexOf(c.doc.key)),{type:iI(c.type),doc:u,oldIndex:h,newIndex:f}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}};function iI(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return z()}}function Ym(r){r=et(r,je);let e=et(r.firestore,yt);return Ww(Wi(e),r._key).then(t=>eg(e,r,t))}var qi=class extends Rl{constructor(e){super(),this.firestore=e}convertBytes(e){return new Mi(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new je(this.firestore,null,t)}};function th(r){r=et(r,Li);let e=et(r.firestore,yt),t=Wi(e),n=new qi(e);return Jm(r._query),Hw(t,r._query).then(i=>new zo(e,n,r,i))}function Zo(r,e,t){r=et(r,je);let n=et(r.firestore,yt),i=rI(r.converter,e,t);return Zm(n,[Zw(Xw(n),"setDoc",r._key,i,r.converter!==null,t).toMutation(r._key,Ze.none())])}function Xm(r){return Zm(et(r.firestore,yt),[new yr(r._key,Ze.none())])}function nh(r,...e){var t,n,i;r=$e(r);let s={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||vp(e[o])||(s=e[o],o++);let c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(vp(e[o])){let m=e[o];e[o]=(t=m.next)===null||t===void 0?void 0:t.bind(m),e[o+1]=(n=m.error)===null||n===void 0?void 0:n.bind(m),e[o+2]=(i=m.complete)===null||i===void 0?void 0:i.bind(m)}let u,h,f;if(r instanceof je)h=et(r.firestore,yt),f=ji(r._key.path),u={next:m=>{e[o]&&e[o](eg(h,r,m))},error:e[o+1],complete:e[o+2]};else{let m=et(r,Li);h=et(m.firestore,yt),f=m._query;let v=new qi(h);u={next:b=>{e[o]&&e[o](new zo(h,v,m,b))},error:e[o+1],complete:e[o+2]},Jm(r._query)}return function(v,b,R,k){let P=new Vi(k),L=new Oi(b,P,R);return v.asyncQueue.enqueueAndForget(async()=>Kl(await Mo(v),L)),()=>{P.Za(),v.asyncQueue.enqueueAndForget(async()=>Wl(await Mo(v),L))}}(Wi(h),f,c,u)}function Zm(r,e){return function(n,i){let s=new Qe;return n.asyncQueue.enqueueAndForget(async()=>Dw(await Mm(n),i,s)),s.promise}(Wi(r),e)}function eg(r,e,t){let n=t.docs.get(e._key),i=new qi(r);return new jo(r,i,e._key,n,new _n(t.hasPendingWrites,t.fromCache),e.converter)}var Pl=class{constructor(e){let t;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=sI(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function tg(r){return new Pl(r)}var Cl=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Cn.provider,this._offlineComponentProvider={build:t=>new Lo(t,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}},kl=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Cn.provider,this._offlineComponentProvider={build:t=>new Il(t,e==null?void 0:e.cacheSizeBytes)}}};function sI(r){return new Cl(r==null?void 0:r.forceOwnership)}function ng(){return new kl}(function(e,t=!0){(function(i){Sr=i})(Gn),Lt(new Ye("firestore",(n,{instanceIdentifier:i,options:s})=>{let o=n.getProvider("app").getImmediate(),c=new yt(new jc(n.getProvider("auth-internal")),new Wc(n.getProvider("app-check-internal")),function(h,f){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new F(N.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new lr(h.options.projectId,f)}(o,i),o);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c},"PUBLIC").setMultipleInstances(!0)),ot(vf,"4.7.3",e),ot(vf,"4.7.3","esm2017")})();function ea(r,e){var t={};for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&e.indexOf(n)<0&&(t[n]=r[n]);if(r!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,n=Object.getOwnPropertySymbols(r);i<n.length;i++)e.indexOf(n[i])<0&&Object.prototype.propertyIsEnumerable.call(r,n[i])&&(t[n[i]]=r[n[i]]);return t}function yg(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var _g=yg,vg=new Tt("auth","Firebase",yg());var ra=new Vt("@firebase/auth");function oI(r,...e){ra.logLevel<=X.WARN&&ra.warn(`Auth (${Gn}): ${r}`,...e)}function na(r,...e){ra.logLevel<=X.ERROR&&ra.error(`Auth (${Gn}): ${r}`,...e)}function Pt(r,...e){throw Eh(r,...e)}function Dr(r,...e){return Eh(r,...e)}function wg(r,e,t){let n=Object.assign(Object.assign({},_g()),{[e]:t});return new Tt("auth","Firebase",n).create(e,{appName:r.name})}function Nr(r){return wg(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Eh(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return vg.create(r,...e)}function H(r,e,...t){if(!r)throw Eh(e,...t)}function _t(r){let e="INTERNAL ASSERTION FAILED: "+r;throw na(e),new Error(e)}function Dn(r,e){r||_t(e)}function aI(){return rg()==="http:"||rg()==="https:"}function rg(){var r;return typeof self!="undefined"&&((r=self.location)===null||r===void 0?void 0:r.protocol)||null}function cI(){return typeof navigator!="undefined"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(aI()||Yd()||"connection"in navigator)?navigator.onLine:!0}function uI(){if(typeof navigator=="undefined")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}var Nn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Dn(t>e,"Short delay should be less than long delay!"),this.isMobile=Qd()||Xd()}get(){return cI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function lI(r,e){Dn(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var ia=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self!="undefined"&&"fetch"in self)return self.fetch;if(typeof globalThis!="undefined"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch!="undefined")return fetch;_t("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self!="undefined"&&"Headers"in self)return self.Headers;if(typeof globalThis!="undefined"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers!="undefined")return Headers;_t("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self!="undefined"&&"Response"in self)return self.Response;if(typeof globalThis!="undefined"&&globalThis.Response)return globalThis.Response;if(typeof Response!="undefined")return Response;_t("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var hI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var dI=new Nn(3e4,6e4);function Re(r,e){return r.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:r.tenantId}):e}async function qe(r,e,t,n,i={}){return Ig(r,i,async()=>{let s={},o={};n&&(e==="GET"?o=n:s={body:JSON.stringify(n)});let c=xs(Object.assign({key:r.config.apiKey},o)).slice(1),u=await r._getAdditionalHeaders();u["Content-Type"]="application/json",r.languageCode&&(u["X-Firebase-Locale"]=r.languageCode);let h=Object.assign({method:e,headers:u},s);return Jd()||(h.referrerPolicy="no-referrer"),ia.fetch()(Eg(r,r.config.apiHost,t,c),h)})}async function Ig(r,e,t){r._canInitEmulator=!1;let n=Object.assign(Object.assign({},hI),e);try{let i=new sh(r),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw Hi(r,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let c=s.ok?o.errorMessage:o.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Hi(r,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw Hi(r,"email-already-in-use",o);if(u==="USER_DISABLED")throw Hi(r,"user-disabled",o);let f=n[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw wg(r,f,h);Pt(r,f)}}catch(i){if(i instanceof Ke)throw i;Pt(r,"network-request-failed",{message:String(i)})}}async function Ln(r,e,t,n,i={}){let s=await qe(r,e,t,n,i);return"mfaPendingCredential"in s&&Pt(r,"multi-factor-auth-required",{_serverResponse:s}),s}function Eg(r,e,t,n){let i=`${e}${t}?${n}`;return r.config.emulator?lI(r.config,i):`${r.config.apiScheme}://${i}`}function fI(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var sh=class{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(Dr(this.auth,"network-request-failed")),dI.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}};function Hi(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let i=Dr(r,e,n);return i.customData._tokenResponse=t,i}function ig(r){return r!==void 0&&r.enterprise!==void 0}var oh=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return fI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}};async function pI(r,e){return qe(r,"GET","/v2/recaptchaConfig",Re(r,e))}async function mI(r,e){return qe(r,"POST","/v1/accounts:delete",e)}async function Tg(r,e){return qe(r,"POST","/v1/accounts:lookup",e)}function Qi(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function bg(r,e=!1){let t=$e(r),n=await t.getIdToken(e),i=Th(n);H(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,o=s==null?void 0:s.sign_in_provider;return{claims:i,token:n,authTime:Qi(rh(i.auth_time)),issuedAtTime:Qi(rh(i.iat)),expirationTime:Qi(rh(i.exp)),signInProvider:o||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function rh(r){return Number(r)*1e3}function Th(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return na("JWT malformed, contained fewer than 3 sections"),null;try{let i=dc(t);return i?JSON.parse(i):(na("Failed to decode base64 JWT payload"),null)}catch(i){return na("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function sg(r){let e=Th(r);return H(e,"internal-error"),H(typeof e.exp!="undefined","internal-error"),H(typeof e.iat!="undefined","internal-error"),Number(e.exp)-Number(e.iat)}async function Yi(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw n instanceof Ke&&gI(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function gI({code:r}){return r==="auth/user-disabled"||r==="auth/user-token-expired"}var ah=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var Xi=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Qi(this.lastLoginAt),this.creationTime=Qi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function sa(r){var e;let t=r.auth,n=await r.getIdToken(),i=await Yi(r,Tg(t,{idToken:n}));H(i==null?void 0:i.users.length,t,"internal-error");let s=i.users[0];r._notifyReloadListener(s);let o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?Sg(s.providerUserInfo):[],c=yI(r.providerData,o),u=r.isAnonymous,h=!(r.email&&s.passwordHash)&&!(c!=null&&c.length),f=u?h:!1,m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new Xi(s.createdAt,s.lastLoginAt),isAnonymous:f};Object.assign(r,m)}async function Ag(r){let e=$e(r);await sa(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function yI(r,e){return[...r.filter(n=>!e.some(i=>i.providerId===n.providerId)),...e]}function Sg(r){return r.map(e=>{var{providerId:t}=e,n=ea(e,["providerId"]);return{providerId:t,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}})}async function _I(r,e){let t=await Ig(r,{},async()=>{let n=xs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=r.config,o=Eg(r,i,"/v1/token",`key=${s}`),c=await r._getAdditionalHeaders();return c["Content-Type"]="application/x-www-form-urlencoded",ia.fetch()(o,{method:"POST",headers:c,body:n})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function vI(r,e){return qe(r,"POST","/v2/accounts:revokeToken",Re(r,e))}var Ji=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){H(e.idToken,"internal-error"),H(typeof e.idToken!="undefined","internal-error"),H(typeof e.refreshToken!="undefined","internal-error");let t="expiresIn"in e&&typeof e.expiresIn!="undefined"?Number(e.expiresIn):sg(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){H(e.length!==0,"internal-error");let t=sg(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(H(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:i,expiresIn:s}=await _I(e,t);this.updateTokensAndExpiration(n,i,Number(s))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:i,expirationTime:s}=t,o=new r;return n&&(H(typeof n=="string","internal-error",{appName:e}),o.refreshToken=n),i&&(H(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(H(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return _t("not implemented")}};function tn(r,e){H(typeof r=="string"||typeof r=="undefined","internal-error",{appName:e})}var Or=class r{constructor(e){var{uid:t,auth:n,stsTokenManager:i}=e,s=ea(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new ah(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=n,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Xi(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Yi(this,this.stsTokenManager.getToken(this.auth,e));return H(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return bg(this,e)}reload(){return Ag(this)}_assign(e){this!==e&&(H(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new r(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){H(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await sa(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Mt(this.auth.app))return Promise.reject(Nr(this.auth));let e=await this.getIdToken();return await Yi(this,mI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var n,i,s,o,c,u,h,f;let m=(n=t.displayName)!==null&&n!==void 0?n:void 0,v=(i=t.email)!==null&&i!==void 0?i:void 0,b=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,R=(o=t.photoURL)!==null&&o!==void 0?o:void 0,k=(c=t.tenantId)!==null&&c!==void 0?c:void 0,P=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,L=(h=t.createdAt)!==null&&h!==void 0?h:void 0,j=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:U,emailVerified:O,isAnonymous:q,providerData:G,stsTokenManager:E}=t;H(U&&E,e,"internal-error");let g=Ji.fromJSON(this.name,E);H(typeof U=="string",e,"internal-error"),tn(m,e.name),tn(v,e.name),H(typeof O=="boolean",e,"internal-error"),H(typeof q=="boolean",e,"internal-error"),tn(b,e.name),tn(R,e.name),tn(k,e.name),tn(P,e.name),tn(L,e.name),tn(j,e.name);let w=new r({uid:U,auth:e,email:v,emailVerified:O,displayName:m,isAnonymous:q,photoURL:R,phoneNumber:b,tenantId:k,stsTokenManager:g,createdAt:L,lastLoginAt:j});return G&&Array.isArray(G)&&(w.providerData=G.map(y=>Object.assign({},y))),P&&(w._redirectEventId=P),w}static async _fromIdTokenResponse(e,t,n=!1){let i=new Ji;i.updateFromServerResponse(t);let s=new r({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:n});return await sa(s),s}static async _fromGetAccountInfoResponse(e,t,n){let i=t.users[0];H(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Sg(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),c=new Ji;c.updateFromIdToken(n);let u=new r({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:o}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Xi(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(u,h),u}};var og=new Map;function kn(r){Dn(r instanceof Function,"Expected a class definition");let e=og.get(r);return e?(Dn(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,og.set(r,e),e)}var oa=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};oa.type="NONE";var ch=oa;function ih(r,e,t){return`firebase:${r}:${e}:${t}`}var aa=class r{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;let{config:i,name:s}=this.auth;this.fullUserKey=ih(this.userKey,i.apiKey,s),this.fullPersistenceKey=ih("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);return e?Or._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,n="authUser"){if(!t.length)return new r(kn(ch),e,n);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||kn(ch),o=ih(n,e.config.apiKey,e.name),c=null;for(let h of t)try{let f=await h._get(o);if(f){let m=Or._fromJSON(e,f);h!==s&&(c=m),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new r(s,e,n):(s=u[0],c&&await s._set(o,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(o)}catch{}})),new r(s,e,n))}};function ag(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Rg(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(wI(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Cg(e))return"Blackberry";if(kg(e))return"Webos";if(II(e))return"Safari";if((e.includes("chrome/")||EI(e))&&!e.includes("edge/"))return"Chrome";if(Pg(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if((n==null?void 0:n.length)===2)return n[1]}return"Other"}function wI(r=Ee()){return/firefox\//i.test(r)}function II(r=Ee()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function EI(r=Ee()){return/crios\//i.test(r)}function Rg(r=Ee()){return/iemobile/i.test(r)}function Pg(r=Ee()){return/android/i.test(r)}function Cg(r=Ee()){return/blackberry/i.test(r)}function kg(r=Ee()){return/webos/i.test(r)}function TI(r=Ee()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function bI(){return Zd()&&document.documentMode===10}function AI(r=Ee()){return TI(r)||Pg(r)||kg(r)||Cg(r)||/windows phone/i.test(r)||Rg(r)}function Dg(r,e=[]){let t;switch(r){case"Browser":t=ag(Ee());break;case"Worker":t=`${ag(Ee())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Gn}/${n}`}var uh=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=s=>new Promise((o,c)=>{try{let u=e(s);o(u)}catch(u){c(u)}});n.onAbort=t,this.queue.push(n);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n==null?void 0:n.message})}}};async function SI(r,e={}){return qe(r,"GET","/v2/passwordPolicy",Re(r,e))}var RI=6,lh=class{constructor(e){var t,n,i,s;let o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:RI,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(n=e.allowedNonAlphanumericCharacters)===null||n===void 0?void 0:n.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,n,i,s,o,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(n=u.meetsMaxPasswordLength)!==null&&n!==void 0?n:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let i=0;i<e.length;i++)n=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var hh=class{constructor(e,t,n,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ca(this),this.idTokenSubscription=new ca(this),this.beforeStateQueue=new uh(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=vg,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=kn(t)),this._initializationPromise=this.queue(async()=>{var n,i;if(!this._deleted&&(this.persistenceManager=await aa.create(this,e),!this._deleted)){if(!((n=this._popupRedirectResolver)===null||n===void 0)&&n._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Tg(this,{idToken:e}),n=await Or._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Mt(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let n=await this.assertedPersistence.getCurrentUser(),i=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i==null?void 0:i._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&(u!=null&&u.user)&&(i=u.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return H(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await sa(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=uI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Mt(this.app))return Promise.reject(Nr(this));let t=e?$e(e):null;return t&&H(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&H(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Mt(this.app)?Promise.reject(Nr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Mt(this.app)?Promise.reject(Nr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(kn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await SI(this),t=new lh(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Tt("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await vI(this,n)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&kn(e)||this._popupRedirectResolver;H(t,this,"argument-error"),this.redirectPersistenceManager=await aa.create(this,[kn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,n;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let n=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==n&&(this.lastNotifiedUid=n,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(H(c,this,"internal-error"),c.then(()=>{o||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,n,i);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return H(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Dg(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let n=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());n&&(t["X-Firebase-Client"]=n);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&oI(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}};function Ia(r){return $e(r)}var ca=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=tf(t=>this.observer=t)}get next(){return H(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var bh={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function PI(r){bh=r}function CI(r){return bh.loadJS(r)}function kI(){return bh.recaptchaEnterpriseScript}function DI(r){return`__${r}${Math.floor(Math.random()*1e6)}`}var NI="recaptcha-enterprise",xI="NO_RECAPTCHA",dh=class{constructor(e){this.type=NI,this.auth=Ia(e)}async verify(e="verify",t=!1){async function n(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,c)=>{pI(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new oh(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,o(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,o,c){let u=window.grecaptcha;ig(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{o(h)}).catch(()=>{o(xI)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((s,o)=>{n(this.auth).then(c=>{if(!t&&ig(window.grecaptcha))i(c,s,o);else{if(typeof window=="undefined"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=kI();u.length!==0&&(u+=c),CI(u).then(()=>{i(c,s,o)}).catch(h=>{o(h)})}}).catch(c=>{o(c)})})}};async function cg(r,e,t,n=!1){let i=new dh(r),s;try{s=await i.verify(t)}catch{s=await i.verify(t,!0)}let o=Object.assign({},e);return n?Object.assign(o,{captchaResp:s}):Object.assign(o,{captchaResponse:s}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function ug(r,e,t,n){var i;if(!((i=r._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await cg(r,e,t,t==="getOobCode");return n(r,s)}else return n(r,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await cg(r,e,t,t==="getOobCode");return n(r,o)}else return Promise.reject(s)})}function Ea(r,e){let t=Ls(r,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(Ot(s,e!=null?e:{}))return i;Pt(i,"already-initialized")}return t.initialize({options:e})}function OI(r,e){let t=(e==null?void 0:e.persistence)||[],n=(Array.isArray(t)?t:[t]).map(kn);e!=null&&e.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e==null?void 0:e.popupRedirectResolver)}function Ta(r,e,t){let n=Ia(r);H(n._canInitEmulator,n,"emulator-config-failed"),H(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let i=!!(t!=null&&t.disableWarnings),s=Ng(e),{host:o,port:c}=VI(e),u=c===null?"":`:${c}`;n.config.emulator={url:`${s}//${o}${u}/`},n.settings.appVerificationDisabledForTesting=!0,n.emulatorConfig=Object.freeze({host:o,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})}),i||LI()}function Ng(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function VI(r){let e=Ng(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(n);if(i){let s=i[1];return{host:s,port:lg(n.substr(s.length+1))}}else{let[s,o]=n.split(":");return{host:s,port:lg(o)}}}function lg(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function LI(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console!="undefined"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window!="undefined"&&typeof document!="undefined"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}var xn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return _t("not implemented")}_getIdTokenResponse(e){return _t("not implemented")}_linkToIdToken(e,t){return _t("not implemented")}_getReauthenticationResolver(e){return _t("not implemented")}};async function MI(r,e){return qe(r,"POST","/v1/accounts:signUp",e)}async function FI(r,e){return Ln(r,"POST","/v1/accounts:signInWithPassword",Re(r,e))}async function UI(r,e){return Ln(r,"POST","/v1/accounts:signInWithEmailLink",Re(r,e))}async function BI(r,e){return Ln(r,"POST","/v1/accounts:signInWithEmailLink",Re(r,e))}var Zi=class r extends xn{constructor(e,t,n,i=null){super("password",n),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ug(e,t,"signInWithPassword",FI);case"emailLink":return UI(e,{email:this._email,oobCode:this._password});default:Pt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ug(e,n,"signUpPassword",MI);case"emailLink":return BI(e,{idToken:t,email:this._email,oobCode:this._password});default:Pt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function xr(r,e){return Ln(r,"POST","/v1/accounts:signInWithIdp",Re(r,e))}var qI="http://localhost",On=class r extends xn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Pt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:i}=t,s=ea(t,["providerId","signInMethod"]);if(!n||!i)return null;let o=new r(n,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return xr(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,xr(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,xr(e,t)}buildRequest(){let e={requestUri:qI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=xs(t)}return e}};async function $I(r,e){return qe(r,"POST","/v1/accounts:sendVerificationCode",Re(r,e))}async function jI(r,e){return Ln(r,"POST","/v1/accounts:signInWithPhoneNumber",Re(r,e))}async function zI(r,e){let t=await Ln(r,"POST","/v1/accounts:signInWithPhoneNumber",Re(r,e));if(t.temporaryProof)throw Hi(r,"account-exists-with-different-credential",t);return t}var GI={USER_NOT_FOUND:"user-not-found"};async function KI(r,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return Ln(r,"POST","/v1/accounts:signInWithPhoneNumber",Re(r,t),GI)}var es=class r extends xn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return jI(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return zI(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return KI(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:i,temporaryProof:s}=e;return!n&&!t&&!i&&!s?null:new r({verificationId:t,verificationCode:n,phoneNumber:i,temporaryProof:s})}};function WI(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function HI(r){let e=jn(zn(r)).link,t=e?jn(zn(e)).deep_link_id:null,n=jn(zn(r)).deep_link_id;return(n?jn(zn(n)).link:null)||n||t||e||r}var ua=class r{constructor(e){var t,n,i,s,o,c;let u=jn(zn(e)),h=(t=u.apiKey)!==null&&t!==void 0?t:null,f=(n=u.oobCode)!==null&&n!==void 0?n:null,m=WI((i=u.mode)!==null&&i!==void 0?i:null);H(h&&f&&m,"argument-error"),this.apiKey=h,this.operation=m,this.code=f,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=u.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=HI(e);try{return new r(t)}catch{return null}}};var Vr=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return Zi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=ua.parseLink(t);return H(n,"argument-error"),Zi._fromEmailAndCode(e,n.code,n.tenantId)}};Vr.PROVIDER_ID="password";Vr.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Vr.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var fh=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var Lr=class extends fh{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var ts=class r extends Lr{constructor(){super("facebook.com")}static credential(e){return On._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};ts.FACEBOOK_SIGN_IN_METHOD="facebook.com";ts.PROVIDER_ID="facebook.com";var ns=class r extends Lr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return On._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};ns.GOOGLE_SIGN_IN_METHOD="google.com";ns.PROVIDER_ID="google.com";var rs=class r extends Lr{constructor(){super("github.com")}static credential(e){return On._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};rs.GITHUB_SIGN_IN_METHOD="github.com";rs.PROVIDER_ID="github.com";var is=class r extends Lr{constructor(){super("twitter.com")}static credential(e,t){return On._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};is.TWITTER_SIGN_IN_METHOD="twitter.com";is.PROVIDER_ID="twitter.com";var ss=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,i=!1){let s=await Or._fromIdTokenResponse(e,n,i),o=hg(n);return new r({user:s,providerId:o,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let i=hg(n);return new r({user:e,providerId:i,_tokenResponse:n,operationType:t})}};function hg(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}var ph=class r extends Ke{constructor(e,t,n,i){var s;super(t.code,t.message),this.operationType=n,this.user=i,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,i){return new r(e,t,n,i)}};function xg(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?ph._fromErrorAndOperation(r,s,e,n):s})}async function QI(r,e,t=!1){let n=await Yi(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return ss._forOperation(r,"link",n)}async function JI(r,e,t=!1){let{auth:n}=r;if(Mt(n.app))return Promise.reject(Nr(n));let i="reauthenticate";try{let s=await Yi(r,xg(n,i,e,r),t);H(s.idToken,n,"internal-error");let o=Th(s.idToken);H(o,n,"internal-error");let{sub:c}=o;return H(r.uid===c,n,"user-mismatch"),ss._forOperation(r,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&Pt(n,"user-mismatch"),s}}async function YI(r,e,t=!1){if(Mt(r.app))return Promise.reject(Nr(r));let n="signIn",i=await xg(r,n,e),s=await ss._fromIdTokenResponse(r,n,i);return t||await r._updateCurrentUser(s.user),s}function Ah(r,e,t,n){return $e(r).onAuthStateChanged(e,t,n)}function XI(r,e){return qe(r,"POST","/v2/accounts/mfaEnrollment:start",Re(r,e))}function ZI(r,e){return qe(r,"POST","/v2/accounts/mfaEnrollment:finalize",Re(r,e))}function eE(r,e){return qe(r,"POST","/v2/accounts/mfaEnrollment:start",Re(r,e))}function tE(r,e){return qe(r,"POST","/v2/accounts/mfaEnrollment:finalize",Re(r,e))}var la="__sak";var ha=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(la,"1"),this.storage.removeItem(la),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var nE=1e3,rE=10,da=class extends ha{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=AI(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),i=this.localCache[t];n!==i&&e(t,i,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let n=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let o=this.storage.getItem(n);!t&&this.localCache[n]===o||this.notifyListeners(n,o)},s=this.storage.getItem(n);bI()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,rE):i()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let i of Array.from(n))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},nE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};da.type="LOCAL";var ba=da;var mh=class extends ha{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};mh.type="SESSION";function iE(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var fa=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:i,data:s}=t.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:i});let c=Array.from(o).map(async h=>h(t.origin,s)),u=await iE(c);t.ports[0].postMessage({status:"done",eventId:n,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};fa.receivers=[];function Og(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}var gh=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let i=typeof MessageChannel!="undefined"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((c,u)=>{let h=Og("",20);i.port1.start();let f=setTimeout(()=>{u(new Error("unsupported_event"))},n);o={messageChannel:i,onMessage(m){let v=m;if(v.data.eventId===h)switch(v.data.status){case"ack":clearTimeout(f),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(v.data.response);break;default:clearTimeout(f),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function dg(){return window}function Vg(){return typeof dg().WorkerGlobalScope!="undefined"&&typeof dg().importScripts=="function"}async function sE(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function oE(){var r;return((r=navigator==null?void 0:navigator.serviceWorker)===null||r===void 0?void 0:r.controller)||null}function aE(){return Vg()?self:null}var Lg="firebaseLocalStorageDb",cE=1,pa="firebaseLocalStorage",Mg="fbase_key",Vn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Aa(r,e){return r.transaction([pa],e?"readwrite":"readonly").objectStore(pa)}function uE(){let r=indexedDB.deleteDatabase(Lg);return new Vn(r).toPromise()}function yh(){let r=indexedDB.open(Lg,cE);return new Promise((e,t)=>{r.addEventListener("error",()=>{t(r.error)}),r.addEventListener("upgradeneeded",()=>{let n=r.result;try{n.createObjectStore(pa,{keyPath:Mg})}catch(i){t(i)}}),r.addEventListener("success",async()=>{let n=r.result;n.objectStoreNames.contains(pa)?e(n):(n.close(),await uE(),e(await yh()))})})}async function fg(r,e,t){let n=Aa(r,!0).put({[Mg]:e,value:t});return new Vn(n).toPromise()}async function lE(r,e){let t=Aa(r,!1).get(e),n=await new Vn(t).toPromise();return n===void 0?null:n.value}function pg(r,e){let t=Aa(r,!0).delete(e);return new Vn(t).toPromise()}var hE=800,dE=3,ma=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await yh(),this.db)}async _withRetries(e){let t=0;for(;;)try{let n=await this._openDb();return await e(n)}catch(n){if(t++>dE)throw n;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Vg()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=fa._getInstance(aE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await sE(),!this.activeServiceWorker)return;this.sender=new gh(this.activeServiceWorker);let n=await this.sender._send("ping",{},800);n&&!((e=n[0])===null||e===void 0)&&e.fulfilled&&!((t=n[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||oE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await yh();return await fg(e,la,"1"),await pg(e,la),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>fg(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(n=>lE(n,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>pg(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=Aa(i,!1).getAll();return new Vn(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],n=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)n.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!n.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let i of Array.from(n))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),hE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};ma.type="LOCAL";var Sa=ma;function fE(r,e){return qe(r,"POST","/v2/accounts/mfaSignIn:start",Re(r,e))}function pE(r,e){return qe(r,"POST","/v2/accounts/mfaSignIn:finalize",Re(r,e))}function mE(r,e){return qe(r,"POST","/v2/accounts/mfaSignIn:finalize",Re(r,e))}var nb=DI("rcb"),rb=new Nn(3e4,6e4);var gE="recaptcha";async function yE(r,e,t){var n;let i=await t.verify();try{H(typeof i=="string",r,"argument-error"),H(t.type===gE,r,"argument-error");let s;if(typeof e=="string"?s={phoneNumber:e}:s=e,"session"in s){let o=s.session;if("phoneNumber"in s)return H(o.type==="enroll",r,"internal-error"),(await XI(r,{idToken:o.credential,phoneEnrollmentInfo:{phoneNumber:s.phoneNumber,recaptchaToken:i}})).phoneSessionInfo.sessionInfo;{H(o.type==="signin",r,"internal-error");let c=((n=s.multiFactorHint)===null||n===void 0?void 0:n.uid)||s.multiFactorUid;return H(c,r,"missing-multi-factor-info"),(await fE(r,{mfaPendingCredential:o.credential,mfaEnrollmentId:c,phoneSignInInfo:{recaptchaToken:i}})).phoneResponseInfo.sessionInfo}}else{let{sessionInfo:o}=await $I(r,{phoneNumber:s.phoneNumber,recaptchaToken:i});return o}}finally{t._reset()}}var os=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=Ia(e)}verifyPhoneNumber(e,t){return yE(this.auth,e,$e(t))}static credential(e,t){return es._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?es._fromTokenResponse(t,n):null}};os.PROVIDER_ID="phone";os.PHONE_SIGN_IN_METHOD="phone";var as=class extends xn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return xr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return xr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return xr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function _E(r){return YI(r.auth,new as(r),r.bypassAuthState)}function vE(r){let{auth:e,user:t}=r;return H(t,e,"internal-error"),JI(t,new as(r),r.bypassAuthState)}async function wE(r){let{auth:e,user:t}=r;return H(t,e,"internal-error"),QI(t,new as(r),r.bypassAuthState)}var _h=class{constructor(e,t,n,i,s=!1){this.auth=e,this.resolver=n,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:n,postBody:i,tenantId:s,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:n,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return _E;case"linkViaPopup":case"linkViaRedirect":return wE;case"reauthViaPopup":case"reauthViaRedirect":return vE;default:Pt(this.auth,"internal-error")}}resolve(e){Dn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Dn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var IE=new Nn(2e3,1e4);var vh=class r extends _h{constructor(e,t,n,i,s){super(e,t,i,s),this.provider=n,this.authWindow=null,this.pollId=null,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return H(e,this.auth,"internal-error"),e}async onExecution(){Dn(this.filter.length===1,"Popup operations only handle one event");let e=Og();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Dr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Dr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,r.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,n;if(!((n=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||n===void 0)&&n.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Dr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,IE.get())};e()}};vh.currentPopupAction=null;var ib=10*60*1e3;var sb=new Nn(3e4,6e4);var ob=new Nn(5e3,15e3);var ab=encodeURIComponent("fac");var ga=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return _t("unexpected MultiFactorSessionType")}}},wh=class r extends ga{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return ZI(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return pE(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},ya=class{constructor(){}static assertion(e){return wh._fromCredential(e)}};ya.FACTOR_ID="phone";var _a=class{static assertionForEnrollment(e,t){return va._fromSecret(e,t)}static assertionForSignIn(e,t){return va._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let n=e;H(typeof((t=n.user)===null||t===void 0?void 0:t.auth)!="undefined","internal-error");let i=await eE(n.user.auth,{idToken:n.credential,totpEnrollmentInfo:{}});return wa._fromStartTotpMfaEnrollmentResponse(i,n.user.auth)}};_a.FACTOR_ID="totp";var va=class r extends ga{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return H(typeof this.secret!="undefined",e,"argument-error"),tE(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){H(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return mE(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},wa=class r{constructor(e,t,n,i,s,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var n;let i=!1;return(ta(e)||ta(t))&&(i=!0),i&&(ta(e)&&(e=((n=this.auth.currentUser)===null||n===void 0?void 0:n.email)||"unknownuser"),ta(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function ta(r){return typeof r=="undefined"||(r==null?void 0:r.length)===0}var mg="@firebase/auth",gg="1.7.9";var Ih=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e((n==null?void 0:n.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){H(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function EE(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function TE(r){Lt(new Ye("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=n.options;H(o&&!o.includes(":"),"invalid-api-key",{appName:n.name});let u={apiKey:o,authDomain:c,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Dg(r)},h=new hh(n,i,s,u);return OI(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),Lt(new Ye("auth-internal",e=>{let t=Ia(e.getProvider("auth").getImmediate());return(n=>new Ih(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),ot(mg,gg,EE(r)),ot(mg,gg,"esm2017")}var bE=5*60,cb=Wd("authIdTokenMaxAge")||bE;function AE(){var r,e;return(e=(r=document.getElementsByTagName("head"))===null||r===void 0?void 0:r[0])!==null&&e!==void 0?e:document}PI({loadJS(r){return new Promise((e,t)=>{let n=document.createElement("script");n.setAttribute("src",r),n.onload=e,n.onerror=i=>{let s=Dr("internal-error");s.customData=i,t(s)},n.type="text/javascript",n.charset="UTF-8",AE().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});TE("Browser");var PE="firebase",CE="10.14.1";ot(PE,CE,"app");var Sh={apiKey:"AIzaSyAgzT_36UFR7apvEcqCdTqubEPnCdzxQVM",authDomain:"hussain-protein.firebaseapp.com",projectId:"hussain-protein",storageBucket:"hussain-protein.firebasestorage.app",messagingSenderId:"587101106932",appId:"1:587101106932:web:79056e85832ad9680b24a1"};Fr();Fr();function LE(r){r.CapacitorUtils.Synapse=new Proxy({},{get(e,t){return new Proxy({},{get(n,i){return(s,o,c)=>{let u=r.Capacitor.Plugins[t];if(u===void 0){c(new Error(`Capacitor plugin ${t} not found`));return}if(typeof u[i]!="function"){c(new Error(`Method ${i} not found in Capacitor plugin ${t}`));return}(async()=>{try{let h=await u[i](s);o(h)}catch(h){c(h)}})()}}})}})}function ME(r){r.CapacitorUtils.Synapse=new Proxy({},{get(e,t){return r.cordova.plugins[t]}})}function $g(r=!1){typeof window>"u"||(window.CapacitorUtils=window.CapacitorUtils||{},window.Capacitor!==void 0&&!r?LE(window):window.cordova!==void 0&&ME(window))}Nh();var UE=Mn("Filesystem",{web:()=>Promise.resolve().then(()=>(Gg(),zg)).then(r=>new r.FilesystemWeb)});$g();Fr();var BE=Mn("Share",{web:()=>Promise.resolve().then(()=>(Wg(),Kg)).then(r=>new r.ShareWeb)});typeof window!="undefined"&&(window.NL_OS||location.port==="53917")&&!window.hpDesktop&&(window.hpDesktop={host:""});if(typeof window!="undefined"&&window.hpDesktop){let r=document.createElement("style");r.textContent=".wrap{max-width:820px!important}",document.head.appendChild(r)}var Hg=new URLSearchParams(location.search).has("emu")||(()=>{try{return localStorage.getItem("hp-emu")==="1"}catch{return!1}})();if(Hg)try{localStorage.setItem("hp-emu","1")}catch{}var Qg=Cc(Sh),Vh=Ea(Qg,{persistence:[Sa,ba]}),nt=qm(Qg,{localCache:tg({tabManager:ng()})}),qE=Ea(Cc(Sh,"vault"),{persistence:[Sa,ba]});Hg&&(Ta(Vh,"http://127.0.0.1:9099",{disableWarnings:!0}),Ta(qE,"http://127.0.0.1:9099",{disableWarnings:!0}),Bm(nt,"127.0.0.1",8080));var $E="kherasuch@gmail.com",Jg=r=>r===$E||/@(main|server)\.hussainprotein\.app$/.test(r||"")||!!r&&!/\.hussainprotein\.app$/.test(r);var Yg="hp-pending",jE=new Set,Xg=()=>{try{return parseInt(localStorage.getItem(Yg)||"0",10)||0}catch{return 0}},zE=r=>{try{localStorage.setItem(Yg,String(Math.max(0,r)))}catch{}jE.forEach(e=>e(Xg()))};var Oh=!1,GE=async()=>{if(!Oh){Oh=!0;try{await $m(nt),zE(0)}catch{}finally{Oh=!1}}};Xg()>0&&GE();var Da=/[ً-ٰٟـ]/g,Zg={\u0633\u0631\u06AF\u0648\u062F\u06BE\u0627:"Sargodha",\u0686\u06A9\u0648\u0627\u0644:"Chakwal",\u0631\u0627\u0648\u0644\u067E\u0646\u0688\u06CC:"Rawalpindi",\u0645\u06CC\u0627\u0646\u0648\u0627\u0644\u06CC:"Mianwali","\u0641\u06CC\u0635\u0644 \u0622\u0628\u0627\u062F":"Faisalabad",\u0641\u06CC\u0635\u0644\u0622\u0628\u0627\u062F:"Faisalabad",\u062C\u06C1\u0644\u0645:"Jhelum",\u0644\u0627\u06C1\u0648\u0631:"Lahore",\u06A9\u06C1\u0648\u0679\u06C1:"Kahuta","\u0644\u0648\u0626\u06CC\u0631 \u062F\u06CC\u0631":"Lower Dir","\u0644\u0648\u0626\u0631 \u062F\u06CC\u0631":"Lower Dir",\u0645\u0631\u062F\u0627\u0646:"Mardan",\u06AF\u062C\u0631\u0627\u0646\u0648\u0627\u0644\u06C1:"Gujranwala",\u06AF\u0648\u062C\u0631\u0627\u0646\u0648\u0627\u0644\u06C1:"Gujranwala",\u06AF\u062C\u0631\u0627\u062A:"Gujrat",\u0645\u0644\u062A\u0627\u0646:"Multan",\u0633\u0627\u06C1\u06CC\u0648\u0627\u0644:"Sahiwal",\u0627\u0648\u06A9\u0627\u0691\u06C1:"Okara",\u0628\u06C1\u0627\u0648\u0644\u067E\u0648\u0631:"Bahawalpur",\u067E\u0634\u0627\u0648\u0631:"Peshawar",\u0627\u0679\u06A9:"Attock",\u062E\u0648\u0634\u0627\u0628:"Khushab",\u0628\u06BE\u06A9\u0631:"Bhakkar","\u0688\u06CC \u062C\u06CC \u062E\u0627\u0646":"DG Khan","\u0631\u062D\u06CC\u0645 \u06CC\u0627\u0631 \u062E\u0627\u0646":"Rahim Yar Khan",\u0633\u06CC\u0627\u0644\u06A9\u0648\u0679:"Sialkot",\u0634\u06CC\u062E\u0648\u067E\u0648\u0631\u06C1:"Sheikhupura",\u0642\u0635\u0648\u0631:"Kasur",\u062C\u06BE\u0646\u06AF:"Jhang",\u0633\u0648\u0627\u062A:"Swat","\u0627\u06CC\u0628\u0679 \u0622\u0628\u0627\u062F":"Abbottabad",\u0645\u0627\u0646\u0633\u06C1\u0631\u06C1:"Mansehra",\u06A9\u0648\u06C1\u0627\u0679:"Kohat",\u0686\u0627\u0631\u0633\u062F\u06C1:"Charsadda",\u0646\u0648\u0634\u06C1\u0631\u06C1:"Nowshera",\u0635\u0648\u0627\u0628\u06CC:"Swabi",\u06A9\u0631\u0627\u0686\u06CC:"Karachi",\u062D\u06CC\u062F\u0631\u0622\u0628\u0627\u062F:"Hyderabad","\u0627\u0633\u0644\u0627\u0645 \u0622\u0628\u0627\u062F":"Islamabad","\u0645\u0646\u0688\u06CC \u0628\u06C1\u0627\u0624\u0627\u0644\u062F\u06CC\u0646":"Mandi Bahauddin","\u0645\u0646\u0688\u06CC \u0628\u06C1\u0627\u0627\u0644\u062F\u06CC\u0646":"Mandi Bahauddin"},ny=r=>r.replace(Da,"").replace(/ھ/g,"\u06C1").replace(/\s+/g,""),KE=Object.keys(Zg).map(r=>[ny(r),Zg[r]]).sort((r,e)=>e[0].length-r[0].length),WE={Fsd:"Faisalabad",Srg:"Sargodha",Guj:"Gujranwala",Swl:"Sahiwal",Mul:"Multan",Ryk:"Rahim Yar Khan",Kri:"Karachi",Rwp:"Rawalpindi",Lhr:"Lahore",Isb:"Islamabad",Pwr:"Peshawar",Hyd:"Hyderabad"},HE={Gujrawala:"Gujranwala","Rahim Yar Khan":"Rahim Yar Khan"},QE={\u062C\u0646\u0648\u0631\u06CC:1,\u0641\u0631\u0648\u0631\u06CC:2,\u0645\u0627\u0631\u0686:3,\u0627\u067E\u0631\u06CC\u0644:4,\u0645\u0626\u06CC:5,\u062C\u0648\u0646:6,\u062C\u0648\u0644\u0627\u0626\u06CC:7,\u0627\u06AF\u0633\u062A:8,\u0633\u062A\u0645\u0628\u0631:9,\u0627\u06A9\u062A\u0648\u0628\u0631:10,\u0646\u0648\u0645\u0628\u0631:11,\u062F\u0633\u0645\u0628\u0631:12};function ka(r){r=r.replace(Da,"").replace(/[*●~:"]/g," ").replace(/\s+/g," ").trim();let e=ny(r);for(let[t,n]of KE)if(e.includes(t))return n;return r.replace(/\s*برائلر.*$/,"").trim()||r}function ey(r,e){let t=r.slice(0,80),n=t.match(/(\d{1,2})\/(\d{1,2})\/(20\d\d)/);return n?n[3]+"-"+n[2].padStart(2,"0")+"-"+n[1].padStart(2,"0"):(n=t.replace(Da,"").match(/(\d{1,2})\s*(جنوری|فروری|مارچ|اپریل|مئی|جون|جولائی|اگست|ستمبر|اکتوبر|نومبر|دسمبر)\s*(20\d\d)/),n?n[3]+"-"+String(QE[n[2]]).padStart(2,"0")+"-"+n[1].padStart(2,"0"):e)}function ty(r,e,t){let n=r.replace(Da,""),i=(c,u,h)=>{let f=t[e]=t[e]||{};f[c]=f[c]||{},f[c][u]==null&&(f[c][u]=h)};if(/مزدا\s*لوڈنگ/.test(n)){for(let c of n.matchAll(/(?:🐓\s*\*|\*\s*●\s*)([^*\n]+?)\*\s*(\d{3})/g))i("b",ka(c[1])+" Mazda",+c[2]);return}for(let c of n.matchAll(/\*\s*(Mandi Bahauddin|[A-Z][a-z]+(?: [A-Z][a-z]+)*)\s*\*\s*\n\s*\*Broiler\*[\s\S]{0,120}?Rate\*?\s*=\s*\*?\s*❤?\s*(\d{3})/g))i("b",c[1],+c[2]);for(let c of n.matchAll(/میاں برہان صاحب\*?\s*(\d{3})\s*>\s*\d{3}\s*(?:بڑا|موٹا)\s*مال\s*(?:\d{3}\s*-\s*)?(\d{3})\s*چھوٹا\s*مال/g))i("b","Lahore Mandi Small",+c[2]),i("o","Lahore Mandi Small",+c[1]);for(let c of n.matchAll(/●\s*([^\n●]*?)\s*برائلر\s*(?:انا[ؤو]نسمنٹ|فارم نرخ)\s*[:~]?\s*\*?\s*[:~]?\s*"?\s*(\d{3})/g))i("b",ka(c[1]),+c[2]);let s=n.match(/Lahore Farm Rate:\D{0,6}(\d{3})/);s&&i("b","Lahore",+s[1]);let o=(c,u,h)=>{h&&(i("b",c,+h),u&&i("o",c,+u))};for(let c of n.matchAll(/●\s*(Fsd|Srg|Guj|Swl|Mul|Ryk|Kri|Rwp|Lhr|Isb|Pwr|Hyd):\s*\*?\s*(\d{3})(?:\s*\((\d{3})\)\s*(\d{3})?)?/g))i("b",WE[c[1]],+c[2]),c[1]==="Rwp"&&c[3]&&o("Rawalpindi Mandi",c[3],c[4]||c[3]);for(let c of n.matchAll(/●\s*(Toll?inton|Sheran'?\s?wala)\s*Mandi:\s*\*?\s*(\d{3})(?:\s*(?:➤|=>|>|-|–)\s*(\d{3}))?/gi))o(/^t/i.test(c[1])?"Tollinton Mandi":"Sheranwala Mandi",c[3]?c[2]:null,c[3]||c[2]);{let c=n.match(/([^\n●*]+?)\s*برائلر\s*منڈی\s*اوپن\s*[:؛;]?\s*\*?\s*(\d{3,5})/);if(c){let u=P=>P>2e3?Math.round(P/40):P,h=ka(c[1])+" Mandi",f=+c[2],m=n.slice(c.index),v=m.match(/چھوٹا\s*مال\s*منڈی\s*سیل\s*[:؛;]?\s*\*?\s*(\d{3,5})/);v&&(m=m.replace(v[0],""));let b=m.match(/لیس[^\d\n]{0,15}?(\d{2,5})/),R=m.match(/منڈی\s*سیل\s*[:؛;]?\s*\*?\s*(\d{3,5})/),k=R?+R[1]:b?f-+b[1]:null;k&&(i("b",h,u(k)),i("o",h,u(f))),v&&(i("b",h+" Small",u(+v[1])),i("o",h+" Small",u(f)))}}for(let c of n.matchAll(/🐓\s*\*([^*\n]+)\*\s*(\d{3})(?:\s*\((\d{3})\)\s*(\d{3})(?:\s*(?:➤|=>|>|-|–)\s*(\d{3}))?)?/g)){let u=ka(c[1]);i("b",u,+c[2]),c[3]&&o(u+" Mandi",c[3],c[5]||c[4])}if(s=n.match(/Sel Rate\s*=\D{0,6}(\d{2,3}(?:\.\d+)?)/),s&&i("c","Day Old Chicks",+s[1]),/chick|چوز/i.test(n)){for(let c of n.matchAll(/🐥\s*\*([A-Z][A-Z ]+?)\*\s*([\d.]+)/g)){let u=+c[2];if(u>10&&u<300){let h=c[1].trim().toLowerCase().replace(/\b\w/g,f=>f.toUpperCase());i("c",HE[h]||h,u)}}for(let c of n.matchAll(/●\s*\*?([A-Z][a-z]+(?: [A-Z][a-z]+)*):\*?\s*([\d.]+)/g)){let u=+c[2];u>10&&u<300&&i("c",c[1],u)}}}function ry(r,e){let t={},n=/^\[?(\d{1,2})\/(\d{1,2})\/(20\d\d),? \d{1,2}:\d\d(?::\d\d)?\s?(?:[ap]\.?m\.?|[AP]M)?\]? (?:- )?/gm,i=[...r.matchAll(n)];return i.length?(i.forEach((s,o)=>{let c=r.slice(s.index+s[0].length,o+1<i.length?i[o+1].index:r.length),u=s[3]+"-"+s[2].padStart(2,"0")+"-"+s[1].padStart(2,"0");ty(c,ey(c.replace(/^[^:]{0,40}:\s*/,""),u),t)}),t):(ty(r,ey(r,e),t),t)}var Q=r=>document.querySelector(r),ze=r=>String(r==null?"":r).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Br=r=>r==null?"...":(Math.round(r*100)/100).toLocaleString("en-US",{maximumFractionDigits:2}),we=r=>r==null?"...":Math.round(r).toLocaleString("en-US"),ct=r=>r.slice(8)+"/"+r.slice(5,7)+"/"+r.slice(2,4),qr=r=>r.getFullYear()+"-"+String(r.getMonth()+1).padStart(2,"0")+"-"+String(r.getDate()).padStart(2,"0"),ds=()=>qr(new Date),JE=r=>/[؀-ۿ]/.test(r),nn=r=>JE(r)?`<span class="ur">${ze(r)}</span>`:ze(r),YE=r=>Object.values(r).reduce((e,t)=>e+Object.keys(t.b||{}).length+Object.keys(t.c||{}).length,0),sy={},Ur={},ut={},re={},rn="",oy="",Fh="b",fe={get(r,e){try{let t=localStorage.getItem("hp-rates-"+r);return t?JSON.parse(t):e}catch{return e}},set(r,e){try{localStorage.setItem("hp-rates-"+r,JSON.stringify(e))}catch{}}};function ay(){re={};for(let r of[sy,Ur])for(let e in r)for(let t of["b","c","o"])for(let n in r[e][t]||{}){let i=re[e]=re[e]||{b:{},c:{},o:{}};i[t][n==="Janjua Sel"?"Day Old Chicks":n]=r[e][t][n]}}var vt=r=>Object.keys(re).filter(e=>Object.keys(re[e][r]).length).sort();function us(r,e,t){let n=vt(r).filter(s=>re[s][r][e]!=null&&(!t||s<t)),i=n[n.length-1];return i?[i,re[i][r][e]]:null}function Na(r,e,t,n){let i=vt(r).filter(s=>s>=t&&s<=n&&re[s][r][e]!=null).map(s=>re[s][r][e]);return i.length?i.reduce((s,o)=>s+o,0)/i.length:null}var cy=(r,e)=>{let t=Object.keys(ut).filter(n=>n>=r&&n<=e).map(n=>ut[n]);return t.length?t.reduce((n,i)=>n+i,0)/t.length:null},hs=(r,e)=>{let t=new Date(r+"T12:00:00");return t.setDate(t.getDate()+e),qr(t)},xa=["#17324d","#1f7a4d","#b4541c","#6b4bb4","#b42318","#0f7c8c","#8a5a12","#c2185b"],XE={b:["Lahore","Rawalpindi","Sargodha","Multan","Karachi"],c:["Lahore","Multan","Day Old Chicks"]};function ZE(r,e,t){let n=fe.get("rng",0),i=vt(r),s=396,o=r==="b"?200:170,c={l:36,r:8,t:8,b:20},u=n?i.filter(O=>O>=hs(i[i.length-1],-n)):i;if(u.length<2)return"";let h=+new Date(u[0]),f=+new Date(u[u.length-1]),m=e.map(O=>O.startsWith("@")?hy(r,O.slice(1)).filter(q=>q[0]>=u[0]):u.filter(q=>re[q][r][O]!=null).map(q=>[q,re[q][r][O]]));t&&m.push(Object.keys(ut).sort().filter(O=>O>=u[0]).map(O=>[O,ut[O]]));let v=m.flat().map(O=>O[1]);if(!v.length)return"";let b=Math.min(...v),R=Math.max(...v),k=(R-b)*.08||5;b-=k,R+=k;let P=O=>c.l+(+new Date(O)-h)/(f-h||1)*(s-c.l-c.r),L=O=>c.t+(R-O)/(R-b)*(o-c.t-c.b),j="";for(let O=0;O<=4;O++){let q=b+(R-b)*O/4;j+=`<line x1="${c.l}" x2="${s-c.r}" y1="${L(q)}" y2="${L(q)}" stroke="#edf1f5"/><text x="${c.l-4}" y="${L(q)+4}" font-size="10" text-anchor="end" fill="#6b819a">${we(q)}</text>`}let U=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];if(n&&n<=31)for(let O=0;O<u.length;O+=Math.ceil(u.length/6))j+=`<text x="${P(u[O])}" y="${o-5}" font-size="10" text-anchor="middle" fill="#6b819a">${ct(u[O]).slice(0,5)}</text>`;else for(let O=new Date(u[0].slice(0,7)+"-01T12:00:00");+O<=f;O.setMonth(O.getMonth()+1))+O<h||(j+=`<text x="${P(qr(O))}" y="${o-5}" font-size="10" text-anchor="middle" fill="#6b819a">${U[O.getMonth()]}</text>`);return m.forEach((O,q)=>{let G=t&&q===m.length-1;O.length&&(j+=`<polyline fill="none" stroke="${G?"#e0a800":xa[q%xa.length]}" stroke-width="${G?2.6:1.8}"${G?' stroke-dasharray="5 3"':""} points="${O.map(E=>P(E[0]).toFixed(1)+","+L(E[1]).toFixed(1)).join(" ")}"/>`)}),`<div class="rng">${[[30,"1M"],[90,"3M"],[180,"6M"],[0,"All"]].map(([O,q])=>`<button type="button" class="${n===O?"on":""}" data-rg="${O}">${q}</button>`).join("")}</div><svg viewBox="0 0 ${s} ${o}" width="100%">${j}</svg><div class="leg">${e.map((O,q)=>`<span><i style="background:${xa[q%xa.length]}"></i>${O.startsWith("@")?`<span class="ur">\u0627\u0648\u0633\u0637 \xB7 ${ze(La(O.slice(1)))}</span>`:Fn(O,[])}</span>`).join("")}${t&&Object.keys(ut).length?'<span><i style="background:#e0a800"></i>My Sale</span>':""}</div>`}var eT=r=>r.replace(/ Mandi( Small)?$/,""),Fn=(r,e)=>{if(/ Mazda$/.test(r))return nn(r.replace(/ Mazda$/,""))+' <span class="ur">\xB7 \u0645\u0632\u062F\u0627 \u0644\u0648\u0688\u0646\u06AF</span>';let t=eT(r);if(!/ Mandi( Small)?$/.test(r))return nn(r);let n=/ Small$/.test(r),i=n||(e||[]).includes(t+" Mandi Small");return nn(t)+' <span class="ur">\u0645\u0646\u0688\u06CC</span>'+(n?' <span class="ur">\xB7 \u0686\u06BE\u0648\u0679\u0627 \u0645\u0627\u0644</span>':i?' <span class="ur">\xB7 \u0645\u0648\u0679\u0627 \u0645\u0627\u0644</span>':"")},Ma={pb:"\u067E\u0646\u062C\u0627\u0628",sd:"\u0633\u0646\u062F\u06BE",kp:"\u062E\u06CC\u0628\u0631 \u067E\u062E\u062A\u0648\u0646\u062E\u0648\u0627",ot:"\u062F\u06CC\u06AF\u0631"},tT={pb:"Sargodha Chakwal Rawalpindi Mianwali Faisalabad Jhelum Lahore Kahuta Gujranwala Gujrat Multan Sahiwal Okara Bahawalpur Attock Khushab Bhakkar|DG Khan|Rahim Yar Khan|Sialkot|Sheikhupura|Kasur|Jhang|Mandi Bahauddin|Tollinton|Sheranwala|Day Old Chicks|\u0686\u0646\u06CC\u0648\u0679|\u0628\u0648\u0631\u06D2 \u0648\u0627\u0644\u0627|\u0628\u0648\u0631\u06CC\u0648\u0627\u0644\u06C1|\u0641\u0648\u0631\u0679 \u0639\u0628\u0627\u0633|\u06C1\u0627\u0631\u0648\u0646|\u062D\u0627\u0635\u0644\u067E\u0648\u0631|\u0639\u0627\u0631\u0641 \u0648\u0627\u0644\u0627|\u0634\u062A\u06CC\u0627\u06BA|\u062E\u0627\u0646\u06CC\u0648\u0627\u0644|\u062C\u0648\u062F\u06BE \u067E\u0648\u0631|\u06A9\u0648\u0679 \u0627\u062F\u0648|\u062A\u0644\u06C1 \u06AF\u0646\u06AF|\u0633\u0648\u0646 \u0633\u06A9\u06CC\u0633\u0631|\u0631\u0627\u062C\u0646 \u067E\u0648\u0631|Islamabad",sd:"Karachi Hyderabad|\u0628\u062F\u06CC\u0646|\u062C\u0646\u0688\u0648|\u062F\u0627\u062F\u0648|\u0633\u0627\u0646\u06AF\u06C1\u0691|\u0633\u062C\u0627\u0648\u0644|\u0633\u0645\u0627\u0631\u0648|\u0634\u0627\u06C1 \u067E\u0648\u0631 \u0686\u0627\u06A9\u0631|\u0645\u0648\u0644 \u0634\u0631\u06CC\u0641|\u0645\u06CC\u0631\u067E\u0648\u0631 \u062E\u0627\u0635|\u0646\u0648\u0627\u0628 \u0634\u0627\u06C1|\u0679\u0646\u0688\u0648|\u0688\u06AF\u0631\u06CC|\u06A9\u0646\u0631\u06CC|\u06AF\u0688\u0648|\u06AF\u06BE\u0627\u0631\u0648|\u06AF\u0648\u0644\u0627\u0631\u0686\u06CC|\u067E\u0631\u0648",kp:"Lower Dir|Mardan Swat Abbottabad Mansehra Nowshera Peshawar Kohat Charsadda Swabi|\u0628\u0679\u06AF\u0631\u0627\u0645"},iy=Object.fromEntries(Object.entries(tT).map(([r,e])=>[r,e.split("|").flatMap(t=>/[؀-ۿ]/.test(t)||/^(Lower Dir|DG Khan|Rahim Yar Khan|Mandi Bahauddin|Day Old Chicks)$/.test(t)?[t]:t.split(" "))])),$r=r=>r.replace(/ (Mandi( Small)?|Mazda)$/,"").trim(),uy=r=>{let e=$r(r);for(let t in iy)if(iy[t].some(n=>e===n||/[؀-ۿ]/.test(n)&&e.includes(n)))return t;return"ot"},it={},ly=r=>r==="all"||r.startsWith("p:")&&Ma[r.slice(2)]||r.startsWith("g:")&&it[r.slice(2)],nT=()=>{let r=fe.get("grp","all");return ly(r)?r:"all"},Uh=(r,e)=>r==="all"?!0:r.startsWith("p:")?uy(e)===r.slice(2):((it[r.slice(2)]||{}).cities||[]).includes(e),La=r=>r==="all"?"\u0633\u0628":r.startsWith("p:")?Ma[r.slice(2)]:(it[r.slice(2)]||{}).name||"",Fa=r=>/ Mazda$/.test(r);function hy(r,e){return vt(r).map(t=>{let n=Object.entries(re[t][r]).filter(([i])=>!/ Mandi( Small)?$/.test(i)&&!Fa(i)&&Uh(e,i)).map(i=>i[1]);return n.length?[t,n.reduce((i,s)=>i+s,0)/n.length]:null}).filter(Boolean)}var qh=()=>fe.get("pin",[]);function Lh(r,e,t){let[n,i]=fe.get("sort-"+e,t),s=qh(),o=c=>n==="c"?$r(c.c).toLowerCase():n==="ls"?c.o!=null?c.o-c.v:null:c[n];return r.sort((c,u)=>s.includes(u.c)-s.includes(c.c)||(()=>{let h=o(c),f=o(u);return h==null&&f==null?0:h==null?1:f==null?-1:(typeof h=="string"?h.localeCompare(f):h-f)*i})()||c.c.localeCompare(u.c))}var Le=(r,e,t,n,i)=>{let[s,o]=fe.get("sort-"+r,e);return`<th class="srt${i?" n":""}${s===t?" on":""}" data-s="${r}" data-col="${t}" data-def="${e.join(",")}">${n}${s===t?o>0?" \u25B2":" \u25BC":""}</th>`},Mh=(r,e)=>`<td class="cnm" data-c="${ze(r.c)}">${qh().includes(r.c)?"\u2B50 ":""}${Fn(r.c,e)}<small>${ct(r.d)}</small></td>`,Oa=(r,e)=>`<td class="n ${r>0?"up":r<0?"dn":""}">${r>0?"\u25B2 "+e(r):r<0?"\u25BC "+e(-r):"\u2013"}</td>`;function rt(){if(Fh==="x")return fy();let r=Fh,e=r==="b"?we:Br,t=vt(r),n=Q("#rbody");if(!t.length){n.innerHTML='<div class="card empty">No rates yet.</div>';return}let i=r==="b"?t.filter(D=>Object.keys(re[D].b).some(M=>!/ Mandi( Small)?$/.test(M))):t,s=(i.length?i:t)[(i.length?i:t).length-1],o=hs(s,-6),c=s.slice(0,7)+"-01",u=[...new Set(t.flatMap(D=>Object.keys(re[D][r])))],h=nT(),f=u.filter(D=>Uh(h,D)),m=D=>/ Mandi( Small)?$/.test(D),v=D=>{let M=us(r,D);if(!M||M[0]<hs(s,-7))return null;let te=us(r,D,M[0]);return{c:D,d:M[0],v:M[1],ch:te?M[1]-te[1]:0,w:Na(r,D,o,s),m:Na(r,D,M[0].slice(0,7)+"-01",M[0]),o:(re[M[0]].o||{})[D]}},b=r==="b"?Lh(f.filter(Fa).map(D=>{let M=us(r,D);if(!M)return null;let te=us(r,D,M[0]);return{c:D,d:M[0],v:M[1],ch:te?M[1]-te[1]:0,w:Na(r,D,hs(M[0],-6),M[0])}}).filter(Boolean),"z",["v",-1]):[],R=r==="b"?Lh(f.filter(m).map(v).filter(Boolean),"m",["c",1]):[],k=f.filter(D=>!m(D)&&!Fa(D)).map(v).filter(Boolean).sort((D,M)=>M.v-D.v),P=Lh(k.slice(),r,["v",-1]),L=k.filter(D=>D.d===s),j=L.length?L.reduce((D,M)=>D+M.v,0)/L.length:null,U=Object.keys(ut).sort(),O=U[U.length-1],q=fe.get("sel-"+r,XE[r]).filter(D=>typeof D=="string"&&u.includes(D)||D.startsWith("@")&&ly(D.slice(1)));q.length||(q=f.slice(0,3));let G=[];for(let D=4;D>=0;D--){let M=new Date(s.slice(0,7)+"-15T12:00:00");M.setMonth(M.getMonth()-D),G.push(qr(M).slice(0,7))}let E=D=>["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+D.slice(5)-1],g=`<div class="tiles">
    <div class="tile"><small>Average (${ct(s)})</small><b>${r==="b"?we(j):e(j)}</b><span>${L.length} ${L.length===1?"city":"cities"}</span></div>
    ${r==="b"?`<div class="tile"><small>My Last Sale Rate</small><b>${O?we(ut[O]):"..."}</b><span>${O?ct(O)+" \xB7 Sale":"no sale yet"}</span></div>`:`<div class="tile"><small>Change from last</small><b>${P.length?(P[0].ch>0?"\u25B2 ":P[0].ch<0?"\u25BC ":"")+e(Math.abs(P[0].ch)):"..."}</b><span>${P.length?nn(P[0].c):""}</span></div>`}
    <div class="tile"><small>Highest</small><b>${L.length?e(L[0].v):"..."}</b><span>${L.length?nn(L[0].c):""}</span></div>
    <div class="tile"><small>Lowest</small><b>${L.length?e(L[L.length-1].v):"..."}</b><span>${L.length?nn(L[L.length-1].c):""}</span></div></div>`,w=`<h2>${r==="b"?"Broiler Rate by City":"Chick Rate by City"}</h2><div class="tw"><table><thead><tr>${Le(r,["v",-1],"c","City")}${Le(r,["v",-1],"v","Rate",1)}${Le(r,["v",-1],"ch","Change",1)}${Le(r,["v",-1],"w","7 Days",1)}${Le(r,["v",-1],"m","Month Avg",1)}</tr></thead><tbody>
    ${P.length>1?(()=>{let D=M=>{let te=P.map(M).filter(Ie=>Ie!=null);return te.length?te.reduce((Ie,wt)=>Ie+wt,0)/te.length:null};return`<tr class="avg"><td><span class="ur">\u0627\u0648\u0633\u0637</span>${h!=="all"?` <span class="ur">\xB7 ${ze(La(h))}</span>`:""}<small>${P.length} ${P.length===1?"city":"cities"}</small></td><td class="n"><b>${e(D(M=>M.v))}</b></td>${Oa(Math.round(D(M=>M.ch)*100)/100,e)}<td class="n">${e(D(M=>M.w))}</td><td class="n">${e(D(M=>M.m))}</td></tr>`})():""}
    ${P.map(D=>`<tr>${Mh(D,u)}<td class="n"><b>${e(D.v)}</b></td>${Oa(D.ch,e)}<td class="n">${e(D.w)}</td><td class="n">${e(D.m)}</td></tr>`).join("")}</tbody></table></div>
    ${b.length?`<h2><span class="ur">\u0645\u0632\u062F\u0627 \u0644\u0648\u0688\u0646\u06AF</span></h2><div class="tw"><table><thead><tr>${Le("z",["v",-1],"c","City")}${Le("z",["v",-1],"v","Rate",1)}${Le("z",["v",-1],"ch","Change",1)}${Le("z",["v",-1],"w","7 Days",1)}</tr></thead><tbody>${b.map(D=>`<tr>${Mh(D,u)}<td class="n"><b>${we(D.v)}</b></td>${Oa(D.ch,we)}<td class="n">${we(D.w)}</td></tr>`).join("")}</tbody></table></div>`:""}
    ${R.length?`<h2>Mandi Rate</h2><div class="tw"><table><thead><tr>${Le("m",["c",1],"c","Mandi")}${Le("m",["c",1],"o","Open",1)}${Le("m",["c",1],"v","Sale",1)}${Le("m",["c",1],"ls","Less",1)}${Le("m",["c",1],"ch","Change",1)}${Le("m",["c",1],"w","7 Days",1)}${Le("m",["c",1],"v","Sale /40kg",1)}</tr></thead><tbody>
    ${R.map(D=>{let M=D.o!=null?D.o-D.v:null;return`<tr>${Mh(D,u)}<td class="n">${D.o!=null?we(D.o):"\u2013"}</td><td class="n"><b>${we(D.v)}</b></td><td class="n ${M>0?"dn":M<0?"up":""}">${M==null?"\u2013":M>0?we(M):M<0?"+"+we(-M):"0"}</td>${Oa(D.ch,we)}<td class="n">${we(D.w)}</td><td class="n">${we(D.v*40)}</td></tr>`}).join("")}</tbody></table></div>`:""}`,y="@"+h,I=`<div class="chips"><button type="button" class="chip${q.includes(y)?" on":""}" data-c="${ze(y)}"><span class="ur">\u0627\u0648\u0633\u0637 \xB7 ${ze(La(h))}</span></button>${f.sort((M,te)=>q.includes(te)-q.includes(M)||$r(M).localeCompare($r(te))||M.localeCompare(te)).map(D=>`<button type="button" class="chip${q.includes(D)?" on":""}" data-c="${ze(D)}">${Fn(D,u)}</button>`).join("")}</div>`,T=q.filter(D=>D.startsWith("@")||Uh(h,D)),_=`<h2>${r==="b"?"Broiler Rate":"Chick Rate"} \xB7 ${ct(t[0])} to ${ct(s)}</h2><div class="card">${I}<div class="cap">${r==="b"?"Rs per kg (live)":"Rs per chick"}</div>${ZE(r,T,r==="b")}</div>`,le=`<h2>Monthly Average</h2><div class="tw"><table><thead><tr><th>City</th>${G.map(D=>`<th class="n">${E(D)}</th>`).join("")}</tr></thead><tbody>
    ${T.map(D=>{let M=D.startsWith("@")?hy(r,D.slice(1)):null,te=Ie=>{if(!M)return Na(r,D,Ie+"-01",Ie+"-31");let wt=M.filter(ke=>ke[0].startsWith(Ie)).map(ke=>ke[1]);return wt.length?wt.reduce((ke,Se)=>ke+Se,0)/wt.length:null};return`<tr><td>${M?`<span class="ur">\u0627\u0648\u0633\u0637 \xB7 ${ze(La(D.slice(1)))}</span>`:Fn(D,u)}</td>${G.map(Ie=>`<td class="n">${e(te(Ie))}</td>`).join("")}</tr>`}).join("")}
    ${r==="b"?`<tr class="mine"><td>My Sale</td>${G.map(D=>`<td class="n">${we(cy(D+"-01",D+"-31"))}</td>`).join("")}</tr>`:""}</tbody></table></div>`,Ae=Object.keys(Ma).filter(D=>u.some(M=>uy(M)===D)),jr=`<div class="chips gbar"><button type="button" class="chip${h==="all"?" on":""}" data-g="all"><span class="ur">\u0633\u0628</span></button>${Ae.map(D=>`<button type="button" class="chip${h==="p:"+D?" on":""}" data-g="p:${D}"><span class="ur">${Ma[D]}</span></button>`).join("")}${Object.keys(it).sort((D,M)=>(it[D].name||"").localeCompare(it[M].name||"")).map(D=>`<button type="button" class="chip sg${h==="g:"+D?" on":""}" data-g="g:${D}">\u2605 ${nn(it[D].name||"")}</button>${h==="g:"+D?`<button type="button" class="chip" data-ge="${D}" aria-label="Edit">\u270F</button>`:""}`).join("")}<button type="button" class="chip add" data-ge=""><span class="ur">+ \u06AF\u0631\u0648\u067E</span></button></div>`;n.innerHTML=`${jr}<div class="cols"><div>${g}${w}</div><div>${_}${le}</div></div>`,n.querySelectorAll("[data-rg]").forEach(D=>D.onclick=()=>{fe.set("rng",+D.dataset.rg),rt()}),n.querySelectorAll("[data-g]").forEach(D=>D.onclick=()=>{fe.set("grp",D.dataset.g),rt()}),n.querySelectorAll("[data-ge]").forEach(D=>D.onclick=()=>rT(D.dataset.ge,u)),n.querySelectorAll("th.srt").forEach(D=>D.onclick=()=>{let M=D.dataset.s,te=D.dataset.col,Ie=D.dataset.def.split(","),[wt,ke]=fe.get("sort-"+M,[Ie[0],+Ie[1]]);fe.set("sort-"+M,[te,wt===te?-ke:te==="c"?1:-1]),rt()}),n.querySelectorAll("td.cnm").forEach(D=>D.onclick=()=>{let M=D.dataset.c,te=qh();fe.set("pin",te.includes(M)?te.filter(Ie=>Ie!==M):te.concat(M)),rt()}),n.querySelectorAll(".chip[data-c]").forEach(D=>D.onclick=()=>{let M=D.dataset.c,te=q.slice();te=te.includes(M)?te.filter(Ie=>Ie!==M):te.concat(M).slice(-8),fe.set("sel-"+r,te),rt()})}function rT(r,e){let t=Q("#gedit"),n=r?it[r]||{}:{},i=new Set(n.cities||[]),s=[...new Set(Object.keys(re).flatMap(o=>Object.keys(re[o].b).concat(Object.keys(re[o].c))))].filter(o=>!Fa(o)).sort((o,c)=>$r(o).localeCompare($r(c))||o.localeCompare(c));t.hidden=!1,t.innerHTML=`<div class="ge"><input id="gname" placeholder="\u06AF\u0631\u0648\u067E \u06A9\u0627 \u0646\u0627\u0645" class="ur" value="${ze(n.name||"")}"><div class="gl">${s.map(o=>`<label><input type="checkbox" value="${ze(o)}"${i.has(o)?" checked":""}> ${Fn(o,e)}</label>`).join("")}</div>
  <div class="nb"><button type="button" class="ok ur" id="gsave">\u2713 \u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA</button>${r?'<button type="button" class="ur" id="gdel">\u{1F5D1} \u06AF\u0631\u0648\u067E \u062E\u062A\u0645 \u06A9\u0631\u06CC\u06BA</button>':""}<button type="button" id="gx">\u2715</button></div><div class="msg" id="gmsg"></div></div>`,t.scrollIntoView({block:"nearest"}),Q("#gx").onclick=()=>{t.hidden=!0},Q("#gsave").onclick=async()=>{let o=Q("#gname").value.trim(),c=[...t.querySelectorAll(".gl input:checked")].map(h=>h.value);if(!o||!c.length){Q("#gmsg").textContent=o?"\u06A9\u0645 \u0627\u0632 \u06A9\u0645 \u0627\u06CC\u06A9 \u0634\u06C1\u0631 \u0686\u0646\u06CC\u06BA":"\u0646\u0627\u0645 \u0644\u06A9\u06BE\u06CC\u06BA";return}let u=r||"g"+Date.now().toString(36);try{await Zo(kr(nt,"mgroups",u),{name:o,cities:c,at:new Date().toISOString(),by:rn}),fe.set("grp","g:"+u),it[u]={name:o,cities:c},t.hidden=!0,rt()}catch(h){Q("#gmsg").textContent=h&&h.code==="permission-denied"?"Not allowed.":"Could not save. Please try again."}},r&&(Q("#gdel").onclick=async()=>{try{await Xm(kr(nt,"mgroups",r)),delete it[r],fe.set("grp","all"),t.hidden=!0,rt()}catch(o){Q("#gmsg").textContent=o&&o.code==="permission-denied"?"Not allowed.":"Could not delete."}})}var kt=null;function iT(r){return Object.keys(r).every(e=>["b","c"].every(t=>Object.keys((r[e]||{})[t]||{}).every(n=>re[e]&&re[e][t][n]===r[e][t][n])))}function Bh(r,e){let t=ry(r||"",ds()),n=YE(t),i=Q("#rnew");if(!n){e||(i.hidden=!1,i.className="nbar err",i.innerHTML='<span class="ur">\u0627\u0633 \u067E\u06CC\u063A\u0627\u0645 \u0645\u06CC\u06BA \u06A9\u0648\u0626\u06CC \u0631\u06CC\u0679 \u0646\u06C1\u06CC\u06BA \u0645\u0644\u0627</span>');return}if(iT(t)){e||(i.hidden=!1,i.className="nbar",i.innerHTML='<span class="ur">\u06CC\u06C1 \u0631\u06CC\u0679 \u067E\u06C1\u0644\u06D2 \u0633\u06D2 \u0645\u062D\u0641\u0648\u0638 \u06C1\u06CC\u06BA</span>');return}kt=t;let s=Object.keys(t).sort(),o=s.length===1,c=o?["b","c"].flatMap(u=>Object.entries(t[s[0]][u]||{}).map(([h,f])=>`${Fn(h,Object.keys(t[s[0]].b||{}))} ${Br(f)}${u==="c"?" \u{1F425}":""}`)).slice(0,12).join(" \xB7 "):`${s.length} days \xB7 ${ct(s[0])} to ${ct(s[s.length-1])} \xB7 ${n} rates`;i.hidden=!1,i.className="nbar new",i.innerHTML=`<div><b class="ur">\u0646\u0626\u06D2 \u0631\u06CC\u0679 \u0645\u0644\u06D2</b> ${o?`<small>${ct(s[0])}</small>`:""}</div><div class="nl">${c}</div><div class="nb"><button type="button" class="ok" id="rsave">\u2713 \u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA</button><button type="button" id="rno">\u2715</button></div><div class="msg" id="rmsg"></div>`,Q("#rsave").onclick=sT,Q("#rno").onclick=()=>{i.hidden=!0,kt=null,e&&fe.set("skip",r.slice(0,300))}}async function sT(){if(!kt)return;let r=Q("#rsave");r.disabled=!0;try{for(let e of Object.keys(kt))await Zo(kr(nt,"mrates",e),{date:e,b:kt[e].b||{},c:kt[e].c||{},...kt[e].o?{o:kt[e].o}:{},at:new Date().toISOString(),by:rn},{merge:!0});kt=null,Q("#rnew").className="nbar ok",Q("#rnew").innerHTML='<span class="ur">\u2713 \u0631\u06CC\u0679 \u0645\u062D\u0641\u0648\u0638 \u06C1\u0648\u06AF\u0626\u06D2</span>',Q("#rpaste").hidden=!0,Q("#rta").value="",setTimeout(()=>{Q("#rnew").hidden=!0},2500)}catch(e){r.disabled=!1,Q("#rmsg").textContent=e&&e.code==="permission-denied"?"Not allowed.":"Could not save. Please try again."}}async function dy(r){try{let e=await navigator.clipboard.readText();if(e&&e.length>20&&fe.get("skip","")!==e.slice(0,300))return Bh(e,!0),!0}catch{}return r&&(Q("#rpaste").hidden=!1,Q("#rta").focus()),!1}async function oT(){try{let r=rn==="main"?(await th(Ki(nt,"farms"))).docs.map(t=>t.id):[oy],e={};for(let t of r)try{(await th(Ki(nt,"farms/"+t+"/salerate"))).docs.forEach(n=>{let i=n.data();i.date&&i.rate&&(e[i.date]=e[i.date]||[]).push(+i.rate)})}catch{}ut={};for(let t in e)ut[t]=e[t].reduce((n,i)=>n+i,0)/e[t].length;rt()}catch{}}function Va(){let r=fe.get("mycities",null);if(!r){let e=vt("b"),t=e[e.length-1]||ds(),n={};e.filter(i=>i>=hs(t,-14)).forEach(i=>Object.keys(re[i].b).forEach(s=>n[s]=(n[s]||0)+1)),r=Object.keys(n).sort((i,s)=>n[s]-n[i]||i.localeCompare(s)).slice(0,14)}return r}function aT(){let r=Q("#rsheet");if(!r.hidden){r.hidden=!0;return}r.hidden=!1,Q("#rpaste").hidden=!0,ls(ds()),r.scrollIntoView({behavior:"smooth",block:"start"})}function ls(r){let e=Q("#rsheet"),t=Va(),n=re[r]||{b:{},c:{},o:{}};n.o=n.o||{};let i=(s,o)=>{let c=us(s,o,r);return c?c[1]:null};e.innerHTML=`<div class="shh"><b class="ur">\u0622\u062C \u06A9\u06D2 \u0631\u06CC\u0679</b><input type="date" id="shd" value="${r}"><button type="button" id="shall" class="ur">\u0633\u0628 \u06A9\u0644 \u0648\u0627\u0644\u06D2</button></div>
  <table class="sht"><thead><tr><th>City</th><th class="n">Broiler</th><th class="n">Chick</th><th></th></tr></thead><tbody>
  ${t.map((s,o)=>{let c=/ Mandi( Small)?$/.test(s),u=c?"o":"c",h=i("b",s),f=c?(()=>{let m=vt("b").filter(v=>v<r&&(re[v].o||{})[s]!=null).pop();return m?re[m].o[s]:null})():i("c",s);return`<tr data-c="${ze(s)}"><td>${Fn(s,t)}</td>
    <td class="n"><div class="shc"><input inputmode="decimal" data-k="b" value="${n.b[s]!=null?n.b[s]:""}" placeholder="${h!=null?Br(h):"..."}">${h!=null?'<button type="button" class="same" data-k="b" title="same as before">\u2713</button>':""}</div></td>
    <td class="n"><div class="shc">${c?'<small class="shop">Open</small>':""}<input inputmode="decimal" data-k="${u}" value="${n[u][s]!=null?n[u][s]:""}" placeholder="${f!=null?Br(f):"..."}">${f!=null?`<button type="button" class="same" data-k="${u}">\u2713</button>`:""}</div>${c?'<div class="shc"><small class="shop">Less</small><input inputmode="decimal" data-x="less" placeholder="0"></div>':""}</td>
    <td class="shm"><button type="button" class="up" data-i="${o}" aria-label="Up">\u25B2</button><button type="button" class="rm" data-i="${o}" aria-label="Remove">\u2715</button></td></tr>`}).join("")}</tbody></table>
  <div class="nb"><input id="shnew" placeholder="+ City" list="shcl"><datalist id="shcl">${[...new Set(vt("b").flatMap(s=>Object.keys(re[s].b)))].filter(s=>!t.includes(s)).map(s=>`<option value="${ze(s)}">`).join("")}</datalist><button type="button" id="shadd" class="ur">+ \u0634\u06C1\u0631</button></div>
  <div class="nb"><button type="button" class="ok ur" id="shsave">\u2713 \u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA</button><button type="button" id="shx">\u2715</button></div><div class="msg" id="shmsg"></div>`,Q("#shd").onchange=s=>ls(s.target.value||ds()),Q("#shall").onclick=()=>e.querySelectorAll("input[data-k]").forEach(s=>{!s.value&&s.placeholder!=="..."&&(s.value=s.placeholder.replace(/,/g,""))}),e.querySelectorAll(".same").forEach(s=>s.onclick=()=>{let o=s.parentNode.querySelector("input");o.value=o.placeholder.replace(/,/g,"")}),e.querySelectorAll(".rm").forEach(s=>s.onclick=()=>{let o=Va().slice();o.splice(+s.dataset.i,1),fe.set("mycities",o),ls(Q("#shd").value)}),e.querySelectorAll(".up").forEach(s=>s.onclick=()=>{let o=Va().slice(),c=+s.dataset.i;c>0&&([o[c-1],o[c]]=[o[c],o[c-1]],fe.set("mycities",o),ls(Q("#shd").value))}),Q("#shadd").onclick=()=>{let s=Q("#shnew").value.trim();if(!s)return;let o=Va().slice();o.includes(s)||o.push(s),fe.set("mycities",o),ls(Q("#shd").value)},Q("#shx").onclick=()=>{e.hidden=!0},Q("#shsave").onclick=async()=>{let s=Q("#shd").value||ds(),o={b:{},c:{},o:{}},c={b:[],c:[],o:[]};if(e.querySelectorAll("tr[data-c]").forEach(h=>{let f=h.dataset.c,m=/ Mandi( Small)?$/.test(f),v=k=>k&&parseFloat(k.value.replace(/,/g,""))||0,b=k=>m&&k>2e3?Math.round(k/40):k,R={};if(h.querySelectorAll("input[data-k]").forEach(k=>R[k.dataset.k]=v(k)),m){let k=R.o||0,P=v(h.querySelector("[data-x=less]"));!R.b&&k&&P&&(R.b=k-P),R.b=b(R.b),R.o=b(k)}for(let k in R){let P=R[k];P>0?o[k][f]=P:Ur[s]&&(Ur[s][k]||{})[f]!=null&&c[k].push(f)}}),!Object.keys(o.b).length&&!Object.keys(o.c).length&&!Object.keys(o.o).length&&!c.b.length&&!c.c.length&&!c.o.length){Q("#shmsg").textContent="Please write at least one rate.";return}let u=Q("#shsave");u.disabled=!0;try{let h=Ur[s]||{},f={...h.b||{},...o.b},m={...h.c||{},...o.c},v={...h.o||{},...o.o};c.b.forEach(R=>delete f[R]),c.c.forEach(R=>delete m[R]),c.o.forEach(R=>delete v[R]),await Zo(kr(nt,"mrates",s),{date:s,b:f,c:m,o:v,at:new Date().toISOString(),by:rn}),e.hidden=!0;let b=Q("#rnew");b.hidden=!1,b.className="nbar ok",b.innerHTML='<span class="ur">\u2713 \u0631\u06CC\u0679 \u0645\u062D\u0641\u0648\u0638 \u06C1\u0648\u06AF\u0626\u06D2</span>',setTimeout(()=>{b.hidden=!0},2500)}catch(h){u.disabled=!1,Q("#shmsg").textContent=h&&h.code==="permission-denied"?"Not allowed.":"Could not save. Please try again."}}}function cT(r){let e=(n,i)=>{let s=re[i][n];if(r==="*"){let o=Object.values(s);return o.length?o.reduce((c,u)=>c+u,0)/o.length:null}return s[r]!=null?s[r]:null},t=Object.keys(re).sort();return{b:t.map(n=>[n,e("b",n)]).filter(n=>n[1]!=null),c:t.map(n=>[n,e("c",n)]).filter(n=>n[1]!=null)}}function fy(){let r=Q("#rbody"),e=[...new Set(vt("c").flatMap(y=>Object.keys(re[y].c)))].filter(y=>vt("b").some(I=>re[I].b[y]!=null)),t=fe.get("cmpc","*");t!=="*"&&!e.includes(t)&&(t="*");let n=cT(t),i=n.b.concat(n.c).map(y=>y[0]).sort();if(!i.length){r.innerHTML='<div class="card empty">No rates yet.</div>';return}let s=396,o=220,c={l:36,r:34,t:10,b:20},u=+new Date(i[0]),h=+new Date(i[i.length-1]),f=y=>c.l+(+new Date(y)-u)/(h-u||1)*(s-c.l-c.r),m=(y,I)=>{let T=y.map(jr=>jr[1]).concat(I||[]),_=Math.min(...T),le=Math.max(...T),Ae=(le-_)*.08||5;return[_-Ae,le+Ae]},v=Object.keys(ut).sort().filter(y=>y>=i[0]).map(y=>[y,ut[y]]),[b,R]=m(n.b,v.map(y=>y[1])),[k,P]=n.c.length?m(n.c):[0,1],L=y=>c.t+(R-y)/(R-b)*(o-c.t-c.b),j=y=>c.t+(P-y)/(P-k)*(o-c.t-c.b),U="";for(let y=0;y<=4;y++){let I=c.t+y*(o-c.t-c.b)/4;U+=`<line x1="${c.l}" x2="${s-c.r}" y1="${I}" y2="${I}" stroke="#edf1f5"/><text x="${c.l-4}" y="${I+4}" font-size="10" text-anchor="end" fill="#17324d">${we(R-(R-b)*y/4)}</text><text x="${s-c.r+4}" y="${I+4}" font-size="10" fill="#c46a12">${we(P-(P-k)*y/4)}</text>`}let O=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];for(let y=new Date(i[0].slice(0,7)+"-01T12:00:00");+y<=h;y.setMonth(y.getMonth()+1))+y<u||(U+=`<text x="${f(qr(y))}" y="${o-5}" font-size="10" text-anchor="middle" fill="#6b819a">${O[y.getMonth()]}</text>`);let q=(y,I,T,_,le)=>y.length?`<polyline fill="none" stroke="${T}" stroke-width="${_}"${le?` stroke-dasharray="${le}"`:""} points="${y.map(Ae=>f(Ae[0]).toFixed(1)+","+I(Ae[1]).toFixed(1)).join(" ")}"/>`:"";U+=q(n.b,L,"#17324d",2)+q(n.c,j,"#e07b12",2)+q(v,L,"#e0a800",2.4,"5 3");let G=n.b[n.b.length-1],E=n.c[n.c.length-1],g=[];for(let y=4;y>=0;y--){let I=new Date(i[i.length-1].slice(0,7)+"-15T12:00:00");I.setMonth(I.getMonth()-y),g.push(qr(I).slice(0,7))}let w=(y,I)=>{let T=y.filter(_=>_[0].startsWith(I)).map(_=>_[1]);return T.length?T.reduce((_,le)=>_+le,0)/T.length:null};r.innerHTML=`<div class="cols"><div><div class="chips"><button type="button" class="chip${t==="*"?" on":""}" data-c="*">All cities (average)</button>${e.map(y=>`<button type="button" class="chip${t===y?" on":""}" data-c="${ze(y)}">${nn(y)}</button>`).join("")}</div>
  <div class="tiles" style="margin-top:10px"><div class="tile"><small>Broiler (Rs/kg)</small><b>${G?we(G[1]):"..."}</b><span>${G?ct(G[0]):""}</span></div><div class="tile" style="border-top-color:#e07b12"><small>Chick (Rs/chick)</small><b>${E?Br(Math.round(E[1]*100)/100):"..."}</b><span>${E?ct(E[0]):""}</span></div></div>
  <h2>Broiler and Chick Rate</h2><div class="card"><svg viewBox="0 0 ${s} ${o}" width="100%">${U}</svg><div class="leg"><span><i style="background:#17324d"></i>Broiler \xB7 Rs/kg (left)</span><span><i style="background:#e07b12"></i>Chick \xB7 Rs/chick (right)</span>${v.length?'<span><i style="background:#e0a800"></i>My Sale</span>':""}</div></div></div>
  <div><h2>Monthly Average</h2><div class="tw"><table><thead><tr><th></th>${g.map(y=>`<th class="n">${O[+y.slice(5)-1]}</th>`).join("")}</tr></thead><tbody>
  <tr><td>Broiler</td>${g.map(y=>`<td class="n">${we(w(n.b,y))}</td>`).join("")}</tr>
  <tr><td>Chick</td>${g.map(y=>{let I=w(n.c,y);return`<td class="n">${I==null?"...":Br(Math.round(I*100)/100)}</td>`}).join("")}</tr>
  <tr class="mine"><td>My Sale</td>${g.map(y=>`<td class="n">${we(cy(y+"-01",y+"-31"))}</td>`).join("")}</tr></tbody></table></div></div></div>`,r.querySelectorAll(".chip").forEach(y=>y.onclick=()=>{fe.set("cmpc",y.dataset.c),fy()})}function uT(){document.body.innerHTML=`<header class="top"><button type="button" id="back" aria-label="Back">\u2039</button><div class="t"><b>Rates</b><span>Market rates \xB7 Pakistan</span></div><button type="button" id="pman" class="ur">\u270F \u0622\u062C \u06A9\u06D2 \u0631\u06CC\u0679</button><button type="button" id="padd" class="ur">\u{1F4CB} \u067E\u06CC\u063A\u0627\u0645</button></header>
  <div class="wrap"><div class="nbar" id="rnew" hidden></div>
  <div class="card" id="rpaste" hidden><textarea id="rta" rows="4" placeholder="Paste here"></textarea><div class="nb"><button type="button" class="ok ur" id="rgo">\u0631\u06CC\u0679 \u0646\u06A9\u0627\u0644\u06CC\u06BA</button><label class="fbtn ur">\u{1F4C4} \u0686\u06CC\u0679 \u0641\u0627\u0626\u0644 (.txt)<input type="file" id="rfile" accept=".txt,text/plain" hidden></label></div></div>
  <div class="card" id="rsheet" hidden></div><div class="card" id="gedit" hidden></div><div class="tabs"><button type="button" data-t="b" class="on">Broiler</button><button type="button" data-t="c">Chicks</button><button type="button" data-t="x">Compare</button></div><div id="rbody"><div class="card empty">Loading\u2026</div></div></div>`,Q("#back").onclick=()=>history.length>1?history.back():location.replace("index.html"),Q("#pman").onclick=()=>aT(),Q("#padd").onclick=async()=>{await dy(!0)},Q("#rgo").onclick=()=>Bh(Q("#rta").value,!1),Q("#rfile").onchange=async r=>{let e=r.target.files[0];e&&Bh(await e.text(),!1),r.target.value=""},document.querySelectorAll(".tabs button").forEach(r=>r.onclick=()=>{Fh=r.dataset.t,document.querySelectorAll(".tabs button").forEach(e=>e.classList.toggle("on",e===r)),rt()})}uT();fetch("rates-hist.json").then(r=>r.json()).then(r=>{sy=r,ay(),rt()}).catch(()=>{});Ah(Vh,async r=>{if(!r)return location.replace("index.html");if(Jg(r.email))rn="main";else try{let e=(await Ym(kr(nt,"users",r.uid))).data()||{};rn=e.role||"",oy=e.farm||""}catch{}if(rn!=="main"&&rn!=="farm")return location.replace("index.html");nh(Ki(nt,"mrates"),e=>{Ur={},e.docs.forEach(t=>{Ur[t.id]=t.data()}),ay(),rt()},e=>{Q("#rbody").innerHTML=`<div class="card empty">${e&&e.code==="permission-denied"?"Rates are not turned on for this farm.":"Could not load rates."}</div>`}),nh(Ki(nt,"mgroups"),e=>{it={},e.docs.forEach(t=>{it[t.id]=t.data()}),rt()},()=>{}),oT(),setTimeout(()=>dy(!1),600)});})();
/*! Bundled license information:

@capacitor/core/dist/index.js:
  (*! Capacitor: https://capacitorjs.com/ - MIT License *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/component/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/logger/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/webchannel-wrapper/dist/webchannel-blob/esm/webchannel_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
  * @license
  * Copyright 2020 Google LLC
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *   http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-68602d24.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
