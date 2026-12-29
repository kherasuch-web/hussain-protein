/* (c) Hussain Protein. All rights reserved. */
(()=>{var Ll=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Zf=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let o=n[t++];e[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=n[t++],a=n[t++],u=n[t++],d=((i&7)<<18|(o&63)<<12|(a&63)<<6|u&63)-65536;e[r++]=String.fromCharCode(55296+(d>>10)),e[r++]=String.fromCharCode(56320+(d&1023))}else{let o=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|a&63)}}return e.join("")},Ml={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let o=n[i],a=i+1<n.length,u=a?n[i+1]:0,d=i+2<n.length,p=d?n[i+2]:0,_=o>>2,S=(o&3)<<4|u>>4,P=(u&15)<<2|p>>6,M=p&63;d||(M=64,a||(P=64)),r.push(t[_],t[S],t[P],t[M])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Ll(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Zf(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let o=t[n.charAt(i++)],u=i<n.length?t[n.charAt(i)]:0;++i;let p=i<n.length?t[n.charAt(i)]:64;++i;let S=i<n.length?t[n.charAt(i)]:64;if(++i,o==null||u==null||p==null||S==null)throw new ia;let P=o<<2|u>>4;if(r.push(P),p!==64){let M=u<<4&240|p>>2;if(r.push(M),S!==64){let B=p<<6&192|S;r.push(B)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},ia=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},ep=function(n){let e=Ll(n);return Ml.encodeByteArray(e,!0)},pi=function(n){return ep(n).replace(/\./g,"")},oa=function(n){try{return Ml.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function tp(){if(typeof self!="undefined")return self;if(typeof window!="undefined")return window;if(typeof global!="undefined")return global;throw new Error("Unable to locate global object.")}var np=()=>tp().__FIREBASE_DEFAULTS__,rp=()=>{if(typeof process=="undefined"||typeof process.env=="undefined")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},ip=()=>{if(typeof document=="undefined")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&oa(n[1]);return e&&JSON.parse(e)},aa=()=>{try{return np()||rp()||ip()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}};var Fl=()=>{var n;return(n=aa())===null||n===void 0?void 0:n.config},Ul=n=>{var e;return(e=aa())===null||e===void 0?void 0:e[`_${n}`]};var ws=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function $l(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,o=n.sub||n.user_id;if(!o)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:o,user_id:o,firebase:{sign_in_provider:"custom",identities:{}}},n);return[pi(JSON.stringify(t)),pi(JSON.stringify(a)),""].join(".")}function je(){return typeof navigator!="undefined"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function ql(){return typeof window!="undefined"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(je())}function sp(){var n;let e=(n=aa())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Bl(){return typeof navigator!="undefined"&&navigator.userAgent==="Cloudflare-Workers"}function jl(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function zl(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Gl(){let n=je();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Kl(){return!sp()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function ca(){try{return typeof indexedDB=="object"}catch{return!1}}function Hl(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var o;e(((o=i.error)===null||o===void 0?void 0:o.message)||"")}}catch(t){e(t)}})}var op="FirebaseError",et=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=op,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,$t.prototype.create)}},$t=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,o=this.errors[e],a=o?ap(o,r):"Error",u=`${this.serviceName}: ${a} (${i}).`;return new et(i,u,r)}};function ap(n,e){return n.replace(cp,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var cp=/\{\$([^}]+)}/g;function rn(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let o=n[i],a=e[i];if(Vl(o)&&Vl(a)){if(!rn(o,a))return!1}else if(o!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function Vl(n){return n!==null&&typeof n=="object"}function Is(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function gr(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,o]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(o)}}),e}function yr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Wl(n,e){let t=new sa(n,e);return t.subscribe.bind(t)}var sa=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");up(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=ra),i.error===void 0&&(i.error=ra),i.complete===void 0&&(i.complete=ra);let o=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),o}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console!="undefined"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function up(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function ra(){}var I_=4*60*60*1e3;function xe(n){return n&&n._delegate?n._delegate:n}var ot=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Rn="[DEFAULT]";var ua=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new ws;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(o){if(i)return null;throw o}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(hp(e))try{this.getOrInitializeService({instanceIdentifier:Rn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let o=this.getOrInitializeService({instanceIdentifier:i});r.resolve(o)}catch{}}}}clearInstance(e=Rn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Rn){return this.instances.has(e)}getOptions(e=Rn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[o,a]of this.instancesDeferred.entries()){let u=this.normalizeInstanceIdentifier(o);r===u&&a.resolve(i)}return i}onInit(e,t){var r;let i=this.normalizeInstanceIdentifier(t),o=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;o.add(e),this.onInitCallbacks.set(i,o);let a=this.instances.get(i);return a&&e(a,i),()=>{o.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:lp(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Rn){return this.component?this.component.multipleInstances?e:Rn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function lp(n){return n===Rn?void 0:n}function hp(n){return n.instantiationMode==="EAGER"}var bs=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new ua(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var dp=[],se;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(se||(se={}));var fp={debug:se.DEBUG,verbose:se.VERBOSE,info:se.INFO,warn:se.WARN,error:se.ERROR,silent:se.SILENT},pp=se.INFO,mp={[se.DEBUG]:"log",[se.VERBOSE]:"log",[se.INFO]:"info",[se.WARN]:"warn",[se.ERROR]:"error"},gp=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=mp[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},sn=class{constructor(e){this.name=e,this._logLevel=pp,this._logHandler=gp,this._userLogHandler=null,dp.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in se))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?fp[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,se.DEBUG,...e),this._logHandler(this,se.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,se.VERBOSE,...e),this._logHandler(this,se.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,se.INFO,...e),this._logHandler(this,se.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,se.WARN,...e),this._logHandler(this,se.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,se.ERROR,...e),this._logHandler(this,se.ERROR,...e)}};var yp=(n,e)=>e.some(t=>n instanceof t),Ql,Jl;function _p(){return Ql||(Ql=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function vp(){return Jl||(Jl=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Yl=new WeakMap,ha=new WeakMap,Xl=new WeakMap,la=new WeakMap,fa=new WeakMap;function wp(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",o),n.removeEventListener("error",a)},o=()=>{t(Tt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",o),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Yl.set(t,n)}).catch(()=>{}),fa.set(e,n),e}function Ip(n){if(ha.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",o),n.removeEventListener("error",a),n.removeEventListener("abort",a)},o=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",o),n.addEventListener("error",a),n.addEventListener("abort",a)});ha.set(n,e)}var da={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return ha.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Xl.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Tt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Zl(n){da=n(da)}function bp(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Es(this),e,...t);return Xl.set(r,e.sort?e.sort():[e]),Tt(r)}:vp().includes(n)?function(...e){return n.apply(Es(this),e),Tt(Yl.get(this))}:function(...e){return Tt(n.apply(Es(this),e))}}function Ep(n){return typeof n=="function"?bp(n):(n instanceof IDBTransaction&&Ip(n),yp(n,_p())?new Proxy(n,da):n)}function Tt(n){if(n instanceof IDBRequest)return wp(n);if(la.has(n))return la.get(n);let e=Ep(n);return e!==n&&(la.set(n,e),fa.set(e,n)),e}var Es=n=>fa.get(n);function th(n,e,{blocked:t,upgrade:r,blocking:i,terminated:o}={}){let a=indexedDB.open(n,e),u=Tt(a);return r&&a.addEventListener("upgradeneeded",d=>{r(Tt(a.result),d.oldVersion,d.newVersion,Tt(a.transaction),d)}),t&&a.addEventListener("blocked",d=>t(d.oldVersion,d.newVersion,d)),u.then(d=>{o&&d.addEventListener("close",()=>o()),i&&d.addEventListener("versionchange",p=>i(p.oldVersion,p.newVersion,p))}).catch(()=>{}),u}var Tp=["get","getKey","getAll","getAllKeys","count"],Ap=["put","add","delete","clear"],pa=new Map;function eh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(pa.get(e))return pa.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=Ap.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Tp.includes(t)))return;let o=async function(a,...u){let d=this.transaction(a,i?"readwrite":"readonly"),p=d.store;return r&&(p=p.index(u.shift())),(await Promise.all([p[t](...u),i&&d.done]))[0]};return pa.set(e,o),o}Zl(n=>({...n,get:(e,t,r)=>eh(e,t)||n.get(e,t,r),has:(e,t)=>!!eh(e,t)||n.has(e,t)}));var ga=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Sp(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function Sp(n){let e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}var ya="@firebase/app",nh="0.10.13";var qt=new sn("@firebase/app"),xp="@firebase/app-compat",Rp="@firebase/analytics-compat",kp="@firebase/analytics",Pp="@firebase/app-check-compat",Cp="@firebase/app-check",Dp="@firebase/auth",Np="@firebase/auth-compat",Op="@firebase/database",Vp="@firebase/data-connect",Lp="@firebase/database-compat",Mp="@firebase/functions",Fp="@firebase/functions-compat",Up="@firebase/installations",$p="@firebase/installations-compat",qp="@firebase/messaging",Bp="@firebase/messaging-compat",jp="@firebase/performance",zp="@firebase/performance-compat",Gp="@firebase/remote-config",Kp="@firebase/remote-config-compat",Hp="@firebase/storage",Wp="@firebase/storage-compat",Qp="@firebase/firestore",Jp="@firebase/vertexai-preview",Yp="@firebase/firestore-compat",Xp="firebase",Zp="10.14.1";var em="[DEFAULT]",tm={[ya]:"fire-core",[xp]:"fire-core-compat",[kp]:"fire-analytics",[Rp]:"fire-analytics-compat",[Cp]:"fire-app-check",[Pp]:"fire-app-check-compat",[Dp]:"fire-auth",[Np]:"fire-auth-compat",[Op]:"fire-rtdb",[Vp]:"fire-data-connect",[Lp]:"fire-rtdb-compat",[Mp]:"fire-fn",[Fp]:"fire-fn-compat",[Up]:"fire-iid",[$p]:"fire-iid-compat",[qp]:"fire-fcm",[Bp]:"fire-fcm-compat",[jp]:"fire-perf",[zp]:"fire-perf-compat",[Gp]:"fire-rc",[Kp]:"fire-rc-compat",[Hp]:"fire-gcs",[Wp]:"fire-gcs-compat",[Qp]:"fire-fst",[Yp]:"fire-fst-compat",[Jp]:"fire-vertex","fire-js":"fire-js",[Xp]:"fire-js-all"};var _a=new Map,nm=new Map,va=new Map;function rh(n,e){try{n.container.addComponent(e)}catch(t){qt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function on(n){let e=n.name;if(va.has(e))return qt.debug(`There were multiple attempts to register component ${e}.`),!1;va.set(e,n);for(let t of _a.values())rh(t,n);for(let t of nm.values())rh(t,n);return!0}function Ts(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function an(n){return n.settings!==void 0}var rm={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},kn=new $t("app","Firebase",rm);var wa=class{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new ot("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw kn.create("app-deleted",{appName:this._name})}};var _r=Zp;function ah(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r=Object.assign({name:em,automaticDataCollectionEnabled:!1},e),i=r.name;if(typeof i!="string"||!i)throw kn.create("bad-app-name",{appName:String(i)});if(t||(t=Fl()),!t)throw kn.create("no-options");let o=_a.get(i);if(o){if(rn(t,o.options)&&rn(r,o.config))return o;throw kn.create("duplicate-app",{appName:i})}let a=new bs(i);for(let d of va.values())a.addComponent(d);let u=new wa(t,r,a);return _a.set(i,u),u}function yt(n,e,t){var r;let i=(r=tm[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);let o=i.match(/\s|\//),a=e.match(/\s|\//);if(o||a){let u=[`Unable to register library "${i}" with version "${e}":`];o&&u.push(`library name "${i}" contains illegal characters (whitespace or "/")`),o&&a&&u.push("and"),a&&u.push(`version name "${e}" contains illegal characters (whitespace or "/")`),qt.warn(u.join(" "));return}on(new ot(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var im="firebase-heartbeat-database",sm=1,mi="firebase-heartbeat-store",ma=null;function ch(){return ma||(ma=th(im,sm,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(mi)}catch(t){console.warn(t)}}}}).catch(n=>{throw kn.create("idb-open",{originalErrorMessage:n.message})})),ma}async function om(n){try{let t=(await ch()).transaction(mi),r=await t.objectStore(mi).get(uh(n));return await t.done,r}catch(e){if(e instanceof et)qt.warn(e.message);else{let t=kn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});qt.warn(t.message)}}}async function ih(n,e){try{let r=(await ch()).transaction(mi,"readwrite");await r.objectStore(mi).put(e,uh(n)),await r.done}catch(t){if(t instanceof et)qt.warn(t.message);else{let r=kn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});qt.warn(r.message)}}}function uh(n){return`${n.name}!${n.options.appId}`}var am=1024,cm=30*24*60*60*1e3,Ia=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new ba(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=sh();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(a=>a.date===o)?void 0:(this._heartbeatsCache.heartbeats.push({date:o,agent:i}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(a=>{let u=new Date(a.date).valueOf();return Date.now()-u<=cm}),this._storage.overwrite(this._heartbeatsCache))}catch(r){qt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=sh(),{heartbeatsToSend:r,unsentEntries:i}=um(this._heartbeatsCache.heartbeats),o=pi(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(t){return qt.warn(t),""}}};function sh(){return new Date().toISOString().substring(0,10)}function um(n,e=am){let t=[],r=n.slice();for(let i of n){let o=t.find(a=>a.agent===i.agent);if(o){if(o.dates.push(i.date),oh(t)>e){o.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),oh(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var ba=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return ca()?Hl().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await om(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return ih(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return ih(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function oh(n){return pi(JSON.stringify({version:2,heartbeats:n})).length}function lm(n){on(new ot("platform-logger",e=>new ga(e),"PRIVATE")),on(new ot("heartbeat",e=>new Ia(e),"PRIVATE")),yt(ya,nh,n),yt(ya,nh,"esm2017"),yt("fire-js","")}lm("");var hm="firebase",dm="10.14.1";yt(hm,dm,"app");function As(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function Th(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Ah=Th,Sh=new $t("auth","Firebase",Th());var Rs=new sn("@firebase/auth");function pm(n,...e){Rs.logLevel<=se.WARN&&Rs.warn(`Auth (${_r}): ${n}`,...e)}function xs(n,...e){Rs.logLevel<=se.ERROR&&Rs.error(`Auth (${_r}): ${n}`,...e)}function Bt(n,...e){throw Ba(n,...e)}function vr(n,...e){return Ba(n,...e)}function xh(n,e,t){let r=Object.assign(Object.assign({},Ah()),{[e]:t});return new $t("auth","Firebase",r).create(e,{appName:n.name})}function wr(n){return xh(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Ba(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Sh.create(n,...e)}function J(n,e,...t){if(!n)throw Ba(e,...t)}function At(n){let e="INTERNAL ASSERTION FAILED: "+n;throw xs(e),new Error(e)}function Cn(n,e){n||At(e)}function mm(){return lh()==="http:"||lh()==="https:"}function lh(){var n;return typeof self!="undefined"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function gm(){return typeof navigator!="undefined"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(mm()||jl()||"connection"in navigator)?navigator.onLine:!0}function ym(){if(typeof navigator=="undefined")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var Dn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Cn(t>e,"Short delay should be less than long delay!"),this.isMobile=ql()||zl()}get(){return gm()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function _m(n,e){Cn(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var ks=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self!="undefined"&&"fetch"in self)return self.fetch;if(typeof globalThis!="undefined"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch!="undefined")return fetch;At("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self!="undefined"&&"Headers"in self)return self.Headers;if(typeof globalThis!="undefined"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers!="undefined")return Headers;At("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self!="undefined"&&"Response"in self)return self.Response;if(typeof globalThis!="undefined"&&globalThis.Response)return globalThis.Response;if(typeof Response!="undefined")return Response;At("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var vm={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var wm=new Dn(3e4,6e4);function Le(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function We(n,e,t,r,i={}){return Rh(n,i,async()=>{let o={},a={};r&&(e==="GET"?a=r:o={body:JSON.stringify(r)});let u=Is(Object.assign({key:n.config.apiKey},a)).slice(1),d=await n._getAdditionalHeaders();d["Content-Type"]="application/json",n.languageCode&&(d["X-Firebase-Locale"]=n.languageCode);let p=Object.assign({method:e,headers:d},o);return Bl()||(p.referrerPolicy="no-referrer"),ks.fetch()(kh(n,n.config.apiHost,t,u),p)})}async function Rh(n,e,t){n._canInitEmulator=!1;let r=Object.assign(Object.assign({},vm),e);try{let i=new Aa(n),o=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await o.json();if("needConfirmation"in a)throw gi(n,"account-exists-with-different-credential",a);if(o.ok&&!("errorMessage"in a))return a;{let u=o.ok?a.errorMessage:a.error.message,[d,p]=u.split(" : ");if(d==="FEDERATED_USER_ID_ALREADY_LINKED")throw gi(n,"credential-already-in-use",a);if(d==="EMAIL_EXISTS")throw gi(n,"email-already-in-use",a);if(d==="USER_DISABLED")throw gi(n,"user-disabled",a);let _=r[d]||d.toLowerCase().replace(/[_\s]+/g,"-");if(p)throw xh(n,_,p);Bt(n,_)}}catch(i){if(i instanceof et)throw i;Bt(n,"network-request-failed",{message:String(i)})}}async function Ln(n,e,t,r,i={}){let o=await We(n,e,t,r,i);return"mfaPendingCredential"in o&&Bt(n,"multi-factor-auth-required",{_serverResponse:o}),o}function kh(n,e,t,r){let i=`${e}${t}?${r}`;return n.config.emulator?_m(n.config,i):`${n.config.apiScheme}://${i}`}function Im(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Aa=class{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(vr(this.auth,"network-request-failed")),wm.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}};function gi(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=vr(n,e,r);return i.customData._tokenResponse=t,i}function hh(n){return n!==void 0&&n.enterprise!==void 0}var Sa=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Im(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}};async function bm(n,e){return We(n,"GET","/v2/recaptchaConfig",Le(n,e))}async function Em(n,e){return We(n,"POST","/v1/accounts:delete",e)}async function Ph(n,e){return We(n,"POST","/v1/accounts:lookup",e)}function yi(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Ch(n,e=!1){let t=xe(n),r=await t.getIdToken(e),i=ja(r);J(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let o=typeof i.firebase=="object"?i.firebase:void 0,a=o==null?void 0:o.sign_in_provider;return{claims:i,token:r,authTime:yi(Ea(i.auth_time)),issuedAtTime:yi(Ea(i.iat)),expirationTime:yi(Ea(i.exp)),signInProvider:a||null,signInSecondFactor:(o==null?void 0:o.sign_in_second_factor)||null}}function Ea(n){return Number(n)*1e3}function ja(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return xs("JWT malformed, contained fewer than 3 sections"),null;try{let i=oa(t);return i?JSON.parse(i):(xs("Failed to decode base64 JWT payload"),null)}catch(i){return xs("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function dh(n){let e=ja(n);return J(e,"internal-error"),J(typeof e.exp!="undefined","internal-error"),J(typeof e.iat!="undefined","internal-error"),Number(e.exp)-Number(e.iat)}async function vi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof et&&Tm(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function Tm({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var xa=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var wi=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=yi(this.lastLoginAt),this.creationTime=yi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function Ps(n){var e;let t=n.auth,r=await n.getIdToken(),i=await vi(n,Ph(t,{idToken:r}));J(i==null?void 0:i.users.length,t,"internal-error");let o=i.users[0];n._notifyReloadListener(o);let a=!((e=o.providerUserInfo)===null||e===void 0)&&e.length?Nh(o.providerUserInfo):[],u=Am(n.providerData,a),d=n.isAnonymous,p=!(n.email&&o.passwordHash)&&!(u!=null&&u.length),_=d?p:!1,S={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:u,metadata:new wi(o.createdAt,o.lastLoginAt),isAnonymous:_};Object.assign(n,S)}async function Dh(n){let e=xe(n);await Ps(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Am(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Nh(n){return n.map(e=>{var{providerId:t}=e,r=As(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}async function Sm(n,e){let t=await Rh(n,{},async()=>{let r=Is({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:o}=n.config,a=kh(n,i,"/v1/token",`key=${o}`),u=await n._getAdditionalHeaders();return u["Content-Type"]="application/x-www-form-urlencoded",ks.fetch()(a,{method:"POST",headers:u,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function xm(n,e){return We(n,"POST","/v2/accounts:revokeToken",Le(n,e))}var _i=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){J(e.idToken,"internal-error"),J(typeof e.idToken!="undefined","internal-error"),J(typeof e.refreshToken!="undefined","internal-error");let t="expiresIn"in e&&typeof e.expiresIn!="undefined"?Number(e.expiresIn):dh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){J(e.length!==0,"internal-error");let t=dh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(J(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:o}=await Sm(e,t);this.updateTokensAndExpiration(r,i,Number(o))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:o}=t,a=new n;return r&&(J(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(J(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),o&&(J(typeof o=="number","internal-error",{appName:e}),a.expirationTime=o),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return At("not implemented")}};function cn(n,e){J(typeof n=="string"||typeof n=="undefined","internal-error",{appName:e})}var br=class n{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,o=As(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new xa(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=o.displayName||null,this.email=o.email||null,this.emailVerified=o.emailVerified||!1,this.phoneNumber=o.phoneNumber||null,this.photoURL=o.photoURL||null,this.isAnonymous=o.isAnonymous||!1,this.tenantId=o.tenantId||null,this.providerData=o.providerData?[...o.providerData]:[],this.metadata=new wi(o.createdAt||void 0,o.lastLoginAt||void 0)}async getIdToken(e){let t=await vi(this,this.stsTokenManager.getToken(this.auth,e));return J(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Ch(this,e)}reload(){return Dh(this)}_assign(e){this!==e&&(J(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){J(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Ps(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(an(this.auth.app))return Promise.reject(wr(this.auth));let e=await this.getIdToken();return await vi(this,Em(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,o,a,u,d,p,_;let S=(r=t.displayName)!==null&&r!==void 0?r:void 0,P=(i=t.email)!==null&&i!==void 0?i:void 0,M=(o=t.phoneNumber)!==null&&o!==void 0?o:void 0,B=(a=t.photoURL)!==null&&a!==void 0?a:void 0,G=(u=t.tenantId)!==null&&u!==void 0?u:void 0,$=(d=t._redirectEventId)!==null&&d!==void 0?d:void 0,Y=(p=t.createdAt)!==null&&p!==void 0?p:void 0,V=(_=t.lastLoginAt)!==null&&_!==void 0?_:void 0,{uid:ie,emailVerified:re,isAnonymous:g,providerData:le,stsTokenManager:T}=t;J(ie&&T,e,"internal-error");let v=_i.fromJSON(this.name,T);J(typeof ie=="string",e,"internal-error"),cn(S,e.name),cn(P,e.name),J(typeof re=="boolean",e,"internal-error"),J(typeof g=="boolean",e,"internal-error"),cn(M,e.name),cn(B,e.name),cn(G,e.name),cn($,e.name),cn(Y,e.name),cn(V,e.name);let I=new n({uid:ie,auth:e,email:P,emailVerified:re,displayName:S,isAnonymous:g,photoURL:B,phoneNumber:M,tenantId:G,stsTokenManager:v,createdAt:Y,lastLoginAt:V});return le&&Array.isArray(le)&&(I.providerData=le.map(A=>Object.assign({},A))),$&&(I._redirectEventId=$),I}static async _fromIdTokenResponse(e,t,r=!1){let i=new _i;i.updateFromServerResponse(t);let o=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Ps(o),o}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];J(i.localId!==void 0,"internal-error");let o=i.providerUserInfo!==void 0?Nh(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!(o!=null&&o.length),u=new _i;u.updateFromIdToken(r);let d=new n({uid:i.localId,auth:e,stsTokenManager:u,isAnonymous:a}),p={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new wi(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(o!=null&&o.length)};return Object.assign(d,p),d}};var fh=new Map;function Pn(n){Cn(n instanceof Function,"Expected a class definition");let e=fh.get(n);return e?(Cn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,fh.set(n,e),e)}var Cs=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Cs.type="NONE";var Ra=Cs;function Ta(n,e,t){return`firebase:${n}:${e}:${t}`}var Ds=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:o}=this.auth;this.fullUserKey=Ta(this.userKey,i.apiKey,o),this.fullPersistenceKey=Ta("persistence",i.apiKey,o),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);return e?br._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Pn(Ra),e,r);let i=(await Promise.all(t.map(async p=>{if(await p._isAvailable())return p}))).filter(p=>p),o=i[0]||Pn(Ra),a=Ta(r,e.config.apiKey,e.name),u=null;for(let p of t)try{let _=await p._get(a);if(_){let S=br._fromJSON(e,_);p!==o&&(u=S),o=p;break}}catch{}let d=i.filter(p=>p._shouldAllowMigration);return!o._shouldAllowMigration||!d.length?new n(o,e,r):(o=d[0],u&&await o._set(a,u.toJSON()),await Promise.all(t.map(async p=>{if(p!==o)try{await p._remove(a)}catch{}})),new n(o,e,r))}};function ph(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Oh(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Rm(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Lh(e))return"Blackberry";if(Mh(e))return"Webos";if(km(e))return"Safari";if((e.includes("chrome/")||Pm(e))&&!e.includes("edge/"))return"Chrome";if(Vh(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Rm(n=je()){return/firefox\//i.test(n)}function km(n=je()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Pm(n=je()){return/crios\//i.test(n)}function Oh(n=je()){return/iemobile/i.test(n)}function Vh(n=je()){return/android/i.test(n)}function Lh(n=je()){return/blackberry/i.test(n)}function Mh(n=je()){return/webos/i.test(n)}function Cm(n=je()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Dm(){return Gl()&&document.documentMode===10}function Nm(n=je()){return Cm(n)||Vh(n)||Mh(n)||Lh(n)||/windows phone/i.test(n)||Oh(n)}function Fh(n,e=[]){let t;switch(n){case"Browser":t=ph(je());break;case"Worker":t=`${ph(je())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${_r}/${r}`}var ka=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=o=>new Promise((a,u)=>{try{let d=e(o);a(d)}catch(d){u(d)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}};async function Om(n,e={}){return We(n,"GET","/v2/passwordPolicy",Le(n,e))}var Vm=6,Pa=class{constructor(e){var t,r,i,o;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:Vm,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(o=e.forceUpgradeOnSignin)!==null&&o!==void 0?o:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,o,a,u;let d={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,d),this.validatePasswordCharacterOptions(e,d),d.isValid&&(d.isValid=(t=d.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),d.isValid&&(d.isValid=(r=d.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),d.isValid&&(d.isValid=(i=d.containsLowercaseLetter)!==null&&i!==void 0?i:!0),d.isValid&&(d.isValid=(o=d.containsUppercaseLetter)!==null&&o!==void 0?o:!0),d.isValid&&(d.isValid=(a=d.containsNumericCharacter)!==null&&a!==void 0?a:!0),d.isValid&&(d.isValid=(u=d.containsNonAlphanumericCharacter)!==null&&u!==void 0?u:!0),d}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,o){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=o))}};var Ca=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Ns(this),this.idTokenSubscription=new Ns(this),this.beforeStateQueue=new ka(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Sh,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Pn(t)),this._initializationPromise=this.queue(async()=>{var r,i;if(!this._deleted&&(this.persistenceManager=await Ds.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Ph(this,{idToken:e}),r=await br._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(an(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(u=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(u,u))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),i=r,o=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,u=i==null?void 0:i._redirectEventId,d=await this.tryRedirectSignIn(e);(!a||a===u)&&(d!=null&&d.user)&&(i=d.user,o=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(o)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return J(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Ps(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=ym()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(an(this.app))return Promise.reject(wr(this));let t=e?xe(e):null;return t&&J(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&J(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return an(this.app)?Promise.reject(wr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return an(this.app)?Promise.reject(wr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Pn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Om(this),t=new Pa(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new $t("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await xm(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Pn(e)||this._popupRedirectResolver;J(t,this,"argument-error"),this.redirectPersistenceManager=await Ds.create(this,[Pn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let o=typeof t=="function"?t:t.next.bind(t),a=!1,u=this._isInitialized?Promise.resolve():this._initializationPromise;if(J(u,this,"internal-error"),u.then(()=>{a||o(this.currentUser)}),typeof t=="function"){let d=e.addObserver(t,r,i);return()=>{a=!0,d()}}else{let d=e.addObserver(t);return()=>{a=!0,d()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return J(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Fh(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&pm(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}};function Ks(n){return xe(n)}var Ns=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Wl(t=>this.observer=t)}get next(){return J(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var za={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Lm(n){za=n}function Mm(n){return za.loadJS(n)}function Fm(){return za.recaptchaEnterpriseScript}function Um(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var $m="recaptcha-enterprise",qm="NO_RECAPTCHA",Da=class{constructor(e){this.type=$m,this.auth=Ks(e)}async verify(e="verify",t=!1){async function r(o){if(!t){if(o.tenantId==null&&o._agentRecaptchaConfig!=null)return o._agentRecaptchaConfig.siteKey;if(o.tenantId!=null&&o._tenantRecaptchaConfigs[o.tenantId]!==void 0)return o._tenantRecaptchaConfigs[o.tenantId].siteKey}return new Promise(async(a,u)=>{bm(o,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(d=>{if(d.recaptchaKey===void 0)u(new Error("recaptcha Enterprise site key undefined"));else{let p=new Sa(d);return o.tenantId==null?o._agentRecaptchaConfig=p:o._tenantRecaptchaConfigs[o.tenantId]=p,a(p.siteKey)}}).catch(d=>{u(d)})})}function i(o,a,u){let d=window.grecaptcha;hh(d)?d.enterprise.ready(()=>{d.enterprise.execute(o,{action:e}).then(p=>{a(p)}).catch(()=>{a(qm)})}):u(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((o,a)=>{r(this.auth).then(u=>{if(!t&&hh(window.grecaptcha))i(u,o,a);else{if(typeof window=="undefined"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let d=Fm();d.length!==0&&(d+=u),Mm(d).then(()=>{i(u,o,a)}).catch(p=>{a(p)})}}).catch(u=>{a(u)})})}};async function mh(n,e,t,r=!1){let i=new Da(n),o;try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}let a=Object.assign({},e);return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function gh(n,e,t,r){var i;if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let o=await mh(n,e,t,t==="getOobCode");return r(n,o)}else return r(n,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await mh(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(o)})}function Ga(n,e){let t=Ts(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),o=t.getOptions();if(rn(o,e!=null?e:{}))return i;Bt(i,"already-initialized")}return t.initialize({options:e})}function Bm(n,e){let t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(Pn);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function Ka(n,e,t){let r=Ks(n);J(r._canInitEmulator,r,"emulator-config-failed"),J(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let i=!!(t!=null&&t.disableWarnings),o=Uh(e),{host:a,port:u}=jm(e),d=u===null?"":`:${u}`;r.config.emulator={url:`${o}//${a}${d}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:a,port:u,protocol:o.replace(":",""),options:Object.freeze({disableWarnings:i})}),i||zm()}function Uh(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function jm(n){let e=Uh(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let o=i[1];return{host:o,port:yh(r.substr(o.length+1))}}else{let[o,a]=r.split(":");return{host:o,port:yh(a)}}}function yh(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function zm(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console!="undefined"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window!="undefined"&&typeof document!="undefined"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var Nn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return At("not implemented")}_getIdTokenResponse(e){return At("not implemented")}_linkToIdToken(e,t){return At("not implemented")}_getReauthenticationResolver(e){return At("not implemented")}};async function Gm(n,e){return We(n,"POST","/v1/accounts:signUp",e)}async function Km(n,e){return Ln(n,"POST","/v1/accounts:signInWithPassword",Le(n,e))}async function Hm(n,e){return Ln(n,"POST","/v1/accounts:signInWithEmailLink",Le(n,e))}async function Wm(n,e){return Ln(n,"POST","/v1/accounts:signInWithEmailLink",Le(n,e))}var Ii=class n extends Nn{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return gh(e,t,"signInWithPassword",Km);case"emailLink":return Hm(e,{email:this._email,oobCode:this._password});default:Bt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return gh(e,r,"signUpPassword",Gm);case"emailLink":return Wm(e,{idToken:t,email:this._email,oobCode:this._password});default:Bt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function Ir(n,e){return Ln(n,"POST","/v1/accounts:signInWithIdp",Le(n,e))}var Qm="http://localhost",On=class n extends Nn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Bt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,o=As(t,["providerId","signInMethod"]);if(!r||!i)return null;let a=new n(r,i);return a.idToken=o.idToken||void 0,a.accessToken=o.accessToken||void 0,a.secret=o.secret,a.nonce=o.nonce,a.pendingToken=o.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Ir(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Ir(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Ir(e,t)}buildRequest(){let e={requestUri:Qm,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Is(t)}return e}};async function Jm(n,e){return We(n,"POST","/v1/accounts:sendVerificationCode",Le(n,e))}async function Ym(n,e){return Ln(n,"POST","/v1/accounts:signInWithPhoneNumber",Le(n,e))}async function Xm(n,e){let t=await Ln(n,"POST","/v1/accounts:signInWithPhoneNumber",Le(n,e));if(t.temporaryProof)throw gi(n,"account-exists-with-different-credential",t);return t}var Zm={USER_NOT_FOUND:"user-not-found"};async function eg(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return Ln(n,"POST","/v1/accounts:signInWithPhoneNumber",Le(n,t),Zm)}var bi=class n extends Nn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Ym(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return Xm(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return eg(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:o}=e;return!r&&!t&&!i&&!o?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:o})}};function tg(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function ng(n){let e=gr(yr(n)).link,t=e?gr(yr(e)).deep_link_id:null,r=gr(yr(n)).deep_link_id;return(r?gr(yr(r)).link:null)||r||t||e||n}var Os=class n{constructor(e){var t,r,i,o,a,u;let d=gr(yr(e)),p=(t=d.apiKey)!==null&&t!==void 0?t:null,_=(r=d.oobCode)!==null&&r!==void 0?r:null,S=tg((i=d.mode)!==null&&i!==void 0?i:null);J(p&&_&&S,"argument-error"),this.apiKey=p,this.operation=S,this.code=_,this.continueUrl=(o=d.continueUrl)!==null&&o!==void 0?o:null,this.languageCode=(a=d.languageCode)!==null&&a!==void 0?a:null,this.tenantId=(u=d.tenantId)!==null&&u!==void 0?u:null}static parseLink(e){let t=ng(e);try{return new n(t)}catch{return null}}};var Er=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Ii._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=Os.parseLink(t);return J(r,"argument-error"),Ii._fromEmailAndCode(e,r.code,r.tenantId)}};Er.PROVIDER_ID="password";Er.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Er.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var Na=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var Tr=class extends Na{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Ei=class n extends Tr{constructor(){super("facebook.com")}static credential(e){return On._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ei.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ei.PROVIDER_ID="facebook.com";var Ti=class n extends Tr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return On._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};Ti.GOOGLE_SIGN_IN_METHOD="google.com";Ti.PROVIDER_ID="google.com";var Ai=class n extends Tr{constructor(){super("github.com")}static credential(e){return On._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ai.GITHUB_SIGN_IN_METHOD="github.com";Ai.PROVIDER_ID="github.com";var Si=class n extends Tr{constructor(){super("twitter.com")}static credential(e,t){return On._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};Si.TWITTER_SIGN_IN_METHOD="twitter.com";Si.PROVIDER_ID="twitter.com";var xi=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let o=await br._fromIdTokenResponse(e,r,i),a=_h(r);return new n({user:o,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=_h(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function _h(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var Oa=class n extends et{constructor(e,t,r,i){var o;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(o=e.tenantId)!==null&&o!==void 0?o:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function $h(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(o=>{throw o.code==="auth/multi-factor-auth-required"?Oa._fromErrorAndOperation(n,o,e,r):o})}async function rg(n,e,t=!1){let r=await vi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return xi._forOperation(n,"link",r)}async function ig(n,e,t=!1){let{auth:r}=n;if(an(r.app))return Promise.reject(wr(r));let i="reauthenticate";try{let o=await vi(n,$h(r,i,e,n),t);J(o.idToken,r,"internal-error");let a=ja(o.idToken);J(a,r,"internal-error");let{sub:u}=a;return J(n.uid===u,r,"user-mismatch"),xi._forOperation(n,i,o)}catch(o){throw(o==null?void 0:o.code)==="auth/user-not-found"&&Bt(r,"user-mismatch"),o}}async function sg(n,e,t=!1){if(an(n.app))return Promise.reject(wr(n));let r="signIn",i=await $h(n,r,e),o=await xi._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(o.user),o}function Ha(n,e,t,r){return xe(n).onAuthStateChanged(e,t,r)}function og(n,e){return We(n,"POST","/v2/accounts/mfaEnrollment:start",Le(n,e))}function ag(n,e){return We(n,"POST","/v2/accounts/mfaEnrollment:finalize",Le(n,e))}function cg(n,e){return We(n,"POST","/v2/accounts/mfaEnrollment:start",Le(n,e))}function ug(n,e){return We(n,"POST","/v2/accounts/mfaEnrollment:finalize",Le(n,e))}var Vs="__sak";var Ls=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Vs,"1"),this.storage.removeItem(Vs),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var lg=1e3,hg=10,Ms=class extends Ls{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Nm(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,u,d)=>{this.notifyListeners(a,d)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},o=this.storage.getItem(r);Dm()&&o!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,hg):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},lg)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Ms.type="LOCAL";var Wa=Ms;var Va=class extends Ls{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Va.type="SESSION";function dg(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Fs=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:o}=t.data,a=this.handlersMap[i];if(!(a!=null&&a.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let u=Array.from(a).map(async p=>p(t.origin,o)),d=await dg(u);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:d})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Fs.receivers=[];function qh(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var La=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel!="undefined"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let o,a;return new Promise((u,d)=>{let p=qh("",20);i.port1.start();let _=setTimeout(()=>{d(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(S){let P=S;if(P.data.eventId===p)switch(P.data.status){case"ack":clearTimeout(_),o=setTimeout(()=>{d(new Error("timeout"))},3e3);break;case"done":clearTimeout(o),u(P.data.response);break;default:clearTimeout(_),clearTimeout(o),d(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:p,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function vh(){return window}function Bh(){return typeof vh().WorkerGlobalScope!="undefined"&&typeof vh().importScripts=="function"}async function fg(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function pg(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function mg(){return Bh()?self:null}var jh="firebaseLocalStorageDb",gg=1,Us="firebaseLocalStorage",zh="fbase_key",Vn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Hs(n,e){return n.transaction([Us],e?"readwrite":"readonly").objectStore(Us)}function yg(){let n=indexedDB.deleteDatabase(jh);return new Vn(n).toPromise()}function Ma(){let n=indexedDB.open(jh,gg);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Us,{keyPath:zh})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(Us)?e(r):(r.close(),await yg(),e(await Ma()))})})}async function wh(n,e,t){let r=Hs(n,!0).put({[zh]:e,value:t});return new Vn(r).toPromise()}async function _g(n,e){let t=Hs(n,!1).get(e),r=await new Vn(t).toPromise();return r===void 0?null:r.value}function Ih(n,e){let t=Hs(n,!0).delete(e);return new Vn(t).toPromise()}var vg=800,wg=3,$s=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ma(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>wg)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Bh()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Fs._getInstance(mg()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await fg(),!this.activeServiceWorker)return;this.sender=new La(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||pg()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Ma();return await wh(e,Vs,"1"),await Ih(e,Vs),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>wh(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>_g(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Ih(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let o=Hs(i,!1).getAll();return new Vn(o).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:o}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(o)&&(this.notifyListeners(i,o),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),vg)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};$s.type="LOCAL";var Qa=$s;function Ig(n,e){return We(n,"POST","/v2/accounts/mfaSignIn:start",Le(n,e))}function bg(n,e){return We(n,"POST","/v2/accounts/mfaSignIn:finalize",Le(n,e))}function Eg(n,e){return We(n,"POST","/v2/accounts/mfaSignIn:finalize",Le(n,e))}var Y_=Um("rcb"),X_=new Dn(3e4,6e4);var Tg="recaptcha";async function Ag(n,e,t){var r;let i=await t.verify();try{J(typeof i=="string",n,"argument-error"),J(t.type===Tg,n,"argument-error");let o;if(typeof e=="string"?o={phoneNumber:e}:o=e,"session"in o){let a=o.session;if("phoneNumber"in o)return J(a.type==="enroll",n,"internal-error"),(await og(n,{idToken:a.credential,phoneEnrollmentInfo:{phoneNumber:o.phoneNumber,recaptchaToken:i}})).phoneSessionInfo.sessionInfo;{J(a.type==="signin",n,"internal-error");let u=((r=o.multiFactorHint)===null||r===void 0?void 0:r.uid)||o.multiFactorUid;return J(u,n,"missing-multi-factor-info"),(await Ig(n,{mfaPendingCredential:a.credential,mfaEnrollmentId:u,phoneSignInInfo:{recaptchaToken:i}})).phoneResponseInfo.sessionInfo}}else{let{sessionInfo:a}=await Jm(n,{phoneNumber:o.phoneNumber,recaptchaToken:i});return a}}finally{t._reset()}}var Ri=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Ks(e)}verifyPhoneNumber(e,t){return Ag(this.auth,e,xe(t))}static credential(e,t){return bi._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?bi._fromTokenResponse(t,r):null}};Ri.PROVIDER_ID="phone";Ri.PHONE_SIGN_IN_METHOD="phone";var ki=class extends Nn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Ir(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Ir(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Ir(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Sg(n){return sg(n.auth,new ki(n),n.bypassAuthState)}function xg(n){let{auth:e,user:t}=n;return J(t,e,"internal-error"),ig(t,new ki(n),n.bypassAuthState)}async function Rg(n){let{auth:e,user:t}=n;return J(t,e,"internal-error"),rg(t,new ki(n),n.bypassAuthState)}var Fa=class{constructor(e,t,r,i,o=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=o,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:o,error:a,type:u}=e;if(a){this.reject(a);return}let d={auth:this.auth,requestUri:t,sessionId:r,tenantId:o||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(u)(d))}catch(p){this.reject(p)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Sg;case"linkViaPopup":case"linkViaRedirect":return Rg;case"reauthViaPopup":case"reauthViaRedirect":return xg;default:Bt(this.auth,"internal-error")}}resolve(e){Cn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Cn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var kg=new Dn(2e3,1e4);var Ua=class n extends Fa{constructor(e,t,r,i,o){super(e,t,i,o),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return J(e,this.auth,"internal-error"),e}async onExecution(){Cn(this.filter.length===1,"Popup operations only handle one event");let e=qh();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(vr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(vr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(vr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,kg.get())};e()}};Ua.currentPopupAction=null;var Z_=10*60*1e3;var ev=new Dn(3e4,6e4);var tv=new Dn(5e3,15e3);var nv=encodeURIComponent("fac");var qs=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return At("unexpected MultiFactorSessionType")}}},$a=class n extends qs{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return ag(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return bg(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Bs=class{constructor(){}static assertion(e){return $a._fromCredential(e)}};Bs.FACTOR_ID="phone";var js=class{static assertionForEnrollment(e,t){return zs._fromSecret(e,t)}static assertionForSignIn(e,t){return zs._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;J(typeof((t=r.user)===null||t===void 0?void 0:t.auth)!="undefined","internal-error");let i=await cg(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return Gs._fromStartTotpMfaEnrollmentResponse(i,r.user.auth)}};js.FACTOR_ID="totp";var zs=class n extends qs{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return J(typeof this.secret!="undefined",e,"argument-error"),ug(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){J(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return Eg(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Gs=class n{constructor(e,t,r,i,o,a,u){this.sessionInfo=a,this.auth=u,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=o}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var r;let i=!1;return(Ss(e)||Ss(t))&&(i=!0),i&&(Ss(e)&&(e=((r=this.auth.currentUser)===null||r===void 0?void 0:r.email)||"unknownuser"),Ss(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Ss(n){return typeof n=="undefined"||(n==null?void 0:n.length)===0}var bh="@firebase/auth",Eh="1.7.9";var qa=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){J(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function Pg(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Cg(n){on(new ot("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),o=e.getProvider("app-check-internal"),{apiKey:a,authDomain:u}=r.options;J(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let d={apiKey:a,authDomain:u,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Fh(n)},p=new Ca(r,i,o,d);return Bm(p,t),p},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),on(new ot("auth-internal",e=>{let t=Ks(e.getProvider("auth").getImmediate());return(r=>new qa(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),yt(bh,Eh,Pg(n)),yt(bh,Eh,"esm2017")}var Dg=5*60,rv=Ul("authIdTokenMaxAge")||Dg;function Ng(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}Lm({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let o=vr("internal-error");o.customData=i,t(o)},r.type="text/javascript",r.charset="UTF-8",Ng().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Cg("Browser");var Gh=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Kh={};var un,Ja;(function(){var n;function e(T,v){function I(){}I.prototype=v.prototype,T.D=v.prototype,T.prototype=new I,T.prototype.constructor=T,T.C=function(A,x,C){for(var w=Array(arguments.length-2),ut=2;ut<arguments.length;ut++)w[ut-2]=arguments[ut];return v.prototype[x].apply(A,w)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(T,v,I){I||(I=0);var A=Array(16);if(typeof v=="string")for(var x=0;16>x;++x)A[x]=v.charCodeAt(I++)|v.charCodeAt(I++)<<8|v.charCodeAt(I++)<<16|v.charCodeAt(I++)<<24;else for(x=0;16>x;++x)A[x]=v[I++]|v[I++]<<8|v[I++]<<16|v[I++]<<24;v=T.g[0],I=T.g[1],x=T.g[2];var C=T.g[3],w=v+(C^I&(x^C))+A[0]+3614090360&4294967295;v=I+(w<<7&4294967295|w>>>25),w=C+(x^v&(I^x))+A[1]+3905402710&4294967295,C=v+(w<<12&4294967295|w>>>20),w=x+(I^C&(v^I))+A[2]+606105819&4294967295,x=C+(w<<17&4294967295|w>>>15),w=I+(v^x&(C^v))+A[3]+3250441966&4294967295,I=x+(w<<22&4294967295|w>>>10),w=v+(C^I&(x^C))+A[4]+4118548399&4294967295,v=I+(w<<7&4294967295|w>>>25),w=C+(x^v&(I^x))+A[5]+1200080426&4294967295,C=v+(w<<12&4294967295|w>>>20),w=x+(I^C&(v^I))+A[6]+2821735955&4294967295,x=C+(w<<17&4294967295|w>>>15),w=I+(v^x&(C^v))+A[7]+4249261313&4294967295,I=x+(w<<22&4294967295|w>>>10),w=v+(C^I&(x^C))+A[8]+1770035416&4294967295,v=I+(w<<7&4294967295|w>>>25),w=C+(x^v&(I^x))+A[9]+2336552879&4294967295,C=v+(w<<12&4294967295|w>>>20),w=x+(I^C&(v^I))+A[10]+4294925233&4294967295,x=C+(w<<17&4294967295|w>>>15),w=I+(v^x&(C^v))+A[11]+2304563134&4294967295,I=x+(w<<22&4294967295|w>>>10),w=v+(C^I&(x^C))+A[12]+1804603682&4294967295,v=I+(w<<7&4294967295|w>>>25),w=C+(x^v&(I^x))+A[13]+4254626195&4294967295,C=v+(w<<12&4294967295|w>>>20),w=x+(I^C&(v^I))+A[14]+2792965006&4294967295,x=C+(w<<17&4294967295|w>>>15),w=I+(v^x&(C^v))+A[15]+1236535329&4294967295,I=x+(w<<22&4294967295|w>>>10),w=v+(x^C&(I^x))+A[1]+4129170786&4294967295,v=I+(w<<5&4294967295|w>>>27),w=C+(I^x&(v^I))+A[6]+3225465664&4294967295,C=v+(w<<9&4294967295|w>>>23),w=x+(v^I&(C^v))+A[11]+643717713&4294967295,x=C+(w<<14&4294967295|w>>>18),w=I+(C^v&(x^C))+A[0]+3921069994&4294967295,I=x+(w<<20&4294967295|w>>>12),w=v+(x^C&(I^x))+A[5]+3593408605&4294967295,v=I+(w<<5&4294967295|w>>>27),w=C+(I^x&(v^I))+A[10]+38016083&4294967295,C=v+(w<<9&4294967295|w>>>23),w=x+(v^I&(C^v))+A[15]+3634488961&4294967295,x=C+(w<<14&4294967295|w>>>18),w=I+(C^v&(x^C))+A[4]+3889429448&4294967295,I=x+(w<<20&4294967295|w>>>12),w=v+(x^C&(I^x))+A[9]+568446438&4294967295,v=I+(w<<5&4294967295|w>>>27),w=C+(I^x&(v^I))+A[14]+3275163606&4294967295,C=v+(w<<9&4294967295|w>>>23),w=x+(v^I&(C^v))+A[3]+4107603335&4294967295,x=C+(w<<14&4294967295|w>>>18),w=I+(C^v&(x^C))+A[8]+1163531501&4294967295,I=x+(w<<20&4294967295|w>>>12),w=v+(x^C&(I^x))+A[13]+2850285829&4294967295,v=I+(w<<5&4294967295|w>>>27),w=C+(I^x&(v^I))+A[2]+4243563512&4294967295,C=v+(w<<9&4294967295|w>>>23),w=x+(v^I&(C^v))+A[7]+1735328473&4294967295,x=C+(w<<14&4294967295|w>>>18),w=I+(C^v&(x^C))+A[12]+2368359562&4294967295,I=x+(w<<20&4294967295|w>>>12),w=v+(I^x^C)+A[5]+4294588738&4294967295,v=I+(w<<4&4294967295|w>>>28),w=C+(v^I^x)+A[8]+2272392833&4294967295,C=v+(w<<11&4294967295|w>>>21),w=x+(C^v^I)+A[11]+1839030562&4294967295,x=C+(w<<16&4294967295|w>>>16),w=I+(x^C^v)+A[14]+4259657740&4294967295,I=x+(w<<23&4294967295|w>>>9),w=v+(I^x^C)+A[1]+2763975236&4294967295,v=I+(w<<4&4294967295|w>>>28),w=C+(v^I^x)+A[4]+1272893353&4294967295,C=v+(w<<11&4294967295|w>>>21),w=x+(C^v^I)+A[7]+4139469664&4294967295,x=C+(w<<16&4294967295|w>>>16),w=I+(x^C^v)+A[10]+3200236656&4294967295,I=x+(w<<23&4294967295|w>>>9),w=v+(I^x^C)+A[13]+681279174&4294967295,v=I+(w<<4&4294967295|w>>>28),w=C+(v^I^x)+A[0]+3936430074&4294967295,C=v+(w<<11&4294967295|w>>>21),w=x+(C^v^I)+A[3]+3572445317&4294967295,x=C+(w<<16&4294967295|w>>>16),w=I+(x^C^v)+A[6]+76029189&4294967295,I=x+(w<<23&4294967295|w>>>9),w=v+(I^x^C)+A[9]+3654602809&4294967295,v=I+(w<<4&4294967295|w>>>28),w=C+(v^I^x)+A[12]+3873151461&4294967295,C=v+(w<<11&4294967295|w>>>21),w=x+(C^v^I)+A[15]+530742520&4294967295,x=C+(w<<16&4294967295|w>>>16),w=I+(x^C^v)+A[2]+3299628645&4294967295,I=x+(w<<23&4294967295|w>>>9),w=v+(x^(I|~C))+A[0]+4096336452&4294967295,v=I+(w<<6&4294967295|w>>>26),w=C+(I^(v|~x))+A[7]+1126891415&4294967295,C=v+(w<<10&4294967295|w>>>22),w=x+(v^(C|~I))+A[14]+2878612391&4294967295,x=C+(w<<15&4294967295|w>>>17),w=I+(C^(x|~v))+A[5]+4237533241&4294967295,I=x+(w<<21&4294967295|w>>>11),w=v+(x^(I|~C))+A[12]+1700485571&4294967295,v=I+(w<<6&4294967295|w>>>26),w=C+(I^(v|~x))+A[3]+2399980690&4294967295,C=v+(w<<10&4294967295|w>>>22),w=x+(v^(C|~I))+A[10]+4293915773&4294967295,x=C+(w<<15&4294967295|w>>>17),w=I+(C^(x|~v))+A[1]+2240044497&4294967295,I=x+(w<<21&4294967295|w>>>11),w=v+(x^(I|~C))+A[8]+1873313359&4294967295,v=I+(w<<6&4294967295|w>>>26),w=C+(I^(v|~x))+A[15]+4264355552&4294967295,C=v+(w<<10&4294967295|w>>>22),w=x+(v^(C|~I))+A[6]+2734768916&4294967295,x=C+(w<<15&4294967295|w>>>17),w=I+(C^(x|~v))+A[13]+1309151649&4294967295,I=x+(w<<21&4294967295|w>>>11),w=v+(x^(I|~C))+A[4]+4149444226&4294967295,v=I+(w<<6&4294967295|w>>>26),w=C+(I^(v|~x))+A[11]+3174756917&4294967295,C=v+(w<<10&4294967295|w>>>22),w=x+(v^(C|~I))+A[2]+718787259&4294967295,x=C+(w<<15&4294967295|w>>>17),w=I+(C^(x|~v))+A[9]+3951481745&4294967295,T.g[0]=T.g[0]+v&4294967295,T.g[1]=T.g[1]+(x+(w<<21&4294967295|w>>>11))&4294967295,T.g[2]=T.g[2]+x&4294967295,T.g[3]=T.g[3]+C&4294967295}r.prototype.u=function(T,v){v===void 0&&(v=T.length);for(var I=v-this.blockSize,A=this.B,x=this.h,C=0;C<v;){if(x==0)for(;C<=I;)i(this,T,C),C+=this.blockSize;if(typeof T=="string"){for(;C<v;)if(A[x++]=T.charCodeAt(C++),x==this.blockSize){i(this,A),x=0;break}}else for(;C<v;)if(A[x++]=T[C++],x==this.blockSize){i(this,A),x=0;break}}this.h=x,this.o+=v},r.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var v=1;v<T.length-8;++v)T[v]=0;var I=8*this.o;for(v=T.length-8;v<T.length;++v)T[v]=I&255,I/=256;for(this.u(T),T=Array(16),v=I=0;4>v;++v)for(var A=0;32>A;A+=8)T[I++]=this.g[v]>>>A&255;return T};function o(T,v){var I=u;return Object.prototype.hasOwnProperty.call(I,T)?I[T]:I[T]=v(T)}function a(T,v){this.h=v;for(var I=[],A=!0,x=T.length-1;0<=x;x--){var C=T[x]|0;A&&C==v||(I[x]=C,A=!1)}this.g=I}var u={};function d(T){return-128<=T&&128>T?o(T,function(v){return new a([v|0],0>v?-1:0)}):new a([T|0],0>T?-1:0)}function p(T){if(isNaN(T)||!isFinite(T))return S;if(0>T)return $(p(-T));for(var v=[],I=1,A=0;T>=I;A++)v[A]=T/I|0,I*=4294967296;return new a(v,0)}function _(T,v){if(T.length==0)throw Error("number format error: empty string");if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(T.charAt(0)=="-")return $(_(T.substring(1),v));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var I=p(Math.pow(v,8)),A=S,x=0;x<T.length;x+=8){var C=Math.min(8,T.length-x),w=parseInt(T.substring(x,x+C),v);8>C?(C=p(Math.pow(v,C)),A=A.j(C).add(p(w))):(A=A.j(I),A=A.add(p(w)))}return A}var S=d(0),P=d(1),M=d(16777216);n=a.prototype,n.m=function(){if(G(this))return-$(this).m();for(var T=0,v=1,I=0;I<this.g.length;I++){var A=this.i(I);T+=(0<=A?A:4294967296+A)*v,v*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if(B(this))return"0";if(G(this))return"-"+$(this).toString(T);for(var v=p(Math.pow(T,6)),I=this,A="";;){var x=re(I,v).g;I=Y(I,x.j(v));var C=((0<I.g.length?I.g[0]:I.h)>>>0).toString(T);if(I=x,B(I))return C+A;for(;6>C.length;)C="0"+C;A=C+A}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function B(T){if(T.h!=0)return!1;for(var v=0;v<T.g.length;v++)if(T.g[v]!=0)return!1;return!0}function G(T){return T.h==-1}n.l=function(T){return T=Y(this,T),G(T)?-1:B(T)?0:1};function $(T){for(var v=T.g.length,I=[],A=0;A<v;A++)I[A]=~T.g[A];return new a(I,~T.h).add(P)}n.abs=function(){return G(this)?$(this):this},n.add=function(T){for(var v=Math.max(this.g.length,T.g.length),I=[],A=0,x=0;x<=v;x++){var C=A+(this.i(x)&65535)+(T.i(x)&65535),w=(C>>>16)+(this.i(x)>>>16)+(T.i(x)>>>16);A=w>>>16,C&=65535,w&=65535,I[x]=w<<16|C}return new a(I,I[I.length-1]&-2147483648?-1:0)};function Y(T,v){return T.add($(v))}n.j=function(T){if(B(this)||B(T))return S;if(G(this))return G(T)?$(this).j($(T)):$($(this).j(T));if(G(T))return $(this.j($(T)));if(0>this.l(M)&&0>T.l(M))return p(this.m()*T.m());for(var v=this.g.length+T.g.length,I=[],A=0;A<2*v;A++)I[A]=0;for(A=0;A<this.g.length;A++)for(var x=0;x<T.g.length;x++){var C=this.i(A)>>>16,w=this.i(A)&65535,ut=T.i(x)>>>16,Ce=T.i(x)&65535;I[2*A+2*x]+=w*Ce,V(I,2*A+2*x),I[2*A+2*x+1]+=C*Ce,V(I,2*A+2*x+1),I[2*A+2*x+1]+=w*ut,V(I,2*A+2*x+1),I[2*A+2*x+2]+=C*ut,V(I,2*A+2*x+2)}for(A=0;A<v;A++)I[A]=I[2*A+1]<<16|I[2*A];for(A=v;A<2*v;A++)I[A]=0;return new a(I,0)};function V(T,v){for(;(T[v]&65535)!=T[v];)T[v+1]+=T[v]>>>16,T[v]&=65535,v++}function ie(T,v){this.g=T,this.h=v}function re(T,v){if(B(v))throw Error("division by zero");if(B(T))return new ie(S,S);if(G(T))return v=re($(T),v),new ie($(v.g),$(v.h));if(G(v))return v=re(T,$(v)),new ie($(v.g),v.h);if(30<T.g.length){if(G(T)||G(v))throw Error("slowDivide_ only works with positive integers.");for(var I=P,A=v;0>=A.l(T);)I=g(I),A=g(A);var x=le(I,1),C=le(A,1);for(A=le(A,2),I=le(I,2);!B(A);){var w=C.add(A);0>=w.l(T)&&(x=x.add(I),C=w),A=le(A,1),I=le(I,1)}return v=Y(T,x.j(v)),new ie(x,v)}for(x=S;0<=T.l(v);){for(I=Math.max(1,Math.floor(T.m()/v.m())),A=Math.ceil(Math.log(I)/Math.LN2),A=48>=A?1:Math.pow(2,A-48),C=p(I),w=C.j(v);G(w)||0<w.l(T);)I-=A,C=p(I),w=C.j(v);B(C)&&(C=P),x=x.add(C),T=Y(T,w)}return new ie(x,T)}n.A=function(T){return re(this,T).h},n.and=function(T){for(var v=Math.max(this.g.length,T.g.length),I=[],A=0;A<v;A++)I[A]=this.i(A)&T.i(A);return new a(I,this.h&T.h)},n.or=function(T){for(var v=Math.max(this.g.length,T.g.length),I=[],A=0;A<v;A++)I[A]=this.i(A)|T.i(A);return new a(I,this.h|T.h)},n.xor=function(T){for(var v=Math.max(this.g.length,T.g.length),I=[],A=0;A<v;A++)I[A]=this.i(A)^T.i(A);return new a(I,this.h^T.h)};function g(T){for(var v=T.g.length+1,I=[],A=0;A<v;A++)I[A]=T.i(A)<<1|T.i(A-1)>>>31;return new a(I,T.h)}function le(T,v){var I=v>>5;v%=32;for(var A=T.g.length-I,x=[],C=0;C<A;C++)x[C]=0<v?T.i(C+I)>>>v|T.i(C+I+1)<<32-v:T.i(C+I);return new a(x,T.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Ja=Kh.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=p,a.fromString=_,un=Kh.Integer=a}).apply(typeof Gh!="undefined"?Gh:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var Ws=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},jt={};var Ya,Og,Ar,Xa,Pi,Qs,Za,ec,tc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(s,c,l){return s==Array.prototype||s==Object.prototype||(s[c]=l.value),s};function t(s){s=[typeof globalThis=="object"&&globalThis,s,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ws=="object"&&Ws];for(var c=0;c<s.length;++c){var l=s[c];if(l&&l.Math==Math)return l}throw Error("Cannot find global object")}var r=t(this);function i(s,c){if(c)e:{var l=r;s=s.split(".");for(var m=0;m<s.length-1;m++){var k=s[m];if(!(k in l))break e;l=l[k]}s=s[s.length-1],m=l[s],c=c(m),c!=m&&c!=null&&e(l,s,{configurable:!0,writable:!0,value:c})}}function o(s,c){s instanceof String&&(s+="");var l=0,m=!1,k={next:function(){if(!m&&l<s.length){var O=l++;return{value:c(O,s[O]),done:!1}}return m=!0,{done:!0,value:void 0}}};return k[Symbol.iterator]=function(){return k},k}i("Array.prototype.values",function(s){return s||function(){return o(this,function(c,l){return l})}});var a=a||{},u=this||self;function d(s){var c=typeof s;return c=c!="object"?c:s?Array.isArray(s)?"array":c:"null",c=="array"||c=="object"&&typeof s.length=="number"}function p(s){var c=typeof s;return c=="object"&&s!=null||c=="function"}function _(s,c,l){return s.call.apply(s.bind,arguments)}function S(s,c,l){if(!s)throw Error();if(2<arguments.length){var m=Array.prototype.slice.call(arguments,2);return function(){var k=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(k,m),s.apply(c,k)}}return function(){return s.apply(c,arguments)}}function P(s,c,l){return P=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?_:S,P.apply(null,arguments)}function M(s,c){var l=Array.prototype.slice.call(arguments,1);return function(){var m=l.slice();return m.push.apply(m,arguments),s.apply(this,m)}}function B(s,c){function l(){}l.prototype=c.prototype,s.aa=c.prototype,s.prototype=new l,s.prototype.constructor=s,s.Qb=function(m,k,O){for(var q=Array(arguments.length-2),ge=2;ge<arguments.length;ge++)q[ge-2]=arguments[ge];return c.prototype[k].apply(m,q)}}function G(s){let c=s.length;if(0<c){let l=Array(c);for(let m=0;m<c;m++)l[m]=s[m];return l}return[]}function $(s,c){for(let l=1;l<arguments.length;l++){let m=arguments[l];if(d(m)){let k=s.length||0,O=m.length||0;s.length=k+O;for(let q=0;q<O;q++)s[k+q]=m[q]}else s.push(m)}}class Y{constructor(c,l){this.i=c,this.j=l,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function V(s){return/^[\s\xa0]*$/.test(s)}function ie(){var s=u.navigator;return s&&(s=s.userAgent)?s:""}function re(s){return re[" "](s),s}re[" "]=function(){};var g=ie().indexOf("Gecko")!=-1&&!(ie().toLowerCase().indexOf("webkit")!=-1&&ie().indexOf("Edge")==-1)&&!(ie().indexOf("Trident")!=-1||ie().indexOf("MSIE")!=-1)&&ie().indexOf("Edge")==-1;function le(s,c,l){for(let m in s)c.call(l,s[m],m,s)}function T(s,c){for(let l in s)c.call(void 0,s[l],l,s)}function v(s){let c={};for(let l in s)c[l]=s[l];return c}let I="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function A(s,c){let l,m;for(let k=1;k<arguments.length;k++){m=arguments[k];for(l in m)s[l]=m[l];for(let O=0;O<I.length;O++)l=I[O],Object.prototype.hasOwnProperty.call(m,l)&&(s[l]=m[l])}}function x(s){var c=1;s=s.split(":");let l=[];for(;0<c&&s.length;)l.push(s.shift()),c--;return s.length&&l.push(s.join(":")),l}function C(s){u.setTimeout(()=>{throw s},0)}function w(){var s=ht;let c=null;return s.g&&(c=s.g,s.g=s.g.next,s.g||(s.h=null),c.next=null),c}class ut{constructor(){this.h=this.g=null}add(c,l){let m=Ce.get();m.set(c,l),this.h?this.h.next=m:this.g=m,this.h=m}}var Ce=new Y(()=>new rr,s=>s.reset());class rr{constructor(){this.next=this.g=this.h=null}set(c,l){this.h=c,this.g=l,this.next=null}reset(){this.next=this.g=this.h=null}}let Je,lt=!1,ht=new ut,Ot=()=>{let s=u.Promise.resolve(void 0);Je=()=>{s.then(ir)}};var ir=()=>{for(var s;s=w();){try{s.h.call(s.g)}catch(l){C(l)}var c=Ce;c.j(s),100>c.h&&(c.h++,s.next=c.g,c.g=s)}lt=!1};function dt(){this.s=this.s,this.C=this.C}dt.prototype.s=!1,dt.prototype.ma=function(){this.s||(this.s=!0,this.N())},dt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Oe(s,c){this.type=s,this.g=this.target=c,this.defaultPrevented=!1}Oe.prototype.h=function(){this.defaultPrevented=!0};var mn=function(){if(!u.addEventListener||!Object.defineProperty)return!1;var s=!1,c=Object.defineProperty({},"passive",{get:function(){s=!0}});try{let l=()=>{};u.addEventListener("test",l,c),u.removeEventListener("test",l,c)}catch{}return s}();function it(s,c){if(Oe.call(this,s?s.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,s){var l=this.type=s.type,m=s.changedTouches&&s.changedTouches.length?s.changedTouches[0]:null;if(this.target=s.target||s.srcElement,this.g=c,c=s.relatedTarget){if(g){e:{try{re(c.nodeName);var k=!0;break e}catch{}k=!1}k||(c=null)}}else l=="mouseover"?c=s.fromElement:l=="mouseout"&&(c=s.toElement);this.relatedTarget=c,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0),this.button=s.button,this.key=s.key||"",this.ctrlKey=s.ctrlKey,this.altKey=s.altKey,this.shiftKey=s.shiftKey,this.metaKey=s.metaKey,this.pointerId=s.pointerId||0,this.pointerType=typeof s.pointerType=="string"?s.pointerType:Wt[s.pointerType]||"",this.state=s.state,this.i=s,s.defaultPrevented&&it.aa.h.call(this)}}B(it,Oe);var Wt={2:"touch",3:"pen",4:"mouse"};it.prototype.h=function(){it.aa.h.call(this);var s=this.i;s.preventDefault?s.preventDefault():s.returnValue=!1};var Vt="closure_listenable_"+(1e6*Math.random()|0),Ko=0;function st(s,c,l,m,k){this.listener=s,this.proxy=null,this.src=c,this.type=l,this.capture=!!m,this.ha=k,this.key=++Ko,this.da=this.fa=!1}function Qt(s){s.da=!0,s.listener=null,s.proxy=null,s.src=null,s.ha=null}function gn(s){this.src=s,this.g={},this.h=0}gn.prototype.add=function(s,c,l,m,k){var O=s.toString();s=this.g[O],s||(s=this.g[O]=[],this.h++);var q=pe(s,c,m,k);return-1<q?(c=s[q],l||(c.fa=!1)):(c=new st(c,this.src,O,!!m,k),c.fa=l,s.push(c)),c};function zr(s,c){var l=c.type;if(l in s.g){var m=s.g[l],k=Array.prototype.indexOf.call(m,c,void 0),O;(O=0<=k)&&Array.prototype.splice.call(m,k,1),O&&(Qt(c),s.g[l].length==0&&(delete s.g[l],s.h--))}}function pe(s,c,l,m){for(var k=0;k<s.length;++k){var O=s[k];if(!O.da&&O.listener==c&&O.capture==!!l&&O.ha==m)return k}return-1}var De="closure_lm_"+(1e6*Math.random()|0),Gr={};function Kr(s,c,l,m,k){if(m&&m.once)return os(s,c,l,m,k);if(Array.isArray(c)){for(var O=0;O<c.length;O++)Kr(s,c[O],l,m,k);return null}return l=sr(l),s&&s[Vt]?s.K(c,l,p(m)?!!m.capture:!!m,k):Jt(s,c,l,!1,m,k)}function Jt(s,c,l,m,k,O){if(!c)throw Error("Invalid event type");var q=p(k)?!!k.capture:!!k,ge=Qr(s);if(ge||(s[De]=ge=new gn(s)),l=ge.add(c,l,m,q,O),l.proxy)return l;if(m=Hr(),l.proxy=m,m.src=s,m.listener=l,s.addEventListener)mn||(k=q),k===void 0&&(k=!1),s.addEventListener(c.toString(),m,k);else if(s.attachEvent)s.attachEvent(Yt(c.toString()),m);else if(s.addListener&&s.removeListener)s.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return l}function Hr(){function s(l){return c.call(s.src,s.listener,l)}let c=cs;return s}function os(s,c,l,m,k){if(Array.isArray(c)){for(var O=0;O<c.length;O++)os(s,c[O],l,m,k);return null}return l=sr(l),s&&s[Vt]?s.L(c,l,p(m)?!!m.capture:!!m,k):Jt(s,c,l,!0,m,k)}function as(s,c,l,m,k){if(Array.isArray(c))for(var O=0;O<c.length;O++)as(s,c[O],l,m,k);else m=p(m)?!!m.capture:!!m,l=sr(l),s&&s[Vt]?(s=s.i,c=String(c).toString(),c in s.g&&(O=s.g[c],l=pe(O,l,m,k),-1<l&&(Qt(O[l]),Array.prototype.splice.call(O,l,1),O.length==0&&(delete s.g[c],s.h--)))):s&&(s=Qr(s))&&(c=s.g[c.toString()],s=-1,c&&(s=pe(c,l,m,k)),(l=-1<s?c[s]:null)&&Wr(l))}function Wr(s){if(typeof s!="number"&&s&&!s.da){var c=s.src;if(c&&c[Vt])zr(c.i,s);else{var l=s.type,m=s.proxy;c.removeEventListener?c.removeEventListener(l,m,s.capture):c.detachEvent?c.detachEvent(Yt(l),m):c.addListener&&c.removeListener&&c.removeListener(m),(l=Qr(c))?(zr(l,s),l.h==0&&(l.src=null,c[De]=null)):Qt(s)}}}function Yt(s){return s in Gr?Gr[s]:Gr[s]="on"+s}function cs(s,c){if(s.da)s=!0;else{c=new it(c,this);var l=s.listener,m=s.ha||s.src;s.fa&&Wr(s),s=l.call(m,c)}return s}function Qr(s){return s=s[De],s instanceof gn?s:null}var Ye="__closure_events_fn_"+(1e9*Math.random()>>>0);function sr(s){return typeof s=="function"?s:(s[Ye]||(s[Ye]=function(c){return s.handleEvent(c)}),s[Ye])}function Ne(){dt.call(this),this.i=new gn(this),this.M=this,this.F=null}B(Ne,dt),Ne.prototype[Vt]=!0,Ne.prototype.removeEventListener=function(s,c,l,m){as(this,s,c,l,m)};function Te(s,c){var l,m=s.F;if(m)for(l=[];m;m=m.F)l.push(m);if(s=s.M,m=c.type||c,typeof c=="string")c=new Oe(c,s);else if(c instanceof Oe)c.target=c.target||s;else{var k=c;c=new Oe(m,s),A(c,k)}if(k=!0,l)for(var O=l.length-1;0<=O;O--){var q=c.g=l[O];k=ne(q,m,!0,c)&&k}if(q=c.g=s,k=ne(q,m,!0,c)&&k,k=ne(q,m,!1,c)&&k,l)for(O=0;O<l.length;O++)q=c.g=l[O],k=ne(q,m,!1,c)&&k}Ne.prototype.N=function(){if(Ne.aa.N.call(this),this.i){var s=this.i,c;for(c in s.g){for(var l=s.g[c],m=0;m<l.length;m++)Qt(l[m]);delete s.g[c],s.h--}}this.F=null},Ne.prototype.K=function(s,c,l,m){return this.i.add(String(s),c,!1,l,m)},Ne.prototype.L=function(s,c,l,m){return this.i.add(String(s),c,!0,l,m)};function ne(s,c,l,m){if(c=s.i.g[String(c)],!c)return!0;c=c.concat();for(var k=!0,O=0;O<c.length;++O){var q=c[O];if(q&&!q.da&&q.capture==l){var ge=q.listener,Ue=q.ha||q.src;q.fa&&zr(s.i,q),k=ge.call(Ue,m)!==!1&&k}}return k&&!m.defaultPrevented}function Jr(s,c,l){if(typeof s=="function")l&&(s=P(s,l));else if(s&&typeof s.handleEvent=="function")s=P(s.handleEvent,s);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:u.setTimeout(s,c||0)}function Lt(s){s.g=Jr(()=>{s.g=null,s.i&&(s.i=!1,Lt(s))},s.l);let c=s.h;s.h=null,s.m.apply(null,c)}class yn extends dt{constructor(c,l){super(),this.m=c,this.l=l,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:Lt(this)}N(){super.N(),this.g&&(u.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function _n(s){dt.call(this),this.h=s,this.g={}}B(_n,dt);var Ve=[];function us(s){le(s.g,function(c,l){this.g.hasOwnProperty(l)&&Wr(c)},s),s.g={}}_n.prototype.N=function(){_n.aa.N.call(this),us(this)},_n.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var vn=u.JSON.stringify,or=u.JSON.parse,Ho=class{stringify(s){return u.JSON.stringify(s,void 0)}parse(s){return u.JSON.parse(s,void 0)}};function Mt(){}Mt.prototype.h=null;function ar(s){return s.h||(s.h=s.i())}function cr(){}var Xt={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Zt(){Oe.call(this,"d")}B(Zt,Oe);function Yr(){Oe.call(this,"c")}B(Yr,Oe);var Ft={},en=null;function wn(){return en=en||new Ne}Ft.La="serverreachability";function Xr(s){Oe.call(this,Ft.La,s)}B(Xr,Oe);function Xe(s){let c=wn();Te(c,new Xr(c))}Ft.STAT_EVENT="statevent";function Zr(s,c){Oe.call(this,Ft.STAT_EVENT,s),this.stat=c}B(Zr,Oe);function Fe(s){let c=wn();Te(c,new Zr(c,s))}Ft.Ma="timingevent";function In(s,c){Oe.call(this,Ft.Ma,s),this.size=c}B(In,Oe);function Et(s,c){if(typeof s!="function")throw Error("Fn must not be null and must be a function");return u.setTimeout(function(){s()},c)}function bn(){this.g=!0}bn.prototype.xa=function(){this.g=!1};function Wo(s,c,l,m,k,O){s.info(function(){if(s.g)if(O)for(var q="",ge=O.split("&"),Ue=0;Ue<ge.length;Ue++){var ce=ge[Ue].split("=");if(1<ce.length){var qe=ce[0];ce=ce[1];var Be=qe.split("_");q=2<=Be.length&&Be[1]=="type"?q+(qe+"="+ce+"&"):q+(qe+"=redacted&")}}else q=null;else q=O;return"XMLHTTP REQ ("+m+") [attempt "+k+"]: "+c+`
`+l+`
`+q})}function Qo(s,c,l,m,k,O,q){s.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+k+"]: "+c+`
`+l+`
`+O+" "+q})}function ye(s,c,l,m){s.info(function(){return"XMLHTTP TEXT ("+c+"): "+Ae(s,l)+(m?" "+m:"")})}function he(s,c){s.info(function(){return"TIMEOUT: "+c})}bn.prototype.info=function(){};function Ae(s,c){if(!s.g)return c;if(!c)return null;try{var l=JSON.parse(c);if(l){for(s=0;s<l.length;s++)if(Array.isArray(l[s])){var m=l[s];if(!(2>m.length)){var k=m[1];if(Array.isArray(k)&&!(1>k.length)){var O=k[0];if(O!="noop"&&O!="stop"&&O!="close")for(var q=1;q<k.length;q++)k[q]=""}}}}return vn(l)}catch{return c}}var En={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},ls={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ei;function Tn(){}B(Tn,Mt),Tn.prototype.g=function(){return new XMLHttpRequest},Tn.prototype.i=function(){return{}},ei=new Tn;function ft(s,c,l,m){this.j=s,this.i=c,this.l=l,this.R=m||1,this.U=new _n(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new ti}function ti(){this.i=null,this.g="",this.h=!1}var ni={},ri={};function ur(s,c,l){s.L=1,s.v=dr(Q(c)),s.m=l,s.P=!0,hs(s,null)}function hs(s,c){s.F=Date.now(),lr(s),s.A=Q(s.v);var l=s.A,m=s.R;Array.isArray(m)||(m=[String(m)]),fl(l.i,"t",m),s.C=0,l=s.j.J,s.h=new ti,s.g=Cl(s.j,l?c:null,!s.m),0<s.O&&(s.M=new yn(P(s.Y,s,s.g),s.O)),c=s.U,l=s.g,m=s.ca;var k="readystatechange";Array.isArray(k)||(k&&(Ve[0]=k.toString()),k=Ve);for(var O=0;O<k.length;O++){var q=Kr(l,k[O],m||c.handleEvent,!1,c.h||c);if(!q)break;c.g[q.key]=q}c=s.H?v(s.H):{},s.m?(s.u||(s.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",s.g.ea(s.A,s.u,s.m,c)):(s.u="GET",s.g.ea(s.A,s.u,null,c)),Xe(),Wo(s.i,s.u,s.A,s.l,s.R,s.m)}ft.prototype.ca=function(s){s=s.target;let c=this.M;c&&Ut(s)==3?c.j():this.Y(s)},ft.prototype.Y=function(s){try{if(s==this.g)e:{let Be=Ut(this.g);var c=this.g.Ba();let mr=this.g.Z();if(!(3>Be)&&(Be!=3||this.g&&(this.h.h||this.g.oa()||wl(this.g)))){this.J||Be!=4||c==7||(c==8||0>=mr?Xe(3):Xe(2)),An(this);var l=this.g.Z();this.X=l;t:if(ii(this)){var m=wl(this.g);s="";var k=m.length,O=Ut(this.g)==4;if(!this.h.i){if(typeof TextDecoder=="undefined"){mt(this),pt(this);var q="";break t}this.h.i=new u.TextDecoder}for(c=0;c<k;c++)this.h.h=!0,s+=this.h.i.decode(m[c],{stream:!(O&&c==k-1)});m.length=0,this.h.g+=s,this.C=0,q=this.h.g}else q=this.g.oa();if(this.o=l==200,Qo(this.i,this.u,this.A,this.l,this.R,Be,l),this.o){if(this.T&&!this.K){t:{if(this.g){var ge,Ue=this.g;if((ge=Ue.g?Ue.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!V(ge)){var ce=ge;break t}}ce=null}if(l=ce)ye(this.i,this.l,l,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Sn(this,l);else{this.o=!1,this.s=3,Fe(12),mt(this),pt(this);break e}}if(this.P){l=!0;let gt;for(;!this.J&&this.C<q.length;)if(gt=Jo(this,q),gt==ri){Be==4&&(this.s=4,Fe(14),l=!1),ye(this.i,this.l,null,"[Incomplete Response]");break}else if(gt==ni){this.s=4,Fe(15),ye(this.i,this.l,q,"[Invalid Chunk]"),l=!1;break}else ye(this.i,this.l,gt,null),Sn(this,gt);if(ii(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Be!=4||q.length!=0||this.h.h||(this.s=1,Fe(16),l=!1),this.o=this.o&&l,!l)ye(this.i,this.l,q,"[Invalid Chunked Response]"),mt(this),pt(this);else if(0<q.length&&!this.W){this.W=!0;var qe=this.j;qe.g==this&&qe.ba&&!qe.M&&(qe.j.info("Great, no buffering proxy detected. Bytes received: "+q.length),ta(qe),qe.M=!0,Fe(11))}}else ye(this.i,this.l,q,null),Sn(this,q);Be==4&&mt(this),this.o&&!this.J&&(Be==4?xl(this.j,this):(this.o=!1,lr(this)))}else Yf(this.g),l==400&&0<q.indexOf("Unknown SID")?(this.s=3,Fe(12)):(this.s=0,Fe(13)),mt(this),pt(this)}}}catch{}finally{}};function ii(s){return s.g?s.u=="GET"&&s.L!=2&&s.j.Ca:!1}function Jo(s,c){var l=s.C,m=c.indexOf(`
`,l);return m==-1?ri:(l=Number(c.substring(l,m)),isNaN(l)?ni:(m+=1,m+l>c.length?ri:(c=c.slice(m,m+l),s.C=m+l,c)))}ft.prototype.cancel=function(){this.J=!0,mt(this)};function lr(s){s.S=Date.now()+s.I,si(s,s.I)}function si(s,c){if(s.B!=null)throw Error("WatchDog timer not null");s.B=Et(P(s.ba,s),c)}function An(s){s.B&&(u.clearTimeout(s.B),s.B=null)}ft.prototype.ba=function(){this.B=null;let s=Date.now();0<=s-this.S?(he(this.i,this.A),this.L!=2&&(Xe(),Fe(17)),mt(this),this.s=2,pt(this)):si(this,this.S-s)};function pt(s){s.j.G==0||s.J||xl(s.j,s)}function mt(s){An(s);var c=s.M;c&&typeof c.ma=="function"&&c.ma(),s.M=null,us(s.U),s.g&&(c=s.g,s.g=null,c.abort(),c.ma())}function Sn(s,c){try{var l=s.j;if(l.G!=0&&(l.g==s||h(l.h,s))){if(!s.K&&h(l.h,s)&&l.G==3){try{var m=l.Da.g.parse(c)}catch{m=null}if(Array.isArray(m)&&m.length==3){var k=m;if(k[0]==0){e:if(!l.u){if(l.g)if(l.g.F+3e3<s.F)ys(l),ms(l);else break e;ea(l),Fe(18)}}else l.za=k[1],0<l.za-l.T&&37500>k[2]&&l.F&&l.v==0&&!l.C&&(l.C=Et(P(l.Za,l),6e3));if(1>=ds(l.h)&&l.ca){try{l.ca()}catch{}l.ca=void 0}}else xn(l,11)}else if((s.K||l.g==s)&&ys(l),!V(c))for(k=l.Da.g.parse(c),c=0;c<k.length;c++){let ce=k[c];if(l.T=ce[0],ce=ce[1],l.G==2)if(ce[0]=="c"){l.K=ce[1],l.ia=ce[2];let qe=ce[3];qe!=null&&(l.la=qe,l.j.info("VER="+l.la));let Be=ce[4];Be!=null&&(l.Aa=Be,l.j.info("SVER="+l.Aa));let mr=ce[5];mr!=null&&typeof mr=="number"&&0<mr&&(m=1.5*mr,l.L=m,l.j.info("backChannelRequestTimeoutMs_="+m)),m=l;let gt=s.g;if(gt){let vs=gt.g?gt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(vs){var O=m.h;O.g||vs.indexOf("spdy")==-1&&vs.indexOf("quic")==-1&&vs.indexOf("h2")==-1||(O.j=O.l,O.g=new Set,O.h&&(f(O,O.h),O.h=null))}if(m.D){let na=gt.g?gt.g.getResponseHeader("X-HTTP-Session-Id"):null;na&&(m.ya=na,me(m.I,m.D,na))}}l.G=3,l.l&&l.l.ua(),l.ba&&(l.R=Date.now()-s.F,l.j.info("Handshake RTT: "+l.R+"ms")),m=l;var q=s;if(m.qa=Pl(m,m.J?m.ia:null,m.W),q.K){y(m.h,q);var ge=q,Ue=m.L;Ue&&(ge.I=Ue),ge.B&&(An(ge),lr(ge)),m.g=q}else Al(m);0<l.i.length&&gs(l)}else ce[0]!="stop"&&ce[0]!="close"||xn(l,7);else l.G==3&&(ce[0]=="stop"||ce[0]=="close"?ce[0]=="stop"?xn(l,7):Zo(l):ce[0]!="noop"&&l.l&&l.l.ta(ce),l.v=0)}}Xe(4)}catch{}}var Yo=class{constructor(s,c){this.g=s,this.map=c}};function oi(s){this.l=s||10,u.PerformanceNavigationTiming?(s=u.performance.getEntriesByType("navigation"),s=0<s.length&&(s[0].nextHopProtocol=="hq"||s[0].nextHopProtocol=="h2")):s=!!(u.chrome&&u.chrome.loadTimes&&u.chrome.loadTimes()&&u.chrome.loadTimes().wasFetchedViaSpdy),this.j=s?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function ai(s){return s.h?!0:s.g?s.g.size>=s.j:!1}function ds(s){return s.h?1:s.g?s.g.size:0}function h(s,c){return s.h?s.h==c:s.g?s.g.has(c):!1}function f(s,c){s.g?s.g.add(c):s.h=c}function y(s,c){s.h&&s.h==c?s.h=null:s.g&&s.g.has(c)&&s.g.delete(c)}oi.prototype.cancel=function(){if(this.i=E(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let s of this.g.values())s.cancel();this.g.clear()}};function E(s){if(s.h!=null)return s.i.concat(s.h.D);if(s.g!=null&&s.g.size!==0){let c=s.i;for(let l of s.g.values())c=c.concat(l.D);return c}return G(s.i)}function b(s){if(s.V&&typeof s.V=="function")return s.V();if(typeof Map!="undefined"&&s instanceof Map||typeof Set!="undefined"&&s instanceof Set)return Array.from(s.values());if(typeof s=="string")return s.split("");if(d(s)){for(var c=[],l=s.length,m=0;m<l;m++)c.push(s[m]);return c}c=[],l=0;for(m in s)c[l++]=s[m];return c}function D(s){if(s.na&&typeof s.na=="function")return s.na();if(!s.V||typeof s.V!="function"){if(typeof Map!="undefined"&&s instanceof Map)return Array.from(s.keys());if(!(typeof Set!="undefined"&&s instanceof Set)){if(d(s)||typeof s=="string"){var c=[];s=s.length;for(var l=0;l<s;l++)c.push(l);return c}c=[],l=0;for(let m in s)c[l++]=m;return c}}}function R(s,c){if(s.forEach&&typeof s.forEach=="function")s.forEach(c,void 0);else if(d(s)||typeof s=="string")Array.prototype.forEach.call(s,c,void 0);else for(var l=D(s),m=b(s),k=m.length,O=0;O<k;O++)c.call(void 0,m[O],l&&l[O],s)}var N=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function F(s,c){if(s){s=s.split("&");for(var l=0;l<s.length;l++){var m=s[l].indexOf("="),k=null;if(0<=m){var O=s[l].substring(0,m);k=s[l].substring(m+1)}else O=s[l];c(O,k?decodeURIComponent(k.replace(/\+/g," ")):"")}}}function H(s){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,s instanceof H){this.h=s.h,z(this,s.j),this.o=s.o,this.g=s.g,Ee(this,s.s),this.l=s.l;var c=s.i,l=new ci;l.i=c.i,c.g&&(l.g=new Map(c.g),l.h=c.h),hr(this,l),this.m=s.m}else s&&(c=String(s).match(N))?(this.h=!1,z(this,c[1]||"",!0),this.o=de(c[2]||""),this.g=de(c[3]||"",!0),Ee(this,c[4]),this.l=de(c[5]||"",!0),hr(this,c[6]||"",!0),this.m=de(c[7]||"")):(this.h=!1,this.i=new ci(null,this.h))}H.prototype.toString=function(){var s=[],c=this.j;c&&s.push(Se(c,ll,!0),":");var l=this.g;return(l||c=="file")&&(s.push("//"),(c=this.o)&&s.push(Se(c,ll,!0),"@"),s.push(encodeURIComponent(String(l)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),l=this.s,l!=null&&s.push(":",String(l))),(l=this.l)&&(this.g&&l.charAt(0)!="/"&&s.push("/"),s.push(Se(l,l.charAt(0)=="/"?qf:$f,!0))),(l=this.i.toString())&&s.push("?",l),(l=this.m)&&s.push("#",Se(l,jf)),s.join("")};function Q(s){return new H(s)}function z(s,c,l){s.j=l?de(c,!0):c,s.j&&(s.j=s.j.replace(/:$/,""))}function Ee(s,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);s.s=c}else s.s=null}function hr(s,c,l){c instanceof ci?(s.i=c,zf(s.i,s.h)):(l||(c=Se(c,Bf)),s.i=new ci(c,s.h))}function me(s,c,l){s.i.set(c,l)}function dr(s){return me(s,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),s}function de(s,c){return s?c?decodeURI(s.replace(/%25/g,"%2525")):decodeURIComponent(s):""}function Se(s,c,l){return typeof s=="string"?(s=encodeURI(s).replace(c,Uf),l&&(s=s.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),s):null}function Uf(s){return s=s.charCodeAt(0),"%"+(s>>4&15).toString(16)+(s&15).toString(16)}var ll=/[#\/\?@]/g,$f=/[#\?:]/g,qf=/[#\?]/g,Bf=/[#\?@]/g,jf=/#/g;function ci(s,c){this.h=this.g=null,this.i=s||null,this.j=!!c}function tn(s){s.g||(s.g=new Map,s.h=0,s.i&&F(s.i,function(c,l){s.add(decodeURIComponent(c.replace(/\+/g," ")),l)}))}n=ci.prototype,n.add=function(s,c){tn(this),this.i=null,s=fr(this,s);var l=this.g.get(s);return l||this.g.set(s,l=[]),l.push(c),this.h+=1,this};function hl(s,c){tn(s),c=fr(s,c),s.g.has(c)&&(s.i=null,s.h-=s.g.get(c).length,s.g.delete(c))}function dl(s,c){return tn(s),c=fr(s,c),s.g.has(c)}n.forEach=function(s,c){tn(this),this.g.forEach(function(l,m){l.forEach(function(k){s.call(c,k,m,this)},this)},this)},n.na=function(){tn(this);let s=Array.from(this.g.values()),c=Array.from(this.g.keys()),l=[];for(let m=0;m<c.length;m++){let k=s[m];for(let O=0;O<k.length;O++)l.push(c[m])}return l},n.V=function(s){tn(this);let c=[];if(typeof s=="string")dl(this,s)&&(c=c.concat(this.g.get(fr(this,s))));else{s=Array.from(this.g.values());for(let l=0;l<s.length;l++)c=c.concat(s[l])}return c},n.set=function(s,c){return tn(this),this.i=null,s=fr(this,s),dl(this,s)&&(this.h-=this.g.get(s).length),this.g.set(s,[c]),this.h+=1,this},n.get=function(s,c){return s?(s=this.V(s),0<s.length?String(s[0]):c):c};function fl(s,c,l){hl(s,c),0<l.length&&(s.i=null,s.g.set(fr(s,c),G(l)),s.h+=l.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let s=[],c=Array.from(this.g.keys());for(var l=0;l<c.length;l++){var m=c[l];let O=encodeURIComponent(String(m)),q=this.V(m);for(m=0;m<q.length;m++){var k=O;q[m]!==""&&(k+="="+encodeURIComponent(String(q[m]))),s.push(k)}}return this.i=s.join("&")};function fr(s,c){return c=String(c),s.j&&(c=c.toLowerCase()),c}function zf(s,c){c&&!s.j&&(tn(s),s.i=null,s.g.forEach(function(l,m){var k=m.toLowerCase();m!=k&&(hl(this,m),fl(this,k,l))},s)),s.j=c}function Gf(s,c){let l=new bn;if(u.Image){let m=new Image;m.onload=M(nn,l,"TestLoadImage: loaded",!0,c,m),m.onerror=M(nn,l,"TestLoadImage: error",!1,c,m),m.onabort=M(nn,l,"TestLoadImage: abort",!1,c,m),m.ontimeout=M(nn,l,"TestLoadImage: timeout",!1,c,m),u.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=s}else c(!1)}function Kf(s,c){let l=new bn,m=new AbortController,k=setTimeout(()=>{m.abort(),nn(l,"TestPingServer: timeout",!1,c)},1e4);fetch(s,{signal:m.signal}).then(O=>{clearTimeout(k),O.ok?nn(l,"TestPingServer: ok",!0,c):nn(l,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(k),nn(l,"TestPingServer: error",!1,c)})}function nn(s,c,l,m,k){try{k&&(k.onload=null,k.onerror=null,k.onabort=null,k.ontimeout=null),m(l)}catch{}}function Hf(){this.g=new Ho}function Wf(s,c,l){let m=l||"";try{R(s,function(k,O){let q=k;p(k)&&(q=vn(k)),c.push(m+O+"="+encodeURIComponent(q))})}catch(k){throw c.push(m+"type="+encodeURIComponent("_badmap")),k}}function ui(s){this.l=s.Ub||null,this.j=s.eb||!1}B(ui,Mt),ui.prototype.g=function(){return new fs(this.l,this.j)},ui.prototype.i=function(s){return function(){return s}}({});function fs(s,c){Ne.call(this),this.D=s,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}B(fs,Ne),n=fs.prototype,n.open=function(s,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=s,this.A=c,this.readyState=1,hi(this)},n.send=function(s){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};s&&(c.body=s),(this.D||u).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,li(this)),this.readyState=0},n.Sa=function(s){if(this.g&&(this.l=s,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=s.headers,this.readyState=2,hi(this)),this.g&&(this.readyState=3,hi(this),this.g)))if(this.responseType==="arraybuffer")s.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof u.ReadableStream!="undefined"&&"body"in s){if(this.j=s.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;pl(this)}else s.text().then(this.Ra.bind(this),this.ga.bind(this))};function pl(s){s.j.read().then(s.Pa.bind(s)).catch(s.ga.bind(s))}n.Pa=function(s){if(this.g){if(this.o&&s.value)this.response.push(s.value);else if(!this.o){var c=s.value?s.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!s.done}))&&(this.response=this.responseText+=c)}s.done?li(this):hi(this),this.readyState==3&&pl(this)}},n.Ra=function(s){this.g&&(this.response=this.responseText=s,li(this))},n.Qa=function(s){this.g&&(this.response=s,li(this))},n.ga=function(){this.g&&li(this)};function li(s){s.readyState=4,s.l=null,s.j=null,s.v=null,hi(s)}n.setRequestHeader=function(s,c){this.u.append(s,c)},n.getResponseHeader=function(s){return this.h&&this.h.get(s.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let s=[],c=this.h.entries();for(var l=c.next();!l.done;)l=l.value,s.push(l[0]+": "+l[1]),l=c.next();return s.join(`\r
`)};function hi(s){s.onreadystatechange&&s.onreadystatechange.call(s)}Object.defineProperty(fs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(s){this.m=s?"include":"same-origin"}});function ml(s){let c="";return le(s,function(l,m){c+=m,c+=":",c+=l,c+=`\r
`}),c}function Xo(s,c,l){e:{for(m in l){var m=!1;break e}m=!0}m||(l=ml(l),typeof s=="string"?l!=null&&encodeURIComponent(String(l)):me(s,c,l))}function Ie(s){Ne.call(this),this.headers=new Map,this.o=s||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}B(Ie,Ne);var Qf=/^https?$/i,Jf=["POST","PUT"];n=Ie.prototype,n.Ha=function(s){this.J=s},n.ea=function(s,c,l,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+s);c=c?c.toUpperCase():"GET",this.D=s,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ei.g(),this.v=this.o?ar(this.o):ar(ei),this.g.onreadystatechange=P(this.Ea,this);try{this.B=!0,this.g.open(c,String(s),!0),this.B=!1}catch(O){gl(this,O);return}if(s=l||"",l=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var k in m)l.set(k,m[k]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(let O of m.keys())l.set(O,m.get(O));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(l.keys()).find(O=>O.toLowerCase()=="content-type"),k=u.FormData&&s instanceof u.FormData,!(0<=Array.prototype.indexOf.call(Jf,c,void 0))||m||k||l.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[O,q]of l)this.g.setRequestHeader(O,q);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{vl(this),this.u=!0,this.g.send(s),this.u=!1}catch(O){gl(this,O)}};function gl(s,c){s.h=!1,s.g&&(s.j=!0,s.g.abort(),s.j=!1),s.l=c,s.m=5,yl(s),ps(s)}function yl(s){s.A||(s.A=!0,Te(s,"complete"),Te(s,"error"))}n.abort=function(s){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=s||7,Te(this,"complete"),Te(this,"abort"),ps(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ps(this,!0)),Ie.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?_l(this):this.bb())},n.bb=function(){_l(this)};function _l(s){if(s.h&&typeof a!="undefined"&&(!s.v[1]||Ut(s)!=4||s.Z()!=2)){if(s.u&&Ut(s)==4)Jr(s.Ea,0,s);else if(Te(s,"readystatechange"),Ut(s)==4){s.h=!1;try{let q=s.Z();e:switch(q){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break e;default:c=!1}var l;if(!(l=c)){var m;if(m=q===0){var k=String(s.D).match(N)[1]||null;!k&&u.self&&u.self.location&&(k=u.self.location.protocol.slice(0,-1)),m=!Qf.test(k?k.toLowerCase():"")}l=m}if(l)Te(s,"complete"),Te(s,"success");else{s.m=6;try{var O=2<Ut(s)?s.g.statusText:""}catch{O=""}s.l=O+" ["+s.Z()+"]",yl(s)}}finally{ps(s)}}}}function ps(s,c){if(s.g){vl(s);let l=s.g,m=s.v[0]?()=>{}:null;s.g=null,s.v=null,c||Te(s,"ready");try{l.onreadystatechange=m}catch{}}}function vl(s){s.I&&(u.clearTimeout(s.I),s.I=null)}n.isActive=function(){return!!this.g};function Ut(s){return s.g?s.g.readyState:0}n.Z=function(){try{return 2<Ut(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(s){if(this.g){var c=this.g.responseText;return s&&c.indexOf(s)==0&&(c=c.substring(s.length)),or(c)}};function wl(s){try{if(!s.g)return null;if("response"in s.g)return s.g.response;switch(s.H){case"":case"text":return s.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in s.g)return s.g.mozResponseArrayBuffer}return null}catch{return null}}function Yf(s){let c={};s=(s.g&&2<=Ut(s)&&s.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<s.length;m++){if(V(s[m]))continue;var l=x(s[m]);let k=l[0];if(l=l[1],typeof l!="string")continue;l=l.trim();let O=c[k]||[];c[k]=O,O.push(l)}T(c,function(m){return m.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function di(s,c,l){return l&&l.internalChannelParams&&l.internalChannelParams[s]||c}function Il(s){this.Aa=0,this.i=[],this.j=new bn,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=di("failFast",!1,s),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=di("baseRetryDelayMs",5e3,s),this.cb=di("retryDelaySeedMs",1e4,s),this.Wa=di("forwardChannelMaxRetries",2,s),this.wa=di("forwardChannelRequestTimeoutMs",2e4,s),this.pa=s&&s.xmlHttpFactory||void 0,this.Xa=s&&s.Tb||void 0,this.Ca=s&&s.useFetchStreams||!1,this.L=void 0,this.J=s&&s.supportsCrossDomainXhr||!1,this.K="",this.h=new oi(s&&s.concurrentRequestLimit),this.Da=new Hf,this.P=s&&s.fastHandshake||!1,this.O=s&&s.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=s&&s.Rb||!1,s&&s.xa&&this.j.xa(),s&&s.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&s&&s.detectBufferingProxy||!1,this.ja=void 0,s&&s.longPollingTimeout&&0<s.longPollingTimeout&&(this.ja=s.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Il.prototype,n.la=8,n.G=1,n.connect=function(s,c,l,m){Fe(0),this.W=s,this.H=c||{},l&&m!==void 0&&(this.H.OSID=l,this.H.OAID=m),this.F=this.X,this.I=Pl(this,null,this.W),gs(this)};function Zo(s){if(bl(s),s.G==3){var c=s.U++,l=Q(s.I);if(me(l,"SID",s.K),me(l,"RID",c),me(l,"TYPE","terminate"),fi(s,l),c=new ft(s,s.j,c),c.L=2,c.v=dr(Q(l)),l=!1,u.navigator&&u.navigator.sendBeacon)try{l=u.navigator.sendBeacon(c.v.toString(),"")}catch{}!l&&u.Image&&(new Image().src=c.v,l=!0),l||(c.g=Cl(c.j,null),c.g.ea(c.v)),c.F=Date.now(),lr(c)}kl(s)}function ms(s){s.g&&(ta(s),s.g.cancel(),s.g=null)}function bl(s){ms(s),s.u&&(u.clearTimeout(s.u),s.u=null),ys(s),s.h.cancel(),s.s&&(typeof s.s=="number"&&u.clearTimeout(s.s),s.s=null)}function gs(s){if(!ai(s.h)&&!s.s){s.s=!0;var c=s.Ga;Je||Ot(),lt||(Je(),lt=!0),ht.add(c,s),s.B=0}}function Xf(s,c){return ds(s.h)>=s.h.j-(s.s?1:0)?!1:s.s?(s.i=c.D.concat(s.i),!0):s.G==1||s.G==2||s.B>=(s.Va?0:s.Wa)?!1:(s.s=Et(P(s.Ga,s,c),Rl(s,s.B)),s.B++,!0)}n.Ga=function(s){if(this.s)if(this.s=null,this.G==1){if(!s){this.U=Math.floor(1e5*Math.random()),s=this.U++;let k=new ft(this,this.j,s),O=this.o;if(this.S&&(O?(O=v(O),A(O,this.S)):O=this.S),this.m!==null||this.O||(k.H=O,O=null),this.P)e:{for(var c=0,l=0;l<this.i.length;l++){t:{var m=this.i[l];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(c+=m,4096<c){c=l;break e}if(c===4096||l===this.i.length-1){c=l+1;break e}}c=1e3}else c=1e3;c=Tl(this,k,c),l=Q(this.I),me(l,"RID",s),me(l,"CVER",22),this.D&&me(l,"X-HTTP-Session-Id",this.D),fi(this,l),O&&(this.O?c="headers="+encodeURIComponent(String(ml(O)))+"&"+c:this.m&&Xo(l,this.m,O)),f(this.h,k),this.Ua&&me(l,"TYPE","init"),this.P?(me(l,"$req",c),me(l,"SID","null"),k.T=!0,ur(k,l,null)):ur(k,l,c),this.G=2}}else this.G==3&&(s?El(this,s):this.i.length==0||ai(this.h)||El(this))};function El(s,c){var l;c?l=c.l:l=s.U++;let m=Q(s.I);me(m,"SID",s.K),me(m,"RID",l),me(m,"AID",s.T),fi(s,m),s.m&&s.o&&Xo(m,s.m,s.o),l=new ft(s,s.j,l,s.B+1),s.m===null&&(l.H=s.o),c&&(s.i=c.D.concat(s.i)),c=Tl(s,l,1e3),l.I=Math.round(.5*s.wa)+Math.round(.5*s.wa*Math.random()),f(s.h,l),ur(l,m,c)}function fi(s,c){s.H&&le(s.H,function(l,m){me(c,m,l)}),s.l&&R({},function(l,m){me(c,m,l)})}function Tl(s,c,l){l=Math.min(s.i.length,l);var m=s.l?P(s.l.Na,s.l,s):null;e:{var k=s.i;let O=-1;for(;;){let q=["count="+l];O==-1?0<l?(O=k[0].g,q.push("ofs="+O)):O=0:q.push("ofs="+O);let ge=!0;for(let Ue=0;Ue<l;Ue++){let ce=k[Ue].g,qe=k[Ue].map;if(ce-=O,0>ce)O=Math.max(0,k[Ue].g-100),ge=!1;else try{Wf(qe,q,"req"+ce+"_")}catch{m&&m(qe)}}if(ge){m=q.join("&");break e}}}return s=s.i.splice(0,l),c.D=s,m}function Al(s){if(!s.g&&!s.u){s.Y=1;var c=s.Fa;Je||Ot(),lt||(Je(),lt=!0),ht.add(c,s),s.v=0}}function ea(s){return s.g||s.u||3<=s.v?!1:(s.Y++,s.u=Et(P(s.Fa,s),Rl(s,s.v)),s.v++,!0)}n.Fa=function(){if(this.u=null,Sl(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var s=2*this.R;this.j.info("BP detection timer enabled: "+s),this.A=Et(P(this.ab,this),s)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Fe(10),ms(this),Sl(this))};function ta(s){s.A!=null&&(u.clearTimeout(s.A),s.A=null)}function Sl(s){s.g=new ft(s,s.j,"rpc",s.Y),s.m===null&&(s.g.H=s.o),s.g.O=0;var c=Q(s.qa);me(c,"RID","rpc"),me(c,"SID",s.K),me(c,"AID",s.T),me(c,"CI",s.F?"0":"1"),!s.F&&s.ja&&me(c,"TO",s.ja),me(c,"TYPE","xmlhttp"),fi(s,c),s.m&&s.o&&Xo(c,s.m,s.o),s.L&&(s.g.I=s.L);var l=s.g;s=s.ia,l.L=1,l.v=dr(Q(c)),l.m=null,l.P=!0,hs(l,s)}n.Za=function(){this.C!=null&&(this.C=null,ms(this),ea(this),Fe(19))};function ys(s){s.C!=null&&(u.clearTimeout(s.C),s.C=null)}function xl(s,c){var l=null;if(s.g==c){ys(s),ta(s),s.g=null;var m=2}else if(h(s.h,c))l=c.D,y(s.h,c),m=1;else return;if(s.G!=0){if(c.o)if(m==1){l=c.m?c.m.length:0,c=Date.now()-c.F;var k=s.B;m=wn(),Te(m,new In(m,l)),gs(s)}else Al(s);else if(k=c.s,k==3||k==0&&0<c.X||!(m==1&&Xf(s,c)||m==2&&ea(s)))switch(l&&0<l.length&&(c=s.h,c.i=c.i.concat(l)),k){case 1:xn(s,5);break;case 4:xn(s,10);break;case 3:xn(s,6);break;default:xn(s,2)}}}function Rl(s,c){let l=s.Ta+Math.floor(Math.random()*s.cb);return s.isActive()||(l*=2),l*c}function xn(s,c){if(s.j.info("Error code "+c),c==2){var l=P(s.fb,s),m=s.Xa;let k=!m;m=new H(m||"//www.google.com/images/cleardot.gif"),u.location&&u.location.protocol=="http"||z(m,"https"),dr(m),k?Gf(m.toString(),l):Kf(m.toString(),l)}else Fe(2);s.G=0,s.l&&s.l.sa(c),kl(s),bl(s)}n.fb=function(s){s?(this.j.info("Successfully pinged google.com"),Fe(2)):(this.j.info("Failed to ping google.com"),Fe(1))};function kl(s){if(s.G=0,s.ka=[],s.l){let c=E(s.h);(c.length!=0||s.i.length!=0)&&($(s.ka,c),$(s.ka,s.i),s.h.i.length=0,G(s.i),s.i.length=0),s.l.ra()}}function Pl(s,c,l){var m=l instanceof H?Q(l):new H(l);if(m.g!="")c&&(m.g=c+"."+m.g),Ee(m,m.s);else{var k=u.location;m=k.protocol,c=c?c+"."+k.hostname:k.hostname,k=+k.port;var O=new H(null);m&&z(O,m),c&&(O.g=c),k&&Ee(O,k),l&&(O.l=l),m=O}return l=s.D,c=s.ya,l&&c&&me(m,l,c),me(m,"VER",s.la),fi(s,m),m}function Cl(s,c,l){if(c&&!s.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=s.Ca&&!s.pa?new Ie(new ui({eb:l})):new Ie(s.pa),c.Ha(s.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Dl(){}n=Dl.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function _s(){}_s.prototype.g=function(s,c){return new Ze(s,c)};function Ze(s,c){Ne.call(this),this.g=new Il(c),this.l=s,this.h=c&&c.messageUrlParams||null,s=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(s?s["X-Client-Protocol"]="webchannel":s={"X-Client-Protocol":"webchannel"}),this.g.o=s,s=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(s?s["X-WebChannel-Content-Type"]=c.messageContentType:s={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(s?s["X-WebChannel-Client-Profile"]=c.va:s={"X-WebChannel-Client-Profile":c.va}),this.g.S=s,(s=c&&c.Sb)&&!V(s)&&(this.g.m=s),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!V(c)&&(this.g.D=c,s=this.h,s!==null&&c in s&&(s=this.h,c in s&&delete s[c])),this.j=new pr(this)}B(Ze,Ne),Ze.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Ze.prototype.close=function(){Zo(this.g)},Ze.prototype.o=function(s){var c=this.g;if(typeof s=="string"){var l={};l.__data__=s,s=l}else this.u&&(l={},l.__data__=vn(s),s=l);c.i.push(new Yo(c.Ya++,s)),c.G==3&&gs(c)},Ze.prototype.N=function(){this.g.l=null,delete this.j,Zo(this.g),delete this.g,Ze.aa.N.call(this)};function Nl(s){Zt.call(this),s.__headers__&&(this.headers=s.__headers__,this.statusCode=s.__status__,delete s.__headers__,delete s.__status__);var c=s.__sm__;if(c){e:{for(let l in c){s=l;break e}s=void 0}(this.i=s)&&(s=this.i,c=c!==null&&s in c?c[s]:void 0),this.data=c}else this.data=s}B(Nl,Zt);function Ol(){Yr.call(this),this.status=1}B(Ol,Yr);function pr(s){this.g=s}B(pr,Dl),pr.prototype.ua=function(){Te(this.g,"a")},pr.prototype.ta=function(s){Te(this.g,new Nl(s))},pr.prototype.sa=function(s){Te(this.g,new Ol)},pr.prototype.ra=function(){Te(this.g,"b")},_s.prototype.createWebChannel=_s.prototype.g,Ze.prototype.send=Ze.prototype.o,Ze.prototype.open=Ze.prototype.m,Ze.prototype.close=Ze.prototype.close,tc=jt.createWebChannelTransport=function(){return new _s},ec=jt.getStatEventTarget=function(){return wn()},Za=jt.Event=Ft,Qs=jt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},En.NO_ERROR=0,En.TIMEOUT=8,En.HTTP_ERROR=6,Pi=jt.ErrorCode=En,ls.COMPLETE="complete",Xa=jt.EventType=ls,cr.EventType=Xt,Xt.OPEN="a",Xt.CLOSE="b",Xt.ERROR="c",Xt.MESSAGE="d",Ne.prototype.listen=Ne.prototype.K,Ar=jt.WebChannel=cr,Og=jt.FetchXmlHttpFactory=ui,Ie.prototype.listenOnce=Ie.prototype.L,Ie.prototype.getLastError=Ie.prototype.Ka,Ie.prototype.getLastErrorCode=Ie.prototype.Ba,Ie.prototype.getStatus=Ie.prototype.Z,Ie.prototype.getResponseJson=Ie.prototype.Oa,Ie.prototype.getResponseText=Ie.prototype.oa,Ie.prototype.send=Ie.prototype.ea,Ie.prototype.setWithCredentials=Ie.prototype.Ha,Ya=jt.XhrIo=Ie}).apply(typeof Ws!="undefined"?Ws:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var Hh="@firebase/firestore";var Me=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Me.UNAUTHENTICATED=new Me(null),Me.GOOGLE_CREDENTIALS=new Me("google-credentials-uid"),Me.FIRST_PARTY=new Me("first-party-uid"),Me.MOCK_USER=new Me("mock-user");var Br="10.14.0";var $n=new sn("@firebase/firestore");function Ci(){return $n.logLevel}function K(n,...e){if($n.logLevel<=se.DEBUG){let t=e.map(qu);$n.debug(`Firestore (${Br}): ${n}`,...t)}}function zt(n,...e){if($n.logLevel<=se.ERROR){let t=e.map(qu);$n.error(`Firestore (${Br}): ${n}`,...t)}}function Dr(n,...e){if($n.logLevel<=se.WARN){let t=e.map(qu);$n.warn(`Firestore (${Br}): ${n}`,...t)}}function qu(n){if(typeof n=="string")return n;try{return function(t){return JSON.stringify(t)}(n)}catch{return n}}function X(n="Unexpected state"){let e=`FIRESTORE (${Br}) INTERNAL ASSERTION FAILED: `+n;throw zt(e),new Error(e)}function fe(n,e){n||X()}function Z(n,e){return n}var L={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},j=class extends et{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var _t=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var eo=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},ac=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Me.UNAUTHENTICATED))}shutdown(){}},cc=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},uc=class{constructor(e){this.t=e,this.currentUser=Me.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){fe(this.o===void 0);let r=this.i,i=d=>this.i!==r?(r=this.i,t(d)):Promise.resolve(),o=new _t;this.o=()=>{this.i++,this.currentUser=this.u(),o.resolve(),o=new _t,e.enqueueRetryable(()=>i(this.currentUser))};let a=()=>{let d=o;e.enqueueRetryable(async()=>{await d.promise,await i(this.currentUser)})},u=d=>{K("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=d,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit(d=>u(d)),setTimeout(()=>{if(!this.auth){let d=this.t.getImmediate({optional:!0});d?u(d):(K("FirebaseAuthCredentialsProvider","Auth not yet detected"),o.resolve(),o=new _t)}},0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(K("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(fe(typeof r.accessToken=="string"),new eo(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return fe(e===null||typeof e=="string"),new Me(e)}},lc=class{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=Me.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);let e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}},hc=class{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new lc(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable(()=>t(Me.FIRST_PARTY))}shutdown(){}invalidateToken(){}},dc=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},fc=class{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){fe(this.o===void 0);let r=o=>{o.error!=null&&K("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${o.error.message}`);let a=o.token!==this.R;return this.R=o.token,K("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(o.token):Promise.resolve()};this.o=o=>{e.enqueueRetryable(()=>r(o))};let i=o=>{K("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=o,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(o=>i(o)),setTimeout(()=>{if(!this.appCheck){let o=this.A.getImmediate({optional:!0});o?i(o):K("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(fe(typeof t.token=="string"),this.R=t.token,new dc(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function Vg(n){let e=typeof self!="undefined"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}var to=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length,r="";for(;r.length<20;){let i=Vg(40);for(let o=0;o<i.length;++o)r.length<20&&i[o]<t&&(r+=e.charAt(i[o]%e.length))}return r}};function ue(n,e){return n<e?-1:n>e?1:0}function Nr(n,e,t){return n.length===e.length&&n.every((r,i)=>t(r,e[i]))}var $e=class n{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new j(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new j(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new j(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new j(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new n(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?ue(this.nanoseconds,e.nanoseconds):ue(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){let e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};var ee=class n{constructor(e){this.timestamp=e}static fromTimestamp(e){return new n(e)}static min(){return new n(new $e(0,0))}static max(){return new n(new $e(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var no=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&X(),r===void 0?r=e.length-t:r>e.length-t&&X(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let o=e.get(i),a=t.get(i);if(o<a)return-1;if(o>a)return 1}return e.length<t.length?-1:e.length>t.length?1:0}},ve=class n extends no{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new j(L.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(i=>i.length>0))}return new n(t)}static emptyPath(){return new n([])}},Lg=/^[_a-zA-Z][_a-zA-Z0-9]*$/,nt=class n extends no{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return Lg.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new n(["__name__"])}static fromServerFormat(e){let t=[],r="",i=0,o=()=>{if(r.length===0)throw new j(L.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let u=e[i];if(u==="\\"){if(i+1===e.length)throw new j(L.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let d=e[i+1];if(d!=="\\"&&d!=="."&&d!=="`")throw new j(L.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=d,i+=2}else u==="`"?(a=!a,i++):u!=="."||a?(r+=u,i++):(o(),i++)}if(o(),a)throw new j(L.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var W=class n{constructor(e){this.path=e}static fromPath(e){return new n(ve.fromString(e))}static fromName(e){return new n(ve.fromString(e).popFirst(5))}static empty(){return new n(ve.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ve.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ve.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ve(e.slice()))}};var pc=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};pc.UNKNOWN_ID=-1;function Mg(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=ee.fromTimestamp(r===1e9?new $e(t+1,0):new $e(t,r));return new qn(i,W.empty(),e)}function Fg(n){return new qn(n.readTime,n.key,-1)}var qn=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(ee.min(),W.empty(),-1)}static max(){return new n(ee.max(),W.empty(),-1)}};function Ug(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=W.comparator(n.documentKey,e.documentKey),t!==0?t:ue(n.largestBatchId,e.largestBatchId))}var $g="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",mc=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function es(n){if(n.code!==L.FAILED_PRECONDITION||n.message!==$g)throw n;K("LocalStore","Unexpectedly lost primary lease")}var U=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&X(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((r,i)=>{this.nextCallback=o=>{this.wrapSuccess(e,o).next(r,i)},this.catchCallback=o=>{this.wrapFailure(t,o).next(r,i)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,r)=>{t(e)})}static reject(e){return new n((t,r)=>{r(e)})}static waitFor(e){return new n((t,r)=>{let i=0,o=0,a=!1;e.forEach(u=>{++i,u.next(()=>{++o,a&&o===i&&t()},d=>r(d))}),a=!0,o===i&&t()})}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next(i=>i?n.resolve(i):r());return t}static forEach(e,t){let r=[];return e.forEach((i,o)=>{r.push(t.call(this,i,o))}),this.waitFor(r)}static mapArray(e,t){return new n((r,i)=>{let o=e.length,a=new Array(o),u=0;for(let d=0;d<o;d++){let p=d;t(e[p]).next(_=>{a[p]=_,++u,u===o&&r(a)},_=>i(_))}})}static doWhile(e,t){return new n((r,i)=>{let o=()=>{e()===!0?t().next(()=>{o()},i):r()};o()})}};function qg(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ts(n){return n.name==="IndexedDbTransactionError"}var Mi=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.se&&this.se(e),e}};Mi.oe=-1;function Vo(n){return n==null}function Fi(n){return n===0&&1/n==-1/0}function Bg(n){return typeof n=="number"&&Number.isInteger(n)&&!Fi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var jg=["mutationQueues","mutations","documentMutations","remoteDocuments","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries"],Dw=[...jg,"documentOverlays"],zg=["mutationQueues","mutations","documentMutations","remoteDocumentsV14","targets","owner","targetGlobal","targetDocuments","clientMetadata","remoteDocumentGlobal","collectionParents","bundles","namedQueries","documentOverlays"],Gg=zg,Kg=[...Gg,"indexConfiguration","indexState","indexEntries"];var Nw=[...Kg,"globals"];function Wh(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Xn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function xd(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var be=class n{constructor(e,t){this.comparator=e,this.root=t||xt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,xt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,xt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new kr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new kr(this.root,e,this.comparator,!1)}getReverseIterator(){return new kr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new kr(this.root,e,this.comparator,!0)}},kr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let o=1;for(;!e.isEmpty();)if(o=t?r(e.key,t):1,t&&i&&(o*=-1),o<0)e=this.isReverse?e.left:e.right;else{if(o===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},xt=class n{constructor(e,t,r,i,o){this.key=e,this.value=t,this.color=r!=null?r:n.RED,this.left=i!=null?i:n.EMPTY,this.right=o!=null?o:n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,o){return new n(e!=null?e:this.key,t!=null?t:this.value,r!=null?r:this.color,i!=null?i:this.left,o!=null?o:this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,o=r(e,i.key);return i=o<0?i.copy(null,null,null,i.left.insert(e,t,r),null):o===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw X();let e=this.left.check();if(e!==this.right.check())throw X();return e+(this.isRed()?0:1)}};xt.EMPTY=null,xt.RED=!0,xt.BLACK=!1;xt.EMPTY=new class{constructor(){this.size=0}get key(){throw X()}get value(){throw X()}get color(){throw X()}get left(){throw X()}get right(){throw X()}copy(e,t,r,i,o){return this}insert(e,t,r){return new xt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var Ge=class n{constructor(e){this.comparator=e,this.data=new be(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new ro(this.data.getIterator())}getIteratorFrom(e){return new ro(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,o=r.getNext().key;if(this.comparator(i,o)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},ro=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var at=class n{constructor(e){this.fields=e,e.sort(nt.comparator)}static empty(){return new n([])}unionWith(e){let t=new Ge(nt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Nr(this.fields,e.fields,(t,r)=>t.isEqual(r))}};var io=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var He=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(i){try{return atob(i)}catch(o){throw typeof DOMException!="undefined"&&o instanceof DOMException?new io("Invalid base64 string: "+o):o}}(e);return new n(t)}static fromUint8Array(e){let t=function(i){let o="";for(let a=0;a<i.length;++a)o+=String.fromCharCode(i[a]);return o}(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ue(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};He.EMPTY_BYTE_STRING=new He("");var Hg=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Gt(n){if(fe(!!n),typeof n=="string"){let e=0,t=Hg.exec(n);if(fe(!!t),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:_e(n.seconds),nanos:_e(n.nanos)}}function _e(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function hn(n){return typeof n=="string"?He.fromBase64String(n):He.fromUint8Array(n)}function Bu(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function ju(n){let e=n.mapValue.fields.__previous_value__;return Bu(e)?ju(e):e}function Ui(n){let e=Gt(n.mapValue.fields.__local_write_time__.timestampValue);return new $e(e.seconds,e.nanos)}var gc=class{constructor(e,t,r,i,o,a,u,d,p){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=o,this.forceLongPolling=a,this.autoDetectLongPolling=u,this.longPollingOptions=d,this.useFetchStreams=p}},so=class n{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new n("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var Js={mapValue:{fields:{__type__:{stringValue:"__max__"}}}};function Bn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Bu(n)?4:kd(n)?9007199254740991:Rd(n)?10:11:X()}function Pt(n,e){if(n===e)return!0;let t=Bn(n);if(t!==Bn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Ui(n).isEqual(Ui(e));case 3:return function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;let a=Gt(i.timestampValue),u=Gt(o.timestampValue);return a.seconds===u.seconds&&a.nanos===u.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(i,o){return hn(i.bytesValue).isEqual(hn(o.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(i,o){return _e(i.geoPointValue.latitude)===_e(o.geoPointValue.latitude)&&_e(i.geoPointValue.longitude)===_e(o.geoPointValue.longitude)}(n,e);case 2:return function(i,o){if("integerValue"in i&&"integerValue"in o)return _e(i.integerValue)===_e(o.integerValue);if("doubleValue"in i&&"doubleValue"in o){let a=_e(i.doubleValue),u=_e(o.doubleValue);return a===u?Fi(a)===Fi(u):isNaN(a)&&isNaN(u)}return!1}(n,e);case 9:return Nr(n.arrayValue.values||[],e.arrayValue.values||[],Pt);case 10:case 11:return function(i,o){let a=i.mapValue.fields||{},u=o.mapValue.fields||{};if(Wh(a)!==Wh(u))return!1;for(let d in a)if(a.hasOwnProperty(d)&&(u[d]===void 0||!Pt(a[d],u[d])))return!1;return!0}(n,e);default:return X()}}function $i(n,e){return(n.values||[]).find(t=>Pt(t,e))!==void 0}function Or(n,e){if(n===e)return 0;let t=Bn(n),r=Bn(e);if(t!==r)return ue(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return ue(n.booleanValue,e.booleanValue);case 2:return function(o,a){let u=_e(o.integerValue||o.doubleValue),d=_e(a.integerValue||a.doubleValue);return u<d?-1:u>d?1:u===d?0:isNaN(u)?isNaN(d)?0:-1:1}(n,e);case 3:return Qh(n.timestampValue,e.timestampValue);case 4:return Qh(Ui(n),Ui(e));case 5:return ue(n.stringValue,e.stringValue);case 6:return function(o,a){let u=hn(o),d=hn(a);return u.compareTo(d)}(n.bytesValue,e.bytesValue);case 7:return function(o,a){let u=o.split("/"),d=a.split("/");for(let p=0;p<u.length&&p<d.length;p++){let _=ue(u[p],d[p]);if(_!==0)return _}return ue(u.length,d.length)}(n.referenceValue,e.referenceValue);case 8:return function(o,a){let u=ue(_e(o.latitude),_e(a.latitude));return u!==0?u:ue(_e(o.longitude),_e(a.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return Jh(n.arrayValue,e.arrayValue);case 10:return function(o,a){var u,d,p,_;let S=o.fields||{},P=a.fields||{},M=(u=S.value)===null||u===void 0?void 0:u.arrayValue,B=(d=P.value)===null||d===void 0?void 0:d.arrayValue,G=ue(((p=M==null?void 0:M.values)===null||p===void 0?void 0:p.length)||0,((_=B==null?void 0:B.values)===null||_===void 0?void 0:_.length)||0);return G!==0?G:Jh(M,B)}(n.mapValue,e.mapValue);case 11:return function(o,a){if(o===Js.mapValue&&a===Js.mapValue)return 0;if(o===Js.mapValue)return 1;if(a===Js.mapValue)return-1;let u=o.fields||{},d=Object.keys(u),p=a.fields||{},_=Object.keys(p);d.sort(),_.sort();for(let S=0;S<d.length&&S<_.length;++S){let P=ue(d[S],_[S]);if(P!==0)return P;let M=Or(u[d[S]],p[_[S]]);if(M!==0)return M}return ue(d.length,_.length)}(n.mapValue,e.mapValue);default:throw X()}}function Qh(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ue(n,e);let t=Gt(n),r=Gt(e),i=ue(t.seconds,r.seconds);return i!==0?i:ue(t.nanos,r.nanos)}function Jh(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let o=Or(t[i],r[i]);if(o)return o}return ue(t.length,r.length)}function Vr(n){return yc(n)}function yc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){let r=Gt(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return hn(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return W.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",i=!0;for(let o of t.values||[])i?i=!1:r+=",",r+=yc(o);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){let r=Object.keys(t.fields||{}).sort(),i="{",o=!0;for(let a of r)o?o=!1:i+=",",i+=`${a}:${yc(t.fields[a])}`;return i+"}"}(n.mapValue):X()}function Yh(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function _c(n){return!!n&&"integerValue"in n}function zu(n){return!!n&&"arrayValue"in n}function Xh(n){return!!n&&"nullValue"in n}function Zh(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Xs(n){return!!n&&"mapValue"in n}function Rd(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function Ni(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return Xn(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Ni(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Ni(n.arrayValue.values[t]);return e}return Object.assign({},n)}function kd(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}var tt=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Xs(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Ni(t)}setAll(e){let t=nt.emptyPath(),r={},i=[];e.forEach((a,u)=>{if(!t.isImmediateParentOf(u)){let d=this.getFieldsMap(t);this.applyChanges(d,r,i),r={},i=[],t=u.popLast()}a?r[u.lastSegment()]=Ni(a):i.push(u.lastSegment())});let o=this.getFieldsMap(t);this.applyChanges(o,r,i)}delete(e){let t=this.field(e.popLast());Xs(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Pt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Xs(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Xn(t,(i,o)=>e[i]=o);for(let i of r)delete e[i]}clone(){return new n(Ni(this.value))}};function Pd(n){let e=[];return Xn(n.fields,(t,r)=>{let i=new nt([t]);if(Xs(r)){let o=Pd(r.mapValue).fields;if(o.length===0)e.push(i);else for(let a of o)e.push(i.child(a))}else e.push(i)}),new at(e)}var vt=class n{constructor(e,t,r,i,o,a,u){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=o,this.data=a,this.documentState=u}static newInvalidDocument(e){return new n(e,0,ee.min(),ee.min(),ee.min(),tt.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,ee.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,ee.min(),ee.min(),tt.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,ee.min(),ee.min(),tt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ee.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=tt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=tt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ee.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Lr=class{constructor(e,t){this.position=e,this.inclusive=t}};function ed(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let o=e[i],a=n.position[i];if(o.field.isKeyField()?r=W.comparator(W.fromName(a.referenceValue),t.key):r=Or(a,t.data.field(o.field)),o.dir==="desc"&&(r*=-1),r!==0)break}return r}function td(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Pt(n.position[t],e.position[t]))return!1;return!0}var jn=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function Wg(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var oo=class{},Pe=class n extends oo{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new wc(e,t,r):t==="array-contains"?new Ec(e,r):t==="in"?new Tc(e,r):t==="not-in"?new Ac(e,r):t==="array-contains-any"?new Sc(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Ic(e,r):new bc(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Or(t,this.value)):t!==null&&Bn(this.value)===Bn(t)&&this.matchesComparison(Or(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return X()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},wt=class n extends oo{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new n(e,t)}matches(e){return Cd(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}};function Cd(n){return n.op==="and"}function Dd(n){return Qg(n)&&Cd(n)}function Qg(n){for(let e of n.filters)if(e instanceof wt)return!1;return!0}function vc(n){if(n instanceof Pe)return n.field.canonicalString()+n.op.toString()+Vr(n.value);if(Dd(n))return n.filters.map(e=>vc(e)).join(",");{let e=n.filters.map(t=>vc(t)).join(",");return`${n.op}(${e})`}}function Nd(n,e){return n instanceof Pe?function(r,i){return i instanceof Pe&&r.op===i.op&&r.field.isEqual(i.field)&&Pt(r.value,i.value)}(n,e):n instanceof wt?function(r,i){return i instanceof wt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((o,a,u)=>o&&Nd(a,i.filters[u]),!0):!1}(n,e):void X()}function Od(n){return n instanceof Pe?function(t){return`${t.field.canonicalString()} ${t.op} ${Vr(t.value)}`}(n):n instanceof wt?function(t){return t.op.toString()+" {"+t.getFilters().map(Od).join(" ,")+"}"}(n):"Filter"}var wc=class extends Pe{constructor(e,t,r){super(e,t,r),this.key=W.fromName(r.referenceValue)}matches(e){let t=W.comparator(e.key,this.key);return this.matchesComparison(t)}},Ic=class extends Pe{constructor(e,t){super(e,"in",t),this.keys=Vd("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},bc=class extends Pe{constructor(e,t){super(e,"not-in",t),this.keys=Vd("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function Vd(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(r=>W.fromName(r.referenceValue))}var Ec=class extends Pe{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return zu(t)&&$i(t.arrayValue,this.value)}},Tc=class extends Pe{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&$i(this.value.arrayValue,t)}},Ac=class extends Pe{constructor(e,t){super(e,"not-in",t)}matches(e){if($i(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&!$i(this.value.arrayValue,t)}},Sc=class extends Pe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!zu(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>$i(this.value.arrayValue,r))}};var xc=class{constructor(e,t=null,r=[],i=[],o=null,a=null,u=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=o,this.startAt=a,this.endAt=u,this.ue=null}};function nd(n,e=null,t=[],r=[],i=null,o=null,a=null){return new xc(n,e,t,r,i,o,a)}function Gu(n){let e=Z(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>vc(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(o){return o.field.canonicalString()+o.dir}(r)).join(","),Vo(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>Vr(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>Vr(r)).join(",")),e.ue=t}return e.ue}function Ku(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Wg(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Nd(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!td(n.startAt,e.startAt)&&td(n.endAt,e.endAt)}function Rc(n){return W.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var Kt=class{constructor(e,t=null,r=[],i=[],o=null,a="F",u=null,d=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=o,this.limitType=a,this.startAt=u,this.endAt=d,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}};function Jg(n,e,t,r,i,o,a,u){return new Kt(n,e,t,r,i,o,a,u)}function Lo(n){return new Kt(n)}function rd(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Ld(n){return n.collectionGroup!==null}function Oi(n){let e=Z(n);if(e.ce===null){e.ce=[];let t=new Set;for(let o of e.explicitOrderBy)e.ce.push(o),t.add(o.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let u=new Ge(nt.comparator);return a.filters.forEach(d=>{d.getFlattenedFilters().forEach(p=>{p.isInequality()&&(u=u.add(p.field))})}),u})(e).forEach(o=>{t.has(o.canonicalString())||o.isKeyField()||e.ce.push(new jn(o,r))}),t.has(nt.keyField().canonicalString())||e.ce.push(new jn(nt.keyField(),r))}return e.ce}function Rt(n){let e=Z(n);return e.le||(e.le=Yg(e,Oi(n))),e.le}function Yg(n,e){if(n.limitType==="F")return nd(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(i=>{let o=i.dir==="desc"?"asc":"desc";return new jn(i.field,o)});let t=n.endAt?new Lr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Lr(n.startAt.position,n.startAt.inclusive):null;return nd(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function kc(n,e){let t=n.filters.concat([e]);return new Kt(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function ao(n,e,t){return new Kt(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Mo(n,e){return Ku(Rt(n),Rt(e))&&n.limitType===e.limitType}function Md(n){return`${Gu(Rt(n))}|lt:${n.limitType}`}function Sr(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(i=>Od(i)).join(", ")}]`),Vo(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(i=>function(a){return`${a.field.canonicalString()} (${a.dir})`}(i)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(i=>Vr(i)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(i=>Vr(i)).join(",")),`Target(${r})`}(Rt(n))}; limitType=${n.limitType})`}function Fo(n,e){return e.isFoundDocument()&&function(r,i){let o=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(o):W.isDocumentKey(r.path)?r.path.isEqual(o):r.path.isImmediateParentOf(o)}(n,e)&&function(r,i){for(let o of Oi(r))if(!o.field.isKeyField()&&i.data.field(o.field)===null)return!1;return!0}(n,e)&&function(r,i){for(let o of r.filters)if(!o.matches(i))return!1;return!0}(n,e)&&function(r,i){return!(r.startAt&&!function(a,u,d){let p=ed(a,u,d);return a.inclusive?p<=0:p<0}(r.startAt,Oi(r),i)||r.endAt&&!function(a,u,d){let p=ed(a,u,d);return a.inclusive?p>=0:p>0}(r.endAt,Oi(r),i))}(n,e)}function Xg(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Fd(n){return(e,t)=>{let r=!1;for(let i of Oi(n)){let o=Zg(i,e,t);if(o!==0)return o;r=r||i.field.isKeyField()}return 0}}function Zg(n,e,t){let r=n.field.isKeyField()?W.comparator(e.key,t.key):function(o,a,u){let d=a.data.field(o),p=u.data.field(o);return d!==null&&p!==null?Or(d,p):X()}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return X()}}var dn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,o]of r)if(this.equalsFn(i,e))return o}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let o=0;o<i.length;o++)if(this.equalsFn(i[o][0],e))return void(i[o]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Xn(this.inner,(t,r)=>{for(let[i,o]of r)e(i,o)})}isEmpty(){return xd(this.inner)}size(){return this.innerSize}};var ey=new be(W.comparator);function Ht(){return ey}var Ud=new be(W.comparator);function Di(...n){let e=Ud;for(let t of n)e=e.insert(t.key,t);return e}function $d(n){let e=Ud;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function Mn(){return Vi()}function qd(){return Vi()}function Vi(){return new dn(n=>n.toString(),(n,e)=>n.isEqual(e))}var ty=new be(W.comparator),ny=new Ge(W.comparator);function oe(...n){let e=ny;for(let t of n)e=e.add(t);return e}var ry=new Ge(ue);function iy(){return ry}function Hu(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Fi(e)?"-0":e}}function Bd(n){return{integerValue:""+n}}function jd(n,e){return Bg(e)?Bd(e):Hu(n,e)}var Mr=class{constructor(){this._=void 0}};function sy(n,e,t){return n instanceof zn?function(i,o){let a={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return o&&Bu(o)&&(o=ju(o)),o&&(a.fields.__previous_value__=o),{mapValue:a}}(t,e):n instanceof Gn?Gd(n,e):n instanceof Kn?Kd(n,e):function(i,o){let a=zd(i,o),u=id(a)+id(i.Pe);return _c(a)&&_c(i.Pe)?Bd(u):Hu(i.serializer,u)}(n,e)}function oy(n,e,t){return n instanceof Gn?Gd(n,e):n instanceof Kn?Kd(n,e):t}function zd(n,e){return n instanceof Hn?function(r){return _c(r)||function(o){return!!o&&"doubleValue"in o}(r)}(e)?e:{integerValue:0}:null}var zn=class extends Mr{},Gn=class extends Mr{constructor(e){super(),this.elements=e}};function Gd(n,e){let t=Hd(e);for(let r of n.elements)t.some(i=>Pt(i,r))||t.push(r);return{arrayValue:{values:t}}}var Kn=class extends Mr{constructor(e){super(),this.elements=e}};function Kd(n,e){let t=Hd(e);for(let r of n.elements)t=t.filter(i=>!Pt(i,r));return{arrayValue:{values:t}}}var Hn=class extends Mr{constructor(e,t){super(),this.serializer=e,this.Pe=t}};function id(n){return _e(n.integerValue||n.doubleValue)}function Hd(n){return zu(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}var co=class{constructor(e,t){this.field=e,this.transform=t}};function ay(n,e){return n.field.isEqual(e.field)&&function(r,i){return r instanceof Gn&&i instanceof Gn||r instanceof Kn&&i instanceof Kn?Nr(r.elements,i.elements,Pt):r instanceof Hn&&i instanceof Hn?Pt(r.Pe,i.Pe):r instanceof zn&&i instanceof zn}(n.transform,e.transform)}var Pc=class{constructor(e,t){this.version=e,this.transformResults=t}},ct=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Zs(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Fr=class{};function Wd(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Ur(n.key,ct.none()):new Wn(n.key,n.data,ct.none());{let t=n.data,r=tt.empty(),i=new Ge(nt.comparator);for(let o of e.fields)if(!i.has(o)){let a=t.field(o);a===null&&o.length>1&&(o=o.popLast(),a=t.field(o)),a===null?r.delete(o):r.set(o,a),i=i.add(o)}return new Ct(n.key,r,new at(i.toArray()),ct.none())}}function cy(n,e,t){n instanceof Wn?function(i,o,a){let u=i.value.clone(),d=od(i.fieldTransforms,o,a.transformResults);u.setAll(d),o.convertToFoundDocument(a.version,u).setHasCommittedMutations()}(n,e,t):n instanceof Ct?function(i,o,a){if(!Zs(i.precondition,o))return void o.convertToUnknownDocument(a.version);let u=od(i.fieldTransforms,o,a.transformResults),d=o.data;d.setAll(Qd(i)),d.setAll(u),o.convertToFoundDocument(a.version,d).setHasCommittedMutations()}(n,e,t):function(i,o,a){o.convertToNoDocument(a.version).setHasCommittedMutations()}(0,e,t)}function Li(n,e,t,r){return n instanceof Wn?function(o,a,u,d){if(!Zs(o.precondition,a))return u;let p=o.value.clone(),_=ad(o.fieldTransforms,d,a);return p.setAll(_),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),null}(n,e,t,r):n instanceof Ct?function(o,a,u,d){if(!Zs(o.precondition,a))return u;let p=ad(o.fieldTransforms,d,a),_=a.data;return _.setAll(Qd(o)),_.setAll(p),a.convertToFoundDocument(a.version,_).setHasLocalMutations(),u===null?null:u.unionWith(o.fieldMask.fields).unionWith(o.fieldTransforms.map(S=>S.field))}(n,e,t,r):function(o,a,u){return Zs(o.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):u}(n,e,t)}function uy(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),o=zd(r.transform,i||null);o!=null&&(t===null&&(t=tt.empty()),t.set(r.field,o))}return t||null}function sd(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Nr(r,i,(o,a)=>ay(o,a))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var Wn=class extends Fr{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Ct=class extends Fr{constructor(e,t,r,i,o=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=o,this.type=1}getFieldMask(){return this.fieldMask}};function Qd(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}}),e}function od(n,e,t){let r=new Map;fe(n.length===t.length);for(let i=0;i<t.length;i++){let o=n[i],a=o.transform,u=e.data.field(o.field);r.set(o.field,oy(a,u,t[i]))}return r}function ad(n,e,t){let r=new Map;for(let i of n){let o=i.transform,a=t.data.field(i.field);r.set(i.field,sy(o,a,e))}return r}var Ur=class extends Fr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Cc=class extends Fr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var Dc=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let o=this.mutations[i];o.key.isEqual(e.key)&&cy(o,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=Li(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=Li(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=qd();return this.mutations.forEach(i=>{let o=e.get(i.key),a=o.overlayedDocument,u=this.applyToLocalView(a,o.mutatedFields);u=t.has(i.key)?null:u;let d=Wd(a,u);d!==null&&r.set(i.key,d),a.isValidDocument()||a.convertToNoDocument(ee.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),oe())}isEqual(e){return this.batchId===e.batchId&&Nr(this.mutations,e.mutations,(t,r)=>sd(t,r))&&Nr(this.baseMutations,e.baseMutations,(t,r)=>sd(t,r))}},Nc=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){fe(e.mutations.length===r.length);let i=function(){return ty}(),o=e.mutations;for(let a=0;a<o.length;a++)i=i.insert(o[a].key,r[a].version);return new n(e,t,r,i)}};var Oc=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var Vc=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var Re,ae;function ly(n){switch(n){default:return X();case L.CANCELLED:case L.UNKNOWN:case L.DEADLINE_EXCEEDED:case L.RESOURCE_EXHAUSTED:case L.INTERNAL:case L.UNAVAILABLE:case L.UNAUTHENTICATED:return!1;case L.INVALID_ARGUMENT:case L.NOT_FOUND:case L.ALREADY_EXISTS:case L.PERMISSION_DENIED:case L.FAILED_PRECONDITION:case L.ABORTED:case L.OUT_OF_RANGE:case L.UNIMPLEMENTED:case L.DATA_LOSS:return!0}}function Jd(n){if(n===void 0)return zt("GRPC error has no .code"),L.UNKNOWN;switch(n){case Re.OK:return L.OK;case Re.CANCELLED:return L.CANCELLED;case Re.UNKNOWN:return L.UNKNOWN;case Re.DEADLINE_EXCEEDED:return L.DEADLINE_EXCEEDED;case Re.RESOURCE_EXHAUSTED:return L.RESOURCE_EXHAUSTED;case Re.INTERNAL:return L.INTERNAL;case Re.UNAVAILABLE:return L.UNAVAILABLE;case Re.UNAUTHENTICATED:return L.UNAUTHENTICATED;case Re.INVALID_ARGUMENT:return L.INVALID_ARGUMENT;case Re.NOT_FOUND:return L.NOT_FOUND;case Re.ALREADY_EXISTS:return L.ALREADY_EXISTS;case Re.PERMISSION_DENIED:return L.PERMISSION_DENIED;case Re.FAILED_PRECONDITION:return L.FAILED_PRECONDITION;case Re.ABORTED:return L.ABORTED;case Re.OUT_OF_RANGE:return L.OUT_OF_RANGE;case Re.UNIMPLEMENTED:return L.UNIMPLEMENTED;case Re.DATA_LOSS:return L.DATA_LOSS;default:return X()}}(ae=Re||(Re={}))[ae.OK=0]="OK",ae[ae.CANCELLED=1]="CANCELLED",ae[ae.UNKNOWN=2]="UNKNOWN",ae[ae.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ae[ae.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ae[ae.NOT_FOUND=5]="NOT_FOUND",ae[ae.ALREADY_EXISTS=6]="ALREADY_EXISTS",ae[ae.PERMISSION_DENIED=7]="PERMISSION_DENIED",ae[ae.UNAUTHENTICATED=16]="UNAUTHENTICATED",ae[ae.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ae[ae.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ae[ae.ABORTED=10]="ABORTED",ae[ae.OUT_OF_RANGE=11]="OUT_OF_RANGE",ae[ae.UNIMPLEMENTED=12]="UNIMPLEMENTED",ae[ae.INTERNAL=13]="INTERNAL",ae[ae.UNAVAILABLE=14]="UNAVAILABLE",ae[ae.DATA_LOSS=15]="DATA_LOSS";var cd=null;function hy(){return new TextEncoder}var dy=new un([4294967295,4294967295],0);function ud(n){let e=hy().encode(n),t=new Ja;return t.update(e),new Uint8Array(t.digest())}function ld(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),o=e.getUint32(12,!0);return[new un([t,r],0),new un([i,o],0)]}var Lc=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Fn(`Invalid padding: ${t}`);if(r<0)throw new Fn(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Fn(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Fn(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=un.fromNumber(this.Ie)}Ee(e,t,r){let i=e.add(t.multiply(un.fromNumber(r)));return i.compare(dy)===1&&(i=new un([i.getBits(0),i.getBits(1)],0)),i.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;let t=ud(e),[r,i]=ld(t);for(let o=0;o<this.hashCount;o++){let a=this.Ee(r,i,o);if(!this.de(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,o=new Uint8Array(Math.ceil(e/8)),a=new n(o,i,t);return r.forEach(u=>a.insert(u)),a}insert(e){if(this.Ie===0)return;let t=ud(e),[r,i]=ld(t);for(let o=0;o<this.hashCount;o++){let a=this.Ee(r,i,o);this.Ae(a)}}Ae(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},Fn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var uo=class n{constructor(e,t,r,i,o){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,qi.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(ee.min(),i,new be(ue),Ht(),oe())}},qi=class n{constructor(e,t,r,i,o){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=o}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,oe(),oe(),oe())}};var Pr=class{constructor(e,t,r,i){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=i}},lo=class{constructor(e,t){this.targetId=e,this.me=t}},ho=class{constructor(e,t,r=He.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},fo=class{constructor(){this.fe=0,this.ge=dd(),this.pe=He.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=oe(),t=oe(),r=oe();return this.ge.forEach((i,o)=>{switch(o){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:X()}}),new qi(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=dd()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,fe(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}},Mc=class{constructor(e){this.Le=e,this.Be=new Map,this.ke=Ht(),this.qe=hd(),this.Qe=new be(ue)}Ke(e){for(let t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(let t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,t=>{let r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:X()}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach((r,i)=>{this.ze(i)&&t(i)})}He(e){let t=e.targetId,r=e.me.count,i=this.Je(t);if(i){let o=i.target;if(Rc(o))if(r===0){let a=new W(o.path);this.Ue(t,a,vt.newNoDocument(a,ee.min()))}else fe(r===1);else{let a=this.Ye(t);if(a!==r){let u=this.Ze(e),d=u?this.Xe(u,e,a):1;if(d!==0){this.je(t);let p=d===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,p)}cd==null||cd.et(function(_,S,P,M,B){var G,$,Y,V,ie,re;let g={localCacheCount:_,existenceFilterCount:S.count,databaseId:P.database,projectId:P.projectId},le=S.unchangedNames;return le&&(g.bloomFilter={applied:B===0,hashCount:(G=le==null?void 0:le.hashCount)!==null&&G!==void 0?G:0,bitmapLength:(V=(Y=($=le==null?void 0:le.bits)===null||$===void 0?void 0:$.bitmap)===null||Y===void 0?void 0:Y.length)!==null&&V!==void 0?V:0,padding:(re=(ie=le==null?void 0:le.bits)===null||ie===void 0?void 0:ie.padding)!==null&&re!==void 0?re:0,mightContain:T=>{var v;return(v=M==null?void 0:M.mightContain(T))!==null&&v!==void 0&&v}}),g}(a,e.me,this.Le.tt(),u,d))}}}}Ze(e){let t=e.me.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:o=0}=t,a,u;try{a=hn(r).toUint8Array()}catch(d){if(d instanceof io)return Dr("Decoding the base64 bloom filter in existence filter failed ("+d.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw d}try{u=new Lc(a,i,o)}catch(d){return Dr(d instanceof Fn?"BloomFilter error: ":"Applying bloom filter failed: ",d),null}return u.Ie===0?null:u}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){let r=this.Le.getRemoteKeysForTarget(t),i=0;return r.forEach(o=>{let a=this.Le.tt(),u=`projects/${a.projectId}/databases/${a.database}/documents/${o.path.canonicalString()}`;e.mightContain(u)||(this.Ue(t,o,null),i++)}),i}rt(e){let t=new Map;this.Be.forEach((o,a)=>{let u=this.Je(a);if(u){if(o.current&&Rc(u.target)){let d=new W(u.target.path);this.ke.get(d)!==null||this.it(a,d)||this.Ue(a,d,vt.newNoDocument(d,e))}o.be&&(t.set(a,o.ve()),o.Ce())}});let r=oe();this.qe.forEach((o,a)=>{let u=!0;a.forEachWhile(d=>{let p=this.Je(d);return!p||p.purpose==="TargetPurposeLimboResolution"||(u=!1,!1)}),u&&(r=r.add(o))}),this.ke.forEach((o,a)=>a.setReadTime(e));let i=new uo(e,t,this.Qe,this.ke,r);return this.ke=Ht(),this.qe=hd(),this.Qe=new be(ue),i}$e(e,t){if(!this.ze(e))return;let r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;let i=this.Ge(e);this.it(e,t)?i.Fe(t,1):i.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){let t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new fo,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new Ge(ue),this.qe=this.qe.insert(e,t)),t}ze(e){let t=this.Je(e)!==null;return t||K("WatchChangeAggregator","Detected inactive target",e),t}Je(e){let t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new fo),this.Le.getRemoteKeysForTarget(e).forEach(t=>{this.Ue(e,t,null)})}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}};function hd(){return new be(W.comparator)}function dd(){return new be(W.comparator)}var fy={asc:"ASCENDING",desc:"DESCENDING"},py={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},my={and:"AND",or:"OR"},Fc=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Uc(n,e){return n.useProto3Json||Vo(e)?e:{value:e}}function po(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Yd(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function gy(n,e){return po(n,e.toTimestamp())}function kt(n){return fe(!!n),ee.fromTimestamp(function(t){let r=Gt(t);return new $e(r.seconds,r.nanos)}(n))}function Wu(n,e){return $c(n,e).canonicalString()}function $c(n,e){let t=function(i){return new ve(["projects",i.projectId,"databases",i.database])}(n).child("documents");return e===void 0?t:t.child(e)}function Xd(n){let e=ve.fromString(n);return fe(rf(e)),e}function qc(n,e){return Wu(n.databaseId,e.path)}function nc(n,e){let t=Xd(e);if(t.get(1)!==n.databaseId.projectId)throw new j(L.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new j(L.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new W(ef(t))}function Zd(n,e){return Wu(n.databaseId,e)}function yy(n){let e=Xd(n);return e.length===4?ve.emptyPath():ef(e)}function Bc(n){return new ve(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function ef(n){return fe(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function fd(n,e,t){return{name:qc(n,e),fields:t.value.mapValue.fields}}function _y(n,e){let t;if("targetChange"in e){e.targetChange;let r=function(p){return p==="NO_CHANGE"?0:p==="ADD"?1:p==="REMOVE"?2:p==="CURRENT"?3:p==="RESET"?4:X()}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],o=function(p,_){return p.useProto3Json?(fe(_===void 0||typeof _=="string"),He.fromBase64String(_||"")):(fe(_===void 0||_ instanceof Buffer||_ instanceof Uint8Array),He.fromUint8Array(_||new Uint8Array))}(n,e.targetChange.resumeToken),a=e.targetChange.cause,u=a&&function(p){let _=p.code===void 0?L.UNKNOWN:Jd(p.code);return new j(_,p.message||"")}(a);t=new ho(r,i,o,u||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=nc(n,r.document.name),o=kt(r.document.updateTime),a=r.document.createTime?kt(r.document.createTime):ee.min(),u=new tt({mapValue:{fields:r.document.fields}}),d=vt.newFoundDocument(i,o,a,u),p=r.targetIds||[],_=r.removedTargetIds||[];t=new Pr(p,_,d.key,d)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=nc(n,r.document),o=r.readTime?kt(r.readTime):ee.min(),a=vt.newNoDocument(i,o),u=r.removedTargetIds||[];t=new Pr([],u,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=nc(n,r.document),o=r.removedTargetIds||[];t=new Pr([],o,i,null)}else{if(!("filter"in e))return X();{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:o}=r,a=new Vc(i,o),u=r.targetId;t=new lo(u,a)}}return t}function vy(n,e){let t;if(e instanceof Wn)t={update:fd(n,e.key,e.value)};else if(e instanceof Ur)t={delete:qc(n,e.key)};else if(e instanceof Ct)t={update:fd(n,e.key,e.data),updateMask:Ry(e.fieldMask)};else{if(!(e instanceof Cc))return X();t={verify:qc(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(o,a){let u=a.transform;if(u instanceof zn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(u instanceof Gn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:u.elements}};if(u instanceof Kn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:u.elements}};if(u instanceof Hn)return{fieldPath:a.field.canonicalString(),increment:u.Pe};throw X()}(0,r))),e.precondition.isNone||(t.currentDocument=function(i,o){return o.updateTime!==void 0?{updateTime:gy(i,o.updateTime)}:o.exists!==void 0?{exists:o.exists}:X()}(n,e.precondition)),t}function wy(n,e){return n&&n.length>0?(fe(e!==void 0),n.map(t=>function(i,o){let a=i.updateTime?kt(i.updateTime):kt(o);return a.isEqual(ee.min())&&(a=kt(o)),new Pc(a,i.transformResults||[])}(t,e))):[]}function Iy(n,e){return{documents:[Zd(n,e.path)]}}function by(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Zd(n,i);let o=function(p){if(p.length!==0)return nf(wt.create(p,"and"))}(e.filters);o&&(t.structuredQuery.where=o);let a=function(p){if(p.length!==0)return p.map(_=>function(P){return{field:xr(P.field),direction:Ay(P.dir)}}(_))}(e.orderBy);a&&(t.structuredQuery.orderBy=a);let u=Uc(n,e.limit);return u!==null&&(t.structuredQuery.limit=u),e.startAt&&(t.structuredQuery.startAt=function(p){return{before:p.inclusive,values:p.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(p){return{before:!p.inclusive,values:p.position}}(e.endAt)),{_t:t,parent:i}}function Ey(n){let e=yy(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){fe(r===1);let _=t.from[0];_.allDescendants?i=_.collectionId:e=e.child(_.collectionId)}let o=[];t.where&&(o=function(S){let P=tf(S);return P instanceof wt&&Dd(P)?P.getFilters():[P]}(t.where));let a=[];t.orderBy&&(a=function(S){return S.map(P=>function(B){return new jn(Rr(B.field),function($){switch($){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(B.direction))}(P))}(t.orderBy));let u=null;t.limit&&(u=function(S){let P;return P=typeof S=="object"?S.value:S,Vo(P)?null:P}(t.limit));let d=null;t.startAt&&(d=function(S){let P=!!S.before,M=S.values||[];return new Lr(M,P)}(t.startAt));let p=null;return t.endAt&&(p=function(S){let P=!S.before,M=S.values||[];return new Lr(M,P)}(t.endAt)),Jg(e,i,a,o,u,"F",d,p)}function Ty(n,e){let t=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return X()}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function tf(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=Rr(t.unaryFilter.field);return Pe.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=Rr(t.unaryFilter.field);return Pe.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let o=Rr(t.unaryFilter.field);return Pe.create(o,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Rr(t.unaryFilter.field);return Pe.create(a,"!=",{nullValue:"NULL_VALUE"});default:return X()}}(n):n.fieldFilter!==void 0?function(t){return Pe.create(Rr(t.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return X()}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return wt.create(t.compositeFilter.filters.map(r=>tf(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return X()}}(t.compositeFilter.op))}(n):X()}function Ay(n){return fy[n]}function Sy(n){return py[n]}function xy(n){return my[n]}function xr(n){return{fieldPath:n.canonicalString()}}function Rr(n){return nt.fromServerFormat(n.fieldPath)}function nf(n){return n instanceof Pe?function(t){if(t.op==="=="){if(Zh(t.value))return{unaryFilter:{field:xr(t.field),op:"IS_NAN"}};if(Xh(t.value))return{unaryFilter:{field:xr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Zh(t.value))return{unaryFilter:{field:xr(t.field),op:"IS_NOT_NAN"}};if(Xh(t.value))return{unaryFilter:{field:xr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:xr(t.field),op:Sy(t.op),value:t.value}}}(n):n instanceof wt?function(t){let r=t.getFilters().map(i=>nf(i));return r.length===1?r[0]:{compositeFilter:{op:xy(t.op),filters:r}}}(n):X()}function Ry(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function rf(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var Bi=class n{constructor(e,t,r,i,o=ee.min(),a=ee.min(),u=He.EMPTY_BYTE_STRING,d=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=o,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=u,this.expectedCount=d}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var jc=class{constructor(e){this.ct=e}};function ky(n){let e=Ey({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?ao(e,e.limit,"L"):e}var mo=class{constructor(){}It(e,t){this.Tt(e,t),t.Et()}Tt(e,t){if("nullValue"in e)this.dt(t,5);else if("booleanValue"in e)this.dt(t,10),t.At(e.booleanValue?1:0);else if("integerValue"in e)this.dt(t,15),t.At(_e(e.integerValue));else if("doubleValue"in e){let r=_e(e.doubleValue);isNaN(r)?this.dt(t,13):(this.dt(t,15),Fi(r)?t.At(0):t.At(r))}else if("timestampValue"in e){let r=e.timestampValue;this.dt(t,20),typeof r=="string"&&(r=Gt(r)),t.Rt(`${r.seconds||""}`),t.At(r.nanos||0)}else if("stringValue"in e)this.Vt(e.stringValue,t),this.ft(t);else if("bytesValue"in e)this.dt(t,30),t.gt(hn(e.bytesValue)),this.ft(t);else if("referenceValue"in e)this.yt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.dt(t,45),t.At(r.latitude||0),t.At(r.longitude||0)}else"mapValue"in e?kd(e)?this.dt(t,Number.MAX_SAFE_INTEGER):Rd(e)?this.wt(e.mapValue,t):(this.St(e.mapValue,t),this.ft(t)):"arrayValue"in e?(this.bt(e.arrayValue,t),this.ft(t)):X()}Vt(e,t){this.dt(t,25),this.Dt(e,t)}Dt(e,t){t.Rt(e)}St(e,t){let r=e.fields||{};this.dt(t,55);for(let i of Object.keys(r))this.Vt(i,t),this.Tt(r[i],t)}wt(e,t){var r,i;let o=e.fields||{};this.dt(t,53);let a="value",u=((i=(r=o[a].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.dt(t,15),t.At(_e(u)),this.Vt(a,t),this.Tt(o[a],t)}bt(e,t){let r=e.values||[];this.dt(t,50);for(let i of r)this.Tt(i,t)}yt(e,t){this.dt(t,37),W.fromName(e).path.forEach(r=>{this.dt(t,60),this.Dt(r,t)})}dt(e,t){e.At(t)}ft(e){e.At(2)}};mo.vt=new mo;var zc=class{constructor(){this.un=new Gc}addToCollectionParentIndex(e,t){return this.un.add(t),U.resolve()}getCollectionParents(e,t){return U.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return U.resolve()}deleteFieldIndex(e,t){return U.resolve()}deleteAllFieldIndexes(e){return U.resolve()}createTargetIndexes(e,t){return U.resolve()}getDocumentsMatchingTarget(e,t){return U.resolve(null)}getIndexType(e,t){return U.resolve(0)}getFieldIndexes(e,t){return U.resolve([])}getNextCollectionGroupToUpdate(e){return U.resolve(null)}getMinOffset(e,t){return U.resolve(qn.min())}getMinOffsetFromCollectionGroup(e,t){return U.resolve(qn.min())}updateCollectionGroup(e,t,r){return U.resolve()}updateIndexEntries(e,t){return U.resolve()}},Gc=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new Ge(ve.comparator),o=!i.has(r);return this.index[t]=i.add(r),o}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new Ge(ve.comparator)).toArray()}};var Vw=new Uint8Array(0);var St=class n{constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}};St.DEFAULT_COLLECTION_PERCENTILE=10,St.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,St.DEFAULT=new St(41943040,St.DEFAULT_COLLECTION_PERCENTILE,St.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),St.DISABLED=new St(-1,0,0);var ji=class n{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new n(0)}static kn(){return new n(-1)}};var Kc=class{constructor(){this.changes=new dn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,vt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?U.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var Hc=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Wc=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(r!==null&&Li(r.mutation,i,at.empty(),$e.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,oe()).next(()=>r))}getLocalViewOfDocuments(e,t,r=oe()){let i=Mn();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,r).next(o=>{let a=Di();return o.forEach((u,d)=>{a=a.insert(u,d.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let r=Mn();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,oe()))}populateOverlays(e,t,r){let i=[];return r.forEach(o=>{t.has(o)||i.push(o)}),this.documentOverlayCache.getOverlays(e,i).next(o=>{o.forEach((a,u)=>{t.set(a,u)})})}computeViews(e,t,r,i){let o=Ht(),a=Vi(),u=function(){return Vi()}();return t.forEach((d,p)=>{let _=r.get(p.key);i.has(p.key)&&(_===void 0||_.mutation instanceof Ct)?o=o.insert(p.key,p):_!==void 0?(a.set(p.key,_.mutation.getFieldMask()),Li(_.mutation,p,_.mutation.getFieldMask(),$e.now())):a.set(p.key,at.empty())}),this.recalculateAndSaveOverlays(e,o).next(d=>(d.forEach((p,_)=>a.set(p,_)),t.forEach((p,_)=>{var S;return u.set(p,new Hc(_,(S=a.get(p))!==null&&S!==void 0?S:null))}),u))}recalculateAndSaveOverlays(e,t){let r=Vi(),i=new be((a,u)=>a-u),o=oe();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let u of a)u.keys().forEach(d=>{let p=t.get(d);if(p===null)return;let _=r.get(d)||at.empty();_=u.applyToLocalView(p,_),r.set(d,_);let S=(i.get(u.batchId)||oe()).add(d);i=i.insert(u.batchId,S)})}).next(()=>{let a=[],u=i.getReverseIterator();for(;u.hasNext();){let d=u.getNext(),p=d.key,_=d.value,S=qd();_.forEach(P=>{if(!o.has(P)){let M=Wd(t.get(P),r.get(P));M!==null&&S.set(P,M),o=o.add(P)}}),a.push(this.documentOverlayCache.saveOverlays(e,p,S))}return U.waitFor(a)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,i){return function(a){return W.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Ld(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next(o=>{let a=i-o.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-o.size):U.resolve(Mn()),u=-1,d=o;return a.next(p=>U.forEach(p,(_,S)=>(u<S.largestBatchId&&(u=S.largestBatchId),o.get(_)?U.resolve():this.remoteDocumentCache.getEntry(e,_).next(P=>{d=d.insert(_,P)}))).next(()=>this.populateOverlays(e,p,o)).next(()=>this.computeViews(e,d,p,oe())).next(_=>({batchId:u,changes:$d(_)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new W(t)).next(r=>{let i=Di();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let o=t.collectionGroup,a=Di();return this.indexManager.getCollectionParents(e,o).next(u=>U.forEach(u,d=>{let p=function(S,P){return new Kt(P,null,S.explicitOrderBy.slice(),S.filters.slice(),S.limit,S.limitType,S.startAt,S.endAt)}(t,d.child(o));return this.getDocumentsMatchingCollectionQuery(e,p,r,i).next(_=>{_.forEach((S,P)=>{a=a.insert(S,P)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,r,i){let o;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(a=>(o=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,o,i))).next(a=>{o.forEach((d,p)=>{let _=p.getKey();a.get(_)===null&&(a=a.insert(_,vt.newInvalidDocument(_)))});let u=Di();return a.forEach((d,p)=>{let _=o.get(d);_!==void 0&&Li(_.mutation,p,at.empty(),$e.now()),Fo(t,p)&&(u=u.insert(d,p))}),u})}};var Qc=class{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return U.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,function(i){return{id:i.id,version:i.version,createTime:kt(i.createTime)}}(t)),U.resolve()}getNamedQuery(e,t){return U.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,function(i){return{name:i.name,query:ky(i.bundledQuery),readTime:kt(i.readTime)}}(t)),U.resolve()}};var Jc=class{constructor(){this.overlays=new be(W.comparator),this.Ir=new Map}getOverlay(e,t){return U.resolve(this.overlays.get(t))}getOverlays(e,t){let r=Mn();return U.forEach(t,i=>this.getOverlay(e,i).next(o=>{o!==null&&r.set(i,o)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((i,o)=>{this.ht(e,t,o)}),U.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.Ir.get(r);return i!==void 0&&(i.forEach(o=>this.overlays=this.overlays.remove(o)),this.Ir.delete(r)),U.resolve()}getOverlaysForCollection(e,t,r){let i=Mn(),o=t.length+1,a=new W(t.child("")),u=this.overlays.getIteratorFrom(a);for(;u.hasNext();){let d=u.getNext().value,p=d.getKey();if(!t.isPrefixOf(p.path))break;p.path.length===o&&d.largestBatchId>r&&i.set(d.getKey(),d)}return U.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let o=new be((p,_)=>p-_),a=this.overlays.getIterator();for(;a.hasNext();){let p=a.getNext().value;if(p.getKey().getCollectionGroup()===t&&p.largestBatchId>r){let _=o.get(p.largestBatchId);_===null&&(_=Mn(),o=o.insert(p.largestBatchId,_)),_.set(p.getKey(),p)}}let u=Mn(),d=o.getIterator();for(;d.hasNext()&&(d.getNext().value.forEach((p,_)=>u.set(p,_)),!(u.size()>=i)););return U.resolve(u)}ht(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.Ir.get(i.largestBatchId).delete(r.key);this.Ir.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new Oc(t,r));let o=this.Ir.get(t);o===void 0&&(o=oe(),this.Ir.set(t,o)),this.Ir.set(t,o.add(r.key))}};var Yc=class{constructor(){this.sessionToken=He.EMPTY_BYTE_STRING}getSessionToken(e){return U.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,U.resolve()}};var zi=class{constructor(){this.Tr=new Ge(ke.Er),this.dr=new Ge(ke.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){let r=new ke(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vr(new ke(e,t))}mr(e,t){e.forEach(r=>this.removeReference(r,t))}gr(e){let t=new W(new ve([])),r=new ke(t,e),i=new ke(t,e+1),o=[];return this.dr.forEachInRange([r,i],a=>{this.Vr(a),o.push(a.key)}),o}pr(){this.Tr.forEach(e=>this.Vr(e))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){let t=new W(new ve([])),r=new ke(t,e),i=new ke(t,e+1),o=oe();return this.dr.forEachInRange([r,i],a=>{o=o.add(a.key)}),o}containsKey(e){let t=new ke(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},ke=class{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return W.comparator(e.key,t.key)||ue(e.wr,t.wr)}static Ar(e,t){return ue(e.wr,t.wr)||W.comparator(e.key,t.key)}};var Xc=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new Ge(ke.Er)}checkEmpty(e){return U.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let o=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Dc(o,t,r,i);this.mutationQueue.push(a);for(let u of i)this.br=this.br.add(new ke(u.key,o)),this.indexManager.addToCollectionParentIndex(e,u.key.path.popLast());return U.resolve(a)}lookupMutationBatch(e,t){return U.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.vr(r),o=i<0?0:i;return U.resolve(this.mutationQueue.length>o?this.mutationQueue[o]:null)}getHighestUnacknowledgedBatchId(){return U.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return U.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new ke(t,0),i=new ke(t,Number.POSITIVE_INFINITY),o=[];return this.br.forEachInRange([r,i],a=>{let u=this.Dr(a.wr);o.push(u)}),U.resolve(o)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Ge(ue);return t.forEach(i=>{let o=new ke(i,0),a=new ke(i,Number.POSITIVE_INFINITY);this.br.forEachInRange([o,a],u=>{r=r.add(u.wr)})}),U.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,o=r;W.isDocumentKey(o)||(o=o.child(""));let a=new ke(new W(o),0),u=new Ge(ue);return this.br.forEachWhile(d=>{let p=d.key.path;return!!r.isPrefixOf(p)&&(p.length===i&&(u=u.add(d.wr)),!0)},a),U.resolve(this.Cr(u))}Cr(e){let t=[];return e.forEach(r=>{let i=this.Dr(r);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){fe(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return U.forEach(t.mutations,i=>{let o=new ke(i.key,t.batchId);return r=r.delete(o),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.br=r})}On(e){}containsKey(e,t){let r=new ke(t,0),i=this.br.firstAfterOrEqual(r);return U.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,U.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){let t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Zc=class{constructor(e){this.Mr=e,this.docs=function(){return new be(W.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),o=i?i.size:0,a=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-o,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return U.resolve(r?r.document.mutableCopy():vt.newInvalidDocument(t))}getEntries(e,t){let r=Ht();return t.forEach(i=>{let o=this.docs.get(i);r=r.insert(i,o?o.document.mutableCopy():vt.newInvalidDocument(i))}),U.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let o=Ht(),a=t.path,u=new W(a.child("")),d=this.docs.getIteratorFrom(u);for(;d.hasNext();){let{key:p,value:{document:_}}=d.getNext();if(!a.isPrefixOf(p.path))break;p.path.length>a.length+1||Ug(Fg(_),r)<=0||(i.has(_.key)||Fo(t,_))&&(o=o.insert(_.key,_.mutableCopy()))}return U.resolve(o)}getAllFromCollectionGroup(e,t,r,i){X()}Or(e,t){return U.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new eu(this)}getSize(e){return U.resolve(this.size)}},eu=class extends Kc{constructor(e){super(),this.cr=e}applyChanges(e){let t=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?t.push(this.cr.addEntry(e,i)):this.cr.removeEntry(r)}),U.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}};var tu=class{constructor(e){this.persistence=e,this.Nr=new dn(t=>Gu(t),Ku),this.lastRemoteSnapshotVersion=ee.min(),this.highestTargetId=0,this.Lr=0,this.Br=new zi,this.targetCount=0,this.kr=ji.Bn()}forEachTarget(e,t){return this.Nr.forEach((r,i)=>t(i)),U.resolve()}getLastRemoteSnapshotVersion(e){return U.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return U.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),U.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),U.resolve()}Kn(e){this.Nr.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.kr=new ji(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,U.resolve()}updateTargetData(e,t){return this.Kn(t),U.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,U.resolve()}removeTargets(e,t,r){let i=0,o=[];return this.Nr.forEach((a,u)=>{u.sequenceNumber<=t&&r.get(u.targetId)===null&&(this.Nr.delete(a),o.push(this.removeMatchingKeysForTargetId(e,u.targetId)),i++)}),U.waitFor(o).next(()=>i)}getTargetCount(e){return U.resolve(this.targetCount)}getTargetData(e,t){let r=this.Nr.get(t)||null;return U.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),U.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);let i=this.persistence.referenceDelegate,o=[];return i&&t.forEach(a=>{o.push(i.markPotentiallyOrphaned(e,a))}),U.waitFor(o)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),U.resolve()}getMatchingKeysForTargetId(e,t){let r=this.Br.yr(t);return U.resolve(r)}containsKey(e,t){return U.resolve(this.Br.containsKey(t))}};var nu=class{constructor(e,t){this.qr={},this.overlays={},this.Qr=new Mi(0),this.Kr=!1,this.Kr=!0,this.$r=new Yc,this.referenceDelegate=e(this),this.Ur=new tu(this),this.indexManager=new zc,this.remoteDocumentCache=function(i){return new Zc(i)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new jc(t),this.Gr=new Qc(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Jc,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new Xc(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){K("MemoryPersistence","Starting transaction:",e);let i=new ru(this.Qr.next());return this.referenceDelegate.zr(),r(i).next(o=>this.referenceDelegate.jr(i).next(()=>o)).toPromise().then(o=>(i.raiseOnCommittedEvent(),o))}Hr(e,t){return U.or(Object.values(this.qr).map(r=>()=>r.containsKey(e,t)))}},ru=class extends mc{constructor(e){super(),this.currentSequenceNumber=e}},iu=class n{constructor(e){this.persistence=e,this.Jr=new zi,this.Yr=null}static Zr(e){return new n(e)}get Xr(){if(this.Yr)return this.Yr;throw X()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),U.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),U.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),U.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach(i=>this.Xr.add(i.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(i=>{i.forEach(o=>this.Xr.add(o.toString()))}).next(()=>r.removeTargetData(e,t))}zr(){this.Yr=new Set}jr(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return U.forEach(this.Xr,r=>{let i=W.fromPath(r);return this.ei(e,i).next(o=>{o||t.removeEntry(i,ee.min())})}).next(()=>(this.Yr=null,t.apply(e)))}updateLimboDocument(e,t){return this.ei(e,t).next(r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())})}Wr(e){return 0}ei(e,t){return U.or([()=>U.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}};var su=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=i}static Wi(e,t){let r=oe(),i=oe();for(let o of t.docChanges)switch(o.type){case 0:r=r.add(o.doc.key);break;case 1:i=i.add(o.doc.key)}return new n(e,t.fromCache,r,i)}};var ou=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var au=class{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return Kl()?8:qg(je())>0?6:4}()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,i){let o={result:null};return this.Yi(e,t).next(a=>{o.result=a}).next(()=>{if(!o.result)return this.Zi(e,t,i,r).next(a=>{o.result=a})}).next(()=>{if(o.result)return;let a=new ou;return this.Xi(e,t,a).next(u=>{if(o.result=u,this.zi)return this.es(e,t,a,u.size)})}).next(()=>o.result)}es(e,t,r,i){return r.documentReadCount<this.ji?(Ci()<=se.DEBUG&&K("QueryEngine","SDK will not create cache indexes for query:",Sr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),U.resolve()):(Ci()<=se.DEBUG&&K("QueryEngine","Query:",Sr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.Hi*i?(Ci()<=se.DEBUG&&K("QueryEngine","The SDK decides to create cache indexes for query:",Sr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Rt(t))):U.resolve())}Yi(e,t){if(rd(t))return U.resolve(null);let r=Rt(t);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=ao(t,null,"F"),r=Rt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(o=>{let a=oe(...o);return this.Ji.getDocuments(e,a).next(u=>this.indexManager.getMinOffset(e,r).next(d=>{let p=this.ts(t,u);return this.ns(t,p,a,d.readTime)?this.Yi(e,ao(t,null,"F")):this.rs(e,p,t,d)}))})))}Zi(e,t,r,i){return rd(t)||i.isEqual(ee.min())?U.resolve(null):this.Ji.getDocuments(e,r).next(o=>{let a=this.ts(t,o);return this.ns(t,a,r,i)?U.resolve(null):(Ci()<=se.DEBUG&&K("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Sr(t)),this.rs(e,a,t,Mg(i,-1)).next(u=>u))})}ts(e,t){let r=new Ge(Fd(e));return t.forEach((i,o)=>{Fo(e,o)&&(r=r.add(o))}),r}ns(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let o=e.limitType==="F"?t.last():t.first();return!!o&&(o.hasPendingWrites||o.version.compareTo(i)>0)}Xi(e,t,r){return Ci()<=se.DEBUG&&K("QueryEngine","Using full collection scan to execute query:",Sr(t)),this.Ji.getDocumentsMatchingQuery(e,t,qn.min(),r)}rs(e,t,r,i){return this.Ji.getDocumentsMatchingQuery(e,r,i).next(o=>(t.forEach(a=>{o=o.insert(a.key,a)}),o))}};var cu=class{constructor(e,t,r,i){this.persistence=e,this.ss=t,this.serializer=i,this.os=new be(ue),this._s=new dn(o=>Gu(o),Ku),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Wc(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.os))}};function Py(n,e,t,r){return new cu(n,e,t,r)}async function sf(n,e){let t=Z(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next(o=>(i=o,t.ls(e),t.mutationQueue.getAllMutationBatches(r))).next(o=>{let a=[],u=[],d=oe();for(let p of i){a.push(p.batchId);for(let _ of p.mutations)d=d.add(_.key)}for(let p of o){u.push(p.batchId);for(let _ of p.mutations)d=d.add(_.key)}return t.localDocuments.getDocuments(r,d).next(p=>({hs:p,removedBatchIds:a,addedBatchIds:u}))})})}function Cy(n,e){let t=Z(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{let i=e.batch.keys(),o=t.cs.newChangeBuffer({trackRemovals:!0});return function(u,d,p,_){let S=p.batch,P=S.keys(),M=U.resolve();return P.forEach(B=>{M=M.next(()=>_.getEntry(d,B)).next(G=>{let $=p.docVersions.get(B);fe($!==null),G.version.compareTo($)<0&&(S.applyToRemoteDocument(G,p),G.isValidDocument()&&(G.setReadTime(p.commitVersion),_.addEntry(G)))})}),M.next(()=>u.mutationQueue.removeMutationBatch(d,S))}(t,r,e,o).next(()=>o.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(u){let d=oe();for(let p=0;p<u.mutationResults.length;++p)u.mutationResults[p].transformResults.length>0&&(d=d.add(u.batch.mutations[p].key));return d}(e))).next(()=>t.localDocuments.getDocuments(r,i))})}function of(n){let e=Z(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Ur.getLastRemoteSnapshotVersion(t))}function Dy(n,e){let t=Z(n),r=e.snapshotVersion,i=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",o=>{let a=t.cs.newChangeBuffer({trackRemovals:!0});i=t.os;let u=[];e.targetChanges.forEach((_,S)=>{let P=i.get(S);if(!P)return;u.push(t.Ur.removeMatchingKeys(o,_.removedDocuments,S).next(()=>t.Ur.addMatchingKeys(o,_.addedDocuments,S)));let M=P.withSequenceNumber(o.currentSequenceNumber);e.targetMismatches.get(S)!==null?M=M.withResumeToken(He.EMPTY_BYTE_STRING,ee.min()).withLastLimboFreeSnapshotVersion(ee.min()):_.resumeToken.approximateByteSize()>0&&(M=M.withResumeToken(_.resumeToken,r)),i=i.insert(S,M),function(G,$,Y){return G.resumeToken.approximateByteSize()===0||$.snapshotVersion.toMicroseconds()-G.snapshotVersion.toMicroseconds()>=3e8?!0:Y.addedDocuments.size+Y.modifiedDocuments.size+Y.removedDocuments.size>0}(P,M,_)&&u.push(t.Ur.updateTargetData(o,M))});let d=Ht(),p=oe();if(e.documentUpdates.forEach(_=>{e.resolvedLimboDocuments.has(_)&&u.push(t.persistence.referenceDelegate.updateLimboDocument(o,_))}),u.push(Ny(o,a,e.documentUpdates).next(_=>{d=_.Ps,p=_.Is})),!r.isEqual(ee.min())){let _=t.Ur.getLastRemoteSnapshotVersion(o).next(S=>t.Ur.setTargetsMetadata(o,o.currentSequenceNumber,r));u.push(_)}return U.waitFor(u).next(()=>a.apply(o)).next(()=>t.localDocuments.getLocalViewOfDocuments(o,d,p)).next(()=>d)}).then(o=>(t.os=i,o))}function Ny(n,e,t){let r=oe(),i=oe();return t.forEach(o=>r=r.add(o)),e.getEntries(n,r).next(o=>{let a=Ht();return t.forEach((u,d)=>{let p=o.get(u);d.isFoundDocument()!==p.isFoundDocument()&&(i=i.add(u)),d.isNoDocument()&&d.version.isEqual(ee.min())?(e.removeEntry(u,d.readTime),a=a.insert(u,d)):!p.isValidDocument()||d.version.compareTo(p.version)>0||d.version.compareTo(p.version)===0&&p.hasPendingWrites?(e.addEntry(d),a=a.insert(u,d)):K("LocalStore","Ignoring outdated watch update for ",u,". Current version:",p.version," Watch version:",d.version)}),{Ps:a,Is:i}})}function Oy(n,e){let t=Z(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function Vy(n,e){let t=Z(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return t.Ur.getTargetData(r,e).next(o=>o?(i=o,U.resolve(i)):t.Ur.allocateTargetId(r).next(a=>(i=new Bi(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,i).next(()=>i))))}).then(r=>{let i=t.os.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r})}async function uu(n,e,t){let r=Z(n),i=r.os.get(e),o=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",o,a=>r.persistence.referenceDelegate.removeTarget(a,i))}catch(a){if(!ts(a))throw a;K("LocalStore",`Failed to update sequence numbers for target ${e}: ${a}`)}r.os=r.os.remove(e),r._s.delete(i.target)}function pd(n,e,t){let r=Z(n),i=ee.min(),o=oe();return r.persistence.runTransaction("Execute query","readwrite",a=>function(d,p,_){let S=Z(d),P=S._s.get(_);return P!==void 0?U.resolve(S.os.get(P)):S.Ur.getTargetData(p,_)}(r,a,Rt(e)).next(u=>{if(u)return i=u.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(a,u.targetId).next(d=>{o=d})}).next(()=>r.ss.getDocumentsMatchingQuery(a,e,t?i:ee.min(),t?o:oe())).next(u=>(Ly(r,Xg(e),u),{documents:u,Ts:o})))}function Ly(n,e,t){let r=n.us.get(e)||ee.min();t.forEach((i,o)=>{o.readTime.compareTo(r)>0&&(r=o.readTime)}),n.us.set(e,r)}var go=class{constructor(){this.activeTargetIds=iy()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var lu=class{constructor(){this.so=new go,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new go,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var hu=class{_o(e){}shutdown(){}};var yo=class{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){K("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(let e of this.ho)e(0)}lo(){K("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(let e of this.ho)e(1)}static D(){return typeof window!="undefined"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Ys=null;function rc(){return Ys===null?Ys=function(){return 268435456+Math.round(2147483648*Math.random())}():Ys++,"0x"+Ys.toString(16)}var My={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};var du=class{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}};var ze="WebChannelConnection",fu=class extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;let r=t.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),o=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${i}/databases/${o}`,this.Co=this.databaseId.database==="(default)"?`project_id=${i}`:`project_id=${i}&database_id=${o}`}get Fo(){return!1}Mo(t,r,i,o,a){let u=rc(),d=this.xo(t,r.toUriEncodedString());K("RestConnection",`Sending RPC '${t}' ${u}:`,d,i);let p={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(p,o,a),this.No(t,d,p,i).then(_=>(K("RestConnection",`Received RPC '${t}' ${u}: `,_),_),_=>{throw Dr("RestConnection",`RPC '${t}' ${u} failed with error: `,_,"url: ",d,"request:",i),_})}Lo(t,r,i,o,a,u){return this.Mo(t,r,i,o,a)}Oo(t,r,i){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Br}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((o,a)=>t[a]=o),i&&i.headers.forEach((o,a)=>t[a]=o)}xo(t,r){let i=My[t];return`${this.Do}/v1/${r}:${i}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,i){let o=rc();return new Promise((a,u)=>{let d=new Ya;d.setWithCredentials(!0),d.listenOnce(Xa.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case Pi.NO_ERROR:let _=d.getResponseJson();K(ze,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(_)),a(_);break;case Pi.TIMEOUT:K(ze,`RPC '${e}' ${o} timed out`),u(new j(L.DEADLINE_EXCEEDED,"Request time out"));break;case Pi.HTTP_ERROR:let S=d.getStatus();if(K(ze,`RPC '${e}' ${o} failed with status:`,S,"response text:",d.getResponseText()),S>0){let P=d.getResponseJson();Array.isArray(P)&&(P=P[0]);let M=P==null?void 0:P.error;if(M&&M.status&&M.message){let B=function($){let Y=$.toLowerCase().replace(/_/g,"-");return Object.values(L).indexOf(Y)>=0?Y:L.UNKNOWN}(M.status);u(new j(B,M.message))}else u(new j(L.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new j(L.UNAVAILABLE,"Connection failed."));break;default:X()}}finally{K(ze,`RPC '${e}' ${o} completed.`)}});let p=JSON.stringify(i);K(ze,`RPC '${e}' ${o} sending request:`,i),d.send(t,"POST",p,r,15)})}Bo(e,t,r){let i=rc(),o=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=tc(),u=ec(),d={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},p=this.longPollingOptions.timeoutSeconds;p!==void 0&&(d.longPollingTimeout=Math.round(1e3*p)),this.useFetchStreams&&(d.useFetchStreams=!0),this.Oo(d.initMessageHeaders,t,r),d.encodeInitMessageHeaders=!0;let _=o.join("");K(ze,`Creating RPC '${e}' stream ${i}: ${_}`,d);let S=a.createWebChannel(_,d),P=!1,M=!1,B=new du({Io:$=>{M?K(ze,`Not sending because RPC '${e}' stream ${i} is closed:`,$):(P||(K(ze,`Opening RPC '${e}' stream ${i} transport.`),S.open(),P=!0),K(ze,`RPC '${e}' stream ${i} sending:`,$),S.send($))},To:()=>S.close()}),G=($,Y,V)=>{$.listen(Y,ie=>{try{V(ie)}catch(re){setTimeout(()=>{throw re},0)}})};return G(S,Ar.EventType.OPEN,()=>{M||(K(ze,`RPC '${e}' stream ${i} transport opened.`),B.yo())}),G(S,Ar.EventType.CLOSE,()=>{M||(M=!0,K(ze,`RPC '${e}' stream ${i} transport closed`),B.So())}),G(S,Ar.EventType.ERROR,$=>{M||(M=!0,Dr(ze,`RPC '${e}' stream ${i} transport errored:`,$),B.So(new j(L.UNAVAILABLE,"The operation could not be completed")))}),G(S,Ar.EventType.MESSAGE,$=>{var Y;if(!M){let V=$.data[0];fe(!!V);let ie=V,re=ie.error||((Y=ie[0])===null||Y===void 0?void 0:Y.error);if(re){K(ze,`RPC '${e}' stream ${i} received error:`,re);let g=re.status,le=function(I){let A=Re[I];if(A!==void 0)return Jd(A)}(g),T=re.message;le===void 0&&(le=L.INTERNAL,T="Unknown error status: "+g+" with message "+re.message),M=!0,B.So(new j(le,T)),S.close()}else K(ze,`RPC '${e}' stream ${i} received:`,V),B.bo(V)}}),G(u,Za.STAT_EVENT,$=>{$.stat===Qs.PROXY?K(ze,`RPC '${e}' stream ${i} detected buffering proxy`):$.stat===Qs.NOPROXY&&K(ze,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{B.wo()},0),B}};function ic(){return typeof document!="undefined"?document:null}function Uo(n){return new Fc(n,!0)}var _o=class{constructor(e,t,r=1e3,i=1.5,o=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=i,this.Qo=o,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();let t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),i=Math.max(0,t-r);i>0&&K("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,i,()=>(this.Uo=Date.now(),e())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}};var vo=class{constructor(e,t,r,i,o,a,u,d){this.ui=e,this.Ho=r,this.Jo=i,this.connection=o,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=u,this.listener=d,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new _o(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===L.RESOURCE_EXHAUSTED?(zt(t.toString()),zt("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===L.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;let e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.Yo===t&&this.P_(r,i)},r=>{e(()=>{let i=new j(L.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(i)})})}P_(e,t){let r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(i=>{r(()=>this.I_(i))}),this.stream.onMessage(i=>{r(()=>++this.e_==1?this.E_(i):this.onNext(i))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(e){return K("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget(()=>this.Yo===e?t():(K("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},pu=class extends vo{constructor(e,t,r,i,o,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=o}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();let t=_y(this.serializer,e),r=function(o){if(!("targetChange"in o))return ee.min();let a=o.targetChange;return a.targetIds&&a.targetIds.length?ee.min():a.readTime?kt(a.readTime):ee.min()}(e);return this.listener.d_(t,r)}A_(e){let t={};t.database=Bc(this.serializer),t.addTarget=function(o,a){let u,d=a.target;if(u=Rc(d)?{documents:Iy(o,d)}:{query:by(o,d)._t},u.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){u.resumeToken=Yd(o,a.resumeToken);let p=Uc(o,a.expectedCount);p!==null&&(u.expectedCount=p)}else if(a.snapshotVersion.compareTo(ee.min())>0){u.readTime=po(o,a.snapshotVersion.toTimestamp());let p=Uc(o,a.expectedCount);p!==null&&(u.expectedCount=p)}return u}(this.serializer,e);let r=Ty(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){let t={};t.database=Bc(this.serializer),t.removeTarget=e,this.a_(t)}},mu=class extends vo{constructor(e,t,r,i,o,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=o}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return fe(!!e.streamToken),this.lastStreamToken=e.streamToken,fe(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){fe(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();let t=wy(e.writeResults,e.commitTime),r=kt(e.commitTime);return this.listener.g_(r,t)}p_(){let e={};e.database=Bc(this.serializer),this.a_(e)}m_(e){let t={streamToken:this.lastStreamToken,writes:e.map(r=>vy(this.serializer,r))};this.a_(t)}};var gu=class extends class{}{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.y_=!1}w_(){if(this.y_)throw new j(L.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Mo(e,$c(t,r),i,o,a)).catch(o=>{throw o.name==="FirebaseError"?(o.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new j(L.UNKNOWN,o.toString())})}Lo(e,t,r,i,o){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,u])=>this.connection.Lo(e,$c(t,r),i,a,u,o)).catch(a=>{throw a.name==="FirebaseError"?(a.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new j(L.UNKNOWN,a.toString())})}terminate(){this.y_=!0,this.connection.terminate()}},yu=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(zt(t),this.D_=!1):K("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}};var _u=class{constructor(e,t,r,i,o){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=o,this.k_._o(a=>{r.enqueueAndForget(async()=>{Zn(this)&&(K("RemoteStore","Restarting streams for network reachability change."),await async function(d){let p=Z(d);p.L_.add(4),await ns(p),p.q_.set("Unknown"),p.L_.delete(4),await $o(p)}(this))})}),this.q_=new yu(r,i)}};async function $o(n){if(Zn(n))for(let e of n.B_)await e(!0)}async function ns(n){for(let e of n.B_)await e(!1)}function af(n,e){let t=Z(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),Xu(t)?Yu(t):jr(t).r_()&&Ju(t,e))}function Qu(n,e){let t=Z(n),r=jr(t);t.N_.delete(e),r.r_()&&cf(t,e),t.N_.size===0&&(r.r_()?r.o_():Zn(t)&&t.q_.set("Unknown"))}function Ju(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ee.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}jr(n).A_(e)}function cf(n,e){n.Q_.xe(e),jr(n).R_(e)}function Yu(n){n.Q_=new Mc({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),jr(n).start(),n.q_.v_()}function Xu(n){return Zn(n)&&!jr(n).n_()&&n.N_.size>0}function Zn(n){return Z(n).L_.size===0}function uf(n){n.Q_=void 0}async function Fy(n){n.q_.set("Online")}async function Uy(n){n.N_.forEach((e,t)=>{Ju(n,e)})}async function $y(n,e){uf(n),Xu(n)?(n.q_.M_(e),Yu(n)):n.q_.set("Unknown")}async function qy(n,e,t){if(n.q_.set("Online"),e instanceof ho&&e.state===2&&e.cause)try{await async function(i,o){let a=o.cause;for(let u of o.targetIds)i.N_.has(u)&&(await i.remoteSyncer.rejectListen(u,a),i.N_.delete(u),i.Q_.removeTarget(u))}(n,e)}catch(r){K("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await wo(n,r)}else if(e instanceof Pr?n.Q_.Ke(e):e instanceof lo?n.Q_.He(e):n.Q_.We(e),!t.isEqual(ee.min()))try{let r=await of(n.localStore);t.compareTo(r)>=0&&await function(o,a){let u=o.Q_.rt(a);return u.targetChanges.forEach((d,p)=>{if(d.resumeToken.approximateByteSize()>0){let _=o.N_.get(p);_&&o.N_.set(p,_.withResumeToken(d.resumeToken,a))}}),u.targetMismatches.forEach((d,p)=>{let _=o.N_.get(d);if(!_)return;o.N_.set(d,_.withResumeToken(He.EMPTY_BYTE_STRING,_.snapshotVersion)),cf(o,d);let S=new Bi(_.target,d,p,_.sequenceNumber);Ju(o,S)}),o.remoteSyncer.applyRemoteEvent(u)}(n,t)}catch(r){K("RemoteStore","Failed to raise snapshot:",r),await wo(n,r)}}async function wo(n,e,t){if(!ts(e))throw e;n.L_.add(1),await ns(n),n.q_.set("Offline"),t||(t=()=>of(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{K("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await $o(n)})}function lf(n,e){return e().catch(t=>wo(n,t,e))}async function qo(n){let e=Z(n),t=fn(e),r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;By(e);)try{let i=await Oy(e.localStore,r);if(i===null){e.O_.length===0&&t.o_();break}r=i.batchId,jy(e,i)}catch(i){await wo(e,i)}hf(e)&&df(e)}function By(n){return Zn(n)&&n.O_.length<10}function jy(n,e){n.O_.push(e);let t=fn(n);t.r_()&&t.V_&&t.m_(e.mutations)}function hf(n){return Zn(n)&&!fn(n).n_()&&n.O_.length>0}function df(n){fn(n).start()}async function zy(n){fn(n).p_()}async function Gy(n){let e=fn(n);for(let t of n.O_)e.m_(t.mutations)}async function Ky(n,e,t){let r=n.O_.shift(),i=Nc.from(r,e,t);await lf(n,()=>n.remoteSyncer.applySuccessfulWrite(i)),await qo(n)}async function Hy(n,e){e&&fn(n).V_&&await async function(r,i){if(function(a){return ly(a)&&a!==L.ABORTED}(i.code)){let o=r.O_.shift();fn(r).s_(),await lf(r,()=>r.remoteSyncer.rejectFailedWrite(o.batchId,i)),await qo(r)}}(n,e),hf(n)&&df(n)}async function md(n,e){let t=Z(n);t.asyncQueue.verifyOperationInProgress(),K("RemoteStore","RemoteStore received new credentials");let r=Zn(t);t.L_.add(3),await ns(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await $o(t)}async function Wy(n,e){let t=Z(n);e?(t.L_.delete(2),await $o(t)):e||(t.L_.add(2),await ns(t),t.q_.set("Unknown"))}function jr(n){return n.K_||(n.K_=function(t,r,i){let o=Z(t);return o.w_(),new pu(r,o.connection,o.authCredentials,o.appCheckCredentials,o.serializer,i)}(n.datastore,n.asyncQueue,{Eo:Fy.bind(null,n),Ro:Uy.bind(null,n),mo:$y.bind(null,n),d_:qy.bind(null,n)}),n.B_.push(async e=>{e?(n.K_.s_(),Xu(n)?Yu(n):n.q_.set("Unknown")):(await n.K_.stop(),uf(n))})),n.K_}function fn(n){return n.U_||(n.U_=function(t,r,i){let o=Z(t);return o.w_(),new mu(r,o.connection,o.authCredentials,o.appCheckCredentials,o.serializer,i)}(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:zy.bind(null,n),mo:Hy.bind(null,n),f_:Gy.bind(null,n),g_:Ky.bind(null,n)}),n.B_.push(async e=>{e?(n.U_.s_(),await qo(n)):(await n.U_.stop(),n.O_.length>0&&(K("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))})),n.U_}var vu=class n{constructor(e,t,r,i,o){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=o,this.deferred=new _t,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,o){let a=Date.now()+r,u=new n(e,t,a,i,o);return u.start(r),u}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new j(L.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Zu(n,e){if(zt("AsyncQueue",`${e}: ${n}`),ts(n))return new j(L.UNAVAILABLE,`${e}: ${n}`);throw n}var Io=class n{constructor(e){this.comparator=e?(t,r)=>e(t,r)||W.comparator(t.key,r.key):(t,r)=>W.comparator(t.key,r.key),this.keyedMap=Di(),this.sortedSet=new be(this.comparator)}static emptySet(e){return new n(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,o=r.getNext().key;if(!i.isEqual(o))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};var bo=class{constructor(){this.W_=new be(W.comparator)}track(e){let t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):X():this.W_=this.W_.insert(t,e)}G_(){let e=[];return this.W_.inorderTraversal((t,r)=>{e.push(r)}),e}},$r=class n{constructor(e,t,r,i,o,a,u,d,p){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=o,this.fromCache=a,this.syncStateChanged=u,this.excludesMetadataChanges=d,this.hasCachedResults=p}static fromInitialDocuments(e,t,r,i,o){let a=[];return t.forEach(u=>{a.push({type:0,doc:u})}),new n(e,t,Io.emptySet(t),a,r,i,!0,!1,o)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Mo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};var wu=class{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some(e=>e.J_())}},Iu=class{constructor(){this.queries=gd(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){let i=Z(t),o=i.queries;i.queries=gd(),o.forEach((a,u)=>{for(let d of u.j_)d.onError(r)})})(this,new j(L.ABORTED,"Firestore shutting down"))}};function gd(){return new dn(n=>Md(n),Mo)}async function el(n,e){let t=Z(n),r=3,i=e.query,o=t.queries.get(i);o?!o.H_()&&e.J_()&&(r=2):(o=new wu,r=e.J_()?0:1);try{switch(r){case 0:o.z_=await t.onListen(i,!0);break;case 1:o.z_=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let u=Zu(a,`Initialization of query '${Sr(e.query)}' failed`);return void e.onError(u)}t.queries.set(i,o),o.j_.push(e),e.Z_(t.onlineState),o.z_&&e.X_(o.z_)&&nl(t)}async function tl(n,e){let t=Z(n),r=e.query,i=3,o=t.queries.get(r);if(o){let a=o.j_.indexOf(e);a>=0&&(o.j_.splice(a,1),o.j_.length===0?i=e.J_()?0:1:!o.H_()&&e.J_()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function Qy(n,e){let t=Z(n),r=!1;for(let i of e){let o=i.query,a=t.queries.get(o);if(a){for(let u of a.j_)u.X_(i)&&(r=!0);a.z_=i}}r&&nl(t)}function Jy(n,e,t){let r=Z(n),i=r.queries.get(e);if(i)for(let o of i.j_)o.onError(t);r.queries.delete(e)}function nl(n){n.Y_.forEach(e=>{e.next()})}var bu,yd;(yd=bu||(bu={})).ea="default",yd.Cache="cache";var Gi=class{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new $r(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;let r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;let t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=$r.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==bu.Cache}};var Eo=class{constructor(e){this.key=e}},To=class{constructor(e){this.key=e}},Eu=class{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=oe(),this.mutatedKeys=oe(),this.Aa=Fd(e),this.Ra=new Io(this.Aa)}get Va(){return this.Ta}ma(e,t){let r=t?t.fa:new bo,i=t?t.Ra:this.Ra,o=t?t.mutatedKeys:this.mutatedKeys,a=i,u=!1,d=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,p=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((_,S)=>{let P=i.get(_),M=Fo(this.query,S)?S:null,B=!!P&&this.mutatedKeys.has(P.key),G=!!M&&(M.hasLocalMutations||this.mutatedKeys.has(M.key)&&M.hasCommittedMutations),$=!1;P&&M?P.data.isEqual(M.data)?B!==G&&(r.track({type:3,doc:M}),$=!0):this.ga(P,M)||(r.track({type:2,doc:M}),$=!0,(d&&this.Aa(M,d)>0||p&&this.Aa(M,p)<0)&&(u=!0)):!P&&M?(r.track({type:0,doc:M}),$=!0):P&&!M&&(r.track({type:1,doc:P}),$=!0,(d||p)&&(u=!0)),$&&(M?(a=a.add(M),o=G?o.add(_):o.delete(_)):(a=a.delete(_),o=o.delete(_)))}),this.query.limit!==null)for(;a.size>this.query.limit;){let _=this.query.limitType==="F"?a.last():a.first();a=a.delete(_.key),o=o.delete(_.key),r.track({type:1,doc:_})}return{Ra:a,fa:r,ns:u,mutatedKeys:o}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let o=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;let a=e.fa.G_();a.sort((_,S)=>function(M,B){let G=$=>{switch($){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return X()}};return G(M)-G(B)}(_.type,S.type)||this.Aa(_.doc,S.doc)),this.pa(r),i=i!=null&&i;let u=t&&!i?this.ya():[],d=this.da.size===0&&this.current&&!i?1:0,p=d!==this.Ea;return this.Ea=d,a.length!==0||p?{snapshot:new $r(this.query,e.Ra,o,a,e.mutatedKeys,d===0,p,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:u}:{wa:u}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new bo,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach(t=>this.Ta=this.Ta.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ta=this.Ta.delete(t)),this.current=e.current)}ya(){if(!this.current)return[];let e=this.da;this.da=oe(),this.Ra.forEach(r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))});let t=[];return e.forEach(r=>{this.da.has(r)||t.push(new To(r))}),this.da.forEach(r=>{e.has(r)||t.push(new Eo(r))}),t}ba(e){this.Ta=e.Ts,this.da=oe();let t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return $r.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}},Tu=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},Au=class{constructor(e){this.key=e,this.va=!1}},Su=class{constructor(e,t,r,i,o,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=o,this.maxConcurrentLimboResolutions=a,this.Ca={},this.Fa=new dn(u=>Md(u),Mo),this.Ma=new Map,this.xa=new Set,this.Oa=new be(W.comparator),this.Na=new Map,this.La=new zi,this.Ba={},this.ka=new Map,this.qa=ji.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}};async function Yy(n,e,t=!0){let r=_f(n),i,o=r.Fa.get(e);return o?(r.sharedClientState.addLocalQueryTarget(o.targetId),i=o.view.Da()):i=await ff(r,e,t,!0),i}async function Xy(n,e){let t=_f(n);await ff(t,e,!0,!1)}async function ff(n,e,t,r){let i=await Vy(n.localStore,Rt(e)),o=i.targetId,a=n.sharedClientState.addLocalQueryTarget(o,t),u;return r&&(u=await Zy(n,e,o,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&af(n.remoteStore,i),u}async function Zy(n,e,t,r,i){n.Ka=(S,P,M)=>async function(G,$,Y,V){let ie=$.view.ma(Y);ie.ns&&(ie=await pd(G.localStore,$.query,!1).then(({documents:T})=>$.view.ma(T,ie)));let re=V&&V.targetChanges.get($.targetId),g=V&&V.targetMismatches.get($.targetId)!=null,le=$.view.applyChanges(ie,G.isPrimaryClient,re,g);return vd(G,$.targetId,le.wa),le.snapshot}(n,S,P,M);let o=await pd(n.localStore,e,!0),a=new Eu(e,o.Ts),u=a.ma(o.documents),d=qi.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),p=a.applyChanges(u,n.isPrimaryClient,d);vd(n,t,p.wa);let _=new Tu(e,t,a);return n.Fa.set(e,_),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),p.snapshot}async function e_(n,e,t){let r=Z(n),i=r.Fa.get(e),o=r.Ma.get(i.targetId);if(o.length>1)return r.Ma.set(i.targetId,o.filter(a=>!Mo(a,e))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await uu(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Qu(r.remoteStore,i.targetId),xu(r,i.targetId)}).catch(es)):(xu(r,i.targetId),await uu(r.localStore,i.targetId,!0))}async function t_(n,e){let t=Z(n),r=t.Fa.get(e),i=t.Ma.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Qu(t.remoteStore,r.targetId))}async function n_(n,e,t){let r=u_(n);try{let i=await function(a,u){let d=Z(a),p=$e.now(),_=u.reduce((M,B)=>M.add(B.key),oe()),S,P;return d.persistence.runTransaction("Locally write mutations","readwrite",M=>{let B=Ht(),G=oe();return d.cs.getEntries(M,_).next($=>{B=$,B.forEach((Y,V)=>{V.isValidDocument()||(G=G.add(Y))})}).next(()=>d.localDocuments.getOverlayedDocuments(M,B)).next($=>{S=$;let Y=[];for(let V of u){let ie=uy(V,S.get(V.key).overlayedDocument);ie!=null&&Y.push(new Ct(V.key,ie,Pd(ie.value.mapValue),ct.exists(!0)))}return d.mutationQueue.addMutationBatch(M,p,Y,u)}).next($=>{P=$;let Y=$.applyToLocalDocumentSet(S,G);return d.documentOverlayCache.saveOverlays(M,$.batchId,Y)})}).then(()=>({batchId:P.batchId,changes:$d(S)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(a,u,d){let p=a.Ba[a.currentUser.toKey()];p||(p=new be(ue)),p=p.insert(u,d),a.Ba[a.currentUser.toKey()]=p}(r,i.batchId,t),await rs(r,i.changes),await qo(r.remoteStore)}catch(i){let o=Zu(i,"Failed to persist write");t.reject(o)}}async function pf(n,e){let t=Z(n);try{let r=await Dy(t.localStore,e);e.targetChanges.forEach((i,o)=>{let a=t.Na.get(o);a&&(fe(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1),i.addedDocuments.size>0?a.va=!0:i.modifiedDocuments.size>0?fe(a.va):i.removedDocuments.size>0&&(fe(a.va),a.va=!1))}),await rs(t,r,e)}catch(r){await es(r)}}function _d(n,e,t){let r=Z(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Fa.forEach((o,a)=>{let u=a.view.Z_(e);u.snapshot&&i.push(u.snapshot)}),function(a,u){let d=Z(a);d.onlineState=u;let p=!1;d.queries.forEach((_,S)=>{for(let P of S.j_)P.Z_(u)&&(p=!0)}),p&&nl(d)}(r.eventManager,e),i.length&&r.Ca.d_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function r_(n,e,t){let r=Z(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Na.get(e),o=i&&i.key;if(o){let a=new be(W.comparator);a=a.insert(o,vt.newNoDocument(o,ee.min()));let u=oe().add(o),d=new uo(ee.min(),new Map,new be(ue),a,u);await pf(r,d),r.Oa=r.Oa.remove(o),r.Na.delete(e),rl(r)}else await uu(r.localStore,e,!1).then(()=>xu(r,e,t)).catch(es)}async function i_(n,e){let t=Z(n),r=e.batch.batchId;try{let i=await Cy(t.localStore,e);gf(t,r,null),mf(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await rs(t,i)}catch(i){await es(i)}}async function s_(n,e,t){let r=Z(n);try{let i=await function(a,u){let d=Z(a);return d.persistence.runTransaction("Reject batch","readwrite-primary",p=>{let _;return d.mutationQueue.lookupMutationBatch(p,u).next(S=>(fe(S!==null),_=S.keys(),d.mutationQueue.removeMutationBatch(p,S))).next(()=>d.mutationQueue.performConsistencyCheck(p)).next(()=>d.documentOverlayCache.removeOverlaysForBatchId(p,_,u)).next(()=>d.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(p,_)).next(()=>d.localDocuments.getDocuments(p,_))})}(r.localStore,e);gf(r,e,t),mf(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await rs(r,i)}catch(i){await es(i)}}function mf(n,e){(n.ka.get(e)||[]).forEach(t=>{t.resolve()}),n.ka.delete(e)}function gf(n,e,t){let r=Z(n),i=r.Ba[r.currentUser.toKey()];if(i){let o=i.get(e);o&&(t?o.reject(t):o.resolve(),i=i.remove(e)),r.Ba[r.currentUser.toKey()]=i}}function xu(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach(r=>{n.La.containsKey(r)||yf(n,r)})}function yf(n,e){n.xa.delete(e.path.canonicalString());let t=n.Oa.get(e);t!==null&&(Qu(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),rl(n))}function vd(n,e,t){for(let r of t)r instanceof Eo?(n.La.addReference(r.key,e),o_(n,r)):r instanceof To?(K("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||yf(n,r.key)):X()}function o_(n,e){let t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(K("SyncEngine","New document in limbo: "+t),n.xa.add(r),rl(n))}function rl(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){let e=n.xa.values().next().value;n.xa.delete(e);let t=new W(ve.fromString(e)),r=n.qa.next();n.Na.set(r,new Au(t)),n.Oa=n.Oa.insert(t,r),af(n.remoteStore,new Bi(Rt(Lo(t.path)),r,"TargetPurposeLimboResolution",Mi.oe))}}async function rs(n,e,t){let r=Z(n),i=[],o=[],a=[];r.Fa.isEmpty()||(r.Fa.forEach((u,d)=>{a.push(r.Ka(d,e,t).then(p=>{var _;if((p||t)&&r.isPrimaryClient){let S=p?!p.fromCache:(_=t==null?void 0:t.targetChanges.get(d.targetId))===null||_===void 0?void 0:_.current;r.sharedClientState.updateQueryState(d.targetId,S?"current":"not-current")}if(p){i.push(p);let S=su.Wi(d.targetId,p);o.push(S)}}))}),await Promise.all(a),r.Ca.d_(i),await async function(d,p){let _=Z(d);try{await _.persistence.runTransaction("notifyLocalViewChanges","readwrite",S=>U.forEach(p,P=>U.forEach(P.$i,M=>_.persistence.referenceDelegate.addReference(S,P.targetId,M)).next(()=>U.forEach(P.Ui,M=>_.persistence.referenceDelegate.removeReference(S,P.targetId,M)))))}catch(S){if(!ts(S))throw S;K("LocalStore","Failed to update sequence numbers: "+S)}for(let S of p){let P=S.targetId;if(!S.fromCache){let M=_.os.get(P),B=M.snapshotVersion,G=M.withLastLimboFreeSnapshotVersion(B);_.os=_.os.insert(P,G)}}}(r.localStore,o))}async function a_(n,e){let t=Z(n);if(!t.currentUser.isEqual(e)){K("SyncEngine","User change. New user:",e.toKey());let r=await sf(t.localStore,e);t.currentUser=e,function(o,a){o.ka.forEach(u=>{u.forEach(d=>{d.reject(new j(L.CANCELLED,a))})}),o.ka.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await rs(t,r.hs)}}function c_(n,e){let t=Z(n),r=t.Na.get(e);if(r&&r.va)return oe().add(r.key);{let i=oe(),o=t.Ma.get(e);if(!o)return i;for(let a of o){let u=t.Fa.get(a);i=i.unionWith(u.view.Va)}return i}}function _f(n){let e=Z(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=pf.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=c_.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=r_.bind(null,e),e.Ca.d_=Qy.bind(null,e.eventManager),e.Ca.$a=Jy.bind(null,e.eventManager),e}function u_(n){let e=Z(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=i_.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=s_.bind(null,e),e}var qr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Uo(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return Py(this.persistence,new au,e.initialUser,this.serializer)}Ga(e){return new nu(iu.Zr,this.serializer)}Wa(e){return new lu}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};qr.provider={build:()=>new qr};var Ki=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>_d(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=a_.bind(null,this.syncEngine),await Wy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new Iu}()}createDatastore(e){let t=Uo(e.databaseInfo.databaseId),r=function(o){return new fu(o)}(e.databaseInfo);return function(o,a,u,d){return new gu(o,a,u,d)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,i,o,a,u){return new _u(r,i,o,a,u)}(this.localStore,this.datastore,e.asyncQueue,t=>_d(this.syncEngine,t,0),function(){return yo.D()?new yo:new hu}())}createSyncEngine(e,t){return function(i,o,a,u,d,p,_){let S=new Su(i,o,a,u,d,p);return _&&(S.Qa=!0),S}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(i){let o=Z(i);K("RemoteStore","RemoteStore shutting down."),o.L_.add(5),await ns(o),o.k_.shutdown(),o.q_.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Ki.provider={build:()=>new Ki};var Hi=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):zt("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var Ru=class{constructor(e,t,r,i,o){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Me.UNAUTHENTICATED,this.clientId=to.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=o,this.authCredentials.start(r,async a=>{K("FirestoreClient","Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(r,a=>(K("FirestoreClient","Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new _t;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Zu(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function sc(n,e){n.asyncQueue.verifyOperationInProgress(),K("FirestoreClient","Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async i=>{r.isEqual(i)||(await sf(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function wd(n,e){n.asyncQueue.verifyOperationInProgress();let t=await l_(n);K("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>md(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,i)=>md(e.remoteStore,i)),n._onlineComponents=e}async function l_(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){K("FirestoreClient","Using user provided OfflineComponentProvider");try{await sc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(i){return i.name==="FirebaseError"?i.code===L.FAILED_PRECONDITION||i.code===L.UNIMPLEMENTED:!(typeof DOMException!="undefined"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(t))throw t;Dr("Error using user provided cache. Falling back to memory cache: "+t),await sc(n,new qr)}}else K("FirestoreClient","Using default OfflineComponentProvider"),await sc(n,new qr);return n._offlineComponents}async function vf(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(K("FirestoreClient","Using user provided OnlineComponentProvider"),await wd(n,n._uninitializedComponentsProvider._online)):(K("FirestoreClient","Using default OnlineComponentProvider"),await wd(n,new Ki))),n._onlineComponents}function h_(n){return vf(n).then(e=>e.syncEngine)}async function Ao(n){let e=await vf(n),t=e.eventManager;return t.onListen=Yy.bind(null,e.syncEngine),t.onUnlisten=e_.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Xy.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=t_.bind(null,e.syncEngine),t}function d_(n,e,t={}){let r=new _t;return n.asyncQueue.enqueueAndForget(async()=>function(o,a,u,d,p){let _=new Hi({next:P=>{_.Za(),a.enqueueAndForget(()=>tl(o,S));let M=P.docs.has(u);!M&&P.fromCache?p.reject(new j(L.UNAVAILABLE,"Failed to get document because the client is offline.")):M&&P.fromCache&&d&&d.source==="server"?p.reject(new j(L.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):p.resolve(P)},error:P=>p.reject(P)}),S=new Gi(Lo(u.path),_,{includeMetadataChanges:!0,_a:!0});return el(o,S)}(await Ao(n),n.asyncQueue,e,t,r)),r.promise}function f_(n,e,t={}){let r=new _t;return n.asyncQueue.enqueueAndForget(async()=>function(o,a,u,d,p){let _=new Hi({next:P=>{_.Za(),a.enqueueAndForget(()=>tl(o,S)),P.fromCache&&d.source==="server"?p.reject(new j(L.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):p.resolve(P)},error:P=>p.reject(P)}),S=new Gi(u,_,{includeMetadataChanges:!0,_a:!0});return el(o,S)}(await Ao(n),n.asyncQueue,e,t,r)),r.promise}function wf(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var Id=new Map;function il(n,e,t){if(!t)throw new j(L.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function p_(n,e,t,r){if(e===!0&&r===!0)throw new j(L.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function bd(n){if(!W.isDocumentKey(n))throw new j(L.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Ed(n){if(W.isDocumentKey(n))throw new j(L.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Bo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":X()}function Qe(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new j(L.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Bo(n);throw new j(L.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function m_(n,e){if(e<=0)throw new j(L.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}var So=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new j(L.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new j(L.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}p_("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=wf((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(o){if(o.timeoutSeconds!==void 0){if(isNaN(o.timeoutSeconds))throw new j(L.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (must not be NaN)`);if(o.timeoutSeconds<5)throw new j(L.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (minimum allowed value is 5)`);if(o.timeoutSeconds>30)throw new j(L.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Qn=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new So({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new j(L.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new j(L.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new So(e),e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new ac;switch(r.type){case"firstParty":return new hc(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new j(L.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let r=Id.get(t);r&&(K("ComponentProvider","Removing Datastore"),Id.delete(t),r.terminate())}(this),Promise.resolve()}};function If(n,e,t,r={}){var i;let o=(n=Qe(n,Qn))._getSettings(),a=`${e}:${t}`;if(o.host!=="firestore.googleapis.com"&&o.host!==a&&Dr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),n._setSettings(Object.assign(Object.assign({},o),{host:a,ssl:!1})),r.mockUserToken){let u,d;if(typeof r.mockUserToken=="string")u=r.mockUserToken,d=Me.MOCK_USER;else{u=$l(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let p=r.mockUserToken.sub||r.mockUserToken.user_id;if(!p)throw new j(L.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");d=new Me(p)}n._authCredentials=new cc(new eo(u,d))}}var Dt=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Ke=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ln(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}},ln=class n extends Dt{constructor(e,t,r){super(e,t,Lo(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ke(this.firestore,null,new W(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function rt(n,e,...t){if(n=xe(n),il("collection","path",e),n instanceof Qn){let r=ve.fromString(e,...t);return Ed(r),new ln(n,null,r)}{if(!(n instanceof Ke||n instanceof ln))throw new j(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ve.fromString(e,...t));return Ed(r),new ln(n.firestore,null,r)}}function bf(n,e){if(n=Qe(n,Qn),il("collectionGroup","collection id",e),e.indexOf("/")>=0)throw new j(L.INVALID_ARGUMENT,`Invalid collection ID '${e}' passed to function collectionGroup(). Collection IDs must not contain '/'.`);return new Dt(n,null,function(r){return new Kt(ve.emptyPath(),r)}(e))}function te(n,e,...t){if(n=xe(n),arguments.length===1&&(e=to.newId()),il("doc","path",e),n instanceof Qn){let r=ve.fromString(e,...t);return bd(r),new Ke(n,null,new W(r))}{if(!(n instanceof Ke||n instanceof ln))throw new j(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ve.fromString(e,...t));return bd(r),new Ke(n.firestore,n instanceof ln?n.converter:null,new W(r))}}var xo=class{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new _o(this,"async_queue_retry"),this.Vu=()=>{let r=ic();r&&K("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;let t=ic();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;let t=ic();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise(()=>{});let t=new _t;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Pu.push(e),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!ts(e))throw e;K("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(e){let t=this.mu.then(()=>(this.du=!0,e().catch(r=>{this.Eu=r,this.du=!1;let i=function(a){let u=a.message||"";return a.stack&&(u=a.stack.includes(a.message)?a.stack:a.message+`
`+a.stack),u}(r);throw zt("INTERNAL UNHANDLED ERROR: ",i),r}).then(r=>(this.du=!1,r))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);let i=vu.createAndSchedule(this,e,t,r,o=>this.yu(o));return this.Tu.push(i),i}fu(){this.Eu&&X()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(let t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then(()=>{this.Tu.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()})}Du(e){this.Ru.push(e)}yu(e){let t=this.Tu.indexOf(e);this.Tu.splice(t,1)}};function Td(n){return function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let o of r)if(o in i&&typeof i[o]=="function")return!0;return!1}(n,["next","error","complete"])}var It=class extends Qn{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new xo,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new xo(e),this._firestoreClient=void 0,await e}}};function Ef(n,e,t){t||(t="(default)");let r=Ts(n,"firestore");if(r.isInitialized(t)){let i=r.getImmediate({identifier:t}),o=r.getOptions(t);if(rn(o,e))return i;throw new j(L.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new j(L.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new j(L.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return r.initialize({options:e,instanceIdentifier:t})}function is(n){if(n._terminated)throw new j(L.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||g_(n),n._firestoreClient}function g_(n){var e,t,r;let i=n._freezeSettings(),o=function(u,d,p,_){return new gc(u,d,p,_.host,_.ssl,_.experimentalForceLongPolling,_.experimentalAutoDetectLongPolling,wf(_.experimentalLongPollingOptions),_.useFetchStreams)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new Ru(n._authCredentials,n._appCheckCredentials,n._queue,o,n._componentsProvider&&function(u){let d=u==null?void 0:u._online.build();return{_offline:u==null?void 0:u._offline.build(d),_online:d}}(n._componentsProvider))}var Wi=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(He.fromBase64String(e))}catch(t){throw new j(L.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(He.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}};var Jn=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new j(L.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new nt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Yn=class{constructor(e){this._methodName=e}};var Qi=class{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new j(L.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new j(L.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return ue(this._lat,e._lat)||ue(this._long,e._long)}};var Ji=class{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let o=0;o<r.length;++o)if(r[o]!==i[o])return!1;return!0}(this._values,e._values)}};var y_=/^__.*__$/,ku=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Ct(e,this.data,this.fieldMask,t,this.fieldTransforms):new Wn(e,this.data,t,this.fieldTransforms)}},Ro=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Ct(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Tf(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw X()}}var Pu=class n{constructor(e,t,r,i,o,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,o===void 0&&this.vu(),this.fieldTransforms=o||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Fu({path:r,xu:!1});return i.Ou(e),i}Nu(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Fu({path:r,xu:!1});return i.vu(),i}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return Po(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(Tf(this.Cu)&&y_.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}},Cu=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Uo(e)}Qu(e,t,r,i=!1){return new Pu({Cu:e,methodName:t,qu:r,path:nt.emptyPath(),xu:!1,ku:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function jo(n){let e=n._freezeSettings(),t=Uo(n._databaseId);return new Cu(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Af(n,e,t,r,i,o={}){let a=n.Qu(o.merge||o.mergeFields?2:0,e,t,i);sl("Data must be an object, but it was:",a,r);let u=Rf(r,a),d,p;if(o.merge)d=new at(a.fieldMask),p=a.fieldTransforms;else if(o.mergeFields){let _=[];for(let S of o.mergeFields){let P=Ou(e,S,t);if(!a.contains(P))throw new j(L.INVALID_ARGUMENT,`Field '${P}' is specified in your field mask but missing from your input data.`);Pf(_,P)||_.push(P)}d=new at(_),p=a.fieldTransforms.filter(S=>d.covers(S.field))}else d=null,p=a.fieldTransforms;return new ku(new tt(u),d,p)}var ko=class n extends Yn{_toFieldTransform(e){if(e.Cu!==2)throw e.Cu===1?e.Bu(`${this._methodName}() can only appear at the top level of your update data`):e.Bu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var Du=class n extends Yn{_toFieldTransform(e){return new co(e.path,new zn)}isEqual(e){return e instanceof n}};var Nu=class n extends Yn{constructor(e,t){super(e),this.$u=t}_toFieldTransform(e){let t=new Hn(e.serializer,jd(e.serializer,this.$u));return new co(e.path,t)}isEqual(e){return e instanceof n&&this.$u===e.$u}};function Sf(n,e,t,r){let i=n.Qu(1,e,t);sl("Data must be an object, but it was:",i,r);let o=[],a=tt.empty();Xn(r,(d,p)=>{let _=ol(e,d,t);p=xe(p);let S=i.Nu(_);if(p instanceof ko)o.push(_);else{let P=ss(p,S);P!=null&&(o.push(_),a.set(_,P))}});let u=new at(o);return new Ro(a,u,i.fieldTransforms)}function xf(n,e,t,r,i,o){let a=n.Qu(1,e,t),u=[Ou(e,r,t)],d=[i];if(o.length%2!=0)throw new j(L.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let P=0;P<o.length;P+=2)u.push(Ou(e,o[P])),d.push(o[P+1]);let p=[],_=tt.empty();for(let P=u.length-1;P>=0;--P)if(!Pf(p,u[P])){let M=u[P],B=d[P];B=xe(B);let G=a.Nu(M);if(B instanceof ko)p.push(M);else{let $=ss(B,G);$!=null&&(p.push(M),_.set(M,$))}}let S=new at(p);return new Ro(_,S,a.fieldTransforms)}function __(n,e,t,r=!1){return ss(t,n.Qu(r?4:3,e))}function ss(n,e){if(kf(n=xe(n)))return sl("Unsupported field value:",e,n),Rf(n,e);if(n instanceof Yn)return function(r,i){if(!Tf(i.Cu))throw i.Bu(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Bu(`${r._methodName}() is not currently supported inside arrays`);let o=r._toFieldTransform(i);o&&i.fieldTransforms.push(o)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return function(r,i){let o=[],a=0;for(let u of r){let d=ss(u,i.Lu(a));d==null&&(d={nullValue:"NULL_VALUE"}),o.push(d),a++}return{arrayValue:{values:o}}}(n,e)}return function(r,i){if((r=xe(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return jd(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let o=$e.fromDate(r);return{timestampValue:po(i.serializer,o)}}if(r instanceof $e){let o=new $e(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:po(i.serializer,o)}}if(r instanceof Qi)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Wi)return{bytesValue:Yd(i.serializer,r._byteString)};if(r instanceof Ke){let o=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(o))throw i.Bu(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:Wu(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Ji)return function(a,u){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:a.toArray().map(d=>{if(typeof d!="number")throw u.Bu("VectorValues must only contain numeric values.");return Hu(u.serializer,d)})}}}}}}(r,i);throw i.Bu(`Unsupported field value: ${Bo(r)}`)}(n,e)}function Rf(n,e){let t={};return xd(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Xn(n,(r,i)=>{let o=ss(i,e.Mu(r));o!=null&&(t[r]=o)}),{mapValue:{fields:t}}}function kf(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof $e||n instanceof Qi||n instanceof Wi||n instanceof Ke||n instanceof Yn||n instanceof Ji)}function sl(n,e,t){if(!kf(t)||!function(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}(t)){let r=Bo(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function Ou(n,e,t){if((e=xe(e))instanceof Jn)return e._internalPath;if(typeof e=="string")return ol(n,e);throw Po("Field path arguments must be of type string or ",n,!1,void 0,t)}var v_=new RegExp("[~\\*/\\[\\]]");function ol(n,e,t){if(e.search(v_)>=0)throw Po(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Jn(...e.split("."))._internalPath}catch{throw Po(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Po(n,e,t,r,i){let o=r&&!r.isEmpty(),a=i!==void 0,u=`Function ${e}() called with invalid data`;t&&(u+=" (via `toFirestore()`)"),u+=". ";let d="";return(o||a)&&(d+=" (found",o&&(d+=` in field ${r}`),a&&(d+=` in document ${i}`),d+=")"),new j(L.INVALID_ARGUMENT,u+n+d)}function Pf(n,e){return n.some(t=>t.isEqual(e))}var Co=class{constructor(e,t,r,i,o){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=o}get id(){return this._key.path.lastSegment()}get ref(){return new Ke(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Vu(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(zo("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Vu=class extends Co{data(){return super.data()}};function zo(n,e){return typeof e=="string"?ol(n,e):e instanceof Jn?e._internalPath:e._delegate._internalPath}function Cf(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new j(L.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Yi=class{},Xi=class extends Yi{};function pn(n,e,...t){let r=[];e instanceof Yi&&r.push(e),r=r.concat(t),function(o){let a=o.filter(d=>d instanceof Lu).length,u=o.filter(d=>d instanceof Do).length;if(a>1||a>0&&u>0)throw new j(L.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(let i of r)n=i._apply(n);return n}var Do=class n extends Xi{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return Nf(e._query,t),new Dt(e.firestore,e.converter,kc(e._query,t))}_parse(e){let t=jo(e.firestore);return function(o,a,u,d,p,_,S){let P;if(p.isKeyField()){if(_==="array-contains"||_==="array-contains-any")throw new j(L.INVALID_ARGUMENT,`Invalid Query. You can't perform '${_}' queries on documentId().`);if(_==="in"||_==="not-in"){Sd(S,_);let M=[];for(let B of S)M.push(Ad(d,o,B));P={arrayValue:{values:M}}}else P=Ad(d,o,S)}else _!=="in"&&_!=="not-in"&&_!=="array-contains-any"||Sd(S,_),P=__(u,a,S,_==="in"||_==="not-in");return Pe.create(p,_,P)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function er(n,e,t){let r=e,i=zo("where",n);return Do._create(i,r,t)}var Lu=class n extends Yi{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:wt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:(function(i,o){let a=i,u=o.getFlattenedFilters();for(let d of u)Nf(a,d),a=kc(a,d)}(e._query,t),new Dt(e.firestore,e.converter,kc(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var Mu=class n extends Xi{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new n(e,t)}_apply(e){let t=function(i,o,a){if(i.startAt!==null)throw new j(L.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new j(L.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new jn(o,a)}(e._query,this._field,this._direction);return new Dt(e.firestore,e.converter,function(i,o){let a=i.explicitOrderBy.concat([o]);return new Kt(i.path,i.collectionGroup,a,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)}(e._query,t))}};function Df(n,e="asc"){let t=e,r=zo("orderBy",n);return Mu._create(r,t)}var Fu=class n extends Xi{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new n(e,t,r)}_apply(e){return new Dt(e.firestore,e.converter,ao(e._query,this._limit,this._limitType))}};function al(n){return m_("limit",n),Fu._create("limit",n,"F")}function Ad(n,e,t){if(typeof(t=xe(t))=="string"){if(t==="")throw new j(L.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Ld(e)&&t.indexOf("/")!==-1)throw new j(L.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(ve.fromString(t));if(!W.isDocumentKey(r))throw new j(L.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Yh(n,new W(r))}if(t instanceof Ke)return Yh(n,t._key);throw new j(L.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Bo(t)}.`)}function Sd(n,e){if(!Array.isArray(n)||n.length===0)throw new j(L.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Nf(n,e){let t=function(i,o){for(let a of i)for(let u of a.getFlattenedFilters())if(o.indexOf(u.op)>=0)return u.op;return null}(n.filters,function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new j(L.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new j(L.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var Uu=class{convertValue(e,t="none"){switch(Bn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return _e(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(hn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw X()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Xn(e,(i,o)=>{r[i]=this.convertValue(o,t)}),r}convertVectorValue(e){var t,r,i;let o=(i=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(a=>_e(a.doubleValue));return new Ji(o)}convertGeoPoint(e){return new Qi(_e(e.latitude),_e(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=ju(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Ui(e));default:return null}}convertTimestamp(e){let t=Gt(e);return new $e(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=ve.fromString(e);fe(rf(r));let i=new so(r.get(1),r.get(3)),o=new W(r.popFirst(5));return i.isEqual(t)||zt(`Document ${o} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),o}};function Of(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Un=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},No=class extends Co{constructor(e,t,r,i,o,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=o}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Cr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(zo("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}},Cr=class extends No{data(e={}){return super.data(e)}},Oo=class{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Un(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new Cr(this._firestore,this._userDataWriter,r.key,r,new Un(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new j(L.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(i,o){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map(u=>{let d=new Cr(i._firestore,i._userDataWriter,u.doc.key,u.doc,new Un(i._snapshot.mutatedKeys.has(u.doc.key),i._snapshot.fromCache),i.query.converter);return u.doc,{type:"added",doc:d,oldIndex:-1,newIndex:a++}})}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(u=>o||u.type!==3).map(u=>{let d=new Cr(i._firestore,i._userDataWriter,u.doc.key,u.doc,new Un(i._snapshot.mutatedKeys.has(u.doc.key),i._snapshot.fromCache),i.query.converter),p=-1,_=-1;return u.type!==0&&(p=a.indexOf(u.doc.key),a=a.delete(u.doc.key)),u.type!==1&&(a=a.add(u.doc),_=a.indexOf(u.doc.key)),{type:w_(u.type),doc:d,oldIndex:p,newIndex:_}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}};function w_(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return X()}}function Nt(n){n=Qe(n,Ke);let e=Qe(n.firestore,It);return d_(is(e),n._key).then(t=>Vf(e,n,t))}var Zi=class extends Uu{constructor(e){super(),this.firestore=e}convertBytes(e){return new Wi(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ke(this.firestore,null,t)}};function tr(n){n=Qe(n,Dt);let e=Qe(n.firestore,It),t=is(e),r=new Zi(e);return Cf(n._query),f_(t,n._query).then(i=>new Oo(e,r,n,i))}function nr(n,e,t){n=Qe(n,Ke);let r=Qe(n.firestore,It),i=Of(n.converter,e,t);return Go(r,[Af(jo(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,ct.none())])}function we(n,e,t,...r){n=Qe(n,Ke);let i=Qe(n.firestore,It),o=jo(i),a;return a=typeof(e=xe(e))=="string"||e instanceof Jn?xf(o,"updateDoc",n._key,e,t,r):Sf(o,"updateDoc",n._key,e),Go(i,[a.toMutation(n._key,ct.exists(!0))])}function cl(n){return Go(Qe(n.firestore,It),[new Ur(n._key,ct.none())])}function bt(n,...e){var t,r,i;n=xe(n);let o={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||Td(e[a])||(o=e[a],a++);let u={includeMetadataChanges:o.includeMetadataChanges,source:o.source};if(Td(e[a])){let S=e[a];e[a]=(t=S.next)===null||t===void 0?void 0:t.bind(S),e[a+1]=(r=S.error)===null||r===void 0?void 0:r.bind(S),e[a+2]=(i=S.complete)===null||i===void 0?void 0:i.bind(S)}let d,p,_;if(n instanceof Ke)p=Qe(n.firestore,It),_=Lo(n._key.path),d={next:S=>{e[a]&&e[a](Vf(p,n,S))},error:e[a+1],complete:e[a+2]};else{let S=Qe(n,Dt);p=Qe(S.firestore,It),_=S._query;let P=new Zi(p);d={next:M=>{e[a]&&e[a](new Oo(p,P,S,M))},error:e[a+1],complete:e[a+2]},Cf(n._query)}return function(P,M,B,G){let $=new Hi(G),Y=new Gi(M,$,B);return P.asyncQueue.enqueueAndForget(async()=>el(await Ao(P),Y)),()=>{$.Za(),P.asyncQueue.enqueueAndForget(async()=>tl(await Ao(P),Y))}}(is(p),_,u,d)}function Go(n,e){return function(r,i){let o=new _t;return r.asyncQueue.enqueueAndForget(async()=>n_(await h_(r),i,o)),o.promise}(is(n),e)}function Vf(n,e,t){let r=t.docs.get(e._key),i=new Zi(n);return new No(n,i,e._key,r,new Un(t.hasPendingWrites,t.fromCache),e.converter)}var $u=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=jo(e)}set(e,t,r){this._verifyNotCommitted();let i=oc(e,this._firestore),o=Of(i.converter,t,r),a=Af(this._dataReader,"WriteBatch.set",i._key,o,i.converter!==null,r);return this._mutations.push(a.toMutation(i._key,ct.none())),this}update(e,t,r,...i){this._verifyNotCommitted();let o=oc(e,this._firestore),a;return a=typeof(t=xe(t))=="string"||t instanceof Jn?xf(this._dataReader,"WriteBatch.update",o._key,t,r,i):Sf(this._dataReader,"WriteBatch.update",o._key,t),this._mutations.push(a.toMutation(o._key,ct.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=oc(e,this._firestore);return this._mutations=this._mutations.concat(new Ur(t._key,ct.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new j(L.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function oc(n,e){if((n=xe(n)).firestore!==e)throw new j(L.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}function ul(){return new Du("serverTimestamp")}function Lf(n){return new Nu("increment",n)}function Mf(n){return is(n=Qe(n,It)),new $u(n,e=>Go(n,e))}(function(e,t=!0){(function(i){Br=i})(_r),on(new ot("firestore",(r,{instanceIdentifier:i,options:o})=>{let a=r.getProvider("app").getImmediate(),u=new It(new uc(r.getProvider("auth-internal")),new fc(r.getProvider("app-check-internal")),function(p,_){if(!Object.prototype.hasOwnProperty.apply(p.options,["projectId"]))throw new j(L.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new so(p.options.projectId,_)}(a,i),a);return o=Object.assign({useFetchStreams:t},o),u._setSettings(o),u},"PUBLIC").setMultipleInstances(!0)),yt(Hh,"4.7.3",e),yt(Hh,"4.7.3","esm2017")})();var Ff={apiKey:"AIzaSyAgzT_36UFR7apvEcqCdTqubEPnCdzxQVM",authDomain:"hussain-protein.firebaseapp.com",projectId:"hussain-protein",storageBucket:"hussain-protein.firebasestorage.app",messagingSenderId:"587101106932",appId:"1:587101106932:web:79056e85832ad9680b24a1"};(()=>{if(window.__hpMsg)return;window.__hpMsg=1;let n=new URLSearchParams(location.search).has("emu")||(()=>{try{return localStorage.getItem("hp-emu")==="1"}catch{return!1}})(),e=ah(Ff),t=Ga(e,{persistence:[Qa,Wa]}),r=Ef(e,{});n&&(Ka(t,"http://127.0.0.1:9099",{disableWarnings:!0}),If(r,"127.0.0.1",8080));let i="kherasuch@gmail.com",o=h=>h===i||/@(main|server)\.hussainprotein\.app$/.test(h||"")||!!h&&!/\.hussainprotein\.app$/.test(h),a={get:(h,f)=>{try{let y=localStorage.getItem(h);return y==null?f:JSON.parse(y)}catch{return f}},set:(h,f)=>{try{localStorage.setItem(h,JSON.stringify(f))}catch{}}},u=h=>String(h==null?"":h).replace(/[&<>"']/g,f=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[f]),d=/[\u0600-\u06FF]/,p=h=>`<span class="${d.test(h||"")?"ur":""}">${u(h).replace(/\n/g,"<br>")}</span>`,_=h=>h?typeof h=="number"?h:h.toMillis?h.toMillis():h.seconds?h.seconds*1e3:0:0,S=h=>{let f=new Date(_(h)||Date.now());return String(f.getHours()).padStart(2,"0")+":"+String(f.getMinutes()).padStart(2,"0")},P=h=>{let f=new Date(_(h)||Date.now());return f.getFullYear()+"-"+f.getMonth()+"-"+f.getDate()},M=h=>{let f=new Date(_(h)||Date.now()),y=new Date,E=new Date;return E.setDate(y.getDate()-1),P(f)===P(y)?"Today":P(f)===P(E)?"Yesterday":String(f.getDate()).padStart(2,"0")+"/"+String(f.getMonth()+1).padStart(2,"0")+"/"+f.getFullYear()},B=h=>{let f=_(h);if(!f)return"";let y=M(f);return y==="Today"?S(f):y==="Yesterday"?"Yesterday":y.slice(0,5)},G=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),$=["#1c5d93","#1f6b4f","#a86a12","#6b4fa8","#b23a2e","#0f7c86"],Y=h=>{let f=0;for(let y of String(h||""))f=f*31+y.charCodeAt(0)>>>0;return $[f%$.length]},V=(h,f=document)=>f.querySelector(h),ie={main:"MAIN",farm:"FARM",sup:"SUP"},re=()=>innerWidth>=1e3,g={me:null,prof:{},chats:{},cfg:{},farms:{},open:null,msgs:[],msgOff:null,view:"list",filter:"all",q:"",stack:[],firstChats:!0,urgNext:!1,reply:null,mq:"",tasks:[]},T=Object.assign({},{alerts:!0,urg:!0,sound:"default",fs:"m",enter:!0,quick:["\u0679\u06BE\u06CC\u06A9 \u06C1\u06D2","\u06C1\u0648\u06AF\u06CC\u0627","\u0627\u0628\u06BE\u06CC \u06A9\u0631\u062A\u0627 \u06C1\u0648\u06BA"],mute:[]},a.get("hp-msg-set",{})),v=()=>a.set("hp-msg-set",T),I=()=>g.prof[g.me.uid]||{},A=h=>g.prof[h]&&g.prof[h].name||"\u2026",x=h=>g.prof[h]&&g.prof[h].role||"",C=h=>h.on!==!1,w=h=>{let f=g.prof[h];return!!f&&C(f)&&Date.now()-(f.seen||0)<12e4},ut=`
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
`;function Ce(h,f="",y){let E=g.prof[h]||{},b=E.name||"?",D=(E.dp?`background-image:url(${E.dp});`:`background:linear-gradient(135deg,${Y(h)},${Y(h)}bb);`)+(y?`width:${y}px;height:${y}px;font-size:${Math.round(y*.4)}px;`:"");return`<div class="hpm-av ${w(h)&&h!==g.me.uid?"on":""} ${f}" style="${D}">${E.dp?"":u((b.trim()[0]||"?").toUpperCase())}</div>`}function rr(h,f){return h.kind==="dm"?Ce(lt(h),"",f):`<div class="hpm-av" style="${(h.dp?`background-image:url(${h.dp});`:`background:linear-gradient(135deg,${h.col||(h.kind==="all"?"#6b4fa8":"#1f6b4f")},${h.col||(h.kind==="all"?"#6b4fa8":"#1f6b4f")}bb);`)+(f?`width:${f}px;height:${f}px;font-size:${Math.round(f*.42)}px;`:"")}">${h.dp?"":u(h.emo||(h.kind==="all"?"\u{1F4E2}":"\u{1F465}"))}</div>`}let Je=h=>{let f=x(h);return f?`<span class="hpm-tag t-${f}">${ie[f]}</span>`:""},lt=h=>(h.members||[]).find(f=>f!==g.me.uid)||g.me.uid;function ht(h){return h.kind==="dm"?A(lt(h)):h.kind==="all"?"All Farms":h.kind==="farm"?g.farms[h.farm]&&g.farms[h.farm].name||h.name||"Farm group":h.name||"Group"}function Ot(h){let f=Object.values(g.prof);return h.kind==="farm"?f.filter(y=>y.role==="main"||y.farm===h.farm).map(y=>y.uid):h.kind==="all"?f.filter(y=>y.role==="main"||y.role==="farm").map(y=>y.uid):(h.members||[]).slice()}let ir=h=>g.me.role==="main"||h.kind==="grp"&&(h.admins||[]).includes(g.me.uid),dt=h=>!h.ao||ir(h),Oe=h=>g.me.role==="main"||h.kind==="grp"&&(h.pa===!1||ir(h)),mn=h=>Math.max(0,(h.cnt||0)-((h.rc||{})[g.me.uid]||0)),it=h=>(h.ua||0)>((h.rd||{})[g.me.uid]||0)&&h.uby&&h.uby!==g.me.uid,Wt=h=>T.mute.includes(h);function Vt(h){if(!h||h.uid===g.me.uid)return!1;let f=g.me.role,y=g.cfg.ff!==!1,E=g.cfg.fs!==!1;return f==="main"?!0:f==="farm"?h.role==="main"||h.role==="farm"&&y||h.role==="sup"&&h.farm===g.me.farm&&E:f==="sup"?h.role==="main"||h.role==="farm"&&h.farm===g.me.farm&&E:!1}let Ko=()=>g.me.role==="main"||g.cfg.grp===!0,st=null;function Qt(h){if(T.sound!=="off")try{st=st||new(window.AudioContext||window.webkitAudioContext);let f=h?[[880,0],[660,.18],[880,.36],[660,.54]]:T.sound==="soft"?[[660,0]]:[[740,0],[988,.12]];for(let[y,E]of f){let b=st.createOscillator(),D=st.createGain();b.frequency.value=y,b.type="sine",D.gain.setValueAtTime(1e-4,st.currentTime+E),D.gain.exponentialRampToValueAtTime(h?.5:T.sound==="soft"?.12:.25,st.currentTime+E+.02),D.gain.exponentialRampToValueAtTime(1e-4,st.currentTime+E+.16),b.connect(D),D.connect(st.destination),b.start(st.currentTime+E),b.stop(st.currentTime+E+.18)}navigator.vibrate&&navigator.vibrate(h?[200,100,200,100,300]:120)}catch{}}function gn(h,f){if(ne&&!ne.hidden)return;document.querySelectorAll(".hpm-toast").forEach(N=>N.remove());let y=document.createElement("div");y.className="hpm-toast"+(f.k==="urg"?" u":"");let E=h.kind==="dm"||!g.prof[f.by]?"":A(f.by)+": ",b=h.kind==="dm"?A(f.by):ht(h),D=(f.k==="urg"?"\u26A0 ":"")+E+(f.t||"").slice(0,80),R=N=>/[\u0600-\u06FF]/.test(N)?' class="ur"':"";y.innerHTML=`${rr(h,36)}<div class="tx"><b dir="auto"${R(b)}>${u(b)}</b><span dir="auto"${R(D)}>${u(D)}</span></div>`,y.onclick=()=>{y.remove(),Lt(h.id)},document.body.appendChild(y),setTimeout(()=>y.remove(),f.k==="urg"?9e3:5e3)}let zr='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/></svg>',pe=null,De=null,Gr='<span class="lgw"><img src="img/logo-192.png" alt=""><svg viewBox="0 0 40 36"><path d="M20 2C10 2 2 8.6 2 16.6c0 4.4 2.4 8.3 6.2 11L6.6 34l8.4-4.2c1.6.4 3.3.6 5 .6 10 0 18-6.6 18-14.8S30 2 20 2z" fill="#3fa57c" stroke="#fff" stroke-width="3"/><circle cx="12" cy="16.5" r="2.6" fill="#fff"/><circle cx="20" cy="16.5" r="2.6" fill="#fff"/><circle cx="28" cy="16.5" r="2.6" fill="#fff"/></svg></span>';function Kr(){if(!g.me)return;pe||(pe=document.createElement("button"),pe.id="hpmBtn",pe.type="button",pe.title="Messages",pe.innerHTML=Gr+"<b></b>",pe.onclick=()=>Lt());let h=re()?null:[...document.querySelectorAll(".dr2hd")].find(E=>E.getClientRects().length);if(h){let E=h.querySelector(".lg"),b=h.querySelector(".hpm-stk");if(b||(b=document.createElement("div"),b.className="hpm-stk",(E||h.lastChild).before(b)),pe.parentElement!==b&&(pe.removeAttribute("style"),pe.classList.remove("fl"),b.prepend(pe)),E){let R=getComputedStyle(E),N=E.getBoundingClientRect();N.width&&(b.style.width=N.width+"px",b.style.height=N.height+"px",b.style.borderRadius=R.borderRadius)}h.classList.add("hpm-mv");let D=document.querySelector("#histSec>.histhd");if(D){let R=D.querySelector(".hpm-fd");R||(R=document.createElement("div"),R.className="hpm-fd",R.innerHTML='<button type="button" data-o="dr2Fl"><span class="ur">\u0641\u0644\u0627\u06A9</span> <b></b> \u25BE</button><button type="button" data-o="dr2Dy"><b></b> \u25BE</button>',R.onclick=N=>{let F=N.target.closest("[data-o]"),H=F&&document.getElementById(F.dataset.o);H&&H.click()},D.appendChild(R));for(let N of R.querySelectorAll("[data-o]")){let F=document.getElementById(N.dataset.o),H=F&&F.querySelector(".n");N.querySelector("b").textContent=H?H.textContent:"",N.hidden=!F}}return Jt()}let y=["#hpMenu","#umenu",".dr2hd .mn"].map(E=>[...document.querySelectorAll(E)].find(b=>b.offsetParent)).filter(Boolean)[0];if(y){if(pe.nextElementSibling!==y||pe.classList.contains("fl")){pe.classList.remove("fl"),y.parentElement.insertBefore(pe,y);let E=getComputedStyle(y);for(let D of["width","height"])pe.style[D]=E[D];let b=parseFloat(getComputedStyle(y.parentElement).columnGap)||0;pe.style.margin=b?"0":"0 4px"}}else(!pe.classList.contains("fl")||!pe.parentElement)&&(pe.removeAttribute("style"),pe.classList.add("fl"),document.body.appendChild(pe));if(re()){let E=[document.querySelector("nav.tabs.topnav"),document.querySelector("#dkNav")].find(b=>b&&b.getClientRects().length);if(E&&(!De||De.parentElement!==E)){let b=[...E.querySelectorAll("button,a")].filter(D=>D.getClientRects().length&&!D.classList.contains("hpm-side")).pop();if(b){De=b.cloneNode(!0),De.removeAttribute("id"),De.removeAttribute("href"),De.classList.remove("on","active","sel"),De.removeAttribute("aria-current"),De.classList.add("hpm-side");let D=De.querySelector("svg");D&&(D.outerHTML=zr);let R=F=>{for(let H of[...F.childNodes]){if(H.nodeType===3&&H.textContent.trim())return H.textContent="Messages",!0;if(H.nodeType===1&&H.tagName!=="svg"&&R(H))return!0}return!1};R(De)||De.append("Messages");let N=document.createElement("span");N.className="hpm-nb",(De.querySelector("svg")||De).parentElement.appendChild(N),De.onclick=F=>{F.preventDefault(),F.stopPropagation(),Lt()},b.after(De)}}}Jt()}function Jt(){if(!g.me)return;let h=Object.values(g.chats).reduce((E,b)=>E+(Wt(b.id)?0:mn(b)),0),f=h?h>99?"99+":String(h):"";pe&&(pe.querySelector("b").textContent=f),document.querySelectorAll(".hpm-nb").forEach(E=>E.textContent=f);let y=V("#hpm .hpm-hero .n");y&&(y.textContent=h?h+" new":"")}let Hr=!1;Ha(t,async h=>{if(!(!h||Hr)){Hr=!0;try{await os(h)}catch(f){console.warn("msg",f),Hr=!1}}});async function os(h){let f=null,y=null;if(h.email===i)f="main";else{let R=await Nt(te(r,"users",h.uid)).catch(()=>null),N=R&&R.exists()?R.data():null;N&&N.active!==!1?(f=N.role==="server"?"main":N.role,y=N.farm||null):o(h.email)&&(f="main")}if(!["main","farm","sup"].includes(f))return;if(g.me={uid:h.uid,role:f,farm:y,email:h.email},f==="main")bt(rt(r,"farms"),R=>{R.docs.forEach(N=>g.farms[N.id]={name:(N.data()||{}).name||N.id}),Yt(),Ve()},()=>{});else{let R=await Nt(te(r,"farms",y)).catch(()=>null);g.farms[y]={name:R&&R.exists()&&R.data().name||y}}let E=R=>{R.docs.forEach(N=>g.prof[N.id]={uid:N.id,...N.data()}),Ve()};f==="sup"?(bt(pn(rt(r,"mprof"),er("farm","==",y)),E,()=>{}),bt(pn(rt(r,"mprof"),er("role","==","main")),E,()=>{})):bt(rt(r,"mprof"),E,()=>{}),bt(te(r,"mcfg","main"),R=>{g.cfg=R.exists()?R.data():{},Ve()},()=>{}),await as(),f==="main"&&Wr();let b=R=>{R.docChanges?R.docChanges().forEach(N=>{N.type==="removed"?delete g.chats[N.doc.id]:cs({id:N.doc.id,...N.doc.data()})}):R.exists()&&cs({id:R.id,...R.data()}),Qr()};bt(pn(rt(r,"mchats"),er("members","array-contains",h.uid)),b,()=>{}),f==="main"?bt(pn(rt(r,"mchats"),er("kind","in",["farm","all","grp"])),b,()=>{}):(bt(te(r,"mchats","farm_"+y),b,()=>{}),f==="farm"&&bt(te(r,"mchats","all"),b,()=>{})),Yt();let D=()=>{document.hidden||we(te(r,"mprof",h.uid),{seen:Date.now()}).catch(()=>{})};setInterval(D,6e4),document.addEventListener("visibilitychange",D),sr(),addEventListener("online",sr),setInterval(Kr,700),Kr(),f==="main"&&setTimeout(ds,2e4),_n()}async function as(){let h=te(r,"mprof",g.me.uid),f=await Nt(h).catch(()=>null);if(f&&f.exists())return g.prof[g.me.uid]={uid:g.me.uid,...f.data()},we(h,{seen:Date.now()}).catch(()=>{});let y=g.me.role==="farm"?(g.farms[g.me.farm]||{}).name:"";if(!y){let b=await Nt(te(r,"users",g.me.uid)).catch(()=>null),D=b&&b.exists()?b.data():{};y=D.name||D.username||(g.me.role==="main"?"Main":"Supervisor")}let E={name:String(y).slice(0,25),role:g.me.role,seen:Date.now(),at:Date.now()};g.me.farm&&(E.farm=g.me.farm),await nr(h,E).catch(b=>console.warn("prof",b)),g.prof[g.me.uid]={uid:g.me.uid,...E}}async function Wr(){try{let[h,f]=await Promise.all([tr(rt(r,"users")),tr(rt(r,"farms"))]),y={};f.docs.forEach(E=>y[E.id]=(E.data()||{}).name||E.id);for(let E of h.docs){let b=E.data()||{};if(b.active===!1||g.prof[E.id])continue;let D=b.role==="server"?"main":b.role;if(!["main","farm","sup"].includes(D))continue;let R={name:String(D==="farm"?y[b.farm]||b.username:b.name||b.username||"Main").slice(0,25),role:D,seen:0,at:Date.now()};b.farm&&D!=="main"&&(R.farm=b.farm),await nr(te(r,"mprof",E.id),R).catch(()=>{})}}catch{}}async function Yt(){if(!g.me)return;let h=[];g.me.role==="main"?(Object.keys(g.farms).forEach(f=>h.push(["farm_"+f,{kind:"farm",farm:f}])),h.push(["all",{kind:"all"}])):(h.push(["farm_"+g.me.farm,{kind:"farm",farm:g.me.farm}]),g.me.role==="farm"&&h.push(["all",{kind:"all"}]));for(let[f,y]of h)if(!(g.chats[f]||Yt[f])){Yt[f]=1;try{(await Nt(te(r,"mchats",f))).exists()||await nr(te(r,"mchats",f),{...y,cnt:0,at:Date.now(),...f==="all"?{ao:g.cfg.allMain===!0}:{}})}catch{Yt[f]=0}}}function cs(h){let f=g.chats[h.id];if(g.chats[h.id]=h,g.firstChats||!f)return;let y=h.last||{},E=f.last||{};if(y.by&&y.by!==g.me.uid&&_(y.at)!==_(E.at)&&(h.cnt||0)>(f.cnt||0)){let b=!V("#hpm").hidden&&g.open===h.id&&!document.hidden;!b&&!Wt(h.id)&&T.alerts?(gn(h,y),Qt(y.k==="urg"&&T.urg)):!b&&y.k==="urg"&&T.urg&&(gn(h,y),Qt(!0))}}function Qr(){setTimeout(()=>g.firstChats=!1,1500),g.open&&g.chats[g.open]&&Zt(),Ve(),Jt()}let Ye="hp-msg-out";async function sr(){let h=a.get(Ye,[]);if(!(!h.length||!navigator.onLine))for(let f of h){try{(await Nt(te(r,"mchats",f.cid,"m",f.id))).exists()||await Ne(f)}catch{continue}a.set(Ye,a.get(Ye,[]).filter(y=>y.id!==f.id))}}function Ne(h){let f=g.chats[h.cid]||{},y=Mf(r);y.set(te(r,"mchats",h.cid,"m",h.id),{...h.d,by:g.me.uid,at:ul()});let E={last:{t:(h.d.k==="rep"?"\u{1F4CB} Daily report":h.d.k==="task"?"\u2705 "+h.d.t:h.d.t).slice(0,120),by:g.me.uid,at:ul(),k:h.d.k||"t"},cnt:Lf(1),["rc."+g.me.uid]:(f.cnt||0)+1,["rd."+g.me.uid]:Date.now(),["ty."+g.me.uid]:0};return h.d.k==="urg"&&(E.ua=Date.now(),E.uby=g.me.uid),y.update(te(r,"mchats",h.cid),E),y.commit()}function Te(h,f){let y={cid:h,id:G(),d:f},E=a.get(Ye,[]);E.push(y),a.set(Ye,E),Ne(y).then(()=>a.set(Ye,a.get(Ye,[]).filter(b=>b.id!==y.id))).catch(b=>{b&&b.code==="permission-denied"&&(a.set(Ye,a.get(Ye,[]).filter(D=>D.id!==y.id)),Ae("Not allowed to write here."))});try{window.hpPushMsg&&window.hpPushMsg({chat:h,kind:g.chats[h]&&g.chats[h].kind,farm:g.chats[h]&&g.chats[h].farm,to:Ot(g.chats[h]||{}).filter(b=>b!==g.me.uid),name:A(g.me.uid),t:f.t,k:f.k})}catch{}}let ne=null;function Jr(){if(ne)return ne;let h=document.createElement("style");return h.textContent=ut,document.head.appendChild(h),ne=document.createElement("div"),ne.id="hpm",ne.hidden=!0,document.body.appendChild(ne),ne.innerHTML='<div class="hpm-pane hpm-l"></div><div class="hpm-pane hpm-c"></div><div class="hpm-pane hpm-i"></div>',addEventListener("resize",()=>{ne.hidden||Ve()}),ne}Jr();function Lt(h){g.me&&(Jr(),ne.hidden=!1,document.documentElement.style.overflow="hidden",ne.className="fs-"+T.fs,!(g.prof[g.me.uid]||{}).nm&&!a.get("hp-msg-named",!1)&&(a.set("hp-msg-named",!0),setTimeout(()=>pt(!0),300)),h?ar(h):(g.open=re()?g.open:null,Ve()))}function yn(){ne&&(ne.hidden=!0,document.documentElement.style.overflow="",Mt(),g.open=null,he())}window.hpMsgOpen=Lt;function _n(){let h=()=>document.querySelector(".hpm-sheet")?(he(),!0):!ne||ne.hidden?!1:g.open&&!re()?(g.open=null,Mt(),Ve(),!0):(yn(),!0);setInterval(()=>{let f=window.hpRatesClose;if(f&&f.__m)return;let y=()=>h()||(f?f():!1);y.__m=1,window.hpRatesClose=y},1e3)}function Ve(){!ne||ne.hidden||!g.me||(ne.classList.toggle("chat",!!g.open),ne.classList.toggle("info",!!g.open&&re()),or(),g.open?(Ft(),In(),ni()):V(".hpm-c",ne).innerHTML=re()?'<div class="hpm-empty" style="margin:auto">\u{1F4AC}<br>Choose a chat</div>':"",Jt())}function us(){return Object.values(g.chats).filter(f=>!(f.kind==="farm"&&g.me.role!=="main"&&f.farm!==g.me.farm)).sort((f,y)=>(_((y.last||{}).at)||y.at||0)-(_((f.last||{}).at)||f.at||0))}function vn(h){let f=mn(h),y=it(h),E=h.last||{},b=E.by&&h.kind!=="dm"?(E.by===g.me.uid?"You":A(E.by).split(" ")[0])+": ":E.by===g.me.uid?"\u2713 ":"",D=E.k==="urg"?"\u26A0 ":"",R=Object.entries(h.ty||{}).find(([H,Q])=>H!==g.me.uid&&Date.now()-Q<7e3),N=R?`<span style="color:#1f6b4f;font-style:italic">${u(A(R[0]).split(" ")[0])} typing\u2026</span>`:E.t?u(b+D)+p(E.t):`<span style="opacity:.7">${h.kind==="farm"?"Farm group":h.kind==="all"?"Main + all farms":"No messages yet"}</span>`,F=h.kind==="dm"?Je(lt(h)):"";return`<button class="hpm-card ${y?"u":""} ${g.open===h.id?"sel":""}" data-c="${u(h.id)}">${rr(h)}<div class="mid"><b>${p(ht(h))}${F}${y?'<span class="hpm-tag t-urg">URGENT</span>':""}</b><p>${N}</p></div><div class="r ${f?"n":""}">${B(E.at||h.at)}${Wt(h.id)?" \u{1F515}":""}<br>${f?`<span class="hpm-bd ${y?"red":Wt(h.id)?"mu":""}">${f}</span>`:""}</div></button>`}function or(){let h=V(".hpm-l",ne),f=g.q.trim().toLowerCase(),y=us();f&&(y=y.filter(z=>ht(z).toLowerCase().includes(f)||((z.last||{}).t||"").toLowerCase().includes(f))),g.filter==="grp"&&(y=y.filter(z=>z.kind!=="dm")),g.filter==="unr"&&(y=y.filter(z=>mn(z)));let E=y.filter(it),b=y.filter(z=>!it(z)&&z.kind!=="dm"),D=y.filter(z=>!it(z)&&z.kind==="dm"),R=Object.values(g.chats).filter(z=>mn(z)).length,N=Object.values(g.prof).filter(Vt).sort((z,Ee)=>(Ee.seen||0)-(z.seen||0)).slice(0,10),F=document.activeElement&&document.activeElement.id==="hpmQ",H=(V(".hpm-scroll",h)||{}).scrollTop||0;h.innerHTML=`<div class="hpm-hero"><h1>Messages <span class="n"></span><span class="hpm-x"></span><button class="hpm-ib" id="hpmMenuB" title="Menu">\u22EE</button><button class="hpm-ib" id="hpmClose" title="Close">\u2715</button></h1>
    <div class="hpm-srch">\u{1F50D}<input id="hpmQ" placeholder="Search chats\u2026" value="${u(g.q)}"></div></div>
    <div class="hpm-tabs"><button data-f="all" class="${g.filter==="all"?"on":""}">All</button><button data-f="grp" class="${g.filter==="grp"?"on":""}">Groups</button><button data-f="unr" class="${g.filter==="unr"?"on":""}">Unread ${R||""}</button></div>
    <div class="hpm-scroll">
    ${!f&&g.filter==="all"&&N.length?`<div class="hpm-quick">${N.map(z=>`<button class="hpm-qc" data-dm="${u(z.uid)}"><div class="hpm-ring">${Ce(z.uid)}</div><span>${u(z.name.split(" ")[0])}</span></button>`).join("")}</div>`:""}
    ${E.length?`<div class="hpm-sec">URGENT</div>${E.map(vn).join("")}`:""}
    ${b.length?`<div class="hpm-sec">GROUPS</div>${b.map(vn).join("")}`:""}
    ${D.length?`<div class="hpm-sec">CHATS</div>${D.map(vn).join("")}`:""}
    ${y.length?"":`<div class="hpm-empty">${f?"Nothing found":"No chats yet. Tap \u270E to start one."}</div>`}
    </div><button class="hpm-fab" id="hpmNew" title="New chat">\u270E</button>`,V(".hpm-scroll",h).scrollTop=H;let Q=V("#hpmQ",h);Q.oninput=()=>{g.q=Q.value,or();let z=V("#hpmQ",ne);z.focus(),z.setSelectionRange(z.value.length,z.value.length)},F&&(Q.focus(),Q.setSelectionRange(Q.value.length,Q.value.length)),h.querySelectorAll("[data-f]").forEach(z=>z.onclick=()=>{g.filter=z.dataset.f,or()}),h.querySelectorAll("[data-c]").forEach(z=>z.onclick=()=>ar(z.dataset.c)),h.querySelectorAll("[data-dm]").forEach(z=>z.onclick=()=>cr(z.dataset.dm)),V("#hpmClose",h).onclick=yn,V("#hpmNew",h).onclick=hs,V("#hpmMenuB",h).onclick=Ho}function Ho(h){h.stopPropagation();let f=V(".hpm-l",ne),y=V(".hpm-menu",f);if(y)return y.remove();let E=document.createElement("div");E.className="hpm-menu",E.innerHTML=`<button data-a="name">\u{1F464} My name<small>${u(I().name||"")} \u270E</small></button><button data-a="tasks">\u2705 My tasks</button><button data-a="mute">\u{1F515} Muted chats</button><button data-a="set">\u2699 Settings</button>${g.me.role==="main"?'<button data-a="ctl">\u{1F6E1} Messenger control</button>':""}`,f.appendChild(E);let b=()=>{E.remove(),document.removeEventListener("click",b)};setTimeout(()=>document.addEventListener("click",b),0),E.querySelectorAll("[data-a]").forEach(D=>D.onclick=()=>{b(),{name:()=>pt(),tasks:oi,mute:Sn,set:mt,ctl:ai}[D.dataset.a]()})}function Mt(){g.msgOff&&(g.msgOff(),g.msgOff=null),g.msgs=[],g.reply=null,g.urgNext=!1,g.mq=""}function ar(h){g.chats[h]&&(g.open!==h&&(Mt(),g.open=h,g.loaded=!1,g.msgOff=bt(pn(rt(r,"mchats",h,"m"),Df("at","desc"),al(200)),{includeMetadataChanges:!0},f=>{g.msgs=f.docs.map(y=>({id:y.id,pend:y.metadata.hasPendingWrites,...y.data({serverTimestamps:"estimate"})})).reverse(),g.loaded=!0,g.open===h&&(In(),ni(),Zt())},()=>{})),ne.hidden=!1,Ve(),Zt(),setTimeout(()=>{let f=V("#hpmT");f&&re()&&f.focus()},50))}async function cr(h){let f=[g.me.uid,h].sort(),y="dm_"+f[0]+"_"+f[1];if(he(),!g.chats[y])try{(await Nt(te(r,"mchats",y))).exists()||await nr(te(r,"mchats",y),{kind:"dm",members:f,cnt:0,at:Date.now()}),g.chats[y]=g.chats[y]||{id:y,kind:"dm",members:f,cnt:0,at:Date.now()}}catch{return Ae("Could not start this chat.")}Lt(y)}let Xt=0;function Zt(){let h=g.chats[g.open];if(!h||ne.hidden||document.hidden||!(mn(h)||it(h)||((h.rd||{})[g.me.uid]||0)<_((h.last||{}).at))||Date.now()-Xt<1500)return;Xt=Date.now();let y={["rc."+g.me.uid]:h.cnt||0};(I().rt!==!1||it(h))&&(y["rd."+g.me.uid]=Date.now()),we(te(r,"mchats",h.id),y).catch(()=>{}),h.rc={...h.rc||{},[g.me.uid]:h.cnt||0},y["rd."+g.me.uid]&&(h.rd={...h.rd||{},[g.me.uid]:y["rd."+g.me.uid]}),Jt(),or()}document.addEventListener("visibilitychange",()=>{document.hidden||Zt()});function Yr(h){let f=Object.entries(h.ty||{}).filter(([b,D])=>b!==g.me.uid&&Date.now()-D<7e3).map(([b])=>A(b).split(" ")[0]);if(f.length)return`<small class="ty">${u(f.join(", "))} typing\u2026</small>`;if(h.kind==="dm"){let b=lt(h),D=g.prof[b]||{};return`<small>${w(b)?"online":ie[D.role]?(D.role==="sup"?"Supervisor":D.role==="farm"?"Farm":"Main")+(D.farm&&D.role==="sup"?" \xB7 "+u((g.farms[D.farm]||{}).name||""):""):""}</small>`}let y=Ot(h),E=y.filter(b=>b!==g.me.uid&&w(b)).map(b=>A(b).split(" ")[0]);return`<small>${y.length} members${E.length?" \xB7 "+u(E.slice(0,2).join(", "))+" online":""}</small>`}function Ft(){let h=g.chats[g.open];if(!h)return;let f=V(".hpm-c",ne);if(!V(".hpm-top",f)||f.dataset.c!==h.id){f.dataset.c=h.id,f.innerHTML=`<div class="hpm-top"><button class="hpm-ib" id="hpmBack">\u2039</button><span id="hpmAv"></span><div class="tt" id="hpmTT"></div><button class="hpm-ib" id="hpmFind" title="Search">\u{1F50D}</button><button class="hpm-ib" id="hpmCm" title="More">\u22EE</button>${re()?'<button class="hpm-ib" id="hpmClose2" title="Close">\u2715</button>':""}</div>
      <div id="hpmFindBar" hidden style="background:#fff;padding:6px 10px;border-bottom:1px solid #e3e8ee"><input class="hpm-inp" id="hpmMq" placeholder="Search in this chat" style="padding:8px 10px;font-size:14px;border-width:1px"></div>
      <div id="hpmPin"></div><div class="hpm-msgs" id="hpmMsgs"></div><div id="hpmFoot"></div>`,V("#hpmBack",f).onclick=()=>{re()?yn():(g.open=null,Mt(),Ve())};let b=V("#hpmClose2",f);b&&(b.onclick=yn),V("#hpmTT",f).onclick=()=>ti(h.id),V("#hpmCm",f).onclick=()=>ei(h.id),V("#hpmFind",f).onclick=()=>{let D=V("#hpmFindBar",f);D.hidden=!D.hidden,g.mq="",V("#hpmMq",f).value="",D.hidden||V("#hpmMq",f).focus(),In()},V("#hpmMq",f).oninput=D=>{g.mq=D.target.value.trim().toLowerCase(),In()},en()}V("#hpmAv",f).innerHTML=rr(h,40),V("#hpmTT",f).innerHTML=`<b>${p(ht(h))}</b>${Yr(h)}`;let y=h.pin&&h.pin.t?h.pin:null;V("#hpmPin",f).innerHTML=y?`<div class="hpm-pin" id="hpmPinB">\u{1F4CC} <b>Pinned:</b> <span>${p(y.t)}</span></div>`:"",y&&(V("#hpmPinB",f).onclick=()=>Et(y.id));let E=!dt(h);E!==!!f.dataset.ro&&(f.dataset.ro=E?"1":"",en())}function en(){let h=g.chats[g.open],f=V("#hpmFoot",ne);if(!h||!f)return;if(!dt(h)){f.innerHTML='<div class="hpm-ro">Only admins can send messages here</div>';return}let y=g.me.role==="farm"||g.me.role==="sup";f.innerHTML=`<div id="hpmRbar"></div><div class="hpm-qr">${T.quick.filter(Boolean).map(N=>`<button data-q="${u(N)}">${u(N)}</button>`).join("")}</div>
   <div class="hpm-in"><div class="bx">${y?'<button class="tb" id="hpmRep" title="Send daily report">\u{1F4CB}</button>':""}<button class="tb ${g.urgNext?"on":""}" id="hpmUrg" title="Urgent">\u26A0</button><textarea id="hpmT" rows="1" placeholder="${g.urgNext?"Urgent message\u2026":"Message\u2026"}"></textarea></div><button class="sd" id="hpmSend" title="Send">\u27A4</button></div>`;let E=V("#hpmT",f),b=()=>{E.style.height="auto",E.style.height=Math.min(120,E.scrollHeight)+"px",E.classList.toggle("ur",d.test(E.value)),E.style.direction=d.test(E.value)?"rtl":"ltr"},D=0;E.oninput=()=>{b(),Date.now()-D>5e3&&E.value&&(D=Date.now(),we(te(r,"mchats",h.id),{["ty."+g.me.uid]:Date.now()}).catch(()=>{}))},E.onkeydown=N=>{N.key==="Enter"&&!N.shiftKey&&re()&&T.enter&&(N.preventDefault(),Xr())},V("#hpmSend",f).onclick=Xr,V("#hpmUrg",f).onclick=()=>{g.urgNext=!g.urgNext;let N=E.value;en();let F=V("#hpmT");F.value=N,F.focus()};let R=V("#hpmRep",f);R&&(R.onclick=Wo),f.querySelectorAll("[data-q]").forEach(N=>N.onclick=()=>{Te(h.id,wn(N.dataset.q)),g.reply=null,Xe()}),Xe()}function wn(h){let f={t:String(h).slice(0,2e3),k:g.urgNext?"urg":"t"};if(g.reply){let y=g.msgs.find(E=>E.id===g.reply);y&&(f.rp={id:y.id,by:y.by,t:(y.k==="rep"?"\u{1F4CB} Daily report":y.t||"").slice(0,100)})}return f}function Xr(){let h=g.chats[g.open],f=V("#hpmT");if(!h||!f)return;let y=f.value.trim();y&&(Te(h.id,wn(y)),f.value="",f.style.height="auto",g.reply=null,g.urgNext?(g.urgNext=!1,en()):Xe(),V("#hpmT").focus())}function Xe(){let h=V("#hpmRbar",ne);if(!h)return;let f=g.reply&&g.msgs.find(y=>y.id===g.reply);h.innerHTML=f?`<div class="hpm-rbar">\u21A9 <span><b>${u(A(f.by))}</b>: ${u(f.k==="rep"?"\u{1F4CB} Daily report":f.t)}</span><button id="hpmRx">\u2715</button></div>`:"",f&&(V("#hpmRx",h).onclick=()=>{g.reply=null,Xe()})}function Zr(h,f){if(f.by!==g.me.uid)return"";if(f.pend)return'<span class="tk">\u{1F553}</span>';if(I().rt===!1)return'<span class="tk">\u2713</span>';let y=_(f.at),E=Ot(h).filter(D=>D!==g.me.uid),b=E.filter(D=>((h.rd||{})[D]||0)>=y&&(g.prof[D]||{}).rt!==!1);return`<span class="tk ${E.length&&b.length>=E.length?"rd":""}">${b.length?"\u2713\u2713":"\u2713"}</span>`}function Fe(h,f){let y=f.by===g.me.uid,E=h.kind!=="dm",b=Object.entries(f.rx||{}).filter(([,Q])=>Q),D=b.length?`<div class="hpm-rx">${[...new Set(b.map(([,Q])=>Q))].join("")}${b.length>1?" "+b.length:""}</div>`:"",R=E&&!y?`<div class="w" style="color:${Y(f.by)}">${u(A(f.by))}${Je(f.by)}</div>`:"",N=`<div class="tm">${f.ed&&!f.del?"edited \xB7 ":""}${S(f.at)}${Zr(h,f)}</div>`;if(f.del)return`<div class="hpm-m ${y?"me":""} del" data-m="${f.id}">${R}\u{1F6AB} This message was deleted${N}</div>`;let F=f.rp?`<div class="hpm-q" data-j="${u(f.rp.id)}"><b>${u(A(f.rp.by))}</b>: ${u(f.rp.t)}</div>`:"";if(f.k==="rep"&&f.rep){let Q=f.rep,z=Q.h||[];return`<div class="hpm-rep ${y?"me":""} hpm-m" data-m="${f.id}" style="padding:0">${E&&!y?`<div class="w" style="color:${Y(f.by)};padding:5px 10px 0">${u(A(f.by))}${Je(f.by)}</div>`:""}<div class="h">\u{1F4CB} Daily Report \xB7 Day ${u(Q.day)}<span>${u((g.farms[Q.farm]||{}).name||Q.fname||"")}</span></div>
      ${z.map(Ee=>`${z.length>1?`<div class="hs">House ${u(Ee.h)} \xB7 Day ${u(Ee.day)}</div>`:""}<div class="g"><div><b>${u(Ee.md)}</b>Mortality</div><div><b>${u(Ee.fd)}</b>Feed bags</div><div><b>${u(Ee.alive)}</b>Birds alive</div><div><b>${u(Ee.tm)}</b>Total mortality</div><div><b>${u(Ee.w||"\u2014")}</b>Weight kg</div><div><b>${u(Ee.store==null?"\u2014":Ee.store)}</b>Feed in store</div></div>`).join("")}
      <div class="f"><span>${S(f.at)}${Zr(h,f)}</span><button data-open="${u(Q.farm)}">Open report \u203A</button></div>${D}</div>`}if(f.k==="task"){let Q=f.tst==="done",z=f.tto===g.me.uid,Ee=Q?`<span class="hpm-ok">\u2713 Done${f.tdone?" \xB7 "+S(f.tdone):""}</span>`:f.tst==="later"?'<span class="hpm-no">Later</span>':"",hr=z&&!Q?`<button class="hpm-ok" data-td="${f.id}">\u2713 Done</button>${f.tst!=="later"?`<button class="hpm-no" data-tl="${f.id}">Later</button>`:""}`:"";return`<div class="hpm-m ${y?"me":""} hpm-task ${Q?"done":""} ${b.length?"hasrx":""}" data-m="${f.id}">${R}<div class="th">\u2705 TASK \xB7 for ${u(A(f.tto))}</div>${F}${p(f.t)}<div class="tb">${hr}${Ee}</div>${N}${D}</div>`}let H=f.k==="urg"?'<div class="uh">\u26A0 URGENT</div>':"";return`<div class="hpm-m ${y?"me":""} ${f.k==="urg"?"urg":""} ${b.length?"hasrx":""}" data-m="${f.id}">${R}${H}${F}${p(f.t)}${N}${D}</div>`}function In(){let h=g.chats[g.open],f=V("#hpmMsgs",ne);if(!h||!f)return;let y=f.scrollHeight-f.scrollTop-f.clientHeight<80||!f.dataset.c||f.dataset.c!==h.id,E=g.msgs.slice();a.get(Ye,[]).filter(N=>N.cid===h.id&&!E.some(F=>F.id===N.id)).forEach(N=>E.push({id:N.id,...N.d,by:g.me.uid,at:Date.now(),pend:!0})),g.mq&&(E=E.filter(N=>(N.t||"").toLowerCase().includes(g.mq)||A(N.by).toLowerCase().includes(g.mq)));let b="",D="";for(let N of E){let F=P(N.at);F!==D&&(b+=`<div class="hpm-day">${M(N.at)}</div>`,D=F),b+=Fe(h,N)}Object.entries(h.ty||{}).some(([N,F])=>N!==g.me.uid&&Date.now()-F<7e3)&&(b+='<div class="hpm-typ">\u2022 \u2022 \u2022</div>'),E.length||(b=`<div class="hpm-empty">${g.mq?"Nothing found":g.loaded?"No messages yet. Say salaam \u{1F44B}":"Loading\u2026"}</div>`),f.innerHTML=b,f.dataset.c=h.id,y&&(f.scrollTop=f.scrollHeight),f.querySelectorAll("[data-m]").forEach(N=>bn(N)),f.querySelectorAll("[data-j]").forEach(N=>N.onclick=F=>{F.stopPropagation(),Et(N.dataset.j)}),f.querySelectorAll("[data-td]").forEach(N=>N.onclick=F=>{F.stopPropagation(),we(te(r,"mchats",h.id,"m",N.dataset.td),{tst:"done",tdone:Date.now()}).catch(()=>Ae("Could not update"))}),f.querySelectorAll("[data-tl]").forEach(N=>N.onclick=F=>{F.stopPropagation(),we(te(r,"mchats",h.id,"m",N.dataset.tl),{tst:"later"}).catch(()=>{})}),f.querySelectorAll("[data-open]").forEach(N=>N.onclick=F=>{F.stopPropagation(),Qo(N.dataset.open)})}function Et(h){let f=V(`#hpmMsgs [data-m="${CSS.escape?CSS.escape(h):h}"]`,ne);f&&(f.scrollIntoView({block:"center",behavior:"smooth"}),f.classList.add("hl"),setTimeout(()=>f.classList.remove("hl"),1600))}function bn(h){let f=null,y=0,E=0,b=0,D=h.dataset.m;h.addEventListener("contextmenu",R=>{R.preventDefault(),En(D)}),h.addEventListener("touchstart",R=>{let N=R.touches[0];y=N.clientX,E=N.clientY,b=0,f=setTimeout(()=>{f=null,En(D)},480)},{passive:!0}),h.addEventListener("touchmove",R=>{let N=R.touches[0];b=N.clientX-y,(Math.abs(b)>8||Math.abs(N.clientY-E)>8)&&(clearTimeout(f),f=null),b>0&&Math.abs(N.clientY-E)<30&&(h.style.transform=`translateX(${Math.min(b,70)}px)`)},{passive:!0}),h.addEventListener("touchend",()=>{if(clearTimeout(f),h.style.transform="",b>60){g.reply=D,Xe();let R=V("#hpmT");R&&R.focus()}b=0}),h.addEventListener("dblclick",()=>{if(re()){g.reply=D,Xe();let R=V("#hpmT");R&&R.focus()}})}async function Wo(){let h=g.chats[g.open];if(!h)return;let f=g.me.farm;try{let y=(await Nt(te(r,"farms",f,"config","app"))).data()||{},E=[[1,y.currentFlock],...Object.entries(y.hFlocks||{})].filter(D=>D[1]),b=[];for(let[D,R]of E){let N=(await Nt(te(r,"farms",f,"flocks",R))).data()||{},F=(await tr(rt(r,"farms",f,"flocks",R,"days"))).docs.map(de=>de.data()).filter(de=>de&&de.day!=null).sort((de,Se)=>de.day-Se.day),H=[];try{H=(await tr(rt(r,"farms",f,"flocks",R,"weeks"))).docs.map(de=>de.data()).filter(de=>de&&de.weight).sort((de,Se)=>(de.week||0)-(Se.week||0))}catch{}let Q=F[F.length-1]||{},z=de=>+de||0,Ee=F.reduce((de,Se)=>de+z(Se.md)+z(Se.mn),0),hr=F.reduce((de,Se)=>de+z(Se.sold),0),me=z(N.openFeed)+F.reduce((de,Se)=>de+z(Se.in)-z(Se.out),0)+(N.room&&N.room.items,0),dr=F.reduce((de,Se)=>de+z(Se.fd)+z(Se.fn),0);b.push({h:D,day:Q.day||0,md:z(Q.md)+z(Q.mn),fd:z(Q.fd)+z(Q.fn),tm:Ee.toLocaleString("en-US"),alive:Math.max(0,z(N.placed)-Ee-hr).toLocaleString("en-US"),w:H.length?(H[H.length-1].weight/1e3).toFixed(2):"",store:E.length>1?null:Math.round(me-dr)})}if(!b.length)return Ae("No flock found to report.");Te(h.id,{t:"\u{1F4CB} Daily report",k:"rep",rep:{farm:f,fname:(g.farms[f]||{}).name||"",day:b[0].day,h:b}})}catch{Ae("Could not read the daily report. Check internet.")}}function Qo(h){yn();let f=document.getElementById("navDaily");if(f&&new URLSearchParams(location.search).get("farm")===h)return f.click();g.me.role==="main"&&(location.href="farm.html?farm="+encodeURIComponent(h)+"&ro=1")}function ye(h,f=""){he();let y=document.createElement("div");return y.className="hpm-sheet "+f,y.innerHTML=`<div>${h}</div>`,y.onclick=E=>{E.target===y&&y.remove()},document.body.appendChild(y),y.firstElementChild}function he(){document.querySelectorAll(".hpm-sheet").forEach(h=>h.remove())}function Ae(h){let f=ye(`<h3>Messages</h3><p class="s" style="font-size:14px">${u(h)}</p><div class="hpm-btns"><button class="hpm-save">OK</button></div>`);V(".hpm-save",f).onclick=he}function En(h){let f=g.chats[g.open],y=g.msgs.find(F=>F.id===h);if(!f||!y||y.pend)return;let E=y.by===g.me.uid,b=Date.now()-_(y.at)<14.5*6e4,D=["\u{1F44D}","\u2764\uFE0F","\u{1F602}","\u{1F62E}","\u{1F64F}","\u2705"],R=ye(`${y.del?"":`<div class="hpm-emo">${D.map(F=>`<button data-e="${F}">${F}</button>`).join("")}</div>`}
    ${y.del?"":'<button class="hpm-act" data-a="rep">\u21A9 Reply</button><button class="hpm-act" data-a="copy">\u{1F4CB} Copy text</button>'}
    ${!y.del&&y.k!=="task"&&y.k!=="rep"?'<button class="hpm-act" data-a="task">\u2705 Make it a task</button>':""}
    ${!y.del&&Oe(f)?`<button class="hpm-act" data-a="pin">\u{1F4CC} ${f.pin&&f.pin.id===h?"Unpin":"Pin"}</button>`:""}
    ${f.kind!=="dm"&&E?'<button class="hpm-act" data-a="who">\u{1F441} Read by</button>':""}
    ${E&&b&&!y.del&&y.k!=="rep"?'<button class="hpm-act" data-a="edit">\u270E Edit</button>':""}
    ${!y.del&&(E&&b||g.me.role==="main")?'<button class="hpm-act red" data-a="del">\u{1F5D1} Delete for everyone</button>':""}`);R.querySelectorAll("[data-e]").forEach(F=>F.onclick=()=>{let H=(y.rx||{})[g.me.uid];we(te(r,"mchats",f.id,"m",h),{["rx."+g.me.uid]:H===F.dataset.e?null:F.dataset.e}).catch(()=>{}),he()});let N={rep:()=>{g.reply=h,he(),Xe();let F=V("#hpmT");F&&F.focus()},copy:()=>{try{navigator.clipboard.writeText(y.t||"")}catch{}he()},task:()=>ls(f,F=>{Te(f.id,{t:y.t,k:"task",tto:F,tst:"open",rp:{id:y.id,by:y.by,t:(y.t||"").slice(0,100)}})}),pin:()=>{we(te(r,"mchats",f.id),{pin:f.pin&&f.pin.id===h?null:{id:h,t:(y.t||"").slice(0,120),by:g.me.uid}}).catch(()=>Ae("Only admins can pin here.")),he()},who:()=>{let F=_(y.at),H=Ot(f).filter(z=>z!==g.me.uid),Q=H.filter(z=>((f.rd||{})[z]||0)>=F);ye(`<h3>\u{1F441} Read by</h3><p class="s">${Q.length} of ${H.length}</p><div class="hpm-grp" style="margin:0">${H.map(z=>`<div class="hpm-it">${Ce(z,"",32)}<div class="mid">${u(A(z))}${Je(z)}</div><span class="r">${Q.includes(z)?"\u2713\u2713 "+S((f.rd||{})[z]):"\u2014"}</span></div>`).join("")}</div>`)},edit:()=>{let F=ye(`<h3>\u270E Edit message</h3><textarea class="hpm-inp" id="hpmEd" rows="3" style="margin-top:8px">${u(y.t)}</textarea><div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save">Save</button></div>`);V(".hpm-cn",F).onclick=he,V(".hpm-save",F).onclick=()=>{let H=V("#hpmEd",F).value.trim();H&&(we(te(r,"mchats",f.id,"m",h),{t:H.slice(0,2e3),ed:!0}).catch(()=>Ae("Too late to edit (15 minutes).")),he())}},del:()=>{we(te(r,"mchats",f.id,"m",h),E&&b?{del:!0,t:""}:{del:!0,t:""}).catch(()=>Ae("Too late to delete (15 minutes).")),he()}};R.querySelectorAll("[data-a]").forEach(F=>F.onclick=()=>N[F.dataset.a]())}function ls(h,f){let y=Ot(h).filter(b=>g.prof[b]);ye(`<h3>\u2705 Task for\u2026</h3><p class="s">They will get \u2713 Done / Later buttons.</p><div class="hpm-grp" style="margin:0">${y.map(b=>`<button class="hpm-it" data-u="${u(b)}">${Ce(b,"",32)}<div class="mid">${u(A(b))}${b===g.me.uid?" (you)":""}${Je(b)}</div></button>`).join("")}</div>`).querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>{he(),f(b.dataset.u)})}function ei(h){let f=g.chats[h];if(!f)return;ye(`<button class="hpm-act" data-a="info">${f.kind==="dm"?"\u{1F464} Contact info":"\u{1F465} Group info"}</button><button class="hpm-act" data-a="mute">${Wt(h)?"\u{1F514} Unmute":"\u{1F515} Mute"}</button>${f.pin?'<button class="hpm-act" data-a="pin">\u{1F4CC} Go to pinned</button>':""}`).querySelectorAll("[data-a]").forEach(E=>E.onclick=()=>{he(),{info:()=>ti(h),mute:()=>{T.mute=Wt(h)?T.mute.filter(b=>b!==h):[...T.mute,h],v(),Ve()},pin:()=>Et(f.pin.id)}[E.dataset.a]()})}function Tn(h,f){let y=Ot(h),E=ir(h),b=h.kind==="farm"||h.kind==="all";if(h.kind==="dm"){let R=lt(h),N=g.prof[R]||{};return`<div style="text-align:center">${Ce(R,"",84).replace('class="hpm-av','style="margin:16px auto 6px" class="hpm-av')}</div><div style="text-align:center;font-size:18px;font-weight:700">${p(N.name)}${Je(R)}</div><div style="text-align:center;font-size:12.5px;color:#7a8692;margin-bottom:10px">${w(R)?"online":N.seen&&C(N)?"last seen "+M(N.seen)+" "+S(N.seen):""}</div>`}let D=g.msgs.filter(R=>R.k==="task"&&R.tst!=="done");return`<div class="hpm-ga" ${E&&h.kind==="grp"?'id="hpmGdp"':""} style="${h.dp?`background-image:url(${h.dp})`:`background:linear-gradient(135deg,${h.col||"#1f6b4f"},${h.col||"#1f6b4f"}bb)`};${f?"width:64px;height:64px;font-size:26px":""}">${h.dp?"":u(h.emo||(h.kind==="all"?"\u{1F4E2}":"\u{1F465}"))}${E&&h.kind==="grp"?'<span class="cam">\u{1F4F7}</span>':""}</div>
   <div style="text-align:center;font-size:17px;font-weight:700">${p(ht(h))}</div>
   <div style="text-align:center;font-size:12px;color:#7a8692;margin-bottom:8px">${b?"Made by app \xB7 can't leave":"Created by "+u(A(h.by))} \xB7 ${y.length} members</div>
   ${E&&h.kind==="grp"&&!f?'<div class="hpm-grp" style="margin-bottom:10px"><button class="hpm-it" data-g="edit"><span class="ic">\u270E</span>Name, colour and settings</button><button class="hpm-it" data-g="add"><span class="ic">\u2795</span>Add members</button></div>':""}
   <div class="hpm-sec" style="padding-left:12px">MEMBERS \xB7 ${y.length}</div><div class="hpm-grp" style="${f?"margin:0":""}">${y.map(R=>`<button class="hpm-it" data-mu="${u(R)}">${Ce(R,"",32)}<div class="mid">${p(A(R))}${R===g.me.uid?" (you)":""}<small>${x(R)==="sup"?"Supervisor \xB7 "+u((g.farms[(g.prof[R]||{}).farm]||{}).name||""):x(R)==="farm"?"Farm":"Main"}</small></div>${(h.admins||[]).includes(R)||x(R)==="main"?'<span class="hpm-tag t-adm">ADMIN</span>':""}</button>`).join("")}</div>
   ${f&&D.length?`<h4>Open tasks</h4>${D.slice(-6).map(R=>`<div class="pi" data-pj="${R.id}">\u2705 ${u((R.t||"").slice(0,60))}<br><small style="color:#7a8692">for ${u(A(R.tto))}</small></div>`).join("")}`:""}
   ${f&&h.pin&&h.pin.t?`<h4>Pinned</h4><div class="pi" data-pj="${u(h.pin.id)}">\u{1F4CC} ${u(h.pin.t.slice(0,80))}</div>`:""}
   ${!f&&h.kind==="grp"?`<div class="hpm-grp" style="margin-top:12px">${y.includes(g.me.uid)?'<button class="hpm-it" data-g="leave" style="color:#b42318">\u{1F6AA} Leave group</button>':""}${g.me.role==="main"||h.by===g.me.uid?'<button class="hpm-it" data-g="del" style="color:#b42318">\u{1F5D1} Delete group</button>':""}</div>`:""}`}function ft(h,f){h.querySelectorAll("[data-pj]").forEach(b=>b.onclick=()=>Et(b.dataset.pj)),h.querySelectorAll("[data-mu]").forEach(b=>b.onclick=()=>ri(f,b.dataset.mu));let y=(b,D)=>{let R=h.querySelector(`[data-g="${b}"]`);R&&(R.onclick=D)};y("edit",()=>si(f)),y("add",()=>Jo(f)),y("leave",()=>{let b=ye('<h3>Leave this group?</h3><div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save" style="background:#b42318">Leave</button></div>');V(".hpm-cn",b).onclick=he,V(".hpm-save",b).onclick=async()=>{he();try{await we(te(r,"mchats",f.id),{members:(f.members||[]).filter(D=>D!==g.me.uid),admins:(f.admins||[]).filter(D=>D!==g.me.uid)}),g.open=null,delete g.chats[f.id],Ve()}catch{Ae("Could not leave.")}}}),y("del",()=>{let b=ye('<h3>Delete this group for everyone?</h3><div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save" style="background:#b42318">Delete</button></div>');V(".hpm-cn",b).onclick=he,V(".hpm-save",b).onclick=async()=>{he();try{await cl(te(r,"mchats",f.id)),g.open=null,delete g.chats[f.id],Mt(),Ve()}catch{Ae("Could not delete.")}}});let E=h.querySelector("#hpmGdp");E&&(E.onclick=()=>An(b=>we(te(r,"mchats",f.id),{dp:b}).catch(()=>Ae("Could not save the picture."))))}function ti(h){let f=g.chats[h];if(!f)return;let y=ye(Tn(f,!1));ft(y,f)}function ni(){let h=V(".hpm-i",ne),f=g.chats[g.open];!h||!f||!re()||(h.innerHTML=`<div class="hpm-ip">${Tn(f,!0)}</div>`,ft(h,f))}function ri(h,f){let y=(h.admins||[]).includes(f),E=ir(h)&&h.kind==="grp"&&f!==g.me.uid;ye(`<div style="display:flex;gap:12px;align-items:center;margin-bottom:8px">${Ce(f,"",48)}<div><b style="font-size:16px">${p(A(f))}</b>${Je(f)}</div></div>
    ${f!==g.me.uid&&Vt(g.prof[f])?'<button class="hpm-act" data-a="dm">\u{1F4AC} Message</button>':""}
    ${E&&x(f)!=="main"?`<button class="hpm-act" data-a="adm">${y?"Remove admin":"\u2B50 Make admin"}</button><button class="hpm-act red" data-a="rm">Remove from group</button>`:""}
    ${g.me.role==="main"&&f!==g.me.uid?'<button class="hpm-act" data-a="nm">\u270E Change name</button>':""}`).querySelectorAll("[data-a]").forEach(D=>D.onclick=()=>{he(),{dm:()=>cr(f),adm:()=>we(te(r,"mchats",h.id),{admins:y?(h.admins||[]).filter(R=>R!==f):[...h.admins||[],f]}).catch(()=>Ae("Not allowed.")),rm:()=>we(te(r,"mchats",h.id),{members:(h.members||[]).filter(R=>R!==f),admins:(h.admins||[]).filter(R=>R!==f)}).catch(()=>Ae("Not allowed.")),nm:()=>pt(!1,f)}[D.dataset.a]()})}function ur(h){let f=Object.values(g.prof).filter(h);return[["FARMS","farm"],["SUPERVISORS","sup"],["MAIN","main"]].map(([E,b])=>{let D=f.filter(R=>R.role===b).sort((R,N)=>R.name.localeCompare(N.name));return D.length?`<div class="hpm-sec">${E}</div><div class="hpm-grp">${D.map(R=>`<button class="hpm-it" data-p="${u(R.uid)}">${Ce(R.uid,"",34)}<div class="mid">${p(R.name)}<small>${R.role==="sup"?"Supervisor \xB7 "+u((g.farms[R.farm]||{}).name||""):R.role==="farm"?"Farm":"Main"}</small></div><span class="hpm-ck" data-ck="${u(R.uid)}"></span></button>`).join("")}</div>`:""}).join("")}function hs(){let h=ye(`<h3>\u270E New chat</h3>${Ko()?'<div class="hpm-grp" style="margin:8px 0"><button class="hpm-it" id="hpmNG"><span class="ic" style="background:#e1efe8">\u{1F465}</span><b>New group</b></button></div>':""}${ur(Vt)}`);h.querySelectorAll(".hpm-ck").forEach(y=>y.remove());let f=V("#hpmNG",h);f&&(f.onclick=()=>ii([])),h.querySelectorAll("[data-p]").forEach(y=>y.onclick=()=>cr(y.dataset.p))}function ii(h,f){let E=ye(`<h3>${f?"\u2795 Add members":"\u{1F465} New group"}</h3><p class="s">Choose people</p><div class="hpm-chips" id="hpmChips"></div>${ur(D=>D.uid!==g.me.uid&&(g.me.role!=="sup"||D.role==="main"||D.farm===g.me.farm)&&(!f||!(f.members||[]).includes(D.uid)))}<div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save" id="hpmNx">${f?"Add":"Next \u279C"}</button></div>`),b=()=>{V("#hpmChips",E).innerHTML=h.length?h.map(D=>`<button class="hpm-chip" data-x="${u(D)}">${Ce(D,"",22)}${u(A(D))} \u2715</button>`).join(""):'<span style="color:#9aa4ae;font-size:13px;line-height:32px">Nobody chosen yet</span>',E.querySelectorAll("[data-ck]").forEach(D=>{let R=h.includes(D.dataset.ck);D.classList.toggle("on",R),D.textContent=R?"\u2713":""}),E.querySelectorAll("[data-x]").forEach(D=>D.onclick=()=>{h=h.filter(R=>R!==D.dataset.x),b()})};E.querySelectorAll("[data-p]").forEach(D=>D.onclick=()=>{let R=D.dataset.p;h=h.includes(R)?h.filter(N=>N!==R):[...h,R],b()}),V(".hpm-cn",E).onclick=he,V("#hpmNx",E).onclick=()=>{h.length&&(f?(we(te(r,"mchats",f.id),{members:[...new Set([...f.members||[],...h])]}).catch(()=>Ae("Not allowed.")),he()):si(null,h))},b()}let Jo=h=>ii([],h),lr=["\u{1F465}","\u{1F33E}","\u{1F414}","\u{1F48A}","\u{1F69A}","\u{1F4B0}","\u{1F3E0}","\u2B50","\u{1F4E2}","\u{1F6E0}"];function si(h,f){let y=h&&h.col||$[1],E=h&&h.emo||"\u{1F465}",b=h&&h.dp||"",D=ye(`<h3>${h?"\u270E Group":"\u{1F465} Group name"}</h3><div class="hpm-ga" id="hpmGA"></div>
    <div class="hpm-cl">${$.map(N=>`<button data-col="${N}" style="background:${N}"></button>`).join("")}</div><div class="hpm-emj">${lr.map(N=>`<button data-emo="${N}">${N}</button>`).join("")}</div>
    <input class="hpm-inp" id="hpmGN" maxlength="30" placeholder="Group name" value="${u(h&&h.name||"")}">
    <div class="hpm-sec" style="padding-left:4px">SETTINGS</div><div class="hpm-grp" style="margin:0">
      <div class="hpm-it"><span class="ic">\u270D</span><div class="mid">Only admins can write</div><button class="hpm-sw ${h&&h.ao?"on":""}" id="hpmAO"></button></div>
      <div class="hpm-it"><span class="ic">\u{1F4CC}</span><div class="mid">Only admins can pin</div><button class="hpm-sw ${!h||h.pa!==!1?"on":""}" id="hpmPA"></button></div></div>
    ${f?`<div class="hpm-sec" style="padding-left:4px">MEMBERS \xB7 ${f.length+1}</div><div class="hpm-grp" style="margin:0"><div class="hpm-it">${Ce(g.me.uid,"",30)}<div class="mid">${u(A(g.me.uid))} (you)</div><span class="hpm-tag t-adm">ADMIN</span></div>${f.map(N=>`<div class="hpm-it">${Ce(N,"",30)}<div class="mid">${u(A(N))}</div></div>`).join("")}</div>`:""}
    <div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save">${h?"Save":"\u2713 Create"}</button></div>`),R=()=>{let N=V("#hpmGA",D);N.style.cssText=b?`background-image:url(${b})`:`background:linear-gradient(135deg,${y},${y}bb)`,N.innerHTML=(b?"":E)+'<span class="cam">\u{1F4F7}</span>',D.querySelectorAll("[data-col]").forEach(F=>F.classList.toggle("on",F.dataset.col===y)),D.querySelectorAll("[data-emo]").forEach(F=>F.classList.toggle("on",F.dataset.emo===E))};D.querySelectorAll("[data-col]").forEach(N=>N.onclick=()=>{y=N.dataset.col,b="",R()}),D.querySelectorAll("[data-emo]").forEach(N=>N.onclick=()=>{E=N.dataset.emo,b="",R()}),V("#hpmGA",D).onclick=()=>An(N=>{b=N,R()}),D.querySelectorAll(".hpm-sw").forEach(N=>N.onclick=()=>N.classList.toggle("on")),V(".hpm-cn",D).onclick=he,V(".hpm-save",D).onclick=async()=>{let N=V("#hpmGN",D).value.trim();if(!N)return V("#hpmGN",D).focus();let F={name:N.slice(0,30),col:y,emo:E,dp:b,ao:V("#hpmAO",D).classList.contains("on"),pa:V("#hpmPA",D).classList.contains("on")};he();try{if(h)await we(te(r,"mchats",h.id),F);else{let H="g_"+G();await nr(te(r,"mchats",H),{...F,kind:"grp",members:[g.me.uid,...f],admins:[g.me.uid],by:g.me.uid,cnt:0,at:Date.now()}),g.chats[H]=g.chats[H]||{id:H,...F,kind:"grp",members:[g.me.uid,...f],admins:[g.me.uid],by:g.me.uid,cnt:0,at:Date.now()},ar(H)}}catch{Ae("Could not save the group.")}},R()}function An(h){let f=document.createElement("input");f.type="file",f.accept="image/*",f.onchange=()=>{let y=f.files&&f.files[0];if(!y)return;let E=new FileReader;E.onload=()=>{let b=new Image;b.onload=()=>{let R=document.createElement("canvas");R.width=R.height=160;let N=R.getContext("2d"),F=Math.min(b.width,b.height);N.drawImage(b,(b.width-F)/2,(b.height-F)/2,F,F,0,0,160,160);let H=.8,Q=R.toDataURL("image/jpeg",H);for(;Q.length>3e4&&H>.3;)H-=.1,Q=R.toDataURL("image/jpeg",H);h(Q)},b.src=E.result},E.readAsDataURL(y)},f.click()}function pt(h,f){f=f||g.me.uid;let y=g.prof[f]||{},E=f===g.me.uid;if(E&&y.lock&&g.me.role!=="main")return Ae("Your name was set by Main and can't be changed.");let b=ye(`<h3>\u{1F464} ${E?"My name":"Name"}</h3><p class="s">${h?"Welcome! This is the name everyone in your chats will see. You can change it any time in \u22EE \u2192 My name.":E?"Everyone in your chats will see this name.":"This person's name in all chats."}</p>
    <div style="display:flex;justify-content:center">${E?`<div class="hpm-ga" id="hpmDp" style="${y.dp?`background-image:url(${y.dp})`:`background:linear-gradient(135deg,${Y(f)},${Y(f)}bb)`}">${y.dp?"":u((y.name||"?")[0].toUpperCase())}<span class="cam">\u{1F4F7}</span></div>`:""}</div>
    <input class="hpm-inp" id="hpmNm" maxlength="25" value="${u(y.name||"")}">
    ${!E&&g.me.role==="main"?`<div class="hpm-grp" style="margin:10px 0 0"><div class="hpm-it"><span class="ic">\u{1F512}</span><div class="mid">Lock this name<small>They can't change it themselves</small></div><button class="hpm-sw ${y.lock?"on":""}" id="hpmLk"></button></div>${y.dp?'<button class="hpm-it" id="hpmRmDp" style="color:#b42318"><span class="ic">\u{1F5D1}</span>Remove picture</button>':""}</div>`:""}
    ${E&&y.dp?'<button class="hpm-act red" id="hpmRmDp" style="text-align:center">Remove picture</button>':""}
    <div class="hpm-btns"><button class="hpm-cn">${h?"Later":"Cancel"}</button><button class="hpm-save">Save</button></div>`),D=y.dp||"",R=V("#hpmDp",b);R&&(R.onclick=()=>An(Q=>{D=Q,R.style.cssText=`background-image:url(${Q})`,R.innerHTML='<span class="cam">\u{1F4F7}</span>'}));let N=V("#hpmRmDp",b);N&&(N.onclick=()=>{D="",N.remove(),R&&(R.style.cssText=`background:linear-gradient(135deg,${Y(f)},${Y(f)}bb)`,R.innerHTML=u((y.name||"?")[0].toUpperCase())+'<span class="cam">\u{1F4F7}</span>')});let F=V("#hpmLk",b);F&&(F.onclick=()=>F.classList.toggle("on"));let H=f===g.me.uid;V(".hpm-cn",b).onclick=()=>{h&&H&&we(te(r,"mprof",f),{nm:!0}).catch(()=>{}),he()},V(".hpm-save",b).onclick=()=>{let Q=V("#hpmNm",b).value.trim();if(!Q)return V("#hpmNm",b).focus();let z={name:Q.slice(0,25),dp:D};H&&(z.nm=!0),F&&(z.lock=F.classList.contains("on")),we(te(r,"mprof",f),z).catch(()=>Ae("Could not save the name.")),g.prof[f]={...y,...z},he(),Ve()}}function mt(){let h=I(),f=(b,D)=>`<button class="hpm-sw ${D?"on":""}" id="${b}"></button>`,y=ye(`<h3>\u2699 Settings</h3>
    <button class="hpm-pr" id="hpmMe">${Ce(g.me.uid)}<div><b style="font-size:17px">${p(h.name)}</b>${Je(g.me.uid)}<div style="font-size:12px;color:#6b7783">Tap to change your name or picture</div></div><span style="margin-left:auto;color:#7a8692">\u203A</span></button>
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
      <div class="hpm-it"><span class="ic">\u2713\u2713</span><div class="mid">Read ticks (\u2713\u2713)<small>Off: others don't see when you read, and you don't see theirs</small></div>${f("s-rt",h.rt!==!1)}</div>
      <div class="hpm-it"><span class="ic">\u{1F7E2}</span><div class="mid">Show when I'm online</div>${f("s-on",h.on!==!1)}</div></div>`);V("#hpmMe",y).onclick=()=>pt();let E=(b,D)=>{let R=V("#"+b,y);R.onclick=()=>{R.classList.toggle("on"),D(R.classList.contains("on"))}};E("s-al",b=>{T.alerts=b,v()}),E("s-ur",b=>{T.urg=b,v()}),E("s-en",b=>{T.enter=b,v()}),E("s-rt",b=>we(te(r,"mprof",g.me.uid),{rt:b}).then(()=>{g.prof[g.me.uid].rt=b,Ve()}).catch(()=>{})),E("s-on",b=>we(te(r,"mprof",g.me.uid),{on:b}).catch(()=>{})),V("#s-so",y).onclick=()=>{T.sound={default:"soft",soft:"off",off:"default"}[T.sound],v(),Qt(!1),mt()},V("#s-fs",y).onclick=()=>{T.fs={s:"m",m:"l",l:"s"}[T.fs],v(),ne.className="fs-"+T.fs,mt()},V("#s-mu",y).onclick=Sn,V("#s-qr",y).onclick=Yo}function Sn(){let h=T.mute.filter(y=>g.chats[y]);ye(`<h3>\u{1F515} Muted chats</h3><p class="s">No sound or pop-up for these chats (urgent messages still alert).</p>${h.length?`<div class="hpm-grp" style="margin:0">${h.map(y=>`<div class="hpm-it">${rr(g.chats[y],32)}<div class="mid">${p(ht(g.chats[y]))}</div><button class="hpm-no" style="border:0;border-radius:10px;padding:5px 10px" data-um="${u(y)}">Unmute</button></div>`).join("")}</div>`:'<div class="hpm-empty">No muted chats. Open a chat \u2192 \u22EE \u2192 Mute.</div>'}`).querySelectorAll("[data-um]").forEach(y=>y.onclick=()=>{T.mute=T.mute.filter(E=>E!==y.dataset.um),v(),Sn(),Ve()})}function Yo(){let h=ye(`<h3>\u26A1 Quick replies</h3><p class="s">One tap sends these. Up to 6.</p>${[0,1,2,3,4,5].map(f=>`<input class="hpm-inp ur" style="margin-bottom:8px;border-width:1px;font-family:'Jameel Noori','Noto Nastaliq Urdu',serif;direction:rtl" maxlength="40" data-qi="${f}" value="${u(T.quick[f]||"")}">`).join("")}<div class="hpm-btns"><button class="hpm-cn">Cancel</button><button class="hpm-save">Save</button></div>`);V(".hpm-cn",h).onclick=he,V(".hpm-save",h).onclick=()=>{T.quick=[...h.querySelectorAll("[data-qi]")].map(f=>f.value.trim()).filter(Boolean),v(),he(),en()}}async function oi(){let h=ye('<h3>\u2705 My tasks</h3><div class="hpm-empty">Loading\u2026</div>');try{let y=(await tr(pn(bf(r,"m"),er("tto","==",g.me.uid)))).docs.map(E=>({id:E.id,cid:E.ref.parent.parent.id,...E.data()})).filter(E=>!E.del).sort((E,b)=>(E.tst==="done")-(b.tst==="done")||_(b.at)-_(E.at));h.innerHTML=`<h3>\u2705 My tasks</h3><p class="s">${y.filter(E=>E.tst!=="done").length} open</p>${y.length?`<div class="hpm-grp" style="margin:0">${y.slice(0,50).map(E=>`<div class="hpm-it" style="${E.tst==="done"?"opacity:.6":""}"><div class="mid" data-go="${u(E.cid)}" style="cursor:pointer">${p(E.t)}<small>${u(g.chats[E.cid]?ht(g.chats[E.cid]):"")} \xB7 from ${u(A(E.by))} \xB7 ${M(E.at)}</small></div>${E.tst==="done"?'<span class="hpm-ok" style="border-radius:10px;padding:4px 9px;font-size:12px">\u2713 Done</span>':`<button class="hpm-ok" style="border:0;border-radius:10px;padding:5px 10px;font-weight:700" data-dn="${u(E.cid+"/"+E.id)}">\u2713 Done</button>`}</div>`).join("")}</div>`:'<div class="hpm-empty">No tasks for you \u{1F44D}</div>'}`,h.querySelectorAll("[data-go]").forEach(E=>E.onclick=()=>{he(),Lt(E.dataset.go)}),h.querySelectorAll("[data-dn]").forEach(E=>E.onclick=()=>{let[b,D]=E.dataset.dn.split("/");we(te(r,"mchats",b,"m",D),{tst:"done",tdone:Date.now()}).then(oi).catch(()=>{})})}catch{h.innerHTML='<h3>\u2705 My tasks</h3><div class="hpm-empty">Could not load. Check internet.</div>'}}function ai(){let h=g.cfg,f=(R,N)=>`<button class="hpm-sw ${N?"on":""}" id="${R}"></button>`,y=Object.values(g.prof).filter(R=>R.uid!==g.me.uid).sort((R,N)=>(R.role>N.role?1:-1)||R.name.localeCompare(N.name)),E=ye(`<h3>\u{1F6E1} Messenger control</h3><p class="s">Only Main sees this.</p>
    <div class="hpm-sec">MEMBERS & NAMES</div><div class="hpm-grp">${y.map(R=>`<button class="hpm-it" data-nm="${u(R.uid)}">${Ce(R.uid,"",34)}<div class="mid">${p(R.name)}<small>${R.role==="sup"?"Supervisor \xB7 "+u((g.farms[R.farm]||{}).name||""):R.role==="farm"?"Farm \xB7 "+u((g.farms[R.farm]||{}).name||""):"Main"}</small></div><span class="r">\u270E ${R.lock?"\u{1F512}":""}</span></button>`).join("")}</div>
    <div class="hpm-sec">WHO CAN CHAT</div><div class="hpm-grp">
      <div class="hpm-it"><span class="ic">\u{1F3E0}</span><div class="mid">Farm \u2194 Farm</div>${f("c-ff",h.ff!==!1)}</div>
      <div class="hpm-it"><span class="ic">\u{1F464}</span><div class="mid">Farm \u2194 Supervisor</div>${f("c-fs",h.fs!==!1)}</div>
      <div class="hpm-it"><span class="ic">\u{1F4E2}</span><div class="mid">All Farms group: only Main writes</div>${f("c-am",h.allMain===!0)}</div>
      <div class="hpm-it"><span class="ic">\u{1F465}</span><div class="mid">Farms and supervisors can make groups</div>${f("c-gr",h.grp===!0)}</div></div>
    <div class="hpm-sec">OLD MESSAGES</div><div class="hpm-grp">
      <button class="hpm-it" id="c-pu"><span class="ic">\u{1F5D1}</span><div class="mid">Delete old messages<small>Keeps the app fast and on the free plan</small></div><span class="r">${{0:"Never",180:"After 6 months",365:"After 1 year",730:"After 2 years"}[h.purge==null?365:h.purge]} \u203A</span></button></div>`);E.querySelectorAll("[data-nm]").forEach(R=>R.onclick=()=>pt(!1,R.dataset.nm));let b=R=>nr(te(r,"mcfg","main"),R,{merge:!0}).then(()=>{g.cfg={...g.cfg,...R}}).catch(()=>Ae("Could not save.")),D=(R,N)=>{let F=V("#"+R,E);F.onclick=()=>{F.classList.toggle("on");let H=F.classList.contains("on");b({[N]:H}),N==="allMain"&&we(te(r,"mchats","all"),{ao:H}).catch(()=>{})}};D("c-ff","ff"),D("c-fs","fs"),D("c-am","allMain"),D("c-gr","grp"),V("#c-pu",E).onclick=()=>{let R=h.purge==null?365:h.purge,N={0:180,180:365,365:730,730:0}[R];b({purge:N}).then(ai)}}async function ds(){let h=g.cfg.purge==null?365:g.cfg.purge;if(!h)return;let f="hp-msg-purge",y=new Date().toDateString();if(a.get(f,"")===y)return;a.set(f,y);let E=new Date(Date.now()-h*864e5);for(let b of Object.values(g.chats))if(!(b.kind==="dm"&&!(b.members||[]).includes(g.me.uid)))try{let D=await tr(pn(rt(r,"mchats",b.id,"m"),er("at","<",E),al(200)));for(let R of D.docs)await cl(R.ref).catch(()=>{})}catch{}}})();})();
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
