/* (c) Hussain Protein. All rights reserved. */
(()=>{var ql=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Zf=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let o=n[t++];e[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=n[t++],a=n[t++],u=n[t++],d=((i&7)<<18|(o&63)<<12|(a&63)<<6|u&63)-65536;e[r++]=String.fromCharCode(55296+(d>>10)),e[r++]=String.fromCharCode(56320+(d&1023))}else{let o=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|a&63)}}return e.join("")},Bl={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let o=n[i],a=i+1<n.length,u=a?n[i+1]:0,d=i+2<n.length,p=d?n[i+2]:0,_=o>>2,x=(o&3)<<4|u>>4,D=(u&15)<<2|p>>6,F=p&63;d||(F=64,a||(D=64)),r.push(t[_],t[x],t[D],t[F])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(ql(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Zf(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let o=t[n.charAt(i++)],u=i<n.length?t[n.charAt(i)]:0;++i;let p=i<n.length?t[n.charAt(i)]:64;++i;let x=i<n.length?t[n.charAt(i)]:64;if(++i,o==null||u==null||p==null||x==null)throw new pa;let D=o<<2|u>>4;if(r.push(D),p!==64){let F=u<<4&240|p>>2;if(r.push(F),x!==64){let B=p<<6&192|x;r.push(B)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},pa=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},ep=function(n){let e=ql(n);return Bl.encodeByteArray(e,!0)},yi=function(n){return ep(n).replace(/\./g,"")},ga=function(n){try{return Bl.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function tp(){if(typeof self!="undefined")return self;if(typeof window!="undefined")return window;if(typeof global!="undefined")return global;throw new Error("Unable to locate global object.")}var np=()=>tp().__FIREBASE_DEFAULTS__,rp=()=>{if(typeof process=="undefined"||typeof process.env=="undefined")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},ip=()=>{if(typeof document=="undefined")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&ga(n[1]);return e&&JSON.parse(e)},ya=()=>{try{return np()||rp()||ip()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}};var jl=()=>{var n;return(n=ya())===null||n===void 0?void 0:n.config},zl=n=>{var e;return(e=ya())===null||e===void 0?void 0:e[`_${n}`]};var Ds=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function Gl(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,o=n.sub||n.user_id;if(!o)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:o,user_id:o,firebase:{sign_in_provider:"custom",identities:{}}},n);return[yi(JSON.stringify(t)),yi(JSON.stringify(a)),""].join(".")}function Ge(){return typeof navigator!="undefined"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Kl(){return typeof window!="undefined"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ge())}function sp(){var n;let e=(n=ya())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Hl(){return typeof navigator!="undefined"&&navigator.userAgent==="Cloudflare-Workers"}function Wl(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Ql(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Jl(){let n=Ge();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Yl(){return!sp()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function _a(){try{return typeof indexedDB=="object"}catch{return!1}}function Xl(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var o;e(((o=i.error)===null||o===void 0?void 0:o.message)||"")}}catch(t){e(t)}})}var op="FirebaseError",nt=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=op,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Gt.prototype.create)}},Gt=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,o=this.errors[e],a=o?ap(o,r):"Error",u=`${this.serviceName}: ${a} (${i}).`;return new nt(i,u,r)}};function ap(n,e){return n.replace(cp,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var cp=/\{\$([^}]+)}/g;function hn(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let o=n[i],a=e[i];if($l(o)&&$l(a)){if(!hn(o,a))return!1}else if(o!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function $l(n){return n!==null&&typeof n=="object"}function Ns(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Rr(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,o]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(o)}}),e}function kr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Zl(n,e){let t=new ma(n,e);return t.subscribe.bind(t)}var ma=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");up(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=fa),i.error===void 0&&(i.error=fa),i.complete===void 0&&(i.complete=fa);let o=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),o}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console!="undefined"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function up(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function fa(){}var I_=4*60*60*1e3;function Se(n){return n&&n._delegate?n._delegate:n}var ot=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var On="[DEFAULT]";var va=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new Ds;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(o){if(i)return null;throw o}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(hp(e))try{this.getOrInitializeService({instanceIdentifier:On})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let o=this.getOrInitializeService({instanceIdentifier:i});r.resolve(o)}catch{}}}}clearInstance(e=On){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=On){return this.instances.has(e)}getOptions(e=On){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[o,a]of this.instancesDeferred.entries()){let u=this.normalizeInstanceIdentifier(o);r===u&&a.resolve(i)}return i}onInit(e,t){var r;let i=this.normalizeInstanceIdentifier(t),o=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;o.add(e),this.onInitCallbacks.set(i,o);let a=this.instances.get(i);return a&&e(a,i),()=>{o.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:lp(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=On){return this.component?this.component.multipleInstances?e:On:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function lp(n){return n===On?void 0:n}function hp(n){return n.instantiationMode==="EAGER"}var Os=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new va(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var dp=[],oe;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(oe||(oe={}));var fp={debug:oe.DEBUG,verbose:oe.VERBOSE,info:oe.INFO,warn:oe.WARN,error:oe.ERROR,silent:oe.SILENT},pp=oe.INFO,mp={[oe.DEBUG]:"log",[oe.VERBOSE]:"log",[oe.INFO]:"info",[oe.WARN]:"warn",[oe.ERROR]:"error"},gp=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=mp[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},dn=class{constructor(e){this.name=e,this._logLevel=pp,this._logHandler=gp,this._userLogHandler=null,dp.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in oe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?fp[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,oe.DEBUG,...e),this._logHandler(this,oe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,oe.VERBOSE,...e),this._logHandler(this,oe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,oe.INFO,...e),this._logHandler(this,oe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,oe.WARN,...e),this._logHandler(this,oe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,oe.ERROR,...e),this._logHandler(this,oe.ERROR,...e)}};var yp=(n,e)=>e.some(t=>n instanceof t),eh,th;function _p(){return eh||(eh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function vp(){return th||(th=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var nh=new WeakMap,Ia=new WeakMap,rh=new WeakMap,wa=new WeakMap,Ea=new WeakMap;function wp(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",o),n.removeEventListener("error",a)},o=()=>{t(xt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",o),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&nh.set(t,n)}).catch(()=>{}),Ea.set(e,n),e}function Ip(n){if(Ia.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",o),n.removeEventListener("error",a),n.removeEventListener("abort",a)},o=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",o),n.addEventListener("error",a),n.addEventListener("abort",a)});Ia.set(n,e)}var ba={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Ia.get(n);if(e==="objectStoreNames")return n.objectStoreNames||rh.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return xt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function ih(n){ba=n(ba)}function bp(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Vs(this),e,...t);return rh.set(r,e.sort?e.sort():[e]),xt(r)}:vp().includes(n)?function(...e){return n.apply(Vs(this),e),xt(nh.get(this))}:function(...e){return xt(n.apply(Vs(this),e))}}function Ep(n){return typeof n=="function"?bp(n):(n instanceof IDBTransaction&&Ip(n),yp(n,_p())?new Proxy(n,ba):n)}function xt(n){if(n instanceof IDBRequest)return wp(n);if(wa.has(n))return wa.get(n);let e=Ep(n);return e!==n&&(wa.set(n,e),Ea.set(e,n)),e}var Vs=n=>Ea.get(n);function oh(n,e,{blocked:t,upgrade:r,blocking:i,terminated:o}={}){let a=indexedDB.open(n,e),u=xt(a);return r&&a.addEventListener("upgradeneeded",d=>{r(xt(a.result),d.oldVersion,d.newVersion,xt(a.transaction),d)}),t&&a.addEventListener("blocked",d=>t(d.oldVersion,d.newVersion,d)),u.then(d=>{o&&d.addEventListener("close",()=>o()),i&&d.addEventListener("versionchange",p=>i(p.oldVersion,p.newVersion,p))}).catch(()=>{}),u}var Tp=["get","getKey","getAll","getAllKeys","count"],Ap=["put","add","delete","clear"],Ta=new Map;function sh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ta.get(e))return Ta.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=Ap.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Tp.includes(t)))return;let o=async function(a,...u){let d=this.transaction(a,i?"readwrite":"readonly"),p=d.store;return r&&(p=p.index(u.shift())),(await Promise.all([p[t](...u),i&&d.done]))[0]};return Ta.set(e,o),o}ih(n=>({...n,get:(e,t,r)=>sh(e,t)||n.get(e,t,r),has:(e,t)=>!!sh(e,t)||n.has(e,t)}));var Sa=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Sp(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function Sp(n){let e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}var xa="@firebase/app",ah="0.10.13";var Kt=new dn("@firebase/app"),xp="@firebase/app-compat",Rp="@firebase/analytics-compat",kp="@firebase/analytics",Pp="@firebase/app-check-compat",Cp="@firebase/app-check",Dp="@firebase/auth",Np="@firebase/auth-compat",Op="@firebase/database",Vp="@firebase/data-connect",Lp="@firebase/database-compat",Mp="@firebase/functions",Fp="@firebase/functions-compat",Up="@firebase/installations",$p="@firebase/installations-compat",qp="@firebase/messaging",Bp="@firebase/messaging-compat",jp="@firebase/performance",zp="@firebase/performance-compat",Gp="@firebase/remote-config",Kp="@firebase/remote-config-compat",Hp="@firebase/storage",Wp="@firebase/storage-compat",Qp="@firebase/firestore",Jp="@firebase/vertexai-preview",Yp="@firebase/firestore-compat",Xp="firebase",Zp="10.14.1";var em="[DEFAULT]",tm={[xa]:"fire-core",[xp]:"fire-core-compat",[kp]:"fire-analytics",[Rp]:"fire-analytics-compat",[Cp]:"fire-app-check",[Pp]:"fire-app-check-compat",[Dp]:"fire-auth",[Np]:"fire-auth-compat",[Op]:"fire-rtdb",[Vp]:"fire-data-connect",[Lp]:"fire-rtdb-compat",[Mp]:"fire-fn",[Fp]:"fire-fn-compat",[Up]:"fire-iid",[$p]:"fire-iid-compat",[qp]:"fire-fcm",[Bp]:"fire-fcm-compat",[jp]:"fire-perf",[zp]:"fire-perf-compat",[Gp]:"fire-rc",[Kp]:"fire-rc-compat",[Hp]:"fire-gcs",[Wp]:"fire-gcs-compat",[Qp]:"fire-fst",[Yp]:"fire-fst-compat",[Jp]:"fire-vertex","fire-js":"fire-js",[Xp]:"fire-js-all"};var Ra=new Map,nm=new Map,ka=new Map;function ch(n,e){try{n.container.addComponent(e)}catch(t){Kt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function fn(n){let e=n.name;if(ka.has(e))return Kt.debug(`There were multiple attempts to register component ${e}.`),!1;ka.set(e,n);for(let t of Ra.values())ch(t,n);for(let t of nm.values())ch(t,n);return!0}function Ls(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function pn(n){return n.settings!==void 0}var rm={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Vn=new Gt("app","Firebase",rm);var Pa=class{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new ot("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Vn.create("app-deleted",{appName:this._name})}};var Pr=Zp;function dh(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r=Object.assign({name:em,automaticDataCollectionEnabled:!1},e),i=r.name;if(typeof i!="string"||!i)throw Vn.create("bad-app-name",{appName:String(i)});if(t||(t=jl()),!t)throw Vn.create("no-options");let o=Ra.get(i);if(o){if(hn(t,o.options)&&hn(r,o.config))return o;throw Vn.create("duplicate-app",{appName:i})}let a=new Os(i);for(let d of ka.values())a.addComponent(d);let u=new Pa(t,r,a);return Ra.set(i,u),u}function mt(n,e,t){var r;let i=(r=tm[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);let o=i.match(/\s|\//),a=e.match(/\s|\//);if(o||a){let u=[`Unable to register library "${i}" with version "${e}":`];o&&u.push(`library name "${i}" contains illegal characters (whitespace or "/")`),o&&a&&u.push("and"),a&&u.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Kt.warn(u.join(" "));return}fn(new ot(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var im="firebase-heartbeat-database",sm=1,_i="firebase-heartbeat-store",Aa=null;function fh(){return Aa||(Aa=oh(im,sm,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(_i)}catch(t){console.warn(t)}}}}).catch(n=>{throw Vn.create("idb-open",{originalErrorMessage:n.message})})),Aa}async function om(n){try{let t=(await fh()).transaction(_i),r=await t.objectStore(_i).get(ph(n));return await t.done,r}catch(e){if(e instanceof nt)Kt.warn(e.message);else{let t=Vn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Kt.warn(t.message)}}}async function uh(n,e){try{let r=(await fh()).transaction(_i,"readwrite");await r.objectStore(_i).put(e,ph(n)),await r.done}catch(t){if(t instanceof nt)Kt.warn(t.message);else{let r=Vn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Kt.warn(r.message)}}}function ph(n){return`${n.name}!${n.options.appId}`}var am=1024,cm=30*24*60*60*1e3,Ca=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Da(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=lh();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(a=>a.date===o)?void 0:(this._heartbeatsCache.heartbeats.push({date:o,agent:i}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(a=>{let u=new Date(a.date).valueOf();return Date.now()-u<=cm}),this._storage.overwrite(this._heartbeatsCache))}catch(r){Kt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=lh(),{heartbeatsToSend:r,unsentEntries:i}=um(this._heartbeatsCache.heartbeats),o=yi(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(t){return Kt.warn(t),""}}};function lh(){return new Date().toISOString().substring(0,10)}function um(n,e=am){let t=[],r=n.slice();for(let i of n){let o=t.find(a=>a.agent===i.agent);if(o){if(o.dates.push(i.date),hh(t)>e){o.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),hh(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Da=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return _a()?Xl().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await om(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return uh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return uh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function hh(n){return yi(JSON.stringify({version:2,heartbeats:n})).length}function lm(n){fn(new ot("platform-logger",e=>new Sa(e),"PRIVATE")),fn(new ot("heartbeat",e=>new Ca(e),"PRIVATE")),mt(xa,ah,n),mt(xa,ah,"esm2017"),mt("fire-js","")}lm("");var hm="firebase",dm="10.14.1";mt(hm,dm,"app");function Ms(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function kh(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Ph=kh,Ch=new Gt("auth","Firebase",kh());var $s=new dn("@firebase/auth");function pm(n,...e){$s.logLevel<=oe.WARN&&$s.warn(`Auth (${Pr}): ${n}`,...e)}function Us(n,...e){$s.logLevel<=oe.ERROR&&$s.error(`Auth (${Pr}): ${n}`,...e)}function Ht(n,...e){throw Xa(n,...e)}function Cr(n,...e){return Xa(n,...e)}function Dh(n,e,t){let r=Object.assign(Object.assign({},Ph()),{[e]:t});return new Gt("auth","Firebase",r).create(e,{appName:n.name})}function Dr(n){return Dh(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Xa(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Ch.create(n,...e)}function J(n,e,...t){if(!n)throw Xa(e,...t)}function Rt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw Us(e),new Error(e)}function Mn(n,e){n||Rt(e)}function mm(){return mh()==="http:"||mh()==="https:"}function mh(){var n;return typeof self!="undefined"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function gm(){return typeof navigator!="undefined"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(mm()||Wl()||"connection"in navigator)?navigator.onLine:!0}function ym(){if(typeof navigator=="undefined")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var Fn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Mn(t>e,"Short delay should be less than long delay!"),this.isMobile=Kl()||Ql()}get(){return gm()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function _m(n,e){Mn(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var qs=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self!="undefined"&&"fetch"in self)return self.fetch;if(typeof globalThis!="undefined"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch!="undefined")return fetch;Rt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self!="undefined"&&"Headers"in self)return self.Headers;if(typeof globalThis!="undefined"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers!="undefined")return Headers;Rt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self!="undefined"&&"Response"in self)return self.Response;if(typeof globalThis!="undefined"&&globalThis.Response)return globalThis.Response;if(typeof Response!="undefined")return Response;Rt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var vm={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var wm=new Fn(3e4,6e4);function Ve(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Ye(n,e,t,r,i={}){return Nh(n,i,async()=>{let o={},a={};r&&(e==="GET"?a=r:o={body:JSON.stringify(r)});let u=Ns(Object.assign({key:n.config.apiKey},a)).slice(1),d=await n._getAdditionalHeaders();d["Content-Type"]="application/json",n.languageCode&&(d["X-Firebase-Locale"]=n.languageCode);let p=Object.assign({method:e,headers:d},o);return Hl()||(p.referrerPolicy="no-referrer"),qs.fetch()(Oh(n,n.config.apiHost,t,u),p)})}async function Nh(n,e,t){n._canInitEmulator=!1;let r=Object.assign(Object.assign({},vm),e);try{let i=new Va(n),o=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await o.json();if("needConfirmation"in a)throw vi(n,"account-exists-with-different-credential",a);if(o.ok&&!("errorMessage"in a))return a;{let u=o.ok?a.errorMessage:a.error.message,[d,p]=u.split(" : ");if(d==="FEDERATED_USER_ID_ALREADY_LINKED")throw vi(n,"credential-already-in-use",a);if(d==="EMAIL_EXISTS")throw vi(n,"email-already-in-use",a);if(d==="USER_DISABLED")throw vi(n,"user-disabled",a);let _=r[d]||d.toLowerCase().replace(/[_\s]+/g,"-");if(p)throw Dh(n,_,p);Ht(n,_)}}catch(i){if(i instanceof nt)throw i;Ht(n,"network-request-failed",{message:String(i)})}}async function Bn(n,e,t,r,i={}){let o=await Ye(n,e,t,r,i);return"mfaPendingCredential"in o&&Ht(n,"multi-factor-auth-required",{_serverResponse:o}),o}function Oh(n,e,t,r){let i=`${e}${t}?${r}`;return n.config.emulator?_m(n.config,i):`${n.config.apiScheme}://${i}`}function Im(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Va=class{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Cr(this.auth,"network-request-failed")),wm.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}};function vi(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=Cr(n,e,r);return i.customData._tokenResponse=t,i}function gh(n){return n!==void 0&&n.enterprise!==void 0}var La=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Im(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}};async function bm(n,e){return Ye(n,"GET","/v2/recaptchaConfig",Ve(n,e))}async function Em(n,e){return Ye(n,"POST","/v1/accounts:delete",e)}async function Vh(n,e){return Ye(n,"POST","/v1/accounts:lookup",e)}function wi(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Lh(n,e=!1){let t=Se(n),r=await t.getIdToken(e),i=Za(r);J(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let o=typeof i.firebase=="object"?i.firebase:void 0,a=o==null?void 0:o.sign_in_provider;return{claims:i,token:r,authTime:wi(Na(i.auth_time)),issuedAtTime:wi(Na(i.iat)),expirationTime:wi(Na(i.exp)),signInProvider:a||null,signInSecondFactor:(o==null?void 0:o.sign_in_second_factor)||null}}function Na(n){return Number(n)*1e3}function Za(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Us("JWT malformed, contained fewer than 3 sections"),null;try{let i=ga(t);return i?JSON.parse(i):(Us("Failed to decode base64 JWT payload"),null)}catch(i){return Us("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function yh(n){let e=Za(n);return J(e,"internal-error"),J(typeof e.exp!="undefined","internal-error"),J(typeof e.iat!="undefined","internal-error"),Number(e.exp)-Number(e.iat)}async function bi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof nt&&Tm(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function Tm({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var Ma=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var Ei=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=wi(this.lastLoginAt),this.creationTime=wi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function Bs(n){var e;let t=n.auth,r=await n.getIdToken(),i=await bi(n,Vh(t,{idToken:r}));J(i==null?void 0:i.users.length,t,"internal-error");let o=i.users[0];n._notifyReloadListener(o);let a=!((e=o.providerUserInfo)===null||e===void 0)&&e.length?Fh(o.providerUserInfo):[],u=Am(n.providerData,a),d=n.isAnonymous,p=!(n.email&&o.passwordHash)&&!(u!=null&&u.length),_=d?p:!1,x={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:u,metadata:new Ei(o.createdAt,o.lastLoginAt),isAnonymous:_};Object.assign(n,x)}async function Mh(n){let e=Se(n);await Bs(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Am(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Fh(n){return n.map(e=>{var{providerId:t}=e,r=Ms(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}async function Sm(n,e){let t=await Nh(n,{},async()=>{let r=Ns({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:o}=n.config,a=Oh(n,i,"/v1/token",`key=${o}`),u=await n._getAdditionalHeaders();return u["Content-Type"]="application/x-www-form-urlencoded",qs.fetch()(a,{method:"POST",headers:u,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function xm(n,e){return Ye(n,"POST","/v2/accounts:revokeToken",Ve(n,e))}var Ii=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){J(e.idToken,"internal-error"),J(typeof e.idToken!="undefined","internal-error"),J(typeof e.refreshToken!="undefined","internal-error");let t="expiresIn"in e&&typeof e.expiresIn!="undefined"?Number(e.expiresIn):yh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){J(e.length!==0,"internal-error");let t=yh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(J(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:o}=await Sm(e,t);this.updateTokensAndExpiration(r,i,Number(o))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:o}=t,a=new n;return r&&(J(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(J(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),o&&(J(typeof o=="number","internal-error",{appName:e}),a.expirationTime=o),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return Rt("not implemented")}};function mn(n,e){J(typeof n=="string"||typeof n=="undefined","internal-error",{appName:e})}var Or=class n{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,o=Ms(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Ma(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=o.displayName||null,this.email=o.email||null,this.emailVerified=o.emailVerified||!1,this.phoneNumber=o.phoneNumber||null,this.photoURL=o.photoURL||null,this.isAnonymous=o.isAnonymous||!1,this.tenantId=o.tenantId||null,this.providerData=o.providerData?[...o.providerData]:[],this.metadata=new Ei(o.createdAt||void 0,o.lastLoginAt||void 0)}async getIdToken(e){let t=await bi(this,this.stsTokenManager.getToken(this.auth,e));return J(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Lh(this,e)}reload(){return Mh(this)}_assign(e){this!==e&&(J(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){J(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Bs(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(pn(this.auth.app))return Promise.reject(Dr(this.auth));let e=await this.getIdToken();return await bi(this,Em(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,o,a,u,d,p,_;let x=(r=t.displayName)!==null&&r!==void 0?r:void 0,D=(i=t.email)!==null&&i!==void 0?i:void 0,F=(o=t.phoneNumber)!==null&&o!==void 0?o:void 0,B=(a=t.photoURL)!==null&&a!==void 0?a:void 0,G=(u=t.tenantId)!==null&&u!==void 0?u:void 0,$=(d=t._redirectEventId)!==null&&d!==void 0?d:void 0,Y=(p=t.createdAt)!==null&&p!==void 0?p:void 0,V=(_=t.lastLoginAt)!==null&&_!==void 0?_:void 0,{uid:se,emailVerified:re,isAnonymous:g,providerData:de,stsTokenManager:T}=t;J(se&&T,e,"internal-error");let v=Ii.fromJSON(this.name,T);J(typeof se=="string",e,"internal-error"),mn(x,e.name),mn(D,e.name),J(typeof re=="boolean",e,"internal-error"),J(typeof g=="boolean",e,"internal-error"),mn(F,e.name),mn(B,e.name),mn(G,e.name),mn($,e.name),mn(Y,e.name),mn(V,e.name);let E=new n({uid:se,auth:e,email:D,emailVerified:re,displayName:x,isAnonymous:g,photoURL:B,phoneNumber:F,tenantId:G,stsTokenManager:v,createdAt:Y,lastLoginAt:V});return de&&Array.isArray(de)&&(E.providerData=de.map(A=>Object.assign({},A))),$&&(E._redirectEventId=$),E}static async _fromIdTokenResponse(e,t,r=!1){let i=new Ii;i.updateFromServerResponse(t);let o=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Bs(o),o}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];J(i.localId!==void 0,"internal-error");let o=i.providerUserInfo!==void 0?Fh(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!(o!=null&&o.length),u=new Ii;u.updateFromIdToken(r);let d=new n({uid:i.localId,auth:e,stsTokenManager:u,isAnonymous:a}),p={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new Ei(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(o!=null&&o.length)};return Object.assign(d,p),d}};var _h=new Map;function Ln(n){Mn(n instanceof Function,"Expected a class definition");let e=_h.get(n);return e?(Mn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,_h.set(n,e),e)}var js=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};js.type="NONE";var Fa=js;function Oa(n,e,t){return`firebase:${n}:${e}:${t}`}var zs=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:o}=this.auth;this.fullUserKey=Oa(this.userKey,i.apiKey,o),this.fullPersistenceKey=Oa("persistence",i.apiKey,o),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);return e?Or._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Ln(Fa),e,r);let i=(await Promise.all(t.map(async p=>{if(await p._isAvailable())return p}))).filter(p=>p),o=i[0]||Ln(Fa),a=Oa(r,e.config.apiKey,e.name),u=null;for(let p of t)try{let _=await p._get(a);if(_){let x=Or._fromJSON(e,_);p!==o&&(u=x),o=p;break}}catch{}let d=i.filter(p=>p._shouldAllowMigration);return!o._shouldAllowMigration||!d.length?new n(o,e,r):(o=d[0],u&&await o._set(a,u.toJSON()),await Promise.all(t.map(async p=>{if(p!==o)try{await p._remove(a)}catch{}})),new n(o,e,r))}};function vh(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Uh(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Rm(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(qh(e))return"Blackberry";if(Bh(e))return"Webos";if(km(e))return"Safari";if((e.includes("chrome/")||Pm(e))&&!e.includes("edge/"))return"Chrome";if($h(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Rm(n=Ge()){return/firefox\//i.test(n)}function km(n=Ge()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Pm(n=Ge()){return/crios\//i.test(n)}function Uh(n=Ge()){return/iemobile/i.test(n)}function $h(n=Ge()){return/android/i.test(n)}function qh(n=Ge()){return/blackberry/i.test(n)}function Bh(n=Ge()){return/webos/i.test(n)}function Cm(n=Ge()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Dm(){return Jl()&&document.documentMode===10}function Nm(n=Ge()){return Cm(n)||$h(n)||Bh(n)||qh(n)||/windows phone/i.test(n)||Uh(n)}function jh(n,e=[]){let t;switch(n){case"Browser":t=vh(Ge());break;case"Worker":t=`${vh(Ge())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Pr}/${r}`}var Ua=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=o=>new Promise((a,u)=>{try{let d=e(o);a(d)}catch(d){u(d)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}};async function Om(n,e={}){return Ye(n,"GET","/v2/passwordPolicy",Ve(n,e))}var Vm=6,$a=class{constructor(e){var t,r,i,o;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:Vm,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(o=e.forceUpgradeOnSignin)!==null&&o!==void 0?o:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,o,a,u;let d={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,d),this.validatePasswordCharacterOptions(e,d),d.isValid&&(d.isValid=(t=d.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),d.isValid&&(d.isValid=(r=d.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),d.isValid&&(d.isValid=(i=d.containsLowercaseLetter)!==null&&i!==void 0?i:!0),d.isValid&&(d.isValid=(o=d.containsUppercaseLetter)!==null&&o!==void 0?o:!0),d.isValid&&(d.isValid=(a=d.containsNumericCharacter)!==null&&a!==void 0?a:!0),d.isValid&&(d.isValid=(u=d.containsNonAlphanumericCharacter)!==null&&u!==void 0?u:!0),d}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,o){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=o))}};var qa=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Gs(this),this.idTokenSubscription=new Gs(this),this.beforeStateQueue=new Ua(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Ch,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Ln(t)),this._initializationPromise=this.queue(async()=>{var r,i;if(!this._deleted&&(this.persistenceManager=await zs.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Vh(this,{idToken:e}),r=await Or._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(pn(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(u=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(u,u))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),i=r,o=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,u=i==null?void 0:i._redirectEventId,d=await this.tryRedirectSignIn(e);(!a||a===u)&&(d!=null&&d.user)&&(i=d.user,o=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(o)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return J(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Bs(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=ym()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(pn(this.app))return Promise.reject(Dr(this));let t=e?Se(e):null;return t&&J(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&J(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return pn(this.app)?Promise.reject(Dr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return pn(this.app)?Promise.reject(Dr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Ln(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Om(this),t=new $a(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Gt("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await xm(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Ln(e)||this._popupRedirectResolver;J(t,this,"argument-error"),this.redirectPersistenceManager=await zs.create(this,[Ln(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let o=typeof t=="function"?t:t.next.bind(t),a=!1,u=this._isInitialized?Promise.resolve():this._initializationPromise;if(J(u,this,"internal-error"),u.then(()=>{a||o(this.currentUser)}),typeof t=="function"){let d=e.addObserver(t,r,i);return()=>{a=!0,d()}}else{let d=e.addObserver(t);return()=>{a=!0,d()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return J(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=jh(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&pm(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}};function io(n){return Se(n)}var Gs=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Zl(t=>this.observer=t)}get next(){return J(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var ec={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Lm(n){ec=n}function Mm(n){return ec.loadJS(n)}function Fm(){return ec.recaptchaEnterpriseScript}function Um(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var $m="recaptcha-enterprise",qm="NO_RECAPTCHA",Ba=class{constructor(e){this.type=$m,this.auth=io(e)}async verify(e="verify",t=!1){async function r(o){if(!t){if(o.tenantId==null&&o._agentRecaptchaConfig!=null)return o._agentRecaptchaConfig.siteKey;if(o.tenantId!=null&&o._tenantRecaptchaConfigs[o.tenantId]!==void 0)return o._tenantRecaptchaConfigs[o.tenantId].siteKey}return new Promise(async(a,u)=>{bm(o,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(d=>{if(d.recaptchaKey===void 0)u(new Error("recaptcha Enterprise site key undefined"));else{let p=new La(d);return o.tenantId==null?o._agentRecaptchaConfig=p:o._tenantRecaptchaConfigs[o.tenantId]=p,a(p.siteKey)}}).catch(d=>{u(d)})})}function i(o,a,u){let d=window.grecaptcha;gh(d)?d.enterprise.ready(()=>{d.enterprise.execute(o,{action:e}).then(p=>{a(p)}).catch(()=>{a(qm)})}):u(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((o,a)=>{r(this.auth).then(u=>{if(!t&&gh(window.grecaptcha))i(u,o,a);else{if(typeof window=="undefined"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let d=Fm();d.length!==0&&(d+=u),Mm(d).then(()=>{i(u,o,a)}).catch(p=>{a(p)})}}).catch(u=>{a(u)})})}};async function wh(n,e,t,r=!1){let i=new Ba(n),o;try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}let a=Object.assign({},e);return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function Ih(n,e,t,r){var i;if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let o=await wh(n,e,t,t==="getOobCode");return r(n,o)}else return r(n,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await wh(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(o)})}function tc(n,e){let t=Ls(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),o=t.getOptions();if(hn(o,e!=null?e:{}))return i;Ht(i,"already-initialized")}return t.initialize({options:e})}function Bm(n,e){let t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(Ln);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function nc(n,e,t){let r=io(n);J(r._canInitEmulator,r,"emulator-config-failed"),J(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let i=!!(t!=null&&t.disableWarnings),o=zh(e),{host:a,port:u}=jm(e),d=u===null?"":`:${u}`;r.config.emulator={url:`${o}//${a}${d}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:a,port:u,protocol:o.replace(":",""),options:Object.freeze({disableWarnings:i})}),i||zm()}function zh(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function jm(n){let e=zh(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let o=i[1];return{host:o,port:bh(r.substr(o.length+1))}}else{let[o,a]=r.split(":");return{host:o,port:bh(a)}}}function bh(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function zm(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console!="undefined"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window!="undefined"&&typeof document!="undefined"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var Un=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Rt("not implemented")}_getIdTokenResponse(e){return Rt("not implemented")}_linkToIdToken(e,t){return Rt("not implemented")}_getReauthenticationResolver(e){return Rt("not implemented")}};async function Gm(n,e){return Ye(n,"POST","/v1/accounts:signUp",e)}async function Km(n,e){return Bn(n,"POST","/v1/accounts:signInWithPassword",Ve(n,e))}async function Hm(n,e){return Bn(n,"POST","/v1/accounts:signInWithEmailLink",Ve(n,e))}async function Wm(n,e){return Bn(n,"POST","/v1/accounts:signInWithEmailLink",Ve(n,e))}var Ti=class n extends Un{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ih(e,t,"signInWithPassword",Km);case"emailLink":return Hm(e,{email:this._email,oobCode:this._password});default:Ht(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ih(e,r,"signUpPassword",Gm);case"emailLink":return Wm(e,{idToken:t,email:this._email,oobCode:this._password});default:Ht(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function Nr(n,e){return Bn(n,"POST","/v1/accounts:signInWithIdp",Ve(n,e))}var Qm="http://localhost",$n=class n extends Un{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Ht("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,o=Ms(t,["providerId","signInMethod"]);if(!r||!i)return null;let a=new n(r,i);return a.idToken=o.idToken||void 0,a.accessToken=o.accessToken||void 0,a.secret=o.secret,a.nonce=o.nonce,a.pendingToken=o.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Nr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Nr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Nr(e,t)}buildRequest(){let e={requestUri:Qm,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Ns(t)}return e}};async function Jm(n,e){return Ye(n,"POST","/v1/accounts:sendVerificationCode",Ve(n,e))}async function Ym(n,e){return Bn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ve(n,e))}async function Xm(n,e){let t=await Bn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ve(n,e));if(t.temporaryProof)throw vi(n,"account-exists-with-different-credential",t);return t}var Zm={USER_NOT_FOUND:"user-not-found"};async function eg(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return Bn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ve(n,t),Zm)}var Ai=class n extends Un{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Ym(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return Xm(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return eg(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:o}=e;return!r&&!t&&!i&&!o?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:o})}};function tg(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function ng(n){let e=Rr(kr(n)).link,t=e?Rr(kr(e)).deep_link_id:null,r=Rr(kr(n)).deep_link_id;return(r?Rr(kr(r)).link:null)||r||t||e||n}var Ks=class n{constructor(e){var t,r,i,o,a,u;let d=Rr(kr(e)),p=(t=d.apiKey)!==null&&t!==void 0?t:null,_=(r=d.oobCode)!==null&&r!==void 0?r:null,x=tg((i=d.mode)!==null&&i!==void 0?i:null);J(p&&_&&x,"argument-error"),this.apiKey=p,this.operation=x,this.code=_,this.continueUrl=(o=d.continueUrl)!==null&&o!==void 0?o:null,this.languageCode=(a=d.languageCode)!==null&&a!==void 0?a:null,this.tenantId=(u=d.tenantId)!==null&&u!==void 0?u:null}static parseLink(e){let t=ng(e);try{return new n(t)}catch{return null}}};var Vr=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Ti._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=Ks.parseLink(t);return J(r,"argument-error"),Ti._fromEmailAndCode(e,r.code,r.tenantId)}};Vr.PROVIDER_ID="password";Vr.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Vr.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var ja=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var Lr=class extends ja{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Si=class n extends Lr{constructor(){super("facebook.com")}static credential(e){return $n._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Si.FACEBOOK_SIGN_IN_METHOD="facebook.com";Si.PROVIDER_ID="facebook.com";var xi=class n extends Lr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return $n._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};xi.GOOGLE_SIGN_IN_METHOD="google.com";xi.PROVIDER_ID="google.com";var Ri=class n extends Lr{constructor(){super("github.com")}static credential(e){return $n._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ri.GITHUB_SIGN_IN_METHOD="github.com";Ri.PROVIDER_ID="github.com";var ki=class n extends Lr{constructor(){super("twitter.com")}static credential(e,t){return $n._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};ki.TWITTER_SIGN_IN_METHOD="twitter.com";ki.PROVIDER_ID="twitter.com";var Pi=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let o=await Or._fromIdTokenResponse(e,r,i),a=Eh(r);return new n({user:o,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Eh(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Eh(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var za=class n extends nt{constructor(e,t,r,i){var o;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(o=e.tenantId)!==null&&o!==void 0?o:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function Gh(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(o=>{throw o.code==="auth/multi-factor-auth-required"?za._fromErrorAndOperation(n,o,e,r):o})}async function rg(n,e,t=!1){let r=await bi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Pi._forOperation(n,"link",r)}async function ig(n,e,t=!1){let{auth:r}=n;if(pn(r.app))return Promise.reject(Dr(r));let i="reauthenticate";try{let o=await bi(n,Gh(r,i,e,n),t);J(o.idToken,r,"internal-error");let a=Za(o.idToken);J(a,r,"internal-error");let{sub:u}=a;return J(n.uid===u,r,"user-mismatch"),Pi._forOperation(n,i,o)}catch(o){throw(o==null?void 0:o.code)==="auth/user-not-found"&&Ht(r,"user-mismatch"),o}}async function sg(n,e,t=!1){if(pn(n.app))return Promise.reject(Dr(n));let r="signIn",i=await Gh(n,r,e),o=await Pi._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(o.user),o}function rc(n,e,t,r){return Se(n).onAuthStateChanged(e,t,r)}function og(n,e){return Ye(n,"POST","/v2/accounts/mfaEnrollment:start",Ve(n,e))}function ag(n,e){return Ye(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ve(n,e))}function cg(n,e){return Ye(n,"POST","/v2/accounts/mfaEnrollment:start",Ve(n,e))}function ug(n,e){return Ye(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ve(n,e))}var Hs="__sak";var Ws=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Hs,"1"),this.storage.removeItem(Hs),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var lg=1e3,hg=10,Qs=class extends Ws{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Nm(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,u,d)=>{this.notifyListeners(a,d)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},o=this.storage.getItem(r);Dm()&&o!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,hg):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},lg)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Qs.type="LOCAL";var ic=Qs;var Ga=class extends Ws{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Ga.type="SESSION";function dg(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Js=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:o}=t.data,a=this.handlersMap[i];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let u=Array.from(a).map(async p=>p(t.origin,o)),d=await dg(u);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:d})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Js.receivers=[];function Kh(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var Ka=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel!="undefined"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let o,a;return new Promise((u,d)=>{let p=Kh("",20);i.port1.start();let _=setTimeout(()=>{d(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(x){let D=x;if(D.data.eventId===p)switch(D.data.status){case"ack":clearTimeout(_),o=setTimeout(()=>{d(new Error("timeout"))},3e3);break;case"done":clearTimeout(o),u(D.data.response);break;default:clearTimeout(_),clearTimeout(o),d(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:p,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function Th(){return window}function Hh(){return typeof Th().WorkerGlobalScope!="undefined"&&typeof Th().importScripts=="function"}async function fg(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function pg(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function mg(){return Hh()?self:null}var Wh="firebaseLocalStorageDb",gg=1,Ys="firebaseLocalStorage",Qh="fbase_key",qn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function so(n,e){return n.transaction([Ys],e?"readwrite":"readonly").objectStore(Ys)}function yg(){let n=indexedDB.deleteDatabase(Wh);return new qn(n).toPromise()}function Ha(){let n=indexedDB.open(Wh,gg);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Ys,{keyPath:Qh})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(Ys)?e(r):(r.close(),await yg(),e(await Ha()))})})}async function Ah(n,e,t){let r=so(n,!0).put({[Qh]:e,value:t});return new qn(r).toPromise()}async function _g(n,e){let t=so(n,!1).get(e),r=await new qn(t).toPromise();return r===void 0?null:r.value}function Sh(n,e){let t=so(n,!0).delete(e);return new qn(t).toPromise()}var vg=800,wg=3,Xs=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ha(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>wg)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Hh()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Js._getInstance(mg()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await fg(),!this.activeServiceWorker)return;this.sender=new Ka(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||pg()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Ha();return await Ah(e,Hs,"1"),await Sh(e,Hs),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Ah(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>_g(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Sh(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let o=so(i,!1).getAll();return new qn(o).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:o}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(o)&&(this.notifyListeners(i,o),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),vg)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Xs.type="LOCAL";var sc=Xs;function Ig(n,e){return Ye(n,"POST","/v2/accounts/mfaSignIn:start",Ve(n,e))}function bg(n,e){return Ye(n,"POST","/v2/accounts/mfaSignIn:finalize",Ve(n,e))}function Eg(n,e){return Ye(n,"POST","/v2/accounts/mfaSignIn:finalize",Ve(n,e))}var Y_=Um("rcb"),X_=new Fn(3e4,6e4);var Tg="recaptcha";async function Ag(n,e,t){var r;let i=await t.verify();try{J(typeof i=="string",n,"argument-error"),J(t.type===Tg,n,"argument-error");let o;if(typeof e=="string"?o={phoneNumber:e}:o=e,"session"in o){let a=o.session;if("phoneNumber"in o)return J(a.type==="enroll",n,"internal-error"),(await og(n,{idToken:a.credential,phoneEnrollmentInfo:{phoneNumber:o.phoneNumber,recaptchaToken:i}})).phoneSessionInfo.sessionInfo;{J(a.type==="signin",n,"internal-error");let u=((r=o.multiFactorHint)===null||r===void 0?void 0:r.uid)||o.multiFactorUid;return J(u,n,"missing-multi-factor-info"),(await Ig(n,{mfaPendingCredential:a.credential,mfaEnrollmentId:u,phoneSignInInfo:{recaptchaToken:i}})).phoneResponseInfo.sessionInfo}}else{let{sessionInfo:a}=await Jm(n,{phoneNumber:o.phoneNumber,recaptchaToken:i});return a}}finally{t._reset()}}var Ci=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=io(e)}verifyPhoneNumber(e,t){return Ag(this.auth,e,Se(t))}static credential(e,t){return Ai._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?Ai._fromTokenResponse(t,r):null}};Ci.PROVIDER_ID="phone";Ci.PHONE_SIGN_IN_METHOD="phone";var Di=class extends Un{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Nr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Nr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Nr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Sg(n){return sg(n.auth,new Di(n),n.bypassAuthState)}function xg(n){let{auth:e,user:t}=n;return J(t,e,"internal-error"),ig(t,new Di(n),n.bypassAuthState)}async function Rg(n){let{auth:e,user:t}=n;return J(t,e,"internal-error"),rg(t,new Di(n),n.bypassAuthState)}var Wa=class{constructor(e,t,r,i,o=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=o,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:o,error:a,type:u}=e;if(a){this.reject(a);return}let d={auth:this.auth,requestUri:t,sessionId:r,tenantId:o||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(u)(d))}catch(p){this.reject(p)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Sg;case"linkViaPopup":case"linkViaRedirect":return Rg;case"reauthViaPopup":case"reauthViaRedirect":return xg;default:Ht(this.auth,"internal-error")}}resolve(e){Mn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Mn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var kg=new Fn(2e3,1e4);var Qa=class n extends Wa{constructor(e,t,r,i,o){super(e,t,i,o),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return J(e,this.auth,"internal-error"),e}async onExecution(){Mn(this.filter.length===1,"Popup operations only handle one event");let e=Kh();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Cr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Cr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Cr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,kg.get())};e()}};Qa.currentPopupAction=null;var Z_=10*60*1e3;var ev=new Fn(3e4,6e4);var tv=new Fn(5e3,15e3);var nv=encodeURIComponent("fac");var Zs=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return Rt("unexpected MultiFactorSessionType")}}},Ja=class n extends Zs{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return ag(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return bg(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},eo=class{constructor(){}static assertion(e){return Ja._fromCredential(e)}};eo.FACTOR_ID="phone";var to=class{static assertionForEnrollment(e,t){return no._fromSecret(e,t)}static assertionForSignIn(e,t){return no._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;J(typeof((t=r.user)===null||t===void 0?void 0:t.auth)!="undefined","internal-error");let i=await cg(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return ro._fromStartTotpMfaEnrollmentResponse(i,r.user.auth)}};to.FACTOR_ID="totp";var no=class n extends Zs{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return J(typeof this.secret!="undefined",e,"argument-error"),ug(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){J(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return Eg(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},ro=class n{constructor(e,t,r,i,o,a,u){this.sessionInfo=a,this.auth=u,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=o}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var r;let i=!1;return(Fs(e)||Fs(t))&&(i=!0),i&&(Fs(e)&&(e=((r=this.auth.currentUser)===null||r===void 0?void 0:r.email)||"unknownuser"),Fs(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Fs(n){return typeof n=="undefined"||(n==null?void 0:n.length)===0}var xh="@firebase/auth",Rh="1.7.9";var Ya=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){J(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function Pg(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Cg(n){fn(new ot("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),o=e.getProvider("app-check-internal"),{apiKey:a,authDomain:u}=r.options;J(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let d={apiKey:a,authDomain:u,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:jh(n)},p=new qa(r,i,o,d);return Bm(p,t),p},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),fn(new ot("auth-internal",e=>{let t=io(e.getProvider("auth").getImmediate());return(r=>new Ya(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),mt(xh,Rh,Pg(n)),mt(xh,Rh,"esm2017")}var Dg=5*60,rv=zl("authIdTokenMaxAge")||Dg;function Ng(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}Lm({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let o=Cr("internal-error");o.customData=i,t(o)},r.type="text/javascript",r.charset="UTF-8",Ng().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Cg("Browser");var Jh=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Yh={};var gn,oc;(function(){var n;function e(T,v){function E(){}E.prototype=v.prototype,T.D=v.prototype,T.prototype=new E,T.prototype.constructor=T,T.C=function(A,R,P){for(var I=Array(arguments.length-2),Je=2;Je<arguments.length;Je++)I[Je-2]=arguments[Je];return v.prototype[R].apply(A,I)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(T,v,E){E||(E=0);var A=Array(16);if(typeof v=="string")for(var R=0;16>R;++R)A[R]=v.charCodeAt(E++)|v.charCodeAt(E++)<<8|v.charCodeAt(E++)<<16|v.charCodeAt(E++)<<24;else for(R=0;16>R;++R)A[R]=v[E++]|v[E++]<<8|v[E++]<<16|v[E++]<<24;v=T.g[0],E=T.g[1],R=T.g[2];var P=T.g[3],I=v+(P^E&(R^P))+A[0]+3614090360&4294967295;v=E+(I<<7&4294967295|I>>>25),I=P+(R^v&(E^R))+A[1]+3905402710&4294967295,P=v+(I<<12&4294967295|I>>>20),I=R+(E^P&(v^E))+A[2]+606105819&4294967295,R=P+(I<<17&4294967295|I>>>15),I=E+(v^R&(P^v))+A[3]+3250441966&4294967295,E=R+(I<<22&4294967295|I>>>10),I=v+(P^E&(R^P))+A[4]+4118548399&4294967295,v=E+(I<<7&4294967295|I>>>25),I=P+(R^v&(E^R))+A[5]+1200080426&4294967295,P=v+(I<<12&4294967295|I>>>20),I=R+(E^P&(v^E))+A[6]+2821735955&4294967295,R=P+(I<<17&4294967295|I>>>15),I=E+(v^R&(P^v))+A[7]+4249261313&4294967295,E=R+(I<<22&4294967295|I>>>10),I=v+(P^E&(R^P))+A[8]+1770035416&4294967295,v=E+(I<<7&4294967295|I>>>25),I=P+(R^v&(E^R))+A[9]+2336552879&4294967295,P=v+(I<<12&4294967295|I>>>20),I=R+(E^P&(v^E))+A[10]+4294925233&4294967295,R=P+(I<<17&4294967295|I>>>15),I=E+(v^R&(P^v))+A[11]+2304563134&4294967295,E=R+(I<<22&4294967295|I>>>10),I=v+(P^E&(R^P))+A[12]+1804603682&4294967295,v=E+(I<<7&4294967295|I>>>25),I=P+(R^v&(E^R))+A[13]+4254626195&4294967295,P=v+(I<<12&4294967295|I>>>20),I=R+(E^P&(v^E))+A[14]+2792965006&4294967295,R=P+(I<<17&4294967295|I>>>15),I=E+(v^R&(P^v))+A[15]+1236535329&4294967295,E=R+(I<<22&4294967295|I>>>10),I=v+(R^P&(E^R))+A[1]+4129170786&4294967295,v=E+(I<<5&4294967295|I>>>27),I=P+(E^R&(v^E))+A[6]+3225465664&4294967295,P=v+(I<<9&4294967295|I>>>23),I=R+(v^E&(P^v))+A[11]+643717713&4294967295,R=P+(I<<14&4294967295|I>>>18),I=E+(P^v&(R^P))+A[0]+3921069994&4294967295,E=R+(I<<20&4294967295|I>>>12),I=v+(R^P&(E^R))+A[5]+3593408605&4294967295,v=E+(I<<5&4294967295|I>>>27),I=P+(E^R&(v^E))+A[10]+38016083&4294967295,P=v+(I<<9&4294967295|I>>>23),I=R+(v^E&(P^v))+A[15]+3634488961&4294967295,R=P+(I<<14&4294967295|I>>>18),I=E+(P^v&(R^P))+A[4]+3889429448&4294967295,E=R+(I<<20&4294967295|I>>>12),I=v+(R^P&(E^R))+A[9]+568446438&4294967295,v=E+(I<<5&4294967295|I>>>27),I=P+(E^R&(v^E))+A[14]+3275163606&4294967295,P=v+(I<<9&4294967295|I>>>23),I=R+(v^E&(P^v))+A[3]+4107603335&4294967295,R=P+(I<<14&4294967295|I>>>18),I=E+(P^v&(R^P))+A[8]+1163531501&4294967295,E=R+(I<<20&4294967295|I>>>12),I=v+(R^P&(E^R))+A[13]+2850285829&4294967295,v=E+(I<<5&4294967295|I>>>27),I=P+(E^R&(v^E))+A[2]+4243563512&4294967295,P=v+(I<<9&4294967295|I>>>23),I=R+(v^E&(P^v))+A[7]+1735328473&4294967295,R=P+(I<<14&4294967295|I>>>18),I=E+(P^v&(R^P))+A[12]+2368359562&4294967295,E=R+(I<<20&4294967295|I>>>12),I=v+(E^R^P)+A[5]+4294588738&4294967295,v=E+(I<<4&4294967295|I>>>28),I=P+(v^E^R)+A[8]+2272392833&4294967295,P=v+(I<<11&4294967295|I>>>21),I=R+(P^v^E)+A[11]+1839030562&4294967295,R=P+(I<<16&4294967295|I>>>16),I=E+(R^P^v)+A[14]+4259657740&4294967295,E=R+(I<<23&4294967295|I>>>9),I=v+(E^R^P)+A[1]+2763975236&4294967295,v=E+(I<<4&4294967295|I>>>28),I=P+(v^E^R)+A[4]+1272893353&4294967295,P=v+(I<<11&4294967295|I>>>21),I=R+(P^v^E)+A[7]+4139469664&4294967295,R=P+(I<<16&4294967295|I>>>16),I=E+(R^P^v)+A[10]+3200236656&4294967295,E=R+(I<<23&4294967295|I>>>9),I=v+(E^R^P)+A[13]+681279174&4294967295,v=E+(I<<4&4294967295|I>>>28),I=P+(v^E^R)+A[0]+3936430074&4294967295,P=v+(I<<11&4294967295|I>>>21),I=R+(P^v^E)+A[3]+3572445317&4294967295,R=P+(I<<16&4294967295|I>>>16),I=E+(R^P^v)+A[6]+76029189&4294967295,E=R+(I<<23&4294967295|I>>>9),I=v+(E^R^P)+A[9]+3654602809&4294967295,v=E+(I<<4&4294967295|I>>>28),I=P+(v^E^R)+A[12]+3873151461&4294967295,P=v+(I<<11&4294967295|I>>>21),I=R+(P^v^E)+A[15]+530742520&4294967295,R=P+(I<<16&4294967295|I>>>16),I=E+(R^P^v)+A[2]+3299628645&4294967295,E=R+(I<<23&4294967295|I>>>9),I=v+(R^(E|~P))+A[0]+4096336452&4294967295,v=E+(I<<6&4294967295|I>>>26),I=P+(E^(v|~R))+A[7]+1126891415&4294967295,P=v+(I<<10&4294967295|I>>>22),I=R+(v^(P|~E))+A[14]+2878612391&4294967295,R=P+(I<<15&4294967295|I>>>17),I=E+(P^(R|~v))+A[5]+4237533241&4294967295,E=R+(I<<21&4294967295|I>>>11),I=v+(R^(E|~P))+A[12]+1700485571&4294967295,v=E+(I<<6&4294967295|I>>>26),I=P+(E^(v|~R))+A[3]+2399980690&4294967295,P=v+(I<<10&4294967295|I>>>22),I=R+(v^(P|~E))+A[10]+4293915773&4294967295,R=P+(I<<15&4294967295|I>>>17),I=E+(P^(R|~v))+A[1]+2240044497&4294967295,E=R+(I<<21&4294967295|I>>>11),I=v+(R^(E|~P))+A[8]+1873313359&4294967295,v=E+(I<<6&4294967295|I>>>26),I=P+(E^(v|~R))+A[15]+4264355552&4294967295,P=v+(I<<10&4294967295|I>>>22),I=R+(v^(P|~E))+A[6]+2734768916&4294967295,R=P+(I<<15&4294967295|I>>>17),I=E+(P^(R|~v))+A[13]+1309151649&4294967295,E=R+(I<<21&4294967295|I>>>11),I=v+(R^(E|~P))+A[4]+4149444226&4294967295,v=E+(I<<6&4294967295|I>>>26),I=P+(E^(v|~R))+A[11]+3174756917&4294967295,P=v+(I<<10&4294967295|I>>>22),I=R+(v^(P|~E))+A[2]+718787259&4294967295,R=P+(I<<15&4294967295|I>>>17),I=E+(P^(R|~v))+A[9]+3951481745&4294967295,T.g[0]=T.g[0]+v&4294967295,T.g[1]=T.g[1]+(R+(I<<21&4294967295|I>>>11))&4294967295,T.g[2]=T.g[2]+R&4294967295,T.g[3]=T.g[3]+P&4294967295}r.prototype.u=function(T,v){v===void 0&&(v=T.length);for(var E=v-this.blockSize,A=this.B,R=this.h,P=0;P<v;){if(R==0)for(;P<=E;)i(this,T,P),P+=this.blockSize;if(typeof T=="string"){for(;P<v;)if(A[R++]=T.charCodeAt(P++),R==this.blockSize){i(this,A),R=0;break}}else for(;P<v;)if(A[R++]=T[P++],R==this.blockSize){i(this,A),R=0;break}}this.h=R,this.o+=v},r.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var v=1;v<T.length-8;++v)T[v]=0;var E=8*this.o;for(v=T.length-8;v<T.length;++v)T[v]=E&255,E/=256;for(this.u(T),T=Array(16),v=E=0;4>v;++v)for(var A=0;32>A;A+=8)T[E++]=this.g[v]>>>A&255;return T};function o(T,v){var E=u;return Object.prototype.hasOwnProperty.call(E,T)?E[T]:E[T]=v(T)}function a(T,v){this.h=v;for(var E=[],A=!0,R=T.length-1;0<=R;R--){var P=T[R]|0;A&&P==v||(E[R]=P,A=!1)}this.g=E}var u={};function d(T){return-128<=T&&128>T?o(T,function(v){return new a([v|0],0>v?-1:0)}):new a([T|0],0>T?-1:0)}function p(T){if(isNaN(T)||!isFinite(T))return x;if(0>T)return $(p(-T));for(var v=[],E=1,A=0;T>=E;A++)v[A]=T/E|0,E*=4294967296;return new a(v,0)}function _(T,v){if(T.length==0)throw Error("number format error: empty string");if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(T.charAt(0)=="-")return $(_(T.substring(1),v));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var E=p(Math.pow(v,8)),A=x,R=0;R<T.length;R+=8){var P=Math.min(8,T.length-R),I=parseInt(T.substring(R,R+P),v);8>P?(P=p(Math.pow(v,P)),A=A.j(P).add(p(I))):(A=A.j(E),A=A.add(p(I)))}return A}var x=d(0),D=d(1),F=d(16777216);n=a.prototype,n.m=function(){if(G(this))return-$(this).m();for(var T=0,v=1,E=0;E<this.g.length;E++){var A=this.i(E);T+=(0<=A?A:4294967296+A)*v,v*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if(B(this))return"0";if(G(this))return"-"+$(this).toString(T);for(var v=p(Math.pow(T,6)),E=this,A="";;){var R=re(E,v).g;E=Y(E,R.j(v));var P=((0<E.g.length?E.g[0]:E.h)>>>0).toString(T);if(E=R,B(E))return P+A;for(;6>P.length;)P="0"+P;A=P+A}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function B(T){if(T.h!=0)return!1;for(var v=0;v<T.g.length;v++)if(T.g[v]!=0)return!1;return!0}function G(T){return T.h==-1}n.l=function(T){return T=Y(this,T),G(T)?-1:B(T)?0:1};function $(T){for(var v=T.g.length,E=[],A=0;A<v;A++)E[A]=~T.g[A];return new a(E,~T.h).add(D)}n.abs=function(){return G(this)?$(this):this},n.add=function(T){for(var v=Math.max(this.g.length,T.g.length),E=[],A=0,R=0;R<=v;R++){var P=A+(this.i(R)&65535)+(T.i(R)&65535),I=(P>>>16)+(this.i(R)>>>16)+(T.i(R)>>>16);A=I>>>16,P&=65535,I&=65535,E[R]=I<<16|P}return new a(E,E[E.length-1]&-2147483648?-1:0)};function Y(T,v){return T.add($(v))}n.j=function(T){if(B(this)||B(T))return x;if(G(this))return G(T)?$(this).j($(T)):$($(this).j(T));if(G(T))return $(this.j($(T)));if(0>this.l(F)&&0>T.l(F))return p(this.m()*T.m());for(var v=this.g.length+T.g.length,E=[],A=0;A<2*v;A++)E[A]=0;for(A=0;A<this.g.length;A++)for(var R=0;R<T.g.length;R++){var P=this.i(A)>>>16,I=this.i(A)&65535,Je=T.i(R)>>>16,Zt=T.i(R)&65535;E[2*A+2*R]+=I*Zt,V(E,2*A+2*R),E[2*A+2*R+1]+=P*Zt,V(E,2*A+2*R+1),E[2*A+2*R+1]+=I*Je,V(E,2*A+2*R+1),E[2*A+2*R+2]+=P*Je,V(E,2*A+2*R+2)}for(A=0;A<v;A++)E[A]=E[2*A+1]<<16|E[2*A];for(A=v;A<2*v;A++)E[A]=0;return new a(E,0)};function V(T,v){for(;(T[v]&65535)!=T[v];)T[v+1]+=T[v]>>>16,T[v]&=65535,v++}function se(T,v){this.g=T,this.h=v}function re(T,v){if(B(v))throw Error("division by zero");if(B(T))return new se(x,x);if(G(T))return v=re($(T),v),new se($(v.g),$(v.h));if(G(v))return v=re(T,$(v)),new se($(v.g),v.h);if(30<T.g.length){if(G(T)||G(v))throw Error("slowDivide_ only works with positive integers.");for(var E=D,A=v;0>=A.l(T);)E=g(E),A=g(A);var R=de(E,1),P=de(A,1);for(A=de(A,2),E=de(E,2);!B(A);){var I=P.add(A);0>=I.l(T)&&(R=R.add(E),P=I),A=de(A,1),E=de(E,1)}return v=Y(T,R.j(v)),new se(R,v)}for(R=x;0<=T.l(v);){for(E=Math.max(1,Math.floor(T.m()/v.m())),A=Math.ceil(Math.log(E)/Math.LN2),A=48>=A?1:Math.pow(2,A-48),P=p(E),I=P.j(v);G(I)||0<I.l(T);)E-=A,P=p(E),I=P.j(v);B(P)&&(P=D),R=R.add(P),T=Y(T,I)}return new se(R,T)}n.A=function(T){return re(this,T).h},n.and=function(T){for(var v=Math.max(this.g.length,T.g.length),E=[],A=0;A<v;A++)E[A]=this.i(A)&T.i(A);return new a(E,this.h&T.h)},n.or=function(T){for(var v=Math.max(this.g.length,T.g.length),E=[],A=0;A<v;A++)E[A]=this.i(A)|T.i(A);return new a(E,this.h|T.h)},n.xor=function(T){for(var v=Math.max(this.g.length,T.g.length),E=[],A=0;A<v;A++)E[A]=this.i(A)^T.i(A);return new a(E,this.h^T.h)};function g(T){for(var v=T.g.length+1,E=[],A=0;A<v;A++)E[A]=T.i(A)<<1|T.i(A-1)>>>31;return new a(E,T.h)}function de(T,v){var E=v>>5;v%=32;for(var A=T.g.length-E,R=[],P=0;P<A;P++)R[P]=0<v?T.i(P+E)>>>v|T.i(P+E+1)<<32-v:T.i(P+E);return new a(R,T.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,oc=Yh.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=p,a.fromString=_,gn=Yh.Integer=a}).apply(typeof Jh!="undefined"?Jh:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var oo=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Wt={};var ac,Og,Mr,cc,Ni,ao,uc,lc,hc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(s,c,h){return s==Array.prototype||s==Object.prototype||(s[c]=h.value),s};function t(s){s=[typeof globalThis=="object"&&globalThis,s,typeof window=="object"&&window,typeof self=="object"&&self,typeof oo=="object"&&oo];for(var c=0;c<s.length;++c){var h=s[c];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var r=t(this);function i(s,c){if(c)e:{var h=r;s=s.split(".");for(var m=0;m<s.length-1;m++){var k=s[m];if(!(k in h))break e;h=h[k]}s=s[s.length-1],m=h[s],c=c(m),c!=m&&c!=null&&e(h,s,{configurable:!0,writable:!0,value:c})}}function o(s,c){s instanceof String&&(s+="");var h=0,m=!1,k={next:function(){if(!m&&h<s.length){var O=h++;return{value:c(O,s[O]),done:!1}}return m=!0,{done:!0,value:void 0}}};return k[Symbol.iterator]=function(){return k},k}i("Array.prototype.values",function(s){return s||function(){return o(this,function(c,h){return h})}});var a=a||{},u=this||self;function d(s){var c=typeof s;return c=c!="object"?c:s?Array.isArray(s)?"array":c:"null",c=="array"||c=="object"&&typeof s.length=="number"}function p(s){var c=typeof s;return c=="object"&&s!=null||c=="function"}function _(s,c,h){return s.call.apply(s.bind,arguments)}function x(s,c,h){if(!s)throw Error();if(2<arguments.length){var m=Array.prototype.slice.call(arguments,2);return function(){var k=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(k,m),s.apply(c,k)}}return function(){return s.apply(c,arguments)}}function D(s,c,h){return D=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?_:x,D.apply(null,arguments)}function F(s,c){var h=Array.prototype.slice.call(arguments,1);return function(){var m=h.slice();return m.push.apply(m,arguments),s.apply(this,m)}}function B(s,c){function h(){}h.prototype=c.prototype,s.aa=c.prototype,s.prototype=new h,s.prototype.constructor=s,s.Qb=function(m,k,O){for(var q=Array(arguments.length-2),ge=2;ge<arguments.length;ge++)q[ge-2]=arguments[ge];return c.prototype[k].apply(m,q)}}function G(s){let c=s.length;if(0<c){let h=Array(c);for(let m=0;m<c;m++)h[m]=s[m];return h}return[]}function $(s,c){for(let h=1;h<arguments.length;h++){let m=arguments[h];if(d(m)){let k=s.length||0,O=m.length||0;s.length=k+O;for(let q=0;q<O;q++)s[k+q]=m[q]}else s.push(m)}}class Y{constructor(c,h){this.i=c,this.j=h,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function V(s){return/^[\s\xa0]*$/.test(s)}function se(){var s=u.navigator;return s&&(s=s.userAgent)?s:""}function re(s){return re[" "](s),s}re[" "]=function(){};var g=se().indexOf("Gecko")!=-1&&!(se().toLowerCase().indexOf("webkit")!=-1&&se().indexOf("Edge")==-1)&&!(se().indexOf("Trident")!=-1||se().indexOf("MSIE")!=-1)&&se().indexOf("Edge")==-1;function de(s,c,h){for(let m in s)c.call(h,s[m],m,s)}function T(s,c){for(let h in s)c.call(void 0,s[h],h,s)}function v(s){let c={};for(let h in s)c[h]=s[h];return c}let E="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function A(s,c){let h,m;for(let k=1;k<arguments.length;k++){m=arguments[k];for(h in m)s[h]=m[h];for(let O=0;O<E.length;O++)h=E[O],Object.prototype.hasOwnProperty.call(m,h)&&(s[h]=m[h])}}function R(s){var c=1;s=s.split(":");let h=[];for(;0<c&&s.length;)h.push(s.shift()),c--;return s.length&&h.push(s.join(":")),h}function P(s){u.setTimeout(()=>{throw s},0)}function I(){var s=en;let c=null;return s.g&&(c=s.g,s.g=s.g.next,s.g||(s.h=null),c.next=null),c}class Je{constructor(){this.h=this.g=null}add(c,h){let m=Zt.get();m.set(c,h),this.h?this.h.next=m:this.g=m,this.h=m}}var Zt=new Y(()=>new ur,s=>s.reset());class ur{constructor(){this.next=this.g=this.h=null}set(c,h){this.h=c,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let bn,Pe=!1,en=new Je,ut=()=>{let s=u.Promise.resolve(void 0);bn=()=>{s.then(En)}};var En=()=>{for(var s;s=I();){try{s.h.call(s.g)}catch(h){P(h)}var c=Zt;c.j(s),100>c.h&&(c.h++,s.next=c.g,c.g=s)}Pe=!1};function qe(){this.s=this.s,this.C=this.C}qe.prototype.s=!1,qe.prototype.ma=function(){this.s||(this.s=!0,this.N())},qe.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function we(s,c){this.type=s,this.g=this.target=c,this.defaultPrevented=!1}we.prototype.h=function(){this.defaultPrevented=!0};var lr=function(){if(!u.addEventListener||!Object.defineProperty)return!1;var s=!1,c=Object.defineProperty({},"passive",{get:function(){s=!0}});try{let h=()=>{};u.addEventListener("test",h,c),u.removeEventListener("test",h,c)}catch{}return s}();function tn(s,c){if(we.call(this,s?s.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,s){var h=this.type=s.type,m=s.changedTouches&&s.changedTouches.length?s.changedTouches[0]:null;if(this.target=s.target||s.srcElement,this.g=c,c=s.relatedTarget){if(g){e:{try{re(c.nodeName);var k=!0;break e}catch{}k=!1}k||(c=null)}}else h=="mouseover"?c=s.fromElement:h=="mouseout"&&(c=s.toElement);this.relatedTarget=c,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0),this.button=s.button,this.key=s.key||"",this.ctrlKey=s.ctrlKey,this.altKey=s.altKey,this.shiftKey=s.shiftKey,this.metaKey=s.metaKey,this.pointerId=s.pointerId||0,this.pointerType=typeof s.pointerType=="string"?s.pointerType:ia[s.pointerType]||"",this.state=s.state,this.i=s,s.defaultPrevented&&tn.aa.h.call(this)}}B(tn,we);var ia={2:"touch",3:"pen",4:"mouse"};tn.prototype.h=function(){tn.aa.h.call(this);var s=this.i;s.preventDefault?s.preventDefault():s.returnValue=!1};var lt="closure_listenable_"+(1e6*Math.random()|0),nn=0;function rn(s,c,h,m,k){this.listener=s,this.proxy=null,this.src=c,this.type=h,this.capture=!!m,this.ha=k,this.key=++nn,this.da=this.fa=!1}function sn(s){s.da=!0,s.listener=null,s.proxy=null,s.src=null,s.ha=null}function hr(s){this.src=s,this.g={},this.h=0}hr.prototype.add=function(s,c,h,m,k){var O=s.toString();s=this.g[O],s||(s=this.g[O]=[],this.h++);var q=Tn(s,c,m,k);return-1<q?(c=s[q],h||(c.fa=!1)):(c=new rn(c,this.src,O,!!m,k),c.fa=h,s.push(c)),c};function Ze(s,c){var h=c.type;if(h in s.g){var m=s.g[h],k=Array.prototype.indexOf.call(m,c,void 0),O;(O=0<=k)&&Array.prototype.splice.call(m,k,1),O&&(sn(c),s.g[h].length==0&&(delete s.g[h],s.h--))}}function Tn(s,c,h,m){for(var k=0;k<s.length;++k){var O=s[k];if(!O.da&&O.listener==c&&O.capture==!!h&&O.ha==m)return k}return-1}var dr="closure_lm_"+(1e6*Math.random()|0),ni={};function ne(s,c,h,m,k){if(m&&m.once)return fr(s,c,h,m,k);if(Array.isArray(c)){for(var O=0;O<c.length;O++)ne(s,c[O],h,m,k);return null}return h=pr(h),s&&s[lt]?s.K(c,h,p(m)?!!m.capture:!!m,k):Ne(s,c,h,!1,m,k)}function Ne(s,c,h,m,k,O){if(!c)throw Error("Invalid event type");var q=p(k)?!!k.capture:!!k,ge=Me(s);if(ge||(s[dr]=ge=new hr(s)),h=ge.add(c,h,m,q,O),h.proxy)return h;if(m=sa(),h.proxy=m,m.src=s,m.listener=h,s.addEventListener)lr||(k=q),k===void 0&&(k=!1),s.addEventListener(c.toString(),m,k);else if(s.attachEvent)s.attachEvent(on(c.toString()),m);else if(s.addListener&&s.removeListener)s.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return h}function sa(){function s(h){return c.call(s.src,s.listener,h)}let c=Mt;return s}function fr(s,c,h,m,k){if(Array.isArray(c)){for(var O=0;O<c.length;O++)fr(s,c[O],h,m,k);return null}return h=pr(h),s&&s[lt]?s.L(c,h,p(m)?!!m.capture:!!m,k):Ne(s,c,h,!0,m,k)}function An(s,c,h,m,k){if(Array.isArray(c))for(var O=0;O<c.length;O++)An(s,c[O],h,m,k);else m=p(m)?!!m.capture:!!m,h=pr(h),s&&s[lt]?(s=s.i,c=String(c).toString(),c in s.g&&(O=s.g[c],h=Tn(O,h,m,k),-1<h&&(sn(O[h]),Array.prototype.splice.call(O,h,1),O.length==0&&(delete s.g[c],s.h--)))):s&&(s=Me(s))&&(c=s.g[c.toString()],s=-1,c&&(s=Tn(c,h,m,k)),(h=-1<s?c[s]:null)&&It(h))}function It(s){if(typeof s!="number"&&s&&!s.da){var c=s.src;if(c&&c[lt])Ze(c.i,s);else{var h=s.type,m=s.proxy;c.removeEventListener?c.removeEventListener(h,m,s.capture):c.detachEvent?c.detachEvent(on(h),m):c.addListener&&c.removeListener&&c.removeListener(m),(h=Me(c))?(Ze(h,s),h.h==0&&(h.src=null,c[dr]=null)):sn(s)}}}function on(s){return s in ni?ni[s]:ni[s]="on"+s}function Mt(s,c){if(s.da)s=!0;else{c=new tn(c,this);var h=s.listener,m=s.ha||s.src;s.fa&&It(s),s=h.call(m,c)}return s}function Me(s){return s=s[dr],s instanceof hr?s:null}var Sn="__closure_events_fn_"+(1e9*Math.random()>>>0);function pr(s){return typeof s=="function"?s:(s[Sn]||(s[Sn]=function(c){return s.handleEvent(c)}),s[Sn])}function Ce(){qe.call(this),this.i=new hr(this),this.M=this,this.F=null}B(Ce,qe),Ce.prototype[lt]=!0,Ce.prototype.removeEventListener=function(s,c,h,m){An(this,s,c,h,m)};function Oe(s,c){var h,m=s.F;if(m)for(h=[];m;m=m.F)h.push(m);if(s=s.M,m=c.type||c,typeof c=="string")c=new we(c,s);else if(c instanceof we)c.target=c.target||s;else{var k=c;c=new we(m,s),A(c,k)}if(k=!0,h)for(var O=h.length-1;0<=O;O--){var q=c.g=h[O];k=mr(q,m,!0,c)&&k}if(q=c.g=s,k=mr(q,m,!0,c)&&k,k=mr(q,m,!1,c)&&k,h)for(O=0;O<h.length;O++)q=c.g=h[O],k=mr(q,m,!1,c)&&k}Ce.prototype.N=function(){if(Ce.aa.N.call(this),this.i){var s=this.i,c;for(c in s.g){for(var h=s.g[c],m=0;m<h.length;m++)sn(h[m]);delete s.g[c],s.h--}}this.F=null},Ce.prototype.K=function(s,c,h,m){return this.i.add(String(s),c,!1,h,m)},Ce.prototype.L=function(s,c,h,m){return this.i.add(String(s),c,!0,h,m)};function mr(s,c,h,m){if(c=s.i.g[String(c)],!c)return!0;c=c.concat();for(var k=!0,O=0;O<c.length;++O){var q=c[O];if(q&&!q.da&&q.capture==h){var ge=q.listener,Ue=q.ha||q.src;q.fa&&Ze(s.i,q),k=ge.call(Ue,m)!==!1&&k}}return k&&!m.defaultPrevented}function ls(s,c,h){if(typeof s=="function")h&&(s=D(s,h));else if(s&&typeof s.handleEvent=="function")s=D(s.handleEvent,s);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:u.setTimeout(s,c||0)}function hs(s){s.g=ls(()=>{s.g=null,s.i&&(s.i=!1,hs(s))},s.l);let c=s.h;s.h=null,s.m.apply(null,c)}class xn extends qe{constructor(c,h){super(),this.m=c,this.l=h,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:hs(this)}N(){super.N(),this.g&&(u.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function an(s){qe.call(this),this.h=s,this.g={}}B(an,qe);var ds=[];function et(s){de(s.g,function(c,h){this.g.hasOwnProperty(h)&&It(c)},s),s.g={}}an.prototype.N=function(){an.aa.N.call(this),et(this)},an.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var gr=u.JSON.stringify,fs=u.JSON.parse,yr=class{stringify(s){return u.JSON.stringify(s,void 0)}parse(s){return u.JSON.parse(s,void 0)}};function ie(){}ie.prototype.h=null;function ri(s){return s.h||(s.h=s.i())}function Ft(){}var ht={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ii(){we.call(this,"d")}B(ii,we);function Ae(){we.call(this,"c")}B(Ae,we);var Ut={},_r=null;function $t(){return _r=_r||new Ce}Ut.La="serverreachability";function ps(s){we.call(this,Ut.La,s)}B(ps,we);function dt(s){let c=$t();Oe(c,new ps(c))}Ut.STAT_EVENT="statevent";function vr(s,c){we.call(this,Ut.STAT_EVENT,s),this.stat=c}B(vr,we);function De(s){let c=$t();Oe(c,new vr(c,s))}Ut.Ma="timingevent";function si(s,c){we.call(this,Ut.Ma,s),this.size=c}B(si,we);function bt(s,c){if(typeof s!="function")throw Error("Fn must not be null and must be a function");return u.setTimeout(function(){s()},c)}function Rn(){this.g=!0}Rn.prototype.xa=function(){this.g=!1};function oa(s,c,h,m,k,O){s.info(function(){if(s.g)if(O)for(var q="",ge=O.split("&"),Ue=0;Ue<ge.length;Ue++){var le=ge[Ue].split("=");if(1<le.length){var je=le[0];le=le[1];var ze=je.split("_");q=2<=ze.length&&ze[1]=="type"?q+(je+"="+le+"&"):q+(je+"=redacted&")}}else q=null;else q=O;return"XMLHTTP REQ ("+m+") [attempt "+k+"]: "+c+`
`+h+`
`+q})}function kn(s,c,h,m,k,O,q){s.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+k+"]: "+c+`
`+h+`
`+O+" "+q})}function qt(s,c,h,m){s.info(function(){return"XMLHTTP TEXT ("+c+"): "+Bt(s,h)+(m?" "+m:"")})}function ms(s,c){s.info(function(){return"TIMEOUT: "+c})}Rn.prototype.info=function(){};function Bt(s,c){if(!s.g)return c;if(!c)return null;try{var h=JSON.parse(c);if(h){for(s=0;s<h.length;s++)if(Array.isArray(h[s])){var m=h[s];if(!(2>m.length)){var k=m[1];if(Array.isArray(k)&&!(1>k.length)){var O=k[0];if(O!="noop"&&O!="stop"&&O!="close")for(var q=1;q<k.length;q++)k[q]=""}}}}return gr(h)}catch{return c}}var Pn={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},gs={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},cn;function jt(){}B(jt,ie),jt.prototype.g=function(){return new XMLHttpRequest},jt.prototype.i=function(){return{}},cn=new jt;function Et(s,c,h,m){this.j=s,this.i=c,this.l=h,this.R=m||1,this.U=new an(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new ys}function ys(){this.i=null,this.g="",this.h=!1}var _s={},ye={};function Cn(s,c,h){s.L=1,s.v=b(ft(c)),s.m=h,s.P=!0,ce(s,null)}function ce(s,c){s.F=Date.now(),wr(s),s.A=ft(s.v);var h=s.A,m=s.R;Array.isArray(m)||(m=[String(m)]),Fe(h.i,"t",m),s.C=0,h=s.j.J,s.h=new ys,s.g=Ll(s.j,h?c:null,!s.m),0<s.O&&(s.M=new xn(D(s.Y,s,s.g),s.O)),c=s.U,h=s.g,m=s.ca;var k="readystatechange";Array.isArray(k)||(k&&(ds[0]=k.toString()),k=ds);for(var O=0;O<k.length;O++){var q=ne(h,k[O],m||c.handleEvent,!1,c.h||c);if(!q)break;c.g[q.key]=q}c=s.H?v(s.H):{},s.m?(s.u||(s.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",s.g.ea(s.A,s.u,s.m,c)):(s.u="GET",s.g.ea(s.A,s.u,null,c)),dt(),oa(s.i,s.u,s.A,s.l,s.R,s.m)}Et.prototype.ca=function(s){s=s.target;let c=this.M;c&&zt(s)==3?c.j():this.Y(s)},Et.prototype.Y=function(s){try{if(s==this.g)e:{let ze=zt(this.g);var c=this.g.Ba();let xr=this.g.Z();if(!(3>ze)&&(ze!=3||this.g&&(this.h.h||this.g.oa()||Al(this.g)))){this.J||ze!=4||c==7||(c==8||0>=xr?dt(3):dt(2)),Ir(this);var h=this.g.Z();this.X=h;t:if(Te(this)){var m=Al(this.g);s="";var k=m.length,O=zt(this.g)==4;if(!this.h.i){if(typeof TextDecoder=="undefined"){Tt(this),un(this);var q="";break t}this.h.i=new u.TextDecoder}for(c=0;c<k;c++)this.h.h=!0,s+=this.h.i.decode(m[c],{stream:!(O&&c==k-1)});m.length=0,this.h.g+=s,this.C=0,q=this.h.g}else q=this.g.oa();if(this.o=h==200,kn(this.i,this.u,this.A,this.l,this.R,ze,h),this.o){if(this.T&&!this.K){t:{if(this.g){var ge,Ue=this.g;if((ge=Ue.g?Ue.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!V(ge)){var le=ge;break t}}le=null}if(h=le)qt(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,br(this,h);else{this.o=!1,this.s=3,De(12),Tt(this),un(this);break e}}if(this.P){h=!0;let pt;for(;!this.J&&this.C<q.length;)if(pt=vs(this,q),pt==ye){ze==4&&(this.s=4,De(14),h=!1),qt(this.i,this.l,null,"[Incomplete Response]");break}else if(pt==_s){this.s=4,De(15),qt(this.i,this.l,q,"[Invalid Chunk]"),h=!1;break}else qt(this.i,this.l,pt,null),br(this,pt);if(Te(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ze!=4||q.length!=0||this.h.h||(this.s=1,De(16),h=!1),this.o=this.o&&h,!h)qt(this.i,this.l,q,"[Invalid Chunked Response]"),Tt(this),un(this);else if(0<q.length&&!this.W){this.W=!0;var je=this.j;je.g==this&&je.ba&&!je.M&&(je.j.info("Great, no buffering proxy detected. Bytes received: "+q.length),ha(je),je.M=!0,De(11))}}else qt(this.i,this.l,q,null),br(this,q);ze==4&&Tt(this),this.o&&!this.J&&(ze==4?Dl(this.j,this):(this.o=!1,wr(this)))}else Yf(this.g),h==400&&0<q.indexOf("Unknown SID")?(this.s=3,De(12)):(this.s=0,De(13)),Tt(this),un(this)}}}catch{}finally{}};function Te(s){return s.g?s.u=="GET"&&s.L!=2&&s.j.Ca:!1}function vs(s,c){var h=s.C,m=c.indexOf(`
`,h);return m==-1?ye:(h=Number(c.substring(h,m)),isNaN(h)?_s:(m+=1,m+h>c.length?ye:(c=c.slice(m,m+h),s.C=m+h,c)))}Et.prototype.cancel=function(){this.J=!0,Tt(this)};function wr(s){s.S=Date.now()+s.I,ws(s,s.I)}function ws(s,c){if(s.B!=null)throw Error("WatchDog timer not null");s.B=bt(D(s.ba,s),c)}function Ir(s){s.B&&(u.clearTimeout(s.B),s.B=null)}Et.prototype.ba=function(){this.B=null;let s=Date.now();0<=s-this.S?(ms(this.i,this.A),this.L!=2&&(dt(),De(17)),Tt(this),this.s=2,un(this)):ws(this,this.S-s)};function un(s){s.j.G==0||s.J||Dl(s.j,s)}function Tt(s){Ir(s);var c=s.M;c&&typeof c.ma=="function"&&c.ma(),s.M=null,et(s.U),s.g&&(c=s.g,s.g=null,c.abort(),c.ma())}function br(s,c){try{var h=s.j;if(h.G!=0&&(h.g==s||ci(h.h,s))){if(!s.K&&ci(h.h,s)&&h.G==3){try{var m=h.Da.g.parse(c)}catch{m=null}if(Array.isArray(m)&&m.length==3){var k=m;if(k[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<s.F)ks(h),xs(h);else break e;la(h),De(18)}}else h.za=k[1],0<h.za-h.T&&37500>k[2]&&h.F&&h.v==0&&!h.C&&(h.C=bt(D(h.Za,h),6e3));if(1>=ai(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else Nn(h,11)}else if((s.K||h.g==s)&&ks(h),!V(c))for(k=h.Da.g.parse(c),c=0;c<k.length;c++){let le=k[c];if(h.T=le[0],le=le[1],h.G==2)if(le[0]=="c"){h.K=le[1],h.ia=le[2];let je=le[3];je!=null&&(h.la=je,h.j.info("VER="+h.la));let ze=le[4];ze!=null&&(h.Aa=ze,h.j.info("SVER="+h.Aa));let xr=le[5];xr!=null&&typeof xr=="number"&&0<xr&&(m=1.5*xr,h.L=m,h.j.info("backChannelRequestTimeoutMs_="+m)),m=h;let pt=s.g;if(pt){let Cs=pt.g?pt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Cs){var O=m.h;O.g||Cs.indexOf("spdy")==-1&&Cs.indexOf("quic")==-1&&Cs.indexOf("h2")==-1||(O.j=O.l,O.g=new Set,O.h&&(ui(O,O.h),O.h=null))}if(m.D){let da=pt.g?pt.g.getResponseHeader("X-HTTP-Session-Id"):null;da&&(m.ya=da,w(m.I,m.D,da))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-s.F,h.j.info("Handshake RTT: "+h.R+"ms")),m=h;var q=s;if(m.qa=Vl(m,m.J?m.ia:null,m.W),q.K){li(m.h,q);var ge=q,Ue=m.L;Ue&&(ge.I=Ue),ge.B&&(Ir(ge),wr(ge)),m.g=q}else Pl(m);0<h.i.length&&Rs(h)}else le[0]!="stop"&&le[0]!="close"||Nn(h,7);else h.G==3&&(le[0]=="stop"||le[0]=="close"?le[0]=="stop"?Nn(h,7):ua(h):le[0]!="noop"&&h.l&&h.l.ta(le),h.v=0)}}dt(4)}catch{}}var aa=class{constructor(s,c){this.g=s,this.map=c}};function oi(s){this.l=s||10,u.PerformanceNavigationTiming?(s=u.performance.getEntriesByType("navigation"),s=0<s.length&&(s[0].nextHopProtocol=="hq"||s[0].nextHopProtocol=="h2")):s=!!(u.chrome&&u.chrome.loadTimes&&u.chrome.loadTimes()&&u.chrome.loadTimes().wasFetchedViaSpdy),this.j=s?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Is(s){return s.h?!0:s.g?s.g.size>=s.j:!1}function ai(s){return s.h?1:s.g?s.g.size:0}function ci(s,c){return s.h?s.h==c:s.g?s.g.has(c):!1}function ui(s,c){s.g?s.g.add(c):s.h=c}function li(s,c){s.h&&s.h==c?s.h=null:s.g&&s.g.has(c)&&s.g.delete(c)}oi.prototype.cancel=function(){if(this.i=Er(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let s of this.g.values())s.cancel();this.g.clear()}};function Er(s){if(s.h!=null)return s.i.concat(s.h.D);if(s.g!=null&&s.g.size!==0){let c=s.i;for(let h of s.g.values())c=c.concat(h.D);return c}return G(s.i)}function Dn(s){if(s.V&&typeof s.V=="function")return s.V();if(typeof Map!="undefined"&&s instanceof Map||typeof Set!="undefined"&&s instanceof Set)return Array.from(s.values());if(typeof s=="string")return s.split("");if(d(s)){for(var c=[],h=s.length,m=0;m<h;m++)c.push(s[m]);return c}c=[],h=0;for(m in s)c[h++]=s[m];return c}function hi(s){if(s.na&&typeof s.na=="function")return s.na();if(!s.V||typeof s.V!="function"){if(typeof Map!="undefined"&&s instanceof Map)return Array.from(s.keys());if(!(typeof Set!="undefined"&&s instanceof Set)){if(d(s)||typeof s=="string"){var c=[];s=s.length;for(var h=0;h<s;h++)c.push(h);return c}c=[],h=0;for(let m in s)c[h++]=m;return c}}}function Tr(s,c){if(s.forEach&&typeof s.forEach=="function")s.forEach(c,void 0);else if(d(s)||typeof s=="string")Array.prototype.forEach.call(s,c,void 0);else for(var h=hi(s),m=Dn(s),k=m.length,O=0;O<k;O++)c.call(void 0,m[O],h&&h[O],s)}var bs=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Es(s,c){if(s){s=s.split("&");for(var h=0;h<s.length;h++){var m=s[h].indexOf("="),k=null;if(0<=m){var O=s[h].substring(0,m);k=s[h].substring(m+1)}else O=s[h];c(O,k?decodeURIComponent(k.replace(/\+/g," ")):"")}}}function At(s){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,s instanceof At){this.h=s.h,l(this,s.j),this.o=s.o,this.g=s.g,f(this,s.s),this.l=s.l;var c=s.i,h=new Be;h.i=c.i,c.g&&(h.g=new Map(c.g),h.h=c.h),y(this,h),this.m=s.m}else s&&(c=String(s).match(bs))?(this.h=!1,l(this,c[1]||"",!0),this.o=S(c[2]||""),this.g=S(c[3]||"",!0),f(this,c[4]),this.l=S(c[5]||"",!0),y(this,c[6]||"",!0),this.m=S(c[7]||"")):(this.h=!1,this.i=new Be(null,this.h))}At.prototype.toString=function(){var s=[],c=this.j;c&&s.push(C(c,L,!0),":");var h=this.g;return(h||c=="file")&&(s.push("//"),(c=this.o)&&s.push(C(c,L,!0),"@"),s.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&s.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&s.push("/"),s.push(C(h,h.charAt(0)=="/"?H:W,!0))),(h=this.i.toString())&&s.push("?",h),(h=this.m)&&s.push("#",C(h,fe)),s.join("")};function ft(s){return new At(s)}function l(s,c,h){s.j=h?S(c,!0):c,s.j&&(s.j=s.j.replace(/:$/,""))}function f(s,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);s.s=c}else s.s=null}function y(s,c,h){c instanceof Be?(s.i=c,zf(s.i,s.h)):(h||(c=C(c,j)),s.i=new Be(c,s.h))}function w(s,c,h){s.i.set(c,h)}function b(s){return w(s,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),s}function S(s,c){return s?c?decodeURI(s.replace(/%25/g,"%2525")):decodeURIComponent(s):""}function C(s,c,h){return typeof s=="string"?(s=encodeURI(s).replace(c,N),h&&(s=s.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),s):null}function N(s){return s=s.charCodeAt(0),"%"+(s>>4&15).toString(16)+(s&15).toString(16)}var L=/[#\/\?@]/g,W=/[#\?:]/g,H=/[#\?]/g,j=/[#\?@]/g,fe=/#/g;function Be(s,c){this.h=this.g=null,this.i=s||null,this.j=!!c}function St(s){s.g||(s.g=new Map,s.h=0,s.i&&Es(s.i,function(c,h){s.add(decodeURIComponent(c.replace(/\+/g," ")),h)}))}n=Be.prototype,n.add=function(s,c){St(this),this.i=null,s=Ar(this,s);var h=this.g.get(s);return h||this.g.set(s,h=[]),h.push(c),this.h+=1,this};function Ts(s,c){St(s),c=Ar(s,c),s.g.has(c)&&(s.i=null,s.h-=s.g.get(c).length,s.g.delete(c))}function me(s,c){return St(s),c=Ar(s,c),s.g.has(c)}n.forEach=function(s,c){St(this),this.g.forEach(function(h,m){h.forEach(function(k){s.call(c,k,m,this)},this)},this)},n.na=function(){St(this);let s=Array.from(this.g.values()),c=Array.from(this.g.keys()),h=[];for(let m=0;m<c.length;m++){let k=s[m];for(let O=0;O<k.length;O++)h.push(c[m])}return h},n.V=function(s){St(this);let c=[];if(typeof s=="string")me(this,s)&&(c=c.concat(this.g.get(Ar(this,s))));else{s=Array.from(this.g.values());for(let h=0;h<s.length;h++)c=c.concat(s[h])}return c},n.set=function(s,c){return St(this),this.i=null,s=Ar(this,s),me(this,s)&&(this.h-=this.g.get(s).length),this.g.set(s,[c]),this.h+=1,this},n.get=function(s,c){return s?(s=this.V(s),0<s.length?String(s[0]):c):c};function Fe(s,c,h){Ts(s,c),0<h.length&&(s.i=null,s.g.set(Ar(s,c),G(h)),s.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let s=[],c=Array.from(this.g.keys());for(var h=0;h<c.length;h++){var m=c[h];let O=encodeURIComponent(String(m)),q=this.V(m);for(m=0;m<q.length;m++){var k=O;q[m]!==""&&(k+="="+encodeURIComponent(String(q[m]))),s.push(k)}}return this.i=s.join("&")};function Ar(s,c){return c=String(c),s.j&&(c=c.toLowerCase()),c}function zf(s,c){c&&!s.j&&(St(s),s.i=null,s.g.forEach(function(h,m){var k=m.toLowerCase();m!=k&&(Ts(this,m),Fe(this,k,h))},s)),s.j=c}function Gf(s,c){let h=new Rn;if(u.Image){let m=new Image;m.onload=F(ln,h,"TestLoadImage: loaded",!0,c,m),m.onerror=F(ln,h,"TestLoadImage: error",!1,c,m),m.onabort=F(ln,h,"TestLoadImage: abort",!1,c,m),m.ontimeout=F(ln,h,"TestLoadImage: timeout",!1,c,m),u.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=s}else c(!1)}function Kf(s,c){let h=new Rn,m=new AbortController,k=setTimeout(()=>{m.abort(),ln(h,"TestPingServer: timeout",!1,c)},1e4);fetch(s,{signal:m.signal}).then(O=>{clearTimeout(k),O.ok?ln(h,"TestPingServer: ok",!0,c):ln(h,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(k),ln(h,"TestPingServer: error",!1,c)})}function ln(s,c,h,m,k){try{k&&(k.onload=null,k.onerror=null,k.onabort=null,k.ontimeout=null),m(h)}catch{}}function Hf(){this.g=new yr}function Wf(s,c,h){let m=h||"";try{Tr(s,function(k,O){let q=k;p(k)&&(q=gr(k)),c.push(m+O+"="+encodeURIComponent(q))})}catch(k){throw c.push(m+"type="+encodeURIComponent("_badmap")),k}}function di(s){this.l=s.Ub||null,this.j=s.eb||!1}B(di,ie),di.prototype.g=function(){return new As(this.l,this.j)},di.prototype.i=function(s){return function(){return s}}({});function As(s,c){Ce.call(this),this.D=s,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}B(As,Ce),n=As.prototype,n.open=function(s,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=s,this.A=c,this.readyState=1,pi(this)},n.send=function(s){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};s&&(c.body=s),(this.D||u).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,fi(this)),this.readyState=0},n.Sa=function(s){if(this.g&&(this.l=s,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=s.headers,this.readyState=2,pi(this)),this.g&&(this.readyState=3,pi(this),this.g)))if(this.responseType==="arraybuffer")s.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof u.ReadableStream!="undefined"&&"body"in s){if(this.j=s.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;vl(this)}else s.text().then(this.Ra.bind(this),this.ga.bind(this))};function vl(s){s.j.read().then(s.Pa.bind(s)).catch(s.ga.bind(s))}n.Pa=function(s){if(this.g){if(this.o&&s.value)this.response.push(s.value);else if(!this.o){var c=s.value?s.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!s.done}))&&(this.response=this.responseText+=c)}s.done?fi(this):pi(this),this.readyState==3&&vl(this)}},n.Ra=function(s){this.g&&(this.response=this.responseText=s,fi(this))},n.Qa=function(s){this.g&&(this.response=s,fi(this))},n.ga=function(){this.g&&fi(this)};function fi(s){s.readyState=4,s.l=null,s.j=null,s.v=null,pi(s)}n.setRequestHeader=function(s,c){this.u.append(s,c)},n.getResponseHeader=function(s){return this.h&&this.h.get(s.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let s=[],c=this.h.entries();for(var h=c.next();!h.done;)h=h.value,s.push(h[0]+": "+h[1]),h=c.next();return s.join(`\r
`)};function pi(s){s.onreadystatechange&&s.onreadystatechange.call(s)}Object.defineProperty(As.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(s){this.m=s?"include":"same-origin"}});function wl(s){let c="";return de(s,function(h,m){c+=m,c+=":",c+=h,c+=`\r
`}),c}function ca(s,c,h){e:{for(m in h){var m=!1;break e}m=!0}m||(h=wl(h),typeof s=="string"?h!=null&&encodeURIComponent(String(h)):w(s,c,h))}function be(s){Ce.call(this),this.headers=new Map,this.o=s||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}B(be,Ce);var Qf=/^https?$/i,Jf=["POST","PUT"];n=be.prototype,n.Ha=function(s){this.J=s},n.ea=function(s,c,h,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+s);c=c?c.toUpperCase():"GET",this.D=s,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():cn.g(),this.v=this.o?ri(this.o):ri(cn),this.g.onreadystatechange=D(this.Ea,this);try{this.B=!0,this.g.open(c,String(s),!0),this.B=!1}catch(O){Il(this,O);return}if(s=h||"",h=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var k in m)h.set(k,m[k]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(let O of m.keys())h.set(O,m.get(O));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(h.keys()).find(O=>O.toLowerCase()=="content-type"),k=u.FormData&&s instanceof u.FormData,!(0<=Array.prototype.indexOf.call(Jf,c,void 0))||m||k||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[O,q]of h)this.g.setRequestHeader(O,q);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Tl(this),this.u=!0,this.g.send(s),this.u=!1}catch(O){Il(this,O)}};function Il(s,c){s.h=!1,s.g&&(s.j=!0,s.g.abort(),s.j=!1),s.l=c,s.m=5,bl(s),Ss(s)}function bl(s){s.A||(s.A=!0,Oe(s,"complete"),Oe(s,"error"))}n.abort=function(s){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=s||7,Oe(this,"complete"),Oe(this,"abort"),Ss(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ss(this,!0)),be.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?El(this):this.bb())},n.bb=function(){El(this)};function El(s){if(s.h&&typeof a!="undefined"&&(!s.v[1]||zt(s)!=4||s.Z()!=2)){if(s.u&&zt(s)==4)ls(s.Ea,0,s);else if(Oe(s,"readystatechange"),zt(s)==4){s.h=!1;try{let q=s.Z();e:switch(q){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break e;default:c=!1}var h;if(!(h=c)){var m;if(m=q===0){var k=String(s.D).match(bs)[1]||null;!k&&u.self&&u.self.location&&(k=u.self.location.protocol.slice(0,-1)),m=!Qf.test(k?k.toLowerCase():"")}h=m}if(h)Oe(s,"complete"),Oe(s,"success");else{s.m=6;try{var O=2<zt(s)?s.g.statusText:""}catch{O=""}s.l=O+" ["+s.Z()+"]",bl(s)}}finally{Ss(s)}}}}function Ss(s,c){if(s.g){Tl(s);let h=s.g,m=s.v[0]?()=>{}:null;s.g=null,s.v=null,c||Oe(s,"ready");try{h.onreadystatechange=m}catch{}}}function Tl(s){s.I&&(u.clearTimeout(s.I),s.I=null)}n.isActive=function(){return!!this.g};function zt(s){return s.g?s.g.readyState:0}n.Z=function(){try{return 2<zt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(s){if(this.g){var c=this.g.responseText;return s&&c.indexOf(s)==0&&(c=c.substring(s.length)),fs(c)}};function Al(s){try{if(!s.g)return null;if("response"in s.g)return s.g.response;switch(s.H){case"":case"text":return s.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in s.g)return s.g.mozResponseArrayBuffer}return null}catch{return null}}function Yf(s){let c={};s=(s.g&&2<=zt(s)&&s.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<s.length;m++){if(V(s[m]))continue;var h=R(s[m]);let k=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let O=c[k]||[];c[k]=O,O.push(h)}T(c,function(m){return m.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function mi(s,c,h){return h&&h.internalChannelParams&&h.internalChannelParams[s]||c}function Sl(s){this.Aa=0,this.i=[],this.j=new Rn,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=mi("failFast",!1,s),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=mi("baseRetryDelayMs",5e3,s),this.cb=mi("retryDelaySeedMs",1e4,s),this.Wa=mi("forwardChannelMaxRetries",2,s),this.wa=mi("forwardChannelRequestTimeoutMs",2e4,s),this.pa=s&&s.xmlHttpFactory||void 0,this.Xa=s&&s.Tb||void 0,this.Ca=s&&s.useFetchStreams||!1,this.L=void 0,this.J=s&&s.supportsCrossDomainXhr||!1,this.K="",this.h=new oi(s&&s.concurrentRequestLimit),this.Da=new Hf,this.P=s&&s.fastHandshake||!1,this.O=s&&s.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=s&&s.Rb||!1,s&&s.xa&&this.j.xa(),s&&s.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&s&&s.detectBufferingProxy||!1,this.ja=void 0,s&&s.longPollingTimeout&&0<s.longPollingTimeout&&(this.ja=s.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Sl.prototype,n.la=8,n.G=1,n.connect=function(s,c,h,m){De(0),this.W=s,this.H=c||{},h&&m!==void 0&&(this.H.OSID=h,this.H.OAID=m),this.F=this.X,this.I=Vl(this,null,this.W),Rs(this)};function ua(s){if(xl(s),s.G==3){var c=s.U++,h=ft(s.I);if(w(h,"SID",s.K),w(h,"RID",c),w(h,"TYPE","terminate"),gi(s,h),c=new Et(s,s.j,c),c.L=2,c.v=b(ft(h)),h=!1,u.navigator&&u.navigator.sendBeacon)try{h=u.navigator.sendBeacon(c.v.toString(),"")}catch{}!h&&u.Image&&(new Image().src=c.v,h=!0),h||(c.g=Ll(c.j,null),c.g.ea(c.v)),c.F=Date.now(),wr(c)}Ol(s)}function xs(s){s.g&&(ha(s),s.g.cancel(),s.g=null)}function xl(s){xs(s),s.u&&(u.clearTimeout(s.u),s.u=null),ks(s),s.h.cancel(),s.s&&(typeof s.s=="number"&&u.clearTimeout(s.s),s.s=null)}function Rs(s){if(!Is(s.h)&&!s.s){s.s=!0;var c=s.Ga;bn||ut(),Pe||(bn(),Pe=!0),en.add(c,s),s.B=0}}function Xf(s,c){return ai(s.h)>=s.h.j-(s.s?1:0)?!1:s.s?(s.i=c.D.concat(s.i),!0):s.G==1||s.G==2||s.B>=(s.Va?0:s.Wa)?!1:(s.s=bt(D(s.Ga,s,c),Nl(s,s.B)),s.B++,!0)}n.Ga=function(s){if(this.s)if(this.s=null,this.G==1){if(!s){this.U=Math.floor(1e5*Math.random()),s=this.U++;let k=new Et(this,this.j,s),O=this.o;if(this.S&&(O?(O=v(O),A(O,this.S)):O=this.S),this.m!==null||this.O||(k.H=O,O=null),this.P)e:{for(var c=0,h=0;h<this.i.length;h++){t:{var m=this.i[h];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(c+=m,4096<c){c=h;break e}if(c===4096||h===this.i.length-1){c=h+1;break e}}c=1e3}else c=1e3;c=kl(this,k,c),h=ft(this.I),w(h,"RID",s),w(h,"CVER",22),this.D&&w(h,"X-HTTP-Session-Id",this.D),gi(this,h),O&&(this.O?c="headers="+encodeURIComponent(String(wl(O)))+"&"+c:this.m&&ca(h,this.m,O)),ui(this.h,k),this.Ua&&w(h,"TYPE","init"),this.P?(w(h,"$req",c),w(h,"SID","null"),k.T=!0,Cn(k,h,null)):Cn(k,h,c),this.G=2}}else this.G==3&&(s?Rl(this,s):this.i.length==0||Is(this.h)||Rl(this))};function Rl(s,c){var h;c?h=c.l:h=s.U++;let m=ft(s.I);w(m,"SID",s.K),w(m,"RID",h),w(m,"AID",s.T),gi(s,m),s.m&&s.o&&ca(m,s.m,s.o),h=new Et(s,s.j,h,s.B+1),s.m===null&&(h.H=s.o),c&&(s.i=c.D.concat(s.i)),c=kl(s,h,1e3),h.I=Math.round(.5*s.wa)+Math.round(.5*s.wa*Math.random()),ui(s.h,h),Cn(h,m,c)}function gi(s,c){s.H&&de(s.H,function(h,m){w(c,m,h)}),s.l&&Tr({},function(h,m){w(c,m,h)})}function kl(s,c,h){h=Math.min(s.i.length,h);var m=s.l?D(s.l.Na,s.l,s):null;e:{var k=s.i;let O=-1;for(;;){let q=["count="+h];O==-1?0<h?(O=k[0].g,q.push("ofs="+O)):O=0:q.push("ofs="+O);let ge=!0;for(let Ue=0;Ue<h;Ue++){let le=k[Ue].g,je=k[Ue].map;if(le-=O,0>le)O=Math.max(0,k[Ue].g-100),ge=!1;else try{Wf(je,q,"req"+le+"_")}catch{m&&m(je)}}if(ge){m=q.join("&");break e}}}return s=s.i.splice(0,h),c.D=s,m}function Pl(s){if(!s.g&&!s.u){s.Y=1;var c=s.Fa;bn||ut(),Pe||(bn(),Pe=!0),en.add(c,s),s.v=0}}function la(s){return s.g||s.u||3<=s.v?!1:(s.Y++,s.u=bt(D(s.Fa,s),Nl(s,s.v)),s.v++,!0)}n.Fa=function(){if(this.u=null,Cl(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var s=2*this.R;this.j.info("BP detection timer enabled: "+s),this.A=bt(D(this.ab,this),s)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,De(10),xs(this),Cl(this))};function ha(s){s.A!=null&&(u.clearTimeout(s.A),s.A=null)}function Cl(s){s.g=new Et(s,s.j,"rpc",s.Y),s.m===null&&(s.g.H=s.o),s.g.O=0;var c=ft(s.qa);w(c,"RID","rpc"),w(c,"SID",s.K),w(c,"AID",s.T),w(c,"CI",s.F?"0":"1"),!s.F&&s.ja&&w(c,"TO",s.ja),w(c,"TYPE","xmlhttp"),gi(s,c),s.m&&s.o&&ca(c,s.m,s.o),s.L&&(s.g.I=s.L);var h=s.g;s=s.ia,h.L=1,h.v=b(ft(c)),h.m=null,h.P=!0,ce(h,s)}n.Za=function(){this.C!=null&&(this.C=null,xs(this),la(this),De(19))};function ks(s){s.C!=null&&(u.clearTimeout(s.C),s.C=null)}function Dl(s,c){var h=null;if(s.g==c){ks(s),ha(s),s.g=null;var m=2}else if(ci(s.h,c))h=c.D,li(s.h,c),m=1;else return;if(s.G!=0){if(c.o)if(m==1){h=c.m?c.m.length:0,c=Date.now()-c.F;var k=s.B;m=$t(),Oe(m,new si(m,h)),Rs(s)}else Pl(s);else if(k=c.s,k==3||k==0&&0<c.X||!(m==1&&Xf(s,c)||m==2&&la(s)))switch(h&&0<h.length&&(c=s.h,c.i=c.i.concat(h)),k){case 1:Nn(s,5);break;case 4:Nn(s,10);break;case 3:Nn(s,6);break;default:Nn(s,2)}}}function Nl(s,c){let h=s.Ta+Math.floor(Math.random()*s.cb);return s.isActive()||(h*=2),h*c}function Nn(s,c){if(s.j.info("Error code "+c),c==2){var h=D(s.fb,s),m=s.Xa;let k=!m;m=new At(m||"//www.google.com/images/cleardot.gif"),u.location&&u.location.protocol=="http"||l(m,"https"),b(m),k?Gf(m.toString(),h):Kf(m.toString(),h)}else De(2);s.G=0,s.l&&s.l.sa(c),Ol(s),xl(s)}n.fb=function(s){s?(this.j.info("Successfully pinged google.com"),De(2)):(this.j.info("Failed to ping google.com"),De(1))};function Ol(s){if(s.G=0,s.ka=[],s.l){let c=Er(s.h);(c.length!=0||s.i.length!=0)&&($(s.ka,c),$(s.ka,s.i),s.h.i.length=0,G(s.i),s.i.length=0),s.l.ra()}}function Vl(s,c,h){var m=h instanceof At?ft(h):new At(h);if(m.g!="")c&&(m.g=c+"."+m.g),f(m,m.s);else{var k=u.location;m=k.protocol,c=c?c+"."+k.hostname:k.hostname,k=+k.port;var O=new At(null);m&&l(O,m),c&&(O.g=c),k&&f(O,k),h&&(O.l=h),m=O}return h=s.D,c=s.ya,h&&c&&w(m,h,c),w(m,"VER",s.la),gi(s,m),m}function Ll(s,c,h){if(c&&!s.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=s.Ca&&!s.pa?new be(new di({eb:h})):new be(s.pa),c.Ha(s.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Ml(){}n=Ml.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Ps(){}Ps.prototype.g=function(s,c){return new tt(s,c)};function tt(s,c){Ce.call(this),this.g=new Sl(c),this.l=s,this.h=c&&c.messageUrlParams||null,s=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(s?s["X-Client-Protocol"]="webchannel":s={"X-Client-Protocol":"webchannel"}),this.g.o=s,s=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(s?s["X-WebChannel-Content-Type"]=c.messageContentType:s={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(s?s["X-WebChannel-Client-Profile"]=c.va:s={"X-WebChannel-Client-Profile":c.va}),this.g.S=s,(s=c&&c.Sb)&&!V(s)&&(this.g.m=s),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!V(c)&&(this.g.D=c,s=this.h,s!==null&&c in s&&(s=this.h,c in s&&delete s[c])),this.j=new Sr(this)}B(tt,Ce),tt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},tt.prototype.close=function(){ua(this.g)},tt.prototype.o=function(s){var c=this.g;if(typeof s=="string"){var h={};h.__data__=s,s=h}else this.u&&(h={},h.__data__=gr(s),s=h);c.i.push(new aa(c.Ya++,s)),c.G==3&&Rs(c)},tt.prototype.N=function(){this.g.l=null,delete this.j,ua(this.g),delete this.g,tt.aa.N.call(this)};function Fl(s){ii.call(this),s.__headers__&&(this.headers=s.__headers__,this.statusCode=s.__status__,delete s.__headers__,delete s.__status__);var c=s.__sm__;if(c){e:{for(let h in c){s=h;break e}s=void 0}(this.i=s)&&(s=this.i,c=c!==null&&s in c?c[s]:void 0),this.data=c}else this.data=s}B(Fl,ii);function Ul(){Ae.call(this),this.status=1}B(Ul,Ae);function Sr(s){this.g=s}B(Sr,Ml),Sr.prototype.ua=function(){Oe(this.g,"a")},Sr.prototype.ta=function(s){Oe(this.g,new Fl(s))},Sr.prototype.sa=function(s){Oe(this.g,new Ul)},Sr.prototype.ra=function(){Oe(this.g,"b")},Ps.prototype.createWebChannel=Ps.prototype.g,tt.prototype.send=tt.prototype.o,tt.prototype.open=tt.prototype.m,tt.prototype.close=tt.prototype.close,hc=Wt.createWebChannelTransport=function(){return new Ps},lc=Wt.getStatEventTarget=function(){return $t()},uc=Wt.Event=Ut,ao=Wt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Pn.NO_ERROR=0,Pn.TIMEOUT=8,Pn.HTTP_ERROR=6,Ni=Wt.ErrorCode=Pn,gs.COMPLETE="complete",cc=Wt.EventType=gs,Ft.EventType=ht,ht.OPEN="a",ht.CLOSE="b",ht.ERROR="c",ht.MESSAGE="d",Ce.prototype.listen=Ce.prototype.K,Mr=Wt.WebChannel=Ft,Og=Wt.FetchXmlHttpFactory=di,be.prototype.listenOnce=be.prototype.L,be.prototype.getLastError=be.prototype.Ka,be.prototype.getLastErrorCode=be.prototype.Ba,be.prototype.getStatus=be.prototype.Z,be.prototype.getResponseJson=be.prototype.Oa,be.prototype.getResponseText=be.prototype.oa,be.prototype.send=be.prototype.ea,be.prototype.setWithCredentials=be.prototype.Ha,ac=Wt.XhrIo=be}).apply(typeof oo!="undefined"?oo:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var Xh="@firebase/firestore";var Le=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Le.UNAUTHENTICATED=new Le(null),Le.GOOGLE_CREDENTIALS=new Le("google-credentials-uid"),Le.FIRST_PARTY=new Le("first-party-uid"),Le.MOCK_USER=new Le("mock-user");var ei="10.14.0";var Kn=new dn("@firebase/firestore");function Oi(){return Kn.logLevel}function K(n,...e){if(Kn.logLevel<=oe.DEBUG){let t=e.map(Yu);Kn.debug(`Firestore (${ei}): ${n}`,...t)}}function Qt(n,...e){if(Kn.logLevel<=oe.ERROR){let t=e.map(Yu);Kn.error(`Firestore (${ei}): ${n}`,...t)}}function zr(n,...e){if(Kn.logLevel<=oe.WARN){let t=e.map(Yu);Kn.warn(`Firestore (${ei}): ${n}`,...t)}}function Yu(n){if(typeof n=="string")return n;try{return function(t){return JSON.stringify(t)}(n)}catch{return n}}function X(n="Unexpected state"){let e=`FIRESTORE (${ei}) INTERNAL ASSERTION FAILED: `+n;throw Qt(e),new Error(e)}function pe(n,e){n||X()}function Z(n,e){return n}var M={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},z=class extends nt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var gt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var fo=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},yc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Le.UNAUTHENTICATED))}shutdown(){}},_c=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},vc=class{constructor(e){this.t=e,this.currentUser=Le.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){pe(this.o===void 0);let r=this.i,i=d=>this.i!==r?(r=this.i,t(d)):Promise.resolve(),o=new gt;this.o=()=>{this.i++,this.currentUser=this.u(),o.resolve(),o=new gt,e.enqueueRetryable(()=>i(this.currentUser))};let a=()=>{let d=o;e.enqueueRetryable(async()=>{await d.promise,await i(this.currentUser)})},u=d=>{K("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=d,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit(d=>u(d)),setTimeout(()=>{if(!this.auth){let d=this.t.getImmediate({optional:!0});d?u(d):(K("FirebaseAuthCredentialsProvider","Auth not yet detected"),o.resolve(),o=new gt)}},0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(K("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(pe(typeof r.accessToken=="string"),new fo(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return pe(e===null||typeof e=="string"),new Le(e)}},wc=class{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=Le.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);let e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}},Ic=class{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new wc(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable(()=>t(Le.FIRST_PARTY))}shutdown(){}invalidateToken(){}},bc=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Ec=class{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){pe(this.o===void 0);let r=o=>{o.error!=null&&K("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${o.error.message}`);let a=o.token!==this.R;return this.R=o.token,K("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(o.token):Promise.resolve()};this.o=o=>{e.enqueueRetryable(()=>r(o))};let i=o=>{K("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=o,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(o=>i(o)),setTimeout(()=>{if(!this.appCheck){let o=this.A.getImmediate({optional:!0});o?i(o):K("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(pe(typeof t.token=="string"),this.R=t.token,new bc(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function Vg(n){let e=typeof self!="undefined"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}var po=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length,r="";for(;r.length<20;){let i=Vg(40);for(let o=0;o<i.length;++o)r.length<20&&i[o]<t&&(r+=e.charAt(i[o]%e.length))}return r}};function he(n,e){return n<e?-1:n>e?1:0}function Gr(n,e,t){return n.length===e.length&&n.every((r,i)=>t(r,e[i]))}var $e=class n{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new z(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new z(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new z(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new z(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new n(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?he(this.nanoseconds,e.nanoseconds):he(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){let e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};var te=class n{constructor(e){this.timestamp=e}static fromTimestamp(e){return new n(e)}static min(){return new n(new $e(0,0))}static max(){return new n(new $e(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var mo=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&X(),r===void 0?r=e.length-t:r>e.length-t&&X(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let o=e.get(i),a=t.get(i);if(o<a)return-1;if(o>a)return 1}return e.length<t.length?-1:e.length>t.length?1:0}},ve=class n extends mo{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new z(M.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(i=>i.length>0))}return new n(t)}static emptyPath(){return new n([])}},Lg=/^[_a-zA-Z][_a-zA-Z0-9]*$/,it=class n extends mo{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return Lg.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new n(["__name__"])}static fromServerFormat(e){let t=[],r="",i=0,o=()=>{if(r.length===0)throw new z(M.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let u=e[i];if(u==="\\"){if(i+1===e.length)throw new z(M.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let d=e[i+1];if(d!=="\\"&&d!=="."&&d!=="`")throw new z(M.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=d,i+=2}else u==="`"?(a=!a,i++):u!=="."||a?(r+=u,i++):(o(),i++)}if(o(),a)throw new z(M.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var Q=class n{constructor(e){this.path=e}static fromPath(e){return new n(ve.fromString(e))}static fromName(e){return new n(ve.fromString(e).popFirst(5))}static empty(){return new n(ve.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ve.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ve.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ve(e.slice()))}};var Tc=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};Tc.UNKNOWN_ID=-1;function Mg(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=te.fromTimestamp(r===1e9?new $e(t+1,0):new $e(t,r));return new Hn(i,Q.empty(),e)}function Fg(n){return new Hn(n.readTime,n.key,-1)}var Hn=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(te.min(),Q.empty(),-1)}static max(){return new n(te.max(),Q.empty(),-1)}};function Ug(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=Q.comparator(n.documentKey,e.documentKey),t!==0?t:he(n.largestBatchId,e.largestBatchId))}var $g="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Ac=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function rs(n){if(n.code!==M.FAILED_PRECONDITION||n.message!==$g)throw n;K("LocalStore","Unexpectedly lost primary lease")}var U=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&X(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((r,i)=>{this.nextCallback=o=>{this.wrapSuccess(e,o).next(r,i)},this.catchCallback=o=>{this.wrapFailure(t,o).next(r,i)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,r)=>{t(e)})}static reject(e){return new n((t,r)=>{r(e)})}static waitFor(e){return new n((t,r)=>{let i=0,o=0,a=!1;e.forEach(u=>{++i,u.next(()=>{++o,a&&o===i&&t()},d=>r(d))}),a=!0,o===i&&t()})}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next(i=>i?n.resolve(i):r());return t}static forEach(e,t){let r=[];return e.forEach((i,o)=>{r.push(t.call(this,i,o))}),this.waitFor(r)}static mapArray(e,t){return new n((r,i)=>{let o=e.length,a=new Array(o),u=0;for(let d=0;d<o;d++){let p=d;t(e[p]).next(_=>{a[p]=_,++u,u===o&&r(a)},_=>i(_))}})}static doWhile(e,t){return new n((r,i)=>{let o=()=>{e()===!0?t().next(()=>{o()},i):r()};o()})}};function qg(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function is(n){return n.name==="IndexedDbTransactionError"}var $i=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.se&&this.se(e),e}};$i.oe=-1;function Ho(n){return n==null}function qi(n){return n===0&&1/n==-1/0}function Bg(n){return typeof n=="number"&&Number.isInteger(n)&&!qi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var jg=["mutationQueues","mutations","documentMutations","remoteDocuments","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries"],Dw=[...jg,"documentOverlays"],zg=["mutationQueues","mutations","documentMutations","remoteDocumentsV14","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries","documentOverlays"],Gg=zg,Kg=[...Gg,"indexConfiguration","indexState","indexEntries"];var Nw=[...Kg,"globals"];function Zh(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function ir(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Dd(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var Ee=class n{constructor(e,t){this.comparator=e,this.root=t||Pt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Pt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Pt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new qr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new qr(this.root,e,this.comparator,!1)}getReverseIterator(){return new qr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new qr(this.root,e,this.comparator,!0)}},qr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let o=1;for(;!e.isEmpty();)if(o=t?r(e.key,t):1,t&&i&&(o*=-1),o<0)e=this.isReverse?e.left:e.right;else{if(o===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Pt=class n{constructor(e,t,r,i,o){this.key=e,this.value=t,this.color=r!=null?r:n.RED,this.left=i!=null?i:n.EMPTY,this.right=o!=null?o:n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,o){return new n(e!=null?e:this.key,t!=null?t:this.value,r!=null?r:this.color,i!=null?i:this.left,o!=null?o:this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,o=r(e,i.key);return i=o<0?i.copy(null,null,null,i.left.insert(e,t,r),null):o===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw X();let e=this.left.check();if(e!==this.right.check())throw X();return e+(this.isRed()?0:1)}};Pt.EMPTY=null,Pt.RED=!0,Pt.BLACK=!1;Pt.EMPTY=new class{constructor(){this.size=0}get key(){throw X()}get value(){throw X()}get color(){throw X()}get left(){throw X()}get right(){throw X()}copy(e,t,r,i,o){return this}insert(e,t,r){return new Pt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var He=class n{constructor(e){this.comparator=e,this.data=new Ee(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new go(this.data.getIterator())}getIteratorFrom(e){return new go(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,o=r.getNext().key;if(this.comparator(i,o)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},go=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var at=class n{constructor(e){this.fields=e,e.sort(it.comparator)}static empty(){return new n([])}unionWith(e){let t=new He(it.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Gr(this.fields,e.fields,(t,r)=>t.isEqual(r))}};var yo=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Qe=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(i){try{return atob(i)}catch(o){throw typeof DOMException!="undefined"&&o instanceof DOMException?new yo("Invalid base64 string: "+o):o}}(e);return new n(t)}static fromUint8Array(e){let t=function(i){let o="";for(let a=0;a<i.length;++a)o+=String.fromCharCode(i[a]);return o}(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return he(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Qe.EMPTY_BYTE_STRING=new Qe("");var Hg=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Jt(n){if(pe(!!n),typeof n=="string"){let e=0,t=Hg.exec(n);if(pe(!!t),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:_e(n.seconds),nanos:_e(n.nanos)}}function _e(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function _n(n){return typeof n=="string"?Qe.fromBase64String(n):Qe.fromUint8Array(n)}function Xu(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Zu(n){let e=n.mapValue.fields.__previous_value__;return Xu(e)?Zu(e):e}function Bi(n){let e=Jt(n.mapValue.fields.__local_write_time__.timestampValue);return new $e(e.seconds,e.nanos)}var Sc=class{constructor(e,t,r,i,o,a,u,d,p){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=o,this.forceLongPolling=a,this.autoDetectLongPolling=u,this.longPollingOptions=d,this.useFetchStreams=p}},_o=class n{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new n("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var co={mapValue:{fields:{__type__:{stringValue:"__max__"}}}};function Wn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Xu(n)?4:Od(n)?9007199254740991:Nd(n)?10:11:X()}function Nt(n,e){if(n===e)return!0;let t=Wn(n);if(t!==Wn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Bi(n).isEqual(Bi(e));case 3:return function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;let a=Jt(i.timestampValue),u=Jt(o.timestampValue);return a.seconds===u.seconds&&a.nanos===u.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(i,o){return _n(i.bytesValue).isEqual(_n(o.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(i,o){return _e(i.geoPointValue.latitude)===_e(o.geoPointValue.latitude)&&_e(i.geoPointValue.longitude)===_e(o.geoPointValue.longitude)}(n,e);case 2:return function(i,o){if("integerValue"in i&&"integerValue"in o)return _e(i.integerValue)===_e(o.integerValue);if("doubleValue"in i&&"doubleValue"in o){let a=_e(i.doubleValue),u=_e(o.doubleValue);return a===u?qi(a)===qi(u):isNaN(a)&&isNaN(u)}return!1}(n,e);case 9:return Gr(n.arrayValue.values||[],e.arrayValue.values||[],Nt);case 10:case 11:return function(i,o){let a=i.mapValue.fields||{},u=o.mapValue.fields||{};if(Zh(a)!==Zh(u))return!1;for(let d in a)if(a.hasOwnProperty(d)&&(u[d]===void 0||!Nt(a[d],u[d])))return!1;return!0}(n,e);default:return X()}}function ji(n,e){return(n.values||[]).find(t=>Nt(t,e))!==void 0}function Kr(n,e){if(n===e)return 0;let t=Wn(n),r=Wn(e);if(t!==r)return he(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return he(n.booleanValue,e.booleanValue);case 2:return function(o,a){let u=_e(o.integerValue||o.doubleValue),d=_e(a.integerValue||a.doubleValue);return u<d?-1:u>d?1:u===d?0:isNaN(u)?isNaN(d)?0:-1:1}(n,e);case 3:return ed(n.timestampValue,e.timestampValue);case 4:return ed(Bi(n),Bi(e));case 5:return he(n.stringValue,e.stringValue);case 6:return function(o,a){let u=_n(o),d=_n(a);return u.compareTo(d)}(n.bytesValue,e.bytesValue);case 7:return function(o,a){let u=o.split("/"),d=a.split("/");for(let p=0;p<u.length&&p<d.length;p++){let _=he(u[p],d[p]);if(_!==0)return _}return he(u.length,d.length)}(n.referenceValue,e.referenceValue);case 8:return function(o,a){let u=he(_e(o.latitude),_e(a.latitude));return u!==0?u:he(_e(o.longitude),_e(a.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return td(n.arrayValue,e.arrayValue);case 10:return function(o,a){var u,d,p,_;let x=o.fields||{},D=a.fields||{},F=(u=x.value)===null||u===void 0?void 0:u.arrayValue,B=(d=D.value)===null||d===void 0?void 0:d.arrayValue,G=he(((p=F==null?void 0:F.values)===null||p===void 0?void 0:p.length)||0,((_=B==null?void 0:B.values)===null||_===void 0?void 0:_.length)||0);return G!==0?G:td(F,B)}(n.mapValue,e.mapValue);case 11:return function(o,a){if(o===co.mapValue&&a===co.mapValue)return 0;if(o===co.mapValue)return 1;if(a===co.mapValue)return-1;let u=o.fields||{},d=Object.keys(u),p=a.fields||{},_=Object.keys(p);d.sort(),_.sort();for(let x=0;x<d.length&&x<_.length;++x){let D=he(d[x],_[x]);if(D!==0)return D;let F=Kr(u[d[x]],p[_[x]]);if(F!==0)return F}return he(d.length,_.length)}(n.mapValue,e.mapValue);default:throw X()}}function ed(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return he(n,e);let t=Jt(n),r=Jt(e),i=he(t.seconds,r.seconds);return i!==0?i:he(t.nanos,r.nanos)}function td(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let o=Kr(t[i],r[i]);if(o)return o}return he(t.length,r.length)}function Hr(n){return xc(n)}function xc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){let r=Jt(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return _n(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return Q.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",i=!0;for(let o of t.values||[])i?i=!1:r+=",",r+=xc(o);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){let r=Object.keys(t.fields||{}).sort(),i="{",o=!0;for(let a of r)o?o=!1:i+=",",i+=`${a}:${xc(t.fields[a])}`;return i+"}"}(n.mapValue):X()}function nd(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Rc(n){return!!n&&"integerValue"in n}function el(n){return!!n&&"arrayValue"in n}function rd(n){return!!n&&"nullValue"in n}function id(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function lo(n){return!!n&&"mapValue"in n}function Nd(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function Li(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return ir(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Li(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Li(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Od(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}var rt=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!lo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Li(t)}setAll(e){let t=it.emptyPath(),r={},i=[];e.forEach((a,u)=>{if(!t.isImmediateParentOf(u)){let d=this.getFieldsMap(t);this.applyChanges(d,r,i),r={},i=[],t=u.popLast()}a?r[u.lastSegment()]=Li(a):i.push(u.lastSegment())});let o=this.getFieldsMap(t);this.applyChanges(o,r,i)}delete(e){let t=this.field(e.popLast());lo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Nt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];lo(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){ir(t,(i,o)=>e[i]=o);for(let i of r)delete e[i]}clone(){return new n(Li(this.value))}};function Vd(n){let e=[];return ir(n.fields,(t,r)=>{let i=new it([t]);if(lo(r)){let o=Vd(r.mapValue).fields;if(o.length===0)e.push(i);else for(let a of o)e.push(i.child(a))}else e.push(i)}),new at(e)}var yt=class n{constructor(e,t,r,i,o,a,u){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=o,this.data=a,this.documentState=u}static newInvalidDocument(e){return new n(e,0,te.min(),te.min(),te.min(),rt.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,te.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,te.min(),te.min(),rt.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,te.min(),te.min(),rt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(te.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=rt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=rt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=te.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Wr=class{constructor(e,t){this.position=e,this.inclusive=t}};function sd(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let o=e[i],a=n.position[i];if(o.field.isKeyField()?r=Q.comparator(Q.fromName(a.referenceValue),t.key):r=Kr(a,t.data.field(o.field)),o.dir==="desc"&&(r*=-1),r!==0)break}return r}function od(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Nt(n.position[t],e.position[t]))return!1;return!0}var Qn=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function Wg(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var vo=class{},ke=class n extends vo{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Pc(e,t,r):t==="array-contains"?new Nc(e,r):t==="in"?new Oc(e,r):t==="not-in"?new Vc(e,r):t==="array-contains-any"?new Lc(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Cc(e,r):new Dc(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Kr(t,this.value)):t!==null&&Wn(this.value)===Wn(t)&&this.matchesComparison(Kr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return X()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},_t=class n extends vo{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new n(e,t)}matches(e){return Ld(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}};function Ld(n){return n.op==="and"}function Md(n){return Qg(n)&&Ld(n)}function Qg(n){for(let e of n.filters)if(e instanceof _t)return!1;return!0}function kc(n){if(n instanceof ke)return n.field.canonicalString()+n.op.toString()+Hr(n.value);if(Md(n))return n.filters.map(e=>kc(e)).join(",");{let e=n.filters.map(t=>kc(t)).join(",");return`${n.op}(${e})`}}function Fd(n,e){return n instanceof ke?function(r,i){return i instanceof ke&&r.op===i.op&&r.field.isEqual(i.field)&&Nt(r.value,i.value)}(n,e):n instanceof _t?function(r,i){return i instanceof _t&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((o,a,u)=>o&&Fd(a,i.filters[u]),!0):!1}(n,e):void X()}function Ud(n){return n instanceof ke?function(t){return`${t.field.canonicalString()} ${t.op} ${Hr(t.value)}`}(n):n instanceof _t?function(t){return t.op.toString()+" {"+t.getFilters().map(Ud).join(" ,")+"}"}(n):"Filter"}var Pc=class extends ke{constructor(e,t,r){super(e,t,r),this.key=Q.fromName(r.referenceValue)}matches(e){let t=Q.comparator(e.key,this.key);return this.matchesComparison(t)}},Cc=class extends ke{constructor(e,t){super(e,"in",t),this.keys=$d("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Dc=class extends ke{constructor(e,t){super(e,"not-in",t),this.keys=$d("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function $d(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(r=>Q.fromName(r.referenceValue))}var Nc=class extends ke{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return el(t)&&ji(t.arrayValue,this.value)}},Oc=class extends ke{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&ji(this.value.arrayValue,t)}},Vc=class extends ke{constructor(e,t){super(e,"not-in",t)}matches(e){if(ji(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&!ji(this.value.arrayValue,t)}},Lc=class extends ke{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!el(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>ji(this.value.arrayValue,r))}};var Mc=class{constructor(e,t=null,r=[],i=[],o=null,a=null,u=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=o,this.startAt=a,this.endAt=u,this.ue=null}};function ad(n,e=null,t=[],r=[],i=null,o=null,a=null){return new Mc(n,e,t,r,i,o,a)}function tl(n){let e=Z(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>kc(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(o){return o.field.canonicalString()+o.dir}(r)).join(","),Ho(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>Hr(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>Hr(r)).join(",")),e.ue=t}return e.ue}function nl(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Wg(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Fd(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!od(n.startAt,e.startAt)&&od(n.endAt,e.endAt)}function Fc(n){return Q.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var Yt=class{constructor(e,t=null,r=[],i=[],o=null,a="F",u=null,d=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=o,this.limitType=a,this.startAt=u,this.endAt=d,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}};function Jg(n,e,t,r,i,o,a,u){return new Yt(n,e,t,r,i,o,a,u)}function Wo(n){return new Yt(n)}function cd(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function qd(n){return n.collectionGroup!==null}function Mi(n){let e=Z(n);if(e.ce===null){e.ce=[];let t=new Set;for(let o of e.explicitOrderBy)e.ce.push(o),t.add(o.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let u=new He(it.comparator);return a.filters.forEach(d=>{d.getFlattenedFilters().forEach(p=>{p.isInequality()&&(u=u.add(p.field))})}),u})(e).forEach(o=>{t.has(o.canonicalString())||o.isKeyField()||e.ce.push(new Qn(o,r))}),t.has(it.keyField().canonicalString())||e.ce.push(new Qn(it.keyField(),r))}return e.ce}function Ct(n){let e=Z(n);return e.le||(e.le=Yg(e,Mi(n))),e.le}function Yg(n,e){if(n.limitType==="F")return ad(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(i=>{let o=i.dir==="desc"?"asc":"desc";return new Qn(i.field,o)});let t=n.endAt?new Wr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Wr(n.startAt.position,n.startAt.inclusive):null;return ad(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Uc(n,e){let t=n.filters.concat([e]);return new Yt(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function wo(n,e,t){return new Yt(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Qo(n,e){return nl(Ct(n),Ct(e))&&n.limitType===e.limitType}function Bd(n){return`${tl(Ct(n))}|lt:${n.limitType}`}function Fr(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(i=>Ud(i)).join(", ")}]`),Ho(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(i=>function(a){return`${a.field.canonicalString()} (${a.dir})`}(i)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(i=>Hr(i)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(i=>Hr(i)).join(",")),`Target(${r})`}(Ct(n))}; limitType=${n.limitType})`}function Jo(n,e){return e.isFoundDocument()&&function(r,i){let o=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(o):Q.isDocumentKey(r.path)?r.path.isEqual(o):r.path.isImmediateParentOf(o)}(n,e)&&function(r,i){for(let o of Mi(r))if(!o.field.isKeyField()&&i.data.field(o.field)===null)return!1;return!0}(n,e)&&function(r,i){for(let o of r.filters)if(!o.matches(i))return!1;return!0}(n,e)&&function(r,i){return!(r.startAt&&!function(a,u,d){let p=sd(a,u,d);return a.inclusive?p<=0:p<0}(r.startAt,Mi(r),i)||r.endAt&&!function(a,u,d){let p=sd(a,u,d);return a.inclusive?p>=0:p>0}(r.endAt,Mi(r),i))}(n,e)}function Xg(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function jd(n){return(e,t)=>{let r=!1;for(let i of Mi(n)){let o=Zg(i,e,t);if(o!==0)return o;r=r||i.field.isKeyField()}return 0}}function Zg(n,e,t){let r=n.field.isKeyField()?Q.comparator(e.key,t.key):function(o,a,u){let d=a.data.field(o),p=u.data.field(o);return d!==null&&p!==null?Kr(d,p):X()}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return X()}}var vn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,o]of r)if(this.equalsFn(i,e))return o}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let o=0;o<i.length;o++)if(this.equalsFn(i[o][0],e))return void(i[o]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){ir(this.inner,(t,r)=>{for(let[i,o]of r)e(i,o)})}isEmpty(){return Dd(this.inner)}size(){return this.innerSize}};var ey=new Ee(Q.comparator);function Xt(){return ey}var zd=new Ee(Q.comparator);function Vi(...n){let e=zd;for(let t of n)e=e.insert(t.key,t);return e}function Gd(n){let e=zd;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function jn(){return Fi()}function Kd(){return Fi()}function Fi(){return new vn(n=>n.toString(),(n,e)=>n.isEqual(e))}var ty=new Ee(Q.comparator),ny=new He(Q.comparator);function ae(...n){let e=ny;for(let t of n)e=e.add(t);return e}var ry=new He(he);function iy(){return ry}function rl(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:qi(e)?"-0":e}}function Hd(n){return{integerValue:""+n}}function Wd(n,e){return Bg(e)?Hd(e):rl(n,e)}var Qr=class{constructor(){this._=void 0}};function sy(n,e,t){return n instanceof Jn?function(i,o){let a={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return o&&Xu(o)&&(o=Zu(o)),o&&(a.fields.__previous_value__=o),{mapValue:a}}(t,e):n instanceof Yn?Jd(n,e):n instanceof Xn?Yd(n,e):function(i,o){let a=Qd(i,o),u=ud(a)+ud(i.Pe);return Rc(a)&&Rc(i.Pe)?Hd(u):rl(i.serializer,u)}(n,e)}function oy(n,e,t){return n instanceof Yn?Jd(n,e):n instanceof Xn?Yd(n,e):t}function Qd(n,e){return n instanceof Zn?function(r){return Rc(r)||function(o){return!!o&&"doubleValue"in o}(r)}(e)?e:{integerValue:0}:null}var Jn=class extends Qr{},Yn=class extends Qr{constructor(e){super(),this.elements=e}};function Jd(n,e){let t=Xd(e);for(let r of n.elements)t.some(i=>Nt(i,r))||t.push(r);return{arrayValue:{values:t}}}var Xn=class extends Qr{constructor(e){super(),this.elements=e}};function Yd(n,e){let t=Xd(e);for(let r of n.elements)t=t.filter(i=>!Nt(i,r));return{arrayValue:{values:t}}}var Zn=class extends Qr{constructor(e,t){super(),this.serializer=e,this.Pe=t}};function ud(n){return _e(n.integerValue||n.doubleValue)}function Xd(n){return el(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}var Io=class{constructor(e,t){this.field=e,this.transform=t}};function ay(n,e){return n.field.isEqual(e.field)&&function(r,i){return r instanceof Yn&&i instanceof Yn||r instanceof Xn&&i instanceof Xn?Gr(r.elements,i.elements,Nt):r instanceof Zn&&i instanceof Zn?Nt(r.Pe,i.Pe):r instanceof Jn&&i instanceof Jn}(n.transform,e.transform)}var $c=class{constructor(e,t){this.version=e,this.transformResults=t}},ct=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function ho(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Jr=class{};function Zd(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Yr(n.key,ct.none()):new er(n.key,n.data,ct.none());{let t=n.data,r=rt.empty(),i=new He(it.comparator);for(let o of e.fields)if(!i.has(o)){let a=t.field(o);a===null&&o.length>1&&(o=o.popLast(),a=t.field(o)),a===null?r.delete(o):r.set(o,a),i=i.add(o)}return new Ot(n.key,r,new at(i.toArray()),ct.none())}}function cy(n,e,t){n instanceof er?function(i,o,a){let u=i.value.clone(),d=hd(i.fieldTransforms,o,a.transformResults);u.setAll(d),o.convertToFoundDocument(a.version,u).setHasCommittedMutations()}(n,e,t):n instanceof Ot?function(i,o,a){if(!ho(i.precondition,o))return void o.convertToUnknownDocument(a.version);let u=hd(i.fieldTransforms,o,a.transformResults),d=o.data;d.setAll(ef(i)),d.setAll(u),o.convertToFoundDocument(a.version,d).setHasCommittedMutations()}(n,e,t):function(i,o,a){o.convertToNoDocument(a.version).setHasCommittedMutations()}(0,e,t)}function Ui(n,e,t,r){return n instanceof er?function(o,a,u,d){if(!ho(o.precondition,a))return u;let p=o.value.clone(),_=dd(o.fieldTransforms,d,a);return p.setAll(_),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),null}(n,e,t,r):n instanceof Ot?function(o,a,u,d){if(!ho(o.precondition,a))return u;let p=dd(o.fieldTransforms,d,a),_=a.data;return _.setAll(ef(o)),_.setAll(p),a.convertToFoundDocument(a.version,_).setHasLocalMutations(),u===null?null:u.unionWith(o.fieldMask.fields).unionWith(o.fieldTransforms.map(x=>x.field))}(n,e,t,r):function(o,a,u){return ho(o.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):u}(n,e,t)}function uy(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),o=Qd(r.transform,i||null);o!=null&&(t===null&&(t=rt.empty()),t.set(r.field,o))}return t||null}function ld(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Gr(r,i,(o,a)=>ay(o,a))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var er=class extends Jr{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Ot=class extends Jr{constructor(e,t,r,i,o=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=o,this.type=1}getFieldMask(){return this.fieldMask}};function ef(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}}),e}function hd(n,e,t){let r=new Map;pe(n.length===t.length);for(let i=0;i<t.length;i++){let o=n[i],a=o.transform,u=e.data.field(o.field);r.set(o.field,oy(a,u,t[i]))}return r}function dd(n,e,t){let r=new Map;for(let i of n){let o=i.transform,a=t.data.field(i.field);r.set(i.field,sy(o,a,e))}return r}var Yr=class extends Jr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},qc=class extends Jr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var Bc=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let o=this.mutations[i];o.key.isEqual(e.key)&&cy(o,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=Ui(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=Ui(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=Kd();return this.mutations.forEach(i=>{let o=e.get(i.key),a=o.overlayedDocument,u=this.applyToLocalView(a,o.mutatedFields);u=t.has(i.key)?null:u;let d=Zd(a,u);d!==null&&r.set(i.key,d),a.isValidDocument()||a.convertToNoDocument(te.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ae())}isEqual(e){return this.batchId===e.batchId&&Gr(this.mutations,e.mutations,(t,r)=>ld(t,r))&&Gr(this.baseMutations,e.baseMutations,(t,r)=>ld(t,r))}},jc=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){pe(e.mutations.length===r.length);let i=function(){return ty}(),o=e.mutations;for(let a=0;a<o.length;a++)i=i.insert(o[a].key,r[a].version);return new n(e,t,r,i)}};var zc=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var Gc=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var xe,ue;function ly(n){switch(n){default:return X();case M.CANCELLED:case M.UNKNOWN:case M.DEADLINE_EXCEEDED:case M.RESOURCE_EXHAUSTED:case M.INTERNAL:case M.UNAVAILABLE:case M.UNAUTHENTICATED:return!1;case M.INVALID_ARGUMENT:case M.NOT_FOUND:case M.ALREADY_EXISTS:case M.PERMISSION_DENIED:case M.FAILED_PRECONDITION:case M.ABORTED:case M.OUT_OF_RANGE:case M.UNIMPLEMENTED:case M.DATA_LOSS:return!0}}function tf(n){if(n===void 0)return Qt("GRPC error has no .code"),M.UNKNOWN;switch(n){case xe.OK:return M.OK;case xe.CANCELLED:return M.CANCELLED;case xe.UNKNOWN:return M.UNKNOWN;case xe.DEADLINE_EXCEEDED:return M.DEADLINE_EXCEEDED;case xe.RESOURCE_EXHAUSTED:return M.RESOURCE_EXHAUSTED;case xe.INTERNAL:return M.INTERNAL;case xe.UNAVAILABLE:return M.UNAVAILABLE;case xe.UNAUTHENTICATED:return M.UNAUTHENTICATED;case xe.INVALID_ARGUMENT:return M.INVALID_ARGUMENT;case xe.NOT_FOUND:return M.NOT_FOUND;case xe.ALREADY_EXISTS:return M.ALREADY_EXISTS;case xe.PERMISSION_DENIED:return M.PERMISSION_DENIED;case xe.FAILED_PRECONDITION:return M.FAILED_PRECONDITION;case xe.ABORTED:return M.ABORTED;case xe.OUT_OF_RANGE:return M.OUT_OF_RANGE;case xe.UNIMPLEMENTED:return M.UNIMPLEMENTED;case xe.DATA_LOSS:return M.DATA_LOSS;default:return X()}}(ue=xe||(xe={}))[ue.OK=0]="OK",ue[ue.CANCELLED=1]="CANCELLED",ue[ue.UNKNOWN=2]="UNKNOWN",ue[ue.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ue[ue.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ue[ue.NOT_FOUND=5]="NOT_FOUND",ue[ue.ALREADY_EXISTS=6]="ALREADY_EXISTS",ue[ue.PERMISSION_DENIED=7]="PERMISSION_DENIED",ue[ue.UNAUTHENTICATED=16]="UNAUTHENTICATED",ue[ue.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ue[ue.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ue[ue.ABORTED=10]="ABORTED",ue[ue.OUT_OF_RANGE=11]="OUT_OF_RANGE",ue[ue.UNIMPLEMENTED=12]="UNIMPLEMENTED",ue[ue.INTERNAL=13]="INTERNAL",ue[ue.UNAVAILABLE=14]="UNAVAILABLE",ue[ue.DATA_LOSS=15]="DATA_LOSS";var fd=null;function hy(){return new TextEncoder}var dy=new gn([4294967295,4294967295],0);function pd(n){let e=hy().encode(n),t=new oc;return t.update(e),new Uint8Array(t.digest())}function md(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),o=e.getUint32(12,!0);return[new gn([t,r],0),new gn([i,o],0)]}var Kc=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new zn(`Invalid padding: ${t}`);if(r<0)throw new zn(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new zn(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new zn(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=gn.fromNumber(this.Ie)}Ee(e,t,r){let i=e.add(t.multiply(gn.fromNumber(r)));return i.compare(dy)===1&&(i=new gn([i.getBits(0),i.getBits(1)],0)),i.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;let t=pd(e),[r,i]=md(t);for(let o=0;o<this.hashCount;o++){let a=this.Ee(r,i,o);if(!this.de(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,o=new Uint8Array(Math.ceil(e/8)),a=new n(o,i,t);return r.forEach(u=>a.insert(u)),a}insert(e){if(this.Ie===0)return;let t=pd(e),[r,i]=md(t);for(let o=0;o<this.hashCount;o++){let a=this.Ee(r,i,o);this.Ae(a)}}Ae(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},zn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var bo=class n{constructor(e,t,r,i,o){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,zi.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(te.min(),i,new Ee(he),Xt(),ae())}},zi=class n{constructor(e,t,r,i,o){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=o}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,ae(),ae(),ae())}};var Br=class{constructor(e,t,r,i){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=i}},Eo=class{constructor(e,t){this.targetId=e,this.me=t}},To=class{constructor(e,t,r=Qe.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},Ao=class{constructor(){this.fe=0,this.ge=yd(),this.pe=Qe.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=ae(),t=ae(),r=ae();return this.ge.forEach((i,o)=>{switch(o){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:X()}}),new zi(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=yd()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,pe(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}},Hc=class{constructor(e){this.Le=e,this.Be=new Map,this.ke=Xt(),this.qe=gd(),this.Qe=new Ee(he)}Ke(e){for(let t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(let t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,t=>{let r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:X()}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach((r,i)=>{this.ze(i)&&t(i)})}He(e){let t=e.targetId,r=e.me.count,i=this.Je(t);if(i){let o=i.target;if(Fc(o))if(r===0){let a=new Q(o.path);this.Ue(t,a,yt.newNoDocument(a,te.min()))}else pe(r===1);else{let a=this.Ye(t);if(a!==r){let u=this.Ze(e),d=u?this.Xe(u,e,a):1;if(d!==0){this.je(t);let p=d===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,p)}fd==null||fd.et(function(_,x,D,F,B){var G,$,Y,V,se,re;let g={localCacheCount:_,existenceFilterCount:x.count,databaseId:D.database,projectId:D.projectId},de=x.unchangedNames;return de&&(g.bloomFilter={applied:B===0,hashCount:(G=de==null?void 0:de.hashCount)!==null&&G!==void 0?G:0,bitmapLength:(V=(Y=($=de==null?void 0:de.bits)===null||$===void 0?void 0:$.bitmap)===null||Y===void 0?void 0:Y.length)!==null&&V!==void 0?V:0,padding:(re=(se=de==null?void 0:de.bits)===null||se===void 0?void 0:se.padding)!==null&&re!==void 0?re:0,mightContain:T=>{var v;return(v=F==null?void 0:F.mightContain(T))!==null&&v!==void 0&&v}}),g}(a,e.me,this.Le.tt(),u,d))}}}}Ze(e){let t=e.me.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:o=0}=t,a,u;try{a=_n(r).toUint8Array()}catch(d){if(d instanceof yo)return zr("Decoding the base64 bloom filter in existence filter failed ("+d.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw d}try{u=new Kc(a,i,o)}catch(d){return zr(d instanceof zn?"BloomFilter error: ":"Applying bloom filter failed: ",d),null}return u.Ie===0?null:u}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){let r=this.Le.getRemoteKeysForTarget(t),i=0;return r.forEach(o=>{let a=this.Le.tt(),u=`projects/${a.projectId}/databases/${a.database}/documents/${o.path.canonicalString()}`;e.mightContain(u)||(this.Ue(t,o,null),i++)}),i}rt(e){let t=new Map;this.Be.forEach((o,a)=>{let u=this.Je(a);if(u){if(o.current&&Fc(u.target)){let d=new Q(u.target.path);this.ke.get(d)!==null||this.it(a,d)||this.Ue(a,d,yt.newNoDocument(d,e))}o.be&&(t.set(a,o.ve()),o.Ce())}});let r=ae();this.qe.forEach((o,a)=>{let u=!0;a.forEachWhile(d=>{let p=this.Je(d);return!p||p.purpose==="TargetPurposeLimboResolution"||(u=!1,!1)}),u&&(r=r.add(o))}),this.ke.forEach((o,a)=>a.setReadTime(e));let i=new bo(e,t,this.Qe,this.ke,r);return this.ke=Xt(),this.qe=gd(),this.Qe=new Ee(he),i}$e(e,t){if(!this.ze(e))return;let r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;let i=this.Ge(e);this.it(e,t)?i.Fe(t,1):i.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){let t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new Ao,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new He(he),this.qe=this.qe.insert(e,t)),t}ze(e){let t=this.Je(e)!==null;return t||K("WatchChangeAggregator","Detected inactive target",e),t}Je(e){let t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new Ao),this.Le.getRemoteKeysForTarget(e).forEach(t=>{this.Ue(e,t,null)})}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}};function gd(){return new Ee(Q.comparator)}function yd(){return new Ee(Q.comparator)}var fy={asc:"ASCENDING",desc:"DESCENDING"},py={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},my={and:"AND",or:"OR"},Wc=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Qc(n,e){return n.useProto3Json||Ho(e)?e:{value:e}}function So(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function nf(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function gy(n,e){return So(n,e.toTimestamp())}function Dt(n){return pe(!!n),te.fromTimestamp(function(t){let r=Jt(t);return new $e(r.seconds,r.nanos)}(n))}function il(n,e){return Jc(n,e).canonicalString()}function Jc(n,e){let t=function(i){return new ve(["projects",i.projectId,"databases",i.database])}(n).child("documents");return e===void 0?t:t.child(e)}function rf(n){let e=ve.fromString(n);return pe(uf(e)),e}function Yc(n,e){return il(n.databaseId,e.path)}function dc(n,e){let t=rf(e);if(t.get(1)!==n.databaseId.projectId)throw new z(M.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new z(M.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new Q(of(t))}function sf(n,e){return il(n.databaseId,e)}function yy(n){let e=rf(n);return e.length===4?ve.emptyPath():of(e)}function Xc(n){return new ve(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function of(n){return pe(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function _d(n,e,t){return{name:Yc(n,e),fields:t.value.mapValue.fields}}function _y(n,e){let t;if("targetChange"in e){e.targetChange;let r=function(p){return p==="NO_CHANGE"?0:p==="ADD"?1:p==="REMOVE"?2:p==="CURRENT"?3:p==="RESET"?4:X()}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],o=function(p,_){return p.useProto3Json?(pe(_===void 0||typeof _=="string"),Qe.fromBase64String(_||"")):(pe(_===void 0||_ instanceof Buffer||_ instanceof Uint8Array),Qe.fromUint8Array(_||new Uint8Array))}(n,e.targetChange.resumeToken),a=e.targetChange.cause,u=a&&function(p){let _=p.code===void 0?M.UNKNOWN:tf(p.code);return new z(_,p.message||"")}(a);t=new To(r,i,o,u||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=dc(n,r.document.name),o=Dt(r.document.updateTime),a=r.document.createTime?Dt(r.document.createTime):te.min(),u=new rt({mapValue:{fields:r.document.fields}}),d=yt.newFoundDocument(i,o,a,u),p=r.targetIds||[],_=r.removedTargetIds||[];t=new Br(p,_,d.key,d)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=dc(n,r.document),o=r.readTime?Dt(r.readTime):te.min(),a=yt.newNoDocument(i,o),u=r.removedTargetIds||[];t=new Br([],u,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=dc(n,r.document),o=r.removedTargetIds||[];t=new Br([],o,i,null)}else{if(!("filter"in e))return X();{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:o}=r,a=new Gc(i,o),u=r.targetId;t=new Eo(u,a)}}return t}function vy(n,e){let t;if(e instanceof er)t={update:_d(n,e.key,e.value)};else if(e instanceof Yr)t={delete:Yc(n,e.key)};else if(e instanceof Ot)t={update:_d(n,e.key,e.data),updateMask:Ry(e.fieldMask)};else{if(!(e instanceof qc))return X();t={verify:Yc(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(o,a){let u=a.transform;if(u instanceof Jn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(u instanceof Yn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:u.elements}};if(u instanceof Xn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:u.elements}};if(u instanceof Zn)return{fieldPath:a.field.canonicalString(),increment:u.Pe};throw X()}(0,r))),e.precondition.isNone||(t.currentDocument=function(i,o){return o.updateTime!==void 0?{updateTime:gy(i,o.updateTime)}:o.exists!==void 0?{exists:o.exists}:X()}(n,e.precondition)),t}function wy(n,e){return n&&n.length>0?(pe(e!==void 0),n.map(t=>function(i,o){let a=i.updateTime?Dt(i.updateTime):Dt(o);return a.isEqual(te.min())&&(a=Dt(o)),new $c(a,i.transformResults||[])}(t,e))):[]}function Iy(n,e){return{documents:[sf(n,e.path)]}}function by(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=sf(n,i);let o=function(p){if(p.length!==0)return cf(_t.create(p,"and"))}(e.filters);o&&(t.structuredQuery.where=o);let a=function(p){if(p.length!==0)return p.map(_=>function(D){return{field:Ur(D.field),direction:Ay(D.dir)}}(_))}(e.orderBy);a&&(t.structuredQuery.orderBy=a);let u=Qc(n,e.limit);return u!==null&&(t.structuredQuery.limit=u),e.startAt&&(t.structuredQuery.startAt=function(p){return{before:p.inclusive,values:p.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(p){return{before:!p.inclusive,values:p.position}}(e.endAt)),{_t:t,parent:i}}function Ey(n){let e=yy(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){pe(r===1);let _=t.from[0];_.allDescendants?i=_.collectionId:e=e.child(_.collectionId)}let o=[];t.where&&(o=function(x){let D=af(x);return D instanceof _t&&Md(D)?D.getFilters():[D]}(t.where));let a=[];t.orderBy&&(a=function(x){return x.map(D=>function(B){return new Qn($r(B.field),function($){switch($){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(B.direction))}(D))}(t.orderBy));let u=null;t.limit&&(u=function(x){let D;return D=typeof x=="object"?x.value:x,Ho(D)?null:D}(t.limit));let d=null;t.startAt&&(d=function(x){let D=!!x.before,F=x.values||[];return new Wr(F,D)}(t.startAt));let p=null;return t.endAt&&(p=function(x){let D=!x.before,F=x.values||[];return new Wr(F,D)}(t.endAt)),Jg(e,i,a,o,u,"F",d,p)}function Ty(n,e){let t=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return X()}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function af(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=$r(t.unaryFilter.field);return ke.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=$r(t.unaryFilter.field);return ke.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let o=$r(t.unaryFilter.field);return ke.create(o,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=$r(t.unaryFilter.field);return ke.create(a,"!=",{nullValue:"NULL_VALUE"});default:return X()}}(n):n.fieldFilter!==void 0?function(t){return ke.create($r(t.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return X()}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return _t.create(t.compositeFilter.filters.map(r=>af(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return X()}}(t.compositeFilter.op))}(n):X()}function Ay(n){return fy[n]}function Sy(n){return py[n]}function xy(n){return my[n]}function Ur(n){return{fieldPath:n.canonicalString()}}function $r(n){return it.fromServerFormat(n.fieldPath)}function cf(n){return n instanceof ke?function(t){if(t.op==="=="){if(id(t.value))return{unaryFilter:{field:Ur(t.field),op:"IS_NAN"}};if(rd(t.value))return{unaryFilter:{field:Ur(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(id(t.value))return{unaryFilter:{field:Ur(t.field),op:"IS_NOT_NAN"}};if(rd(t.value))return{unaryFilter:{field:Ur(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ur(t.field),op:Sy(t.op),value:t.value}}}(n):n instanceof _t?function(t){let r=t.getFilters().map(i=>cf(i));return r.length===1?r[0]:{compositeFilter:{op:xy(t.op),filters:r}}}(n):X()}function Ry(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function uf(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var Gi=class n{constructor(e,t,r,i,o=te.min(),a=te.min(),u=Qe.EMPTY_BYTE_STRING,d=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=o,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=u,this.expectedCount=d}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var Zc=class{constructor(e){this.ct=e}};function ky(n){let e=Ey({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?wo(e,e.limit,"L"):e}var xo=class{constructor(){}It(e,t){this.Tt(e,t),t.Et()}Tt(e,t){if("nullValue"in e)this.dt(t,5);else if("booleanValue"in e)this.dt(t,10),t.At(e.booleanValue?1:0);else if("integerValue"in e)this.dt(t,15),t.At(_e(e.integerValue));else if("doubleValue"in e){let r=_e(e.doubleValue);isNaN(r)?this.dt(t,13):(this.dt(t,15),qi(r)?t.At(0):t.At(r))}else if("timestampValue"in e){let r=e.timestampValue;this.dt(t,20),typeof r=="string"&&(r=Jt(r)),t.Rt(`${r.seconds||""}`),t.At(r.nanos||0)}else if("stringValue"in e)this.Vt(e.stringValue,t),this.ft(t);else if("bytesValue"in e)this.dt(t,30),t.gt(_n(e.bytesValue)),this.ft(t);else if("referenceValue"in e)this.yt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.dt(t,45),t.At(r.latitude||0),t.At(r.longitude||0)}else"mapValue"in e?Od(e)?this.dt(t,Number.MAX_SAFE_INTEGER):Nd(e)?this.wt(e.mapValue,t):(this.St(e.mapValue,t),this.ft(t)):"arrayValue"in e?(this.bt(e.arrayValue,t),this.ft(t)):X()}Vt(e,t){this.dt(t,25),this.Dt(e,t)}Dt(e,t){t.Rt(e)}St(e,t){let r=e.fields||{};this.dt(t,55);for(let i of Object.keys(r))this.Vt(i,t),this.Tt(r[i],t)}wt(e,t){var r,i;let o=e.fields||{};this.dt(t,53);let a="value",u=((i=(r=o[a].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.dt(t,15),t.At(_e(u)),this.Vt(a,t),this.Tt(o[a],t)}bt(e,t){let r=e.values||[];this.dt(t,50);for(let i of r)this.Tt(i,t)}yt(e,t){this.dt(t,37),Q.fromName(e).path.forEach(r=>{this.dt(t,60),this.Dt(r,t)})}dt(e,t){e.At(t)}ft(e){e.At(2)}};xo.vt=new xo;var eu=class{constructor(){this.un=new tu}addToCollectionParentIndex(e,t){return this.un.add(t),U.resolve()}getCollectionParents(e,t){return U.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return U.resolve()}deleteFieldIndex(e,t){return U.resolve()}deleteAllFieldIndexes(e){return U.resolve()}createTargetIndexes(e,t){return U.resolve()}getDocumentsMatchingTarget(e,t){return U.resolve(null)}getIndexType(e,t){return U.resolve(0)}getFieldIndexes(e,t){return U.resolve([])}getNextCollectionGroupToUpdate(e){return U.resolve(null)}getMinOffset(e,t){return U.resolve(Hn.min())}getMinOffsetFromCollectionGroup(e,t){return U.resolve(Hn.min())}updateCollectionGroup(e,t,r){return U.resolve()}updateIndexEntries(e,t){return U.resolve()}},tu=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new He(ve.comparator),o=!i.has(r);return this.index[t]=i.add(r),o}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new He(ve.comparator)).toArray()}};var Vw=new Uint8Array(0);var kt=class n{constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}};kt.DEFAULT_COLLECTION_PERCENTILE=10,kt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,kt.DEFAULT=new kt(41943040,kt.DEFAULT_COLLECTION_PERCENTILE,kt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),kt.DISABLED=new kt(-1,0,0);var Ki=class n{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new n(0)}static kn(){return new n(-1)}};var nu=class{constructor(){this.changes=new vn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,yt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?U.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var ru=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var iu=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(r!==null&&Ui(r.mutation,i,at.empty(),$e.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,ae()).next(()=>r))}getLocalViewOfDocuments(e,t,r=ae()){let i=jn();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,r).next(o=>{let a=Vi();return o.forEach((u,d)=>{a=a.insert(u,d.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let r=jn();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,ae()))}populateOverlays(e,t,r){let i=[];return r.forEach(o=>{t.has(o)||i.push(o)}),this.documentOverlayCache.getOverlays(e,i).next(o=>{o.forEach((a,u)=>{t.set(a,u)})})}computeViews(e,t,r,i){let o=Xt(),a=Fi(),u=function(){return Fi()}();return t.forEach((d,p)=>{let _=r.get(p.key);i.has(p.key)&&(_===void 0||_.mutation instanceof Ot)?o=o.insert(p.key,p):_!==void 0?(a.set(p.key,_.mutation.getFieldMask()),Ui(_.mutation,p,_.mutation.getFieldMask(),$e.now())):a.set(p.key,at.empty())}),this.recalculateAndSaveOverlays(e,o).next(d=>(d.forEach((p,_)=>a.set(p,_)),t.forEach((p,_)=>{var x;return u.set(p,new ru(_,(x=a.get(p))!==null&&x!==void 0?x:null))}),u))}recalculateAndSaveOverlays(e,t){let r=Fi(),i=new Ee((a,u)=>a-u),o=ae();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let u of a)u.keys().forEach(d=>{let p=t.get(d);if(p===null)return;let _=r.get(d)||at.empty();_=u.applyToLocalView(p,_),r.set(d,_);let x=(i.get(u.batchId)||ae()).add(d);i=i.insert(u.batchId,x)})}).next(()=>{let a=[],u=i.getReverseIterator();for(;u.hasNext();){let d=u.getNext(),p=d.key,_=d.value,x=Kd();_.forEach(D=>{if(!o.has(D)){let F=Zd(t.get(D),r.get(D));F!==null&&x.set(D,F),o=o.add(D)}}),a.push(this.documentOverlayCache.saveOverlays(e,p,x))}return U.waitFor(a)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,i){return function(a){return Q.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):qd(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next(o=>{let a=i-o.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-o.size):U.resolve(jn()),u=-1,d=o;return a.next(p=>U.forEach(p,(_,x)=>(u<x.largestBatchId&&(u=x.largestBatchId),o.get(_)?U.resolve():this.remoteDocumentCache.getEntry(e,_).next(D=>{d=d.insert(_,D)}))).next(()=>this.populateOverlays(e,p,o)).next(()=>this.computeViews(e,d,p,ae())).next(_=>({batchId:u,changes:Gd(_)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new Q(t)).next(r=>{let i=Vi();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let o=t.collectionGroup,a=Vi();return this.indexManager.getCollectionParents(e,o).next(u=>U.forEach(u,d=>{let p=function(x,D){return new Yt(D,null,x.explicitOrderBy.slice(),x.filters.slice(),x.limit,x.limitType,x.startAt,x.endAt)}(t,d.child(o));return this.getDocumentsMatchingCollectionQuery(e,p,r,i).next(_=>{_.forEach((x,D)=>{a=a.insert(x,D)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,r,i){let o;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(a=>(o=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,o,i))).next(a=>{o.forEach((d,p)=>{let _=p.getKey();a.get(_)===null&&(a=a.insert(_,yt.newInvalidDocument(_)))});let u=Vi();return a.forEach((d,p)=>{let _=o.get(d);_!==void 0&&Ui(_.mutation,p,at.empty(),$e.now()),Jo(t,p)&&(u=u.insert(d,p))}),u})}};var su=class{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return U.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,function(i){return{id:i.id,version:i.version,createTime:Dt(i.createTime)}}(t)),U.resolve()}getNamedQuery(e,t){return U.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,function(i){return{name:i.name,query:ky(i.bundledQuery),readTime:Dt(i.readTime)}}(t)),U.resolve()}};var ou=class{constructor(){this.overlays=new Ee(Q.comparator),this.Ir=new Map}getOverlay(e,t){return U.resolve(this.overlays.get(t))}getOverlays(e,t){let r=jn();return U.forEach(t,i=>this.getOverlay(e,i).next(o=>{o!==null&&r.set(i,o)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((i,o)=>{this.ht(e,t,o)}),U.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.Ir.get(r);return i!==void 0&&(i.forEach(o=>this.overlays=this.overlays.remove(o)),this.Ir.delete(r)),U.resolve()}getOverlaysForCollection(e,t,r){let i=jn(),o=t.length+1,a=new Q(t.child("")),u=this.overlays.getIteratorFrom(a);for(;u.hasNext();){let d=u.getNext().value,p=d.getKey();if(!t.isPrefixOf(p.path))break;p.path.length===o&&d.largestBatchId>r&&i.set(d.getKey(),d)}return U.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let o=new Ee((p,_)=>p-_),a=this.overlays.getIterator();for(;a.hasNext();){let p=a.getNext().value;if(p.getKey().getCollectionGroup()===t&&p.largestBatchId>r){let _=o.get(p.largestBatchId);_===null&&(_=jn(),o=o.insert(p.largestBatchId,_)),_.set(p.getKey(),p)}}let u=jn(),d=o.getIterator();for(;d.hasNext()&&(d.getNext().value.forEach((p,_)=>u.set(p,_)),!(u.size()>=i)););return U.resolve(u)}ht(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.Ir.get(i.largestBatchId).delete(r.key);this.Ir.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new zc(t,r));let o=this.Ir.get(t);o===void 0&&(o=ae(),this.Ir.set(t,o)),this.Ir.set(t,o.add(r.key))}};var au=class{constructor(){this.sessionToken=Qe.EMPTY_BYTE_STRING}getSessionToken(e){return U.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,U.resolve()}};var Hi=class{constructor(){this.Tr=new He(Re.Er),this.dr=new He(Re.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){let r=new Re(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vr(new Re(e,t))}mr(e,t){e.forEach(r=>this.removeReference(r,t))}gr(e){let t=new Q(new ve([])),r=new Re(t,e),i=new Re(t,e+1),o=[];return this.dr.forEachInRange([r,i],a=>{this.Vr(a),o.push(a.key)}),o}pr(){this.Tr.forEach(e=>this.Vr(e))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){let t=new Q(new ve([])),r=new Re(t,e),i=new Re(t,e+1),o=ae();return this.dr.forEachInRange([r,i],a=>{o=o.add(a.key)}),o}containsKey(e){let t=new Re(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Re=class{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return Q.comparator(e.key,t.key)||he(e.wr,t.wr)}static Ar(e,t){return he(e.wr,t.wr)||Q.comparator(e.key,t.key)}};var cu=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new He(Re.Er)}checkEmpty(e){return U.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let o=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Bc(o,t,r,i);this.mutationQueue.push(a);for(let u of i)this.br=this.br.add(new Re(u.key,o)),this.indexManager.addToCollectionParentIndex(e,u.key.path.popLast());return U.resolve(a)}lookupMutationBatch(e,t){return U.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.vr(r),o=i<0?0:i;return U.resolve(this.mutationQueue.length>o?this.mutationQueue[o]:null)}getHighestUnacknowledgedBatchId(){return U.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return U.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Re(t,0),i=new Re(t,Number.POSITIVE_INFINITY),o=[];return this.br.forEachInRange([r,i],a=>{let u=this.Dr(a.wr);o.push(u)}),U.resolve(o)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new He(he);return t.forEach(i=>{let o=new Re(i,0),a=new Re(i,Number.POSITIVE_INFINITY);this.br.forEachInRange([o,a],u=>{r=r.add(u.wr)})}),U.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,o=r;Q.isDocumentKey(o)||(o=o.child(""));let a=new Re(new Q(o),0),u=new He(he);return this.br.forEachWhile(d=>{let p=d.key.path;return!!r.isPrefixOf(p)&&(p.length===i&&(u=u.add(d.wr)),!0)},a),U.resolve(this.Cr(u))}Cr(e){let t=[];return e.forEach(r=>{let i=this.Dr(r);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){pe(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return U.forEach(t.mutations,i=>{let o=new Re(i.key,t.batchId);return r=r.delete(o),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.br=r})}On(e){}containsKey(e,t){let r=new Re(t,0),i=this.br.firstAfterOrEqual(r);return U.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,U.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){let t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var uu=class{constructor(e){this.Mr=e,this.docs=function(){return new Ee(Q.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),o=i?i.size:0,a=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-o,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return U.resolve(r?r.document.mutableCopy():yt.newInvalidDocument(t))}getEntries(e,t){let r=Xt();return t.forEach(i=>{let o=this.docs.get(i);r=r.insert(i,o?o.document.mutableCopy():yt.newInvalidDocument(i))}),U.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let o=Xt(),a=t.path,u=new Q(a.child("")),d=this.docs.getIteratorFrom(u);for(;d.hasNext();){let{key:p,value:{document:_}}=d.getNext();if(!a.isPrefixOf(p.path))break;p.path.length>a.length+1||Ug(Fg(_),r)<=0||(i.has(_.key)||Jo(t,_))&&(o=o.insert(_.key,_.mutableCopy()))}return U.resolve(o)}getAllFromCollectionGroup(e,t,r,i){X()}Or(e,t){return U.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new lu(this)}getSize(e){return U.resolve(this.size)}},lu=class extends nu{constructor(e){super(),this.cr=e}applyChanges(e){let t=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?t.push(this.cr.addEntry(e,i)):this.cr.removeEntry(r)}),U.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}};var hu=class{constructor(e){this.persistence=e,this.Nr=new vn(t=>tl(t),nl),this.lastRemoteSnapshotVersion=te.min(),this.highestTargetId=0,this.Lr=0,this.Br=new Hi,this.targetCount=0,this.kr=Ki.Bn()}forEachTarget(e,t){return this.Nr.forEach((r,i)=>t(i)),U.resolve()}getLastRemoteSnapshotVersion(e){return U.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return U.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),U.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),U.resolve()}Kn(e){this.Nr.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.kr=new Ki(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,U.resolve()}updateTargetData(e,t){return this.Kn(t),U.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,U.resolve()}removeTargets(e,t,r){let i=0,o=[];return this.Nr.forEach((a,u)=>{u.sequenceNumber<=t&&r.get(u.targetId)===null&&(this.Nr.delete(a),o.push(this.removeMatchingKeysForTargetId(e,u.targetId)),i++)}),U.waitFor(o).next(()=>i)}getTargetCount(e){return U.resolve(this.targetCount)}getTargetData(e,t){let r=this.Nr.get(t)||null;return U.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),U.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);let i=this.persistence.referenceDelegate,o=[];return i&&t.forEach(a=>{o.push(i.markPotentiallyOrphaned(e,a))}),U.waitFor(o)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),U.resolve()}getMatchingKeysForTargetId(e,t){let r=this.Br.yr(t);return U.resolve(r)}containsKey(e,t){return U.resolve(this.Br.containsKey(t))}};var du=class{constructor(e,t){this.qr={},this.overlays={},this.Qr=new $i(0),this.Kr=!1,this.Kr=!0,this.$r=new au,this.referenceDelegate=e(this),this.Ur=new hu(this),this.indexManager=new eu,this.remoteDocumentCache=function(i){return new uu(i)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new Zc(t),this.Gr=new su(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new ou,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new cu(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){K("MemoryPersistence","Starting transaction:",e);let i=new fu(this.Qr.next());return this.referenceDelegate.zr(),r(i).next(o=>this.referenceDelegate.jr(i).next(()=>o)).toPromise().then(o=>(i.raiseOnCommittedEvent(),o))}Hr(e,t){return U.or(Object.values(this.qr).map(r=>()=>r.containsKey(e,t)))}},fu=class extends Ac{constructor(e){super(),this.currentSequenceNumber=e}},pu=class n{constructor(e){this.persistence=e,this.Jr=new Hi,this.Yr=null}static Zr(e){return new n(e)}get Xr(){if(this.Yr)return this.Yr;throw X()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),U.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),U.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),U.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach(i=>this.Xr.add(i.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(i=>{i.forEach(o=>this.Xr.add(o.toString()))}).next(()=>r.removeTargetData(e,t))}zr(){this.Yr=new Set}jr(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return U.forEach(this.Xr,r=>{let i=Q.fromPath(r);return this.ei(e,i).next(o=>{o||t.removeEntry(i,te.min())})}).next(()=>(this.Yr=null,t.apply(e)))}updateLimboDocument(e,t){return this.ei(e,t).next(r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())})}Wr(e){return 0}ei(e,t){return U.or([()=>U.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}};var mu=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=i}static Wi(e,t){let r=ae(),i=ae();for(let o of t.docChanges)switch(o.type){case 0:r=r.add(o.doc.key);break;case 1:i=i.add(o.doc.key)}return new n(e,t.fromCache,r,i)}};var gu=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var yu=class{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return Yl()?8:qg(Ge())>0?6:4}()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,i){let o={result:null};return this.Yi(e,t).next(a=>{o.result=a}).next(()=>{if(!o.result)return this.Zi(e,t,i,r).next(a=>{o.result=a})}).next(()=>{if(o.result)return;let a=new gu;return this.Xi(e,t,a).next(u=>{if(o.result=u,this.zi)return this.es(e,t,a,u.size)})}).next(()=>o.result)}es(e,t,r,i){return r.documentReadCount<this.ji?(Oi()<=oe.DEBUG&&K("QueryEngine","SDK will not create cache indexes for query:",Fr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),U.resolve()):(Oi()<=oe.DEBUG&&K("QueryEngine","Query:",Fr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.Hi*i?(Oi()<=oe.DEBUG&&K("QueryEngine","The SDK decides to create cache indexes for query:",Fr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Ct(t))):U.resolve())}Yi(e,t){if(cd(t))return U.resolve(null);let r=Ct(t);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=wo(t,null,"F"),r=Ct(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(o=>{let a=ae(...o);return this.Ji.getDocuments(e,a).next(u=>this.indexManager.getMinOffset(e,r).next(d=>{let p=this.ts(t,u);return this.ns(t,p,a,d.readTime)?this.Yi(e,wo(t,null,"F")):this.rs(e,p,t,d)}))})))}Zi(e,t,r,i){return cd(t)||i.isEqual(te.min())?U.resolve(null):this.Ji.getDocuments(e,r).next(o=>{let a=this.ts(t,o);return this.ns(t,a,r,i)?U.resolve(null):(Oi()<=oe.DEBUG&&K("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Fr(t)),this.rs(e,a,t,Mg(i,-1)).next(u=>u))})}ts(e,t){let r=new He(jd(e));return t.forEach((i,o)=>{Jo(e,o)&&(r=r.add(o))}),r}ns(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let o=e.limitType==="F"?t.last():t.first();return!!o&&(o.hasPendingWrites||o.version.compareTo(i)>0)}Xi(e,t,r){return Oi()<=oe.DEBUG&&K("QueryEngine","Using full collection scan to execute query:",Fr(t)),this.Ji.getDocumentsMatchingQuery(e,t,Hn.min(),r)}rs(e,t,r,i){return this.Ji.getDocumentsMatchingQuery(e,r,i).next(o=>(t.forEach(a=>{o=o.insert(a.key,a)}),o))}};var _u=class{constructor(e,t,r,i){this.persistence=e,this.ss=t,this.serializer=i,this.os=new Ee(he),this._s=new vn(o=>tl(o),nl),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new iu(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.os))}};function Py(n,e,t,r){return new _u(n,e,t,r)}async function lf(n,e){let t=Z(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next(o=>(i=o,t.ls(e),t.mutationQueue.getAllMutationBatches(r))).next(o=>{let a=[],u=[],d=ae();for(let p of i){a.push(p.batchId);for(let _ of p.mutations)d=d.add(_.key)}for(let p of o){u.push(p.batchId);for(let _ of p.mutations)d=d.add(_.key)}return t.localDocuments.getDocuments(r,d).next(p=>({hs:p,removedBatchIds:a,addedBatchIds:u}))})})}function Cy(n,e){let t=Z(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{let i=e.batch.keys(),o=t.cs.newChangeBuffer({trackRemovals:!0});return function(u,d,p,_){let x=p.batch,D=x.keys(),F=U.resolve();return D.forEach(B=>{F=F.next(()=>_.getEntry(d,B)).next(G=>{let $=p.docVersions.get(B);pe($!==null),G.version.compareTo($)<0&&(x.applyToRemoteDocument(G,p),G.isValidDocument()&&(G.setReadTime(p.commitVersion),_.addEntry(G)))})}),F.next(()=>u.mutationQueue.removeMutationBatch(d,x))}(t,r,e,o).next(()=>o.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(u){let d=ae();for(let p=0;p<u.mutationResults.length;++p)u.mutationResults[p].transformResults.length>0&&(d=d.add(u.batch.mutations[p].key));return d}(e))).next(()=>t.localDocuments.getDocuments(r,i))})}function hf(n){let e=Z(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Ur.getLastRemoteSnapshotVersion(t))}function Dy(n,e){let t=Z(n),r=e.snapshotVersion,i=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",o=>{let a=t.cs.newChangeBuffer({trackRemovals:!0});i=t.os;let u=[];e.targetChanges.forEach((_,x)=>{let D=i.get(x);if(!D)return;u.push(t.Ur.removeMatchingKeys(o,_.removedDocuments,x).next(()=>t.Ur.addMatchingKeys(o,_.addedDocuments,x)));let F=D.withSequenceNumber(o.currentSequenceNumber);e.targetMismatches.get(x)!==null?F=F.withResumeToken(Qe.EMPTY_BYTE_STRING,te.min()).withLastLimboFreeSnapshotVersion(te.min()):_.resumeToken.approximateByteSize()>0&&(F=F.withResumeToken(_.resumeToken,r)),i=i.insert(x,F),function(G,$,Y){return G.resumeToken.approximateByteSize()===0||$.snapshotVersion.toMicroseconds()-G.snapshotVersion.toMicroseconds()>=3e8?!0:Y.addedDocuments.size+Y.modifiedDocuments.size+Y.removedDocuments.size>0}(D,F,_)&&u.push(t.Ur.updateTargetData(o,F))});let d=Xt(),p=ae();if(e.documentUpdates.forEach(_=>{e.resolvedLimboDocuments.has(_)&&u.push(t.persistence.referenceDelegate.updateLimboDocument(o,_))}),u.push(Ny(o,a,e.documentUpdates).next(_=>{d=_.Ps,p=_.Is})),!r.isEqual(te.min())){let _=t.Ur.getLastRemoteSnapshotVersion(o).next(x=>t.Ur.setTargetsMetadata(o,o.currentSequenceNumber,r));u.push(_)}return U.waitFor(u).next(()=>a.apply(o)).next(()=>t.localDocuments.getLocalViewOfDocuments(o,d,p)).next(()=>d)}).then(o=>(t.os=i,o))}function Ny(n,e,t){let r=ae(),i=ae();return t.forEach(o=>r=r.add(o)),e.getEntries(n,r).next(o=>{let a=Xt();return t.forEach((u,d)=>{let p=o.get(u);d.isFoundDocument()!==p.isFoundDocument()&&(i=i.add(u)),d.isNoDocument()&&d.version.isEqual(te.min())?(e.removeEntry(u,d.readTime),a=a.insert(u,d)):!p.isValidDocument()||d.version.compareTo(p.version)>0||d.version.compareTo(p.version)===0&&p.hasPendingWrites?(e.addEntry(d),a=a.insert(u,d)):K("LocalStore","Ignoring outdated watch update for ",u,". Current version:",p.version," Watch version:",d.version)}),{Ps:a,Is:i}})}function Oy(n,e){let t=Z(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function Vy(n,e){let t=Z(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return t.Ur.getTargetData(r,e).next(o=>o?(i=o,U.resolve(i)):t.Ur.allocateTargetId(r).next(a=>(i=new Gi(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,i).next(()=>i))))}).then(r=>{let i=t.os.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r})}async function vu(n,e,t){let r=Z(n),i=r.os.get(e),o=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",o,a=>r.persistence.referenceDelegate.removeTarget(a,i))}catch(a){if(!is(a))throw a;K("LocalStore",`Failed to update sequence numbers for target ${e}: ${a}`)}r.os=r.os.remove(e),r._s.delete(i.target)}function vd(n,e,t){let r=Z(n),i=te.min(),o=ae();return r.persistence.runTransaction("Execute query","readwrite",a=>function(d,p,_){let x=Z(d),D=x._s.get(_);return D!==void 0?U.resolve(x.os.get(D)):x.Ur.getTargetData(p,_)}(r,a,Ct(e)).next(u=>{if(u)return i=u.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(a,u.targetId).next(d=>{o=d})}).next(()=>r.ss.getDocumentsMatchingQuery(a,e,t?i:te.min(),t?o:ae())).next(u=>(Ly(r,Xg(e),u),{documents:u,Ts:o})))}function Ly(n,e,t){let r=n.us.get(e)||te.min();t.forEach((i,o)=>{o.readTime.compareTo(r)>0&&(r=o.readTime)}),n.us.set(e,r)}var Ro=class{constructor(){this.activeTargetIds=iy()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var wu=class{constructor(){this.so=new Ro,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new Ro,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var Iu=class{_o(e){}shutdown(){}};var ko=class{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){K("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(let e of this.ho)e(0)}lo(){K("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(let e of this.ho)e(1)}static D(){return typeof window!="undefined"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var uo=null;function fc(){return uo===null?uo=function(){return 268435456+Math.round(2147483648*Math.random())}():uo++,"0x"+uo.toString(16)}var My={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};var bu=class{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}};var Ke="WebChannelConnection",Eu=class extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;let r=t.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),o=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${i}/databases/${o}`,this.Co=this.databaseId.database==="(default)"?`project_id=${i}`:`project_id=${i}&database_id=${o}`}get Fo(){return!1}Mo(t,r,i,o,a){let u=fc(),d=this.xo(t,r.toUriEncodedString());K("RestConnection",`Sending RPC '${t}' ${u}:`,d,i);let p={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(p,o,a),this.No(t,d,p,i).then(_=>(K("RestConnection",`Received RPC '${t}' ${u}: `,_),_),_=>{throw zr("RestConnection",`RPC '${t}' ${u} failed with error: `,_,"url: ",d,"request:",i),_})}Lo(t,r,i,o,a,u){return this.Mo(t,r,i,o,a)}Oo(t,r,i){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+ei}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((o,a)=>t[a]=o),i&&i.headers.forEach((o,a)=>t[a]=o)}xo(t,r){let i=My[t];return`${this.Do}/v1/${r}:${i}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,i){let o=fc();return new Promise((a,u)=>{let d=new ac;d.setWithCredentials(!0),d.listenOnce(cc.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case Ni.NO_ERROR:let _=d.getResponseJson();K(Ke,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(_)),a(_);break;case Ni.TIMEOUT:K(Ke,`RPC '${e}' ${o} timed out`),u(new z(M.DEADLINE_EXCEEDED,"Request time out"));break;case Ni.HTTP_ERROR:let x=d.getStatus();if(K(Ke,`RPC '${e}' ${o} failed with status:`,x,"response text:",d.getResponseText()),x>0){let D=d.getResponseJson();Array.isArray(D)&&(D=D[0]);let F=D==null?void 0:D.error;if(F&&F.status&&F.message){let B=function($){let Y=$.toLowerCase().replace(/_/g,"-");return Object.values(M).indexOf(Y)>=0?Y:M.UNKNOWN}(F.status);u(new z(B,F.message))}else u(new z(M.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new z(M.UNAVAILABLE,"Connection failed."));break;default:X()}}finally{K(Ke,`RPC '${e}' ${o} completed.`)}});let p=JSON.stringify(i);K(Ke,`RPC '${e}' ${o} sending request:`,i),d.send(t,"POST",p,r,15)})}Bo(e,t,r){let i=fc(),o=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=hc(),u=lc(),d={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},p=this.longPollingOptions.timeoutSeconds;p!==void 0&&(d.longPollingTimeout=Math.round(1e3*p)),this.useFetchStreams&&(d.useFetchStreams=!0),this.Oo(d.initMessageHeaders,t,r),d.encodeInitMessageHeaders=!0;let _=o.join("");K(Ke,`Creating RPC '${e}' stream ${i}: ${_}`,d);let x=a.createWebChannel(_,d),D=!1,F=!1,B=new bu({Io:$=>{F?K(Ke,`Not sending because RPC '${e}' stream ${i} is closed:`,$):(D||(K(Ke,`Opening RPC '${e}' stream ${i} transport.`),x.open(),D=!0),K(Ke,`RPC '${e}' stream ${i} sending:`,$),x.send($))},To:()=>x.close()}),G=($,Y,V)=>{$.listen(Y,se=>{try{V(se)}catch(re){setTimeout(()=>{throw re},0)}})};return G(x,Mr.EventType.OPEN,()=>{F||(K(Ke,`RPC '${e}' stream ${i} transport opened.`),B.yo())}),G(x,Mr.EventType.CLOSE,()=>{F||(F=!0,K(Ke,`RPC '${e}' stream ${i} transport closed`),B.So())}),G(x,Mr.EventType.ERROR,$=>{F||(F=!0,zr(Ke,`RPC '${e}' stream ${i} transport errored:`,$),B.So(new z(M.UNAVAILABLE,"The operation could not be completed")))}),G(x,Mr.EventType.MESSAGE,$=>{var Y;if(!F){let V=$.data[0];pe(!!V);let se=V,re=se.error||((Y=se[0])===null||Y===void 0?void 0:Y.error);if(re){K(Ke,`RPC '${e}' stream ${i} received error:`,re);let g=re.status,de=function(E){let A=xe[E];if(A!==void 0)return tf(A)}(g),T=re.message;de===void 0&&(de=M.INTERNAL,T="Unknown error status: "+g+" with message "+re.message),F=!0,B.So(new z(de,T)),x.close()}else K(Ke,`RPC '${e}' stream ${i} received:`,V),B.bo(V)}}),G(u,uc.STAT_EVENT,$=>{$.stat===ao.PROXY?K(Ke,`RPC '${e}' stream ${i} detected buffering proxy`):$.stat===ao.NOPROXY&&K(Ke,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{B.wo()},0),B}};function pc(){return typeof document!="undefined"?document:null}function Yo(n){return new Wc(n,!0)}var Po=class{constructor(e,t,r=1e3,i=1.5,o=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=i,this.Qo=o,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();let t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),i=Math.max(0,t-r);i>0&&K("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,i,()=>(this.Uo=Date.now(),e())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}};var Co=class{constructor(e,t,r,i,o,a,u,d){this.ui=e,this.Ho=r,this.Jo=i,this.connection=o,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=u,this.listener=d,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Po(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===M.RESOURCE_EXHAUSTED?(Qt(t.toString()),Qt("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===M.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;let e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.Yo===t&&this.P_(r,i)},r=>{e(()=>{let i=new z(M.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(i)})})}P_(e,t){let r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(i=>{r(()=>this.I_(i))}),this.stream.onMessage(i=>{r(()=>++this.e_==1?this.E_(i):this.onNext(i))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(e){return K("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget(()=>this.Yo===e?t():(K("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},Tu=class extends Co{constructor(e,t,r,i,o,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=o}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();let t=_y(this.serializer,e),r=function(o){if(!("targetChange"in o))return te.min();let a=o.targetChange;return a.targetIds&&a.targetIds.length?te.min():a.readTime?Dt(a.readTime):te.min()}(e);return this.listener.d_(t,r)}A_(e){let t={};t.database=Xc(this.serializer),t.addTarget=function(o,a){let u,d=a.target;if(u=Fc(d)?{documents:Iy(o,d)}:{query:by(o,d)._t},u.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){u.resumeToken=nf(o,a.resumeToken);let p=Qc(o,a.expectedCount);p!==null&&(u.expectedCount=p)}else if(a.snapshotVersion.compareTo(te.min())>0){u.readTime=So(o,a.snapshotVersion.toTimestamp());let p=Qc(o,a.expectedCount);p!==null&&(u.expectedCount=p)}return u}(this.serializer,e);let r=Ty(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){let t={};t.database=Xc(this.serializer),t.removeTarget=e,this.a_(t)}},Au=class extends Co{constructor(e,t,r,i,o,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=o}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return pe(!!e.streamToken),this.lastStreamToken=e.streamToken,pe(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){pe(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();let t=wy(e.writeResults,e.commitTime),r=Dt(e.commitTime);return this.listener.g_(r,t)}p_(){let e={};e.database=Xc(this.serializer),this.a_(e)}m_(e){let t={streamToken:this.lastStreamToken,writes:e.map(r=>vy(this.serializer,r))};this.a_(t)}};var Su=class extends class{}{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.y_=!1}w_(){if(this.y_)throw new z(M.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Mo(e,Jc(t,r),i,o,a)).catch(o=>{throw o.name==="FirebaseError"?(o.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new z(M.UNKNOWN,o.toString())})}Lo(e,t,r,i,o){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,u])=>this.connection.Lo(e,Jc(t,r),i,a,u,o)).catch(a=>{throw a.name==="FirebaseError"?(a.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new z(M.UNKNOWN,a.toString())})}terminate(){this.y_=!0,this.connection.terminate()}},xu=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(Qt(t),this.D_=!1):K("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}};var Ru=class{constructor(e,t,r,i,o){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=o,this.k_._o(a=>{r.enqueueAndForget(async()=>{sr(this)&&(K("RemoteStore","Restarting streams for network reachability change."),await async function(d){let p=Z(d);p.L_.add(4),await ss(p),p.q_.set("Unknown"),p.L_.delete(4),await Xo(p)}(this))})}),this.q_=new xu(r,i)}};async function Xo(n){if(sr(n))for(let e of n.B_)await e(!0)}async function ss(n){for(let e of n.B_)await e(!1)}function df(n,e){let t=Z(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),cl(t)?al(t):ti(t).r_()&&ol(t,e))}function sl(n,e){let t=Z(n),r=ti(t);t.N_.delete(e),r.r_()&&ff(t,e),t.N_.size===0&&(r.r_()?r.o_():sr(t)&&t.q_.set("Unknown"))}function ol(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(te.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ti(n).A_(e)}function ff(n,e){n.Q_.xe(e),ti(n).R_(e)}function al(n){n.Q_=new Hc({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),ti(n).start(),n.q_.v_()}function cl(n){return sr(n)&&!ti(n).n_()&&n.N_.size>0}function sr(n){return Z(n).L_.size===0}function pf(n){n.Q_=void 0}async function Fy(n){n.q_.set("Online")}async function Uy(n){n.N_.forEach((e,t)=>{ol(n,e)})}async function $y(n,e){pf(n),cl(n)?(n.q_.M_(e),al(n)):n.q_.set("Unknown")}async function qy(n,e,t){if(n.q_.set("Online"),e instanceof To&&e.state===2&&e.cause)try{await async function(i,o){let a=o.cause;for(let u of o.targetIds)i.N_.has(u)&&(await i.remoteSyncer.rejectListen(u,a),i.N_.delete(u),i.Q_.removeTarget(u))}(n,e)}catch(r){K("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Do(n,r)}else if(e instanceof Br?n.Q_.Ke(e):e instanceof Eo?n.Q_.He(e):n.Q_.We(e),!t.isEqual(te.min()))try{let r=await hf(n.localStore);t.compareTo(r)>=0&&await function(o,a){let u=o.Q_.rt(a);return u.targetChanges.forEach((d,p)=>{if(d.resumeToken.approximateByteSize()>0){let _=o.N_.get(p);_&&o.N_.set(p,_.withResumeToken(d.resumeToken,a))}}),u.targetMismatches.forEach((d,p)=>{let _=o.N_.get(d);if(!_)return;o.N_.set(d,_.withResumeToken(Qe.EMPTY_BYTE_STRING,_.snapshotVersion)),ff(o,d);let x=new Gi(_.target,d,p,_.sequenceNumber);ol(o,x)}),o.remoteSyncer.applyRemoteEvent(u)}(n,t)}catch(r){K("RemoteStore","Failed to raise snapshot:",r),await Do(n,r)}}async function Do(n,e,t){if(!is(e))throw e;n.L_.add(1),await ss(n),n.q_.set("Offline"),t||(t=()=>hf(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{K("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await Xo(n)})}function mf(n,e){return e().catch(t=>Do(n,t,e))}async function Zo(n){let e=Z(n),t=wn(e),r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;By(e);)try{let i=await Oy(e.localStore,r);if(i===null){e.O_.length===0&&t.o_();break}r=i.batchId,jy(e,i)}catch(i){await Do(e,i)}gf(e)&&yf(e)}function By(n){return sr(n)&&n.O_.length<10}function jy(n,e){n.O_.push(e);let t=wn(n);t.r_()&&t.V_&&t.m_(e.mutations)}function gf(n){return sr(n)&&!wn(n).n_()&&n.O_.length>0}function yf(n){wn(n).start()}async function zy(n){wn(n).p_()}async function Gy(n){let e=wn(n);for(let t of n.O_)e.m_(t.mutations)}async function Ky(n,e,t){let r=n.O_.shift(),i=jc.from(r,e,t);await mf(n,()=>n.remoteSyncer.applySuccessfulWrite(i)),await Zo(n)}async function Hy(n,e){e&&wn(n).V_&&await async function(r,i){if(function(a){return ly(a)&&a!==M.ABORTED}(i.code)){let o=r.O_.shift();wn(r).s_(),await mf(r,()=>r.remoteSyncer.rejectFailedWrite(o.batchId,i)),await Zo(r)}}(n,e),gf(n)&&yf(n)}async function wd(n,e){let t=Z(n);t.asyncQueue.verifyOperationInProgress(),K("RemoteStore","RemoteStore received new credentials");let r=sr(t);t.L_.add(3),await ss(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await Xo(t)}async function Wy(n,e){let t=Z(n);e?(t.L_.delete(2),await Xo(t)):e||(t.L_.add(2),await ss(t),t.q_.set("Unknown"))}function ti(n){return n.K_||(n.K_=function(t,r,i){let o=Z(t);return o.w_(),new Tu(r,o.connection,o.authCredentials,o.appCheckCredentials,o.serializer,i)}(n.datastore,n.asyncQueue,{Eo:Fy.bind(null,n),Ro:Uy.bind(null,n),mo:$y.bind(null,n),d_:qy.bind(null,n)}),n.B_.push(async e=>{e?(n.K_.s_(),cl(n)?al(n):n.q_.set("Unknown")):(await n.K_.stop(),pf(n))})),n.K_}function wn(n){return n.U_||(n.U_=function(t,r,i){let o=Z(t);return o.w_(),new Au(r,o.connection,o.authCredentials,o.appCheckCredentials,o.serializer,i)}(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:zy.bind(null,n),mo:Hy.bind(null,n),f_:Gy.bind(null,n),g_:Ky.bind(null,n)}),n.B_.push(async e=>{e?(n.U_.s_(),await Zo(n)):(await n.U_.stop(),n.O_.length>0&&(K("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))})),n.U_}var ku=class n{constructor(e,t,r,i,o){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=o,this.deferred=new gt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,o){let a=Date.now()+r,u=new n(e,t,a,i,o);return u.start(r),u}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new z(M.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function ul(n,e){if(Qt("AsyncQueue",`${e}: ${n}`),is(n))return new z(M.UNAVAILABLE,`${e}: ${n}`);throw n}var No=class n{constructor(e){this.comparator=e?(t,r)=>e(t,r)||Q.comparator(t.key,r.key):(t,r)=>Q.comparator(t.key,r.key),this.keyedMap=Vi(),this.sortedSet=new Ee(this.comparator)}static emptySet(e){return new n(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,o=r.getNext().key;if(!i.isEqual(o))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};var Oo=class{constructor(){this.W_=new Ee(Q.comparator)}track(e){let t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):X():this.W_=this.W_.insert(t,e)}G_(){let e=[];return this.W_.inorderTraversal((t,r)=>{e.push(r)}),e}},Xr=class n{constructor(e,t,r,i,o,a,u,d,p){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=o,this.fromCache=a,this.syncStateChanged=u,this.excludesMetadataChanges=d,this.hasCachedResults=p}static fromInitialDocuments(e,t,r,i,o){let a=[];return t.forEach(u=>{a.push({type:0,doc:u})}),new n(e,t,No.emptySet(t),a,r,i,!0,!1,o)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Qo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};var Pu=class{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some(e=>e.J_())}},Cu=class{constructor(){this.queries=Id(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){let i=Z(t),o=i.queries;i.queries=Id(),o.forEach((a,u)=>{for(let d of u.j_)d.onError(r)})})(this,new z(M.ABORTED,"Firestore shutting down"))}};function Id(){return new vn(n=>Bd(n),Qo)}async function ll(n,e){let t=Z(n),r=3,i=e.query,o=t.queries.get(i);o?!o.H_()&&e.J_()&&(r=2):(o=new Pu,r=e.J_()?0:1);try{switch(r){case 0:o.z_=await t.onListen(i,!0);break;case 1:o.z_=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let u=ul(a,`Initialization of query '${Fr(e.query)}' failed`);return void e.onError(u)}t.queries.set(i,o),o.j_.push(e),e.Z_(t.onlineState),o.z_&&e.X_(o.z_)&&dl(t)}async function hl(n,e){let t=Z(n),r=e.query,i=3,o=t.queries.get(r);if(o){let a=o.j_.indexOf(e);a>=0&&(o.j_.splice(a,1),o.j_.length===0?i=e.J_()?0:1:!o.H_()&&e.J_()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function Qy(n,e){let t=Z(n),r=!1;for(let i of e){let o=i.query,a=t.queries.get(o);if(a){for(let u of a.j_)u.X_(i)&&(r=!0);a.z_=i}}r&&dl(t)}function Jy(n,e,t){let r=Z(n),i=r.queries.get(e);if(i)for(let o of i.j_)o.onError(t);r.queries.delete(e)}function dl(n){n.Y_.forEach(e=>{e.next()})}var Du,bd;(bd=Du||(Du={})).ea="default",bd.Cache="cache";var Wi=class{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new Xr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;let r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;let t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=Xr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==Du.Cache}};var Vo=class{constructor(e){this.key=e}},Lo=class{constructor(e){this.key=e}},Nu=class{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=ae(),this.mutatedKeys=ae(),this.Aa=jd(e),this.Ra=new No(this.Aa)}get Va(){return this.Ta}ma(e,t){let r=t?t.fa:new Oo,i=t?t.Ra:this.Ra,o=t?t.mutatedKeys:this.mutatedKeys,a=i,u=!1,d=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,p=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((_,x)=>{let D=i.get(_),F=Jo(this.query,x)?x:null,B=!!D&&this.mutatedKeys.has(D.key),G=!!F&&(F.hasLocalMutations||this.mutatedKeys.has(F.key)&&F.hasCommittedMutations),$=!1;D&&F?D.data.isEqual(F.data)?B!==G&&(r.track({type:3,doc:F}),$=!0):this.ga(D,F)||(r.track({type:2,doc:F}),$=!0,(d&&this.Aa(F,d)>0||p&&this.Aa(F,p)<0)&&(u=!0)):!D&&F?(r.track({type:0,doc:F}),$=!0):D&&!F&&(r.track({type:1,doc:D}),$=!0,(d||p)&&(u=!0)),$&&(F?(a=a.add(F),o=G?o.add(_):o.delete(_)):(a=a.delete(_),o=o.delete(_)))}),this.query.limit!==null)for(;a.size>this.query.limit;){let _=this.query.limitType==="F"?a.last():a.first();a=a.delete(_.key),o=o.delete(_.key),r.track({type:1,doc:_})}return{Ra:a,fa:r,ns:u,mutatedKeys:o}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let o=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;let a=e.fa.G_();a.sort((_,x)=>function(F,B){let G=$=>{switch($){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return X()}};return G(F)-G(B)}(_.type,x.type)||this.Aa(_.doc,x.doc)),this.pa(r),i=i!=null&&i;let u=t&&!i?this.ya():[],d=this.da.size===0&&this.current&&!i?1:0,p=d!==this.Ea;return this.Ea=d,a.length!==0||p?{snapshot:new Xr(this.query,e.Ra,o,a,e.mutatedKeys,d===0,p,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:u}:{wa:u}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new Oo,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach(t=>this.Ta=this.Ta.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ta=this.Ta.delete(t)),this.current=e.current)}ya(){if(!this.current)return[];let e=this.da;this.da=ae(),this.Ra.forEach(r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))});let t=[];return e.forEach(r=>{this.da.has(r)||t.push(new Lo(r))}),this.da.forEach(r=>{e.has(r)||t.push(new Vo(r))}),t}ba(e){this.Ta=e.Ts,this.da=ae();let t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return Xr.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}},Ou=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},Vu=class{constructor(e){this.key=e,this.va=!1}},Lu=class{constructor(e,t,r,i,o,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=o,this.maxConcurrentLimboResolutions=a,this.Ca={},this.Fa=new vn(u=>Bd(u),Qo),this.Ma=new Map,this.xa=new Set,this.Oa=new Ee(Q.comparator),this.Na=new Map,this.La=new Hi,this.Ba={},this.ka=new Map,this.qa=Ki.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}};async function Yy(n,e,t=!0){let r=Ef(n),i,o=r.Fa.get(e);return o?(r.sharedClientState.addLocalQueryTarget(o.targetId),i=o.view.Da()):i=await _f(r,e,t,!0),i}async function Xy(n,e){let t=Ef(n);await _f(t,e,!0,!1)}async function _f(n,e,t,r){let i=await Vy(n.localStore,Ct(e)),o=i.targetId,a=n.sharedClientState.addLocalQueryTarget(o,t),u;return r&&(u=await Zy(n,e,o,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&df(n.remoteStore,i),u}async function Zy(n,e,t,r,i){n.Ka=(x,D,F)=>async function(G,$,Y,V){let se=$.view.ma(Y);se.ns&&(se=await vd(G.localStore,$.query,!1).then(({documents:T})=>$.view.ma(T,se)));let re=V&&V.targetChanges.get($.targetId),g=V&&V.targetMismatches.get($.targetId)!=null,de=$.view.applyChanges(se,G.isPrimaryClient,re,g);return Td(G,$.targetId,de.wa),de.snapshot}(n,x,D,F);let o=await vd(n.localStore,e,!0),a=new Nu(e,o.Ts),u=a.ma(o.documents),d=zi.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),p=a.applyChanges(u,n.isPrimaryClient,d);Td(n,t,p.wa);let _=new Ou(e,t,a);return n.Fa.set(e,_),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),p.snapshot}async function e_(n,e,t){let r=Z(n),i=r.Fa.get(e),o=r.Ma.get(i.targetId);if(o.length>1)return r.Ma.set(i.targetId,o.filter(a=>!Qo(a,e))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await vu(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),t&&sl(r.remoteStore,i.targetId),Mu(r,i.targetId)}).catch(rs)):(Mu(r,i.targetId),await vu(r.localStore,i.targetId,!0))}async function t_(n,e){let t=Z(n),r=t.Fa.get(e),i=t.Ma.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),sl(t.remoteStore,r.targetId))}async function n_(n,e,t){let r=u_(n);try{let i=await function(a,u){let d=Z(a),p=$e.now(),_=u.reduce((F,B)=>F.add(B.key),ae()),x,D;return d.persistence.runTransaction("Locally write mutations","readwrite",F=>{let B=Xt(),G=ae();return d.cs.getEntries(F,_).next($=>{B=$,B.forEach((Y,V)=>{V.isValidDocument()||(G=G.add(Y))})}).next(()=>d.localDocuments.getOverlayedDocuments(F,B)).next($=>{x=$;let Y=[];for(let V of u){let se=uy(V,x.get(V.key).overlayedDocument);se!=null&&Y.push(new Ot(V.key,se,Vd(se.value.mapValue),ct.exists(!0)))}return d.mutationQueue.addMutationBatch(F,p,Y,u)}).next($=>{D=$;let Y=$.applyToLocalDocumentSet(x,G);return d.documentOverlayCache.saveOverlays(F,$.batchId,Y)})}).then(()=>({batchId:D.batchId,changes:Gd(x)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(a,u,d){let p=a.Ba[a.currentUser.toKey()];p||(p=new Ee(he)),p=p.insert(u,d),a.Ba[a.currentUser.toKey()]=p}(r,i.batchId,t),await os(r,i.changes),await Zo(r.remoteStore)}catch(i){let o=ul(i,"Failed to persist write");t.reject(o)}}async function vf(n,e){let t=Z(n);try{let r=await Dy(t.localStore,e);e.targetChanges.forEach((i,o)=>{let a=t.Na.get(o);a&&(pe(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1),i.addedDocuments.size>0?a.va=!0:i.modifiedDocuments.size>0?pe(a.va):i.removedDocuments.size>0&&(pe(a.va),a.va=!1))}),await os(t,r,e)}catch(r){await rs(r)}}function Ed(n,e,t){let r=Z(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Fa.forEach((o,a)=>{let u=a.view.Z_(e);u.snapshot&&i.push(u.snapshot)}),function(a,u){let d=Z(a);d.onlineState=u;let p=!1;d.queries.forEach((_,x)=>{for(let D of x.j_)D.Z_(u)&&(p=!0)}),p&&dl(d)}(r.eventManager,e),i.length&&r.Ca.d_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function r_(n,e,t){let r=Z(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Na.get(e),o=i&&i.key;if(o){let a=new Ee(Q.comparator);a=a.insert(o,yt.newNoDocument(o,te.min()));let u=ae().add(o),d=new bo(te.min(),new Map,new Ee(he),a,u);await vf(r,d),r.Oa=r.Oa.remove(o),r.Na.delete(e),fl(r)}else await vu(r.localStore,e,!1).then(()=>Mu(r,e,t)).catch(rs)}async function i_(n,e){let t=Z(n),r=e.batch.batchId;try{let i=await Cy(t.localStore,e);If(t,r,null),wf(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await os(t,i)}catch(i){await rs(i)}}async function s_(n,e,t){let r=Z(n);try{let i=await function(a,u){let d=Z(a);return d.persistence.runTransaction("Reject batch","readwrite-primary",p=>{let _;return d.mutationQueue.lookupMutationBatch(p,u).next(x=>(pe(x!==null),_=x.keys(),d.mutationQueue.removeMutationBatch(p,x))).next(()=>d.mutationQueue.performConsistencyCheck(p)).next(()=>d.documentOverlayCache.removeOverlaysForBatchId(p,_,u)).next(()=>d.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(p,_)).next(()=>d.localDocuments.getDocuments(p,_))})}(r.localStore,e);If(r,e,t),wf(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await os(r,i)}catch(i){await rs(i)}}function wf(n,e){(n.ka.get(e)||[]).forEach(t=>{t.resolve()}),n.ka.delete(e)}function If(n,e,t){let r=Z(n),i=r.Ba[r.currentUser.toKey()];if(i){let o=i.get(e);o&&(t?o.reject(t):o.resolve(),i=i.remove(e)),r.Ba[r.currentUser.toKey()]=i}}function Mu(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach(r=>{n.La.containsKey(r)||bf(n,r)})}function bf(n,e){n.xa.delete(e.path.canonicalString());let t=n.Oa.get(e);t!==null&&(sl(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),fl(n))}function Td(n,e,t){for(let r of t)r instanceof Vo?(n.La.addReference(r.key,e),o_(n,r)):r instanceof Lo?(K("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||bf(n,r.key)):X()}function o_(n,e){let t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(K("SyncEngine","New document in limbo: "+t),n.xa.add(r),fl(n))}function fl(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){let e=n.xa.values().next().value;n.xa.delete(e);let t=new Q(ve.fromString(e)),r=n.qa.next();n.Na.set(r,new Vu(t)),n.Oa=n.Oa.insert(t,r),df(n.remoteStore,new Gi(Ct(Wo(t.path)),r,"TargetPurposeLimboResolution",$i.oe))}}async function os(n,e,t){let r=Z(n),i=[],o=[],a=[];r.Fa.isEmpty()||(r.Fa.forEach((u,d)=>{a.push(r.Ka(d,e,t).then(p=>{var _;if((p||t)&&r.isPrimaryClient){let x=p?!p.fromCache:(_=t==null?void 0:t.targetChanges.get(d.targetId))===null||_===void 0?void 0:_.current;r.sharedClientState.updateQueryState(d.targetId,x?"current":"not-current")}if(p){i.push(p);let x=mu.Wi(d.targetId,p);o.push(x)}}))}),await Promise.all(a),r.Ca.d_(i),await async function(d,p){let _=Z(d);try{await _.persistence.runTransaction("notifyLocalViewChanges","readwrite",x=>U.forEach(p,D=>U.forEach(D.$i,F=>_.persistence.referenceDelegate.addReference(x,D.targetId,F)).next(()=>U.forEach(D.Ui,F=>_.persistence.referenceDelegate.removeReference(x,D.targetId,F)))))}catch(x){if(!is(x))throw x;K("LocalStore","Failed to update sequence numbers: "+x)}for(let x of p){let D=x.targetId;if(!x.fromCache){let F=_.os.get(D),B=F.snapshotVersion,G=F.withLastLimboFreeSnapshotVersion(B);_.os=_.os.insert(D,G)}}}(r.localStore,o))}async function a_(n,e){let t=Z(n);if(!t.currentUser.isEqual(e)){K("SyncEngine","User change. New user:",e.toKey());let r=await lf(t.localStore,e);t.currentUser=e,function(o,a){o.ka.forEach(u=>{u.forEach(d=>{d.reject(new z(M.CANCELLED,a))})}),o.ka.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await os(t,r.hs)}}function c_(n,e){let t=Z(n),r=t.Na.get(e);if(r&&r.va)return ae().add(r.key);{let i=ae(),o=t.Ma.get(e);if(!o)return i;for(let a of o){let u=t.Fa.get(a);i=i.unionWith(u.view.Va)}return i}}function Ef(n){let e=Z(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=vf.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=c_.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=r_.bind(null,e),e.Ca.d_=Qy.bind(null,e.eventManager),e.Ca.$a=Jy.bind(null,e.eventManager),e}function u_(n){let e=Z(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=i_.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=s_.bind(null,e),e}var Zr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Yo(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return Py(this.persistence,new yu,e.initialUser,this.serializer)}Ga(e){return new du(pu.Zr,this.serializer)}Wa(e){return new wu}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Zr.provider={build:()=>new Zr};var Qi=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Ed(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=a_.bind(null,this.syncEngine),await Wy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new Cu}()}createDatastore(e){let t=Yo(e.databaseInfo.databaseId),r=function(o){return new Eu(o)}(e.databaseInfo);return function(o,a,u,d){return new Su(o,a,u,d)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,i,o,a,u){return new Ru(r,i,o,a,u)}(this.localStore,this.datastore,e.asyncQueue,t=>Ed(this.syncEngine,t,0),function(){return ko.D()?new ko:new Iu}())}createSyncEngine(e,t){return function(i,o,a,u,d,p,_){let x=new Lu(i,o,a,u,d,p);return _&&(x.Qa=!0),x}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(i){let o=Z(i);K("RemoteStore","RemoteStore shutting down."),o.L_.add(5),await ss(o),o.k_.shutdown(),o.q_.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Qi.provider={build:()=>new Qi};var Ji=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):Qt("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var Fu=class{constructor(e,t,r,i,o){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Le.UNAUTHENTICATED,this.clientId=po.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=o,this.authCredentials.start(r,async a=>{K("FirestoreClient","Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(r,a=>(K("FirestoreClient","Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new gt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=ul(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function mc(n,e){n.asyncQueue.verifyOperationInProgress(),K("FirestoreClient","Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async i=>{r.isEqual(i)||(await lf(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function Ad(n,e){n.asyncQueue.verifyOperationInProgress();let t=await l_(n);K("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>wd(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,i)=>wd(e.remoteStore,i)),n._onlineComponents=e}async function l_(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){K("FirestoreClient","Using user provided OfflineComponentProvider");try{await mc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(i){return i.name==="FirebaseError"?i.code===M.FAILED_PRECONDITION||i.code===M.UNIMPLEMENTED:!(typeof DOMException!="undefined"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(t))throw t;zr("Error using user provided cache. Falling back to memory cache: "+t),await mc(n,new Zr)}}else K("FirestoreClient","Using default OfflineComponentProvider"),await mc(n,new Zr);return n._offlineComponents}async function Tf(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(K("FirestoreClient","Using user provided OnlineComponentProvider"),await Ad(n,n._uninitializedComponentsProvider._online)):(K("FirestoreClient","Using default OnlineComponentProvider"),await Ad(n,new Qi))),n._onlineComponents}function h_(n){return Tf(n).then(e=>e.syncEngine)}async function Mo(n){let e=await Tf(n),t=e.eventManager;return t.onListen=Yy.bind(null,e.syncEngine),t.onUnlisten=e_.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Xy.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=t_.bind(null,e.syncEngine),t}function d_(n,e,t={}){let r=new gt;return n.asyncQueue.enqueueAndForget(async()=>function(o,a,u,d,p){let _=new Ji({next:D=>{_.Za(),a.enqueueAndForget(()=>hl(o,x));let F=D.docs.has(u);!F&&D.fromCache?p.reject(new z(M.UNAVAILABLE,"Failed to get document because the client is offline.")):F&&D.fromCache&&d&&d.source==="server"?p.reject(new z(M.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):p.resolve(D)},error:D=>p.reject(D)}),x=new Wi(Wo(u.path),_,{includeMetadataChanges:!0,_a:!0});return ll(o,x)}(await Mo(n),n.asyncQueue,e,t,r)),r.promise}function f_(n,e,t={}){let r=new gt;return n.asyncQueue.enqueueAndForget(async()=>function(o,a,u,d,p){let _=new Ji({next:D=>{_.Za(),a.enqueueAndForget(()=>hl(o,x)),D.fromCache&&d.source==="server"?p.reject(new z(M.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):p.resolve(D)},error:D=>p.reject(D)}),x=new Wi(u,_,{includeMetadataChanges:!0,_a:!0});return ll(o,x)}(await Mo(n),n.asyncQueue,e,t,r)),r.promise}function Af(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var Sd=new Map;function pl(n,e,t){if(!t)throw new z(M.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function p_(n,e,t,r){if(e===!0&&r===!0)throw new z(M.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function xd(n){if(!Q.isDocumentKey(n))throw new z(M.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Rd(n){if(Q.isDocumentKey(n))throw new z(M.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function ea(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":X()}function Xe(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new z(M.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=ea(n);throw new z(M.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function m_(n,e){if(e<=0)throw new z(M.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}var Fo=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new z(M.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new z(M.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}p_("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Af((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(o){if(o.timeoutSeconds!==void 0){if(isNaN(o.timeoutSeconds))throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (must not be NaN)`);if(o.timeoutSeconds<5)throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (minimum allowed value is 5)`);if(o.timeoutSeconds>30)throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},tr=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Fo({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new z(M.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new z(M.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Fo(e),e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new yc;switch(r.type){case"firstParty":return new Ic(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new z(M.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let r=Sd.get(t);r&&(K("ComponentProvider","Removing Datastore"),Sd.delete(t),r.terminate())}(this),Promise.resolve()}};function Sf(n,e,t,r={}){var i;let o=(n=Xe(n,tr))._getSettings(),a=`${e}:${t}`;if(o.host!=="firestore.googleapis.com"&&o.host!==a&&zr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),n._setSettings(Object.assign(Object.assign({},o),{host:a,ssl:!1})),r.mockUserToken){let u,d;if(typeof r.mockUserToken=="string")u=r.mockUserToken,d=Le.MOCK_USER;else{u=Gl(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let p=r.mockUserToken.sub||r.mockUserToken.user_id;if(!p)throw new z(M.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");d=new Le(p)}n._authCredentials=new _c(new fo(u,d))}}var Vt=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},We=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new yn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}},yn=class n extends Vt{constructor(e,t,r){super(e,t,Wo(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new We(this.firestore,null,new Q(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function st(n,e,...t){if(n=Se(n),pl("collection","path",e),n instanceof tr){let r=ve.fromString(e,...t);return Rd(r),new yn(n,null,r)}{if(!(n instanceof We||n instanceof yn))throw new z(M.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ve.fromString(e,...t));return Rd(r),new yn(n.firestore,null,r)}}function xf(n,e){if(n=Xe(n,tr),pl("collectionGroup","collection id",e),e.indexOf("/")>=0)throw new z(M.INVALID_ARGUMENT,`Invalid collection ID '${e}' passed to function collectionGroup(). Collection IDs must not contain '/'.`);return new Vt(n,null,function(r){return new Yt(ve.emptyPath(),r)}(e))}function ee(n,e,...t){if(n=Se(n),arguments.length===1&&(e=po.newId()),pl("doc","path",e),n instanceof tr){let r=ve.fromString(e,...t);return xd(r),new We(n,null,new Q(r))}{if(!(n instanceof We||n instanceof yn))throw new z(M.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ve.fromString(e,...t));return xd(r),new We(n.firestore,n instanceof yn?n.converter:null,new Q(r))}}var Uo=class{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new Po(this,"async_queue_retry"),this.Vu=()=>{let r=pc();r&&K("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;let t=pc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;let t=pc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise(()=>{});let t=new gt;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Pu.push(e),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!is(e))throw e;K("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(e){let t=this.mu.then(()=>(this.du=!0,e().catch(r=>{this.Eu=r,this.du=!1;let i=function(a){let u=a.message||"";return a.stack&&(u=a.stack.includes(a.message)?a.stack:a.message+`
`+a.stack),u}(r);throw Qt("INTERNAL UNHANDLED ERROR: ",i),r}).then(r=>(this.du=!1,r))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);let i=ku.createAndSchedule(this,e,t,r,o=>this.yu(o));return this.Tu.push(i),i}fu(){this.Eu&&X()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(let t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then(()=>{this.Tu.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()})}Du(e){this.Ru.push(e)}yu(e){let t=this.Tu.indexOf(e);this.Tu.splice(t,1)}};function kd(n){return function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let o of r)if(o in i&&typeof i[o]=="function")return!0;return!1}(n,["next","error","complete"])}var vt=class extends tr{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Uo,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Uo(e),this._firestoreClient=void 0,await e}}};function Rf(n,e,t){t||(t="(default)");let r=Ls(n,"firestore");if(r.isInitialized(t)){let i=r.getImmediate({identifier:t}),o=r.getOptions(t);if(hn(o,e))return i;throw new z(M.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new z(M.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new z(M.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return r.initialize({options:e,instanceIdentifier:t})}function as(n){if(n._terminated)throw new z(M.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||g_(n),n._firestoreClient}function g_(n){var e,t,r;let i=n._freezeSettings(),o=function(u,d,p,_){return new Sc(u,d,p,_.host,_.ssl,_.experimentalForceLongPolling,_.experimentalAutoDetectLongPolling,Af(_.experimentalLongPollingOptions),_.useFetchStreams)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new Fu(n._authCredentials,n._appCheckCredentials,n._queue,o,n._componentsProvider&&function(u){let d=u==null?void 0:u._online.build();return{_offline:u==null?void 0:u._offline.build(d),_online:d}}(n._componentsProvider))}var Yi=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(Qe.fromBase64String(e))}catch(t){throw new z(M.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(Qe.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}};var nr=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new z(M.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new it(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var rr=class{constructor(e){this._methodName=e}};var Xi=class{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new z(M.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new z(M.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return he(this._lat,e._lat)||he(this._long,e._long)}};var Zi=class{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let o=0;o<r.length;++o)if(r[o]!==i[o])return!1;return!0}(this._values,e._values)}};var y_=/^__.*__$/,Uu=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Ot(e,this.data,this.fieldMask,t,this.fieldTransforms):new er(e,this.data,t,this.fieldTransforms)}},$o=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Ot(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function kf(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw X()}}var $u=class n{constructor(e,t,r,i,o,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,o===void 0&&this.vu(),this.fieldTransforms=o||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Fu({path:r,xu:!1});return i.Ou(e),i}Nu(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Fu({path:r,xu:!1});return i.vu(),i}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return Bo(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(kf(this.Cu)&&y_.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}},qu=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Yo(e)}Qu(e,t,r,i=!1){return new $u({Cu:e,methodName:t,qu:r,path:it.emptyPath(),xu:!1,ku:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function ta(n){let e=n._freezeSettings(),t=Yo(n._databaseId);return new qu(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Pf(n,e,t,r,i,o={}){let a=n.Qu(o.merge||o.mergeFields?2:0,e,t,i);ml("Data must be an object, but it was:",a,r);let u=Nf(r,a),d,p;if(o.merge)d=new at(a.fieldMask),p=a.fieldTransforms;else if(o.mergeFields){let _=[];for(let x of o.mergeFields){let D=zu(e,x,t);if(!a.contains(D))throw new z(M.INVALID_ARGUMENT,`Field '${D}' is specified in your field mask but missing from your input data.`);Vf(_,D)||_.push(D)}d=new at(_),p=a.fieldTransforms.filter(x=>d.covers(x.field))}else d=null,p=a.fieldTransforms;return new Uu(new rt(u),d,p)}var qo=class n extends rr{_toFieldTransform(e){if(e.Cu!==2)throw e.Cu===1?e.Bu(`${this._methodName}() can only appear at the top level of your update data`):e.Bu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var Bu=class n extends rr{_toFieldTransform(e){return new Io(e.path,new Jn)}isEqual(e){return e instanceof n}};var ju=class n extends rr{constructor(e,t){super(e),this.$u=t}_toFieldTransform(e){let t=new Zn(e.serializer,Wd(e.serializer,this.$u));return new Io(e.path,t)}isEqual(e){return e instanceof n&&this.$u===e.$u}};function Cf(n,e,t,r){let i=n.Qu(1,e,t);ml("Data must be an object, but it was:",i,r);let o=[],a=rt.empty();ir(r,(d,p)=>{let _=gl(e,d,t);p=Se(p);let x=i.Nu(_);if(p instanceof qo)o.push(_);else{let D=cs(p,x);D!=null&&(o.push(_),a.set(_,D))}});let u=new at(o);return new $o(a,u,i.fieldTransforms)}function Df(n,e,t,r,i,o){let a=n.Qu(1,e,t),u=[zu(e,r,t)],d=[i];if(o.length%2!=0)throw new z(M.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let D=0;D<o.length;D+=2)u.push(zu(e,o[D])),d.push(o[D+1]);let p=[],_=rt.empty();for(let D=u.length-1;D>=0;--D)if(!Vf(p,u[D])){let F=u[D],B=d[D];B=Se(B);let G=a.Nu(F);if(B instanceof qo)p.push(F);else{let $=cs(B,G);$!=null&&(p.push(F),_.set(F,$))}}let x=new at(p);return new $o(_,x,a.fieldTransforms)}function __(n,e,t,r=!1){return cs(t,n.Qu(r?4:3,e))}function cs(n,e){if(Of(n=Se(n)))return ml("Unsupported field value:",e,n),Nf(n,e);if(n instanceof rr)return function(r,i){if(!kf(i.Cu))throw i.Bu(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Bu(`${r._methodName}() is not currently supported inside arrays`);let o=r._toFieldTransform(i);o&&i.fieldTransforms.push(o)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return function(r,i){let o=[],a=0;for(let u of r){let d=cs(u,i.Lu(a));d==null&&(d={nullValue:"NULL_VALUE"}),o.push(d),a++}return{arrayValue:{values:o}}}(n,e)}return function(r,i){if((r=Se(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Wd(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let o=$e.fromDate(r);return{timestampValue:So(i.serializer,o)}}if(r instanceof $e){let o=new $e(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:So(i.serializer,o)}}if(r instanceof Xi)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Yi)return{bytesValue:nf(i.serializer,r._byteString)};if(r instanceof We){let o=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(o))throw i.Bu(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:il(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Zi)return function(a,u){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:a.toArray().map(d=>{if(typeof d!="number")throw u.Bu("VectorValues must only contain numeric values.");return rl(u.serializer,d)})}}}}}}(r,i);throw i.Bu(`Unsupported field value: ${ea(r)}`)}(n,e)}function Nf(n,e){let t={};return Dd(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ir(n,(r,i)=>{let o=cs(i,e.Mu(r));o!=null&&(t[r]=o)}),{mapValue:{fields:t}}}function Of(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof $e||n instanceof Xi||n instanceof Yi||n instanceof We||n instanceof rr||n instanceof Zi)}function ml(n,e,t){if(!Of(t)||!function(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}(t)){let r=ea(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function zu(n,e,t){if((e=Se(e))instanceof nr)return e._internalPath;if(typeof e=="string")return gl(n,e);throw Bo("Field path arguments must be of type string or ",n,!1,void 0,t)}var v_=new RegExp("[~\\*/\\[\\]]");function gl(n,e,t){if(e.search(v_)>=0)throw Bo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new nr(...e.split("."))._internalPath}catch{throw Bo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Bo(n,e,t,r,i){let o=r&&!r.isEmpty(),a=i!==void 0,u=`Function ${e}() called with invalid data`;t&&(u+=" (via `toFirestore()`)"),u+=". ";let d="";return(o||a)&&(d+=" (found",o&&(d+=` in field ${r}`),a&&(d+=` in document ${i}`),d+=")"),new z(M.INVALID_ARGUMENT,u+n+d)}function Vf(n,e){return n.some(t=>t.isEqual(e))}var jo=class{constructor(e,t,r,i,o){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=o}get id(){return this._key.path.lastSegment()}get ref(){return new We(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Gu(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(na("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Gu=class extends jo{data(){return super.data()}};function na(n,e){return typeof e=="string"?gl(n,e):e instanceof nr?e._internalPath:e._delegate._internalPath}function Lf(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new z(M.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var es=class{},ts=class extends es{};function In(n,e,...t){let r=[];e instanceof es&&r.push(e),r=r.concat(t),function(o){let a=o.filter(d=>d instanceof Ku).length,u=o.filter(d=>d instanceof zo).length;if(a>1||a>0&&u>0)throw new z(M.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(let i of r)n=i._apply(n);return n}var zo=class n extends ts{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return Ff(e._query,t),new Vt(e.firestore,e.converter,Uc(e._query,t))}_parse(e){let t=ta(e.firestore);return function(o,a,u,d,p,_,x){let D;if(p.isKeyField()){if(_==="array-contains"||_==="array-contains-any")throw new z(M.INVALID_ARGUMENT,`Invalid Query. You can't perform '${_}' queries on documentId().`);if(_==="in"||_==="not-in"){Cd(x,_);let F=[];for(let B of x)F.push(Pd(d,o,B));D={arrayValue:{values:F}}}else D=Pd(d,o,x)}else _!=="in"&&_!=="not-in"&&_!=="array-contains-any"||Cd(x,_),D=__(u,a,x,_==="in"||_==="not-in");return ke.create(p,_,D)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function or(n,e,t){let r=e,i=na("where",n);return zo._create(i,r,t)}var Ku=class n extends es{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:_t.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:(function(i,o){let a=i,u=o.getFlattenedFilters();for(let d of u)Ff(a,d),a=Uc(a,d)}(e._query,t),new Vt(e.firestore,e.converter,Uc(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var Hu=class n extends ts{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new n(e,t)}_apply(e){let t=function(i,o,a){if(i.startAt!==null)throw new z(M.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new z(M.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Qn(o,a)}(e._query,this._field,this._direction);return new Vt(e.firestore,e.converter,function(i,o){let a=i.explicitOrderBy.concat([o]);return new Yt(i.path,i.collectionGroup,a,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)}(e._query,t))}};function Mf(n,e="asc"){let t=e,r=na("orderBy",n);return Hu._create(r,t)}var Wu=class n extends ts{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new n(e,t,r)}_apply(e){return new Vt(e.firestore,e.converter,wo(e._query,this._limit,this._limitType))}};function yl(n){return m_("limit",n),Wu._create("limit",n,"F")}function Pd(n,e,t){if(typeof(t=Se(t))=="string"){if(t==="")throw new z(M.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!qd(e)&&t.indexOf("/")!==-1)throw new z(M.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(ve.fromString(t));if(!Q.isDocumentKey(r))throw new z(M.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return nd(n,new Q(r))}if(t instanceof We)return nd(n,t._key);throw new z(M.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${ea(t)}.`)}function Cd(n,e){if(!Array.isArray(n)||n.length===0)throw new z(M.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Ff(n,e){let t=function(i,o){for(let a of i)for(let u of a.getFlattenedFilters())if(o.indexOf(u.op)>=0)return u.op;return null}(n.filters,function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new z(M.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new z(M.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var Qu=class{convertValue(e,t="none"){switch(Wn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return _e(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(_n(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw X()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return ir(e,(i,o)=>{r[i]=this.convertValue(o,t)}),r}convertVectorValue(e){var t,r,i;let o=(i=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(a=>_e(a.doubleValue));return new Zi(o)}convertGeoPoint(e){return new Xi(_e(e.latitude),_e(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Zu(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Bi(e));default:return null}}convertTimestamp(e){let t=Jt(e);return new $e(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=ve.fromString(e);pe(uf(r));let i=new _o(r.get(1),r.get(3)),o=new Q(r.popFirst(5));return i.isEqual(t)||Qt(`Document ${o} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),o}};function Uf(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Gn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Go=class extends jo{constructor(e,t,r,i,o,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=o}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new jr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(na("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}},jr=class extends Go{data(e={}){return super.data(e)}},Ko=class{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Gn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new jr(this._firestore,this._userDataWriter,r.key,r,new Gn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new z(M.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(i,o){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map(u=>{let d=new jr(i._firestore,i._userDataWriter,u.doc.key,u.doc,new Gn(i._snapshot.mutatedKeys.has(u.doc.key),i._snapshot.fromCache),i.query.converter);return u.doc,{type:"added",doc:d,oldIndex:-1,newIndex:a++}})}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(u=>o||u.type!==3).map(u=>{let d=new jr(i._firestore,i._userDataWriter,u.doc.key,u.doc,new Gn(i._snapshot.mutatedKeys.has(u.doc.key),i._snapshot.fromCache),i.query.converter),p=-1,_=-1;return u.type!==0&&(p=a.indexOf(u.doc.key),a=a.delete(u.doc.key)),u.type!==1&&(a=a.add(u.doc),_=a.indexOf(u.doc.key)),{type:w_(u.type),doc:d,oldIndex:p,newIndex:_}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}};function w_(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return X()}}function Lt(n){n=Xe(n,We);let e=Xe(n.firestore,vt);return d_(as(e),n._key).then(t=>$f(e,n,t))}var ns=class extends Qu{constructor(e){super(),this.firestore=e}convertBytes(e){return new Yi(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new We(this.firestore,null,t)}};function ar(n){n=Xe(n,Vt);let e=Xe(n.firestore,vt),t=as(e),r=new ns(e);return Lf(n._query),f_(t,n._query).then(i=>new Ko(e,r,n,i))}function cr(n,e,t){n=Xe(n,We);let r=Xe(n.firestore,vt),i=Uf(n.converter,e,t);return ra(r,[Pf(ta(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,ct.none())])}function Ie(n,e,t,...r){n=Xe(n,We);let i=Xe(n.firestore,vt),o=ta(i),a;return a=typeof(e=Se(e))=="string"||e instanceof nr?Df(o,"updateDoc",n._key,e,t,r):Cf(o,"updateDoc",n._key,e),ra(i,[a.toMutation(n._key,ct.exists(!0))])}function us(n){return ra(Xe(n.firestore,vt),[new Yr(n._key,ct.none())])}function wt(n,...e){var t,r,i;n=Se(n);let o={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||kd(e[a])||(o=e[a],a++);let u={includeMetadataChanges:o.includeMetadataChanges,source:o.source};if(kd(e[a])){let x=e[a];e[a]=(t=x.next)===null||t===void 0?void 0:t.bind(x),e[a+1]=(r=x.error)===null||r===void 0?void 0:r.bind(x),e[a+2]=(i=x.complete)===null||i===void 0?void 0:i.bind(x)}let d,p,_;if(n instanceof We)p=Xe(n.firestore,vt),_=Wo(n._key.path),d={next:x=>{e[a]&&e[a]($f(p,n,x))},error:e[a+1],complete:e[a+2]};else{let x=Xe(n,Vt);p=Xe(x.firestore,vt),_=x._query;let D=new ns(p);d={next:F=>{e[a]&&e[a](new Ko(p,D,x,F))},error:e[a+1],complete:e[a+2]},Lf(n._query)}return function(D,F,B,G){let $=new Ji(G),Y=new Wi(F,$,B);return D.asyncQueue.enqueueAndForget(async()=>ll(await Mo(D),Y)),()=>{$.Za(),D.asyncQueue.enqueueAndForget(async()=>hl(await Mo(D),Y))}}(as(p),_,u,d)}function ra(n,e){return function(r,i){let o=new gt;return r.asyncQueue.enqueueAndForget(async()=>n_(await h_(r),i,o)),o.promise}(as(n),e)}function $f(n,e,t){let r=t.docs.get(e._key),i=new ns(n);return new Go(n,i,e._key,r,new Gn(t.hasPendingWrites,t.fromCache),e.converter)}var Ju=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=ta(e)}set(e,t,r){this._verifyNotCommitted();let i=gc(e,this._firestore),o=Uf(i.converter,t,r),a=Pf(this._dataReader,"WriteBatch.set",i._key,o,i.converter!==null,r);return this._mutations.push(a.toMutation(i._key,ct.none())),this}update(e,t,r,...i){this._verifyNotCommitted();let o=gc(e,this._firestore),a;return a=typeof(t=Se(t))=="string"||t instanceof nr?Df(this._dataReader,"WriteBatch.update",o._key,t,r,i):Cf(this._dataReader,"WriteBatch.update",o._key,t),this._mutations.push(a.toMutation(o._key,ct.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=gc(e,this._firestore);return this._mutations=this._mutations.concat(new Yr(t._key,ct.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new z(M.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function gc(n,e){if((n=Se(n)).firestore!==e)throw new z(M.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}function _l(){return new Bu("serverTimestamp")}function qf(n){return new ju("increment",n)}function Bf(n){return as(n=Xe(n,vt)),new Ju(n,e=>ra(n,e))}(function(e,t=!0){(function(i){ei=i})(Pr),fn(new ot("firestore",(r,{instanceIdentifier:i,options:o})=>{let a=r.getProvider("app").getImmediate(),u=new vt(new vc(r.getProvider("auth-internal")),new Ec(r.getProvider("app-check-internal")),function(p,_){if(!Object.prototype.hasOwnProperty.apply(p.options,["projectId"]))throw new z(M.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new _o(p.options.projectId,_)}(a,i),a);return o=Object.assign({useFetchStreams:t},o),u._setSettings(o),u},"PUBLIC").setMultipleInstances(!0)),mt(Xh,"4.7.3",e),mt(Xh,"4.7.3","esm2017")})();var jf={apiKey:"AIzaSyAgzT_36UFR7apvEcqCdTqubEPnCdzxQVM",authDomain:"hussain-protein.firebaseapp.com",projectId:"hussain-protein",storageBucket:"hussain-protein.firebasestorage.app",messagingSenderId:"587101106932",appId:"1:587101106932:web:79056e85832ad9680b24a1"};(()=>{if(window.__hpMsg)return;window.__hpMsg=1;let n=new URLSearchParams(location.search).has("emu")||(()=>{try{return localStorage.getItem("hp-emu")==="1"}catch{return!1}})(),e=dh(jf),t=tc(e,{persistence:[sc,ic]}),r=Rf(e,{});n&&(nc(t,"http://127.0.0.1:9099",{disableWarnings:!0}),Sf(r,"127.0.0.1",8080));let i="kherasuch@gmail.com",o=l=>l===i||/@(main|server)\.hussainprotein\.app$/.test(l||"")||!!l&&!/\.hussainprotein\.app$/.test(l),a={get:(l,f)=>{try{let y=localStorage.getItem(l);return y==null?f:JSON.parse(y)}catch{return f}},set:(l,f)=>{try{localStorage.setItem(l,JSON.stringify(f))}catch{}}},u=l=>String(l==null?"":l).replace(/[&<>"']/g,f=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[f]),d=/[\u0600-\u06FF]/,p=l=>`<span class="${d.test(l||"")?"ur":""}">${u(l).replace(/\n/g,"<br>")}</span>`,_=l=>l?typeof l=="number"?l:l.toMillis?l.toMillis():l.seconds?l.seconds*1e3:0:0,x=l=>{let f=new Date(_(l)||Date.now());return String(f.getHours()).padStart(2,"0")+":"+String(f.getMinutes()).padStart(2,"0")},D=l=>{let f=new Date(_(l)||Date.now());return f.getFullYear()+"-"+f.getMonth()+"-"+f.getDate()},F=l=>{let f=new Date(_(l)||Date.now()),y=new Date,w=new Date;return w.setDate(y.getDate()-1),D(f)===D(y)?"Today":D(f)===D(w)?"Yesterday":String(f.getDate()).padStart(2,"0")+"/"+String(f.getMonth()+1).padStart(2,"0")+"/"+f.getFullYear()},B=l=>{let f=_(l);if(!f)return"";let y=F(f);return y==="Today"?x(f):y==="Yesterday"?"Yesterday":y.slice(0,5)},G=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),$=["#1c5d93","#1f6b4f","#a86a12","#6b4fa8","#b23a2e","#0f7c86"],Y=l=>{let f=0;for(let y of String(l||""))f=f*31+y.charCodeAt(0)>>>0;return $[f%$.length]},V=(l,f=document)=>f.querySelector(l),se={main:"MAIN",farm:"FARM",sup:"SUP"},re=()=>innerWidth>=1e3,g={me:null,prof:{},chats:{},cfg:{},farms:{},open:null,msgs:[],msgOff:null,view:"list",filter:"all",q:"",stack:[],firstChats:!0,urgNext:!1,reply:null,mq:"",tasks:[]},T=Object.assign({},{alerts:!0,urg:!0,sound:"default",fs:"m",enter:!0,quick:["\u0679\u06BE\u06CC\u06A9 \u06C1\u06D2","\u06C1\u0648\u06AF\u06CC\u0627","\u0627\u0628\u06BE\u06CC \u06A9\u0631\u062A\u0627 \u06C1\u0648\u06BA"],mute:[]},a.get("hp-msg-set",{})),v=()=>a.set("hp-msg-set",T),E=()=>g.prof[g.me.uid]||{},A=l=>g.prof[l]&&g.prof[l].name||"\u2026",R="hp-msg-dn",P=()=>g.me&&g.me.role!=="main"&&localStorage.getItem(R)||"",I=l=>A(l.by)+(l.dn?" \xB7 "+l.dn:""),Je=l=>g.prof[l]&&g.prof[l].role||"",Zt=l=>l.on!==!1,ur=l=>{let f=g.prof[l];return!!f&&Zt(f)&&Date.now()-(f.seen||0)<12e4},bn=`
@font-face{font-family:HPJ;src:url(fonts/jameel-noori.woff2) format("woff2");unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF}
#hpmBtn{width:46px;height:46px;border-radius:13px;border:0;background:#fff;display:inline-flex;align-items:center;justify-content:center;position:relative;cursor:pointer;flex:none;padding:3px;margin:0 6px;box-shadow:0 2px 6px #0002;box-sizing:border-box}
#hpmBtn .lgw{position:relative;width:100%;height:100%;display:block}
#hpmBtn .lgw img{width:100%!important;height:100%!important;border-radius:10px;display:block!important;object-fit:cover;visibility:visible!important;opacity:1!important;max-width:none!important}
#hpmBtn .lgw svg{position:absolute;right:-7px;bottom:-7px;width:24px;height:22px;filter:drop-shadow(0 1px 2px #0004)}
.hpm-stk{display:flex;flex:none;width:46px;height:46px;position:relative}
.hpm-stk #hpmBtn{width:100%!important;height:100%!important;margin:0!important}
.dr2hd.hpm-mv #dr2Fl,.dr2hd.hpm-mv #dr2Dy{display:none!important}
.hpm-fd{display:flex;margin-inline-start:auto;align-items:center}
.hpm-fd button{height:34px;box-sizing:border-box;display:inline-flex;align-items:center;gap:4px;cursor:pointer;font:700 15px Roboto,"Segoe UI",Arial,sans-serif;margin:0}
.hpm-fd [data-o="dr2Fl"]{background:#fff;color:#17324d;border:1px solid #c9d3df;border-radius:0 999px 999px 0;padding:4px 12px 4px 20px;margin-left:-12px}
.hpm-fd [data-o="dr2Dy"]{background:#17324d;color:#fff;border:0;border-radius:999px 0 0 999px;padding:0 14px;position:relative;z-index:1}
.hpm-fd .ur{font-family:"Jameel Noori",serif;font-weight:600;font-size:15px}
.hpm-fd b{font-size:15px}
#hpmBtn.lgx{margin:0 10px 0 auto!important}#hpmBtn.lgx+#hpLogoBtn{margin-left:0!important}
#hpmBtn.fl{position:fixed;left:12px;top:calc(12px + env(safe-area-inset-top));z-index:900;margin:0}
#hpmBtn b,.hpm-nb{position:absolute;top:-7px;right:-7px;background:#b42318;color:#fff;font:700 10.5px HPJ,Segoe UI,Roboto,Arial,sans-serif;border-radius:10px;padding:1px 5px;border:2px solid #fff;min-width:18px;text-align:center}
#hpmBtn b:empty,.hpm-nb:empty{display:none}
.hpm-side{position:relative}
#hpm{position:fixed;inset:0;z-index:2147483000;direction:ltr;text-align:left;background:#f4f6f9;font-family:HPJ,"Segoe UI",Roboto,Arial,sans-serif;color:#13202c;display:flex;--fs:14.5px}
#hpm[hidden]{display:none}
#hpm.fs-s{--fs:13px}#hpm.fs-l{--fs:16.5px}
#hpm *{box-sizing:border-box}
#hpm .ur,.hpm-sheet .ur,.hpm-toast .ur{font-family:"Jameel Noori","Noto Nastaliq Urdu",serif;line-height:1.75;direction:rtl;unicode-bidi:isolate}
#hpm button{font-family:inherit;cursor:pointer}
#hpm input,#hpm textarea,.hpm-sheet input,.hpm-sheet textarea{direction:ltr;text-align:left}
#hpm .hpm-in textarea.ur{direction:rtl;text-align:right}
.hpm-pane{display:flex;flex-direction:column;min-width:0;height:100%;position:relative;background:#f4f6f9}
.hpm-l{width:100%}.hpm-c{width:100%}.hpm-i{display:none}
#hpm.chat .hpm-l{display:none}#hpm:not(.chat) .hpm-c{display:none}
@media(min-width:1000px){#hpm .hpm-l{display:flex!important;width:360px;flex:none;border-right:1px solid #e3e8ee}#hpm .hpm-c{display:flex!important;flex:1}#hpm.info .hpm-i{display:flex;width:270px;flex:none;border-left:1px solid #e3e8ee;background:#fff}}
.hpm-hero{background:linear-gradient(140deg,#123a5e,#1c5d93 60%,#2a7ab8);color:#fff;padding:calc(12px + env(safe-area-inset-top)) 14px 14px;border-radius:0 0 22px 22px;flex:none}
.hpm-hero h1{margin:0;font-size:22px;display:flex;align-items:center;gap:8px}
.hpm-hero h1 .n{font-size:12px;font-weight:600;background:#ffffff26;padding:3px 9px;border-radius:12px}
.hpm-ib{background:none;border:0;color:inherit;font-size:20px;width:36px;height:36px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;padding:0}
.hpm-ib:hover{background:#ffffff22}
.hpm-x{margin-left:auto}
.hpm-srch{margin-top:10px;display:flex;align-items:center;gap:8px;background:#ffffff22;border-radius:14px;padding:0 12px}
.hpm-srch input{flex:1;border:0;background:none;color:#fff;font-size:14px;padding:10px 0;outline:0}
.hpm-srch input::placeholder{color:#d6e6f5}
.hpm-tabs{display:flex;gap:7px;padding:10px 12px 2px;flex:none}
.hpm-tabs button{border:0;font-size:12.5px;padding:5px 12px;border-radius:16px;background:#e3e9f0;color:#46525e;font-weight:600}
.hpm-tabs button.on{background:#1c5d93;color:#fff}
.hpm-scroll{flex:1;overflow-y:auto;overscroll-behavior:contain;padding-bottom:90px}
.hpm-quick{display:flex;gap:12px;padding:10px 14px 2px;overflow-x:auto}
.hpm-qc{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;color:#46525e;font-weight:600;width:56px;flex:none;border:0;background:none;padding:0}
.hpm-qc span:last-child{max-width:56px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hpm-ring{width:52px;height:52px;border-radius:50%;padding:3px;background:conic-gradient(#5cc49a,#1c5d93,#5cc49a)}
.hpm-ring .hpm-av{width:100%;height:100%;border:2px solid #f4f6f9}
.hpm-sec{font-size:11px;color:#7a8692;font-weight:700;letter-spacing:.8px;padding:12px 18px 4px}
.hpm-card{display:flex;gap:11px;align-items:center;padding:10px 12px;margin:4px 10px;background:#fff;border-radius:16px;box-shadow:0 1px 3px #0001;cursor:pointer;width:calc(100% - 20px);border:0;text-align:left;color:inherit}
.hpm-card.u{border-left:4px solid #b42318}
.hpm-card.sel{background:#dce9f5}
.hpm-card .mid{min-width:0;flex:1}
.hpm-card b{font-size:15px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hpm-card p{margin:2px 0 0;font-size:13px;color:#6b7783;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hpm-card p .ur{line-height:1.4}
.hpm-card .r{text-align:right;font-size:11px;color:#8a95a0;flex:none}
.hpm-card .r.n{color:#1f6b4f;font-weight:700}
.hpm-bd{display:inline-block;background:#1f6b4f;color:#fff;border-radius:11px;min-width:21px;padding:2px 6px;font-size:11px;font-weight:700;margin-top:4px;text-align:center}
.hpm-bd.red{background:#b42318}.hpm-bd.mu{background:#9aa4ae}
.hpm-av{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;flex:none;position:relative;font-size:16px;background-size:cover;background-position:center}
.hpm-av.on::after{content:"";position:absolute;right:0;bottom:1px;width:11px;height:11px;border-radius:50%;background:#3ad07a;border:2px solid #fff}
.hpm-tag{font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:6px;margin-left:5px;vertical-align:2px;font-family:HPJ,"Segoe UI",Roboto,Arial,sans-serif}
.t-main{background:#dce9f5;color:#1c5d93}.t-farm{background:#e1efe8;color:#1f6b4f}.t-sup{background:#fbf1de;color:#a86a12}.t-urg{background:#fde8e6;color:#b42318}.t-adm{background:#e1efe8;color:#1f6b4f}
html.hpm-srv .hpm-quick,html.hpm-srv .hpm-fab,html.hpm-srv .hpm-in,html.hpm-srv .hpm-qr,html.hpm-srv #hpmFoot{display:none!important}
.hpm-fab{position:absolute;right:16px;bottom:calc(20px + env(safe-area-inset-bottom));width:54px;height:54px;border-radius:18px;border:0;background:linear-gradient(135deg,#1f6b4f,#5cc49a);color:#fff;font-size:22px;box-shadow:0 6px 14px #1f6b4f77}
.hpm-empty{text-align:center;color:#7a8692;padding:40px 20px;font-size:14px}
.hpm-top{background:linear-gradient(120deg,#123a5e,#1c5d93 60%,#2a7ab8);color:#fff;padding:calc(10px + env(safe-area-inset-top)) 10px 10px;display:flex;align-items:center;gap:9px;flex:none;min-height:62px}
.hpm-top .tt{min-width:0;flex:1;cursor:pointer}
.hpm-top .tt b{display:block;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hpm-top .tt small{display:block;font-size:12px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hpm-top .tt small.ty{color:#8fe3b5;font-style:italic;opacity:1}
.hpm-pin{background:#fff;padding:8px 12px;font-size:12.5px;color:#46525e;border-bottom:1px solid #e3e8ee;display:flex;gap:8px;align-items:center;flex:none;cursor:pointer}
.hpm-pin b{color:#1c5d93;flex:none}.hpm-pin span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hpm-msgs{flex:1;overflow-y:auto;padding:10px 12px 12px;display:flex;flex-direction:column;gap:6px;background:#e8eef4;overscroll-behavior:contain}
.hpm-msgs>*{flex-shrink:0}
.hpm-day{align-self:center;font-size:11px;background:#ffffffd9;color:#46525e;padding:3px 12px;border-radius:10px;font-weight:600;margin:4px 0}
.hpm-m{max-width:80%;padding:7px 11px 5px;border-radius:16px 16px 16px 4px;background:#fff;font-size:var(--fs);box-shadow:0 1px 2px #0002;position:relative;align-self:flex-start;word-wrap:break-word;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text;transition:transform .15s}
.hpm-m.me{align-self:flex-end;border-radius:16px 16px 4px 16px;background:linear-gradient(135deg,#1c5d93,#2a7ab8);color:#fff}
@media(min-width:1000px){.hpm-m{max-width:62%}}
.hpm-m .w{font-size:12px;font-weight:700;margin-bottom:1px}
.hpm-m .tm{font-size:10px;color:#8a95a0;text-align:right;margin-top:1px;white-space:nowrap}
.hpm-m.me .tm{color:#d6e6f5}
.hpm-m .tk{font-weight:700;letter-spacing:-2px;margin-left:3px}
.hpm-m .tk.rd{color:#8fe3b5}
.hpm-m.del{font-style:italic;opacity:.75}
.hpm-m.urg{background:#fde8e6;border:1px solid #f4b8b0;color:#13202c}
.hpm-m.urg .uh{color:#b42318;font-size:12px;font-weight:700}
.hpm-m.me.urg .tm{color:#8a95a0}
.hpm-m.hl{box-shadow:0 0 0 3px #e2ae4f}
.hpm-q{border-left:3px solid #a86a12;background:#fbf1de;border-radius:6px;padding:3px 8px;font-size:12px;color:#6b4a10;margin-bottom:4px;cursor:pointer;max-height:44px;overflow:hidden}
.hpm-m.me .hpm-q{background:#ffffff26;border-color:#e2ae4f;color:#fff}
.hpm-rx{position:absolute;bottom:-12px;left:10px;background:#fff;border-radius:10px;padding:0 6px;font-size:12px;box-shadow:0 1px 2px #0003;color:#13202c;white-space:nowrap}
.hpm-m.me .hpm-rx{left:auto;right:10px}
.hpm-m.hasrx{margin-bottom:12px}
.hpm-rep{width:min(300px,82%);background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 1px 3px #0002;color:#13202c;padding:0}
.hpm-rep.me{align-self:flex-end}
.hpm-rep .h{background:linear-gradient(120deg,#1f6b4f,#3a9a73);color:#fff;font-size:12.5px;font-weight:700;padding:6px 10px;display:flex;gap:6px}
.hpm-rep .h span{margin-left:auto;opacity:.9;font-weight:400}
.hpm-rep .g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:1px;background:#e3e8ee}
.hpm-rep .g div{background:#fff;padding:6px 3px;text-align:center;font-size:10.5px;color:#6b7783}
.hpm-rep .g b{display:block;font-size:15px;color:#13202c}
.hpm-rep .hs{font-size:11px;font-weight:700;color:#1f6b4f;padding:4px 10px 0;background:#fff}
.hpm-rep .f{display:flex;justify-content:space-between;align-items:center;padding:5px 10px;font-size:11px;color:#8a95a0}
.hpm-rep .f button{border:0;background:none;color:#1c5d93;font-weight:700;font-size:12px}
.hpm-task{border-left:4px solid #a86a12}
.hpm-task .th{font-size:11.5px;font-weight:700;color:#a86a12}
.hpm-m.me.hpm-task .th{color:#fbe2b0}
.hpm-task .tb{display:flex;gap:8px;margin-top:6px;flex-wrap:wrap}
.hpm-task .tb button,.hpm-task .tb span{font-size:12px;padding:4px 11px;border-radius:10px;font-weight:700;border:0}
.hpm-ok{background:#e1efe8;color:#1f6b4f}.hpm-no{background:#eef2f6;color:#46525e}
.hpm-task.done{border-left-color:#1f6b4f}
.hpm-typ{align-self:flex-start;background:#fff;border-radius:16px;padding:6px 14px;font-size:18px;color:#9aa4ae;letter-spacing:2px;box-shadow:0 1px 2px #0002}
.hpm-qr{display:flex;gap:6px;padding:6px 10px 0;background:#f4f6f9;overflow-x:auto;flex:none}
.hpm-qr button{font-family:"Jameel Noori","Noto Nastaliq Urdu",serif;font-size:15px;background:#fff;border:1px solid #cfd8e2;border-radius:14px;padding:0 12px;color:#1c5d93;white-space:nowrap;line-height:1.9}
.hpm-rbar{display:flex;align-items:center;gap:8px;margin:6px 10px 0;background:#fff;border-left:3px solid #1c5d93;border-radius:8px;padding:5px 8px;font-size:12.5px;color:#46525e;flex:none}
.hpm-rbar span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.hpm-rbar button{border:0;background:none;font-size:16px;color:#7a8692}
.hpm-in{display:flex;gap:7px;padding:7px 10px calc(10px + env(safe-area-inset-bottom));background:#f4f6f9;align-items:flex-end;flex:none}
.hpm-in .bx{flex:1;background:#fff;border-radius:22px;padding:4px 6px;box-shadow:0 1px 3px #0002;display:flex;align-items:flex-end;gap:2px;min-width:0}
.hpm-in textarea{flex:1;border:0;outline:0;resize:none;font-size:15px;padding:8px 4px;max-height:120px;min-height:38px;background:none;font-family:inherit;color:#13202c;min-width:0}
.hpm-in .tb{border:0;background:none;font-size:18px;width:34px;height:38px;border-radius:50%;color:#46525e;flex:none}
.hpm-in .tb.on{background:#fde8e6;color:#b42318}
.hpm-in .sd{width:44px;height:44px;border-radius:50%;border:0;background:linear-gradient(135deg,#1f6b4f,#5cc49a);color:#fff;font-size:17px;flex:none;box-shadow:0 3px 8px #1f6b4f55}
.hpm-ro{padding:12px;text-align:center;font-size:13px;color:#7a8692;background:#fff;border-top:1px solid #e3e8ee;flex:none}
.hpm-sheet{position:fixed;inset:0;z-index:2147483100;direction:ltr;text-align:left;font-family:HPJ,"Segoe UI",Roboto,Arial,sans-serif;color:#13202c;background:#0007;display:flex;align-items:flex-end;justify-content:center}
.hpm-sheet>div{background:#fff;width:100%;max-width:520px;border-radius:22px 22px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom));max-height:86vh;overflow-y:auto}
@media(min-width:1000px){.hpm-sheet{align-items:center}.hpm-sheet>div{border-radius:18px}}
.hpm-sheet h3{margin:0 0 4px;font-size:18px}
.hpm-sheet p.s{margin:0 0 12px;font-size:12.5px;color:#6b7783}
.hpm-act{display:block;width:100%;text-align:left;border:0;background:none;padding:12px 6px;font-size:15px;border-bottom:1px solid #eef1f4;color:#13202c}
.hpm-act:last-child{border-bottom:0}.hpm-act.red{color:#b42318}
.hpm-emo{display:flex;gap:6px;justify-content:space-between;padding:4px 0 10px;border-bottom:1px solid #eef1f4}
.hpm-emo button{border:0;background:#f4f6f9;border-radius:50%;width:42px;height:42px;font-size:21px}
.hpm-inp{width:100%;border:2px solid #1c5d93;border-radius:12px;padding:11px 12px;font-size:16px;outline:0;font-family:inherit}
.hpm-btns{display:flex;gap:10px;margin-top:14px}
.hpm-btns button{flex:1;padding:11px;border-radius:12px;font-weight:700;font-size:14px;border:0}
.hpm-save{background:linear-gradient(135deg,#1f6b4f,#5cc49a);color:#fff}.hpm-cn{background:#eef2f6;color:#46525e}
.hpm-grp{background:#fff;margin:0 10px;border-radius:14px;overflow:hidden;box-shadow:0 1px 3px #0001}
.hpm-it{display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid #eef1f4;font-size:14px;width:100%;background:none;border-left:0;border-right:0;border-top:0;text-align:left;color:#13202c}
.hpm-it:last-child{border-bottom:0}
.hpm-it .ic{width:30px;height:30px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:15px;flex:none;background:#eef2f6}
.hpm-it small{display:block;font-size:11.5px;color:#7a8692}
.hpm-it .r{margin-left:auto;font-size:12.5px;color:#7a8692;text-align:right;flex:none}
.hpm-it .mid{min-width:0;flex:1}
.hpm-sw{margin-left:auto;width:42px;height:24px;border-radius:12px;background:#cfd8e2;position:relative;flex:none;border:0;padding:0}
.hpm-sw::after{content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .15s}
.hpm-sw.on{background:#1f6b4f}.hpm-sw.on::after{left:21px}
.hpm-ck{margin-left:auto;width:22px;height:22px;border-radius:50%;border:2px solid #cfd8e2;flex:none;display:flex;align-items:center;justify-content:center;font-size:13px;color:#fff}
.hpm-ck.on{background:#1f6b4f;border-color:#1f6b4f}
.hpm-chips{background:#fff;padding:6px 10px;border-bottom:1px solid #eef1f4;min-height:44px;flex:none}
.hpm-chip{display:inline-flex;align-items:center;gap:5px;background:#dce9f5;color:#1c5d93;border-radius:16px;padding:3px 9px 3px 3px;font-size:12px;font-weight:600;margin:3px;border:0}
.hpm-chip .hpm-av{width:22px;height:22px;font-size:11px}
.hpm-ga{width:84px;height:84px;border-radius:50%;margin:16px auto 6px;display:flex;align-items:center;justify-content:center;font-size:34px;color:#fff;background-size:cover;background-position:center;cursor:pointer;position:relative}
.hpm-ga .cam{position:absolute;right:-2px;bottom:-2px;background:#fff;border-radius:50%;width:28px;height:28px;font-size:14px;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px #0003}
.hpm-cl{display:flex;gap:8px;justify-content:center;margin:6px 0 10px}
.hpm-cl button{width:26px;height:26px;border-radius:50%;border:0}
.hpm-cl button.on{outline:3px solid #0003;outline-offset:2px}
.hpm-emj{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:0 0 8px}
.hpm-emj button{border:0;background:#f4f6f9;border-radius:10px;width:36px;height:36px;font-size:18px}
.hpm-emj button.on{background:#dce9f5}
.hpm-pr{background:#fff;margin:12px 10px 4px;border-radius:16px;padding:14px;display:flex;align-items:center;gap:12px;box-shadow:0 1px 3px #0001;width:calc(100% - 20px);border:0;text-align:left;color:inherit}
.hpm-pr .hpm-av{width:56px;height:56px;font-size:21px}
.hpm-toast{direction:ltr;position:fixed;left:10px;right:10px;margin:0 auto;width:auto;max-width:520px;box-sizing:border-box;top:calc(10px + env(safe-area-inset-top));z-index:2147483200;background:#13202c;color:#fff;border-radius:14px;padding:10px 14px;font:14px HPJ,"Segoe UI",Roboto,Arial,sans-serif;box-shadow:0 8px 24px #0005;display:flex;gap:10px;align-items:center;cursor:pointer;animation:hpmTd .25s ease-out}
.hpm-toast .tx{min-width:0;flex:1;line-height:1.6}.hpm-toast .tx b,.hpm-toast .tx span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:start}.hpm-toast .tx span{opacity:.92;font-size:14px}
@keyframes hpmTd{from{transform:translateY(-120%)}to{transform:none}}
.hpm-toast.u{background:#b42318}
.hpm-toast .ur{font-family:"Jameel Noori","Noto Nastaliq Urdu",serif;font-size:17px;line-height:1.7}.hpm-toast .tx span.ur{font-size:16px}
.hpm-ip{padding:14px 12px;font-size:12.5px;color:#46525e;overflow-y:auto;width:100%}
.hpm-ip h4{margin:12px 0 6px;font-size:13px;color:#13202c}
.hpm-ip .mb{display:flex;align-items:center;gap:8px;margin:6px 0}
.hpm-ip .mb .hpm-av{width:30px;height:30px;font-size:12px}
.hpm-ip .pi{background:#f4f6f9;border-radius:10px;padding:7px 9px;margin-top:6px;cursor:pointer}
.hpm-menu{position:absolute;right:12px;top:calc(54px + env(safe-area-inset-top));background:#fff;border-radius:12px;box-shadow:0 8px 24px #0004;min-width:200px;z-index:10;overflow:hidden;color:#13202c}
.hpm-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:11px 14px;font-size:14px;border-bottom:1px solid #eef1f4}
.hpm-menu button:last-child{border-bottom:0}
.hpm-menu small{display:block;color:#7a8692;font-size:11.5px}
`;function Pe(l,f="",y){let w=g.prof[l]||{},b=w.name||"?",S=(w.dp?`background-image:url(${w.dp});`:`background:linear-gradient(135deg,${Y(l)},${Y(l)}bb);`)+(y?`width:${y}px;height:${y}px;font-size:${Math.round(y*.4)}px;`:"");return`<div class="hpm-av ${ur(l)&&l!==g.me.uid?"on":""} ${f}" style="${S}">${w.dp?"":u((b.trim()[0]||"?").toUpperCase())}</div>`}function en(l,f){return l.kind==="dm"?Pe(En(l),"",f):`<div class="hpm-av" style="${(l.dp?`background-image:url(${l.dp});`:`background:linear-gradient(135deg,${l.col||(l.kind==="all"?"#6b4fa8":"#1f6b4f")},${l.col||(l.kind==="all"?"#6b4fa8":"#1f6b4f")}bb);`)+(f?`width:${f}px;height:${f}px;font-size:${Math.round(f*.42)}px;`:"")}">${l.dp?"":u(l.emo||(l.kind==="all"?"\u{1F4E2}":"\u{1F465}"))}</div>`}let ut=l=>{let f=Je(l);return f?`<span class="hpm-tag t-${f}">${se[f]}</span>`:""},En=l=>(l.members||[]).find(f=>f!==g.me.uid)||g.me.uid;function qe(l){return l.kind==="dm"?A(En(l)):l.kind==="all"?"All Farms":l.kind==="farm"?g.farms[l.farm]&&g.farms[l.farm].name||l.name||"Farm group":l.name||"Group"}function we(l){let f=Object.values(g.prof);return l.kind==="farm"?f.filter(y=>y.role==="main"||y.farm===l.farm).map(y=>y.uid):l.kind==="all"?f.filter(y=>y.role==="main"||y.role==="farm").map(y=>y.uid):(l.members||[]).slice()}let lr=l=>g.me.role==="main"||l.kind==="grp"&&(l.admins||[]).includes(g.me.uid),tn=l=>!l.ao||lr(l),ia=l=>g.me.role==="main"||l.kind==="grp"&&(l.pa===!1||lr(l)),lt=l=>Math.max(0,(l.cnt||0)-((l.rc||{})[g.me.uid]||0)),nn=l=>(l.ua||0)>((l.rd||{})[g.me.uid]||0)&&l.uby&&l.uby!==g.me.uid,rn=l=>T.mute.includes(l);function sn(l){if(!l||l.uid===g.me.uid)return!1;let f=g.me.role,y=g.cfg.ff!==!1,w=g.cfg.fs!==!1;return f==="main"?!0:f==="farm"?l.role==="main"||l.role==="farm"&&y||l.role==="sup"&&l.farm===g.me.farm&&w:f==="sup"?l.role==="main"||l.role==="farm"&&l.farm===g.me.farm&&w:!1}let hr=()=>g.me.role==="main"||g.cfg.grp===!0,Ze=null;function Tn(l){if(T.sound!=="off")try{Ze=Ze||new(window.AudioContext||window.webkitAudioContext);let f=l?[[880,0],[660,.18],[880,.36],[660,.54]]:T.sound==="soft"?[[660,0]]:[[740,0],[988,.12]];for(let[y,w]of f){let b=Ze.createOscillator(),S=Ze.createGain();b.frequency.value=y,b.type="sine",S.gain.setValueAtTime(1e-4,Ze.currentTime+w),S.gain.exponentialRampToValueAtTime(l?.5:T.sound==="soft"?.12:.25,Ze.currentTime+w+.02),S.gain.exponentialRampToValueAtTime(1e-4,Ze.currentTime+w+.16),b.connect(S),S.connect(Ze.destination),b.start(Ze.currentTime+w),b.stop(Ze.currentTime+w+.18)}navigator.vibrate&&navigator.vibrate(l?[200,100,200,100,300]:120)}catch{}}function dr(l,f){if(ie&&!ie.hidden)return;document.querySelectorAll(".hpm-toast").forEach(N=>N.remove());let y=document.createElement("div");y.className="hpm-toast"+(f.k==="urg"?" u":"");let w=l.kind==="dm"||!g.prof[f.by]?"":I(f)+": ",b=l.kind==="dm"?I(f):qe(l),S=(f.k==="urg"?"\u26A0 ":"")+w+(f.t||"").slice(0,80),C=N=>/[\u0600-\u06FF]/.test(N)?' class="ur"':"";y.innerHTML=`${en(l,36)}<div class="tx"><b dir="auto"${C(b)}>${u(b)}</b><span dir="auto"${C(S)}>${u(S)}</span></div>`,y.onclick=()=>{y.remove(),Ft(l.id)},document.body.appendChild(y),setTimeout(()=>y.remove(),f.k==="urg"?9e3:5e3)}let ni='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/></svg>',ne=null,Ne=null,sa='<span class="lgw"><img src="img/logo-192.png" alt=""><svg viewBox="0 0 40 36"><path d="M20 2C10 2 2 8.6 2 16.6c0 4.4 2.4 8.3 6.2 11L6.6 34l8.4-4.2c1.6.4 3.3.6 5 .6 10 0 18-6.6 18-14.8S30 2 20 2z" fill="#3fa57c" stroke="#fff" stroke-width="3"/><circle cx="12" cy="16.5" r="2.6" fill="#fff"/><circle cx="20" cy="16.5" r="2.6" fill="#fff"/><circle cx="28" cy="16.5" r="2.6" fill="#fff"/></svg></span>';function fr(){let l=document.getElementById("hpmDiag");if(l){l.remove();return}l=document.createElement("div"),l.id="hpmDiag",l.style.cssText="position:fixed;left:10px;right:10px;top:70px;z-index:2147483600;background:#fff;color:#17324d;border:2px solid #17324d;border-radius:14px;padding:14px;font:13px/1.5 monospace;direction:ltr;white-space:pre-wrap;box-shadow:0 8px 30px #0005",l.textContent=`Messenger check (photo this)
`+(Mt.st.join(`
`)||"-")+`
user: `+(t.currentUser?t.currentUser.uid.slice(0,6):"none")+`
online: `+navigator.onLine,l.onclick=()=>l.remove(),document.body.appendChild(l)}setTimeout(()=>{g.me||(g.dgOnly=1,Me("no-me"),setInterval(An,700),An())},25e3);function An(){if(!g.me&&!g.dgOnly)return;if(!ne){ne=document.createElement("button"),ne.id="hpmBtn",ne.type="button",ne.title="Messages",ne.innerHTML=sa+"<b></b>",ne.onclick=()=>g.me?Ft():fr();let b=0;ne.addEventListener("touchstart",()=>{b=setTimeout(()=>{b=-1,fr()},900)},{passive:!0}),ne.addEventListener("touchend",S=>{b===-1&&S.preventDefault(),clearTimeout(b),b=0}),ne.addEventListener("contextmenu",S=>{S.preventDefault(),"ontouchstart"in window||fr()})}let l=re()?null:[...document.querySelectorAll(".dr2hd")].find(b=>b.getClientRects().length);if(l){let b=l.querySelector(".lg"),S=l.querySelector(".hpm-stk");if(S||(S=document.createElement("div"),S.className="hpm-stk",(b||l.lastChild).before(S)),ne.classList.remove("lgx"),ne.parentElement!==S&&(ne.removeAttribute("style"),ne.classList.remove("fl"),S.prepend(ne)),b){let N=getComputedStyle(b),L=b.getBoundingClientRect();L.width&&(S.style.width=L.width+"px",S.style.height=L.height+"px",S.style.borderRadius=N.borderRadius)}l.classList.add("hpm-mv");let C=document.querySelector("#histSec>.histhd");if(C){let N=C.querySelector(".hpm-fd");N||(N=document.createElement("div"),N.className="hpm-fd",N.innerHTML='<button type="button" data-o="dr2Fl"><span class="ur">\u0641\u0644\u0627\u06A9</span> <b></b> \u25BE</button><button type="button" data-o="dr2Dy"><b></b> \u25BE</button>',N.onclick=L=>{let W=L.target.closest("[data-o]"),H=W&&document.getElementById(W.dataset.o);H&&H.click()},C.appendChild(N));for(let L of N.querySelectorAll("[data-o]")){let W=document.getElementById(L.dataset.o),H=W&&W.querySelector(".n");L.querySelector("b").textContent=H?H.textContent:"",L.hidden=!W}}return It()}let f=re()?null:document.getElementById("hpLogoBtn");if(f&&f.getClientRects().length&&document.body.classList.contains("nobar")){ne.nextElementSibling!==f&&(ne.removeAttribute("style"),ne.classList.remove("fl"),ne.classList.add("lgx"),f.before(ne));let b=getComputedStyle(f),S=f.getBoundingClientRect();return S.width&&(ne.style.width=S.width+"px",ne.style.height=S.height+"px",ne.style.borderRadius=b.borderRadius,ne.style.alignSelf=b.alignSelf),It()}ne.classList.remove("lgx");let w=["#hpMenu","#umenu",".dr2hd .mn"].map(b=>[...document.querySelectorAll(b)].find(S=>S.offsetParent)).filter(Boolean)[0];if(w){if(ne.nextElementSibling!==w||ne.classList.contains("fl")){ne.classList.remove("fl"),w.parentElement.insertBefore(ne,w);let b=getComputedStyle(w);for(let C of["width","height"])ne.style[C]=b[C];let S=parseFloat(getComputedStyle(w.parentElement).columnGap)||0;ne.style.margin=S?"0":"0 4px"}}else(!ne.classList.contains("fl")||!ne.parentElement)&&(ne.removeAttribute("style"),ne.classList.add("fl"),document.body.appendChild(ne));if(re()){let b=[document.querySelector("nav.tabs.topnav"),document.querySelector("#dkNav")].find(S=>S&&S.getClientRects().length);if(b&&(!Ne||Ne.parentElement!==b)){let S=[...b.querySelectorAll("button,a")].filter(C=>C.getClientRects().length&&!C.classList.contains("hpm-side")).pop();if(S){Ne=S.cloneNode(!0),Ne.removeAttribute("id"),Ne.removeAttribute("href"),Ne.classList.remove("on","active","sel"),Ne.removeAttribute("aria-current"),Ne.classList.add("hpm-side");let C=Ne.querySelector("svg");C&&(C.outerHTML=ni);let N=W=>{for(let H of[...W.childNodes]){if(H.nodeType===3&&H.textContent.trim())return H.textContent="Messages",!0;if(H.nodeType===1&&H.tagName!=="svg"&&N(H))return!0}return!1};N(Ne)||Ne.append("Messages");let L=document.createElement("span");L.className="hpm-nb",(Ne.querySelector("svg")||Ne).parentElement.appendChild(L),Ne.onclick=W=>{W.preventDefault(),W.stopPropagation(),Ft()},S.after(Ne)}}}It()}function It(){if(!g.me)return;let l=Object.values(g.chats).reduce((w,b)=>w+(rn(b.id)?0:lt(b)),0),f=l?l>99?"99+":String(l):"";ne&&(ne.querySelector("b").textContent=f),document.querySelectorAll(".hpm-nb").forEach(w=>w.textContent=f);let y=V("#hpm .hpm-hero .n");y&&(y.textContent=l?l+" new":"")}let on=!1,Mt={t0:Date.now(),st:[]},Me=(l,f)=>{try{Mt.st.push(l+(f?":"+String(f&&(f.code||f.message)||f).slice(0,80):"")+"@"+Math.round((Date.now()-Mt.t0)/1e3)),Mt.st=Mt.st.slice(-25),localStorage.setItem("hp-msg-diag",Mt.st.join(" | "))}catch{}},Sn=(l,f,y)=>Promise.race([l,new Promise(w=>setTimeout(()=>{Me("slow-"+y),w(null)},f))]);window.hpMsgDiag=()=>Mt.st.join(`
`),Me("load"),rc(t,async l=>{Me(l?"auth-user":"auth-none"),!(!l||on)&&(on=!0,Ce(l))},l=>Me("auth-err",l));let pr=0;function Ce(l){mr(l).then(()=>Me("ready"),f=>{Me("fail",f),console.warn("msg",f),!g.me&&(on=!1,clearTimeout(pr),pr=setTimeout(Oe,15e3))})}function Oe(){let l=t.currentUser;on||!l||(on=!0,Ce(l))}addEventListener("online",()=>setTimeout(Oe,1500));async function mr(l){let f=null,y=null,w=!1;if(l.email===i)f="main",w=!0;else{let N="hp-msg-me-"+l.uid,L=a.get(N,null),W=Lt(ee(r,"users",l.uid)).catch(fe=>(Me("user-doc",fe),null));L&&["main","farm","sup"].includes(L.role)&&W.then(fe=>{let Be=fe&&fe.exists()?fe.data():null;Be&&Be.active!==!1?a.set(N,{role:Be.role==="server"?"main":Be.role,farm:Be.farm||null,srv:Be.role==="server"}):fe&&a.set(N,null)});let H=L&&["main","farm","sup"].includes(L.role)?null:await Sn(W,12e3,"user"),j=H&&H.exists()?H.data():null;if(j&&j.active!==!1)f=j.role==="server"?"main":j.role,y=j.farm||null,w=j.role==="server",a.set(N,{role:f,farm:y,srv:w});else if(!H&&L)f=L.role,y=L.farm,w=!!L.srv,Me("role-cached");else{if(!H&&!o(l.email))throw new Error("user-doc-wait");o(l.email)&&(f="main")}}if(Me("role-"+f+(w?"-srv":"")),!["main","farm","sup"].includes(f))return;if(g.me={uid:l.uid,role:f,farm:y,email:l.email,srv:w},setInterval(An,700),An(),ii(),w&&document.documentElement.classList.add("hpm-srv"),f==="main")wt(st(r,"farms"),N=>{N.docs.forEach(L=>g.farms[L.id]={name:(L.data()||{}).name||L.id}),xn(),Ae()},()=>{});else{let N=await Sn(Lt(ee(r,"farms",y)).catch(L=>(Me("farm-doc",L),null)),1e4,"farm");g.farms[y]={name:N&&N.exists()&&N.data().name||y}}let b=N=>{N.docs.forEach(L=>g.prof[L.id]={uid:L.id,...L.data()}),Ae()};f==="sup"?(wt(In(st(r,"mprof"),or("farm","==",y)),b,()=>{}),wt(In(st(r,"mprof"),or("role","==","main")),b,()=>{})):wt(st(r,"mprof"),b,()=>{}),wt(ee(r,"mcfg","main"),N=>{g.cfg=N.exists()?N.data():{},Ae()},()=>{}),await Sn(ls().catch(N=>Me("me",N)),1e4,"me"),Me("me-ok"),f==="main"&&hs();let S=N=>{N.docChanges?N.docChanges().forEach(L=>{L.type==="removed"?delete g.chats[L.doc.id]:an({id:L.doc.id,...L.doc.data()})}):N.exists()&&an({id:N.id,...N.data()}),ds()};wt(In(st(r,"mchats"),or("members","array-contains",l.uid)),S,()=>{}),f==="main"?wt(In(st(r,"mchats"),or("kind","in",["farm","all","grp"])),S,()=>{}):(wt(ee(r,"mchats","farm_"+y),S,()=>{}),f==="farm"&&wt(ee(r,"mchats","all"),S,()=>{})),xn();let C=()=>{document.hidden||g.me.srv||Ie(ee(r,"mprof",l.uid),{seen:Date.now()}).catch(()=>{})};setInterval(C,6e4),document.addEventListener("visibilitychange",C),gr(),addEventListener("online",gr),f==="main"&&setTimeout(ft,2e4)}async function ls(){let l=ee(r,"mprof",g.me.uid);if(g.me.srv)return delete g.prof[g.me.uid],us(l).catch(()=>{});let f=await Lt(l).catch(()=>null);if(f&&f.exists())return g.prof[g.me.uid]={uid:g.me.uid,...f.data()},Ie(l,{seen:Date.now()}).catch(()=>{});let y=g.me.role==="farm"?(g.farms[g.me.farm]||{}).name:"";if(!y){let b=await Lt(ee(r,"users",g.me.uid)).catch(()=>null),S=b&&b.exists()?b.data():{};y=S.name||S.username||(g.me.role==="main"?"Main":"Supervisor")}let w={name:String(y).slice(0,25),role:g.me.role,seen:Date.now(),at:Date.now()};g.me.farm&&(w.farm=g.me.farm),await cr(l,w).catch(b=>console.warn("prof",b)),g.prof[g.me.uid]={uid:g.me.uid,...w}}async function hs(){try{let[l,f]=await Promise.all([ar(st(r,"users")),ar(st(r,"farms"))]),y={};f.docs.forEach(w=>y[w.id]=(w.data()||{}).name||w.id);for(let w of l.docs){let b=w.data()||{};if(b.role==="server"){delete g.prof[w.id],await us(ee(r,"mprof",w.id)).catch(()=>{});continue}if(b.active===!1||g.prof[w.id])continue;let S=b.role==="server"?"main":b.role;if(!["main","farm","sup"].includes(S))continue;let C={name:String(S==="farm"?y[b.farm]||b.username:b.name||b.username||"Main").slice(0,25),role:S,seen:0,at:Date.now()};b.farm&&S!=="main"&&(C.farm=b.farm),await cr(ee(r,"mprof",w.id),C).catch(()=>{})}}catch{}}async function xn(){if(!g.me||g.me.srv)return;let l=[];g.me.role==="main"?(Object.keys(g.farms).forEach(f=>l.push(["farm_"+f,{kind:"farm",farm:f}])),l.push(["all",{kind:"all"}])):(l.push(["farm_"+g.me.farm,{kind:"farm",farm:g.me.farm}]),g.me.role==="farm"&&l.push(["all",{kind:"all"}]));for(let[f,y]of l)if(!(g.chats[f]||xn[f])){xn[f]=1;try{(await Lt(ee(r,"mchats",f))).exists()||await cr(ee(r,"mchats",f),{...y,cnt:0,at:Date.now(),...f==="all"?{ao:g.cfg.allMain===!0}:{}})}catch{xn[f]=0}}}function an(l){let f=g.chats[l.id];if(g.chats[l.id]=l,g.firstChats||!f)return;let y=l.last||{},w=f.last||{};if(y.by&&y.by!==g.me.uid&&_(y.at)!==_(w.at)&&(l.cnt||0)>(f.cnt||0)){let b=!V("#hpm").hidden&&g.open===l.id&&!document.hidden;!b&&!rn(l.id)&&T.alerts?(dr(l,y),Tn(y.k==="urg"&&T.urg)):!b&&y.k==="urg"&&T.urg&&(dr(l,y),Tn(!0))}}function ds(){setTimeout(()=>g.firstChats=!1,1500),g.open&&g.chats[g.open]&&bt(),Ae(),It()}let et="hp-msg-out";async function gr(){let l=a.get(et,[]);if(!(!l.length||!navigator.onLine))for(let f of l){try{(await Lt(ee(r,"mchats",f.cid,"m",f.id))).exists()||await fs(f)}catch{continue}a.set(et,a.get(et,[]).filter(y=>y.id!==f.id))}}function fs(l){let f=g.chats[l.cid]||{},y=Bf(r);y.set(ee(r,"mchats",l.cid,"m",l.id),{...l.d,...l.dn?{dn:l.dn}:{},by:g.me.uid,at:_l()});let w={last:{...l.dn?{dn:l.dn}:{},t:(l.d.k==="rep"?"\u{1F4CB} Daily report":l.d.k==="task"?"\u2705 "+l.d.t:l.d.t).slice(0,120),by:g.me.uid,at:_l(),k:l.d.k||"t"},cnt:qf(1),["rc."+g.me.uid]:(f.cnt||0)+1,["rd."+g.me.uid]:Date.now(),["ty."+g.me.uid]:0};return l.d.k==="urg"&&(w.ua=Date.now(),w.uby=g.me.uid),y.update(ee(r,"mchats",l.cid),w),y.commit()}function yr(l,f){let y={cid:l,id:G(),d:f},w=P();w&&(y.dn=w);let b=a.get(et,[]);b.push(y),a.set(et,b),fs(y).then(()=>a.set(et,a.get(et,[]).filter(S=>S.id!==y.id))).catch(S=>{S&&S.code==="permission-denied"&&(a.set(et,a.get(et,[]).filter(C=>C.id!==y.id)),Te("Not allowed to write here."))});try{window.hpPushMsg&&window.hpPushMsg({chat:l,kind:g.chats[l]&&g.chats[l].kind,farm:g.chats[l]&&g.chats[l].farm,to:we(g.chats[l]||{}).filter(S=>S!==g.me.uid),name:A(g.me.uid)+(P()?" \xB7 "+P():""),t:f.t,k:f.k})}catch{}}let ie=null;function ri(){if(ie)return ie;let l=document.createElement("style");return l.textContent=bn,document.head.appendChild(l),ie=document.createElement("div"),ie.id="hpm",ie.hidden=!0,document.body.appendChild(ie),ie.innerHTML='<div class="hpm-pane hpm-l"></div><div class="hpm-pane hpm-c"></div><div class="hpm-pane hpm-i"></div>',addEventListener("resize",()=>{ie.hidden||Ae()}),ie}ri();function Ft(l){g.me&&(ri(),ie.hidden=!1,document.documentElement.style.overflow="hidden",ie.className="fs-"+T.fs,g.me.role!=="main"&&!P()&&!a.get("hp-msg-dnask",!1)&&((g.prof[g.me.uid]||{}).nm||a.get("hp-msg-named",!1))&&(a.set("hp-msg-dnask",!0),setTimeout(Cn,300)),!g.me.srv&&!(g.prof[g.me.uid]||{}).nm&&!a.get("hp-msg-named",!1)&&(a.set("hp-msg-named",!0),setTimeout(()=>Dn(!0),300)),l?vr(l):(g.open=re()?g.open:null,Ae()))}function ht(){ie&&(ie.hidden=!0,document.documentElement.style.overflow="",dt(),g.open=null,ce())}window.hpMsgOpen=Ft;function ii(){let l=()=>document.querySelector(".hpm-sheet")?(ce(),!0):!ie||ie.hidden?!1:g.open&&!re()?(g.open=null,dt(),Ae(),!0):(ht(),!0);setInterval(()=>{let f=window.hpRatesClose;if(f&&f.__m)return;let y=()=>l()||(f?f():!1);y.__m=1,window.hpRatesClose=y},1e3)}function Ae(){!ie||ie.hidden||!g.me||(ie.classList.toggle("chat",!!g.open),ie.classList.toggle("info",!!g.open&&re()),$t(),g.open?(oa(),cn(),br()):V(".hpm-c",ie).innerHTML=re()?'<div class="hpm-empty" style="margin:auto">\u{1F4AC}<br>Choose a chat</div>':"",It())}function Ut(){return Object.values(g.chats).filter(f=>!(f.kind==="farm"&&g.me.role!=="main"&&f.farm!==g.me.farm)).sort((f,y)=>(_((y.last||{}).at)||y.at||0)-(_((f.last||{}).at)||f.at||0))}function _r(l){let f=lt(l),y=nn(l),w=l.last||{},b=w.by&&l.kind!=="dm"?(w.by===g.me.uid?"You":A(w.by).split(" ")[0]+(w.dn?" \xB7 "+w.dn:""))+": ":w.by===g.me.uid?"\u2713 ":"",S=w.k==="urg"?"\u26A0 ":"",C=Object.entries(l.ty||{}).find(([W,H])=>W!==g.me.uid&&Date.now()-H<7e3),N=C?`<span style="color:#1f6b4f;font-style:italic">${u(A(C[0]).split(" ")[0])} typing\u2026</span>`:w.t?u(b+S)+p(w.t):`<span style="opacity:.7">${l.kind==="farm"?"Farm group":l.kind==="all"?"Main + all farms":"No messages yet"}</span>`,L=l.kind==="dm"?ut(En(l)):"";return`<button class="hpm-card ${y?"u":""} ${g.open===l.id?"sel":""}" data-c="${u(l.id)}">${en(l)}<div class="mid"><b>${p(qe(l))}${L}${y?'<span class="hpm-tag t-urg">URGENT</span>':""}</b><p>${N}</p></div><div class="r ${f?"n":""}">${B(w.at||l.at)}${rn(l.id)?" \u{1F515}":""}<br>${f?`<span class="hpm-bd ${y?"red":rn(l.id)?"mu":""}">${f}</span>`:""}</div></button>`}function $t(){let l=V(".hpm-l",ie),f=g.q.trim().toLowerCase(),y=Ut();f&&(y=y.filter(j=>qe(j).toLowerCase().includes(f)||((j.last||{}).t||"").toLowerCase().includes(f))),g.filter==="grp"&&(y=y.filter(j=>j.kind!=="dm")),g.filter==="unr"&&(y=y.filter(j=>lt(j)));let w=y.filter(nn),b=y.filter(j=>!nn(j)&&j.kind!=="dm"),S=y.filter(j=>!nn(j)&&j.kind==="dm"),C=Object.values(g.chats).filter(j=>lt(j)).length,N=Object.values(g.prof).filter(sn).sort((j,fe)=>(fe.seen||0)-(j.seen||0)).slice(0,10),L=document.activeElement&&document.activeElement.id==="hpmQ",W=(V(".hpm-scroll",l)||{}).scrollTop||0;l.innerHTML=`<div class="hpm-hero"><h1>Messages <span class="n"></span><span class="hpm-x"></span><button class="hpm-ib" id="hpmMenuB" title="Menu">\u22EE</button><button class="hpm-ib" id="hpmClose" title="Close">\u2715</button></h1>
    <div class="hpm-srch">\u{1F50D}<input id="hpmQ" placeholder="Search chats\u2026" value="${u(g.q)}"></div></div>
    <div class="hpm-tabs"><button data-f="all" class="${g.filter==="all"?"on":""}">All</button><button data-f="grp" class="${g.filter==="grp"?"on":""}">Groups</button><button data-f="unr" class="${g.filter==="unr"?"on":""}">Unread ${C||""}</button></div>
    <div class="hpm-scroll">
    ${!f&&g.filter==="all"&&N.length?`<div class="hpm-quick">${N.map(j=>`<button class="hpm-qc" data-dm="${u(j.uid)}"><div class="hpm-ring">${Pe(j.uid)}</div><span>${u(j.name.split(" ")[0])}</span></button>`).join("")}</div>`:""}
    ${w.length?`<div class="hpm-sec">URGENT</div>${w.map(_r).join("")}`:""}
    ${b.length?`<div class="hpm-sec">GROUPS</div>${b.map(_r).join("")}`:""}
    ${S.length?`<div class="hpm-sec">CHATS</div>${S.map(_r).join("")}`:""}
    ${y.length?"":`<div class="hpm-empty">${f?"Nothing found":"No chats yet. Tap \u270E to start one."}</div>`}
    </div><button class="hpm-fab" id="hpmNew" title="New chat">\u270E</button>`,V(".hpm-scroll",l).scrollTop=W;let H=V("#hpmQ",l);H.oninput=()=>{g.q=H.value,$t();let j=V("#hpmQ",ie);j.focus(),j.setSelectionRange(j.value.length,j.value.length)},L&&(H.focus(),H.setSelectionRange(H.value.length,H.value.length)),l.querySelectorAll("[data-f]").forEach(j=>j.onclick=()=>{g.filter=j.dataset.f,$t()}),l.querySelectorAll("[data-c]").forEach(j=>j.onclick=()=>vr(j.dataset.c)),l.querySelectorAll("[data-dm]").forEach(j=>j.onclick=()=>De(j.dataset.dm)),V("#hpmClose",l).onclick=ht,V("#hpmNew",l).onclick=Is,V("#hpmMenuB",l).onclick=ps}function ps(l){l.stopPropagation();let f=V(".hpm-l",ie),y=V(".hpm-menu",f);if(y)return y.remove();let w=document.createElement("div");w.className="hpm-menu",w.innerHTML=`${g.me.srv?"":`<button data-a="name">\u{1F464} My name<small>${u(E().name||"")} \u270E</small></button><button data-a="tasks">\u2705 My tasks</button>`}${g.me.role!=="main"?`<button data-a="dn">\u{1F4F1} \u0627\u0633 \u0641\u0648\u0646 \u067E\u0631 \u0646\u0627\u0645<small>${u(P()||"\u2014")} \u270E</small></button>`:""}<button data-a="mute">\u{1F515} Muted chats</button><button data-a="set">\u2699 Settings</button>${g.me.role==="main"&&!g.me.srv?'<button data-a="ctl">\u{1F6E1} Messenger control</button>':""}`,f.appendChild(w);let b=()=>{w.remove(),document.removeEventListener("click",b)};setTimeout(()=>document.addEventListener("click",b),0),w.querySelectorAll("[data-a]").forEach(S=>S.onclick=()=>{b(),{dn:Cn,name:()=>Dn(),tasks:Es,mute:Tr,set:hi,ctl:At}[S.dataset.a]()})}function dt(){g.msgOff&&(g.msgOff(),g.msgOff=null),g.msgs=[],g.reply=null,g.urgNext=!1,g.mq=""}function vr(l){g.chats[l]&&(g.open!==l&&(dt(),g.open=l,g.loaded=!1,g.msgOff=wt(In(st(r,"mchats",l,"m"),Mf("at","desc"),yl(200)),{includeMetadataChanges:!0},f=>{g.msgs=f.docs.map(y=>({id:y.id,pend:y.metadata.hasPendingWrites,...y.data({serverTimestamps:"estimate"})})).reverse(),g.loaded=!0,g.open===l&&(cn(),br(),bt())},()=>{})),ie.hidden=!1,Ae(),bt(),setTimeout(()=>{let f=V("#hpmT");f&&re()&&f.focus()},50))}async function De(l){if(g.me.srv)return;let f=[g.me.uid,l].sort(),y="dm_"+f[0]+"_"+f[1];if(ce(),!g.chats[y])try{(await Lt(ee(r,"mchats",y))).exists()||await cr(ee(r,"mchats",y),{kind:"dm",members:f,cnt:0,at:Date.now()}),g.chats[y]=g.chats[y]||{id:y,kind:"dm",members:f,cnt:0,at:Date.now()}}catch{return Te("Could not start this chat.")}Ft(y)}let si=0;function bt(){let l=g.chats[g.open];if(!l||ie.hidden||document.hidden||!(lt(l)||nn(l)||((l.rd||{})[g.me.uid]||0)<_((l.last||{}).at))||Date.now()-si<1500)return;si=Date.now();let y={["rc."+g.me.uid]:l.cnt||0};!g.me.srv&&(E().rt!==!1||nn(l))&&(y["rd."+g.me.uid]=Date.now()),Ie(ee(r,"mchats",l.id),y).catch(()=>{}),l.rc={...l.rc||{},[g.me.uid]:l.cnt||0},y["rd."+g.me.uid]&&(l.rd={...l.rd||{},[g.me.uid]:y["rd."+g.me.uid]}),It(),$t()}document.addEventListener("visibilitychange",()=>{document.hidden||bt()});function Rn(l){let f=Object.entries(l.ty||{}).filter(([b,S])=>b!==g.me.uid&&Date.now()-S<7e3).map(([b])=>A(b).split(" ")[0]);if(f.length)return`<small class="ty">${u(f.join(", "))} typing\u2026</small>`;if(l.kind==="dm"){let b=En(l),S=g.prof[b]||{};return`<small>${ur(b)?"online":se[S.role]?(S.role==="sup"?"Supervisor":S.role==="farm"?"Farm":"Main")+(S.farm&&S.role==="sup"?" \xB7 "+u((g.farms[S.farm]||{}).name||""):""):""}</small>`}let y=we(l),w=y.filter(b=>b!==g.me.uid&&ur(b)).map(b=>A(b).split(" ")[0]);return`<small>${y.length} members${w.length?" \xB7 "+u(w.slice(0,2).join(", "))+" online":""}</small>`}function oa(){let l=g.chats[g.open];if(!l)return;let f=V(".hpm-c",ie);if(!V(".hpm-top",f)||f.dataset.c!==l.id){f.dataset.c=l.id,f.innerHTML=`<div class="hpm-top"><button class="hpm-ib" id="hpmBack">\u2039</button><span id="hpmAv"></span><div class="tt" id="hpmTT"></div><button class="hpm-ib" id="hpmFind" title="Search">\u{1F50D}</button><button class="hpm-ib" id="hpmCm" title="More">\u22EE</button>${re()?'<button class="hpm-ib" id="hpmClose2" title="Close">\u2715</button>':""}</div>
      <div id="hpmFindBar" hidden style="background:#fff;padding:6px 10px;border-bottom:1px solid #e3e8ee"><input class="hpm-inp" id="hpmMq" placeholder="Search in this chat" style="padding:8px 10px;font-size:14px;border-width:1px"></div>
      <div id="hpmPin"></div><div class="hpm-msgs" id="hpmMsgs"></div><div id="hpmFoot"></div>`,V("#hpmBack",f).onclick=()=>{re()?ht():(g.open=null,dt(),Ae())};let b=V("#hpmClose2",f);b&&(b.onclick=ht),V("#hpmTT",f).onclick=()=>Tt(l.id),V("#hpmCm",f).onclick=()=>ws(l.id),V("#hpmFind",f).onclick=()=>{let S=V("#hpmFindBar",f);S.hidden=!S.hidden,g.mq="",V("#hpmMq",f).value="",S.hidden||V("#hpmMq",f).focus(),cn()},V("#hpmMq",f).oninput=S=>{g.mq=S.target.value.trim().toLowerCase(),cn()},kn()}V("#hpmAv",f).innerHTML=en(l,40),V("#hpmTT",f).innerHTML=`<b>${p(qe(l))}</b>${Rn(l)}`;let y=l.pin&&l.pin.t?l.pin:null;V("#hpmPin",f).innerHTML=y?`<div class="hpm-pin" id="hpmPinB">\u{1F4CC} <b>Pinned:</b> <span>${p(y.t)}</span></div>`:"",y&&(V("#hpmPinB",f).onclick=()=>jt(y.id));let w=!tn(l);w!==!!f.dataset.ro&&(f.dataset.ro=w?"1":"",kn())}function kn(){let l=g.chats[g.open],f=V("#hpmFoot",ie);if(!l||!f)return;if(!tn(l)){f.innerHTML='<div class="hpm-ro">Only admins can send messages here</div>';return}let y=g.me.role==="farm"||g.me.role==="sup";f.innerHTML=`<div id="hpmRbar"></div><div class="hpm-qr">${T.quick.filter(Boolean).map(N=>`<button data-q="${u(N)}">${u(N)}</button>`).join("")}</div>
   <div class="hpm-in"><div class="bx">${y?'<button class="tb" id="hpmRep" title="Send daily report">\u{1F4CB}</button>':""}<button class="tb ${g.urgNext?"on":""}" id="hpmUrg" title="Urgent">\u26A0</button><textarea id="hpmT" rows="1" placeholder="${g.urgNext?"Urgent message\u2026":"Message\u2026"}"></textarea></div><button class="sd" id="hpmSend" title="Send">\u27A4</button></div>`;let w=V("#hpmT",f),b=()=>{w.style.height="auto",w.style.height=Math.min(120,w.scrollHeight)+"px",w.classList.toggle("ur",d.test(w.value)),w.style.direction=d.test(w.value)?"rtl":"ltr"},S=0;w.oninput=()=>{b(),Date.now()-S>5e3&&w.value&&(S=Date.now(),Ie(ee(r,"mchats",l.id),{["ty."+g.me.uid]:Date.now()}).catch(()=>{}))},w.onkeydown=N=>{N.key==="Enter"&&!N.shiftKey&&re()&&T.enter&&(N.preventDefault(),ms())},V("#hpmSend",f).onclick=ms,V("#hpmUrg",f).onclick=()=>{g.urgNext=!g.urgNext;let N=w.value;kn();let L=V("#hpmT");L.value=N,L.focus()};let C=V("#hpmRep",f);C&&(C.onclick=ys),f.querySelectorAll("[data-q]").forEach(N=>N.onclick=()=>{yr(l.id,qt(N.dataset.q)),g.reply=null,Bt()}),Bt()}function qt(l){let f={t:String(l).slice(0,2e3),k:g.urgNext?"urg":"t"};if(g.reply){let y=g.msgs.find(w=>w.id===g.reply);y&&(f.rp={id:y.id,by:y.by,...y.dn?{dn:y.dn}:{},t:(y.k==="rep"?"\u{1F4CB} Daily report":y.t||"").slice(0,100)})}return f}function ms(){let l=g.chats[g.open],f=V("#hpmT");if(!l||!f)return;let y=f.value.trim();y&&(yr(l.id,qt(y)),f.value="",f.style.height="auto",g.reply=null,g.urgNext?(g.urgNext=!1,kn()):Bt(),V("#hpmT").focus())}function Bt(){let l=V("#hpmRbar",ie);if(!l)return;let f=g.reply&&g.msgs.find(y=>y.id===g.reply);l.innerHTML=f?`<div class="hpm-rbar">\u21A9 <span><b>${u(I(f))}</b>: ${u(f.k==="rep"?"\u{1F4CB} Daily report":f.t)}</span><button id="hpmRx">\u2715</button></div>`:"",f&&(V("#hpmRx",l).onclick=()=>{g.reply=null,Bt()})}function Pn(l,f){if(f.by!==g.me.uid)return"";if(f.pend)return'<span class="tk">\u{1F553}</span>';if(E().rt===!1)return'<span class="tk">\u2713</span>';let y=_(f.at),w=we(l).filter(S=>S!==g.me.uid),b=w.filter(S=>((l.rd||{})[S]||0)>=y&&(g.prof[S]||{}).rt!==!1);return`<span class="tk ${w.length&&b.length>=w.length?"rd":""}">${b.length?"\u2713\u2713":"\u2713"}</span>`}function gs(l,f){let y=f.by===g.me.uid&&(f.dn||"")===P(),w=l.kind!=="dm"||!y,b=Object.entries(f.rx||{}).filter(([,H])=>H),S=b.length?`<div class="hpm-rx">${[...new Set(b.map(([,H])=>H))].join("")}${b.length>1?" "+b.length:""}</div>`:"",C=w&&!y?`<div class="w" style="color:${Y(f.by)}">${u(I(f))}${ut(f.by)}</div>`:"",N=`<div class="tm">${f.ed&&!f.del?"edited \xB7 ":""}${x(f.at)}${Pn(l,f)}</div>`;if(f.del)return`<div class="hpm-m ${y?"me":""} del" data-m="${f.id}">${C}\u{1F6AB} This message was deleted${N}</div>`;let L=f.rp?`<div class="hpm-q" data-j="${u(f.rp.id)}"><b>${u(I(f.rp))}</b>: ${u(f.rp.t)}</div>`:"";if(f.k==="rep"&&f.rep){let H=f.rep,j=H.h||[];return`<div class="hpm-rep ${y?"me":""} hpm-m" data-m="${f.id}" style="padding:0">${w&&!y?`<div class="w" style="color:${Y(f.by)};padding:5px 10px 0">${u(I(f))}${ut(f.by)}</div>`:""}<div class="h">\u{1F4CB} Daily Report \xB7 Day ${u(H.day)}<span>${u((g.farms[H.farm]||{}).name||H.fname||"")}</span></div>
      ${j.map(fe=>`${j.length>1?`<div class="hs">House ${u(fe.h)} \xB7 Day ${u(fe.day)}</div>`:""}<div class="g"><div><b>${u(fe.md)}</b>Mortality</div><div><b>${u(fe.fd)}</b>Feed bags</div><div><b>${u(fe.alive)}</b>Birds alive</div><div><b>${u(fe.tm)}</b>Total mortality</div><div><b>${u(fe.w||"\u2014")}</b>Weight kg</div><div><b>${u(fe.store==null?"\u2014":fe.store)}</b>Feed in store</div></div>`).join("")}
      <div class="f"><span>${x(f.at)}${Pn(l,f)}</span><button data-open="${u(H.farm)}">Open report \u203A</button></div>${S}</div>`}if(f.k==="task"){let H=f.tst==="done",j=f.tto===g.me.uid,fe=H?`<span class="hpm-ok">\u2713 Done${f.tdone?" \xB7 "+x(f.tdone):""}</span>`:f.tst==="later"?'<span class="hpm-no">Later</span>':"",Be=j&&!H?`<button class="hpm-ok" data-td="${f.id}">\u2713 Done</button>${f.tst!=="later"?`<button class="hpm-no" data-tl="${f.id}">Later</button>`:""}`:"";return`<div class="hpm-m ${y?"me":""} hpm-task ${H?"done":""} ${b.length?"hasrx":""}" data-m="${f.id}">${C}<div class="th">\u2705 TASK \xB7 for ${u(A(f.tto))}</div>${L}${p(f.t)}<div class="tb">${Be}${fe}</div>${N}${S}</div>`}let W=f.k==="urg"?'<div class="uh">\u26A0 URGENT</div>':"";return`<div class="hpm-m ${y?"me":""} ${f.k==="urg"?"urg":""} ${b.length?"hasrx":""}" data-m="${f.id}">${C}${W}${L}${p(f.t)}${N}${S}</div>`}function cn(){let l=g.chats[g.open],f=V("#hpmMsgs",ie);if(!l||!f)return;let y=f.scrollHeight-f.scrollTop-f.clientHeight<80||!f.dataset.c||f.dataset.c!==l.id,w=g.msgs.slice();a.get(et,[]).filter(N=>N.cid===l.id&&!w.some(L=>L.id===N.id)).forEach(N=>w.push({id:N.id,...N.d,by:g.me.uid,at:Date.now(),pend:!0})),g.mq&&(w=w.filter(N=>(N.t||"").toLowerCase().includes(g.mq)||A(N.by).toLowerCase().includes(g.mq)));let b="",S="";for(let N of w){let L=D(N.at);L!==S&&(b+=`<div class="hpm-day">${F(N.at)}</div>`,S=L),b+=gs(l,N)}Object.entries(l.ty||{}).some(([N,L])=>N!==g.me.uid&&Date.now()-L<7e3)&&(b+='<div class="hpm-typ">\u2022 \u2022 \u2022</div>'),w.length||(b=`<div class="hpm-empty">${g.mq?"Nothing found":g.loaded?"No messages yet. Say salaam \u{1F44B}":"Loading\u2026"}</div>`),f.innerHTML=b,f.dataset.c=l.id,y&&(f.scrollTop=f.scrollHeight),f.querySelectorAll("[data-m]").forEach(N=>Et(N)),f.querySelectorAll("[data-j]").forEach(N=>N.onclick=L=>{L.stopPropagation(),jt(N.dataset.j)}),f.querySelectorAll("[data-td]").forEach(N=>N.onclick=L=>{L.stopPropagation(),Ie(ee(r,"mchats",l.id,"m",N.dataset.td),{tst:"done",tdone:Date.now()}).catch(()=>Te("Could not update"))}),f.querySelectorAll("[data-tl]").forEach(N=>N.onclick=L=>{L.stopPropagation(),Ie(ee(r,"mchats",l.id,"m",N.dataset.tl),{tst:"later"}).catch(()=>{})}),f.querySelectorAll("[data-open]").forEach(N=>N.onclick=L=>{L.stopPropagation(),_s(N.dataset.open)})}function jt(l){let f=V(`#hpmMsgs [data-m="${CSS.escape?CSS.escape(l):l}"]`,ie);f&&(f.scrollIntoView({block:"center",behavior:"smooth"}),f.classList.add("hl"),setTimeout(()=>f.classList.remove("hl"),1600))}function Et(l){let f=null,y=0,w=0,b=0,S=l.dataset.m;l.addEventListener("contextmenu",C=>{C.preventDefault(),vs(S)}),l.addEventListener("touchstart",C=>{let N=C.touches[0];y=N.clientX,w=N.clientY,b=0,f=setTimeout(()=>{f=null,vs(S)},480)},{passive:!0}),l.addEventListener("touchmove",C=>{let N=C.touches[0];b=N.clientX-y,(Math.abs(b)>8||Math.abs(N.clientY-w)>8)&&(clearTimeout(f),f=null),b>0&&Math.abs(N.clientY-w)<30&&(l.style.transform=`translateX(${Math.min(b,70)}px)`)},{passive:!0}),l.addEventListener("touchend",()=>{if(clearTimeout(f),l.style.transform="",b>60){g.reply=S,Bt();let C=V("#hpmT");C&&C.focus()}b=0}),l.addEventListener("dblclick",()=>{if(re()){g.reply=S,Bt();let C=V("#hpmT");C&&C.focus()}})}async function ys(){let l=g.chats[g.open];if(!l)return;let f=g.me.farm;try{let y=(await Lt(ee(r,"farms",f,"config","app"))).data()||{},w=[[1,y.currentFlock],...Object.entries(y.hFlocks||{})].filter(S=>S[1]),b=[];for(let[S,C]of w){let N=(await Lt(ee(r,"farms",f,"flocks",C))).data()||{},L=(await ar(st(r,"farms",f,"flocks",C,"days"))).docs.map(me=>me.data()).filter(me=>me&&me.day!=null).sort((me,Fe)=>me.day-Fe.day),W=[];try{W=(await ar(st(r,"farms",f,"flocks",C,"weeks"))).docs.map(me=>me.data()).filter(me=>me&&me.weight).sort((me,Fe)=>(me.week||0)-(Fe.week||0))}catch{}let H=L[L.length-1]||{},j=me=>+me||0,fe=L.reduce((me,Fe)=>me+j(Fe.md)+j(Fe.mn),0),Be=L.reduce((me,Fe)=>me+j(Fe.sold),0),St=j(N.openFeed)+L.reduce((me,Fe)=>me+j(Fe.in)-j(Fe.out),0)+(N.room&&N.room.items,0),Ts=L.reduce((me,Fe)=>me+j(Fe.fd)+j(Fe.fn),0);b.push({h:S,day:H.day||0,md:j(H.md)+j(H.mn),fd:j(H.fd)+j(H.fn),tm:fe.toLocaleString("en-US"),alive:Math.max(0,j(N.placed)-fe-Be).toLocaleString("en-US"),w:W.length?(W[W.length-1].weight/1e3).toFixed(2):"",store:w.length>1?null:Math.round(St-Ts)})}if(!b.length)return Te("No flock found to report.");yr(l.id,{t:"\u{1F4CB} Daily report",k:"rep",rep:{farm:f,fname:(g.farms[f]||{}).name||"",day:b[0].day,h:b}})}catch{Te("Could not read the daily report. Check internet.")}}function _s(l){ht();let f=document.getElementById("navDaily");if(f&&new URLSearchParams(location.search).get("farm")===l)return f.click();g.me.role==="main"&&(location.href="farm.html?farm="+encodeURIComponent(l)+"&ro=1")}function ye(l,f=""){ce();let y=document.createElement("div");return y.className="hpm-sheet "+f,y.innerHTML=`<div>${l}</div>`,y.onclick=w=>{w.target===y&&y.remove()},document.body.appendChild(y),y.firstElementChild}function Cn(){let l=A(g.me.uid),f=ye(`<div class="ur" style="direction:rtl;text-align:right"><h3 class="ur">\u{1F464} \u0622\u067E \u06A9\u0627 \u0646\u0627\u0645\u061F</h3><p class="s ur">\u06CC\u06C1 \u0641\u0648\u0646 \u06A9\u0648\u0646 \u0627\u0633\u062A\u0639\u0645\u0627\u0644 \u06A9\u0631\u062A\u0627 \u06C1\u06D2\u061F \u0622\u067E \u06A9\u0627 \u0646\u0627\u0645 \u0645\u06CC\u0633\u062C \u067E\u0631 ${u(l)} \u06A9\u06D2 \u0633\u0627\u062A\u06BE \u0644\u06A9\u06BE\u0627 \u062C\u0627\u0626\u06D2 \u06AF\u0627\u06D4</p>
    <input class="hpm-inp ur" id="hpmDn" maxlength="20" style="direction:rtl;text-align:right;font-family:'Jameel Noori',serif;font-size:18px" value="${u(P())}">
    <p class="s ur" style="margin-top:8px">\u0645\u06CC\u0633\u062C \u067E\u0631 \u06CC\u0648\u06BA \u0644\u06A9\u06BE\u0627 \u062C\u0627\u0626\u06D2 \u06AF\u0627: <b id="hpmDnP"></b></p>
    <div class="hpm-btns"><button class="hpm-cn ur">\u0628\u0639\u062F \u0645\u06CC\u06BA</button><button class="hpm-save ur">\u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA</button></div></div>`),y=V("#hpmDn",f),w=()=>{V("#hpmDnP",f).textContent=l+(y.value.trim()?" \xB7 "+y.value.trim():"")};y.oninput=w,w(),V(".hpm-cn",f).onclick=ce,V(".hpm-save",f).onclick=()=>{let b=y.value.trim().slice(0,20);b?localStorage.setItem(R,b):localStorage.removeItem(R),ce(),Ae()}}function ce(){document.querySelectorAll(".hpm-sheet").forEach(l=>l.remove())}function Te(l){let f=ye(`<h3>Messages</h3><p class="s" style="font-size:14px">${u(l)}</p><div class="hpm-btns"><button class="hpm-save">OK</button></div>`);V(".hpm-save",f).onclick=ce}function vs(l){let f=g.chats[g.open],y=g.msgs.find(L=>L.id===l);if(!f||!y||y.pend)return;if(g.me.srv){let L=ye('<button class="hpm-act" data-a="copy">\u{1F4CB} Copy text</button>');V("[data-a=copy]",L).onclick=()=>{try{navigator.clipboard.writeText(y.t||"")}catch{}ce()};return}let w=y.by===g.me.uid,b=Date.now()-_(y.at)<14.5*6e4,S=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F64F}","\u2705"],C=ye(`${y.del?"":`<div class="hpm-emo">${S.map(L=>`<button data-e="${L}">${L}</button>`).join("")}</div>`}
    ${y.del?"":'<button class="hpm-act" data-a="rep">\u21A9 Reply</button><button class="hpm-act" data-a="copy">\u{1F4CB} Copy text</button>'}
    ${!y.del&&y.k!=="task"&&y.k!=="rep"?'<button class="hpm-act" data-a="task">\u2705 Make it a task</button>':""}
    ${!y.del&&ia(f)?`<button class="hpm-act" data-a="pin">\u{1F4CC} ${f.pin&&f.pin.id===l?"Unpin":"Pin"}</button>`:""}
    ${f.kind!=="dm"&&w?'<button class="hpm-act" data-a="who">\u{1F441} Read by</button>':""}
    ${w&&b&&!y.del&&y.k!=="rep"?'<button class="hpm-act" data-a="edit">\u270E Edit</button>':""}
    ${!y.del&&(w&&b||g.me.role==="main")?'<button class="hpm-act red" data-a="del">\u{1F5D1} Delete for everyone</button>':""}`);C.querySelectorAll("[data-e]").forEach(L=>L.onclick=()=>{let W=(y.rx||{})[g.me.uid];Ie(ee(r,"mchats",f.id,"m",l),{["rx."+g.me.uid]:W===L.dataset.e?null:L.dataset.e}).catch(()=>{}),ce()});let N={rep:()=>{g.reply=l,ce(),Bt();let L=V("#hpmT");L&&L.focus()},copy:()=>{try{navigator.clipboard.writeText(y.t||"")}catch{}ce()},task:()=>wr(f,L=>{yr(f.id,{t:y.t,k:"task",tto:L,tst:"open",rp:{id:y.id,by:y.by,...y.dn?{dn:y.dn}:{},t:(y.t||"").slice(0,100)}})}),pin:()=>{Ie(ee(r,"mchats",f.id),{pin:f.pin&&f.pin.id===l?null:{id:l,t:(y.t||"").slice(0,120),by:g.me.uid}}).catch(()=>Te("Only admins can pin here.")),ce()},who:()=>{let L=_(y.at),W=we(f).filter(j=>j!==g.me.uid),H=W.filter(j=>((f.rd||{})[j]||0)>=L);ye(`<h3>\u{1F441} Read by</h3><p class="s">${H.length} of ${W.length}</p><div class="hpm-grp" style="margin:0">${W.map(j=>`<div class="hpm-it">${Pe(j,"",32)}<div class="mid">${u(A(j))}${ut(j)}</div><span class="r">${H.includes(j)?"\u2713\u2713 "+x((f.rd||{})[j]):"\u2014"}</span></div>`).join("")}</div>`)},edit:()=>{let L=ye(`<h3>\u270E Edit message</h3><textarea class="hpm-inp" id="hpmEd" rows="3" style="margin-top:8px">${u(y.t)}</textarea><div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save">Save</button></div>`);V(".hpm-cn",L).onclick=ce,V(".hpm-save",L).onclick=()=>{let W=V("#hpmEd",L).value.trim();W&&(Ie(ee(r,"mchats",f.id,"m",l),{t:W.slice(0,2e3),ed:!0}).catch(()=>Te("Too late to edit (15 minutes).")),ce())}},del:()=>{Ie(ee(r,"mchats",f.id,"m",l),w&&b?{del:!0,t:""}:{del:!0,t:""}).catch(()=>Te("Too late to delete (15 minutes).")),ce()}};C.querySelectorAll("[data-a]").forEach(L=>L.onclick=()=>N[L.dataset.a]())}function wr(l,f){let y=we(l).filter(b=>g.prof[b]);ye(`<h3>\u2705 Task for\u2026</h3><p class="s">They will get \u2713 Done / Later buttons.</p><div class="hpm-grp" style="margin:0">${y.map(b=>`<button class="hpm-it" data-u="${u(b)}">${Pe(b,"",32)}<div class="mid">${u(A(b))}${b===g.me.uid?" (you)":""}${ut(b)}</div></button>`).join("")}</div>`).querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>{ce(),f(b.dataset.u)})}function ws(l){let f=g.chats[l];if(!f)return;ye(`<button class="hpm-act" data-a="info">${f.kind==="dm"?"\u{1F464} Contact info":"\u{1F465} Group info"}</button><button class="hpm-act" data-a="mute">${rn(l)?"\u{1F514} Unmute":"\u{1F515} Mute"}</button>${f.pin?'<button class="hpm-act" data-a="pin">\u{1F4CC} Go to pinned</button>':""}`).querySelectorAll("[data-a]").forEach(w=>w.onclick=()=>{ce(),{info:()=>Tt(l),mute:()=>{T.mute=rn(l)?T.mute.filter(b=>b!==l):[...T.mute,l],v(),Ae()},pin:()=>jt(f.pin.id)}[w.dataset.a]()})}function Ir(l,f){let y=we(l),w=lr(l),b=l.kind==="farm"||l.kind==="all";if(l.kind==="dm"){let C=En(l),N=g.prof[C]||{};return`<div style="text-align:center">${Pe(C,"",84).replace('class="hpm-av','style="margin:16px auto 6px" class="hpm-av')}</div><div style="text-align:center;font-size:18px;font-weight:700">${p(N.name)}${ut(C)}</div><div style="text-align:center;font-size:12.5px;color:#7a8692;margin-bottom:10px">${ur(C)?"online":N.seen&&Zt(N)?"last seen "+F(N.seen)+" "+x(N.seen):""}</div>`}let S=g.msgs.filter(C=>C.k==="task"&&C.tst!=="done");return`<div class="hpm-ga" ${w&&l.kind==="grp"?'id="hpmGdp"':""} style="${l.dp?`background-image:url(${l.dp})`:`background:linear-gradient(135deg,${l.col||"#1f6b4f"},${l.col||"#1f6b4f"}bb)`};${f?"width:64px;height:64px;font-size:26px":""}">${l.dp?"":u(l.emo||(l.kind==="all"?"\u{1F4E2}":"\u{1F465}"))}${w&&l.kind==="grp"?'<span class="cam">\u{1F4F7}</span>':""}</div>
   <div style="text-align:center;font-size:17px;font-weight:700">${p(qe(l))}</div>
   <div style="text-align:center;font-size:12px;color:#7a8692;margin-bottom:8px">${b?"Made by app \xB7 can't leave":"Created by "+u(A(l.by))} \xB7 ${y.length} members</div>
   ${w&&l.kind==="grp"&&!f?'<div class="hpm-grp" style="margin-bottom:10px"><button class="hpm-it" data-g="edit"><span class="ic">\u270E</span>Name, colour and settings</button><button class="hpm-it" data-g="add"><span class="ic">\u2795</span>Add members</button></div>':""}
   <div class="hpm-sec" style="padding-left:12px">MEMBERS \xB7 ${y.length}</div><div class="hpm-grp" style="${f?"margin:0":""}">${y.map(C=>`<button class="hpm-it" data-mu="${u(C)}">${Pe(C,"",32)}<div class="mid">${p(A(C))}${C===g.me.uid?" (you)":""}<small>${Je(C)==="sup"?"Supervisor \xB7 "+u((g.farms[(g.prof[C]||{}).farm]||{}).name||""):Je(C)==="farm"?"Farm":"Main"}</small></div>${(l.admins||[]).includes(C)||Je(C)==="main"?'<span class="hpm-tag t-adm">ADMIN</span>':""}</button>`).join("")}</div>
   ${f&&S.length?`<h4>Open tasks</h4>${S.slice(-6).map(C=>`<div class="pi" data-pj="${C.id}">\u2705 ${u((C.t||"").slice(0,60))}<br><small style="color:#7a8692">for ${u(A(C.tto))}</small></div>`).join("")}`:""}
   ${f&&l.pin&&l.pin.t?`<h4>Pinned</h4><div class="pi" data-pj="${u(l.pin.id)}">\u{1F4CC} ${u(l.pin.t.slice(0,80))}</div>`:""}
   ${!f&&l.kind==="grp"?`<div class="hpm-grp" style="margin-top:12px">${y.includes(g.me.uid)?'<button class="hpm-it" data-g="leave" style="color:#b42318">\u{1F6AA} Leave group</button>':""}${g.me.role==="main"||l.by===g.me.uid?'<button class="hpm-it" data-g="del" style="color:#b42318">\u{1F5D1} Delete group</button>':""}</div>`:""}`}function un(l,f){l.querySelectorAll("[data-pj]").forEach(b=>b.onclick=()=>jt(b.dataset.pj)),l.querySelectorAll("[data-mu]").forEach(b=>b.onclick=()=>aa(f,b.dataset.mu));let y=(b,S)=>{let C=l.querySelector(`[data-g="${b}"]`);C&&(C.onclick=S)};y("edit",()=>li(f)),y("add",()=>ci(f)),y("leave",()=>{let b=ye('<h3>Leave this group?</h3><div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save" style="background:#b42318">Leave</button></div>');V(".hpm-cn",b).onclick=ce,V(".hpm-save",b).onclick=async()=>{ce();try{await Ie(ee(r,"mchats",f.id),{members:(f.members||[]).filter(S=>S!==g.me.uid),admins:(f.admins||[]).filter(S=>S!==g.me.uid)}),g.open=null,delete g.chats[f.id],Ae()}catch{Te("Could not leave.")}}}),y("del",()=>{let b=ye('<h3>Delete this group for everyone?</h3><div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save" style="background:#b42318">Delete</button></div>');V(".hpm-cn",b).onclick=ce,V(".hpm-save",b).onclick=async()=>{ce();try{await us(ee(r,"mchats",f.id)),g.open=null,delete g.chats[f.id],dt(),Ae()}catch{Te("Could not delete.")}}});let w=l.querySelector("#hpmGdp");w&&(w.onclick=()=>Er(b=>Ie(ee(r,"mchats",f.id),{dp:b}).catch(()=>Te("Could not save the picture."))))}function Tt(l){let f=g.chats[l];if(!f)return;let y=ye(Ir(f,!1));un(y,f)}function br(){let l=V(".hpm-i",ie),f=g.chats[g.open];!l||!f||!re()||(l.innerHTML=`<div class="hpm-ip">${Ir(f,!0)}</div>`,un(l,f))}function aa(l,f){let y=(l.admins||[]).includes(f),w=lr(l)&&l.kind==="grp"&&f!==g.me.uid;ye(`<div style="display:flex;gap:12px;align-items:center;margin-bottom:8px">${Pe(f,"",48)}<div><b style="font-size:16px">${p(A(f))}</b>${ut(f)}</div></div>
    ${f!==g.me.uid&&sn(g.prof[f])?'<button class="hpm-act" data-a="dm">\u{1F4AC} Message</button>':""}
    ${w&&Je(f)!=="main"?`<button class="hpm-act" data-a="adm">${y?"Remove admin":"\u2B50 Make admin"}</button><button class="hpm-act red" data-a="rm">Remove from group</button>`:""}
    ${g.me.role==="main"&&f!==g.me.uid?'<button class="hpm-act" data-a="nm">\u270E Change name</button>':""}`).querySelectorAll("[data-a]").forEach(S=>S.onclick=()=>{ce(),{dm:()=>De(f),adm:()=>Ie(ee(r,"mchats",l.id),{admins:y?(l.admins||[]).filter(C=>C!==f):[...l.admins||[],f]}).catch(()=>Te("Not allowed.")),rm:()=>Ie(ee(r,"mchats",l.id),{members:(l.members||[]).filter(C=>C!==f),admins:(l.admins||[]).filter(C=>C!==f)}).catch(()=>Te("Not allowed.")),nm:()=>Dn(!1,f)}[S.dataset.a]()})}function oi(l){let f=Object.values(g.prof).filter(l);return[["FARMS","farm"],["SUPERVISORS","sup"],["MAIN","main"]].map(([w,b])=>{let S=f.filter(C=>C.role===b).sort((C,N)=>C.name.localeCompare(N.name));return S.length?`<div class="hpm-sec">${w}</div><div class="hpm-grp">${S.map(C=>`<button class="hpm-it" data-p="${u(C.uid)}">${Pe(C.uid,"",34)}<div class="mid">${p(C.name)}<small>${C.role==="sup"?"Supervisor \xB7 "+u((g.farms[C.farm]||{}).name||""):C.role==="farm"?"Farm":"Main"}</small></div><span class="hpm-ck" data-ck="${u(C.uid)}"></span></button>`).join("")}</div>`:""}).join("")}function Is(){let l=ye(`<h3>\u270E New chat</h3>${hr()?'<div class="hpm-grp" style="margin:8px 0"><button class="hpm-it" id="hpmNG"><span class="ic" style="background:#e1efe8">\u{1F465}</span><b>New group</b></button></div>':""}${oi(sn)}`);l.querySelectorAll(".hpm-ck").forEach(y=>y.remove());let f=V("#hpmNG",l);f&&(f.onclick=()=>ai([])),l.querySelectorAll("[data-p]").forEach(y=>y.onclick=()=>De(y.dataset.p))}function ai(l,f){let w=ye(`<h3>${f?"\u2795 Add members":"\u{1F465} New group"}</h3><p class="s">Choose people</p><div class="hpm-chips" id="hpmChips"></div>${oi(S=>S.uid!==g.me.uid&&(g.me.role!=="sup"||S.role==="main"||S.farm===g.me.farm)&&(!f||!(f.members||[]).includes(S.uid)))}<div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save" id="hpmNx">${f?"Add":"Next \u279C"}</button></div>`),b=()=>{V("#hpmChips",w).innerHTML=l.length?l.map(S=>`<button class="hpm-chip" data-x="${u(S)}">${Pe(S,"",22)}${u(A(S))} \u2715</button>`).join(""):'<span style="color:#9aa4ae;font-size:13px;line-height:32px">Nobody chosen yet</span>',w.querySelectorAll("[data-ck]").forEach(S=>{let C=l.includes(S.dataset.ck);S.classList.toggle("on",C),S.textContent=C?"\u2713":""}),w.querySelectorAll("[data-x]").forEach(S=>S.onclick=()=>{l=l.filter(C=>C!==S.dataset.x),b()})};w.querySelectorAll("[data-p]").forEach(S=>S.onclick=()=>{let C=S.dataset.p;l=l.includes(C)?l.filter(N=>N!==C):[...l,C],b()}),V(".hpm-cn",w).onclick=ce,V("#hpmNx",w).onclick=()=>{l.length&&(f?(Ie(ee(r,"mchats",f.id),{members:[...new Set([...f.members||[],...l])]}).catch(()=>Te("Not allowed.")),ce()):li(null,l))},b()}let ci=l=>ai([],l),ui=["\u{1F465}","\u{1F33E}","\u{1F414}","\u{1F48A}","\u{1F69A}","\u{1F4B0}","\u{1F3E0}","\u2B50","\u{1F4E2}","\u{1F6E0}"];function li(l,f){let y=l&&l.col||$[1],w=l&&l.emo||"\u{1F465}",b=l&&l.dp||"",S=ye(`<h3>${l?"\u270E Group":"\u{1F465} Group name"}</h3><div class="hpm-ga" id="hpmGA"></div>
    <div class="hpm-cl">${$.map(N=>`<button data-col="${N}" style="background:${N}"></button>`).join("")}</div><div class="hpm-emj">${ui.map(N=>`<button data-emo="${N}">${N}</button>`).join("")}</div>
    <input class="hpm-inp" id="hpmGN" maxlength="30" placeholder="Group name" value="${u(l&&l.name||"")}">
    <div class="hpm-sec" style="padding-left:4px">SETTINGS</div><div class="hpm-grp" style="margin:0">
      <div class="hpm-it"><span class="ic">\u270D</span><div class="mid">Only admins can write</div><button class="hpm-sw ${l&&l.ao?"on":""}" id="hpmAO"></button></div>
      <div class="hpm-it"><span class="ic">\u{1F4CC}</span><div class="mid">Only admins can pin</div><button class="hpm-sw ${!l||l.pa!==!1?"on":""}" id="hpmPA"></button></div></div>
    ${f?`<div class="hpm-sec" style="padding-left:4px">MEMBERS \xB7 ${f.length+1}</div><div class="hpm-grp" style="margin:0"><div class="hpm-it">${Pe(g.me.uid,"",30)}<div class="mid">${u(A(g.me.uid))} (you)</div><span class="hpm-tag t-adm">ADMIN</span></div>${f.map(N=>`<div class="hpm-it">${Pe(N,"",30)}<div class="mid">${u(A(N))}</div></div>`).join("")}</div>`:""}
    <div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save">${l?"Save":"\u2713 Create"}</button></div>`),C=()=>{let N=V("#hpmGA",S);N.style.cssText=b?`background-image:url(${b})`:`background:linear-gradient(135deg,${y},${y}bb)`,N.innerHTML=(b?"":w)+'<span class="cam">\u{1F4F7}</span>',S.querySelectorAll("[data-col]").forEach(L=>L.classList.toggle("on",L.dataset.col===y)),S.querySelectorAll("[data-emo]").forEach(L=>L.classList.toggle("on",L.dataset.emo===w))};S.querySelectorAll("[data-col]").forEach(N=>N.onclick=()=>{y=N.dataset.col,b="",C()}),S.querySelectorAll("[data-emo]").forEach(N=>N.onclick=()=>{w=N.dataset.emo,b="",C()}),V("#hpmGA",S).onclick=()=>Er(N=>{b=N,C()}),S.querySelectorAll(".hpm-sw").forEach(N=>N.onclick=()=>N.classList.toggle("on")),V(".hpm-cn",S).onclick=ce,V(".hpm-save",S).onclick=async()=>{let N=V("#hpmGN",S).value.trim();if(!N)return V("#hpmGN",S).focus();let L={name:N.slice(0,30),col:y,emo:w,dp:b,ao:V("#hpmAO",S).classList.contains("on"),pa:V("#hpmPA",S).classList.contains("on")};ce();try{if(l)await Ie(ee(r,"mchats",l.id),L);else{let W="g_"+G();await cr(ee(r,"mchats",W),{...L,kind:"grp",members:[g.me.uid,...f],admins:[g.me.uid],by:g.me.uid,cnt:0,at:Date.now()}),g.chats[W]=g.chats[W]||{id:W,...L,kind:"grp",members:[g.me.uid,...f],admins:[g.me.uid],by:g.me.uid,cnt:0,at:Date.now()},vr(W)}}catch{Te("Could not save the group.")}},C()}function Er(l){let f=document.createElement("input");f.type="file",f.accept="image/*",f.onchange=()=>{let y=f.files&&f.files[0];if(!y)return;let w=new FileReader;w.onload=()=>{let b=new Image;b.onload=()=>{let C=document.createElement("canvas");C.width=C.height=160;let N=C.getContext("2d"),L=Math.min(b.width,b.height);N.drawImage(b,(b.width-L)/2,(b.height-L)/2,L,L,0,0,160,160);let W=.8,H=C.toDataURL("image/jpeg",W);for(;H.length>3e4&&W>.3;)W-=.1,H=C.toDataURL("image/jpeg",W);l(H)},b.src=w.result},w.readAsDataURL(y)},f.click()}function Dn(l,f){f=f||g.me.uid;let y=g.prof[f]||{},w=f===g.me.uid;if(w&&y.lock&&g.me.role!=="main")return Te("Your name was set by Main and can't be changed.");let b=ye(`<h3>\u{1F464} ${w?"My name":"Name"}</h3><p class="s">${l?"Welcome! This is the name everyone in your chats will see. You can change it any time in \u22EE \u2192 My name.":w?"Everyone in your chats will see this name.":"This person's name in all chats."}</p>
    <div style="display:flex;justify-content:center">${w?`<div class="hpm-ga" id="hpmDp" style="${y.dp?`background-image:url(${y.dp})`:`background:linear-gradient(135deg,${Y(f)},${Y(f)}bb)`}">${y.dp?"":u((y.name||"?")[0].toUpperCase())}<span class="cam">\u{1F4F7}</span></div>`:""}</div>
    <input class="hpm-inp" id="hpmNm" maxlength="25" value="${u(y.name||"")}">
    ${!w&&g.me.role==="main"?`<div class="hpm-grp" style="margin:10px 0 0"><div class="hpm-it"><span class="ic">\u{1F512}</span><div class="mid">Lock this name<small>They can't change it themselves</small></div><button class="hpm-sw ${y.lock?"on":""}" id="hpmLk"></button></div>${y.dp?'<button class="hpm-it" id="hpmRmDp" style="color:#b42318"><span class="ic">\u{1F5D1}</span>Remove picture</button>':""}</div>`:""}
    ${w&&y.dp?'<button class="hpm-act red" id="hpmRmDp" style="text-align:center">Remove picture</button>':""}
    <div class="hpm-btns"><button class="hpm-cn">${l?"Later":"Cancel"}</button><button class="hpm-save">Save</button></div>`),S=y.dp||"",C=V("#hpmDp",b);C&&(C.onclick=()=>Er(j=>{S=j,C.style.cssText=`background-image:url(${j})`,C.innerHTML='<span class="cam">\u{1F4F7}</span>'}));let N=V("#hpmRmDp",b);N&&(N.onclick=()=>{S="",N.remove(),C&&(C.style.cssText=`background:linear-gradient(135deg,${Y(f)},${Y(f)}bb)`,C.innerHTML=u((y.name||"?")[0].toUpperCase())+'<span class="cam">\u{1F4F7}</span>')});let L=V("#hpmLk",b);L&&(L.onclick=()=>L.classList.toggle("on"));let W=f===g.me.uid,H=()=>{l&&W&&g.me.role!=="main"&&!P()&&!a.get("hp-msg-dnask",!1)&&(a.set("hp-msg-dnask",!0),setTimeout(Cn,250))};V(".hpm-cn",b).onclick=()=>{l&&W&&Ie(ee(r,"mprof",f),{nm:!0}).catch(()=>{}),ce(),H()},V(".hpm-save",b).onclick=()=>{let j=V("#hpmNm",b).value.trim();if(!j)return V("#hpmNm",b).focus();let fe={name:j.slice(0,25),dp:S};W&&(fe.nm=!0),L&&(fe.lock=L.classList.contains("on")),Ie(ee(r,"mprof",f),fe).catch(()=>Te("Could not save the name.")),g.prof[f]={...y,...fe},ce(),Ae(),H()}}function hi(){let l=E(),f=(b,S)=>`<button class="hpm-sw ${S?"on":""}" id="${b}"></button>`,y=ye(`<h3>\u2699 Settings</h3>
    <button class="hpm-pr" id="hpmMe">${Pe(g.me.uid)}<div><b style="font-size:17px">${p(l.name)}</b>${ut(g.me.uid)}<div style="font-size:12px;color:#6b7783">Tap to change your name or picture</div></div><span style="margin-left:auto;color:#7a8692">\u203A</span></button>
    <div class="hpm-sec">NOTIFICATIONS</div><div class="hpm-grp">
      <div class="hpm-it"><span class="ic">\u{1F514}</span><div class="mid">Message alerts</div>${f("s-al",T.alerts)}</div>
      <div class="hpm-it"><span class="ic" style="background:#fde8e6">\u26A0</span><div class="mid">Urgent alert<small>Loud sound, even in muted chats</small></div>${f("s-ur",T.urg)}</div>
      <button class="hpm-it" id="s-so"><span class="ic">\u{1F3B5}</span><div class="mid">Sound</div><span class="r">${{default:"Default",soft:"Soft",off:"Off"}[T.sound]} \u203A</span></button>
      <button class="hpm-it" id="s-mu"><span class="ic">\u{1F515}</span><div class="mid">Muted chats</div><span class="r">${T.mute.length} \u203A</span></button></div>
    <div class="hpm-sec">CHATS</div><div class="hpm-grp">
      <button class="hpm-it" id="s-qr"><span class="ic">\u26A1</span><div class="mid">Quick replies<small class="ur">${u(T.quick.join(" \xB7 "))}</small></div><span class="r">Edit \u203A</span></button>
      <button class="hpm-it" id="s-fs"><span class="ic">\u{1F520}</span><div class="mid">Text size</div><span class="r">${{s:"Small",m:"Medium",l:"Large"}[T.fs]} \u203A</span></button>
      <div class="hpm-it"><span class="ic">\u21B5</span><div class="mid">Enter key sends<small>Windows</small></div>${f("s-en",T.enter)}</div></div>
    <div class="hpm-sec">PRIVACY</div><div class="hpm-grp">
      <div class="hpm-it"><span class="ic">\u2713\u2713</span><div class="mid">Read ticks (\u2713\u2713)<small>Off: others don't see when you read, and you don't see theirs</small></div>${f("s-rt",l.rt!==!1)}</div>
      <div class="hpm-it"><span class="ic">\u{1F7E2}</span><div class="mid">Show when I'm online</div>${f("s-on",l.on!==!1)}</div></div>`);V("#hpmMe",y).onclick=()=>Dn();let w=(b,S)=>{let C=V("#"+b,y);C.onclick=()=>{C.classList.toggle("on"),S(C.classList.contains("on"))}};w("s-al",b=>{T.alerts=b,v()}),w("s-ur",b=>{T.urg=b,v()}),w("s-en",b=>{T.enter=b,v()}),w("s-rt",b=>Ie(ee(r,"mprof",g.me.uid),{rt:b}).then(()=>{g.prof[g.me.uid].rt=b,Ae()}).catch(()=>{})),w("s-on",b=>Ie(ee(r,"mprof",g.me.uid),{on:b}).catch(()=>{})),V("#s-so",y).onclick=()=>{T.sound={default:"soft",soft:"off",off:"default"}[T.sound],v(),Tn(!1),hi()},V("#s-fs",y).onclick=()=>{T.fs={s:"m",m:"l",l:"s"}[T.fs],v(),ie.className="fs-"+T.fs,hi()},V("#s-mu",y).onclick=Tr,V("#s-qr",y).onclick=bs}function Tr(){let l=T.mute.filter(y=>g.chats[y]);ye(`<h3>\u{1F515} Muted chats</h3><p class="s">No sound or pop-up for these chats (urgent messages still alert).</p>${l.length?`<div class="hpm-grp" style="margin:0">${l.map(y=>`<div class="hpm-it">${en(g.chats[y],32)}<div class="mid">${p(qe(g.chats[y]))}</div><button class="hpm-no" style="border:0;border-radius:10px;padding:5px 10px" data-um="${u(y)}">Unmute</button></div>`).join("")}</div>`:'<div class="hpm-empty">No muted chats. Open a chat \u2192 \u22EE \u2192 Mute.</div>'}`).querySelectorAll("[data-um]").forEach(y=>y.onclick=()=>{T.mute=T.mute.filter(w=>w!==y.dataset.um),v(),Tr(),Ae()})}function bs(){let l=ye(`<h3>\u26A1 Quick replies</h3><p class="s">One tap sends these. Up to 6.</p>${[0,1,2,3,4,5].map(f=>`<input class="hpm-inp ur" style="margin-bottom:8px;border-width:1px;font-family:'Jameel Noori','Noto Nastaliq Urdu',serif;direction:rtl" maxlength="40" data-qi="${f}" value="${u(T.quick[f]||"")}">`).join("")}<div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save">Save</button></div>`);V(".hpm-cn",l).onclick=ce,V(".hpm-save",l).onclick=()=>{T.quick=[...l.querySelectorAll("[data-qi]")].map(f=>f.value.trim()).filter(Boolean),v(),ce(),kn()}}async function Es(){let l=ye('<h3>\u2705 My tasks</h3><div class="hpm-empty">Loading\u2026</div>');try{let y=(await ar(In(xf(r,"m"),or("tto","==",g.me.uid)))).docs.map(w=>({id:w.id,cid:w.ref.parent.parent.id,...w.data()})).filter(w=>!w.del).sort((w,b)=>(w.tst==="done")-(b.tst==="done")||_(b.at)-_(w.at));l.innerHTML=`<h3>\u2705 My tasks</h3><p class="s">${y.filter(w=>w.tst!=="done").length} open</p>${y.length?`<div class="hpm-grp" style="margin:0">${y.slice(0,50).map(w=>`<div class="hpm-it" style="${w.tst==="done"?"opacity:.6":""}"><div class="mid" data-go="${u(w.cid)}" style="cursor:pointer">${p(w.t)}<small>${u(g.chats[w.cid]?qe(g.chats[w.cid]):"")} \xB7 from ${u(A(w.by))} \xB7 ${F(w.at)}</small></div>${w.tst==="done"?'<span class="hpm-ok" style="border-radius:10px;padding:4px 9px;font-size:12px">\u2713 Done</span>':`<button class="hpm-ok" style="border:0;border-radius:10px;padding:5px 10px;font-weight:700" data-dn="${u(w.cid+"/"+w.id)}">\u2713 Done</button>`}</div>`).join("")}</div>`:'<div class="hpm-empty">No tasks for you \u{1F44D}</div>'}`,l.querySelectorAll("[data-go]").forEach(w=>w.onclick=()=>{ce(),Ft(w.dataset.go)}),l.querySelectorAll("[data-dn]").forEach(w=>w.onclick=()=>{let[b,S]=w.dataset.dn.split("/");Ie(ee(r,"mchats",b,"m",S),{tst:"done",tdone:Date.now()}).then(Es).catch(()=>{})})}catch{l.innerHTML='<h3>\u2705 My tasks</h3><div class="hpm-empty">Could not load. Check internet.</div>'}}function At(){let l=g.cfg,f=(C,N)=>`<button class="hpm-sw ${N?"on":""}" id="${C}"></button>`,y=Object.values(g.prof).filter(C=>C.uid!==g.me.uid).sort((C,N)=>(C.role>N.role?1:-1)||C.name.localeCompare(N.name)),w=ye(`<h3>\u{1F6E1} Messenger control</h3><p class="s">Only Main sees this.</p>
    <div class="hpm-sec">MEMBERS & NAMES</div><div class="hpm-grp">${y.map(C=>`<button class="hpm-it" data-nm="${u(C.uid)}">${Pe(C.uid,"",34)}<div class="mid">${p(C.name)}<small>${C.role==="sup"?"Supervisor \xB7 "+u((g.farms[C.farm]||{}).name||""):C.role==="farm"?"Farm \xB7 "+u((g.farms[C.farm]||{}).name||""):"Main"}</small></div><span class="r">\u270E ${C.lock?"\u{1F512}":""}</span></button>`).join("")}</div>
    <div class="hpm-sec">WHO CAN CHAT</div><div class="hpm-grp">
      <div class="hpm-it"><span class="ic">\u{1F3E0}</span><div class="mid">Farm \u2194 Farm</div>${f("c-ff",l.ff!==!1)}</div>
      <div class="hpm-it"><span class="ic">\u{1F464}</span><div class="mid">Farm \u2194 Supervisor</div>${f("c-fs",l.fs!==!1)}</div>
      <div class="hpm-it"><span class="ic">\u{1F4E2}</span><div class="mid">All Farms group: only Main writes</div>${f("c-am",l.allMain===!0)}</div>
      <div class="hpm-it"><span class="ic">\u{1F465}</span><div class="mid">Farms and supervisors can make groups</div>${f("c-gr",l.grp===!0)}</div></div>
    <div class="hpm-sec">OLD MESSAGES</div><div class="hpm-grp">
      <button class="hpm-it" id="c-pu"><span class="ic">\u{1F5D1}</span><div class="mid">Delete old messages<small>Keeps the app fast and on the free plan</small></div><span class="r">${{0:"Never",180:"After 6 months",365:"After 1 year",730:"After 2 years"}[l.purge==null?365:l.purge]} \u203A</span></button></div>`);w.querySelectorAll("[data-nm]").forEach(C=>C.onclick=()=>Dn(!1,C.dataset.nm));let b=C=>cr(ee(r,"mcfg","main"),C,{merge:!0}).then(()=>{g.cfg={...g.cfg,...C}}).catch(()=>Te("Could not save.")),S=(C,N)=>{let L=V("#"+C,w);L.onclick=()=>{L.classList.toggle("on");let W=L.classList.contains("on");b({[N]:W}),N==="allMain"&&Ie(ee(r,"mchats","all"),{ao:W}).catch(()=>{})}};S("c-ff","ff"),S("c-fs","fs"),S("c-am","allMain"),S("c-gr","grp"),V("#c-pu",w).onclick=()=>{let C=l.purge==null?365:l.purge,N={0:180,180:365,365:730,730:0}[C];b({purge:N}).then(At)}}async function ft(){let l=g.cfg.purge==null?365:g.cfg.purge;if(!l)return;let f="hp-msg-purge",y=new Date().toDateString();if(a.get(f,"")===y)return;a.set(f,y);let w=new Date(Date.now()-l*864e5);for(let b of Object.values(g.chats))if(!(b.kind==="dm"&&!(b.members||[]).includes(g.me.uid)))try{let S=await ar(In(st(r,"mchats",b.id,"m"),or("at","<",w),yl(200)));for(let C of S.docs)await us(C.ref).catch(()=>{})}catch{}}})();})();
/*! Bundled license information:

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

@firebase/firestore/dist/index.esm2017.js:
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
*/
