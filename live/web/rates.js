(()=>{var p_=Object.defineProperty;var pn=(n,e)=>()=>(n&&(e=n(n=0)),e);var Ns=(n,e)=>{for(var t in e)p_(n,t,{get:e[t],enumerable:!0})};var Yn,di,m_,g_,y_,Os,lt,Je,tf,nf,pc,Fb,__,v_,w_,yc,mc,Ub,rf,sf,gc,$b,mt=pn(()=>{(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(Yn||(Yn={}));di=class extends Error{constructor(e,t,r){super(e),this.message=e,this.code=t,this.data=r}},m_=n=>{var e,t;return n!=null&&n.androidBridge?"android":!((t=(e=n==null?void 0:n.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},g_=n=>{let e=n.CapacitorCustomPlatform||null,t=n.Capacitor||{},r=t.Plugins=t.Plugins||{},i=()=>e!==null?e.name:m_(n),s=()=>i()!=="web",o=m=>{let v=h.get(m);return!!(v!=null&&v.platforms.has(i())||c(m))},c=m=>{var v;return(v=t.PluginHeaders)===null||v===void 0?void 0:v.find(b=>b.name===m)},u=m=>n.console.error(m),h=new Map,f=(m,v={})=>{let b=h.get(m);if(b)return console.warn(`Capacitor plugin "${m}" already registered. Cannot register plugins twice.`),b.proxy;let R=i(),P=c(m),S,V=async()=>(!S&&R in v?S=typeof v[R]=="function"?S=await v[R]():S=v[R]:e!==null&&!S&&"web"in v&&(S=typeof v.web=="function"?S=await v.web():S=v.web),S),M=(p,y)=>{var _,E;if(P){let T=P==null?void 0:P.methods.find(I=>y===I.name);if(T)return T.rtype==="promise"?I=>t.nativePromise(m,y.toString(),I):(I,he)=>t.nativeCallback(m,y.toString(),I,he);if(p)return(_=p[y])===null||_===void 0?void 0:_.bind(p)}else{if(p)return(E=p[y])===null||E===void 0?void 0:E.bind(p);throw new di(`"${m}" plugin is not implemented on ${R}`,Yn.Unimplemented)}},F=p=>{let y,_=(...E)=>{let T=V().then(I=>{let he=M(I,p);if(he){let Se=he(...E);return y=Se==null?void 0:Se.remove,Se}else throw new di(`"${m}.${p}()" is not implemented on ${R}`,Yn.Unimplemented)});return p==="addListener"&&(T.remove=async()=>y()),T};return _.toString=()=>`${p.toString()}() { [capacitor code] }`,Object.defineProperty(_,"name",{value:p,writable:!1,configurable:!1}),_},$=F("addListener"),D=F("removeListener"),N=(p,y)=>{let _=$({eventName:p},y),E=async()=>{let I=await _;D({eventName:p,callbackId:I},y)},T=new Promise(I=>_.then(()=>I({remove:E})));return T.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await E()},T},w=new Proxy({},{get(p,y){switch(y){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return P?N:$;case"removeListener":return D;default:return F(y)}}});return r[m]=w,h.set(m,{name:m,proxy:w,platforms:new Set([...Object.keys(v),...P?[R]:[]])}),w};return t.convertFileSrc||(t.convertFileSrc=m=>m),t.getPlatform=i,t.handleError=u,t.isNativePlatform=s,t.isPluginAvailable=o,t.registerPlugin=f,t.Exception=di,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},y_=n=>n.Capacitor=g_(n),Os=y_(typeof globalThis!="undefined"?globalThis:typeof self!="undefined"?self:typeof window!="undefined"?window:typeof global!="undefined"?global:{}),lt=Os.registerPlugin,Je=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let r=!1;this.listeners[e]||(this.listeners[e]=[],r=!0),this.listeners[e].push(t);let s=this.windowListeners[e];s&&!s.registered&&this.addWindowListener(s),r&&this.sendRetainedArgumentsForEvent(e);let o=async()=>this.removeListener(e,t);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,r){let i=this.listeners[e];if(!i){if(r){let s=this.retainedEventArguments[e];s||(s=[]),s.push(t),this.retainedEventArguments[e]=s}return}i.forEach(s=>s(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:r=>{this.notifyListeners(t,r)}}}unimplemented(e="not implemented"){return new Os.Exception(e,Yn.Unimplemented)}unavailable(e="not available"){return new Os.Exception(e,Yn.Unavailable)}async removeListener(e,t){let r=this.listeners[e];if(!r)return;let i=r.indexOf(t);i!==-1&&this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(r=>{this.notifyListeners(e,r)}))}},tf=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),nf=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),pc=class extends Je{async getCookies(){let e=document.cookie,t={};return e.split(";").forEach(r=>{if(r.length<=0)return;let[i,s]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=nf(i).trim(),s=nf(s).trim(),t[i]=s}),t}async setCookie(e){try{let t=tf(e.key),r=tf(e.value),i=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",s=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${r||""}${i}; path=${s}; ${o};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{let e=document.cookie.split(";")||[];for(let t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}},Fb=lt("CapacitorCookies",{web:()=>new pc}),__=async n=>new Promise((e,t)=>{let r=new FileReader;r.onload=()=>{let i=r.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},r.onerror=i=>t(i),r.readAsDataURL(n)}),v_=(n={})=>{let e=Object.keys(n);return Object.keys(n).map(i=>i.toLocaleLowerCase()).reduce((i,s,o)=>(i[s]=n[e[o]],i),{})},w_=(n,e=!0)=>n?Object.entries(n).reduce((r,i)=>{let[s,o]=i,c,u;return Array.isArray(o)?(u="",o.forEach(h=>{c=e?encodeURIComponent(h):h,u+=`${s}=${c}&`}),u.slice(0,-1)):(c=e?encodeURIComponent(o):o,u=`${s}=${c}`),`${r}&${u}`},"").substr(1):null,yc=(n,e={})=>{let t=Object.assign({method:n.method||"GET",headers:n.headers},e),i=v_(n.headers)["content-type"]||"";if(typeof n.data=="string")t.body=n.data;else if(i.includes("application/x-www-form-urlencoded")){let s=new URLSearchParams;for(let[o,c]of Object.entries(n.data||{}))s.set(o,c);t.body=s.toString()}else if(i.includes("multipart/form-data")||n.data instanceof FormData){let s=new FormData;if(n.data instanceof FormData)n.data.forEach((c,u)=>{s.append(u,c)});else for(let c of Object.keys(n.data))s.append(c,n.data[c]);t.body=s;let o=new Headers(t.headers);o.delete("content-type"),t.headers=o}else(i.includes("application/json")||typeof n.data=="object")&&(t.body=JSON.stringify(n.data));return t},mc=class extends Je{async request(e){let t=yc(e,e.webFetchExtra),r=w_(e.params,e.shouldEncodeUrlParams),i=r?`${e.url}?${r}`:e.url,s=await fetch(i,t),o=s.headers.get("content-type")||"",{responseType:c="text"}=s.ok?e:{};o.includes("application/json")&&(c="json");let u,h;switch(c){case"arraybuffer":case"blob":h=await s.blob(),u=await __(h);break;case"json":u=await s.json();break;case"document":case"text":default:u=await s.text()}let f={};return s.headers.forEach((m,v)=>{f[v]=m}),{data:u,headers:f,status:s.status,url:s.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}},Ub=lt("CapacitorHttp",{web:()=>new mc});(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(rf||(rf={}));(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(sf||(sf={}));gc=class extends Je{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}},$b=lt("SystemBars",{web:()=>new gc})});var Vs,of,af,vc=pn(()=>{(function(n){n[n.UNKNOWN=0]="UNKNOWN",n[n.UPDATE_NOT_AVAILABLE=1]="UPDATE_NOT_AVAILABLE",n[n.UPDATE_AVAILABLE=2]="UPDATE_AVAILABLE",n[n.UPDATE_IN_PROGRESS=3]="UPDATE_IN_PROGRESS"})(Vs||(Vs={}));(function(n){n[n.UNKNOWN=0]="UNKNOWN",n[n.PENDING=1]="PENDING",n[n.DOWNLOADING=2]="DOWNLOADING",n[n.INSTALLING=3]="INSTALLING",n[n.INSTALLED=4]="INSTALLED",n[n.FAILED=5]="FAILED",n[n.CANCELED=6]="CANCELED",n[n.DOWNLOADED=11]="DOWNLOADED"})(of||(of={}));(function(n){n[n.OK=0]="OK",n[n.CANCELED=1]="CANCELED",n[n.FAILED=2]="FAILED",n[n.NOT_AVAILABLE=3]="NOT_AVAILABLE",n[n.NOT_ALLOWED=4]="NOT_ALLOWED",n[n.INFO_MISSING=5]="INFO_MISSING"})(af||(af={}))});var cf={};Ns(cf,{CapacitorUpdaterWeb:()=>wc});var mn,wc,uf=pn(()=>{mt();vc();mn={status:"success",version:"",downloaded:"1970-01-01T00:00:00.000Z",id:"builtin",checksum:""},wc=class extends Je{async setStatsUrl(e){console.warn("Cannot setStatsUrl in web",e)}async setUpdateUrl(e){console.warn("Cannot setUpdateUrl in web",e)}async setChannelUrl(e){console.warn("Cannot setChannelUrl in web",e)}async download(e){return console.warn("Cannot download version in web",e),mn}async next(e){return console.warn("Cannot set next version in web",e),mn}async isAutoUpdateEnabled(){return console.warn("Cannot get isAutoUpdateEnabled in web"),{enabled:!1}}async set(e){console.warn("Cannot set active bundle in web",e)}async startPreviewSession(e){console.warn("Cannot start preview session in web",e)}async listPreviews(){return console.warn("Cannot list previews in web"),{previews:[],currentBundle:mn}}async setPreview(e){console.warn("Cannot set preview in web",e)}async resetPreview(){console.warn("Cannot reset preview in web")}async deletePreview(e){return console.warn("Cannot delete preview in web",e),{removed:!1,deleted:!1}}async checkPreviewUpdate(e){throw console.warn("Cannot check preview update in web",e),this.unimplemented("Preview updates are not available on web platform")}async updatePreview(e){throw console.warn("Cannot update preview in web",e),this.unimplemented("Preview updates are not available on web platform")}async getDeviceId(){return console.warn("Cannot get ID in web"),{deviceId:"default"}}async getBuiltinVersion(){return console.warn("Cannot get version in web"),{version:"default"}}async getPluginVersion(){return console.warn("Cannot get plugin version in web"),{version:"default"}}async delete(e){console.warn("Cannot delete bundle in web",e)}async setBundleError(e){return console.warn("Cannot setBundleError in web",e),mn}async list(){return console.warn("Cannot list bundles in web"),{bundles:[]}}async reset(e){console.warn("Cannot reset version in web",e)}async current(){return console.warn("Cannot get current bundle in web"),{bundle:mn,native:"0.0.0"}}async reload(){console.warn("Cannot reload current bundle in web")}async getLatest(){return console.warn("Cannot getLatest current bundle in web"),{version:"0.0.0",message:"Cannot getLatest current bundle in web"}}async triggerUpdateCheck(){return console.warn("Cannot triggerUpdateCheck in web"),{status:"unavailable",queued:!1}}async getMissingBundleFiles(e){var t,r,i;console.warn("Cannot inspect missing bundle files in web",{manifestLength:(r=(t=e.manifest)===null||t===void 0?void 0:t.length)!==null&&r!==void 0?r:0});let s=(i=e.manifest)!==null&&i!==void 0?i:[];return{missing:s,total:s.length,missingCount:s.length,reusableCount:0}}async getBundleDownloadSize(e){var t,r,i,s,o;return console.warn("Cannot estimate bundle download size in web",{manifestLength:(r=(t=e.manifest)===null||t===void 0?void 0:t.length)!==null&&r!==void 0?r:0}),{totalSize:0,knownFiles:0,unknownFiles:(s=(i=e.manifest)===null||i===void 0?void 0:i.length)!==null&&s!==void 0?s:0,files:((o=e.manifest)!==null&&o!==void 0?o:[]).map(c=>({file_name:c.file_name,file_hash:c.file_hash,download_url:c.download_url,error:"unavailable"}))}}async setChannel(e){return console.warn("Cannot setChannel in web",e),{status:"error",error:"Cannot setChannel in web"}}async unsetChannel(e){console.warn("Cannot unsetChannel in web",e)}async setCustomId(e){console.warn("Cannot setCustomId in web",e)}async getChannel(){return console.warn("Cannot getChannel in web"),{status:"error",error:"Cannot getChannel in web"}}async listChannels(){throw console.warn("Cannot listChannels in web"),{message:"Cannot listChannels in web",error:"platform_not_supported"}}async notifyAppReady(){return{bundle:mn}}async setMultiDelay(e){console.warn("Cannot setMultiDelay in web",e==null?void 0:e.delayConditions)}async cancelDelay(){console.warn("Cannot cancelDelay in web")}async isAutoUpdateAvailable(){return console.warn("Cannot isAutoUpdateAvailable in web"),{available:!1}}async getCurrentBundle(){return console.warn("Cannot get current bundle in web"),mn}async getNextBundle(){return Promise.resolve(null)}async getFailedUpdate(){return console.warn("Cannot getFailedUpdate in web"),null}async setShakeMenu(e){throw this.unimplemented("Shake menu not available on web platform")}async isShakeMenuEnabled(){return Promise.resolve({enabled:!1,gesture:"shake"})}async setShakeChannelSelector(e){throw this.unimplemented("Shake channel selector not available on web platform")}async isShakeChannelSelectorEnabled(){return Promise.resolve({enabled:!1})}async getAppId(){return console.warn("Cannot getAppId in web"),{appId:"default"}}async setAppId(e){console.warn("Cannot setAppId in web",e)}async getAppUpdateInfo(e){return console.warn("getAppUpdateInfo is not available on web platform"),{currentVersionName:"0.0.0",currentVersionCode:"0",updateAvailability:Vs.UNKNOWN}}async openAppStore(e){throw this.unimplemented("openAppStore is not available on web platform")}async performImmediateUpdate(){throw this.unimplemented("performImmediateUpdate is only available on Android")}async startFlexibleUpdate(){throw this.unimplemented("startFlexibleUpdate is only available on Android")}async completeFlexibleUpdate(){throw this.unimplemented("completeFlexibleUpdate is only available on Android")}}});var hf={};Ns(hf,{AppWeb:()=>Ic});var Ic,df=pn(()=>{mt();Ic=class extends Je{constructor(){super(),this.handleVisibilityChange=()=>{let e={isActive:document.hidden!==!0};this.notifyListeners("appStateChange",e),document.hidden?this.notifyListeners("pause",null):this.notifyListeners("resume",null)},document.addEventListener("visibilitychange",this.handleVisibilityChange,!1)}exitApp(){throw this.unimplemented("Not implemented on web.")}async getInfo(){throw this.unimplemented("Not implemented on web.")}async getLaunchUrl(){return{url:""}}async getState(){return{isActive:document.hidden!==!0}}async minimizeApp(){throw this.unimplemented("Not implemented on web.")}async toggleBackButtonHandler(){throw this.unimplemented("Not implemented on web.")}async getAppLanguage(){return{value:navigator.language.split("-")[0].toLowerCase()}}}});var Bh,Na,qh=pn(()=>{(function(n){n.Documents="DOCUMENTS",n.Data="DATA",n.Library="LIBRARY",n.Cache="CACHE",n.External="EXTERNAL",n.ExternalStorage="EXTERNAL_STORAGE",n.ExternalCache="EXTERNAL_CACHE",n.LibraryNoCloud="LIBRARY_NO_CLOUD",n.Temporary="TEMPORARY"})(Bh||(Bh={}));(function(n){n.UTF8="utf8",n.ASCII="ascii",n.UTF16="utf16"})(Na||(Na={}))});var fy={};Ns(fy,{FilesystemWeb:()=>Oa});function dy(n){let e=n.split("/").filter(r=>r!=="."),t=[];return e.forEach(r=>{r===".."&&t.length>0&&t[t.length-1]!==".."?t.pop():t.push(r)}),t.join("/")}function ob(n,e){n=dy(n),e=dy(e);let t=n.split("/"),r=e.split("/");return n!==e&&t.every((i,s)=>i===r[s])}var Oa,py=pn(()=>{mt();qh();Oa=class n extends Je{constructor(){super(...arguments),this.DB_VERSION=1,this.DB_NAME="Disc",this._writeCmds=["add","put","delete"],this.downloadFile=async e=>{var t,r;let i=yc(e,e.webFetchExtra),s=await fetch(e.url,i),o;if(!e.progress)o=await s.blob();else if(!(s!=null&&s.body))o=new Blob;else{let u=s.body.getReader(),h=0,f=[],m=s.headers.get("content-type"),v=parseInt(s.headers.get("content-length")||"0",10);for(;;){let{done:P,value:S}=await u.read();if(P)break;f.push(S),h+=(S==null?void 0:S.length)||0;let V={url:e.url,bytes:h,contentLength:v};this.notifyListeners("progress",V)}let b=new Uint8Array(h),R=0;for(let P of f)typeof P!="undefined"&&(b.set(P,R),R+=P.length);o=new Blob([b.buffer],{type:m||void 0})}return{path:(await this.writeFile({path:e.path,directory:(t=e.directory)!==null&&t!==void 0?t:void 0,recursive:(r=e.recursive)!==null&&r!==void 0?r:!1,data:o})).uri,blob:o}}}readFileInChunks(e,t){throw this.unavailable("Method not implemented.")}async initDb(){if(this._db!==void 0)return this._db;if(!("indexedDB"in window))throw this.unavailable("This browser doesn't support IndexedDB");return new Promise((e,t)=>{let r=indexedDB.open(this.DB_NAME,this.DB_VERSION);r.onupgradeneeded=n.doUpgrade,r.onsuccess=()=>{this._db=r.result,e(r.result)},r.onerror=()=>t(r.error),r.onblocked=()=>{console.warn("db blocked")}})}static doUpgrade(e){let r=e.target.result;switch(e.oldVersion){case 0:case 1:default:r.objectStoreNames.contains("FileStorage")&&r.deleteObjectStore("FileStorage"),r.createObjectStore("FileStorage",{keyPath:"path"}).createIndex("by_folder","folder")}}async dbRequest(e,t){let r=this._writeCmds.indexOf(e)!==-1?"readwrite":"readonly";return this.initDb().then(i=>new Promise((s,o)=>{let h=i.transaction(["FileStorage"],r).objectStore("FileStorage")[e](...t);h.onsuccess=()=>s(h.result),h.onerror=()=>o(h.error)}))}async dbIndexRequest(e,t,r){let i=this._writeCmds.indexOf(t)!==-1?"readwrite":"readonly";return this.initDb().then(s=>new Promise((o,c)=>{let m=s.transaction(["FileStorage"],i).objectStore("FileStorage").index(e)[t](...r);m.onsuccess=()=>o(m.result),m.onerror=()=>c(m.error)}))}getPath(e,t){let r=t!==void 0?t.replace(/^[/]+|[/]+$/g,""):"",i="";return e!==void 0&&(i+="/"+e),t!==""&&(i+="/"+r),i}async clear(){(await this.initDb()).transaction(["FileStorage"],"readwrite").objectStore("FileStorage").clear()}async readFile(e){let t=this.getPath(e.directory,e.path),r=await this.dbRequest("get",[t]);if(r===void 0)throw Error("File does not exist.");return{data:r.content?r.content:""}}async writeFile(e){let t=this.getPath(e.directory,e.path),r=e.data,i=e.encoding,s=e.recursive,o=await this.dbRequest("get",[t]);if(o&&o.type==="directory")throw Error("The supplied path is a directory.");let c=t.substr(0,t.lastIndexOf("/"));if(await this.dbRequest("get",[c])===void 0){let m=c.indexOf("/",1);if(m!==-1){let v=c.substr(m);await this.mkdir({path:v,directory:e.directory,recursive:s})}}if(!i&&!(r instanceof Blob)&&(r=r.indexOf(",")>=0?r.split(",")[1]:r,!this.isBase64String(r)))throw Error("The supplied data is not valid base64 content.");let h=Date.now(),f={path:t,folder:c,type:"file",size:r instanceof Blob?r.size:r.length,ctime:h,mtime:h,content:r};return await this.dbRequest("put",[f]),{uri:f.path}}async appendFile(e){let t=this.getPath(e.directory,e.path),r=e.data,i=e.encoding,s=t.substr(0,t.lastIndexOf("/")),o=Date.now(),c=o,u=await this.dbRequest("get",[t]);if(u&&u.type==="directory")throw Error("The supplied path is a directory.");if(await this.dbRequest("get",[s])===void 0){let m=s.indexOf("/",1);if(m!==-1){let v=s.substr(m);await this.mkdir({path:v,directory:e.directory,recursive:!0})}}if(!i&&!this.isBase64String(r))throw Error("The supplied data is not valid base64 content.");if(u!==void 0){if(u.content instanceof Blob)throw Error("The occupied entry contains a Blob object which cannot be appended to.");u.content!==void 0&&!i?r=btoa(atob(u.content)+atob(r)):r=u.content+r,c=u.ctime}let f={path:t,folder:s,type:"file",size:r.length,ctime:c,mtime:o,content:r};await this.dbRequest("put",[f])}async deleteFile(e){let t=this.getPath(e.directory,e.path);if(await this.dbRequest("get",[t])===void 0)throw Error("File does not exist.");if((await this.dbIndexRequest("by_folder","getAllKeys",[IDBKeyRange.only(t)])).length!==0)throw Error("Folder is not empty.");await this.dbRequest("delete",[t])}async mkdir(e){let t=this.getPath(e.directory,e.path),r=e.recursive,i=t.substr(0,t.lastIndexOf("/")),s=(t.match(/\//g)||[]).length,o=await this.dbRequest("get",[i]),c=await this.dbRequest("get",[t]);if(s===1)throw Error("Cannot create Root directory");if(c!==void 0)throw Error("Current directory does already exist.");if(!r&&s!==2&&o===void 0)throw Error("Parent directory must exist");if(r&&s!==2&&o===void 0){let f=i.substr(i.indexOf("/",1));await this.mkdir({path:f,directory:e.directory,recursive:r})}let u=Date.now(),h={path:t,folder:i,type:"directory",size:0,ctime:u,mtime:u};await this.dbRequest("put",[h])}async rmdir(e){let{path:t,directory:r,recursive:i}=e,s=this.getPath(r,t),o=await this.dbRequest("get",[s]);if(o===void 0)throw Error("Folder does not exist.");if(o.type!=="directory")throw Error("Requested path is not a directory");let c=await this.readdir({path:t,directory:r});if(c.files.length!==0&&!i)throw Error("Folder is not empty");for(let u of c.files){let h=`${t}/${u.name}`;(await this.stat({path:h,directory:r})).type==="file"?await this.deleteFile({path:h,directory:r}):await this.rmdir({path:h,directory:r,recursive:i})}await this.dbRequest("delete",[s])}async readdir(e){let t=this.getPath(e.directory,e.path),r=await this.dbRequest("get",[t]);if(e.path!==""&&r===void 0)throw Error("Folder does not exist.");let i=await this.dbIndexRequest("by_folder","getAllKeys",[IDBKeyRange.only(t)]);return{files:await Promise.all(i.map(async o=>{let c=await this.dbRequest("get",[o]);return c===void 0&&(c=await this.dbRequest("get",[o+"/"])),{name:o.substring(t.length+1),type:c.type,size:c.size,ctime:c.ctime,mtime:c.mtime,uri:c.path}}))}}async getUri(e){let t=this.getPath(e.directory,e.path),r=await this.dbRequest("get",[t]);return r===void 0&&(r=await this.dbRequest("get",[t+"/"])),{uri:(r==null?void 0:r.path)||t}}async stat(e){let t=this.getPath(e.directory,e.path),r=await this.dbRequest("get",[t]);if(r===void 0&&(r=await this.dbRequest("get",[t+"/"])),r===void 0)throw Error("Entry does not exist.");return{name:r.path.substring(t.length+1),type:r.type,size:r.size,ctime:r.ctime,mtime:r.mtime,uri:r.path}}async rename(e){await this._copy(e,!0)}async copy(e){return this._copy(e,!1)}async requestPermissions(){return{publicStorage:"granted"}}async checkPermissions(){return{publicStorage:"granted"}}async _copy(e,t=!1){let{toDirectory:r}=e,{to:i,from:s,directory:o}=e;if(!i||!s)throw Error("Both to and from must be provided");r||(r=o);let c=this.getPath(o,s),u=this.getPath(r,i);if(c===u)return{uri:u};if(ob(c,u))throw Error("To path cannot contain the from path");let h;try{h=await this.stat({path:i,directory:r})}catch{let R=i.split("/");R.pop();let P=R.join("/");if(R.length>0&&(await this.stat({path:P,directory:r})).type!=="directory")throw new Error("Parent directory of the to path is a file")}if(h&&h.type==="directory")throw new Error("Cannot overwrite a directory with a file");let f=await this.stat({path:s,directory:o}),m=async(b,R,P)=>{let S=this.getPath(r,b),V=await this.dbRequest("get",[S]);V.ctime=R,V.mtime=P,await this.dbRequest("put",[V])},v=f.ctime?f.ctime:Date.now();switch(f.type){case"file":{let b=await this.readFile({path:s,directory:o});t&&await this.deleteFile({path:s,directory:o});let R;!(b.data instanceof Blob)&&!this.isBase64String(b.data)&&(R=Na.UTF8);let P=await this.writeFile({path:i,directory:r,data:b.data,encoding:R});return t&&await m(i,v,f.mtime),P}case"directory":{if(h)throw Error("Cannot move a directory over an existing object");try{await this.mkdir({path:i,directory:r,recursive:!1}),t&&await m(i,v,f.mtime)}catch{}let b=(await this.readdir({path:s,directory:o})).files;for(let R of b)await this._copy({from:`${s}/${R.name}`,to:`${i}/${R.name}`,directory:o,toDirectory:r},t);t&&await this.rmdir({path:s,directory:o})}}return{uri:u}}isBase64String(e){try{return btoa(atob(e))==e}catch{return!1}}};Oa._debug=!0});var my={};Ns(my,{ShareWeb:()=>jh});var jh,gy=pn(()=>{mt();jh=class extends Je{async canShare(){return typeof navigator=="undefined"||!navigator.share?{value:!1}:{value:!0}}async share(e){if(typeof navigator=="undefined"||!navigator.share)throw this.unavailable("Share API not available in this browser");return await navigator.share({title:e.title,text:e.text,url:e.url}),{}}}});mt();var I_="__capgo_keep_url_path_after_reload",_c="__capgo_history_stack__";var E_=typeof window!="undefined"&&typeof document!="undefined"&&typeof history!="undefined";if(E_){let n=window;if(!n.__capgoHistoryPatched){n.__capgoHistoryPatched=!0;let e=()=>{try{if(n.__capgoKeepUrlPathAfterReload)return!0}catch{}try{return window.localStorage.getItem(I_)==="1"}catch{return!1}},t=()=>{try{let D=window.sessionStorage.getItem(_c);if(!D)return{stack:[],index:-1};let N=JSON.parse(D);return!N||!Array.isArray(N.stack)||typeof N.index!="number"?{stack:[],index:-1}:N}catch{return{stack:[],index:-1}}},r=(D,N)=>{try{window.sessionStorage.setItem(_c,JSON.stringify({stack:D,index:N}))}catch{}},i=()=>{try{window.sessionStorage.removeItem(_c)}catch{}},s=D=>{try{let N=D!=null?D:window.location.href,w=new URL(N instanceof URL?N.toString():N,window.location.href);return`${w.pathname}${w.search}${w.hash}`}catch{return null}},o=(D,N)=>{if(D.length<=100)return{stack:D,index:N};let w=D.length-100,p=D.slice(w),y=Math.max(0,N-w);return{stack:p,index:y}},c=D=>{document.readyState==="complete"||document.readyState==="interactive"?D():window.addEventListener("DOMContentLoaded",D,{once:!0})},u=!1,h=!1,f=!1,m=()=>{if(!u)return;let D=t(),N=s();if(N){if(D.stack.length===0){D.stack.push(N),D.index=0,r(D.stack,D.index);return}(D.index<0||D.index>=D.stack.length)&&(D.index=D.stack.length-1),D.stack[D.index]!==N&&(D.stack[D.index]=N,r(D.stack,D.index))}},v=(D,N)=>{if(!u||h)return;let w=s(D);if(!w)return;let{stack:p,index:y}=t();p.length===0?(p.push(w),y=p.length-1):N?((y<0||y>=p.length)&&(y=p.length-1),p[y]=w):y>=p.length-1?(p.push(w),y=p.length-1):(p=p.slice(0,y+1),p.push(w),y=p.length-1),{stack:p,index:y}=o(p,y),r(p,y)},b=()=>{if(!u||h)return;let D=t();if(D.stack.length===0){m();return}let N=D.index>=0&&D.index<D.stack.length?D.index:D.stack.length-1,w=s();if(D.stack.length===1&&w===D.stack[0])return;let p=D.stack[0];if(!p)return;h=!0;try{history.replaceState(history.state,document.title,p);for(let E=1;E<D.stack.length;E+=1)history.pushState(history.state,document.title,D.stack[E])}catch{h=!1;return}h=!1;let y=D.stack.length-1,_=N-y;_!==0?history.go(_):(history.replaceState(history.state,document.title,D.stack[N]),window.dispatchEvent(new PopStateEvent("popstate")))},R=()=>{!u||f||(f=!0,c(()=>{f=!1,b()}))},P=null,S=null,V=()=>{if(!u||h)return;let D=s();if(!D)return;let N=t(),w=N.stack.lastIndexOf(D);w>=0?N.index=w:(N.stack.push(D),N.index=N.stack.length-1);let p=o(N.stack,N.index);r(p.stack,p.index)},M=()=>{P&&S||(P=history.pushState,S=history.replaceState,history.pushState=function(N,w,p){let y=P==null?void 0:P.call(history,N,w,p);return v(p,!1),y},history.replaceState=function(N,w,p){let y=S==null?void 0:S.call(history,N,w,p);return v(p,!0),y},window.addEventListener("popstate",V))},F=()=>{P&&(history.pushState=P,P=null),S&&(history.replaceState=S,S=null),window.removeEventListener("popstate",V)},$=D=>{if(u===D){u&&(m(),R());return}u=D,u?(M(),m(),R()):(F(),i())};window.addEventListener("CapacitorUpdaterKeepUrlPathAfterReload",D=>{var N;let w=D,p=(N=w==null?void 0:w.detail)===null||N===void 0?void 0:N.enabled;typeof p=="boolean"?(n.__capgoKeepUrlPathAfterReload=p,$(p)):(n.__capgoKeepUrlPathAfterReload=!0,$(!0))}),$(e())}}vc();var lf=lt("CapacitorUpdater",{web:()=>Promise.resolve().then(()=>(uf(),cf)).then(n=>new n.CapacitorUpdaterWeb)});mt();var b_=lt("App",{web:()=>Promise.resolve().then(()=>(df(),hf)).then(n=>new n.AppWeb)});var ff="https://kherasuch-web.github.io/hussain-protein/live/",pf=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());if(pf)try{lf.notifyAppReady().catch(()=>{})}catch{}var tT=!pf&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&location.port==="53917";var gf=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},T_=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],o=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],o=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},yf={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],o=i+1<n.length,c=o?n[i+1]:0,u=i+2<n.length,h=u?n[i+2]:0,f=s>>2,m=(s&3)<<4|c>>4,v=(c&15)<<2|h>>6,b=h&63;u||(b=64,o||(v=64)),r.push(t[f],t[m],t[v],t[b])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(gf(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):T_(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let h=i<n.length?t[n.charAt(i)]:64;++i;let m=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||m==null)throw new bc;let v=s<<2|c>>4;if(r.push(v),h!==64){let b=c<<4&240|h>>2;if(r.push(b),m!==64){let R=h<<6&192|m;r.push(R)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},bc=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},A_=function(n){let e=gf(n);return yf.encodeByteArray(e,!0)},fi=function(n){return A_(n).replace(/\./g,"")},Ac=function(n){try{return yf.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function S_(){if(typeof self!="undefined")return self;if(typeof window!="undefined")return window;if(typeof global!="undefined")return global;throw new Error("Unable to locate global object.")}var R_=()=>S_().__FIREBASE_DEFAULTS__,P_=()=>{if(typeof process=="undefined"||typeof process.env=="undefined")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},C_=()=>{if(typeof document=="undefined")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Ac(n[1]);return e&&JSON.parse(e)},Sc=()=>{try{return R_()||P_()||C_()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}};var _f=()=>{var n;return(n=Sc())===null||n===void 0?void 0:n.config},vf=n=>{var e;return(e=Sc())===null||e===void 0?void 0:e[`_${n}`]};var Ls=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function wf(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[fi(JSON.stringify(t)),fi(JSON.stringify(o)),""].join(".")}function be(){return typeof navigator!="undefined"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function If(){return typeof window!="undefined"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(be())}function k_(){var n;let e=(n=Sc())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Ef(){return typeof navigator!="undefined"&&navigator.userAgent==="Cloudflare-Workers"}function bf(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Tf(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Af(){let n=be();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Rc(){return!k_()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Ms(){try{return typeof indexedDB=="object"}catch{return!1}}function Sf(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var D_="FirebaseError",Ye=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=D_,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Rt.prototype.create)}},Rt=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?x_(s,r):"Error",c=`${this.serviceName}: ${o} (${i}).`;return new Ye(i,c,r)}};function x_(n,e){return n.replace(N_,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var N_=/\{\$([^}]+)}/g;function Ft(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],o=e[i];if(mf(s)&&mf(o)){if(!Ft(s,o))return!1}else if(s!==o)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function mf(n){return n!==null&&typeof n=="object"}function Fs(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Xn(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Zn(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Rf(n,e){let t=new Tc(n,e);return t.subscribe.bind(t)}var Tc=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");O_(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Ec),i.error===void 0&&(i.error=Ec),i.complete===void 0&&(i.complete=Ec);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console!="undefined"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function O_(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Ec(){}var rT=4*60*60*1e3;function Ke(n){return n&&n._delegate?n._delegate:n}var it=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var gn="[DEFAULT]";var Pc=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new Ls;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(L_(e))try{this.getOrInitializeService({instanceIdentifier:gn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=gn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=gn){return this.instances.has(e)}getOptions(e=gn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&o.resolve(i)}return i}onInit(e,t){var r;let i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);let o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:V_(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=gn){return this.component?this.component.multipleInstances?e:gn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function V_(n){return n===gn?void 0:n}function L_(n){return n.instantiationMode==="EAGER"}var Us=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Pc(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var M_=[],X;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(X||(X={}));var F_={debug:X.DEBUG,verbose:X.VERBOSE,info:X.INFO,warn:X.WARN,error:X.ERROR,silent:X.SILENT},U_=X.INFO,$_={[X.DEBUG]:"log",[X.VERBOSE]:"log",[X.INFO]:"info",[X.WARN]:"warn",[X.ERROR]:"error"},B_=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=$_[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Ut=class{constructor(e){this.name=e,this._logLevel=U_,this._logHandler=B_,this._userLogHandler=null,M_.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in X))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?F_[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,X.DEBUG,...e),this._logHandler(this,X.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,X.VERBOSE,...e),this._logHandler(this,X.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,X.INFO,...e),this._logHandler(this,X.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,X.WARN,...e),this._logHandler(this,X.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,X.ERROR,...e),this._logHandler(this,X.ERROR,...e)}};var q_=(n,e)=>e.some(t=>n instanceof t),Pf,Cf;function j_(){return Pf||(Pf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function z_(){return Cf||(Cf=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var kf=new WeakMap,kc=new WeakMap,Df=new WeakMap,Cc=new WeakMap,xc=new WeakMap;function G_(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",o)},s=()=>{t(gt(n.result)),i()},o=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&kf.set(t,n)}).catch(()=>{}),xc.set(e,n),e}function K_(n){if(kc.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",o),n.removeEventListener("abort",o)},s=()=>{t(),i()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",o),n.addEventListener("abort",o)});kc.set(n,e)}var Dc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return kc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Df.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return gt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function xf(n){Dc=n(Dc)}function W_(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call($s(this),e,...t);return Df.set(r,e.sort?e.sort():[e]),gt(r)}:z_().includes(n)?function(...e){return n.apply($s(this),e),gt(kf.get(this))}:function(...e){return gt(n.apply($s(this),e))}}function H_(n){return typeof n=="function"?W_(n):(n instanceof IDBTransaction&&K_(n),q_(n,j_())?new Proxy(n,Dc):n)}function gt(n){if(n instanceof IDBRequest)return G_(n);if(Cc.has(n))return Cc.get(n);let e=H_(n);return e!==n&&(Cc.set(n,e),xc.set(e,n)),e}var $s=n=>xc.get(n);function Of(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let o=indexedDB.open(n,e),c=gt(o);return r&&o.addEventListener("upgradeneeded",u=>{r(gt(o.result),u.oldVersion,u.newVersion,gt(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var Q_=["get","getKey","getAll","getAllKeys","count"],J_=["put","add","delete","clear"],Nc=new Map;function Nf(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Nc.get(e))return Nc.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=J_.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Q_.includes(t)))return;let s=async function(o,...c){let u=this.transaction(o,i?"readwrite":"readonly"),h=u.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return Nc.set(e,s),s}xf(n=>({...n,get:(e,t,r)=>Nf(e,t)||n.get(e,t,r),has:(e,t)=>!!Nf(e,t)||n.has(e,t)}));var Vc=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Y_(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function Y_(n){let e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}var Lc="@firebase/app",Vf="0.10.13";var Pt=new Ut("@firebase/app"),X_="@firebase/app-compat",Z_="@firebase/analytics-compat",ev="@firebase/analytics",tv="@firebase/app-check-compat",nv="@firebase/app-check",rv="@firebase/auth",iv="@firebase/auth-compat",sv="@firebase/database",ov="@firebase/data-connect",av="@firebase/database-compat",cv="@firebase/functions",uv="@firebase/functions-compat",lv="@firebase/installations",hv="@firebase/installations-compat",dv="@firebase/messaging",fv="@firebase/messaging-compat",pv="@firebase/performance",mv="@firebase/performance-compat",gv="@firebase/remote-config",yv="@firebase/remote-config-compat",_v="@firebase/storage",vv="@firebase/storage-compat",wv="@firebase/firestore",Iv="@firebase/vertexai-preview",Ev="@firebase/firestore-compat",bv="firebase",Tv="10.14.1";var Av="[DEFAULT]",Sv={[Lc]:"fire-core",[X_]:"fire-core-compat",[ev]:"fire-analytics",[Z_]:"fire-analytics-compat",[nv]:"fire-app-check",[tv]:"fire-app-check-compat",[rv]:"fire-auth",[iv]:"fire-auth-compat",[sv]:"fire-rtdb",[ov]:"fire-data-connect",[av]:"fire-rtdb-compat",[cv]:"fire-fn",[uv]:"fire-fn-compat",[lv]:"fire-iid",[hv]:"fire-iid-compat",[dv]:"fire-fcm",[fv]:"fire-fcm-compat",[pv]:"fire-perf",[mv]:"fire-perf-compat",[gv]:"fire-rc",[yv]:"fire-rc-compat",[_v]:"fire-gcs",[vv]:"fire-gcs-compat",[wv]:"fire-fst",[Ev]:"fire-fst-compat",[Iv]:"fire-vertex","fire-js":"fire-js",[bv]:"fire-js-all"};var Mc=new Map,Rv=new Map,Fc=new Map;function Lf(n,e){try{n.container.addComponent(e)}catch(t){Pt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function $t(n){let e=n.name;if(Fc.has(e))return Pt.debug(`There were multiple attempts to register component ${e}.`),!1;Fc.set(e,n);for(let t of Mc.values())Lf(t,n);for(let t of Rv.values())Lf(t,n);return!0}function Bs(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Bt(n){return n.settings!==void 0}var Pv={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},yn=new Rt("app","Firebase",Pv);var Uc=class{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new it("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw yn.create("app-deleted",{appName:this._name})}};var er=Tv;function qc(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r=Object.assign({name:Av,automaticDataCollectionEnabled:!1},e),i=r.name;if(typeof i!="string"||!i)throw yn.create("bad-app-name",{appName:String(i)});if(t||(t=_f()),!t)throw yn.create("no-options");let s=Mc.get(i);if(s){if(Ft(t,s.options)&&Ft(r,s.config))return s;throw yn.create("duplicate-app",{appName:i})}let o=new Us(i);for(let u of Fc.values())o.addComponent(u);let c=new Uc(t,r,o);return Mc.set(i,c),c}function ht(n,e,t){var r;let i=(r=Sv[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){let c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Pt.warn(c.join(" "));return}$t(new it(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var Cv="firebase-heartbeat-database",kv=1,pi="firebase-heartbeat-store",Oc=null;function $f(){return Oc||(Oc=Of(Cv,kv,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(pi)}catch(t){console.warn(t)}}}}).catch(n=>{throw yn.create("idb-open",{originalErrorMessage:n.message})})),Oc}async function Dv(n){try{let t=(await $f()).transaction(pi),r=await t.objectStore(pi).get(Bf(n));return await t.done,r}catch(e){if(e instanceof Ye)Pt.warn(e.message);else{let t=yn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Pt.warn(t.message)}}}async function Mf(n,e){try{let r=(await $f()).transaction(pi,"readwrite");await r.objectStore(pi).put(e,Bf(n)),await r.done}catch(t){if(t instanceof Ye)Pt.warn(t.message);else{let r=yn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Pt.warn(r.message)}}}function Bf(n){return`${n.name}!${n.options.appId}`}var xv=1024,Nv=30*24*60*60*1e3,$c=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Bc(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Ff();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s)?void 0:(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{let c=new Date(o.date).valueOf();return Date.now()-c<=Nv}),this._storage.overwrite(this._heartbeatsCache))}catch(r){Pt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Ff(),{heartbeatsToSend:r,unsentEntries:i}=Ov(this._heartbeatsCache.heartbeats),s=fi(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return Pt.warn(t),""}}};function Ff(){return new Date().toISOString().substring(0,10)}function Ov(n,e=xv){let t=[],r=n.slice();for(let i of n){let s=t.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),Uf(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Uf(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Bc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ms()?Sf().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Dv(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Mf(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Mf(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function Uf(n){return fi(JSON.stringify({version:2,heartbeats:n})).length}function Vv(n){$t(new it("platform-logger",e=>new Vc(e),"PRIVATE")),$t(new it("heartbeat",e=>new $c(e),"PRIVATE")),ht(Lc,Vf,n),ht(Lc,Vf,"esm2017"),ht("fire-js","")}Vv("");var qf=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},jf={};var qt,jc;(function(){var n;function e(w,p){function y(){}y.prototype=p.prototype,w.D=p.prototype,w.prototype=new y,w.prototype.constructor=w,w.C=function(_,E,T){for(var I=Array(arguments.length-2),he=2;he<arguments.length;he++)I[he-2]=arguments[he];return p.prototype[E].apply(_,I)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(w,p,y){y||(y=0);var _=Array(16);if(typeof p=="string")for(var E=0;16>E;++E)_[E]=p.charCodeAt(y++)|p.charCodeAt(y++)<<8|p.charCodeAt(y++)<<16|p.charCodeAt(y++)<<24;else for(E=0;16>E;++E)_[E]=p[y++]|p[y++]<<8|p[y++]<<16|p[y++]<<24;p=w.g[0],y=w.g[1],E=w.g[2];var T=w.g[3],I=p+(T^y&(E^T))+_[0]+3614090360&4294967295;p=y+(I<<7&4294967295|I>>>25),I=T+(E^p&(y^E))+_[1]+3905402710&4294967295,T=p+(I<<12&4294967295|I>>>20),I=E+(y^T&(p^y))+_[2]+606105819&4294967295,E=T+(I<<17&4294967295|I>>>15),I=y+(p^E&(T^p))+_[3]+3250441966&4294967295,y=E+(I<<22&4294967295|I>>>10),I=p+(T^y&(E^T))+_[4]+4118548399&4294967295,p=y+(I<<7&4294967295|I>>>25),I=T+(E^p&(y^E))+_[5]+1200080426&4294967295,T=p+(I<<12&4294967295|I>>>20),I=E+(y^T&(p^y))+_[6]+2821735955&4294967295,E=T+(I<<17&4294967295|I>>>15),I=y+(p^E&(T^p))+_[7]+4249261313&4294967295,y=E+(I<<22&4294967295|I>>>10),I=p+(T^y&(E^T))+_[8]+1770035416&4294967295,p=y+(I<<7&4294967295|I>>>25),I=T+(E^p&(y^E))+_[9]+2336552879&4294967295,T=p+(I<<12&4294967295|I>>>20),I=E+(y^T&(p^y))+_[10]+4294925233&4294967295,E=T+(I<<17&4294967295|I>>>15),I=y+(p^E&(T^p))+_[11]+2304563134&4294967295,y=E+(I<<22&4294967295|I>>>10),I=p+(T^y&(E^T))+_[12]+1804603682&4294967295,p=y+(I<<7&4294967295|I>>>25),I=T+(E^p&(y^E))+_[13]+4254626195&4294967295,T=p+(I<<12&4294967295|I>>>20),I=E+(y^T&(p^y))+_[14]+2792965006&4294967295,E=T+(I<<17&4294967295|I>>>15),I=y+(p^E&(T^p))+_[15]+1236535329&4294967295,y=E+(I<<22&4294967295|I>>>10),I=p+(E^T&(y^E))+_[1]+4129170786&4294967295,p=y+(I<<5&4294967295|I>>>27),I=T+(y^E&(p^y))+_[6]+3225465664&4294967295,T=p+(I<<9&4294967295|I>>>23),I=E+(p^y&(T^p))+_[11]+643717713&4294967295,E=T+(I<<14&4294967295|I>>>18),I=y+(T^p&(E^T))+_[0]+3921069994&4294967295,y=E+(I<<20&4294967295|I>>>12),I=p+(E^T&(y^E))+_[5]+3593408605&4294967295,p=y+(I<<5&4294967295|I>>>27),I=T+(y^E&(p^y))+_[10]+38016083&4294967295,T=p+(I<<9&4294967295|I>>>23),I=E+(p^y&(T^p))+_[15]+3634488961&4294967295,E=T+(I<<14&4294967295|I>>>18),I=y+(T^p&(E^T))+_[4]+3889429448&4294967295,y=E+(I<<20&4294967295|I>>>12),I=p+(E^T&(y^E))+_[9]+568446438&4294967295,p=y+(I<<5&4294967295|I>>>27),I=T+(y^E&(p^y))+_[14]+3275163606&4294967295,T=p+(I<<9&4294967295|I>>>23),I=E+(p^y&(T^p))+_[3]+4107603335&4294967295,E=T+(I<<14&4294967295|I>>>18),I=y+(T^p&(E^T))+_[8]+1163531501&4294967295,y=E+(I<<20&4294967295|I>>>12),I=p+(E^T&(y^E))+_[13]+2850285829&4294967295,p=y+(I<<5&4294967295|I>>>27),I=T+(y^E&(p^y))+_[2]+4243563512&4294967295,T=p+(I<<9&4294967295|I>>>23),I=E+(p^y&(T^p))+_[7]+1735328473&4294967295,E=T+(I<<14&4294967295|I>>>18),I=y+(T^p&(E^T))+_[12]+2368359562&4294967295,y=E+(I<<20&4294967295|I>>>12),I=p+(y^E^T)+_[5]+4294588738&4294967295,p=y+(I<<4&4294967295|I>>>28),I=T+(p^y^E)+_[8]+2272392833&4294967295,T=p+(I<<11&4294967295|I>>>21),I=E+(T^p^y)+_[11]+1839030562&4294967295,E=T+(I<<16&4294967295|I>>>16),I=y+(E^T^p)+_[14]+4259657740&4294967295,y=E+(I<<23&4294967295|I>>>9),I=p+(y^E^T)+_[1]+2763975236&4294967295,p=y+(I<<4&4294967295|I>>>28),I=T+(p^y^E)+_[4]+1272893353&4294967295,T=p+(I<<11&4294967295|I>>>21),I=E+(T^p^y)+_[7]+4139469664&4294967295,E=T+(I<<16&4294967295|I>>>16),I=y+(E^T^p)+_[10]+3200236656&4294967295,y=E+(I<<23&4294967295|I>>>9),I=p+(y^E^T)+_[13]+681279174&4294967295,p=y+(I<<4&4294967295|I>>>28),I=T+(p^y^E)+_[0]+3936430074&4294967295,T=p+(I<<11&4294967295|I>>>21),I=E+(T^p^y)+_[3]+3572445317&4294967295,E=T+(I<<16&4294967295|I>>>16),I=y+(E^T^p)+_[6]+76029189&4294967295,y=E+(I<<23&4294967295|I>>>9),I=p+(y^E^T)+_[9]+3654602809&4294967295,p=y+(I<<4&4294967295|I>>>28),I=T+(p^y^E)+_[12]+3873151461&4294967295,T=p+(I<<11&4294967295|I>>>21),I=E+(T^p^y)+_[15]+530742520&4294967295,E=T+(I<<16&4294967295|I>>>16),I=y+(E^T^p)+_[2]+3299628645&4294967295,y=E+(I<<23&4294967295|I>>>9),I=p+(E^(y|~T))+_[0]+4096336452&4294967295,p=y+(I<<6&4294967295|I>>>26),I=T+(y^(p|~E))+_[7]+1126891415&4294967295,T=p+(I<<10&4294967295|I>>>22),I=E+(p^(T|~y))+_[14]+2878612391&4294967295,E=T+(I<<15&4294967295|I>>>17),I=y+(T^(E|~p))+_[5]+4237533241&4294967295,y=E+(I<<21&4294967295|I>>>11),I=p+(E^(y|~T))+_[12]+1700485571&4294967295,p=y+(I<<6&4294967295|I>>>26),I=T+(y^(p|~E))+_[3]+2399980690&4294967295,T=p+(I<<10&4294967295|I>>>22),I=E+(p^(T|~y))+_[10]+4293915773&4294967295,E=T+(I<<15&4294967295|I>>>17),I=y+(T^(E|~p))+_[1]+2240044497&4294967295,y=E+(I<<21&4294967295|I>>>11),I=p+(E^(y|~T))+_[8]+1873313359&4294967295,p=y+(I<<6&4294967295|I>>>26),I=T+(y^(p|~E))+_[15]+4264355552&4294967295,T=p+(I<<10&4294967295|I>>>22),I=E+(p^(T|~y))+_[6]+2734768916&4294967295,E=T+(I<<15&4294967295|I>>>17),I=y+(T^(E|~p))+_[13]+1309151649&4294967295,y=E+(I<<21&4294967295|I>>>11),I=p+(E^(y|~T))+_[4]+4149444226&4294967295,p=y+(I<<6&4294967295|I>>>26),I=T+(y^(p|~E))+_[11]+3174756917&4294967295,T=p+(I<<10&4294967295|I>>>22),I=E+(p^(T|~y))+_[2]+718787259&4294967295,E=T+(I<<15&4294967295|I>>>17),I=y+(T^(E|~p))+_[9]+3951481745&4294967295,w.g[0]=w.g[0]+p&4294967295,w.g[1]=w.g[1]+(E+(I<<21&4294967295|I>>>11))&4294967295,w.g[2]=w.g[2]+E&4294967295,w.g[3]=w.g[3]+T&4294967295}r.prototype.u=function(w,p){p===void 0&&(p=w.length);for(var y=p-this.blockSize,_=this.B,E=this.h,T=0;T<p;){if(E==0)for(;T<=y;)i(this,w,T),T+=this.blockSize;if(typeof w=="string"){for(;T<p;)if(_[E++]=w.charCodeAt(T++),E==this.blockSize){i(this,_),E=0;break}}else for(;T<p;)if(_[E++]=w[T++],E==this.blockSize){i(this,_),E=0;break}}this.h=E,this.o+=p},r.prototype.v=function(){var w=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);w[0]=128;for(var p=1;p<w.length-8;++p)w[p]=0;var y=8*this.o;for(p=w.length-8;p<w.length;++p)w[p]=y&255,y/=256;for(this.u(w),w=Array(16),p=y=0;4>p;++p)for(var _=0;32>_;_+=8)w[y++]=this.g[p]>>>_&255;return w};function s(w,p){var y=c;return Object.prototype.hasOwnProperty.call(y,w)?y[w]:y[w]=p(w)}function o(w,p){this.h=p;for(var y=[],_=!0,E=w.length-1;0<=E;E--){var T=w[E]|0;_&&T==p||(y[E]=T,_=!1)}this.g=y}var c={};function u(w){return-128<=w&&128>w?s(w,function(p){return new o([p|0],0>p?-1:0)}):new o([w|0],0>w?-1:0)}function h(w){if(isNaN(w)||!isFinite(w))return m;if(0>w)return S(h(-w));for(var p=[],y=1,_=0;w>=y;_++)p[_]=w/y|0,y*=4294967296;return new o(p,0)}function f(w,p){if(w.length==0)throw Error("number format error: empty string");if(p=p||10,2>p||36<p)throw Error("radix out of range: "+p);if(w.charAt(0)=="-")return S(f(w.substring(1),p));if(0<=w.indexOf("-"))throw Error('number format error: interior "-" character');for(var y=h(Math.pow(p,8)),_=m,E=0;E<w.length;E+=8){var T=Math.min(8,w.length-E),I=parseInt(w.substring(E,E+T),p);8>T?(T=h(Math.pow(p,T)),_=_.j(T).add(h(I))):(_=_.j(y),_=_.add(h(I)))}return _}var m=u(0),v=u(1),b=u(16777216);n=o.prototype,n.m=function(){if(P(this))return-S(this).m();for(var w=0,p=1,y=0;y<this.g.length;y++){var _=this.i(y);w+=(0<=_?_:4294967296+_)*p,p*=4294967296}return w},n.toString=function(w){if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(R(this))return"0";if(P(this))return"-"+S(this).toString(w);for(var p=h(Math.pow(w,6)),y=this,_="";;){var E=$(y,p).g;y=V(y,E.j(p));var T=((0<y.g.length?y.g[0]:y.h)>>>0).toString(w);if(y=E,R(y))return T+_;for(;6>T.length;)T="0"+T;_=T+_}},n.i=function(w){return 0>w?0:w<this.g.length?this.g[w]:this.h};function R(w){if(w.h!=0)return!1;for(var p=0;p<w.g.length;p++)if(w.g[p]!=0)return!1;return!0}function P(w){return w.h==-1}n.l=function(w){return w=V(this,w),P(w)?-1:R(w)?0:1};function S(w){for(var p=w.g.length,y=[],_=0;_<p;_++)y[_]=~w.g[_];return new o(y,~w.h).add(v)}n.abs=function(){return P(this)?S(this):this},n.add=function(w){for(var p=Math.max(this.g.length,w.g.length),y=[],_=0,E=0;E<=p;E++){var T=_+(this.i(E)&65535)+(w.i(E)&65535),I=(T>>>16)+(this.i(E)>>>16)+(w.i(E)>>>16);_=I>>>16,T&=65535,I&=65535,y[E]=I<<16|T}return new o(y,y[y.length-1]&-2147483648?-1:0)};function V(w,p){return w.add(S(p))}n.j=function(w){if(R(this)||R(w))return m;if(P(this))return P(w)?S(this).j(S(w)):S(S(this).j(w));if(P(w))return S(this.j(S(w)));if(0>this.l(b)&&0>w.l(b))return h(this.m()*w.m());for(var p=this.g.length+w.g.length,y=[],_=0;_<2*p;_++)y[_]=0;for(_=0;_<this.g.length;_++)for(var E=0;E<w.g.length;E++){var T=this.i(_)>>>16,I=this.i(_)&65535,he=w.i(E)>>>16,Se=w.i(E)&65535;y[2*_+2*E]+=I*Se,M(y,2*_+2*E),y[2*_+2*E+1]+=T*Se,M(y,2*_+2*E+1),y[2*_+2*E+1]+=I*he,M(y,2*_+2*E+1),y[2*_+2*E+2]+=T*he,M(y,2*_+2*E+2)}for(_=0;_<p;_++)y[_]=y[2*_+1]<<16|y[2*_];for(_=p;_<2*p;_++)y[_]=0;return new o(y,0)};function M(w,p){for(;(w[p]&65535)!=w[p];)w[p+1]+=w[p]>>>16,w[p]&=65535,p++}function F(w,p){this.g=w,this.h=p}function $(w,p){if(R(p))throw Error("division by zero");if(R(w))return new F(m,m);if(P(w))return p=$(S(w),p),new F(S(p.g),S(p.h));if(P(p))return p=$(w,S(p)),new F(S(p.g),p.h);if(30<w.g.length){if(P(w)||P(p))throw Error("slowDivide_ only works with positive integers.");for(var y=v,_=p;0>=_.l(w);)y=D(y),_=D(_);var E=N(y,1),T=N(_,1);for(_=N(_,2),y=N(y,2);!R(_);){var I=T.add(_);0>=I.l(w)&&(E=E.add(y),T=I),_=N(_,1),y=N(y,1)}return p=V(w,E.j(p)),new F(E,p)}for(E=m;0<=w.l(p);){for(y=Math.max(1,Math.floor(w.m()/p.m())),_=Math.ceil(Math.log(y)/Math.LN2),_=48>=_?1:Math.pow(2,_-48),T=h(y),I=T.j(p);P(I)||0<I.l(w);)y-=_,T=h(y),I=T.j(p);R(T)&&(T=v),E=E.add(T),w=V(w,I)}return new F(E,w)}n.A=function(w){return $(this,w).h},n.and=function(w){for(var p=Math.max(this.g.length,w.g.length),y=[],_=0;_<p;_++)y[_]=this.i(_)&w.i(_);return new o(y,this.h&w.h)},n.or=function(w){for(var p=Math.max(this.g.length,w.g.length),y=[],_=0;_<p;_++)y[_]=this.i(_)|w.i(_);return new o(y,this.h|w.h)},n.xor=function(w){for(var p=Math.max(this.g.length,w.g.length),y=[],_=0;_<p;_++)y[_]=this.i(_)^w.i(_);return new o(y,this.h^w.h)};function D(w){for(var p=w.g.length+1,y=[],_=0;_<p;_++)y[_]=w.i(_)<<1|w.i(_-1)>>>31;return new o(y,w.h)}function N(w,p){var y=p>>5;p%=32;for(var _=w.g.length-y,E=[],T=0;T<_;T++)E[T]=0<p?w.i(T+y)>>>p|w.i(T+y+1)<<32-p:w.i(T+y);return new o(E,w.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,jc=jf.Md5=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=h,o.fromString=f,qt=jf.Integer=o}).apply(typeof qf!="undefined"?qf:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var qs=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Ct={};var zc,Lv,tr,Gc,mi,js,Kc,Wc,Hc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,l,d){return a==Array.prototype||a==Object.prototype||(a[l]=d.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof qs=="object"&&qs];for(var l=0;l<a.length;++l){var d=a[l];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function i(a,l){if(l)e:{var d=r;a=a.split(".");for(var g=0;g<a.length-1;g++){var A=a[g];if(!(A in d))break e;d=d[A]}a=a[a.length-1],g=d[a],l=l(g),l!=g&&l!=null&&e(d,a,{configurable:!0,writable:!0,value:l})}}function s(a,l){a instanceof String&&(a+="");var d=0,g=!1,A={next:function(){if(!g&&d<a.length){var k=d++;return{value:l(k,a[k]),done:!1}}return g=!0,{done:!0,value:void 0}}};return A[Symbol.iterator]=function(){return A},A}i("Array.prototype.values",function(a){return a||function(){return s(this,function(l,d){return d})}});var o=o||{},c=this||self;function u(a){var l=typeof a;return l=l!="object"?l:a?Array.isArray(a)?"array":l:"null",l=="array"||l=="object"&&typeof a.length=="number"}function h(a){var l=typeof a;return l=="object"&&a!=null||l=="function"}function f(a,l,d){return a.call.apply(a.bind,arguments)}function m(a,l,d){if(!a)throw Error();if(2<arguments.length){var g=Array.prototype.slice.call(arguments,2);return function(){var A=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(A,g),a.apply(l,A)}}return function(){return a.apply(l,arguments)}}function v(a,l,d){return v=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:m,v.apply(null,arguments)}function b(a,l){var d=Array.prototype.slice.call(arguments,1);return function(){var g=d.slice();return g.push.apply(g,arguments),a.apply(this,g)}}function R(a,l){function d(){}d.prototype=l.prototype,a.aa=l.prototype,a.prototype=new d,a.prototype.constructor=a,a.Qb=function(g,A,k){for(var U=Array(arguments.length-2),oe=2;oe<arguments.length;oe++)U[oe-2]=arguments[oe];return l.prototype[A].apply(g,U)}}function P(a){let l=a.length;if(0<l){let d=Array(l);for(let g=0;g<l;g++)d[g]=a[g];return d}return[]}function S(a,l){for(let d=1;d<arguments.length;d++){let g=arguments[d];if(u(g)){let A=a.length||0,k=g.length||0;a.length=A+k;for(let U=0;U<k;U++)a[A+U]=g[U]}else a.push(g)}}class V{constructor(l,d){this.i=l,this.j=d,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function M(a){return/^[\s\xa0]*$/.test(a)}function F(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function $(a){return $[" "](a),a}$[" "]=function(){};var D=F().indexOf("Gecko")!=-1&&!(F().toLowerCase().indexOf("webkit")!=-1&&F().indexOf("Edge")==-1)&&!(F().indexOf("Trident")!=-1||F().indexOf("MSIE")!=-1)&&F().indexOf("Edge")==-1;function N(a,l,d){for(let g in a)l.call(d,a[g],g,a)}function w(a,l){for(let d in a)l.call(void 0,a[d],d,a)}function p(a){let l={};for(let d in a)l[d]=a[d];return l}let y="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function _(a,l){let d,g;for(let A=1;A<arguments.length;A++){g=arguments[A];for(d in g)a[d]=g[d];for(let k=0;k<y.length;k++)d=y[k],Object.prototype.hasOwnProperty.call(g,d)&&(a[d]=g[d])}}function E(a){var l=1;a=a.split(":");let d=[];for(;0<l&&a.length;)d.push(a.shift()),l--;return a.length&&d.push(a.join(":")),d}function T(a){c.setTimeout(()=>{throw a},0)}function I(){var a=te;let l=null;return a.g&&(l=a.g,a.g=a.g.next,a.g||(a.h=null),l.next=null),l}class he{constructor(){this.h=this.g=null}add(l,d){let g=Se.get();g.set(l,d),this.h?this.h.next=g:this.g=g,this.h=g}}var Se=new V(()=>new Qr,a=>a.reset());class Qr{constructor(){this.next=this.g=this.h=null}set(l,d){this.h=l,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let x,B=!1,te=new he,Ee=()=>{let a=c.Promise.resolve(void 0);x=()=>{a.then(Tt)}};var Tt=()=>{for(var a;a=I();){try{a.h.call(a.g)}catch(d){T(d)}var l=Se;l.j(a),100>l.h&&(l.h++,a.next=l.g,l.g=a)}B=!1};function Ne(){this.s=this.s,this.C=this.C}Ne.prototype.s=!1,Ne.prototype.ma=function(){this.s||(this.s=!0,this.N())},Ne.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Re(a,l){this.type=a,this.g=this.target=l,this.defaultPrevented=!1}Re.prototype.h=function(){this.defaultPrevented=!0};var Ly=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,l=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let d=()=>{};c.addEventListener("test",d,l),c.removeEventListener("test",d,l)}catch{}return a}();function Jr(a,l){if(Re.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var d=this.type=a.type,g=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=l,l=a.relatedTarget){if(D){e:{try{$(l.nodeName);var A=!0;break e}catch{}A=!1}A||(l=null)}}else d=="mouseover"?l=a.fromElement:d=="mouseout"&&(l=a.toElement);this.relatedTarget=l,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:My[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&Jr.aa.h.call(this)}}R(Jr,Re);var My={2:"touch",3:"pen",4:"mouse"};Jr.prototype.h=function(){Jr.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var Yr="closure_listenable_"+(1e6*Math.random()|0),Fy=0;function Uy(a,l,d,g,A){this.listener=a,this.proxy=null,this.src=l,this.type=d,this.capture=!!g,this.ha=A,this.key=++Fy,this.da=this.fa=!1}function gs(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function ys(a){this.src=a,this.g={},this.h=0}ys.prototype.add=function(a,l,d,g,A){var k=a.toString();a=this.g[k],a||(a=this.g[k]=[],this.h++);var U=Ga(a,l,g,A);return-1<U?(l=a[U],d||(l.fa=!1)):(l=new Uy(l,this.src,k,!!g,A),l.fa=d,a.push(l)),l};function za(a,l){var d=l.type;if(d in a.g){var g=a.g[d],A=Array.prototype.indexOf.call(g,l,void 0),k;(k=0<=A)&&Array.prototype.splice.call(g,A,1),k&&(gs(l),a.g[d].length==0&&(delete a.g[d],a.h--))}}function Ga(a,l,d,g){for(var A=0;A<a.length;++A){var k=a[A];if(!k.da&&k.listener==l&&k.capture==!!d&&k.ha==g)return A}return-1}var Ka="closure_lm_"+(1e6*Math.random()|0),Wa={};function td(a,l,d,g,A){if(g&&g.once)return rd(a,l,d,g,A);if(Array.isArray(l)){for(var k=0;k<l.length;k++)td(a,l[k],d,g,A);return null}return d=Ya(d),a&&a[Yr]?a.K(l,d,h(g)?!!g.capture:!!g,A):nd(a,l,d,!1,g,A)}function nd(a,l,d,g,A,k){if(!l)throw Error("Invalid event type");var U=h(A)?!!A.capture:!!A,oe=Qa(a);if(oe||(a[Ka]=oe=new ys(a)),d=oe.add(l,d,g,U,k),d.proxy)return d;if(g=$y(),d.proxy=g,g.src=a,g.listener=d,a.addEventListener)Ly||(A=U),A===void 0&&(A=!1),a.addEventListener(l.toString(),g,A);else if(a.attachEvent)a.attachEvent(sd(l.toString()),g);else if(a.addListener&&a.removeListener)a.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return d}function $y(){function a(d){return l.call(a.src,a.listener,d)}let l=By;return a}function rd(a,l,d,g,A){if(Array.isArray(l)){for(var k=0;k<l.length;k++)rd(a,l[k],d,g,A);return null}return d=Ya(d),a&&a[Yr]?a.L(l,d,h(g)?!!g.capture:!!g,A):nd(a,l,d,!0,g,A)}function id(a,l,d,g,A){if(Array.isArray(l))for(var k=0;k<l.length;k++)id(a,l[k],d,g,A);else g=h(g)?!!g.capture:!!g,d=Ya(d),a&&a[Yr]?(a=a.i,l=String(l).toString(),l in a.g&&(k=a.g[l],d=Ga(k,d,g,A),-1<d&&(gs(k[d]),Array.prototype.splice.call(k,d,1),k.length==0&&(delete a.g[l],a.h--)))):a&&(a=Qa(a))&&(l=a.g[l.toString()],a=-1,l&&(a=Ga(l,d,g,A)),(d=-1<a?l[a]:null)&&Ha(d))}function Ha(a){if(typeof a!="number"&&a&&!a.da){var l=a.src;if(l&&l[Yr])za(l.i,a);else{var d=a.type,g=a.proxy;l.removeEventListener?l.removeEventListener(d,g,a.capture):l.detachEvent?l.detachEvent(sd(d),g):l.addListener&&l.removeListener&&l.removeListener(g),(d=Qa(l))?(za(d,a),d.h==0&&(d.src=null,l[Ka]=null)):gs(a)}}}function sd(a){return a in Wa?Wa[a]:Wa[a]="on"+a}function By(a,l){if(a.da)a=!0;else{l=new Jr(l,this);var d=a.listener,g=a.ha||a.src;a.fa&&Ha(a),a=d.call(g,l)}return a}function Qa(a){return a=a[Ka],a instanceof ys?a:null}var Ja="__closure_events_fn_"+(1e9*Math.random()>>>0);function Ya(a){return typeof a=="function"?a:(a[Ja]||(a[Ja]=function(l){return a.handleEvent(l)}),a[Ja])}function Oe(){Ne.call(this),this.i=new ys(this),this.M=this,this.F=null}R(Oe,Ne),Oe.prototype[Yr]=!0,Oe.prototype.removeEventListener=function(a,l,d,g){id(this,a,l,d,g)};function $e(a,l){var d,g=a.F;if(g)for(d=[];g;g=g.F)d.push(g);if(a=a.M,g=l.type||l,typeof l=="string")l=new Re(l,a);else if(l instanceof Re)l.target=l.target||a;else{var A=l;l=new Re(g,a),_(l,A)}if(A=!0,d)for(var k=d.length-1;0<=k;k--){var U=l.g=d[k];A=_s(U,g,!0,l)&&A}if(U=l.g=a,A=_s(U,g,!0,l)&&A,A=_s(U,g,!1,l)&&A,d)for(k=0;k<d.length;k++)U=l.g=d[k],A=_s(U,g,!1,l)&&A}Oe.prototype.N=function(){if(Oe.aa.N.call(this),this.i){var a=this.i,l;for(l in a.g){for(var d=a.g[l],g=0;g<d.length;g++)gs(d[g]);delete a.g[l],a.h--}}this.F=null},Oe.prototype.K=function(a,l,d,g){return this.i.add(String(a),l,!1,d,g)},Oe.prototype.L=function(a,l,d,g){return this.i.add(String(a),l,!0,d,g)};function _s(a,l,d,g){if(l=a.i.g[String(l)],!l)return!0;l=l.concat();for(var A=!0,k=0;k<l.length;++k){var U=l[k];if(U&&!U.da&&U.capture==d){var oe=U.listener,Ce=U.ha||U.src;U.fa&&za(a.i,U),A=oe.call(Ce,g)!==!1&&A}}return A&&!g.defaultPrevented}function od(a,l,d){if(typeof a=="function")d&&(a=v(a,d));else if(a&&typeof a.handleEvent=="function")a=v(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(a,l||0)}function ad(a){a.g=od(()=>{a.g=null,a.i&&(a.i=!1,ad(a))},a.l);let l=a.h;a.h=null,a.m.apply(null,l)}class qy extends Ne{constructor(l,d){super(),this.m=l,this.l=d,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:ad(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Xr(a){Ne.call(this),this.h=a,this.g={}}R(Xr,Ne);var cd=[];function ud(a){N(a.g,function(l,d){this.g.hasOwnProperty(d)&&Ha(l)},a),a.g={}}Xr.prototype.N=function(){Xr.aa.N.call(this),ud(this)},Xr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Xa=c.JSON.stringify,jy=c.JSON.parse,zy=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function Za(){}Za.prototype.h=null;function ld(a){return a.h||(a.h=a.i())}function hd(){}var Zr={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ec(){Re.call(this,"d")}R(ec,Re);function tc(){Re.call(this,"c")}R(tc,Re);var ln={},dd=null;function vs(){return dd=dd||new Oe}ln.La="serverreachability";function fd(a){Re.call(this,ln.La,a)}R(fd,Re);function ei(a){let l=vs();$e(l,new fd(l))}ln.STAT_EVENT="statevent";function pd(a,l){Re.call(this,ln.STAT_EVENT,a),this.stat=l}R(pd,Re);function Be(a){let l=vs();$e(l,new pd(l,a))}ln.Ma="timingevent";function md(a,l){Re.call(this,ln.Ma,a),this.size=l}R(md,Re);function ti(a,l){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},l)}function ni(){this.g=!0}ni.prototype.xa=function(){this.g=!1};function Gy(a,l,d,g,A,k){a.info(function(){if(a.g)if(k)for(var U="",oe=k.split("&"),Ce=0;Ce<oe.length;Ce++){var re=oe[Ce].split("=");if(1<re.length){var Ve=re[0];re=re[1];var Le=Ve.split("_");U=2<=Le.length&&Le[1]=="type"?U+(Ve+"="+re+"&"):U+(Ve+"=redacted&")}}else U=null;else U=k;return"XMLHTTP REQ ("+g+") [attempt "+A+"]: "+l+`
`+d+`
`+U})}function Ky(a,l,d,g,A,k,U){a.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+A+"]: "+l+`
`+d+`
`+k+" "+U})}function Wn(a,l,d,g){a.info(function(){return"XMLHTTP TEXT ("+l+"): "+Hy(a,d)+(g?" "+g:"")})}function Wy(a,l){a.info(function(){return"TIMEOUT: "+l})}ni.prototype.info=function(){};function Hy(a,l){if(!a.g)return l;if(!l)return null;try{var d=JSON.parse(l);if(d){for(a=0;a<d.length;a++)if(Array.isArray(d[a])){var g=d[a];if(!(2>g.length)){var A=g[1];if(Array.isArray(A)&&!(1>A.length)){var k=A[0];if(k!="noop"&&k!="stop"&&k!="close")for(var U=1;U<A.length;U++)A[U]=""}}}}return Xa(d)}catch{return l}}var ws={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},gd={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},nc;function Is(){}R(Is,Za),Is.prototype.g=function(){return new XMLHttpRequest},Is.prototype.i=function(){return{}},nc=new Is;function Vt(a,l,d,g){this.j=a,this.i=l,this.l=d,this.R=g||1,this.U=new Xr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new yd}function yd(){this.i=null,this.g="",this.h=!1}var _d={},rc={};function ic(a,l,d){a.L=1,a.v=As(At(l)),a.m=d,a.P=!0,vd(a,null)}function vd(a,l){a.F=Date.now(),Es(a),a.A=At(a.v);var d=a.A,g=a.R;Array.isArray(g)||(g=[String(g)]),Nd(d.i,"t",g),a.C=0,d=a.j.J,a.h=new yd,a.g=Yd(a.j,d?l:null,!a.m),0<a.O&&(a.M=new qy(v(a.Y,a,a.g),a.O)),l=a.U,d=a.g,g=a.ca;var A="readystatechange";Array.isArray(A)||(A&&(cd[0]=A.toString()),A=cd);for(var k=0;k<A.length;k++){var U=td(d,A[k],g||l.handleEvent,!1,l.h||l);if(!U)break;l.g[U.key]=U}l=a.H?p(a.H):{},a.m?(a.u||(a.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,l)):(a.u="GET",a.g.ea(a.A,a.u,null,l)),ei(),Gy(a.i,a.u,a.A,a.l,a.R,a.m)}Vt.prototype.ca=function(a){a=a.target;let l=this.M;l&&St(a)==3?l.j():this.Y(a)},Vt.prototype.Y=function(a){try{if(a==this.g)e:{let Le=St(this.g);var l=this.g.Ba();let Jn=this.g.Z();if(!(3>Le)&&(Le!=3||this.g&&(this.h.h||this.g.oa()||$d(this.g)))){this.J||Le!=4||l==7||(l==8||0>=Jn?ei(3):ei(2)),sc(this);var d=this.g.Z();this.X=d;t:if(wd(this)){var g=$d(this.g);a="";var A=g.length,k=St(this.g)==4;if(!this.h.i){if(typeof TextDecoder=="undefined"){hn(this),ri(this);var U="";break t}this.h.i=new c.TextDecoder}for(l=0;l<A;l++)this.h.h=!0,a+=this.h.i.decode(g[l],{stream:!(k&&l==A-1)});g.length=0,this.h.g+=a,this.C=0,U=this.h.g}else U=this.g.oa();if(this.o=d==200,Ky(this.i,this.u,this.A,this.l,this.R,Le,d),this.o){if(this.T&&!this.K){t:{if(this.g){var oe,Ce=this.g;if((oe=Ce.g?Ce.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!M(oe)){var re=oe;break t}}re=null}if(d=re)Wn(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,oc(this,d);else{this.o=!1,this.s=3,Be(12),hn(this),ri(this);break e}}if(this.P){d=!0;let ut;for(;!this.J&&this.C<U.length;)if(ut=Qy(this,U),ut==rc){Le==4&&(this.s=4,Be(14),d=!1),Wn(this.i,this.l,null,"[Incomplete Response]");break}else if(ut==_d){this.s=4,Be(15),Wn(this.i,this.l,U,"[Invalid Chunk]"),d=!1;break}else Wn(this.i,this.l,ut,null),oc(this,ut);if(wd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Le!=4||U.length!=0||this.h.h||(this.s=1,Be(16),d=!1),this.o=this.o&&d,!d)Wn(this.i,this.l,U,"[Invalid Chunked Response]"),hn(this),ri(this);else if(0<U.length&&!this.W){this.W=!0;var Ve=this.j;Ve.g==this&&Ve.ba&&!Ve.M&&(Ve.j.info("Great, no buffering proxy detected. Bytes received: "+U.length),dc(Ve),Ve.M=!0,Be(11))}}else Wn(this.i,this.l,U,null),oc(this,U);Le==4&&hn(this),this.o&&!this.J&&(Le==4?Wd(this.j,this):(this.o=!1,Es(this)))}else d_(this.g),d==400&&0<U.indexOf("Unknown SID")?(this.s=3,Be(12)):(this.s=0,Be(13)),hn(this),ri(this)}}}catch{}finally{}};function wd(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Qy(a,l){var d=a.C,g=l.indexOf(`
`,d);return g==-1?rc:(d=Number(l.substring(d,g)),isNaN(d)?_d:(g+=1,g+d>l.length?rc:(l=l.slice(g,g+d),a.C=g+d,l)))}Vt.prototype.cancel=function(){this.J=!0,hn(this)};function Es(a){a.S=Date.now()+a.I,Id(a,a.I)}function Id(a,l){if(a.B!=null)throw Error("WatchDog timer not null");a.B=ti(v(a.ba,a),l)}function sc(a){a.B&&(c.clearTimeout(a.B),a.B=null)}Vt.prototype.ba=function(){this.B=null;let a=Date.now();0<=a-this.S?(Wy(this.i,this.A),this.L!=2&&(ei(),Be(17)),hn(this),this.s=2,ri(this)):Id(this,this.S-a)};function ri(a){a.j.G==0||a.J||Wd(a.j,a)}function hn(a){sc(a);var l=a.M;l&&typeof l.ma=="function"&&l.ma(),a.M=null,ud(a.U),a.g&&(l=a.g,a.g=null,l.abort(),l.ma())}function oc(a,l){try{var d=a.j;if(d.G!=0&&(d.g==a||ac(d.h,a))){if(!a.K&&ac(d.h,a)&&d.G==3){try{var g=d.Da.g.parse(l)}catch{g=null}if(Array.isArray(g)&&g.length==3){var A=g;if(A[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<a.F)ks(d),Ps(d);else break e;hc(d),Be(18)}}else d.za=A[1],0<d.za-d.T&&37500>A[2]&&d.F&&d.v==0&&!d.C&&(d.C=ti(v(d.Za,d),6e3));if(1>=Td(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else fn(d,11)}else if((a.K||d.g==a)&&ks(d),!M(l))for(A=d.Da.g.parse(l),l=0;l<A.length;l++){let re=A[l];if(d.T=re[0],re=re[1],d.G==2)if(re[0]=="c"){d.K=re[1],d.ia=re[2];let Ve=re[3];Ve!=null&&(d.la=Ve,d.j.info("VER="+d.la));let Le=re[4];Le!=null&&(d.Aa=Le,d.j.info("SVER="+d.Aa));let Jn=re[5];Jn!=null&&typeof Jn=="number"&&0<Jn&&(g=1.5*Jn,d.L=g,d.j.info("backChannelRequestTimeoutMs_="+g)),g=d;let ut=a.g;if(ut){let xs=ut.g?ut.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(xs){var k=g.h;k.g||xs.indexOf("spdy")==-1&&xs.indexOf("quic")==-1&&xs.indexOf("h2")==-1||(k.j=k.l,k.g=new Set,k.h&&(cc(k,k.h),k.h=null))}if(g.D){let fc=ut.g?ut.g.getResponseHeader("X-HTTP-Session-Id"):null;fc&&(g.ya=fc,ue(g.I,g.D,fc))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-a.F,d.j.info("Handshake RTT: "+d.R+"ms")),g=d;var U=a;if(g.qa=Jd(g,g.J?g.ia:null,g.W),U.K){Ad(g.h,U);var oe=U,Ce=g.L;Ce&&(oe.I=Ce),oe.B&&(sc(oe),Es(oe)),g.g=U}else Gd(g);0<d.i.length&&Cs(d)}else re[0]!="stop"&&re[0]!="close"||fn(d,7);else d.G==3&&(re[0]=="stop"||re[0]=="close"?re[0]=="stop"?fn(d,7):lc(d):re[0]!="noop"&&d.l&&d.l.ta(re),d.v=0)}}ei(4)}catch{}}var Jy=class{constructor(a,l){this.g=a,this.map=l}};function Ed(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function bd(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Td(a){return a.h?1:a.g?a.g.size:0}function ac(a,l){return a.h?a.h==l:a.g?a.g.has(l):!1}function cc(a,l){a.g?a.g.add(l):a.h=l}function Ad(a,l){a.h&&a.h==l?a.h=null:a.g&&a.g.has(l)&&a.g.delete(l)}Ed.prototype.cancel=function(){if(this.i=Sd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function Sd(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let l=a.i;for(let d of a.g.values())l=l.concat(d.D);return l}return P(a.i)}function Yy(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map!="undefined"&&a instanceof Map||typeof Set!="undefined"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var l=[],d=a.length,g=0;g<d;g++)l.push(a[g]);return l}l=[],d=0;for(g in a)l[d++]=a[g];return l}function Xy(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map!="undefined"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set!="undefined"&&a instanceof Set)){if(u(a)||typeof a=="string"){var l=[];a=a.length;for(var d=0;d<a;d++)l.push(d);return l}l=[],d=0;for(let g in a)l[d++]=g;return l}}}function Rd(a,l){if(a.forEach&&typeof a.forEach=="function")a.forEach(l,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,l,void 0);else for(var d=Xy(a),g=Yy(a),A=g.length,k=0;k<A;k++)l.call(void 0,g[k],d&&d[k],a)}var Pd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Zy(a,l){if(a){a=a.split("&");for(var d=0;d<a.length;d++){var g=a[d].indexOf("="),A=null;if(0<=g){var k=a[d].substring(0,g);A=a[d].substring(g+1)}else k=a[d];l(k,A?decodeURIComponent(A.replace(/\+/g," ")):"")}}}function dn(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof dn){this.h=a.h,bs(this,a.j),this.o=a.o,this.g=a.g,Ts(this,a.s),this.l=a.l;var l=a.i,d=new oi;d.i=l.i,l.g&&(d.g=new Map(l.g),d.h=l.h),Cd(this,d),this.m=a.m}else a&&(l=String(a).match(Pd))?(this.h=!1,bs(this,l[1]||"",!0),this.o=ii(l[2]||""),this.g=ii(l[3]||"",!0),Ts(this,l[4]),this.l=ii(l[5]||"",!0),Cd(this,l[6]||"",!0),this.m=ii(l[7]||"")):(this.h=!1,this.i=new oi(null,this.h))}dn.prototype.toString=function(){var a=[],l=this.j;l&&a.push(si(l,kd,!0),":");var d=this.g;return(d||l=="file")&&(a.push("//"),(l=this.o)&&a.push(si(l,kd,!0),"@"),a.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&a.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&a.push("/"),a.push(si(d,d.charAt(0)=="/"?n_:t_,!0))),(d=this.i.toString())&&a.push("?",d),(d=this.m)&&a.push("#",si(d,i_)),a.join("")};function At(a){return new dn(a)}function bs(a,l,d){a.j=d?ii(l,!0):l,a.j&&(a.j=a.j.replace(/:$/,""))}function Ts(a,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);a.s=l}else a.s=null}function Cd(a,l,d){l instanceof oi?(a.i=l,s_(a.i,a.h)):(d||(l=si(l,r_)),a.i=new oi(l,a.h))}function ue(a,l,d){a.i.set(l,d)}function As(a){return ue(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function ii(a,l){return a?l?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function si(a,l,d){return typeof a=="string"?(a=encodeURI(a).replace(l,e_),d&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function e_(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var kd=/[#\/\?@]/g,t_=/[#\?:]/g,n_=/[#\?]/g,r_=/[#\?@]/g,i_=/#/g;function oi(a,l){this.h=this.g=null,this.i=a||null,this.j=!!l}function Lt(a){a.g||(a.g=new Map,a.h=0,a.i&&Zy(a.i,function(l,d){a.add(decodeURIComponent(l.replace(/\+/g," ")),d)}))}n=oi.prototype,n.add=function(a,l){Lt(this),this.i=null,a=Hn(this,a);var d=this.g.get(a);return d||this.g.set(a,d=[]),d.push(l),this.h+=1,this};function Dd(a,l){Lt(a),l=Hn(a,l),a.g.has(l)&&(a.i=null,a.h-=a.g.get(l).length,a.g.delete(l))}function xd(a,l){return Lt(a),l=Hn(a,l),a.g.has(l)}n.forEach=function(a,l){Lt(this),this.g.forEach(function(d,g){d.forEach(function(A){a.call(l,A,g,this)},this)},this)},n.na=function(){Lt(this);let a=Array.from(this.g.values()),l=Array.from(this.g.keys()),d=[];for(let g=0;g<l.length;g++){let A=a[g];for(let k=0;k<A.length;k++)d.push(l[g])}return d},n.V=function(a){Lt(this);let l=[];if(typeof a=="string")xd(this,a)&&(l=l.concat(this.g.get(Hn(this,a))));else{a=Array.from(this.g.values());for(let d=0;d<a.length;d++)l=l.concat(a[d])}return l},n.set=function(a,l){return Lt(this),this.i=null,a=Hn(this,a),xd(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[l]),this.h+=1,this},n.get=function(a,l){return a?(a=this.V(a),0<a.length?String(a[0]):l):l};function Nd(a,l,d){Dd(a,l),0<d.length&&(a.i=null,a.g.set(Hn(a,l),P(d)),a.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],l=Array.from(this.g.keys());for(var d=0;d<l.length;d++){var g=l[d];let k=encodeURIComponent(String(g)),U=this.V(g);for(g=0;g<U.length;g++){var A=k;U[g]!==""&&(A+="="+encodeURIComponent(String(U[g]))),a.push(A)}}return this.i=a.join("&")};function Hn(a,l){return l=String(l),a.j&&(l=l.toLowerCase()),l}function s_(a,l){l&&!a.j&&(Lt(a),a.i=null,a.g.forEach(function(d,g){var A=g.toLowerCase();g!=A&&(Dd(this,g),Nd(this,A,d))},a)),a.j=l}function o_(a,l){let d=new ni;if(c.Image){let g=new Image;g.onload=b(Mt,d,"TestLoadImage: loaded",!0,l,g),g.onerror=b(Mt,d,"TestLoadImage: error",!1,l,g),g.onabort=b(Mt,d,"TestLoadImage: abort",!1,l,g),g.ontimeout=b(Mt,d,"TestLoadImage: timeout",!1,l,g),c.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=a}else l(!1)}function a_(a,l){let d=new ni,g=new AbortController,A=setTimeout(()=>{g.abort(),Mt(d,"TestPingServer: timeout",!1,l)},1e4);fetch(a,{signal:g.signal}).then(k=>{clearTimeout(A),k.ok?Mt(d,"TestPingServer: ok",!0,l):Mt(d,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(A),Mt(d,"TestPingServer: error",!1,l)})}function Mt(a,l,d,g,A){try{A&&(A.onload=null,A.onerror=null,A.onabort=null,A.ontimeout=null),g(d)}catch{}}function c_(){this.g=new zy}function u_(a,l,d){let g=d||"";try{Rd(a,function(A,k){let U=A;h(A)&&(U=Xa(A)),l.push(g+k+"="+encodeURIComponent(U))})}catch(A){throw l.push(g+"type="+encodeURIComponent("_badmap")),A}}function ai(a){this.l=a.Ub||null,this.j=a.eb||!1}R(ai,Za),ai.prototype.g=function(){return new Ss(this.l,this.j)},ai.prototype.i=function(a){return function(){return a}}({});function Ss(a,l){Oe.call(this),this.D=a,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}R(Ss,Oe),n=Ss.prototype,n.open=function(a,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=l,this.readyState=1,ui(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(l.body=a),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,ci(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,ui(this)),this.g&&(this.readyState=3,ui(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream!="undefined"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Od(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function Od(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var l=a.value?a.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!a.done}))&&(this.response=this.responseText+=l)}a.done?ci(this):ui(this),this.readyState==3&&Od(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,ci(this))},n.Qa=function(a){this.g&&(this.response=a,ci(this))},n.ga=function(){this.g&&ci(this)};function ci(a){a.readyState=4,a.l=null,a.j=null,a.v=null,ui(a)}n.setRequestHeader=function(a,l){this.u.append(a,l)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],l=this.h.entries();for(var d=l.next();!d.done;)d=d.value,a.push(d[0]+": "+d[1]),d=l.next();return a.join(`\r
`)};function ui(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Ss.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Vd(a){let l="";return N(a,function(d,g){l+=g,l+=":",l+=d,l+=`\r
`}),l}function uc(a,l,d){e:{for(g in d){var g=!1;break e}g=!0}g||(d=Vd(d),typeof a=="string"?d!=null&&encodeURIComponent(String(d)):ue(a,l,d))}function pe(a){Oe.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}R(pe,Oe);var l_=/^https?$/i,h_=["POST","PUT"];n=pe.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,l,d,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);l=l?l.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():nc.g(),this.v=this.o?ld(this.o):ld(nc),this.g.onreadystatechange=v(this.Ea,this);try{this.B=!0,this.g.open(l,String(a),!0),this.B=!1}catch(k){Ld(this,k);return}if(a=d||"",d=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var A in g)d.set(A,g[A]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(let k of g.keys())d.set(k,g.get(k));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(d.keys()).find(k=>k.toLowerCase()=="content-type"),A=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(h_,l,void 0))||g||A||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[k,U]of d)this.g.setRequestHeader(k,U);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Ud(this),this.u=!0,this.g.send(a),this.u=!1}catch(k){Ld(this,k)}};function Ld(a,l){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=l,a.m=5,Md(a),Rs(a)}function Md(a){a.A||(a.A=!0,$e(a,"complete"),$e(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,$e(this,"complete"),$e(this,"abort"),Rs(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Rs(this,!0)),pe.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Fd(this):this.bb())},n.bb=function(){Fd(this)};function Fd(a){if(a.h&&typeof o!="undefined"&&(!a.v[1]||St(a)!=4||a.Z()!=2)){if(a.u&&St(a)==4)od(a.Ea,0,a);else if($e(a,"readystatechange"),St(a)==4){a.h=!1;try{let U=a.Z();e:switch(U){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var d;if(!(d=l)){var g;if(g=U===0){var A=String(a.D).match(Pd)[1]||null;!A&&c.self&&c.self.location&&(A=c.self.location.protocol.slice(0,-1)),g=!l_.test(A?A.toLowerCase():"")}d=g}if(d)$e(a,"complete"),$e(a,"success");else{a.m=6;try{var k=2<St(a)?a.g.statusText:""}catch{k=""}a.l=k+" ["+a.Z()+"]",Md(a)}}finally{Rs(a)}}}}function Rs(a,l){if(a.g){Ud(a);let d=a.g,g=a.v[0]?()=>{}:null;a.g=null,a.v=null,l||$e(a,"ready");try{d.onreadystatechange=g}catch{}}}function Ud(a){a.I&&(c.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function St(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<St(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var l=this.g.responseText;return a&&l.indexOf(a)==0&&(l=l.substring(a.length)),jy(l)}};function $d(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function d_(a){let l={};a=(a.g&&2<=St(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<a.length;g++){if(M(a[g]))continue;var d=E(a[g]);let A=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let k=l[A]||[];l[A]=k,k.push(d)}w(l,function(g){return g.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function li(a,l,d){return d&&d.internalChannelParams&&d.internalChannelParams[a]||l}function Bd(a){this.Aa=0,this.i=[],this.j=new ni,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=li("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=li("baseRetryDelayMs",5e3,a),this.cb=li("retryDelaySeedMs",1e4,a),this.Wa=li("forwardChannelMaxRetries",2,a),this.wa=li("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Ed(a&&a.concurrentRequestLimit),this.Da=new c_,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Bd.prototype,n.la=8,n.G=1,n.connect=function(a,l,d,g){Be(0),this.W=a,this.H=l||{},d&&g!==void 0&&(this.H.OSID=d,this.H.OAID=g),this.F=this.X,this.I=Jd(this,null,this.W),Cs(this)};function lc(a){if(qd(a),a.G==3){var l=a.U++,d=At(a.I);if(ue(d,"SID",a.K),ue(d,"RID",l),ue(d,"TYPE","terminate"),hi(a,d),l=new Vt(a,a.j,l),l.L=2,l.v=As(At(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=l.v,d=!0),d||(l.g=Yd(l.j,null),l.g.ea(l.v)),l.F=Date.now(),Es(l)}Qd(a)}function Ps(a){a.g&&(dc(a),a.g.cancel(),a.g=null)}function qd(a){Ps(a),a.u&&(c.clearTimeout(a.u),a.u=null),ks(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function Cs(a){if(!bd(a.h)&&!a.s){a.s=!0;var l=a.Ga;x||Ee(),B||(x(),B=!0),te.add(l,a),a.B=0}}function f_(a,l){return Td(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=l.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=ti(v(a.Ga,a,l),Hd(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;let A=new Vt(this,this.j,a),k=this.o;if(this.S&&(k?(k=p(k),_(k,this.S)):k=this.S),this.m!==null||this.O||(A.H=k,k=null),this.P)e:{for(var l=0,d=0;d<this.i.length;d++){t:{var g=this.i[d];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(l+=g,4096<l){l=d;break e}if(l===4096||d===this.i.length-1){l=d+1;break e}}l=1e3}else l=1e3;l=zd(this,A,l),d=At(this.I),ue(d,"RID",a),ue(d,"CVER",22),this.D&&ue(d,"X-HTTP-Session-Id",this.D),hi(this,d),k&&(this.O?l="headers="+encodeURIComponent(String(Vd(k)))+"&"+l:this.m&&uc(d,this.m,k)),cc(this.h,A),this.Ua&&ue(d,"TYPE","init"),this.P?(ue(d,"$req",l),ue(d,"SID","null"),A.T=!0,ic(A,d,null)):ic(A,d,l),this.G=2}}else this.G==3&&(a?jd(this,a):this.i.length==0||bd(this.h)||jd(this))};function jd(a,l){var d;l?d=l.l:d=a.U++;let g=At(a.I);ue(g,"SID",a.K),ue(g,"RID",d),ue(g,"AID",a.T),hi(a,g),a.m&&a.o&&uc(g,a.m,a.o),d=new Vt(a,a.j,d,a.B+1),a.m===null&&(d.H=a.o),l&&(a.i=l.D.concat(a.i)),l=zd(a,d,1e3),d.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),cc(a.h,d),ic(d,g,l)}function hi(a,l){a.H&&N(a.H,function(d,g){ue(l,g,d)}),a.l&&Rd({},function(d,g){ue(l,g,d)})}function zd(a,l,d){d=Math.min(a.i.length,d);var g=a.l?v(a.l.Na,a.l,a):null;e:{var A=a.i;let k=-1;for(;;){let U=["count="+d];k==-1?0<d?(k=A[0].g,U.push("ofs="+k)):k=0:U.push("ofs="+k);let oe=!0;for(let Ce=0;Ce<d;Ce++){let re=A[Ce].g,Ve=A[Ce].map;if(re-=k,0>re)k=Math.max(0,A[Ce].g-100),oe=!1;else try{u_(Ve,U,"req"+re+"_")}catch{g&&g(Ve)}}if(oe){g=U.join("&");break e}}}return a=a.i.splice(0,d),l.D=a,g}function Gd(a){if(!a.g&&!a.u){a.Y=1;var l=a.Fa;x||Ee(),B||(x(),B=!0),te.add(l,a),a.v=0}}function hc(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=ti(v(a.Fa,a),Hd(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,Kd(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=ti(v(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Be(10),Ps(this),Kd(this))};function dc(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function Kd(a){a.g=new Vt(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var l=At(a.qa);ue(l,"RID","rpc"),ue(l,"SID",a.K),ue(l,"AID",a.T),ue(l,"CI",a.F?"0":"1"),!a.F&&a.ja&&ue(l,"TO",a.ja),ue(l,"TYPE","xmlhttp"),hi(a,l),a.m&&a.o&&uc(l,a.m,a.o),a.L&&(a.g.I=a.L);var d=a.g;a=a.ia,d.L=1,d.v=As(At(l)),d.m=null,d.P=!0,vd(d,a)}n.Za=function(){this.C!=null&&(this.C=null,Ps(this),hc(this),Be(19))};function ks(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Wd(a,l){var d=null;if(a.g==l){ks(a),dc(a),a.g=null;var g=2}else if(ac(a.h,l))d=l.D,Ad(a.h,l),g=1;else return;if(a.G!=0){if(l.o)if(g==1){d=l.m?l.m.length:0,l=Date.now()-l.F;var A=a.B;g=vs(),$e(g,new md(g,d)),Cs(a)}else Gd(a);else if(A=l.s,A==3||A==0&&0<l.X||!(g==1&&f_(a,l)||g==2&&hc(a)))switch(d&&0<d.length&&(l=a.h,l.i=l.i.concat(d)),A){case 1:fn(a,5);break;case 4:fn(a,10);break;case 3:fn(a,6);break;default:fn(a,2)}}}function Hd(a,l){let d=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(d*=2),d*l}function fn(a,l){if(a.j.info("Error code "+l),l==2){var d=v(a.fb,a),g=a.Xa;let A=!g;g=new dn(g||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||bs(g,"https"),As(g),A?o_(g.toString(),d):a_(g.toString(),d)}else Be(2);a.G=0,a.l&&a.l.sa(l),Qd(a),qd(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),Be(2)):(this.j.info("Failed to ping google.com"),Be(1))};function Qd(a){if(a.G=0,a.ka=[],a.l){let l=Sd(a.h);(l.length!=0||a.i.length!=0)&&(S(a.ka,l),S(a.ka,a.i),a.h.i.length=0,P(a.i),a.i.length=0),a.l.ra()}}function Jd(a,l,d){var g=d instanceof dn?At(d):new dn(d);if(g.g!="")l&&(g.g=l+"."+g.g),Ts(g,g.s);else{var A=c.location;g=A.protocol,l=l?l+"."+A.hostname:A.hostname,A=+A.port;var k=new dn(null);g&&bs(k,g),l&&(k.g=l),A&&Ts(k,A),d&&(k.l=d),g=k}return d=a.D,l=a.ya,d&&l&&ue(g,d,l),ue(g,"VER",a.la),hi(a,g),g}function Yd(a,l,d){if(l&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=a.Ca&&!a.pa?new pe(new ai({eb:d})):new pe(a.pa),l.Ha(a.J),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Xd(){}n=Xd.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Ds(){}Ds.prototype.g=function(a,l){return new Qe(a,l)};function Qe(a,l){Oe.call(this),this.g=new Bd(l),this.l=a,this.h=l&&l.messageUrlParams||null,a=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(a?a["X-WebChannel-Content-Type"]=l.messageContentType:a={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(a?a["X-WebChannel-Client-Profile"]=l.va:a={"X-WebChannel-Client-Profile":l.va}),this.g.S=a,(a=l&&l.Sb)&&!M(a)&&(this.g.m=a),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!M(l)&&(this.g.D=l,a=this.h,a!==null&&l in a&&(a=this.h,l in a&&delete a[l])),this.j=new Qn(this)}R(Qe,Oe),Qe.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Qe.prototype.close=function(){lc(this.g)},Qe.prototype.o=function(a){var l=this.g;if(typeof a=="string"){var d={};d.__data__=a,a=d}else this.u&&(d={},d.__data__=Xa(a),a=d);l.i.push(new Jy(l.Ya++,a)),l.G==3&&Cs(l)},Qe.prototype.N=function(){this.g.l=null,delete this.j,lc(this.g),delete this.g,Qe.aa.N.call(this)};function Zd(a){ec.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var l=a.__sm__;if(l){e:{for(let d in l){a=d;break e}a=void 0}(this.i=a)&&(a=this.i,l=l!==null&&a in l?l[a]:void 0),this.data=l}else this.data=a}R(Zd,ec);function ef(){tc.call(this),this.status=1}R(ef,tc);function Qn(a){this.g=a}R(Qn,Xd),Qn.prototype.ua=function(){$e(this.g,"a")},Qn.prototype.ta=function(a){$e(this.g,new Zd(a))},Qn.prototype.sa=function(a){$e(this.g,new ef)},Qn.prototype.ra=function(){$e(this.g,"b")},Ds.prototype.createWebChannel=Ds.prototype.g,Qe.prototype.send=Qe.prototype.o,Qe.prototype.open=Qe.prototype.m,Qe.prototype.close=Qe.prototype.close,Hc=Ct.createWebChannelTransport=function(){return new Ds},Wc=Ct.getStatEventTarget=function(){return vs()},Kc=Ct.Event=ln,js=Ct.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ws.NO_ERROR=0,ws.TIMEOUT=8,ws.HTTP_ERROR=6,mi=Ct.ErrorCode=ws,gd.COMPLETE="complete",Gc=Ct.EventType=gd,hd.EventType=Zr,Zr.OPEN="a",Zr.CLOSE="b",Zr.ERROR="c",Zr.MESSAGE="d",Oe.prototype.listen=Oe.prototype.K,tr=Ct.WebChannel=hd,Lv=Ct.FetchXmlHttpFactory=ai,pe.prototype.listenOnce=pe.prototype.L,pe.prototype.getLastError=pe.prototype.Ka,pe.prototype.getLastErrorCode=pe.prototype.Ba,pe.prototype.getStatus=pe.prototype.Z,pe.prototype.getResponseJson=pe.prototype.Oa,pe.prototype.getResponseText=pe.prototype.oa,pe.prototype.send=pe.prototype.ea,pe.prototype.setWithCredentials=pe.prototype.Ha,zc=Ct.XhrIo=pe}).apply(typeof qs!="undefined"?qs:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var zf="@firebase/firestore";var we=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};we.UNAUTHENTICATED=new we(null),we.GOOGLE_CREDENTIALS=new we("google-credentials-uid"),we.FIRST_PARTY=new we("first-party-uid"),we.MOCK_USER=new we("mock-user");var Vr="10.14.0";var Pn=new Ut("@firebase/firestore");function or(){return Pn.logLevel}function L(n,...e){if(Pn.logLevel<=X.DEBUG){let t=e.map(zl);Pn.debug(`Firestore (${Vr}): ${n}`,...t)}}function ge(n,...e){if(Pn.logLevel<=X.ERROR){let t=e.map(zl);Pn.error(`Firestore (${Vr}): ${n}`,...t)}}function mr(n,...e){if(Pn.logLevel<=X.WARN){let t=e.map(zl);Pn.warn(`Firestore (${Vr}): ${n}`,...t)}}function zl(n){if(typeof n=="string")return n;try{return function(t){return JSON.stringify(t)}(n)}catch{return n}}function G(n="Unexpected state"){let e=`FIRESTORE (${Vr}) INTERNAL ASSERTION FAILED: `+n;throw ge(e),new Error(e)}function K(n,e){n||G()}function z(n,e){return n}var O={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},q=class extends Ye{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var tt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var Zs=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},eu=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(we.UNAUTHENTICATED))}shutdown(){}},tu=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},nu=class{constructor(e){this.t=e,this.currentUser=we.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){K(this.o===void 0);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new tt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new tt,e.enqueueRetryable(()=>i(this.currentUser))};let o=()=>{let u=s;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},c=u=>{L("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(L("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new tt)}},0),o()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(L("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(K(typeof r.accessToken=="string"),new Zs(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return K(e===null||typeof e=="string"),new we(e)}},ru=class{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=we.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);let e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}},iu=class{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new ru(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable(()=>t(we.FIRST_PARTY))}shutdown(){}invalidateToken(){}},su=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},ou=class{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){K(this.o===void 0);let r=s=>{s.error!=null&&L("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let o=s.token!==this.R;return this.R=s.token,L("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>r(s))};let i=s=>{L("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){let s=this.A.getImmediate({optional:!0});s?i(s):L("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(K(typeof t.token=="string"),this.R=t.token,new su(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function Fv(n){let e=typeof self!="undefined"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}var eo=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length,r="";for(;r.length<20;){let i=Fv(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%e.length))}return r}};function J(n,e){return n<e?-1:n>e?1:0}function gr(n,e,t){return n.length===e.length&&n.every((r,i)=>t(r,e[i]))}function Gp(n){return n+"\0"}var ye=class n{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new q(O.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new q(O.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new q(O.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new q(O.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new n(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?J(this.nanoseconds,e.nanoseconds):J(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){let e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};var H=class n{constructor(e){this.timestamp=e}static fromTimestamp(e){return new n(e)}static min(){return new n(new ye(0,0))}static max(){return new n(new ye(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var to=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&G(),r===void 0?r=e.length-t:r>e.length-t&&G(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=e.get(i),o=t.get(i);if(s<o)return-1;if(s>o)return 1}return e.length<t.length?-1:e.length>t.length?1:0}},ae=class n extends to{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new q(O.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(i=>i.length>0))}return new n(t)}static emptyPath(){return new n([])}},Uv=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Te=class n extends to{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return Uv.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new n(["__name__"])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new q(O.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},o=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new q(O.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new q(O.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(o=!o,i++):c!=="."||o?(r+=c,i++):(s(),i++)}if(s(),o)throw new q(O.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var j=class n{constructor(e){this.path=e}static fromPath(e){return new n(ae.fromString(e))}static fromName(e){return new n(ae.fromString(e).popFirst(5))}static empty(){return new n(ae.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ae.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ae.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ae(e.slice()))}};var yr=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};function au(n){return n.fields.find(e=>e.kind===2)}function vn(n){return n.fields.filter(e=>e.kind!==2)}yr.UNKNOWN_ID=-1;var dr=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var Pi=class n{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new n(0,ot.min())}};function Kp(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=H.fromTimestamp(r===1e9?new ye(t+1,0):new ye(t,r));return new ot(i,j.empty(),e)}function Wp(n){return new ot(n.readTime,n.key,-1)}var ot=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(H.min(),j.empty(),-1)}static max(){return new n(H.max(),j.empty(),-1)}};function Gl(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=j.comparator(n.documentKey,e.documentKey),t!==0?t:J(n.largestBatchId,e.largestBatchId))}var Hp="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",no=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function tn(n){if(n.code!==O.FAILED_PRECONDITION||n.message!==Hp)throw n;L("LocalStore","Unexpectedly lost primary lease")}var C=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&G(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,r)=>{t(e)})}static reject(e){return new n((t,r)=>{r(e)})}static waitFor(e){return new n((t,r)=>{let i=0,s=0,o=!1;e.forEach(c=>{++i,c.next(()=>{++s,o&&s===i&&t()},u=>r(u))}),o=!0,s===i&&t()})}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next(i=>i?n.resolve(i):r());return t}static forEach(e,t){let r=[];return e.forEach((i,s)=>{r.push(t.call(this,i,s))}),this.waitFor(r)}static mapArray(e,t){return new n((r,i)=>{let s=e.length,o=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next(f=>{o[h]=f,++c,c===s&&r(o)},f=>i(f))}})}static doWhile(e,t){return new n((r,i)=>{let s=()=>{e()===!0?t().next(()=>{s()},i):r()};s()})}};var ro=class n{constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.V=new tt,this.transaction.oncomplete=()=>{this.V.resolve()},this.transaction.onabort=()=>{t.error?this.V.reject(new Sn(e,t.error)):this.V.resolve()},this.transaction.onerror=r=>{let i=Kl(r.target.error);this.V.reject(new Sn(e,i))}}static open(e,t,r,i){try{return new n(t,e.transaction(i,r))}catch(s){throw new Sn(t,s)}}get m(){return this.V.promise}abort(e){e&&this.V.reject(e),this.aborted||(L("SimpleDb","Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}g(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new uu(t)}},_r=class n{constructor(e,t,r){this.name=e,this.version=t,this.p=r,n.S(be())===12.2&&ge("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}static delete(e){return L("SimpleDb","Removing database:",e),wn(window.indexedDB.deleteDatabase(e)).toPromise()}static D(){if(!Ms())return!1;if(n.v())return!0;let e=be(),t=n.S(e),r=0<t&&t<10,i=Qp(e),s=0<i&&i<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||s)}static v(){var e;return typeof process!="undefined"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.C)==="YES"}static F(e,t){return e.store(t)}static S(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(r)}async M(e){return this.db||(L("SimpleDb","Opening database:",this.name),this.db=await new Promise((t,r)=>{let i=indexedDB.open(this.name,this.version);i.onsuccess=s=>{let o=s.target.result;t(o)},i.onblocked=()=>{r(new Sn(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},i.onerror=s=>{let o=s.target.error;o.name==="VersionError"?r(new q(O.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new q(O.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new Sn(e,o))},i.onupgradeneeded=s=>{L("SimpleDb",'Database "'+this.name+'" requires upgrade from version:',s.oldVersion);let o=s.target.result;this.p.O(o,i.transaction,s.oldVersion,this.version).next(()=>{L("SimpleDb","Database upgrade to version "+this.version+" complete")})}})),this.N&&(this.db.onversionchange=t=>this.N(t)),this.db}L(e){this.N=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,r,i){let s=t==="readonly",o=0;for(;;){++o;try{this.db=await this.M(e);let c=ro.open(this.db,e,s?"readonly":"readwrite",r),u=i(c).next(h=>(c.g(),h)).catch(h=>(c.abort(h),C.reject(h))).toPromise();return u.catch(()=>{}),await c.m,u}catch(c){let u=c,h=u.name!=="FirebaseError"&&o<3;if(L("SimpleDb","Transaction failed with error:",u.message,"Retrying:",h),this.close(),!h)return Promise.reject(u)}}}close(){this.db&&this.db.close(),this.db=void 0}};function Qp(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var cu=class{constructor(e){this.B=e,this.k=!1,this.q=null}get isDone(){return this.k}get K(){return this.q}set cursor(e){this.B=e}done(){this.k=!0}$(e){this.q=e}delete(){return wn(this.B.delete())}},Sn=class extends q{constructor(e,t){super(O.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function nn(n){return n.name==="IndexedDbTransactionError"}var uu=class{constructor(e){this.store=e}put(e,t){let r;return t!==void 0?(L("SimpleDb","PUT",this.store.name,e,t),r=this.store.put(t,e)):(L("SimpleDb","PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),wn(r)}add(e){return L("SimpleDb","ADD",this.store.name,e,e),wn(this.store.add(e))}get(e){return wn(this.store.get(e)).next(t=>(t===void 0&&(t=null),L("SimpleDb","GET",this.store.name,e,t),t))}delete(e){return L("SimpleDb","DELETE",this.store.name,e),wn(this.store.delete(e))}count(){return L("SimpleDb","COUNT",this.store.name),wn(this.store.count())}U(e,t){let r=this.options(e,t),i=r.index?this.store.index(r.index):this.store;if(typeof i.getAll=="function"){let s=i.getAll(r.range);return new C((o,c)=>{s.onerror=u=>{c(u.target.error)},s.onsuccess=u=>{o(u.target.result)}})}{let s=this.cursor(r),o=[];return this.W(s,(c,u)=>{o.push(u)}).next(()=>o)}}G(e,t){let r=this.store.getAll(e,t===null?void 0:t);return new C((i,s)=>{r.onerror=o=>{s(o.target.error)},r.onsuccess=o=>{i(o.target.result)}})}j(e,t){L("SimpleDb","DELETE ALL",this.store.name);let r=this.options(e,t);r.H=!1;let i=this.cursor(r);return this.W(i,(s,o,c)=>c.delete())}J(e,t){let r;t?r=e:(r={},t=e);let i=this.cursor(r);return this.W(i,t)}Y(e){let t=this.cursor({});return new C((r,i)=>{t.onerror=s=>{let o=Kl(s.target.error);i(o)},t.onsuccess=s=>{let o=s.target.result;o?e(o.primaryKey,o.value).next(c=>{c?o.continue():r()}):r()}})}W(e,t){let r=[];return new C((i,s)=>{e.onerror=o=>{s(o.target.error)},e.onsuccess=o=>{let c=o.target.result;if(!c)return void i();let u=new cu(c),h=t(c.primaryKey,c.value,u);if(h instanceof C){let f=h.catch(m=>(u.done(),C.reject(m)));r.push(f)}u.isDone?i():u.K===null?c.continue():c.continue(u.K)}}).next(()=>C.waitFor(r))}options(e,t){let r;return e!==void 0&&(typeof e=="string"?r=e:t=e),{index:r,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let r=this.store.index(e.index);return e.H?r.openKeyCursor(e.range,t):r.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function wn(n){return new C((e,t)=>{n.onsuccess=r=>{let i=r.target.result;e(i)},n.onerror=r=>{let i=Kl(r.target.error);t(i)}})}var Gf=!1;function Kl(n){let e=_r.S(be());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(n.message.indexOf(t)>=0){let r=new q("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Gf||(Gf=!0,setTimeout(()=>{throw r},0)),r}}return n}var lu=class{constructor(e,t){this.asyncQueue=e,this.Z=t,this.task=null}start(){this.X(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}X(e){L("IndexBackfiller",`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{L("IndexBackfiller",`Documents written: ${await this.Z.ee()}`)}catch(t){nn(t)?L("IndexBackfiller","Ignoring IndexedDB error during index backfill: ",t):await tn(t)}await this.X(6e4)})}},hu=class{constructor(e,t){this.localStore=e,this.persistence=t}async ee(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.te(t,e))}te(e,t){let r=new Set,i=t,s=!0;return C.doWhile(()=>s===!0&&i>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return L("IndexBackfiller",`Processing collection: ${o}`),this.ne(e,o,i).next(c=>{i-=c,r.add(o)});s=!1})).next(()=>t-i)}ne(e,t,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(i=>this.localStore.localDocuments.getNextDocuments(e,t,i,r).next(s=>{let o=s.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this.re(i,s)).next(c=>(L("IndexBackfiller",`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c))).next(()=>o.size)}))}re(e,t){let r=e;return t.changes.forEach((i,s)=>{let o=Wp(s);Gl(o,r)>0&&(r=o)}),new ot(r.readTime,r.documentKey,Math.max(t.batchId,e.largestBatchId))}};var Fe=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.se&&this.se(e),e}};Fe.oe=-1;function Jo(n){return n==null}function Ci(n){return n===0&&1/n==-1/0}function Jp(n){return typeof n=="number"&&Number.isInteger(n)&&!Ci(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}function qe(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Kf(e)),e=$v(n.get(t),e);return Kf(e)}function $v(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case"":t+="";break;default:t+=s}}return t}function Kf(n){return n+""}function yt(n){let e=n.length;if(K(e>=2),e===2)return K(n.charAt(0)===""&&n.charAt(1)===""),ae.emptyPath();let t=e-2,r=[],i="";for(let s=0;s<e;){let o=n.indexOf("",s);switch((o<0||o>t)&&G(),n.charAt(o+1)){case"":let c=n.substring(s,o),u;i.length===0?u=c:(i+=c,u=i,i=""),r.push(u);break;case"":i+=n.substring(s,o),i+="\0";break;case"":i+=n.substring(s,o+1);break;default:G()}s=o+2}return new ae(r)}var Wf=["userId","batchId"];function Hs(n,e){return[n,qe(e)]}function Yp(n,e,t){return[n,qe(e),t]}var Bv={},qv=["prefixPath","collectionGroup","readTime","documentId"],jv=["prefixPath","collectionGroup","documentId"],zv=["collectionGroup","readTime","prefixPath","documentId"],Gv=["canonicalId","targetId"],Kv=["targetId","path"],Wv=["path","targetId"],Hv=["collectionId","parent"],Qv=["indexId","uid"],Jv=["uid","sequenceNumber"],Yv=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],Xv=["indexId","uid","orderedDocumentKey"],Zv=["userId","collectionPath","documentId"],ew=["userId","collectionPath","largestBatchId"],tw=["userId","collectionGroup","largestBatchId"],Xp=["mutationQueues","mutations","documentMutations","remoteDocuments","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries"],nw=[...Xp,"documentOverlays"],Zp=["mutationQueues","mutations","documentMutations","remoteDocumentsV14","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries","documentOverlays"],em=Zp,Wl=[...em,"indexConfiguration","indexState","indexEntries"],rw=Wl,iw=[...Wl,"globals"];var ki=class extends no{constructor(e,t){super(),this._e=e,this.currentSequenceNumber=t}};function Ae(n,e){let t=z(n);return _r.F(t._e,e)}function Hf(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Lr(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function tm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var le=class n{constructor(e,t){this.comparator=e,this.root=t||vt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,vt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,vt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new hr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new hr(this.root,e,this.comparator,!1)}getReverseIterator(){return new hr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new hr(this.root,e,this.comparator,!0)}},hr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},vt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r!=null?r:n.RED,this.left=i!=null?i:n.EMPTY,this.right=s!=null?s:n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e!=null?e:this.key,t!=null?t:this.value,r!=null?r:this.color,i!=null?i:this.left,s!=null?s:this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw G();let e=this.left.check();if(e!==this.right.check())throw G();return e+(this.isRed()?0:1)}};vt.EMPTY=null,vt.RED=!0,vt.BLACK=!1;vt.EMPTY=new class{constructor(){this.size=0}get key(){throw G()}get value(){throw G()}get color(){throw G()}get left(){throw G()}get right(){throw G()}copy(e,t,r,i,s){return this}insert(e,t,r){return new vt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var ce=class n{constructor(e){this.comparator=e,this.data=new le(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new io(this.data.getIterator())}getIteratorFrom(e){return new io(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},io=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function nr(n){return n.hasNext()?n.getNext():void 0}var dt=class n{constructor(e){this.fields=e,e.sort(Te.comparator)}static empty(){return new n([])}unionWith(e){let t=new ce(Te.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return gr(this.fields,e.fields,(t,r)=>t.isEqual(r))}};var so=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Ie=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(i){try{return atob(i)}catch(s){throw typeof DOMException!="undefined"&&s instanceof DOMException?new so("Invalid base64 string: "+s):s}}(e);return new n(t)}static fromUint8Array(e){let t=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return J(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ie.EMPTY_BYTE_STRING=new Ie("");var sw=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Dt(n){if(K(!!n),typeof n=="string"){let e=0,t=sw.exec(n);if(K(!!t),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:de(n.seconds),nanos:de(n.nanos)}}function de(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Ht(n){return typeof n=="string"?Ie.fromBase64String(n):Ie.fromUint8Array(n)}function Hl(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Ql(n){let e=n.mapValue.fields.__previous_value__;return Hl(e)?Ql(e):e}function Di(n){let e=Dt(n.mapValue.fields.__local_write_time__.timestampValue);return new ye(e.seconds,e.nanos)}var du=class{constructor(e,t,r,i,s,o,c,u,h){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h}},vr=class n{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new n("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var Kt={mapValue:{fields:{__type__:{stringValue:"__max__"}}}},Qs={nullValue:"NULL_VALUE"};function Cn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Hl(n)?4:nm(n)?9007199254740991:Yo(n)?10:11:G()}function wt(n,e){if(n===e)return!0;let t=Cn(n);if(t!==Cn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Di(n).isEqual(Di(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let o=Dt(i.timestampValue),c=Dt(s.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(i,s){return Ht(i.bytesValue).isEqual(Ht(s.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(i,s){return de(i.geoPointValue.latitude)===de(s.geoPointValue.latitude)&&de(i.geoPointValue.longitude)===de(s.geoPointValue.longitude)}(n,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return de(i.integerValue)===de(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let o=de(i.doubleValue),c=de(s.doubleValue);return o===c?Ci(o)===Ci(c):isNaN(o)&&isNaN(c)}return!1}(n,e);case 9:return gr(n.arrayValue.values||[],e.arrayValue.values||[],wt);case 10:case 11:return function(i,s){let o=i.mapValue.fields||{},c=s.mapValue.fields||{};if(Hf(o)!==Hf(c))return!1;for(let u in o)if(o.hasOwnProperty(u)&&(c[u]===void 0||!wt(o[u],c[u])))return!1;return!0}(n,e);default:return G()}}function xi(n,e){return(n.values||[]).find(t=>wt(t,e))!==void 0}function Qt(n,e){if(n===e)return 0;let t=Cn(n),r=Cn(e);if(t!==r)return J(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return J(n.booleanValue,e.booleanValue);case 2:return function(s,o){let c=de(s.integerValue||s.doubleValue),u=de(o.integerValue||o.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(n,e);case 3:return Qf(n.timestampValue,e.timestampValue);case 4:return Qf(Di(n),Di(e));case 5:return J(n.stringValue,e.stringValue);case 6:return function(s,o){let c=Ht(s),u=Ht(o);return c.compareTo(u)}(n.bytesValue,e.bytesValue);case 7:return function(s,o){let c=s.split("/"),u=o.split("/");for(let h=0;h<c.length&&h<u.length;h++){let f=J(c[h],u[h]);if(f!==0)return f}return J(c.length,u.length)}(n.referenceValue,e.referenceValue);case 8:return function(s,o){let c=J(de(s.latitude),de(o.latitude));return c!==0?c:J(de(s.longitude),de(o.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return Jf(n.arrayValue,e.arrayValue);case 10:return function(s,o){var c,u,h,f;let m=s.fields||{},v=o.fields||{},b=(c=m.value)===null||c===void 0?void 0:c.arrayValue,R=(u=v.value)===null||u===void 0?void 0:u.arrayValue,P=J(((h=b==null?void 0:b.values)===null||h===void 0?void 0:h.length)||0,((f=R==null?void 0:R.values)===null||f===void 0?void 0:f.length)||0);return P!==0?P:Jf(b,R)}(n.mapValue,e.mapValue);case 11:return function(s,o){if(s===Kt.mapValue&&o===Kt.mapValue)return 0;if(s===Kt.mapValue)return 1;if(o===Kt.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=o.fields||{},f=Object.keys(h);u.sort(),f.sort();for(let m=0;m<u.length&&m<f.length;++m){let v=J(u[m],f[m]);if(v!==0)return v;let b=Qt(c[u[m]],h[f[m]]);if(b!==0)return b}return J(u.length,f.length)}(n.mapValue,e.mapValue);default:throw G()}}function Qf(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return J(n,e);let t=Dt(n),r=Dt(e),i=J(t.seconds,r.seconds);return i!==0?i:J(t.nanos,r.nanos)}function Jf(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=Qt(t[i],r[i]);if(s)return s}return J(t.length,r.length)}function wr(n){return fu(n)}function fu(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){let r=Dt(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return Ht(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return j.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=fu(s);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let o of r)s?s=!1:i+=",",i+=`${o}:${fu(t.fields[o])}`;return i+"}"}(n.mapValue):G()}function Jl(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function pu(n){return!!n&&"integerValue"in n}function Ni(n){return!!n&&"arrayValue"in n}function Yf(n){return!!n&&"nullValue"in n}function Xf(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Js(n){return!!n&&"mapValue"in n}function Yo(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function Ei(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return Lr(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Ei(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Ei(n.arrayValue.values[t]);return e}return Object.assign({},n)}function nm(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}var rm={mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{}}}}};function ow(n){return"nullValue"in n?Qs:"booleanValue"in n?{booleanValue:!1}:"integerValue"in n||"doubleValue"in n?{doubleValue:NaN}:"timestampValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in n?{stringValue:""}:"bytesValue"in n?{bytesValue:""}:"referenceValue"in n?Jl(vr.empty(),j.empty()):"geoPointValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in n?{arrayValue:{}}:"mapValue"in n?Yo(n)?rm:{mapValue:{}}:G()}function aw(n){return"nullValue"in n?{booleanValue:!1}:"booleanValue"in n?{doubleValue:NaN}:"integerValue"in n||"doubleValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in n?{stringValue:""}:"stringValue"in n?{bytesValue:""}:"bytesValue"in n?Jl(vr.empty(),j.empty()):"referenceValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in n?{arrayValue:{}}:"arrayValue"in n?rm:"mapValue"in n?Yo(n)?{mapValue:{}}:Kt:G()}function Zf(n,e){let t=Qt(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?-1:!n.inclusive&&e.inclusive?1:0}function ep(n,e){let t=Qt(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?1:!n.inclusive&&e.inclusive?-1:0}var Xe=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Js(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Ei(t)}setAll(e){let t=Te.emptyPath(),r={},i=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}o?r[c.lastSegment()]=Ei(o):i.push(c.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());Js(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return wt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Js(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Lr(t,(i,s)=>e[i]=s);for(let i of r)delete e[i]}clone(){return new n(Ei(this.value))}};function im(n){let e=[];return Lr(n.fields,(t,r)=>{let i=new Te([t]);if(Js(r)){let s=im(r.mapValue).fields;if(s.length===0)e.push(i);else for(let o of s)e.push(i.child(o))}else e.push(i)}),new dt(e)}var ke=class n{constructor(e,t,r,i,s,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=c}static newInvalidDocument(e){return new n(e,0,H.min(),H.min(),H.min(),Xe.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,H.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,H.min(),H.min(),Xe.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,H.min(),H.min(),Xe.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(H.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Xe.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Xe.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=H.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Jt=class{constructor(e,t){this.position=e,this.inclusive=t}};function tp(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],o=n.position[i];if(s.field.isKeyField()?r=j.comparator(j.fromName(o.referenceValue),t.key):r=Qt(o,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function np(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!wt(n.position[t],e.position[t]))return!1;return!0}var Ir=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function cw(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var oo=class{},Z=class n extends oo{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new yu(e,t,r):t==="array-contains"?new wu(e,r):t==="in"?new ao(e,r):t==="not-in"?new Iu(e,r):t==="array-contains-any"?new Eu(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new _u(e,r):new vu(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Qt(t,this.value)):t!==null&&Cn(this.value)===Cn(t)&&this.matchesComparison(Qt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return G()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},se=class n extends oo{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new n(e,t)}matches(e){return Er(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}};function Er(n){return n.op==="and"}function mu(n){return n.op==="or"}function Yl(n){return sm(n)&&Er(n)}function sm(n){for(let e of n.filters)if(e instanceof se)return!1;return!0}function gu(n){if(n instanceof Z)return n.field.canonicalString()+n.op.toString()+wr(n.value);if(Yl(n))return n.filters.map(e=>gu(e)).join(",");{let e=n.filters.map(t=>gu(t)).join(",");return`${n.op}(${e})`}}function om(n,e){return n instanceof Z?function(r,i){return i instanceof Z&&r.op===i.op&&r.field.isEqual(i.field)&&wt(r.value,i.value)}(n,e):n instanceof se?function(r,i){return i instanceof se&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((s,o,c)=>s&&om(o,i.filters[c]),!0):!1}(n,e):void G()}function am(n,e){let t=n.filters.concat(e);return se.create(t,n.op)}function cm(n){return n instanceof Z?function(t){return`${t.field.canonicalString()} ${t.op} ${wr(t.value)}`}(n):n instanceof se?function(t){return t.op.toString()+" {"+t.getFilters().map(cm).join(" ,")+"}"}(n):"Filter"}var yu=class extends Z{constructor(e,t,r){super(e,t,r),this.key=j.fromName(r.referenceValue)}matches(e){let t=j.comparator(e.key,this.key);return this.matchesComparison(t)}},_u=class extends Z{constructor(e,t){super(e,"in",t),this.keys=um("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},vu=class extends Z{constructor(e,t){super(e,"not-in",t),this.keys=um("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function um(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(r=>j.fromName(r.referenceValue))}var wu=class extends Z{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Ni(t)&&xi(t.arrayValue,this.value)}},ao=class extends Z{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&xi(this.value.arrayValue,t)}},Iu=class extends Z{constructor(e,t){super(e,"not-in",t)}matches(e){if(xi(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&!xi(this.value.arrayValue,t)}},Eu=class extends Z{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Ni(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>xi(this.value.arrayValue,r))}};var bu=class{constructor(e,t=null,r=[],i=[],s=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=c,this.ue=null}};function Tu(n,e=null,t=[],r=[],i=null,s=null,o=null){return new bu(n,e,t,r,i,s,o)}function kn(n){let e=z(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>gu(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(s){return s.field.canonicalString()+s.dir}(r)).join(","),Jo(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>wr(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>wr(r)).join(",")),e.ue=t}return e.ue}function Qi(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!cw(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!om(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!np(n.startAt,e.startAt)&&np(n.endAt,e.endAt)}function co(n){return j.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function uo(n,e){return n.filters.filter(t=>t instanceof Z&&t.field.isEqual(e))}function rp(n,e,t){let r=Qs,i=!0;for(let s of uo(n,e)){let o=Qs,c=!0;switch(s.op){case"<":case"<=":o=ow(s.value);break;case"==":case"in":case">=":o=s.value;break;case">":o=s.value,c=!1;break;case"!=":case"not-in":o=Qs}Zf({value:r,inclusive:i},{value:o,inclusive:c})<0&&(r=o,i=c)}if(t!==null){for(let s=0;s<n.orderBy.length;++s)if(n.orderBy[s].field.isEqual(e)){let o=t.position[s];Zf({value:r,inclusive:i},{value:o,inclusive:t.inclusive})<0&&(r=o,i=t.inclusive);break}}return{value:r,inclusive:i}}function ip(n,e,t){let r=Kt,i=!0;for(let s of uo(n,e)){let o=Kt,c=!0;switch(s.op){case">=":case">":o=aw(s.value),c=!1;break;case"==":case"in":case"<=":o=s.value;break;case"<":o=s.value,c=!1;break;case"!=":case"not-in":o=Kt}ep({value:r,inclusive:i},{value:o,inclusive:c})>0&&(r=o,i=c)}if(t!==null){for(let s=0;s<n.orderBy.length;++s)if(n.orderBy[s].field.isEqual(e)){let o=t.position[s];ep({value:r,inclusive:i},{value:o,inclusive:t.inclusive})>0&&(r=o,i=t.inclusive);break}}return{value:r,inclusive:i}}var br=class{constructor(e,t=null,r=[],i=[],s=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=c,this.endAt=u,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}};function lm(n,e,t,r,i,s,o,c){return new br(n,e,t,r,i,s,o,c)}function Ji(n){return new br(n)}function sp(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function uw(n){return n.collectionGroup!==null}function bi(n){let e=z(n);if(e.ce===null){e.ce=[];let t=new Set;for(let s of e.explicitOrderBy)e.ce.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new ce(Te.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(h=>{h.isInequality()&&(c=c.add(h.field))})}),c})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.ce.push(new Ir(s,r))}),t.has(Te.keyField().canonicalString())||e.ce.push(new Ir(Te.keyField(),r))}return e.ce}function nt(n){let e=z(n);return e.le||(e.le=lw(e,bi(n))),e.le}function lw(n,e){if(n.limitType==="F")return Tu(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(i=>{let s=i.dir==="desc"?"asc":"desc";return new Ir(i.field,s)});let t=n.endAt?new Jt(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Jt(n.startAt.position,n.startAt.inclusive):null;return Tu(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Au(n,e,t){return new br(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Xo(n,e){return Qi(nt(n),nt(e))&&n.limitType===e.limitType}function hm(n){return`${kn(nt(n))}|lt:${n.limitType}`}function ar(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(i=>cm(i)).join(", ")}]`),Jo(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(i=>wr(i)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(i=>wr(i)).join(",")),`Target(${r})`}(nt(n))}; limitType=${n.limitType})`}function Yi(n,e){return e.isFoundDocument()&&function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):j.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)}(n,e)&&function(r,i){for(let s of bi(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(n,e)&&function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0}(n,e)&&function(r,i){return!(r.startAt&&!function(o,c,u){let h=tp(o,c,u);return o.inclusive?h<=0:h<0}(r.startAt,bi(r),i)||r.endAt&&!function(o,c,u){let h=tp(o,c,u);return o.inclusive?h>=0:h>0}(r.endAt,bi(r),i))}(n,e)}function dm(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function fm(n){return(e,t)=>{let r=!1;for(let i of bi(n)){let s=hw(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function hw(n,e,t){let r=n.field.isKeyField()?j.comparator(e.key,t.key):function(s,o,c){let u=o.data.field(s),h=c.data.field(s);return u!==null&&h!==null?Qt(u,h):G()}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return G()}}var It=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Lr(this.inner,(t,r)=>{for(let[i,s]of r)e(i,s)})}isEmpty(){return tm(this.inner)}size(){return this.innerSize}};var dw=new le(j.comparator);function Ze(){return dw}var pm=new le(j.comparator);function wi(...n){let e=pm;for(let t of n)e=e.insert(t.key,t);return e}function mm(n){let e=pm;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function _t(){return Ti()}function gm(){return Ti()}function Ti(){return new It(n=>n.toString(),(n,e)=>n.isEqual(e))}var fw=new le(j.comparator),pw=new ce(j.comparator);function Y(...n){let e=pw;for(let t of n)e=e.add(t);return e}var mw=new ce(J);function Xl(){return mw}function Zl(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ci(e)?"-0":e}}function ym(n){return{integerValue:""+n}}function gw(n,e){return Jp(e)?ym(e):Zl(n,e)}var Tr=class{constructor(){this._=void 0}};function yw(n,e,t){return n instanceof Dn?function(i,s){let o={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Hl(s)&&(s=Ql(s)),s&&(o.fields.__previous_value__=s),{mapValue:o}}(t,e):n instanceof Yt?vm(n,e):n instanceof Xt?wm(n,e):function(i,s){let o=_m(i,s),c=op(o)+op(i.Pe);return pu(o)&&pu(i.Pe)?ym(c):Zl(i.serializer,c)}(n,e)}function _w(n,e,t){return n instanceof Yt?vm(n,e):n instanceof Xt?wm(n,e):t}function _m(n,e){return n instanceof xn?function(r){return pu(r)||function(s){return!!s&&"doubleValue"in s}(r)}(e)?e:{integerValue:0}:null}var Dn=class extends Tr{},Yt=class extends Tr{constructor(e){super(),this.elements=e}};function vm(n,e){let t=Im(e);for(let r of n.elements)t.some(i=>wt(i,r))||t.push(r);return{arrayValue:{values:t}}}var Xt=class extends Tr{constructor(e){super(),this.elements=e}};function wm(n,e){let t=Im(e);for(let r of n.elements)t=t.filter(i=>!wt(i,r));return{arrayValue:{values:t}}}var xn=class extends Tr{constructor(e,t){super(),this.serializer=e,this.Pe=t}};function op(n){return de(n.integerValue||n.doubleValue)}function Im(n){return Ni(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}var Su=class{constructor(e,t){this.field=e,this.transform=t}};function vw(n,e){return n.field.isEqual(e.field)&&function(r,i){return r instanceof Yt&&i instanceof Yt||r instanceof Xt&&i instanceof Xt?gr(r.elements,i.elements,wt):r instanceof xn&&i instanceof xn?wt(r.Pe,i.Pe):r instanceof Dn&&i instanceof Dn}(n.transform,e.transform)}var Ru=class{constructor(e,t){this.version=e,this.transformResults=t}},et=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Ys(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Ar=class{};function Em(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Sr(n.key,et.none()):new Zt(n.key,n.data,et.none());{let t=n.data,r=Xe.empty(),i=new ce(Te.comparator);for(let s of e.fields)if(!i.has(s)){let o=t.field(s);o===null&&s.length>1&&(s=s.popLast(),o=t.field(s)),o===null?r.delete(s):r.set(s,o),i=i.add(s)}return new Et(n.key,r,new dt(i.toArray()),et.none())}}function ww(n,e,t){n instanceof Zt?function(i,s,o){let c=i.value.clone(),u=cp(i.fieldTransforms,s,o.transformResults);c.setAll(u),s.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(n,e,t):n instanceof Et?function(i,s,o){if(!Ys(i.precondition,s))return void s.convertToUnknownDocument(o.version);let c=cp(i.fieldTransforms,s,o.transformResults),u=s.data;u.setAll(bm(i)),u.setAll(c),s.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(n,e,t):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,t)}function Ai(n,e,t,r){return n instanceof Zt?function(s,o,c,u){if(!Ys(s.precondition,o))return c;let h=s.value.clone(),f=up(s.fieldTransforms,u,o);return h.setAll(f),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),null}(n,e,t,r):n instanceof Et?function(s,o,c,u){if(!Ys(s.precondition,o))return c;let h=up(s.fieldTransforms,u,o),f=o.data;return f.setAll(bm(s)),f.setAll(h),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(m=>m.field))}(n,e,t,r):function(s,o,c){return Ys(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(n,e,t)}function Iw(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=_m(r.transform,i||null);s!=null&&(t===null&&(t=Xe.empty()),t.set(r.field,s))}return t||null}function ap(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&gr(r,i,(s,o)=>vw(s,o))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var Zt=class extends Ar{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Et=class extends Ar{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function bm(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}}),e}function cp(n,e,t){let r=new Map;K(n.length===t.length);for(let i=0;i<t.length;i++){let s=n[i],o=s.transform,c=e.data.field(s.field);r.set(s.field,_w(o,c,t[i]))}return r}function up(n,e,t){let r=new Map;for(let i of n){let s=i.transform,o=t.data.field(i.field);r.set(i.field,yw(s,o,e))}return r}var Sr=class extends Ar{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},lo=class extends Ar{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var Oi=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&ww(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=Ai(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=Ai(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=gm();return this.mutations.forEach(i=>{let s=e.get(i.key),o=s.overlayedDocument,c=this.applyToLocalView(o,s.mutatedFields);c=t.has(i.key)?null:c;let u=Em(o,c);u!==null&&r.set(i.key,u),o.isValidDocument()||o.convertToNoDocument(H.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Y())}isEqual(e){return this.batchId===e.batchId&&gr(this.mutations,e.mutations,(t,r)=>ap(t,r))&&gr(this.baseMutations,e.baseMutations,(t,r)=>ap(t,r))}},Pu=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){K(e.mutations.length===r.length);let i=function(){return fw}(),s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,r[o].version);return new n(e,t,r,i)}};var Vi=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var Cu=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var _e,ee;function Ew(n){switch(n){default:return G();case O.CANCELLED:case O.UNKNOWN:case O.DEADLINE_EXCEEDED:case O.RESOURCE_EXHAUSTED:case O.INTERNAL:case O.UNAVAILABLE:case O.UNAUTHENTICATED:return!1;case O.INVALID_ARGUMENT:case O.NOT_FOUND:case O.ALREADY_EXISTS:case O.PERMISSION_DENIED:case O.FAILED_PRECONDITION:case O.ABORTED:case O.OUT_OF_RANGE:case O.UNIMPLEMENTED:case O.DATA_LOSS:return!0}}function Tm(n){if(n===void 0)return ge("GRPC error has no .code"),O.UNKNOWN;switch(n){case _e.OK:return O.OK;case _e.CANCELLED:return O.CANCELLED;case _e.UNKNOWN:return O.UNKNOWN;case _e.DEADLINE_EXCEEDED:return O.DEADLINE_EXCEEDED;case _e.RESOURCE_EXHAUSTED:return O.RESOURCE_EXHAUSTED;case _e.INTERNAL:return O.INTERNAL;case _e.UNAVAILABLE:return O.UNAVAILABLE;case _e.UNAUTHENTICATED:return O.UNAUTHENTICATED;case _e.INVALID_ARGUMENT:return O.INVALID_ARGUMENT;case _e.NOT_FOUND:return O.NOT_FOUND;case _e.ALREADY_EXISTS:return O.ALREADY_EXISTS;case _e.PERMISSION_DENIED:return O.PERMISSION_DENIED;case _e.FAILED_PRECONDITION:return O.FAILED_PRECONDITION;case _e.ABORTED:return O.ABORTED;case _e.OUT_OF_RANGE:return O.OUT_OF_RANGE;case _e.UNIMPLEMENTED:return O.UNIMPLEMENTED;case _e.DATA_LOSS:return O.DATA_LOSS;default:return G()}}(ee=_e||(_e={}))[ee.OK=0]="OK",ee[ee.CANCELLED=1]="CANCELLED",ee[ee.UNKNOWN=2]="UNKNOWN",ee[ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ee[ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ee[ee.NOT_FOUND=5]="NOT_FOUND",ee[ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",ee[ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",ee[ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",ee[ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ee[ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ee[ee.ABORTED=10]="ABORTED",ee[ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",ee[ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",ee[ee.INTERNAL=13]="INTERNAL",ee[ee.UNAVAILABLE=14]="UNAVAILABLE",ee[ee.DATA_LOSS=15]="DATA_LOSS";var lp=null;function bw(){return new TextEncoder}var Tw=new qt([4294967295,4294967295],0);function hp(n){let e=bw().encode(n),t=new jc;return t.update(e),new Uint8Array(t.digest())}function dp(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new qt([t,r],0),new qt([i,s],0)]}var ku=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Tn(`Invalid padding: ${t}`);if(r<0)throw new Tn(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Tn(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Tn(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=qt.fromNumber(this.Ie)}Ee(e,t,r){let i=e.add(t.multiply(qt.fromNumber(r)));return i.compare(Tw)===1&&(i=new qt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;let t=hp(e),[r,i]=dp(t);for(let s=0;s<this.hashCount;s++){let o=this.Ee(r,i,s);if(!this.de(o))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new n(s,i,t);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.Ie===0)return;let t=hp(e),[r,i]=dp(t);for(let s=0;s<this.hashCount;s++){let o=this.Ee(r,i,s);this.Ae(o)}}Ae(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},Tn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Li=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,Mi.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(H.min(),i,new le(J),Ze(),Y())}},Mi=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,Y(),Y(),Y())}};var fr=class{constructor(e,t,r,i){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=i}},ho=class{constructor(e,t){this.targetId=e,this.me=t}},fo=class{constructor(e,t,r=Ie.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},po=class{constructor(){this.fe=0,this.ge=pp(),this.pe=Ie.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=Y(),t=Y(),r=Y();return this.ge.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:G()}}),new Mi(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=pp()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,K(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}},Du=class{constructor(e){this.Le=e,this.Be=new Map,this.ke=Ze(),this.qe=fp(),this.Qe=new le(J)}Ke(e){for(let t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(let t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,t=>{let r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:G()}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach((r,i)=>{this.ze(i)&&t(i)})}He(e){let t=e.targetId,r=e.me.count,i=this.Je(t);if(i){let s=i.target;if(co(s))if(r===0){let o=new j(s.path);this.Ue(t,o,ke.newNoDocument(o,H.min()))}else K(r===1);else{let o=this.Ye(t);if(o!==r){let c=this.Ze(e),u=c?this.Xe(c,e,o):1;if(u!==0){this.je(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,h)}lp==null||lp.et(function(f,m,v,b,R){var P,S,V,M,F,$;let D={localCacheCount:f,existenceFilterCount:m.count,databaseId:v.database,projectId:v.projectId},N=m.unchangedNames;return N&&(D.bloomFilter={applied:R===0,hashCount:(P=N==null?void 0:N.hashCount)!==null&&P!==void 0?P:0,bitmapLength:(M=(V=(S=N==null?void 0:N.bits)===null||S===void 0?void 0:S.bitmap)===null||V===void 0?void 0:V.length)!==null&&M!==void 0?M:0,padding:($=(F=N==null?void 0:N.bits)===null||F===void 0?void 0:F.padding)!==null&&$!==void 0?$:0,mightContain:w=>{var p;return(p=b==null?void 0:b.mightContain(w))!==null&&p!==void 0&&p}}),D}(o,e.me,this.Le.tt(),c,u))}}}}Ze(e){let t=e.me.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,o,c;try{o=Ht(r).toUint8Array()}catch(u){if(u instanceof so)return mr("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new ku(o,i,s)}catch(u){return mr(u instanceof Tn?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.Ie===0?null:c}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){let r=this.Le.getRemoteKeysForTarget(t),i=0;return r.forEach(s=>{let o=this.Le.tt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Ue(t,s,null),i++)}),i}rt(e){let t=new Map;this.Be.forEach((s,o)=>{let c=this.Je(o);if(c){if(s.current&&co(c.target)){let u=new j(c.target.path);this.ke.get(u)!==null||this.it(o,u)||this.Ue(o,u,ke.newNoDocument(u,e))}s.be&&(t.set(o,s.ve()),s.Ce())}});let r=Y();this.qe.forEach((s,o)=>{let c=!0;o.forEachWhile(u=>{let h=this.Je(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(s))}),this.ke.forEach((s,o)=>o.setReadTime(e));let i=new Li(e,t,this.Qe,this.ke,r);return this.ke=Ze(),this.qe=fp(),this.Qe=new le(J),i}$e(e,t){if(!this.ze(e))return;let r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;let i=this.Ge(e);this.it(e,t)?i.Fe(t,1):i.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){let t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new po,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new ce(J),this.qe=this.qe.insert(e,t)),t}ze(e){let t=this.Je(e)!==null;return t||L("WatchChangeAggregator","Detected inactive target",e),t}Je(e){let t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new po),this.Le.getRemoteKeysForTarget(e).forEach(t=>{this.Ue(e,t,null)})}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}};function fp(){return new le(j.comparator)}function pp(){return new le(j.comparator)}var Aw={asc:"ASCENDING",desc:"DESCENDING"},Sw={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Rw={and:"AND",or:"OR"},xu=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Nu(n,e){return n.useProto3Json||Jo(e)?e:{value:e}}function Rr(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Am(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Pw(n,e){return Rr(n,e.toTimestamp())}function je(n){return K(!!n),H.fromTimestamp(function(t){let r=Dt(t);return new ye(r.seconds,r.nanos)}(n))}function eh(n,e){return Ou(n,e).canonicalString()}function Ou(n,e){let t=function(i){return new ae(["projects",i.projectId,"databases",i.database])}(n).child("documents");return e===void 0?t:t.child(e)}function Sm(n){let e=ae.fromString(n);return K(Vm(e)),e}function mo(n,e){return eh(n.databaseId,e.path)}function Rn(n,e){let t=Sm(e);if(t.get(1)!==n.databaseId.projectId)throw new q(O.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new q(O.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new j(Cm(t))}function Rm(n,e){return eh(n.databaseId,e)}function Pm(n){let e=Sm(n);return e.length===4?ae.emptyPath():Cm(e)}function Vu(n){return new ae(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Cm(n){return K(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function mp(n,e,t){return{name:mo(n,e),fields:t.value.mapValue.fields}}function Cw(n,e,t){let r=Rn(n,e.name),i=je(e.updateTime),s=e.createTime?je(e.createTime):H.min(),o=new Xe({mapValue:{fields:e.fields}}),c=ke.newFoundDocument(r,i,s,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function kw(n,e){let t;if("targetChange"in e){e.targetChange;let r=function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:G()}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(h,f){return h.useProto3Json?(K(f===void 0||typeof f=="string"),Ie.fromBase64String(f||"")):(K(f===void 0||f instanceof Buffer||f instanceof Uint8Array),Ie.fromUint8Array(f||new Uint8Array))}(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(h){let f=h.code===void 0?O.UNKNOWN:Tm(h.code);return new q(f,h.message||"")}(o);t=new fo(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=Rn(n,r.document.name),s=je(r.document.updateTime),o=r.document.createTime?je(r.document.createTime):H.min(),c=new Xe({mapValue:{fields:r.document.fields}}),u=ke.newFoundDocument(i,s,o,c),h=r.targetIds||[],f=r.removedTargetIds||[];t=new fr(h,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=Rn(n,r.document),s=r.readTime?je(r.readTime):H.min(),o=ke.newNoDocument(i,s),c=r.removedTargetIds||[];t=new fr([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=Rn(n,r.document),s=r.removedTargetIds||[];t=new fr([],s,i,null)}else{if(!("filter"in e))return G();{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,o=new Cu(i,s),c=r.targetId;t=new ho(c,o)}}return t}function go(n,e){let t;if(e instanceof Zt)t={update:mp(n,e.key,e.value)};else if(e instanceof Sr)t={delete:mo(n,e.key)};else if(e instanceof Et)t={update:mp(n,e.key,e.data),updateMask:Lw(e.fieldMask)};else{if(!(e instanceof lo))return G();t={verify:mo(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(s,o){let c=o.transform;if(c instanceof Dn)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Yt)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Xt)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof xn)return{fieldPath:o.field.canonicalString(),increment:c.Pe};throw G()}(0,r))),e.precondition.isNone||(t.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:Pw(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:G()}(n,e.precondition)),t}function Lu(n,e){let t=e.currentDocument?function(s){return s.updateTime!==void 0?et.updateTime(je(s.updateTime)):s.exists!==void 0?et.exists(s.exists):et.none()}(e.currentDocument):et.none(),r=e.updateTransforms?e.updateTransforms.map(i=>function(o,c){let u=null;if("setToServerValue"in c)K(c.setToServerValue==="REQUEST_TIME"),u=new Dn;else if("appendMissingElements"in c){let f=c.appendMissingElements.values||[];u=new Yt(f)}else if("removeAllFromArray"in c){let f=c.removeAllFromArray.values||[];u=new Xt(f)}else"increment"in c?u=new xn(o,c.increment):G();let h=Te.fromServerFormat(c.fieldPath);return new Su(h,u)}(n,i)):[];if(e.update){e.update.name;let i=Rn(n,e.update.name),s=new Xe({mapValue:{fields:e.update.fields}});if(e.updateMask){let o=function(u){let h=u.fieldPaths||[];return new dt(h.map(f=>Te.fromServerFormat(f)))}(e.updateMask);return new Et(i,s,o,t,r)}return new Zt(i,s,t,r)}if(e.delete){let i=Rn(n,e.delete);return new Sr(i,t)}if(e.verify){let i=Rn(n,e.verify);return new lo(i,t)}return G()}function Dw(n,e){return n&&n.length>0?(K(e!==void 0),n.map(t=>function(i,s){let o=i.updateTime?je(i.updateTime):je(s);return o.isEqual(H.min())&&(o=je(s)),new Ru(o,i.transformResults||[])}(t,e))):[]}function km(n,e){return{documents:[Rm(n,e.path)]}}function Dm(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Rm(n,i);let s=function(h){if(h.length!==0)return Om(se.create(h,"and"))}(e.filters);s&&(t.structuredQuery.where=s);let o=function(h){if(h.length!==0)return h.map(f=>function(v){return{field:cr(v.field),direction:Nw(v.dir)}}(f))}(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=Nu(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(h){return{before:h.inclusive,values:h.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(h){return{before:!h.inclusive,values:h.position}}(e.endAt)),{_t:t,parent:i}}function xm(n){let e=Pm(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){K(r===1);let f=t.from[0];f.allDescendants?i=f.collectionId:e=e.child(f.collectionId)}let s=[];t.where&&(s=function(m){let v=Nm(m);return v instanceof se&&Yl(v)?v.getFilters():[v]}(t.where));let o=[];t.orderBy&&(o=function(m){return m.map(v=>function(R){return new Ir(ur(R.field),function(S){switch(S){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(R.direction))}(v))}(t.orderBy));let c=null;t.limit&&(c=function(m){let v;return v=typeof m=="object"?m.value:m,Jo(v)?null:v}(t.limit));let u=null;t.startAt&&(u=function(m){let v=!!m.before,b=m.values||[];return new Jt(b,v)}(t.startAt));let h=null;return t.endAt&&(h=function(m){let v=!m.before,b=m.values||[];return new Jt(b,v)}(t.endAt)),lm(e,i,o,s,c,"F",u,h)}function xw(n,e){let t=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return G()}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Nm(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=ur(t.unaryFilter.field);return Z.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=ur(t.unaryFilter.field);return Z.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=ur(t.unaryFilter.field);return Z.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=ur(t.unaryFilter.field);return Z.create(o,"!=",{nullValue:"NULL_VALUE"});default:return G()}}(n):n.fieldFilter!==void 0?function(t){return Z.create(ur(t.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return G()}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return se.create(t.compositeFilter.filters.map(r=>Nm(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return G()}}(t.compositeFilter.op))}(n):G()}function Nw(n){return Aw[n]}function Ow(n){return Sw[n]}function Vw(n){return Rw[n]}function cr(n){return{fieldPath:n.canonicalString()}}function ur(n){return Te.fromServerFormat(n.fieldPath)}function Om(n){return n instanceof Z?function(t){if(t.op==="=="){if(Xf(t.value))return{unaryFilter:{field:cr(t.field),op:"IS_NAN"}};if(Yf(t.value))return{unaryFilter:{field:cr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Xf(t.value))return{unaryFilter:{field:cr(t.field),op:"IS_NOT_NAN"}};if(Yf(t.value))return{unaryFilter:{field:cr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:cr(t.field),op:Ow(t.op),value:t.value}}}(n):n instanceof se?function(t){let r=t.getFilters().map(i=>Om(i));return r.length===1?r[0]:{compositeFilter:{op:Vw(t.op),filters:r}}}(n):G()}function Lw(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function Vm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var Pr=class n{constructor(e,t,r,i,s=H.min(),o=H.min(),c=Ie.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var yo=class{constructor(e){this.ct=e}};function Mw(n,e){let t;if(e.document)t=Cw(n.ct,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let r=j.fromSegments(e.noDocument.path),i=On(e.noDocument.readTime);t=ke.newNoDocument(r,i),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return G();{let r=j.fromSegments(e.unknownDocument.path),i=On(e.unknownDocument.version);t=ke.newUnknownDocument(r,i)}}return e.readTime&&t.setReadTime(function(i){let s=new ye(i[0],i[1]);return H.fromTimestamp(s)}(e.readTime)),t}function gp(n,e){let t=e.key,r={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:_o(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(s,o){return{name:mo(s,o.key),fields:o.data.value.mapValue.fields,updateTime:Rr(s,o.version.toTimestamp()),createTime:Rr(s,o.createTime.toTimestamp())}}(n.ct,e);else if(e.isNoDocument())r.noDocument={path:t.path.toArray(),readTime:Nn(e.version)};else{if(!e.isUnknownDocument())return G();r.unknownDocument={path:t.path.toArray(),version:Nn(e.version)}}return r}function _o(n){let e=n.toTimestamp();return[e.seconds,e.nanoseconds]}function Nn(n){let e=n.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function On(n){let e=new ye(n.seconds,n.nanoseconds);return H.fromTimestamp(e)}function In(n,e){let t=(e.baseMutations||[]).map(s=>Lu(n.ct,s));for(let s=0;s<e.mutations.length-1;++s){let o=e.mutations[s];if(s+1<e.mutations.length&&e.mutations[s+1].transform!==void 0){let c=e.mutations[s+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(s+1,1),++s}}let r=e.mutations.map(s=>Lu(n.ct,s)),i=ye.fromMillis(e.localWriteTimeMs);return new Oi(e.batchId,i,t,r)}function Ii(n){let e=On(n.readTime),t=n.lastLimboFreeSnapshotVersion!==void 0?On(n.lastLimboFreeSnapshotVersion):H.min(),r;return r=function(s){return s.documents!==void 0}(n.query)?function(s){return K(s.documents.length===1),nt(Ji(Pm(s.documents[0])))}(n.query):function(s){return nt(xm(s))}(n.query),new Pr(r,n.targetId,"TargetPurposeListen",n.lastListenSequenceNumber,e,t,Ie.fromBase64String(n.resumeToken))}function Lm(n,e){let t=Nn(e.snapshotVersion),r=Nn(e.lastLimboFreeSnapshotVersion),i;i=co(e.target)?km(n.ct,e.target):Dm(n.ct,e.target)._t;let s=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:kn(e.target),readTime:t,resumeToken:s,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:i}}function Mm(n){let e=xm({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Au(e,e.limit,"L"):e}function Qc(n,e){return new Vi(e.largestBatchId,Lu(n.ct,e.overlayMutation))}function yp(n,e){let t=e.path.lastSegment();return[n,qe(e.path.popLast()),t]}function _p(n,e,t,r){return{indexId:n,uid:e,sequenceNumber:t,readTime:Nn(r.readTime),documentKey:qe(r.documentKey.path),largestBatchId:r.largestBatchId}}var Mu=class{getBundleMetadata(e,t){return vp(e).get(t).next(r=>{if(r)return function(s){return{id:s.bundleId,createTime:On(s.createTime),version:s.version}}(r)})}saveBundleMetadata(e,t){return vp(e).put(function(i){return{bundleId:i.id,createTime:Nn(je(i.createTime)),version:i.version}}(t))}getNamedQuery(e,t){return wp(e).get(t).next(r=>{if(r)return function(s){return{name:s.name,query:Mm(s.bundledQuery),readTime:On(s.readTime)}}(r)})}saveNamedQuery(e,t){return wp(e).put(function(i){return{name:i.name,readTime:Nn(je(i.readTime)),bundledQuery:i.bundledQuery}}(t))}};function vp(n){return Ae(n,"bundles")}function wp(n){return Ae(n,"namedQueries")}var vo=class n{constructor(e,t){this.serializer=e,this.userId=t}static lt(e,t){let r=t.uid||"";return new n(e,r)}getOverlay(e,t){return gi(e).get(yp(this.userId,t)).next(r=>r?Qc(this.serializer,r):null)}getOverlays(e,t){let r=_t();return C.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,t,r){let i=[];return r.forEach((s,o)=>{let c=new Vi(t,o);i.push(this.ht(e,c))}),C.waitFor(i)}removeOverlaysForBatchId(e,t,r){let i=new Set;t.forEach(o=>i.add(qe(o.getCollectionPath())));let s=[];return i.forEach(o=>{let c=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);s.push(gi(e).j("collectionPathOverlayIndex",c))}),C.waitFor(s)}getOverlaysForCollection(e,t,r){let i=_t(),s=qe(t),o=IDBKeyRange.bound([this.userId,s,r],[this.userId,s,Number.POSITIVE_INFINITY],!0);return gi(e).U("collectionPathOverlayIndex",o).next(c=>{for(let u of c){let h=Qc(this.serializer,u);i.set(h.getKey(),h)}return i})}getOverlaysForCollectionGroup(e,t,r,i){let s=_t(),o,c=IDBKeyRange.bound([this.userId,t,r],[this.userId,t,Number.POSITIVE_INFINITY],!0);return gi(e).J({index:"collectionGroupOverlayIndex",range:c},(u,h,f)=>{let m=Qc(this.serializer,h);s.size()<i||m.largestBatchId===o?(s.set(m.getKey(),m),o=m.largestBatchId):f.done()}).next(()=>s)}ht(e,t){return gi(e).put(function(i,s,o){let[c,u,h]=yp(s,o.mutation.key);return{userId:s,collectionPath:u,documentId:h,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:go(i.ct,o.mutation)}}(this.serializer,this.userId,t))}};function gi(n){return Ae(n,"documentOverlays")}var Fu=class{Pt(e){return Ae(e,"globals")}getSessionToken(e){return this.Pt(e).get("sessionToken").next(t=>{let r=t==null?void 0:t.value;return r?Ie.fromUint8Array(r):Ie.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Pt(e).put({name:"sessionToken",value:t.toUint8Array()})}};var kt=class{constructor(){}It(e,t){this.Tt(e,t),t.Et()}Tt(e,t){if("nullValue"in e)this.dt(t,5);else if("booleanValue"in e)this.dt(t,10),t.At(e.booleanValue?1:0);else if("integerValue"in e)this.dt(t,15),t.At(de(e.integerValue));else if("doubleValue"in e){let r=de(e.doubleValue);isNaN(r)?this.dt(t,13):(this.dt(t,15),Ci(r)?t.At(0):t.At(r))}else if("timestampValue"in e){let r=e.timestampValue;this.dt(t,20),typeof r=="string"&&(r=Dt(r)),t.Rt(`${r.seconds||""}`),t.At(r.nanos||0)}else if("stringValue"in e)this.Vt(e.stringValue,t),this.ft(t);else if("bytesValue"in e)this.dt(t,30),t.gt(Ht(e.bytesValue)),this.ft(t);else if("referenceValue"in e)this.yt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.dt(t,45),t.At(r.latitude||0),t.At(r.longitude||0)}else"mapValue"in e?nm(e)?this.dt(t,Number.MAX_SAFE_INTEGER):Yo(e)?this.wt(e.mapValue,t):(this.St(e.mapValue,t),this.ft(t)):"arrayValue"in e?(this.bt(e.arrayValue,t),this.ft(t)):G()}Vt(e,t){this.dt(t,25),this.Dt(e,t)}Dt(e,t){t.Rt(e)}St(e,t){let r=e.fields||{};this.dt(t,55);for(let i of Object.keys(r))this.Vt(i,t),this.Tt(r[i],t)}wt(e,t){var r,i;let s=e.fields||{};this.dt(t,53);let o="value",c=((i=(r=s[o].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.dt(t,15),t.At(de(c)),this.Vt(o,t),this.Tt(s[o],t)}bt(e,t){let r=e.values||[];this.dt(t,50);for(let i of r)this.Tt(i,t)}yt(e,t){this.dt(t,37),j.fromName(e).path.forEach(r=>{this.dt(t,60),this.Dt(r,t)})}dt(e,t){e.At(t)}ft(e){e.At(2)}};kt.vt=new kt;function Fw(n){if(n===0)return 8;let e=0;return!(n>>4)&&(e+=4,n<<=4),!(n>>6)&&(e+=2,n<<=2),!(n>>7)&&(e+=1),e}function Ip(n){let e=64-function(r){let i=0;for(let s=0;s<8;++s){let o=Fw(255&r[s]);if(i+=o,o!==8)break}return i}(n);return Math.ceil(e/8)}var Uu=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Ct(e){let t=e[Symbol.iterator](),r=t.next();for(;!r.done;)this.Ft(r.value),r=t.next();this.Mt()}xt(e){let t=e[Symbol.iterator](),r=t.next();for(;!r.done;)this.Ot(r.value),r=t.next();this.Nt()}Lt(e){for(let t of e){let r=t.charCodeAt(0);if(r<128)this.Ft(r);else if(r<2048)this.Ft(960|r>>>6),this.Ft(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ft(480|r>>>12),this.Ft(128|63&r>>>6),this.Ft(128|63&r);else{let i=t.codePointAt(0);this.Ft(240|i>>>18),this.Ft(128|63&i>>>12),this.Ft(128|63&i>>>6),this.Ft(128|63&i)}}this.Mt()}Bt(e){for(let t of e){let r=t.charCodeAt(0);if(r<128)this.Ot(r);else if(r<2048)this.Ot(960|r>>>6),this.Ot(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ot(480|r>>>12),this.Ot(128|63&r>>>6),this.Ot(128|63&r);else{let i=t.codePointAt(0);this.Ot(240|i>>>18),this.Ot(128|63&i>>>12),this.Ot(128|63&i>>>6),this.Ot(128|63&i)}}this.Nt()}kt(e){let t=this.qt(e),r=Ip(t);this.Qt(1+r),this.buffer[this.position++]=255&r;for(let i=t.length-r;i<t.length;++i)this.buffer[this.position++]=255&t[i]}Kt(e){let t=this.qt(e),r=Ip(t);this.Qt(1+r),this.buffer[this.position++]=~(255&r);for(let i=t.length-r;i<t.length;++i)this.buffer[this.position++]=~(255&t[i])}$t(){this.Ut(255),this.Ut(255)}Wt(){this.Gt(255),this.Gt(255)}reset(){this.position=0}seed(e){this.Qt(e.length),this.buffer.set(e,this.position),this.position+=e.length}zt(){return this.buffer.slice(0,this.position)}qt(e){let t=function(s){let o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,s,!1),new Uint8Array(o.buffer)}(e),r=(128&t[0])!=0;t[0]^=r?255:128;for(let i=1;i<t.length;++i)t[i]^=r?255:0;return t}Ft(e){let t=255&e;t===0?(this.Ut(0),this.Ut(255)):t===255?(this.Ut(255),this.Ut(0)):this.Ut(t)}Ot(e){let t=255&e;t===0?(this.Gt(0),this.Gt(255)):t===255?(this.Gt(255),this.Gt(0)):this.Gt(e)}Mt(){this.Ut(0),this.Ut(1)}Nt(){this.Gt(0),this.Gt(1)}Ut(e){this.Qt(1),this.buffer[this.position++]=e}Gt(e){this.Qt(1),this.buffer[this.position++]=~e}Qt(e){let t=e+this.position;if(t<=this.buffer.length)return;let r=2*this.buffer.length;r<t&&(r=t);let i=new Uint8Array(r);i.set(this.buffer),this.buffer=i}},$u=class{constructor(e){this.jt=e}gt(e){this.jt.Ct(e)}Rt(e){this.jt.Lt(e)}At(e){this.jt.kt(e)}Et(){this.jt.$t()}},Bu=class{constructor(e){this.jt=e}gt(e){this.jt.xt(e)}Rt(e){this.jt.Bt(e)}At(e){this.jt.Kt(e)}Et(){this.jt.Wt()}},En=class{constructor(){this.jt=new Uu,this.Ht=new $u(this.jt),this.Jt=new Bu(this.jt)}seed(e){this.jt.seed(e)}Yt(e){return e===0?this.Ht:this.Jt}zt(){return this.jt.zt()}reset(){this.jt.reset()}};var bn=class n{constructor(e,t,r,i){this.indexId=e,this.documentKey=t,this.arrayValue=r,this.directionalValue=i}Zt(){let e=this.directionalValue.length,t=e===0||this.directionalValue[e-1]===255?e+1:e,r=new Uint8Array(t);return r.set(this.directionalValue,0),t!==e?r.set([0],this.directionalValue.length):++r[r.length-1],new n(this.indexId,this.documentKey,this.arrayValue,r)}};function jt(n,e){let t=n.indexId-e.indexId;return t!==0?t:(t=Ep(n.arrayValue,e.arrayValue),t!==0?t:(t=Ep(n.directionalValue,e.directionalValue),t!==0?t:j.comparator(n.documentKey,e.documentKey)))}function Ep(n,e){for(let t=0;t<n.length&&t<e.length;++t){let r=n[t]-e[t];if(r!==0)return r}return n.length-e.length}var wo=class{constructor(e){this.Xt=new ce((t,r)=>Te.comparator(t.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.en=e.orderBy,this.tn=[];for(let t of e.filters){let r=t;r.isInequality()?this.Xt=this.Xt.add(r):this.tn.push(r)}}get nn(){return this.Xt.size>1}rn(e){if(K(e.collectionGroup===this.collectionId),this.nn)return!1;let t=au(e);if(t!==void 0&&!this.sn(t))return!1;let r=vn(e),i=new Set,s=0,o=0;for(;s<r.length&&this.sn(r[s]);++s)i=i.add(r[s].fieldPath.canonicalString());if(s===r.length)return!0;if(this.Xt.size>0){let c=this.Xt.getIterator().getNext();if(!i.has(c.field.canonicalString())){let u=r[s];if(!this.on(c,u)||!this._n(this.en[o++],u))return!1}++s}for(;s<r.length;++s){let c=r[s];if(o>=this.en.length||!this._n(this.en[o++],c))return!1}return!0}an(){if(this.nn)return null;let e=new ce(Te.comparator),t=[];for(let r of this.tn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")t.push(new dr(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),t.push(new dr(r.field,0))}for(let r of this.en)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),t.push(new dr(r.field,r.dir==="asc"?0:1)));return new yr(yr.UNKNOWN_ID,this.collectionId,t,Pi.empty())}sn(e){for(let t of this.tn)if(this.on(t,e))return!0;return!1}on(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let r=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===r}_n(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};function Fm(n){var e,t;if(K(n instanceof Z||n instanceof se),n instanceof Z){if(n instanceof ao){let i=((t=(e=n.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map(s=>Z.create(n.field,"==",s)))||[];return se.create(i,"or")}return n}let r=n.filters.map(i=>Fm(i));return se.create(r,n.op)}function Uw(n){if(n.getFilters().length===0)return[];let e=zu(Fm(n));return K(Um(e)),qu(e)||ju(e)?[e]:e.getFilters()}function qu(n){return n instanceof Z}function ju(n){return n instanceof se&&Yl(n)}function Um(n){return qu(n)||ju(n)||function(t){if(t instanceof se&&mu(t)){for(let r of t.getFilters())if(!qu(r)&&!ju(r))return!1;return!0}return!1}(n)}function zu(n){if(K(n instanceof Z||n instanceof se),n instanceof Z)return n;if(n.filters.length===1)return zu(n.filters[0]);let e=n.filters.map(r=>zu(r)),t=se.create(e,n.op);return t=Io(t),Um(t)?t:(K(t instanceof se),K(Er(t)),K(t.filters.length>1),t.filters.reduce((r,i)=>th(r,i)))}function th(n,e){let t;return K(n instanceof Z||n instanceof se),K(e instanceof Z||e instanceof se),t=n instanceof Z?e instanceof Z?function(i,s){return se.create([i,s],"and")}(n,e):bp(n,e):e instanceof Z?bp(e,n):function(i,s){if(K(i.filters.length>0&&s.filters.length>0),Er(i)&&Er(s))return am(i,s.getFilters());let o=mu(i)?i:s,c=mu(i)?s:i,u=o.filters.map(h=>th(h,c));return se.create(u,"or")}(n,e),Io(t)}function bp(n,e){if(Er(e))return am(e,n.getFilters());{let t=e.filters.map(r=>th(n,r));return se.create(t,"or")}}function Io(n){if(K(n instanceof Z||n instanceof se),n instanceof Z)return n;let e=n.getFilters();if(e.length===1)return Io(e[0]);if(sm(n))return n;let t=e.map(i=>Io(i)),r=[];return t.forEach(i=>{i instanceof Z?r.push(i):i instanceof se&&(i.op===n.op?r.push(...i.filters):r.push(i))}),r.length===1?r[0]:se.create(r,n.op)}var Gu=class{constructor(){this.un=new Fi}addToCollectionParentIndex(e,t){return this.un.add(t),C.resolve()}getCollectionParents(e,t){return C.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return C.resolve()}deleteFieldIndex(e,t){return C.resolve()}deleteAllFieldIndexes(e){return C.resolve()}createTargetIndexes(e,t){return C.resolve()}getDocumentsMatchingTarget(e,t){return C.resolve(null)}getIndexType(e,t){return C.resolve(0)}getFieldIndexes(e,t){return C.resolve([])}getNextCollectionGroupToUpdate(e){return C.resolve(null)}getMinOffset(e,t){return C.resolve(ot.min())}getMinOffsetFromCollectionGroup(e,t){return C.resolve(ot.min())}updateCollectionGroup(e,t,r){return C.resolve()}updateIndexEntries(e,t){return C.resolve()}},Fi=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new ce(ae.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new ce(ae.comparator)).toArray()}};var zs=new Uint8Array(0),Ku=class{constructor(e,t){this.databaseId=t,this.cn=new Fi,this.ln=new It(r=>kn(r),(r,i)=>Qi(r,i)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.cn.has(t)){let r=t.lastSegment(),i=t.popLast();e.addOnCommittedListener(()=>{this.cn.add(t)});let s={collectionId:r,parent:qe(i)};return Tp(e).put(s)}return C.resolve()}getCollectionParents(e,t){let r=[],i=IDBKeyRange.bound([t,""],[Gp(t),""],!1,!0);return Tp(e).U(i).next(s=>{for(let o of s){if(o.collectionId!==t)break;r.push(yt(o.parent))}return r})}addFieldIndex(e,t){let r=yi(e),i=function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map(u=>[u.fieldPath.canonicalString(),u.kind])}}(t);delete i.indexId;let s=r.add(i);if(t.indexState){let o=ir(e);return s.next(c=>{o.put(_p(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return s.next()}deleteFieldIndex(e,t){let r=yi(e),i=ir(e),s=rr(e);return r.delete(t.indexId).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=yi(e),r=rr(e),i=ir(e);return t.j().next(()=>r.j()).next(()=>i.j())}createTargetIndexes(e,t){return C.forEach(this.hn(t),r=>this.getIndexType(e,r).next(i=>{if(i===0||i===1){let s=new wo(r).an();if(s!=null)return this.addFieldIndex(e,s)}}))}getDocumentsMatchingTarget(e,t){let r=rr(e),i=!0,s=new Map;return C.forEach(this.hn(t),o=>this.Pn(e,o).next(c=>{i&&(i=!!c),s.set(o,c)})).next(()=>{if(i){let o=Y(),c=[];return C.forEach(s,(u,h)=>{L("IndexedDbIndexManager",`Using index ${function(F){return`id=${F.indexId}|cg=${F.collectionGroup}|f=${F.fields.map($=>`${$.fieldPath}:${$.kind}`).join(",")}`}(u)} to execute ${kn(t)}`);let f=function(F,$){let D=au($);if(D===void 0)return null;for(let N of uo(F,D.fieldPath))switch(N.op){case"array-contains-any":return N.value.arrayValue.values||[];case"array-contains":return[N.value]}return null}(h,u),m=function(F,$){let D=new Map;for(let N of vn($))for(let w of uo(F,N.fieldPath))switch(w.op){case"==":case"in":D.set(N.fieldPath.canonicalString(),w.value);break;case"not-in":case"!=":return D.set(N.fieldPath.canonicalString(),w.value),Array.from(D.values())}return null}(h,u),v=function(F,$){let D=[],N=!0;for(let w of vn($)){let p=w.kind===0?rp(F,w.fieldPath,F.startAt):ip(F,w.fieldPath,F.startAt);D.push(p.value),N&&(N=p.inclusive)}return new Jt(D,N)}(h,u),b=function(F,$){let D=[],N=!0;for(let w of vn($)){let p=w.kind===0?ip(F,w.fieldPath,F.endAt):rp(F,w.fieldPath,F.endAt);D.push(p.value),N&&(N=p.inclusive)}return new Jt(D,N)}(h,u),R=this.In(u,h,v),P=this.In(u,h,b),S=this.Tn(u,h,m),V=this.En(u.indexId,f,R,v.inclusive,P,b.inclusive,S);return C.forEach(V,M=>r.G(M,t.limit).next(F=>{F.forEach($=>{let D=j.fromSegments($.documentKey);o.has(D)||(o=o.add(D),c.push(D))})}))}).next(()=>c)}return C.resolve(null)})}hn(e){let t=this.ln.get(e);return t||(e.filters.length===0?t=[e]:t=Uw(se.create(e.filters,"and")).map(r=>Tu(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.ln.set(e,t),t)}En(e,t,r,i,s,o,c){let u=(t!=null?t.length:1)*Math.max(r.length,s.length),h=u/(t!=null?t.length:1),f=[];for(let m=0;m<u;++m){let v=t?this.dn(t[m/h]):zs,b=this.An(e,v,r[m%h],i),R=this.Rn(e,v,s[m%h],o),P=c.map(S=>this.An(e,v,S,!0));f.push(...this.createRange(b,R,P))}return f}An(e,t,r,i){let s=new bn(e,j.empty(),t,r);return i?s:s.Zt()}Rn(e,t,r,i){let s=new bn(e,j.empty(),t,r);return i?s.Zt():s}Pn(e,t){let r=new wo(t),i=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,i).next(s=>{let o=null;for(let c of s)r.rn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o})}getIndexType(e,t){let r=2,i=this.hn(t);return C.forEach(i,s=>this.Pn(e,s).next(o=>{o?r!==0&&o.fields.length<function(u){let h=new ce(Te.comparator),f=!1;for(let m of u.filters)for(let v of m.getFlattenedFilters())v.field.isKeyField()||(v.op==="array-contains"||v.op==="array-contains-any"?f=!0:h=h.add(v.field));for(let m of u.orderBy)m.field.isKeyField()||(h=h.add(m.field));return h.size+(f?1:0)}(s)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(t)&&i.length>1&&r===2?1:r)}Vn(e,t){let r=new En;for(let i of vn(e)){let s=t.data.field(i.fieldPath);if(s==null)return null;let o=r.Yt(i.kind);kt.vt.It(s,o)}return r.zt()}dn(e){let t=new En;return kt.vt.It(e,t.Yt(0)),t.zt()}mn(e,t){let r=new En;return kt.vt.It(Jl(this.databaseId,t),r.Yt(function(s){let o=vn(s);return o.length===0?0:o[o.length-1].kind}(e))),r.zt()}Tn(e,t,r){if(r===null)return[];let i=[];i.push(new En);let s=0;for(let o of vn(e)){let c=r[s++];for(let u of i)if(this.fn(t,o.fieldPath)&&Ni(c))i=this.gn(i,o,c);else{let h=u.Yt(o.kind);kt.vt.It(c,h)}}return this.pn(i)}In(e,t,r){return this.Tn(e,t,r.position)}pn(e){let t=[];for(let r=0;r<e.length;++r)t[r]=e[r].zt();return t}gn(e,t,r){let i=[...e],s=[];for(let o of r.arrayValue.values||[])for(let c of i){let u=new En;u.seed(c.zt()),kt.vt.It(o,u.Yt(t.kind)),s.push(u)}return s}fn(e,t){return!!e.filters.find(r=>r instanceof Z&&r.field.isEqual(t)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,t){let r=yi(e),i=ir(e);return(t?r.U("collectionGroupIndex",IDBKeyRange.bound(t,t)):r.U()).next(s=>{let o=[];return C.forEach(s,c=>i.get([c.indexId,this.uid]).next(u=>{o.push(function(f,m){let v=m?new Pi(m.sequenceNumber,new ot(On(m.readTime),new j(yt(m.documentKey)),m.largestBatchId)):Pi.empty(),b=f.fields.map(([R,P])=>new dr(Te.fromServerFormat(R),P));return new yr(f.indexId,f.collectionGroup,b,v)}(c,u))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((r,i)=>{let s=r.indexState.sequenceNumber-i.indexState.sequenceNumber;return s!==0?s:J(r.collectionGroup,i.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,r){let i=yi(e),s=ir(e);return this.yn(e).next(o=>i.U("collectionGroupIndex",IDBKeyRange.bound(t,t)).next(c=>C.forEach(c,u=>s.put(_p(u.indexId,this.uid,o,r)))))}updateIndexEntries(e,t){let r=new Map;return C.forEach(t,(i,s)=>{let o=r.get(i.collectionGroup);return(o?C.resolve(o):this.getFieldIndexes(e,i.collectionGroup)).next(c=>(r.set(i.collectionGroup,c),C.forEach(c,u=>this.wn(e,i,u).next(h=>{let f=this.Sn(s,u);return h.isEqual(f)?C.resolve():this.bn(e,s,u,h,f)}))))})}Dn(e,t,r,i){return rr(e).put({indexId:i.indexId,uid:this.uid,arrayValue:i.arrayValue,directionalValue:i.directionalValue,orderedDocumentKey:this.mn(r,t.key),documentKey:t.key.path.toArray()})}vn(e,t,r,i){return rr(e).delete([i.indexId,this.uid,i.arrayValue,i.directionalValue,this.mn(r,t.key),t.key.path.toArray()])}wn(e,t,r){let i=rr(e),s=new ce(jt);return i.J({index:"documentKeyIndex",range:IDBKeyRange.only([r.indexId,this.uid,this.mn(r,t)])},(o,c)=>{s=s.add(new bn(r.indexId,t,c.arrayValue,c.directionalValue))}).next(()=>s)}Sn(e,t){let r=new ce(jt),i=this.Vn(t,e);if(i==null)return r;let s=au(t);if(s!=null){let o=e.data.field(s.fieldPath);if(Ni(o))for(let c of o.arrayValue.values||[])r=r.add(new bn(t.indexId,e.key,this.dn(c),i))}else r=r.add(new bn(t.indexId,e.key,zs,i));return r}bn(e,t,r,i,s){L("IndexedDbIndexManager","Updating index entries for document '%s'",t.key);let o=[];return function(u,h,f,m,v){let b=u.getIterator(),R=h.getIterator(),P=nr(b),S=nr(R);for(;P||S;){let V=!1,M=!1;if(P&&S){let F=f(P,S);F<0?M=!0:F>0&&(V=!0)}else P!=null?M=!0:V=!0;V?(m(S),S=nr(R)):M?(v(P),P=nr(b)):(P=nr(b),S=nr(R))}}(i,s,jt,c=>{o.push(this.Dn(e,t,r,c))},c=>{o.push(this.vn(e,t,r,c))}),C.waitFor(o)}yn(e){let t=1;return ir(e).J({index:"sequenceNumberIndex",reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,i,s)=>{s.done(),t=i.sequenceNumber+1}).next(()=>t)}createRange(e,t,r){r=r.sort((o,c)=>jt(o,c)).filter((o,c,u)=>!c||jt(o,u[c-1])!==0);let i=[];i.push(e);for(let o of r){let c=jt(o,e),u=jt(o,t);if(c===0)i[0]=e.Zt();else if(c>0&&u<0)i.push(o),i.push(o.Zt());else if(u>0)break}i.push(t);let s=[];for(let o=0;o<i.length;o+=2){if(this.Cn(i[o],i[o+1]))return[];let c=[i[o].indexId,this.uid,i[o].arrayValue,i[o].directionalValue,zs,[]],u=[i[o+1].indexId,this.uid,i[o+1].arrayValue,i[o+1].directionalValue,zs,[]];s.push(IDBKeyRange.bound(c,u))}return s}Cn(e,t){return jt(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Ap)}getMinOffset(e,t){return C.mapArray(this.hn(t),r=>this.Pn(e,r).next(i=>i||G())).next(Ap)}};function Tp(n){return Ae(n,"collectionParents")}function rr(n){return Ae(n,"indexEntries")}function yi(n){return Ae(n,"indexConfiguration")}function ir(n){return Ae(n,"indexState")}function Ap(n){K(n.length!==0);let e=n[0].indexState.offset,t=e.largestBatchId;for(let r=1;r<n.length;r++){let i=n[r].indexState.offset;Gl(i,e)<0&&(e=i),t<i.largestBatchId&&(t=i.largestBatchId)}return new ot(e.readTime,e.documentKey,t)}var Sp={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},st=class n{constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}};function $m(n,e,t){let r=n.store("mutations"),i=n.store("documentMutations"),s=[],o=IDBKeyRange.only(t.batchId),c=0,u=r.J({range:o},(f,m,v)=>(c++,v.delete()));s.push(u.next(()=>{K(c===1)}));let h=[];for(let f of t.mutations){let m=Yp(e,f.key.path,t.batchId);s.push(i.delete(m)),h.push(f.key)}return C.waitFor(s).next(()=>h)}function Eo(n){if(!n)return 0;let e;if(n.document)e=n.document;else if(n.unknownDocument)e=n.unknownDocument;else{if(!n.noDocument)throw G();e=n.noDocument}return JSON.stringify(e).length}st.DEFAULT_COLLECTION_PERCENTILE=10,st.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,st.DEFAULT=new st(41943040,st.DEFAULT_COLLECTION_PERCENTILE,st.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),st.DISABLED=new st(-1,0,0);var bo=class n{constructor(e,t,r,i){this.userId=e,this.serializer=t,this.indexManager=r,this.referenceDelegate=i,this.Fn={}}static lt(e,t,r,i){K(e.uid!=="");let s=e.isAuthenticated()?e.uid:"";return new n(s,t,r,i)}checkEmpty(e){let t=!0,r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return zt(e).J({index:"userMutationsIndex",range:r},(i,s,o)=>{t=!1,o.done()}).next(()=>t)}addMutationBatch(e,t,r,i){let s=lr(e),o=zt(e);return o.add({}).next(c=>{K(typeof c=="number");let u=new Oi(c,t,r,i),h=function(b,R,P){let S=P.baseMutations.map(M=>go(b.ct,M)),V=P.mutations.map(M=>go(b.ct,M));return{userId:R,batchId:P.batchId,localWriteTimeMs:P.localWriteTime.toMillis(),baseMutations:S,mutations:V}}(this.serializer,this.userId,u),f=[],m=new ce((v,b)=>J(v.canonicalString(),b.canonicalString()));for(let v of i){let b=Yp(this.userId,v.key.path,c);m=m.add(v.key.path.popLast()),f.push(o.put(h)),f.push(s.put(b,Bv))}return m.forEach(v=>{f.push(this.indexManager.addToCollectionParentIndex(e,v))}),e.addOnCommittedListener(()=>{this.Fn[c]=u.keys()}),C.waitFor(f).next(()=>u)})}lookupMutationBatch(e,t){return zt(e).get(t).next(r=>r?(K(r.userId===this.userId),In(this.serializer,r)):null)}Mn(e,t){return this.Fn[t]?C.resolve(this.Fn[t]):this.lookupMutationBatch(e,t).next(r=>{if(r){let i=r.keys();return this.Fn[t]=i,i}return null})}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=IDBKeyRange.lowerBound([this.userId,r]),s=null;return zt(e).J({index:"userMutationsIndex",range:i},(o,c,u)=>{c.userId===this.userId&&(K(c.batchId>=r),s=In(this.serializer,c)),u.done()}).next(()=>s)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]),r=-1;return zt(e).J({index:"userMutationsIndex",range:t,reverse:!0},(i,s,o)=>{r=s.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,-1],[this.userId,Number.POSITIVE_INFINITY]);return zt(e).U("userMutationsIndex",t).next(r=>r.map(i=>In(this.serializer,i)))}getAllMutationBatchesAffectingDocumentKey(e,t){let r=Hs(this.userId,t.path),i=IDBKeyRange.lowerBound(r),s=[];return lr(e).J({range:i},(o,c,u)=>{let[h,f,m]=o,v=yt(f);if(h===this.userId&&t.path.isEqual(v))return zt(e).get(m).next(b=>{if(!b)throw G();K(b.userId===this.userId),s.push(In(this.serializer,b))});u.done()}).next(()=>s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new ce(J),i=[];return t.forEach(s=>{let o=Hs(this.userId,s.path),c=IDBKeyRange.lowerBound(o),u=lr(e).J({range:c},(h,f,m)=>{let[v,b,R]=h,P=yt(b);v===this.userId&&s.path.isEqual(P)?r=r.add(R):m.done()});i.push(u)}),C.waitFor(i).next(()=>this.xn(e,r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=Hs(this.userId,r),o=IDBKeyRange.lowerBound(s),c=new ce(J);return lr(e).J({range:o},(u,h,f)=>{let[m,v,b]=u,R=yt(v);m===this.userId&&r.isPrefixOf(R)?R.length===i&&(c=c.add(b)):f.done()}).next(()=>this.xn(e,c))}xn(e,t){let r=[],i=[];return t.forEach(s=>{i.push(zt(e).get(s).next(o=>{if(o===null)throw G();K(o.userId===this.userId),r.push(In(this.serializer,o))}))}),C.waitFor(i).next(()=>r)}removeMutationBatch(e,t){return $m(e._e,this.userId,t).next(r=>(e.addOnCommittedListener(()=>{this.On(t.batchId)}),C.forEach(r,i=>this.referenceDelegate.markPotentiallyOrphaned(e,i))))}On(e){delete this.Fn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return C.resolve();let r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),i=[];return lr(e).J({range:r},(s,o,c)=>{if(s[0]===this.userId){let u=yt(s[1]);i.push(u)}else c.done()}).next(()=>{K(i.length===0)})})}containsKey(e,t){return Bm(e,this.userId,t)}Nn(e){return qm(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:-1,lastStreamToken:""})}};function Bm(n,e,t){let r=Hs(e,t.path),i=r[1],s=IDBKeyRange.lowerBound(r),o=!1;return lr(n).J({range:s,H:!0},(c,u,h)=>{let[f,m,v]=c;f===e&&m===i&&(o=!0),h.done()}).next(()=>o)}function zt(n){return Ae(n,"mutations")}function lr(n){return Ae(n,"documentMutations")}function qm(n){return Ae(n,"mutationQueues")}var Cr=class n{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new n(0)}static kn(){return new n(-1)}};var Wu=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.qn(e).next(t=>{let r=new Cr(t.highestTargetId);return t.highestTargetId=r.next(),this.Qn(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.qn(e).next(t=>H.fromTimestamp(new ye(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.qn(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,r){return this.qn(e).next(i=>(i.highestListenSequenceNumber=t,r&&(i.lastRemoteSnapshotVersion=r.toTimestamp()),t>i.highestListenSequenceNumber&&(i.highestListenSequenceNumber=t),this.Qn(e,i)))}addTargetData(e,t){return this.Kn(e,t).next(()=>this.qn(e).next(r=>(r.targetCount+=1,this.$n(t,r),this.Qn(e,r))))}updateTargetData(e,t){return this.Kn(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>sr(e).delete(t.targetId)).next(()=>this.qn(e)).next(r=>(K(r.targetCount>0),r.targetCount-=1,this.Qn(e,r)))}removeTargets(e,t,r){let i=0,s=[];return sr(e).J((o,c)=>{let u=Ii(c);u.sequenceNumber<=t&&r.get(u.targetId)===null&&(i++,s.push(this.removeTargetData(e,u)))}).next(()=>C.waitFor(s)).next(()=>i)}forEachTarget(e,t){return sr(e).J((r,i)=>{let s=Ii(i);t(s)})}qn(e){return Rp(e).get("targetGlobalKey").next(t=>(K(t!==null),t))}Qn(e,t){return Rp(e).put("targetGlobalKey",t)}Kn(e,t){return sr(e).put(Lm(this.serializer,t))}$n(e,t){let r=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,r=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.qn(e).next(t=>t.targetCount)}getTargetData(e,t){let r=kn(t),i=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]),s=null;return sr(e).J({range:i,index:"queryTargetsIndex"},(o,c,u)=>{let h=Ii(c);Qi(t,h.target)&&(s=h,u.done())}).next(()=>s)}addMatchingKeys(e,t,r){let i=[],s=Gt(e);return t.forEach(o=>{let c=qe(o.path);i.push(s.put({targetId:r,path:c})),i.push(this.referenceDelegate.addReference(e,r,o))}),C.waitFor(i)}removeMatchingKeys(e,t,r){let i=Gt(e);return C.forEach(t,s=>{let o=qe(s.path);return C.waitFor([i.delete([r,o]),this.referenceDelegate.removeReference(e,r,s)])})}removeMatchingKeysForTargetId(e,t){let r=Gt(e),i=IDBKeyRange.bound([t],[t+1],!1,!0);return r.delete(i)}getMatchingKeysForTargetId(e,t){let r=IDBKeyRange.bound([t],[t+1],!1,!0),i=Gt(e),s=Y();return i.J({range:r,H:!0},(o,c,u)=>{let h=yt(o[1]),f=new j(h);s=s.add(f)}).next(()=>s)}containsKey(e,t){let r=qe(t.path),i=IDBKeyRange.bound([r],[Gp(r)],!1,!0),s=0;return Gt(e).J({index:"documentTargetsIndex",H:!0,range:i},([o,c],u,h)=>{o!==0&&(s++,h.done())}).next(()=>s>0)}ot(e,t){return sr(e).get(t).next(r=>r?Ii(r):null)}};function sr(n){return Ae(n,"targets")}function Rp(n){return Ae(n,"targetGlobal")}function Gt(n){return Ae(n,"targetDocuments")}function Pp([n,e],[t,r]){let i=J(n,t);return i===0?J(e,r):i}var Hu=class{constructor(e){this.Un=e,this.buffer=new ce(Pp),this.Wn=0}Gn(){return++this.Wn}zn(e){let t=[e,this.Gn()];if(this.buffer.size<this.Un)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();Pp(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},Qu=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.jn=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Hn(6e4)}stop(){this.jn&&(this.jn.cancel(),this.jn=null)}get started(){return this.jn!==null}Hn(e){L("LruGarbageCollector",`Garbage collection scheduled in ${e}ms`),this.jn=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.jn=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){nn(t)?L("LruGarbageCollector","Ignoring IndexedDB error during garbage collection: ",t):await tn(t)}await this.Hn(3e5)})}},Ju=class{constructor(e,t){this.Jn=e,this.params=t}calculateTargetCount(e,t){return this.Jn.Yn(e).next(r=>Math.floor(t/100*r))}nthSequenceNumber(e,t){if(t===0)return C.resolve(Fe.oe);let r=new Hu(t);return this.Jn.forEachTarget(e,i=>r.zn(i.sequenceNumber)).next(()=>this.Jn.Zn(e,i=>r.zn(i))).next(()=>r.maxValue)}removeTargets(e,t,r){return this.Jn.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Jn.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(L("LruGarbageCollector","Garbage collection skipped; disabled"),C.resolve(Sp)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(L("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Sp):this.Xn(e,t))}getCacheSize(e){return this.Jn.getCacheSize(e)}Xn(e,t){let r,i,s,o,c,u,h,f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(m=>(m>this.params.maximumSequenceNumbersToCollect?(L("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),i=this.params.maximumSequenceNumbersToCollect):i=m,o=Date.now(),this.nthSequenceNumber(e,i))).next(m=>(r=m,c=Date.now(),this.removeTargets(e,r,t))).next(m=>(s=m,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(m=>(h=Date.now(),or()<=X.DEBUG&&L("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${i} in `+(c-o)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${m} documents in `+(h-u)+`ms
Total Duration: ${h-f}ms`),C.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:m})))}};function $w(n,e){return new Ju(n,e)}var Yu=class{constructor(e,t){this.db=e,this.garbageCollector=$w(this,t)}Yn(e){let t=this.er(e);return this.db.getTargetCache().getTargetCount(e).next(r=>t.next(i=>r+i))}er(e){let t=0;return this.Zn(e,r=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Zn(e,t){return this.tr(e,(r,i)=>t(i))}addReference(e,t,r){return Gs(e,r)}removeReference(e,t,r){return Gs(e,r)}removeTargets(e,t,r){return this.db.getTargetCache().removeTargets(e,t,r)}markPotentiallyOrphaned(e,t){return Gs(e,t)}nr(e,t){return function(i,s){let o=!1;return qm(i).Y(c=>Bm(i,c,s).next(u=>(u&&(o=!0),C.resolve(!u)))).next(()=>o)}(e,t)}removeOrphanedDocuments(e,t){let r=this.db.getRemoteDocumentCache().newChangeBuffer(),i=[],s=0;return this.tr(e,(o,c)=>{if(c<=t){let u=this.nr(e,o).next(h=>{if(!h)return s++,r.getEntry(e,o).next(()=>(r.removeEntry(o,H.min()),Gt(e).delete(function(m){return[0,qe(m.path)]}(o))))});i.push(u)}}).next(()=>C.waitFor(i)).next(()=>r.apply(e)).next(()=>s)}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,t){return Gs(e,t)}tr(e,t){let r=Gt(e),i,s=Fe.oe;return r.J({index:"documentTargetsIndex"},([o,c],{path:u,sequenceNumber:h})=>{o===0?(s!==Fe.oe&&t(new j(yt(i)),s),s=h,i=u):s=Fe.oe}).next(()=>{s!==Fe.oe&&t(new j(yt(i)),s)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function Gs(n,e){return Gt(n).put(function(r,i){return{targetId:0,path:qe(r.path),sequenceNumber:i}}(e,n.currentSequenceNumber))}var To=class{constructor(){this.changes=new It(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,ke.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?C.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var Xu=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,r){return _n(e).put(r)}removeEntry(e,t,r){return _n(e).delete(function(s,o){let c=s.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],_o(o),c[c.length-1]]}(t,r))}updateMetadata(e,t){return this.getMetadata(e).next(r=>(r.byteSize+=t,this.rr(e,r)))}getEntry(e,t){let r=ke.newInvalidDocument(t);return _n(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(_i(t))},(i,s)=>{r=this.ir(t,s)}).next(()=>r)}sr(e,t){let r={size:0,document:ke.newInvalidDocument(t)};return _n(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(_i(t))},(i,s)=>{r={document:this.ir(t,s),size:Eo(s)}}).next(()=>r)}getEntries(e,t){let r=Ze();return this._r(e,t,(i,s)=>{let o=this.ir(i,s);r=r.insert(i,o)}).next(()=>r)}ar(e,t){let r=Ze(),i=new le(j.comparator);return this._r(e,t,(s,o)=>{let c=this.ir(s,o);r=r.insert(s,c),i=i.insert(s,Eo(o))}).next(()=>({documents:r,ur:i}))}_r(e,t,r){if(t.isEmpty())return C.resolve();let i=new ce(Dp);t.forEach(u=>i=i.add(u));let s=IDBKeyRange.bound(_i(i.first()),_i(i.last())),o=i.getIterator(),c=o.getNext();return _n(e).J({index:"documentKeyIndex",range:s},(u,h,f)=>{let m=j.fromSegments([...h.prefixPath,h.collectionGroup,h.documentId]);for(;c&&Dp(c,m)<0;)r(c,null),c=o.getNext();c&&c.isEqual(m)&&(r(c,h),c=o.hasNext()?o.getNext():null),c?f.$(_i(c)):f.done()}).next(()=>{for(;c;)r(c,null),c=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,t,r,i,s){let o=t.path,c=[o.popLast().toArray(),o.lastSegment(),_o(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],u=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return _n(e).U(IDBKeyRange.bound(c,u,!0)).next(h=>{s==null||s.incrementDocumentReadCount(h.length);let f=Ze();for(let m of h){let v=this.ir(j.fromSegments(m.prefixPath.concat(m.collectionGroup,m.documentId)),m);v.isFoundDocument()&&(Yi(t,v)||i.has(v.key))&&(f=f.insert(v.key,v))}return f})}getAllFromCollectionGroup(e,t,r,i){let s=Ze(),o=kp(t,r),c=kp(t,ot.max());return _n(e).J({index:"collectionGroupIndex",range:IDBKeyRange.bound(o,c,!0)},(u,h,f)=>{let m=this.ir(j.fromSegments(h.prefixPath.concat(h.collectionGroup,h.documentId)),h);s=s.insert(m.key,m),s.size===i&&f.done()}).next(()=>s)}newChangeBuffer(e){return new Zu(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Cp(e).get("remoteDocumentGlobalKey").next(t=>(K(!!t),t))}rr(e,t){return Cp(e).put("remoteDocumentGlobalKey",t)}ir(e,t){if(t){let r=Mw(this.serializer,t);if(!(r.isNoDocument()&&r.version.isEqual(H.min())))return r}return ke.newInvalidDocument(e)}};function jm(n){return new Xu(n)}var Zu=class extends To{constructor(e,t){super(),this.cr=e,this.trackRemovals=t,this.lr=new It(r=>r.toString(),(r,i)=>r.isEqual(i))}applyChanges(e){let t=[],r=0,i=new ce((s,o)=>J(s.canonicalString(),o.canonicalString()));return this.changes.forEach((s,o)=>{let c=this.lr.get(s);if(t.push(this.cr.removeEntry(e,s,c.readTime)),o.isValidDocument()){let u=gp(this.cr.serializer,o);i=i.add(s.path.popLast());let h=Eo(u);r+=h-c.size,t.push(this.cr.addEntry(e,s,u))}else if(r-=c.size,this.trackRemovals){let u=gp(this.cr.serializer,o.convertToNoDocument(H.min()));t.push(this.cr.addEntry(e,s,u))}}),i.forEach(s=>{t.push(this.cr.indexManager.addToCollectionParentIndex(e,s))}),t.push(this.cr.updateMetadata(e,r)),C.waitFor(t)}getFromCache(e,t){return this.cr.sr(e,t).next(r=>(this.lr.set(t,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,t){return this.cr.ar(e,t).next(({documents:r,ur:i})=>(i.forEach((s,o)=>{this.lr.set(s,{size:o,readTime:r.get(s).readTime})}),r))}};function Cp(n){return Ae(n,"remoteDocumentGlobal")}function _n(n){return Ae(n,"remoteDocumentsV14")}function _i(n){let e=n.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function kp(n,e){let t=e.documentKey.path.toArray();return[n,_o(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function Dp(n,e){let t=n.path.toArray(),r=e.path.toArray(),i=0;for(let s=0;s<t.length-2&&s<r.length-2;++s)if(i=J(t[s],r[s]),i)return i;return i=J(t.length,r.length),i||(i=J(t[t.length-2],r[r.length-2]),i||J(t[t.length-1],r[r.length-1]))}var el=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Ao=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(r!==null&&Ai(r.mutation,i,dt.empty(),ye.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,Y()).next(()=>r))}getLocalViewOfDocuments(e,t,r=Y()){let i=_t();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,r).next(s=>{let o=wi();return s.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let r=_t();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,Y()))}populateOverlays(e,t,r){let i=[];return r.forEach(s=>{t.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,r,i){let s=Ze(),o=Ti(),c=function(){return Ti()}();return t.forEach((u,h)=>{let f=r.get(h.key);i.has(h.key)&&(f===void 0||f.mutation instanceof Et)?s=s.insert(h.key,h):f!==void 0?(o.set(h.key,f.mutation.getFieldMask()),Ai(f.mutation,h,f.mutation.getFieldMask(),ye.now())):o.set(h.key,dt.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((h,f)=>o.set(h,f)),t.forEach((h,f)=>{var m;return c.set(h,new el(f,(m=o.get(h))!==null&&m!==void 0?m:null))}),c))}recalculateAndSaveOverlays(e,t){let r=Ti(),i=new le((o,c)=>o-c),s=Y();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let h=t.get(u);if(h===null)return;let f=r.get(u)||dt.empty();f=c.applyToLocalView(h,f),r.set(u,f);let m=(i.get(c.batchId)||Y()).add(u);i=i.insert(c.batchId,m)})}).next(()=>{let o=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,f=u.value,m=gm();f.forEach(v=>{if(!s.has(v)){let b=Em(t.get(v),r.get(v));b!==null&&m.set(v,b),s=s.add(v)}}),o.push(this.documentOverlayCache.saveOverlays(e,h,m))}return C.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,i){return function(o){return j.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):uw(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next(s=>{let o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):C.resolve(_t()),c=-1,u=s;return o.next(h=>C.forEach(h,(f,m)=>(c<m.largestBatchId&&(c=m.largestBatchId),s.get(f)?C.resolve():this.remoteDocumentCache.getEntry(e,f).next(v=>{u=u.insert(f,v)}))).next(()=>this.populateOverlays(e,h,s)).next(()=>this.computeViews(e,u,h,Y())).next(f=>({batchId:c,changes:mm(f)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new j(t)).next(r=>{let i=wi();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,o=wi();return this.indexManager.getCollectionParents(e,s).next(c=>C.forEach(c,u=>{let h=function(m,v){return new br(v,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)}(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next(f=>{f.forEach((m,v)=>{o=o.insert(m,v)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i))).next(o=>{s.forEach((u,h)=>{let f=h.getKey();o.get(f)===null&&(o=o.insert(f,ke.newInvalidDocument(f)))});let c=wi();return o.forEach((u,h)=>{let f=s.get(u);f!==void 0&&Ai(f.mutation,h,dt.empty(),ye.now()),Yi(t,h)&&(c=c.insert(u,h))}),c})}};var tl=class{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return C.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,function(i){return{id:i.id,version:i.version,createTime:je(i.createTime)}}(t)),C.resolve()}getNamedQuery(e,t){return C.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,function(i){return{name:i.name,query:Mm(i.bundledQuery),readTime:je(i.readTime)}}(t)),C.resolve()}};var nl=class{constructor(){this.overlays=new le(j.comparator),this.Ir=new Map}getOverlay(e,t){return C.resolve(this.overlays.get(t))}getOverlays(e,t){let r=_t();return C.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((i,s)=>{this.ht(e,t,s)}),C.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.Ir.get(r);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.Ir.delete(r)),C.resolve()}getOverlaysForCollection(e,t,r){let i=_t(),s=t.length+1,o=new j(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return C.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new le((h,f)=>h-f),o=this.overlays.getIterator();for(;o.hasNext();){let h=o.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let f=s.get(h.largestBatchId);f===null&&(f=_t(),s=s.insert(h.largestBatchId,f)),f.set(h.getKey(),h)}}let c=_t(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((h,f)=>c.set(h,f)),!(c.size()>=i)););return C.resolve(c)}ht(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let o=this.Ir.get(i.largestBatchId).delete(r.key);this.Ir.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Vi(t,r));let s=this.Ir.get(t);s===void 0&&(s=Y(),this.Ir.set(t,s)),this.Ir.set(t,s.add(r.key))}};var rl=class{constructor(){this.sessionToken=Ie.EMPTY_BYTE_STRING}getSessionToken(e){return C.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,C.resolve()}};var Ui=class{constructor(){this.Tr=new ce(ve.Er),this.dr=new ce(ve.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){let r=new ve(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vr(new ve(e,t))}mr(e,t){e.forEach(r=>this.removeReference(r,t))}gr(e){let t=new j(new ae([])),r=new ve(t,e),i=new ve(t,e+1),s=[];return this.dr.forEachInRange([r,i],o=>{this.Vr(o),s.push(o.key)}),s}pr(){this.Tr.forEach(e=>this.Vr(e))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){let t=new j(new ae([])),r=new ve(t,e),i=new ve(t,e+1),s=Y();return this.dr.forEachInRange([r,i],o=>{s=s.add(o.key)}),s}containsKey(e){let t=new ve(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},ve=class{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return j.comparator(e.key,t.key)||J(e.wr,t.wr)}static Ar(e,t){return J(e.wr,t.wr)||j.comparator(e.key,t.key)}};var il=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new ce(ve.Er)}checkEmpty(e){return C.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new Oi(s,t,r,i);this.mutationQueue.push(o);for(let c of i)this.br=this.br.add(new ve(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return C.resolve(o)}lookupMutationBatch(e,t){return C.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.vr(r),s=i<0?0:i;return C.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return C.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return C.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new ve(t,0),i=new ve(t,Number.POSITIVE_INFINITY),s=[];return this.br.forEachInRange([r,i],o=>{let c=this.Dr(o.wr);s.push(c)}),C.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new ce(J);return t.forEach(i=>{let s=new ve(i,0),o=new ve(i,Number.POSITIVE_INFINITY);this.br.forEachInRange([s,o],c=>{r=r.add(c.wr)})}),C.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;j.isDocumentKey(s)||(s=s.child(""));let o=new ve(new j(s),0),c=new ce(J);return this.br.forEachWhile(u=>{let h=u.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.wr)),!0)},o),C.resolve(this.Cr(c))}Cr(e){let t=[];return e.forEach(r=>{let i=this.Dr(r);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){K(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return C.forEach(t.mutations,i=>{let s=new ve(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.br=r})}On(e){}containsKey(e,t){let r=new ve(t,0),i=this.br.firstAfterOrEqual(r);return C.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,C.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){let t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var sl=class{constructor(e){this.Mr=e,this.docs=function(){return new le(j.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,o=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return C.resolve(r?r.document.mutableCopy():ke.newInvalidDocument(t))}getEntries(e,t){let r=Ze();return t.forEach(i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():ke.newInvalidDocument(i))}),C.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=Ze(),o=t.path,c=new j(o.child("")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:f}}=u.getNext();if(!o.isPrefixOf(h.path))break;h.path.length>o.length+1||Gl(Wp(f),r)<=0||(i.has(f.key)||Yi(t,f))&&(s=s.insert(f.key,f.mutableCopy()))}return C.resolve(s)}getAllFromCollectionGroup(e,t,r,i){G()}Or(e,t){return C.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new ol(this)}getSize(e){return C.resolve(this.size)}},ol=class extends To{constructor(e){super(),this.cr=e}applyChanges(e){let t=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?t.push(this.cr.addEntry(e,i)):this.cr.removeEntry(r)}),C.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}};var al=class{constructor(e){this.persistence=e,this.Nr=new It(t=>kn(t),Qi),this.lastRemoteSnapshotVersion=H.min(),this.highestTargetId=0,this.Lr=0,this.Br=new Ui,this.targetCount=0,this.kr=Cr.Bn()}forEachTarget(e,t){return this.Nr.forEach((r,i)=>t(i)),C.resolve()}getLastRemoteSnapshotVersion(e){return C.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return C.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),C.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),C.resolve()}Kn(e){this.Nr.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.kr=new Cr(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,C.resolve()}updateTargetData(e,t){return this.Kn(t),C.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,C.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.Nr.forEach((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Nr.delete(o),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)}),C.waitFor(s).next(()=>i)}getTargetCount(e){return C.resolve(this.targetCount)}getTargetData(e,t){let r=this.Nr.get(t)||null;return C.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),C.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),C.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),C.resolve()}getMatchingKeysForTargetId(e,t){let r=this.Br.yr(t);return C.resolve(r)}containsKey(e,t){return C.resolve(this.Br.containsKey(t))}};var So=class{constructor(e,t){this.qr={},this.overlays={},this.Qr=new Fe(0),this.Kr=!1,this.Kr=!0,this.$r=new rl,this.referenceDelegate=e(this),this.Ur=new al(this),this.indexManager=new Gu,this.remoteDocumentCache=function(i){return new sl(i)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new yo(t),this.Gr=new tl(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new nl,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new il(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){L("MemoryPersistence","Starting transaction:",e);let i=new cl(this.Qr.next());return this.referenceDelegate.zr(),r(i).next(s=>this.referenceDelegate.jr(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Hr(e,t){return C.or(Object.values(this.qr).map(r=>()=>r.containsKey(e,t)))}},cl=class extends no{constructor(e){super(),this.currentSequenceNumber=e}},Ro=class n{constructor(e){this.persistence=e,this.Jr=new Ui,this.Yr=null}static Zr(e){return new n(e)}get Xr(){if(this.Yr)return this.Yr;throw G()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),C.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),C.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),C.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach(i=>this.Xr.add(i.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(i=>{i.forEach(s=>this.Xr.add(s.toString()))}).next(()=>r.removeTargetData(e,t))}zr(){this.Yr=new Set}jr(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return C.forEach(this.Xr,r=>{let i=j.fromPath(r);return this.ei(e,i).next(s=>{s||t.removeEntry(i,H.min())})}).next(()=>(this.Yr=null,t.apply(e)))}updateLimboDocument(e,t){return this.ei(e,t).next(r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())})}Wr(e){return 0}ei(e,t){return C.or([()=>C.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}};var ul=class{constructor(e){this.serializer=e}O(e,t,r,i){let s=new ro("createOrUpgrade",t);r<1&&i>=1&&(function(u){u.createObjectStore("owner")}(e),function(u){u.createObjectStore("mutationQueues",{keyPath:"userId"}),u.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",Wf,{unique:!0}),u.createObjectStore("documentMutations")}(e),xp(e),function(u){u.createObjectStore("remoteDocuments")}(e));let o=C.resolve();return r<3&&i>=3&&(r!==0&&(function(u){u.deleteObjectStore("targetDocuments"),u.deleteObjectStore("targets"),u.deleteObjectStore("targetGlobal")}(e),xp(e)),o=o.next(()=>function(u){let h=u.store("targetGlobal"),f={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:H.min().toTimestamp(),targetCount:0};return h.put("targetGlobalKey",f)}(s))),r<4&&i>=4&&(r!==0&&(o=o.next(()=>function(u,h){return h.store("mutations").U().next(f=>{u.deleteObjectStore("mutations"),u.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",Wf,{unique:!0});let m=h.store("mutations"),v=f.map(b=>m.put(b));return C.waitFor(v)})}(e,s))),o=o.next(()=>{(function(u){u.createObjectStore("clientMetadata",{keyPath:"clientId"})})(e)})),r<5&&i>=5&&(o=o.next(()=>this.ni(s))),r<6&&i>=6&&(o=o.next(()=>(function(u){u.createObjectStore("remoteDocumentGlobal")}(e),this.ri(s)))),r<7&&i>=7&&(o=o.next(()=>this.ii(s))),r<8&&i>=8&&(o=o.next(()=>this.si(e,s))),r<9&&i>=9&&(o=o.next(()=>{(function(u){u.objectStoreNames.contains("remoteDocumentChanges")&&u.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&i>=10&&(o=o.next(()=>this.oi(s))),r<11&&i>=11&&(o=o.next(()=>{(function(u){u.createObjectStore("bundles",{keyPath:"bundleId"})})(e),function(u){u.createObjectStore("namedQueries",{keyPath:"name"})}(e)})),r<12&&i>=12&&(o=o.next(()=>{(function(u){let h=u.createObjectStore("documentOverlays",{keyPath:Zv});h.createIndex("collectionPathOverlayIndex",ew,{unique:!1}),h.createIndex("collectionGroupOverlayIndex",tw,{unique:!1})})(e)})),r<13&&i>=13&&(o=o.next(()=>function(u){let h=u.createObjectStore("remoteDocumentsV14",{keyPath:qv});h.createIndex("documentKeyIndex",jv),h.createIndex("collectionGroupIndex",zv)}(e)).next(()=>this._i(e,s)).next(()=>e.deleteObjectStore("remoteDocuments"))),r<14&&i>=14&&(o=o.next(()=>this.ai(e,s))),r<15&&i>=15&&(o=o.next(()=>function(u){u.createObjectStore("indexConfiguration",{keyPath:"indexId",autoIncrement:!0}).createIndex("collectionGroupIndex","collectionGroup",{unique:!1}),u.createObjectStore("indexState",{keyPath:Qv}).createIndex("sequenceNumberIndex",Jv,{unique:!1}),u.createObjectStore("indexEntries",{keyPath:Yv}).createIndex("documentKeyIndex",Xv,{unique:!1})}(e))),r<16&&i>=16&&(o=o.next(()=>{t.objectStore("indexState").clear()}).next(()=>{t.objectStore("indexEntries").clear()})),r<17&&i>=17&&(o=o.next(()=>{(function(u){u.createObjectStore("globals",{keyPath:"name"})})(e)})),o}ri(e){let t=0;return e.store("remoteDocuments").J((r,i)=>{t+=Eo(i)}).next(()=>{let r={byteSize:t};return e.store("remoteDocumentGlobal").put("remoteDocumentGlobalKey",r)})}ni(e){let t=e.store("mutationQueues"),r=e.store("mutations");return t.U().next(i=>C.forEach(i,s=>{let o=IDBKeyRange.bound([s.userId,-1],[s.userId,s.lastAcknowledgedBatchId]);return r.U("userMutationsIndex",o).next(c=>C.forEach(c,u=>{K(u.userId===s.userId);let h=In(this.serializer,u);return $m(e,s.userId,h).next(()=>{})}))}))}ii(e){let t=e.store("targetDocuments"),r=e.store("remoteDocuments");return e.store("targetGlobal").get("targetGlobalKey").next(i=>{let s=[];return r.J((o,c)=>{let u=new ae(o),h=function(m){return[0,qe(m)]}(u);s.push(t.get(h).next(f=>f?C.resolve():(m=>t.put({targetId:0,path:qe(m),sequenceNumber:i.highestListenSequenceNumber}))(u)))}).next(()=>C.waitFor(s))})}si(e,t){e.createObjectStore("collectionParents",{keyPath:Hv});let r=t.store("collectionParents"),i=new Fi,s=o=>{if(i.add(o)){let c=o.lastSegment(),u=o.popLast();return r.put({collectionId:c,parent:qe(u)})}};return t.store("remoteDocuments").J({H:!0},(o,c)=>{let u=new ae(o);return s(u.popLast())}).next(()=>t.store("documentMutations").J({H:!0},([o,c,u],h)=>{let f=yt(c);return s(f.popLast())}))}oi(e){let t=e.store("targets");return t.J((r,i)=>{let s=Ii(i),o=Lm(this.serializer,s);return t.put(o)})}_i(e,t){let r=t.store("remoteDocuments"),i=[];return r.J((s,o)=>{let c=t.store("remoteDocumentsV14"),u=function(m){return m.document?new j(ae.fromString(m.document.name).popFirst(5)):m.noDocument?j.fromSegments(m.noDocument.path):m.unknownDocument?j.fromSegments(m.unknownDocument.path):G()}(o).path.toArray(),h={prefixPath:u.slice(0,u.length-2),collectionGroup:u[u.length-2],documentId:u[u.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};i.push(c.put(h))}).next(()=>C.waitFor(i))}ai(e,t){let r=t.store("mutations"),i=jm(this.serializer),s=new So(Ro.Zr,this.serializer.ct);return r.U().next(o=>{let c=new Map;return o.forEach(u=>{var h;let f=(h=c.get(u.userId))!==null&&h!==void 0?h:Y();In(this.serializer,u).keys().forEach(m=>f=f.add(m)),c.set(u.userId,f)}),C.forEach(c,(u,h)=>{let f=new we(h),m=vo.lt(this.serializer,f),v=s.getIndexManager(f),b=bo.lt(f,this.serializer,v,s.referenceDelegate);return new Ao(i,b,m,v).recalculateAndSaveOverlaysForDocumentKeys(new ki(t,Fe.oe),u).next()})})}};function xp(n){n.createObjectStore("targetDocuments",{keyPath:Kv}).createIndex("documentTargetsIndex",Wv,{unique:!0}),n.createObjectStore("targets",{keyPath:"targetId"}).createIndex("queryTargetsIndex",Gv,{unique:!0}),n.createObjectStore("targetGlobal")}var Jc="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",ll=class n{constructor(e,t,r,i,s,o,c,u,h,f,m=17){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=r,this.ui=s,this.window=o,this.document=c,this.ci=h,this.li=f,this.hi=m,this.Qr=null,this.Kr=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Pi=null,this.inForeground=!1,this.Ii=null,this.Ti=null,this.Ei=Number.NEGATIVE_INFINITY,this.di=v=>Promise.resolve(),!n.D())throw new q(O.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Yu(this,i),this.Ai=t+"main",this.serializer=new yo(u),this.Ri=new _r(this.Ai,this.hi,new ul(this.serializer)),this.$r=new Fu,this.Ur=new Wu(this.referenceDelegate,this.serializer),this.remoteDocumentCache=jm(this.serializer),this.Gr=new Mu,this.window&&this.window.localStorage?this.Vi=this.window.localStorage:(this.Vi=null,f===!1&&ge("IndexedDbPersistence","LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.mi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new q(O.FAILED_PRECONDITION,Jc);return this.fi(),this.gi(),this.pi(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Ur.getHighestSequenceNumber(e))}).then(e=>{this.Qr=new Fe(e,this.ci)}).then(()=>{this.Kr=!0}).catch(e=>(this.Ri&&this.Ri.close(),Promise.reject(e)))}yi(e){return this.di=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ri.L(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.ui.enqueueAndForget(async()=>{this.started&&await this.mi()}))}mi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Ks(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.wi(e).next(t=>{t||(this.isPrimary=!1,this.ui.enqueueRetryable(()=>this.di(!1)))})}).next(()=>this.Si(e)).next(t=>this.isPrimary&&!t?this.bi(e).next(()=>!1):!!t&&this.Di(e).next(()=>!0))).catch(e=>{if(nn(e))return L("IndexedDbPersistence","Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return L("IndexedDbPersistence","Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.ui.enqueueRetryable(()=>this.di(e)),this.isPrimary=e})}wi(e){return vi(e).get("owner").next(t=>C.resolve(this.vi(t)))}Ci(e){return Ks(e).delete(this.clientId)}async Fi(){if(this.isPrimary&&!this.Mi(this.Ei,18e5)){this.Ei=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let r=Ae(t,"clientMetadata");return r.U().next(i=>{let s=this.xi(i,18e5),o=i.filter(c=>s.indexOf(c)===-1);return C.forEach(o,c=>r.delete(c.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Vi)for(let t of e)this.Vi.removeItem(this.Oi(t.clientId))}}pi(){this.Ti=this.ui.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.mi().then(()=>this.Fi()).then(()=>this.pi()))}vi(e){return!!e&&e.ownerId===this.clientId}Si(e){return this.li?C.resolve(!0):vi(e).get("owner").next(t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)){if(this.vi(t)&&this.networkEnabled)return!0;if(!this.vi(t)){if(!t.allowTabSynchronization)throw new q(O.FAILED_PRECONDITION,Jc);return!1}}return!(!this.networkEnabled||!this.inForeground)||Ks(e).U().next(r=>this.xi(r,5e3).find(i=>{if(this.clientId!==i.clientId){let s=!this.networkEnabled&&i.networkEnabled,o=!this.inForeground&&i.inForeground,c=this.networkEnabled===i.networkEnabled;if(s||o&&c)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&L("IndexedDbPersistence",`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Kr=!1,this.Li(),this.Ti&&(this.Ti.cancel(),this.Ti=null),this.Bi(),this.ki(),await this.Ri.runTransaction("shutdown","readwrite",["owner","clientMetadata"],e=>{let t=new ki(e,Fe.oe);return this.bi(t).next(()=>this.Ci(t))}),this.Ri.close(),this.qi()}xi(e,t){return e.filter(r=>this.Mi(r.updateTimeMs,t)&&!this.Ni(r.clientId))}Qi(){return this.runTransaction("getActiveClients","readonly",e=>Ks(e).U().next(t=>this.xi(t,18e5).map(r=>r.clientId)))}get started(){return this.Kr}getGlobalsCache(){return this.$r}getMutationQueue(e,t){return bo.lt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Ku(e,this.serializer.ct.databaseId)}getDocumentOverlayCache(e){return vo.lt(this.serializer,e)}getBundleCache(){return this.Gr}runTransaction(e,t,r){L("IndexedDbPersistence","Starting transaction:",e);let i=t==="readonly"?"readonly":"readwrite",s=function(u){return u===17?iw:u===16?rw:u===15?Wl:u===14?em:u===13?Zp:u===12?nw:u===11?Xp:void G()}(this.hi),o;return this.Ri.runTransaction(e,i,s,c=>(o=new ki(c,this.Qr?this.Qr.next():Fe.oe),t==="readwrite-primary"?this.wi(o).next(u=>!!u||this.Si(o)).next(u=>{if(!u)throw ge(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.ui.enqueueRetryable(()=>this.di(!1)),new q(O.FAILED_PRECONDITION,Hp);return r(o)}).next(u=>this.Di(o).next(()=>u)):this.Ki(o).next(()=>r(o)))).then(c=>(o.raiseOnCommittedEvent(),c))}Ki(e){return vi(e).get("owner").next(t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)&&!this.vi(t)&&!(this.li||this.allowTabSynchronization&&t.allowTabSynchronization))throw new q(O.FAILED_PRECONDITION,Jc)})}Di(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return vi(e).put("owner",t)}static D(){return _r.D()}bi(e){let t=vi(e);return t.get("owner").next(r=>this.vi(r)?(L("IndexedDbPersistence","Releasing primary lease."),t.delete("owner")):C.resolve())}Mi(e,t){let r=Date.now();return!(e<r-t)&&(!(e>r)||(ge(`Detected an update time that is in the future: ${e} > ${r}`),!1))}fi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Ii=()=>{this.ui.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.mi()))},this.document.addEventListener("visibilitychange",this.Ii),this.inForeground=this.document.visibilityState==="visible")}Bi(){this.Ii&&(this.document.removeEventListener("visibilitychange",this.Ii),this.Ii=null)}gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Pi=()=>{this.Li();let t=/(?:Version|Mobile)\/1[456]/;Rc()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.ui.enterRestrictedMode(!0),this.ui.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Pi))}ki(){this.Pi&&(this.window.removeEventListener("pagehide",this.Pi),this.Pi=null)}Ni(e){var t;try{let r=((t=this.Vi)===null||t===void 0?void 0:t.getItem(this.Oi(e)))!==null;return L("IndexedDbPersistence",`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return ge("IndexedDbPersistence","Failed to get zombied client id.",r),!1}}Li(){if(this.Vi)try{this.Vi.setItem(this.Oi(this.clientId),String(Date.now()))}catch(e){ge("Failed to set zombie client id.",e)}}qi(){if(this.Vi)try{this.Vi.removeItem(this.Oi(this.clientId))}catch{}}Oi(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function vi(n){return Ae(n,"owner")}function Ks(n){return Ae(n,"clientMetadata")}function zm(n,e){let t=n.projectId;return n.isDefaultDatabase||(t+="."+n.database),"firestore/"+e+"/"+t+"/"}var hl=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=i}static Wi(e,t){let r=Y(),i=Y();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};var dl=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Po=class{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return Rc()?8:Qp(be())>0?6:4}()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.Yi(e,t).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.Zi(e,t,i,r).next(o=>{s.result=o})}).next(()=>{if(s.result)return;let o=new dl;return this.Xi(e,t,o).next(c=>{if(s.result=c,this.zi)return this.es(e,t,o,c.size)})}).next(()=>s.result)}es(e,t,r,i){return r.documentReadCount<this.ji?(or()<=X.DEBUG&&L("QueryEngine","SDK will not create cache indexes for query:",ar(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),C.resolve()):(or()<=X.DEBUG&&L("QueryEngine","Query:",ar(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.Hi*i?(or()<=X.DEBUG&&L("QueryEngine","The SDK decides to create cache indexes for query:",ar(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,nt(t))):C.resolve())}Yi(e,t){if(sp(t))return C.resolve(null);let r=nt(t);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=Au(t,null,"F"),r=nt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(s=>{let o=Y(...s);return this.Ji.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,r).next(u=>{let h=this.ts(t,c);return this.ns(t,h,o,u.readTime)?this.Yi(e,Au(t,null,"F")):this.rs(e,h,t,u)}))})))}Zi(e,t,r,i){return sp(t)||i.isEqual(H.min())?C.resolve(null):this.Ji.getDocuments(e,r).next(s=>{let o=this.ts(t,s);return this.ns(t,o,r,i)?C.resolve(null):(or()<=X.DEBUG&&L("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),ar(t)),this.rs(e,o,t,Kp(i,-1)).next(c=>c))})}ts(e,t){let r=new ce(fm(e));return t.forEach((i,s)=>{Yi(e,s)&&(r=r.add(s))}),r}ns(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Xi(e,t,r){return or()<=X.DEBUG&&L("QueryEngine","Using full collection scan to execute query:",ar(t)),this.Ji.getDocumentsMatchingQuery(e,t,ot.min(),r)}rs(e,t,r,i){return this.Ji.getDocumentsMatchingQuery(e,r,i).next(s=>(t.forEach(o=>{s=s.insert(o.key,o)}),s))}};var fl=class{constructor(e,t,r,i){this.persistence=e,this.ss=t,this.serializer=i,this.os=new le(J),this._s=new It(s=>kn(s),Qi),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Ao(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.os))}};function Gm(n,e,t,r){return new fl(n,e,t,r)}async function Km(n,e){let t=z(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next(s=>(i=s,t.ls(e),t.mutationQueue.getAllMutationBatches(r))).next(s=>{let o=[],c=[],u=Y();for(let h of i){o.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}for(let h of s){c.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}return t.localDocuments.getDocuments(r,u).next(h=>({hs:h,removedBatchIds:o,addedBatchIds:c}))})})}function Bw(n,e){let t=z(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{let i=e.batch.keys(),s=t.cs.newChangeBuffer({trackRemovals:!0});return function(c,u,h,f){let m=h.batch,v=m.keys(),b=C.resolve();return v.forEach(R=>{b=b.next(()=>f.getEntry(u,R)).next(P=>{let S=h.docVersions.get(R);K(S!==null),P.version.compareTo(S)<0&&(m.applyToRemoteDocument(P,h),P.isValidDocument()&&(P.setReadTime(h.commitVersion),f.addEntry(P)))})}),b.next(()=>c.mutationQueue.removeMutationBatch(u,m))}(t,r,e,s).next(()=>s.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let u=Y();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u}(e))).next(()=>t.localDocuments.getDocuments(r,i))})}function Wm(n){let e=z(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Ur.getLastRemoteSnapshotVersion(t))}function qw(n,e){let t=z(n),r=e.snapshotVersion,i=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{let o=t.cs.newChangeBuffer({trackRemovals:!0});i=t.os;let c=[];e.targetChanges.forEach((f,m)=>{let v=i.get(m);if(!v)return;c.push(t.Ur.removeMatchingKeys(s,f.removedDocuments,m).next(()=>t.Ur.addMatchingKeys(s,f.addedDocuments,m)));let b=v.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(m)!==null?b=b.withResumeToken(Ie.EMPTY_BYTE_STRING,H.min()).withLastLimboFreeSnapshotVersion(H.min()):f.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(f.resumeToken,r)),i=i.insert(m,b),function(P,S,V){return P.resumeToken.approximateByteSize()===0||S.snapshotVersion.toMicroseconds()-P.snapshotVersion.toMicroseconds()>=3e8?!0:V.addedDocuments.size+V.modifiedDocuments.size+V.removedDocuments.size>0}(v,b,f)&&c.push(t.Ur.updateTargetData(s,b))});let u=Ze(),h=Y();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,f))}),c.push(jw(s,o,e.documentUpdates).next(f=>{u=f.Ps,h=f.Is})),!r.isEqual(H.min())){let f=t.Ur.getLastRemoteSnapshotVersion(s).next(m=>t.Ur.setTargetsMetadata(s,s.currentSequenceNumber,r));c.push(f)}return C.waitFor(c).next(()=>o.apply(s)).next(()=>t.localDocuments.getLocalViewOfDocuments(s,u,h)).next(()=>u)}).then(s=>(t.os=i,s))}function jw(n,e,t){let r=Y(),i=Y();return t.forEach(s=>r=r.add(s)),e.getEntries(n,r).next(s=>{let o=Ze();return t.forEach((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(H.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):L("LocalStore","Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)}),{Ps:o,Is:i}})}function zw(n,e){let t=z(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function Co(n,e){let t=z(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return t.Ur.getTargetData(r,e).next(s=>s?(i=s,C.resolve(i)):t.Ur.allocateTargetId(r).next(o=>(i=new Pr(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,i).next(()=>i))))}).then(r=>{let i=t.os.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r})}async function kr(n,e,t){let r=z(n),i=r.os.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,o=>r.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!nn(o))throw o;L("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}r.os=r.os.remove(e),r._s.delete(i.target)}function pl(n,e,t){let r=z(n),i=H.min(),s=Y();return r.persistence.runTransaction("Execute query","readwrite",o=>function(u,h,f){let m=z(u),v=m._s.get(f);return v!==void 0?C.resolve(m.os.get(v)):m.Ur.getTargetData(h,f)}(r,o,nt(e)).next(c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(o,c.targetId).next(u=>{s=u})}).next(()=>r.ss.getDocumentsMatchingQuery(o,e,t?i:H.min(),t?s:Y())).next(c=>(Jm(r,dm(e),c),{documents:c,Ts:s})))}function Hm(n,e){let t=z(n),r=z(t.Ur),i=t.os.get(e);return i?Promise.resolve(i.target):t.persistence.runTransaction("Get target data","readonly",s=>r.ot(s,e).next(o=>o?o.target:null))}function Qm(n,e){let t=z(n),r=t.us.get(e)||H.min();return t.persistence.runTransaction("Get new document changes","readonly",i=>t.cs.getAllFromCollectionGroup(i,e,Kp(r,-1),Number.MAX_SAFE_INTEGER)).then(i=>(Jm(t,e,i),i))}function Jm(n,e,t){let r=n.us.get(e)||H.min();t.forEach((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)}),n.us.set(e,r)}function Np(n,e){return`firestore_clients_${n}_${e}`}function Op(n,e,t){let r=`firestore_mutations_${n}_${t}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}function Yc(n,e){return`firestore_targets_${n}_${e}`}var ko=class n{constructor(e,t,r,i){this.user=e,this.batchId=t,this.state=r,this.error=i}static Rs(e,t,r){let i=JSON.parse(r),s,o=typeof i=="object"&&["pending","acknowledged","rejected"].indexOf(i.state)!==-1&&(i.error===void 0||typeof i.error=="object");return o&&i.error&&(o=typeof i.error.message=="string"&&typeof i.error.code=="string",o&&(s=new q(i.error.code,i.error.message))),o?new n(e,t,i.state,s):(ge("SharedClientState",`Failed to parse mutation state for ID '${t}': ${r}`),null)}Vs(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Si=class n{constructor(e,t,r){this.targetId=e,this.state=t,this.error=r}static Rs(e,t){let r=JSON.parse(t),i,s=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return s&&r.error&&(s=typeof r.error.message=="string"&&typeof r.error.code=="string",s&&(i=new q(r.error.code,r.error.message))),s?new n(e,r.state,i):(ge("SharedClientState",`Failed to parse target state for ID '${e}': ${t}`),null)}Vs(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Do=class n{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Rs(e,t){let r=JSON.parse(t),i=typeof r=="object"&&r.activeTargetIds instanceof Array,s=Xl();for(let o=0;i&&o<r.activeTargetIds.length;++o)i=Jp(r.activeTargetIds[o]),s=s.add(r.activeTargetIds[o]);return i?new n(e,s):(ge("SharedClientState",`Failed to parse client data for instance '${e}': ${t}`),null)}},ml=class n{constructor(e,t){this.clientId=e,this.onlineState=t}static Rs(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new n(t.clientId,t.onlineState):(ge("SharedClientState",`Failed to parse online state: ${e}`),null)}},$i=class{constructor(){this.activeTargetIds=Xl()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},Ri=class{constructor(e,t,r,i,s){this.window=e,this.ui=t,this.persistenceKey=r,this.ps=i,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.ys=this.ws.bind(this),this.Ss=new le(J),this.started=!1,this.bs=[];let o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=s,this.Ds=Np(this.persistenceKey,this.ps),this.vs=function(u){return`firestore_sequence_number_${u}`}(this.persistenceKey),this.Ss=this.Ss.insert(this.ps,new $i),this.Cs=new RegExp(`^firestore_clients_${o}_([^_]*)$`),this.Fs=new RegExp(`^firestore_mutations_${o}_(\\d+)(?:_(.*))?$`),this.Ms=new RegExp(`^firestore_targets_${o}_(\\d+)$`),this.xs=function(u){return`firestore_online_state_${u}`}(this.persistenceKey),this.Os=function(u){return`firestore_bundle_loaded_v2_${u}`}(this.persistenceKey),this.window.addEventListener("storage",this.ys)}static D(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.Qi();for(let r of e){if(r===this.ps)continue;let i=this.getItem(Np(this.persistenceKey,r));if(i){let s=Do.Rs(r,i);s&&(this.Ss=this.Ss.insert(s.clientId,s))}}this.Ns();let t=this.storage.getItem(this.xs);if(t){let r=this.Ls(t);r&&this.Bs(r)}for(let r of this.bs)this.ws(r);this.bs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.vs,JSON.stringify(e))}getAllActiveQueryTargets(){return this.ks(this.Ss)}isActiveQueryTarget(e){let t=!1;return this.Ss.forEach((r,i)=>{i.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.qs(e,"pending")}updateMutationState(e,t,r){this.qs(e,t,r),this.Qs(e)}addLocalQueryTarget(e,t=!0){let r="not-current";if(this.isActiveQueryTarget(e)){let i=this.storage.getItem(Yc(this.persistenceKey,e));if(i){let s=Si.Rs(e,i);s&&(r=s.state)}}return t&&this.Ks.fs(e),this.Ns(),r}removeLocalQueryTarget(e){this.Ks.gs(e),this.Ns()}isLocalQueryTarget(e){return this.Ks.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Yc(this.persistenceKey,e))}updateQueryState(e,t,r){this.$s(e,t,r)}handleUserChange(e,t,r){t.forEach(i=>{this.Qs(i)}),this.currentUser=e,r.forEach(i=>{this.addPendingMutation(i)})}setOnlineState(e){this.Us(e)}notifyBundleLoaded(e){this.Ws(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.ys),this.removeItem(this.Ds),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return L("SharedClientState","READ",e,t),t}setItem(e,t){L("SharedClientState","SET",e,t),this.storage.setItem(e,t)}removeItem(e){L("SharedClientState","REMOVE",e),this.storage.removeItem(e)}ws(e){let t=e;if(t.storageArea===this.storage){if(L("SharedClientState","EVENT",t.key,t.newValue),t.key===this.Ds)return void ge("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.ui.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.Cs.test(t.key)){if(t.newValue==null){let r=this.Gs(t.key);return this.zs(r,null)}{let r=this.js(t.key,t.newValue);if(r)return this.zs(r.clientId,r)}}else if(this.Fs.test(t.key)){if(t.newValue!==null){let r=this.Hs(t.key,t.newValue);if(r)return this.Js(r)}}else if(this.Ms.test(t.key)){if(t.newValue!==null){let r=this.Ys(t.key,t.newValue);if(r)return this.Zs(r)}}else if(t.key===this.xs){if(t.newValue!==null){let r=this.Ls(t.newValue);if(r)return this.Bs(r)}}else if(t.key===this.vs){let r=function(s){let o=Fe.oe;if(s!=null)try{let c=JSON.parse(s);K(typeof c=="number"),o=c}catch(c){ge("SharedClientState","Failed to read sequence number from WebStorage",c)}return o}(t.newValue);r!==Fe.oe&&this.sequenceNumberHandler(r)}else if(t.key===this.Os){let r=this.Xs(t.newValue);await Promise.all(r.map(i=>this.syncEngine.eo(i)))}}}else this.bs.push(t)})}}get Ks(){return this.Ss.get(this.ps)}Ns(){this.setItem(this.Ds,this.Ks.Vs())}qs(e,t,r){let i=new ko(this.currentUser,e,t,r),s=Op(this.persistenceKey,this.currentUser,e);this.setItem(s,i.Vs())}Qs(e){let t=Op(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Us(e){let t={clientId:this.ps,onlineState:e};this.storage.setItem(this.xs,JSON.stringify(t))}$s(e,t,r){let i=Yc(this.persistenceKey,e),s=new Si(e,t,r);this.setItem(i,s.Vs())}Ws(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Os,t)}Gs(e){let t=this.Cs.exec(e);return t?t[1]:null}js(e,t){let r=this.Gs(e);return Do.Rs(r,t)}Hs(e,t){let r=this.Fs.exec(e),i=Number(r[1]),s=r[2]!==void 0?r[2]:null;return ko.Rs(new we(s),i,t)}Ys(e,t){let r=this.Ms.exec(e),i=Number(r[1]);return Si.Rs(i,t)}Ls(e){return ml.Rs(e)}Xs(e){return JSON.parse(e)}async Js(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.no(e.batchId,e.state,e.error);L("SharedClientState",`Ignoring mutation for non-active user ${e.user.uid}`)}Zs(e){return this.syncEngine.ro(e.targetId,e.state,e.error)}zs(e,t){let r=t?this.Ss.insert(e,t):this.Ss.remove(e),i=this.ks(this.Ss),s=this.ks(r),o=[],c=[];return s.forEach(u=>{i.has(u)||o.push(u)}),i.forEach(u=>{s.has(u)||c.push(u)}),this.syncEngine.io(o,c).then(()=>{this.Ss=r})}Bs(e){this.Ss.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}ks(e){let t=Xl();return e.forEach((r,i)=>{t=t.unionWith(i.activeTargetIds)}),t}},xo=class{constructor(){this.so=new $i,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new $i,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var gl=class{_o(e){}shutdown(){}};var No=class{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){L("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(let e of this.ho)e(0)}lo(){L("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(let e of this.ho)e(1)}static D(){return typeof window!="undefined"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Ws=null;function Xc(){return Ws===null?Ws=function(){return 268435456+Math.round(2147483648*Math.random())}():Ws++,"0x"+Ws.toString(16)}var Gw={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};var yl=class{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}};var Me="WebChannelConnection",_l=class extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;let r=t.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${i}/databases/${s}`,this.Co=this.databaseId.database==="(default)"?`project_id=${i}`:`project_id=${i}&database_id=${s}`}get Fo(){return!1}Mo(t,r,i,s,o){let c=Xc(),u=this.xo(t,r.toUriEncodedString());L("RestConnection",`Sending RPC '${t}' ${c}:`,u,i);let h={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(h,s,o),this.No(t,u,h,i).then(f=>(L("RestConnection",`Received RPC '${t}' ${c}: `,f),f),f=>{throw mr("RestConnection",`RPC '${t}' ${c} failed with error: `,f,"url: ",u,"request:",i),f})}Lo(t,r,i,s,o,c){return this.Mo(t,r,i,s,o)}Oo(t,r,i){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Vr}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((s,o)=>t[o]=s),i&&i.headers.forEach((s,o)=>t[o]=s)}xo(t,r){let i=Gw[t];return`${this.Do}/v1/${r}:${i}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,i){let s=Xc();return new Promise((o,c)=>{let u=new zc;u.setWithCredentials(!0),u.listenOnce(Gc.COMPLETE,()=>{try{switch(u.getLastErrorCode()){case mi.NO_ERROR:let f=u.getResponseJson();L(Me,`XHR for RPC '${e}' ${s} received:`,JSON.stringify(f)),o(f);break;case mi.TIMEOUT:L(Me,`RPC '${e}' ${s} timed out`),c(new q(O.DEADLINE_EXCEEDED,"Request time out"));break;case mi.HTTP_ERROR:let m=u.getStatus();if(L(Me,`RPC '${e}' ${s} failed with status:`,m,"response text:",u.getResponseText()),m>0){let v=u.getResponseJson();Array.isArray(v)&&(v=v[0]);let b=v==null?void 0:v.error;if(b&&b.status&&b.message){let R=function(S){let V=S.toLowerCase().replace(/_/g,"-");return Object.values(O).indexOf(V)>=0?V:O.UNKNOWN}(b.status);c(new q(R,b.message))}else c(new q(O.UNKNOWN,"Server responded with status "+u.getStatus()))}else c(new q(O.UNAVAILABLE,"Connection failed."));break;default:G()}}finally{L(Me,`RPC '${e}' ${s} completed.`)}});let h=JSON.stringify(i);L(Me,`RPC '${e}' ${s} sending request:`,i),u.send(t,"POST",h,r,15)})}Bo(e,t,r){let i=Xc(),s=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Hc(),c=Wc(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.Oo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let f=s.join("");L(Me,`Creating RPC '${e}' stream ${i}: ${f}`,u);let m=o.createWebChannel(f,u),v=!1,b=!1,R=new yl({Io:S=>{b?L(Me,`Not sending because RPC '${e}' stream ${i} is closed:`,S):(v||(L(Me,`Opening RPC '${e}' stream ${i} transport.`),m.open(),v=!0),L(Me,`RPC '${e}' stream ${i} sending:`,S),m.send(S))},To:()=>m.close()}),P=(S,V,M)=>{S.listen(V,F=>{try{M(F)}catch($){setTimeout(()=>{throw $},0)}})};return P(m,tr.EventType.OPEN,()=>{b||(L(Me,`RPC '${e}' stream ${i} transport opened.`),R.yo())}),P(m,tr.EventType.CLOSE,()=>{b||(b=!0,L(Me,`RPC '${e}' stream ${i} transport closed`),R.So())}),P(m,tr.EventType.ERROR,S=>{b||(b=!0,mr(Me,`RPC '${e}' stream ${i} transport errored:`,S),R.So(new q(O.UNAVAILABLE,"The operation could not be completed")))}),P(m,tr.EventType.MESSAGE,S=>{var V;if(!b){let M=S.data[0];K(!!M);let F=M,$=F.error||((V=F[0])===null||V===void 0?void 0:V.error);if($){L(Me,`RPC '${e}' stream ${i} received error:`,$);let D=$.status,N=function(y){let _=_e[y];if(_!==void 0)return Tm(_)}(D),w=$.message;N===void 0&&(N=O.INTERNAL,w="Unknown error status: "+D+" with message "+$.message),b=!0,R.So(new q(N,w)),m.close()}else L(Me,`RPC '${e}' stream ${i} received:`,M),R.bo(M)}}),P(c,Kc.STAT_EVENT,S=>{S.stat===js.PROXY?L(Me,`RPC '${e}' stream ${i} detected buffering proxy`):S.stat===js.NOPROXY&&L(Me,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{R.wo()},0),R}};function Ym(){return typeof window!="undefined"?window:null}function Xs(){return typeof document!="undefined"?document:null}function Zo(n){return new xu(n,!0)}var Oo=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=i,this.Qo=s,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();let t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),i=Math.max(0,t-r);i>0&&L("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,i,()=>(this.Uo=Date.now(),e())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}};var Vo=class{constructor(e,t,r,i,s,o,c,u){this.ui=e,this.Ho=r,this.Jo=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Oo(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===O.RESOURCE_EXHAUSTED?(ge(t.toString()),ge("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===O.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;let e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.Yo===t&&this.P_(r,i)},r=>{e(()=>{let i=new q(O.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(i)})})}P_(e,t){let r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(i=>{r(()=>this.I_(i))}),this.stream.onMessage(i=>{r(()=>++this.e_==1?this.E_(i):this.onNext(i))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(e){return L("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget(()=>this.Yo===e?t():(L("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},vl=class extends Vo{constructor(e,t,r,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,o),this.serializer=s}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();let t=kw(this.serializer,e),r=function(s){if(!("targetChange"in s))return H.min();let o=s.targetChange;return o.targetIds&&o.targetIds.length?H.min():o.readTime?je(o.readTime):H.min()}(e);return this.listener.d_(t,r)}A_(e){let t={};t.database=Vu(this.serializer),t.addTarget=function(s,o){let c,u=o.target;if(c=co(u)?{documents:km(s,u)}:{query:Dm(s,u)._t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=Am(s,o.resumeToken);let h=Nu(s,o.expectedCount);h!==null&&(c.expectedCount=h)}else if(o.snapshotVersion.compareTo(H.min())>0){c.readTime=Rr(s,o.snapshotVersion.toTimestamp());let h=Nu(s,o.expectedCount);h!==null&&(c.expectedCount=h)}return c}(this.serializer,e);let r=xw(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){let t={};t.database=Vu(this.serializer),t.removeTarget=e,this.a_(t)}},wl=class extends Vo{constructor(e,t,r,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,o),this.serializer=s}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return K(!!e.streamToken),this.lastStreamToken=e.streamToken,K(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){K(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();let t=Dw(e.writeResults,e.commitTime),r=je(e.commitTime);return this.listener.g_(r,t)}p_(){let e={};e.database=Vu(this.serializer),this.a_(e)}m_(e){let t={streamToken:this.lastStreamToken,writes:e.map(r=>go(this.serializer,r))};this.a_(t)}};var Il=class extends class{}{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.y_=!1}w_(){if(this.y_)throw new q(O.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Mo(e,Ou(t,r),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===O.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new q(O.UNKNOWN,s.toString())})}Lo(e,t,r,i,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Lo(e,Ou(t,r),i,o,c,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===O.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new q(O.UNKNOWN,o.toString())})}terminate(){this.y_=!0,this.connection.terminate()}},El=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(ge(t),this.D_=!1):L("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}};var bl=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=s,this.k_._o(o=>{r.enqueueAndForget(async()=>{rn(this)&&(L("RemoteStore","Restarting streams for network reachability change."),await async function(u){let h=z(u);h.L_.add(4),await Xi(h),h.q_.set("Unknown"),h.L_.delete(4),await ea(h)}(this))})}),this.q_=new El(r,i)}};async function ea(n){if(rn(n))for(let e of n.B_)await e(!0)}async function Xi(n){for(let e of n.B_)await e(!1)}function ta(n,e){let t=z(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),ih(t)?rh(t):Fr(t).r_()&&nh(t,e))}function Dr(n,e){let t=z(n),r=Fr(t);t.N_.delete(e),r.r_()&&Xm(t,e),t.N_.size===0&&(r.r_()?r.o_():rn(t)&&t.q_.set("Unknown"))}function nh(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(H.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Fr(n).A_(e)}function Xm(n,e){n.Q_.xe(e),Fr(n).R_(e)}function rh(n){n.Q_=new Du({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),Fr(n).start(),n.q_.v_()}function ih(n){return rn(n)&&!Fr(n).n_()&&n.N_.size>0}function rn(n){return z(n).L_.size===0}function Zm(n){n.Q_=void 0}async function Kw(n){n.q_.set("Online")}async function Ww(n){n.N_.forEach((e,t)=>{nh(n,e)})}async function Hw(n,e){Zm(n),ih(n)?(n.q_.M_(e),rh(n)):n.q_.set("Unknown")}async function Qw(n,e,t){if(n.q_.set("Online"),e instanceof fo&&e.state===2&&e.cause)try{await async function(i,s){let o=s.cause;for(let c of s.targetIds)i.N_.has(c)&&(await i.remoteSyncer.rejectListen(c,o),i.N_.delete(c),i.Q_.removeTarget(c))}(n,e)}catch(r){L("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Lo(n,r)}else if(e instanceof fr?n.Q_.Ke(e):e instanceof ho?n.Q_.He(e):n.Q_.We(e),!t.isEqual(H.min()))try{let r=await Wm(n.localStore);t.compareTo(r)>=0&&await function(s,o){let c=s.Q_.rt(o);return c.targetChanges.forEach((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let f=s.N_.get(h);f&&s.N_.set(h,f.withResumeToken(u.resumeToken,o))}}),c.targetMismatches.forEach((u,h)=>{let f=s.N_.get(u);if(!f)return;s.N_.set(u,f.withResumeToken(Ie.EMPTY_BYTE_STRING,f.snapshotVersion)),Xm(s,u);let m=new Pr(f.target,u,h,f.sequenceNumber);nh(s,m)}),s.remoteSyncer.applyRemoteEvent(c)}(n,t)}catch(r){L("RemoteStore","Failed to raise snapshot:",r),await Lo(n,r)}}async function Lo(n,e,t){if(!nn(e))throw e;n.L_.add(1),await Xi(n),n.q_.set("Offline"),t||(t=()=>Wm(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{L("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await ea(n)})}function eg(n,e){return e().catch(t=>Lo(n,t,e))}async function Mr(n){let e=z(n),t=en(e),r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;Jw(e);)try{let i=await zw(e.localStore,r);if(i===null){e.O_.length===0&&t.o_();break}r=i.batchId,Yw(e,i)}catch(i){await Lo(e,i)}tg(e)&&ng(e)}function Jw(n){return rn(n)&&n.O_.length<10}function Yw(n,e){n.O_.push(e);let t=en(n);t.r_()&&t.V_&&t.m_(e.mutations)}function tg(n){return rn(n)&&!en(n).n_()&&n.O_.length>0}function ng(n){en(n).start()}async function Xw(n){en(n).p_()}async function Zw(n){let e=en(n);for(let t of n.O_)e.m_(t.mutations)}async function eI(n,e,t){let r=n.O_.shift(),i=Pu.from(r,e,t);await eg(n,()=>n.remoteSyncer.applySuccessfulWrite(i)),await Mr(n)}async function tI(n,e){e&&en(n).V_&&await async function(r,i){if(function(o){return Ew(o)&&o!==O.ABORTED}(i.code)){let s=r.O_.shift();en(r).s_(),await eg(r,()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i)),await Mr(r)}}(n,e),tg(n)&&ng(n)}async function Vp(n,e){let t=z(n);t.asyncQueue.verifyOperationInProgress(),L("RemoteStore","RemoteStore received new credentials");let r=rn(t);t.L_.add(3),await Xi(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await ea(t)}async function Tl(n,e){let t=z(n);e?(t.L_.delete(2),await ea(t)):e||(t.L_.add(2),await Xi(t),t.q_.set("Unknown"))}function Fr(n){return n.K_||(n.K_=function(t,r,i){let s=z(t);return s.w_(),new vl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(n.datastore,n.asyncQueue,{Eo:Kw.bind(null,n),Ro:Ww.bind(null,n),mo:Hw.bind(null,n),d_:Qw.bind(null,n)}),n.B_.push(async e=>{e?(n.K_.s_(),ih(n)?rh(n):n.q_.set("Unknown")):(await n.K_.stop(),Zm(n))})),n.K_}function en(n){return n.U_||(n.U_=function(t,r,i){let s=z(t);return s.w_(),new wl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:Xw.bind(null,n),mo:tI.bind(null,n),f_:Zw.bind(null,n),g_:eI.bind(null,n)}),n.B_.push(async e=>{e?(n.U_.s_(),await Mr(n)):(await n.U_.stop(),n.O_.length>0&&(L("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))})),n.U_}var Al=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new tt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let o=Date.now()+r,c=new n(e,t,o,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new q(O.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function na(n,e){if(ge("AsyncQueue",`${e}: ${n}`),nn(n))return new q(O.UNAVAILABLE,`${e}: ${n}`);throw n}var Mo=class n{constructor(e){this.comparator=e?(t,r)=>e(t,r)||j.comparator(t.key,r.key):(t,r)=>j.comparator(t.key,r.key),this.keyedMap=wi(),this.sortedSet=new le(this.comparator)}static emptySet(e){return new n(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};var Fo=class{constructor(){this.W_=new le(j.comparator)}track(e){let t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):G():this.W_=this.W_.insert(t,e)}G_(){let e=[];return this.W_.inorderTraversal((t,r)=>{e.push(r)}),e}},xr=class n{constructor(e,t,r,i,s,o,c,u,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new n(e,t,Mo.emptySet(t),o,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Xo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};var Sl=class{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some(e=>e.J_())}},Rl=class{constructor(){this.queries=Lp(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){let i=z(t),s=i.queries;i.queries=Lp(),s.forEach((o,c)=>{for(let u of c.j_)u.onError(r)})})(this,new q(O.ABORTED,"Firestore shutting down"))}};function Lp(){return new It(n=>hm(n),Xo)}async function sh(n,e){let t=z(n),r=3,i=e.query,s=t.queries.get(i);s?!s.H_()&&e.J_()&&(r=2):(s=new Sl,r=e.J_()?0:1);try{switch(r){case 0:s.z_=await t.onListen(i,!0);break;case 1:s.z_=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(o){let c=na(o,`Initialization of query '${ar(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.j_.push(e),e.Z_(t.onlineState),s.z_&&e.X_(s.z_)&&ah(t)}async function oh(n,e){let t=z(n),r=e.query,i=3,s=t.queries.get(r);if(s){let o=s.j_.indexOf(e);o>=0&&(s.j_.splice(o,1),s.j_.length===0?i=e.J_()?0:1:!s.H_()&&e.J_()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function nI(n,e){let t=z(n),r=!1;for(let i of e){let s=i.query,o=t.queries.get(s);if(o){for(let c of o.j_)c.X_(i)&&(r=!0);o.z_=i}}r&&ah(t)}function rI(n,e,t){let r=z(n),i=r.queries.get(e);if(i)for(let s of i.j_)s.onError(t);r.queries.delete(e)}function ah(n){n.Y_.forEach(e=>{e.next()})}var Pl,Mp;(Mp=Pl||(Pl={})).ea="default",Mp.Cache="cache";var Bi=class{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new xr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;let r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;let t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=xr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==Pl.Cache}};var Uo=class{constructor(e){this.key=e}},$o=class{constructor(e){this.key=e}},Cl=class{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=Y(),this.mutatedKeys=Y(),this.Aa=fm(e),this.Ra=new Mo(this.Aa)}get Va(){return this.Ta}ma(e,t){let r=t?t.fa:new Fo,i=t?t.Ra:this.Ra,s=t?t.mutatedKeys:this.mutatedKeys,o=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((f,m)=>{let v=i.get(f),b=Yi(this.query,m)?m:null,R=!!v&&this.mutatedKeys.has(v.key),P=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations),S=!1;v&&b?v.data.isEqual(b.data)?R!==P&&(r.track({type:3,doc:b}),S=!0):this.ga(v,b)||(r.track({type:2,doc:b}),S=!0,(u&&this.Aa(b,u)>0||h&&this.Aa(b,h)<0)&&(c=!0)):!v&&b?(r.track({type:0,doc:b}),S=!0):v&&!b&&(r.track({type:1,doc:v}),S=!0,(u||h)&&(c=!0)),S&&(b?(o=o.add(b),s=P?s.add(f):s.delete(f)):(o=o.delete(f),s=s.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){let f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),s=s.delete(f.key),r.track({type:1,doc:f})}return{Ra:o,fa:r,ns:c,mutatedKeys:s}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;let o=e.fa.G_();o.sort((f,m)=>function(b,R){let P=S=>{switch(S){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return G()}};return P(b)-P(R)}(f.type,m.type)||this.Aa(f.doc,m.doc)),this.pa(r),i=i!=null&&i;let c=t&&!i?this.ya():[],u=this.da.size===0&&this.current&&!i?1:0,h=u!==this.Ea;return this.Ea=u,o.length!==0||h?{snapshot:new xr(this.query,e.Ra,s,o,e.mutatedKeys,u===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:c}:{wa:c}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new Fo,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach(t=>this.Ta=this.Ta.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ta=this.Ta.delete(t)),this.current=e.current)}ya(){if(!this.current)return[];let e=this.da;this.da=Y(),this.Ra.forEach(r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))});let t=[];return e.forEach(r=>{this.da.has(r)||t.push(new $o(r))}),this.da.forEach(r=>{e.has(r)||t.push(new Uo(r))}),t}ba(e){this.Ta=e.Ts,this.da=Y();let t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return xr.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}},kl=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},Dl=class{constructor(e){this.key=e,this.va=!1}},xl=class{constructor(e,t,r,i,s,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.Ca={},this.Fa=new It(c=>hm(c),Xo),this.Ma=new Map,this.xa=new Set,this.Oa=new le(j.comparator),this.Na=new Map,this.La=new Ui,this.Ba={},this.ka=new Map,this.qa=Cr.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}};async function iI(n,e,t=!0){let r=ra(n),i,s=r.Fa.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.Da()):i=await rg(r,e,t,!0),i}async function sI(n,e){let t=ra(n);await rg(t,e,!0,!1)}async function rg(n,e,t,r){let i=await Co(n.localStore,nt(e)),s=i.targetId,o=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await ch(n,e,s,o==="current",i.resumeToken)),n.isPrimaryClient&&t&&ta(n.remoteStore,i),c}async function ch(n,e,t,r,i){n.Ka=(m,v,b)=>async function(P,S,V,M){let F=S.view.ma(V);F.ns&&(F=await pl(P.localStore,S.query,!1).then(({documents:w})=>S.view.ma(w,F)));let $=M&&M.targetChanges.get(S.targetId),D=M&&M.targetMismatches.get(S.targetId)!=null,N=S.view.applyChanges(F,P.isPrimaryClient,$,D);return Nl(P,S.targetId,N.wa),N.snapshot}(n,m,v,b);let s=await pl(n.localStore,e,!0),o=new Cl(e,s.Ts),c=o.ma(s.documents),u=Mi.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=o.applyChanges(c,n.isPrimaryClient,u);Nl(n,t,h.wa);let f=new kl(e,t,o);return n.Fa.set(e,f),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),h.snapshot}async function oI(n,e,t){let r=z(n),i=r.Fa.get(e),s=r.Ma.get(i.targetId);if(s.length>1)return r.Ma.set(i.targetId,s.filter(o=>!Xo(o,e))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await kr(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Dr(r.remoteStore,i.targetId),Nr(r,i.targetId)}).catch(tn)):(Nr(r,i.targetId),await kr(r.localStore,i.targetId,!0))}async function aI(n,e){let t=z(n),r=t.Fa.get(e),i=t.Ma.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Dr(t.remoteStore,r.targetId))}async function cI(n,e,t){let r=dh(n);try{let i=await function(o,c){let u=z(o),h=ye.now(),f=c.reduce((b,R)=>b.add(R.key),Y()),m,v;return u.persistence.runTransaction("Locally write mutations","readwrite",b=>{let R=Ze(),P=Y();return u.cs.getEntries(b,f).next(S=>{R=S,R.forEach((V,M)=>{M.isValidDocument()||(P=P.add(V))})}).next(()=>u.localDocuments.getOverlayedDocuments(b,R)).next(S=>{m=S;let V=[];for(let M of c){let F=Iw(M,m.get(M.key).overlayedDocument);F!=null&&V.push(new Et(M.key,F,im(F.value.mapValue),et.exists(!0)))}return u.mutationQueue.addMutationBatch(b,h,V,c)}).next(S=>{v=S;let V=S.applyToLocalDocumentSet(m,P);return u.documentOverlayCache.saveOverlays(b,S.batchId,V)})}).then(()=>({batchId:v.batchId,changes:mm(m)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(o,c,u){let h=o.Ba[o.currentUser.toKey()];h||(h=new le(J)),h=h.insert(c,u),o.Ba[o.currentUser.toKey()]=h}(r,i.batchId,t),await sn(r,i.changes),await Mr(r.remoteStore)}catch(i){let s=na(i,"Failed to persist write");t.reject(s)}}async function ig(n,e){let t=z(n);try{let r=await qw(t.localStore,e);e.targetChanges.forEach((i,s)=>{let o=t.Na.get(s);o&&(K(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1),i.addedDocuments.size>0?o.va=!0:i.modifiedDocuments.size>0?K(o.va):i.removedDocuments.size>0&&(K(o.va),o.va=!1))}),await sn(t,r,e)}catch(r){await tn(r)}}function Fp(n,e,t){let r=z(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Fa.forEach((s,o)=>{let c=o.view.Z_(e);c.snapshot&&i.push(c.snapshot)}),function(o,c){let u=z(o);u.onlineState=c;let h=!1;u.queries.forEach((f,m)=>{for(let v of m.j_)v.Z_(c)&&(h=!0)}),h&&ah(u)}(r.eventManager,e),i.length&&r.Ca.d_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function uI(n,e,t){let r=z(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Na.get(e),s=i&&i.key;if(s){let o=new le(j.comparator);o=o.insert(s,ke.newNoDocument(s,H.min()));let c=Y().add(s),u=new Li(H.min(),new Map,new le(J),o,c);await ig(r,u),r.Oa=r.Oa.remove(s),r.Na.delete(e),hh(r)}else await kr(r.localStore,e,!1).then(()=>Nr(r,e,t)).catch(tn)}async function lI(n,e){let t=z(n),r=e.batch.batchId;try{let i=await Bw(t.localStore,e);lh(t,r,null),uh(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await sn(t,i)}catch(i){await tn(i)}}async function hI(n,e,t){let r=z(n);try{let i=await function(o,c){let u=z(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",h=>{let f;return u.mutationQueue.lookupMutationBatch(h,c).next(m=>(K(m!==null),f=m.keys(),u.mutationQueue.removeMutationBatch(h,m))).next(()=>u.mutationQueue.performConsistencyCheck(h)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(h,f,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,f)).next(()=>u.localDocuments.getDocuments(h,f))})}(r.localStore,e);lh(r,e,t),uh(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await sn(r,i)}catch(i){await tn(i)}}async function dI(n,e){let t=z(n);rn(t.remoteStore)||L("SyncEngine","The network is disabled. The task returned by 'awaitPendingWrites()' will not complete until the network is enabled.");try{let r=await function(o){let c=z(o);return c.persistence.runTransaction("Get highest unacknowledged batch id","readonly",u=>c.mutationQueue.getHighestUnacknowledgedBatchId(u))}(t.localStore);if(r===-1)return void e.resolve();let i=t.ka.get(r)||[];i.push(e),t.ka.set(r,i)}catch(r){let i=na(r,"Initialization of waitForPendingWrites() operation failed");e.reject(i)}}function uh(n,e){(n.ka.get(e)||[]).forEach(t=>{t.resolve()}),n.ka.delete(e)}function lh(n,e,t){let r=z(n),i=r.Ba[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Ba[r.currentUser.toKey()]=i}}function Nr(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach(r=>{n.La.containsKey(r)||sg(n,r)})}function sg(n,e){n.xa.delete(e.path.canonicalString());let t=n.Oa.get(e);t!==null&&(Dr(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),hh(n))}function Nl(n,e,t){for(let r of t)r instanceof Uo?(n.La.addReference(r.key,e),fI(n,r)):r instanceof $o?(L("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||sg(n,r.key)):G()}function fI(n,e){let t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(L("SyncEngine","New document in limbo: "+t),n.xa.add(r),hh(n))}function hh(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){let e=n.xa.values().next().value;n.xa.delete(e);let t=new j(ae.fromString(e)),r=n.qa.next();n.Na.set(r,new Dl(t)),n.Oa=n.Oa.insert(t,r),ta(n.remoteStore,new Pr(nt(Ji(t.path)),r,"TargetPurposeLimboResolution",Fe.oe))}}async function sn(n,e,t){let r=z(n),i=[],s=[],o=[];r.Fa.isEmpty()||(r.Fa.forEach((c,u)=>{o.push(r.Ka(u,e,t).then(h=>{var f;if((h||t)&&r.isPrimaryClient){let m=h?!h.fromCache:(f=t==null?void 0:t.targetChanges.get(u.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(u.targetId,m?"current":"not-current")}if(h){i.push(h);let m=hl.Wi(u.targetId,h);s.push(m)}}))}),await Promise.all(o),r.Ca.d_(i),await async function(u,h){let f=z(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",m=>C.forEach(h,v=>C.forEach(v.$i,b=>f.persistence.referenceDelegate.addReference(m,v.targetId,b)).next(()=>C.forEach(v.Ui,b=>f.persistence.referenceDelegate.removeReference(m,v.targetId,b)))))}catch(m){if(!nn(m))throw m;L("LocalStore","Failed to update sequence numbers: "+m)}for(let m of h){let v=m.targetId;if(!m.fromCache){let b=f.os.get(v),R=b.snapshotVersion,P=b.withLastLimboFreeSnapshotVersion(R);f.os=f.os.insert(v,P)}}}(r.localStore,s))}async function pI(n,e){let t=z(n);if(!t.currentUser.isEqual(e)){L("SyncEngine","User change. New user:",e.toKey());let r=await Km(t.localStore,e);t.currentUser=e,function(s,o){s.ka.forEach(c=>{c.forEach(u=>{u.reject(new q(O.CANCELLED,o))})}),s.ka.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await sn(t,r.hs)}}function mI(n,e){let t=z(n),r=t.Na.get(e);if(r&&r.va)return Y().add(r.key);{let i=Y(),s=t.Ma.get(e);if(!s)return i;for(let o of s){let c=t.Fa.get(o);i=i.unionWith(c.view.Va)}return i}}async function gI(n,e){let t=z(n),r=await pl(t.localStore,e.query,!0),i=e.view.ba(r);return t.isPrimaryClient&&Nl(t,e.targetId,i.wa),i}async function yI(n,e){let t=z(n);return Qm(t.localStore,e).then(r=>sn(t,r))}async function _I(n,e,t,r){let i=z(n),s=await function(c,u){let h=z(c),f=z(h.mutationQueue);return h.persistence.runTransaction("Lookup mutation documents","readonly",m=>f.Mn(m,u).next(v=>v?h.localDocuments.getDocuments(m,v):C.resolve(null)))}(i.localStore,e);s!==null?(t==="pending"?await Mr(i.remoteStore):t==="acknowledged"||t==="rejected"?(lh(i,e,r||null),uh(i,e),function(c,u){z(z(c).mutationQueue).On(u)}(i.localStore,e)):G(),await sn(i,s)):L("SyncEngine","Cannot apply mutation batch with id: "+e)}async function vI(n,e){let t=z(n);if(ra(t),dh(t),e===!0&&t.Qa!==!0){let r=t.sharedClientState.getAllActiveQueryTargets(),i=await Up(t,r.toArray());t.Qa=!0,await Tl(t.remoteStore,!0);for(let s of i)ta(t.remoteStore,s)}else if(e===!1&&t.Qa!==!1){let r=[],i=Promise.resolve();t.Ma.forEach((s,o)=>{t.sharedClientState.isLocalQueryTarget(o)?r.push(o):i=i.then(()=>(Nr(t,o),kr(t.localStore,o,!0))),Dr(t.remoteStore,o)}),await i,await Up(t,r),function(o){let c=z(o);c.Na.forEach((u,h)=>{Dr(c.remoteStore,h)}),c.La.pr(),c.Na=new Map,c.Oa=new le(j.comparator)}(t),t.Qa=!1,await Tl(t.remoteStore,!1)}}async function Up(n,e,t){let r=z(n),i=[],s=[];for(let o of e){let c,u=r.Ma.get(o);if(u&&u.length!==0){c=await Co(r.localStore,nt(u[0]));for(let h of u){let f=r.Fa.get(h),m=await gI(r,f);m.snapshot&&s.push(m.snapshot)}}else{let h=await Hm(r.localStore,o);c=await Co(r.localStore,h),await ch(r,og(h),o,!1,c.resumeToken)}i.push(c)}return r.Ca.d_(s),i}function og(n){return lm(n.path,n.collectionGroup,n.orderBy,n.filters,n.limit,"F",n.startAt,n.endAt)}function wI(n){return function(t){return z(z(t).persistence).Qi()}(z(n).localStore)}async function II(n,e,t,r){let i=z(n);if(i.Qa)return void L("SyncEngine","Ignoring unexpected query state notification.");let s=i.Ma.get(e);if(s&&s.length>0)switch(t){case"current":case"not-current":{let o=await Qm(i.localStore,dm(s[0])),c=Li.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Ie.EMPTY_BYTE_STRING);await sn(i,o,c);break}case"rejected":await kr(i.localStore,e,!0),Nr(i,e,r);break;default:G()}}async function EI(n,e,t){let r=ra(n);if(r.Qa){for(let i of e){if(r.Ma.has(i)&&r.sharedClientState.isActiveQueryTarget(i)){L("SyncEngine","Adding an already active target "+i);continue}let s=await Hm(r.localStore,i),o=await Co(r.localStore,s);await ch(r,og(s),o.targetId,!1,o.resumeToken),ta(r.remoteStore,o)}for(let i of t)r.Ma.has(i)&&await kr(r.localStore,i,!1).then(()=>{Dr(r.remoteStore,i),Nr(r,i)}).catch(tn)}}function ra(n){let e=z(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=ig.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=mI.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=uI.bind(null,e),e.Ca.d_=nI.bind(null,e.eventManager),e.Ca.$a=rI.bind(null,e.eventManager),e}function dh(n){let e=z(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=lI.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=hI.bind(null,e),e}var Vn=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Zo(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return Gm(this.persistence,new Po,e.initialUser,this.serializer)}Ga(e){return new So(Ro.Zr,this.serializer)}Wa(e){return new xo}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Vn.provider={build:()=>new Vn};var Bo=class extends Vn{constructor(e,t,r){super(),this.Ja=e,this.cacheSizeBytes=t,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Ja.initialize(this,e),await dh(this.Ja.syncEngine),await Mr(this.Ja.remoteStore),await this.persistence.yi(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}za(e){return Gm(this.persistence,new Po,e.initialUser,this.serializer)}ja(e,t){let r=this.persistence.referenceDelegate.garbageCollector;return new Qu(r,e.asyncQueue,t)}Ha(e,t){let r=new hu(t,this.persistence);return new lu(e.asyncQueue,r)}Ga(e){let t=zm(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?st.withCacheSize(this.cacheSizeBytes):st.DEFAULT;return new ll(this.synchronizeTabs,t,e.clientId,r,e.asyncQueue,Ym(),Xs(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Wa(e){return new xo}},Ol=class extends Bo{constructor(e,t){super(e,t,!1),this.Ja=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Ja.syncEngine;this.sharedClientState instanceof Ri&&(this.sharedClientState.syncEngine={no:_I.bind(null,t),ro:II.bind(null,t),io:EI.bind(null,t),Qi:wI.bind(null,t),eo:yI.bind(null,t)},await this.sharedClientState.start()),await this.persistence.yi(async r=>{await vI(this.Ja.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}Wa(e){let t=Ym();if(!Ri.D(t))throw new q(O.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let r=zm(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Ri(t,e.asyncQueue,r,e.clientId,e.initialUser)}},Ln=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Fp(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=pI.bind(null,this.syncEngine),await Tl(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new Rl}()}createDatastore(e){let t=Zo(e.databaseInfo.databaseId),r=function(s){return new _l(s)}(e.databaseInfo);return function(s,o,c,u){return new Il(s,o,c,u)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,i,s,o,c){return new bl(r,i,s,o,c)}(this.localStore,this.datastore,e.asyncQueue,t=>Fp(this.syncEngine,t,0),function(){return No.D()?new No:new gl}())}createSyncEngine(e,t){return function(i,s,o,c,u,h,f){let m=new xl(i,s,o,c,u,h);return f&&(m.Qa=!0),m}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(i){let s=z(i);L("RemoteStore","RemoteStore shutting down."),s.L_.add(5),await Xi(s),s.k_.shutdown(),s.q_.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Ln.provider={build:()=>new Ln};var qi=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):ge("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var Vl=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=we.UNAUTHENTICATED,this.clientId=eo.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,async o=>{L("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(L("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new tt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=na(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function Zc(n,e){n.asyncQueue.verifyOperationInProgress(),L("FirestoreClient","Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async i=>{r.isEqual(i)||(await Km(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function $p(n,e){n.asyncQueue.verifyOperationInProgress();let t=await bI(n);L("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>Vp(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,i)=>Vp(e.remoteStore,i)),n._onlineComponents=e}async function bI(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){L("FirestoreClient","Using user provided OfflineComponentProvider");try{await Zc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(i){return i.name==="FirebaseError"?i.code===O.FAILED_PRECONDITION||i.code===O.UNIMPLEMENTED:!(typeof DOMException!="undefined"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(t))throw t;mr("Error using user provided cache. Falling back to memory cache: "+t),await Zc(n,new Vn)}}else L("FirestoreClient","Using default OfflineComponentProvider"),await Zc(n,new Vn);return n._offlineComponents}async function ag(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(L("FirestoreClient","Using user provided OnlineComponentProvider"),await $p(n,n._uninitializedComponentsProvider._online)):(L("FirestoreClient","Using default OnlineComponentProvider"),await $p(n,new Ln))),n._onlineComponents}function cg(n){return ag(n).then(e=>e.syncEngine)}async function qo(n){let e=await ag(n),t=e.eventManager;return t.onListen=iI.bind(null,e.syncEngine),t.onUnlisten=oI.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=sI.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=aI.bind(null,e.syncEngine),t}function TI(n,e,t={}){let r=new tt;return n.asyncQueue.enqueueAndForget(async()=>function(s,o,c,u,h){let f=new qi({next:v=>{f.Za(),o.enqueueAndForget(()=>oh(s,m));let b=v.docs.has(c);!b&&v.fromCache?h.reject(new q(O.UNAVAILABLE,"Failed to get document because the client is offline.")):b&&v.fromCache&&u&&u.source==="server"?h.reject(new q(O.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(v)},error:v=>h.reject(v)}),m=new Bi(Ji(c.path),f,{includeMetadataChanges:!0,_a:!0});return sh(s,m)}(await qo(n),n.asyncQueue,e,t,r)),r.promise}function AI(n,e,t={}){let r=new tt;return n.asyncQueue.enqueueAndForget(async()=>function(s,o,c,u,h){let f=new qi({next:v=>{f.Za(),o.enqueueAndForget(()=>oh(s,m)),v.fromCache&&u.source==="server"?h.reject(new q(O.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(v)},error:v=>h.reject(v)}),m=new Bi(c,f,{includeMetadataChanges:!0,_a:!0});return sh(s,m)}(await qo(n),n.asyncQueue,e,t,r)),r.promise}function ug(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var Bp=new Map;function lg(n,e,t){if(!t)throw new q(O.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function SI(n,e,t,r){if(e===!0&&r===!0)throw new q(O.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function qp(n){if(!j.isDocumentKey(n))throw new q(O.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function jp(n){if(j.isDocumentKey(n))throw new q(O.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function fh(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":G()}function rt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new q(O.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=fh(n);throw new q(O.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}var jo=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new q(O.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new q(O.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}SI("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=ug((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new q(O.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new q(O.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new q(O.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Or=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new jo({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new q(O.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new q(O.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new jo(e),e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new eu;switch(r.type){case"firstParty":return new iu(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new q(O.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let r=Bp.get(t);r&&(L("ComponentProvider","Removing Datastore"),Bp.delete(t),r.terminate())}(this),Promise.resolve()}};function hg(n,e,t,r={}){var i;let s=(n=rt(n,Or))._getSettings(),o=`${e}:${t}`;if(s.host!=="firestore.googleapis.com"&&s.host!==o&&mr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),n._setSettings(Object.assign(Object.assign({},s),{host:o,ssl:!1})),r.mockUserToken){let c,u;if(typeof r.mockUserToken=="string")c=r.mockUserToken,u=we.MOCK_USER;else{c=wf(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let h=r.mockUserToken.sub||r.mockUserToken.user_id;if(!h)throw new q(O.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");u=new we(h)}n._authCredentials=new tu(new Zs(c,u))}}var ji=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},We=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Wt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}},Wt=class n extends ji{constructor(e,t,r){super(e,t,Ji(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new We(this.firestore,null,new j(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Mn(n,e,...t){if(n=Ke(n),lg("collection","path",e),n instanceof Or){let r=ae.fromString(e,...t);return jp(r),new Wt(n,null,r)}{if(!(n instanceof We||n instanceof Wt))throw new q(O.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ae.fromString(e,...t));return jp(r),new Wt(n.firestore,null,r)}}function on(n,e,...t){if(n=Ke(n),arguments.length===1&&(e=eo.newId()),lg("doc","path",e),n instanceof Or){let r=ae.fromString(e,...t);return qp(r),new We(n,null,new j(r))}{if(!(n instanceof We||n instanceof Wt))throw new q(O.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ae.fromString(e,...t));return qp(r),new We(n.firestore,n instanceof Wt?n.converter:null,new j(r))}}var zo=class{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new Oo(this,"async_queue_retry"),this.Vu=()=>{let r=Xs();r&&L("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;let t=Xs();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;let t=Xs();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise(()=>{});let t=new tt;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Pu.push(e),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!nn(e))throw e;L("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(e){let t=this.mu.then(()=>(this.du=!0,e().catch(r=>{this.Eu=r,this.du=!1;let i=function(o){let c=o.message||"";return o.stack&&(c=o.stack.includes(o.message)?o.stack:o.message+`
`+o.stack),c}(r);throw ge("INTERNAL UNHANDLED ERROR: ",i),r}).then(r=>(this.du=!1,r))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);let i=Al.createAndSchedule(this,e,t,r,s=>this.yu(s));return this.Tu.push(i),i}fu(){this.Eu&&G()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(let t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then(()=>{this.Tu.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()})}Du(e){this.Ru.push(e)}yu(e){let t=this.Tu.indexOf(e);this.Tu.splice(t,1)}};function zp(n){return function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1}(n,["next","error","complete"])}var ft=class extends Or{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new zo,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new zo(e),this._firestoreClient=void 0,await e}}};function dg(n,e,t){t||(t="(default)");let r=Bs(n,"firestore");if(r.isInitialized(t)){let i=r.getImmediate({identifier:t}),s=r.getOptions(t);if(Ft(s,e))return i;throw new q(O.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new q(O.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new q(O.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return r.initialize({options:e,instanceIdentifier:t})}function Zi(n){if(n._terminated)throw new q(O.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||RI(n),n._firestoreClient}function RI(n){var e,t,r;let i=n._freezeSettings(),s=function(c,u,h,f){return new du(c,u,h,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,ug(f.experimentalLongPollingOptions),f.useFetchStreams)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new Vl(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&function(c){let u=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(u),_online:u}}(n._componentsProvider))}function fg(n){return function(t){let r=new tt;return t.asyncQueue.enqueueAndForget(async()=>dI(await cg(t),r)),r.promise}(Zi(n=rt(n,ft)))}var zi=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(Ie.fromBase64String(e))}catch(t){throw new q(O.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(Ie.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}};var Gi=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new q(O.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Te(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Go=class{constructor(e){this._methodName=e}};var Ki=class{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new q(O.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new q(O.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return J(this._lat,e._lat)||J(this._long,e._long)}};var Wi=class{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0}(this._values,e._values)}};var PI=/^__.*__$/,Ll=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Et(e,this.data,this.fieldMask,t,this.fieldTransforms):new Zt(e,this.data,t,this.fieldTransforms)}};function pg(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw G()}}var Ml=class n{constructor(e,t,r,i,s,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.vu(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Fu({path:r,xu:!1});return i.Ou(e),i}Nu(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Fu({path:r,xu:!1});return i.vu(),i}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return Ko(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(pg(this.Cu)&&PI.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}},Fl=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Zo(e)}Qu(e,t,r,i=!1){return new Ml({Cu:e,methodName:t,qu:r,path:Te.emptyPath(),xu:!1,ku:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function mg(n){let e=n._freezeSettings(),t=Zo(n._databaseId);return new Fl(n._databaseId,!!e.ignoreUndefinedProperties,t)}function gg(n,e,t,r,i,s={}){let o=n.Qu(s.merge||s.mergeFields?2:0,e,t,i);wg("Data must be an object, but it was:",o,r);let c=_g(r,o),u,h;if(s.merge)u=new dt(o.fieldMask),h=o.fieldTransforms;else if(s.mergeFields){let f=[];for(let m of s.mergeFields){let v=CI(e,m,t);if(!o.contains(v))throw new q(O.INVALID_ARGUMENT,`Field '${v}' is specified in your field mask but missing from your input data.`);DI(f,v)||f.push(v)}u=new dt(f),h=o.fieldTransforms.filter(m=>u.covers(m.field))}else u=null,h=o.fieldTransforms;return new Ll(new Xe(c),u,h)}function yg(n,e){if(vg(n=Ke(n)))return wg("Unsupported field value:",e,n),_g(n,e);if(n instanceof Go)return function(r,i){if(!pg(i.Cu))throw i.Bu(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Bu(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return function(r,i){let s=[],o=0;for(let c of r){let u=yg(c,i.Lu(o));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),o++}return{arrayValue:{values:s}}}(n,e)}return function(r,i){if((r=Ke(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return gw(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=ye.fromDate(r);return{timestampValue:Rr(i.serializer,s)}}if(r instanceof ye){let s=new ye(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Rr(i.serializer,s)}}if(r instanceof Ki)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof zi)return{bytesValue:Am(i.serializer,r._byteString)};if(r instanceof We){let s=i.databaseId,o=r.firestore._databaseId;if(!o.isEqual(s))throw i.Bu(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:eh(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Wi)return function(o,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:o.toArray().map(u=>{if(typeof u!="number")throw c.Bu("VectorValues must only contain numeric values.");return Zl(c.serializer,u)})}}}}}}(r,i);throw i.Bu(`Unsupported field value: ${fh(r)}`)}(n,e)}function _g(n,e){let t={};return tm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Lr(n,(r,i)=>{let s=yg(i,e.Mu(r));s!=null&&(t[r]=s)}),{mapValue:{fields:t}}}function vg(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ye||n instanceof Ki||n instanceof zi||n instanceof We||n instanceof Go||n instanceof Wi)}function wg(n,e,t){if(!vg(t)||!function(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}(t)){let r=fh(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function CI(n,e,t){if((e=Ke(e))instanceof Gi)return e._internalPath;if(typeof e=="string")return Ig(n,e);throw Ko("Field path arguments must be of type string or ",n,!1,void 0,t)}var kI=new RegExp("[~\\*/\\[\\]]");function Ig(n,e,t){if(e.search(kI)>=0)throw Ko(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Gi(...e.split("."))._internalPath}catch{throw Ko(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Ko(n,e,t,r,i){let s=r&&!r.isEmpty(),o=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||o)&&(u+=" (found",s&&(u+=` in field ${r}`),o&&(u+=` in document ${i}`),u+=")"),new q(O.INVALID_ARGUMENT,c+n+u)}function DI(n,e){return n.some(t=>t.isEqual(e))}var Wo=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new We(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Ul(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Eg("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Ul=class extends Wo{data(){return super.data()}};function Eg(n,e){return typeof e=="string"?Ig(n,e):e instanceof Gi?e._internalPath:e._delegate._internalPath}function bg(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new q(O.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var $l=class{convertValue(e,t="none"){switch(Cn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return de(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Ht(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw G()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Lr(e,(i,s)=>{r[i]=this.convertValue(s,t)}),r}convertVectorValue(e){var t,r,i;let s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(o=>de(o.doubleValue));return new Wi(s)}convertGeoPoint(e){return new Ki(de(e.latitude),de(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Ql(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Di(e));default:return null}}convertTimestamp(e){let t=Dt(e);return new ye(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=ae.fromString(e);K(Vm(r));let i=new vr(r.get(1),r.get(3)),s=new j(r.popFirst(5));return i.isEqual(t)||ge(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function Tg(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var An=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Ho=class extends Wo{constructor(e,t,r,i,s,o){super(e,t,r,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new pr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Eg("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}},pr=class extends Ho{data(e={}){return super.data(e)}},Qo=class{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new An(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new pr(this._firestore,this._userDataWriter,r.key,r,new An(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new q(O.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(c=>{let u=new pr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new An(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(c=>s||c.type!==3).map(c=>{let u=new pr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new An(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,f=-1;return c.type!==0&&(h=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),f=o.indexOf(c.doc.key)),{type:xI(c.type),doc:u,oldIndex:h,newIndex:f}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}};function xI(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return G()}}function Ag(n){n=rt(n,We);let e=rt(n.firestore,ft);return TI(Zi(e),n._key).then(t=>Rg(e,n,t))}var Hi=class extends $l{constructor(e){super(),this.firestore=e}convertBytes(e){return new zi(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new We(this.firestore,null,t)}};function ph(n){n=rt(n,ji);let e=rt(n.firestore,ft),t=Zi(e),r=new Hi(e);return bg(n._query),AI(t,n._query).then(i=>new Qo(e,r,n,i))}function ia(n,e,t){n=rt(n,We);let r=rt(n.firestore,ft),i=Tg(n.converter,e,t);return gh(r,[gg(mg(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,et.none())])}function mh(n){return gh(rt(n.firestore,ft),[new Sr(n._key,et.none())])}function Sg(n,e){let t=rt(n.firestore,ft),r=on(n),i=Tg(n.converter,e);return gh(t,[gg(mg(n.firestore),"addDoc",r._key,i,n.converter!==null,{}).toMutation(r._key,et.exists(!1))]).then(()=>r)}function sa(n,...e){var t,r,i;n=Ke(n);let s={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||zp(e[o])||(s=e[o],o++);let c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(zp(e[o])){let m=e[o];e[o]=(t=m.next)===null||t===void 0?void 0:t.bind(m),e[o+1]=(r=m.error)===null||r===void 0?void 0:r.bind(m),e[o+2]=(i=m.complete)===null||i===void 0?void 0:i.bind(m)}let u,h,f;if(n instanceof We)h=rt(n.firestore,ft),f=Ji(n._key.path),u={next:m=>{e[o]&&e[o](Rg(h,n,m))},error:e[o+1],complete:e[o+2]};else{let m=rt(n,ji);h=rt(m.firestore,ft),f=m._query;let v=new Hi(h);u={next:b=>{e[o]&&e[o](new Qo(h,v,m,b))},error:e[o+1],complete:e[o+2]},bg(n._query)}return function(v,b,R,P){let S=new qi(P),V=new Bi(b,S,R);return v.asyncQueue.enqueueAndForget(async()=>sh(await qo(v),V)),()=>{S.Za(),v.asyncQueue.enqueueAndForget(async()=>oh(await qo(v),V))}}(Zi(h),f,c,u)}function gh(n,e){return function(r,i){let s=new tt;return r.asyncQueue.enqueueAndForget(async()=>cI(await cg(r),i,s)),s.promise}(Zi(n),e)}function Rg(n,e,t){let r=t.docs.get(e._key),i=new Hi(n);return new Ho(n,i,e._key,r,new An(t.hasPendingWrites,t.fromCache),e.converter)}var Bl=class{constructor(e){let t;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=NI(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function Pg(n){return new Bl(n)}var ql=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Ln.provider,this._offlineComponentProvider={build:t=>new Bo(t,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}},jl=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Ln.provider,this._offlineComponentProvider={build:t=>new Ol(t,e==null?void 0:e.cacheSizeBytes)}}};function NI(n){return new ql(n==null?void 0:n.forceOwnership)}function Cg(){return new jl}(function(e,t=!0){(function(i){Vr=i})(er),$t(new it("firestore",(r,{instanceIdentifier:i,options:s})=>{let o=r.getProvider("app").getImmediate(),c=new ft(new nu(r.getProvider("auth-internal")),new ou(r.getProvider("app-check-internal")),function(h,f){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new q(O.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new vr(h.options.projectId,f)}(o,i),o);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c},"PUBLIC").setMultipleInstances(!0)),ht(zf,"4.7.3",e),ht(zf,"4.7.3","esm2017")})();function oa(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function zg(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Gg=zg,Kg=new Rt("auth","Firebase",zg());var ua=new Ut("@firebase/auth");function OI(n,...e){ua.logLevel<=X.WARN&&ua.warn(`Auth (${er}): ${n}`,...e)}function ca(n,...e){ua.logLevel<=X.ERROR&&ua.error(`Auth (${er}): ${n}`,...e)}function xt(n,...e){throw Lh(n,...e)}function Ur(n,...e){return Lh(n,...e)}function Wg(n,e,t){let r=Object.assign(Object.assign({},Gg()),{[e]:t});return new Rt("auth","Firebase",r).create(e,{appName:n.name})}function $r(n){return Wg(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Lh(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Kg.create(n,...e)}function Q(n,e,...t){if(!n)throw Lh(e,...t)}function bt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw ca(e),new Error(e)}function Un(n,e){n||bt(e)}function VI(){return kg()==="http:"||kg()==="https:"}function kg(){var n;return typeof self!="undefined"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function LI(){return typeof navigator!="undefined"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(VI()||bf()||"connection"in navigator)?navigator.onLine:!0}function MI(){if(typeof navigator=="undefined")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var $n=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Un(t>e,"Short delay should be less than long delay!"),this.isMobile=If()||Tf()}get(){return LI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function FI(n,e){Un(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var la=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self!="undefined"&&"fetch"in self)return self.fetch;if(typeof globalThis!="undefined"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch!="undefined")return fetch;bt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self!="undefined"&&"Headers"in self)return self.Headers;if(typeof globalThis!="undefined"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers!="undefined")return Headers;bt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self!="undefined"&&"Response"in self)return self.Response;if(typeof globalThis!="undefined"&&globalThis.Response)return globalThis.Response;if(typeof Response!="undefined")return Response;bt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var UI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var $I=new $n(3e4,6e4);function Pe(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function ze(n,e,t,r,i={}){return Hg(n,i,async()=>{let s={},o={};r&&(e==="GET"?o=r:s={body:JSON.stringify(r)});let c=Fs(Object.assign({key:n.config.apiKey},o)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let h=Object.assign({method:e,headers:u},s);return Ef()||(h.referrerPolicy="no-referrer"),la.fetch()(Qg(n,n.config.apiHost,t,c),h)})}async function Hg(n,e,t){n._canInitEmulator=!1;let r=Object.assign(Object.assign({},UI),e);try{let i=new vh(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw es(n,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let c=s.ok?o.errorMessage:o.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw es(n,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw es(n,"email-already-in-use",o);if(u==="USER_DISABLED")throw es(n,"user-disabled",o);let f=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw Wg(n,f,h);xt(n,f)}}catch(i){if(i instanceof Ye)throw i;xt(n,"network-request-failed",{message:String(i)})}}async function zn(n,e,t,r,i={}){let s=await ze(n,e,t,r,i);return"mfaPendingCredential"in s&&xt(n,"multi-factor-auth-required",{_serverResponse:s}),s}function Qg(n,e,t,r){let i=`${e}${t}?${r}`;return n.config.emulator?FI(n.config,i):`${n.config.apiScheme}://${i}`}function BI(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var vh=class{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Ur(this.auth,"network-request-failed")),$I.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}};function es(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=Ur(n,e,r);return i.customData._tokenResponse=t,i}function Dg(n){return n!==void 0&&n.enterprise!==void 0}var wh=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return BI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}};async function qI(n,e){return ze(n,"GET","/v2/recaptchaConfig",Pe(n,e))}async function jI(n,e){return ze(n,"POST","/v1/accounts:delete",e)}async function Jg(n,e){return ze(n,"POST","/v1/accounts:lookup",e)}function ts(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Yg(n,e=!1){let t=Ke(n),r=await t.getIdToken(e),i=Mh(r);Q(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,o=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:ts(yh(i.auth_time)),issuedAtTime:ts(yh(i.iat)),expirationTime:ts(yh(i.exp)),signInProvider:o||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function yh(n){return Number(n)*1e3}function Mh(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return ca("JWT malformed, contained fewer than 3 sections"),null;try{let i=Ac(t);return i?JSON.parse(i):(ca("Failed to decode base64 JWT payload"),null)}catch(i){return ca("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function xg(n){let e=Mh(n);return Q(e,"internal-error"),Q(typeof e.exp!="undefined","internal-error"),Q(typeof e.iat!="undefined","internal-error"),Number(e.exp)-Number(e.iat)}async function rs(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Ye&&zI(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function zI({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var Ih=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var is=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ts(this.lastLoginAt),this.creationTime=ts(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function ha(n){var e;let t=n.auth,r=await n.getIdToken(),i=await rs(n,Jg(t,{idToken:r}));Q(i==null?void 0:i.users.length,t,"internal-error");let s=i.users[0];n._notifyReloadListener(s);let o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?Zg(s.providerUserInfo):[],c=GI(n.providerData,o),u=n.isAnonymous,h=!(n.email&&s.passwordHash)&&!(c!=null&&c.length),f=u?h:!1,m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new is(s.createdAt,s.lastLoginAt),isAnonymous:f};Object.assign(n,m)}async function Xg(n){let e=Ke(n);await ha(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function GI(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Zg(n){return n.map(e=>{var{providerId:t}=e,r=oa(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}async function KI(n,e){let t=await Hg(n,{},async()=>{let r=Fs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,o=Qg(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();return c["Content-Type"]="application/x-www-form-urlencoded",la.fetch()(o,{method:"POST",headers:c,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function WI(n,e){return ze(n,"POST","/v2/accounts:revokeToken",Pe(n,e))}var ns=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){Q(e.idToken,"internal-error"),Q(typeof e.idToken!="undefined","internal-error"),Q(typeof e.refreshToken!="undefined","internal-error");let t="expiresIn"in e&&typeof e.expiresIn!="undefined"?Number(e.expiresIn):xg(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){Q(e.length!==0,"internal-error");let t=xg(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(Q(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await KI(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,o=new n;return r&&(Q(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),i&&(Q(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(Q(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return bt("not implemented")}};function an(n,e){Q(typeof n=="string"||typeof n=="undefined","internal-error",{appName:e})}var qr=class n{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=oa(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Ih(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new is(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await rs(this,this.stsTokenManager.getToken(this.auth,e));return Q(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Yg(this,e)}reload(){return Xg(this)}_assign(e){this!==e&&(Q(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){Q(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await ha(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Bt(this.auth.app))return Promise.reject($r(this.auth));let e=await this.getIdToken();return await rs(this,jI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,o,c,u,h,f;let m=(r=t.displayName)!==null&&r!==void 0?r:void 0,v=(i=t.email)!==null&&i!==void 0?i:void 0,b=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,R=(o=t.photoURL)!==null&&o!==void 0?o:void 0,P=(c=t.tenantId)!==null&&c!==void 0?c:void 0,S=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,V=(h=t.createdAt)!==null&&h!==void 0?h:void 0,M=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:F,emailVerified:$,isAnonymous:D,providerData:N,stsTokenManager:w}=t;Q(F&&w,e,"internal-error");let p=ns.fromJSON(this.name,w);Q(typeof F=="string",e,"internal-error"),an(m,e.name),an(v,e.name),Q(typeof $=="boolean",e,"internal-error"),Q(typeof D=="boolean",e,"internal-error"),an(b,e.name),an(R,e.name),an(P,e.name),an(S,e.name),an(V,e.name),an(M,e.name);let y=new n({uid:F,auth:e,email:v,emailVerified:$,displayName:m,isAnonymous:D,photoURL:R,phoneNumber:b,tenantId:P,stsTokenManager:p,createdAt:V,lastLoginAt:M});return N&&Array.isArray(N)&&(y.providerData=N.map(_=>Object.assign({},_))),S&&(y._redirectEventId=S),y}static async _fromIdTokenResponse(e,t,r=!1){let i=new ns;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await ha(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];Q(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Zg(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),c=new ns;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:o}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new is(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(u,h),u}};var Ng=new Map;function Fn(n){Un(n instanceof Function,"Expected a class definition");let e=Ng.get(n);return e?(Un(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Ng.set(n,e),e)}var da=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};da.type="NONE";var Eh=da;function _h(n,e,t){return`firebase:${n}:${e}:${t}`}var fa=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=_h(this.userKey,i.apiKey,s),this.fullPersistenceKey=_h("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);return e?qr._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Fn(Eh),e,r);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||Fn(Eh),o=_h(r,e.config.apiKey,e.name),c=null;for(let h of t)try{let f=await h._get(o);if(f){let m=qr._fromJSON(e,f);h!==s&&(c=m),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(o,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(o)}catch{}})),new n(s,e,r))}};function Og(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ey(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(HI(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(ny(e))return"Blackberry";if(ry(e))return"Webos";if(QI(e))return"Safari";if((e.includes("chrome/")||JI(e))&&!e.includes("edge/"))return"Chrome";if(ty(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function HI(n=be()){return/firefox\//i.test(n)}function QI(n=be()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function JI(n=be()){return/crios\//i.test(n)}function ey(n=be()){return/iemobile/i.test(n)}function ty(n=be()){return/android/i.test(n)}function ny(n=be()){return/blackberry/i.test(n)}function ry(n=be()){return/webos/i.test(n)}function YI(n=be()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function XI(){return Af()&&document.documentMode===10}function ZI(n=be()){return YI(n)||ty(n)||ry(n)||ny(n)||/windows phone/i.test(n)||ey(n)}function iy(n,e=[]){let t;switch(n){case"Browser":t=Og(be());break;case"Worker":t=`${Og(be())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${er}/${r}`}var bh=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((o,c)=>{try{let u=e(s);o(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}};async function eE(n,e={}){return ze(n,"GET","/v2/passwordPolicy",Pe(n,e))}var tE=6,Th=class{constructor(e){var t,r,i,s;let o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:tE,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,o,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(r=u.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var Ah=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new pa(this),this.idTokenSubscription=new pa(this),this.beforeStateQueue=new bh(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Kg,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Fn(t)),this._initializationPromise=this.queue(async()=>{var r,i;if(!this._deleted&&(this.persistenceManager=await fa.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Jg(this,{idToken:e}),r=await qr._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Bt(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i==null?void 0:i._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&(u!=null&&u.user)&&(i=u.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return Q(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await ha(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=MI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Bt(this.app))return Promise.reject($r(this));let t=e?Ke(e):null;return t&&Q(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&Q(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Bt(this.app)?Promise.reject($r(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Bt(this.app)?Promise.reject($r(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Fn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await eE(this),t=new Th(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Rt("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await WI(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Fn(e)||this._popupRedirectResolver;Q(t,this,"argument-error"),this.redirectPersistenceManager=await fa.create(this,[Fn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(Q(c,this,"internal-error"),c.then(()=>{o||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Q(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=iy(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&OI(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}};function Ra(n){return Ke(n)}var pa=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Rf(t=>this.observer=t)}get next(){return Q(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Fh={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function nE(n){Fh=n}function rE(n){return Fh.loadJS(n)}function iE(){return Fh.recaptchaEnterpriseScript}function sE(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var oE="recaptcha-enterprise",aE="NO_RECAPTCHA",Sh=class{constructor(e){this.type=oE,this.auth=Ra(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,c)=>{qI(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new wh(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,o(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,o,c){let u=window.grecaptcha;Dg(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{o(h)}).catch(()=>{o(aE)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((s,o)=>{r(this.auth).then(c=>{if(!t&&Dg(window.grecaptcha))i(c,s,o);else{if(typeof window=="undefined"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=iE();u.length!==0&&(u+=c),rE(u).then(()=>{i(c,s,o)}).catch(h=>{o(h)})}}).catch(c=>{o(c)})})}};async function Vg(n,e,t,r=!1){let i=new Sh(n),s;try{s=await i.verify(t)}catch{s=await i.verify(t,!0)}let o=Object.assign({},e);return r?Object.assign(o,{captchaResp:s}):Object.assign(o,{captchaResponse:s}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function Lg(n,e,t,r){var i;if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Vg(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await Vg(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(s)})}function Pa(n,e){let t=Bs(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(Ft(s,e!=null?e:{}))return i;xt(i,"already-initialized")}return t.initialize({options:e})}function cE(n,e){let t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(Fn);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function Ca(n,e,t){let r=Ra(n);Q(r._canInitEmulator,r,"emulator-config-failed"),Q(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let i=!!(t!=null&&t.disableWarnings),s=sy(e),{host:o,port:c}=uE(e),u=c===null?"":`:${c}`;r.config.emulator={url:`${s}//${o}${u}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})}),i||lE()}function sy(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function uE(n){let e=sy(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let s=i[1];return{host:s,port:Mg(r.substr(s.length+1))}}else{let[s,o]=r.split(":");return{host:s,port:Mg(o)}}}function Mg(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function lE(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console!="undefined"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window!="undefined"&&typeof document!="undefined"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var Bn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return bt("not implemented")}_getIdTokenResponse(e){return bt("not implemented")}_linkToIdToken(e,t){return bt("not implemented")}_getReauthenticationResolver(e){return bt("not implemented")}};async function hE(n,e){return ze(n,"POST","/v1/accounts:signUp",e)}async function dE(n,e){return zn(n,"POST","/v1/accounts:signInWithPassword",Pe(n,e))}async function fE(n,e){return zn(n,"POST","/v1/accounts:signInWithEmailLink",Pe(n,e))}async function pE(n,e){return zn(n,"POST","/v1/accounts:signInWithEmailLink",Pe(n,e))}var ss=class n extends Bn{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Lg(e,t,"signInWithPassword",dE);case"emailLink":return fE(e,{email:this._email,oobCode:this._password});default:xt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Lg(e,r,"signUpPassword",hE);case"emailLink":return pE(e,{idToken:t,email:this._email,oobCode:this._password});default:xt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function Br(n,e){return zn(n,"POST","/v1/accounts:signInWithIdp",Pe(n,e))}var mE="http://localhost",qn=class n extends Bn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):xt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=oa(t,["providerId","signInMethod"]);if(!r||!i)return null;let o=new n(r,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return Br(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Br(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Br(e,t)}buildRequest(){let e={requestUri:mE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Fs(t)}return e}};async function gE(n,e){return ze(n,"POST","/v1/accounts:sendVerificationCode",Pe(n,e))}async function yE(n,e){return zn(n,"POST","/v1/accounts:signInWithPhoneNumber",Pe(n,e))}async function _E(n,e){let t=await zn(n,"POST","/v1/accounts:signInWithPhoneNumber",Pe(n,e));if(t.temporaryProof)throw es(n,"account-exists-with-different-credential",t);return t}var vE={USER_NOT_FOUND:"user-not-found"};async function wE(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return zn(n,"POST","/v1/accounts:signInWithPhoneNumber",Pe(n,t),vE)}var os=class n extends Bn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return yE(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return _E(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return wE(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};function IE(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function EE(n){let e=Xn(Zn(n)).link,t=e?Xn(Zn(e)).deep_link_id:null,r=Xn(Zn(n)).deep_link_id;return(r?Xn(Zn(r)).link:null)||r||t||e||n}var ma=class n{constructor(e){var t,r,i,s,o,c;let u=Xn(Zn(e)),h=(t=u.apiKey)!==null&&t!==void 0?t:null,f=(r=u.oobCode)!==null&&r!==void 0?r:null,m=IE((i=u.mode)!==null&&i!==void 0?i:null);Q(h&&f&&m,"argument-error"),this.apiKey=h,this.operation=m,this.code=f,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=u.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=EE(e);try{return new n(t)}catch{return null}}};var jr=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return ss._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=ma.parseLink(t);return Q(r,"argument-error"),ss._fromEmailAndCode(e,r.code,r.tenantId)}};jr.PROVIDER_ID="password";jr.EMAIL_PASSWORD_SIGN_IN_METHOD="password";jr.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var Rh=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var zr=class extends Rh{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var as=class n extends zr{constructor(){super("facebook.com")}static credential(e){return qn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};as.FACEBOOK_SIGN_IN_METHOD="facebook.com";as.PROVIDER_ID="facebook.com";var cs=class n extends zr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return qn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};cs.GOOGLE_SIGN_IN_METHOD="google.com";cs.PROVIDER_ID="google.com";var us=class n extends zr{constructor(){super("github.com")}static credential(e){return qn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};us.GITHUB_SIGN_IN_METHOD="github.com";us.PROVIDER_ID="github.com";var ls=class n extends zr{constructor(){super("twitter.com")}static credential(e,t){return qn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};ls.TWITTER_SIGN_IN_METHOD="twitter.com";ls.PROVIDER_ID="twitter.com";var hs=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await qr._fromIdTokenResponse(e,r,i),o=Fg(r);return new n({user:s,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Fg(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Fg(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var Ph=class n extends Ye{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function oy(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?Ph._fromErrorAndOperation(n,s,e,r):s})}async function bE(n,e,t=!1){let r=await rs(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return hs._forOperation(n,"link",r)}async function TE(n,e,t=!1){let{auth:r}=n;if(Bt(r.app))return Promise.reject($r(r));let i="reauthenticate";try{let s=await rs(n,oy(r,i,e,n),t);Q(s.idToken,r,"internal-error");let o=Mh(s.idToken);Q(o,r,"internal-error");let{sub:c}=o;return Q(n.uid===c,r,"user-mismatch"),hs._forOperation(n,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&xt(r,"user-mismatch"),s}}async function AE(n,e,t=!1){if(Bt(n.app))return Promise.reject($r(n));let r="signIn",i=await oy(n,r,e),s=await hs._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}function Uh(n,e,t,r){return Ke(n).onAuthStateChanged(e,t,r)}function SE(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:start",Pe(n,e))}function RE(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:finalize",Pe(n,e))}function PE(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:start",Pe(n,e))}function CE(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:finalize",Pe(n,e))}var ga="__sak";var ya=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(ga,"1"),this.storage.removeItem(ga),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var kE=1e3,DE=10,_a=class extends ya{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=ZI(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},s=this.storage.getItem(r);XI()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,DE):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},kE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};_a.type="LOCAL";var ka=_a;var Ch=class extends ya{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Ch.type="SESSION";function xE(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var va=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(o).map(async h=>h(t.origin,s)),u=await xE(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};va.receivers=[];function ay(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var kh=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel!="undefined"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((c,u)=>{let h=ay("",20);i.port1.start();let f=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:i,onMessage(m){let v=m;if(v.data.eventId===h)switch(v.data.status){case"ack":clearTimeout(f),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(v.data.response);break;default:clearTimeout(f),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function Ug(){return window}function cy(){return typeof Ug().WorkerGlobalScope!="undefined"&&typeof Ug().importScripts=="function"}async function NE(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function OE(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function VE(){return cy()?self:null}var uy="firebaseLocalStorageDb",LE=1,wa="firebaseLocalStorage",ly="fbase_key",jn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Da(n,e){return n.transaction([wa],e?"readwrite":"readonly").objectStore(wa)}function ME(){let n=indexedDB.deleteDatabase(uy);return new jn(n).toPromise()}function Dh(){let n=indexedDB.open(uy,LE);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(wa,{keyPath:ly})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(wa)?e(r):(r.close(),await ME(),e(await Dh()))})})}async function $g(n,e,t){let r=Da(n,!0).put({[ly]:e,value:t});return new jn(r).toPromise()}async function FE(n,e){let t=Da(n,!1).get(e),r=await new jn(t).toPromise();return r===void 0?null:r.value}function Bg(n,e){let t=Da(n,!0).delete(e);return new jn(t).toPromise()}var UE=800,$E=3,Ia=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Dh(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>$E)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return cy()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=va._getInstance(VE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await NE(),!this.activeServiceWorker)return;this.sender=new kh(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||OE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Dh();return await $g(e,ga,"1"),await Bg(e,ga),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>$g(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>FE(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Bg(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=Da(i,!1).getAll();return new jn(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),UE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Ia.type="LOCAL";var xa=Ia;function BE(n,e){return ze(n,"POST","/v2/accounts/mfaSignIn:start",Pe(n,e))}function qE(n,e){return ze(n,"POST","/v2/accounts/mfaSignIn:finalize",Pe(n,e))}function jE(n,e){return ze(n,"POST","/v2/accounts/mfaSignIn:finalize",Pe(n,e))}var HT=sE("rcb"),QT=new $n(3e4,6e4);var zE="recaptcha";async function GE(n,e,t){var r;let i=await t.verify();try{Q(typeof i=="string",n,"argument-error"),Q(t.type===zE,n,"argument-error");let s;if(typeof e=="string"?s={phoneNumber:e}:s=e,"session"in s){let o=s.session;if("phoneNumber"in s)return Q(o.type==="enroll",n,"internal-error"),(await SE(n,{idToken:o.credential,phoneEnrollmentInfo:{phoneNumber:s.phoneNumber,recaptchaToken:i}})).phoneSessionInfo.sessionInfo;{Q(o.type==="signin",n,"internal-error");let c=((r=s.multiFactorHint)===null||r===void 0?void 0:r.uid)||s.multiFactorUid;return Q(c,n,"missing-multi-factor-info"),(await BE(n,{mfaPendingCredential:o.credential,mfaEnrollmentId:c,phoneSignInInfo:{recaptchaToken:i}})).phoneResponseInfo.sessionInfo}}else{let{sessionInfo:o}=await gE(n,{phoneNumber:s.phoneNumber,recaptchaToken:i});return o}}finally{t._reset()}}var ds=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Ra(e)}verifyPhoneNumber(e,t){return GE(this.auth,e,Ke(t))}static credential(e,t){return os._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?os._fromTokenResponse(t,r):null}};ds.PROVIDER_ID="phone";ds.PHONE_SIGN_IN_METHOD="phone";var fs=class extends Bn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Br(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Br(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Br(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function KE(n){return AE(n.auth,new fs(n),n.bypassAuthState)}function WE(n){let{auth:e,user:t}=n;return Q(t,e,"internal-error"),TE(t,new fs(n),n.bypassAuthState)}async function HE(n){let{auth:e,user:t}=n;return Q(t,e,"internal-error"),bE(t,new fs(n),n.bypassAuthState)}var xh=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return KE;case"linkViaPopup":case"linkViaRedirect":return HE;case"reauthViaPopup":case"reauthViaRedirect":return WE;default:xt(this.auth,"internal-error")}}resolve(e){Un(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Un(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var QE=new $n(2e3,1e4);var Nh=class n extends xh{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return Q(e,this.auth,"internal-error"),e}async onExecution(){Un(this.filter.length===1,"Popup operations only handle one event");let e=ay();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ur(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Ur(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ur(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,QE.get())};e()}};Nh.currentPopupAction=null;var JT=10*60*1e3;var YT=new $n(3e4,6e4);var XT=new $n(5e3,15e3);var ZT=encodeURIComponent("fac");var Ea=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return bt("unexpected MultiFactorSessionType")}}},Oh=class n extends Ea{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return RE(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return qE(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},ba=class{constructor(){}static assertion(e){return Oh._fromCredential(e)}};ba.FACTOR_ID="phone";var Ta=class{static assertionForEnrollment(e,t){return Aa._fromSecret(e,t)}static assertionForSignIn(e,t){return Aa._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;Q(typeof((t=r.user)===null||t===void 0?void 0:t.auth)!="undefined","internal-error");let i=await PE(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return Sa._fromStartTotpMfaEnrollmentResponse(i,r.user.auth)}};Ta.FACTOR_ID="totp";var Aa=class n extends Ea{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return Q(typeof this.secret!="undefined",e,"argument-error"),CE(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){Q(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return jE(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Sa=class n{constructor(e,t,r,i,s,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var r;let i=!1;return(aa(e)||aa(t))&&(i=!0),i&&(aa(e)&&(e=((r=this.auth.currentUser)===null||r===void 0?void 0:r.email)||"unknownuser"),aa(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function aa(n){return typeof n=="undefined"||(n==null?void 0:n.length)===0}var qg="@firebase/auth",jg="1.7.9";var Vh=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){Q(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function JE(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function YE(n){$t(new it("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;Q(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:iy(n)},h=new Ah(r,i,s,u);return cE(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),$t(new it("auth-internal",e=>{let t=Ra(e.getProvider("auth").getImmediate());return(r=>new Vh(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),ht(qg,jg,JE(n)),ht(qg,jg,"esm2017")}var XE=5*60,e0=vf("authIdTokenMaxAge")||XE;function ZE(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}nE({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=Ur("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",ZE().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});YE("Browser");var nb="firebase",rb="10.14.1";ht(nb,rb,"app");var $h={apiKey:"AIzaSyAgzT_36UFR7apvEcqCdTqubEPnCdzxQVM",authDomain:"hussain-protein.firebaseapp.com",projectId:"hussain-protein",storageBucket:"hussain-protein.firebasestorage.app",messagingSenderId:"587101106932",appId:"1:587101106932:web:79056e85832ad9680b24a1"};mt();mt();function ib(n){n.CapacitorUtils.Synapse=new Proxy({},{get(e,t){return new Proxy({},{get(r,i){return(s,o,c)=>{let u=n.Capacitor.Plugins[t];if(u===void 0){c(new Error(`Capacitor plugin ${t} not found`));return}if(typeof u[i]!="function"){c(new Error(`Method ${i} not found in Capacitor plugin ${t}`));return}(async()=>{try{let h=await u[i](s);o(h)}catch(h){c(h)}})()}}})}})}function sb(n){n.CapacitorUtils.Synapse=new Proxy({},{get(e,t){return n.cordova.plugins[t]}})}function hy(n=!1){typeof window>"u"||(window.CapacitorUtils=window.CapacitorUtils||{},window.Capacitor!==void 0&&!n?ib(window):window.cordova!==void 0&&sb(window))}qh();var ab=lt("Filesystem",{web:()=>Promise.resolve().then(()=>(py(),fy)).then(n=>new n.FilesystemWeb)});hy();mt();var cb=lt("Share",{web:()=>Promise.resolve().then(()=>(gy(),my)).then(n=>new n.ShareWeb)});typeof window!="undefined"&&(window.NL_OS||location.port==="53917")&&!window.hpDesktop&&(window.hpDesktop={host:""});if(typeof window!="undefined"&&window.hpDesktop){let n=document.createElement("style");n.textContent=".wrap{max-width:820px!important}",document.head.appendChild(n)}var yy=new URLSearchParams(location.search).has("emu")||(()=>{try{return localStorage.getItem("hp-emu")==="1"}catch{return!1}})();if(yy)try{localStorage.setItem("hp-emu","1")}catch{}var _y=qc($h),Gh=Pa(_y,{persistence:[xa,ka]}),Ge=dg(_y,{localCache:Pg({tabManager:Cg()})}),ub=Pa(qc($h,"vault"),{persistence:[xa,ka]});yy&&(Ca(Gh,"http://127.0.0.1:9099",{disableWarnings:!0}),Ca(ub,"http://127.0.0.1:9099",{disableWarnings:!0}),hg(Ge,"127.0.0.1",8080));var lb="kherasuch@gmail.com",vy=n=>n===lb||/@(main|server)\.hussainprotein\.app$/.test(n||"")||!!n&&!/\.hussainprotein\.app$/.test(n);var wy="hp-pending",hb=new Set,Iy=()=>{try{return parseInt(localStorage.getItem(wy)||"0",10)||0}catch{return 0}},db=n=>{try{localStorage.setItem(wy,String(Math.max(0,n)))}catch{}hb.forEach(e=>e(Iy()))};var zh=!1,fb=async()=>{if(!zh){zh=!0;try{await fg(Ge),db(0)}catch{}finally{zh=!1}}};Iy()>0&&fb();var La=/[ً-ٰٟـ]/g,Ey={\u0633\u0631\u06AF\u0648\u062F\u06BE\u0627:"Sargodha",\u0686\u06A9\u0648\u0627\u0644:"Chakwal",\u0631\u0627\u0648\u0644\u067E\u0646\u0688\u06CC:"Rawalpindi",\u0645\u06CC\u0627\u0646\u0648\u0627\u0644\u06CC:"Mianwali","\u0641\u06CC\u0635\u0644 \u0622\u0628\u0627\u062F":"Faisalabad",\u0641\u06CC\u0635\u0644\u0622\u0628\u0627\u062F:"Faisalabad",\u062C\u06C1\u0644\u0645:"Jhelum",\u0644\u0627\u06C1\u0648\u0631:"Lahore",\u06A9\u06C1\u0648\u0679\u06C1:"Kahuta","\u0644\u0648\u0626\u06CC\u0631 \u062F\u06CC\u0631":"Lower Dir","\u0644\u0648\u0626\u0631 \u062F\u06CC\u0631":"Lower Dir",\u0645\u0631\u062F\u0627\u0646:"Mardan",\u06AF\u062C\u0631\u0627\u0646\u0648\u0627\u0644\u06C1:"Gujranwala",\u06AF\u0648\u062C\u0631\u0627\u0646\u0648\u0627\u0644\u06C1:"Gujranwala",\u06AF\u062C\u0631\u0627\u062A:"Gujrat",\u0645\u0644\u062A\u0627\u0646:"Multan",\u0633\u0627\u06C1\u06CC\u0648\u0627\u0644:"Sahiwal",\u0627\u0648\u06A9\u0627\u0691\u06C1:"Okara",\u0628\u06C1\u0627\u0648\u0644\u067E\u0648\u0631:"Bahawalpur",\u067E\u0634\u0627\u0648\u0631:"Peshawar",\u0627\u0679\u06A9:"Attock",\u062E\u0648\u0634\u0627\u0628:"Khushab",\u0628\u06BE\u06A9\u0631:"Bhakkar","\u0688\u06CC \u062C\u06CC \u062E\u0627\u0646":"DG Khan","\u0631\u062D\u06CC\u0645 \u06CC\u0627\u0631 \u062E\u0627\u0646":"Rahim Yar Khan",\u0633\u06CC\u0627\u0644\u06A9\u0648\u0679:"Sialkot",\u0634\u06CC\u062E\u0648\u067E\u0648\u0631\u06C1:"Sheikhupura",\u0642\u0635\u0648\u0631:"Kasur",\u062C\u06BE\u0646\u06AF:"Jhang",\u0633\u0648\u0627\u062A:"Swat","\u0627\u06CC\u0628\u0679 \u0622\u0628\u0627\u062F":"Abbottabad",\u0645\u0627\u0646\u0633\u06C1\u0631\u06C1:"Mansehra",\u06A9\u0648\u06C1\u0627\u0679:"Kohat",\u0686\u0627\u0631\u0633\u062F\u06C1:"Charsadda",\u0646\u0648\u0634\u06C1\u0631\u06C1:"Nowshera",\u0635\u0648\u0627\u0628\u06CC:"Swabi",\u06A9\u0631\u0627\u0686\u06CC:"Karachi",\u062D\u06CC\u062F\u0631\u0622\u0628\u0627\u062F:"Hyderabad","\u0627\u0633\u0644\u0627\u0645 \u0622\u0628\u0627\u062F":"Islamabad","\u0645\u0646\u0688\u06CC \u0628\u06C1\u0627\u0624\u0627\u0644\u062F\u06CC\u0646":"Mandi Bahauddin","\u0645\u0646\u0688\u06CC \u0628\u06C1\u0627\u0627\u0644\u062F\u06CC\u0646":"Mandi Bahauddin"},Ay=n=>n.replace(La,"").replace(/ھ/g,"\u06C1").replace(/\s+/g,""),pb=Object.keys(Ey).map(n=>[Ay(n),Ey[n]]).sort((n,e)=>e[0].length-n[0].length),mb={Fsd:"Faisalabad",Srg:"Sargodha",Guj:"Gujranwala",Swl:"Sahiwal",Mul:"Multan",Ryk:"Rahim Yar Khan",Kri:"Karachi",Rwp:"Rawalpindi",Lhr:"Lahore",Isb:"Islamabad",Pwr:"Peshawar",Hyd:"Hyderabad"},gb={Gujrawala:"Gujranwala","Rahim Yar Khan":"Rahim Yar Khan"},yb={\u062C\u0646\u0648\u0631\u06CC:1,\u0641\u0631\u0648\u0631\u06CC:2,\u0645\u0627\u0631\u0686:3,\u0627\u067E\u0631\u06CC\u0644:4,\u0645\u0626\u06CC:5,\u062C\u0648\u0646:6,\u062C\u0648\u0644\u0627\u0626\u06CC:7,\u0627\u06AF\u0633\u062A:8,\u0633\u062A\u0645\u0628\u0631:9,\u0627\u06A9\u062A\u0648\u0628\u0631:10,\u0646\u0648\u0645\u0628\u0631:11,\u062F\u0633\u0645\u0628\u0631:12};function Va(n){n=n.replace(La,"").replace(/[*●~:"]/g," ").replace(/\s+/g," ").trim();let e=Ay(n);for(let[t,r]of pb)if(e.includes(t))return r;return n.replace(/\s*برائلر.*$/,"").trim()||n}function by(n,e){let t=n.slice(0,80),r=t.match(/(\d{1,2})\/(\d{1,2})\/(20\d\d)/);return r?r[3]+"-"+r[2].padStart(2,"0")+"-"+r[1].padStart(2,"0"):(r=t.replace(La,"").match(/(\d{1,2})\s*(جنوری|فروری|مارچ|اپریل|مئی|جون|جولائی|اگست|ستمبر|اکتوبر|نومبر|دسمبر)\s*(20\d\d)/),r?r[3]+"-"+String(yb[r[2]]).padStart(2,"0")+"-"+r[1].padStart(2,"0"):e)}function Ty(n,e,t){let r=n.replace(La,""),i=(c,u,h)=>{let f=t[e]=t[e]||{};f[c]=f[c]||{},f[c][u]==null&&(f[c][u]=h)};if(/مزدا\s*لوڈنگ/.test(r)){for(let c of r.matchAll(/(?:🐓\s*\*|\*\s*●\s*)([^*\n]+?)\*\s*(\d{3})/g))i("b",Va(c[1])+" Mazda",+c[2]);return}for(let c of r.matchAll(/\*\s*(Mandi Bahauddin|[A-Z][a-z]+(?: [A-Z][a-z]+)*)\s*\*\s*\n\s*\*Broiler\*[\s\S]{0,120}?Rate\*?\s*=\s*\*?\s*❤?\s*(\d{3})/g))i("b",c[1],+c[2]);for(let c of r.matchAll(/میاں برہان صاحب\*?\s*(\d{3})\s*>\s*\d{3}\s*(?:بڑا|موٹا)\s*مال\s*(?:\d{3}\s*-\s*)?(\d{3})\s*چھوٹا\s*مال/g))i("b","Lahore Mandi Small",+c[2]),i("o","Lahore Mandi Small",+c[1]);for(let c of r.matchAll(/●\s*([^\n●]*?)\s*برائلر\s*(?:انا[ؤو]نسمنٹ|فارم نرخ)\s*[:~]?\s*\*?\s*[:~]?\s*"?\s*(\d{3})/g))i("b",Va(c[1]),+c[2]);let s=r.match(/Lahore Farm Rate:\D{0,6}(\d{3})/);s&&i("b","Lahore",+s[1]);let o=(c,u,h)=>{h&&(i("b",c,+h),u&&i("o",c,+u))};for(let c of r.matchAll(/●\s*(Fsd|Srg|Guj|Swl|Mul|Ryk|Kri|Rwp|Lhr|Isb|Pwr|Hyd):\s*\*?\s*(\d{3})(?:\s*\((\d{3})\)\s*(\d{3})?)?/g))i("b",mb[c[1]],+c[2]),c[1]==="Rwp"&&c[3]&&o("Rawalpindi Mandi",c[3],c[4]||c[3]);for(let c of r.matchAll(/●\s*(Toll?inton|Sheran'?\s?wala)\s*Mandi:\s*\*?\s*(\d{3})(?:\s*(?:➤|=>|>|-|–)\s*(\d{3}))?/gi))o(/^t/i.test(c[1])?"Tollinton Mandi":"Sheranwala Mandi",c[3]?c[2]:null,c[3]||c[2]);{let c=r.match(/([^\n●*]+?)\s*برائلر\s*منڈی\s*اوپن\s*[:؛;]?\s*\*?\s*(\d{3,5})/);if(c){let u=S=>S>2e3?Math.round(S/40):S,h=Va(c[1])+" Mandi",f=+c[2],m=r.slice(c.index),v=m.match(/چھوٹا\s*مال\s*منڈی\s*سیل\s*[:؛;]?\s*\*?\s*(\d{3,5})/);v&&(m=m.replace(v[0],""));let b=m.match(/لیس[^\d\n]{0,15}?(\d{2,5})/),R=m.match(/منڈی\s*سیل\s*[:؛;]?\s*\*?\s*(\d{3,5})/),P=R?+R[1]:b?f-+b[1]:null;P&&(i("b",h,u(P)),i("o",h,u(f))),v&&(i("b",h+" Small",u(+v[1])),i("o",h+" Small",u(f)))}}for(let c of r.matchAll(/🐓\s*\*([^*\n]+)\*\s*(\d{3})(?:\s*\((\d{3})\)\s*(\d{3})(?:\s*(?:➤|=>|>|-|–)\s*(\d{3}))?)?/g)){let u=Va(c[1]);i("b",u,+c[2]),c[3]&&o(u+" Mandi",c[3],c[5]||c[4])}if(s=r.match(/Sel Rate\s*=\D{0,6}(\d{2,3}(?:\.\d+)?)/),s&&i("c","Day Old Chicks",+s[1]),/chick|چوز/i.test(r)){for(let c of r.matchAll(/🐥\s*\*([A-Z][A-Z ]+?)\*\s*([\d.]+)/g)){let u=+c[2];if(u>10&&u<300){let h=c[1].trim().toLowerCase().replace(/\b\w/g,f=>f.toUpperCase());i("c",gb[h]||h,u)}}for(let c of r.matchAll(/●\s*\*?([A-Z][a-z]+(?: [A-Z][a-z]+)*):\*?\s*([\d.]+)/g)){let u=+c[2];u>10&&u<300&&i("c",c[1],u)}}}function Sy(n,e){let t={},r=/^\[?(\d{1,2})\/(\d{1,2})\/(20\d\d),? \d{1,2}:\d\d(?::\d\d)?\s?(?:[ap]\.?m\.?|[AP]M)?\]? (?:- )?/gm,i=[...n.matchAll(r)];return i.length?(i.forEach((s,o)=>{let c=n.slice(s.index+s[0].length,o+1<i.length?i[o+1].index:n.length),u=s[3]+"-"+s[2].padStart(2,"0")+"-"+s[1].padStart(2,"0");Ty(c,by(c.replace(/^[^:]{0,40}:\s*/,""),u),t)}),t):(Ty(n,by(n,e),t),t)}var W=n=>document.querySelector(n),me=n=>String(n==null?"":n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Wr=n=>n==null?"...":(Math.round(n*100)/100).toLocaleString("en-US",{maximumFractionDigits:2}),fe=n=>n==null?"...":Math.round(n).toLocaleString("en-US"),He=n=>n.slice(8)+"/"+n.slice(5,7)+"/"+n.slice(2,4),Gn=n=>n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0"),un=()=>Gn(new Date),_b=n=>/[؀-ۿ]/.test(n),cn=n=>_b(n)?`<span class="ur">${me(n)}</span>`:me(n),vb=n=>Object.values(n).reduce((e,t)=>e+Object.keys(t.b||{}).length+Object.keys(t.c||{}).length,0),Py={},Kr={},pt={},ie={},Ot="",Cy="",Hh="b",ja={wx:{},news:[]},Qh={},ne={get(n,e){try{let t=localStorage.getItem("hp-rates-"+n);return t?JSON.parse(t):e}catch{return e}},set(n,e){try{localStorage.setItem("hp-rates-"+n,JSON.stringify(e))}catch{}}};function ky(){ie={};for(let n of[Py,Kr])for(let e in n)for(let t of["b","c","o"])for(let r in n[e][t]||{}){let i=ie[e]=ie[e]||{b:{},c:{},o:{}};i[t][r==="Janjua Sel"?"Day Old Chicks":r]=n[e][t][r]}}var ct=n=>Object.keys(ie).filter(e=>Object.keys(ie[e][n]).length).sort();function ps(n,e,t){let r=ct(n).filter(s=>ie[s][n][e]!=null&&(!t||s<t)),i=r[r.length-1];return i?[i,ie[i][n][e]]:null}function Gr(n,e,t,r){let i=ct(n).filter(s=>s>=t&&s<=r&&ie[s][n][e]!=null).map(s=>ie[s][n][e]);return i.length?i.reduce((s,o)=>s+o,0)/i.length:null}var Dy=(n,e)=>{let t=Object.keys(pt).filter(r=>r>=n&&r<=e).map(r=>pt[r]);return t.length?t.reduce((r,i)=>r+i,0)/t.length:null},De=(n,e)=>{let t=new Date(n+"T12:00:00");return t.setDate(t.getDate()+e),Gn(t)},Ma=["#17324d","#1f7a4d","#b4541c","#6b4bb4","#b42318","#0f7c8c","#8a5a12","#c2185b"],wb={b:["Lahore","Rawalpindi","Sargodha","Multan","Karachi"],c:["Lahore","Multan","Day Old Chicks"]},Ib=n=>n<=24?"#8fb8de":n<=29?"#cfe3f3":n<=34?"#f6c28b":n<=38?"#f08c4a":"#d9480f",Xh=()=>ja.news.map(n=>({d:n.d,t:n.t,s:n.s,u:n.u})).concat(Object.entries(Qh).map(([n,e])=>({d:e.d,t:e.t,s:"\u0627\u067E\u0646\u06CC",own:n}))).filter(n=>n.d&&n.t).sort((n,e)=>n.d<e.d?-1:n.d>e.d?1:0);function Eb(){let n=[],e=un(),t=ne.get("hx",{}),r=(V,M)=>{t[V]!==e&&n.push(`<div class="hint" data-h="${V}"><button type="button" class="hx" data-hx="${V}" aria-label="Close">\u2715</button>${M}</div>`)},i=ct("b"),s=(V,M)=>ie[V]&&ie[V].b[M],o="Mandi Bahauddin",c=["Sargodha","Rawalpindi","Faisalabad"],u=i.filter(V=>s(V,o)!=null),h=u[u.length-1],f=u[u.length-2];if(h&&f&&h>=De(e,-1)){let V=s(h,o)-s(f,o);if(V){let M=0,F=0;for(let $=1;$<u.length-1;$++){let D=s(u[$],o)-s(u[$-1],o);if(!D||Math.sign(D)!==Math.sign(V))continue;let N=De(u[$],1),w=0,p=0;c.forEach(y=>{s(N,y)!=null&&s(u[$],y)!=null&&(w++,Math.sign(s(N,y)-s(u[$],y))===Math.sign(V)&&p++)}),w&&(M++,p*2>w&&F++)}r("mb",`<b class="ur">\u{1F319} \u0645\u0646\u0688\u06CC \u0628\u06C1\u0627\u0624\u0627\u0644\u062F\u06CC\u0646 ${h===e?"\u0622\u062C":He(h).slice(0,5)} \u0634\u0627\u0645 <span class="${V<0?"dn":"up"}">${V<0?"\u25BC":"\u25B2"}${Math.abs(V)}</span> (${fe(s(h,o))})</b><p class="ur">\u0627\u06AF\u0644\u06CC \u0635\u0628\u062D \u0633\u0631\u06AF\u0648\u062F\u06BE\u0627\u060C \u0631\u0627\u0648\u0644\u067E\u0646\u0688\u06CC\u060C \u0641\u06CC\u0635\u0644 \u0622\u0628\u0627\u062F \u0645\u06CC\u06BA ${V<0?"\u06A9\u0645\u06CC":"\u0627\u0636\u0627\u0641\u06D2"} \u06A9\u0627 \u0627\u0645\u06A9\u0627\u0646</p>${M?`<small class="ur">\u067E\u0686\u06BE\u0644\u06D2 \u0631\u06CC\u06A9\u0627\u0631\u0688 \u0645\u06CC\u06BA ${M} \u0628\u0627\u0631 \u0627\u06CC\u0633\u0627 \u06C1\u0648\u0627\u060C ${F} \u0628\u0627\u0631 \u0627\u06AF\u0644\u06CC \u0635\u0628\u062D \u0631\u06CC\u0679 ${V<0?"\u06AF\u0631\u0627":"\u0628\u0691\u06BE\u0627"} \xB7 \u0627\u0646\u062F\u0627\u0632\u06C1 \u06C1\u06D2\u060C \u06AF\u0627\u0631\u0646\u0679\u06CC \u0646\u06C1\u06CC\u06BA</small>`:""}`)}}let m="Day Old Chicks",v=Gr("c",m,De(e,-42),De(e,-35)),b=Gr("c",m,De(e,-90),De(e,-60));if(v&&b&&(v/b>=1.15||v/b<=.87)){let V=v>b;r("ck",`<b class="ur">\u{1F423} \u0686\u0648\u0632\u06C1 5 \u06C1\u0641\u062A\u06D2 \u067E\u06C1\u0644\u06D2 ${fe(v)} \u062A\u06BE\u0627 (\u0627\u0633 \u0633\u06D2 \u067E\u06C1\u0644\u06D2 ${fe(b)})</b><p class="ur">${V?"\u06CC\u0639\u0646\u06CC \u0632\u06CC\u0627\u062F\u06C1 \u0686\u0648\u0632\u06D2 \u0688\u0627\u0644\u06D2 \u06AF\u0626\u06D2\u060C \u0627\u0628 \u0645\u0627\u0644 \u0632\u06CC\u0627\u062F\u06C1 \u0622 \u0633\u06A9\u062A\u0627 \u06C1\u06D2\u060C \u0631\u06CC\u0679 \u067E\u0631 \u062F\u0628\u0627\u0624":"\u06CC\u0639\u0646\u06CC \u06A9\u0645 \u0686\u0648\u0632\u06D2 \u0688\u0627\u0644\u06D2 \u06AF\u0626\u06D2\u060C \u0627\u0628 \u0645\u0627\u0644 \u06A9\u0645 \u0622 \u0633\u06A9\u062A\u0627 \u06C1\u06D2\u060C \u0631\u06CC\u0679 \u0627\u0648\u067E\u0631 \u062C\u0627 \u0633\u06A9\u062A\u0627 \u06C1\u06D2"}</p><small class="ur">\u0686\u0648\u0632\u06D2 \u0633\u06D2 \u0645\u0631\u063A\u06CC \u0628\u0646\u0646\u06D2 \u0645\u06CC\u06BA 35 \u0633\u06D2 40 \u062F\u0646</small>`)}let R=ja.wx.Lahore||{},P=Object.keys(R).sort(),S=P[P.length-1];if(S&&S>=De(e,-3)){let V=($,D)=>{let N=P.filter(w=>w>=$&&w<=D).map(w=>R[w]);return N.length?N.reduce((w,p)=>w+p,0)/N.length:null},M=V(De(S,-6),S),F=V(De(S,-13),De(S,-7));if(M!=null&&F!=null&&Math.abs(M-F)>=2){let $=[];for(let D=2;D>=0;D--){let N=new Date(S.slice(0,7)+"-15T12:00:00");N.setMonth(N.getMonth()-D);let w=Gn(N).slice(0,7),p=V(w+"-01",w+"-31"),y=Zh("b","all").filter(_=>_[0].startsWith(w)).map(_=>_[1]);p!=null&&y.length&&$.push(`${Math.round(p)}\xB0 \u2192 ${fe(y.reduce((_,E)=>_+E,0)/y.length)}`)}r("wx",`<b class="ur">\u{1F321} \u0644\u0627\u06C1\u0648\u0631: \u067E\u0686\u06BE\u0644\u06D2 7 \u062F\u0646 \u0627\u0648\u0633\u0637 ${Math.round(M)}\xB0 \xB7 ${M<F?"\u0633\u0631\u062F\u06CC \u0628\u0691\u06BE \u0631\u06C1\u06CC \u06C1\u06D2":"\u06AF\u0631\u0645\u06CC \u0628\u0691\u06BE \u0631\u06C1\u06CC \u06C1\u06D2"}</b>${$.length?`<small>${$.join(" \xB7 ")}</small>`:""}`)}}return n.length?`<h2><span class="ur">\u0622\u062C \u06A9\u0627 \u0627\u0634\u0627\u0631\u06C1</span></h2><div class="hints">${n.join("")}</div>`:""}function bb(){let n=ne.get("rng",0),e=ct("b"),t=n&&e.length?De(e[e.length-1],-n):"",r=Xh().map((s,o)=>({...s,n:o+1})).filter(s=>s.d>=t).reverse(),i=ne.get("nwo",!1);return`<div class="fold${i?" op":""}" id="nwf"><span class="ur">\u{1F4F0} \u062E\u0628\u0631\u06CC\u06BA \u0627\u0648\u0631 \u0648\u062C\u0648\u06C1\u0627\u062A</span><span class="cnt">${r.length}</span><span class="ar">${i?"\u25B4":"\u25BE"}</span></div>${i?`<div class="card lst">${r.map(s=>`<div class="ev"><b${s.own?' class="own"':""}>${s.n}</b><span class="d">${He(s.d).slice(0,5)}</span><span class="ur et">${me(s.t)}</span>${s.own?`<button type="button" class="evx" data-nx="${s.own}" aria-label="Delete">\u2715</button>`:s.u?`<a href="${me(s.u)}" target="_blank" rel="noopener">\u{1F4F0} ${me(s.s)}</a>`:`<i class="ur">\u{1F4AC} ${me(s.s)}</i>`}</div>`).join("")}<div class="ev nadd"><input type="date" id="nwd" value="${un()}"><input id="nwt" class="ur" placeholder="\u0627\u067E\u0646\u06CC \u0648\u062C\u06C1 \u0644\u06A9\u06BE\u06CC\u06BA" maxlength="120"><button type="button" class="ok" id="nws">+</button></div><div class="msg" id="nwm"></div></div>`:""}`}function Tb(n,e,t){let r=n==="b"&&ne.get("nw",!1),i=n==="b"&&ne.get("wx",!1),s=ja.wx.Lahore||{},o=ne.get("rng",0),c=ct(n),u=396,h=n==="b"?200:170,f=h+(i?12:0),m={l:36,r:8,t:r?24:8,b:20+(i?12:0)},v=o?c.filter(p=>p>=De(c[c.length-1],-o)):c;if(v.length<2)return"";let b=+new Date(v[0]),R=+new Date(v[v.length-1]),P=e.map(p=>p.startsWith("@")?Zh(n,p.slice(1)).filter(y=>y[0]>=v[0]):v.filter(y=>ie[y][n][p]!=null).map(y=>[y,ie[y][n][p]]));t&&P.push(Object.keys(pt).sort().filter(p=>p>=v[0]).map(p=>[p,pt[p]]));let S=P.flat().map(p=>p[1]);if(!S.length)return"";let V=Math.min(...S),M=Math.max(...S),F=(M-V)*.08||5;V-=F,M+=F;let $=p=>m.l+(+new Date(p)-b)/(R-b||1)*(u-m.l-m.r),D=p=>m.t+(M-p)/(M-V)*(f-m.t-m.b),N="";for(let p=0;p<=4;p++){let y=V+(M-V)*p/4;N+=`<line x1="${m.l}" x2="${u-m.r}" y1="${D(y)}" y2="${D(y)}" stroke="#edf1f5"/><text x="${m.l-4}" y="${D(y)+4}" font-size="10" text-anchor="end" fill="#6b819a">${fe(y)}</text>`}let w=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];if(o&&o<=31)for(let p=0;p<v.length;p+=Math.ceil(v.length/6))N+=`<text x="${$(v[p])}" y="${f-5}" font-size="10" text-anchor="middle" fill="#6b819a">${He(v[p]).slice(0,5)}</text>`;else for(let p=new Date(v[0].slice(0,7)+"-01T12:00:00");+p<=R;p.setMonth(p.getMonth()+1))+p<b||(N+=`<text x="${$(Gn(p))}" y="${f-5}" font-size="10" text-anchor="middle" fill="#6b819a">${w[p.getMonth()]}</text>`);if(r&&Xh().forEach((p,y)=>{if(p.d<v[0]||p.d>v[v.length-1])return;let _=$(p.d).toFixed(1);N+=`<line x1="${_}" x2="${_}" y1="${m.t-4}" y2="${f-m.b}" stroke="#b42318" stroke-dasharray="2 3"/><g data-ev="${y}" style="cursor:pointer"><circle cx="${_}" cy="${m.t-12}" r="8" fill="${p.own?"#6b819a":"#b42318"}"/><text x="${_}" y="${m.t-8.5}" font-size="10" font-weight="700" fill="#fff" text-anchor="middle">${y+1}</text></g>`}),i){let p=(u-m.l-m.r)/Math.max(1,(R-b)/864e5);for(let y=v[0];y<=v[v.length-1];y=De(y,1)){let _=s[y];_!=null&&(N+=`<rect x="${$(y).toFixed(1)}" y="${f-m.b+3}" width="${(p+.6).toFixed(1)}" height="8" fill="${Ib(_)}"/>`)}N+=`<text x="${m.l-4}" y="${f-m.b+10}" font-size="9" text-anchor="end">\u{1F321}</text>`}return P.forEach((p,y)=>{let _=t&&y===P.length-1;p.length&&(N+=`<polyline fill="none" stroke="${_?"#e0a800":Ma[y%Ma.length]}" stroke-width="${_?2.6:1.8}"${_?' stroke-dasharray="5 3"':""} points="${p.map(E=>$(E[0]).toFixed(1)+","+D(E[1]).toFixed(1)).join(" ")}"/>`)}),`<div class="rng">${n==="b"?`<button type="button" class="ur${r?" on":""}" data-tg="nw">\u{1F4CD} \u062E\u0628\u0631\u06CC\u06BA</button><button type="button" class="ur${i?" on":""}" data-tg="wx">\u{1F321} \u0645\u0648\u0633\u0645</button>`:""}${[[30,"1M"],[90,"3M"],[180,"6M"],[0,"All"]].map(([p,y])=>`<button type="button" class="${o===p?"on":""}" data-rg="${p}">${y}</button>`).join("")}</div><div class="cw"><svg viewBox="0 0 ${u} ${f}" width="100%" data-t0="${b}" data-t1="${R}" data-pl="${m.l}" data-pr="${m.r}" data-w="${u}"${n==="b"?' class="tap"':""}>${N}</svg><div class="evpop" id="evpop" hidden></div></div><div class="leg">${e.map((p,y)=>`<span><i style="background:${Ma[y%Ma.length]}"></i>${p.startsWith("@")?`<span class="ur">\u0627\u0648\u0633\u0637 \xB7 ${me($a(p.slice(1)))}</span>`:Kn(p,[])}</span>`).join("")}${t&&Object.keys(pt).length?'<span><i style="background:#e0a800"></i>My Sale</span>':""}</div>${i?`<div class="leg wxl"><span class="ur">\u0633\u0631\u062F</span>${["#8fb8de","#cfe3f3","#f6c28b","#f08c4a","#d9480f"].map(p=>`<i style="background:${p}"></i>`).join("")}<span class="ur">\u0634\u062F\u06CC\u062F \u06AF\u0631\u0645\u06CC</span> <small>Lahore</small></div>`:""}`}var Ab=n=>n.replace(/ Mandi( Small)?$/,""),Kn=(n,e)=>{if(/ Mazda$/.test(n))return cn(n.replace(/ Mazda$/,""))+' <span class="ur">\xB7 \u0645\u0632\u062F\u0627 \u0644\u0648\u0688\u0646\u06AF</span>';let t=Ab(n);if(!/ Mandi( Small)?$/.test(n))return cn(n);let r=/ Small$/.test(n),i=r||(e||[]).includes(t+" Mandi Small");return cn(t)+' <span class="ur">\u0645\u0646\u0688\u06CC</span>'+(r?' <span class="ur">\xB7 \u0686\u06BE\u0648\u0679\u0627 \u0645\u0627\u0644</span>':i?' <span class="ur">\xB7 \u0645\u0648\u0679\u0627 \u0645\u0627\u0644</span>':"")},Ba={pb:"\u067E\u0646\u062C\u0627\u0628",sd:"\u0633\u0646\u062F\u06BE",kp:"\u062E\u06CC\u0628\u0631 \u067E\u062E\u062A\u0648\u0646\u062E\u0648\u0627",ot:"\u062F\u06CC\u06AF\u0631"},Sb={pb:"Sargodha Chakwal Rawalpindi Mianwali Faisalabad Jhelum Lahore Kahuta Gujranwala Gujrat Multan Sahiwal Okara Bahawalpur Attock Khushab Bhakkar|DG Khan|Rahim Yar Khan|Sialkot|Sheikhupura|Kasur|Jhang|Mandi Bahauddin|Tollinton|Sheranwala|Day Old Chicks|\u0686\u0646\u06CC\u0648\u0679|\u0628\u0648\u0631\u06D2 \u0648\u0627\u0644\u0627|\u0628\u0648\u0631\u06CC\u0648\u0627\u0644\u06C1|\u0641\u0648\u0631\u0679 \u0639\u0628\u0627\u0633|\u06C1\u0627\u0631\u0648\u0646|\u062D\u0627\u0635\u0644\u067E\u0648\u0631|\u0639\u0627\u0631\u0641 \u0648\u0627\u0644\u0627|\u0634\u062A\u06CC\u0627\u06BA|\u062E\u0627\u0646\u06CC\u0648\u0627\u0644|\u062C\u0648\u062F\u06BE \u067E\u0648\u0631|\u06A9\u0648\u0679 \u0627\u062F\u0648|\u062A\u0644\u06C1 \u06AF\u0646\u06AF|\u0633\u0648\u0646 \u0633\u06A9\u06CC\u0633\u0631|\u0631\u0627\u062C\u0646 \u067E\u0648\u0631|Islamabad",sd:"Karachi Hyderabad|\u0628\u062F\u06CC\u0646|\u062C\u0646\u0688\u0648|\u062F\u0627\u062F\u0648|\u0633\u0627\u0646\u06AF\u06C1\u0691|\u0633\u062C\u0627\u0648\u0644|\u0633\u0645\u0627\u0631\u0648|\u0634\u0627\u06C1 \u067E\u0648\u0631 \u0686\u0627\u06A9\u0631|\u0645\u0648\u0644 \u0634\u0631\u06CC\u0641|\u0645\u06CC\u0631\u067E\u0648\u0631 \u062E\u0627\u0635|\u0646\u0648\u0627\u0628 \u0634\u0627\u06C1|\u0679\u0646\u0688\u0648|\u0688\u06AF\u0631\u06CC|\u06A9\u0646\u0631\u06CC|\u06AF\u0688\u0648|\u06AF\u06BE\u0627\u0631\u0648|\u06AF\u0648\u0644\u0627\u0631\u0686\u06CC|\u067E\u0631\u0648",kp:"Lower Dir|Mardan Swat Abbottabad Mansehra Nowshera Peshawar Kohat Charsadda Swabi|\u0628\u0679\u06AF\u0631\u0627\u0645"},Ry=Object.fromEntries(Object.entries(Sb).map(([n,e])=>[n,e.split("|").flatMap(t=>/[؀-ۿ]/.test(t)||/^(Lower Dir|DG Khan|Rahim Yar Khan|Mandi Bahauddin|Day Old Chicks)$/.test(t)?[t]:t.split(" "))])),Hr=n=>n.replace(/ (Mandi( Small)?|Mazda)$/,"").trim(),xy=n=>{let e=Hr(n);for(let t in Ry)if(Ry[t].some(r=>e===r||/[؀-ۿ]/.test(r)&&e.includes(r)))return t;return"ot"},at={},Ny=n=>n==="all"||n.startsWith("p:")&&Ba[n.slice(2)]||n.startsWith("g:")&&at[n.slice(2)],Rb=()=>{let n=ne.get("grp","all");return Ny(n)?n:"all"},Jh=(n,e)=>n==="all"?!0:n.startsWith("p:")?xy(e)===n.slice(2):((at[n.slice(2)]||{}).cities||[]).includes(e),$a=n=>n==="all"?"\u0633\u0628":n.startsWith("p:")?Ba[n.slice(2)]:(at[n.slice(2)]||{}).name||"",qa=n=>/ Mazda$/.test(n);function Zh(n,e){return ct(n).map(t=>{let r=Object.entries(ie[t][n]).filter(([i])=>!/ Mandi( Small)?$/.test(i)&&!qa(i)&&Jh(e,i)).map(i=>i[1]);return r.length?[t,r.reduce((i,s)=>i+s,0)/r.length]:null}).filter(Boolean)}var ed=()=>ne.get("pin",[]);function Kh(n,e,t){let[r,i]=ne.get("sort-"+e,t),s=ed(),o=c=>r==="c"?Hr(c.c).toLowerCase():r==="ls"?c.o!=null?c.o-c.v:null:c[r];return n.sort((c,u)=>s.includes(u.c)-s.includes(c.c)||(()=>{let h=o(c),f=o(u);return h==null&&f==null?0:h==null?1:f==null?-1:(typeof h=="string"?h.localeCompare(f):h-f)*i})()||c.c.localeCompare(u.c))}var Ue=(n,e,t,r,i)=>{let[s,o]=ne.get("sort-"+n,e);return`<th class="srt${i?" n":""}${s===t?" on":""}" data-s="${n}" data-col="${t}" data-def="${e.join(",")}">${r}${s===t?o>0?" \u25B2":" \u25BC":""}</th>`},Wh=(n,e)=>`<td class="cnm" data-c="${me(n.c)}">${ed().includes(n.c)?"\u2B50 ":""}${Kn(n.c,e)}<small>${He(n.d)}</small></td>`,Fa=(n,e)=>`<td class="n ${n>0?"up":n<0?"dn":""}">${n>0?"\u25B2 "+e(n):n<0?"\u25BC "+e(-n):"\u2013"}</td>`;function xe(){if(Hh==="x")return Vy();let n=Hh,e=n==="b"?fe:Wr,t=ct(n),r=W("#rbody");if(!t.length){r.innerHTML='<div class="card empty">No rates yet.</div>';return}let i=n==="b"?t.filter(x=>Object.keys(ie[x].b).some(B=>!/ Mandi( Small)?$/.test(B))):t,s=(i.length?i:t)[(i.length?i:t).length-1],o=De(s,-6),c=s.slice(0,7)+"-01",u=[...new Set(t.flatMap(x=>Object.keys(ie[x][n])))],h=Rb(),f=u.filter(x=>Jh(h,x)),m=x=>/ Mandi( Small)?$/.test(x),v=x=>{let B=ps(n,x);if(!B||B[0]<De(s,-7))return null;let te=ps(n,x,B[0]);return{c:x,d:B[0],v:B[1],ch:te?B[1]-te[1]:0,w:Gr(n,x,o,s),m:Gr(n,x,B[0].slice(0,7)+"-01",B[0]),o:(ie[B[0]].o||{})[x]}},b=n==="b"?Kh(f.filter(qa).map(x=>{let B=ps(n,x);if(!B)return null;let te=ps(n,x,B[0]);return{c:x,d:B[0],v:B[1],ch:te?B[1]-te[1]:0,w:Gr(n,x,De(B[0],-6),B[0])}}).filter(Boolean),"z",["v",-1]):[],R=n==="b"?Kh(f.filter(m).map(v).filter(Boolean),"m",["c",1]):[],P=f.filter(x=>!m(x)&&!qa(x)).map(v).filter(Boolean).sort((x,B)=>B.v-x.v),S=Kh(P.slice(),n,["v",-1]),V=P.filter(x=>x.d===s),M=V.length?V.reduce((x,B)=>x+B.v,0)/V.length:null,F=Object.keys(pt).sort(),$=F[F.length-1],D=ne.get("sel-"+n,wb[n]).filter(x=>typeof x=="string"&&u.includes(x)||x.startsWith("@")&&Ny(x.slice(1)));D.length||(D=f.slice(0,3));let N=[];for(let x=4;x>=0;x--){let B=new Date(s.slice(0,7)+"-15T12:00:00");B.setMonth(B.getMonth()-x),N.push(Gn(B).slice(0,7))}let w=x=>["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+x.slice(5)-1],p=`<div class="tiles">
    <div class="tile"><small>Average (${He(s)})</small><b>${n==="b"?fe(M):e(M)}</b><span>${V.length} ${V.length===1?"city":"cities"}</span></div>
    ${n==="b"?`<div class="tile"><small>My Last Sale Rate</small><b>${$?fe(pt[$]):"..."}</b><span>${$?He($)+" \xB7 Sale":"no sale yet"}</span></div>`:`<div class="tile"><small>Change from last</small><b>${S.length?(S[0].ch>0?"\u25B2 ":S[0].ch<0?"\u25BC ":"")+e(Math.abs(S[0].ch)):"..."}</b><span>${S.length?cn(S[0].c):""}</span></div>`}
    <div class="tile"><small>Highest</small><b>${V.length?e(V[0].v):"..."}</b><span>${V.length?cn(V[0].c):""}</span></div>
    <div class="tile"><small>Lowest</small><b>${V.length?e(V[V.length-1].v):"..."}</b><span>${V.length?cn(V[V.length-1].c):""}</span></div></div>`,y=`<h2>${n==="b"?"Broiler Rate by City":"Chick Rate by City"}</h2><div class="tw"><table><thead><tr>${Ue(n,["v",-1],"c","City")}${Ue(n,["v",-1],"v","Rate",1)}${Ue(n,["v",-1],"ch","Change",1)}${Ue(n,["v",-1],"w","7 Days",1)}${Ue(n,["v",-1],"m","Month Avg",1)}</tr></thead><tbody>
    ${S.length>1?(()=>{let x=B=>{let te=S.map(B).filter(Ee=>Ee!=null);return te.length?te.reduce((Ee,Tt)=>Ee+Tt,0)/te.length:null};return`<tr class="avg"><td><span class="ur">\u0627\u0648\u0633\u0637</span>${h!=="all"?` <span class="ur">\xB7 ${me($a(h))}</span>`:""}<small>${S.length} ${S.length===1?"city":"cities"}</small></td><td class="n"><b>${e(x(B=>B.v))}</b></td>${Fa(Math.round(x(B=>B.ch)*100)/100,e)}<td class="n">${e(x(B=>B.w))}</td><td class="n">${e(x(B=>B.m))}</td></tr>`})():""}
    ${S.map(x=>`<tr>${Wh(x,u)}<td class="n"><b>${e(x.v)}</b></td>${Fa(x.ch,e)}<td class="n">${e(x.w)}</td><td class="n">${e(x.m)}</td></tr>`).join("")}</tbody></table></div>
    ${b.length?`<h2><span class="ur">\u0645\u0632\u062F\u0627 \u0644\u0648\u0688\u0646\u06AF</span></h2><div class="tw"><table><thead><tr>${Ue("z",["v",-1],"c","City")}${Ue("z",["v",-1],"v","Rate",1)}${Ue("z",["v",-1],"ch","Change",1)}${Ue("z",["v",-1],"w","7 Days",1)}</tr></thead><tbody>${b.map(x=>`<tr>${Wh(x,u)}<td class="n"><b>${fe(x.v)}</b></td>${Fa(x.ch,fe)}<td class="n">${fe(x.w)}</td></tr>`).join("")}</tbody></table></div>`:""}
    ${R.length?`<h2>Mandi Rate</h2><div class="tw"><table><thead><tr>${Ue("m",["c",1],"c","Mandi")}${Ue("m",["c",1],"o","Open",1)}${Ue("m",["c",1],"v","Sale",1)}${Ue("m",["c",1],"ls","Less",1)}${Ue("m",["c",1],"ch","Change",1)}${Ue("m",["c",1],"w","7 Days",1)}${Ue("m",["c",1],"v","Sale /40kg",1)}</tr></thead><tbody>
    ${R.map(x=>{let B=x.o!=null?x.o-x.v:null;return`<tr>${Wh(x,u)}<td class="n">${x.o!=null?fe(x.o):"\u2013"}</td><td class="n"><b>${fe(x.v)}</b></td><td class="n ${B>0?"dn":B<0?"up":""}">${B==null?"\u2013":B>0?fe(B):B<0?"+"+fe(-B):"0"}</td>${Fa(x.ch,fe)}<td class="n">${fe(x.w)}</td><td class="n">${fe(x.v*40)}</td></tr>`}).join("")}</tbody></table></div>`:""}`,_="@"+h,E=`<div class="chips"><button type="button" class="chip${D.includes(_)?" on":""}" data-c="${me(_)}"><span class="ur">\u0627\u0648\u0633\u0637 \xB7 ${me($a(h))}</span></button>${f.sort((B,te)=>D.includes(te)-D.includes(B)||Hr(B).localeCompare(Hr(te))||B.localeCompare(te)).map(x=>`<button type="button" class="chip${D.includes(x)?" on":""}" data-c="${me(x)}">${Kn(x,u)}</button>`).join("")}</div>`,T=D.filter(x=>x.startsWith("@")||Jh(h,x)),I=`<h2>${n==="b"?"Broiler Rate":"Chick Rate"} \xB7 ${He(t[0])} to ${He(s)}</h2><div class="card">${E}<div class="cap">${n==="b"?"Rs per kg (live)":"Rs per chick"}</div>${Tb(n,T,n==="b")}</div>`,he=`<h2>Monthly Average</h2><div class="tw"><table><thead><tr><th>City</th>${N.map(x=>`<th class="n">${w(x)}</th>`).join("")}</tr></thead><tbody>
    ${T.map(x=>{let B=x.startsWith("@")?Zh(n,x.slice(1)):null,te=Ee=>{if(!B)return Gr(n,x,Ee+"-01",Ee+"-31");let Tt=B.filter(Ne=>Ne[0].startsWith(Ee)).map(Ne=>Ne[1]);return Tt.length?Tt.reduce((Ne,Re)=>Ne+Re,0)/Tt.length:null};return`<tr><td>${B?`<span class="ur">\u0627\u0648\u0633\u0637 \xB7 ${me($a(x.slice(1)))}</span>`:Kn(x,u)}</td>${N.map(Ee=>`<td class="n">${e(te(Ee))}</td>`).join("")}</tr>`}).join("")}
    ${n==="b"?`<tr class="mine"><td>My Sale</td>${N.map(x=>`<td class="n">${fe(Dy(x+"-01",x+"-31"))}</td>`).join("")}</tr>`:""}</tbody></table></div>`,Se=Object.keys(Ba).filter(x=>u.some(B=>xy(B)===x)),Qr=`<div class="chips gbar"><button type="button" class="chip${h==="all"?" on":""}" data-g="all"><span class="ur">\u0633\u0628</span></button>${Se.map(x=>`<button type="button" class="chip${h==="p:"+x?" on":""}" data-g="p:${x}"><span class="ur">${Ba[x]}</span></button>`).join("")}${Object.keys(at).sort((x,B)=>(at[x].name||"").localeCompare(at[B].name||"")).map(x=>`<button type="button" class="chip sg${h==="g:"+x?" on":""}" data-g="g:${x}">\u2605 ${cn(at[x].name||"")}</button>${h==="g:"+x?`<button type="button" class="chip" data-ge="${x}" aria-label="Edit">\u270F</button>`:""}`).join("")}<button type="button" class="chip add" data-ge=""><span class="ur">+ \u06AF\u0631\u0648\u067E</span></button></div>`;r.innerHTML=`${n==="b"?Eb():""}${Qr}<div class="cols"><div>${p}${y}</div><div>${I}${he}${n==="b"?bb():""}</div></div>`,Pb(r),r.querySelectorAll("[data-rg]").forEach(x=>x.onclick=()=>{ne.set("rng",+x.dataset.rg),xe()}),r.querySelectorAll("[data-g]").forEach(x=>x.onclick=()=>{ne.set("grp",x.dataset.g),xe()}),r.querySelectorAll("[data-ge]").forEach(x=>x.onclick=()=>kb(x.dataset.ge,u)),r.querySelectorAll("th.srt").forEach(x=>x.onclick=()=>{let B=x.dataset.s,te=x.dataset.col,Ee=x.dataset.def.split(","),[Tt,Ne]=ne.get("sort-"+B,[Ee[0],+Ee[1]]);ne.set("sort-"+B,[te,Tt===te?-Ne:te==="c"?1:-1]),xe()}),r.querySelectorAll("td.cnm").forEach(x=>x.onclick=()=>{let B=x.dataset.c,te=ed();ne.set("pin",te.includes(B)?te.filter(Ee=>Ee!==B):te.concat(B)),xe()}),r.querySelectorAll(".chip[data-c]").forEach(x=>x.onclick=()=>{let B=x.dataset.c,te=D.slice();te=te.includes(B)?te.filter(Ee=>Ee!==B):te.concat(B).slice(-8),ne.set("sel-"+n,te),xe()})}function Pb(n){n.querySelectorAll("[data-hx]").forEach(s=>s.onclick=()=>{let o=ne.get("hx",{});o[s.dataset.hx]=un(),ne.set("hx",o),xe()}),n.querySelectorAll("[data-tg]").forEach(s=>s.onclick=()=>{ne.set(s.dataset.tg,!ne.get(s.dataset.tg,!1)),xe()});let e=n.querySelector("svg.tap"),t=n.querySelector("#evpop");e&&t&&(e.onclick=s=>{let o=e.getBoundingClientRect(),c=o.width/+e.dataset.w,u=(s.clientX-o.left)/c,h=+e.dataset.pl,f=+e.dataset.pr,m=+e.dataset.w,v=+e.dataset.t0,b=+e.dataset.t1,R=v+(u-h)/(m-h-f)*(b-v),P=Xh(),S=-1,V=Math.max(3*864e5,18/c/(m-h-f)*(b-v));if(P.forEach((D,N)=>{let w=Math.abs(+new Date(D.d)-R);w<=V&&(V=w,S=N)}),S<0){t.hidden=!0;return}let M=P[S];t.hidden=!1,t.innerHTML=`<b>${S+1}</b><span class="d">${He(M.d).slice(0,5)}</span><span class="ur et">${me(M.t)}</span>${M.u?`<a href="${me(M.u)}" target="_blank" rel="noopener">\u{1F4F0} ${me(M.s)}</a>`:`<i class="ur">${M.own?"":"\u{1F4AC} "}${me(M.s)}</i>`}`;let F=(D=>D)(((+new Date(M.d)-v)/(b-v||1)*(m-h-f)+h)*c),$=Math.min(o.width-8,280);t.style.width=$+"px",t.style.left=Math.max(4,Math.min(o.width-$-4,F-$/2))+"px",t.style.top=Math.max(0,s.clientY-o.top-70)+"px"}),t&&(t.onclick=s=>{s.stopPropagation(),t.hidden=!0});let r=n.querySelector("#nwf");r&&(r.onclick=()=>{ne.set("nwo",!ne.get("nwo",!1)),xe()}),n.querySelectorAll("[data-nx]").forEach(s=>s.onclick=async()=>{try{await mh(on(Ge,"mnotes",s.dataset.nx))}catch{W("#nwm").textContent="Not allowed."}});let i=n.querySelector("#nws");i&&(i.onclick=async()=>{let s=W("#nwd").value,o=W("#nwt").value.trim();if(!(!s||!o)){i.disabled=!0;try{await Sg(Mn(Ge,"mnotes"),{d:s,t:o,at:new Date().toISOString(),by:Ot})}catch(c){i.disabled=!1,W("#nwm").textContent=c&&c.code==="permission-denied"?"Not allowed.":"Could not save."}}})}async function Cb(){for(let n of[ff+"market.json?t="+Date.now(),"market.json"])try{let e=await fetch(n,{cache:"no-store"});if(e.ok){let t=await e.json();if(t&&t.wx){ja=t,xe();return}}}catch{}}function kb(n,e){let t=W("#gedit"),r=n?at[n]||{}:{},i=new Set(r.cities||[]),s=[...new Set(Object.keys(ie).flatMap(o=>Object.keys(ie[o].b).concat(Object.keys(ie[o].c))))].filter(o=>!qa(o)).sort((o,c)=>Hr(o).localeCompare(Hr(c))||o.localeCompare(c));t.hidden=!1,t.innerHTML=`<div class="ge"><input id="gname" placeholder="\u06AF\u0631\u0648\u067E \u06A9\u0627 \u0646\u0627\u0645" class="ur" value="${me(r.name||"")}"><div class="gl">${s.map(o=>`<label><input type="checkbox" value="${me(o)}"${i.has(o)?" checked":""}> ${Kn(o,e)}</label>`).join("")}</div>
  <div class="nb"><button type="button" class="ok ur" id="gsave">\u2713 \u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA</button>${n?'<button type="button" class="ur" id="gdel">\u{1F5D1} \u06AF\u0631\u0648\u067E \u062E\u062A\u0645 \u06A9\u0631\u06CC\u06BA</button>':""}<button type="button" id="gx">\u2715</button></div><div class="msg" id="gmsg"></div></div>`,t.scrollIntoView({block:"nearest"}),W("#gx").onclick=()=>{t.hidden=!0},W("#gsave").onclick=async()=>{let o=W("#gname").value.trim(),c=[...t.querySelectorAll(".gl input:checked")].map(h=>h.value);if(!o||!c.length){W("#gmsg").textContent=o?"\u06A9\u0645 \u0627\u0632 \u06A9\u0645 \u0627\u06CC\u06A9 \u0634\u06C1\u0631 \u0686\u0646\u06CC\u06BA":"\u0646\u0627\u0645 \u0644\u06A9\u06BE\u06CC\u06BA";return}let u=n||"g"+Date.now().toString(36);try{await ia(on(Ge,"mgroups",u),{name:o,cities:c,at:new Date().toISOString(),by:Ot}),ne.set("grp","g:"+u),at[u]={name:o,cities:c},t.hidden=!0,xe()}catch(h){W("#gmsg").textContent=h&&h.code==="permission-denied"?"Not allowed.":"Could not save. Please try again."}},n&&(W("#gdel").onclick=async()=>{try{await mh(on(Ge,"mgroups",n)),delete at[n],ne.set("grp","all"),t.hidden=!0,xe()}catch(o){W("#gmsg").textContent=o&&o.code==="permission-denied"?"Not allowed.":"Could not delete."}})}var Nt=null;function Db(n){return Object.keys(n).every(e=>["b","c"].every(t=>Object.keys((n[e]||{})[t]||{}).every(r=>ie[e]&&ie[e][t][r]===n[e][t][r])))}function Yh(n,e){let t=Sy(n||"",un()),r=vb(t),i=W("#rnew");if(!r){e||(i.hidden=!1,i.className="nbar err",i.innerHTML='<span class="ur">\u0627\u0633 \u067E\u06CC\u063A\u0627\u0645 \u0645\u06CC\u06BA \u06A9\u0648\u0626\u06CC \u0631\u06CC\u0679 \u0646\u06C1\u06CC\u06BA \u0645\u0644\u0627</span>');return}if(Db(t)){e||(i.hidden=!1,i.className="nbar",i.innerHTML='<span class="ur">\u06CC\u06C1 \u0631\u06CC\u0679 \u067E\u06C1\u0644\u06D2 \u0633\u06D2 \u0645\u062D\u0641\u0648\u0638 \u06C1\u06CC\u06BA</span>');return}Nt=t;let s=Object.keys(t).sort(),o=s.length===1,c=o?["b","c"].flatMap(u=>Object.entries(t[s[0]][u]||{}).map(([h,f])=>`${Kn(h,Object.keys(t[s[0]].b||{}))} ${Wr(f)}${u==="c"?" \u{1F425}":""}`)).slice(0,12).join(" \xB7 "):`${s.length} days \xB7 ${He(s[0])} to ${He(s[s.length-1])} \xB7 ${r} rates`;i.hidden=!1,i.className="nbar new",i.innerHTML=`<div><b class="ur">\u0646\u0626\u06D2 \u0631\u06CC\u0679 \u0645\u0644\u06D2</b> ${o?`<small>${He(s[0])}</small>`:""}</div><div class="nl">${c}</div><div class="nb"><button type="button" class="ok" id="rsave">\u2713 \u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA</button><button type="button" id="rno">\u2715</button></div><div class="msg" id="rmsg"></div>`,W("#rsave").onclick=xb,W("#rno").onclick=()=>{i.hidden=!0,Nt=null,e&&ne.set("skip",n.slice(0,300))}}async function xb(){if(!Nt)return;let n=W("#rsave");n.disabled=!0;try{for(let e of Object.keys(Nt))await ia(on(Ge,"mrates",e),{date:e,b:Nt[e].b||{},c:Nt[e].c||{},...Nt[e].o?{o:Nt[e].o}:{},at:new Date().toISOString(),by:Ot},{merge:!0});Nt=null,W("#rnew").className="nbar ok",W("#rnew").innerHTML='<span class="ur">\u2713 \u0631\u06CC\u0679 \u0645\u062D\u0641\u0648\u0638 \u06C1\u0648\u06AF\u0626\u06D2</span>',W("#rpaste").hidden=!0,W("#rta").value="",setTimeout(()=>{W("#rnew").hidden=!0},2500)}catch(e){n.disabled=!1,W("#rmsg").textContent=e&&e.code==="permission-denied"?"Not allowed.":"Could not save. Please try again."}}async function Oy(n){try{let e=await navigator.clipboard.readText();if(e&&e.length>20&&ne.get("skip","")!==e.slice(0,300))return Yh(e,!0),!0}catch{}return n&&(W("#rpaste").hidden=!1,W("#rta").focus()),!1}async function Nb(){try{let n=Ot==="main"?(await ph(Mn(Ge,"farms"))).docs.map(t=>t.id):[Cy],e={};for(let t of n)try{(await ph(Mn(Ge,"farms/"+t+"/salerate"))).docs.forEach(r=>{let i=r.data();i.date&&i.rate&&(e[i.date]=e[i.date]||[]).push(+i.rate)})}catch{}pt={};for(let t in e)pt[t]=e[t].reduce((r,i)=>r+i,0)/e[t].length;xe()}catch{}}function Ua(){let n=ne.get("mycities",null);if(!n){let e=ct("b"),t=e[e.length-1]||un(),r={};e.filter(i=>i>=De(t,-14)).forEach(i=>Object.keys(ie[i].b).forEach(s=>r[s]=(r[s]||0)+1)),n=Object.keys(r).sort((i,s)=>r[s]-r[i]||i.localeCompare(s)).slice(0,14)}return n}function Ob(){let n=W("#rsheet");if(!n.hidden){n.hidden=!0;return}n.hidden=!1,W("#rpaste").hidden=!0,ms(un()),n.scrollIntoView({behavior:"smooth",block:"start"})}function ms(n){let e=W("#rsheet"),t=Ua(),r=ie[n]||{b:{},c:{},o:{}};r.o=r.o||{};let i=(s,o)=>{let c=ps(s,o,n);return c?c[1]:null};e.innerHTML=`<div class="shh"><b class="ur">\u0622\u062C \u06A9\u06D2 \u0631\u06CC\u0679</b><input type="date" id="shd" value="${n}"><button type="button" id="shall" class="ur">\u0633\u0628 \u06A9\u0644 \u0648\u0627\u0644\u06D2</button></div>
  <table class="sht"><thead><tr><th>City</th><th class="n">Broiler</th><th class="n">Chick</th><th></th></tr></thead><tbody>
  ${t.map((s,o)=>{let c=/ Mandi( Small)?$/.test(s),u=c?"o":"c",h=i("b",s),f=c?(()=>{let m=ct("b").filter(v=>v<n&&(ie[v].o||{})[s]!=null).pop();return m?ie[m].o[s]:null})():i("c",s);return`<tr data-c="${me(s)}"><td>${Kn(s,t)}</td>
    <td class="n"><div class="shc"><input inputmode="decimal" data-k="b" value="${r.b[s]!=null?r.b[s]:""}" placeholder="${h!=null?Wr(h):"..."}">${h!=null?'<button type="button" class="same" data-k="b" title="same as before">\u2713</button>':""}</div></td>
    <td class="n"><div class="shc">${c?'<small class="shop">Open</small>':""}<input inputmode="decimal" data-k="${u}" value="${r[u][s]!=null?r[u][s]:""}" placeholder="${f!=null?Wr(f):"..."}">${f!=null?`<button type="button" class="same" data-k="${u}">\u2713</button>`:""}</div>${c?'<div class="shc"><small class="shop">Less</small><input inputmode="decimal" data-x="less" placeholder="0"></div>':""}</td>
    <td class="shm"><button type="button" class="up" data-i="${o}" aria-label="Up">\u25B2</button><button type="button" class="rm" data-i="${o}" aria-label="Remove">\u2715</button></td></tr>`}).join("")}</tbody></table>
  <div class="nb"><input id="shnew" placeholder="+ City" list="shcl"><datalist id="shcl">${[...new Set(ct("b").flatMap(s=>Object.keys(ie[s].b)))].filter(s=>!t.includes(s)).map(s=>`<option value="${me(s)}">`).join("")}</datalist><button type="button" id="shadd" class="ur">+ \u0634\u06C1\u0631</button></div>
  <div class="nb"><button type="button" class="ok ur" id="shsave">\u2713 \u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA</button><button type="button" id="shx">\u2715</button></div><div class="msg" id="shmsg"></div>`,W("#shd").onchange=s=>ms(s.target.value||un()),W("#shall").onclick=()=>e.querySelectorAll("input[data-k]").forEach(s=>{!s.value&&s.placeholder!=="..."&&(s.value=s.placeholder.replace(/,/g,""))}),e.querySelectorAll(".same").forEach(s=>s.onclick=()=>{let o=s.parentNode.querySelector("input");o.value=o.placeholder.replace(/,/g,"")}),e.querySelectorAll(".rm").forEach(s=>s.onclick=()=>{let o=Ua().slice();o.splice(+s.dataset.i,1),ne.set("mycities",o),ms(W("#shd").value)}),e.querySelectorAll(".up").forEach(s=>s.onclick=()=>{let o=Ua().slice(),c=+s.dataset.i;c>0&&([o[c-1],o[c]]=[o[c],o[c-1]],ne.set("mycities",o),ms(W("#shd").value))}),W("#shadd").onclick=()=>{let s=W("#shnew").value.trim();if(!s)return;let o=Ua().slice();o.includes(s)||o.push(s),ne.set("mycities",o),ms(W("#shd").value)},W("#shx").onclick=()=>{e.hidden=!0},W("#shsave").onclick=async()=>{let s=W("#shd").value||un(),o={b:{},c:{},o:{}},c={b:[],c:[],o:[]};if(e.querySelectorAll("tr[data-c]").forEach(h=>{let f=h.dataset.c,m=/ Mandi( Small)?$/.test(f),v=P=>P&&parseFloat(P.value.replace(/,/g,""))||0,b=P=>m&&P>2e3?Math.round(P/40):P,R={};if(h.querySelectorAll("input[data-k]").forEach(P=>R[P.dataset.k]=v(P)),m){let P=R.o||0,S=v(h.querySelector("[data-x=less]"));!R.b&&P&&S&&(R.b=P-S),R.b=b(R.b),R.o=b(P)}for(let P in R){let S=R[P];S>0?o[P][f]=S:Kr[s]&&(Kr[s][P]||{})[f]!=null&&c[P].push(f)}}),!Object.keys(o.b).length&&!Object.keys(o.c).length&&!Object.keys(o.o).length&&!c.b.length&&!c.c.length&&!c.o.length){W("#shmsg").textContent="Please write at least one rate.";return}let u=W("#shsave");u.disabled=!0;try{let h=Kr[s]||{},f={...h.b||{},...o.b},m={...h.c||{},...o.c},v={...h.o||{},...o.o};c.b.forEach(R=>delete f[R]),c.c.forEach(R=>delete m[R]),c.o.forEach(R=>delete v[R]),await ia(on(Ge,"mrates",s),{date:s,b:f,c:m,o:v,at:new Date().toISOString(),by:Ot}),e.hidden=!0;let b=W("#rnew");b.hidden=!1,b.className="nbar ok",b.innerHTML='<span class="ur">\u2713 \u0631\u06CC\u0679 \u0645\u062D\u0641\u0648\u0638 \u06C1\u0648\u06AF\u0626\u06D2</span>',setTimeout(()=>{b.hidden=!0},2500)}catch(h){u.disabled=!1,W("#shmsg").textContent=h&&h.code==="permission-denied"?"Not allowed.":"Could not save. Please try again."}}}function Vb(n){let e=(r,i)=>{let s=ie[i][r];if(n==="*"){let o=Object.values(s);return o.length?o.reduce((c,u)=>c+u,0)/o.length:null}return s[n]!=null?s[n]:null},t=Object.keys(ie).sort();return{b:t.map(r=>[r,e("b",r)]).filter(r=>r[1]!=null),c:t.map(r=>[r,e("c",r)]).filter(r=>r[1]!=null)}}function Vy(){let n=W("#rbody"),e=[...new Set(ct("c").flatMap(_=>Object.keys(ie[_].c)))].filter(_=>ct("b").some(E=>ie[E].b[_]!=null)),t=ne.get("cmpc","*");t!=="*"&&!e.includes(t)&&(t="*");let r=Vb(t),i=r.b.concat(r.c).map(_=>_[0]).sort();if(!i.length){n.innerHTML='<div class="card empty">No rates yet.</div>';return}let s=396,o=220,c={l:36,r:34,t:10,b:20},u=+new Date(i[0]),h=+new Date(i[i.length-1]),f=_=>c.l+(+new Date(_)-u)/(h-u||1)*(s-c.l-c.r),m=(_,E)=>{let T=_.map(Qr=>Qr[1]).concat(E||[]),I=Math.min(...T),he=Math.max(...T),Se=(he-I)*.08||5;return[I-Se,he+Se]},v=Object.keys(pt).sort().filter(_=>_>=i[0]).map(_=>[_,pt[_]]),[b,R]=m(r.b,v.map(_=>_[1])),[P,S]=r.c.length?m(r.c):[0,1],V=_=>c.t+(R-_)/(R-b)*(o-c.t-c.b),M=_=>c.t+(S-_)/(S-P)*(o-c.t-c.b),F="";for(let _=0;_<=4;_++){let E=c.t+_*(o-c.t-c.b)/4;F+=`<line x1="${c.l}" x2="${s-c.r}" y1="${E}" y2="${E}" stroke="#edf1f5"/><text x="${c.l-4}" y="${E+4}" font-size="10" text-anchor="end" fill="#17324d">${fe(R-(R-b)*_/4)}</text><text x="${s-c.r+4}" y="${E+4}" font-size="10" fill="#c46a12">${fe(S-(S-P)*_/4)}</text>`}let $=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];for(let _=new Date(i[0].slice(0,7)+"-01T12:00:00");+_<=h;_.setMonth(_.getMonth()+1))+_<u||(F+=`<text x="${f(Gn(_))}" y="${o-5}" font-size="10" text-anchor="middle" fill="#6b819a">${$[_.getMonth()]}</text>`);let D=(_,E,T,I,he)=>_.length?`<polyline fill="none" stroke="${T}" stroke-width="${I}"${he?` stroke-dasharray="${he}"`:""} points="${_.map(Se=>f(Se[0]).toFixed(1)+","+E(Se[1]).toFixed(1)).join(" ")}"/>`:"";F+=D(r.b,V,"#17324d",2)+D(r.c,M,"#e07b12",2)+D(v,V,"#e0a800",2.4,"5 3");let N=r.b[r.b.length-1],w=r.c[r.c.length-1],p=[];for(let _=4;_>=0;_--){let E=new Date(i[i.length-1].slice(0,7)+"-15T12:00:00");E.setMonth(E.getMonth()-_),p.push(Gn(E).slice(0,7))}let y=(_,E)=>{let T=_.filter(I=>I[0].startsWith(E)).map(I=>I[1]);return T.length?T.reduce((I,he)=>I+he,0)/T.length:null};n.innerHTML=`<div class="cols"><div><div class="chips"><button type="button" class="chip${t==="*"?" on":""}" data-c="*">All cities (average)</button>${e.map(_=>`<button type="button" class="chip${t===_?" on":""}" data-c="${me(_)}">${cn(_)}</button>`).join("")}</div>
  <div class="tiles" style="margin-top:10px"><div class="tile"><small>Broiler (Rs/kg)</small><b>${N?fe(N[1]):"..."}</b><span>${N?He(N[0]):""}</span></div><div class="tile" style="border-top-color:#e07b12"><small>Chick (Rs/chick)</small><b>${w?Wr(Math.round(w[1]*100)/100):"..."}</b><span>${w?He(w[0]):""}</span></div></div>
  <h2>Broiler and Chick Rate</h2><div class="card"><svg viewBox="0 0 ${s} ${o}" width="100%">${F}</svg><div class="leg"><span><i style="background:#17324d"></i>Broiler \xB7 Rs/kg (left)</span><span><i style="background:#e07b12"></i>Chick \xB7 Rs/chick (right)</span>${v.length?'<span><i style="background:#e0a800"></i>My Sale</span>':""}</div></div></div>
  <div><h2>Monthly Average</h2><div class="tw"><table><thead><tr><th></th>${p.map(_=>`<th class="n">${$[+_.slice(5)-1]}</th>`).join("")}</tr></thead><tbody>
  <tr><td>Broiler</td>${p.map(_=>`<td class="n">${fe(y(r.b,_))}</td>`).join("")}</tr>
  <tr><td>Chick</td>${p.map(_=>{let E=y(r.c,_);return`<td class="n">${E==null?"...":Wr(Math.round(E*100)/100)}</td>`}).join("")}</tr>
  <tr class="mine"><td>My Sale</td>${p.map(_=>`<td class="n">${fe(Dy(_+"-01",_+"-31"))}</td>`).join("")}</tr></tbody></table></div></div></div>`,n.querySelectorAll(".chip").forEach(_=>_.onclick=()=>{ne.set("cmpc",_.dataset.c),Vy()})}function Lb(){document.body.innerHTML=`<header class="top"><button type="button" id="back" aria-label="Back">\u2039</button><div class="t"><b>Rates</b><span>Market rates \xB7 Pakistan</span></div><button type="button" id="pman" class="ur">\u270F \u0622\u062C \u06A9\u06D2 \u0631\u06CC\u0679</button><button type="button" id="padd" class="ur">\u{1F4CB} \u067E\u06CC\u063A\u0627\u0645</button></header>
  <div class="wrap"><div class="nbar" id="rnew" hidden></div>
  <div class="card" id="rpaste" hidden><textarea id="rta" rows="4" placeholder="Paste here"></textarea><div class="nb"><button type="button" class="ok ur" id="rgo">\u0631\u06CC\u0679 \u0646\u06A9\u0627\u0644\u06CC\u06BA</button><label class="fbtn ur">\u{1F4C4} \u0686\u06CC\u0679 \u0641\u0627\u0626\u0644 (.txt)<input type="file" id="rfile" accept=".txt,text/plain" hidden></label><button type="button" id="rpx" class="px" aria-label="Close">\u2715</button></div></div>
  <div class="card" id="rsheet" hidden></div><div class="card" id="gedit" hidden></div><div class="tabs"><button type="button" data-t="b" class="on">Broiler</button><button type="button" data-t="c">Chicks</button><button type="button" data-t="x">Compare</button></div><div id="rbody"><div class="card empty">Loading\u2026</div></div></div>`,W("#back").onclick=()=>history.length>1?history.back():location.replace("index.html"),W("#pman").onclick=()=>Ob(),W("#padd").onclick=async()=>{if(!W("#rpaste").hidden){W("#rpaste").hidden=!0;return}await Oy(!0)},W("#rgo").onclick=()=>Yh(W("#rta").value,!1),W("#rpx").onclick=()=>{W("#rpaste").hidden=!0,W("#rta").value=""},W("#rfile").onchange=async n=>{let e=n.target.files[0];e&&Yh(await e.text(),!1),n.target.value=""},document.querySelectorAll(".tabs button").forEach(n=>n.onclick=()=>{Hh=n.dataset.t,document.querySelectorAll(".tabs button").forEach(e=>e.classList.toggle("on",e===n)),xe()})}Lb();Cb();fetch("rates-hist.json").then(n=>n.json()).then(n=>{Py=n,ky(),xe()}).catch(()=>{});Uh(Gh,async n=>{if(!n)return location.replace("index.html");if(vy(n.email))Ot="main";else try{let e=(await Ag(on(Ge,"users",n.uid))).data()||{};Ot=e.role||"",Cy=e.farm||""}catch{}if(Ot!=="main"&&Ot!=="farm")return location.replace("index.html");sa(Mn(Ge,"mrates"),e=>{Kr={},e.docs.forEach(t=>{Kr[t.id]=t.data()}),ky(),xe()},e=>{W("#rbody").innerHTML=`<div class="card empty">${e&&e.code==="permission-denied"?"Rates are not turned on for this farm.":"Could not load rates."}</div>`}),sa(Mn(Ge,"mnotes"),e=>{Qh={},e.docs.forEach(t=>{Qh[t.id]=t.data()}),xe()},()=>{}),sa(Mn(Ge,"mgroups"),e=>{at={},e.docs.forEach(t=>{at[t.id]=t.data()}),xe()},()=>{}),Nb(),setTimeout(()=>Oy(!1),600)});})();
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
