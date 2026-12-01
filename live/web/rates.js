(()=>{var w_=Object.defineProperty;var mn=(n,e)=>()=>(n&&(e=n(n=0)),e);var Ls=(n,e)=>{for(var t in e)w_(n,t,{get:e[t],enumerable:!0})};var er,pi,I_,E_,b_,Ms,lt,Je,rf,sf,gc,jb,T_,A_,S_,vc,yc,zb,of,af,_c,Gb,mt=mn(()=>{(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(er||(er={}));pi=class extends Error{constructor(e,t,r){super(e),this.message=e,this.code=t,this.data=r}},I_=n=>{var e,t;return n!=null&&n.androidBridge?"android":!((t=(e=n==null?void 0:n.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},E_=n=>{let e=n.CapacitorCustomPlatform||null,t=n.Capacitor||{},r=t.Plugins=t.Plugins||{},i=()=>e!==null?e.name:I_(n),s=()=>i()!=="web",o=p=>{let _=h.get(p);return!!(_!=null&&_.platforms.has(i())||c(p))},c=p=>{var _;return(_=t.PluginHeaders)===null||_===void 0?void 0:_.find(T=>T.name===p)},u=p=>n.console.error(p),h=new Map,f=(p,_={})=>{let T=h.get(p);if(T)return console.warn(`Capacitor plugin "${p}" already registered. Cannot register plugins twice.`),T.proxy;let C=i(),S=c(p),A,U=async()=>(!A&&C in _?A=typeof _[C]=="function"?A=await _[C]():A=_[C]:e!==null&&!A&&"web"in _&&(A=typeof _.web=="function"?A=await _.web():A=_.web),A),V=(g,v)=>{var y,w;if(S){let b=S==null?void 0:S.methods.find(E=>v===E.name);if(b)return b.rtype==="promise"?E=>t.nativePromise(p,v.toString(),E):(E,se)=>t.nativeCallback(p,v.toString(),E,se);if(g)return(y=g[v])===null||y===void 0?void 0:y.bind(g)}else{if(g)return(w=g[v])===null||w===void 0?void 0:w.bind(g);throw new pi(`"${p}" plugin is not implemented on ${C}`,er.Unimplemented)}},M=g=>{let v,y=(...w)=>{let b=U().then(E=>{let se=V(E,g);if(se){let Re=se(...w);return v=Re==null?void 0:Re.remove,Re}else throw new pi(`"${p}.${g}()" is not implemented on ${C}`,er.Unimplemented)});return g==="addListener"&&(b.remove=async()=>v()),b};return y.toString=()=>`${g.toString()}() { [capacitor code] }`,Object.defineProperty(y,"name",{value:g,writable:!1,configurable:!1}),y},F=M("addListener"),P=M("removeListener"),D=(g,v)=>{let y=F({eventName:g},v),w=async()=>{let E=await y;P({eventName:g,callbackId:E},v)},b=new Promise(E=>y.then(()=>E({remove:w})));return b.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await w()},b},I=new Proxy({},{get(g,v){switch(v){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return S?D:F;case"removeListener":return P;default:return M(v)}}});return r[p]=I,h.set(p,{name:p,proxy:I,platforms:new Set([...Object.keys(_),...S?[C]:[]])}),I};return t.convertFileSrc||(t.convertFileSrc=p=>p),t.getPlatform=i,t.handleError=u,t.isNativePlatform=s,t.isPluginAvailable=o,t.registerPlugin=f,t.Exception=pi,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},b_=n=>n.Capacitor=E_(n),Ms=b_(typeof globalThis!="undefined"?globalThis:typeof self!="undefined"?self:typeof window!="undefined"?window:typeof global!="undefined"?global:{}),lt=Ms.registerPlugin,Je=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let r=!1;this.listeners[e]||(this.listeners[e]=[],r=!0),this.listeners[e].push(t);let s=this.windowListeners[e];s&&!s.registered&&this.addWindowListener(s),r&&this.sendRetainedArgumentsForEvent(e);let o=async()=>this.removeListener(e,t);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,r){let i=this.listeners[e];if(!i){if(r){let s=this.retainedEventArguments[e];s||(s=[]),s.push(t),this.retainedEventArguments[e]=s}return}i.forEach(s=>s(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:r=>{this.notifyListeners(t,r)}}}unimplemented(e="not implemented"){return new Ms.Exception(e,er.Unimplemented)}unavailable(e="not available"){return new Ms.Exception(e,er.Unavailable)}async removeListener(e,t){let r=this.listeners[e];if(!r)return;let i=r.indexOf(t);i!==-1&&this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(r=>{this.notifyListeners(e,r)}))}},rf=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),sf=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),gc=class extends Je{async getCookies(){let e=document.cookie,t={};return e.split(";").forEach(r=>{if(r.length<=0)return;let[i,s]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=sf(i).trim(),s=sf(s).trim(),t[i]=s}),t}async setCookie(e){try{let t=rf(e.key),r=rf(e.value),i=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",s=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${r||""}${i}; path=${s}; ${o};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{let e=document.cookie.split(";")||[];for(let t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}},jb=lt("CapacitorCookies",{web:()=>new gc}),T_=async n=>new Promise((e,t)=>{let r=new FileReader;r.onload=()=>{let i=r.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},r.onerror=i=>t(i),r.readAsDataURL(n)}),A_=(n={})=>{let e=Object.keys(n);return Object.keys(n).map(i=>i.toLocaleLowerCase()).reduce((i,s,o)=>(i[s]=n[e[o]],i),{})},S_=(n,e=!0)=>n?Object.entries(n).reduce((r,i)=>{let[s,o]=i,c,u;return Array.isArray(o)?(u="",o.forEach(h=>{c=e?encodeURIComponent(h):h,u+=`${s}=${c}&`}),u.slice(0,-1)):(c=e?encodeURIComponent(o):o,u=`${s}=${c}`),`${r}&${u}`},"").substr(1):null,vc=(n,e={})=>{let t=Object.assign({method:n.method||"GET",headers:n.headers},e),i=A_(n.headers)["content-type"]||"";if(typeof n.data=="string")t.body=n.data;else if(i.includes("application/x-www-form-urlencoded")){let s=new URLSearchParams;for(let[o,c]of Object.entries(n.data||{}))s.set(o,c);t.body=s.toString()}else if(i.includes("multipart/form-data")||n.data instanceof FormData){let s=new FormData;if(n.data instanceof FormData)n.data.forEach((c,u)=>{s.append(u,c)});else for(let c of Object.keys(n.data))s.append(c,n.data[c]);t.body=s;let o=new Headers(t.headers);o.delete("content-type"),t.headers=o}else(i.includes("application/json")||typeof n.data=="object")&&(t.body=JSON.stringify(n.data));return t},yc=class extends Je{async request(e){let t=vc(e,e.webFetchExtra),r=S_(e.params,e.shouldEncodeUrlParams),i=r?`${e.url}?${r}`:e.url,s=await fetch(i,t),o=s.headers.get("content-type")||"",{responseType:c="text"}=s.ok?e:{};o.includes("application/json")&&(c="json");let u,h;switch(c){case"arraybuffer":case"blob":h=await s.blob(),u=await T_(h);break;case"json":u=await s.json();break;case"document":case"text":default:u=await s.text()}let f={};return s.headers.forEach((p,_)=>{f[_]=p}),{data:u,headers:f,status:s.status,url:s.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}},zb=lt("CapacitorHttp",{web:()=>new yc});(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(of||(of={}));(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(af||(af={}));_c=class extends Je{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}},Gb=lt("SystemBars",{web:()=>new _c})});var Fs,cf,uf,Ic=mn(()=>{(function(n){n[n.UNKNOWN=0]="UNKNOWN",n[n.UPDATE_NOT_AVAILABLE=1]="UPDATE_NOT_AVAILABLE",n[n.UPDATE_AVAILABLE=2]="UPDATE_AVAILABLE",n[n.UPDATE_IN_PROGRESS=3]="UPDATE_IN_PROGRESS"})(Fs||(Fs={}));(function(n){n[n.UNKNOWN=0]="UNKNOWN",n[n.PENDING=1]="PENDING",n[n.DOWNLOADING=2]="DOWNLOADING",n[n.INSTALLING=3]="INSTALLING",n[n.INSTALLED=4]="INSTALLED",n[n.FAILED=5]="FAILED",n[n.CANCELED=6]="CANCELED",n[n.DOWNLOADED=11]="DOWNLOADED"})(cf||(cf={}));(function(n){n[n.OK=0]="OK",n[n.CANCELED=1]="CANCELED",n[n.FAILED=2]="FAILED",n[n.NOT_AVAILABLE=3]="NOT_AVAILABLE",n[n.NOT_ALLOWED=4]="NOT_ALLOWED",n[n.INFO_MISSING=5]="INFO_MISSING"})(uf||(uf={}))});var lf={};Ls(lf,{CapacitorUpdaterWeb:()=>Ec});var gn,Ec,hf=mn(()=>{mt();Ic();gn={status:"success",version:"",downloaded:"1970-01-01T00:00:00.000Z",id:"builtin",checksum:""},Ec=class extends Je{async setStatsUrl(e){console.warn("Cannot setStatsUrl in web",e)}async setUpdateUrl(e){console.warn("Cannot setUpdateUrl in web",e)}async setChannelUrl(e){console.warn("Cannot setChannelUrl in web",e)}async download(e){return console.warn("Cannot download version in web",e),gn}async next(e){return console.warn("Cannot set next version in web",e),gn}async isAutoUpdateEnabled(){return console.warn("Cannot get isAutoUpdateEnabled in web"),{enabled:!1}}async set(e){console.warn("Cannot set active bundle in web",e)}async startPreviewSession(e){console.warn("Cannot start preview session in web",e)}async listPreviews(){return console.warn("Cannot list previews in web"),{previews:[],currentBundle:gn}}async setPreview(e){console.warn("Cannot set preview in web",e)}async resetPreview(){console.warn("Cannot reset preview in web")}async deletePreview(e){return console.warn("Cannot delete preview in web",e),{removed:!1,deleted:!1}}async checkPreviewUpdate(e){throw console.warn("Cannot check preview update in web",e),this.unimplemented("Preview updates are not available on web platform")}async updatePreview(e){throw console.warn("Cannot update preview in web",e),this.unimplemented("Preview updates are not available on web platform")}async getDeviceId(){return console.warn("Cannot get ID in web"),{deviceId:"default"}}async getBuiltinVersion(){return console.warn("Cannot get version in web"),{version:"default"}}async getPluginVersion(){return console.warn("Cannot get plugin version in web"),{version:"default"}}async delete(e){console.warn("Cannot delete bundle in web",e)}async setBundleError(e){return console.warn("Cannot setBundleError in web",e),gn}async list(){return console.warn("Cannot list bundles in web"),{bundles:[]}}async reset(e){console.warn("Cannot reset version in web",e)}async current(){return console.warn("Cannot get current bundle in web"),{bundle:gn,native:"0.0.0"}}async reload(){console.warn("Cannot reload current bundle in web")}async getLatest(){return console.warn("Cannot getLatest current bundle in web"),{version:"0.0.0",message:"Cannot getLatest current bundle in web"}}async triggerUpdateCheck(){return console.warn("Cannot triggerUpdateCheck in web"),{status:"unavailable",queued:!1}}async getMissingBundleFiles(e){var t,r,i;console.warn("Cannot inspect missing bundle files in web",{manifestLength:(r=(t=e.manifest)===null||t===void 0?void 0:t.length)!==null&&r!==void 0?r:0});let s=(i=e.manifest)!==null&&i!==void 0?i:[];return{missing:s,total:s.length,missingCount:s.length,reusableCount:0}}async getBundleDownloadSize(e){var t,r,i,s,o;return console.warn("Cannot estimate bundle download size in web",{manifestLength:(r=(t=e.manifest)===null||t===void 0?void 0:t.length)!==null&&r!==void 0?r:0}),{totalSize:0,knownFiles:0,unknownFiles:(s=(i=e.manifest)===null||i===void 0?void 0:i.length)!==null&&s!==void 0?s:0,files:((o=e.manifest)!==null&&o!==void 0?o:[]).map(c=>({file_name:c.file_name,file_hash:c.file_hash,download_url:c.download_url,error:"unavailable"}))}}async setChannel(e){return console.warn("Cannot setChannel in web",e),{status:"error",error:"Cannot setChannel in web"}}async unsetChannel(e){console.warn("Cannot unsetChannel in web",e)}async setCustomId(e){console.warn("Cannot setCustomId in web",e)}async getChannel(){return console.warn("Cannot getChannel in web"),{status:"error",error:"Cannot getChannel in web"}}async listChannels(){throw console.warn("Cannot listChannels in web"),{message:"Cannot listChannels in web",error:"platform_not_supported"}}async notifyAppReady(){return{bundle:gn}}async setMultiDelay(e){console.warn("Cannot setMultiDelay in web",e==null?void 0:e.delayConditions)}async cancelDelay(){console.warn("Cannot cancelDelay in web")}async isAutoUpdateAvailable(){return console.warn("Cannot isAutoUpdateAvailable in web"),{available:!1}}async getCurrentBundle(){return console.warn("Cannot get current bundle in web"),gn}async getNextBundle(){return Promise.resolve(null)}async getFailedUpdate(){return console.warn("Cannot getFailedUpdate in web"),null}async setShakeMenu(e){throw this.unimplemented("Shake menu not available on web platform")}async isShakeMenuEnabled(){return Promise.resolve({enabled:!1,gesture:"shake"})}async setShakeChannelSelector(e){throw this.unimplemented("Shake channel selector not available on web platform")}async isShakeChannelSelectorEnabled(){return Promise.resolve({enabled:!1})}async getAppId(){return console.warn("Cannot getAppId in web"),{appId:"default"}}async setAppId(e){console.warn("Cannot setAppId in web",e)}async getAppUpdateInfo(e){return console.warn("getAppUpdateInfo is not available on web platform"),{currentVersionName:"0.0.0",currentVersionCode:"0",updateAvailability:Fs.UNKNOWN}}async openAppStore(e){throw this.unimplemented("openAppStore is not available on web platform")}async performImmediateUpdate(){throw this.unimplemented("performImmediateUpdate is only available on Android")}async startFlexibleUpdate(){throw this.unimplemented("startFlexibleUpdate is only available on Android")}async completeFlexibleUpdate(){throw this.unimplemented("completeFlexibleUpdate is only available on Android")}}});var ff={};Ls(ff,{AppWeb:()=>bc});var bc,pf=mn(()=>{mt();bc=class extends Je{constructor(){super(),this.handleVisibilityChange=()=>{let e={isActive:document.hidden!==!0};this.notifyListeners("appStateChange",e),document.hidden?this.notifyListeners("pause",null):this.notifyListeners("resume",null)},document.addEventListener("visibilitychange",this.handleVisibilityChange,!1)}exitApp(){throw this.unimplemented("Not implemented on web.")}async getInfo(){throw this.unimplemented("Not implemented on web.")}async getLaunchUrl(){return{url:""}}async getState(){return{isActive:document.hidden!==!0}}async minimizeApp(){throw this.unimplemented("Not implemented on web.")}async toggleBackButtonHandler(){throw this.unimplemented("Not implemented on web.")}async getAppLanguage(){return{value:navigator.language.split("-")[0].toLowerCase()}}}});var jh,La,zh=mn(()=>{(function(n){n.Documents="DOCUMENTS",n.Data="DATA",n.Library="LIBRARY",n.Cache="CACHE",n.External="EXTERNAL",n.ExternalStorage="EXTERNAL_STORAGE",n.ExternalCache="EXTERNAL_CACHE",n.LibraryNoCloud="LIBRARY_NO_CLOUD",n.Temporary="TEMPORARY"})(jh||(jh={}));(function(n){n.UTF8="utf8",n.ASCII="ascii",n.UTF16="utf16"})(La||(La={}))});var my={};Ls(my,{FilesystemWeb:()=>Ma});function py(n){let e=n.split("/").filter(r=>r!=="."),t=[];return e.forEach(r=>{r===".."&&t.length>0&&t[t.length-1]!==".."?t.pop():t.push(r)}),t.join("/")}function db(n,e){n=py(n),e=py(e);let t=n.split("/"),r=e.split("/");return n!==e&&t.every((i,s)=>i===r[s])}var Ma,gy=mn(()=>{mt();zh();Ma=class n extends Je{constructor(){super(...arguments),this.DB_VERSION=1,this.DB_NAME="Disc",this._writeCmds=["add","put","delete"],this.downloadFile=async e=>{var t,r;let i=vc(e,e.webFetchExtra),s=await fetch(e.url,i),o;if(!e.progress)o=await s.blob();else if(!(s!=null&&s.body))o=new Blob;else{let u=s.body.getReader(),h=0,f=[],p=s.headers.get("content-type"),_=parseInt(s.headers.get("content-length")||"0",10);for(;;){let{done:S,value:A}=await u.read();if(S)break;f.push(A),h+=(A==null?void 0:A.length)||0;let U={url:e.url,bytes:h,contentLength:_};this.notifyListeners("progress",U)}let T=new Uint8Array(h),C=0;for(let S of f)typeof S!="undefined"&&(T.set(S,C),C+=S.length);o=new Blob([T.buffer],{type:p||void 0})}return{path:(await this.writeFile({path:e.path,directory:(t=e.directory)!==null&&t!==void 0?t:void 0,recursive:(r=e.recursive)!==null&&r!==void 0?r:!1,data:o})).uri,blob:o}}}readFileInChunks(e,t){throw this.unavailable("Method not implemented.")}async initDb(){if(this._db!==void 0)return this._db;if(!("indexedDB"in window))throw this.unavailable("This browser doesn't support IndexedDB");return new Promise((e,t)=>{let r=indexedDB.open(this.DB_NAME,this.DB_VERSION);r.onupgradeneeded=n.doUpgrade,r.onsuccess=()=>{this._db=r.result,e(r.result)},r.onerror=()=>t(r.error),r.onblocked=()=>{console.warn("db blocked")}})}static doUpgrade(e){let r=e.target.result;switch(e.oldVersion){case 0:case 1:default:r.objectStoreNames.contains("FileStorage")&&r.deleteObjectStore("FileStorage"),r.createObjectStore("FileStorage",{keyPath:"path"}).createIndex("by_folder","folder")}}async dbRequest(e,t){let r=this._writeCmds.indexOf(e)!==-1?"readwrite":"readonly";return this.initDb().then(i=>new Promise((s,o)=>{let h=i.transaction(["FileStorage"],r).objectStore("FileStorage")[e](...t);h.onsuccess=()=>s(h.result),h.onerror=()=>o(h.error)}))}async dbIndexRequest(e,t,r){let i=this._writeCmds.indexOf(t)!==-1?"readwrite":"readonly";return this.initDb().then(s=>new Promise((o,c)=>{let p=s.transaction(["FileStorage"],i).objectStore("FileStorage").index(e)[t](...r);p.onsuccess=()=>o(p.result),p.onerror=()=>c(p.error)}))}getPath(e,t){let r=t!==void 0?t.replace(/^[/]+|[/]+$/g,""):"",i="";return e!==void 0&&(i+="/"+e),t!==""&&(i+="/"+r),i}async clear(){(await this.initDb()).transaction(["FileStorage"],"readwrite").objectStore("FileStorage").clear()}async readFile(e){let t=this.getPath(e.directory,e.path),r=await this.dbRequest("get",[t]);if(r===void 0)throw Error("File does not exist.");return{data:r.content?r.content:""}}async writeFile(e){let t=this.getPath(e.directory,e.path),r=e.data,i=e.encoding,s=e.recursive,o=await this.dbRequest("get",[t]);if(o&&o.type==="directory")throw Error("The supplied path is a directory.");let c=t.substr(0,t.lastIndexOf("/"));if(await this.dbRequest("get",[c])===void 0){let p=c.indexOf("/",1);if(p!==-1){let _=c.substr(p);await this.mkdir({path:_,directory:e.directory,recursive:s})}}if(!i&&!(r instanceof Blob)&&(r=r.indexOf(",")>=0?r.split(",")[1]:r,!this.isBase64String(r)))throw Error("The supplied data is not valid base64 content.");let h=Date.now(),f={path:t,folder:c,type:"file",size:r instanceof Blob?r.size:r.length,ctime:h,mtime:h,content:r};return await this.dbRequest("put",[f]),{uri:f.path}}async appendFile(e){let t=this.getPath(e.directory,e.path),r=e.data,i=e.encoding,s=t.substr(0,t.lastIndexOf("/")),o=Date.now(),c=o,u=await this.dbRequest("get",[t]);if(u&&u.type==="directory")throw Error("The supplied path is a directory.");if(await this.dbRequest("get",[s])===void 0){let p=s.indexOf("/",1);if(p!==-1){let _=s.substr(p);await this.mkdir({path:_,directory:e.directory,recursive:!0})}}if(!i&&!this.isBase64String(r))throw Error("The supplied data is not valid base64 content.");if(u!==void 0){if(u.content instanceof Blob)throw Error("The occupied entry contains a Blob object which cannot be appended to.");u.content!==void 0&&!i?r=btoa(atob(u.content)+atob(r)):r=u.content+r,c=u.ctime}let f={path:t,folder:s,type:"file",size:r.length,ctime:c,mtime:o,content:r};await this.dbRequest("put",[f])}async deleteFile(e){let t=this.getPath(e.directory,e.path);if(await this.dbRequest("get",[t])===void 0)throw Error("File does not exist.");if((await this.dbIndexRequest("by_folder","getAllKeys",[IDBKeyRange.only(t)])).length!==0)throw Error("Folder is not empty.");await this.dbRequest("delete",[t])}async mkdir(e){let t=this.getPath(e.directory,e.path),r=e.recursive,i=t.substr(0,t.lastIndexOf("/")),s=(t.match(/\//g)||[]).length,o=await this.dbRequest("get",[i]),c=await this.dbRequest("get",[t]);if(s===1)throw Error("Cannot create Root directory");if(c!==void 0)throw Error("Current directory does already exist.");if(!r&&s!==2&&o===void 0)throw Error("Parent directory must exist");if(r&&s!==2&&o===void 0){let f=i.substr(i.indexOf("/",1));await this.mkdir({path:f,directory:e.directory,recursive:r})}let u=Date.now(),h={path:t,folder:i,type:"directory",size:0,ctime:u,mtime:u};await this.dbRequest("put",[h])}async rmdir(e){let{path:t,directory:r,recursive:i}=e,s=this.getPath(r,t),o=await this.dbRequest("get",[s]);if(o===void 0)throw Error("Folder does not exist.");if(o.type!=="directory")throw Error("Requested path is not a directory");let c=await this.readdir({path:t,directory:r});if(c.files.length!==0&&!i)throw Error("Folder is not empty");for(let u of c.files){let h=`${t}/${u.name}`;(await this.stat({path:h,directory:r})).type==="file"?await this.deleteFile({path:h,directory:r}):await this.rmdir({path:h,directory:r,recursive:i})}await this.dbRequest("delete",[s])}async readdir(e){let t=this.getPath(e.directory,e.path),r=await this.dbRequest("get",[t]);if(e.path!==""&&r===void 0)throw Error("Folder does not exist.");let i=await this.dbIndexRequest("by_folder","getAllKeys",[IDBKeyRange.only(t)]);return{files:await Promise.all(i.map(async o=>{let c=await this.dbRequest("get",[o]);return c===void 0&&(c=await this.dbRequest("get",[o+"/"])),{name:o.substring(t.length+1),type:c.type,size:c.size,ctime:c.ctime,mtime:c.mtime,uri:c.path}}))}}async getUri(e){let t=this.getPath(e.directory,e.path),r=await this.dbRequest("get",[t]);return r===void 0&&(r=await this.dbRequest("get",[t+"/"])),{uri:(r==null?void 0:r.path)||t}}async stat(e){let t=this.getPath(e.directory,e.path),r=await this.dbRequest("get",[t]);if(r===void 0&&(r=await this.dbRequest("get",[t+"/"])),r===void 0)throw Error("Entry does not exist.");return{name:r.path.substring(t.length+1),type:r.type,size:r.size,ctime:r.ctime,mtime:r.mtime,uri:r.path}}async rename(e){await this._copy(e,!0)}async copy(e){return this._copy(e,!1)}async requestPermissions(){return{publicStorage:"granted"}}async checkPermissions(){return{publicStorage:"granted"}}async _copy(e,t=!1){let{toDirectory:r}=e,{to:i,from:s,directory:o}=e;if(!i||!s)throw Error("Both to and from must be provided");r||(r=o);let c=this.getPath(o,s),u=this.getPath(r,i);if(c===u)return{uri:u};if(db(c,u))throw Error("To path cannot contain the from path");let h;try{h=await this.stat({path:i,directory:r})}catch{let C=i.split("/");C.pop();let S=C.join("/");if(C.length>0&&(await this.stat({path:S,directory:r})).type!=="directory")throw new Error("Parent directory of the to path is a file")}if(h&&h.type==="directory")throw new Error("Cannot overwrite a directory with a file");let f=await this.stat({path:s,directory:o}),p=async(T,C,S)=>{let A=this.getPath(r,T),U=await this.dbRequest("get",[A]);U.ctime=C,U.mtime=S,await this.dbRequest("put",[U])},_=f.ctime?f.ctime:Date.now();switch(f.type){case"file":{let T=await this.readFile({path:s,directory:o});t&&await this.deleteFile({path:s,directory:o});let C;!(T.data instanceof Blob)&&!this.isBase64String(T.data)&&(C=La.UTF8);let S=await this.writeFile({path:i,directory:r,data:T.data,encoding:C});return t&&await p(i,_,f.mtime),S}case"directory":{if(h)throw Error("Cannot move a directory over an existing object");try{await this.mkdir({path:i,directory:r,recursive:!1}),t&&await p(i,_,f.mtime)}catch{}let T=(await this.readdir({path:s,directory:o})).files;for(let C of T)await this._copy({from:`${s}/${C.name}`,to:`${i}/${C.name}`,directory:o,toDirectory:r},t);t&&await this.rmdir({path:s,directory:o})}}return{uri:u}}isBase64String(e){try{return btoa(atob(e))==e}catch{return!1}}};Ma._debug=!0});var yy={};Ls(yy,{ShareWeb:()=>Gh});var Gh,_y=mn(()=>{mt();Gh=class extends Je{async canShare(){return typeof navigator=="undefined"||!navigator.share?{value:!1}:{value:!0}}async share(e){if(typeof navigator=="undefined"||!navigator.share)throw this.unavailable("Share API not available in this browser");return await navigator.share({title:e.title,text:e.text,url:e.url}),{}}}});mt();var R_="__capgo_keep_url_path_after_reload",wc="__capgo_history_stack__";var P_=typeof window!="undefined"&&typeof document!="undefined"&&typeof history!="undefined";if(P_){let n=window;if(!n.__capgoHistoryPatched){n.__capgoHistoryPatched=!0;let e=()=>{try{if(n.__capgoKeepUrlPathAfterReload)return!0}catch{}try{return window.localStorage.getItem(R_)==="1"}catch{return!1}},t=()=>{try{let P=window.sessionStorage.getItem(wc);if(!P)return{stack:[],index:-1};let D=JSON.parse(P);return!D||!Array.isArray(D.stack)||typeof D.index!="number"?{stack:[],index:-1}:D}catch{return{stack:[],index:-1}}},r=(P,D)=>{try{window.sessionStorage.setItem(wc,JSON.stringify({stack:P,index:D}))}catch{}},i=()=>{try{window.sessionStorage.removeItem(wc)}catch{}},s=P=>{try{let D=P!=null?P:window.location.href,I=new URL(D instanceof URL?D.toString():D,window.location.href);return`${I.pathname}${I.search}${I.hash}`}catch{return null}},o=(P,D)=>{if(P.length<=100)return{stack:P,index:D};let I=P.length-100,g=P.slice(I),v=Math.max(0,D-I);return{stack:g,index:v}},c=P=>{document.readyState==="complete"||document.readyState==="interactive"?P():window.addEventListener("DOMContentLoaded",P,{once:!0})},u=!1,h=!1,f=!1,p=()=>{if(!u)return;let P=t(),D=s();if(D){if(P.stack.length===0){P.stack.push(D),P.index=0,r(P.stack,P.index);return}(P.index<0||P.index>=P.stack.length)&&(P.index=P.stack.length-1),P.stack[P.index]!==D&&(P.stack[P.index]=D,r(P.stack,P.index))}},_=(P,D)=>{if(!u||h)return;let I=s(P);if(!I)return;let{stack:g,index:v}=t();g.length===0?(g.push(I),v=g.length-1):D?((v<0||v>=g.length)&&(v=g.length-1),g[v]=I):v>=g.length-1?(g.push(I),v=g.length-1):(g=g.slice(0,v+1),g.push(I),v=g.length-1),{stack:g,index:v}=o(g,v),r(g,v)},T=()=>{if(!u||h)return;let P=t();if(P.stack.length===0){p();return}let D=P.index>=0&&P.index<P.stack.length?P.index:P.stack.length-1,I=s();if(P.stack.length===1&&I===P.stack[0])return;let g=P.stack[0];if(!g)return;h=!0;try{history.replaceState(history.state,document.title,g);for(let w=1;w<P.stack.length;w+=1)history.pushState(history.state,document.title,P.stack[w])}catch{h=!1;return}h=!1;let v=P.stack.length-1,y=D-v;y!==0?history.go(y):(history.replaceState(history.state,document.title,P.stack[D]),window.dispatchEvent(new PopStateEvent("popstate")))},C=()=>{!u||f||(f=!0,c(()=>{f=!1,T()}))},S=null,A=null,U=()=>{if(!u||h)return;let P=s();if(!P)return;let D=t(),I=D.stack.lastIndexOf(P);I>=0?D.index=I:(D.stack.push(P),D.index=D.stack.length-1);let g=o(D.stack,D.index);r(g.stack,g.index)},V=()=>{S&&A||(S=history.pushState,A=history.replaceState,history.pushState=function(D,I,g){let v=S==null?void 0:S.call(history,D,I,g);return _(g,!1),v},history.replaceState=function(D,I,g){let v=A==null?void 0:A.call(history,D,I,g);return _(g,!0),v},window.addEventListener("popstate",U))},M=()=>{S&&(history.pushState=S,S=null),A&&(history.replaceState=A,A=null),window.removeEventListener("popstate",U)},F=P=>{if(u===P){u&&(p(),C());return}u=P,u?(V(),p(),C()):(M(),i())};window.addEventListener("CapacitorUpdaterKeepUrlPathAfterReload",P=>{var D;let I=P,g=(D=I==null?void 0:I.detail)===null||D===void 0?void 0:D.enabled;typeof g=="boolean"?(n.__capgoKeepUrlPathAfterReload=g,F(g)):(n.__capgoKeepUrlPathAfterReload=!0,F(!0))}),F(e())}}Ic();var df=lt("CapacitorUpdater",{web:()=>Promise.resolve().then(()=>(hf(),lf)).then(n=>new n.CapacitorUpdaterWeb)});mt();var C_=lt("App",{web:()=>Promise.resolve().then(()=>(pf(),ff)).then(n=>new n.AppWeb)});var mf="https://kherasuch-web.github.io/hussain-protein/live/",gf=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());if(gf)try{df.notifyAppReady().catch(()=>{})}catch{}var oT=!gf&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&location.port==="53917";var _f=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},k_=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],o=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],o=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},vf={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],o=i+1<n.length,c=o?n[i+1]:0,u=i+2<n.length,h=u?n[i+2]:0,f=s>>2,p=(s&3)<<4|c>>4,_=(c&15)<<2|h>>6,T=h&63;u||(T=64,o||(_=64)),r.push(t[f],t[p],t[_],t[T])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(_f(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):k_(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let h=i<n.length?t[n.charAt(i)]:64;++i;let p=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||p==null)throw new Ac;let _=s<<2|c>>4;if(r.push(_),h!==64){let T=c<<4&240|h>>2;if(r.push(T),p!==64){let C=h<<6&192|p;r.push(C)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Ac=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},D_=function(n){let e=_f(n);return vf.encodeByteArray(e,!0)},mi=function(n){return D_(n).replace(/\./g,"")},Rc=function(n){try{return vf.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function x_(){if(typeof self!="undefined")return self;if(typeof window!="undefined")return window;if(typeof global!="undefined")return global;throw new Error("Unable to locate global object.")}var N_=()=>x_().__FIREBASE_DEFAULTS__,O_=()=>{if(typeof process=="undefined"||typeof process.env=="undefined")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},V_=()=>{if(typeof document=="undefined")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Rc(n[1]);return e&&JSON.parse(e)},Pc=()=>{try{return N_()||O_()||V_()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}};var wf=()=>{var n;return(n=Pc())===null||n===void 0?void 0:n.config},If=n=>{var e;return(e=Pc())===null||e===void 0?void 0:e[`_${n}`]};var Us=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function Ef(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[mi(JSON.stringify(t)),mi(JSON.stringify(o)),""].join(".")}function Te(){return typeof navigator!="undefined"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function bf(){return typeof window!="undefined"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Te())}function L_(){var n;let e=(n=Pc())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Tf(){return typeof navigator!="undefined"&&navigator.userAgent==="Cloudflare-Workers"}function Af(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Sf(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Rf(){let n=Te();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Cc(){return!L_()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function $s(){try{return typeof indexedDB=="object"}catch{return!1}}function Pf(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var M_="FirebaseError",Ye=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=M_,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Rt.prototype.create)}},Rt=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?F_(s,r):"Error",c=`${this.serviceName}: ${o} (${i}).`;return new Ye(i,c,r)}};function F_(n,e){return n.replace(U_,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var U_=/\{\$([^}]+)}/g;function Ft(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],o=e[i];if(yf(s)&&yf(o)){if(!Ft(s,o))return!1}else if(s!==o)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function yf(n){return n!==null&&typeof n=="object"}function Bs(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function tr(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function nr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Cf(n,e){let t=new Sc(n,e);return t.subscribe.bind(t)}var Sc=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");$_(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Tc),i.error===void 0&&(i.error=Tc),i.complete===void 0&&(i.complete=Tc);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console!="undefined"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function $_(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Tc(){}var cT=4*60*60*1e3;function Ke(n){return n&&n._delegate?n._delegate:n}var it=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var yn="[DEFAULT]";var kc=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new Us;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(q_(e))try{this.getOrInitializeService({instanceIdentifier:yn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=yn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=yn){return this.instances.has(e)}getOptions(e=yn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&o.resolve(i)}return i}onInit(e,t){var r;let i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);let o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:B_(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=yn){return this.component?this.component.multipleInstances?e:yn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function B_(n){return n===yn?void 0:n}function q_(n){return n.instantiationMode==="EAGER"}var qs=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new kc(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var j_=[],X;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(X||(X={}));var z_={debug:X.DEBUG,verbose:X.VERBOSE,info:X.INFO,warn:X.WARN,error:X.ERROR,silent:X.SILENT},G_=X.INFO,K_={[X.DEBUG]:"log",[X.VERBOSE]:"log",[X.INFO]:"info",[X.WARN]:"warn",[X.ERROR]:"error"},W_=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=K_[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Ut=class{constructor(e){this.name=e,this._logLevel=G_,this._logHandler=W_,this._userLogHandler=null,j_.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in X))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?z_[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,X.DEBUG,...e),this._logHandler(this,X.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,X.VERBOSE,...e),this._logHandler(this,X.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,X.INFO,...e),this._logHandler(this,X.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,X.WARN,...e),this._logHandler(this,X.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,X.ERROR,...e),this._logHandler(this,X.ERROR,...e)}};var H_=(n,e)=>e.some(t=>n instanceof t),kf,Df;function Q_(){return kf||(kf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function J_(){return Df||(Df=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var xf=new WeakMap,xc=new WeakMap,Nf=new WeakMap,Dc=new WeakMap,Oc=new WeakMap;function Y_(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",o)},s=()=>{t(gt(n.result)),i()},o=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&xf.set(t,n)}).catch(()=>{}),Oc.set(e,n),e}function X_(n){if(xc.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",o),n.removeEventListener("abort",o)},s=()=>{t(),i()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",o),n.addEventListener("abort",o)});xc.set(n,e)}var Nc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return xc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Nf.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return gt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Of(n){Nc=n(Nc)}function Z_(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(js(this),e,...t);return Nf.set(r,e.sort?e.sort():[e]),gt(r)}:J_().includes(n)?function(...e){return n.apply(js(this),e),gt(xf.get(this))}:function(...e){return gt(n.apply(js(this),e))}}function ev(n){return typeof n=="function"?Z_(n):(n instanceof IDBTransaction&&X_(n),H_(n,Q_())?new Proxy(n,Nc):n)}function gt(n){if(n instanceof IDBRequest)return Y_(n);if(Dc.has(n))return Dc.get(n);let e=ev(n);return e!==n&&(Dc.set(n,e),Oc.set(e,n)),e}var js=n=>Oc.get(n);function Lf(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let o=indexedDB.open(n,e),c=gt(o);return r&&o.addEventListener("upgradeneeded",u=>{r(gt(o.result),u.oldVersion,u.newVersion,gt(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var tv=["get","getKey","getAll","getAllKeys","count"],nv=["put","add","delete","clear"],Vc=new Map;function Vf(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Vc.get(e))return Vc.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=nv.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||tv.includes(t)))return;let s=async function(o,...c){let u=this.transaction(o,i?"readwrite":"readonly"),h=u.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return Vc.set(e,s),s}Of(n=>({...n,get:(e,t,r)=>Vf(e,t)||n.get(e,t,r),has:(e,t)=>!!Vf(e,t)||n.has(e,t)}));var Mc=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(rv(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function rv(n){let e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}var Fc="@firebase/app",Mf="0.10.13";var Pt=new Ut("@firebase/app"),iv="@firebase/app-compat",sv="@firebase/analytics-compat",ov="@firebase/analytics",av="@firebase/app-check-compat",cv="@firebase/app-check",uv="@firebase/auth",lv="@firebase/auth-compat",hv="@firebase/database",dv="@firebase/data-connect",fv="@firebase/database-compat",pv="@firebase/functions",mv="@firebase/functions-compat",gv="@firebase/installations",yv="@firebase/installations-compat",_v="@firebase/messaging",vv="@firebase/messaging-compat",wv="@firebase/performance",Iv="@firebase/performance-compat",Ev="@firebase/remote-config",bv="@firebase/remote-config-compat",Tv="@firebase/storage",Av="@firebase/storage-compat",Sv="@firebase/firestore",Rv="@firebase/vertexai-preview",Pv="@firebase/firestore-compat",Cv="firebase",kv="10.14.1";var Dv="[DEFAULT]",xv={[Fc]:"fire-core",[iv]:"fire-core-compat",[ov]:"fire-analytics",[sv]:"fire-analytics-compat",[cv]:"fire-app-check",[av]:"fire-app-check-compat",[uv]:"fire-auth",[lv]:"fire-auth-compat",[hv]:"fire-rtdb",[dv]:"fire-data-connect",[fv]:"fire-rtdb-compat",[pv]:"fire-fn",[mv]:"fire-fn-compat",[gv]:"fire-iid",[yv]:"fire-iid-compat",[_v]:"fire-fcm",[vv]:"fire-fcm-compat",[wv]:"fire-perf",[Iv]:"fire-perf-compat",[Ev]:"fire-rc",[bv]:"fire-rc-compat",[Tv]:"fire-gcs",[Av]:"fire-gcs-compat",[Sv]:"fire-fst",[Pv]:"fire-fst-compat",[Rv]:"fire-vertex","fire-js":"fire-js",[Cv]:"fire-js-all"};var Uc=new Map,Nv=new Map,$c=new Map;function Ff(n,e){try{n.container.addComponent(e)}catch(t){Pt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function $t(n){let e=n.name;if($c.has(e))return Pt.debug(`There were multiple attempts to register component ${e}.`),!1;$c.set(e,n);for(let t of Uc.values())Ff(t,n);for(let t of Nv.values())Ff(t,n);return!0}function zs(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Bt(n){return n.settings!==void 0}var Ov={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},_n=new Rt("app","Firebase",Ov);var Bc=class{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new it("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw _n.create("app-deleted",{appName:this._name})}};var rr=kv;function zc(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r=Object.assign({name:Dv,automaticDataCollectionEnabled:!1},e),i=r.name;if(typeof i!="string"||!i)throw _n.create("bad-app-name",{appName:String(i)});if(t||(t=wf()),!t)throw _n.create("no-options");let s=Uc.get(i);if(s){if(Ft(t,s.options)&&Ft(r,s.config))return s;throw _n.create("duplicate-app",{appName:i})}let o=new qs(i);for(let u of $c.values())o.addComponent(u);let c=new Bc(t,r,o);return Uc.set(i,c),c}function ht(n,e,t){var r;let i=(r=xv[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){let c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Pt.warn(c.join(" "));return}$t(new it(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var Vv="firebase-heartbeat-database",Lv=1,gi="firebase-heartbeat-store",Lc=null;function qf(){return Lc||(Lc=Lf(Vv,Lv,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(gi)}catch(t){console.warn(t)}}}}).catch(n=>{throw _n.create("idb-open",{originalErrorMessage:n.message})})),Lc}async function Mv(n){try{let t=(await qf()).transaction(gi),r=await t.objectStore(gi).get(jf(n));return await t.done,r}catch(e){if(e instanceof Ye)Pt.warn(e.message);else{let t=_n.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Pt.warn(t.message)}}}async function Uf(n,e){try{let r=(await qf()).transaction(gi,"readwrite");await r.objectStore(gi).put(e,jf(n)),await r.done}catch(t){if(t instanceof Ye)Pt.warn(t.message);else{let r=_n.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Pt.warn(r.message)}}}function jf(n){return`${n.name}!${n.options.appId}`}var Fv=1024,Uv=30*24*60*60*1e3,qc=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new jc(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=$f();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s)?void 0:(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{let c=new Date(o.date).valueOf();return Date.now()-c<=Uv}),this._storage.overwrite(this._heartbeatsCache))}catch(r){Pt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=$f(),{heartbeatsToSend:r,unsentEntries:i}=$v(this._heartbeatsCache.heartbeats),s=mi(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return Pt.warn(t),""}}};function $f(){return new Date().toISOString().substring(0,10)}function $v(n,e=Fv){let t=[],r=n.slice();for(let i of n){let s=t.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),Bf(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Bf(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var jc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return $s()?Pf().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Mv(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Uf(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Uf(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function Bf(n){return mi(JSON.stringify({version:2,heartbeats:n})).length}function Bv(n){$t(new it("platform-logger",e=>new Mc(e),"PRIVATE")),$t(new it("heartbeat",e=>new qc(e),"PRIVATE")),ht(Fc,Mf,n),ht(Fc,Mf,"esm2017"),ht("fire-js","")}Bv("");var zf=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Gf={};var qt,Gc;(function(){var n;function e(I,g){function v(){}v.prototype=g.prototype,I.D=g.prototype,I.prototype=new v,I.prototype.constructor=I,I.C=function(y,w,b){for(var E=Array(arguments.length-2),se=2;se<arguments.length;se++)E[se-2]=arguments[se];return g.prototype[w].apply(y,E)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(I,g,v){v||(v=0);var y=Array(16);if(typeof g=="string")for(var w=0;16>w;++w)y[w]=g.charCodeAt(v++)|g.charCodeAt(v++)<<8|g.charCodeAt(v++)<<16|g.charCodeAt(v++)<<24;else for(w=0;16>w;++w)y[w]=g[v++]|g[v++]<<8|g[v++]<<16|g[v++]<<24;g=I.g[0],v=I.g[1],w=I.g[2];var b=I.g[3],E=g+(b^v&(w^b))+y[0]+3614090360&4294967295;g=v+(E<<7&4294967295|E>>>25),E=b+(w^g&(v^w))+y[1]+3905402710&4294967295,b=g+(E<<12&4294967295|E>>>20),E=w+(v^b&(g^v))+y[2]+606105819&4294967295,w=b+(E<<17&4294967295|E>>>15),E=v+(g^w&(b^g))+y[3]+3250441966&4294967295,v=w+(E<<22&4294967295|E>>>10),E=g+(b^v&(w^b))+y[4]+4118548399&4294967295,g=v+(E<<7&4294967295|E>>>25),E=b+(w^g&(v^w))+y[5]+1200080426&4294967295,b=g+(E<<12&4294967295|E>>>20),E=w+(v^b&(g^v))+y[6]+2821735955&4294967295,w=b+(E<<17&4294967295|E>>>15),E=v+(g^w&(b^g))+y[7]+4249261313&4294967295,v=w+(E<<22&4294967295|E>>>10),E=g+(b^v&(w^b))+y[8]+1770035416&4294967295,g=v+(E<<7&4294967295|E>>>25),E=b+(w^g&(v^w))+y[9]+2336552879&4294967295,b=g+(E<<12&4294967295|E>>>20),E=w+(v^b&(g^v))+y[10]+4294925233&4294967295,w=b+(E<<17&4294967295|E>>>15),E=v+(g^w&(b^g))+y[11]+2304563134&4294967295,v=w+(E<<22&4294967295|E>>>10),E=g+(b^v&(w^b))+y[12]+1804603682&4294967295,g=v+(E<<7&4294967295|E>>>25),E=b+(w^g&(v^w))+y[13]+4254626195&4294967295,b=g+(E<<12&4294967295|E>>>20),E=w+(v^b&(g^v))+y[14]+2792965006&4294967295,w=b+(E<<17&4294967295|E>>>15),E=v+(g^w&(b^g))+y[15]+1236535329&4294967295,v=w+(E<<22&4294967295|E>>>10),E=g+(w^b&(v^w))+y[1]+4129170786&4294967295,g=v+(E<<5&4294967295|E>>>27),E=b+(v^w&(g^v))+y[6]+3225465664&4294967295,b=g+(E<<9&4294967295|E>>>23),E=w+(g^v&(b^g))+y[11]+643717713&4294967295,w=b+(E<<14&4294967295|E>>>18),E=v+(b^g&(w^b))+y[0]+3921069994&4294967295,v=w+(E<<20&4294967295|E>>>12),E=g+(w^b&(v^w))+y[5]+3593408605&4294967295,g=v+(E<<5&4294967295|E>>>27),E=b+(v^w&(g^v))+y[10]+38016083&4294967295,b=g+(E<<9&4294967295|E>>>23),E=w+(g^v&(b^g))+y[15]+3634488961&4294967295,w=b+(E<<14&4294967295|E>>>18),E=v+(b^g&(w^b))+y[4]+3889429448&4294967295,v=w+(E<<20&4294967295|E>>>12),E=g+(w^b&(v^w))+y[9]+568446438&4294967295,g=v+(E<<5&4294967295|E>>>27),E=b+(v^w&(g^v))+y[14]+3275163606&4294967295,b=g+(E<<9&4294967295|E>>>23),E=w+(g^v&(b^g))+y[3]+4107603335&4294967295,w=b+(E<<14&4294967295|E>>>18),E=v+(b^g&(w^b))+y[8]+1163531501&4294967295,v=w+(E<<20&4294967295|E>>>12),E=g+(w^b&(v^w))+y[13]+2850285829&4294967295,g=v+(E<<5&4294967295|E>>>27),E=b+(v^w&(g^v))+y[2]+4243563512&4294967295,b=g+(E<<9&4294967295|E>>>23),E=w+(g^v&(b^g))+y[7]+1735328473&4294967295,w=b+(E<<14&4294967295|E>>>18),E=v+(b^g&(w^b))+y[12]+2368359562&4294967295,v=w+(E<<20&4294967295|E>>>12),E=g+(v^w^b)+y[5]+4294588738&4294967295,g=v+(E<<4&4294967295|E>>>28),E=b+(g^v^w)+y[8]+2272392833&4294967295,b=g+(E<<11&4294967295|E>>>21),E=w+(b^g^v)+y[11]+1839030562&4294967295,w=b+(E<<16&4294967295|E>>>16),E=v+(w^b^g)+y[14]+4259657740&4294967295,v=w+(E<<23&4294967295|E>>>9),E=g+(v^w^b)+y[1]+2763975236&4294967295,g=v+(E<<4&4294967295|E>>>28),E=b+(g^v^w)+y[4]+1272893353&4294967295,b=g+(E<<11&4294967295|E>>>21),E=w+(b^g^v)+y[7]+4139469664&4294967295,w=b+(E<<16&4294967295|E>>>16),E=v+(w^b^g)+y[10]+3200236656&4294967295,v=w+(E<<23&4294967295|E>>>9),E=g+(v^w^b)+y[13]+681279174&4294967295,g=v+(E<<4&4294967295|E>>>28),E=b+(g^v^w)+y[0]+3936430074&4294967295,b=g+(E<<11&4294967295|E>>>21),E=w+(b^g^v)+y[3]+3572445317&4294967295,w=b+(E<<16&4294967295|E>>>16),E=v+(w^b^g)+y[6]+76029189&4294967295,v=w+(E<<23&4294967295|E>>>9),E=g+(v^w^b)+y[9]+3654602809&4294967295,g=v+(E<<4&4294967295|E>>>28),E=b+(g^v^w)+y[12]+3873151461&4294967295,b=g+(E<<11&4294967295|E>>>21),E=w+(b^g^v)+y[15]+530742520&4294967295,w=b+(E<<16&4294967295|E>>>16),E=v+(w^b^g)+y[2]+3299628645&4294967295,v=w+(E<<23&4294967295|E>>>9),E=g+(w^(v|~b))+y[0]+4096336452&4294967295,g=v+(E<<6&4294967295|E>>>26),E=b+(v^(g|~w))+y[7]+1126891415&4294967295,b=g+(E<<10&4294967295|E>>>22),E=w+(g^(b|~v))+y[14]+2878612391&4294967295,w=b+(E<<15&4294967295|E>>>17),E=v+(b^(w|~g))+y[5]+4237533241&4294967295,v=w+(E<<21&4294967295|E>>>11),E=g+(w^(v|~b))+y[12]+1700485571&4294967295,g=v+(E<<6&4294967295|E>>>26),E=b+(v^(g|~w))+y[3]+2399980690&4294967295,b=g+(E<<10&4294967295|E>>>22),E=w+(g^(b|~v))+y[10]+4293915773&4294967295,w=b+(E<<15&4294967295|E>>>17),E=v+(b^(w|~g))+y[1]+2240044497&4294967295,v=w+(E<<21&4294967295|E>>>11),E=g+(w^(v|~b))+y[8]+1873313359&4294967295,g=v+(E<<6&4294967295|E>>>26),E=b+(v^(g|~w))+y[15]+4264355552&4294967295,b=g+(E<<10&4294967295|E>>>22),E=w+(g^(b|~v))+y[6]+2734768916&4294967295,w=b+(E<<15&4294967295|E>>>17),E=v+(b^(w|~g))+y[13]+1309151649&4294967295,v=w+(E<<21&4294967295|E>>>11),E=g+(w^(v|~b))+y[4]+4149444226&4294967295,g=v+(E<<6&4294967295|E>>>26),E=b+(v^(g|~w))+y[11]+3174756917&4294967295,b=g+(E<<10&4294967295|E>>>22),E=w+(g^(b|~v))+y[2]+718787259&4294967295,w=b+(E<<15&4294967295|E>>>17),E=v+(b^(w|~g))+y[9]+3951481745&4294967295,I.g[0]=I.g[0]+g&4294967295,I.g[1]=I.g[1]+(w+(E<<21&4294967295|E>>>11))&4294967295,I.g[2]=I.g[2]+w&4294967295,I.g[3]=I.g[3]+b&4294967295}r.prototype.u=function(I,g){g===void 0&&(g=I.length);for(var v=g-this.blockSize,y=this.B,w=this.h,b=0;b<g;){if(w==0)for(;b<=v;)i(this,I,b),b+=this.blockSize;if(typeof I=="string"){for(;b<g;)if(y[w++]=I.charCodeAt(b++),w==this.blockSize){i(this,y),w=0;break}}else for(;b<g;)if(y[w++]=I[b++],w==this.blockSize){i(this,y),w=0;break}}this.h=w,this.o+=g},r.prototype.v=function(){var I=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);I[0]=128;for(var g=1;g<I.length-8;++g)I[g]=0;var v=8*this.o;for(g=I.length-8;g<I.length;++g)I[g]=v&255,v/=256;for(this.u(I),I=Array(16),g=v=0;4>g;++g)for(var y=0;32>y;y+=8)I[v++]=this.g[g]>>>y&255;return I};function s(I,g){var v=c;return Object.prototype.hasOwnProperty.call(v,I)?v[I]:v[I]=g(I)}function o(I,g){this.h=g;for(var v=[],y=!0,w=I.length-1;0<=w;w--){var b=I[w]|0;y&&b==g||(v[w]=b,y=!1)}this.g=v}var c={};function u(I){return-128<=I&&128>I?s(I,function(g){return new o([g|0],0>g?-1:0)}):new o([I|0],0>I?-1:0)}function h(I){if(isNaN(I)||!isFinite(I))return p;if(0>I)return A(h(-I));for(var g=[],v=1,y=0;I>=v;y++)g[y]=I/v|0,v*=4294967296;return new o(g,0)}function f(I,g){if(I.length==0)throw Error("number format error: empty string");if(g=g||10,2>g||36<g)throw Error("radix out of range: "+g);if(I.charAt(0)=="-")return A(f(I.substring(1),g));if(0<=I.indexOf("-"))throw Error('number format error: interior "-" character');for(var v=h(Math.pow(g,8)),y=p,w=0;w<I.length;w+=8){var b=Math.min(8,I.length-w),E=parseInt(I.substring(w,w+b),g);8>b?(b=h(Math.pow(g,b)),y=y.j(b).add(h(E))):(y=y.j(v),y=y.add(h(E)))}return y}var p=u(0),_=u(1),T=u(16777216);n=o.prototype,n.m=function(){if(S(this))return-A(this).m();for(var I=0,g=1,v=0;v<this.g.length;v++){var y=this.i(v);I+=(0<=y?y:4294967296+y)*g,g*=4294967296}return I},n.toString=function(I){if(I=I||10,2>I||36<I)throw Error("radix out of range: "+I);if(C(this))return"0";if(S(this))return"-"+A(this).toString(I);for(var g=h(Math.pow(I,6)),v=this,y="";;){var w=F(v,g).g;v=U(v,w.j(g));var b=((0<v.g.length?v.g[0]:v.h)>>>0).toString(I);if(v=w,C(v))return b+y;for(;6>b.length;)b="0"+b;y=b+y}},n.i=function(I){return 0>I?0:I<this.g.length?this.g[I]:this.h};function C(I){if(I.h!=0)return!1;for(var g=0;g<I.g.length;g++)if(I.g[g]!=0)return!1;return!0}function S(I){return I.h==-1}n.l=function(I){return I=U(this,I),S(I)?-1:C(I)?0:1};function A(I){for(var g=I.g.length,v=[],y=0;y<g;y++)v[y]=~I.g[y];return new o(v,~I.h).add(_)}n.abs=function(){return S(this)?A(this):this},n.add=function(I){for(var g=Math.max(this.g.length,I.g.length),v=[],y=0,w=0;w<=g;w++){var b=y+(this.i(w)&65535)+(I.i(w)&65535),E=(b>>>16)+(this.i(w)>>>16)+(I.i(w)>>>16);y=E>>>16,b&=65535,E&=65535,v[w]=E<<16|b}return new o(v,v[v.length-1]&-2147483648?-1:0)};function U(I,g){return I.add(A(g))}n.j=function(I){if(C(this)||C(I))return p;if(S(this))return S(I)?A(this).j(A(I)):A(A(this).j(I));if(S(I))return A(this.j(A(I)));if(0>this.l(T)&&0>I.l(T))return h(this.m()*I.m());for(var g=this.g.length+I.g.length,v=[],y=0;y<2*g;y++)v[y]=0;for(y=0;y<this.g.length;y++)for(var w=0;w<I.g.length;w++){var b=this.i(y)>>>16,E=this.i(y)&65535,se=I.i(w)>>>16,Re=I.i(w)&65535;v[2*y+2*w]+=E*Re,V(v,2*y+2*w),v[2*y+2*w+1]+=b*Re,V(v,2*y+2*w+1),v[2*y+2*w+1]+=E*se,V(v,2*y+2*w+1),v[2*y+2*w+2]+=b*se,V(v,2*y+2*w+2)}for(y=0;y<g;y++)v[y]=v[2*y+1]<<16|v[2*y];for(y=g;y<2*g;y++)v[y]=0;return new o(v,0)};function V(I,g){for(;(I[g]&65535)!=I[g];)I[g+1]+=I[g]>>>16,I[g]&=65535,g++}function M(I,g){this.g=I,this.h=g}function F(I,g){if(C(g))throw Error("division by zero");if(C(I))return new M(p,p);if(S(I))return g=F(A(I),g),new M(A(g.g),A(g.h));if(S(g))return g=F(I,A(g)),new M(A(g.g),g.h);if(30<I.g.length){if(S(I)||S(g))throw Error("slowDivide_ only works with positive integers.");for(var v=_,y=g;0>=y.l(I);)v=P(v),y=P(y);var w=D(v,1),b=D(y,1);for(y=D(y,2),v=D(v,2);!C(y);){var E=b.add(y);0>=E.l(I)&&(w=w.add(v),b=E),y=D(y,1),v=D(v,1)}return g=U(I,w.j(g)),new M(w,g)}for(w=p;0<=I.l(g);){for(v=Math.max(1,Math.floor(I.m()/g.m())),y=Math.ceil(Math.log(v)/Math.LN2),y=48>=y?1:Math.pow(2,y-48),b=h(v),E=b.j(g);S(E)||0<E.l(I);)v-=y,b=h(v),E=b.j(g);C(b)&&(b=_),w=w.add(b),I=U(I,E)}return new M(w,I)}n.A=function(I){return F(this,I).h},n.and=function(I){for(var g=Math.max(this.g.length,I.g.length),v=[],y=0;y<g;y++)v[y]=this.i(y)&I.i(y);return new o(v,this.h&I.h)},n.or=function(I){for(var g=Math.max(this.g.length,I.g.length),v=[],y=0;y<g;y++)v[y]=this.i(y)|I.i(y);return new o(v,this.h|I.h)},n.xor=function(I){for(var g=Math.max(this.g.length,I.g.length),v=[],y=0;y<g;y++)v[y]=this.i(y)^I.i(y);return new o(v,this.h^I.h)};function P(I){for(var g=I.g.length+1,v=[],y=0;y<g;y++)v[y]=I.i(y)<<1|I.i(y-1)>>>31;return new o(v,I.h)}function D(I,g){var v=g>>5;g%=32;for(var y=I.g.length-v,w=[],b=0;b<y;b++)w[b]=0<g?I.i(b+v)>>>g|I.i(b+v+1)<<32-g:I.i(b+v);return new o(w,I.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Gc=Gf.Md5=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=h,o.fromString=f,qt=Gf.Integer=o}).apply(typeof zf!="undefined"?zf:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var Gs=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Ct={};var Kc,qv,ir,Wc,yi,Ks,Hc,Qc,Jc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,l,d){return a==Array.prototype||a==Object.prototype||(a[l]=d.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Gs=="object"&&Gs];for(var l=0;l<a.length;++l){var d=a[l];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function i(a,l){if(l)e:{var d=r;a=a.split(".");for(var m=0;m<a.length-1;m++){var R=a[m];if(!(R in d))break e;d=d[R]}a=a[a.length-1],m=d[a],l=l(m),l!=m&&l!=null&&e(d,a,{configurable:!0,writable:!0,value:l})}}function s(a,l){a instanceof String&&(a+="");var d=0,m=!1,R={next:function(){if(!m&&d<a.length){var x=d++;return{value:l(x,a[x]),done:!1}}return m=!0,{done:!0,value:void 0}}};return R[Symbol.iterator]=function(){return R},R}i("Array.prototype.values",function(a){return a||function(){return s(this,function(l,d){return d})}});var o=o||{},c=this||self;function u(a){var l=typeof a;return l=l!="object"?l:a?Array.isArray(a)?"array":l:"null",l=="array"||l=="object"&&typeof a.length=="number"}function h(a){var l=typeof a;return l=="object"&&a!=null||l=="function"}function f(a,l,d){return a.call.apply(a.bind,arguments)}function p(a,l,d){if(!a)throw Error();if(2<arguments.length){var m=Array.prototype.slice.call(arguments,2);return function(){var R=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(R,m),a.apply(l,R)}}return function(){return a.apply(l,arguments)}}function _(a,l,d){return _=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:p,_.apply(null,arguments)}function T(a,l){var d=Array.prototype.slice.call(arguments,1);return function(){var m=d.slice();return m.push.apply(m,arguments),a.apply(this,m)}}function C(a,l){function d(){}d.prototype=l.prototype,a.aa=l.prototype,a.prototype=new d,a.prototype.constructor=a,a.Qb=function(m,R,x){for(var $=Array(arguments.length-2),ae=2;ae<arguments.length;ae++)$[ae-2]=arguments[ae];return l.prototype[R].apply(m,$)}}function S(a){let l=a.length;if(0<l){let d=Array(l);for(let m=0;m<l;m++)d[m]=a[m];return d}return[]}function A(a,l){for(let d=1;d<arguments.length;d++){let m=arguments[d];if(u(m)){let R=a.length||0,x=m.length||0;a.length=R+x;for(let $=0;$<x;$++)a[R+$]=m[$]}else a.push(m)}}class U{constructor(l,d){this.i=l,this.j=d,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function V(a){return/^[\s\xa0]*$/.test(a)}function M(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function F(a){return F[" "](a),a}F[" "]=function(){};var P=M().indexOf("Gecko")!=-1&&!(M().toLowerCase().indexOf("webkit")!=-1&&M().indexOf("Edge")==-1)&&!(M().indexOf("Trident")!=-1||M().indexOf("MSIE")!=-1)&&M().indexOf("Edge")==-1;function D(a,l,d){for(let m in a)l.call(d,a[m],m,a)}function I(a,l){for(let d in a)l.call(void 0,a[d],d,a)}function g(a){let l={};for(let d in a)l[d]=a[d];return l}let v="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function y(a,l){let d,m;for(let R=1;R<arguments.length;R++){m=arguments[R];for(d in m)a[d]=m[d];for(let x=0;x<v.length;x++)d=v[x],Object.prototype.hasOwnProperty.call(m,d)&&(a[d]=m[d])}}function w(a){var l=1;a=a.split(":");let d=[];for(;0<l&&a.length;)d.push(a.shift()),l--;return a.length&&d.push(a.join(":")),d}function b(a){c.setTimeout(()=>{throw a},0)}function E(){var a=te;let l=null;return a.g&&(l=a.g,a.g=a.g.next,a.g||(a.h=null),l.next=null),l}class se{constructor(){this.h=this.g=null}add(l,d){let m=Re.get();m.set(l,d),this.h?this.h.next=m:this.g=m,this.h=m}}var Re=new U(()=>new Qn,a=>a.reset());class Qn{constructor(){this.next=this.g=this.h=null}set(l,d){this.h=l,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let N,B=!1,te=new se,be=()=>{let a=c.Promise.resolve(void 0);N=()=>{a.then(Tt)}};var Tt=()=>{for(var a;a=E();){try{a.h.call(a.g)}catch(d){b(d)}var l=Re;l.j(a),100>l.h&&(l.h++,a.next=l.g,l.g=a)}B=!1};function Ne(){this.s=this.s,this.C=this.C}Ne.prototype.s=!1,Ne.prototype.ma=function(){this.s||(this.s=!0,this.N())},Ne.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Pe(a,l){this.type=a,this.g=this.target=l,this.defaultPrevented=!1}Pe.prototype.h=function(){this.defaultPrevented=!0};var qy=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,l=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let d=()=>{};c.addEventListener("test",d,l),c.removeEventListener("test",d,l)}catch{}return a}();function Xr(a,l){if(Pe.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var d=this.type=a.type,m=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=l,l=a.relatedTarget){if(P){e:{try{F(l.nodeName);var R=!0;break e}catch{}R=!1}R||(l=null)}}else d=="mouseover"?l=a.fromElement:d=="mouseout"&&(l=a.toElement);this.relatedTarget=l,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:jy[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&Xr.aa.h.call(this)}}C(Xr,Pe);var jy={2:"touch",3:"pen",4:"mouse"};Xr.prototype.h=function(){Xr.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var Zr="closure_listenable_"+(1e6*Math.random()|0),zy=0;function Gy(a,l,d,m,R){this.listener=a,this.proxy=null,this.src=l,this.type=d,this.capture=!!m,this.ha=R,this.key=++zy,this.da=this.fa=!1}function vs(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function ws(a){this.src=a,this.g={},this.h=0}ws.prototype.add=function(a,l,d,m,R){var x=a.toString();a=this.g[x],a||(a=this.g[x]=[],this.h++);var $=Wa(a,l,m,R);return-1<$?(l=a[$],d||(l.fa=!1)):(l=new Gy(l,this.src,x,!!m,R),l.fa=d,a.push(l)),l};function Ka(a,l){var d=l.type;if(d in a.g){var m=a.g[d],R=Array.prototype.indexOf.call(m,l,void 0),x;(x=0<=R)&&Array.prototype.splice.call(m,R,1),x&&(vs(l),a.g[d].length==0&&(delete a.g[d],a.h--))}}function Wa(a,l,d,m){for(var R=0;R<a.length;++R){var x=a[R];if(!x.da&&x.listener==l&&x.capture==!!d&&x.ha==m)return R}return-1}var Ha="closure_lm_"+(1e6*Math.random()|0),Qa={};function rd(a,l,d,m,R){if(m&&m.once)return sd(a,l,d,m,R);if(Array.isArray(l)){for(var x=0;x<l.length;x++)rd(a,l[x],d,m,R);return null}return d=Za(d),a&&a[Zr]?a.K(l,d,h(m)?!!m.capture:!!m,R):id(a,l,d,!1,m,R)}function id(a,l,d,m,R,x){if(!l)throw Error("Invalid event type");var $=h(R)?!!R.capture:!!R,ae=Ya(a);if(ae||(a[Ha]=ae=new ws(a)),d=ae.add(l,d,m,$,x),d.proxy)return d;if(m=Ky(),d.proxy=m,m.src=a,m.listener=d,a.addEventListener)qy||(R=$),R===void 0&&(R=!1),a.addEventListener(l.toString(),m,R);else if(a.attachEvent)a.attachEvent(ad(l.toString()),m);else if(a.addListener&&a.removeListener)a.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return d}function Ky(){function a(d){return l.call(a.src,a.listener,d)}let l=Wy;return a}function sd(a,l,d,m,R){if(Array.isArray(l)){for(var x=0;x<l.length;x++)sd(a,l[x],d,m,R);return null}return d=Za(d),a&&a[Zr]?a.L(l,d,h(m)?!!m.capture:!!m,R):id(a,l,d,!0,m,R)}function od(a,l,d,m,R){if(Array.isArray(l))for(var x=0;x<l.length;x++)od(a,l[x],d,m,R);else m=h(m)?!!m.capture:!!m,d=Za(d),a&&a[Zr]?(a=a.i,l=String(l).toString(),l in a.g&&(x=a.g[l],d=Wa(x,d,m,R),-1<d&&(vs(x[d]),Array.prototype.splice.call(x,d,1),x.length==0&&(delete a.g[l],a.h--)))):a&&(a=Ya(a))&&(l=a.g[l.toString()],a=-1,l&&(a=Wa(l,d,m,R)),(d=-1<a?l[a]:null)&&Ja(d))}function Ja(a){if(typeof a!="number"&&a&&!a.da){var l=a.src;if(l&&l[Zr])Ka(l.i,a);else{var d=a.type,m=a.proxy;l.removeEventListener?l.removeEventListener(d,m,a.capture):l.detachEvent?l.detachEvent(ad(d),m):l.addListener&&l.removeListener&&l.removeListener(m),(d=Ya(l))?(Ka(d,a),d.h==0&&(d.src=null,l[Ha]=null)):vs(a)}}}function ad(a){return a in Qa?Qa[a]:Qa[a]="on"+a}function Wy(a,l){if(a.da)a=!0;else{l=new Xr(l,this);var d=a.listener,m=a.ha||a.src;a.fa&&Ja(a),a=d.call(m,l)}return a}function Ya(a){return a=a[Ha],a instanceof ws?a:null}var Xa="__closure_events_fn_"+(1e9*Math.random()>>>0);function Za(a){return typeof a=="function"?a:(a[Xa]||(a[Xa]=function(l){return a.handleEvent(l)}),a[Xa])}function Oe(){Ne.call(this),this.i=new ws(this),this.M=this,this.F=null}C(Oe,Ne),Oe.prototype[Zr]=!0,Oe.prototype.removeEventListener=function(a,l,d,m){od(this,a,l,d,m)};function $e(a,l){var d,m=a.F;if(m)for(d=[];m;m=m.F)d.push(m);if(a=a.M,m=l.type||l,typeof l=="string")l=new Pe(l,a);else if(l instanceof Pe)l.target=l.target||a;else{var R=l;l=new Pe(m,a),y(l,R)}if(R=!0,d)for(var x=d.length-1;0<=x;x--){var $=l.g=d[x];R=Is($,m,!0,l)&&R}if($=l.g=a,R=Is($,m,!0,l)&&R,R=Is($,m,!1,l)&&R,d)for(x=0;x<d.length;x++)$=l.g=d[x],R=Is($,m,!1,l)&&R}Oe.prototype.N=function(){if(Oe.aa.N.call(this),this.i){var a=this.i,l;for(l in a.g){for(var d=a.g[l],m=0;m<d.length;m++)vs(d[m]);delete a.g[l],a.h--}}this.F=null},Oe.prototype.K=function(a,l,d,m){return this.i.add(String(a),l,!1,d,m)},Oe.prototype.L=function(a,l,d,m){return this.i.add(String(a),l,!0,d,m)};function Is(a,l,d,m){if(l=a.i.g[String(l)],!l)return!0;l=l.concat();for(var R=!0,x=0;x<l.length;++x){var $=l[x];if($&&!$.da&&$.capture==d){var ae=$.listener,De=$.ha||$.src;$.fa&&Ka(a.i,$),R=ae.call(De,m)!==!1&&R}}return R&&!m.defaultPrevented}function cd(a,l,d){if(typeof a=="function")d&&(a=_(a,d));else if(a&&typeof a.handleEvent=="function")a=_(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(a,l||0)}function ud(a){a.g=cd(()=>{a.g=null,a.i&&(a.i=!1,ud(a))},a.l);let l=a.h;a.h=null,a.m.apply(null,l)}class Hy extends Ne{constructor(l,d){super(),this.m=l,this.l=d,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:ud(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ei(a){Ne.call(this),this.h=a,this.g={}}C(ei,Ne);var ld=[];function hd(a){D(a.g,function(l,d){this.g.hasOwnProperty(d)&&Ja(l)},a),a.g={}}ei.prototype.N=function(){ei.aa.N.call(this),hd(this)},ei.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ec=c.JSON.stringify,Qy=c.JSON.parse,Jy=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function tc(){}tc.prototype.h=null;function dd(a){return a.h||(a.h=a.i())}function fd(){}var ti={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function nc(){Pe.call(this,"d")}C(nc,Pe);function rc(){Pe.call(this,"c")}C(rc,Pe);var hn={},pd=null;function Es(){return pd=pd||new Oe}hn.La="serverreachability";function md(a){Pe.call(this,hn.La,a)}C(md,Pe);function ni(a){let l=Es();$e(l,new md(l))}hn.STAT_EVENT="statevent";function gd(a,l){Pe.call(this,hn.STAT_EVENT,a),this.stat=l}C(gd,Pe);function Be(a){let l=Es();$e(l,new gd(l,a))}hn.Ma="timingevent";function yd(a,l){Pe.call(this,hn.Ma,a),this.size=l}C(yd,Pe);function ri(a,l){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},l)}function ii(){this.g=!0}ii.prototype.xa=function(){this.g=!1};function Yy(a,l,d,m,R,x){a.info(function(){if(a.g)if(x)for(var $="",ae=x.split("&"),De=0;De<ae.length;De++){var ie=ae[De].split("=");if(1<ie.length){var Ve=ie[0];ie=ie[1];var Le=Ve.split("_");$=2<=Le.length&&Le[1]=="type"?$+(Ve+"="+ie+"&"):$+(Ve+"=redacted&")}}else $=null;else $=x;return"XMLHTTP REQ ("+m+") [attempt "+R+"]: "+l+`
`+d+`
`+$})}function Xy(a,l,d,m,R,x,$){a.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+R+"]: "+l+`
`+d+`
`+x+" "+$})}function Jn(a,l,d,m){a.info(function(){return"XMLHTTP TEXT ("+l+"): "+e_(a,d)+(m?" "+m:"")})}function Zy(a,l){a.info(function(){return"TIMEOUT: "+l})}ii.prototype.info=function(){};function e_(a,l){if(!a.g)return l;if(!l)return null;try{var d=JSON.parse(l);if(d){for(a=0;a<d.length;a++)if(Array.isArray(d[a])){var m=d[a];if(!(2>m.length)){var R=m[1];if(Array.isArray(R)&&!(1>R.length)){var x=R[0];if(x!="noop"&&x!="stop"&&x!="close")for(var $=1;$<R.length;$++)R[$]=""}}}}return ec(d)}catch{return l}}var bs={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},_d={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ic;function Ts(){}C(Ts,tc),Ts.prototype.g=function(){return new XMLHttpRequest},Ts.prototype.i=function(){return{}},ic=new Ts;function Vt(a,l,d,m){this.j=a,this.i=l,this.l=d,this.R=m||1,this.U=new ei(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new vd}function vd(){this.i=null,this.g="",this.h=!1}var wd={},sc={};function oc(a,l,d){a.L=1,a.v=Ps(At(l)),a.m=d,a.P=!0,Id(a,null)}function Id(a,l){a.F=Date.now(),As(a),a.A=At(a.v);var d=a.A,m=a.R;Array.isArray(m)||(m=[String(m)]),Vd(d.i,"t",m),a.C=0,d=a.j.J,a.h=new vd,a.g=Zd(a.j,d?l:null,!a.m),0<a.O&&(a.M=new Hy(_(a.Y,a,a.g),a.O)),l=a.U,d=a.g,m=a.ca;var R="readystatechange";Array.isArray(R)||(R&&(ld[0]=R.toString()),R=ld);for(var x=0;x<R.length;x++){var $=rd(d,R[x],m||l.handleEvent,!1,l.h||l);if(!$)break;l.g[$.key]=$}l=a.H?g(a.H):{},a.m?(a.u||(a.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,l)):(a.u="GET",a.g.ea(a.A,a.u,null,l)),ni(),Yy(a.i,a.u,a.A,a.l,a.R,a.m)}Vt.prototype.ca=function(a){a=a.target;let l=this.M;l&&St(a)==3?l.j():this.Y(a)},Vt.prototype.Y=function(a){try{if(a==this.g)e:{let Le=St(this.g);var l=this.g.Ba();let Zn=this.g.Z();if(!(3>Le)&&(Le!=3||this.g&&(this.h.h||this.g.oa()||qd(this.g)))){this.J||Le!=4||l==7||(l==8||0>=Zn?ni(3):ni(2)),ac(this);var d=this.g.Z();this.X=d;t:if(Ed(this)){var m=qd(this.g);a="";var R=m.length,x=St(this.g)==4;if(!this.h.i){if(typeof TextDecoder=="undefined"){dn(this),si(this);var $="";break t}this.h.i=new c.TextDecoder}for(l=0;l<R;l++)this.h.h=!0,a+=this.h.i.decode(m[l],{stream:!(x&&l==R-1)});m.length=0,this.h.g+=a,this.C=0,$=this.h.g}else $=this.g.oa();if(this.o=d==200,Xy(this.i,this.u,this.A,this.l,this.R,Le,d),this.o){if(this.T&&!this.K){t:{if(this.g){var ae,De=this.g;if((ae=De.g?De.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!V(ae)){var ie=ae;break t}}ie=null}if(d=ie)Jn(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,cc(this,d);else{this.o=!1,this.s=3,Be(12),dn(this),si(this);break e}}if(this.P){d=!0;let ut;for(;!this.J&&this.C<$.length;)if(ut=t_(this,$),ut==sc){Le==4&&(this.s=4,Be(14),d=!1),Jn(this.i,this.l,null,"[Incomplete Response]");break}else if(ut==wd){this.s=4,Be(15),Jn(this.i,this.l,$,"[Invalid Chunk]"),d=!1;break}else Jn(this.i,this.l,ut,null),cc(this,ut);if(Ed(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Le!=4||$.length!=0||this.h.h||(this.s=1,Be(16),d=!1),this.o=this.o&&d,!d)Jn(this.i,this.l,$,"[Invalid Chunked Response]"),dn(this),si(this);else if(0<$.length&&!this.W){this.W=!0;var Ve=this.j;Ve.g==this&&Ve.ba&&!Ve.M&&(Ve.j.info("Great, no buffering proxy detected. Bytes received: "+$.length),pc(Ve),Ve.M=!0,Be(11))}}else Jn(this.i,this.l,$,null),cc(this,$);Le==4&&dn(this),this.o&&!this.J&&(Le==4?Qd(this.j,this):(this.o=!1,As(this)))}else __(this.g),d==400&&0<$.indexOf("Unknown SID")?(this.s=3,Be(12)):(this.s=0,Be(13)),dn(this),si(this)}}}catch{}finally{}};function Ed(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function t_(a,l){var d=a.C,m=l.indexOf(`
`,d);return m==-1?sc:(d=Number(l.substring(d,m)),isNaN(d)?wd:(m+=1,m+d>l.length?sc:(l=l.slice(m,m+d),a.C=m+d,l)))}Vt.prototype.cancel=function(){this.J=!0,dn(this)};function As(a){a.S=Date.now()+a.I,bd(a,a.I)}function bd(a,l){if(a.B!=null)throw Error("WatchDog timer not null");a.B=ri(_(a.ba,a),l)}function ac(a){a.B&&(c.clearTimeout(a.B),a.B=null)}Vt.prototype.ba=function(){this.B=null;let a=Date.now();0<=a-this.S?(Zy(this.i,this.A),this.L!=2&&(ni(),Be(17)),dn(this),this.s=2,si(this)):bd(this,this.S-a)};function si(a){a.j.G==0||a.J||Qd(a.j,a)}function dn(a){ac(a);var l=a.M;l&&typeof l.ma=="function"&&l.ma(),a.M=null,hd(a.U),a.g&&(l=a.g,a.g=null,l.abort(),l.ma())}function cc(a,l){try{var d=a.j;if(d.G!=0&&(d.g==a||uc(d.h,a))){if(!a.K&&uc(d.h,a)&&d.G==3){try{var m=d.Da.g.parse(l)}catch{m=null}if(Array.isArray(m)&&m.length==3){var R=m;if(R[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<a.F)Ns(d),Ds(d);else break e;fc(d),Be(18)}}else d.za=R[1],0<d.za-d.T&&37500>R[2]&&d.F&&d.v==0&&!d.C&&(d.C=ri(_(d.Za,d),6e3));if(1>=Sd(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else pn(d,11)}else if((a.K||d.g==a)&&Ns(d),!V(l))for(R=d.Da.g.parse(l),l=0;l<R.length;l++){let ie=R[l];if(d.T=ie[0],ie=ie[1],d.G==2)if(ie[0]=="c"){d.K=ie[1],d.ia=ie[2];let Ve=ie[3];Ve!=null&&(d.la=Ve,d.j.info("VER="+d.la));let Le=ie[4];Le!=null&&(d.Aa=Le,d.j.info("SVER="+d.Aa));let Zn=ie[5];Zn!=null&&typeof Zn=="number"&&0<Zn&&(m=1.5*Zn,d.L=m,d.j.info("backChannelRequestTimeoutMs_="+m)),m=d;let ut=a.g;if(ut){let Vs=ut.g?ut.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Vs){var x=m.h;x.g||Vs.indexOf("spdy")==-1&&Vs.indexOf("quic")==-1&&Vs.indexOf("h2")==-1||(x.j=x.l,x.g=new Set,x.h&&(lc(x,x.h),x.h=null))}if(m.D){let mc=ut.g?ut.g.getResponseHeader("X-HTTP-Session-Id"):null;mc&&(m.ya=mc,he(m.I,m.D,mc))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-a.F,d.j.info("Handshake RTT: "+d.R+"ms")),m=d;var $=a;if(m.qa=Xd(m,m.J?m.ia:null,m.W),$.K){Rd(m.h,$);var ae=$,De=m.L;De&&(ae.I=De),ae.B&&(ac(ae),As(ae)),m.g=$}else Wd(m);0<d.i.length&&xs(d)}else ie[0]!="stop"&&ie[0]!="close"||pn(d,7);else d.G==3&&(ie[0]=="stop"||ie[0]=="close"?ie[0]=="stop"?pn(d,7):dc(d):ie[0]!="noop"&&d.l&&d.l.ta(ie),d.v=0)}}ni(4)}catch{}}var n_=class{constructor(a,l){this.g=a,this.map=l}};function Td(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Ad(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Sd(a){return a.h?1:a.g?a.g.size:0}function uc(a,l){return a.h?a.h==l:a.g?a.g.has(l):!1}function lc(a,l){a.g?a.g.add(l):a.h=l}function Rd(a,l){a.h&&a.h==l?a.h=null:a.g&&a.g.has(l)&&a.g.delete(l)}Td.prototype.cancel=function(){if(this.i=Pd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function Pd(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let l=a.i;for(let d of a.g.values())l=l.concat(d.D);return l}return S(a.i)}function r_(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map!="undefined"&&a instanceof Map||typeof Set!="undefined"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var l=[],d=a.length,m=0;m<d;m++)l.push(a[m]);return l}l=[],d=0;for(m in a)l[d++]=a[m];return l}function i_(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map!="undefined"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set!="undefined"&&a instanceof Set)){if(u(a)||typeof a=="string"){var l=[];a=a.length;for(var d=0;d<a;d++)l.push(d);return l}l=[],d=0;for(let m in a)l[d++]=m;return l}}}function Cd(a,l){if(a.forEach&&typeof a.forEach=="function")a.forEach(l,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,l,void 0);else for(var d=i_(a),m=r_(a),R=m.length,x=0;x<R;x++)l.call(void 0,m[x],d&&d[x],a)}var kd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function s_(a,l){if(a){a=a.split("&");for(var d=0;d<a.length;d++){var m=a[d].indexOf("="),R=null;if(0<=m){var x=a[d].substring(0,m);R=a[d].substring(m+1)}else x=a[d];l(x,R?decodeURIComponent(R.replace(/\+/g," ")):"")}}}function fn(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof fn){this.h=a.h,Ss(this,a.j),this.o=a.o,this.g=a.g,Rs(this,a.s),this.l=a.l;var l=a.i,d=new ci;d.i=l.i,l.g&&(d.g=new Map(l.g),d.h=l.h),Dd(this,d),this.m=a.m}else a&&(l=String(a).match(kd))?(this.h=!1,Ss(this,l[1]||"",!0),this.o=oi(l[2]||""),this.g=oi(l[3]||"",!0),Rs(this,l[4]),this.l=oi(l[5]||"",!0),Dd(this,l[6]||"",!0),this.m=oi(l[7]||"")):(this.h=!1,this.i=new ci(null,this.h))}fn.prototype.toString=function(){var a=[],l=this.j;l&&a.push(ai(l,xd,!0),":");var d=this.g;return(d||l=="file")&&(a.push("//"),(l=this.o)&&a.push(ai(l,xd,!0),"@"),a.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&a.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&a.push("/"),a.push(ai(d,d.charAt(0)=="/"?c_:a_,!0))),(d=this.i.toString())&&a.push("?",d),(d=this.m)&&a.push("#",ai(d,l_)),a.join("")};function At(a){return new fn(a)}function Ss(a,l,d){a.j=d?oi(l,!0):l,a.j&&(a.j=a.j.replace(/:$/,""))}function Rs(a,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);a.s=l}else a.s=null}function Dd(a,l,d){l instanceof ci?(a.i=l,h_(a.i,a.h)):(d||(l=ai(l,u_)),a.i=new ci(l,a.h))}function he(a,l,d){a.i.set(l,d)}function Ps(a){return he(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function oi(a,l){return a?l?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function ai(a,l,d){return typeof a=="string"?(a=encodeURI(a).replace(l,o_),d&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function o_(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var xd=/[#\/\?@]/g,a_=/[#\?:]/g,c_=/[#\?]/g,u_=/[#\?@]/g,l_=/#/g;function ci(a,l){this.h=this.g=null,this.i=a||null,this.j=!!l}function Lt(a){a.g||(a.g=new Map,a.h=0,a.i&&s_(a.i,function(l,d){a.add(decodeURIComponent(l.replace(/\+/g," ")),d)}))}n=ci.prototype,n.add=function(a,l){Lt(this),this.i=null,a=Yn(this,a);var d=this.g.get(a);return d||this.g.set(a,d=[]),d.push(l),this.h+=1,this};function Nd(a,l){Lt(a),l=Yn(a,l),a.g.has(l)&&(a.i=null,a.h-=a.g.get(l).length,a.g.delete(l))}function Od(a,l){return Lt(a),l=Yn(a,l),a.g.has(l)}n.forEach=function(a,l){Lt(this),this.g.forEach(function(d,m){d.forEach(function(R){a.call(l,R,m,this)},this)},this)},n.na=function(){Lt(this);let a=Array.from(this.g.values()),l=Array.from(this.g.keys()),d=[];for(let m=0;m<l.length;m++){let R=a[m];for(let x=0;x<R.length;x++)d.push(l[m])}return d},n.V=function(a){Lt(this);let l=[];if(typeof a=="string")Od(this,a)&&(l=l.concat(this.g.get(Yn(this,a))));else{a=Array.from(this.g.values());for(let d=0;d<a.length;d++)l=l.concat(a[d])}return l},n.set=function(a,l){return Lt(this),this.i=null,a=Yn(this,a),Od(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[l]),this.h+=1,this},n.get=function(a,l){return a?(a=this.V(a),0<a.length?String(a[0]):l):l};function Vd(a,l,d){Nd(a,l),0<d.length&&(a.i=null,a.g.set(Yn(a,l),S(d)),a.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],l=Array.from(this.g.keys());for(var d=0;d<l.length;d++){var m=l[d];let x=encodeURIComponent(String(m)),$=this.V(m);for(m=0;m<$.length;m++){var R=x;$[m]!==""&&(R+="="+encodeURIComponent(String($[m]))),a.push(R)}}return this.i=a.join("&")};function Yn(a,l){return l=String(l),a.j&&(l=l.toLowerCase()),l}function h_(a,l){l&&!a.j&&(Lt(a),a.i=null,a.g.forEach(function(d,m){var R=m.toLowerCase();m!=R&&(Nd(this,m),Vd(this,R,d))},a)),a.j=l}function d_(a,l){let d=new ii;if(c.Image){let m=new Image;m.onload=T(Mt,d,"TestLoadImage: loaded",!0,l,m),m.onerror=T(Mt,d,"TestLoadImage: error",!1,l,m),m.onabort=T(Mt,d,"TestLoadImage: abort",!1,l,m),m.ontimeout=T(Mt,d,"TestLoadImage: timeout",!1,l,m),c.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=a}else l(!1)}function f_(a,l){let d=new ii,m=new AbortController,R=setTimeout(()=>{m.abort(),Mt(d,"TestPingServer: timeout",!1,l)},1e4);fetch(a,{signal:m.signal}).then(x=>{clearTimeout(R),x.ok?Mt(d,"TestPingServer: ok",!0,l):Mt(d,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(R),Mt(d,"TestPingServer: error",!1,l)})}function Mt(a,l,d,m,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),m(d)}catch{}}function p_(){this.g=new Jy}function m_(a,l,d){let m=d||"";try{Cd(a,function(R,x){let $=R;h(R)&&($=ec(R)),l.push(m+x+"="+encodeURIComponent($))})}catch(R){throw l.push(m+"type="+encodeURIComponent("_badmap")),R}}function ui(a){this.l=a.Ub||null,this.j=a.eb||!1}C(ui,tc),ui.prototype.g=function(){return new Cs(this.l,this.j)},ui.prototype.i=function(a){return function(){return a}}({});function Cs(a,l){Oe.call(this),this.D=a,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}C(Cs,Oe),n=Cs.prototype,n.open=function(a,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=l,this.readyState=1,hi(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(l.body=a),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,li(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,hi(this)),this.g&&(this.readyState=3,hi(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream!="undefined"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Ld(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function Ld(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var l=a.value?a.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!a.done}))&&(this.response=this.responseText+=l)}a.done?li(this):hi(this),this.readyState==3&&Ld(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,li(this))},n.Qa=function(a){this.g&&(this.response=a,li(this))},n.ga=function(){this.g&&li(this)};function li(a){a.readyState=4,a.l=null,a.j=null,a.v=null,hi(a)}n.setRequestHeader=function(a,l){this.u.append(a,l)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],l=this.h.entries();for(var d=l.next();!d.done;)d=d.value,a.push(d[0]+": "+d[1]),d=l.next();return a.join(`\r
`)};function hi(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Cs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Md(a){let l="";return D(a,function(d,m){l+=m,l+=":",l+=d,l+=`\r
`}),l}function hc(a,l,d){e:{for(m in d){var m=!1;break e}m=!0}m||(d=Md(d),typeof a=="string"?d!=null&&encodeURIComponent(String(d)):he(a,l,d))}function pe(a){Oe.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}C(pe,Oe);var g_=/^https?$/i,y_=["POST","PUT"];n=pe.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,l,d,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);l=l?l.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ic.g(),this.v=this.o?dd(this.o):dd(ic),this.g.onreadystatechange=_(this.Ea,this);try{this.B=!0,this.g.open(l,String(a),!0),this.B=!1}catch(x){Fd(this,x);return}if(a=d||"",d=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var R in m)d.set(R,m[R]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(let x of m.keys())d.set(x,m.get(x));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(d.keys()).find(x=>x.toLowerCase()=="content-type"),R=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(y_,l,void 0))||m||R||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[x,$]of d)this.g.setRequestHeader(x,$);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Bd(this),this.u=!0,this.g.send(a),this.u=!1}catch(x){Fd(this,x)}};function Fd(a,l){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=l,a.m=5,Ud(a),ks(a)}function Ud(a){a.A||(a.A=!0,$e(a,"complete"),$e(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,$e(this,"complete"),$e(this,"abort"),ks(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ks(this,!0)),pe.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?$d(this):this.bb())},n.bb=function(){$d(this)};function $d(a){if(a.h&&typeof o!="undefined"&&(!a.v[1]||St(a)!=4||a.Z()!=2)){if(a.u&&St(a)==4)cd(a.Ea,0,a);else if($e(a,"readystatechange"),St(a)==4){a.h=!1;try{let $=a.Z();e:switch($){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var d;if(!(d=l)){var m;if(m=$===0){var R=String(a.D).match(kd)[1]||null;!R&&c.self&&c.self.location&&(R=c.self.location.protocol.slice(0,-1)),m=!g_.test(R?R.toLowerCase():"")}d=m}if(d)$e(a,"complete"),$e(a,"success");else{a.m=6;try{var x=2<St(a)?a.g.statusText:""}catch{x=""}a.l=x+" ["+a.Z()+"]",Ud(a)}}finally{ks(a)}}}}function ks(a,l){if(a.g){Bd(a);let d=a.g,m=a.v[0]?()=>{}:null;a.g=null,a.v=null,l||$e(a,"ready");try{d.onreadystatechange=m}catch{}}}function Bd(a){a.I&&(c.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function St(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<St(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var l=this.g.responseText;return a&&l.indexOf(a)==0&&(l=l.substring(a.length)),Qy(l)}};function qd(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function __(a){let l={};a=(a.g&&2<=St(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<a.length;m++){if(V(a[m]))continue;var d=w(a[m]);let R=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let x=l[R]||[];l[R]=x,x.push(d)}I(l,function(m){return m.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function di(a,l,d){return d&&d.internalChannelParams&&d.internalChannelParams[a]||l}function jd(a){this.Aa=0,this.i=[],this.j=new ii,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=di("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=di("baseRetryDelayMs",5e3,a),this.cb=di("retryDelaySeedMs",1e4,a),this.Wa=di("forwardChannelMaxRetries",2,a),this.wa=di("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Td(a&&a.concurrentRequestLimit),this.Da=new p_,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=jd.prototype,n.la=8,n.G=1,n.connect=function(a,l,d,m){Be(0),this.W=a,this.H=l||{},d&&m!==void 0&&(this.H.OSID=d,this.H.OAID=m),this.F=this.X,this.I=Xd(this,null,this.W),xs(this)};function dc(a){if(zd(a),a.G==3){var l=a.U++,d=At(a.I);if(he(d,"SID",a.K),he(d,"RID",l),he(d,"TYPE","terminate"),fi(a,d),l=new Vt(a,a.j,l),l.L=2,l.v=Ps(At(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=l.v,d=!0),d||(l.g=Zd(l.j,null),l.g.ea(l.v)),l.F=Date.now(),As(l)}Yd(a)}function Ds(a){a.g&&(pc(a),a.g.cancel(),a.g=null)}function zd(a){Ds(a),a.u&&(c.clearTimeout(a.u),a.u=null),Ns(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function xs(a){if(!Ad(a.h)&&!a.s){a.s=!0;var l=a.Ga;N||be(),B||(N(),B=!0),te.add(l,a),a.B=0}}function v_(a,l){return Sd(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=l.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=ri(_(a.Ga,a,l),Jd(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;let R=new Vt(this,this.j,a),x=this.o;if(this.S&&(x?(x=g(x),y(x,this.S)):x=this.S),this.m!==null||this.O||(R.H=x,x=null),this.P)e:{for(var l=0,d=0;d<this.i.length;d++){t:{var m=this.i[d];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(l+=m,4096<l){l=d;break e}if(l===4096||d===this.i.length-1){l=d+1;break e}}l=1e3}else l=1e3;l=Kd(this,R,l),d=At(this.I),he(d,"RID",a),he(d,"CVER",22),this.D&&he(d,"X-HTTP-Session-Id",this.D),fi(this,d),x&&(this.O?l="headers="+encodeURIComponent(String(Md(x)))+"&"+l:this.m&&hc(d,this.m,x)),lc(this.h,R),this.Ua&&he(d,"TYPE","init"),this.P?(he(d,"$req",l),he(d,"SID","null"),R.T=!0,oc(R,d,null)):oc(R,d,l),this.G=2}}else this.G==3&&(a?Gd(this,a):this.i.length==0||Ad(this.h)||Gd(this))};function Gd(a,l){var d;l?d=l.l:d=a.U++;let m=At(a.I);he(m,"SID",a.K),he(m,"RID",d),he(m,"AID",a.T),fi(a,m),a.m&&a.o&&hc(m,a.m,a.o),d=new Vt(a,a.j,d,a.B+1),a.m===null&&(d.H=a.o),l&&(a.i=l.D.concat(a.i)),l=Kd(a,d,1e3),d.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),lc(a.h,d),oc(d,m,l)}function fi(a,l){a.H&&D(a.H,function(d,m){he(l,m,d)}),a.l&&Cd({},function(d,m){he(l,m,d)})}function Kd(a,l,d){d=Math.min(a.i.length,d);var m=a.l?_(a.l.Na,a.l,a):null;e:{var R=a.i;let x=-1;for(;;){let $=["count="+d];x==-1?0<d?(x=R[0].g,$.push("ofs="+x)):x=0:$.push("ofs="+x);let ae=!0;for(let De=0;De<d;De++){let ie=R[De].g,Ve=R[De].map;if(ie-=x,0>ie)x=Math.max(0,R[De].g-100),ae=!1;else try{m_(Ve,$,"req"+ie+"_")}catch{m&&m(Ve)}}if(ae){m=$.join("&");break e}}}return a=a.i.splice(0,d),l.D=a,m}function Wd(a){if(!a.g&&!a.u){a.Y=1;var l=a.Fa;N||be(),B||(N(),B=!0),te.add(l,a),a.v=0}}function fc(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=ri(_(a.Fa,a),Jd(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,Hd(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=ri(_(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Be(10),Ds(this),Hd(this))};function pc(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function Hd(a){a.g=new Vt(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var l=At(a.qa);he(l,"RID","rpc"),he(l,"SID",a.K),he(l,"AID",a.T),he(l,"CI",a.F?"0":"1"),!a.F&&a.ja&&he(l,"TO",a.ja),he(l,"TYPE","xmlhttp"),fi(a,l),a.m&&a.o&&hc(l,a.m,a.o),a.L&&(a.g.I=a.L);var d=a.g;a=a.ia,d.L=1,d.v=Ps(At(l)),d.m=null,d.P=!0,Id(d,a)}n.Za=function(){this.C!=null&&(this.C=null,Ds(this),fc(this),Be(19))};function Ns(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Qd(a,l){var d=null;if(a.g==l){Ns(a),pc(a),a.g=null;var m=2}else if(uc(a.h,l))d=l.D,Rd(a.h,l),m=1;else return;if(a.G!=0){if(l.o)if(m==1){d=l.m?l.m.length:0,l=Date.now()-l.F;var R=a.B;m=Es(),$e(m,new yd(m,d)),xs(a)}else Wd(a);else if(R=l.s,R==3||R==0&&0<l.X||!(m==1&&v_(a,l)||m==2&&fc(a)))switch(d&&0<d.length&&(l=a.h,l.i=l.i.concat(d)),R){case 1:pn(a,5);break;case 4:pn(a,10);break;case 3:pn(a,6);break;default:pn(a,2)}}}function Jd(a,l){let d=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(d*=2),d*l}function pn(a,l){if(a.j.info("Error code "+l),l==2){var d=_(a.fb,a),m=a.Xa;let R=!m;m=new fn(m||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Ss(m,"https"),Ps(m),R?d_(m.toString(),d):f_(m.toString(),d)}else Be(2);a.G=0,a.l&&a.l.sa(l),Yd(a),zd(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),Be(2)):(this.j.info("Failed to ping google.com"),Be(1))};function Yd(a){if(a.G=0,a.ka=[],a.l){let l=Pd(a.h);(l.length!=0||a.i.length!=0)&&(A(a.ka,l),A(a.ka,a.i),a.h.i.length=0,S(a.i),a.i.length=0),a.l.ra()}}function Xd(a,l,d){var m=d instanceof fn?At(d):new fn(d);if(m.g!="")l&&(m.g=l+"."+m.g),Rs(m,m.s);else{var R=c.location;m=R.protocol,l=l?l+"."+R.hostname:R.hostname,R=+R.port;var x=new fn(null);m&&Ss(x,m),l&&(x.g=l),R&&Rs(x,R),d&&(x.l=d),m=x}return d=a.D,l=a.ya,d&&l&&he(m,d,l),he(m,"VER",a.la),fi(a,m),m}function Zd(a,l,d){if(l&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=a.Ca&&!a.pa?new pe(new ui({eb:d})):new pe(a.pa),l.Ha(a.J),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function ef(){}n=ef.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Os(){}Os.prototype.g=function(a,l){return new Qe(a,l)};function Qe(a,l){Oe.call(this),this.g=new jd(l),this.l=a,this.h=l&&l.messageUrlParams||null,a=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(a?a["X-WebChannel-Content-Type"]=l.messageContentType:a={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(a?a["X-WebChannel-Client-Profile"]=l.va:a={"X-WebChannel-Client-Profile":l.va}),this.g.S=a,(a=l&&l.Sb)&&!V(a)&&(this.g.m=a),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!V(l)&&(this.g.D=l,a=this.h,a!==null&&l in a&&(a=this.h,l in a&&delete a[l])),this.j=new Xn(this)}C(Qe,Oe),Qe.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Qe.prototype.close=function(){dc(this.g)},Qe.prototype.o=function(a){var l=this.g;if(typeof a=="string"){var d={};d.__data__=a,a=d}else this.u&&(d={},d.__data__=ec(a),a=d);l.i.push(new n_(l.Ya++,a)),l.G==3&&xs(l)},Qe.prototype.N=function(){this.g.l=null,delete this.j,dc(this.g),delete this.g,Qe.aa.N.call(this)};function tf(a){nc.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var l=a.__sm__;if(l){e:{for(let d in l){a=d;break e}a=void 0}(this.i=a)&&(a=this.i,l=l!==null&&a in l?l[a]:void 0),this.data=l}else this.data=a}C(tf,nc);function nf(){rc.call(this),this.status=1}C(nf,rc);function Xn(a){this.g=a}C(Xn,ef),Xn.prototype.ua=function(){$e(this.g,"a")},Xn.prototype.ta=function(a){$e(this.g,new tf(a))},Xn.prototype.sa=function(a){$e(this.g,new nf)},Xn.prototype.ra=function(){$e(this.g,"b")},Os.prototype.createWebChannel=Os.prototype.g,Qe.prototype.send=Qe.prototype.o,Qe.prototype.open=Qe.prototype.m,Qe.prototype.close=Qe.prototype.close,Jc=Ct.createWebChannelTransport=function(){return new Os},Qc=Ct.getStatEventTarget=function(){return Es()},Hc=Ct.Event=hn,Ks=Ct.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},bs.NO_ERROR=0,bs.TIMEOUT=8,bs.HTTP_ERROR=6,yi=Ct.ErrorCode=bs,_d.COMPLETE="complete",Wc=Ct.EventType=_d,fd.EventType=ti,ti.OPEN="a",ti.CLOSE="b",ti.ERROR="c",ti.MESSAGE="d",Oe.prototype.listen=Oe.prototype.K,ir=Ct.WebChannel=fd,qv=Ct.FetchXmlHttpFactory=ui,pe.prototype.listenOnce=pe.prototype.L,pe.prototype.getLastError=pe.prototype.Ka,pe.prototype.getLastErrorCode=pe.prototype.Ba,pe.prototype.getStatus=pe.prototype.Z,pe.prototype.getResponseJson=pe.prototype.Oa,pe.prototype.getResponseText=pe.prototype.oa,pe.prototype.send=pe.prototype.ea,pe.prototype.setWithCredentials=pe.prototype.Ha,Kc=Ct.XhrIo=pe}).apply(typeof Gs!="undefined"?Gs:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var Kf="@firebase/firestore";var Ie=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Ie.UNAUTHENTICATED=new Ie(null),Ie.GOOGLE_CREDENTIALS=new Ie("google-credentials-uid"),Ie.FIRST_PARTY=new Ie("first-party-uid"),Ie.MOCK_USER=new Ie("mock-user");var Fr="10.14.0";var Cn=new Ut("@firebase/firestore");function ur(){return Cn.logLevel}function L(n,...e){if(Cn.logLevel<=X.DEBUG){let t=e.map(Kl);Cn.debug(`Firestore (${Fr}): ${n}`,...t)}}function ge(n,...e){if(Cn.logLevel<=X.ERROR){let t=e.map(Kl);Cn.error(`Firestore (${Fr}): ${n}`,...t)}}function _r(n,...e){if(Cn.logLevel<=X.WARN){let t=e.map(Kl);Cn.warn(`Firestore (${Fr}): ${n}`,...t)}}function Kl(n){if(typeof n=="string")return n;try{return function(t){return JSON.stringify(t)}(n)}catch{return n}}function G(n="Unexpected state"){let e=`FIRESTORE (${Fr}) INTERNAL ASSERTION FAILED: `+n;throw ge(e),new Error(e)}function K(n,e){n||G()}function z(n,e){return n}var O={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},q=class extends Ye{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var tt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var no=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},nu=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Ie.UNAUTHENTICATED))}shutdown(){}},ru=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},iu=class{constructor(e){this.t=e,this.currentUser=Ie.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){K(this.o===void 0);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new tt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new tt,e.enqueueRetryable(()=>i(this.currentUser))};let o=()=>{let u=s;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},c=u=>{L("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(L("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new tt)}},0),o()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(L("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(K(typeof r.accessToken=="string"),new no(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return K(e===null||typeof e=="string"),new Ie(e)}},su=class{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=Ie.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);let e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}},ou=class{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new su(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable(()=>t(Ie.FIRST_PARTY))}shutdown(){}invalidateToken(){}},au=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},cu=class{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){K(this.o===void 0);let r=s=>{s.error!=null&&L("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let o=s.token!==this.R;return this.R=s.token,L("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>r(s))};let i=s=>{L("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){let s=this.A.getImmediate({optional:!0});s?i(s):L("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(K(typeof t.token=="string"),this.R=t.token,new au(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function zv(n){let e=typeof self!="undefined"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}var ro=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length,r="";for(;r.length<20;){let i=zv(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%e.length))}return r}};function J(n,e){return n<e?-1:n>e?1:0}function vr(n,e,t){return n.length===e.length&&n.every((r,i)=>t(r,e[i]))}function Wp(n){return n+"\0"}var ye=class n{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new q(O.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new q(O.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new q(O.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new q(O.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new n(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?J(this.nanoseconds,e.nanoseconds):J(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){let e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};var H=class n{constructor(e){this.timestamp=e}static fromTimestamp(e){return new n(e)}static min(){return new n(new ye(0,0))}static max(){return new n(new ye(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var io=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&G(),r===void 0?r=e.length-t:r>e.length-t&&G(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=e.get(i),o=t.get(i);if(s<o)return-1;if(s>o)return 1}return e.length<t.length?-1:e.length>t.length?1:0}},ce=class n extends io{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new q(O.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(i=>i.length>0))}return new n(t)}static emptyPath(){return new n([])}},Gv=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Ae=class n extends io{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return Gv.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new n(["__name__"])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new q(O.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},o=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new q(O.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new q(O.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(o=!o,i++):c!=="."||o?(r+=c,i++):(s(),i++)}if(s(),o)throw new q(O.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var j=class n{constructor(e){this.path=e}static fromPath(e){return new n(ce.fromString(e))}static fromName(e){return new n(ce.fromString(e).popFirst(5))}static empty(){return new n(ce.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ce.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ce.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ce(e.slice()))}};var wr=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};function uu(n){return n.fields.find(e=>e.kind===2)}function wn(n){return n.fields.filter(e=>e.kind!==2)}wr.UNKNOWN_ID=-1;var mr=class{constructor(e,t){this.fieldPath=e,this.kind=t}};var ki=class n{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new n(0,ot.min())}};function Hp(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=H.fromTimestamp(r===1e9?new ye(t+1,0):new ye(t,r));return new ot(i,j.empty(),e)}function Qp(n){return new ot(n.readTime,n.key,-1)}var ot=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(H.min(),j.empty(),-1)}static max(){return new n(H.max(),j.empty(),-1)}};function Wl(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=j.comparator(n.documentKey,e.documentKey),t!==0?t:J(n.largestBatchId,e.largestBatchId))}var Jp="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",so=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function tn(n){if(n.code!==O.FAILED_PRECONDITION||n.message!==Jp)throw n;L("LocalStore","Unexpectedly lost primary lease")}var k=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&G(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,r)=>{t(e)})}static reject(e){return new n((t,r)=>{r(e)})}static waitFor(e){return new n((t,r)=>{let i=0,s=0,o=!1;e.forEach(c=>{++i,c.next(()=>{++s,o&&s===i&&t()},u=>r(u))}),o=!0,s===i&&t()})}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next(i=>i?n.resolve(i):r());return t}static forEach(e,t){let r=[];return e.forEach((i,s)=>{r.push(t.call(this,i,s))}),this.waitFor(r)}static mapArray(e,t){return new n((r,i)=>{let s=e.length,o=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next(f=>{o[h]=f,++c,c===s&&r(o)},f=>i(f))}})}static doWhile(e,t){return new n((r,i)=>{let s=()=>{e()===!0?t().next(()=>{s()},i):r()};s()})}};var oo=class n{constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.V=new tt,this.transaction.oncomplete=()=>{this.V.resolve()},this.transaction.onabort=()=>{t.error?this.V.reject(new Rn(e,t.error)):this.V.resolve()},this.transaction.onerror=r=>{let i=Hl(r.target.error);this.V.reject(new Rn(e,i))}}static open(e,t,r,i){try{return new n(t,e.transaction(i,r))}catch(s){throw new Rn(t,s)}}get m(){return this.V.promise}abort(e){e&&this.V.reject(e),this.aborted||(L("SimpleDb","Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}g(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new hu(t)}},Ir=class n{constructor(e,t,r){this.name=e,this.version=t,this.p=r,n.S(Te())===12.2&&ge("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}static delete(e){return L("SimpleDb","Removing database:",e),In(window.indexedDB.deleteDatabase(e)).toPromise()}static D(){if(!$s())return!1;if(n.v())return!0;let e=Te(),t=n.S(e),r=0<t&&t<10,i=Yp(e),s=0<i&&i<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||s)}static v(){var e;return typeof process!="undefined"&&((e=process.__PRIVATE_env)===null||e===void 0?void 0:e.C)==="YES"}static F(e,t){return e.store(t)}static S(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(r)}async M(e){return this.db||(L("SimpleDb","Opening database:",this.name),this.db=await new Promise((t,r)=>{let i=indexedDB.open(this.name,this.version);i.onsuccess=s=>{let o=s.target.result;t(o)},i.onblocked=()=>{r(new Rn(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},i.onerror=s=>{let o=s.target.error;o.name==="VersionError"?r(new q(O.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new q(O.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new Rn(e,o))},i.onupgradeneeded=s=>{L("SimpleDb",'Database "'+this.name+'" requires upgrade from version:',s.oldVersion);let o=s.target.result;this.p.O(o,i.transaction,s.oldVersion,this.version).next(()=>{L("SimpleDb","Database upgrade to version "+this.version+" complete")})}})),this.N&&(this.db.onversionchange=t=>this.N(t)),this.db}L(e){this.N=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,r,i){let s=t==="readonly",o=0;for(;;){++o;try{this.db=await this.M(e);let c=oo.open(this.db,e,s?"readonly":"readwrite",r),u=i(c).next(h=>(c.g(),h)).catch(h=>(c.abort(h),k.reject(h))).toPromise();return u.catch(()=>{}),await c.m,u}catch(c){let u=c,h=u.name!=="FirebaseError"&&o<3;if(L("SimpleDb","Transaction failed with error:",u.message,"Retrying:",h),this.close(),!h)return Promise.reject(u)}}}close(){this.db&&this.db.close(),this.db=void 0}};function Yp(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}var lu=class{constructor(e){this.B=e,this.k=!1,this.q=null}get isDone(){return this.k}get K(){return this.q}set cursor(e){this.B=e}done(){this.k=!0}$(e){this.q=e}delete(){return In(this.B.delete())}},Rn=class extends q{constructor(e,t){super(O.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};function nn(n){return n.name==="IndexedDbTransactionError"}var hu=class{constructor(e){this.store=e}put(e,t){let r;return t!==void 0?(L("SimpleDb","PUT",this.store.name,e,t),r=this.store.put(t,e)):(L("SimpleDb","PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),In(r)}add(e){return L("SimpleDb","ADD",this.store.name,e,e),In(this.store.add(e))}get(e){return In(this.store.get(e)).next(t=>(t===void 0&&(t=null),L("SimpleDb","GET",this.store.name,e,t),t))}delete(e){return L("SimpleDb","DELETE",this.store.name,e),In(this.store.delete(e))}count(){return L("SimpleDb","COUNT",this.store.name),In(this.store.count())}U(e,t){let r=this.options(e,t),i=r.index?this.store.index(r.index):this.store;if(typeof i.getAll=="function"){let s=i.getAll(r.range);return new k((o,c)=>{s.onerror=u=>{c(u.target.error)},s.onsuccess=u=>{o(u.target.result)}})}{let s=this.cursor(r),o=[];return this.W(s,(c,u)=>{o.push(u)}).next(()=>o)}}G(e,t){let r=this.store.getAll(e,t===null?void 0:t);return new k((i,s)=>{r.onerror=o=>{s(o.target.error)},r.onsuccess=o=>{i(o.target.result)}})}j(e,t){L("SimpleDb","DELETE ALL",this.store.name);let r=this.options(e,t);r.H=!1;let i=this.cursor(r);return this.W(i,(s,o,c)=>c.delete())}J(e,t){let r;t?r=e:(r={},t=e);let i=this.cursor(r);return this.W(i,t)}Y(e){let t=this.cursor({});return new k((r,i)=>{t.onerror=s=>{let o=Hl(s.target.error);i(o)},t.onsuccess=s=>{let o=s.target.result;o?e(o.primaryKey,o.value).next(c=>{c?o.continue():r()}):r()}})}W(e,t){let r=[];return new k((i,s)=>{e.onerror=o=>{s(o.target.error)},e.onsuccess=o=>{let c=o.target.result;if(!c)return void i();let u=new lu(c),h=t(c.primaryKey,c.value,u);if(h instanceof k){let f=h.catch(p=>(u.done(),k.reject(p)));r.push(f)}u.isDone?i():u.K===null?c.continue():c.continue(u.K)}}).next(()=>k.waitFor(r))}options(e,t){let r;return e!==void 0&&(typeof e=="string"?r=e:t=e),{index:r,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let r=this.store.index(e.index);return e.H?r.openKeyCursor(e.range,t):r.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};function In(n){return new k((e,t)=>{n.onsuccess=r=>{let i=r.target.result;e(i)},n.onerror=r=>{let i=Hl(r.target.error);t(i)}})}var Wf=!1;function Hl(n){let e=Ir.S(Te());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(n.message.indexOf(t)>=0){let r=new q("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Wf||(Wf=!0,setTimeout(()=>{throw r},0)),r}}return n}var du=class{constructor(e,t){this.asyncQueue=e,this.Z=t,this.task=null}start(){this.X(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}X(e){L("IndexBackfiller",`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{L("IndexBackfiller",`Documents written: ${await this.Z.ee()}`)}catch(t){nn(t)?L("IndexBackfiller","Ignoring IndexedDB error during index backfill: ",t):await tn(t)}await this.X(6e4)})}},fu=class{constructor(e,t){this.localStore=e,this.persistence=t}async ee(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.te(t,e))}te(e,t){let r=new Set,i=t,s=!0;return k.doWhile(()=>s===!0&&i>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return L("IndexBackfiller",`Processing collection: ${o}`),this.ne(e,o,i).next(c=>{i-=c,r.add(o)});s=!1})).next(()=>t-i)}ne(e,t,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(i=>this.localStore.localDocuments.getNextDocuments(e,t,i,r).next(s=>{let o=s.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this.re(i,s)).next(c=>(L("IndexBackfiller",`Updating offset: ${c}`),this.localStore.indexManager.updateCollectionGroup(e,t,c))).next(()=>o.size)}))}re(e,t){let r=e;return t.changes.forEach((i,s)=>{let o=Qp(s);Wl(o,r)>0&&(r=o)}),new ot(r.readTime,r.documentKey,Math.max(t.batchId,e.largestBatchId))}};var Fe=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.se&&this.se(e),e}};Fe.oe=-1;function Zo(n){return n==null}function Di(n){return n===0&&1/n==-1/0}function Xp(n){return typeof n=="number"&&Number.isInteger(n)&&!Di(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}function qe(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Hf(e)),e=Kv(n.get(t),e);return Hf(e)}function Kv(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case"":t+="";break;default:t+=s}}return t}function Hf(n){return n+""}function yt(n){let e=n.length;if(K(e>=2),e===2)return K(n.charAt(0)===""&&n.charAt(1)===""),ce.emptyPath();let t=e-2,r=[],i="";for(let s=0;s<e;){let o=n.indexOf("",s);switch((o<0||o>t)&&G(),n.charAt(o+1)){case"":let c=n.substring(s,o),u;i.length===0?u=c:(i+=c,u=i,i=""),r.push(u);break;case"":i+=n.substring(s,o),i+="\0";break;case"":i+=n.substring(s,o+1);break;default:G()}s=o+2}return new ce(r)}var Qf=["userId","batchId"];function Ys(n,e){return[n,qe(e)]}function Zp(n,e,t){return[n,qe(e),t]}var Wv={},Hv=["prefixPath","collectionGroup","readTime","documentId"],Qv=["prefixPath","collectionGroup","documentId"],Jv=["collectionGroup","readTime","prefixPath","documentId"],Yv=["canonicalId","targetId"],Xv=["targetId","path"],Zv=["path","targetId"],ew=["collectionId","parent"],tw=["indexId","uid"],nw=["uid","sequenceNumber"],rw=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],iw=["indexId","uid","orderedDocumentKey"],sw=["userId","collectionPath","documentId"],ow=["userId","collectionPath","largestBatchId"],aw=["userId","collectionGroup","largestBatchId"],em=["mutationQueues","mutations","documentMutations","remoteDocuments","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries"],cw=[...em,"documentOverlays"],tm=["mutationQueues","mutations","documentMutations","remoteDocumentsV14","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries","documentOverlays"],nm=tm,Ql=[...nm,"indexConfiguration","indexState","indexEntries"],uw=Ql,lw=[...Ql,"globals"];var xi=class extends so{constructor(e,t){super(),this._e=e,this.currentSequenceNumber=t}};function Se(n,e){let t=z(n);return Ir.F(t._e,e)}function Jf(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Ur(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function rm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var de=class n{constructor(e,t){this.comparator=e,this.root=t||vt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,vt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,vt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new pr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new pr(this.root,e,this.comparator,!1)}getReverseIterator(){return new pr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new pr(this.root,e,this.comparator,!0)}},pr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},vt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r!=null?r:n.RED,this.left=i!=null?i:n.EMPTY,this.right=s!=null?s:n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e!=null?e:this.key,t!=null?t:this.value,r!=null?r:this.color,i!=null?i:this.left,s!=null?s:this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw G();let e=this.left.check();if(e!==this.right.check())throw G();return e+(this.isRed()?0:1)}};vt.EMPTY=null,vt.RED=!0,vt.BLACK=!1;vt.EMPTY=new class{constructor(){this.size=0}get key(){throw G()}get value(){throw G()}get color(){throw G()}get left(){throw G()}get right(){throw G()}copy(e,t,r,i,s){return this}insert(e,t,r){return new vt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var ue=class n{constructor(e){this.comparator=e,this.data=new de(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new ao(this.data.getIterator())}getIteratorFrom(e){return new ao(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},ao=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};function sr(n){return n.hasNext()?n.getNext():void 0}var dt=class n{constructor(e){this.fields=e,e.sort(Ae.comparator)}static empty(){return new n([])}unionWith(e){let t=new ue(Ae.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return vr(this.fields,e.fields,(t,r)=>t.isEqual(r))}};var co=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Ee=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(i){try{return atob(i)}catch(s){throw typeof DOMException!="undefined"&&s instanceof DOMException?new co("Invalid base64 string: "+s):s}}(e);return new n(t)}static fromUint8Array(e){let t=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return J(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ee.EMPTY_BYTE_STRING=new Ee("");var hw=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Dt(n){if(K(!!n),typeof n=="string"){let e=0,t=hw.exec(n);if(K(!!t),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:fe(n.seconds),nanos:fe(n.nanos)}}function fe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Ht(n){return typeof n=="string"?Ee.fromBase64String(n):Ee.fromUint8Array(n)}function Jl(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Yl(n){let e=n.mapValue.fields.__previous_value__;return Jl(e)?Yl(e):e}function Ni(n){let e=Dt(n.mapValue.fields.__local_write_time__.timestampValue);return new ye(e.seconds,e.nanos)}var pu=class{constructor(e,t,r,i,s,o,c,u,h){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h}},Er=class n{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new n("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var Kt={mapValue:{fields:{__type__:{stringValue:"__max__"}}}},Xs={nullValue:"NULL_VALUE"};function kn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Jl(n)?4:im(n)?9007199254740991:ea(n)?10:11:G()}function wt(n,e){if(n===e)return!0;let t=kn(n);if(t!==kn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Ni(n).isEqual(Ni(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let o=Dt(i.timestampValue),c=Dt(s.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(i,s){return Ht(i.bytesValue).isEqual(Ht(s.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(i,s){return fe(i.geoPointValue.latitude)===fe(s.geoPointValue.latitude)&&fe(i.geoPointValue.longitude)===fe(s.geoPointValue.longitude)}(n,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return fe(i.integerValue)===fe(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let o=fe(i.doubleValue),c=fe(s.doubleValue);return o===c?Di(o)===Di(c):isNaN(o)&&isNaN(c)}return!1}(n,e);case 9:return vr(n.arrayValue.values||[],e.arrayValue.values||[],wt);case 10:case 11:return function(i,s){let o=i.mapValue.fields||{},c=s.mapValue.fields||{};if(Jf(o)!==Jf(c))return!1;for(let u in o)if(o.hasOwnProperty(u)&&(c[u]===void 0||!wt(o[u],c[u])))return!1;return!0}(n,e);default:return G()}}function Oi(n,e){return(n.values||[]).find(t=>wt(t,e))!==void 0}function Qt(n,e){if(n===e)return 0;let t=kn(n),r=kn(e);if(t!==r)return J(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return J(n.booleanValue,e.booleanValue);case 2:return function(s,o){let c=fe(s.integerValue||s.doubleValue),u=fe(o.integerValue||o.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(n,e);case 3:return Yf(n.timestampValue,e.timestampValue);case 4:return Yf(Ni(n),Ni(e));case 5:return J(n.stringValue,e.stringValue);case 6:return function(s,o){let c=Ht(s),u=Ht(o);return c.compareTo(u)}(n.bytesValue,e.bytesValue);case 7:return function(s,o){let c=s.split("/"),u=o.split("/");for(let h=0;h<c.length&&h<u.length;h++){let f=J(c[h],u[h]);if(f!==0)return f}return J(c.length,u.length)}(n.referenceValue,e.referenceValue);case 8:return function(s,o){let c=J(fe(s.latitude),fe(o.latitude));return c!==0?c:J(fe(s.longitude),fe(o.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return Xf(n.arrayValue,e.arrayValue);case 10:return function(s,o){var c,u,h,f;let p=s.fields||{},_=o.fields||{},T=(c=p.value)===null||c===void 0?void 0:c.arrayValue,C=(u=_.value)===null||u===void 0?void 0:u.arrayValue,S=J(((h=T==null?void 0:T.values)===null||h===void 0?void 0:h.length)||0,((f=C==null?void 0:C.values)===null||f===void 0?void 0:f.length)||0);return S!==0?S:Xf(T,C)}(n.mapValue,e.mapValue);case 11:return function(s,o){if(s===Kt.mapValue&&o===Kt.mapValue)return 0;if(s===Kt.mapValue)return 1;if(o===Kt.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=o.fields||{},f=Object.keys(h);u.sort(),f.sort();for(let p=0;p<u.length&&p<f.length;++p){let _=J(u[p],f[p]);if(_!==0)return _;let T=Qt(c[u[p]],h[f[p]]);if(T!==0)return T}return J(u.length,f.length)}(n.mapValue,e.mapValue);default:throw G()}}function Yf(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return J(n,e);let t=Dt(n),r=Dt(e),i=J(t.seconds,r.seconds);return i!==0?i:J(t.nanos,r.nanos)}function Xf(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=Qt(t[i],r[i]);if(s)return s}return J(t.length,r.length)}function br(n){return mu(n)}function mu(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){let r=Dt(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return Ht(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return j.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=mu(s);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let o of r)s?s=!1:i+=",",i+=`${o}:${mu(t.fields[o])}`;return i+"}"}(n.mapValue):G()}function Xl(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function gu(n){return!!n&&"integerValue"in n}function Vi(n){return!!n&&"arrayValue"in n}function Zf(n){return!!n&&"nullValue"in n}function ep(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Zs(n){return!!n&&"mapValue"in n}function ea(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function Ti(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return Ur(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Ti(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Ti(n.arrayValue.values[t]);return e}return Object.assign({},n)}function im(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}var sm={mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{}}}}};function dw(n){return"nullValue"in n?Xs:"booleanValue"in n?{booleanValue:!1}:"integerValue"in n||"doubleValue"in n?{doubleValue:NaN}:"timestampValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in n?{stringValue:""}:"bytesValue"in n?{bytesValue:""}:"referenceValue"in n?Xl(Er.empty(),j.empty()):"geoPointValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in n?{arrayValue:{}}:"mapValue"in n?ea(n)?sm:{mapValue:{}}:G()}function fw(n){return"nullValue"in n?{booleanValue:!1}:"booleanValue"in n?{doubleValue:NaN}:"integerValue"in n||"doubleValue"in n?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in n?{stringValue:""}:"stringValue"in n?{bytesValue:""}:"bytesValue"in n?Xl(Er.empty(),j.empty()):"referenceValue"in n?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in n?{arrayValue:{}}:"arrayValue"in n?sm:"mapValue"in n?ea(n)?{mapValue:{}}:Kt:G()}function tp(n,e){let t=Qt(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?-1:!n.inclusive&&e.inclusive?1:0}function np(n,e){let t=Qt(n.value,e.value);return t!==0?t:n.inclusive&&!e.inclusive?1:!n.inclusive&&e.inclusive?-1:0}var Xe=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Zs(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Ti(t)}setAll(e){let t=Ae.emptyPath(),r={},i=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}o?r[c.lastSegment()]=Ti(o):i.push(c.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());Zs(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return wt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Zs(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Ur(t,(i,s)=>e[i]=s);for(let i of r)delete e[i]}clone(){return new n(Ti(this.value))}};function om(n){let e=[];return Ur(n.fields,(t,r)=>{let i=new Ae([t]);if(Zs(r)){let s=om(r.mapValue).fields;if(s.length===0)e.push(i);else for(let o of s)e.push(i.child(o))}else e.push(i)}),new dt(e)}var xe=class n{constructor(e,t,r,i,s,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=c}static newInvalidDocument(e){return new n(e,0,H.min(),H.min(),H.min(),Xe.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,H.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,H.min(),H.min(),Xe.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,H.min(),H.min(),Xe.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(H.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Xe.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Xe.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=H.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Jt=class{constructor(e,t){this.position=e,this.inclusive=t}};function rp(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],o=n.position[i];if(s.field.isKeyField()?r=j.comparator(j.fromName(o.referenceValue),t.key):r=Qt(o,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function ip(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!wt(n.position[t],e.position[t]))return!1;return!0}var Tr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function pw(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var uo=class{},Z=class n extends uo{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new vu(e,t,r):t==="array-contains"?new Eu(e,r):t==="in"?new lo(e,r):t==="not-in"?new bu(e,r):t==="array-contains-any"?new Tu(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new wu(e,r):new Iu(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Qt(t,this.value)):t!==null&&kn(this.value)===kn(t)&&this.matchesComparison(Qt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return G()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},oe=class n extends uo{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new n(e,t)}matches(e){return Ar(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}};function Ar(n){return n.op==="and"}function yu(n){return n.op==="or"}function Zl(n){return am(n)&&Ar(n)}function am(n){for(let e of n.filters)if(e instanceof oe)return!1;return!0}function _u(n){if(n instanceof Z)return n.field.canonicalString()+n.op.toString()+br(n.value);if(Zl(n))return n.filters.map(e=>_u(e)).join(",");{let e=n.filters.map(t=>_u(t)).join(",");return`${n.op}(${e})`}}function cm(n,e){return n instanceof Z?function(r,i){return i instanceof Z&&r.op===i.op&&r.field.isEqual(i.field)&&wt(r.value,i.value)}(n,e):n instanceof oe?function(r,i){return i instanceof oe&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((s,o,c)=>s&&cm(o,i.filters[c]),!0):!1}(n,e):void G()}function um(n,e){let t=n.filters.concat(e);return oe.create(t,n.op)}function lm(n){return n instanceof Z?function(t){return`${t.field.canonicalString()} ${t.op} ${br(t.value)}`}(n):n instanceof oe?function(t){return t.op.toString()+" {"+t.getFilters().map(lm).join(" ,")+"}"}(n):"Filter"}var vu=class extends Z{constructor(e,t,r){super(e,t,r),this.key=j.fromName(r.referenceValue)}matches(e){let t=j.comparator(e.key,this.key);return this.matchesComparison(t)}},wu=class extends Z{constructor(e,t){super(e,"in",t),this.keys=hm("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Iu=class extends Z{constructor(e,t){super(e,"not-in",t),this.keys=hm("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function hm(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(r=>j.fromName(r.referenceValue))}var Eu=class extends Z{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Vi(t)&&Oi(t.arrayValue,this.value)}},lo=class extends Z{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Oi(this.value.arrayValue,t)}},bu=class extends Z{constructor(e,t){super(e,"not-in",t)}matches(e){if(Oi(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&!Oi(this.value.arrayValue,t)}},Tu=class extends Z{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Vi(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>Oi(this.value.arrayValue,r))}};var Au=class{constructor(e,t=null,r=[],i=[],s=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=c,this.ue=null}};function Su(n,e=null,t=[],r=[],i=null,s=null,o=null){return new Au(n,e,t,r,i,s,o)}function Dn(n){let e=z(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>_u(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(s){return s.field.canonicalString()+s.dir}(r)).join(","),Zo(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>br(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>br(r)).join(",")),e.ue=t}return e.ue}function Yi(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!pw(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!cm(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!ip(n.startAt,e.startAt)&&ip(n.endAt,e.endAt)}function ho(n){return j.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function fo(n,e){return n.filters.filter(t=>t instanceof Z&&t.field.isEqual(e))}function sp(n,e,t){let r=Xs,i=!0;for(let s of fo(n,e)){let o=Xs,c=!0;switch(s.op){case"<":case"<=":o=dw(s.value);break;case"==":case"in":case">=":o=s.value;break;case">":o=s.value,c=!1;break;case"!=":case"not-in":o=Xs}tp({value:r,inclusive:i},{value:o,inclusive:c})<0&&(r=o,i=c)}if(t!==null){for(let s=0;s<n.orderBy.length;++s)if(n.orderBy[s].field.isEqual(e)){let o=t.position[s];tp({value:r,inclusive:i},{value:o,inclusive:t.inclusive})<0&&(r=o,i=t.inclusive);break}}return{value:r,inclusive:i}}function op(n,e,t){let r=Kt,i=!0;for(let s of fo(n,e)){let o=Kt,c=!0;switch(s.op){case">=":case">":o=fw(s.value),c=!1;break;case"==":case"in":case"<=":o=s.value;break;case"<":o=s.value,c=!1;break;case"!=":case"not-in":o=Kt}np({value:r,inclusive:i},{value:o,inclusive:c})>0&&(r=o,i=c)}if(t!==null){for(let s=0;s<n.orderBy.length;++s)if(n.orderBy[s].field.isEqual(e)){let o=t.position[s];np({value:r,inclusive:i},{value:o,inclusive:t.inclusive})>0&&(r=o,i=t.inclusive);break}}return{value:r,inclusive:i}}var Sr=class{constructor(e,t=null,r=[],i=[],s=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=c,this.endAt=u,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}};function dm(n,e,t,r,i,s,o,c){return new Sr(n,e,t,r,i,s,o,c)}function Xi(n){return new Sr(n)}function ap(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function mw(n){return n.collectionGroup!==null}function Ai(n){let e=z(n);if(e.ce===null){e.ce=[];let t=new Set;for(let s of e.explicitOrderBy)e.ce.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new ue(Ae.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(h=>{h.isInequality()&&(c=c.add(h.field))})}),c})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.ce.push(new Tr(s,r))}),t.has(Ae.keyField().canonicalString())||e.ce.push(new Tr(Ae.keyField(),r))}return e.ce}function nt(n){let e=z(n);return e.le||(e.le=gw(e,Ai(n))),e.le}function gw(n,e){if(n.limitType==="F")return Su(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(i=>{let s=i.dir==="desc"?"asc":"desc";return new Tr(i.field,s)});let t=n.endAt?new Jt(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Jt(n.startAt.position,n.startAt.inclusive):null;return Su(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Ru(n,e,t){return new Sr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function ta(n,e){return Yi(nt(n),nt(e))&&n.limitType===e.limitType}function fm(n){return`${Dn(nt(n))}|lt:${n.limitType}`}function lr(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(i=>lm(i)).join(", ")}]`),Zo(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(i=>br(i)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(i=>br(i)).join(",")),`Target(${r})`}(nt(n))}; limitType=${n.limitType})`}function Zi(n,e){return e.isFoundDocument()&&function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):j.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)}(n,e)&&function(r,i){for(let s of Ai(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(n,e)&&function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0}(n,e)&&function(r,i){return!(r.startAt&&!function(o,c,u){let h=rp(o,c,u);return o.inclusive?h<=0:h<0}(r.startAt,Ai(r),i)||r.endAt&&!function(o,c,u){let h=rp(o,c,u);return o.inclusive?h>=0:h>0}(r.endAt,Ai(r),i))}(n,e)}function pm(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function mm(n){return(e,t)=>{let r=!1;for(let i of Ai(n)){let s=yw(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function yw(n,e,t){let r=n.field.isKeyField()?j.comparator(e.key,t.key):function(s,o,c){let u=o.data.field(s),h=c.data.field(s);return u!==null&&h!==null?Qt(u,h):G()}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return G()}}var It=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Ur(this.inner,(t,r)=>{for(let[i,s]of r)e(i,s)})}isEmpty(){return rm(this.inner)}size(){return this.innerSize}};var _w=new de(j.comparator);function Ze(){return _w}var gm=new de(j.comparator);function Ei(...n){let e=gm;for(let t of n)e=e.insert(t.key,t);return e}function ym(n){let e=gm;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function _t(){return Si()}function _m(){return Si()}function Si(){return new It(n=>n.toString(),(n,e)=>n.isEqual(e))}var vw=new de(j.comparator),ww=new ue(j.comparator);function Y(...n){let e=ww;for(let t of n)e=e.add(t);return e}var Iw=new ue(J);function eh(){return Iw}function th(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Di(e)?"-0":e}}function vm(n){return{integerValue:""+n}}function Ew(n,e){return Xp(e)?vm(e):th(n,e)}var Rr=class{constructor(){this._=void 0}};function bw(n,e,t){return n instanceof xn?function(i,s){let o={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Jl(s)&&(s=Yl(s)),s&&(o.fields.__previous_value__=s),{mapValue:o}}(t,e):n instanceof Yt?Im(n,e):n instanceof Xt?Em(n,e):function(i,s){let o=wm(i,s),c=cp(o)+cp(i.Pe);return gu(o)&&gu(i.Pe)?vm(c):th(i.serializer,c)}(n,e)}function Tw(n,e,t){return n instanceof Yt?Im(n,e):n instanceof Xt?Em(n,e):t}function wm(n,e){return n instanceof Nn?function(r){return gu(r)||function(s){return!!s&&"doubleValue"in s}(r)}(e)?e:{integerValue:0}:null}var xn=class extends Rr{},Yt=class extends Rr{constructor(e){super(),this.elements=e}};function Im(n,e){let t=bm(e);for(let r of n.elements)t.some(i=>wt(i,r))||t.push(r);return{arrayValue:{values:t}}}var Xt=class extends Rr{constructor(e){super(),this.elements=e}};function Em(n,e){let t=bm(e);for(let r of n.elements)t=t.filter(i=>!wt(i,r));return{arrayValue:{values:t}}}var Nn=class extends Rr{constructor(e,t){super(),this.serializer=e,this.Pe=t}};function cp(n){return fe(n.integerValue||n.doubleValue)}function bm(n){return Vi(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}var Pu=class{constructor(e,t){this.field=e,this.transform=t}};function Aw(n,e){return n.field.isEqual(e.field)&&function(r,i){return r instanceof Yt&&i instanceof Yt||r instanceof Xt&&i instanceof Xt?vr(r.elements,i.elements,wt):r instanceof Nn&&i instanceof Nn?wt(r.Pe,i.Pe):r instanceof xn&&i instanceof xn}(n.transform,e.transform)}var Cu=class{constructor(e,t){this.version=e,this.transformResults=t}},et=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function eo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Pr=class{};function Tm(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Cr(n.key,et.none()):new Zt(n.key,n.data,et.none());{let t=n.data,r=Xe.empty(),i=new ue(Ae.comparator);for(let s of e.fields)if(!i.has(s)){let o=t.field(s);o===null&&s.length>1&&(s=s.popLast(),o=t.field(s)),o===null?r.delete(s):r.set(s,o),i=i.add(s)}return new Et(n.key,r,new dt(i.toArray()),et.none())}}function Sw(n,e,t){n instanceof Zt?function(i,s,o){let c=i.value.clone(),u=lp(i.fieldTransforms,s,o.transformResults);c.setAll(u),s.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(n,e,t):n instanceof Et?function(i,s,o){if(!eo(i.precondition,s))return void s.convertToUnknownDocument(o.version);let c=lp(i.fieldTransforms,s,o.transformResults),u=s.data;u.setAll(Am(i)),u.setAll(c),s.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(n,e,t):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,t)}function Ri(n,e,t,r){return n instanceof Zt?function(s,o,c,u){if(!eo(s.precondition,o))return c;let h=s.value.clone(),f=hp(s.fieldTransforms,u,o);return h.setAll(f),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),null}(n,e,t,r):n instanceof Et?function(s,o,c,u){if(!eo(s.precondition,o))return c;let h=hp(s.fieldTransforms,u,o),f=o.data;return f.setAll(Am(s)),f.setAll(h),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(p=>p.field))}(n,e,t,r):function(s,o,c){return eo(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(n,e,t)}function Rw(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=wm(r.transform,i||null);s!=null&&(t===null&&(t=Xe.empty()),t.set(r.field,s))}return t||null}function up(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&vr(r,i,(s,o)=>Aw(s,o))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var Zt=class extends Pr{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Et=class extends Pr{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function Am(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}}),e}function lp(n,e,t){let r=new Map;K(n.length===t.length);for(let i=0;i<t.length;i++){let s=n[i],o=s.transform,c=e.data.field(s.field);r.set(s.field,Tw(o,c,t[i]))}return r}function hp(n,e,t){let r=new Map;for(let i of n){let s=i.transform,o=t.data.field(i.field);r.set(i.field,bw(s,o,e))}return r}var Cr=class extends Pr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},po=class extends Pr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var Li=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&Sw(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=Ri(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=Ri(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=_m();return this.mutations.forEach(i=>{let s=e.get(i.key),o=s.overlayedDocument,c=this.applyToLocalView(o,s.mutatedFields);c=t.has(i.key)?null:c;let u=Tm(o,c);u!==null&&r.set(i.key,u),o.isValidDocument()||o.convertToNoDocument(H.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Y())}isEqual(e){return this.batchId===e.batchId&&vr(this.mutations,e.mutations,(t,r)=>up(t,r))&&vr(this.baseMutations,e.baseMutations,(t,r)=>up(t,r))}},ku=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){K(e.mutations.length===r.length);let i=function(){return vw}(),s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,r[o].version);return new n(e,t,r,i)}};var Mi=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var Du=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var ve,ee;function Pw(n){switch(n){default:return G();case O.CANCELLED:case O.UNKNOWN:case O.DEADLINE_EXCEEDED:case O.RESOURCE_EXHAUSTED:case O.INTERNAL:case O.UNAVAILABLE:case O.UNAUTHENTICATED:return!1;case O.INVALID_ARGUMENT:case O.NOT_FOUND:case O.ALREADY_EXISTS:case O.PERMISSION_DENIED:case O.FAILED_PRECONDITION:case O.ABORTED:case O.OUT_OF_RANGE:case O.UNIMPLEMENTED:case O.DATA_LOSS:return!0}}function Sm(n){if(n===void 0)return ge("GRPC error has no .code"),O.UNKNOWN;switch(n){case ve.OK:return O.OK;case ve.CANCELLED:return O.CANCELLED;case ve.UNKNOWN:return O.UNKNOWN;case ve.DEADLINE_EXCEEDED:return O.DEADLINE_EXCEEDED;case ve.RESOURCE_EXHAUSTED:return O.RESOURCE_EXHAUSTED;case ve.INTERNAL:return O.INTERNAL;case ve.UNAVAILABLE:return O.UNAVAILABLE;case ve.UNAUTHENTICATED:return O.UNAUTHENTICATED;case ve.INVALID_ARGUMENT:return O.INVALID_ARGUMENT;case ve.NOT_FOUND:return O.NOT_FOUND;case ve.ALREADY_EXISTS:return O.ALREADY_EXISTS;case ve.PERMISSION_DENIED:return O.PERMISSION_DENIED;case ve.FAILED_PRECONDITION:return O.FAILED_PRECONDITION;case ve.ABORTED:return O.ABORTED;case ve.OUT_OF_RANGE:return O.OUT_OF_RANGE;case ve.UNIMPLEMENTED:return O.UNIMPLEMENTED;case ve.DATA_LOSS:return O.DATA_LOSS;default:return G()}}(ee=ve||(ve={}))[ee.OK=0]="OK",ee[ee.CANCELLED=1]="CANCELLED",ee[ee.UNKNOWN=2]="UNKNOWN",ee[ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ee[ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ee[ee.NOT_FOUND=5]="NOT_FOUND",ee[ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",ee[ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",ee[ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",ee[ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ee[ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ee[ee.ABORTED=10]="ABORTED",ee[ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",ee[ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",ee[ee.INTERNAL=13]="INTERNAL",ee[ee.UNAVAILABLE=14]="UNAVAILABLE",ee[ee.DATA_LOSS=15]="DATA_LOSS";var dp=null;function Cw(){return new TextEncoder}var kw=new qt([4294967295,4294967295],0);function fp(n){let e=Cw().encode(n),t=new Gc;return t.update(e),new Uint8Array(t.digest())}function pp(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new qt([t,r],0),new qt([i,s],0)]}var xu=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new An(`Invalid padding: ${t}`);if(r<0)throw new An(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new An(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new An(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=qt.fromNumber(this.Ie)}Ee(e,t,r){let i=e.add(t.multiply(qt.fromNumber(r)));return i.compare(kw)===1&&(i=new qt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;let t=fp(e),[r,i]=pp(t);for(let s=0;s<this.hashCount;s++){let o=this.Ee(r,i,s);if(!this.de(o))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new n(s,i,t);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.Ie===0)return;let t=fp(e),[r,i]=pp(t);for(let s=0;s<this.hashCount;s++){let o=this.Ee(r,i,s);this.Ae(o)}}Ae(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},An=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Fi=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,Ui.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(H.min(),i,new de(J),Ze(),Y())}},Ui=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,Y(),Y(),Y())}};var gr=class{constructor(e,t,r,i){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=i}},mo=class{constructor(e,t){this.targetId=e,this.me=t}},go=class{constructor(e,t,r=Ee.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},yo=class{constructor(){this.fe=0,this.ge=gp(),this.pe=Ee.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=Y(),t=Y(),r=Y();return this.ge.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:G()}}),new Ui(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=gp()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,K(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}},Nu=class{constructor(e){this.Le=e,this.Be=new Map,this.ke=Ze(),this.qe=mp(),this.Qe=new de(J)}Ke(e){for(let t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(let t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,t=>{let r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:G()}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach((r,i)=>{this.ze(i)&&t(i)})}He(e){let t=e.targetId,r=e.me.count,i=this.Je(t);if(i){let s=i.target;if(ho(s))if(r===0){let o=new j(s.path);this.Ue(t,o,xe.newNoDocument(o,H.min()))}else K(r===1);else{let o=this.Ye(t);if(o!==r){let c=this.Ze(e),u=c?this.Xe(c,e,o):1;if(u!==0){this.je(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,h)}dp==null||dp.et(function(f,p,_,T,C){var S,A,U,V,M,F;let P={localCacheCount:f,existenceFilterCount:p.count,databaseId:_.database,projectId:_.projectId},D=p.unchangedNames;return D&&(P.bloomFilter={applied:C===0,hashCount:(S=D==null?void 0:D.hashCount)!==null&&S!==void 0?S:0,bitmapLength:(V=(U=(A=D==null?void 0:D.bits)===null||A===void 0?void 0:A.bitmap)===null||U===void 0?void 0:U.length)!==null&&V!==void 0?V:0,padding:(F=(M=D==null?void 0:D.bits)===null||M===void 0?void 0:M.padding)!==null&&F!==void 0?F:0,mightContain:I=>{var g;return(g=T==null?void 0:T.mightContain(I))!==null&&g!==void 0&&g}}),P}(o,e.me,this.Le.tt(),c,u))}}}}Ze(e){let t=e.me.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,o,c;try{o=Ht(r).toUint8Array()}catch(u){if(u instanceof co)return _r("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new xu(o,i,s)}catch(u){return _r(u instanceof An?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.Ie===0?null:c}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){let r=this.Le.getRemoteKeysForTarget(t),i=0;return r.forEach(s=>{let o=this.Le.tt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Ue(t,s,null),i++)}),i}rt(e){let t=new Map;this.Be.forEach((s,o)=>{let c=this.Je(o);if(c){if(s.current&&ho(c.target)){let u=new j(c.target.path);this.ke.get(u)!==null||this.it(o,u)||this.Ue(o,u,xe.newNoDocument(u,e))}s.be&&(t.set(o,s.ve()),s.Ce())}});let r=Y();this.qe.forEach((s,o)=>{let c=!0;o.forEachWhile(u=>{let h=this.Je(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(s))}),this.ke.forEach((s,o)=>o.setReadTime(e));let i=new Fi(e,t,this.Qe,this.ke,r);return this.ke=Ze(),this.qe=mp(),this.Qe=new de(J),i}$e(e,t){if(!this.ze(e))return;let r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;let i=this.Ge(e);this.it(e,t)?i.Fe(t,1):i.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){let t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new yo,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new ue(J),this.qe=this.qe.insert(e,t)),t}ze(e){let t=this.Je(e)!==null;return t||L("WatchChangeAggregator","Detected inactive target",e),t}Je(e){let t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new yo),this.Le.getRemoteKeysForTarget(e).forEach(t=>{this.Ue(e,t,null)})}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}};function mp(){return new de(j.comparator)}function gp(){return new de(j.comparator)}var Dw={asc:"ASCENDING",desc:"DESCENDING"},xw={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Nw={and:"AND",or:"OR"},Ou=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Vu(n,e){return n.useProto3Json||Zo(e)?e:{value:e}}function kr(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Rm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Ow(n,e){return kr(n,e.toTimestamp())}function je(n){return K(!!n),H.fromTimestamp(function(t){let r=Dt(t);return new ye(r.seconds,r.nanos)}(n))}function nh(n,e){return Lu(n,e).canonicalString()}function Lu(n,e){let t=function(i){return new ce(["projects",i.projectId,"databases",i.database])}(n).child("documents");return e===void 0?t:t.child(e)}function Pm(n){let e=ce.fromString(n);return K(Mm(e)),e}function _o(n,e){return nh(n.databaseId,e.path)}function Pn(n,e){let t=Pm(e);if(t.get(1)!==n.databaseId.projectId)throw new q(O.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new q(O.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new j(Dm(t))}function Cm(n,e){return nh(n.databaseId,e)}function km(n){let e=Pm(n);return e.length===4?ce.emptyPath():Dm(e)}function Mu(n){return new ce(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Dm(n){return K(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function yp(n,e,t){return{name:_o(n,e),fields:t.value.mapValue.fields}}function Vw(n,e,t){let r=Pn(n,e.name),i=je(e.updateTime),s=e.createTime?je(e.createTime):H.min(),o=new Xe({mapValue:{fields:e.fields}}),c=xe.newFoundDocument(r,i,s,o);return t&&c.setHasCommittedMutations(),t?c.setHasCommittedMutations():c}function Lw(n,e){let t;if("targetChange"in e){e.targetChange;let r=function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:G()}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(h,f){return h.useProto3Json?(K(f===void 0||typeof f=="string"),Ee.fromBase64String(f||"")):(K(f===void 0||f instanceof Buffer||f instanceof Uint8Array),Ee.fromUint8Array(f||new Uint8Array))}(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(h){let f=h.code===void 0?O.UNKNOWN:Sm(h.code);return new q(f,h.message||"")}(o);t=new go(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=Pn(n,r.document.name),s=je(r.document.updateTime),o=r.document.createTime?je(r.document.createTime):H.min(),c=new Xe({mapValue:{fields:r.document.fields}}),u=xe.newFoundDocument(i,s,o,c),h=r.targetIds||[],f=r.removedTargetIds||[];t=new gr(h,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=Pn(n,r.document),s=r.readTime?je(r.readTime):H.min(),o=xe.newNoDocument(i,s),c=r.removedTargetIds||[];t=new gr([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=Pn(n,r.document),s=r.removedTargetIds||[];t=new gr([],s,i,null)}else{if(!("filter"in e))return G();{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,o=new Du(i,s),c=r.targetId;t=new mo(c,o)}}return t}function vo(n,e){let t;if(e instanceof Zt)t={update:yp(n,e.key,e.value)};else if(e instanceof Cr)t={delete:_o(n,e.key)};else if(e instanceof Et)t={update:yp(n,e.key,e.data),updateMask:qw(e.fieldMask)};else{if(!(e instanceof po))return G();t={verify:_o(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(s,o){let c=o.transform;if(c instanceof xn)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Yt)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Xt)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Nn)return{fieldPath:o.field.canonicalString(),increment:c.Pe};throw G()}(0,r))),e.precondition.isNone||(t.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:Ow(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:G()}(n,e.precondition)),t}function Fu(n,e){let t=e.currentDocument?function(s){return s.updateTime!==void 0?et.updateTime(je(s.updateTime)):s.exists!==void 0?et.exists(s.exists):et.none()}(e.currentDocument):et.none(),r=e.updateTransforms?e.updateTransforms.map(i=>function(o,c){let u=null;if("setToServerValue"in c)K(c.setToServerValue==="REQUEST_TIME"),u=new xn;else if("appendMissingElements"in c){let f=c.appendMissingElements.values||[];u=new Yt(f)}else if("removeAllFromArray"in c){let f=c.removeAllFromArray.values||[];u=new Xt(f)}else"increment"in c?u=new Nn(o,c.increment):G();let h=Ae.fromServerFormat(c.fieldPath);return new Pu(h,u)}(n,i)):[];if(e.update){e.update.name;let i=Pn(n,e.update.name),s=new Xe({mapValue:{fields:e.update.fields}});if(e.updateMask){let o=function(u){let h=u.fieldPaths||[];return new dt(h.map(f=>Ae.fromServerFormat(f)))}(e.updateMask);return new Et(i,s,o,t,r)}return new Zt(i,s,t,r)}if(e.delete){let i=Pn(n,e.delete);return new Cr(i,t)}if(e.verify){let i=Pn(n,e.verify);return new po(i,t)}return G()}function Mw(n,e){return n&&n.length>0?(K(e!==void 0),n.map(t=>function(i,s){let o=i.updateTime?je(i.updateTime):je(s);return o.isEqual(H.min())&&(o=je(s)),new Cu(o,i.transformResults||[])}(t,e))):[]}function xm(n,e){return{documents:[Cm(n,e.path)]}}function Nm(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Cm(n,i);let s=function(h){if(h.length!==0)return Lm(oe.create(h,"and"))}(e.filters);s&&(t.structuredQuery.where=s);let o=function(h){if(h.length!==0)return h.map(f=>function(_){return{field:hr(_.field),direction:Uw(_.dir)}}(f))}(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=Vu(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(h){return{before:h.inclusive,values:h.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(h){return{before:!h.inclusive,values:h.position}}(e.endAt)),{_t:t,parent:i}}function Om(n){let e=km(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){K(r===1);let f=t.from[0];f.allDescendants?i=f.collectionId:e=e.child(f.collectionId)}let s=[];t.where&&(s=function(p){let _=Vm(p);return _ instanceof oe&&Zl(_)?_.getFilters():[_]}(t.where));let o=[];t.orderBy&&(o=function(p){return p.map(_=>function(C){return new Tr(dr(C.field),function(A){switch(A){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(C.direction))}(_))}(t.orderBy));let c=null;t.limit&&(c=function(p){let _;return _=typeof p=="object"?p.value:p,Zo(_)?null:_}(t.limit));let u=null;t.startAt&&(u=function(p){let _=!!p.before,T=p.values||[];return new Jt(T,_)}(t.startAt));let h=null;return t.endAt&&(h=function(p){let _=!p.before,T=p.values||[];return new Jt(T,_)}(t.endAt)),dm(e,i,o,s,c,"F",u,h)}function Fw(n,e){let t=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return G()}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Vm(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=dr(t.unaryFilter.field);return Z.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=dr(t.unaryFilter.field);return Z.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=dr(t.unaryFilter.field);return Z.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=dr(t.unaryFilter.field);return Z.create(o,"!=",{nullValue:"NULL_VALUE"});default:return G()}}(n):n.fieldFilter!==void 0?function(t){return Z.create(dr(t.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return G()}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return oe.create(t.compositeFilter.filters.map(r=>Vm(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return G()}}(t.compositeFilter.op))}(n):G()}function Uw(n){return Dw[n]}function $w(n){return xw[n]}function Bw(n){return Nw[n]}function hr(n){return{fieldPath:n.canonicalString()}}function dr(n){return Ae.fromServerFormat(n.fieldPath)}function Lm(n){return n instanceof Z?function(t){if(t.op==="=="){if(ep(t.value))return{unaryFilter:{field:hr(t.field),op:"IS_NAN"}};if(Zf(t.value))return{unaryFilter:{field:hr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(ep(t.value))return{unaryFilter:{field:hr(t.field),op:"IS_NOT_NAN"}};if(Zf(t.value))return{unaryFilter:{field:hr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:hr(t.field),op:$w(t.op),value:t.value}}}(n):n instanceof oe?function(t){let r=t.getFilters().map(i=>Lm(i));return r.length===1?r[0]:{compositeFilter:{op:Bw(t.op),filters:r}}}(n):G()}function qw(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function Mm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var Dr=class n{constructor(e,t,r,i,s=H.min(),o=H.min(),c=Ee.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var wo=class{constructor(e){this.ct=e}};function jw(n,e){let t;if(e.document)t=Vw(n.ct,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let r=j.fromSegments(e.noDocument.path),i=Vn(e.noDocument.readTime);t=xe.newNoDocument(r,i),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return G();{let r=j.fromSegments(e.unknownDocument.path),i=Vn(e.unknownDocument.version);t=xe.newUnknownDocument(r,i)}}return e.readTime&&t.setReadTime(function(i){let s=new ye(i[0],i[1]);return H.fromTimestamp(s)}(e.readTime)),t}function _p(n,e){let t=e.key,r={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:Io(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(s,o){return{name:_o(s,o.key),fields:o.data.value.mapValue.fields,updateTime:kr(s,o.version.toTimestamp()),createTime:kr(s,o.createTime.toTimestamp())}}(n.ct,e);else if(e.isNoDocument())r.noDocument={path:t.path.toArray(),readTime:On(e.version)};else{if(!e.isUnknownDocument())return G();r.unknownDocument={path:t.path.toArray(),version:On(e.version)}}return r}function Io(n){let e=n.toTimestamp();return[e.seconds,e.nanoseconds]}function On(n){let e=n.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Vn(n){let e=new ye(n.seconds,n.nanoseconds);return H.fromTimestamp(e)}function En(n,e){let t=(e.baseMutations||[]).map(s=>Fu(n.ct,s));for(let s=0;s<e.mutations.length-1;++s){let o=e.mutations[s];if(s+1<e.mutations.length&&e.mutations[s+1].transform!==void 0){let c=e.mutations[s+1];o.updateTransforms=c.transform.fieldTransforms,e.mutations.splice(s+1,1),++s}}let r=e.mutations.map(s=>Fu(n.ct,s)),i=ye.fromMillis(e.localWriteTimeMs);return new Li(e.batchId,i,t,r)}function bi(n){let e=Vn(n.readTime),t=n.lastLimboFreeSnapshotVersion!==void 0?Vn(n.lastLimboFreeSnapshotVersion):H.min(),r;return r=function(s){return s.documents!==void 0}(n.query)?function(s){return K(s.documents.length===1),nt(Xi(km(s.documents[0])))}(n.query):function(s){return nt(Om(s))}(n.query),new Dr(r,n.targetId,"TargetPurposeListen",n.lastListenSequenceNumber,e,t,Ee.fromBase64String(n.resumeToken))}function Fm(n,e){let t=On(e.snapshotVersion),r=On(e.lastLimboFreeSnapshotVersion),i;i=ho(e.target)?xm(n.ct,e.target):Nm(n.ct,e.target)._t;let s=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Dn(e.target),readTime:t,resumeToken:s,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:i}}function Um(n){let e=Om({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Ru(e,e.limit,"L"):e}function Yc(n,e){return new Mi(e.largestBatchId,Fu(n.ct,e.overlayMutation))}function vp(n,e){let t=e.path.lastSegment();return[n,qe(e.path.popLast()),t]}function wp(n,e,t,r){return{indexId:n,uid:e,sequenceNumber:t,readTime:On(r.readTime),documentKey:qe(r.documentKey.path),largestBatchId:r.largestBatchId}}var Uu=class{getBundleMetadata(e,t){return Ip(e).get(t).next(r=>{if(r)return function(s){return{id:s.bundleId,createTime:Vn(s.createTime),version:s.version}}(r)})}saveBundleMetadata(e,t){return Ip(e).put(function(i){return{bundleId:i.id,createTime:On(je(i.createTime)),version:i.version}}(t))}getNamedQuery(e,t){return Ep(e).get(t).next(r=>{if(r)return function(s){return{name:s.name,query:Um(s.bundledQuery),readTime:Vn(s.readTime)}}(r)})}saveNamedQuery(e,t){return Ep(e).put(function(i){return{name:i.name,readTime:On(je(i.readTime)),bundledQuery:i.bundledQuery}}(t))}};function Ip(n){return Se(n,"bundles")}function Ep(n){return Se(n,"namedQueries")}var Eo=class n{constructor(e,t){this.serializer=e,this.userId=t}static lt(e,t){let r=t.uid||"";return new n(e,r)}getOverlay(e,t){return _i(e).get(vp(this.userId,t)).next(r=>r?Yc(this.serializer,r):null)}getOverlays(e,t){let r=_t();return k.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,t,r){let i=[];return r.forEach((s,o)=>{let c=new Mi(t,o);i.push(this.ht(e,c))}),k.waitFor(i)}removeOverlaysForBatchId(e,t,r){let i=new Set;t.forEach(o=>i.add(qe(o.getCollectionPath())));let s=[];return i.forEach(o=>{let c=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);s.push(_i(e).j("collectionPathOverlayIndex",c))}),k.waitFor(s)}getOverlaysForCollection(e,t,r){let i=_t(),s=qe(t),o=IDBKeyRange.bound([this.userId,s,r],[this.userId,s,Number.POSITIVE_INFINITY],!0);return _i(e).U("collectionPathOverlayIndex",o).next(c=>{for(let u of c){let h=Yc(this.serializer,u);i.set(h.getKey(),h)}return i})}getOverlaysForCollectionGroup(e,t,r,i){let s=_t(),o,c=IDBKeyRange.bound([this.userId,t,r],[this.userId,t,Number.POSITIVE_INFINITY],!0);return _i(e).J({index:"collectionGroupOverlayIndex",range:c},(u,h,f)=>{let p=Yc(this.serializer,h);s.size()<i||p.largestBatchId===o?(s.set(p.getKey(),p),o=p.largestBatchId):f.done()}).next(()=>s)}ht(e,t){return _i(e).put(function(i,s,o){let[c,u,h]=vp(s,o.mutation.key);return{userId:s,collectionPath:u,documentId:h,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:vo(i.ct,o.mutation)}}(this.serializer,this.userId,t))}};function _i(n){return Se(n,"documentOverlays")}var $u=class{Pt(e){return Se(e,"globals")}getSessionToken(e){return this.Pt(e).get("sessionToken").next(t=>{let r=t==null?void 0:t.value;return r?Ee.fromUint8Array(r):Ee.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.Pt(e).put({name:"sessionToken",value:t.toUint8Array()})}};var kt=class{constructor(){}It(e,t){this.Tt(e,t),t.Et()}Tt(e,t){if("nullValue"in e)this.dt(t,5);else if("booleanValue"in e)this.dt(t,10),t.At(e.booleanValue?1:0);else if("integerValue"in e)this.dt(t,15),t.At(fe(e.integerValue));else if("doubleValue"in e){let r=fe(e.doubleValue);isNaN(r)?this.dt(t,13):(this.dt(t,15),Di(r)?t.At(0):t.At(r))}else if("timestampValue"in e){let r=e.timestampValue;this.dt(t,20),typeof r=="string"&&(r=Dt(r)),t.Rt(`${r.seconds||""}`),t.At(r.nanos||0)}else if("stringValue"in e)this.Vt(e.stringValue,t),this.ft(t);else if("bytesValue"in e)this.dt(t,30),t.gt(Ht(e.bytesValue)),this.ft(t);else if("referenceValue"in e)this.yt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.dt(t,45),t.At(r.latitude||0),t.At(r.longitude||0)}else"mapValue"in e?im(e)?this.dt(t,Number.MAX_SAFE_INTEGER):ea(e)?this.wt(e.mapValue,t):(this.St(e.mapValue,t),this.ft(t)):"arrayValue"in e?(this.bt(e.arrayValue,t),this.ft(t)):G()}Vt(e,t){this.dt(t,25),this.Dt(e,t)}Dt(e,t){t.Rt(e)}St(e,t){let r=e.fields||{};this.dt(t,55);for(let i of Object.keys(r))this.Vt(i,t),this.Tt(r[i],t)}wt(e,t){var r,i;let s=e.fields||{};this.dt(t,53);let o="value",c=((i=(r=s[o].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.dt(t,15),t.At(fe(c)),this.Vt(o,t),this.Tt(s[o],t)}bt(e,t){let r=e.values||[];this.dt(t,50);for(let i of r)this.Tt(i,t)}yt(e,t){this.dt(t,37),j.fromName(e).path.forEach(r=>{this.dt(t,60),this.Dt(r,t)})}dt(e,t){e.At(t)}ft(e){e.At(2)}};kt.vt=new kt;function zw(n){if(n===0)return 8;let e=0;return!(n>>4)&&(e+=4,n<<=4),!(n>>6)&&(e+=2,n<<=2),!(n>>7)&&(e+=1),e}function bp(n){let e=64-function(r){let i=0;for(let s=0;s<8;++s){let o=zw(255&r[s]);if(i+=o,o!==8)break}return i}(n);return Math.ceil(e/8)}var Bu=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Ct(e){let t=e[Symbol.iterator](),r=t.next();for(;!r.done;)this.Ft(r.value),r=t.next();this.Mt()}xt(e){let t=e[Symbol.iterator](),r=t.next();for(;!r.done;)this.Ot(r.value),r=t.next();this.Nt()}Lt(e){for(let t of e){let r=t.charCodeAt(0);if(r<128)this.Ft(r);else if(r<2048)this.Ft(960|r>>>6),this.Ft(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ft(480|r>>>12),this.Ft(128|63&r>>>6),this.Ft(128|63&r);else{let i=t.codePointAt(0);this.Ft(240|i>>>18),this.Ft(128|63&i>>>12),this.Ft(128|63&i>>>6),this.Ft(128|63&i)}}this.Mt()}Bt(e){for(let t of e){let r=t.charCodeAt(0);if(r<128)this.Ot(r);else if(r<2048)this.Ot(960|r>>>6),this.Ot(128|63&r);else if(t<"\uD800"||"\uDBFF"<t)this.Ot(480|r>>>12),this.Ot(128|63&r>>>6),this.Ot(128|63&r);else{let i=t.codePointAt(0);this.Ot(240|i>>>18),this.Ot(128|63&i>>>12),this.Ot(128|63&i>>>6),this.Ot(128|63&i)}}this.Nt()}kt(e){let t=this.qt(e),r=bp(t);this.Qt(1+r),this.buffer[this.position++]=255&r;for(let i=t.length-r;i<t.length;++i)this.buffer[this.position++]=255&t[i]}Kt(e){let t=this.qt(e),r=bp(t);this.Qt(1+r),this.buffer[this.position++]=~(255&r);for(let i=t.length-r;i<t.length;++i)this.buffer[this.position++]=~(255&t[i])}$t(){this.Ut(255),this.Ut(255)}Wt(){this.Gt(255),this.Gt(255)}reset(){this.position=0}seed(e){this.Qt(e.length),this.buffer.set(e,this.position),this.position+=e.length}zt(){return this.buffer.slice(0,this.position)}qt(e){let t=function(s){let o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,s,!1),new Uint8Array(o.buffer)}(e),r=(128&t[0])!=0;t[0]^=r?255:128;for(let i=1;i<t.length;++i)t[i]^=r?255:0;return t}Ft(e){let t=255&e;t===0?(this.Ut(0),this.Ut(255)):t===255?(this.Ut(255),this.Ut(0)):this.Ut(t)}Ot(e){let t=255&e;t===0?(this.Gt(0),this.Gt(255)):t===255?(this.Gt(255),this.Gt(0)):this.Gt(e)}Mt(){this.Ut(0),this.Ut(1)}Nt(){this.Gt(0),this.Gt(1)}Ut(e){this.Qt(1),this.buffer[this.position++]=e}Gt(e){this.Qt(1),this.buffer[this.position++]=~e}Qt(e){let t=e+this.position;if(t<=this.buffer.length)return;let r=2*this.buffer.length;r<t&&(r=t);let i=new Uint8Array(r);i.set(this.buffer),this.buffer=i}},qu=class{constructor(e){this.jt=e}gt(e){this.jt.Ct(e)}Rt(e){this.jt.Lt(e)}At(e){this.jt.kt(e)}Et(){this.jt.$t()}},ju=class{constructor(e){this.jt=e}gt(e){this.jt.xt(e)}Rt(e){this.jt.Bt(e)}At(e){this.jt.Kt(e)}Et(){this.jt.Wt()}},bn=class{constructor(){this.jt=new Bu,this.Ht=new qu(this.jt),this.Jt=new ju(this.jt)}seed(e){this.jt.seed(e)}Yt(e){return e===0?this.Ht:this.Jt}zt(){return this.jt.zt()}reset(){this.jt.reset()}};var Tn=class n{constructor(e,t,r,i){this.indexId=e,this.documentKey=t,this.arrayValue=r,this.directionalValue=i}Zt(){let e=this.directionalValue.length,t=e===0||this.directionalValue[e-1]===255?e+1:e,r=new Uint8Array(t);return r.set(this.directionalValue,0),t!==e?r.set([0],this.directionalValue.length):++r[r.length-1],new n(this.indexId,this.documentKey,this.arrayValue,r)}};function jt(n,e){let t=n.indexId-e.indexId;return t!==0?t:(t=Tp(n.arrayValue,e.arrayValue),t!==0?t:(t=Tp(n.directionalValue,e.directionalValue),t!==0?t:j.comparator(n.documentKey,e.documentKey)))}function Tp(n,e){for(let t=0;t<n.length&&t<e.length;++t){let r=n[t]-e[t];if(r!==0)return r}return n.length-e.length}var bo=class{constructor(e){this.Xt=new ue((t,r)=>Ae.comparator(t.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.en=e.orderBy,this.tn=[];for(let t of e.filters){let r=t;r.isInequality()?this.Xt=this.Xt.add(r):this.tn.push(r)}}get nn(){return this.Xt.size>1}rn(e){if(K(e.collectionGroup===this.collectionId),this.nn)return!1;let t=uu(e);if(t!==void 0&&!this.sn(t))return!1;let r=wn(e),i=new Set,s=0,o=0;for(;s<r.length&&this.sn(r[s]);++s)i=i.add(r[s].fieldPath.canonicalString());if(s===r.length)return!0;if(this.Xt.size>0){let c=this.Xt.getIterator().getNext();if(!i.has(c.field.canonicalString())){let u=r[s];if(!this.on(c,u)||!this._n(this.en[o++],u))return!1}++s}for(;s<r.length;++s){let c=r[s];if(o>=this.en.length||!this._n(this.en[o++],c))return!1}return!0}an(){if(this.nn)return null;let e=new ue(Ae.comparator),t=[];for(let r of this.tn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")t.push(new mr(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),t.push(new mr(r.field,0))}for(let r of this.en)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),t.push(new mr(r.field,r.dir==="asc"?0:1)));return new wr(wr.UNKNOWN_ID,this.collectionId,t,ki.empty())}sn(e){for(let t of this.tn)if(this.on(t,e))return!0;return!1}on(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let r=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===r}_n(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};function $m(n){var e,t;if(K(n instanceof Z||n instanceof oe),n instanceof Z){if(n instanceof lo){let i=((t=(e=n.value.arrayValue)===null||e===void 0?void 0:e.values)===null||t===void 0?void 0:t.map(s=>Z.create(n.field,"==",s)))||[];return oe.create(i,"or")}return n}let r=n.filters.map(i=>$m(i));return oe.create(r,n.op)}function Gw(n){if(n.getFilters().length===0)return[];let e=Ku($m(n));return K(Bm(e)),zu(e)||Gu(e)?[e]:e.getFilters()}function zu(n){return n instanceof Z}function Gu(n){return n instanceof oe&&Zl(n)}function Bm(n){return zu(n)||Gu(n)||function(t){if(t instanceof oe&&yu(t)){for(let r of t.getFilters())if(!zu(r)&&!Gu(r))return!1;return!0}return!1}(n)}function Ku(n){if(K(n instanceof Z||n instanceof oe),n instanceof Z)return n;if(n.filters.length===1)return Ku(n.filters[0]);let e=n.filters.map(r=>Ku(r)),t=oe.create(e,n.op);return t=To(t),Bm(t)?t:(K(t instanceof oe),K(Ar(t)),K(t.filters.length>1),t.filters.reduce((r,i)=>rh(r,i)))}function rh(n,e){let t;return K(n instanceof Z||n instanceof oe),K(e instanceof Z||e instanceof oe),t=n instanceof Z?e instanceof Z?function(i,s){return oe.create([i,s],"and")}(n,e):Ap(n,e):e instanceof Z?Ap(e,n):function(i,s){if(K(i.filters.length>0&&s.filters.length>0),Ar(i)&&Ar(s))return um(i,s.getFilters());let o=yu(i)?i:s,c=yu(i)?s:i,u=o.filters.map(h=>rh(h,c));return oe.create(u,"or")}(n,e),To(t)}function Ap(n,e){if(Ar(e))return um(e,n.getFilters());{let t=e.filters.map(r=>rh(n,r));return oe.create(t,"or")}}function To(n){if(K(n instanceof Z||n instanceof oe),n instanceof Z)return n;let e=n.getFilters();if(e.length===1)return To(e[0]);if(am(n))return n;let t=e.map(i=>To(i)),r=[];return t.forEach(i=>{i instanceof Z?r.push(i):i instanceof oe&&(i.op===n.op?r.push(...i.filters):r.push(i))}),r.length===1?r[0]:oe.create(r,n.op)}var Wu=class{constructor(){this.un=new $i}addToCollectionParentIndex(e,t){return this.un.add(t),k.resolve()}getCollectionParents(e,t){return k.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return k.resolve()}deleteFieldIndex(e,t){return k.resolve()}deleteAllFieldIndexes(e){return k.resolve()}createTargetIndexes(e,t){return k.resolve()}getDocumentsMatchingTarget(e,t){return k.resolve(null)}getIndexType(e,t){return k.resolve(0)}getFieldIndexes(e,t){return k.resolve([])}getNextCollectionGroupToUpdate(e){return k.resolve(null)}getMinOffset(e,t){return k.resolve(ot.min())}getMinOffsetFromCollectionGroup(e,t){return k.resolve(ot.min())}updateCollectionGroup(e,t,r){return k.resolve()}updateIndexEntries(e,t){return k.resolve()}},$i=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new ue(ce.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new ue(ce.comparator)).toArray()}};var Ws=new Uint8Array(0),Hu=class{constructor(e,t){this.databaseId=t,this.cn=new $i,this.ln=new It(r=>Dn(r),(r,i)=>Yi(r,i)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.cn.has(t)){let r=t.lastSegment(),i=t.popLast();e.addOnCommittedListener(()=>{this.cn.add(t)});let s={collectionId:r,parent:qe(i)};return Sp(e).put(s)}return k.resolve()}getCollectionParents(e,t){let r=[],i=IDBKeyRange.bound([t,""],[Wp(t),""],!1,!0);return Sp(e).U(i).next(s=>{for(let o of s){if(o.collectionId!==t)break;r.push(yt(o.parent))}return r})}addFieldIndex(e,t){let r=vi(e),i=function(c){return{indexId:c.indexId,collectionGroup:c.collectionGroup,fields:c.fields.map(u=>[u.fieldPath.canonicalString(),u.kind])}}(t);delete i.indexId;let s=r.add(i);if(t.indexState){let o=ar(e);return s.next(c=>{o.put(wp(c,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return s.next()}deleteFieldIndex(e,t){let r=vi(e),i=ar(e),s=or(e);return r.delete(t.indexId).next(()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){let t=vi(e),r=or(e),i=ar(e);return t.j().next(()=>r.j()).next(()=>i.j())}createTargetIndexes(e,t){return k.forEach(this.hn(t),r=>this.getIndexType(e,r).next(i=>{if(i===0||i===1){let s=new bo(r).an();if(s!=null)return this.addFieldIndex(e,s)}}))}getDocumentsMatchingTarget(e,t){let r=or(e),i=!0,s=new Map;return k.forEach(this.hn(t),o=>this.Pn(e,o).next(c=>{i&&(i=!!c),s.set(o,c)})).next(()=>{if(i){let o=Y(),c=[];return k.forEach(s,(u,h)=>{L("IndexedDbIndexManager",`Using index ${function(M){return`id=${M.indexId}|cg=${M.collectionGroup}|f=${M.fields.map(F=>`${F.fieldPath}:${F.kind}`).join(",")}`}(u)} to execute ${Dn(t)}`);let f=function(M,F){let P=uu(F);if(P===void 0)return null;for(let D of fo(M,P.fieldPath))switch(D.op){case"array-contains-any":return D.value.arrayValue.values||[];case"array-contains":return[D.value]}return null}(h,u),p=function(M,F){let P=new Map;for(let D of wn(F))for(let I of fo(M,D.fieldPath))switch(I.op){case"==":case"in":P.set(D.fieldPath.canonicalString(),I.value);break;case"not-in":case"!=":return P.set(D.fieldPath.canonicalString(),I.value),Array.from(P.values())}return null}(h,u),_=function(M,F){let P=[],D=!0;for(let I of wn(F)){let g=I.kind===0?sp(M,I.fieldPath,M.startAt):op(M,I.fieldPath,M.startAt);P.push(g.value),D&&(D=g.inclusive)}return new Jt(P,D)}(h,u),T=function(M,F){let P=[],D=!0;for(let I of wn(F)){let g=I.kind===0?op(M,I.fieldPath,M.endAt):sp(M,I.fieldPath,M.endAt);P.push(g.value),D&&(D=g.inclusive)}return new Jt(P,D)}(h,u),C=this.In(u,h,_),S=this.In(u,h,T),A=this.Tn(u,h,p),U=this.En(u.indexId,f,C,_.inclusive,S,T.inclusive,A);return k.forEach(U,V=>r.G(V,t.limit).next(M=>{M.forEach(F=>{let P=j.fromSegments(F.documentKey);o.has(P)||(o=o.add(P),c.push(P))})}))}).next(()=>c)}return k.resolve(null)})}hn(e){let t=this.ln.get(e);return t||(e.filters.length===0?t=[e]:t=Gw(oe.create(e.filters,"and")).map(r=>Su(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.ln.set(e,t),t)}En(e,t,r,i,s,o,c){let u=(t!=null?t.length:1)*Math.max(r.length,s.length),h=u/(t!=null?t.length:1),f=[];for(let p=0;p<u;++p){let _=t?this.dn(t[p/h]):Ws,T=this.An(e,_,r[p%h],i),C=this.Rn(e,_,s[p%h],o),S=c.map(A=>this.An(e,_,A,!0));f.push(...this.createRange(T,C,S))}return f}An(e,t,r,i){let s=new Tn(e,j.empty(),t,r);return i?s:s.Zt()}Rn(e,t,r,i){let s=new Tn(e,j.empty(),t,r);return i?s.Zt():s}Pn(e,t){let r=new bo(t),i=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,i).next(s=>{let o=null;for(let c of s)r.rn(c)&&(!o||c.fields.length>o.fields.length)&&(o=c);return o})}getIndexType(e,t){let r=2,i=this.hn(t);return k.forEach(i,s=>this.Pn(e,s).next(o=>{o?r!==0&&o.fields.length<function(u){let h=new ue(Ae.comparator),f=!1;for(let p of u.filters)for(let _ of p.getFlattenedFilters())_.field.isKeyField()||(_.op==="array-contains"||_.op==="array-contains-any"?f=!0:h=h.add(_.field));for(let p of u.orderBy)p.field.isKeyField()||(h=h.add(p.field));return h.size+(f?1:0)}(s)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(t)&&i.length>1&&r===2?1:r)}Vn(e,t){let r=new bn;for(let i of wn(e)){let s=t.data.field(i.fieldPath);if(s==null)return null;let o=r.Yt(i.kind);kt.vt.It(s,o)}return r.zt()}dn(e){let t=new bn;return kt.vt.It(e,t.Yt(0)),t.zt()}mn(e,t){let r=new bn;return kt.vt.It(Xl(this.databaseId,t),r.Yt(function(s){let o=wn(s);return o.length===0?0:o[o.length-1].kind}(e))),r.zt()}Tn(e,t,r){if(r===null)return[];let i=[];i.push(new bn);let s=0;for(let o of wn(e)){let c=r[s++];for(let u of i)if(this.fn(t,o.fieldPath)&&Vi(c))i=this.gn(i,o,c);else{let h=u.Yt(o.kind);kt.vt.It(c,h)}}return this.pn(i)}In(e,t,r){return this.Tn(e,t,r.position)}pn(e){let t=[];for(let r=0;r<e.length;++r)t[r]=e[r].zt();return t}gn(e,t,r){let i=[...e],s=[];for(let o of r.arrayValue.values||[])for(let c of i){let u=new bn;u.seed(c.zt()),kt.vt.It(o,u.Yt(t.kind)),s.push(u)}return s}fn(e,t){return!!e.filters.find(r=>r instanceof Z&&r.field.isEqual(t)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,t){let r=vi(e),i=ar(e);return(t?r.U("collectionGroupIndex",IDBKeyRange.bound(t,t)):r.U()).next(s=>{let o=[];return k.forEach(s,c=>i.get([c.indexId,this.uid]).next(u=>{o.push(function(f,p){let _=p?new ki(p.sequenceNumber,new ot(Vn(p.readTime),new j(yt(p.documentKey)),p.largestBatchId)):ki.empty(),T=f.fields.map(([C,S])=>new mr(Ae.fromServerFormat(C),S));return new wr(f.indexId,f.collectionGroup,T,_)}(c,u))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((r,i)=>{let s=r.indexState.sequenceNumber-i.indexState.sequenceNumber;return s!==0?s:J(r.collectionGroup,i.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,r){let i=vi(e),s=ar(e);return this.yn(e).next(o=>i.U("collectionGroupIndex",IDBKeyRange.bound(t,t)).next(c=>k.forEach(c,u=>s.put(wp(u.indexId,this.uid,o,r)))))}updateIndexEntries(e,t){let r=new Map;return k.forEach(t,(i,s)=>{let o=r.get(i.collectionGroup);return(o?k.resolve(o):this.getFieldIndexes(e,i.collectionGroup)).next(c=>(r.set(i.collectionGroup,c),k.forEach(c,u=>this.wn(e,i,u).next(h=>{let f=this.Sn(s,u);return h.isEqual(f)?k.resolve():this.bn(e,s,u,h,f)}))))})}Dn(e,t,r,i){return or(e).put({indexId:i.indexId,uid:this.uid,arrayValue:i.arrayValue,directionalValue:i.directionalValue,orderedDocumentKey:this.mn(r,t.key),documentKey:t.key.path.toArray()})}vn(e,t,r,i){return or(e).delete([i.indexId,this.uid,i.arrayValue,i.directionalValue,this.mn(r,t.key),t.key.path.toArray()])}wn(e,t,r){let i=or(e),s=new ue(jt);return i.J({index:"documentKeyIndex",range:IDBKeyRange.only([r.indexId,this.uid,this.mn(r,t)])},(o,c)=>{s=s.add(new Tn(r.indexId,t,c.arrayValue,c.directionalValue))}).next(()=>s)}Sn(e,t){let r=new ue(jt),i=this.Vn(t,e);if(i==null)return r;let s=uu(t);if(s!=null){let o=e.data.field(s.fieldPath);if(Vi(o))for(let c of o.arrayValue.values||[])r=r.add(new Tn(t.indexId,e.key,this.dn(c),i))}else r=r.add(new Tn(t.indexId,e.key,Ws,i));return r}bn(e,t,r,i,s){L("IndexedDbIndexManager","Updating index entries for document '%s'",t.key);let o=[];return function(u,h,f,p,_){let T=u.getIterator(),C=h.getIterator(),S=sr(T),A=sr(C);for(;S||A;){let U=!1,V=!1;if(S&&A){let M=f(S,A);M<0?V=!0:M>0&&(U=!0)}else S!=null?V=!0:U=!0;U?(p(A),A=sr(C)):V?(_(S),S=sr(T)):(S=sr(T),A=sr(C))}}(i,s,jt,c=>{o.push(this.Dn(e,t,r,c))},c=>{o.push(this.vn(e,t,r,c))}),k.waitFor(o)}yn(e){let t=1;return ar(e).J({index:"sequenceNumberIndex",reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,i,s)=>{s.done(),t=i.sequenceNumber+1}).next(()=>t)}createRange(e,t,r){r=r.sort((o,c)=>jt(o,c)).filter((o,c,u)=>!c||jt(o,u[c-1])!==0);let i=[];i.push(e);for(let o of r){let c=jt(o,e),u=jt(o,t);if(c===0)i[0]=e.Zt();else if(c>0&&u<0)i.push(o),i.push(o.Zt());else if(u>0)break}i.push(t);let s=[];for(let o=0;o<i.length;o+=2){if(this.Cn(i[o],i[o+1]))return[];let c=[i[o].indexId,this.uid,i[o].arrayValue,i[o].directionalValue,Ws,[]],u=[i[o+1].indexId,this.uid,i[o+1].arrayValue,i[o+1].directionalValue,Ws,[]];s.push(IDBKeyRange.bound(c,u))}return s}Cn(e,t){return jt(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(Rp)}getMinOffset(e,t){return k.mapArray(this.hn(t),r=>this.Pn(e,r).next(i=>i||G())).next(Rp)}};function Sp(n){return Se(n,"collectionParents")}function or(n){return Se(n,"indexEntries")}function vi(n){return Se(n,"indexConfiguration")}function ar(n){return Se(n,"indexState")}function Rp(n){K(n.length!==0);let e=n[0].indexState.offset,t=e.largestBatchId;for(let r=1;r<n.length;r++){let i=n[r].indexState.offset;Wl(i,e)<0&&(e=i),t<i.largestBatchId&&(t=i.largestBatchId)}return new ot(e.readTime,e.documentKey,t)}var Pp={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},st=class n{constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}};function qm(n,e,t){let r=n.store("mutations"),i=n.store("documentMutations"),s=[],o=IDBKeyRange.only(t.batchId),c=0,u=r.J({range:o},(f,p,_)=>(c++,_.delete()));s.push(u.next(()=>{K(c===1)}));let h=[];for(let f of t.mutations){let p=Zp(e,f.key.path,t.batchId);s.push(i.delete(p)),h.push(f.key)}return k.waitFor(s).next(()=>h)}function Ao(n){if(!n)return 0;let e;if(n.document)e=n.document;else if(n.unknownDocument)e=n.unknownDocument;else{if(!n.noDocument)throw G();e=n.noDocument}return JSON.stringify(e).length}st.DEFAULT_COLLECTION_PERCENTILE=10,st.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,st.DEFAULT=new st(41943040,st.DEFAULT_COLLECTION_PERCENTILE,st.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),st.DISABLED=new st(-1,0,0);var So=class n{constructor(e,t,r,i){this.userId=e,this.serializer=t,this.indexManager=r,this.referenceDelegate=i,this.Fn={}}static lt(e,t,r,i){K(e.uid!=="");let s=e.isAuthenticated()?e.uid:"";return new n(s,t,r,i)}checkEmpty(e){let t=!0,r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return zt(e).J({index:"userMutationsIndex",range:r},(i,s,o)=>{t=!1,o.done()}).next(()=>t)}addMutationBatch(e,t,r,i){let s=fr(e),o=zt(e);return o.add({}).next(c=>{K(typeof c=="number");let u=new Li(c,t,r,i),h=function(T,C,S){let A=S.baseMutations.map(V=>vo(T.ct,V)),U=S.mutations.map(V=>vo(T.ct,V));return{userId:C,batchId:S.batchId,localWriteTimeMs:S.localWriteTime.toMillis(),baseMutations:A,mutations:U}}(this.serializer,this.userId,u),f=[],p=new ue((_,T)=>J(_.canonicalString(),T.canonicalString()));for(let _ of i){let T=Zp(this.userId,_.key.path,c);p=p.add(_.key.path.popLast()),f.push(o.put(h)),f.push(s.put(T,Wv))}return p.forEach(_=>{f.push(this.indexManager.addToCollectionParentIndex(e,_))}),e.addOnCommittedListener(()=>{this.Fn[c]=u.keys()}),k.waitFor(f).next(()=>u)})}lookupMutationBatch(e,t){return zt(e).get(t).next(r=>r?(K(r.userId===this.userId),En(this.serializer,r)):null)}Mn(e,t){return this.Fn[t]?k.resolve(this.Fn[t]):this.lookupMutationBatch(e,t).next(r=>{if(r){let i=r.keys();return this.Fn[t]=i,i}return null})}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=IDBKeyRange.lowerBound([this.userId,r]),s=null;return zt(e).J({index:"userMutationsIndex",range:i},(o,c,u)=>{c.userId===this.userId&&(K(c.batchId>=r),s=En(this.serializer,c)),u.done()}).next(()=>s)}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]),r=-1;return zt(e).J({index:"userMutationsIndex",range:t,reverse:!0},(i,s,o)=>{r=s.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,-1],[this.userId,Number.POSITIVE_INFINITY]);return zt(e).U("userMutationsIndex",t).next(r=>r.map(i=>En(this.serializer,i)))}getAllMutationBatchesAffectingDocumentKey(e,t){let r=Ys(this.userId,t.path),i=IDBKeyRange.lowerBound(r),s=[];return fr(e).J({range:i},(o,c,u)=>{let[h,f,p]=o,_=yt(f);if(h===this.userId&&t.path.isEqual(_))return zt(e).get(p).next(T=>{if(!T)throw G();K(T.userId===this.userId),s.push(En(this.serializer,T))});u.done()}).next(()=>s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new ue(J),i=[];return t.forEach(s=>{let o=Ys(this.userId,s.path),c=IDBKeyRange.lowerBound(o),u=fr(e).J({range:c},(h,f,p)=>{let[_,T,C]=h,S=yt(T);_===this.userId&&s.path.isEqual(S)?r=r.add(C):p.done()});i.push(u)}),k.waitFor(i).next(()=>this.xn(e,r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=Ys(this.userId,r),o=IDBKeyRange.lowerBound(s),c=new ue(J);return fr(e).J({range:o},(u,h,f)=>{let[p,_,T]=u,C=yt(_);p===this.userId&&r.isPrefixOf(C)?C.length===i&&(c=c.add(T)):f.done()}).next(()=>this.xn(e,c))}xn(e,t){let r=[],i=[];return t.forEach(s=>{i.push(zt(e).get(s).next(o=>{if(o===null)throw G();K(o.userId===this.userId),r.push(En(this.serializer,o))}))}),k.waitFor(i).next(()=>r)}removeMutationBatch(e,t){return qm(e._e,this.userId,t).next(r=>(e.addOnCommittedListener(()=>{this.On(t.batchId)}),k.forEach(r,i=>this.referenceDelegate.markPotentiallyOrphaned(e,i))))}On(e){delete this.Fn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return k.resolve();let r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),i=[];return fr(e).J({range:r},(s,o,c)=>{if(s[0]===this.userId){let u=yt(s[1]);i.push(u)}else c.done()}).next(()=>{K(i.length===0)})})}containsKey(e,t){return jm(e,this.userId,t)}Nn(e){return zm(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:-1,lastStreamToken:""})}};function jm(n,e,t){let r=Ys(e,t.path),i=r[1],s=IDBKeyRange.lowerBound(r),o=!1;return fr(n).J({range:s,H:!0},(c,u,h)=>{let[f,p,_]=c;f===e&&p===i&&(o=!0),h.done()}).next(()=>o)}function zt(n){return Se(n,"mutations")}function fr(n){return Se(n,"documentMutations")}function zm(n){return Se(n,"mutationQueues")}var xr=class n{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new n(0)}static kn(){return new n(-1)}};var Qu=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.qn(e).next(t=>{let r=new xr(t.highestTargetId);return t.highestTargetId=r.next(),this.Qn(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.qn(e).next(t=>H.fromTimestamp(new ye(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.qn(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,r){return this.qn(e).next(i=>(i.highestListenSequenceNumber=t,r&&(i.lastRemoteSnapshotVersion=r.toTimestamp()),t>i.highestListenSequenceNumber&&(i.highestListenSequenceNumber=t),this.Qn(e,i)))}addTargetData(e,t){return this.Kn(e,t).next(()=>this.qn(e).next(r=>(r.targetCount+=1,this.$n(t,r),this.Qn(e,r))))}updateTargetData(e,t){return this.Kn(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>cr(e).delete(t.targetId)).next(()=>this.qn(e)).next(r=>(K(r.targetCount>0),r.targetCount-=1,this.Qn(e,r)))}removeTargets(e,t,r){let i=0,s=[];return cr(e).J((o,c)=>{let u=bi(c);u.sequenceNumber<=t&&r.get(u.targetId)===null&&(i++,s.push(this.removeTargetData(e,u)))}).next(()=>k.waitFor(s)).next(()=>i)}forEachTarget(e,t){return cr(e).J((r,i)=>{let s=bi(i);t(s)})}qn(e){return Cp(e).get("targetGlobalKey").next(t=>(K(t!==null),t))}Qn(e,t){return Cp(e).put("targetGlobalKey",t)}Kn(e,t){return cr(e).put(Fm(this.serializer,t))}$n(e,t){let r=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,r=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.qn(e).next(t=>t.targetCount)}getTargetData(e,t){let r=Dn(t),i=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]),s=null;return cr(e).J({range:i,index:"queryTargetsIndex"},(o,c,u)=>{let h=bi(c);Yi(t,h.target)&&(s=h,u.done())}).next(()=>s)}addMatchingKeys(e,t,r){let i=[],s=Gt(e);return t.forEach(o=>{let c=qe(o.path);i.push(s.put({targetId:r,path:c})),i.push(this.referenceDelegate.addReference(e,r,o))}),k.waitFor(i)}removeMatchingKeys(e,t,r){let i=Gt(e);return k.forEach(t,s=>{let o=qe(s.path);return k.waitFor([i.delete([r,o]),this.referenceDelegate.removeReference(e,r,s)])})}removeMatchingKeysForTargetId(e,t){let r=Gt(e),i=IDBKeyRange.bound([t],[t+1],!1,!0);return r.delete(i)}getMatchingKeysForTargetId(e,t){let r=IDBKeyRange.bound([t],[t+1],!1,!0),i=Gt(e),s=Y();return i.J({range:r,H:!0},(o,c,u)=>{let h=yt(o[1]),f=new j(h);s=s.add(f)}).next(()=>s)}containsKey(e,t){let r=qe(t.path),i=IDBKeyRange.bound([r],[Wp(r)],!1,!0),s=0;return Gt(e).J({index:"documentTargetsIndex",H:!0,range:i},([o,c],u,h)=>{o!==0&&(s++,h.done())}).next(()=>s>0)}ot(e,t){return cr(e).get(t).next(r=>r?bi(r):null)}};function cr(n){return Se(n,"targets")}function Cp(n){return Se(n,"targetGlobal")}function Gt(n){return Se(n,"targetDocuments")}function kp([n,e],[t,r]){let i=J(n,t);return i===0?J(e,r):i}var Ju=class{constructor(e){this.Un=e,this.buffer=new ue(kp),this.Wn=0}Gn(){return++this.Wn}zn(e){let t=[e,this.Gn()];if(this.buffer.size<this.Un)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();kp(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},Yu=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.jn=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Hn(6e4)}stop(){this.jn&&(this.jn.cancel(),this.jn=null)}get started(){return this.jn!==null}Hn(e){L("LruGarbageCollector",`Garbage collection scheduled in ${e}ms`),this.jn=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.jn=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){nn(t)?L("LruGarbageCollector","Ignoring IndexedDB error during garbage collection: ",t):await tn(t)}await this.Hn(3e5)})}},Xu=class{constructor(e,t){this.Jn=e,this.params=t}calculateTargetCount(e,t){return this.Jn.Yn(e).next(r=>Math.floor(t/100*r))}nthSequenceNumber(e,t){if(t===0)return k.resolve(Fe.oe);let r=new Ju(t);return this.Jn.forEachTarget(e,i=>r.zn(i.sequenceNumber)).next(()=>this.Jn.Zn(e,i=>r.zn(i))).next(()=>r.maxValue)}removeTargets(e,t,r){return this.Jn.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Jn.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(L("LruGarbageCollector","Garbage collection skipped; disabled"),k.resolve(Pp)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(L("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Pp):this.Xn(e,t))}getCacheSize(e){return this.Jn.getCacheSize(e)}Xn(e,t){let r,i,s,o,c,u,h,f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(p=>(p>this.params.maximumSequenceNumbersToCollect?(L("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),i=this.params.maximumSequenceNumbersToCollect):i=p,o=Date.now(),this.nthSequenceNumber(e,i))).next(p=>(r=p,c=Date.now(),this.removeTargets(e,r,t))).next(p=>(s=p,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(p=>(h=Date.now(),ur()<=X.DEBUG&&L("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${i} in `+(c-o)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${p} documents in `+(h-u)+`ms
Total Duration: ${h-f}ms`),k.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:p})))}};function Kw(n,e){return new Xu(n,e)}var Zu=class{constructor(e,t){this.db=e,this.garbageCollector=Kw(this,t)}Yn(e){let t=this.er(e);return this.db.getTargetCache().getTargetCount(e).next(r=>t.next(i=>r+i))}er(e){let t=0;return this.Zn(e,r=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}Zn(e,t){return this.tr(e,(r,i)=>t(i))}addReference(e,t,r){return Hs(e,r)}removeReference(e,t,r){return Hs(e,r)}removeTargets(e,t,r){return this.db.getTargetCache().removeTargets(e,t,r)}markPotentiallyOrphaned(e,t){return Hs(e,t)}nr(e,t){return function(i,s){let o=!1;return zm(i).Y(c=>jm(i,c,s).next(u=>(u&&(o=!0),k.resolve(!u)))).next(()=>o)}(e,t)}removeOrphanedDocuments(e,t){let r=this.db.getRemoteDocumentCache().newChangeBuffer(),i=[],s=0;return this.tr(e,(o,c)=>{if(c<=t){let u=this.nr(e,o).next(h=>{if(!h)return s++,r.getEntry(e,o).next(()=>(r.removeEntry(o,H.min()),Gt(e).delete(function(p){return[0,qe(p.path)]}(o))))});i.push(u)}}).next(()=>k.waitFor(i)).next(()=>r.apply(e)).next(()=>s)}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,t){return Hs(e,t)}tr(e,t){let r=Gt(e),i,s=Fe.oe;return r.J({index:"documentTargetsIndex"},([o,c],{path:u,sequenceNumber:h})=>{o===0?(s!==Fe.oe&&t(new j(yt(i)),s),s=h,i=u):s=Fe.oe}).next(()=>{s!==Fe.oe&&t(new j(yt(i)),s)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};function Hs(n,e){return Gt(n).put(function(r,i){return{targetId:0,path:qe(r.path),sequenceNumber:i}}(e,n.currentSequenceNumber))}var Ro=class{constructor(){this.changes=new It(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,xe.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?k.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var el=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,r){return vn(e).put(r)}removeEntry(e,t,r){return vn(e).delete(function(s,o){let c=s.path.toArray();return[c.slice(0,c.length-2),c[c.length-2],Io(o),c[c.length-1]]}(t,r))}updateMetadata(e,t){return this.getMetadata(e).next(r=>(r.byteSize+=t,this.rr(e,r)))}getEntry(e,t){let r=xe.newInvalidDocument(t);return vn(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(wi(t))},(i,s)=>{r=this.ir(t,s)}).next(()=>r)}sr(e,t){let r={size:0,document:xe.newInvalidDocument(t)};return vn(e).J({index:"documentKeyIndex",range:IDBKeyRange.only(wi(t))},(i,s)=>{r={document:this.ir(t,s),size:Ao(s)}}).next(()=>r)}getEntries(e,t){let r=Ze();return this._r(e,t,(i,s)=>{let o=this.ir(i,s);r=r.insert(i,o)}).next(()=>r)}ar(e,t){let r=Ze(),i=new de(j.comparator);return this._r(e,t,(s,o)=>{let c=this.ir(s,o);r=r.insert(s,c),i=i.insert(s,Ao(o))}).next(()=>({documents:r,ur:i}))}_r(e,t,r){if(t.isEmpty())return k.resolve();let i=new ue(Np);t.forEach(u=>i=i.add(u));let s=IDBKeyRange.bound(wi(i.first()),wi(i.last())),o=i.getIterator(),c=o.getNext();return vn(e).J({index:"documentKeyIndex",range:s},(u,h,f)=>{let p=j.fromSegments([...h.prefixPath,h.collectionGroup,h.documentId]);for(;c&&Np(c,p)<0;)r(c,null),c=o.getNext();c&&c.isEqual(p)&&(r(c,h),c=o.hasNext()?o.getNext():null),c?f.$(wi(c)):f.done()}).next(()=>{for(;c;)r(c,null),c=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,t,r,i,s){let o=t.path,c=[o.popLast().toArray(),o.lastSegment(),Io(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],u=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return vn(e).U(IDBKeyRange.bound(c,u,!0)).next(h=>{s==null||s.incrementDocumentReadCount(h.length);let f=Ze();for(let p of h){let _=this.ir(j.fromSegments(p.prefixPath.concat(p.collectionGroup,p.documentId)),p);_.isFoundDocument()&&(Zi(t,_)||i.has(_.key))&&(f=f.insert(_.key,_))}return f})}getAllFromCollectionGroup(e,t,r,i){let s=Ze(),o=xp(t,r),c=xp(t,ot.max());return vn(e).J({index:"collectionGroupIndex",range:IDBKeyRange.bound(o,c,!0)},(u,h,f)=>{let p=this.ir(j.fromSegments(h.prefixPath.concat(h.collectionGroup,h.documentId)),h);s=s.insert(p.key,p),s.size===i&&f.done()}).next(()=>s)}newChangeBuffer(e){return new tl(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return Dp(e).get("remoteDocumentGlobalKey").next(t=>(K(!!t),t))}rr(e,t){return Dp(e).put("remoteDocumentGlobalKey",t)}ir(e,t){if(t){let r=jw(this.serializer,t);if(!(r.isNoDocument()&&r.version.isEqual(H.min())))return r}return xe.newInvalidDocument(e)}};function Gm(n){return new el(n)}var tl=class extends Ro{constructor(e,t){super(),this.cr=e,this.trackRemovals=t,this.lr=new It(r=>r.toString(),(r,i)=>r.isEqual(i))}applyChanges(e){let t=[],r=0,i=new ue((s,o)=>J(s.canonicalString(),o.canonicalString()));return this.changes.forEach((s,o)=>{let c=this.lr.get(s);if(t.push(this.cr.removeEntry(e,s,c.readTime)),o.isValidDocument()){let u=_p(this.cr.serializer,o);i=i.add(s.path.popLast());let h=Ao(u);r+=h-c.size,t.push(this.cr.addEntry(e,s,u))}else if(r-=c.size,this.trackRemovals){let u=_p(this.cr.serializer,o.convertToNoDocument(H.min()));t.push(this.cr.addEntry(e,s,u))}}),i.forEach(s=>{t.push(this.cr.indexManager.addToCollectionParentIndex(e,s))}),t.push(this.cr.updateMetadata(e,r)),k.waitFor(t)}getFromCache(e,t){return this.cr.sr(e,t).next(r=>(this.lr.set(t,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,t){return this.cr.ar(e,t).next(({documents:r,ur:i})=>(i.forEach((s,o)=>{this.lr.set(s,{size:o,readTime:r.get(s).readTime})}),r))}};function Dp(n){return Se(n,"remoteDocumentGlobal")}function vn(n){return Se(n,"remoteDocumentsV14")}function wi(n){let e=n.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function xp(n,e){let t=e.documentKey.path.toArray();return[n,Io(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function Np(n,e){let t=n.path.toArray(),r=e.path.toArray(),i=0;for(let s=0;s<t.length-2&&s<r.length-2;++s)if(i=J(t[s],r[s]),i)return i;return i=J(t.length,r.length),i||(i=J(t[t.length-2],r[r.length-2]),i||J(t[t.length-1],r[r.length-1]))}var nl=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Po=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(r!==null&&Ri(r.mutation,i,dt.empty(),ye.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,Y()).next(()=>r))}getLocalViewOfDocuments(e,t,r=Y()){let i=_t();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,r).next(s=>{let o=Ei();return s.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let r=_t();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,Y()))}populateOverlays(e,t,r){let i=[];return r.forEach(s=>{t.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,r,i){let s=Ze(),o=Si(),c=function(){return Si()}();return t.forEach((u,h)=>{let f=r.get(h.key);i.has(h.key)&&(f===void 0||f.mutation instanceof Et)?s=s.insert(h.key,h):f!==void 0?(o.set(h.key,f.mutation.getFieldMask()),Ri(f.mutation,h,f.mutation.getFieldMask(),ye.now())):o.set(h.key,dt.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((h,f)=>o.set(h,f)),t.forEach((h,f)=>{var p;return c.set(h,new nl(f,(p=o.get(h))!==null&&p!==void 0?p:null))}),c))}recalculateAndSaveOverlays(e,t){let r=Si(),i=new de((o,c)=>o-c),s=Y();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let h=t.get(u);if(h===null)return;let f=r.get(u)||dt.empty();f=c.applyToLocalView(h,f),r.set(u,f);let p=(i.get(c.batchId)||Y()).add(u);i=i.insert(c.batchId,p)})}).next(()=>{let o=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,f=u.value,p=_m();f.forEach(_=>{if(!s.has(_)){let T=Tm(t.get(_),r.get(_));T!==null&&p.set(_,T),s=s.add(_)}}),o.push(this.documentOverlayCache.saveOverlays(e,h,p))}return k.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,i){return function(o){return j.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):mw(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next(s=>{let o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):k.resolve(_t()),c=-1,u=s;return o.next(h=>k.forEach(h,(f,p)=>(c<p.largestBatchId&&(c=p.largestBatchId),s.get(f)?k.resolve():this.remoteDocumentCache.getEntry(e,f).next(_=>{u=u.insert(f,_)}))).next(()=>this.populateOverlays(e,h,s)).next(()=>this.computeViews(e,u,h,Y())).next(f=>({batchId:c,changes:ym(f)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new j(t)).next(r=>{let i=Ei();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,o=Ei();return this.indexManager.getCollectionParents(e,s).next(c=>k.forEach(c,u=>{let h=function(p,_){return new Sr(_,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)}(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next(f=>{f.forEach((p,_)=>{o=o.insert(p,_)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i))).next(o=>{s.forEach((u,h)=>{let f=h.getKey();o.get(f)===null&&(o=o.insert(f,xe.newInvalidDocument(f)))});let c=Ei();return o.forEach((u,h)=>{let f=s.get(u);f!==void 0&&Ri(f.mutation,h,dt.empty(),ye.now()),Zi(t,h)&&(c=c.insert(u,h))}),c})}};var rl=class{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return k.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,function(i){return{id:i.id,version:i.version,createTime:je(i.createTime)}}(t)),k.resolve()}getNamedQuery(e,t){return k.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,function(i){return{name:i.name,query:Um(i.bundledQuery),readTime:je(i.readTime)}}(t)),k.resolve()}};var il=class{constructor(){this.overlays=new de(j.comparator),this.Ir=new Map}getOverlay(e,t){return k.resolve(this.overlays.get(t))}getOverlays(e,t){let r=_t();return k.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((i,s)=>{this.ht(e,t,s)}),k.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.Ir.get(r);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.Ir.delete(r)),k.resolve()}getOverlaysForCollection(e,t,r){let i=_t(),s=t.length+1,o=new j(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return k.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new de((h,f)=>h-f),o=this.overlays.getIterator();for(;o.hasNext();){let h=o.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let f=s.get(h.largestBatchId);f===null&&(f=_t(),s=s.insert(h.largestBatchId,f)),f.set(h.getKey(),h)}}let c=_t(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((h,f)=>c.set(h,f)),!(c.size()>=i)););return k.resolve(c)}ht(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let o=this.Ir.get(i.largestBatchId).delete(r.key);this.Ir.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Mi(t,r));let s=this.Ir.get(t);s===void 0&&(s=Y(),this.Ir.set(t,s)),this.Ir.set(t,s.add(r.key))}};var sl=class{constructor(){this.sessionToken=Ee.EMPTY_BYTE_STRING}getSessionToken(e){return k.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,k.resolve()}};var Bi=class{constructor(){this.Tr=new ue(we.Er),this.dr=new ue(we.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){let r=new we(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vr(new we(e,t))}mr(e,t){e.forEach(r=>this.removeReference(r,t))}gr(e){let t=new j(new ce([])),r=new we(t,e),i=new we(t,e+1),s=[];return this.dr.forEachInRange([r,i],o=>{this.Vr(o),s.push(o.key)}),s}pr(){this.Tr.forEach(e=>this.Vr(e))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){let t=new j(new ce([])),r=new we(t,e),i=new we(t,e+1),s=Y();return this.dr.forEachInRange([r,i],o=>{s=s.add(o.key)}),s}containsKey(e){let t=new we(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},we=class{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return j.comparator(e.key,t.key)||J(e.wr,t.wr)}static Ar(e,t){return J(e.wr,t.wr)||j.comparator(e.key,t.key)}};var ol=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new ue(we.Er)}checkEmpty(e){return k.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new Li(s,t,r,i);this.mutationQueue.push(o);for(let c of i)this.br=this.br.add(new we(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return k.resolve(o)}lookupMutationBatch(e,t){return k.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.vr(r),s=i<0?0:i;return k.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return k.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return k.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new we(t,0),i=new we(t,Number.POSITIVE_INFINITY),s=[];return this.br.forEachInRange([r,i],o=>{let c=this.Dr(o.wr);s.push(c)}),k.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new ue(J);return t.forEach(i=>{let s=new we(i,0),o=new we(i,Number.POSITIVE_INFINITY);this.br.forEachInRange([s,o],c=>{r=r.add(c.wr)})}),k.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;j.isDocumentKey(s)||(s=s.child(""));let o=new we(new j(s),0),c=new ue(J);return this.br.forEachWhile(u=>{let h=u.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.wr)),!0)},o),k.resolve(this.Cr(c))}Cr(e){let t=[];return e.forEach(r=>{let i=this.Dr(r);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){K(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return k.forEach(t.mutations,i=>{let s=new we(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.br=r})}On(e){}containsKey(e,t){let r=new we(t,0),i=this.br.firstAfterOrEqual(r);return k.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,k.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){let t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var al=class{constructor(e){this.Mr=e,this.docs=function(){return new de(j.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,o=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return k.resolve(r?r.document.mutableCopy():xe.newInvalidDocument(t))}getEntries(e,t){let r=Ze();return t.forEach(i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():xe.newInvalidDocument(i))}),k.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=Ze(),o=t.path,c=new j(o.child("")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:f}}=u.getNext();if(!o.isPrefixOf(h.path))break;h.path.length>o.length+1||Wl(Qp(f),r)<=0||(i.has(f.key)||Zi(t,f))&&(s=s.insert(f.key,f.mutableCopy()))}return k.resolve(s)}getAllFromCollectionGroup(e,t,r,i){G()}Or(e,t){return k.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new cl(this)}getSize(e){return k.resolve(this.size)}},cl=class extends Ro{constructor(e){super(),this.cr=e}applyChanges(e){let t=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?t.push(this.cr.addEntry(e,i)):this.cr.removeEntry(r)}),k.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}};var ul=class{constructor(e){this.persistence=e,this.Nr=new It(t=>Dn(t),Yi),this.lastRemoteSnapshotVersion=H.min(),this.highestTargetId=0,this.Lr=0,this.Br=new Bi,this.targetCount=0,this.kr=xr.Bn()}forEachTarget(e,t){return this.Nr.forEach((r,i)=>t(i)),k.resolve()}getLastRemoteSnapshotVersion(e){return k.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return k.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),k.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),k.resolve()}Kn(e){this.Nr.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.kr=new xr(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,k.resolve()}updateTargetData(e,t){return this.Kn(t),k.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,k.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.Nr.forEach((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Nr.delete(o),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)}),k.waitFor(s).next(()=>i)}getTargetCount(e){return k.resolve(this.targetCount)}getTargetData(e,t){let r=this.Nr.get(t)||null;return k.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),k.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),k.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),k.resolve()}getMatchingKeysForTargetId(e,t){let r=this.Br.yr(t);return k.resolve(r)}containsKey(e,t){return k.resolve(this.Br.containsKey(t))}};var Co=class{constructor(e,t){this.qr={},this.overlays={},this.Qr=new Fe(0),this.Kr=!1,this.Kr=!0,this.$r=new sl,this.referenceDelegate=e(this),this.Ur=new ul(this),this.indexManager=new Wu,this.remoteDocumentCache=function(i){return new al(i)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new wo(t),this.Gr=new rl(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new il,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new ol(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){L("MemoryPersistence","Starting transaction:",e);let i=new ll(this.Qr.next());return this.referenceDelegate.zr(),r(i).next(s=>this.referenceDelegate.jr(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Hr(e,t){return k.or(Object.values(this.qr).map(r=>()=>r.containsKey(e,t)))}},ll=class extends so{constructor(e){super(),this.currentSequenceNumber=e}},ko=class n{constructor(e){this.persistence=e,this.Jr=new Bi,this.Yr=null}static Zr(e){return new n(e)}get Xr(){if(this.Yr)return this.Yr;throw G()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),k.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),k.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),k.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach(i=>this.Xr.add(i.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(i=>{i.forEach(s=>this.Xr.add(s.toString()))}).next(()=>r.removeTargetData(e,t))}zr(){this.Yr=new Set}jr(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return k.forEach(this.Xr,r=>{let i=j.fromPath(r);return this.ei(e,i).next(s=>{s||t.removeEntry(i,H.min())})}).next(()=>(this.Yr=null,t.apply(e)))}updateLimboDocument(e,t){return this.ei(e,t).next(r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())})}Wr(e){return 0}ei(e,t){return k.or([()=>k.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}};var hl=class{constructor(e){this.serializer=e}O(e,t,r,i){let s=new oo("createOrUpgrade",t);r<1&&i>=1&&(function(u){u.createObjectStore("owner")}(e),function(u){u.createObjectStore("mutationQueues",{keyPath:"userId"}),u.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",Qf,{unique:!0}),u.createObjectStore("documentMutations")}(e),Op(e),function(u){u.createObjectStore("remoteDocuments")}(e));let o=k.resolve();return r<3&&i>=3&&(r!==0&&(function(u){u.deleteObjectStore("targetDocuments"),u.deleteObjectStore("targets"),u.deleteObjectStore("targetGlobal")}(e),Op(e)),o=o.next(()=>function(u){let h=u.store("targetGlobal"),f={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:H.min().toTimestamp(),targetCount:0};return h.put("targetGlobalKey",f)}(s))),r<4&&i>=4&&(r!==0&&(o=o.next(()=>function(u,h){return h.store("mutations").U().next(f=>{u.deleteObjectStore("mutations"),u.createObjectStore("mutations",{keyPath:"batchId",autoIncrement:!0}).createIndex("userMutationsIndex",Qf,{unique:!0});let p=h.store("mutations"),_=f.map(T=>p.put(T));return k.waitFor(_)})}(e,s))),o=o.next(()=>{(function(u){u.createObjectStore("clientMetadata",{keyPath:"clientId"})})(e)})),r<5&&i>=5&&(o=o.next(()=>this.ni(s))),r<6&&i>=6&&(o=o.next(()=>(function(u){u.createObjectStore("remoteDocumentGlobal")}(e),this.ri(s)))),r<7&&i>=7&&(o=o.next(()=>this.ii(s))),r<8&&i>=8&&(o=o.next(()=>this.si(e,s))),r<9&&i>=9&&(o=o.next(()=>{(function(u){u.objectStoreNames.contains("remoteDocumentChanges")&&u.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&i>=10&&(o=o.next(()=>this.oi(s))),r<11&&i>=11&&(o=o.next(()=>{(function(u){u.createObjectStore("bundles",{keyPath:"bundleId"})})(e),function(u){u.createObjectStore("namedQueries",{keyPath:"name"})}(e)})),r<12&&i>=12&&(o=o.next(()=>{(function(u){let h=u.createObjectStore("documentOverlays",{keyPath:sw});h.createIndex("collectionPathOverlayIndex",ow,{unique:!1}),h.createIndex("collectionGroupOverlayIndex",aw,{unique:!1})})(e)})),r<13&&i>=13&&(o=o.next(()=>function(u){let h=u.createObjectStore("remoteDocumentsV14",{keyPath:Hv});h.createIndex("documentKeyIndex",Qv),h.createIndex("collectionGroupIndex",Jv)}(e)).next(()=>this._i(e,s)).next(()=>e.deleteObjectStore("remoteDocuments"))),r<14&&i>=14&&(o=o.next(()=>this.ai(e,s))),r<15&&i>=15&&(o=o.next(()=>function(u){u.createObjectStore("indexConfiguration",{keyPath:"indexId",autoIncrement:!0}).createIndex("collectionGroupIndex","collectionGroup",{unique:!1}),u.createObjectStore("indexState",{keyPath:tw}).createIndex("sequenceNumberIndex",nw,{unique:!1}),u.createObjectStore("indexEntries",{keyPath:rw}).createIndex("documentKeyIndex",iw,{unique:!1})}(e))),r<16&&i>=16&&(o=o.next(()=>{t.objectStore("indexState").clear()}).next(()=>{t.objectStore("indexEntries").clear()})),r<17&&i>=17&&(o=o.next(()=>{(function(u){u.createObjectStore("globals",{keyPath:"name"})})(e)})),o}ri(e){let t=0;return e.store("remoteDocuments").J((r,i)=>{t+=Ao(i)}).next(()=>{let r={byteSize:t};return e.store("remoteDocumentGlobal").put("remoteDocumentGlobalKey",r)})}ni(e){let t=e.store("mutationQueues"),r=e.store("mutations");return t.U().next(i=>k.forEach(i,s=>{let o=IDBKeyRange.bound([s.userId,-1],[s.userId,s.lastAcknowledgedBatchId]);return r.U("userMutationsIndex",o).next(c=>k.forEach(c,u=>{K(u.userId===s.userId);let h=En(this.serializer,u);return qm(e,s.userId,h).next(()=>{})}))}))}ii(e){let t=e.store("targetDocuments"),r=e.store("remoteDocuments");return e.store("targetGlobal").get("targetGlobalKey").next(i=>{let s=[];return r.J((o,c)=>{let u=new ce(o),h=function(p){return[0,qe(p)]}(u);s.push(t.get(h).next(f=>f?k.resolve():(p=>t.put({targetId:0,path:qe(p),sequenceNumber:i.highestListenSequenceNumber}))(u)))}).next(()=>k.waitFor(s))})}si(e,t){e.createObjectStore("collectionParents",{keyPath:ew});let r=t.store("collectionParents"),i=new $i,s=o=>{if(i.add(o)){let c=o.lastSegment(),u=o.popLast();return r.put({collectionId:c,parent:qe(u)})}};return t.store("remoteDocuments").J({H:!0},(o,c)=>{let u=new ce(o);return s(u.popLast())}).next(()=>t.store("documentMutations").J({H:!0},([o,c,u],h)=>{let f=yt(c);return s(f.popLast())}))}oi(e){let t=e.store("targets");return t.J((r,i)=>{let s=bi(i),o=Fm(this.serializer,s);return t.put(o)})}_i(e,t){let r=t.store("remoteDocuments"),i=[];return r.J((s,o)=>{let c=t.store("remoteDocumentsV14"),u=function(p){return p.document?new j(ce.fromString(p.document.name).popFirst(5)):p.noDocument?j.fromSegments(p.noDocument.path):p.unknownDocument?j.fromSegments(p.unknownDocument.path):G()}(o).path.toArray(),h={prefixPath:u.slice(0,u.length-2),collectionGroup:u[u.length-2],documentId:u[u.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};i.push(c.put(h))}).next(()=>k.waitFor(i))}ai(e,t){let r=t.store("mutations"),i=Gm(this.serializer),s=new Co(ko.Zr,this.serializer.ct);return r.U().next(o=>{let c=new Map;return o.forEach(u=>{var h;let f=(h=c.get(u.userId))!==null&&h!==void 0?h:Y();En(this.serializer,u).keys().forEach(p=>f=f.add(p)),c.set(u.userId,f)}),k.forEach(c,(u,h)=>{let f=new Ie(h),p=Eo.lt(this.serializer,f),_=s.getIndexManager(f),T=So.lt(f,this.serializer,_,s.referenceDelegate);return new Po(i,T,p,_).recalculateAndSaveOverlaysForDocumentKeys(new xi(t,Fe.oe),u).next()})})}};function Op(n){n.createObjectStore("targetDocuments",{keyPath:Xv}).createIndex("documentTargetsIndex",Zv,{unique:!0}),n.createObjectStore("targets",{keyPath:"targetId"}).createIndex("queryTargetsIndex",Yv,{unique:!0}),n.createObjectStore("targetGlobal")}var Xc="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",dl=class n{constructor(e,t,r,i,s,o,c,u,h,f,p=17){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=r,this.ui=s,this.window=o,this.document=c,this.ci=h,this.li=f,this.hi=p,this.Qr=null,this.Kr=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Pi=null,this.inForeground=!1,this.Ii=null,this.Ti=null,this.Ei=Number.NEGATIVE_INFINITY,this.di=_=>Promise.resolve(),!n.D())throw new q(O.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new Zu(this,i),this.Ai=t+"main",this.serializer=new wo(u),this.Ri=new Ir(this.Ai,this.hi,new hl(this.serializer)),this.$r=new $u,this.Ur=new Qu(this.referenceDelegate,this.serializer),this.remoteDocumentCache=Gm(this.serializer),this.Gr=new Uu,this.window&&this.window.localStorage?this.Vi=this.window.localStorage:(this.Vi=null,f===!1&&ge("IndexedDbPersistence","LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.mi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new q(O.FAILED_PRECONDITION,Xc);return this.fi(),this.gi(),this.pi(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Ur.getHighestSequenceNumber(e))}).then(e=>{this.Qr=new Fe(e,this.ci)}).then(()=>{this.Kr=!0}).catch(e=>(this.Ri&&this.Ri.close(),Promise.reject(e)))}yi(e){return this.di=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ri.L(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.ui.enqueueAndForget(async()=>{this.started&&await this.mi()}))}mi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Qs(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.wi(e).next(t=>{t||(this.isPrimary=!1,this.ui.enqueueRetryable(()=>this.di(!1)))})}).next(()=>this.Si(e)).next(t=>this.isPrimary&&!t?this.bi(e).next(()=>!1):!!t&&this.Di(e).next(()=>!0))).catch(e=>{if(nn(e))return L("IndexedDbPersistence","Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return L("IndexedDbPersistence","Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.ui.enqueueRetryable(()=>this.di(e)),this.isPrimary=e})}wi(e){return Ii(e).get("owner").next(t=>k.resolve(this.vi(t)))}Ci(e){return Qs(e).delete(this.clientId)}async Fi(){if(this.isPrimary&&!this.Mi(this.Ei,18e5)){this.Ei=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{let r=Se(t,"clientMetadata");return r.U().next(i=>{let s=this.xi(i,18e5),o=i.filter(c=>s.indexOf(c)===-1);return k.forEach(o,c=>r.delete(c.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Vi)for(let t of e)this.Vi.removeItem(this.Oi(t.clientId))}}pi(){this.Ti=this.ui.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.mi().then(()=>this.Fi()).then(()=>this.pi()))}vi(e){return!!e&&e.ownerId===this.clientId}Si(e){return this.li?k.resolve(!0):Ii(e).get("owner").next(t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)){if(this.vi(t)&&this.networkEnabled)return!0;if(!this.vi(t)){if(!t.allowTabSynchronization)throw new q(O.FAILED_PRECONDITION,Xc);return!1}}return!(!this.networkEnabled||!this.inForeground)||Qs(e).U().next(r=>this.xi(r,5e3).find(i=>{if(this.clientId!==i.clientId){let s=!this.networkEnabled&&i.networkEnabled,o=!this.inForeground&&i.inForeground,c=this.networkEnabled===i.networkEnabled;if(s||o&&c)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&L("IndexedDbPersistence",`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.Kr=!1,this.Li(),this.Ti&&(this.Ti.cancel(),this.Ti=null),this.Bi(),this.ki(),await this.Ri.runTransaction("shutdown","readwrite",["owner","clientMetadata"],e=>{let t=new xi(e,Fe.oe);return this.bi(t).next(()=>this.Ci(t))}),this.Ri.close(),this.qi()}xi(e,t){return e.filter(r=>this.Mi(r.updateTimeMs,t)&&!this.Ni(r.clientId))}Qi(){return this.runTransaction("getActiveClients","readonly",e=>Qs(e).U().next(t=>this.xi(t,18e5).map(r=>r.clientId)))}get started(){return this.Kr}getGlobalsCache(){return this.$r}getMutationQueue(e,t){return So.lt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new Hu(e,this.serializer.ct.databaseId)}getDocumentOverlayCache(e){return Eo.lt(this.serializer,e)}getBundleCache(){return this.Gr}runTransaction(e,t,r){L("IndexedDbPersistence","Starting transaction:",e);let i=t==="readonly"?"readonly":"readwrite",s=function(u){return u===17?lw:u===16?uw:u===15?Ql:u===14?nm:u===13?tm:u===12?cw:u===11?em:void G()}(this.hi),o;return this.Ri.runTransaction(e,i,s,c=>(o=new xi(c,this.Qr?this.Qr.next():Fe.oe),t==="readwrite-primary"?this.wi(o).next(u=>!!u||this.Si(o)).next(u=>{if(!u)throw ge(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.ui.enqueueRetryable(()=>this.di(!1)),new q(O.FAILED_PRECONDITION,Jp);return r(o)}).next(u=>this.Di(o).next(()=>u)):this.Ki(o).next(()=>r(o)))).then(c=>(o.raiseOnCommittedEvent(),c))}Ki(e){return Ii(e).get("owner").next(t=>{if(t!==null&&this.Mi(t.leaseTimestampMs,5e3)&&!this.Ni(t.ownerId)&&!this.vi(t)&&!(this.li||this.allowTabSynchronization&&t.allowTabSynchronization))throw new q(O.FAILED_PRECONDITION,Xc)})}Di(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Ii(e).put("owner",t)}static D(){return Ir.D()}bi(e){let t=Ii(e);return t.get("owner").next(r=>this.vi(r)?(L("IndexedDbPersistence","Releasing primary lease."),t.delete("owner")):k.resolve())}Mi(e,t){let r=Date.now();return!(e<r-t)&&(!(e>r)||(ge(`Detected an update time that is in the future: ${e} > ${r}`),!1))}fi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Ii=()=>{this.ui.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.mi()))},this.document.addEventListener("visibilitychange",this.Ii),this.inForeground=this.document.visibilityState==="visible")}Bi(){this.Ii&&(this.document.removeEventListener("visibilitychange",this.Ii),this.Ii=null)}gi(){var e;typeof((e=this.window)===null||e===void 0?void 0:e.addEventListener)=="function"&&(this.Pi=()=>{this.Li();let t=/(?:Version|Mobile)\/1[456]/;Cc()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.ui.enterRestrictedMode(!0),this.ui.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Pi))}ki(){this.Pi&&(this.window.removeEventListener("pagehide",this.Pi),this.Pi=null)}Ni(e){var t;try{let r=((t=this.Vi)===null||t===void 0?void 0:t.getItem(this.Oi(e)))!==null;return L("IndexedDbPersistence",`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return ge("IndexedDbPersistence","Failed to get zombied client id.",r),!1}}Li(){if(this.Vi)try{this.Vi.setItem(this.Oi(this.clientId),String(Date.now()))}catch(e){ge("Failed to set zombie client id.",e)}}qi(){if(this.Vi)try{this.Vi.removeItem(this.Oi(this.clientId))}catch{}}Oi(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};function Ii(n){return Se(n,"owner")}function Qs(n){return Se(n,"clientMetadata")}function Km(n,e){let t=n.projectId;return n.isDefaultDatabase||(t+="."+n.database),"firestore/"+e+"/"+t+"/"}var fl=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=i}static Wi(e,t){let r=Y(),i=Y();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};var pl=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Do=class{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return Cc()?8:Yp(Te())>0?6:4}()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.Yi(e,t).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.Zi(e,t,i,r).next(o=>{s.result=o})}).next(()=>{if(s.result)return;let o=new pl;return this.Xi(e,t,o).next(c=>{if(s.result=c,this.zi)return this.es(e,t,o,c.size)})}).next(()=>s.result)}es(e,t,r,i){return r.documentReadCount<this.ji?(ur()<=X.DEBUG&&L("QueryEngine","SDK will not create cache indexes for query:",lr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),k.resolve()):(ur()<=X.DEBUG&&L("QueryEngine","Query:",lr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.Hi*i?(ur()<=X.DEBUG&&L("QueryEngine","The SDK decides to create cache indexes for query:",lr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,nt(t))):k.resolve())}Yi(e,t){if(ap(t))return k.resolve(null);let r=nt(t);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=Ru(t,null,"F"),r=nt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(s=>{let o=Y(...s);return this.Ji.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,r).next(u=>{let h=this.ts(t,c);return this.ns(t,h,o,u.readTime)?this.Yi(e,Ru(t,null,"F")):this.rs(e,h,t,u)}))})))}Zi(e,t,r,i){return ap(t)||i.isEqual(H.min())?k.resolve(null):this.Ji.getDocuments(e,r).next(s=>{let o=this.ts(t,s);return this.ns(t,o,r,i)?k.resolve(null):(ur()<=X.DEBUG&&L("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),lr(t)),this.rs(e,o,t,Hp(i,-1)).next(c=>c))})}ts(e,t){let r=new ue(mm(e));return t.forEach((i,s)=>{Zi(e,s)&&(r=r.add(s))}),r}ns(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Xi(e,t,r){return ur()<=X.DEBUG&&L("QueryEngine","Using full collection scan to execute query:",lr(t)),this.Ji.getDocumentsMatchingQuery(e,t,ot.min(),r)}rs(e,t,r,i){return this.Ji.getDocumentsMatchingQuery(e,r,i).next(s=>(t.forEach(o=>{s=s.insert(o.key,o)}),s))}};var ml=class{constructor(e,t,r,i){this.persistence=e,this.ss=t,this.serializer=i,this.os=new de(J),this._s=new It(s=>Dn(s),Yi),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Po(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.os))}};function Wm(n,e,t,r){return new ml(n,e,t,r)}async function Hm(n,e){let t=z(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next(s=>(i=s,t.ls(e),t.mutationQueue.getAllMutationBatches(r))).next(s=>{let o=[],c=[],u=Y();for(let h of i){o.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}for(let h of s){c.push(h.batchId);for(let f of h.mutations)u=u.add(f.key)}return t.localDocuments.getDocuments(r,u).next(h=>({hs:h,removedBatchIds:o,addedBatchIds:c}))})})}function Ww(n,e){let t=z(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{let i=e.batch.keys(),s=t.cs.newChangeBuffer({trackRemovals:!0});return function(c,u,h,f){let p=h.batch,_=p.keys(),T=k.resolve();return _.forEach(C=>{T=T.next(()=>f.getEntry(u,C)).next(S=>{let A=h.docVersions.get(C);K(A!==null),S.version.compareTo(A)<0&&(p.applyToRemoteDocument(S,h),S.isValidDocument()&&(S.setReadTime(h.commitVersion),f.addEntry(S)))})}),T.next(()=>c.mutationQueue.removeMutationBatch(u,p))}(t,r,e,s).next(()=>s.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let u=Y();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u}(e))).next(()=>t.localDocuments.getDocuments(r,i))})}function Qm(n){let e=z(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Ur.getLastRemoteSnapshotVersion(t))}function Hw(n,e){let t=z(n),r=e.snapshotVersion,i=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{let o=t.cs.newChangeBuffer({trackRemovals:!0});i=t.os;let c=[];e.targetChanges.forEach((f,p)=>{let _=i.get(p);if(!_)return;c.push(t.Ur.removeMatchingKeys(s,f.removedDocuments,p).next(()=>t.Ur.addMatchingKeys(s,f.addedDocuments,p)));let T=_.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(p)!==null?T=T.withResumeToken(Ee.EMPTY_BYTE_STRING,H.min()).withLastLimboFreeSnapshotVersion(H.min()):f.resumeToken.approximateByteSize()>0&&(T=T.withResumeToken(f.resumeToken,r)),i=i.insert(p,T),function(S,A,U){return S.resumeToken.approximateByteSize()===0||A.snapshotVersion.toMicroseconds()-S.snapshotVersion.toMicroseconds()>=3e8?!0:U.addedDocuments.size+U.modifiedDocuments.size+U.removedDocuments.size>0}(_,T,f)&&c.push(t.Ur.updateTargetData(s,T))});let u=Ze(),h=Y();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,f))}),c.push(Qw(s,o,e.documentUpdates).next(f=>{u=f.Ps,h=f.Is})),!r.isEqual(H.min())){let f=t.Ur.getLastRemoteSnapshotVersion(s).next(p=>t.Ur.setTargetsMetadata(s,s.currentSequenceNumber,r));c.push(f)}return k.waitFor(c).next(()=>o.apply(s)).next(()=>t.localDocuments.getLocalViewOfDocuments(s,u,h)).next(()=>u)}).then(s=>(t.os=i,s))}function Qw(n,e,t){let r=Y(),i=Y();return t.forEach(s=>r=r.add(s)),e.getEntries(n,r).next(s=>{let o=Ze();return t.forEach((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(H.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):L("LocalStore","Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)}),{Ps:o,Is:i}})}function Jw(n,e){let t=z(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function xo(n,e){let t=z(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return t.Ur.getTargetData(r,e).next(s=>s?(i=s,k.resolve(i)):t.Ur.allocateTargetId(r).next(o=>(i=new Dr(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,i).next(()=>i))))}).then(r=>{let i=t.os.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r})}async function Nr(n,e,t){let r=z(n),i=r.os.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,o=>r.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!nn(o))throw o;L("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}r.os=r.os.remove(e),r._s.delete(i.target)}function gl(n,e,t){let r=z(n),i=H.min(),s=Y();return r.persistence.runTransaction("Execute query","readwrite",o=>function(u,h,f){let p=z(u),_=p._s.get(f);return _!==void 0?k.resolve(p.os.get(_)):p.Ur.getTargetData(h,f)}(r,o,nt(e)).next(c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(o,c.targetId).next(u=>{s=u})}).next(()=>r.ss.getDocumentsMatchingQuery(o,e,t?i:H.min(),t?s:Y())).next(c=>(Xm(r,pm(e),c),{documents:c,Ts:s})))}function Jm(n,e){let t=z(n),r=z(t.Ur),i=t.os.get(e);return i?Promise.resolve(i.target):t.persistence.runTransaction("Get target data","readonly",s=>r.ot(s,e).next(o=>o?o.target:null))}function Ym(n,e){let t=z(n),r=t.us.get(e)||H.min();return t.persistence.runTransaction("Get new document changes","readonly",i=>t.cs.getAllFromCollectionGroup(i,e,Hp(r,-1),Number.MAX_SAFE_INTEGER)).then(i=>(Xm(t,e,i),i))}function Xm(n,e,t){let r=n.us.get(e)||H.min();t.forEach((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)}),n.us.set(e,r)}function Vp(n,e){return`firestore_clients_${n}_${e}`}function Lp(n,e,t){let r=`firestore_mutations_${n}_${t}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}function Zc(n,e){return`firestore_targets_${n}_${e}`}var No=class n{constructor(e,t,r,i){this.user=e,this.batchId=t,this.state=r,this.error=i}static Rs(e,t,r){let i=JSON.parse(r),s,o=typeof i=="object"&&["pending","acknowledged","rejected"].indexOf(i.state)!==-1&&(i.error===void 0||typeof i.error=="object");return o&&i.error&&(o=typeof i.error.message=="string"&&typeof i.error.code=="string",o&&(s=new q(i.error.code,i.error.message))),o?new n(e,t,i.state,s):(ge("SharedClientState",`Failed to parse mutation state for ID '${t}': ${r}`),null)}Vs(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Pi=class n{constructor(e,t,r){this.targetId=e,this.state=t,this.error=r}static Rs(e,t){let r=JSON.parse(t),i,s=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return s&&r.error&&(s=typeof r.error.message=="string"&&typeof r.error.code=="string",s&&(i=new q(r.error.code,r.error.message))),s?new n(e,r.state,i):(ge("SharedClientState",`Failed to parse target state for ID '${e}': ${t}`),null)}Vs(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},Oo=class n{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Rs(e,t){let r=JSON.parse(t),i=typeof r=="object"&&r.activeTargetIds instanceof Array,s=eh();for(let o=0;i&&o<r.activeTargetIds.length;++o)i=Xp(r.activeTargetIds[o]),s=s.add(r.activeTargetIds[o]);return i?new n(e,s):(ge("SharedClientState",`Failed to parse client data for instance '${e}': ${t}`),null)}},yl=class n{constructor(e,t){this.clientId=e,this.onlineState=t}static Rs(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new n(t.clientId,t.onlineState):(ge("SharedClientState",`Failed to parse online state: ${e}`),null)}},qi=class{constructor(){this.activeTargetIds=eh()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},Ci=class{constructor(e,t,r,i,s){this.window=e,this.ui=t,this.persistenceKey=r,this.ps=i,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.ys=this.ws.bind(this),this.Ss=new de(J),this.started=!1,this.bs=[];let o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=s,this.Ds=Vp(this.persistenceKey,this.ps),this.vs=function(u){return`firestore_sequence_number_${u}`}(this.persistenceKey),this.Ss=this.Ss.insert(this.ps,new qi),this.Cs=new RegExp(`^firestore_clients_${o}_([^_]*)$`),this.Fs=new RegExp(`^firestore_mutations_${o}_(\\d+)(?:_(.*))?$`),this.Ms=new RegExp(`^firestore_targets_${o}_(\\d+)$`),this.xs=function(u){return`firestore_online_state_${u}`}(this.persistenceKey),this.Os=function(u){return`firestore_bundle_loaded_v2_${u}`}(this.persistenceKey),this.window.addEventListener("storage",this.ys)}static D(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.Qi();for(let r of e){if(r===this.ps)continue;let i=this.getItem(Vp(this.persistenceKey,r));if(i){let s=Oo.Rs(r,i);s&&(this.Ss=this.Ss.insert(s.clientId,s))}}this.Ns();let t=this.storage.getItem(this.xs);if(t){let r=this.Ls(t);r&&this.Bs(r)}for(let r of this.bs)this.ws(r);this.bs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.vs,JSON.stringify(e))}getAllActiveQueryTargets(){return this.ks(this.Ss)}isActiveQueryTarget(e){let t=!1;return this.Ss.forEach((r,i)=>{i.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.qs(e,"pending")}updateMutationState(e,t,r){this.qs(e,t,r),this.Qs(e)}addLocalQueryTarget(e,t=!0){let r="not-current";if(this.isActiveQueryTarget(e)){let i=this.storage.getItem(Zc(this.persistenceKey,e));if(i){let s=Pi.Rs(e,i);s&&(r=s.state)}}return t&&this.Ks.fs(e),this.Ns(),r}removeLocalQueryTarget(e){this.Ks.gs(e),this.Ns()}isLocalQueryTarget(e){return this.Ks.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Zc(this.persistenceKey,e))}updateQueryState(e,t,r){this.$s(e,t,r)}handleUserChange(e,t,r){t.forEach(i=>{this.Qs(i)}),this.currentUser=e,r.forEach(i=>{this.addPendingMutation(i)})}setOnlineState(e){this.Us(e)}notifyBundleLoaded(e){this.Ws(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.ys),this.removeItem(this.Ds),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return L("SharedClientState","READ",e,t),t}setItem(e,t){L("SharedClientState","SET",e,t),this.storage.setItem(e,t)}removeItem(e){L("SharedClientState","REMOVE",e),this.storage.removeItem(e)}ws(e){let t=e;if(t.storageArea===this.storage){if(L("SharedClientState","EVENT",t.key,t.newValue),t.key===this.Ds)return void ge("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.ui.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.Cs.test(t.key)){if(t.newValue==null){let r=this.Gs(t.key);return this.zs(r,null)}{let r=this.js(t.key,t.newValue);if(r)return this.zs(r.clientId,r)}}else if(this.Fs.test(t.key)){if(t.newValue!==null){let r=this.Hs(t.key,t.newValue);if(r)return this.Js(r)}}else if(this.Ms.test(t.key)){if(t.newValue!==null){let r=this.Ys(t.key,t.newValue);if(r)return this.Zs(r)}}else if(t.key===this.xs){if(t.newValue!==null){let r=this.Ls(t.newValue);if(r)return this.Bs(r)}}else if(t.key===this.vs){let r=function(s){let o=Fe.oe;if(s!=null)try{let c=JSON.parse(s);K(typeof c=="number"),o=c}catch(c){ge("SharedClientState","Failed to read sequence number from WebStorage",c)}return o}(t.newValue);r!==Fe.oe&&this.sequenceNumberHandler(r)}else if(t.key===this.Os){let r=this.Xs(t.newValue);await Promise.all(r.map(i=>this.syncEngine.eo(i)))}}}else this.bs.push(t)})}}get Ks(){return this.Ss.get(this.ps)}Ns(){this.setItem(this.Ds,this.Ks.Vs())}qs(e,t,r){let i=new No(this.currentUser,e,t,r),s=Lp(this.persistenceKey,this.currentUser,e);this.setItem(s,i.Vs())}Qs(e){let t=Lp(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Us(e){let t={clientId:this.ps,onlineState:e};this.storage.setItem(this.xs,JSON.stringify(t))}$s(e,t,r){let i=Zc(this.persistenceKey,e),s=new Pi(e,t,r);this.setItem(i,s.Vs())}Ws(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Os,t)}Gs(e){let t=this.Cs.exec(e);return t?t[1]:null}js(e,t){let r=this.Gs(e);return Oo.Rs(r,t)}Hs(e,t){let r=this.Fs.exec(e),i=Number(r[1]),s=r[2]!==void 0?r[2]:null;return No.Rs(new Ie(s),i,t)}Ys(e,t){let r=this.Ms.exec(e),i=Number(r[1]);return Pi.Rs(i,t)}Ls(e){return yl.Rs(e)}Xs(e){return JSON.parse(e)}async Js(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.no(e.batchId,e.state,e.error);L("SharedClientState",`Ignoring mutation for non-active user ${e.user.uid}`)}Zs(e){return this.syncEngine.ro(e.targetId,e.state,e.error)}zs(e,t){let r=t?this.Ss.insert(e,t):this.Ss.remove(e),i=this.ks(this.Ss),s=this.ks(r),o=[],c=[];return s.forEach(u=>{i.has(u)||o.push(u)}),i.forEach(u=>{s.has(u)||c.push(u)}),this.syncEngine.io(o,c).then(()=>{this.Ss=r})}Bs(e){this.Ss.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}ks(e){let t=eh();return e.forEach((r,i)=>{t=t.unionWith(i.activeTargetIds)}),t}},Vo=class{constructor(){this.so=new qi,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new qi,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var _l=class{_o(e){}shutdown(){}};var Lo=class{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){L("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(let e of this.ho)e(0)}lo(){L("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(let e of this.ho)e(1)}static D(){return typeof window!="undefined"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Js=null;function eu(){return Js===null?Js=function(){return 268435456+Math.round(2147483648*Math.random())}():Js++,"0x"+Js.toString(16)}var Yw={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};var vl=class{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}};var Me="WebChannelConnection",wl=class extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;let r=t.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${i}/databases/${s}`,this.Co=this.databaseId.database==="(default)"?`project_id=${i}`:`project_id=${i}&database_id=${s}`}get Fo(){return!1}Mo(t,r,i,s,o){let c=eu(),u=this.xo(t,r.toUriEncodedString());L("RestConnection",`Sending RPC '${t}' ${c}:`,u,i);let h={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(h,s,o),this.No(t,u,h,i).then(f=>(L("RestConnection",`Received RPC '${t}' ${c}: `,f),f),f=>{throw _r("RestConnection",`RPC '${t}' ${c} failed with error: `,f,"url: ",u,"request:",i),f})}Lo(t,r,i,s,o,c){return this.Mo(t,r,i,s,o)}Oo(t,r,i){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Fr}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((s,o)=>t[o]=s),i&&i.headers.forEach((s,o)=>t[o]=s)}xo(t,r){let i=Yw[t];return`${this.Do}/v1/${r}:${i}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,i){let s=eu();return new Promise((o,c)=>{let u=new Kc;u.setWithCredentials(!0),u.listenOnce(Wc.COMPLETE,()=>{try{switch(u.getLastErrorCode()){case yi.NO_ERROR:let f=u.getResponseJson();L(Me,`XHR for RPC '${e}' ${s} received:`,JSON.stringify(f)),o(f);break;case yi.TIMEOUT:L(Me,`RPC '${e}' ${s} timed out`),c(new q(O.DEADLINE_EXCEEDED,"Request time out"));break;case yi.HTTP_ERROR:let p=u.getStatus();if(L(Me,`RPC '${e}' ${s} failed with status:`,p,"response text:",u.getResponseText()),p>0){let _=u.getResponseJson();Array.isArray(_)&&(_=_[0]);let T=_==null?void 0:_.error;if(T&&T.status&&T.message){let C=function(A){let U=A.toLowerCase().replace(/_/g,"-");return Object.values(O).indexOf(U)>=0?U:O.UNKNOWN}(T.status);c(new q(C,T.message))}else c(new q(O.UNKNOWN,"Server responded with status "+u.getStatus()))}else c(new q(O.UNAVAILABLE,"Connection failed."));break;default:G()}}finally{L(Me,`RPC '${e}' ${s} completed.`)}});let h=JSON.stringify(i);L(Me,`RPC '${e}' ${s} sending request:`,i),u.send(t,"POST",h,r,15)})}Bo(e,t,r){let i=eu(),s=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Jc(),c=Qc(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.Oo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let f=s.join("");L(Me,`Creating RPC '${e}' stream ${i}: ${f}`,u);let p=o.createWebChannel(f,u),_=!1,T=!1,C=new vl({Io:A=>{T?L(Me,`Not sending because RPC '${e}' stream ${i} is closed:`,A):(_||(L(Me,`Opening RPC '${e}' stream ${i} transport.`),p.open(),_=!0),L(Me,`RPC '${e}' stream ${i} sending:`,A),p.send(A))},To:()=>p.close()}),S=(A,U,V)=>{A.listen(U,M=>{try{V(M)}catch(F){setTimeout(()=>{throw F},0)}})};return S(p,ir.EventType.OPEN,()=>{T||(L(Me,`RPC '${e}' stream ${i} transport opened.`),C.yo())}),S(p,ir.EventType.CLOSE,()=>{T||(T=!0,L(Me,`RPC '${e}' stream ${i} transport closed`),C.So())}),S(p,ir.EventType.ERROR,A=>{T||(T=!0,_r(Me,`RPC '${e}' stream ${i} transport errored:`,A),C.So(new q(O.UNAVAILABLE,"The operation could not be completed")))}),S(p,ir.EventType.MESSAGE,A=>{var U;if(!T){let V=A.data[0];K(!!V);let M=V,F=M.error||((U=M[0])===null||U===void 0?void 0:U.error);if(F){L(Me,`RPC '${e}' stream ${i} received error:`,F);let P=F.status,D=function(v){let y=ve[v];if(y!==void 0)return Sm(y)}(P),I=F.message;D===void 0&&(D=O.INTERNAL,I="Unknown error status: "+P+" with message "+F.message),T=!0,C.So(new q(D,I)),p.close()}else L(Me,`RPC '${e}' stream ${i} received:`,V),C.bo(V)}}),S(c,Hc.STAT_EVENT,A=>{A.stat===Ks.PROXY?L(Me,`RPC '${e}' stream ${i} detected buffering proxy`):A.stat===Ks.NOPROXY&&L(Me,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{C.wo()},0),C}};function Zm(){return typeof window!="undefined"?window:null}function to(){return typeof document!="undefined"?document:null}function na(n){return new Ou(n,!0)}var Mo=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=i,this.Qo=s,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();let t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),i=Math.max(0,t-r);i>0&&L("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,i,()=>(this.Uo=Date.now(),e())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}};var Fo=class{constructor(e,t,r,i,s,o,c,u){this.ui=e,this.Ho=r,this.Jo=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Mo(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===O.RESOURCE_EXHAUSTED?(ge(t.toString()),ge("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===O.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;let e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.Yo===t&&this.P_(r,i)},r=>{e(()=>{let i=new q(O.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(i)})})}P_(e,t){let r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(i=>{r(()=>this.I_(i))}),this.stream.onMessage(i=>{r(()=>++this.e_==1?this.E_(i):this.onNext(i))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(e){return L("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget(()=>this.Yo===e?t():(L("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},Il=class extends Fo{constructor(e,t,r,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,o),this.serializer=s}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();let t=Lw(this.serializer,e),r=function(s){if(!("targetChange"in s))return H.min();let o=s.targetChange;return o.targetIds&&o.targetIds.length?H.min():o.readTime?je(o.readTime):H.min()}(e);return this.listener.d_(t,r)}A_(e){let t={};t.database=Mu(this.serializer),t.addTarget=function(s,o){let c,u=o.target;if(c=ho(u)?{documents:xm(s,u)}:{query:Nm(s,u)._t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=Rm(s,o.resumeToken);let h=Vu(s,o.expectedCount);h!==null&&(c.expectedCount=h)}else if(o.snapshotVersion.compareTo(H.min())>0){c.readTime=kr(s,o.snapshotVersion.toTimestamp());let h=Vu(s,o.expectedCount);h!==null&&(c.expectedCount=h)}return c}(this.serializer,e);let r=Fw(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){let t={};t.database=Mu(this.serializer),t.removeTarget=e,this.a_(t)}},El=class extends Fo{constructor(e,t,r,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,o),this.serializer=s}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return K(!!e.streamToken),this.lastStreamToken=e.streamToken,K(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){K(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();let t=Mw(e.writeResults,e.commitTime),r=je(e.commitTime);return this.listener.g_(r,t)}p_(){let e={};e.database=Mu(this.serializer),this.a_(e)}m_(e){let t={streamToken:this.lastStreamToken,writes:e.map(r=>vo(this.serializer,r))};this.a_(t)}};var bl=class extends class{}{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.y_=!1}w_(){if(this.y_)throw new q(O.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Mo(e,Lu(t,r),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===O.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new q(O.UNKNOWN,s.toString())})}Lo(e,t,r,i,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Lo(e,Lu(t,r),i,o,c,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===O.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new q(O.UNKNOWN,o.toString())})}terminate(){this.y_=!0,this.connection.terminate()}},Tl=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(ge(t),this.D_=!1):L("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}};var Al=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=s,this.k_._o(o=>{r.enqueueAndForget(async()=>{rn(this)&&(L("RemoteStore","Restarting streams for network reachability change."),await async function(u){let h=z(u);h.L_.add(4),await es(h),h.q_.set("Unknown"),h.L_.delete(4),await ra(h)}(this))})}),this.q_=new Tl(r,i)}};async function ra(n){if(rn(n))for(let e of n.B_)await e(!0)}async function es(n){for(let e of n.B_)await e(!1)}function ia(n,e){let t=z(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),oh(t)?sh(t):Br(t).r_()&&ih(t,e))}function Or(n,e){let t=z(n),r=Br(t);t.N_.delete(e),r.r_()&&eg(t,e),t.N_.size===0&&(r.r_()?r.o_():rn(t)&&t.q_.set("Unknown"))}function ih(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(H.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Br(n).A_(e)}function eg(n,e){n.Q_.xe(e),Br(n).R_(e)}function sh(n){n.Q_=new Nu({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),Br(n).start(),n.q_.v_()}function oh(n){return rn(n)&&!Br(n).n_()&&n.N_.size>0}function rn(n){return z(n).L_.size===0}function tg(n){n.Q_=void 0}async function Xw(n){n.q_.set("Online")}async function Zw(n){n.N_.forEach((e,t)=>{ih(n,e)})}async function eI(n,e){tg(n),oh(n)?(n.q_.M_(e),sh(n)):n.q_.set("Unknown")}async function tI(n,e,t){if(n.q_.set("Online"),e instanceof go&&e.state===2&&e.cause)try{await async function(i,s){let o=s.cause;for(let c of s.targetIds)i.N_.has(c)&&(await i.remoteSyncer.rejectListen(c,o),i.N_.delete(c),i.Q_.removeTarget(c))}(n,e)}catch(r){L("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Uo(n,r)}else if(e instanceof gr?n.Q_.Ke(e):e instanceof mo?n.Q_.He(e):n.Q_.We(e),!t.isEqual(H.min()))try{let r=await Qm(n.localStore);t.compareTo(r)>=0&&await function(s,o){let c=s.Q_.rt(o);return c.targetChanges.forEach((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let f=s.N_.get(h);f&&s.N_.set(h,f.withResumeToken(u.resumeToken,o))}}),c.targetMismatches.forEach((u,h)=>{let f=s.N_.get(u);if(!f)return;s.N_.set(u,f.withResumeToken(Ee.EMPTY_BYTE_STRING,f.snapshotVersion)),eg(s,u);let p=new Dr(f.target,u,h,f.sequenceNumber);ih(s,p)}),s.remoteSyncer.applyRemoteEvent(c)}(n,t)}catch(r){L("RemoteStore","Failed to raise snapshot:",r),await Uo(n,r)}}async function Uo(n,e,t){if(!nn(e))throw e;n.L_.add(1),await es(n),n.q_.set("Offline"),t||(t=()=>Qm(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{L("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await ra(n)})}function ng(n,e){return e().catch(t=>Uo(n,t,e))}async function $r(n){let e=z(n),t=en(e),r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;nI(e);)try{let i=await Jw(e.localStore,r);if(i===null){e.O_.length===0&&t.o_();break}r=i.batchId,rI(e,i)}catch(i){await Uo(e,i)}rg(e)&&ig(e)}function nI(n){return rn(n)&&n.O_.length<10}function rI(n,e){n.O_.push(e);let t=en(n);t.r_()&&t.V_&&t.m_(e.mutations)}function rg(n){return rn(n)&&!en(n).n_()&&n.O_.length>0}function ig(n){en(n).start()}async function iI(n){en(n).p_()}async function sI(n){let e=en(n);for(let t of n.O_)e.m_(t.mutations)}async function oI(n,e,t){let r=n.O_.shift(),i=ku.from(r,e,t);await ng(n,()=>n.remoteSyncer.applySuccessfulWrite(i)),await $r(n)}async function aI(n,e){e&&en(n).V_&&await async function(r,i){if(function(o){return Pw(o)&&o!==O.ABORTED}(i.code)){let s=r.O_.shift();en(r).s_(),await ng(r,()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i)),await $r(r)}}(n,e),rg(n)&&ig(n)}async function Mp(n,e){let t=z(n);t.asyncQueue.verifyOperationInProgress(),L("RemoteStore","RemoteStore received new credentials");let r=rn(t);t.L_.add(3),await es(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await ra(t)}async function Sl(n,e){let t=z(n);e?(t.L_.delete(2),await ra(t)):e||(t.L_.add(2),await es(t),t.q_.set("Unknown"))}function Br(n){return n.K_||(n.K_=function(t,r,i){let s=z(t);return s.w_(),new Il(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(n.datastore,n.asyncQueue,{Eo:Xw.bind(null,n),Ro:Zw.bind(null,n),mo:eI.bind(null,n),d_:tI.bind(null,n)}),n.B_.push(async e=>{e?(n.K_.s_(),oh(n)?sh(n):n.q_.set("Unknown")):(await n.K_.stop(),tg(n))})),n.K_}function en(n){return n.U_||(n.U_=function(t,r,i){let s=z(t);return s.w_(),new El(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:iI.bind(null,n),mo:aI.bind(null,n),f_:sI.bind(null,n),g_:oI.bind(null,n)}),n.B_.push(async e=>{e?(n.U_.s_(),await $r(n)):(await n.U_.stop(),n.O_.length>0&&(L("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))})),n.U_}var Rl=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new tt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let o=Date.now()+r,c=new n(e,t,o,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new q(O.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function sa(n,e){if(ge("AsyncQueue",`${e}: ${n}`),nn(n))return new q(O.UNAVAILABLE,`${e}: ${n}`);throw n}var $o=class n{constructor(e){this.comparator=e?(t,r)=>e(t,r)||j.comparator(t.key,r.key):(t,r)=>j.comparator(t.key,r.key),this.keyedMap=Ei(),this.sortedSet=new de(this.comparator)}static emptySet(e){return new n(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};var Bo=class{constructor(){this.W_=new de(j.comparator)}track(e){let t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):G():this.W_=this.W_.insert(t,e)}G_(){let e=[];return this.W_.inorderTraversal((t,r)=>{e.push(r)}),e}},Vr=class n{constructor(e,t,r,i,s,o,c,u,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new n(e,t,$o.emptySet(t),o,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&ta(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};var Pl=class{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some(e=>e.J_())}},Cl=class{constructor(){this.queries=Fp(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){let i=z(t),s=i.queries;i.queries=Fp(),s.forEach((o,c)=>{for(let u of c.j_)u.onError(r)})})(this,new q(O.ABORTED,"Firestore shutting down"))}};function Fp(){return new It(n=>fm(n),ta)}async function ah(n,e){let t=z(n),r=3,i=e.query,s=t.queries.get(i);s?!s.H_()&&e.J_()&&(r=2):(s=new Pl,r=e.J_()?0:1);try{switch(r){case 0:s.z_=await t.onListen(i,!0);break;case 1:s.z_=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(o){let c=sa(o,`Initialization of query '${lr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.j_.push(e),e.Z_(t.onlineState),s.z_&&e.X_(s.z_)&&uh(t)}async function ch(n,e){let t=z(n),r=e.query,i=3,s=t.queries.get(r);if(s){let o=s.j_.indexOf(e);o>=0&&(s.j_.splice(o,1),s.j_.length===0?i=e.J_()?0:1:!s.H_()&&e.J_()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function cI(n,e){let t=z(n),r=!1;for(let i of e){let s=i.query,o=t.queries.get(s);if(o){for(let c of o.j_)c.X_(i)&&(r=!0);o.z_=i}}r&&uh(t)}function uI(n,e,t){let r=z(n),i=r.queries.get(e);if(i)for(let s of i.j_)s.onError(t);r.queries.delete(e)}function uh(n){n.Y_.forEach(e=>{e.next()})}var kl,Up;(Up=kl||(kl={})).ea="default",Up.Cache="cache";var ji=class{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new Vr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;let r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;let t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=Vr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==kl.Cache}};var qo=class{constructor(e){this.key=e}},jo=class{constructor(e){this.key=e}},Dl=class{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=Y(),this.mutatedKeys=Y(),this.Aa=mm(e),this.Ra=new $o(this.Aa)}get Va(){return this.Ta}ma(e,t){let r=t?t.fa:new Bo,i=t?t.Ra:this.Ra,s=t?t.mutatedKeys:this.mutatedKeys,o=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((f,p)=>{let _=i.get(f),T=Zi(this.query,p)?p:null,C=!!_&&this.mutatedKeys.has(_.key),S=!!T&&(T.hasLocalMutations||this.mutatedKeys.has(T.key)&&T.hasCommittedMutations),A=!1;_&&T?_.data.isEqual(T.data)?C!==S&&(r.track({type:3,doc:T}),A=!0):this.ga(_,T)||(r.track({type:2,doc:T}),A=!0,(u&&this.Aa(T,u)>0||h&&this.Aa(T,h)<0)&&(c=!0)):!_&&T?(r.track({type:0,doc:T}),A=!0):_&&!T&&(r.track({type:1,doc:_}),A=!0,(u||h)&&(c=!0)),A&&(T?(o=o.add(T),s=S?s.add(f):s.delete(f)):(o=o.delete(f),s=s.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){let f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),s=s.delete(f.key),r.track({type:1,doc:f})}return{Ra:o,fa:r,ns:c,mutatedKeys:s}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;let o=e.fa.G_();o.sort((f,p)=>function(T,C){let S=A=>{switch(A){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return G()}};return S(T)-S(C)}(f.type,p.type)||this.Aa(f.doc,p.doc)),this.pa(r),i=i!=null&&i;let c=t&&!i?this.ya():[],u=this.da.size===0&&this.current&&!i?1:0,h=u!==this.Ea;return this.Ea=u,o.length!==0||h?{snapshot:new Vr(this.query,e.Ra,s,o,e.mutatedKeys,u===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:c}:{wa:c}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new Bo,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach(t=>this.Ta=this.Ta.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ta=this.Ta.delete(t)),this.current=e.current)}ya(){if(!this.current)return[];let e=this.da;this.da=Y(),this.Ra.forEach(r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))});let t=[];return e.forEach(r=>{this.da.has(r)||t.push(new jo(r))}),this.da.forEach(r=>{e.has(r)||t.push(new qo(r))}),t}ba(e){this.Ta=e.Ts,this.da=Y();let t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return Vr.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}},xl=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},Nl=class{constructor(e){this.key=e,this.va=!1}},Ol=class{constructor(e,t,r,i,s,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.Ca={},this.Fa=new It(c=>fm(c),ta),this.Ma=new Map,this.xa=new Set,this.Oa=new de(j.comparator),this.Na=new Map,this.La=new Bi,this.Ba={},this.ka=new Map,this.qa=xr.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}};async function lI(n,e,t=!0){let r=oa(n),i,s=r.Fa.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.Da()):i=await sg(r,e,t,!0),i}async function hI(n,e){let t=oa(n);await sg(t,e,!0,!1)}async function sg(n,e,t,r){let i=await xo(n.localStore,nt(e)),s=i.targetId,o=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await lh(n,e,s,o==="current",i.resumeToken)),n.isPrimaryClient&&t&&ia(n.remoteStore,i),c}async function lh(n,e,t,r,i){n.Ka=(p,_,T)=>async function(S,A,U,V){let M=A.view.ma(U);M.ns&&(M=await gl(S.localStore,A.query,!1).then(({documents:I})=>A.view.ma(I,M)));let F=V&&V.targetChanges.get(A.targetId),P=V&&V.targetMismatches.get(A.targetId)!=null,D=A.view.applyChanges(M,S.isPrimaryClient,F,P);return Vl(S,A.targetId,D.wa),D.snapshot}(n,p,_,T);let s=await gl(n.localStore,e,!0),o=new Dl(e,s.Ts),c=o.ma(s.documents),u=Ui.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=o.applyChanges(c,n.isPrimaryClient,u);Vl(n,t,h.wa);let f=new xl(e,t,o);return n.Fa.set(e,f),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),h.snapshot}async function dI(n,e,t){let r=z(n),i=r.Fa.get(e),s=r.Ma.get(i.targetId);if(s.length>1)return r.Ma.set(i.targetId,s.filter(o=>!ta(o,e))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Nr(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Or(r.remoteStore,i.targetId),Lr(r,i.targetId)}).catch(tn)):(Lr(r,i.targetId),await Nr(r.localStore,i.targetId,!0))}async function fI(n,e){let t=z(n),r=t.Fa.get(e),i=t.Ma.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Or(t.remoteStore,r.targetId))}async function pI(n,e,t){let r=ph(n);try{let i=await function(o,c){let u=z(o),h=ye.now(),f=c.reduce((T,C)=>T.add(C.key),Y()),p,_;return u.persistence.runTransaction("Locally write mutations","readwrite",T=>{let C=Ze(),S=Y();return u.cs.getEntries(T,f).next(A=>{C=A,C.forEach((U,V)=>{V.isValidDocument()||(S=S.add(U))})}).next(()=>u.localDocuments.getOverlayedDocuments(T,C)).next(A=>{p=A;let U=[];for(let V of c){let M=Rw(V,p.get(V.key).overlayedDocument);M!=null&&U.push(new Et(V.key,M,om(M.value.mapValue),et.exists(!0)))}return u.mutationQueue.addMutationBatch(T,h,U,c)}).next(A=>{_=A;let U=A.applyToLocalDocumentSet(p,S);return u.documentOverlayCache.saveOverlays(T,A.batchId,U)})}).then(()=>({batchId:_.batchId,changes:ym(p)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(o,c,u){let h=o.Ba[o.currentUser.toKey()];h||(h=new de(J)),h=h.insert(c,u),o.Ba[o.currentUser.toKey()]=h}(r,i.batchId,t),await sn(r,i.changes),await $r(r.remoteStore)}catch(i){let s=sa(i,"Failed to persist write");t.reject(s)}}async function og(n,e){let t=z(n);try{let r=await Hw(t.localStore,e);e.targetChanges.forEach((i,s)=>{let o=t.Na.get(s);o&&(K(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1),i.addedDocuments.size>0?o.va=!0:i.modifiedDocuments.size>0?K(o.va):i.removedDocuments.size>0&&(K(o.va),o.va=!1))}),await sn(t,r,e)}catch(r){await tn(r)}}function $p(n,e,t){let r=z(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Fa.forEach((s,o)=>{let c=o.view.Z_(e);c.snapshot&&i.push(c.snapshot)}),function(o,c){let u=z(o);u.onlineState=c;let h=!1;u.queries.forEach((f,p)=>{for(let _ of p.j_)_.Z_(c)&&(h=!0)}),h&&uh(u)}(r.eventManager,e),i.length&&r.Ca.d_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function mI(n,e,t){let r=z(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Na.get(e),s=i&&i.key;if(s){let o=new de(j.comparator);o=o.insert(s,xe.newNoDocument(s,H.min()));let c=Y().add(s),u=new Fi(H.min(),new Map,new de(J),o,c);await og(r,u),r.Oa=r.Oa.remove(s),r.Na.delete(e),fh(r)}else await Nr(r.localStore,e,!1).then(()=>Lr(r,e,t)).catch(tn)}async function gI(n,e){let t=z(n),r=e.batch.batchId;try{let i=await Ww(t.localStore,e);dh(t,r,null),hh(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await sn(t,i)}catch(i){await tn(i)}}async function yI(n,e,t){let r=z(n);try{let i=await function(o,c){let u=z(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",h=>{let f;return u.mutationQueue.lookupMutationBatch(h,c).next(p=>(K(p!==null),f=p.keys(),u.mutationQueue.removeMutationBatch(h,p))).next(()=>u.mutationQueue.performConsistencyCheck(h)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(h,f,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,f)).next(()=>u.localDocuments.getDocuments(h,f))})}(r.localStore,e);dh(r,e,t),hh(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await sn(r,i)}catch(i){await tn(i)}}async function _I(n,e){let t=z(n);rn(t.remoteStore)||L("SyncEngine","The network is disabled. The task returned by 'awaitPendingWrites()' will not complete until the network is enabled.");try{let r=await function(o){let c=z(o);return c.persistence.runTransaction("Get highest unacknowledged batch id","readonly",u=>c.mutationQueue.getHighestUnacknowledgedBatchId(u))}(t.localStore);if(r===-1)return void e.resolve();let i=t.ka.get(r)||[];i.push(e),t.ka.set(r,i)}catch(r){let i=sa(r,"Initialization of waitForPendingWrites() operation failed");e.reject(i)}}function hh(n,e){(n.ka.get(e)||[]).forEach(t=>{t.resolve()}),n.ka.delete(e)}function dh(n,e,t){let r=z(n),i=r.Ba[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Ba[r.currentUser.toKey()]=i}}function Lr(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach(r=>{n.La.containsKey(r)||ag(n,r)})}function ag(n,e){n.xa.delete(e.path.canonicalString());let t=n.Oa.get(e);t!==null&&(Or(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),fh(n))}function Vl(n,e,t){for(let r of t)r instanceof qo?(n.La.addReference(r.key,e),vI(n,r)):r instanceof jo?(L("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||ag(n,r.key)):G()}function vI(n,e){let t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(L("SyncEngine","New document in limbo: "+t),n.xa.add(r),fh(n))}function fh(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){let e=n.xa.values().next().value;n.xa.delete(e);let t=new j(ce.fromString(e)),r=n.qa.next();n.Na.set(r,new Nl(t)),n.Oa=n.Oa.insert(t,r),ia(n.remoteStore,new Dr(nt(Xi(t.path)),r,"TargetPurposeLimboResolution",Fe.oe))}}async function sn(n,e,t){let r=z(n),i=[],s=[],o=[];r.Fa.isEmpty()||(r.Fa.forEach((c,u)=>{o.push(r.Ka(u,e,t).then(h=>{var f;if((h||t)&&r.isPrimaryClient){let p=h?!h.fromCache:(f=t==null?void 0:t.targetChanges.get(u.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(u.targetId,p?"current":"not-current")}if(h){i.push(h);let p=fl.Wi(u.targetId,h);s.push(p)}}))}),await Promise.all(o),r.Ca.d_(i),await async function(u,h){let f=z(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",p=>k.forEach(h,_=>k.forEach(_.$i,T=>f.persistence.referenceDelegate.addReference(p,_.targetId,T)).next(()=>k.forEach(_.Ui,T=>f.persistence.referenceDelegate.removeReference(p,_.targetId,T)))))}catch(p){if(!nn(p))throw p;L("LocalStore","Failed to update sequence numbers: "+p)}for(let p of h){let _=p.targetId;if(!p.fromCache){let T=f.os.get(_),C=T.snapshotVersion,S=T.withLastLimboFreeSnapshotVersion(C);f.os=f.os.insert(_,S)}}}(r.localStore,s))}async function wI(n,e){let t=z(n);if(!t.currentUser.isEqual(e)){L("SyncEngine","User change. New user:",e.toKey());let r=await Hm(t.localStore,e);t.currentUser=e,function(s,o){s.ka.forEach(c=>{c.forEach(u=>{u.reject(new q(O.CANCELLED,o))})}),s.ka.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await sn(t,r.hs)}}function II(n,e){let t=z(n),r=t.Na.get(e);if(r&&r.va)return Y().add(r.key);{let i=Y(),s=t.Ma.get(e);if(!s)return i;for(let o of s){let c=t.Fa.get(o);i=i.unionWith(c.view.Va)}return i}}async function EI(n,e){let t=z(n),r=await gl(t.localStore,e.query,!0),i=e.view.ba(r);return t.isPrimaryClient&&Vl(t,e.targetId,i.wa),i}async function bI(n,e){let t=z(n);return Ym(t.localStore,e).then(r=>sn(t,r))}async function TI(n,e,t,r){let i=z(n),s=await function(c,u){let h=z(c),f=z(h.mutationQueue);return h.persistence.runTransaction("Lookup mutation documents","readonly",p=>f.Mn(p,u).next(_=>_?h.localDocuments.getDocuments(p,_):k.resolve(null)))}(i.localStore,e);s!==null?(t==="pending"?await $r(i.remoteStore):t==="acknowledged"||t==="rejected"?(dh(i,e,r||null),hh(i,e),function(c,u){z(z(c).mutationQueue).On(u)}(i.localStore,e)):G(),await sn(i,s)):L("SyncEngine","Cannot apply mutation batch with id: "+e)}async function AI(n,e){let t=z(n);if(oa(t),ph(t),e===!0&&t.Qa!==!0){let r=t.sharedClientState.getAllActiveQueryTargets(),i=await Bp(t,r.toArray());t.Qa=!0,await Sl(t.remoteStore,!0);for(let s of i)ia(t.remoteStore,s)}else if(e===!1&&t.Qa!==!1){let r=[],i=Promise.resolve();t.Ma.forEach((s,o)=>{t.sharedClientState.isLocalQueryTarget(o)?r.push(o):i=i.then(()=>(Lr(t,o),Nr(t.localStore,o,!0))),Or(t.remoteStore,o)}),await i,await Bp(t,r),function(o){let c=z(o);c.Na.forEach((u,h)=>{Or(c.remoteStore,h)}),c.La.pr(),c.Na=new Map,c.Oa=new de(j.comparator)}(t),t.Qa=!1,await Sl(t.remoteStore,!1)}}async function Bp(n,e,t){let r=z(n),i=[],s=[];for(let o of e){let c,u=r.Ma.get(o);if(u&&u.length!==0){c=await xo(r.localStore,nt(u[0]));for(let h of u){let f=r.Fa.get(h),p=await EI(r,f);p.snapshot&&s.push(p.snapshot)}}else{let h=await Jm(r.localStore,o);c=await xo(r.localStore,h),await lh(r,cg(h),o,!1,c.resumeToken)}i.push(c)}return r.Ca.d_(s),i}function cg(n){return dm(n.path,n.collectionGroup,n.orderBy,n.filters,n.limit,"F",n.startAt,n.endAt)}function SI(n){return function(t){return z(z(t).persistence).Qi()}(z(n).localStore)}async function RI(n,e,t,r){let i=z(n);if(i.Qa)return void L("SyncEngine","Ignoring unexpected query state notification.");let s=i.Ma.get(e);if(s&&s.length>0)switch(t){case"current":case"not-current":{let o=await Ym(i.localStore,pm(s[0])),c=Fi.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Ee.EMPTY_BYTE_STRING);await sn(i,o,c);break}case"rejected":await Nr(i.localStore,e,!0),Lr(i,e,r);break;default:G()}}async function PI(n,e,t){let r=oa(n);if(r.Qa){for(let i of e){if(r.Ma.has(i)&&r.sharedClientState.isActiveQueryTarget(i)){L("SyncEngine","Adding an already active target "+i);continue}let s=await Jm(r.localStore,i),o=await xo(r.localStore,s);await lh(r,cg(s),o.targetId,!1,o.resumeToken),ia(r.remoteStore,o)}for(let i of t)r.Ma.has(i)&&await Nr(r.localStore,i,!1).then(()=>{Or(r.remoteStore,i),Lr(r,i)}).catch(tn)}}function oa(n){let e=z(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=og.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=II.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=mI.bind(null,e),e.Ca.d_=cI.bind(null,e.eventManager),e.Ca.$a=uI.bind(null,e.eventManager),e}function ph(n){let e=z(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=gI.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=yI.bind(null,e),e}var Ln=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=na(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return Wm(this.persistence,new Do,e.initialUser,this.serializer)}Ga(e){return new Co(ko.Zr,this.serializer)}Wa(e){return new Vo}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Ln.provider={build:()=>new Ln};var zo=class extends Ln{constructor(e,t,r){super(),this.Ja=e,this.cacheSizeBytes=t,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Ja.initialize(this,e),await ph(this.Ja.syncEngine),await $r(this.Ja.remoteStore),await this.persistence.yi(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}za(e){return Wm(this.persistence,new Do,e.initialUser,this.serializer)}ja(e,t){let r=this.persistence.referenceDelegate.garbageCollector;return new Yu(r,e.asyncQueue,t)}Ha(e,t){let r=new fu(t,this.persistence);return new du(e.asyncQueue,r)}Ga(e){let t=Km(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?st.withCacheSize(this.cacheSizeBytes):st.DEFAULT;return new dl(this.synchronizeTabs,t,e.clientId,r,e.asyncQueue,Zm(),to(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Wa(e){return new Vo}},Ll=class extends zo{constructor(e,t){super(e,t,!1),this.Ja=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Ja.syncEngine;this.sharedClientState instanceof Ci&&(this.sharedClientState.syncEngine={no:TI.bind(null,t),ro:RI.bind(null,t),io:PI.bind(null,t),Qi:SI.bind(null,t),eo:bI.bind(null,t)},await this.sharedClientState.start()),await this.persistence.yi(async r=>{await AI(this.Ja.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}Wa(e){let t=Zm();if(!Ci.D(t))throw new q(O.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let r=Km(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Ci(t,e.asyncQueue,r,e.clientId,e.initialUser)}},Mn=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>$p(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=wI.bind(null,this.syncEngine),await Sl(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new Cl}()}createDatastore(e){let t=na(e.databaseInfo.databaseId),r=function(s){return new wl(s)}(e.databaseInfo);return function(s,o,c,u){return new bl(s,o,c,u)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,i,s,o,c){return new Al(r,i,s,o,c)}(this.localStore,this.datastore,e.asyncQueue,t=>$p(this.syncEngine,t,0),function(){return Lo.D()?new Lo:new _l}())}createSyncEngine(e,t){return function(i,s,o,c,u,h,f){let p=new Ol(i,s,o,c,u,h);return f&&(p.Qa=!0),p}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(i){let s=z(i);L("RemoteStore","RemoteStore shutting down."),s.L_.add(5),await es(s),s.k_.shutdown(),s.q_.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Mn.provider={build:()=>new Mn};var zi=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):ge("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var Ml=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Ie.UNAUTHENTICATED,this.clientId=ro.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,async o=>{L("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(L("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new tt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=sa(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function tu(n,e){n.asyncQueue.verifyOperationInProgress(),L("FirestoreClient","Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async i=>{r.isEqual(i)||(await Hm(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function qp(n,e){n.asyncQueue.verifyOperationInProgress();let t=await CI(n);L("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>Mp(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,i)=>Mp(e.remoteStore,i)),n._onlineComponents=e}async function CI(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){L("FirestoreClient","Using user provided OfflineComponentProvider");try{await tu(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(i){return i.name==="FirebaseError"?i.code===O.FAILED_PRECONDITION||i.code===O.UNIMPLEMENTED:!(typeof DOMException!="undefined"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(t))throw t;_r("Error using user provided cache. Falling back to memory cache: "+t),await tu(n,new Ln)}}else L("FirestoreClient","Using default OfflineComponentProvider"),await tu(n,new Ln);return n._offlineComponents}async function ug(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(L("FirestoreClient","Using user provided OnlineComponentProvider"),await qp(n,n._uninitializedComponentsProvider._online)):(L("FirestoreClient","Using default OnlineComponentProvider"),await qp(n,new Mn))),n._onlineComponents}function lg(n){return ug(n).then(e=>e.syncEngine)}async function Go(n){let e=await ug(n),t=e.eventManager;return t.onListen=lI.bind(null,e.syncEngine),t.onUnlisten=dI.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=hI.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=fI.bind(null,e.syncEngine),t}function kI(n,e,t={}){let r=new tt;return n.asyncQueue.enqueueAndForget(async()=>function(s,o,c,u,h){let f=new zi({next:_=>{f.Za(),o.enqueueAndForget(()=>ch(s,p));let T=_.docs.has(c);!T&&_.fromCache?h.reject(new q(O.UNAVAILABLE,"Failed to get document because the client is offline.")):T&&_.fromCache&&u&&u.source==="server"?h.reject(new q(O.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(_)},error:_=>h.reject(_)}),p=new ji(Xi(c.path),f,{includeMetadataChanges:!0,_a:!0});return ah(s,p)}(await Go(n),n.asyncQueue,e,t,r)),r.promise}function DI(n,e,t={}){let r=new tt;return n.asyncQueue.enqueueAndForget(async()=>function(s,o,c,u,h){let f=new zi({next:_=>{f.Za(),o.enqueueAndForget(()=>ch(s,p)),_.fromCache&&u.source==="server"?h.reject(new q(O.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(_)},error:_=>h.reject(_)}),p=new ji(c,f,{includeMetadataChanges:!0,_a:!0});return ah(s,p)}(await Go(n),n.asyncQueue,e,t,r)),r.promise}function hg(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var jp=new Map;function dg(n,e,t){if(!t)throw new q(O.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function xI(n,e,t,r){if(e===!0&&r===!0)throw new q(O.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function zp(n){if(!j.isDocumentKey(n))throw new q(O.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Gp(n){if(j.isDocumentKey(n))throw new q(O.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function mh(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":G()}function rt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new q(O.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=mh(n);throw new q(O.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}var Ko=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new q(O.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new q(O.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}xI("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=hg((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new q(O.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new q(O.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new q(O.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Mr=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Ko({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new q(O.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new q(O.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Ko(e),e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new nu;switch(r.type){case"firstParty":return new ou(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new q(O.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let r=jp.get(t);r&&(L("ComponentProvider","Removing Datastore"),jp.delete(t),r.terminate())}(this),Promise.resolve()}};function fg(n,e,t,r={}){var i;let s=(n=rt(n,Mr))._getSettings(),o=`${e}:${t}`;if(s.host!=="firestore.googleapis.com"&&s.host!==o&&_r("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),n._setSettings(Object.assign(Object.assign({},s),{host:o,ssl:!1})),r.mockUserToken){let c,u;if(typeof r.mockUserToken=="string")c=r.mockUserToken,u=Ie.MOCK_USER;else{c=Ef(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let h=r.mockUserToken.sub||r.mockUserToken.user_id;if(!h)throw new q(O.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");u=new Ie(h)}n._authCredentials=new ru(new no(c,u))}}var Gi=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},We=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Wt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}},Wt=class n extends Gi{constructor(e,t,r){super(e,t,Xi(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new We(this.firestore,null,new j(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Fn(n,e,...t){if(n=Ke(n),dg("collection","path",e),n instanceof Mr){let r=ce.fromString(e,...t);return Gp(r),new Wt(n,null,r)}{if(!(n instanceof We||n instanceof Wt))throw new q(O.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ce.fromString(e,...t));return Gp(r),new Wt(n.firestore,null,r)}}function on(n,e,...t){if(n=Ke(n),arguments.length===1&&(e=ro.newId()),dg("doc","path",e),n instanceof Mr){let r=ce.fromString(e,...t);return zp(r),new We(n,null,new j(r))}{if(!(n instanceof We||n instanceof Wt))throw new q(O.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ce.fromString(e,...t));return zp(r),new We(n.firestore,n instanceof Wt?n.converter:null,new j(r))}}var Wo=class{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new Mo(this,"async_queue_retry"),this.Vu=()=>{let r=to();r&&L("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;let t=to();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;let t=to();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise(()=>{});let t=new tt;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Pu.push(e),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!nn(e))throw e;L("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(e){let t=this.mu.then(()=>(this.du=!0,e().catch(r=>{this.Eu=r,this.du=!1;let i=function(o){let c=o.message||"";return o.stack&&(c=o.stack.includes(o.message)?o.stack:o.message+`
`+o.stack),c}(r);throw ge("INTERNAL UNHANDLED ERROR: ",i),r}).then(r=>(this.du=!1,r))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);let i=Rl.createAndSchedule(this,e,t,r,s=>this.yu(s));return this.Tu.push(i),i}fu(){this.Eu&&G()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(let t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then(()=>{this.Tu.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()})}Du(e){this.Ru.push(e)}yu(e){let t=this.Tu.indexOf(e);this.Tu.splice(t,1)}};function Kp(n){return function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1}(n,["next","error","complete"])}var ft=class extends Mr{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Wo,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Wo(e),this._firestoreClient=void 0,await e}}};function pg(n,e,t){t||(t="(default)");let r=zs(n,"firestore");if(r.isInitialized(t)){let i=r.getImmediate({identifier:t}),s=r.getOptions(t);if(Ft(s,e))return i;throw new q(O.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new q(O.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new q(O.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return r.initialize({options:e,instanceIdentifier:t})}function ts(n){if(n._terminated)throw new q(O.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||NI(n),n._firestoreClient}function NI(n){var e,t,r;let i=n._freezeSettings(),s=function(c,u,h,f){return new pu(c,u,h,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,hg(f.experimentalLongPollingOptions),f.useFetchStreams)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new Ml(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&function(c){let u=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(u),_online:u}}(n._componentsProvider))}function mg(n){return function(t){let r=new tt;return t.asyncQueue.enqueueAndForget(async()=>_I(await lg(t),r)),r.promise}(ts(n=rt(n,ft)))}var Ki=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(Ee.fromBase64String(e))}catch(t){throw new q(O.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(Ee.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}};var Wi=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new q(O.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ae(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Ho=class{constructor(e){this._methodName=e}};var Hi=class{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new q(O.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new q(O.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return J(this._lat,e._lat)||J(this._long,e._long)}};var Qi=class{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0}(this._values,e._values)}};var OI=/^__.*__$/,Fl=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Et(e,this.data,this.fieldMask,t,this.fieldTransforms):new Zt(e,this.data,t,this.fieldTransforms)}};function gg(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw G()}}var Ul=class n{constructor(e,t,r,i,s,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.vu(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Fu({path:r,xu:!1});return i.Ou(e),i}Nu(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Fu({path:r,xu:!1});return i.vu(),i}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return Qo(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(gg(this.Cu)&&OI.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}},$l=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||na(e)}Qu(e,t,r,i=!1){return new Ul({Cu:e,methodName:t,qu:r,path:Ae.emptyPath(),xu:!1,ku:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function yg(n){let e=n._freezeSettings(),t=na(n._databaseId);return new $l(n._databaseId,!!e.ignoreUndefinedProperties,t)}function _g(n,e,t,r,i,s={}){let o=n.Qu(s.merge||s.mergeFields?2:0,e,t,i);Eg("Data must be an object, but it was:",o,r);let c=wg(r,o),u,h;if(s.merge)u=new dt(o.fieldMask),h=o.fieldTransforms;else if(s.mergeFields){let f=[];for(let p of s.mergeFields){let _=VI(e,p,t);if(!o.contains(_))throw new q(O.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);MI(f,_)||f.push(_)}u=new dt(f),h=o.fieldTransforms.filter(p=>u.covers(p.field))}else u=null,h=o.fieldTransforms;return new Fl(new Xe(c),u,h)}function vg(n,e){if(Ig(n=Ke(n)))return Eg("Unsupported field value:",e,n),wg(n,e);if(n instanceof Ho)return function(r,i){if(!gg(i.Cu))throw i.Bu(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Bu(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return function(r,i){let s=[],o=0;for(let c of r){let u=vg(c,i.Lu(o));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),o++}return{arrayValue:{values:s}}}(n,e)}return function(r,i){if((r=Ke(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Ew(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=ye.fromDate(r);return{timestampValue:kr(i.serializer,s)}}if(r instanceof ye){let s=new ye(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:kr(i.serializer,s)}}if(r instanceof Hi)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Ki)return{bytesValue:Rm(i.serializer,r._byteString)};if(r instanceof We){let s=i.databaseId,o=r.firestore._databaseId;if(!o.isEqual(s))throw i.Bu(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:nh(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Qi)return function(o,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:o.toArray().map(u=>{if(typeof u!="number")throw c.Bu("VectorValues must only contain numeric values.");return th(c.serializer,u)})}}}}}}(r,i);throw i.Bu(`Unsupported field value: ${mh(r)}`)}(n,e)}function wg(n,e){let t={};return rm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Ur(n,(r,i)=>{let s=vg(i,e.Mu(r));s!=null&&(t[r]=s)}),{mapValue:{fields:t}}}function Ig(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ye||n instanceof Hi||n instanceof Ki||n instanceof We||n instanceof Ho||n instanceof Qi)}function Eg(n,e,t){if(!Ig(t)||!function(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}(t)){let r=mh(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function VI(n,e,t){if((e=Ke(e))instanceof Wi)return e._internalPath;if(typeof e=="string")return bg(n,e);throw Qo("Field path arguments must be of type string or ",n,!1,void 0,t)}var LI=new RegExp("[~\\*/\\[\\]]");function bg(n,e,t){if(e.search(LI)>=0)throw Qo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Wi(...e.split("."))._internalPath}catch{throw Qo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Qo(n,e,t,r,i){let s=r&&!r.isEmpty(),o=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||o)&&(u+=" (found",s&&(u+=` in field ${r}`),o&&(u+=` in document ${i}`),u+=")"),new q(O.INVALID_ARGUMENT,c+n+u)}function MI(n,e){return n.some(t=>t.isEqual(e))}var Jo=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new We(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Bl(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Tg("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Bl=class extends Jo{data(){return super.data()}};function Tg(n,e){return typeof e=="string"?bg(n,e):e instanceof Wi?e._internalPath:e._delegate._internalPath}function Ag(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new q(O.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var ql=class{convertValue(e,t="none"){switch(kn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return fe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Ht(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw G()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Ur(e,(i,s)=>{r[i]=this.convertValue(s,t)}),r}convertVectorValue(e){var t,r,i;let s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(o=>fe(o.doubleValue));return new Qi(s)}convertGeoPoint(e){return new Hi(fe(e.latitude),fe(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Yl(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Ni(e));default:return null}}convertTimestamp(e){let t=Dt(e);return new ye(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=ce.fromString(e);K(Mm(r));let i=new Er(r.get(1),r.get(3)),s=new j(r.popFirst(5));return i.isEqual(t)||ge(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function Sg(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Sn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Yo=class extends Jo{constructor(e,t,r,i,s,o){super(e,t,r,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new yr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Tg("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}},yr=class extends Yo{data(e={}){return super.data(e)}},Xo=class{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Sn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new yr(this._firestore,this._userDataWriter,r.key,r,new Sn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new q(O.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(c=>{let u=new yr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Sn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(c=>s||c.type!==3).map(c=>{let u=new yr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Sn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,f=-1;return c.type!==0&&(h=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),f=o.indexOf(c.doc.key)),{type:FI(c.type),doc:u,oldIndex:h,newIndex:f}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}};function FI(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return G()}}function Rg(n){n=rt(n,We);let e=rt(n.firestore,ft);return kI(ts(e),n._key).then(t=>Cg(e,n,t))}var Ji=class extends ql{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ki(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new We(this.firestore,null,t)}};function gh(n){n=rt(n,Gi);let e=rt(n.firestore,ft),t=ts(e),r=new Ji(e);return Ag(n._query),DI(t,n._query).then(i=>new Xo(e,r,n,i))}function aa(n,e,t){n=rt(n,We);let r=rt(n.firestore,ft),i=Sg(n.converter,e,t);return _h(r,[_g(yg(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,et.none())])}function yh(n){return _h(rt(n.firestore,ft),[new Cr(n._key,et.none())])}function Pg(n,e){let t=rt(n.firestore,ft),r=on(n),i=Sg(n.converter,e);return _h(t,[_g(yg(n.firestore),"addDoc",r._key,i,n.converter!==null,{}).toMutation(r._key,et.exists(!1))]).then(()=>r)}function ca(n,...e){var t,r,i;n=Ke(n);let s={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||Kp(e[o])||(s=e[o],o++);let c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(Kp(e[o])){let p=e[o];e[o]=(t=p.next)===null||t===void 0?void 0:t.bind(p),e[o+1]=(r=p.error)===null||r===void 0?void 0:r.bind(p),e[o+2]=(i=p.complete)===null||i===void 0?void 0:i.bind(p)}let u,h,f;if(n instanceof We)h=rt(n.firestore,ft),f=Xi(n._key.path),u={next:p=>{e[o]&&e[o](Cg(h,n,p))},error:e[o+1],complete:e[o+2]};else{let p=rt(n,Gi);h=rt(p.firestore,ft),f=p._query;let _=new Ji(h);u={next:T=>{e[o]&&e[o](new Xo(h,_,p,T))},error:e[o+1],complete:e[o+2]},Ag(n._query)}return function(_,T,C,S){let A=new zi(S),U=new ji(T,A,C);return _.asyncQueue.enqueueAndForget(async()=>ah(await Go(_),U)),()=>{A.Za(),_.asyncQueue.enqueueAndForget(async()=>ch(await Go(_),U))}}(ts(h),f,c,u)}function _h(n,e){return function(r,i){let s=new tt;return r.asyncQueue.enqueueAndForget(async()=>pI(await lg(r),i,s)),s.promise}(ts(n),e)}function Cg(n,e,t){let r=t.docs.get(e._key),i=new Ji(n);return new Yo(n,i,e._key,r,new Sn(t.hasPendingWrites,t.fromCache),e.converter)}var jl=class{constructor(e){let t;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=UI(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};function kg(n){return new jl(n)}var zl=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Mn.provider,this._offlineComponentProvider={build:t=>new zo(t,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}},Gl=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Mn.provider,this._offlineComponentProvider={build:t=>new Ll(t,e==null?void 0:e.cacheSizeBytes)}}};function UI(n){return new zl(n==null?void 0:n.forceOwnership)}function Dg(){return new Gl}(function(e,t=!0){(function(i){Fr=i})(rr),$t(new it("firestore",(r,{instanceIdentifier:i,options:s})=>{let o=r.getProvider("app").getImmediate(),c=new ft(new iu(r.getProvider("auth-internal")),new cu(r.getProvider("app-check-internal")),function(h,f){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new q(O.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Er(h.options.projectId,f)}(o,i),o);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c},"PUBLIC").setMultipleInstances(!0)),ht(Kf,"4.7.3",e),ht(Kf,"4.7.3","esm2017")})();function ua(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function Kg(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Wg=Kg,Hg=new Rt("auth","Firebase",Kg());var da=new Ut("@firebase/auth");function $I(n,...e){da.logLevel<=X.WARN&&da.warn(`Auth (${rr}): ${n}`,...e)}function ha(n,...e){da.logLevel<=X.ERROR&&da.error(`Auth (${rr}): ${n}`,...e)}function xt(n,...e){throw Fh(n,...e)}function qr(n,...e){return Fh(n,...e)}function Qg(n,e,t){let r=Object.assign(Object.assign({},Wg()),{[e]:t});return new Rt("auth","Firebase",r).create(e,{appName:n.name})}function jr(n){return Qg(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Fh(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Hg.create(n,...e)}function Q(n,e,...t){if(!n)throw Fh(e,...t)}function bt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw ha(e),new Error(e)}function $n(n,e){n||bt(e)}function BI(){return xg()==="http:"||xg()==="https:"}function xg(){var n;return typeof self!="undefined"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function qI(){return typeof navigator!="undefined"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(BI()||Af()||"connection"in navigator)?navigator.onLine:!0}function jI(){if(typeof navigator=="undefined")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var Bn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,$n(t>e,"Short delay should be less than long delay!"),this.isMobile=bf()||Sf()}get(){return qI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function zI(n,e){$n(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var fa=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self!="undefined"&&"fetch"in self)return self.fetch;if(typeof globalThis!="undefined"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch!="undefined")return fetch;bt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self!="undefined"&&"Headers"in self)return self.Headers;if(typeof globalThis!="undefined"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers!="undefined")return Headers;bt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self!="undefined"&&"Response"in self)return self.Response;if(typeof globalThis!="undefined"&&globalThis.Response)return globalThis.Response;if(typeof Response!="undefined")return Response;bt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var GI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var KI=new Bn(3e4,6e4);function Ce(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function ze(n,e,t,r,i={}){return Jg(n,i,async()=>{let s={},o={};r&&(e==="GET"?o=r:s={body:JSON.stringify(r)});let c=Bs(Object.assign({key:n.config.apiKey},o)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let h=Object.assign({method:e,headers:u},s);return Tf()||(h.referrerPolicy="no-referrer"),fa.fetch()(Yg(n,n.config.apiHost,t,c),h)})}async function Jg(n,e,t){n._canInitEmulator=!1;let r=Object.assign(Object.assign({},GI),e);try{let i=new Ih(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let o=await s.json();if("needConfirmation"in o)throw ns(n,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{let c=s.ok?o.errorMessage:o.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw ns(n,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw ns(n,"email-already-in-use",o);if(u==="USER_DISABLED")throw ns(n,"user-disabled",o);let f=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw Qg(n,f,h);xt(n,f)}}catch(i){if(i instanceof Ye)throw i;xt(n,"network-request-failed",{message:String(i)})}}async function Gn(n,e,t,r,i={}){let s=await ze(n,e,t,r,i);return"mfaPendingCredential"in s&&xt(n,"multi-factor-auth-required",{_serverResponse:s}),s}function Yg(n,e,t,r){let i=`${e}${t}?${r}`;return n.config.emulator?zI(n.config,i):`${n.config.apiScheme}://${i}`}function WI(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Ih=class{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(qr(this.auth,"network-request-failed")),KI.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}};function ns(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=qr(n,e,r);return i.customData._tokenResponse=t,i}function Ng(n){return n!==void 0&&n.enterprise!==void 0}var Eh=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return WI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}};async function HI(n,e){return ze(n,"GET","/v2/recaptchaConfig",Ce(n,e))}async function QI(n,e){return ze(n,"POST","/v1/accounts:delete",e)}async function Xg(n,e){return ze(n,"POST","/v1/accounts:lookup",e)}function rs(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Zg(n,e=!1){let t=Ke(n),r=await t.getIdToken(e),i=Uh(r);Q(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,o=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:rs(vh(i.auth_time)),issuedAtTime:rs(vh(i.iat)),expirationTime:rs(vh(i.exp)),signInProvider:o||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function vh(n){return Number(n)*1e3}function Uh(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return ha("JWT malformed, contained fewer than 3 sections"),null;try{let i=Rc(t);return i?JSON.parse(i):(ha("Failed to decode base64 JWT payload"),null)}catch(i){return ha("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function Og(n){let e=Uh(n);return Q(e,"internal-error"),Q(typeof e.exp!="undefined","internal-error"),Q(typeof e.iat!="undefined","internal-error"),Number(e.exp)-Number(e.iat)}async function ss(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Ye&&JI(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function JI({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var bh=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var os=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=rs(this.lastLoginAt),this.creationTime=rs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function pa(n){var e;let t=n.auth,r=await n.getIdToken(),i=await ss(n,Xg(t,{idToken:r}));Q(i==null?void 0:i.users.length,t,"internal-error");let s=i.users[0];n._notifyReloadListener(s);let o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?ty(s.providerUserInfo):[],c=YI(n.providerData,o),u=n.isAnonymous,h=!(n.email&&s.passwordHash)&&!(c!=null&&c.length),f=u?h:!1,p={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new os(s.createdAt,s.lastLoginAt),isAnonymous:f};Object.assign(n,p)}async function ey(n){let e=Ke(n);await pa(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function YI(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function ty(n){return n.map(e=>{var{providerId:t}=e,r=ua(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}async function XI(n,e){let t=await Jg(n,{},async()=>{let r=Bs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,o=Yg(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();return c["Content-Type"]="application/x-www-form-urlencoded",fa.fetch()(o,{method:"POST",headers:c,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function ZI(n,e){return ze(n,"POST","/v2/accounts:revokeToken",Ce(n,e))}var is=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){Q(e.idToken,"internal-error"),Q(typeof e.idToken!="undefined","internal-error"),Q(typeof e.refreshToken!="undefined","internal-error");let t="expiresIn"in e&&typeof e.expiresIn!="undefined"?Number(e.expiresIn):Og(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){Q(e.length!==0,"internal-error");let t=Og(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(Q(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await XI(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,o=new n;return r&&(Q(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),i&&(Q(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(Q(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return bt("not implemented")}};function an(n,e){Q(typeof n=="string"||typeof n=="undefined","internal-error",{appName:e})}var Gr=class n{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=ua(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new bh(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new os(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await ss(this,this.stsTokenManager.getToken(this.auth,e));return Q(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Zg(this,e)}reload(){return ey(this)}_assign(e){this!==e&&(Q(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){Q(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await pa(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Bt(this.auth.app))return Promise.reject(jr(this.auth));let e=await this.getIdToken();return await ss(this,QI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,o,c,u,h,f;let p=(r=t.displayName)!==null&&r!==void 0?r:void 0,_=(i=t.email)!==null&&i!==void 0?i:void 0,T=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,C=(o=t.photoURL)!==null&&o!==void 0?o:void 0,S=(c=t.tenantId)!==null&&c!==void 0?c:void 0,A=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,U=(h=t.createdAt)!==null&&h!==void 0?h:void 0,V=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:M,emailVerified:F,isAnonymous:P,providerData:D,stsTokenManager:I}=t;Q(M&&I,e,"internal-error");let g=is.fromJSON(this.name,I);Q(typeof M=="string",e,"internal-error"),an(p,e.name),an(_,e.name),Q(typeof F=="boolean",e,"internal-error"),Q(typeof P=="boolean",e,"internal-error"),an(T,e.name),an(C,e.name),an(S,e.name),an(A,e.name),an(U,e.name),an(V,e.name);let v=new n({uid:M,auth:e,email:_,emailVerified:F,displayName:p,isAnonymous:P,photoURL:C,phoneNumber:T,tenantId:S,stsTokenManager:g,createdAt:U,lastLoginAt:V});return D&&Array.isArray(D)&&(v.providerData=D.map(y=>Object.assign({},y))),A&&(v._redirectEventId=A),v}static async _fromIdTokenResponse(e,t,r=!1){let i=new is;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await pa(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];Q(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?ty(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),c=new is;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:o}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new os(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(u,h),u}};var Vg=new Map;function Un(n){$n(n instanceof Function,"Expected a class definition");let e=Vg.get(n);return e?($n(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Vg.set(n,e),e)}var ma=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};ma.type="NONE";var Th=ma;function wh(n,e,t){return`firebase:${n}:${e}:${t}`}var ga=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=wh(this.userKey,i.apiKey,s),this.fullPersistenceKey=wh("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);return e?Gr._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Un(Th),e,r);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||Un(Th),o=wh(r,e.config.apiKey,e.name),c=null;for(let h of t)try{let f=await h._get(o);if(f){let p=Gr._fromJSON(e,f);h!==s&&(c=p),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(o,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(o)}catch{}})),new n(s,e,r))}};function Lg(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ny(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(eE(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(iy(e))return"Blackberry";if(sy(e))return"Webos";if(tE(e))return"Safari";if((e.includes("chrome/")||nE(e))&&!e.includes("edge/"))return"Chrome";if(ry(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function eE(n=Te()){return/firefox\//i.test(n)}function tE(n=Te()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function nE(n=Te()){return/crios\//i.test(n)}function ny(n=Te()){return/iemobile/i.test(n)}function ry(n=Te()){return/android/i.test(n)}function iy(n=Te()){return/blackberry/i.test(n)}function sy(n=Te()){return/webos/i.test(n)}function rE(n=Te()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function iE(){return Rf()&&document.documentMode===10}function sE(n=Te()){return rE(n)||ry(n)||sy(n)||iy(n)||/windows phone/i.test(n)||ny(n)}function oy(n,e=[]){let t;switch(n){case"Browser":t=Lg(Te());break;case"Worker":t=`${Lg(Te())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${rr}/${r}`}var Ah=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((o,c)=>{try{let u=e(s);o(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}};async function oE(n,e={}){return ze(n,"GET","/v2/passwordPolicy",Ce(n,e))}var aE=6,Sh=class{constructor(e){var t,r,i,s;let o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:aE,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,o,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(r=u.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var Rh=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ya(this),this.idTokenSubscription=new ya(this),this.beforeStateQueue=new Ah(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Hg,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Un(t)),this._initializationPromise=this.queue(async()=>{var r,i;if(!this._deleted&&(this.persistenceManager=await ga.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Xg(this,{idToken:e}),r=await Gr._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Bt(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i==null?void 0:i._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&(u!=null&&u.user)&&(i=u.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return Q(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await pa(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=jI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Bt(this.app))return Promise.reject(jr(this));let t=e?Ke(e):null;return t&&Q(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&Q(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Bt(this.app)?Promise.reject(jr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Bt(this.app)?Promise.reject(jr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Un(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await oE(this),t=new Sh(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Rt("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await ZI(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Un(e)||this._popupRedirectResolver;Q(t,this,"argument-error"),this.redirectPersistenceManager=await ga.create(this,[Un(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(Q(c,this,"internal-error"),c.then(()=>{o||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Q(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=oy(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&$I(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}};function ka(n){return Ke(n)}var ya=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Cf(t=>this.observer=t)}get next(){return Q(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var $h={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function cE(n){$h=n}function uE(n){return $h.loadJS(n)}function lE(){return $h.recaptchaEnterpriseScript}function hE(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var dE="recaptcha-enterprise",fE="NO_RECAPTCHA",Ph=class{constructor(e){this.type=dE,this.auth=ka(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,c)=>{HI(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new Eh(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,o(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,o,c){let u=window.grecaptcha;Ng(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{o(h)}).catch(()=>{o(fE)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((s,o)=>{r(this.auth).then(c=>{if(!t&&Ng(window.grecaptcha))i(c,s,o);else{if(typeof window=="undefined"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=lE();u.length!==0&&(u+=c),uE(u).then(()=>{i(c,s,o)}).catch(h=>{o(h)})}}).catch(c=>{o(c)})})}};async function Mg(n,e,t,r=!1){let i=new Ph(n),s;try{s=await i.verify(t)}catch{s=await i.verify(t,!0)}let o=Object.assign({},e);return r?Object.assign(o,{captchaResp:s}):Object.assign(o,{captchaResponse:s}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function Fg(n,e,t,r){var i;if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Mg(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await Mg(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(s)})}function Da(n,e){let t=zs(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(Ft(s,e!=null?e:{}))return i;xt(i,"already-initialized")}return t.initialize({options:e})}function pE(n,e){let t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(Un);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function xa(n,e,t){let r=ka(n);Q(r._canInitEmulator,r,"emulator-config-failed"),Q(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let i=!!(t!=null&&t.disableWarnings),s=ay(e),{host:o,port:c}=mE(e),u=c===null?"":`:${c}`;r.config.emulator={url:`${s}//${o}${u}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})}),i||gE()}function ay(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function mE(n){let e=ay(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let s=i[1];return{host:s,port:Ug(r.substr(s.length+1))}}else{let[s,o]=r.split(":");return{host:s,port:Ug(o)}}}function Ug(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function gE(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console!="undefined"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window!="undefined"&&typeof document!="undefined"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var qn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return bt("not implemented")}_getIdTokenResponse(e){return bt("not implemented")}_linkToIdToken(e,t){return bt("not implemented")}_getReauthenticationResolver(e){return bt("not implemented")}};async function yE(n,e){return ze(n,"POST","/v1/accounts:signUp",e)}async function _E(n,e){return Gn(n,"POST","/v1/accounts:signInWithPassword",Ce(n,e))}async function vE(n,e){return Gn(n,"POST","/v1/accounts:signInWithEmailLink",Ce(n,e))}async function wE(n,e){return Gn(n,"POST","/v1/accounts:signInWithEmailLink",Ce(n,e))}var as=class n extends qn{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Fg(e,t,"signInWithPassword",_E);case"emailLink":return vE(e,{email:this._email,oobCode:this._password});default:xt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Fg(e,r,"signUpPassword",yE);case"emailLink":return wE(e,{idToken:t,email:this._email,oobCode:this._password});default:xt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function zr(n,e){return Gn(n,"POST","/v1/accounts:signInWithIdp",Ce(n,e))}var IE="http://localhost",jn=class n extends qn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):xt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=ua(t,["providerId","signInMethod"]);if(!r||!i)return null;let o=new n(r,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return zr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,zr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,zr(e,t)}buildRequest(){let e={requestUri:IE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Bs(t)}return e}};async function EE(n,e){return ze(n,"POST","/v1/accounts:sendVerificationCode",Ce(n,e))}async function bE(n,e){return Gn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ce(n,e))}async function TE(n,e){let t=await Gn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ce(n,e));if(t.temporaryProof)throw ns(n,"account-exists-with-different-credential",t);return t}var AE={USER_NOT_FOUND:"user-not-found"};async function SE(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return Gn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ce(n,t),AE)}var cs=class n extends qn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return bE(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return TE(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return SE(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};function RE(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function PE(n){let e=tr(nr(n)).link,t=e?tr(nr(e)).deep_link_id:null,r=tr(nr(n)).deep_link_id;return(r?tr(nr(r)).link:null)||r||t||e||n}var _a=class n{constructor(e){var t,r,i,s,o,c;let u=tr(nr(e)),h=(t=u.apiKey)!==null&&t!==void 0?t:null,f=(r=u.oobCode)!==null&&r!==void 0?r:null,p=RE((i=u.mode)!==null&&i!==void 0?i:null);Q(h&&f&&p,"argument-error"),this.apiKey=h,this.operation=p,this.code=f,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=u.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=PE(e);try{return new n(t)}catch{return null}}};var Kr=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return as._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=_a.parseLink(t);return Q(r,"argument-error"),as._fromEmailAndCode(e,r.code,r.tenantId)}};Kr.PROVIDER_ID="password";Kr.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Kr.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var Ch=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var Wr=class extends Ch{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var us=class n extends Wr{constructor(){super("facebook.com")}static credential(e){return jn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};us.FACEBOOK_SIGN_IN_METHOD="facebook.com";us.PROVIDER_ID="facebook.com";var ls=class n extends Wr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return jn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};ls.GOOGLE_SIGN_IN_METHOD="google.com";ls.PROVIDER_ID="google.com";var hs=class n extends Wr{constructor(){super("github.com")}static credential(e){return jn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};hs.GITHUB_SIGN_IN_METHOD="github.com";hs.PROVIDER_ID="github.com";var ds=class n extends Wr{constructor(){super("twitter.com")}static credential(e,t){return jn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};ds.TWITTER_SIGN_IN_METHOD="twitter.com";ds.PROVIDER_ID="twitter.com";var fs=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await Gr._fromIdTokenResponse(e,r,i),o=$g(r);return new n({user:s,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=$g(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function $g(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var kh=class n extends Ye{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function cy(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?kh._fromErrorAndOperation(n,s,e,r):s})}async function CE(n,e,t=!1){let r=await ss(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return fs._forOperation(n,"link",r)}async function kE(n,e,t=!1){let{auth:r}=n;if(Bt(r.app))return Promise.reject(jr(r));let i="reauthenticate";try{let s=await ss(n,cy(r,i,e,n),t);Q(s.idToken,r,"internal-error");let o=Uh(s.idToken);Q(o,r,"internal-error");let{sub:c}=o;return Q(n.uid===c,r,"user-mismatch"),fs._forOperation(n,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&xt(r,"user-mismatch"),s}}async function DE(n,e,t=!1){if(Bt(n.app))return Promise.reject(jr(n));let r="signIn",i=await cy(n,r,e),s=await fs._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}function Bh(n,e,t,r){return Ke(n).onAuthStateChanged(e,t,r)}function xE(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:start",Ce(n,e))}function NE(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ce(n,e))}function OE(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:start",Ce(n,e))}function VE(n,e){return ze(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ce(n,e))}var va="__sak";var wa=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(va,"1"),this.storage.removeItem(va),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var LE=1e3,ME=10,Ia=class extends wa{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=sE(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},s=this.storage.getItem(r);iE()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,ME):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},LE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Ia.type="LOCAL";var Na=Ia;var Dh=class extends wa{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Dh.type="SESSION";function FE(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Ea=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(o).map(async h=>h(t.origin,s)),u=await FE(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Ea.receivers=[];function uy(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var xh=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel!="undefined"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((c,u)=>{let h=uy("",20);i.port1.start();let f=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:i,onMessage(p){let _=p;if(_.data.eventId===h)switch(_.data.status){case"ack":clearTimeout(f),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(_.data.response);break;default:clearTimeout(f),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function Bg(){return window}function ly(){return typeof Bg().WorkerGlobalScope!="undefined"&&typeof Bg().importScripts=="function"}async function UE(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function $E(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function BE(){return ly()?self:null}var hy="firebaseLocalStorageDb",qE=1,ba="firebaseLocalStorage",dy="fbase_key",zn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Oa(n,e){return n.transaction([ba],e?"readwrite":"readonly").objectStore(ba)}function jE(){let n=indexedDB.deleteDatabase(hy);return new zn(n).toPromise()}function Nh(){let n=indexedDB.open(hy,qE);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(ba,{keyPath:dy})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(ba)?e(r):(r.close(),await jE(),e(await Nh()))})})}async function qg(n,e,t){let r=Oa(n,!0).put({[dy]:e,value:t});return new zn(r).toPromise()}async function zE(n,e){let t=Oa(n,!1).get(e),r=await new zn(t).toPromise();return r===void 0?null:r.value}function jg(n,e){let t=Oa(n,!0).delete(e);return new zn(t).toPromise()}var GE=800,KE=3,Ta=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Nh(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>KE)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return ly()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ea._getInstance(BE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await UE(),!this.activeServiceWorker)return;this.sender=new xh(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||$E()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Nh();return await qg(e,va,"1"),await jg(e,va),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>qg(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>zE(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>jg(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=Oa(i,!1).getAll();return new zn(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),GE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Ta.type="LOCAL";var Va=Ta;function WE(n,e){return ze(n,"POST","/v2/accounts/mfaSignIn:start",Ce(n,e))}function HE(n,e){return ze(n,"POST","/v2/accounts/mfaSignIn:finalize",Ce(n,e))}function QE(n,e){return ze(n,"POST","/v2/accounts/mfaSignIn:finalize",Ce(n,e))}var ZT=hE("rcb"),e0=new Bn(3e4,6e4);var JE="recaptcha";async function YE(n,e,t){var r;let i=await t.verify();try{Q(typeof i=="string",n,"argument-error"),Q(t.type===JE,n,"argument-error");let s;if(typeof e=="string"?s={phoneNumber:e}:s=e,"session"in s){let o=s.session;if("phoneNumber"in s)return Q(o.type==="enroll",n,"internal-error"),(await xE(n,{idToken:o.credential,phoneEnrollmentInfo:{phoneNumber:s.phoneNumber,recaptchaToken:i}})).phoneSessionInfo.sessionInfo;{Q(o.type==="signin",n,"internal-error");let c=((r=s.multiFactorHint)===null||r===void 0?void 0:r.uid)||s.multiFactorUid;return Q(c,n,"missing-multi-factor-info"),(await WE(n,{mfaPendingCredential:o.credential,mfaEnrollmentId:c,phoneSignInInfo:{recaptchaToken:i}})).phoneResponseInfo.sessionInfo}}else{let{sessionInfo:o}=await EE(n,{phoneNumber:s.phoneNumber,recaptchaToken:i});return o}}finally{t._reset()}}var ps=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=ka(e)}verifyPhoneNumber(e,t){return YE(this.auth,e,Ke(t))}static credential(e,t){return cs._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?cs._fromTokenResponse(t,r):null}};ps.PROVIDER_ID="phone";ps.PHONE_SIGN_IN_METHOD="phone";var ms=class extends qn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return zr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return zr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return zr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function XE(n){return DE(n.auth,new ms(n),n.bypassAuthState)}function ZE(n){let{auth:e,user:t}=n;return Q(t,e,"internal-error"),kE(t,new ms(n),n.bypassAuthState)}async function eb(n){let{auth:e,user:t}=n;return Q(t,e,"internal-error"),CE(t,new ms(n),n.bypassAuthState)}var Oh=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return XE;case"linkViaPopup":case"linkViaRedirect":return eb;case"reauthViaPopup":case"reauthViaRedirect":return ZE;default:xt(this.auth,"internal-error")}}resolve(e){$n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){$n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var tb=new Bn(2e3,1e4);var Vh=class n extends Oh{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return Q(e,this.auth,"internal-error"),e}async onExecution(){$n(this.filter.length===1,"Popup operations only handle one event");let e=uy();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(qr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(qr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(qr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,tb.get())};e()}};Vh.currentPopupAction=null;var t0=10*60*1e3;var n0=new Bn(3e4,6e4);var r0=new Bn(5e3,15e3);var i0=encodeURIComponent("fac");var Aa=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return bt("unexpected MultiFactorSessionType")}}},Lh=class n extends Aa{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return NE(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return HE(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Sa=class{constructor(){}static assertion(e){return Lh._fromCredential(e)}};Sa.FACTOR_ID="phone";var Ra=class{static assertionForEnrollment(e,t){return Pa._fromSecret(e,t)}static assertionForSignIn(e,t){return Pa._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;Q(typeof((t=r.user)===null||t===void 0?void 0:t.auth)!="undefined","internal-error");let i=await OE(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return Ca._fromStartTotpMfaEnrollmentResponse(i,r.user.auth)}};Ra.FACTOR_ID="totp";var Pa=class n extends Aa{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return Q(typeof this.secret!="undefined",e,"argument-error"),VE(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){Q(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return QE(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Ca=class n{constructor(e,t,r,i,s,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var r;let i=!1;return(la(e)||la(t))&&(i=!0),i&&(la(e)&&(e=((r=this.auth.currentUser)===null||r===void 0?void 0:r.email)||"unknownuser"),la(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function la(n){return typeof n=="undefined"||(n==null?void 0:n.length)===0}var zg="@firebase/auth",Gg="1.7.9";var Mh=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){Q(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function nb(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function rb(n){$t(new it("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;Q(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:oy(n)},h=new Rh(r,i,s,u);return pE(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),$t(new it("auth-internal",e=>{let t=ka(e.getProvider("auth").getImmediate());return(r=>new Mh(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),ht(zg,Gg,nb(n)),ht(zg,Gg,"esm2017")}var ib=5*60,s0=If("authIdTokenMaxAge")||ib;function sb(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}cE({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=qr("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",sb().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});rb("Browser");var cb="firebase",ub="10.14.1";ht(cb,ub,"app");var qh={apiKey:"AIzaSyAgzT_36UFR7apvEcqCdTqubEPnCdzxQVM",authDomain:"hussain-protein.firebaseapp.com",projectId:"hussain-protein",storageBucket:"hussain-protein.firebasestorage.app",messagingSenderId:"587101106932",appId:"1:587101106932:web:79056e85832ad9680b24a1"};mt();mt();function lb(n){n.CapacitorUtils.Synapse=new Proxy({},{get(e,t){return new Proxy({},{get(r,i){return(s,o,c)=>{let u=n.Capacitor.Plugins[t];if(u===void 0){c(new Error(`Capacitor plugin ${t} not found`));return}if(typeof u[i]!="function"){c(new Error(`Method ${i} not found in Capacitor plugin ${t}`));return}(async()=>{try{let h=await u[i](s);o(h)}catch(h){c(h)}})()}}})}})}function hb(n){n.CapacitorUtils.Synapse=new Proxy({},{get(e,t){return n.cordova.plugins[t]}})}function fy(n=!1){typeof window>"u"||(window.CapacitorUtils=window.CapacitorUtils||{},window.Capacitor!==void 0&&!n?lb(window):window.cordova!==void 0&&hb(window))}zh();var fb=lt("Filesystem",{web:()=>Promise.resolve().then(()=>(gy(),my)).then(n=>new n.FilesystemWeb)});fy();mt();var pb=lt("Share",{web:()=>Promise.resolve().then(()=>(_y(),yy)).then(n=>new n.ShareWeb)});typeof window!="undefined"&&(window.NL_OS||location.port==="53917")&&!window.hpDesktop&&(window.hpDesktop={host:""});if(typeof window!="undefined"&&window.hpDesktop){let n=document.createElement("style");n.textContent=".wrap{max-width:820px!important}",document.head.appendChild(n)}var vy=new URLSearchParams(location.search).has("emu")||(()=>{try{return localStorage.getItem("hp-emu")==="1"}catch{return!1}})();if(vy)try{localStorage.setItem("hp-emu","1")}catch{}var wy=zc(qh),Wh=Da(wy,{persistence:[Va,Na]}),Ge=pg(wy,{localCache:kg({tabManager:Dg()})}),mb=Da(zc(qh,"vault"),{persistence:[Va,Na]});vy&&(xa(Wh,"http://127.0.0.1:9099",{disableWarnings:!0}),xa(mb,"http://127.0.0.1:9099",{disableWarnings:!0}),fg(Ge,"127.0.0.1",8080));var gb="kherasuch@gmail.com",Iy=n=>n===gb||/@(main|server)\.hussainprotein\.app$/.test(n||"")||!!n&&!/\.hussainprotein\.app$/.test(n);var Ey="hp-pending",yb=new Set,by=()=>{try{return parseInt(localStorage.getItem(Ey)||"0",10)||0}catch{return 0}},_b=n=>{try{localStorage.setItem(Ey,String(Math.max(0,n)))}catch{}yb.forEach(e=>e(by()))};var Kh=!1,vb=async()=>{if(!Kh){Kh=!0;try{await mg(Ge),_b(0)}catch{}finally{Kh=!1}}};by()>0&&vb();var Fa=/[ً-ٰٟـ]/g,Ty={\u0633\u0631\u06AF\u0648\u062F\u06BE\u0627:"Sargodha",\u0686\u06A9\u0648\u0627\u0644:"Chakwal",\u0631\u0627\u0648\u0644\u067E\u0646\u0688\u06CC:"Rawalpindi",\u0645\u06CC\u0627\u0646\u0648\u0627\u0644\u06CC:"Mianwali","\u0641\u06CC\u0635\u0644 \u0622\u0628\u0627\u062F":"Faisalabad",\u0641\u06CC\u0635\u0644\u0622\u0628\u0627\u062F:"Faisalabad",\u062C\u06C1\u0644\u0645:"Jhelum",\u0644\u0627\u06C1\u0648\u0631:"Lahore",\u06A9\u06C1\u0648\u0679\u06C1:"Kahuta","\u0644\u0648\u0626\u06CC\u0631 \u062F\u06CC\u0631":"Lower Dir","\u0644\u0648\u0626\u0631 \u062F\u06CC\u0631":"Lower Dir",\u0645\u0631\u062F\u0627\u0646:"Mardan",\u06AF\u062C\u0631\u0627\u0646\u0648\u0627\u0644\u06C1:"Gujranwala",\u06AF\u0648\u062C\u0631\u0627\u0646\u0648\u0627\u0644\u06C1:"Gujranwala",\u06AF\u0648\u062C\u0631\u0627\u0646\u0648\u0644\u06C1:"Gujranwala",\u06AF\u062C\u0631\u0627\u0646\u0648\u0644\u06C1:"Gujranwala",\u06AF\u062C\u0631\u0627\u062A:"Gujrat",\u0645\u0644\u062A\u0627\u0646:"Multan",\u0633\u0627\u06C1\u06CC\u0648\u0627\u0644:"Sahiwal",\u0627\u0648\u06A9\u0627\u0691\u06C1:"Okara",\u0628\u06C1\u0627\u0648\u0644\u067E\u0648\u0631:"Bahawalpur",\u067E\u0634\u0627\u0648\u0631:"Peshawar",\u0627\u0679\u06A9:"Attock",\u062E\u0648\u0634\u0627\u0628:"Khushab",\u0628\u06BE\u06A9\u0631:"Bhakkar","\u0688\u06CC \u062C\u06CC \u062E\u0627\u0646":"DG Khan","\u0631\u062D\u06CC\u0645 \u06CC\u0627\u0631 \u062E\u0627\u0646":"Rahim Yar Khan",\u0633\u06CC\u0627\u0644\u06A9\u0648\u0679:"Sialkot",\u0634\u06CC\u062E\u0648\u067E\u0648\u0631\u06C1:"Sheikhupura",\u0642\u0635\u0648\u0631:"Kasur",\u062C\u06BE\u0646\u06AF:"Jhang",\u0633\u0648\u0627\u062A:"Swat","\u0627\u06CC\u0628\u0679 \u0622\u0628\u0627\u062F":"Abbottabad",\u0645\u0627\u0646\u0633\u06C1\u0631\u06C1:"Mansehra",\u06A9\u0648\u06C1\u0627\u0679:"Kohat",\u0686\u0627\u0631\u0633\u062F\u06C1:"Charsadda",\u0646\u0648\u0634\u06C1\u0631\u06C1:"Nowshera",\u0635\u0648\u0627\u0628\u06CC:"Swabi",\u06A9\u0631\u0627\u0686\u06CC:"Karachi",\u062D\u06CC\u062F\u0631\u0622\u0628\u0627\u062F:"Hyderabad","\u0627\u0633\u0644\u0627\u0645 \u0622\u0628\u0627\u062F":"Islamabad","\u0645\u0646\u0688\u06CC \u0628\u06C1\u0627\u0624\u0627\u0644\u062F\u06CC\u0646":"Mandi Bahauddin","\u0645\u0646\u0688\u06CC \u0628\u06C1\u0627\u0627\u0644\u062F\u06CC\u0646":"Mandi Bahauddin"},Ry=n=>n.replace(Fa,"").replace(/ھ/g,"\u06C1").replace(/\s+/g,""),wb=Object.keys(Ty).map(n=>[Ry(n),Ty[n]]).sort((n,e)=>e[0].length-n[0].length),Ib={Fsd:"Faisalabad",Srg:"Sargodha",Guj:"Gujranwala",Swl:"Sahiwal",Mul:"Multan",Ryk:"Rahim Yar Khan",Kri:"Karachi",Rwp:"Rawalpindi",Lhr:"Lahore",Isb:"Islamabad",Pwr:"Peshawar",Hyd:"Hyderabad"},Eb={Gujrawala:"Gujranwala","Rahim Yar Khan":"Rahim Yar Khan"},bb={\u062C\u0646\u0648\u0631\u06CC:1,\u0641\u0631\u0648\u0631\u06CC:2,\u0645\u0627\u0631\u0686:3,\u0627\u067E\u0631\u06CC\u0644:4,\u0645\u0626\u06CC:5,\u062C\u0648\u0646:6,\u062C\u0648\u0644\u0627\u0626\u06CC:7,\u0627\u06AF\u0633\u062A:8,\u0633\u062A\u0645\u0628\u0631:9,\u0627\u06A9\u062A\u0648\u0628\u0631:10,\u0646\u0648\u0645\u0628\u0631:11,\u062F\u0633\u0645\u0628\u0631:12};function Kn(n){n=n.replace(Fa,"").replace(/[*●~:"]/g," ").replace(/\s+/g," ").trim();let e=Ry(n);for(let[t,r]of wb)if(e.includes(t))return r;return n.replace(/\s*برائلر.*$/,"").trim()||n}function Ay(n,e){let t=Tb(n,e);if(t===e)return e;let r=new Date(t+"T12:00:00");return isNaN(r)||r.toISOString().slice(0,10)!==t||e&&Math.abs(r-new Date(e+"T12:00:00"))>3*864e5?e:t}function Tb(n,e){let t=n.slice(0,80),r=t.match(/(?<!\d)(\d{1,2})\/(\d{1,2})\/(20\d\d)/);return r||(r=t.match(/(?<![\d.])(\d{1,2})[.\-](\d{1,2})[.\-](?:[؀-ۿ]+-)?(20\d\d)/),r)?r[3]+"-"+r[2].padStart(2,"0")+"-"+r[1].padStart(2,"0"):(r=t.replace(Fa,"").match(/(\d{1,2})\s*(جنوری|فروری|مارچ|اپریل|مئی|جون|جولائی|اگست|ستمبر|اکتوبر|نومبر|دسمبر)\s*(20\d\d)/),r?r[3]+"-"+String(bb[r[2]]).padStart(2,"0")+"-"+r[1].padStart(2,"0"):e)}function Sy(n,e,t){let r=n.replace(Fa,""),i=(c,u,h)=>{let f=t[e]=t[e]||{};f[c]=f[c]||{},f[c][u]==null&&(f[c][u]=h)};if(/مزدا\s*لوڈنگ/.test(r)){for(let c of r.matchAll(/(?:🐓\s*\*|\*\s*●\s*)([^*\n]+?)\*\s*(\d{3})/g))i("b",Kn(c[1])+" Mazda",+c[2]);return}for(let c of r.matchAll(/\*\s*(Mandi Bahauddin|[A-Z][a-z]+(?: [A-Z][a-z]+)*)\s*\*\s*\n\s*\*Broiler\*[\s\S]{0,120}?Rate\*?\s*=\s*\*?\s*❤?\s*(\d{3})/g))i("b",c[1],+c[2]);if(/Broiler Farmer'?s? Association/i.test(r)){let c=r.match(/\*?\s*([A-Z][a-z]+(?: [A-Z][a-z]+)*) Broiler\s*\n(?:\s*[A-Za-z]+\s*\n)?[\s*]*(\d{3})(?!\d)/);c&&i("b",c[1],+c[2])}for(let c of r.matchAll(/Today\s+([A-Z][a-z]+(?: [A-Z][a-z]+)*)\s+Broiler\s*\n?\s*Announcement:\s*\**\s*(\d{3})/g))i("b",c[1],+c[2]);{let c=r.match(/ضلع\s*([؀-ۿ ]+?)\s*\*?\s*\n[\s\S]{0,120}?فارم\s*اناؤ?و?نسمنٹ\s*\n?[\s*]*(\d{3})/);c&&i("b",Kn(c[1].trim()),+c[2])}for(let c of r.matchAll(/([؀-ۿ]+)\s*فارم\s*برائلر\s*ریٹ\s*=?\s*(\d{3})/g))i("b",Kn(c[1]),+c[2]);for(let c of r.matchAll(/(\d{3})[\s❤\uFE0F]*([؀-ۿ][؀-ۿ ]*?)\s*فارم\s*ریٹ/g))i("b",Kn(c[2].trim()),+c[1]);for(let c of r.matchAll(/میاں برہان صاحب\*?\s*(\d{3})\s*>\s*\d{3}\s*(?:بڑا|موٹا)\s*مال\s*(?:\d{3}\s*-\s*)?(\d{3})\s*چھوٹا\s*مال/g))i("b","Lahore Mandi Small",+c[2]),i("o","Lahore Mandi Small",+c[1]);for(let c of r.matchAll(/●\s*([^\n●]*?)\s*برائلر\s*(?:انا[ؤو]نسمنٹ|فارم نرخ)\s*[:~]?\s*\*?\s*[:~]?\s*"?\s*(\d{3})/g))i("b",Kn(c[1]),+c[2]);let s=r.match(/Lahore Farm Rate:\D{0,6}(\d{3})/);s&&i("b","Lahore",+s[1]);let o=(c,u,h)=>{h&&(i("b",c,+h),u&&i("o",c,+u))};for(let c of r.matchAll(/●\s*(Fsd|Srg|Guj|Swl|Mul|Ryk|Kri|Rwp|Lhr|Isb|Pwr|Hyd):\s*\*?\s*(\d{3})(?:\s*\((\d{3})\)\s*(\d{3})?)?/g))i("b",Ib[c[1]],+c[2]),c[1]==="Rwp"&&c[3]&&o("Rawalpindi Mandi",c[3],c[4]||c[3]);for(let c of r.matchAll(/●\s*(Toll?inton|Sheran'?\s?wala)\s*Mandi:\s*\*?\s*(\d{3})(?:\s*(?:➤|=>|>|-|–)\s*(\d{3}))?/gi))o(/^t/i.test(c[1])?"Tollinton Mandi":"Sheranwala Mandi",c[3]?c[2]:null,c[3]||c[2]);{let c=r.match(/([^\n●*]+?)\s*برائلر\s*منڈی\s*اوپن\s*[:؛;]?\s*\*?\s*(\d{3,5})/);if(c){let u=A=>A>2e3?Math.round(A/40):A,h=Kn(c[1])+" Mandi",f=+c[2],p=r.slice(c.index),_=p.match(/چھوٹا\s*مال\s*منڈی\s*سیل\s*[:؛;]?\s*\*?\s*(\d{3,5})/);_&&(p=p.replace(_[0],""));let T=p.match(/لیس[^\d\n]{0,15}?(\d{2,5})/),C=p.match(/منڈی\s*سیل\s*[:؛;]?\s*\*?\s*(\d{3,5})/),S=C?+C[1]:T?f-+T[1]:null;S&&(i("b",h,u(S)),i("o",h,u(f))),_&&(i("b",h+" Small",u(+_[1])),i("o",h+" Small",u(f)))}}for(let c of r.matchAll(/🐓\s*\*([^*\n]+)\*\s*(\d{3})(?:\s*\((\d{3})\)\s*(\d{3})(?:\s*(?:➤|=>|>|-|–)\s*(\d{3}))?)?/g)){let u=Kn(c[1]);i("b",u,+c[2]),c[3]&&o(u+" Mandi",c[3],c[5]||c[4])}if(s=r.match(/Sel Rate\s*=\D{0,6}(\d{2,3}(?:\.\d+)?)/),s&&i("c","Day Old Chicks",+s[1]),/chick|چوز/i.test(r)){for(let c of r.matchAll(/🐥\s*\*([A-Z][A-Z ]+?)\*\s*([\d.]+)/g)){let u=+c[2];if(u>10&&u<300){let h=c[1].trim().toLowerCase().replace(/\b\w/g,f=>f.toUpperCase());i("c",Eb[h]||h,u)}}for(let c of r.matchAll(/●\s*\*?([A-Z][a-z]+(?: [A-Z][a-z]+)*):\*?\s*([\d.]+)/g)){let u=+c[2];u>10&&u<300&&i("c",c[1],u)}}}function Py(n,e){let t={},r=/^\[?(\d{1,2})\/(\d{1,2})\/(20\d\d),? \d{1,2}:\d\d(?::\d\d)?\s?(?:[ap]\.?m\.?|[AP]M)?\]? (?:- )?/gm,i=[...n.matchAll(r)];return i.length?(i.forEach((s,o)=>{let c=n.slice(s.index+s[0].length,o+1<i.length?i[o+1].index:n.length),u=s[3]+"-"+s[2].padStart(2,"0")+"-"+s[1].padStart(2,"0");Sy(c,Ay(c.replace(/^[^:]{0,40}:\s*/,""),u),t)}),t):(Sy(n,Ay(n,e),t),t)}var W=n=>document.querySelector(n),me=n=>String(n==null?"":n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Yr=n=>n==null?"...":(Math.round(n*100)/100).toLocaleString("en-US",{maximumFractionDigits:2}),le=n=>n==null?"...":Math.round(n).toLocaleString("en-US"),He=n=>n.slice(8)+"/"+n.slice(5,7)+"/"+n.slice(2,4),Wn=n=>n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0"),un=()=>Wn(new Date),Ab=n=>/[؀-ۿ]/.test(n),cn=n=>Ab(n)?`<span class="ur">${me(n)}</span>`:me(n),Sb=n=>Object.values(n).reduce((e,t)=>e+Object.keys(t.b||{}).length+Object.keys(t.c||{}).length,0),Ny={},Qr={},pt={},re={},Ot="",Oy="",Yh="b",Ga={wx:{},news:[]},Xh={},ne={get(n,e){try{let t=localStorage.getItem("hp-rates-"+n);return t?JSON.parse(t):e}catch{return e}},set(n,e){try{localStorage.setItem("hp-rates-"+n,JSON.stringify(e))}catch{}}};function Vy(){re={};for(let n of[Ny,Qr])for(let e in n)for(let t of["b","c","o"])for(let r in n[e][t]||{}){let i=re[e]=re[e]||{b:{},c:{},o:{}};i[t][r==="Janjua Sel"?"Day Old Chicks":r]=n[e][t][r]}}var ct=n=>Object.keys(re).filter(e=>Object.keys(re[e][n]).length).sort();function gs(n,e,t){let r=ct(n).filter(s=>re[s][n][e]!=null&&(!t||s<t)),i=r[r.length-1];return i?[i,re[i][n][e]]:null}function Hr(n,e,t,r){let i=ct(n).filter(s=>s>=t&&s<=r&&re[s][n][e]!=null).map(s=>re[s][n][e]);return i.length?i.reduce((s,o)=>s+o,0)/i.length:null}var Ly=(n,e)=>{let t=Object.keys(pt).filter(r=>r>=n&&r<=e).map(r=>pt[r]);return t.length?t.reduce((r,i)=>r+i,0)/t.length:null},_e=(n,e)=>{let t=new Date(n+"T12:00:00");return t.setDate(t.getDate()+e),Wn(t)},Ua=["#17324d","#1f7a4d","#b4541c","#6b4bb4","#b42318","#0f7c8c","#8a5a12","#c2185b"],My={b:["Lahore","Rawalpindi","Sargodha","Multan","Karachi"],c:["Lahore","Multan","Day Old Chicks"]},_s=()=>matchMedia("(min-width:1000px)").matches,Rb=n=>n<=24?"#8fb8de":n<=29?"#cfe3f3":n<=34?"#f6c28b":n<=38?"#f08c4a":"#d9480f",td=()=>Ga.news.map(n=>({d:n.d,t:n.t,s:n.s,u:n.u})).concat(Object.entries(Xh).map(([n,e])=>({d:e.d,t:e.t,s:"\u0627\u067E\u0646\u06CC",own:n}))).filter(n=>n.d&&n.t).sort((n,e)=>n.d<e.d?-1:n.d>e.d?1:0),Pb={Sargodha:"\u0633\u0631\u06AF\u0648\u062F\u06BE\u0627",Chakwal:"\u0686\u06A9\u0648\u0627\u0644",Rawalpindi:"\u0631\u0627\u0648\u0644\u067E\u0646\u0688\u06CC",Mianwali:"\u0645\u06CC\u0627\u0646\u0648\u0627\u0644\u06CC",Faisalabad:"\u0641\u06CC\u0635\u0644 \u0622\u0628\u0627\u062F",Jhelum:"\u062C\u06C1\u0644\u0645",Lahore:"\u0644\u0627\u06C1\u0648\u0631",Kahuta:"\u06A9\u06C1\u0648\u0679\u06C1",Gujranwala:"\u06AF\u0648\u062C\u0631\u0627\u0646\u0648\u0627\u0644\u06C1",Gujrat:"\u06AF\u062C\u0631\u0627\u062A",Multan:"\u0645\u0644\u062A\u0627\u0646",Sahiwal:"\u0633\u0627\u06C1\u06CC\u0648\u0627\u0644",Okara:"\u0627\u0648\u06A9\u0627\u0691\u06C1",Bahawalpur:"\u0628\u06C1\u0627\u0648\u0644\u067E\u0648\u0631",Khushab:"\u062E\u0648\u0634\u0627\u0628","Rahim Yar Khan":"\u0631\u062D\u06CC\u0645 \u06CC\u0627\u0631 \u062E\u0627\u0646",Sialkot:"\u0633\u06CC\u0627\u0644\u06A9\u0648\u0679",Sheikhupura:"\u0634\u06CC\u062E\u0648\u067E\u0648\u0631\u06C1",Kasur:"\u0642\u0635\u0648\u0631",Jhang:"\u062C\u06BE\u0646\u06AF",Karachi:"\u06A9\u0631\u0627\u0686\u06CC",Hyderabad:"\u062D\u06CC\u062F\u0631\u0622\u0628\u0627\u062F","Mandi Bahauddin":"\u0645\u0646\u0688\u06CC \u0628\u06C1\u0627\u0624\u0627\u0644\u062F\u06CC\u0646",Tollinton:"\u0679\u0648\u0644\u0646\u0679\u0646",Sheranwala:"\u0634\u06CC\u0631\u0627\u0646\u0648\u0627\u0644\u06C1",Peshawar:"\u067E\u0634\u0627\u0648\u0631",Swat:"\u0633\u0648\u0627\u062A",Mardan:"\u0645\u0631\u062F\u0627\u0646",Abbottabad:"\u0627\u06CC\u0628\u0679 \u0622\u0628\u0627\u062F",Mansehra:"\u0645\u0627\u0646\u0633\u06C1\u0631\u06C1",Nowshera:"\u0646\u0648\u0634\u06C1\u0631\u06C1",Islamabad:"\u0627\u0633\u0644\u0627\u0645 \u0622\u0628\u0627\u062F",Attock:"\u0627\u0679\u06A9"},Hh=n=>{let e=/ Mandi( Small)?$/.test(n),t=n.replace(/ Mandi( Small)?$/,"");return(Pb[t]||t)+(e?" \u0645\u0646\u0688\u06CC":"")};function Cy(){let n=[],e=un(),t=ne.get("hx",{}),r=(S,A)=>{t[S]!==e&&n.push(`<div class="hint" data-h="${S}"><button type="button" class="hx" data-hx="${S}" aria-label="Close">\u2715</button>${A}</div>`)},i=ct("b"),s=(S,A)=>re[S]&&re[S].b&&re[S].b[A],o=i[i.length-1];if(o&&o>=_e(e,-1)){let S=[...new Set(i.flatMap(V=>Object.keys(re[V].b||{})))].filter(V=>!Jr(V)),A={};S.forEach(V=>{let M={};i.forEach(F=>{let P=s(F,V),D=s(_e(F,-1),V);P!=null&&D!=null&&P!==D&&(M[F]=P-D)}),A[V]=M});let U=S.filter(V=>A[V][o]).map(V=>{let M=[];return S.forEach(F=>{if(ln(V)===ln(F))return;let P=0,D=0;for(let I in A[V]){let g=A[F][_e(I,1)];g&&(P++,A[V][I]>0==g>0&&D++)}P>=40&&D/P>=.8&&M.push([F,Math.round(D/P*100)])}),M.sort((F,P)=>P[1]-F[1]),{a:V,c:A[V][o],f:M}}).filter(V=>V.f.length).sort((V,M)=>M.f[0][1]-V.f[0][1]);if(U.length){let V=Math.sign(U[0].c),M=U.filter(D=>Math.sign(D.c)===V).slice(0,3),F=new Map;M.forEach(D=>D.f.forEach(([I,g])=>{!M.some(v=>v.a===I)&&!(F.get(I)>=g)&&F.set(I,g)}));let P=[...F].sort((D,I)=>I[1]-D[1]).slice(0,4);r("mb",`<b class="ur">\u{1F319} ${o===e?"\u0622\u062C":He(o).slice(0,5)} \u0634\u0627\u0645: ${M.map(D=>`${Hh(D.a)} <span class="${D.c<0?"dn":"up"}">${D.c<0?"\u25BC":"\u25B2"}${Math.abs(D.c)}</span>`).join(" \xB7 ")}</b><p class="ur">\u0627\u06AF\u0644\u06CC \u0635\u0628\u062D ${P.map(D=>Hh(D[0])).join("\u060C ")} \u0645\u06CC\u06BA ${V<0?"\u06A9\u0645\u06CC":"\u0627\u0636\u0627\u0641\u06D2"} \u06A9\u0627 \u0627\u0645\u06A9\u0627\u0646</p><small class="ur">\u067E\u0686\u06BE\u0644\u0627 \u0631\u06CC\u06A9\u0627\u0631\u0688: ${P.map(D=>`${Hh(D[0])} ${D[1]}%`).join(" \xB7 ")} \xB7 \u0627\u0646\u062F\u0627\u0632\u06C1 \u06C1\u06D2\u060C \u06AF\u0627\u0631\u0646\u0679\u06CC \u0646\u06C1\u06CC\u06BA</small>`)}}let c="Day Old Chicks",u=Hr("c",c,_e(e,-42),_e(e,-35)),h=Hr("c",c,_e(e,-90),_e(e,-60));if(u&&h&&(u/h>=1.15||u/h<=.87)){let S=u>h;r("ck",`<b class="ur">\u{1F423} \u0686\u0648\u0632\u06C1 5 \u06C1\u0641\u062A\u06D2 \u067E\u06C1\u0644\u06D2 ${le(u)} \u062A\u06BE\u0627 (\u0627\u0633 \u0633\u06D2 \u067E\u06C1\u0644\u06D2 ${le(h)})</b><p class="ur">${S?"\u06CC\u0639\u0646\u06CC \u0632\u06CC\u0627\u062F\u06C1 \u0686\u0648\u0632\u06D2 \u0688\u0627\u0644\u06D2 \u06AF\u0626\u06D2\u060C \u0627\u0628 \u0645\u0627\u0644 \u0632\u06CC\u0627\u062F\u06C1 \u0622 \u0633\u06A9\u062A\u0627 \u06C1\u06D2\u060C \u0631\u06CC\u0679 \u067E\u0631 \u062F\u0628\u0627\u0624":"\u06CC\u0639\u0646\u06CC \u06A9\u0645 \u0686\u0648\u0632\u06D2 \u0688\u0627\u0644\u06D2 \u06AF\u0626\u06D2\u060C \u0627\u0628 \u0645\u0627\u0644 \u06A9\u0645 \u0622 \u0633\u06A9\u062A\u0627 \u06C1\u06D2\u060C \u0631\u06CC\u0679 \u0627\u0648\u067E\u0631 \u062C\u0627 \u0633\u06A9\u062A\u0627 \u06C1\u06D2"}</p><small class="ur">\u0686\u0648\u0632\u06D2 \u0633\u06D2 \u0645\u0631\u063A\u06CC \u0628\u0646\u0646\u06D2 \u0645\u06CC\u06BA 35 \u0633\u06D2 40 \u062F\u0646</small>`)}let f=Ga.wx.Lahore||{},p=Object.keys(f).sort(),_=p[p.length-1];if(_&&_>=_e(e,-3)){let S=(V,M)=>{let F=p.filter(P=>P>=V&&P<=M).map(P=>f[P]);return F.length?F.reduce((P,D)=>P+D,0)/F.length:null},A=S(_e(_,-6),_),U=S(_e(_,-13),_e(_,-7));if(A!=null&&U!=null&&Math.abs(A-U)>=2){let V=[];for(let M=2;M>=0;M--){let F=new Date(_.slice(0,7)+"-15T12:00:00");F.setMonth(F.getMonth()-M);let P=Wn(F).slice(0,7),D=S(P+"-01",P+"-31"),I=za("b","all").filter(g=>g[0].startsWith(P)).map(g=>g[1]);D!=null&&I.length&&V.push(`${Math.round(D)}\xB0 \u2192 ${le(I.reduce((g,v)=>g+v,0)/I.length)}`)}r("wx",`<b class="ur">\u{1F321} \u0644\u0627\u06C1\u0648\u0631: \u067E\u0686\u06BE\u0644\u06D2 7 \u062F\u0646 \u0627\u0648\u0633\u0637 ${Math.round(A)}\xB0 \xB7 ${A<U?"\u0633\u0631\u062F\u06CC \u0628\u0691\u06BE \u0631\u06C1\u06CC \u06C1\u06D2":"\u06AF\u0631\u0645\u06CC \u0628\u0691\u06BE \u0631\u06C1\u06CC \u06C1\u06D2"}</b>${V.length?`<small>${V.join(" \xB7 ")}</small>`:""}`)}}let T=za("b","all"),C=T[T.length-1];if(C&&C[0]>=_e(e,-2)){let S=T.filter(A=>A[0]<=_e(C[0],-7)).pop();if(S){let A=Math.round(C[1]-S[1]),U=0,V=0;for(let F=T.length-1;F>0;F--){let P=Math.sign(Math.round(T[F][1]-T[F-1][1]));if(!P||(V||(V=P),P!==V))break;U++}let M=[];My.b.forEach(F=>{let P=i.filter(g=>s(g,F)!=null),D=P[P.length-1],I=P.filter(g=>g<=_e(C[0],-7)).pop();D&&I&&M.push([F,s(D,F)-s(I,F)])}),M.sort((F,P)=>P[1]-F[1]),r("wk",`<b class="ur">\u{1F4C8} \u06C1\u0641\u062A\u06D2 \u06A9\u0627 \u0631\u062C\u062D\u0627\u0646: \u0627\u0648\u0633\u0637 \u0631\u06CC\u0679 <span class="${A<0?"dn":"up"}">${A<0?"\u25BC":A>0?"\u25B2":""}${Math.abs(A)}</span> (${le(S[1])} \u0633\u06D2 ${le(C[1])})</b><p class="ur">${U>=2?`${U} \u062F\u0646 \u0633\u06D2 \u0645\u0633\u0644\u0633\u0644 ${V>0?"\u0627\u0648\u067E\u0631 \u062C\u0627 \u0631\u06C1\u0627 \u06C1\u06D2":"\u0646\u06CC\u0686\u06D2 \u0622 \u0631\u06C1\u0627 \u06C1\u06D2"}`:A>0?"\u06C1\u0641\u062A\u06D2 \u0645\u06CC\u06BA \u0627\u0648\u067E\u0631 \u06AF\u06CC\u0627\u060C \u0631\u0648\u0632 \u0627\u062A\u0627\u0631 \u0686\u0691\u06BE\u0627\u0624":A<0?"\u06C1\u0641\u062A\u06D2 \u0645\u06CC\u06BA \u0646\u06CC\u0686\u06D2 \u0622\u06CC\u0627\u060C \u0631\u0648\u0632 \u0627\u062A\u0627\u0631 \u0686\u0691\u06BE\u0627\u0624":"\u06C1\u0641\u062A\u06C1 \u0628\u0631\u0627\u0628\u0631 \u0631\u06C1\u0627"}</p>${M.length>1?`<small>${M.map(([F,P])=>`${F} ${P>0?"+":""}${le(P)}`).join(" \xB7 ")}</small>`:""}`)}}return n.length?`<h2><span class="ur">\u0622\u062C \u06A9\u0627 \u0627\u0634\u0627\u0631\u06C1</span></h2><div class="hints">${n.join("")}</div>`:""}function ky(){let n=ne.get("rng",0),e=ct("b"),t=n&&e.length?_e(e[e.length-1],-n):"",r=td().map((s,o)=>({...s,n:o+1})).filter(s=>s.d>=t).reverse(),i=ne.get("nwo",!1);return`<div class="fold${i?" op":""}" id="nwf"><span class="ur">\u{1F4F0} \u062E\u0628\u0631\u06CC\u06BA \u0627\u0648\u0631 \u0648\u062C\u0648\u06C1\u0627\u062A</span><span class="cnt">${r.length}</span><span class="ar">${i?"\u25B4":"\u25BE"}</span></div>${i?`<div class="card lst">${r.map(s=>`<div class="ev"><b${s.own?' class="own"':""}>${s.n}</b><span class="d">${He(s.d).slice(0,5)}</span><span class="ur et">${me(s.t)}</span>${s.own?`<button type="button" class="evx" data-nx="${s.own}" aria-label="Delete">\u2715</button>`:s.u?`<a href="${me(s.u)}" target="_blank" rel="noopener">\u{1F4F0} ${me(s.s)}</a>`:`<i class="ur">\u{1F4AC} ${me(s.s)}</i>`}</div>`).join("")}<div class="ev nadd"><input type="date" id="nwd" value="${un()}"><input id="nwt" class="ur" placeholder="\u0627\u067E\u0646\u06CC \u0648\u062C\u06C1 \u0644\u06A9\u06BE\u06CC\u06BA" maxlength="120"><button type="button" class="ok" id="nws">+</button></div><div class="msg" id="nwm"></div></div>`:""}`}var Dy="#1f5fa8";function Cb(n,e,t){let r=n==="b"&&ne.get("nw",!1),i=n==="b"&&ne.get("wx",!1),s=Ga.wx.Lahore||{},o=ne.get("rng",0),c=ct(n),u=_s()?1e3:396,h=n==="b"?200:170,f=h+(i?12:0),p={l:36,r:8,t:r?24:8,b:20+(i?12:0)},_=o?c.filter(y=>y>=_e(c[c.length-1],-o)):c;if(_.length<2)return"";let T=+new Date(_[0]),C=+new Date(_[_.length-1]),S=e.map(y=>y.startsWith("@")?za(n,y.slice(1)).filter(w=>w[0]>=_[0]):_.filter(w=>re[w][n][y]!=null).map(w=>[w,re[w][n][y]]));t&&S.push(Object.keys(pt).sort().filter(y=>y>=_[0]).map(y=>[y,pt[y]]));let A=S.flat().map(y=>y[1]);if(!A.length)return"";let U=Math.min(...A),V=Math.max(...A),M=(V-U)*.08||5;U-=M,V+=M;let F=y=>p.l+(+new Date(y)-T)/(C-T||1)*(u-p.l-p.r),P=y=>p.t+(V-y)/(V-U)*(f-p.t-p.b),D="";for(let y=0;y<=4;y++){let w=U+(V-U)*y/4;D+=`<line x1="${p.l}" x2="${u-p.r}" y1="${P(w)}" y2="${P(w)}" stroke="#edf1f5"/><text x="${p.l-4}" y="${P(w)+4}" font-size="10" text-anchor="end" fill="#6b819a">${le(w)}</text>`}let I=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];if(o&&o<=31)for(let y=0;y<_.length;y+=Math.ceil(_.length/6))D+=`<text x="${F(_[y])}" y="${f-5}" font-size="10" text-anchor="middle" fill="#6b819a">${He(_[y]).slice(0,5)}</text>`;else for(let y=new Date(_[0].slice(0,7)+"-01T12:00:00");+y<=C;y.setMonth(y.getMonth()+1))+y<T||(D+=`<text x="${F(Wn(y))}" y="${f-5}" font-size="10" text-anchor="middle" fill="#6b819a">${I[y.getMonth()]}</text>`);if(r&&td().forEach((y,w)=>{if(y.d<_[0]||y.d>_[_.length-1])return;let b=F(y.d).toFixed(1);D+=`<line x1="${b}" x2="${b}" y1="${p.t-4}" y2="${f-p.b}" stroke="#b42318" stroke-dasharray="2 3"/><g data-ev="${w}" style="cursor:pointer"><circle cx="${b}" cy="${p.t-12}" r="8" fill="${y.own?"#6b819a":"#b42318"}"/><text x="${b}" y="${p.t-8.5}" font-size="10" font-weight="700" fill="#fff" text-anchor="middle">${w+1}</text></g>`}),i){let y=(u-p.l-p.r)/Math.max(1,(C-T)/864e5);for(let w=_[0];w<=_[_.length-1];w=_e(w,1)){let b=s[w];b!=null&&(D+=`<rect x="${F(w).toFixed(1)}" y="${f-p.b+3}" width="${(y+.6).toFixed(1)}" height="8" fill="${Rb(b)}"/>`)}D+=`<text x="${p.l-4}" y="${f-p.b+10}" font-size="9" text-anchor="end">\u{1F321}</text>`}let g=e.some(y=>y.startsWith("@")),v=(y,w)=>{let b=t&&w===S.length-1,E=!b&&e[w]&&e[w].startsWith("@");return y.length?`<polyline fill="none" stroke="${b?"#e0a800":E?Dy:Ua[w%Ua.length]}" stroke-width="${b?2.6:E?1.6:g?1.4:1.8}"${g&&!E&&!b?' stroke-opacity=".18"':""}${b?' stroke-dasharray="5 3"':""} points="${y.map(se=>F(se[0]).toFixed(1)+","+P(se[1]).toFixed(1)).join(" ")}"/>`:""};return S.forEach((y,w)=>{g&&e[w]&&e[w].startsWith("@")||(D+=v(y,w))}),S.forEach((y,w)=>{g&&e[w]&&e[w].startsWith("@")&&(D+=v(y,w))}),`<div class="rng">${n==="b"?`<button type="button" class="ur${r?" on":""}" data-tg="nw">\u{1F4CD} \u062E\u0628\u0631\u06CC\u06BA</button><button type="button" class="ur${i?" on":""}" data-tg="wx">\u{1F321} \u0645\u0648\u0633\u0645</button>`:""}${[[30,"1M"],[90,"3M"],[180,"6M"],[0,"All"]].map(([y,w])=>`<button type="button" class="${o===y?"on":""}" data-rg="${y}">${w}</button>`).join("")}</div><div class="cw"><svg viewBox="0 0 ${u} ${f}" width="100%" data-t0="${T}" data-t1="${C}" data-pl="${p.l}" data-pr="${p.r}" data-w="${u}"${n==="b"?' class="tap"':""}>${D}</svg><div class="evpop" id="evpop" hidden></div></div><div class="leg">${e.map((y,w)=>`<span${g&&!y.startsWith("@")?' style="opacity:.4"':""}><i style="background:${y.startsWith("@")?Dy:Ua[w%Ua.length]}"></i>${y.startsWith("@")?`<span class="ur">\u0627\u0648\u0633\u0637 \xB7 ${me(qa(y.slice(1)))}</span>`:Hn(y,[])}</span>`).join("")}${t&&Object.keys(pt).length?'<span><i style="background:#e0a800"></i>My Sale</span>':""}</div>${i?`<div class="leg wxl"><span class="ur">\u0633\u0631\u062F</span>${["#8fb8de","#cfe3f3","#f6c28b","#f08c4a","#d9480f"].map(y=>`<i style="background:${y}"></i>`).join("")}<span class="ur">\u0634\u062F\u06CC\u062F \u06AF\u0631\u0645\u06CC</span> <small>Lahore</small></div>`:""}`}var kb=n=>n.replace(/ Mandi( Small)?$/,""),Hn=(n,e)=>{if(/ Mazda$/.test(n))return cn(n.replace(/ Mazda$/,""))+' <span class="ur">\xB7 \u0645\u0632\u062F\u0627 \u0644\u0648\u0688\u0646\u06AF</span>';let t=kb(n);if(!/ Mandi( Small)?$/.test(n))return cn(n);let r=/ Small$/.test(n),i=r||(e||[]).includes(t+" Mandi Small");return cn(t)+' <span class="ur">\u0645\u0646\u0688\u06CC</span>'+(r?' <span class="ur">\xB7 \u0686\u06BE\u0648\u0679\u0627 \u0645\u0627\u0644</span>':i?' <span class="ur">\xB7 \u0645\u0648\u0679\u0627 \u0645\u0627\u0644</span>':"")},ja={pb:"\u067E\u0646\u062C\u0627\u0628",sd:"\u0633\u0646\u062F\u06BE",kp:"\u062E\u06CC\u0628\u0631 \u067E\u062E\u062A\u0648\u0646\u062E\u0648\u0627",ot:"\u062F\u06CC\u06AF\u0631"},Db={pb:"Sargodha Chakwal Rawalpindi Mianwali Faisalabad Jhelum Lahore Kahuta Gujranwala Gujrat Multan Sahiwal Okara Bahawalpur Attock Khushab Bhakkar|DG Khan|Rahim Yar Khan|Sialkot|Sheikhupura|Kasur|Jhang|Mandi Bahauddin|Tollinton|Sheranwala|Day Old Chicks|\u0686\u0646\u06CC\u0648\u0679|\u0628\u0648\u0631\u06D2 \u0648\u0627\u0644\u0627|\u0628\u0648\u0631\u06CC\u0648\u0627\u0644\u06C1|\u0641\u0648\u0631\u0679 \u0639\u0628\u0627\u0633|\u06C1\u0627\u0631\u0648\u0646|\u062D\u0627\u0635\u0644\u067E\u0648\u0631|\u0639\u0627\u0631\u0641 \u0648\u0627\u0644\u0627|\u0634\u062A\u06CC\u0627\u06BA|\u062E\u0627\u0646\u06CC\u0648\u0627\u0644|\u062C\u0648\u062F\u06BE \u067E\u0648\u0631|\u06A9\u0648\u0679 \u0627\u062F\u0648|\u062A\u0644\u06C1 \u06AF\u0646\u06AF|\u0633\u0648\u0646 \u0633\u06A9\u06CC\u0633\u0631|\u0631\u0627\u062C\u0646 \u067E\u0648\u0631|Islamabad",sd:"Karachi Hyderabad|\u0628\u062F\u06CC\u0646|\u062C\u0646\u0688\u0648|\u062F\u0627\u062F\u0648|\u0633\u0627\u0646\u06AF\u06C1\u0691|\u0633\u062C\u0627\u0648\u0644|\u0633\u0645\u0627\u0631\u0648|\u0634\u0627\u06C1 \u067E\u0648\u0631 \u0686\u0627\u06A9\u0631|\u0645\u0648\u0644 \u0634\u0631\u06CC\u0641|\u0645\u06CC\u0631\u067E\u0648\u0631 \u062E\u0627\u0635|\u0646\u0648\u0627\u0628 \u0634\u0627\u06C1|\u0679\u0646\u0688\u0648|\u0688\u06AF\u0631\u06CC|\u06A9\u0646\u0631\u06CC|\u06AF\u0688\u0648|\u06AF\u06BE\u0627\u0631\u0648|\u06AF\u0648\u0644\u0627\u0631\u0686\u06CC|\u067E\u0631\u0648",kp:"Lower Dir|Mardan Swat Abbottabad Mansehra Nowshera Peshawar Kohat Charsadda Swabi|\u0628\u0679\u06AF\u0631\u0627\u0645"},xy=Object.fromEntries(Object.entries(Db).map(([n,e])=>[n,e.split("|").flatMap(t=>/[؀-ۿ]/.test(t)||/^(Lower Dir|DG Khan|Rahim Yar Khan|Mandi Bahauddin|Day Old Chicks)$/.test(t)?[t]:t.split(" "))])),ln=n=>n.replace(/ (Mandi( Small)?|Mazda)$/,"").trim(),Fy=n=>{let e=ln(n);for(let t in xy)if(xy[t].some(r=>e===r||/[؀-ۿ]/.test(r)&&e.includes(r)))return t;return"ot"},at={},Uy=n=>n==="all"||n.startsWith("p:")&&ja[n.slice(2)]||n.startsWith("g:")&&at[n.slice(2)],xb=()=>{let n=ne.get("grp","all");return Uy(n)?n:"all"},Zh=(n,e)=>n==="all"?!0:n.startsWith("p:")?Fy(e)===n.slice(2):((at[n.slice(2)]||{}).cities||[]).includes(e),qa=n=>n==="all"?"\u0633\u0628":n.startsWith("p:")?ja[n.slice(2)]:(at[n.slice(2)]||{}).name||"",Jr=n=>/ Mazda$/.test(n);function za(n,e){return ct(n).map(t=>{let r=Object.entries(re[t][n]).filter(([i])=>!/ Mandi( Small)?$/.test(i)&&!Jr(i)&&Zh(e,i)).map(i=>i[1]);return r.length?[t,r.reduce((i,s)=>i+s,0)/r.length]:null}).filter(Boolean)}var nd=()=>ne.get("pin",[]);function Qh(n,e,t){let[r,i]=ne.get("sort-"+e,t),s=nd(),o=c=>r==="c"?ln(c.c).toLowerCase():r==="ls"?c.o!=null?c.o-c.v:null:c[r];return n.sort((c,u)=>s.includes(u.c)-s.includes(c.c)||(r!=="c"&&c.d&&u.d&&c.d!==u.d?c.d<u.d?1:-1:0)||(()=>{let h=o(c),f=o(u);return h==null&&f==null?0:h==null?1:f==null?-1:(typeof h=="string"?h.localeCompare(f):h-f)*i})()||c.c.localeCompare(u.c))}var Ue=(n,e,t,r,i)=>{let[s,o]=ne.get("sort-"+n,e);return`<th class="srt${i?" n":""}${s===t?" on":""}" data-s="${n}" data-col="${t}" data-def="${e.join(",")}">${r}${s===t?o>0?" \u25B2":" \u25BC":""}</th>`},Jh=(n,e)=>`<td class="cnm" data-c="${me(n.c)}">${nd().includes(n.c)?"\u2B50 ":""}${Hn(n.c,e)}<small>${He(n.d)}</small></td>`,$a=(n,e)=>`<td class="n ${n>0?"up":n<0?"dn":""}">${n>0?"\u25B2 "+e(n):n<0?"\u25BC "+e(-n):"\u2013"}</td>`;function ke(){if(Yh==="x")return By();let n=Yh,e=n==="b"?le:Yr,t=ct(n),r=W("#rbody");if(!t.length){r.innerHTML='<div class="card empty">No rates yet.</div>';return}let i=n==="b"?t.filter(N=>Object.keys(re[N].b).some(B=>!/ Mandi( Small)?$/.test(B))):t,s=(i.length?i:t)[(i.length?i:t).length-1],o=_e(s,-6),c=s.slice(0,7)+"-01",u=[...new Set(t.flatMap(N=>Object.keys(re[N][n])))],h=xb(),f=u.filter(N=>Zh(h,N)),p=N=>/ Mandi( Small)?$/.test(N),_=N=>{let B=gs(n,N);if(!B||B[0]<_e(s,-7))return null;let te=gs(n,N,B[0]);return{c:N,d:B[0],v:B[1],ch:te?B[1]-te[1]:0,w:Hr(n,N,o,s),m:Hr(n,N,B[0].slice(0,7)+"-01",B[0]),o:(re[B[0]].o||{})[N]}},T=n==="b"?Qh(f.filter(Jr).map(N=>{let B=gs(n,N);if(!B)return null;let te=gs(n,N,B[0]);return{c:N,d:B[0],v:B[1],ch:te?B[1]-te[1]:0,w:Hr(n,N,_e(B[0],-6),B[0])}}).filter(Boolean),"z",["v",-1]):[],C=n==="b"?Qh(f.filter(p).map(_).filter(Boolean),"m",["c",1]):[],S=f.filter(N=>!p(N)&&!Jr(N)).map(_).filter(Boolean).sort((N,B)=>B.v-N.v),A=Qh(S.slice(),n,["v",-1]),U=S.filter(N=>N.d===s),V=U.length?U.reduce((N,B)=>N+B.v,0)/U.length:null,M=Object.keys(pt).sort(),F=M[M.length-1],P=ne.get("sel-"+n,My[n]).filter(N=>typeof N=="string"&&u.includes(N)||N.startsWith("@")&&Uy(N.slice(1)));P.length||(P=f.slice(0,3));let D=[];for(let N=4;N>=0;N--){let B=new Date(s.slice(0,7)+"-15T12:00:00");B.setMonth(B.getMonth()-N),D.push(Wn(B).slice(0,7))}let I=N=>["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+N.slice(5)-1],g=`<div class="tiles">
    <div class="tile"><small>Average (${He(s)})</small><b>${n==="b"?le(V):e(V)}</b><span>${U.length} ${U.length===1?"city":"cities"}</span></div>
    ${n==="b"?`<div class="tile"><small>My Last Sale Rate</small><b>${F?le(pt[F]):"..."}</b><span>${F?He(F)+" \xB7 Sale":"no sale yet"}</span></div>`:`<div class="tile"><small>Change from last</small><b>${A.length?(A[0].ch>0?"\u25B2 ":A[0].ch<0?"\u25BC ":"")+e(Math.abs(A[0].ch)):"..."}</b><span>${A.length?cn(A[0].c):""}</span></div>`}
    <div class="tile"><small>Highest</small><b>${U.length?e(U[0].v):"..."}</b><span>${U.length?cn(U[0].c):""}</span></div>
    <div class="tile"><small>Lowest</small><b>${U.length?e(U[U.length-1].v):"..."}</b><span>${U.length?cn(U[U.length-1].c):""}</span></div></div>`,v=`<h2>${n==="b"?"Broiler Rate by City":"Chick Rate by City"}</h2><div class="tw"><table><thead><tr>${Ue(n,["v",-1],"c","City")}${Ue(n,["v",-1],"v","Rate",1)}${Ue(n,["v",-1],"ch","Change",1)}${Ue(n,["v",-1],"w","7 Days",1)}${Ue(n,["v",-1],"m","Month Avg",1)}</tr></thead><tbody>
    ${A.length>1?(()=>{let N=B=>{let te=A.map(B).filter(be=>be!=null);return te.length?te.reduce((be,Tt)=>be+Tt,0)/te.length:null};return`<tr class="avg"><td><span class="ur">\u0627\u0648\u0633\u0637</span>${h!=="all"?` <span class="ur">\xB7 ${me(qa(h))}</span>`:""}<small>${A.length} ${A.length===1?"city":"cities"}</small></td><td class="n"><b>${e(N(B=>B.v))}</b></td>${$a(Math.round(N(B=>B.ch)*100)/100,e)}<td class="n">${e(N(B=>B.w))}</td><td class="n">${e(N(B=>B.m))}</td></tr>`})():""}
    ${A.map(N=>`<tr>${Jh(N,u)}<td class="n"><b>${e(N.v)}</b></td>${$a(N.ch,e)}<td class="n">${e(N.w)}</td><td class="n">${e(N.m)}</td></tr>`).join("")}</tbody></table></div>
    ${T.length?`<h2><span class="ur">\u0645\u0632\u062F\u0627 \u0644\u0648\u0688\u0646\u06AF</span></h2><div class="tw"><table><thead><tr>${Ue("z",["v",-1],"c","City")}${Ue("z",["v",-1],"v","Rate",1)}${Ue("z",["v",-1],"ch","Change",1)}${Ue("z",["v",-1],"w","7 Days",1)}</tr></thead><tbody>${T.map(N=>`<tr>${Jh(N,u)}<td class="n"><b>${le(N.v)}</b></td>${$a(N.ch,le)}<td class="n">${le(N.w)}</td></tr>`).join("")}</tbody></table></div>`:""}
    ${C.length?`<h2>Mandi Rate</h2><div class="tw"><table><thead><tr>${Ue("m",["c",1],"c","Mandi")}${Ue("m",["c",1],"o","Open",1)}${Ue("m",["c",1],"v","Sale",1)}${Ue("m",["c",1],"ls","Less",1)}${Ue("m",["c",1],"ch","Change",1)}${Ue("m",["c",1],"w","7 Days",1)}${Ue("m",["c",1],"v","Sale /40kg",1)}</tr></thead><tbody>
    ${C.map(N=>{let B=N.o!=null?N.o-N.v:null;return`<tr>${Jh(N,u)}<td class="n">${N.o!=null?le(N.o):"\u2013"}</td><td class="n"><b>${le(N.v)}</b></td><td class="n ${B>0?"dn":B<0?"up":""}">${B==null?"\u2013":B>0?le(B):B<0?"+"+le(-B):"0"}</td>${$a(N.ch,le)}<td class="n">${le(N.w)}</td><td class="n">${le(N.v*40)}</td></tr>`}).join("")}</tbody></table></div>`:""}`,y="@"+h,w=`<div class="chips"><button type="button" class="chip avc${P.includes(y)?" on":""}" data-c="${me(y)}">\u{1F4CA} <span class="ur">\u0627\u0648\u0633\u0637 \u0644\u0627\u0626\u0646 \xB7 ${me(qa(h))}</span></button>${f.filter(B=>!Jr(B)).sort((B,te)=>P.includes(te)-P.includes(B)||ln(B).localeCompare(ln(te))||B.localeCompare(te)).map(N=>`<button type="button" class="chip${P.includes(N)?" on":""}" data-c="${me(N)}">${Hn(N,u)}</button>`).join("")}</div>`,b=P.filter(N=>N.startsWith("@")||Zh(h,N)),E=`<h2>${n==="b"?"Broiler Rate":"Chick Rate"} \xB7 ${He(t[0])} to ${He(s)}</h2><div class="card">${w}<div class="cap">${n==="b"?"Rs per kg (live)":"Rs per chick"}</div>${Cb(n,b,n==="b")}</div>`,se=`<h2>Monthly Average</h2><div class="tw"><table><thead><tr><th>City</th>${D.map(N=>`<th class="n">${I(N)}</th>`).join("")}</tr></thead><tbody>
    ${b.map(N=>{let B=N.startsWith("@")?za(n,N.slice(1)):null,te=be=>{if(!B)return Hr(n,N,be+"-01",be+"-31");let Tt=B.filter(Ne=>Ne[0].startsWith(be)).map(Ne=>Ne[1]);return Tt.length?Tt.reduce((Ne,Pe)=>Ne+Pe,0)/Tt.length:null};return`<tr><td>${B?`<span class="ur">\u0627\u0648\u0633\u0637 \xB7 ${me(qa(N.slice(1)))}</span>`:Hn(N,u)}</td>${D.map(be=>`<td class="n">${e(te(be))}</td>`).join("")}</tr>`}).join("")}
    ${n==="b"?`<tr class="mine"><td>My Sale</td>${D.map(N=>`<td class="n">${le(Ly(N+"-01",N+"-31"))}</td>`).join("")}</tr>`:""}</tbody></table></div>`,Re=Object.keys(ja).filter(N=>u.some(B=>Fy(B)===N)),Qn=`<div class="chips gbar"><button type="button" class="chip${h==="all"?" on":""}" data-g="all"><span class="ur">\u0633\u0628</span></button>${Re.map(N=>`<button type="button" class="chip${h==="p:"+N?" on":""}" data-g="p:${N}"><span class="ur">${ja[N]}</span></button>`).join("")}${Object.keys(at).sort((N,B)=>(at[N].name||"").localeCompare(at[B].name||"")).map(N=>`<button type="button" class="chip sg${h==="g:"+N?" on":""}" data-g="g:${N}">\u2605 ${cn(at[N].name||"")}</button>${h==="g:"+N?`<button type="button" class="chip" data-ge="${N}" aria-label="Edit">\u270F</button>`:""}`).join("")}<button type="button" class="chip add" data-ge=""><span class="ur">+ \u06AF\u0631\u0648\u067E</span></button></div>`;r.innerHTML=_s()?`${n==="b"?Cy():""}${Qn}<div class="wch">${E}</div><div class="cols"><div>${g}${v}</div><div>${se}${n==="b"?ky():""}</div></div>`:`${n==="b"?Cy():""}${Qn}<div class="cols"><div>${g}${v}</div><div>${E}${se}${n==="b"?ky():""}</div></div>`,Nb(r),r.querySelectorAll("[data-rg]").forEach(N=>N.onclick=()=>{ne.set("rng",+N.dataset.rg),ke()}),r.querySelectorAll("[data-g]").forEach(N=>N.onclick=()=>{ne.set("grp",N.dataset.g),ke()}),r.querySelectorAll("[data-ge]").forEach(N=>N.onclick=()=>Vb(N.dataset.ge,u)),r.querySelectorAll("th.srt").forEach(N=>N.onclick=()=>{let B=N.dataset.s,te=N.dataset.col,be=N.dataset.def.split(","),[Tt,Ne]=ne.get("sort-"+B,[be[0],+be[1]]);ne.set("sort-"+B,[te,Tt===te?-Ne:te==="c"?1:-1]),ke()}),r.querySelectorAll("td.cnm").forEach(N=>N.onclick=()=>{let B=N.dataset.c,te=nd();ne.set("pin",te.includes(B)?te.filter(be=>be!==B):te.concat(B)),ke()}),r.querySelectorAll(".chip[data-c]").forEach(N=>N.onclick=()=>{let B=N.dataset.c,te=P.slice();te=te.includes(B)?te.filter(be=>be!==B):te.concat(B).slice(-8),ne.set("sel-"+n,te),ke()})}function Nb(n){n.querySelectorAll("[data-hx]").forEach(s=>s.onclick=()=>{let o=ne.get("hx",{});o[s.dataset.hx]=un(),ne.set("hx",o),ke()}),n.querySelectorAll("[data-tg]").forEach(s=>s.onclick=()=>{ne.set(s.dataset.tg,!ne.get(s.dataset.tg,!1)),ke()});let e=n.querySelector("svg.tap"),t=n.querySelector("#evpop");e&&t&&(e.onclick=s=>{let o=e.getBoundingClientRect(),c=o.width/+e.dataset.w,u=(s.clientX-o.left)/c,h=+e.dataset.pl,f=+e.dataset.pr,p=+e.dataset.w,_=+e.dataset.t0,T=+e.dataset.t1,C=_+(u-h)/(p-h-f)*(T-_),S=td(),A=-1,U=Math.max(3*864e5,18/c/(p-h-f)*(T-_));if(S.forEach((P,D)=>{let I=Math.abs(+new Date(P.d)-C);I<=U&&(U=I,A=D)}),A<0){t.hidden=!0;return}let V=S[A];t.hidden=!1,t.innerHTML=`<b>${A+1}</b><span class="d">${He(V.d).slice(0,5)}</span><span class="ur et">${me(V.t)}</span>${V.u?`<a href="${me(V.u)}" target="_blank" rel="noopener">\u{1F4F0} ${me(V.s)}</a>`:`<i class="ur">${V.own?"":"\u{1F4AC} "}${me(V.s)}</i>`}`;let M=(P=>P)(((+new Date(V.d)-_)/(T-_||1)*(p-h-f)+h)*c),F=Math.min(o.width-8,280);t.style.width=F+"px",t.style.left=Math.max(4,Math.min(o.width-F-4,M-F/2))+"px",t.style.top=Math.max(0,s.clientY-o.top-70)+"px"}),t&&(t.onclick=s=>{s.stopPropagation(),t.hidden=!0});let r=n.querySelector("#nwf");r&&(r.onclick=()=>{ne.set("nwo",!ne.get("nwo",!1)),ke()}),n.querySelectorAll("[data-nx]").forEach(s=>s.onclick=async()=>{try{await yh(on(Ge,"mnotes",s.dataset.nx))}catch{W("#nwm").textContent="Not allowed."}});let i=n.querySelector("#nws");i&&(i.onclick=async()=>{let s=W("#nwd").value,o=W("#nwt").value.trim();if(!(!s||!o)){i.disabled=!0;try{await Pg(Fn(Ge,"mnotes"),{d:s,t:o,at:new Date().toISOString(),by:Ot})}catch(c){i.disabled=!1,W("#nwm").textContent=c&&c.code==="permission-denied"?"Not allowed.":"Could not save."}}})}async function Ob(){for(let n of[mf+"market.json?t="+Date.now(),"market.json"])try{let e=await fetch(n,{cache:"no-store"});if(e.ok){let t=await e.json();if(t&&t.wx){Ga=t,ke();return}}}catch{}}function Vb(n,e){let t=W("#gedit"),r=n?at[n]||{}:{},i=new Set(r.cities||[]),s=[...new Set(Object.keys(re).flatMap(o=>Object.keys(re[o].b).concat(Object.keys(re[o].c))))].filter(o=>!Jr(o)).sort((o,c)=>ln(o).localeCompare(ln(c))||o.localeCompare(c));t.hidden=!1,t.innerHTML=`<div class="ge"><input id="gname" placeholder="\u06AF\u0631\u0648\u067E \u06A9\u0627 \u0646\u0627\u0645" class="ur" value="${me(r.name||"")}"><div class="gl">${s.map(o=>`<label><input type="checkbox" value="${me(o)}"${i.has(o)?" checked":""}> ${Hn(o,e)}</label>`).join("")}</div>
  <div class="nb"><button type="button" class="ok ur" id="gsave">\u2713 \u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA</button>${n?'<button type="button" class="ur" id="gdel">\u{1F5D1} \u06AF\u0631\u0648\u067E \u062E\u062A\u0645 \u06A9\u0631\u06CC\u06BA</button>':""}<button type="button" id="gx">\u2715</button></div><div class="msg" id="gmsg"></div></div>`,t.scrollIntoView({block:"nearest"}),W("#gx").onclick=()=>{t.hidden=!0},W("#gsave").onclick=async()=>{let o=W("#gname").value.trim(),c=[...t.querySelectorAll(".gl input:checked")].map(h=>h.value);if(!o||!c.length){W("#gmsg").textContent=o?"\u06A9\u0645 \u0627\u0632 \u06A9\u0645 \u0627\u06CC\u06A9 \u0634\u06C1\u0631 \u0686\u0646\u06CC\u06BA":"\u0646\u0627\u0645 \u0644\u06A9\u06BE\u06CC\u06BA";return}let u=n||"g"+Date.now().toString(36);try{await aa(on(Ge,"mgroups",u),{name:o,cities:c,at:new Date().toISOString(),by:Ot}),ne.set("grp","g:"+u),at[u]={name:o,cities:c},t.hidden=!0,ke()}catch(h){W("#gmsg").textContent=h&&h.code==="permission-denied"?"Not allowed.":"Could not save. Please try again."}},n&&(W("#gdel").onclick=async()=>{try{await yh(on(Ge,"mgroups",n)),delete at[n],ne.set("grp","all"),t.hidden=!0,ke()}catch(o){W("#gmsg").textContent=o&&o.code==="permission-denied"?"Not allowed.":"Could not delete."}})}var Nt=null;function Lb(n){return Object.keys(n).every(e=>["b","c"].every(t=>Object.keys((n[e]||{})[t]||{}).every(r=>re[e]&&re[e][t][r]===n[e][t][r])))}function ed(n,e){let t=Py(n||"",un()),r=Sb(t),i=W("#rnew");if(!r){e||(i.hidden=!1,i.className="nbar err",i.innerHTML='<span class="ur">\u0627\u0633 \u067E\u06CC\u063A\u0627\u0645 \u0645\u06CC\u06BA \u06A9\u0648\u0626\u06CC \u0631\u06CC\u0679 \u0646\u06C1\u06CC\u06BA \u0645\u0644\u0627</span>');return}if(Lb(t)){e||(i.hidden=!1,i.className="nbar",i.innerHTML='<span class="ur">\u06CC\u06C1 \u0631\u06CC\u0679 \u067E\u06C1\u0644\u06D2 \u0633\u06D2 \u0645\u062D\u0641\u0648\u0638 \u06C1\u06CC\u06BA</span>');return}Nt=t;let s=Object.keys(t).sort(),o=s.length===1,c=o?["b","c"].flatMap(u=>Object.entries(t[s[0]][u]||{}).map(([h,f])=>`${Hn(h,Object.keys(t[s[0]].b||{}))} ${Yr(f)}${u==="c"?" \u{1F425}":""}`)).slice(0,12).join(" \xB7 "):`${s.length} days \xB7 ${He(s[0])} to ${He(s[s.length-1])} \xB7 ${r} rates`;i.hidden=!1,i.className="nbar new",i.innerHTML=`<div><b class="ur">\u0646\u0626\u06D2 \u0631\u06CC\u0679 \u0645\u0644\u06D2</b> ${o?`<small>${He(s[0])}</small>`:""}</div><div class="nl">${c}</div><div class="nb"><button type="button" class="ok" id="rsave">\u2713 \u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA</button><button type="button" id="rno">\u2715</button></div><div class="msg" id="rmsg"></div>`,W("#rsave").onclick=Mb,W("#rno").onclick=()=>{i.hidden=!0,Nt=null,e&&ne.set("skip",n.slice(0,300))}}async function Mb(){if(!Nt)return;let n=W("#rsave");n.disabled=!0;try{for(let e of Object.keys(Nt))await aa(on(Ge,"mrates",e),{date:e,b:Nt[e].b||{},c:Nt[e].c||{},...Nt[e].o?{o:Nt[e].o}:{},at:new Date().toISOString(),by:Ot},{merge:!0});Nt=null,W("#rnew").className="nbar ok",W("#rnew").innerHTML='<span class="ur">\u2713 \u0631\u06CC\u0679 \u0645\u062D\u0641\u0648\u0638 \u06C1\u0648\u06AF\u0626\u06D2</span>',W("#rpaste").hidden=!0,W("#rta").value="",setTimeout(()=>{W("#rnew").hidden=!0},2500)}catch(e){n.disabled=!1,W("#rmsg").textContent=e&&e.code==="permission-denied"?"Not allowed.":"Could not save. Please try again."}}async function $y(n){try{let e=await navigator.clipboard.readText();if(e&&e.length>20&&ne.get("skip","")!==e.slice(0,300))return ed(e,!0),!0}catch{}return n&&(W("#rpaste").hidden=!1,W("#rta").focus()),!1}async function Fb(){try{let n=Ot==="main"?(await gh(Fn(Ge,"farms"))).docs.map(t=>t.id):[Oy],e={};for(let t of n)try{(await gh(Fn(Ge,"farms/"+t+"/salerate"))).docs.forEach(r=>{let i=r.data();i.date&&i.rate&&(e[i.date]=e[i.date]||[]).push(+i.rate)})}catch{}pt={};for(let t in e)pt[t]=e[t].reduce((r,i)=>r+i,0)/e[t].length;ke()}catch{}}function Ba(){let n=ne.get("mycities",null);if(!n){let e=ct("b"),t=e[e.length-1]||un(),r={};e.filter(i=>i>=_e(t,-14)).forEach(i=>Object.keys(re[i].b).forEach(s=>r[s]=(r[s]||0)+1)),n=Object.keys(r).sort((i,s)=>r[s]-r[i]||i.localeCompare(s)).slice(0,14)}return n}function Ub(){let n=W("#rsheet");if(!n.hidden){n.hidden=!0;return}n.hidden=!1,W("#rpaste").hidden=!0,ys(un()),n.scrollIntoView({behavior:"smooth",block:"start"})}function ys(n){let e=W("#rsheet"),t=Ba(),r=re[n]||{b:{},c:{},o:{}};r.o=r.o||{};let i=(s,o)=>{let c=gs(s,o,n);return c?c[1]:null};e.innerHTML=`<div class="shh"><b class="ur">\u0622\u062C \u06A9\u06D2 \u0631\u06CC\u0679</b><input type="date" id="shd" value="${n}"><button type="button" id="shall" class="ur">\u0633\u0628 \u06A9\u0644 \u0648\u0627\u0644\u06D2</button></div>
  <table class="sht"><thead><tr><th>City</th><th class="n">Broiler</th><th class="n">Chick</th><th></th></tr></thead><tbody>
  ${t.map((s,o)=>{let c=/ Mandi( Small)?$/.test(s),u=c?"o":"c",h=i("b",s),f=c?(()=>{let p=ct("b").filter(_=>_<n&&(re[_].o||{})[s]!=null).pop();return p?re[p].o[s]:null})():i("c",s);return`<tr data-c="${me(s)}"><td>${Hn(s,t)}</td>
    <td class="n"><div class="shc"><input inputmode="decimal" data-k="b" value="${r.b[s]!=null?r.b[s]:""}" placeholder="${h!=null?Yr(h):"..."}">${h!=null?'<button type="button" class="same" data-k="b" title="same as before">\u2713</button>':""}</div></td>
    <td class="n"><div class="shc">${c?'<small class="shop">Open</small>':""}<input inputmode="decimal" data-k="${u}" value="${r[u][s]!=null?r[u][s]:""}" placeholder="${f!=null?Yr(f):"..."}">${f!=null?`<button type="button" class="same" data-k="${u}">\u2713</button>`:""}</div>${c?'<div class="shc"><small class="shop">Less</small><input inputmode="decimal" data-x="less" placeholder="0"></div>':""}</td>
    <td class="shm"><button type="button" class="up" data-i="${o}" aria-label="Up">\u25B2</button><button type="button" class="rm" data-i="${o}" aria-label="Remove">\u2715</button></td></tr>`}).join("")}</tbody></table>
  <div class="nb"><input id="shnew" placeholder="+ City" list="shcl"><datalist id="shcl">${[...new Set(ct("b").flatMap(s=>Object.keys(re[s].b)))].filter(s=>!t.includes(s)).map(s=>`<option value="${me(s)}">`).join("")}</datalist><button type="button" id="shadd" class="ur">+ \u0634\u06C1\u0631</button></div>
  <div class="nb"><button type="button" class="ok ur" id="shsave">\u2713 \u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA</button><button type="button" id="shx">\u2715</button></div><div class="msg" id="shmsg"></div>`,W("#shd").onchange=s=>ys(s.target.value||un()),W("#shall").onclick=()=>e.querySelectorAll("input[data-k]").forEach(s=>{!s.value&&s.placeholder!=="..."&&(s.value=s.placeholder.replace(/,/g,""))}),e.querySelectorAll(".same").forEach(s=>s.onclick=()=>{let o=s.parentNode.querySelector("input");o.value=o.placeholder.replace(/,/g,"")}),e.querySelectorAll(".rm").forEach(s=>s.onclick=()=>{let o=Ba().slice();o.splice(+s.dataset.i,1),ne.set("mycities",o),ys(W("#shd").value)}),e.querySelectorAll(".up").forEach(s=>s.onclick=()=>{let o=Ba().slice(),c=+s.dataset.i;c>0&&([o[c-1],o[c]]=[o[c],o[c-1]],ne.set("mycities",o),ys(W("#shd").value))}),W("#shadd").onclick=()=>{let s=W("#shnew").value.trim();if(!s)return;let o=Ba().slice();o.includes(s)||o.push(s),ne.set("mycities",o),ys(W("#shd").value)},W("#shx").onclick=()=>{e.hidden=!0},W("#shsave").onclick=async()=>{let s=W("#shd").value||un(),o={b:{},c:{},o:{}},c={b:[],c:[],o:[]};if(e.querySelectorAll("tr[data-c]").forEach(h=>{let f=h.dataset.c,p=/ Mandi( Small)?$/.test(f),_=S=>S&&parseFloat(S.value.replace(/,/g,""))||0,T=S=>p&&S>2e3?Math.round(S/40):S,C={};if(h.querySelectorAll("input[data-k]").forEach(S=>C[S.dataset.k]=_(S)),p){let S=C.o||0,A=_(h.querySelector("[data-x=less]"));!C.b&&S&&A&&(C.b=S-A),C.b=T(C.b),C.o=T(S)}for(let S in C){let A=C[S];A>0?o[S][f]=A:Qr[s]&&(Qr[s][S]||{})[f]!=null&&c[S].push(f)}}),!Object.keys(o.b).length&&!Object.keys(o.c).length&&!Object.keys(o.o).length&&!c.b.length&&!c.c.length&&!c.o.length){W("#shmsg").textContent="Please write at least one rate.";return}let u=W("#shsave");u.disabled=!0;try{let h=Qr[s]||{},f={...h.b||{},...o.b},p={...h.c||{},...o.c},_={...h.o||{},...o.o};c.b.forEach(C=>delete f[C]),c.c.forEach(C=>delete p[C]),c.o.forEach(C=>delete _[C]),await aa(on(Ge,"mrates",s),{date:s,b:f,c:p,o:_,at:new Date().toISOString(),by:Ot}),e.hidden=!0;let T=W("#rnew");T.hidden=!1,T.className="nbar ok",T.innerHTML='<span class="ur">\u2713 \u0631\u06CC\u0679 \u0645\u062D\u0641\u0648\u0638 \u06C1\u0648\u06AF\u0626\u06D2</span>',setTimeout(()=>{T.hidden=!0},2500)}catch(h){u.disabled=!1,W("#shmsg").textContent=h&&h.code==="permission-denied"?"Not allowed.":"Could not save. Please try again."}}}function $b(n){let e=(r,i)=>{let s=re[i][r];if(n==="*"){let o=Object.values(s);return o.length?o.reduce((c,u)=>c+u,0)/o.length:null}return s[n]!=null?s[n]:null},t=Object.keys(re).sort();return{b:t.map(r=>[r,e("b",r)]).filter(r=>r[1]!=null),c:t.map(r=>[r,e("c",r)]).filter(r=>r[1]!=null)}}function By(){let n=W("#rbody"),e=[...new Set(ct("c").flatMap(y=>Object.keys(re[y].c)))].filter(y=>ct("b").some(w=>re[w].b[y]!=null)),t=ne.get("cmpc","*");t!=="*"&&!e.includes(t)&&(t="*");let r=$b(t),i=r.b.concat(r.c).map(y=>y[0]).sort();if(!i.length){n.innerHTML='<div class="card empty">No rates yet.</div>';return}let s=396,o=220,c={l:36,r:34,t:10,b:20},u=+new Date(i[0]),h=+new Date(i[i.length-1]),f=y=>c.l+(+new Date(y)-u)/(h-u||1)*(s-c.l-c.r),p=(y,w)=>{let b=y.map(Qn=>Qn[1]).concat(w||[]),E=Math.min(...b),se=Math.max(...b),Re=(se-E)*.08||5;return[E-Re,se+Re]},_=Object.keys(pt).sort().filter(y=>y>=i[0]).map(y=>[y,pt[y]]),[T,C]=p(r.b,_.map(y=>y[1])),[S,A]=r.c.length?p(r.c):[0,1],U=y=>c.t+(C-y)/(C-T)*(o-c.t-c.b),V=y=>c.t+(A-y)/(A-S)*(o-c.t-c.b),M="";for(let y=0;y<=4;y++){let w=c.t+y*(o-c.t-c.b)/4;M+=`<line x1="${c.l}" x2="${s-c.r}" y1="${w}" y2="${w}" stroke="#edf1f5"/><text x="${c.l-4}" y="${w+4}" font-size="10" text-anchor="end" fill="#17324d">${le(C-(C-T)*y/4)}</text><text x="${s-c.r+4}" y="${w+4}" font-size="10" fill="#c46a12">${le(A-(A-S)*y/4)}</text>`}let F=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];for(let y=new Date(i[0].slice(0,7)+"-01T12:00:00");+y<=h;y.setMonth(y.getMonth()+1))+y<u||(M+=`<text x="${f(Wn(y))}" y="${o-5}" font-size="10" text-anchor="middle" fill="#6b819a">${F[y.getMonth()]}</text>`);let P=(y,w,b,E,se)=>y.length?`<polyline fill="none" stroke="${b}" stroke-width="${E}"${se?` stroke-dasharray="${se}"`:""} points="${y.map(Re=>f(Re[0]).toFixed(1)+","+w(Re[1]).toFixed(1)).join(" ")}"/>`:"";M+=P(r.b,U,"#17324d",2)+P(r.c,V,"#e07b12",2)+P(_,U,"#e0a800",2.4,"5 3");let D=r.b[r.b.length-1],I=r.c[r.c.length-1],g=[];for(let y=4;y>=0;y--){let w=new Date(i[i.length-1].slice(0,7)+"-15T12:00:00");w.setMonth(w.getMonth()-y),g.push(Wn(w).slice(0,7))}let v=(y,w)=>{let b=y.filter(E=>E[0].startsWith(w)).map(E=>E[1]);return b.length?b.reduce((E,se)=>E+se,0)/b.length:null};n.innerHTML=`<div class="cols"><div><div class="chips"><button type="button" class="chip${t==="*"?" on":""}" data-c="*">All cities (average)</button>${e.map(y=>`<button type="button" class="chip${t===y?" on":""}" data-c="${me(y)}">${cn(y)}</button>`).join("")}</div>
  <div class="tiles" style="margin-top:10px"><div class="tile"><small>Broiler (Rs/kg)</small><b>${D?le(D[1]):"..."}</b><span>${D?He(D[0]):""}</span></div><div class="tile" style="border-top-color:#e07b12"><small>Chick (Rs/chick)</small><b>${I?Yr(Math.round(I[1]*100)/100):"..."}</b><span>${I?He(I[0]):""}</span></div></div>
  <h2>Broiler and Chick Rate</h2><div class="card"><svg viewBox="0 0 ${s} ${o}" width="100%">${M}</svg><div class="leg"><span><i style="background:#17324d"></i>Broiler \xB7 Rs/kg (left)</span><span><i style="background:#e07b12"></i>Chick \xB7 Rs/chick (right)</span>${_.length?'<span><i style="background:#e0a800"></i>My Sale</span>':""}</div></div></div>
  <div><h2>Monthly Average</h2><div class="tw"><table><thead><tr><th></th>${g.map(y=>`<th class="n">${F[+y.slice(5)-1]}</th>`).join("")}</tr></thead><tbody>
  <tr><td>Broiler</td>${g.map(y=>`<td class="n">${le(v(r.b,y))}</td>`).join("")}</tr>
  <tr><td>Chick</td>${g.map(y=>{let w=v(r.c,y);return`<td class="n">${w==null?"...":Yr(Math.round(w*100)/100)}</td>`}).join("")}</tr>
  <tr class="mine"><td>My Sale</td>${g.map(y=>`<td class="n">${le(Ly(y+"-01",y+"-31"))}</td>`).join("")}</tr></tbody></table></div></div></div>`,n.querySelectorAll(".chip").forEach(y=>y.onclick=()=>{ne.set("cmpc",y.dataset.c),By()})}function Bb(){document.body.innerHTML=`<header class="top"><button type="button" id="back" aria-label="Back">\u2039</button><div class="t"><b>Rates</b><span>Market rates \xB7 Pakistan</span></div><button type="button" id="pman" class="ur">\u270F \u0622\u062C \u06A9\u06D2 \u0631\u06CC\u0679</button><button type="button" id="padd" class="ur">\u{1F4CB} \u067E\u06CC\u063A\u0627\u0645</button></header>
  <div class="wrap"><div class="nbar" id="rnew" hidden></div>
  <div class="card" id="rpaste" hidden><textarea id="rta" rows="4" placeholder="Paste here"></textarea><div class="nb"><button type="button" class="ok ur" id="rgo">\u0631\u06CC\u0679 \u0646\u06A9\u0627\u0644\u06CC\u06BA</button><label class="fbtn ur">\u{1F4C4} \u0686\u06CC\u0679 \u0641\u0627\u0626\u0644 (.txt)<input type="file" id="rfile" accept=".txt,text/plain" hidden></label><button type="button" id="rpx" class="px" aria-label="Close">\u2715</button></div></div>
  <div class="card" id="rsheet" hidden></div><div class="card" id="gedit" hidden></div><div class="tabs"><button type="button" data-t="b" class="on">Broiler</button><button type="button" data-t="c">Chicks</button><button type="button" data-t="x">Compare</button></div><div id="rbody"><div class="card empty">Loading\u2026</div></div></div>`,W("#back").onclick=()=>history.length>1?history.back():location.replace("index.html"),W("#pman").onclick=()=>Ub(),W("#padd").onclick=async()=>{if(!W("#rpaste").hidden){W("#rpaste").hidden=!0;return}await $y(!0)},W("#rgo").onclick=()=>ed(W("#rta").value,!1),W("#rpx").onclick=()=>{W("#rpaste").hidden=!0,W("#rta").value=""},W("#rfile").onchange=async n=>{let e=n.target.files[0];e&&ed(await e.text(),!1),n.target.value=""},document.querySelectorAll(".tabs button").forEach(n=>n.onclick=()=>{Yh=n.dataset.t,document.querySelectorAll(".tabs button").forEach(e=>e.classList.toggle("on",e===n)),ke()})}Bb();{let n=_s();addEventListener("resize",()=>{_s()!==n&&(n=_s(),ke())})}Ob();fetch("rates-hist.json").then(n=>n.json()).then(n=>{Ny=n,Vy(),ke()}).catch(()=>{});Bh(Wh,async n=>{if(!n)return location.replace("index.html");if(Iy(n.email))Ot="main";else try{let e=(await Rg(on(Ge,"users",n.uid))).data()||{};Ot=e.role||"",Oy=e.farm||""}catch{}if(Ot!=="main"&&Ot!=="farm")return location.replace("index.html");ca(Fn(Ge,"mrates"),e=>{Qr={},e.docs.forEach(t=>{Qr[t.id]=t.data()}),Vy(),ke()},e=>{W("#rbody").innerHTML=`<div class="card empty">${e&&e.code==="permission-denied"?"Rates are not turned on for this farm.":"Could not load rates."}</div>`}),ca(Fn(Ge,"mnotes"),e=>{Xh={},e.docs.forEach(t=>{Xh[t.id]=t.data()}),ke()},()=>{}),ca(Fn(Ge,"mgroups"),e=>{at={},e.docs.forEach(t=>{at[t.id]=t.data()}),ke()},()=>{}),Fb(),setTimeout(()=>$y(!1),600)});})();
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
