(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Bu=60,Vu=.25,zu={accel:120,cornerRadius:6,yieldDist:10,yieldTime:[.5,1],facingHysteresisDeg:15},ku={strideLen:10,legAmpDeg:18,armAmpDeg:12,bobPx:1},Gu={springTime:.18},Hu={headSwivelDeg:3,armSwayDeg:2},Wu={idle:[1,4]},Xu={roundSeconds:[45,90],flipMs:100,chipCascadeMs:50},qu=20261204,Yu={simHz:Bu,maxFrameTime:Vu,movement:zu,gait:ku,pose:Gu,idle:Hu,dwell:Wu,poker:Xu,seed:qu},Zu=[{id:"chen",name:"陈俊延",role:"table-regular",palette:{torso:"#f2f2f2",legs:"#2b2b2b",hair:"#1a1a1a",accessory:"#c0392b"},hairStyle:"short",weights:{"poker-table":.7,bar:.2,lounge:.1},speed:42,pose:"hold-cards",dwell:{"sit-at-table":[20,60],"stand-at-bar":[10,30],lounge:[15,45]}},{id:"bartender",name:"董杰",role:"bartender",palette:{torso:"#3a3a3a",legs:"#222222",hair:"#6b4a2b",accessory:"#d9d9d9"},hairStyle:"brown",weights:{bar:.8,board:.1,lounge:.1},speed:40,pose:"bar-stand",dwell:{"stand-at-bar":[10,30],"read-board":[5,12],lounge:[15,45]}},{id:"zhou",name:"冯杰",role:"regular",palette:{torso:"#c0392b",legs:"#2c5f8a",hair:"#9a9a9a",accessory:"#f0c040"},hairStyle:"grey",weights:{"poker-table":.4,bar:.3,lounge:.3},speed:45,pose:"hold-cards",dwell:{"sit-at-table":[20,60],"stand-at-bar":[10,30],lounge:[15,45]}},{id:"le",name:"包昊人",role:"newbie",palette:{torso:"#3a9a5a",legs:"#6b4a2b",hair:"#e0c060",accessory:"#c0392b"},hairStyle:"cap",weights:{board:.3,cashier:.2,"poker-table":.3,entry:.2},speed:50,pose:"read",dwell:{"read-board":[5,12],cashier:[4,8],"sit-at-table":[20,60],idle:[1,4]}},{id:"host",name:"老焦",role:"owner",palette:{torso:"#73517f",legs:"#272439",hair:"#38313a",accessory:"#f0c040"},hairStyle:"swept",weights:{"poker-table":.2,bar:.2,board:.2,entry:.1,lounge:.2,cashier:.1},speed:48,pose:"wave",dwell:{"sit-at-table":[20,60],"stand-at-bar":[10,30],"read-board":[5,12],lounge:[15,45],cashier:[4,8]}},{id:"dealer",name:"波多野结衣",role:"dealer",palette:{torso:"#39324f",legs:"#262239",hair:"#392635",accessory:"#f4dae1"},hairStyle:"bunny",weights:{},speed:0,pose:"stand",dwell:{}}],St=Yu,Vi=Zu;var As={exports:{}},Er={},Ho;function Ju(){if(Ho)return Er;Ho=1,Object.defineProperty(Er,"__esModule",{value:!0});function i(_,x){(x==null||x>_.length)&&(x=_.length);for(var f=0,p=new Array(x);f<x;f++)p[f]=_[f];return p}function e(_){if(Array.isArray(_))return i(_)}function t(_){if(typeof Symbol<"u"&&_[Symbol.iterator]!=null||_["@@iterator"]!=null)return Array.from(_)}function n(_,x){if(_){if(typeof _=="string")return i(_,x);var f=Object.prototype.toString.call(_).slice(8,-1);if(f==="Object"&&_.constructor&&(f=_.constructor.name),f==="Map"||f==="Set")return Array.from(_);if(f==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(f))return i(_,x)}}function r(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function s(_){return e(_)||t(_)||n(_)||r()}function a(_,x){var f=typeof Symbol<"u"&&_[Symbol.iterator]||_["@@iterator"];if(!f){if(Array.isArray(_)||(f=n(_))||x){f&&(_=f);var p=0,y=function(){};return{s:y,n:function(){return p>=_.length?{done:!0}:{done:!1,value:_[p++]}},e:function(A){throw A},f:y}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var E=!0,S=!1,T;return{s:function(){f=f.call(_)},n:function(){var A=f.next();return E=A.done,A},e:function(A){S=!0,T=A},f:function(){try{!E&&f.return!=null&&f.return()}finally{if(S)throw T}}}}function o(_,x){if(!(_ instanceof x))throw new TypeError("Cannot call a class as a function")}function l(_,x){if(typeof _!="object"||_===null)return _;var f=_[Symbol.toPrimitive];if(f!==void 0){var p=f.call(_,x);if(typeof p!="object")return p;throw new TypeError("@@toPrimitive must return a primitive value.")}return(x==="string"?String:Number)(_)}function c(_){var x=l(_,"string");return typeof x=="symbol"?x:String(x)}function u(_,x){for(var f=0;f<x.length;f++){var p=x[f];p.enumerable=p.enumerable||!1,p.configurable=!0,"value"in p&&(p.writable=!0),Object.defineProperty(_,c(p.key),p)}}function h(_,x,f){return x&&u(_.prototype,x),Object.defineProperty(_,"prototype",{writable:!1}),_}function d(_,x,f){return x=c(x),x in _?Object.defineProperty(_,x,{value:f,enumerable:!0,configurable:!0,writable:!0}):_[x]=f,_}var m=(function(){function _(){o(this,_),d(this,"subscribers",new Set)}return h(_,[{key:"onSubscribe",get:function(){return this._onSubscribe||(this._onSubscribe=new _),this._onSubscribe}},{key:"onUnsubscribe",get:function(){return this._onUnsubscribe||(this._onUnsubscribe=new _),this._onUnsubscribe}},{key:"subscribe",value:function(f){var p,y=this;return this.subscribers.add(f),(p=this._onSubscribe)===null||p===void 0||p.emit(f),function(){return y.unsubscribe(f)}}},{key:"unsubscribe",value:function(f){var p;this.subscribers.delete(f),(p=this._onUnsubscribe)===null||p===void 0||p.emit(f)}},{key:"clear",value:function(){if(this._onUnsubscribe){var f=a(this.subscribers),p;try{for(f.s();!(p=f.n()).done;){var y=p.value;this._onUnsubscribe.emit(y)}}catch(E){f.e(E)}finally{f.f()}}this.subscribers.clear()}},{key:"emit",value:function(){for(var f=arguments.length,p=new Array(f),y=0;y<f;y++)p[y]=arguments[y];this.subscribers.forEach(function(E){return E.apply(void 0,p)})}},{key:"emitAsync",value:function(){for(var f=arguments.length,p=new Array(f),y=0;y<f;y++)p[y]=arguments[y];return Promise.all(s(this.subscribers).map(function(E){return E.apply(void 0,p)}))}}]),_})();return Er.Event=m,Er}var Wo;function $u(){return Wo||(Wo=1,As.exports=Ju()),As.exports}var Xo=$u();function qo(i,e){(e==null||e>i.length)&&(e=i.length);for(var t=0,n=new Array(e);t<e;t++)n[t]=i[t];return n}function Ku(i,e){if(i){if(typeof i=="string")return qo(i,e);var t=Object.prototype.toString.call(i).slice(8,-1);if(t==="Object"&&i.constructor&&(t=i.constructor.name),t==="Map"||t==="Set")return Array.from(i);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return qo(i,e)}}function Qu(i,e){var t=typeof Symbol<"u"&&i[Symbol.iterator]||i["@@iterator"];if(!t){if(Array.isArray(i)||(t=Ku(i))||e){t&&(i=t);var n=0,r=function(){};return{s:r,n:function(){return n>=i.length?{done:!0}:{done:!1,value:i[n++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var s=!0,a=!1,o;return{s:function(){t=t.call(i)},n:function(){var l=t.next();return s=l.done,l},e:function(l){a=!0,o=l},f:function(){try{!s&&t.return!=null&&t.return()}finally{if(a)throw o}}}}function ju(i,e){if(!(i instanceof e))throw new TypeError("Cannot call a class as a function")}function ed(i,e){if(typeof i!="object"||i===null)return i;var t=i[Symbol.toPrimitive];if(t!==void 0){var n=t.call(i,e);if(typeof n!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(i)}function _c(i){var e=ed(i,"string");return typeof e=="symbol"?e:String(e)}function td(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,_c(n.key),n)}}function nd(i,e,t){return e&&td(i.prototype,e),Object.defineProperty(i,"prototype",{writable:!1}),i}function wr(i,e,t){return e=_c(e),e in i?Object.defineProperty(i,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):i[e]=t,i}var gc;gc=Symbol.iterator;var vc=(function(){function i(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];ju(this,i),wr(this,"_version",0),wr(this,"onEntityAdded",new Xo.Event),wr(this,"onEntityRemoved",new Xo.Event),wr(this,"entityPositions",new Map),this._entities=e,this.add=this.add.bind(this),this.remove=this.remove.bind(this);for(var t=0;t<e.length;t++)this.entityPositions.set(e[t],t)}return nd(i,[{key:"version",get:function(){return this._version}},{key:"entities",get:function(){return this._entities}},{key:gc,value:function(){var t=this,n=this._entities.length,r={value:void 0,done:!1};return{next:function(){return r.value=t._entities[--n],r.done=n<0,r}}}},{key:"size",get:function(){return this.entities.length}},{key:"first",get:function(){return this.entities[0]}},{key:"has",value:function(t){return this.entityPositions.has(t)}},{key:"add",value:function(t){return t&&!this.has(t)&&(this.entities.push(t),this.entityPositions.set(t,this.entities.length-1),this._version++,this.onEntityAdded.emit(t)),t}},{key:"remove",value:function(t){if(this.has(t)){this.onEntityRemoved.emit(t);var n=this.entityPositions.get(t);this.entityPositions.delete(t);var r=this.entities[this.entities.length-1];r!==t&&(this.entities[n]=r,this.entityPositions.set(r,n)),this.entities.pop(),this._version++}return t}},{key:"clear",value:function(){var t=Qu(this),n;try{for(t.s();!(n=t.n()).done;){var r=n.value;this.remove(r)}}catch(s){t.e(s)}finally{t.f()}}}]),i})(),Yo=new WeakMap,Zo=0,id=function(e){var t=Yo.get(e);return t!==void 0?t:(Yo.set(e,Zo),Zo++)};function rd(){var i=new Array;function e(r){i.push(r)}function t(){i.length=0}function n(){i.forEach(function(r){return r()}),t()}return e.clear=t,e.flush=n,e}function fa(i,e){(e==null||e>i.length)&&(e=i.length);for(var t=0,n=new Array(e);t<e;t++)n[t]=i[t];return n}function sd(i){if(Array.isArray(i))return fa(i)}function ad(i){if(typeof Symbol<"u"&&i[Symbol.iterator]!=null||i["@@iterator"]!=null)return Array.from(i)}function xc(i,e){if(i){if(typeof i=="string")return fa(i,e);var t=Object.prototype.toString.call(i).slice(8,-1);if(t==="Object"&&i.constructor&&(t=i.constructor.name),t==="Map"||t==="Set")return Array.from(i);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return fa(i,e)}}function od(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function sr(i){return sd(i)||ad(i)||xc(i)||od()}function si(i){return si=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},si(i)}function ld(i,e){for(;!Object.prototype.hasOwnProperty.call(i,e)&&(i=si(i),i!==null););return i}function ar(){return typeof Reflect<"u"&&Reflect.get?ar=Reflect.get.bind():ar=function(e,t,n){var r=ld(e,t);if(r){var s=Object.getOwnPropertyDescriptor(r,t);return s.get?s.get.call(arguments.length<3?e:n):s.value}},ar.apply(this,arguments)}function ha(i,e){var t=typeof Symbol<"u"&&i[Symbol.iterator]||i["@@iterator"];if(!t){if(Array.isArray(i)||(t=xc(i))||e){t&&(i=t);var n=0,r=function(){};return{s:r,n:function(){return n>=i.length?{done:!0}:{done:!1,value:i[n++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var s=!0,a=!1,o;return{s:function(){t=t.call(i)},n:function(){var l=t.next();return s=l.done,l},e:function(l){a=!0,o=l},f:function(){try{!s&&t.return!=null&&t.return()}finally{if(a)throw o}}}}function cd(i,e){if(typeof i!="object"||i===null)return i;var t=i[Symbol.toPrimitive];if(t!==void 0){var n=t.call(i,e);if(typeof n!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(i)}function Sc(i){var e=cd(i,"string");return typeof e=="symbol"?e:String(e)}function Ri(i,e,t){return e=Sc(e),e in i?Object.defineProperty(i,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):i[e]=t,i}function Jo(i,e){var t=Object.keys(i);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(i);e&&(n=n.filter(function(r){return Object.getOwnPropertyDescriptor(i,r).enumerable})),t.push.apply(t,n)}return t}function ii(i){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Jo(Object(t),!0).forEach(function(n){Ri(i,n,t[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(i,Object.getOwnPropertyDescriptors(t)):Jo(Object(t)).forEach(function(n){Object.defineProperty(i,n,Object.getOwnPropertyDescriptor(t,n))})}return i}function yc(i,e){if(!(i instanceof e))throw new TypeError("Cannot call a class as a function")}function ud(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,Sc(n.key),n)}}function Mc(i,e,t){return e&&ud(i.prototype,e),Object.defineProperty(i,"prototype",{writable:!1}),i}function Ci(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function pa(i,e){return pa=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,r){return n.__proto__=r,n},pa(i,e)}function bc(i,e){if(typeof e!="function"&&e!==null)throw new TypeError("Super expression must either be null or a function");i.prototype=Object.create(e&&e.prototype,{constructor:{value:i,writable:!0,configurable:!0}}),Object.defineProperty(i,"prototype",{writable:!1}),e&&pa(i,e)}function dd(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}function fd(i,e){if(e&&(typeof e=="object"||typeof e=="function"))return e;if(e!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Ci(i)}function Ec(i){var e=dd();return function(){var n=si(i),r;if(e){var s=si(this).constructor;r=Reflect.construct(n,arguments,s)}else r=n.apply(this,arguments);return fd(this,r)}}var wc,hd=(function(i){bc(t,i);var e=Ec(t);function t(){var n,r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return yc(this,t),n=e.call(this,r),Ri(Ci(n),"queries",new Set),Ri(Ci(n),"entityToId",new Map),Ri(Ci(n),"idToEntity",new Map),Ri(Ci(n),"nextId",0),n.onEntityAdded.subscribe(function(s){n.reindex(s)}),n.onEntityRemoved.subscribe(function(s){if(n.queries.forEach(function(o){return o.remove(s)}),n.entityToId.has(s)){var a=n.entityToId.get(s);n.idToEntity.delete(a),n.entityToId.delete(s)}}),n}return Mc(t,[{key:"update",value:(function(n){function r(s,a,o){return n.apply(this,arguments)}return r.toString=function(){return n.toString()},r})(function(n,r,s){if(typeof r=="function"){var a=r(n);a&&Object.assign(n,a)}else typeof r=="string"?n[r]=s:r&&Object.assign(n,r);return this.reindex(n),n})},{key:"addComponent",value:function(r,s,a){r[s]===void 0&&(r[s]=a,this.reindex(r))}},{key:"removeComponent",value:function(r,s){if(r[s]!==void 0){if(this.has(r)){var a=ii({},r);delete a[s],this.reindex(r,a)}delete r[s]}}},{key:"query",value:function(r){var s=_d(r),a=Ac(s),o=ha(this.queries),l;try{for(o.s();!(l=o.n()).done;){var c=l.value;if(c.key===a)return c}}catch(h){o.e(h)}finally{o.f()}var u=new pd(this,s);return this.queries.add(u),u}},{key:"with",value:function(){for(var r=arguments.length,s=new Array(r),a=0;a<r;a++)s[a]=arguments[a];return this.query({with:s,without:[],predicates:[]})}},{key:"without",value:function(){for(var r=arguments.length,s=new Array(r),a=0;a<r;a++)s[a]=arguments[a];return this.query({with:[],without:s,predicates:[]})}},{key:"where",value:function(r){return this.query({with:[],without:[],predicates:[r]})}},{key:"reindex",value:function(r){var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:r;if(this.has(r)){var a=ha(this.queries),o;try{for(a.s();!(o=a.n()).done;){var l=o.value;l.evaluate(r,s)}}catch(c){a.e(c)}finally{a.f()}}}},{key:"id",value:function(r){if(this.has(r)){if(!this.entityToId.has(r)){var s=this.nextId++;this.entityToId.set(r,s),this.idToEntity.set(s,r)}return this.entityToId.get(r)}}},{key:"entity",value:function(r){return this.idToEntity.get(r)}}]),t})(vc);wc=Symbol.iterator;var pd=(function(i){bc(t,i);var e=Ec(t);function t(n,r){var s;return yc(this,t),s=e.call(this),Ri(Ci(s),"_isConnected",!1),s.world=n,s.config=r,s.key=Ac(r),s.onEntityAdded.onSubscribe.subscribe(function(){return s.connect()}),s.onEntityRemoved.onSubscribe.subscribe(function(){return s.connect()}),s}return Mc(t,[{key:"isConnected",get:function(){return this._isConnected}},{key:"entities",get:function(){return this._isConnected||this.connect(),ar(si(t.prototype),"entities",this)}},{key:wc,value:function(){return this._isConnected||this.connect(),ar(si(t.prototype),Symbol.iterator,this).call(this)}},{key:"connect",value:function(){if(!this._isConnected){this._isConnected=!0;var r=ha(this.world),s;try{for(r.s();!(s=r.n()).done;){var a=s.value;this.evaluate(a)}}catch(o){r.e(o)}finally{r.f()}}return this}},{key:"disconnect",value:function(){return this._isConnected=!1,this}},{key:"with",value:function(){for(var r=arguments.length,s=new Array(r),a=0;a<r;a++)s[a]=arguments[a];return this.world.query(ii(ii({},this.config),{},{with:[].concat(sr(this.config.with),s)}))}},{key:"without",value:function(){for(var r=arguments.length,s=new Array(r),a=0;a<r;a++)s[a]=arguments[a];return this.world.query(ii(ii({},this.config),{},{without:[].concat(sr(this.config.without),s)}))}},{key:"where",value:function(r){return this.world.query(ii(ii({},this.config),{},{predicates:[].concat(sr(this.config.predicates),[r])}))}},{key:"want",value:function(r){return this.config.with.every(function(s){return r[s]!==void 0})&&this.config.without.every(function(s){return r[s]===void 0})&&this.config.predicates.every(function(s){return s(r)})}},{key:"evaluate",value:function(r){var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:r;if(this.isConnected){var a=this.want(s),o=this.has(r);a&&!o?this.add(r):!a&&o&&this.remove(r)}}}]),t})(vc),$o=function(e){return sr(new Set(e.sort().filter(function(t){return!!t&&t!==""})))};function md(i){return sr(new Set(i))}function _d(i){return{with:$o(i.with),without:$o(i.without),predicates:md(i.predicates)}}function Ac(i){return"".concat(i.with.join(","),":").concat(i.without.join(","),":").concat(i.predicates.map(function(e){return id(e)}).join(","))}rd();const Ts=()=>({legL:0,legR:0,armL:0,armR:0,head:0});function gd(){const i=new hd;return{world:i,actors:i.with("brain","loco","rig"),lights:i.with("light")}}const Tc=(i,e="down")=>({pos:{...i},prevPos:{...i},facing:e});function vd(i){const e={chen:"seat0",bartender:"bartender",zhou:"seat5",le:"entry",host:"seat1",dealer:"dealer"};Vi.forEach((t,n)=>{const r=i.anchors.get(e[t.id]);i.anchors.reserve(r.id,t.id),i.world.add({id:t.id,defId:t.id,transform:Tc(r.pos,r.facing),brain:{state:r.zone==="entry"?"idle":"activity",anchorId:r.id,zone:r.zone,activity:r.activity,dwellUntil:3.8+n*.9,yieldUntil:0},loco:{dist:0,speed:0,prevSpeed:0,targetSpeed:t.speed,gaitPhase:0},rig:{angles:Ts(),prevAngles:Ts(),angVel:Ts(),pose:r.activity==="sit-at-table"?"hold-cards":"stand",bob:0,prevBob:0,blink:0,nextBlink:2+n*.7},palette:t.palette})})}class xd{constructor(e,t,n=St.simHz){this.step=e,this.render=t,this.dt=1/n}dt;acc=0;last=0;simTime=0;rafId=0;running=!1;draw(){this.render(this.acc/this.dt,this.simTime,0)}start(){if(this.running)return;this.running=!0,this.last=performance.now();const e=t=>{if(!this.running)return;let n=(t-this.last)/1e3;for(this.last=t,n>St.maxFrameTime&&(n=St.maxFrameTime),this.acc+=n;this.acc>=this.dt;)this.step(this.dt,this.simTime),this.simTime+=this.dt,this.acc-=this.dt;this.render(this.acc/this.dt,this.simTime,n),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stop(){this.running=!1,cancelAnimationFrame(this.rafId)}}function Sd(i,e){switch(e){case"sit-at-table":return"hold-cards";case"deal-at-table":return"stand";case"stand-at-bar":return i.role==="bartender"?"bar-stand":"hold-cup";case"read-board":return"read";case"lounge":return"sit";case"cashier":return"stand"}}function yd(i,e,t=[]){for(const n of e.actors){const r=n.brain;if(r.activity==="deal-at-table"||r.state!=="walk"&&r.anchorId&&/^seat\d+$/.test(r.anchorId)&&t.includes(Number(r.anchorId.slice(4))))continue;const s=Vi.find(a=>a.id===n.defId);switch(r.state){case"idle":i>=r.dwellUntil&&(r.state="choose");break;case"choose":{const a=Object.entries(s.weights).map(([o,l])=>({zone:o,weight:l,anchors:e.anchors.freeInZone(o).filter(c=>s.role==="bartender"&&o==="bar"?c.id==="bartender":c.activity!=="deal-at-table"&&c.id!=="bartender")})).filter(({anchors:o})=>o.length>0);if(a.length){const{zone:o,anchors:l}=e.rng.weighted(a.map(h=>[h,h.weight])),c=e.rng.pick(l),u=e.waypoints.findPath(n.transform.pos,c.id,St.movement.cornerRadius);if(u&&e.anchors.reserve(c.id,n.id)){r.anchorId&&e.anchors.release(r.anchorId,n.id),r.anchorId=c.id,r.zone=o,r.activity=c.activity,r.yieldUntil=i,n.loco.path=u,n.loco.dist=0,n.loco.targetSpeed=s.speed,r.state="walk";break}}r.state="idle",r.dwellUntil=i+.5;break}case"activity":i>=r.dwellUntil&&(r.state="idle",r.dwellUntil=i+e.rng.range(St.dwell.idle[0],St.dwell.idle[1]),n.rig.pose="stand");break}}}const ri=(i,e,t)=>i<e?e:i>t?t:i,vt=(i,e,t)=>i+(e-i)*t,Wi=i=>i*Math.PI/180,Md=i=>i*180/Math.PI,Ko=(i,e)=>({x:i.x+e.x,y:i.y+e.y}),dr=(i,e)=>({x:i.x-e.x,y:i.y-e.y}),Qo=(i,e)=>({x:i.x*e,y:i.y*e}),bd=i=>Math.hypot(i.x,i.y),Li=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),ls=i=>{const e=bd(i);return e>1e-9?{x:i.x/e,y:i.y/e}:{x:0,y:0}},Rc=(i,e,t)=>({x:i.x+(e.x-i.x)*t,y:i.y+(e.y-i.y)*t});function Ed(i,e,t,n,r){const a=2/Math.max(1e-4,n),o=a*r,l=1/(1+o+.48*o*o+.235*o*o*o),c=i-e,u=(t+a*c)*r,h=(t-a*u)*l;let d=e+(c+u)*l;return e-i>0==d>e?(d=e,{value:d,velocity:(d-e)/r}):{value:d,velocity:h}}function wd(i,e,t,n){const r=1-n;return{x:r*r*i.x+2*r*n*e.x+n*n*t.x,y:r*r*i.y+2*r*n*e.y+n*n*t.y}}function Cc(i,e,t,n=0){const r=t.x-n,s=t.y-n,a=t.w+n*2,o=t.h+n*2,l=e.x-i.x,c=e.y-i.y;let u=0,h=1;const d=[-l,l,-c,c],m=[i.x-r,r+a-i.x,i.y-s,s+o-i.y];for(let _=0;_<4;_++)if(d[_]===0){if(m[_]<0)return!1}else{const x=m[_]/d[_];if(d[_]<0){if(x>h)return!1;x>u&&(u=x)}else{if(x<u)return!1;x<h&&(h=x)}}return!0}class Ad{constructor(e){this.data=e;for(const t of e.waypoints)this.nodes.set(t.id,{id:t.id,pos:t.pos,edges:t.edges});for(const t of e.anchors)this.nodes.set(t.id,{id:t.id,pos:t.pos,edges:t.edges});this.computeAllPairs()}nodes=new Map;paths=new Map;pos(e){return this.nodes.get(e).pos}ids(){return[...this.nodes.keys()]}nearest(e){let t="",n=1/0;for(const r of this.nodes.values()){const s=Li(e,r.pos);this.data.obstacles.some(a=>Cc(e,r.pos,a.rect))||s<n&&(n=s,t=r.id)}return t}nodePath(e,t){return this.paths.get(e)?.get(t)}findPath(e,t,n){const r=this.nodePath(this.nearest(e),t);if(!r)return;const s=r.map(a=>this.pos(a));return Li(e,s[0])>.001&&s.unshift(e),Td(s,n,1,this.data.obstacles.map(a=>a.rect))}computeAllPairs(){for(const e of this.nodes.keys()){const t=new Map([[e,0]]),n=new Map,r=new Set;for(;r.size<this.nodes.size;){let a="",o=1/0;for(const[c,u]of t)!r.has(c)&&u<o&&(o=u,a=c);if(a==="")break;r.add(a);const l=this.nodes.get(a);for(const c of l.edges){if(r.has(c)||!this.nodes.has(c))continue;const u=o+Li(l.pos,this.nodes.get(c).pos);u<(t.get(c)??1/0)&&(t.set(c,u),n.set(c,a))}}const s=new Map;for(const a of this.nodes.keys()){if(a===e){s.set(a,[e]);continue}if(!t.has(a))continue;const o=[];let l=a;for(;l!==void 0&&(o.unshift(l),l!==e);)l=n.get(l);o[0]===e&&s.set(a,o)}this.paths.set(e,s)}}}function Td(i,e,t=1,n=[]){if(i.length===0)return{samples:[],length:0};if(i.length===1)return{samples:[{pos:i[0],tangent:{x:0,y:1},dist:0}],length:0};const r=[i[0]];for(let s=1;s<i.length-1;s++){const a=i[s-1],o=i[s],l=i[s+1],c=Li(a,o),u=Li(o,l),h=Math.min(e,c/2,u/2);if(h<.5){r.push(o);continue}const d=Ko(o,Qo(ls(dr(a,o)),h)),m=Ko(o,Qo(ls(dr(l,o)),h)),_=Math.max(2,Math.ceil(h/t)),x=[d];for(let p=1;p<=_;p++)x.push(wd(d,o,m,p/_));x.some((p,y)=>y>0&&n.some(E=>Cc(x[y-1],p,E,2)))?r.push(o):r.push(...x)}return r.push(i[i.length-1]),Rd(r,t)}function Rd(i,e){const t=[0];let n=0;for(let l=1;l<i.length;l++)n+=Li(i[l-1],i[l]),t.push(n);const r=[];let s=1;for(let l=0;l<n;l+=e){for(;s<t.length-1&&t[s]<l;)s++;const c=t[s]-t[s-1]||1,u=(l-t[s-1])/c;r.push({pos:Rc(i[s-1],i[s],u),tangent:ls(dr(i[s],i[s-1])),dist:l})}const a=i[i.length-1],o=i.length>1?ls(dr(a,i[i.length-2])):{x:0,y:1};return r.push({pos:a,tangent:o,dist:n}),{samples:r,length:n}}function ma(i,e){const t=i.samples;if(t.length===0)return{pos:{x:0,y:0},tangent:{x:0,y:1}};if(t.length===1)return t[0];const n=Math.max(0,Math.min(e,i.length));let r=0,s=t.length-1;for(;r<s;){const h=r+s>>1;t[h].dist<n?r=h+1:s=h}const a=Math.max(1,r),o=t[a-1],l=t[a],c=l.dist-o.dist||1,u=(n-o.dist)/c;return{pos:Rc(o.pos,l.pos,u),tangent:l.tangent}}const Rs={right:0,down:90,left:180,up:-90};function Cd(i,e,t){const n=Md(Math.atan2(i.y,i.x));let r=e,s=1/0;for(const o of Object.keys(Rs)){let l=Math.abs(n-Rs[o]);l>180&&(l=360-l),l<s&&(s=l,r=o)}if(r===e)return e;let a=Math.abs(n-Rs[e]);return a>180&&(a=360-a),a-s>t?r:e}function Pd(i,e,t){const n=i.brain,r=i.loco,s=i.transform,a=Vi.find(c=>c.id===i.defId),o=n.anchorId?t.anchors.get(n.anchorId):void 0;o&&(s.pos={...o.pos},s.facing=o.facing),r.path=void 0,r.dist=0,r.speed=0,r.prevSpeed=0,n.state="activity";const l=n.activity&&a.dwell[n.activity]||St.dwell.idle;n.dwellUntil=e+t.rng.range(l[0],l[1]),i.rig.pose=Sd(a,n.activity)}function Ld(i,e,t){const n=St.movement;for(const r of t.actors){const s=r.brain,a=r.loco,o=r.transform;if(o.prevPos.x=o.pos.x,o.prevPos.y=o.pos.y,a.prevSpeed=a.speed,s.state!=="walk"){a.speed=0;continue}const l=Vi.find(f=>f.id===r.defId),c=a.path;if(!c)continue;if(e<s.yieldUntil)a.targetSpeed=0;else{a.targetSpeed=l.speed;const f=ma(c,a.dist).tangent;for(const p of t.actors){if(p===r||p.brain.state==="walk"&&r.id<p.id)continue;const y=dr(p.transform.pos,o.pos),E=Math.hypot(y.x,y.y);if(E>.001&&E<n.yieldDist&&(y.x*f.x+y.y*f.y)/E>.5){s.yieldUntil=e+t.rng.range(n.yieldTime[0],n.yieldTime[1]),a.targetSpeed=0;break}}}const u=c.length-a.dist,h=Math.sqrt(2*n.accel*u),d=Math.min(a.targetSpeed,h),m=n.accel*i;a.speed=a.speed<d?Math.min(a.speed+m,d):Math.max(a.speed-m,d);const _=Math.min(a.speed*i,u);if(a.dist+=_,a.gaitPhase+=_/St.gait.strideLen*Math.PI*2,u<=_+.001){Pd(r,e,t);continue}const x=ma(c,a.dist);o.pos=x.pos,o.facing=Cd(x.tangent,o.facing,n.facingHysteresisDeg)}}function Id(i){switch(i){case"sit":return{legL:90,legR:90,armL:-20,armR:-20,head:0};case"hold-cards":return{legL:80,legR:80,armL:-35,armR:-35,head:0};case"read":return{legL:0,legR:0,armL:-50,armR:-10,head:0};case"bar-stand":return{legL:0,legR:0,armL:-35,armR:-35,head:0};case"hold-cup":return{legL:0,legR:0,armL:-45,armR:0,head:0};case"deal":return{legL:0,legR:0,armL:-92,armR:-30,head:-9};case"reveal":return{legL:0,legR:0,armL:-35,armR:-95,head:8};case"wave":return{legL:0,legR:0,armL:-120,armR:0,head:0};case"stand":default:return{legL:0,legR:0,armL:0,armR:0,head:0}}}const Ud=["legL","legR","armL","armR","head"];function Dd(i){const e=Math.sin(i),t=St.gait.legAmpDeg*e,n=St.gait.armAmpDeg*e;return{legL:t,legR:-t,armL:-n,armR:n,head:0}}function Nd(i,e,t,n,r){i.prevAngles={...i.angles},i.prevBob=i.bob;const s=e?Dd(t):Id(i.pose);e||(s.head+=Math.sin(r*.7)*St.idle.headSwivelDeg,s.armL+=Math.sin(r*.9)*St.idle.armSwayDeg,s.armR-=Math.sin(r*.9)*St.idle.armSwayDeg);const a=e?.04:St.pose.springTime;for(const o of Ud){const l=Ed(i.angles[o],s[o],i.angVel[o],a,n);i.angles[o]=l.value,i.angVel[o]=l.velocity}i.bob=e?St.gait.bobPx*Math.abs(Math.sin(t)):0}const Fd=["s","h","d","c"],Od={10:"t",11:"j",12:"q",13:"k",14:"a"};function Bd(){const i=[];for(const e of Fd)for(let t=2;t<=14;t++)i.push({rank:t,suit:e});return i}function Vd(i){const e=i.rank<=9?String(i.rank):Od[i.rank];return`card_${i.suit}${e}`}function zd(i){const e=i.map(u=>u.rank).sort((u,h)=>h-u),t=[...new Set(e)].map(u=>({rank:u,count:e.filter(h=>h===u).length})).sort((u,h)=>h.count-u.count||h.rank-u.rank),n=i.every(u=>u.suit===i[0].suit),r=t.length!==5?0:e[0]-e[4]===4?e[0]:e.join()==="14,5,4,3,2"?5:0,s=t[0].count,a=t[1]?.count,o=r&&n?8:s===4?7:s===3&&a===2?6:n?5:r?4:s===3?3:s===2&&a===2?2:s===2?1:0,l=r&&(o===4||o===8)?[r]:t.map(({rank:u})=>u);let c=o;for(let u=0;u<5;u++)c=c*15+(l[u]??0);return c}function kd(i){let e=0;for(let t=0;t<i.length;t++)for(let n=t+1;n<i.length;n++)e=Math.max(e,zd(i.filter((r,s)=>s!==t&&s!==n)));return e}const fr={idle:3,deal:3,preflop:8,flop:8,turn:8,river:8,showdown:6,collect:3},Pc=Object.values(fr).reduce((i,e)=>i+e,0)-fr.idle;function Gd(i,e){return{street:"idle",deck:[],pos:0,hole:[],board:[],burned:[],activeSeats:[],winners:[],button:i-1,seats:i,timer:0,streetDur:fr.idle,roundSeconds:Pc,rng:e}}function Hd(i,e){i.activeSeats=[...e].sort((t,n)=>t-n),i.button=i.activeSeats.find(t=>t>i.button)??i.activeSeats[0],i.deck=i.rng.shuffle(Bd()),i.pos=0,i.board=[],i.burned=[],i.winners=[],i.hole=Array.from({length:i.seats},()=>[]);for(let t=0;t<2;t++)for(let n=1;n<=i.seats;n++){const r=(i.button+n)%i.seats;i.activeSeats.includes(r)&&i.hole[r].push(i.deck[i.pos++])}i.roundSeconds=i.rng.range(...St.poker.roundSeconds)}function Wd(i,e,t){if(i.timer=Math.min(i.timer+e,i.streetDur+e),!(i.timer<i.streetDur)){if(i.street==="idle"){if(t.length<2)return;Hd(i,t),i.street="deal"}else if(i.street==="deal")i.street="preflop";else if(i.street==="preflop"||i.street==="flop"||i.street==="turn"){i.burned.push(i.deck[i.pos++]);const n=i.street==="preflop"?3:1;for(let r=0;r<n;r++)i.board.push(i.deck[i.pos++]);i.street=i.street==="preflop"?"flop":i.street==="flop"?"turn":"river"}else if(i.street==="river"){const n=i.activeSeats.map(s=>kd([...i.hole[s],...i.board])),r=Math.max(...n);i.winners=i.activeSeats.filter((s,a)=>n[a]===r),i.street="showdown"}else i.street=i.street==="showdown"?"collect":"idle";i.timer-=i.streetDur,i.streetDur=i.street==="idle"?fr.idle:fr[i.street]*i.roundSeconds/Pc}}function Xd(i,e){for(const t of e){const n=t.light;let r=1;n.flicker==="neon"?(r=.85+.15*Math.sin(i*7+n.phase),Math.sin(i*13+n.phase*3)>.97&&(r*=.3)):n.flicker==="candle"&&(r=.92+.08*Math.sin(i*3+n.phase)),n.intensity=n.baseIntensity*r}}function qd(i,e){const t=[];return(n,r)=>{if(e.street==="idle"){t.length=0;let s=!1;for(const{brain:a}of i.actors)a.state!=="activity"||!a.anchorId||(a.activity==="deal-at-table"?s=!0:a.anchorId.startsWith("seat")&&t.push(Number(a.anchorId.slice(4))));s||(t.length=0)}Wd(e,n,t),yd(r,i,e.street==="idle"?[]:e.activeSeats),Ld(n,r,i);for(const{id:s,brain:a,rig:o,loco:l}of i.actors){if(a.activity==="deal-at-table"){const c=e.street==="flop"||e.street==="turn"||e.street==="river",u=St.poker.flipMs/500+(e.street==="flop"?.3:0)+.25;e.street==="deal"&&e.timer<1.4?o.pose=Math.floor(e.timer*5)%2===0?"deal":"reveal":o.pose=c&&e.timer<u?"reveal":"stand"}else s==="host"&&a.state==="activity"&&a.zone==="lounge"&&(o.pose=r%6<.7?"wave":"sit");Nd(o,l.speed>.5,l.gaitPhase,n,r)}Xd(r,i.lights)}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const co="187",Yd=0,jo=1,Zd=2,or=1,Jd=2,nr=3,ai=0,Kt=1,Rn=2,Ii=0,lr=1,el=2,tl=3,nl=4,$d=5,Ti=100,Kd=101,Qd=102,jd=103,ef=104,tf=200,nf=201,rf=202,sf=203,Lc=204,Ic=205,af=206,of=207,lf=208,cf=209,uf=210,df=211,ff=212,hf=213,pf=214,_a=0,ga=1,va=2,hr=3,xa=4,Sa=5,ya=6,Ma=7,Uc=0,mf=1,_f=2,Pn=0,Dc=1,Nc=2,Fc=3,uo=4,Oc=5,Bc=6,Vc=7,zc=300,Di=301,pr=302,Cs=303,Ps=304,ba=1e3,Cn=1001,Ea=1002,Ft=1003,gf=1004,Ar=1005,$t=1006,Ls=1007,Gn=1008,en=1009,kc=1010,Gc=1011,mr=1012,fo=1013,xn=1014,fn=1015,Sn=1016,ho=1017,po=1018,Ni=1020,Hc=35902,Wc=35899,Xc=1021,qc=1022,gn=1023,qn=1026,Hn=1027,mo=1028,_o=1029,oi=1030,go=1031,vo=1033,ts=33776,ns=33777,is=33778,rs=33779,wa=35840,Aa=35841,Ta=35842,Ra=35843,Ca=36196,Pa=37492,La=37496,Ia=37488,Ua=37489,cs=37490,Da=37491,Na=37808,Fa=37809,Oa=37810,Ba=37811,Va=37812,za=37813,ka=37814,Ga=37815,Ha=37816,Wa=37817,Xa=37818,qa=37819,Ya=37820,Za=37821,Ja=36492,$a=36494,Ka=36495,Qa=36283,ja=36284,us=36285,eo=36286,vf=3200,to=0,xf=1,kn="",qt="srgb",ds="srgb-linear",fs="linear",ht="srgb",Is=7680,Sf=519,yf=512,Mf=513,bf=514,Yc=515,Ef=516,wf=517,Zc=518,Jc=519,Af=35044,il="300 es",hn=2e3,_r=2001;function Tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){const i=hs("canvas");return i.style.display="block",i}const rl={};function sl(...i){const e="THREE."+i.shift();console.log(e,...i)}function $c(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=$c(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=$c(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ss(...i){const e=i.join(" ");e in rl||(rl[e]=!0,Ge(...i))}function Cf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Pf={[_a]:_a,[va]:ya,[xa]:xa,[hr]:Sa,[ga]:ga,[ya]:va,[Ma]:Ma,[Sa]:hr};class ui{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Us=Math.PI/180,no=180/Math.PI;function zi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Lf(i,e){return(i%e+e)%e}function Ds(i,e,t){return(1-t)*i+t*e}function If(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uf(i,e){if(e.constructor===Float32Array)return i;const t=xo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Df(i,e){if(e.constructor===Float32Array)return i;const t=xo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}class ge{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ki{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[a+0],m=s[a+1],_=s[a+2],x=s[a+3];if(h!==x||l!==d||c!==m||u!==_){let f=l*d+c*m+u*_+h*x;f<0&&(d=-d,m=-m,_=-_,x=-x,f=-f);let p=1-o;if(f<.9995){const y=Math.acos(f),E=Math.sin(y);p=Math.sin(p*y)/E,o=Math.sin(o*y)/E,l=l*p+d*o,c=c*p+m*o,u=u*p+_*o,h=h*p+x*o}else{l=l*p+d*o,c=c*p+m*o,u=u*p+_*o,h=h*p+x*o;const y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],d=s[a+1],m=s[a+2],_=s[a+3];return e[t]=o*_+u*h+l*m-c*d,e[t+1]=l*_+u*d+c*h-o*m,e[t+2]=c*_+u*m+o*d-l*h,e[t+3]=u*_-o*h-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),d=l(n/2),m=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*m*_,this._y=c*m*h-d*u*_,this._z=c*u*_+d*m*h,this._w=c*u*h-d*m*_;break;case"YXZ":this._x=d*u*h+c*m*_,this._y=c*m*h-d*u*_,this._z=c*u*_-d*m*h,this._w=c*u*h+d*m*_;break;case"ZXY":this._x=d*u*h-c*m*_,this._y=c*m*h+d*u*_,this._z=c*u*_+d*m*h,this._w=c*u*h-d*m*_;break;case"ZYX":this._x=d*u*h-c*m*_,this._y=c*m*h+d*u*_,this._z=c*u*_-d*m*h,this._w=c*u*h+d*m*_;break;case"YZX":this._x=d*u*h+c*m*_,this._y=c*m*h+d*u*_,this._z=c*u*_-d*m*h,this._w=c*u*h-d*m*_;break;case"XZY":this._x=d*u*h-c*m*_,this._y=c*m*h-d*u*_,this._z=c*u*_+d*m*h,this._w=c*u*h+d*m*_;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>h){const m=2*Math.sqrt(1+n-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-n-h);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ns.copy(this).projectOnVector(e),this.sub(Ns)}reflect(e){return this.sub(Ns.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ns=new F,al=new ki;class Ze{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],m=n[5],_=n[8],x=r[0],f=r[3],p=r[6],y=r[1],E=r[4],S=r[7],T=r[2],A=r[5],v=r[8];return s[0]=a*x+o*y+l*T,s[3]=a*f+o*E+l*A,s[6]=a*p+o*S+l*v,s[1]=c*x+u*y+h*T,s[4]=c*f+u*E+h*A,s[7]=c*p+u*S+h*v,s[2]=d*x+m*y+_*T,s[5]=d*f+m*E+_*A,s[8]=d*p+m*S+_*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,m=c*s-a*l,_=t*h+n*d+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(o*n-r*a)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fs.makeScale(e,t)),this}rotate(e){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fs.makeRotation(-e)),this}translate(e,t){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fs=new Ze,ol=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nf(){const i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ht&&(r.r=Ln(r.r),r.g=Ln(r.g),r.b=Ln(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(r.r=Ui(r.r),r.g=Ui(r.g),r.b=Ui(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kn?fs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:e,whitePoint:n,transfer:fs,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}const st=Nf();function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ui(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let pi;class Ff{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pi===void 0&&(pi=hs("canvas")),pi.width=e.width,pi.height=e.height;const r=pi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=pi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ln(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ln(t[n]/255)*255):t[n]=Ln(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Of=0;class So{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Os(r[a].image)):s.push(Os(r[a]))}else s=Os(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Os(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ff.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Bf=0;const Bs=new F;class Gt extends ui{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=Cn,r=Cn,s=$t,a=Gn,o=gn,l=en,c=Gt.DEFAULT_ANISOTROPY,u=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=zi(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bs).x}get height(){return this.source.getSize(Bs).y}get depth(){return this.source.getSize(Bs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ba:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ba:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=zc;Gt.DEFAULT_ANISOTROPY=1;class bt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],_=l[9],x=l[2],f=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(_-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(_+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,S=(m+1)/2,T=(p+1)/2,A=(u+d)/4,v=(h+x)/4,w=(_+f)/4;return E>S&&E>T?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=A/n,s=v/n):S>T?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=A/r,s=w/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=v/s,r=w/s),this.set(n,r,s,t),this}let y=Math.sqrt((f-_)*(f-_)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(f-_)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vf extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Gt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new So(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends Vf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kc extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zf extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ct{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,c,u,h,d,m,_,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,d,m,_,x,f)}set(e,t,n,r,s,a,o,l,c,u,h,d,m,_,x,f){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=m,p[7]=_,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/mi.setFromMatrixColumn(e,0).length(),s=1/mi.setFromMatrixColumn(e,1).length(),a=1/mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*u,m=a*h,_=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+_*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=_+m*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,m=l*h,_=c*u,x=c*h;t[0]=d+x*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-_,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,m=l*h,_=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,m=a*h,_=o*u,x=o*h;t[0]=l*u,t[4]=_*c-m,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,m=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=_*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+_,t[10]=d-x*h}else if(e.order==="XZY"){const d=a*l,m=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=m*h-_,t[2]=_*h-m,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kf,e,Gf)}lookAt(e,t,n){const r=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Nn.crossVectors(n,Qt),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Nn.crossVectors(n,Qt)),Nn.normalize(),Tr.crossVectors(Qt,Nn),r[0]=Nn.x,r[4]=Tr.x,r[8]=Qt.x,r[1]=Nn.y,r[5]=Tr.y,r[9]=Qt.y,r[2]=Nn.z,r[6]=Tr.z,r[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],m=n[13],_=n[2],x=n[6],f=n[10],p=n[14],y=n[3],E=n[7],S=n[11],T=n[15],A=r[0],v=r[4],w=r[8],z=r[12],P=r[1],R=r[5],I=r[9],Z=r[13],L=r[2],H=r[6],te=r[10],G=r[14],W=r[3],D=r[7],K=r[11],oe=r[15];return s[0]=a*A+o*P+l*L+c*W,s[4]=a*v+o*R+l*H+c*D,s[8]=a*w+o*I+l*te+c*K,s[12]=a*z+o*Z+l*G+c*oe,s[1]=u*A+h*P+d*L+m*W,s[5]=u*v+h*R+d*H+m*D,s[9]=u*w+h*I+d*te+m*K,s[13]=u*z+h*Z+d*G+m*oe,s[2]=_*A+x*P+f*L+p*W,s[6]=_*v+x*R+f*H+p*D,s[10]=_*w+x*I+f*te+p*K,s[14]=_*z+x*Z+f*G+p*oe,s[3]=y*A+E*P+S*L+T*W,s[7]=y*v+E*R+S*H+T*D,s[11]=y*w+E*I+S*te+T*K,s[15]=y*z+E*Z+S*G+T*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],m=e[14],_=e[3],x=e[7],f=e[11],p=e[15],y=l*m-c*d,E=o*m-c*h,S=o*d-l*h,T=a*m-c*u,A=a*d-l*u,v=a*h-o*u;return t*(x*y-f*E+p*S)-n*(_*y-f*T+p*A)+r*(_*E-x*T+p*v)-s*(_*S-x*A+f*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],m=e[11],_=e[12],x=e[13],f=e[14],p=e[15],y=t*o-n*a,E=t*l-r*a,S=t*c-s*a,T=n*l-r*o,A=n*c-s*o,v=r*c-s*l,w=u*x-h*_,z=u*f-d*_,P=u*p-m*_,R=h*f-d*x,I=h*p-m*x,Z=d*p-m*f,L=y*Z-E*I+S*R+T*P-A*z+v*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/L;return e[0]=(o*Z-l*I+c*R)*H,e[1]=(r*I-n*Z-s*R)*H,e[2]=(x*v-f*A+p*T)*H,e[3]=(d*A-h*v-m*T)*H,e[4]=(l*P-a*Z-c*z)*H,e[5]=(t*Z-r*P+s*z)*H,e[6]=(f*S-_*v-p*E)*H,e[7]=(u*v-d*S+m*E)*H,e[8]=(a*I-o*P+c*w)*H,e[9]=(n*P-t*I-s*w)*H,e[10]=(_*A-x*S+p*y)*H,e[11]=(h*S-u*A-m*y)*H,e[12]=(o*z-a*R-l*w)*H,e[13]=(t*R-n*z+r*w)*H,e[14]=(x*E-_*T-f*y)*H,e[15]=(u*T-h*E+d*y)*H,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,m=s*u,_=s*h,x=a*u,f=a*h,p=o*h,y=l*c,E=l*u,S=l*h,T=n.x,A=n.y,v=n.z;return r[0]=(1-(x+p))*T,r[1]=(m+S)*T,r[2]=(_-E)*T,r[3]=0,r[4]=(m-S)*A,r[5]=(1-(d+p))*A,r[6]=(f+y)*A,r[7]=0,r[8]=(_+E)*v,r[9]=(f-y)*v,r[10]=(1-(d+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=mi.set(r[0],r[1],r[2]).length();const o=mi.set(r[4],r[5],r[6]).length(),l=mi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),on.copy(this);const c=1/a,u=1/o,h=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,t.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=hn,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),m=(n+r)/(n-r);let _,x;if(l)_=s/(a-s),x=a*s/(a-s);else if(o===hn)_=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===_r)_=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=hn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),m=-(n+r)/(n-r);let _,x;if(l)_=1/(a-s),x=a/(a-s);else if(o===hn)_=-2/(a-s),x=-(a+s)/(a-s);else if(o===_r)_=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const mi=new F,on=new ct,kf=new F(0,0,0),Gf=new F(1,1,1),Nn=new F,Tr=new F,Qt=new F,cl=new ct,ul=new ki;class Yn{constructor(e=0,t=0,n=0,r=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ul.setFromEuler(this),this.setFromQuaternion(ul,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Qc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hf=0;const dl=new F,_i=new ki,bn=new ct,Rr=new F,Xi=new F,Wf=new F,Xf=new ki,fl=new F(1,0,0),hl=new F(0,1,0),pl=new F(0,0,1),ml={type:"added"},qf={type:"removed"},gi={type:"childadded",child:null},Vs={type:"childremoved",child:null};class At extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new F,t=new Yn,n=new ki,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new Ze}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(fl,e)}rotateY(e){return this.rotateOnAxis(hl,e)}rotateZ(e){return this.rotateOnAxis(pl,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fl,e)}translateY(e){return this.translateOnAxis(hl,e)}translateZ(e){return this.translateOnAxis(pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Xi,Rr,this.up):bn.lookAt(Rr,Xi,this.up),this.quaternion.setFromRotationMatrix(bn),r&&(bn.extractRotation(r.matrixWorld),_i.setFromRotationMatrix(bn),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ml),gi.child=e,this.dispatchEvent(gi),gi.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qf),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ml),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,e,Wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,Xf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}At.DEFAULT_UP=new F(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class sn extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yf={type:"move"};class zs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const f=t.getJointPose(x,n),p=this._getHandJoint(c,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yf)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function ks(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class tt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=st.workingColorSpace){if(e=Lf(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ks(a,s,e+1/3),this.g=ks(a,s,e),this.b=ks(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=qt){function n(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){const n=jc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return st.workingToColorSpace(kt.copy(this),e),Math.round(nt(kt.r*255,0,255))*65536+Math.round(nt(kt.g*255,0,255))*256+Math.round(nt(kt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(kt.copy(this),t);const n=kt.r,r=kt.g,s=kt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=qt){st.workingToColorSpace(kt.copy(this),e);const t=kt.r,n=kt.g,r=kt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Cr);const n=Ds(Fn.h,Cr.h,t),r=Ds(Fn.s,Cr.s,t),s=Ds(Fn.l,Cr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new tt;tt.NAMES=jc;class Zf extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ln=new F,En=new F,Gs=new F,wn=new F,vi=new F,xi=new F,_l=new F,Hs=new F,Ws=new F,Xs=new F,qs=new bt,Ys=new bt,Zs=new bt;class dn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ln.subVectors(e,t),r.cross(ln);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ln.subVectors(r,t),En.subVectors(n,t),Gs.subVectors(e,t);const a=ln.dot(ln),o=ln.dot(En),l=ln.dot(Gs),c=En.dot(En),u=En.dot(Gs),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,m=(c*l-o*u)*d,_=(a*u-o*l)*d;return s.set(1-m-_,_,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return qs.setScalar(0),Ys.setScalar(0),Zs.setScalar(0),qs.fromBufferAttribute(e,t),Ys.fromBufferAttribute(e,n),Zs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(qs,s.x),a.addScaledVector(Ys,s.y),a.addScaledVector(Zs,s.z),a}static isFrontFacing(e,t,n,r){return ln.subVectors(n,t),En.subVectors(e,t),ln.cross(En).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),En.subVectors(this.a,this.b),ln.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;vi.subVectors(r,n),xi.subVectors(s,n),Hs.subVectors(e,n);const l=vi.dot(Hs),c=xi.dot(Hs);if(l<=0&&c<=0)return t.copy(n);Ws.subVectors(e,r);const u=vi.dot(Ws),h=xi.dot(Ws);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(vi,a);Xs.subVectors(e,s);const m=vi.dot(Xs),_=xi.dot(Xs);if(_>=0&&m<=_)return t.copy(s);const x=m*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(xi,o);const f=u*_-m*h;if(f<=0&&h-u>=0&&m-_>=0)return _l.subVectors(s,r),o=(h-u)/(h-u+(m-_)),t.copy(r).addScaledVector(_l,o);const p=1/(f+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(vi,a).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class di{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(s,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qi),Lr.subVectors(this.max,qi),Si.subVectors(e.a,qi),yi.subVectors(e.b,qi),Mi.subVectors(e.c,qi),On.subVectors(yi,Si),Bn.subVectors(Mi,yi),jn.subVectors(Si,Mi);let t=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-jn.z,jn.y,On.z,0,-On.x,Bn.z,0,-Bn.x,jn.z,0,-jn.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-jn.y,jn.x,0];return!Js(t,Si,yi,Mi,Lr)||(t=[1,0,0,0,1,0,0,0,1],!Js(t,Si,yi,Mi,Lr))?!1:(Ir.crossVectors(On,Bn),t=[Ir.x,Ir.y,Ir.z],Js(t,Si,yi,Mi,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const An=[new F,new F,new F,new F,new F,new F,new F,new F],cn=new F,Pr=new di,Si=new F,yi=new F,Mi=new F,On=new F,Bn=new F,jn=new F,qi=new F,Lr=new F,Ir=new F,ei=new F;function Js(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ei.fromArray(i,s);const o=r.x*Math.abs(ei.x)+r.y*Math.abs(ei.y)+r.z*Math.abs(ei.z),l=e.dot(ei),c=t.dot(ei),u=n.dot(ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const wt=new F,Ur=new ge;let Jf=0;class Xn extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Af,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?xo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Df(e,this.array)}}class eu extends Xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class tu extends Xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ut extends Xn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const $f=new di,Yi=new F,$s=new F;class fi{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$f.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yi.subVectors(e,this.center);const t=Yi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Yi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($s.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yi.copy(e.center).add($s)),this.expandByPoint(Yi.copy(e.center).sub($s))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Kf=0;const tn=new ct,Ks=new At,bi=new F,jt=new di,Zi=new di,Dt=new F;class Ct extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tf(e)?tu:eu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Ks.lookAt(e),Ks.updateMatrix(),this.applyMatrix4(Ks.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];jt.setFromBufferAttribute(s),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(jt.min,Zi.min),jt.expandByPoint(Dt),Dt.addVectors(jt.max,Zi.max),jt.expandByPoint(Dt)):(jt.expandByPoint(Zi.min),jt.expandByPoint(Zi.max))}jt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Dt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Dt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Dt.fromBufferAttribute(o,c),l&&(bi.fromBufferAttribute(e,c),Dt.add(bi)),r=Math.max(r,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new F,l[z]=new F;const u=new F,h=new F,d=new F,m=new ge,_=new ge,x=new ge,f=new F,p=new F;function y(z,P,R){c[z]=c[P]=c[R]=1,u.fromBufferAttribute(n,z),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),m.fromBufferAttribute(s,z),_.fromBufferAttribute(s,P),x.fromBufferAttribute(s,R),h.sub(u),d.sub(u),_.sub(m),x.sub(m);const I=1/(_.x*x.y-x.x*_.y);isFinite(I)&&(f.copy(h).multiplyScalar(x.y).addScaledVector(d,-_.y).multiplyScalar(I),p.copy(d).multiplyScalar(_.x).addScaledVector(h,-x.x).multiplyScalar(I),o[z].add(f),o[P].add(f),o[R].add(f),l[z].add(p),l[P].add(p),l[R].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let z=0,P=E.length;z<P;++z){const R=E[z],I=R.start,Z=R.count;for(let L=I,H=I+Z;L<H;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new F,T=new F,A=new F,v=new F;function w(z){A.fromBufferAttribute(r,z),v.copy(A);const P=o[z];S.copy(P),S.sub(A.multiplyScalar(A.dot(P))).normalize(),T.crossVectors(v,P);const I=T.dot(l[z])<0?-1:1;a.setXYZW(z,S.x,S.y,S.z,I)}for(let z=0,P=n.count;z<P;++z)c[z]&&w(z);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let d=0,m=e.count;d<m;d+=3){const _=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let m=0,_=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let p=0;p<u;p++)d[_++]=c[m++]}return new Xn(d,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],m=e(d,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qs=new F,Qf=new F,jf=new Ze;class zn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Qs.subVectors(n,t).cross(Qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Qs),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||jf.getNormalMatrix(e),r=this.coplanarPoint(Qs).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let eh=0;class hi extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=lr,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Ic,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Tn=new F,js=new F,Dr=new F,Nr=new F;class yo{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){js.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),Nr.copy(this.origin).sub(js);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Dr),o=Nr.dot(this.direction),l=-Nr.dot(Dr),c=Nr.lengthSq(),u=Math.abs(1-a*a);let h,d,m,_;if(u>0)if(h=a*l-o,d=a*o-l,_=s*u,h>=0)if(d>=-_)if(d<=_){const x=1/u;h*=x,d*=x,m=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(js).addScaledVector(Dr,d),m}intersectSphere(e,t){if(e.radius<0)return null;Tn.subVectors(e.center,this.origin);const n=Tn.dot(this.direction),r=Tn.dot(Tn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,m=e.z-a.z,_=t.x-a.x,x=t.y-a.y,f=t.z-a.z,p=n.x-a.x,y=n.y-a.y,E=n.z-a.z,S=Math.abs(l),T=Math.abs(c),A=Math.abs(u);let v,w,z,P,R,I,Z,L,H,te,G,W;if(S>=T&&S>=A?(z=l,I=h,H=_,W=p,l>=0?(v=c,w=u,P=d,R=m,Z=x,L=f,te=y,G=E):(v=u,w=c,P=m,R=d,Z=f,L=x,te=E,G=y)):T>=A?(z=c,I=d,H=x,W=y,c>=0?(v=u,w=l,P=m,R=h,Z=f,L=_,te=E,G=p):(v=l,w=u,P=h,R=m,Z=_,L=f,te=p,G=E)):(z=u,I=m,H=f,W=E,u>=0?(v=l,w=c,P=h,R=d,Z=_,L=x,te=p,G=y):(v=c,w=l,P=d,R=h,Z=x,L=_,te=y,G=p)),z===0)return null;const D=v/z,K=w/z,oe=1/z,fe=P-D*I,Ie=R-K*I,ne=Z-D*H,ve=L-K*H,Re=te-D*W,Fe=G-K*W,ye=Re*ve-Fe*ne,Oe=fe*Fe-Ie*Re,dt=ne*Ie-ve*fe;if(r){if(ye<0||Oe<0||dt<0)return null}else if((ye<0||Oe<0||dt<0)&&(ye>0||Oe>0||dt>0))return null;const Ve=ye+Oe+dt;if(Ve===0)return null;const Xe=oe*(ye*I+Oe*H+dt*W);return(Ve>0?Xe<0:Xe>0)?null:this.at(Xe/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nu extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gl=new ct,ti=new yo,Fr=new fi,vl=new F,Or=new F,Br=new F,Vr=new F,ea=new F,zr=new F,xl=new F,kr=new F;class Ot extends At{constructor(e=new Ct,t=new nu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){zr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(ea.fromBufferAttribute(h,e),a?zr.addScaledVector(ea,u):zr.addScaledVector(ea.sub(t),u))}t.add(zr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(s),ti.copy(e.ray).recast(e.near),!(Fr.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Fr,vl)===null||ti.origin.distanceToSquared(vl)>(e.far-e.near)**2))&&(gl.copy(s).invert(),ti.copy(e.ray).applyMatrix4(gl),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ti)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){const f=d[_],p=a[f.materialIndex],y=Math.max(f.start,m.start),E=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let S=y,T=E;S<T;S+=3){const A=o.getX(S),v=o.getX(S+1),w=o.getX(S+2);r=Gr(this,p,e,n,c,u,h,A,v,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let f=_,p=x;f<p;f+=3){const y=o.getX(f),E=o.getX(f+1),S=o.getX(f+2);r=Gr(this,a,e,n,c,u,h,y,E,S),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){const f=d[_],p=a[f.materialIndex],y=Math.max(f.start,m.start),E=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let S=y,T=E;S<T;S+=3){const A=S,v=S+1,w=S+2;r=Gr(this,p,e,n,c,u,h,A,v,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=_,p=x;f<p;f+=3){const y=f,E=f+1,S=f+2;r=Gr(this,a,e,n,c,u,h,y,E,S),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}}function th(i,e,t,n,r,s,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===ai,o),l===null)return null;kr.copy(o),kr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(kr);return c<t.near||c>t.far?null:{distance:c,point:kr.clone(),object:i}}function Gr(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Or),i.getVertexPosition(l,Br),i.getVertexPosition(c,Vr);const u=th(i,e,t,n,Or,Br,Vr,xl);if(u){const h=new F;dn.getBarycoord(xl,Or,Br,Vr,h),r&&(u.uv=dn.getInterpolatedAttribute(r,o,l,c,h,new ge)),s&&(u.uv1=dn.getInterpolatedAttribute(s,o,l,c,h,new ge)),a&&(u.normal=dn.getInterpolatedAttribute(a,o,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};dn.getNormal(Or,Br,Vr,d.normal),u.face=d,u.barycoord=h}return u}class iu extends Gt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Ft,u=Ft,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sl extends Xn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ei=new ct,yl=new ct,Hr=[],Ml=new di,nh=new ct,Ji=new Ot,$i=new fi;class ta extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,nh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ei),Ml.copy(e.boundingBox).applyMatrix4(Ei),this.boundingBox.union(Ml)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ei),$i.copy(e.boundingSphere).applyMatrix4(Ei),this.boundingSphere.union($i)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$i.copy(this.boundingSphere),$i.applyMatrix4(n),e.ray.intersectsSphere($i)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ei),yl.multiplyMatrices(n,Ei),Ji.matrixWorld=yl,Ji.raycast(e,Hr);for(let a=0,o=Hr.length;a<o;a++){const l=Hr[a];l.instanceId=s,l.object=this,t.push(l)}Hr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new iu(new Float32Array(r*this.count),r,this.count,mo,fn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ni=new fi,ih=new ge(.5,.5),Wr=new F;class gr{constructor(e=new zn,t=new zn,n=new zn,r=new zn,s=new zn,a=new zn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],m=s[7],_=s[8],x=s[9],f=s[10],p=s[11],y=s[12],E=s[13],S=s[14],T=s[15];if(r[0].setComponents(c-a,m-u,p-_,T-y).normalize(),r[1].setComponents(c+a,m+u,p+_,T+y).normalize(),r[2].setComponents(c+o,m+h,p+x,T+E).normalize(),r[3].setComponents(c-o,m-h,p-x,T-E).normalize(),n)r[4].setComponents(l,d,f,S).normalize(),r[5].setComponents(c-l,m-d,p-f,T-S).normalize();else if(r[4].setComponents(c-l,m-d,p-f,T-S).normalize(),t===hn)r[5].setComponents(c+l,m+d,p+f,T+S).normalize();else if(t===_r)r[5].setComponents(l,d,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(e){ni.center.set(0,0,0);const t=ih.distanceTo(e.center);return ni.radius=.7071067811865476+t,ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Wr.x=r.normal.x>0?e.max.x:e.min.x,Wr.y=r.normal.y>0?e.max.y:e.min.y,Wr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bl=new ct;class Mo{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];bl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new gr),n[r].setFromProjectionMatrix(bl,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Mo().copy(this)}}class ru extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ps=new F,ms=new F,El=new ct,Ki=new yo,Xr=new fi,na=new F,wl=new F;class rh extends At{constructor(e=new Ct,t=new ru){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ps.fromBufferAttribute(t,r-1),ms.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ps.distanceTo(ms);e.setAttribute("lineDistance",new ut(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),Xr.radius+=s,e.ray.intersectsSphere(Xr)===!1)return;El.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(El);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const m=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let x=m,f=_-1;x<f;x+=c){const p=u.getX(x),y=u.getX(x+1),E=qr(this,e,Ki,l,p,y,x);E&&t.push(E)}if(this.isLineLoop){const x=u.getX(_-1),f=u.getX(m),p=qr(this,e,Ki,l,x,f,_-1);p&&t.push(p)}}else{const m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let x=m,f=_-1;x<f;x+=c){const p=qr(this,e,Ki,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=qr(this,e,Ki,l,_-1,m,_-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function qr(i,e,t,n,r,s,a){const o=i.geometry.attributes.position;if(ps.fromBufferAttribute(o,r),ms.fromBufferAttribute(o,s),t.distanceSqToSegment(ps,ms,na,wl)>n)return;na.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(na);if(!(c<e.near||c>e.far))return{distance:c,point:wl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Al=new F,Tl=new F;class sh extends rh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Al.fromBufferAttribute(t,r),Tl.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Al.distanceTo(Tl);e.setAttribute("lineDistance",new ut(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class io extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Rl=new ct,ro=new yo,Yr=new fi,Zr=new F;class Cl extends At{constructor(e=new Ct,t=new io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),Yr.radius+=s,e.ray.intersectsSphere(Yr)===!1)return;Rl.copy(r).invert(),ro.copy(e.ray).applyMatrix4(Rl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=d,x=m;_<x;_++){const f=c.getX(_);Zr.fromBufferAttribute(h,f),Pl(Zr,f,l,r,e,t,this)}}else{const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=d,x=m;_<x;_++)Zr.fromBufferAttribute(h,_),Pl(Zr,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Pl(i,e,t,n,r,s,a){const o=ro.distanceSqToPoint(i);if(o<t){const l=new F;ro.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class su extends Gt{constructor(e=[],t=Di,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bo extends Gt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fi extends Gt{constructor(e,t,n=xn,r,s,a,o=Ft,l=Ft,c,u=qn,h=1){if(u!==qn&&u!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new So(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class au extends Fi{constructor(e,t=xn,n=Di,r,s,a=Ft,o=Ft,l,c=qn){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ou extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Jn extends Ct{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,m=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function _(x,f,p,y,E,S,T,A,v,w,z){const P=S/v,R=T/w,I=S/2,Z=T/2,L=A/2,H=v+1,te=w+1;let G=0,W=0;const D=new F;for(let K=0;K<te;K++){const oe=K*R-Z;for(let fe=0;fe<H;fe++){const Ie=fe*P-I;D[x]=Ie*y,D[f]=oe*E,D[p]=L,c.push(D.x,D.y,D.z),D[x]=0,D[f]=0,D[p]=A>0?1:-1,u.push(D.x,D.y,D.z),h.push(fe/v),h.push(1-K/w),G+=1}}for(let K=0;K<w;K++)for(let oe=0;oe<v;oe++){const fe=d+oe+H*K,Ie=d+oe+H*(K+1),ne=d+(oe+1)+H*(K+1),ve=d+(oe+1)+H*K;l.push(fe,Ie,ve),l.push(Ie,ne,ve),W+=6}o.addGroup(m,W,z),m+=W,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Rt extends Ct{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],m=[];let _=0;const x=[],f=n/2;let p=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(m,2));function y(){const S=new F,T=new F;let A=0;const v=(t-e)/n;for(let w=0;w<=s;w++){const z=[],P=w/s,R=P*(t-e)+e;for(let I=0;I<=r;I++){const Z=I/r,L=Z*l+o,H=Math.sin(L),te=Math.cos(L);T.x=R*H,T.y=-P*n+f,T.z=R*te,h.push(T.x,T.y,T.z),S.set(H,v,te).normalize(),d.push(S.x,S.y,S.z),m.push(Z,1-P),z.push(_++)}x.push(z)}for(let w=0;w<r;w++)for(let z=0;z<s;z++){const P=x[z][w],R=x[z+1][w],I=x[z+1][w+1],Z=x[z][w+1];(e>0||z!==0)&&(u.push(P,R,Z),A+=3),(t>0||z!==s-1)&&(u.push(R,I,Z),A+=3)}c.addGroup(p,A,0),p+=A}function E(S){const T=_,A=new ge,v=new F;let w=0;const z=S===!0?e:t,P=S===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,f*P,0),d.push(0,P,0),m.push(.5,.5),_++;const R=_;for(let I=0;I<=r;I++){const L=I/r*l+o,H=Math.cos(L),te=Math.sin(L);v.x=z*te,v.y=f*P,v.z=z*H,h.push(v.x,v.y,v.z),d.push(0,P,0),A.x=H*.5+.5,A.y=te*.5*P+.5,m.push(A.x,A.y),_++}for(let I=0;I<r;I++){const Z=T+I,L=R+I;S===!0?u.push(L,L+1,Z):u.push(L+1,L,Z),w+=3}c.addGroup(p,w,S===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],d=n[r+1]-u,m=(a-u)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ge:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,r=[],s=[],a=[],o=new F,l=new ct;for(let m=0;m<=e;m++){const _=m/e;r[m]=this.getTangentAt(_,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(nt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(nt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],m*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Eo extends yn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*u-m*h+this.aX,c=d*h+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ah extends Eo{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function wo(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let d=(a-s)/c-(o-s)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,m*=u,r(a,o,d,m)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const Ll=new F,Il=new F,ia=new wo,ra=new wo,sa=new wo;class lu extends yn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Il.subVectors(r[0],r[1]).add(r[0]),c=Il);const h=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Ll.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ll),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(d),m),f=Math.pow(d.distanceToSquared(u),m);x<1e-4&&(x=1),_<1e-4&&(_=x),f<1e-4&&(f=x),ia.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,x,f),ra.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,x,f),sa.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,x,f)}else this.curveType==="catmullrom"&&(ia.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ra.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),sa.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ia.calc(l),ra.calc(l),sa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ul(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function oh(i,e){const t=1-i;return t*t*e}function lh(i,e){return 2*(1-i)*i*e}function ch(i,e){return i*i*e}function cr(i,e,t,n){return oh(i,e)+lh(i,t)+ch(i,n)}function uh(i,e){const t=1-i;return t*t*t*e}function dh(i,e){const t=1-i;return 3*t*t*i*e}function fh(i,e){return 3*(1-i)*i*i*e}function hh(i,e){return i*i*i*e}function ur(i,e,t,n,r){return uh(i,e)+dh(i,t)+fh(i,n)+hh(i,r)}class cu extends yn{constructor(e=new ge,t=new ge,n=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ge){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,r.x,s.x,a.x,o.x),ur(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ph extends yn{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,r.x,s.x,a.x,o.x),ur(e,r.y,s.y,a.y,o.y),ur(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uu extends yn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mh extends yn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class du extends yn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(cr(e,r.x,s.x,a.x),cr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fu extends yn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(cr(e,r.x,s.x,a.x),cr(e,r.y,s.y,a.y),cr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hu extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(Ul(o,l.x,c.x,u.x,h.x),Ul(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ge().fromArray(r))}return this}}var _s=Object.freeze({__proto__:null,ArcCurve:ah,CatmullRomCurve3:lu,CubicBezierCurve:cu,CubicBezierCurve3:ph,EllipseCurve:Eo,LineCurve:uu,LineCurve3:mh,QuadraticBezierCurve:du,QuadraticBezierCurve3:fu,SplineCurve:hu});class _h extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _s[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new _s[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Dl extends _h{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new uu(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new du(this.currentPoint.clone(),new ge(e,t),new ge(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){const o=new cu(this.currentPoint.clone(),new ge(e,t),new ge(n,r),new ge(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new hu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){const c=new Eo(e,t,n,r,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class vs extends Dl{constructor(e){super(e),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Dl().fromJSON(r))}return this}}function gh(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=pu(i,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Mh(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let d=t;d<r;d+=t){const m=i[d],_=i[d+1];m<o&&(o=m),_<l&&(l=_),m>u&&(u=m),_>h&&(h=_)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return vr(s,a,t,o,l,c,0),a}function pu(i,e,t,n,r){let s;if(r===Uh(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Nl(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Nl(a/n|0,i[a],i[a+1],s);return s&&Oi(s,s.next)&&(Sr(s),s=s.next),s}function li(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Oi(t,t.next)||yt(t.prev,t,t.next)===0)){if(Sr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Th(i,n,r,s);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?xh(i,n,r,s):vh(i)){e.push(l.i,i.i,c.i),Sr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Sh(li(i),e),vr(i,e,t,n,r,s,2)):a===2&&yh(i,e,t,n,r,s):vr(li(i),e,t,n,r,s,1);break}}}function vh(i){const e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;const r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,s,a),h=Math.min(o,l,c),d=Math.max(r,s,a),m=Math.max(o,l,c);let _=n.next;for(;_!==e;){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=m&&ir(r,o,s,l,a,c,_.x,_.y)&&yt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function xh(i,e,t,n){const r=i.prev,s=i,a=i.next;if(yt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,d=a.y,m=Math.min(o,l,c),_=Math.min(u,h,d),x=Math.max(o,l,c),f=Math.max(u,h,d),p=so(m,_,e,t,n),y=so(x,f,e,t,n);let E=i.prevZ,S=i.nextZ;for(;E&&E.z>=p&&S&&S.z<=y;){if(E.x>=m&&E.x<=x&&E.y>=_&&E.y<=f&&E!==r&&E!==a&&ir(o,u,l,h,c,d,E.x,E.y)&&yt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=m&&S.x<=x&&S.y>=_&&S.y<=f&&S!==r&&S!==a&&ir(o,u,l,h,c,d,S.x,S.y)&&yt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=p;){if(E.x>=m&&E.x<=x&&E.y>=_&&E.y<=f&&E!==r&&E!==a&&ir(o,u,l,h,c,d,E.x,E.y)&&yt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=y;){if(S.x>=m&&S.x<=x&&S.y>=_&&S.y<=f&&S!==r&&S!==a&&ir(o,u,l,h,c,d,S.x,S.y)&&yt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Sh(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Oi(n,r)&&_u(n,t,t.next,r)&&xr(n,r)&&xr(r,n)&&(e.push(n.i,t.i,r.i),Sr(t),Sr(t.next),t=i=r),t=t.next}while(t!==i);return li(t)}function yh(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ph(a,o)){let l=gu(a,o);a=li(a,a.next),l=li(l,l.next),vr(a,e,t,n,r,s,0),vr(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Mh(i,e,t,n){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=pu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Ch(c))}r.sort(bh);for(let s=0;s<r.length;s++)t=Eh(r[s],t);return t}function bh(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Eh(i,e){const t=wh(i,e);if(!t)return e;const n=gu(t,i);return li(n,n.next),li(t,t.next)}function wh(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,a;if(Oi(i,t))return t;do{if(Oi(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&mu(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);xr(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Ah(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Ah(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function Th(i,e,t,n){let r=i;do r.z===0&&(r.z=so(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Rh(r)}function Rh(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function so(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ch(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function mu(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function ir(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&mu(i,e,t,n,r,s,a,o)}function Ph(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Lh(i,e)&&(xr(i,e)&&xr(e,i)&&Ih(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||Oi(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Oi(i,e){return i.x===e.x&&i.y===e.y}function _u(i,e,t,n){const r=$r(yt(i,e,t)),s=$r(yt(i,e,n)),a=$r(yt(t,n,i)),o=$r(yt(t,n,e));return!!(r!==s&&a!==o||r===0&&Jr(i,t,e)||s===0&&Jr(i,n,e)||a===0&&Jr(t,i,n)||o===0&&Jr(t,e,n))}function Jr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $r(i){return i>0?1:i<0?-1:0}function Lh(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_u(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xr(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function Ih(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gu(i,e){const t=ao(i.i,i.x,i.y),n=ao(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Nl(i,e,t,n){const r=ao(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ao(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uh(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class Dh{static triangulate(e,t,n=2){return gh(e,t,n)}}class Pi{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Pi.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Fl(e),Ol(n,e);let a=e.length;t.forEach(Fl);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Ol(n,t[l]);const o=Dh.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Fl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ol(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ao extends Ct{constructor(e=new vs([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ut(r,3)),this.setAttribute("uv",new ut(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Nh;let E,S=!1,T,A,v,w;if(p){E=p.getSpacedPoints(u),S=!0,d=!1;const le=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(u,le),A=new F,v=new F,w=new F}d||(f=0,m=0,_=0,x=0);const z=o.extractPoints(c);let P=z.shape;const R=z.holes;if(!Pi.isClockWise(P)){P=P.reverse();for(let le=0,he=R.length;le<he;le++){const me=R[le];Pi.isClockWise(me)&&(R[le]=me.reverse())}}function Z(le){const me=10000000000000001e-36;let Ee=le[0];for(let Me=1;Me<=le.length;Me++){const He=Me%le.length,Ue=le[He],Ye=Ue.x-Ee.x,We=Ue.y-Ee.y,et=Ye*Ye+We*We,B=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Ee.x),Math.abs(Ee.y)),Mt=me*B*B;if(et<=Mt){le.splice(He,1),Me--;continue}Ee=Ue}}Z(P),R.forEach(Z);const L=R.length,H=P;for(let le=0;le<L;le++){const he=R[le];P=P.concat(he)}function te(le,he,me){return he||ot("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(he,me)}const G=P.length;function W(le,he,me){let Ee,Me,He;const Ue=le.x-he.x,Ye=le.y-he.y,We=me.x-le.x,et=me.y-le.y,B=Ue*Ue+Ye*Ye,Mt=Ue*et-Ye*We;if(Math.abs(Mt)>Number.EPSILON){const Ke=Math.sqrt(B),ce=Math.sqrt(We*We+et*et),J=he.x-Ye/Ke,Y=he.y+Ue/Ke,N=me.x-et/ce,k=me.y+We/ce,M=((N-J)*et-(k-Y)*We)/(Ue*et-Ye*We);Ee=J+Ue*M-le.x,Me=Y+Ye*M-le.y;const g=Ee*Ee+Me*Me;if(g<=2)return new ge(Ee,Me);He=Math.sqrt(g/2)}else{let Ke=!1;Ue>Number.EPSILON?We>Number.EPSILON&&(Ke=!0):Ue<-Number.EPSILON?We<-Number.EPSILON&&(Ke=!0):Math.sign(Ye)===Math.sign(et)&&(Ke=!0),Ke?(Ee=-Ye,Me=Ue,He=Math.sqrt(B)):(Ee=Ue,Me=Ye,He=Math.sqrt(B/2))}return new ge(Ee/He,Me/He)}const D=[];for(let le=0,he=H.length,me=he-1,Ee=le+1;le<he;le++,me++,Ee++)me===he&&(me=0),Ee===he&&(Ee=0),D[le]=W(H[le],H[me],H[Ee]);const K=[];let oe,fe=D.concat();for(let le=0,he=L;le<he;le++){const me=R[le];oe=[];for(let Ee=0,Me=me.length,He=Me-1,Ue=Ee+1;Ee<Me;Ee++,He++,Ue++)He===Me&&(He=0),Ue===Me&&(Ue=0),oe[Ee]=W(me[Ee],me[He],me[Ue]);K.push(oe),fe=fe.concat(oe)}let Ie;if(f===0)Ie=Pi.triangulateShape(H,R);else{const le=[],he=[];for(let me=0;me<f;me++){const Ee=me/f,Me=m*Math.cos(Ee*Math.PI/2),He=_*Math.sin(Ee*Math.PI/2)+x;for(let Ue=0,Ye=H.length;Ue<Ye;Ue++){const We=te(H[Ue],D[Ue],He);Oe(We.x,We.y,-Me),Ee===0&&le.push(We)}for(let Ue=0,Ye=L;Ue<Ye;Ue++){const We=R[Ue];oe=K[Ue];const et=[];for(let B=0,Mt=We.length;B<Mt;B++){const Ke=te(We[B],oe[B],He);Oe(Ke.x,Ke.y,-Me),Ee===0&&et.push(Ke)}Ee===0&&he.push(et)}}Ie=Pi.triangulateShape(le,he)}const ne=Ie.length,ve=_+x;for(let le=0;le<G;le++){const he=d?te(P[le],fe[le],ve):P[le];S?(v.copy(T.normals[0]).multiplyScalar(he.x),A.copy(T.binormals[0]).multiplyScalar(he.y),w.copy(E[0]).add(v).add(A),Oe(w.x,w.y,w.z)):Oe(he.x,he.y,0)}for(let le=1;le<=u;le++)for(let he=0;he<G;he++){const me=d?te(P[he],fe[he],ve):P[he];S?(v.copy(T.normals[le]).multiplyScalar(me.x),A.copy(T.binormals[le]).multiplyScalar(me.y),w.copy(E[le]).add(v).add(A),Oe(w.x,w.y,w.z)):Oe(me.x,me.y,h/u*le)}for(let le=f-1;le>=0;le--){const he=le/f,me=m*Math.cos(he*Math.PI/2),Ee=_*Math.sin(he*Math.PI/2)+x;for(let Me=0,He=H.length;Me<He;Me++){const Ue=te(H[Me],D[Me],Ee);Oe(Ue.x,Ue.y,h+me)}for(let Me=0,He=R.length;Me<He;Me++){const Ue=R[Me];oe=K[Me];for(let Ye=0,We=Ue.length;Ye<We;Ye++){const et=te(Ue[Ye],oe[Ye],Ee);S?Oe(et.x,et.y+E[u-1].y,E[u-1].x+me):Oe(et.x,et.y,h+me)}}}Re(),Fe();function Re(){const le=r.length/3;if(d){let he=0,me=G*he;for(let Ee=0;Ee<ne;Ee++){const Me=Ie[Ee];dt(Me[2]+me,Me[1]+me,Me[0]+me)}he=u+f*2,me=G*he;for(let Ee=0;Ee<ne;Ee++){const Me=Ie[Ee];dt(Me[0]+me,Me[1]+me,Me[2]+me)}}else{for(let he=0;he<ne;he++){const me=Ie[he];dt(me[2],me[1],me[0])}for(let he=0;he<ne;he++){const me=Ie[he];dt(me[0]+G*u,me[1]+G*u,me[2]+G*u)}}n.addGroup(le,r.length/3-le,0)}function Fe(){const le=r.length/3;let he=0;ye(H,he),he+=H.length;for(let me=0,Ee=R.length;me<Ee;me++){const Me=R[me];ye(Me,he),he+=Me.length}n.addGroup(le,r.length/3-le,1)}function ye(le,he){let me=le.length;for(;--me>=0;){const Ee=me;let Me=me-1;Me<0&&(Me=le.length-1);for(let He=0,Ue=u+f*2;He<Ue;He++){const Ye=G*He,We=G*(He+1),et=he+Ee+Ye,B=he+Me+Ye,Mt=he+Me+We,Ke=he+Ee+We;Ve(et,B,Mt,Ke)}}}function Oe(le,he,me){l.push(le),l.push(he),l.push(me)}function dt(le,he,me){Xe(le),Xe(he),Xe(me);const Ee=r.length/3,Me=y.generateTopUV(n,r,Ee-3,Ee-2,Ee-1);Je(Me[0]),Je(Me[1]),Je(Me[2])}function Ve(le,he,me,Ee){Xe(le),Xe(he),Xe(Ee),Xe(he),Xe(me),Xe(Ee);const Me=r.length/3,He=y.generateSideWallUV(n,r,Me-6,Me-3,Me-2,Me-1);Je(He[0]),Je(He[1]),Je(He[3]),Je(He[1]),Je(He[2]),Je(He[3])}function Xe(le){r.push(l[le*3+0]),r.push(l[le*3+1]),r.push(l[le*3+2])}function Je(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Fh(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new _s[r.type]().fromJSON(r)),new Ao(n,e.options)}}const Nh={generateTopUV:function(i,e,t,n,r){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new ge(s,a),new ge(o,l),new ge(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[r*3],m=e[r*3+1],_=e[r*3+2],x=e[s*3],f=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ge(a,1-l),new ge(c,1-h),new ge(d,1-_),new ge(x,1-p)]:[new ge(o,1-l),new ge(u,1-h),new ge(m,1-_),new ge(f,1-p)]}};function Fh(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class xs extends Ct{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=nt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,h=new F,d=new ge,m=new F,_=new F,x=new F;let f=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,m.x=p*1,m.y=-f,m.z=p*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:f=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,m.x=p*1,m.y=-f,m.z=p*0,_.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(_)}for(let y=0;y<=t;y++){const E=n+y*u*r,S=Math.sin(E),T=Math.cos(E);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*S,h.y=e[A].y,h.z=e[A].x*T,a.push(h.x,h.y,h.z),d.x=y/t,d.y=A/(e.length-1),o.push(d.x,d.y);const v=l[3*A+0]*S,w=l[3*A+1],z=l[3*A+0]*T;c.push(v,w,z)}}for(let y=0;y<t;y++)for(let E=0;E<e.length-1;E++){const S=E+y*e.length,T=S,A=S+e.length,v=S+e.length+1,w=S+1;s.push(T,A,w),s.push(v,w,A)}this.setIndex(s),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.points,e.segments,e.phiStart,e.phiLength)}}class Zn extends Ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,m=[],_=[],x=[],f=[];for(let p=0;p<u;p++){const y=p*d-a;for(let E=0;E<c;E++){const S=E*h-s;_.push(S,-y,0),x.push(0,0,1),f.push(E/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const E=y+c*p,S=y+c*(p+1),T=y+1+c*(p+1),A=y+1+c*p;m.push(E,S,A),m.push(S,T,A)}this.setIndex(m),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ss extends Ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new F,d=new F,m=[],_=[],x=[],f=[];for(let p=0;p<=n;p++){const y=[],E=p/n,S=a+E*o,T=e*Math.cos(S),A=Math.sqrt(e*e-T*T);let v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const z=w/t,P=r+z*s;h.x=-A*Math.cos(P),h.y=T,h.z=A*Math.sin(P),_.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),f.push(z+v,1-E),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const E=u[p][y+1],S=u[p][y],T=u[p+1][y],A=u[p+1][y+1];(p!==0||a>0)&&m.push(E,S,A),(p!==n-1||l<Math.PI)&&m.push(S,T,A)}this.setIndex(m),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class In extends Ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],u=[],h=[],d=new F,m=new F,_=new F;for(let x=0;x<=n;x++){const f=a+x/n*o;for(let p=0;p<=r;p++){const y=p/r*s;m.x=(e+t*Math.cos(f))*Math.cos(y),m.y=(e+t*Math.cos(f))*Math.sin(y),m.z=t*Math.sin(f),c.push(m.x,m.y,m.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),_.subVectors(m,d).normalize(),u.push(_.x,_.y,_.z),h.push(p/r),h.push(x/n)}}for(let x=1;x<=n;x++)for(let f=1;f<=r;f++){const p=(r+1)*x+f-1,y=(r+1)*(x-1)+f-1,E=(r+1)*(x-1)+f,S=(r+1)*x+f;l.push(p,y,S),l.push(y,E,S)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class To extends Ct{constructor(e=new fu(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,l=new F,c=new ge;let u=new F;const h=[],d=[],m=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(m,2));function x(){for(let E=0;E<t;E++)f(E);f(s===!1?t:0),y(),p()}function f(E){u=e.getPointAt(E/t,u);const S=a.normals[E],T=a.binormals[E];for(let A=0;A<=r;A++){const v=A/r*Math.PI*2,w=Math.sin(v),z=-Math.cos(v);l.x=z*S.x+w*T.x,l.y=z*S.y+w*T.y,l.z=z*S.z+w*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let E=1;E<=t;E++)for(let S=1;S<=r;S++){const T=(r+1)*(E-1)+(S-1),A=(r+1)*E+(S-1),v=(r+1)*E+S,w=(r+1)*(E-1)+S;_.push(T,A,w),_.push(A,v,w)}}function y(){for(let E=0;E<=t;E++)for(let S=0;S<=r;S++)c.x=E/t,c.y=S/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new To(new _s[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Bi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Bl(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Bl(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Wt(i){const e={};for(let t=0;t<i.length;t++){const n=Bi(i[t]);for(const r in n)e[r]=n[r]}return e}function Bl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Oh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Bh={clone:Bi,merge:Wt};var Vh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vh,this.fragmentShader=zh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bi(e.uniforms),this.uniformsGroups=Oh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(r.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(r.value);break;case"v3":this.uniforms[n].value=new F().fromArray(r.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class kh extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xt extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gh extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hh extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ro extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Wh extends Ro{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const aa=new ct,Vl=new F,zl=new F;class xu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vl),zl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(aa,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Kr=new F,Qr=new ki,pn=new F;class Su extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kr,Qr,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,Qr,pn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Kr,Qr,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,Qr,pn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new F,kl=new ge,Gl=new ge;class un extends Su{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,kl,Gl),t.subVectors(Gl,kl)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Us*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Xh extends xu{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}}class qh extends Ro{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Co extends Su{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yh extends xu{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zh extends Ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const wi=-90,Ai=1;class oo extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new un(wi,Ai,e,t);r.layers=this.layers,this.add(r);const s=new un(wi,Ai,e,t);s.layers=this.layers,this.add(s);const a=new un(wi,Ai,e,t);a.layers=this.layers,this.add(a);const o=new un(wi,Ai,e,t);o.layers=this.layers,this.add(o);const l=new un(wi,Ai,e,t);l.layers=this.layers,this.add(l);const c=new un(wi,Ai,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Jh extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Hl(i,e,t,n){const r=$h(n);switch(t){case Xc:return i*e;case mo:return i*e/r.components*r.byteLength;case _o:return i*e/r.components*r.byteLength;case oi:return i*e*2/r.components*r.byteLength;case go:return i*e*2/r.components*r.byteLength;case qc:return i*e*3/r.components*r.byteLength;case gn:return i*e*4/r.components*r.byteLength;case vo:return i*e*4/r.components*r.byteLength;case ts:case ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case is:case rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:case Ra:return Math.max(i,16)*Math.max(e,8)/4;case wa:case Ta:return Math.max(i,8)*Math.max(e,8)/2;case Ca:case Pa:case Ia:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case cs:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ja:case $a:case Ka:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qa:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*8;case us:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $h(i){switch(i){case en:case kc:return{byteLength:1,components:1};case mr:case Gc:case Sn:return{byteLength:2,components:1};case ho:case po:return{byteLength:2,components:4};case xn:case fo:case fn:return{byteLength:4,components:1};case Hc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:co}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=co);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yu(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Kh(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<h.length;m++){const _=h[d],x=h[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,h[d]=x)}h.length=d+1;for(let m=0,_=h.length;m<_;m++){const x=h[m];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Mp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Hp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$p=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,o0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,F0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,q0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,am=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,um=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_m=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Mm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Em=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Am=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:Qh,alphahash_pars_fragment:jh,alphamap_fragment:ep,alphamap_pars_fragment:tp,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:rp,aomap_pars_fragment:sp,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:up,iridescence_fragment:dp,bumpmap_pars_fragment:fp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:_p,color_fragment:gp,color_pars_fragment:vp,color_pars_vertex:xp,color_vertex:Sp,common:yp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:bp,displacementmap_vertex:Ep,emissivemap_fragment:wp,emissivemap_pars_fragment:Ap,colorspace_fragment:Tp,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Lp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Hp,envmap_vertex:Up,fog_vertex:Dp,fog_pars_vertex:Np,fog_fragment:Fp,fog_pars_fragment:Op,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:Vp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:kp,lights_pars_begin:Gp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Zp,lights_physical_pars_fragment:Jp,lights_fragment_begin:$p,lights_fragment_maps:Kp,lights_fragment_end:Qp,lightprobes_pars_fragment:jp,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:r0,map_pars_fragment:s0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:c0,morphinstance_vertex:u0,morphcolor_vertex:d0,morphnormal_vertex:f0,morphtarget_pars_vertex:h0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:_0,normal_pars_fragment:g0,normal_pars_vertex:v0,normal_vertex:x0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:E0,opaque_fragment:w0,packing:A0,premultiplied_alpha_fragment:T0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:D0,shadowmap_vertex:N0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:B0,skinning_vertex:V0,skinnormal_vertex:z0,specularmap_fragment:k0,specularmap_pars_fragment:G0,tonemapping_fragment:H0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:q0,uv_pars_fragment:Y0,uv_pars_vertex:Z0,uv_vertex:J0,worldpos_vertex:$0,background_vert:K0,background_frag:Q0,backgroundCube_vert:j0,backgroundCube_frag:em,cube_vert:tm,cube_frag:nm,depth_vert:im,depth_frag:rm,distance_vert:sm,distance_frag:am,equirect_vert:om,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:um,meshbasic_vert:dm,meshbasic_frag:fm,meshlambert_vert:hm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:_m,meshnormal_vert:gm,meshnormal_frag:vm,meshphong_vert:xm,meshphong_frag:Sm,meshphysical_vert:ym,meshphysical_frag:Mm,meshtoon_vert:bm,meshtoon_frag:Em,points_vert:wm,points_frag:Am,shadow_vert:Tm,shadow_frag:Rm,sprite_vert:Cm,sprite_frag:Pm},Ae={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},_n={basic:{uniforms:Wt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Wt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Wt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Wt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Wt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Wt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Wt([Ae.points,Ae.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Wt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Wt([Ae.common,Ae.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Wt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Wt([Ae.sprite,Ae.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Wt([Ae.common,Ae.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Wt([Ae.lights,Ae.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};_n.physical={uniforms:Wt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const jr={r:0,b:0,g:0},Lm=new ct,Mu=new Ze;Mu.set(-1,0,0,0,1,0,0,0,1);function Im(i,e,t,n,r,s){const a=new tt(0);let o=r===!0?0:1,l,c,u=null,h=0,d=null;function m(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){const S=y.backgroundBlurriness>0;E=e.get(E,S)}return E}function _(y){let E=!1;const S=m(y);S===null?f(a,o):S&&S.isColor&&(f(S,1),E=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,E){const S=m(E);S&&S.isCubeTexture?(c===void 0&&(c=new Ot(new Jn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Bi(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mu),c.material.toneMapped=st.getTransfer(S.colorSpace)!==ht,(u!==S||h!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ot(new Zn(2,2),new ci({name:"BackgroundMaterial",uniforms:Bi(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=st.getTransfer(S.colorSpace)!==ht,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,E){y.getRGB(jr,vu(i)),t.buffers.color.setClear(jr.r,jr.g,jr.b,E,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,f(a,o)},render:_,addToRenderList:x,dispose:p}}function Um(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(R,I,Z,L,H){let te=!1;const G=h(R,L,Z,I);s!==G&&(s=G,c(s.object)),te=m(R,L,Z,H),te&&_(R,L,Z,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,S(R,I,Z,L),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,I,Z,L){const H=L.wireframe===!0;let te=n[I.id];te===void 0&&(te={},n[I.id]=te);const G=R.isInstancedMesh===!0?R.id:0;let W=te[G];W===void 0&&(W={},te[G]=W);let D=W[Z.id];D===void 0&&(D={},W[Z.id]=D);let K=D[H];return K===void 0&&(K=d(l()),D[H]=K),K}function d(R){const I=[],Z=[],L=[];for(let H=0;H<t;H++)I[H]=0,Z[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:Z,attributeDivisors:L,object:R,attributes:{},index:null}}function m(R,I,Z,L){const H=s.attributes,te=I.attributes;let G=0;const W=Z.getAttributes();for(const D in W)if(W[D].location>=0){const oe=H[D];let fe=te[D];if(fe===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(fe=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(fe=R.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;G++}return s.attributesNum!==G||s.index!==L}function _(R,I,Z,L){const H={},te=I.attributes;let G=0;const W=Z.getAttributes();for(const D in W)if(W[D].location>=0){let oe=te[D];oe===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor));const fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),H[D]=fe,G++}s.attributes=H,s.attributesNum=G,s.index=L}function x(){const R=s.newAttributes;for(let I=0,Z=R.length;I<Z;I++)R[I]=0}function f(R){p(R,0)}function p(R,I){const Z=s.newAttributes,L=s.enabledAttributes,H=s.attributeDivisors;Z[R]=1,L[R]===0&&(i.enableVertexAttribArray(R),L[R]=1),H[R]!==I&&(i.vertexAttribDivisor(R,I),H[R]=I)}function y(){const R=s.newAttributes,I=s.enabledAttributes;for(let Z=0,L=I.length;Z<L;Z++)I[Z]!==R[Z]&&(i.disableVertexAttribArray(Z),I[Z]=0)}function E(R,I,Z,L,H,te,G){G===!0?i.vertexAttribIPointer(R,I,Z,H,te):i.vertexAttribPointer(R,I,Z,L,H,te)}function S(R,I,Z,L){x();const H=L.attributes,te=Z.getAttributes(),G=I.defaultAttributeValues;for(const W in te){const D=te[W];if(D.location>=0){let K=H[W];if(K===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),K!==void 0){const oe=K.normalized,fe=K.itemSize,Ie=e.get(K);if(Ie===void 0)continue;const ne=Ie.buffer,ve=Ie.type,Re=Ie.bytesPerElement,Fe=ve===i.INT||ve===i.UNSIGNED_INT||K.gpuType===fo;if(K.isInterleavedBufferAttribute){const ye=K.data,Oe=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,dt=K.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ve=0;Ve<D.locationSize;Ve++)p(D.location+Ve,ye.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ve=0;Ve<D.locationSize;Ve++)f(D.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ve=0;Ve<D.locationSize;Ve++)E(D.location+Ve,fe/D.locationSize,ve,oe,Oe*Re,(dt+fe/D.locationSize*Ve)*Re,Fe)}else{if(K.isInstancedBufferAttribute){for(let ye=0;ye<D.locationSize;ye++)p(D.location+ye,K.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ye=0;ye<D.locationSize;ye++)f(D.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let ye=0;ye<D.locationSize;ye++)E(D.location+ye,fe/D.locationSize,ve,oe,fe*Re,fe/D.locationSize*ye*Re,Fe)}}else if(G!==void 0){const oe=G[W];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(D.location,oe);break;case 3:i.vertexAttrib3fv(D.location,oe);break;case 4:i.vertexAttrib4fv(D.location,oe);break;default:i.vertexAttrib1fv(D.location,oe)}}}}y()}function T(){z();for(const R in n){const I=n[R];for(const Z in I){const L=I[Z];for(const H in L){const te=L[H];for(const G in te)u(te[G].object),delete te[G];delete L[H]}}delete n[R]}}function A(R){if(n[R.id]===void 0)return;const I=n[R.id];for(const Z in I){const L=I[Z];for(const H in L){const te=L[H];for(const G in te)u(te[G].object),delete te[G];delete L[H]}}delete n[R.id]}function v(R){for(const I in n){const Z=n[I];for(const L in Z){const H=Z[L];if(H[R.id]===void 0)continue;const te=H[R.id];for(const G in te)u(te[G].object),delete te[G];delete H[R.id]}}}function w(R){for(const I in n){const Z=n[I],L=R.isInstancedMesh===!0?R.id:0,H=Z[L];if(H!==void 0){for(const te in H){const G=H[te];for(const W in G)u(G[W].object),delete G[W];delete H[te]}delete Z[L],Object.keys(Z).length===0&&delete n[I]}}}function z(){P(),a=!0,s!==r&&(s=r,c(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:z,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function Dm(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Nm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==gn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const w=v===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==en&&v!==fn&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:S,maxSamples:T,samples:A}}function Fm(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new zn,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const m=h.length!==0||d||n!==0||r;return r=d,n=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){const _=h.clippingPlanes,x=h.clipIntersection,f=h.clipShadows,p=i.get(h);if(!r||_===null||_.length===0||s&&!f)s?u(null):c();else{const y=s?0:n,E=y*4;let S=p.clippingState||null;l.value=S,S=u(_,d,E,m);for(let T=0;T!==E;++T)S[T]=t[T];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,m,_){const x=h!==null?h.length:0;let f=null;if(x!==0){if(f=l.value,_!==!0||f===null){const p=m+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<p)&&(f=new Float32Array(p));for(let E=0,S=m;E!==x;++E,S+=4)a.copy(h[E]).applyMatrix4(y,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}class Po extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new su(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Jn(5,5,5),s=new ci({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Ii});s.uniforms.tEquirect.value=t;const a=new Ot(r,s),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=$t),new oo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const Wl=256,Om=3,Bm=20,bu=256,Eu=16,Vm=3,zm=new F,km=new tt;class gs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oo(1,10,null),this._boxMesh=new Ot(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=zm}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(km));const f=new oo(n,r,u);return f.position.copy(o),f.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=_,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wl,If(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===pr?this._setSize(e.image.length===0?Wl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Xl(e,!1,!1),n=Math.log2(e)-Om;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Di||e.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ql()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gm(),this._integrationMaterial=Hm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Eu);for(let a=0;a<=n;a++){const o=gs.lodToRoughness(a,n);if(a>n-Vm)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(bu*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wm());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function Xl(i,e,t){return new Po(i,{minFilter:Gn,generateMipmaps:e,type:Sn,colorSpace:ds,depthBuffer:t})}function yr(i,e,t){return new ci({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Kt,blending:Ii,depthTest:!1,depthWrite:!1})}function Gm(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Hm(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wm(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ql(){return yr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Yl(){return yr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xm(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,m=!1){return d==null?null:m?a(d):s(d)}function s(d){if(d&&d.isTexture){const m=d.mapping;if(m===Cs||m===Ps)if(e.has(d)){const _=e.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const x=new Po(_.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const m=d.mapping,_=m===Cs||m===Ps,x=m===Di||m===pr;if(_||x){let f=t.get(d);const p=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new gs(i)),f=_?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{const y=d.image;return _&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new gs(i)),f=_?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,m){return m===Cs?d.mapping=Di:m===Ps&&(d.mapping=pr),d}function l(d){let m=0;const _=6;for(let x=0;x<_;x++)d[x]!==void 0&&m++;return m===_}function c(d){const m=d.target;m.removeEventListener("dispose",c);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function u(d){const m=d.target;m.removeEventListener("dispose",u);const _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function qm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ss("WebGLRenderer: "+n+" extension not supported."),r}}}function Ym(i,e,t,n){const r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const f in _.attributes)e.remove(_.attributes[f]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);const x=s.get(_);x&&(e.remove(x),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(_){const x=_.attributes;for(const f in x)e.update(x[f],i.ARRAY_BUFFER)}function h(_){const x=_.index,f=_.attributes.position;let p=0;if(f===void 0)return;const y=x!==null?x.array.length:f.array.length/3-1,E=f.count>=65535?tu:eu,S=new E(Math.ceil(y/3)*6,1),T=S.array;if(x!==null){const v=x.array;p=x.version;for(let w=0,z=0;w<y;w+=3){const P=v[w+0],R=v[w+1],I=v[w+2];T[z++]=P,T[z++]=R,T[z++]=R,T[z++]=I,T[z++]=I,T[z++]=P}}else{p=f.version;for(let v=0,w=0;v<y;v+=3){const z=v+0,P=v+1,R=v+2;T[w++]=z,T[w++]=P,T[w++]=P,T[w++]=R,T[w++]=R,T[w++]=z}}S.version=p;const A=s.get(_);A&&e.remove(A),s.set(_,S)}function d(_){const x=s.get(_);if(x){const f=_.index;f!==null&&x.version<f.version&&h(_)}else h(_);return s.get(_)}function m(){for(const _ in r){const x=r[_].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function Zm(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,s,h*a),t.update(d,n,1)}function c(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,h*a,m),t.update(d,n,m))}function u(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,m);let x=0;for(let f=0;f<m;f++)x+=d[f];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Jm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function $m(i,e,t){const n=new WeakMap,r=new bt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let P=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",P)};var m=P;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),x===!0&&(S=2),f===!0&&(S=3);let T=o.attributes.position.count*S,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const v=new Float32Array(T*A*4*h),w=new Kc(v,T,A,h);w.type=fn,w.needsUpdate=!0;const z=S*4;for(let R=0;R<h;R++){const I=p[R],Z=y[R],L=E[R],H=T*A*4*R;for(let te=0;te<I.count;te++){const G=te*z;_===!0&&(r.fromBufferAttribute(I,te),v[H+G+0]=r.x,v[H+G+1]=r.y,v[H+G+2]=r.z,v[H+G+3]=0),x===!0&&(r.fromBufferAttribute(Z,te),v[H+G+4]=r.x,v[H+G+5]=r.y,v[H+G+6]=r.z,v[H+G+7]=0),f===!0&&(r.fromBufferAttribute(L,te),v[H+G+8]=r.x,v[H+G+9]=r.y,v[H+G+10]=r.z,v[H+G+11]=L.itemSize===4?r.w:1)}}d={count:h,texture:w,size:new ge(T,A)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let f=0;f<c.length;f++)_+=c[f];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Km(i,e,t,n,r){let s=new WeakMap;function a(c){const u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return d}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Qm={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Fc]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function jm(i,e,t,n,r,s){const a=new vn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ct;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));const h=new kh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ot(u,h),m=new Co(-1,1,1,-1,0,1);let _=null,x=null,f=!1,p,y=null,E=[],S=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let v=0;v<E.length;v++){const w=E[v];w.setSize&&w.setSize(T,A)}},this.setEffects=function(T){E=T,S=E.length>0&&E[0].isRenderPass===!0;const A=a.width,v=a.height;E.length>0&&o===null&&(o=new vn(A,v,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(A,v,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&E.some(z=>z.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Fi(A,v),s===!0&&(c.format=Hn,c.type=Ni)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let z=0;z<E.length;z++){const P=E[z];P.setSize&&P.setSize(A,v),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(T,A){if(f||T.toneMapping===Pn&&E.length===0)return!1;if(y=A,A!==null){const v=A.width,w=A.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return S===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Pn,!0},this.hasRenderPass=function(){return S},this.end=function(T,A){T.toneMapping=p,f=!0;let v=a,w=o;for(let z=0;z<E.length;z++){const P=E[z];P.enabled!==!1&&(P.render(T,w,v,A),P.needsSwap!==!1&&(v=w,w=w===o?l:o))}if(_!==T.outputColorSpace||x!==T.toneMapping){_=T.outputColorSpace,x=T.toneMapping,h.defines={},st.getTransfer(_)===ht&&(h.defines.SRGB_TRANSFER="");const z=Qm[x];z&&(h.defines[z]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(y),T.render(d,m),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const wu=new Gt,Au=new Fi(1,1),Tu=new au(1),Ru=new Kc,Cu=new zf,Pu=new su,Zl=[],Jl=[],$l=new Float32Array(16),Kl=new Float32Array(9),Ql=new Float32Array(4);function Gi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Zl[r];if(s===void 0&&(s=new Float32Array(r),Zl[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ys(i,e){let t=Jl[e];t===void 0&&(t=new Int32Array(e),Jl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function e_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function i_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function r_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Ql.set(n),i.uniformMatrix2fv(this.addr,!1,Ql),Lt(t,n)}}function s_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Kl.set(n),i.uniformMatrix3fv(this.addr,!1,Kl),Lt(t,n)}}function a_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;$l.set(n),i.uniformMatrix4fv(this.addr,!1,$l),Lt(t,n)}}function o_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function l_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function c_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function u_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function d_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function f_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function h_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function p_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function Ms(i){return i.version===0&&(i.compareFunction=Jc,i.needsUpdate=!0),i}function m_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Ms(Au):s=wu,t.setTexture2D(e||s,r)}function __(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Cu,r)}function g_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Ms(Tu):s=Pu,t.setTextureCube(e||s,r)}function v_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ru,r)}function x_(i){switch(i){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return r_;case 35675:return s_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return h_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return v_}}function S_(i,e){i.uniform1fv(this.addr,e)}function y_(i,e){const t=Gi(e,this.size,2);i.uniform2fv(this.addr,t)}function M_(i,e){const t=Gi(e,this.size,3);i.uniform3fv(this.addr,t)}function b_(i,e){const t=Gi(e,this.size,4);i.uniform4fv(this.addr,t)}function E_(i,e){const t=Gi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function w_(i,e){const t=Gi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A_(i,e){const t=Gi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function T_(i,e){i.uniform1iv(this.addr,e)}function R_(i,e){i.uniform2iv(this.addr,e)}function C_(i,e){i.uniform3iv(this.addr,e)}function P_(i,e){i.uniform4iv(this.addr,e)}function L_(i,e){i.uniform1uiv(this.addr,e)}function I_(i,e){i.uniform2uiv(this.addr,e)}function U_(i,e){i.uniform3uiv(this.addr,e)}function D_(i,e){i.uniform4uiv(this.addr,e)}function N_(i,e,t){const n=this.cache,r=e.length,s=ys(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ms(Au):a=wu;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function F_(i,e,t){const n=this.cache,r=e.length,s=ys(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Cu,s[a])}function O_(i,e,t){const n=this.cache,r=e.length,s=ys(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ms(Tu):a=Pu;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function B_(i,e,t){const n=this.cache,r=e.length,s=ys(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ru,s[a])}function V_(i){switch(i){case 5126:return S_;case 35664:return y_;case 35665:return M_;case 35666:return b_;case 35674:return E_;case 35675:return w_;case 35676:return A_;case 5124:case 35670:return T_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return I_;case 36295:return U_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}class z_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x_(t.type)}}class k_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V_(t.type)}}class G_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const oa=/(\w+)(\])?(\[|\.)?/g;function jl(i,e){i.seq.push(e),i.map[e.id]=e}function H_(i,e,t){const n=i.name,r=n.length;for(oa.lastIndex=0;;){const s=oa.exec(n),a=oa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){jl(t,c===void 0?new z_(o,i,e):new k_(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new G_(o),jl(t,h)),t=h}}}class as{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);H_(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function ec(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const W_=37297;let X_=0;function q_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const tc=new Ze;function Y_(i){st._getMatrix(tc,st.workingColorSpace,i);const e=`mat3( ${tc.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case fs:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+q_(i.getShaderSource(e),o)}else return s}function Z_(i,e){const t=Y_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const J_={[Dc]:"Linear",[Nc]:"Reinhard",[Fc]:"Cineon",[uo]:"ACESFilmic",[Bc]:"AgX",[Vc]:"Neutral",[Oc]:"Custom"};function $_(i,e){const t=J_[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const es=new F;function K_(){st.getLuminanceCoefficients(es);const i=es.x.toFixed(4),e=es.y.toFixed(4),t=es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function j_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function eg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function rr(i){return i!==""}function ic(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function lo(i){return i.replace(tg,ng)}function ng(i,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lo(t)}const ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sc(i){return i.replace(ig,rg)}function rg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ac(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const sg={[or]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function ag(i){return sg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const og={[pr]:"ENVMAP_MODE_REFRACTION"};function lg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":og[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cg={[Uc]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[_f]:"ENVMAP_BLENDING_ADD"};function ug(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cg[i.combine]||"ENVMAP_BLENDING_NONE"}function dg(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=ag(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=lg(t),h=ug(t),d=Q_(t),m=j_(s),_=r.createProgram();let x,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(rr).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(rr).join(`
`),f.length>0&&(f+=`
`)):(x=[ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),f=[ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?je.tonemapping_pars_fragment:"",t.toneMapping!==Pn?$_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Z_("linearToOutputTexel",t.outputColorSpace),K_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),a=lo(a),a=ic(a,t),a=rc(a,t),o=lo(o),o=ic(o,t),o=rc(o,t),a=sc(a),o=sc(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=p+x+a,E=p+f+o,S=ec(r,r.VERTEX_SHADER,y),T=ec(r,r.FRAGMENT_SHADER,E);r.attachShader(_,S),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(P){if(i.debug.checkShaderErrors){const R=r.getProgramInfoLog(_)||"",I=r.getShaderInfoLog(S)||"",Z=r.getShaderInfoLog(T)||"",L=R.trim(),H=I.trim(),te=Z.trim();let G=!0,W=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,S,T);else{const D=nc(r,S,"vertex"),K=nc(r,T,"fragment");ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+D+`
`+K)}else L!==""?Ge("WebGLProgram: Program Info Log:",L):(H===""||te==="")&&(W=!1);W&&(P.diagnostics={runnable:G,programLog:L,vertexShader:{log:H,prefix:x},fragmentShader:{log:te,prefix:f}})}r.deleteShader(S),r.deleteShader(T),v=new as(r,_),w=eg(r,_)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(_,W_)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=T,this}let fg=0;class hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new pg(e),t.set(e,n)),n}}class pg{constructor(e){this.id=fg++,this.code=e,this.usedTimes=0}}function mg(i){return i===oi||i===cs||i===us}function _g(i,e,t,n,r,s){const a=new Qc,o=new hg,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,w,z,P,R,I){const Z=P.fog,L=R.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,te=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||H,te),W=d[v.type];let D=n.precision;v.precision!==null&&(D=n.getMaxPrecision(v.precision),D!==v.precision&&Ge("WebGLProgram.getParameters:",v.precision,"not supported, using",D,"instead."));const K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,oe=K!==void 0?K.length:0;let fe=0;L.morphAttributes.position!==void 0&&(fe=1),L.morphAttributes.normal!==void 0&&(fe=2),L.morphAttributes.color!==void 0&&(fe=3);let Ie,ne,ve,Re;if(W){const we=_n[W];Ie=we.vertexShader,ne=we.fragmentShader}else{Ie=v.vertexShader,ne=v.fragmentShader;const we=o.getVertexShaderStage(v),ft=o.getFragmentShaderStage(v);o.update(v,we,ft),ve=we.id,Re=ft.id}const Fe=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),Oe=R.isInstancedMesh===!0,dt=R.isBatchedMesh===!0,Ve=!!v.map,Xe=!!v.matcap,Je=!!G,le=Je&&G.isPMREMTexture===!0,he=!!v.aoMap,me=!!v.lightMap,Ee=!!v.bumpMap&&v.wireframe===!1,Me=!!v.normalMap,He=!!v.displacementMap,Ue=!!v.emissiveMap,Ye=!!v.metalnessMap,We=!!v.roughnessMap,et=v.anisotropy>0,B=v.clearcoat>0,Mt=v.diffuseRoughness>0,Ke=v.dispersion>0,ce=v.retroreflectivity>0,J=v.iridescence>0,Y=v.sheen>0,N=v.transmission>0,k=et&&!!v.anisotropyMap,M=B&&!!v.clearcoatMap,g=B&&!!v.clearcoatNormalMap,U=B&&!!v.clearcoatRoughnessMap,se=Mt&&!!v.diffuseRoughnessMap,V=J&&!!v.iridescenceMap,ie=J&&!!v.iridescenceThicknessMap,re=Y&&!!v.sheenColorMap,X=Y&&!!v.sheenRoughnessMap,j=!!v.specularMap,ue=!!v.specularColorMap,C=!!v.specularIntensityMap,ae=N&&!!v.transmissionMap,Q=N&&!!v.thicknessMap,de=!!v.gradientMap,_e=!!v.alphaMap,xe=v.alphaTest>0,Be=!!v.alphaHash,Qe=!!v.extensions;let pe=Pn;v.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(pe=i.toneMapping);const ze=le?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,$e={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:ne,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:Re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:D,batching:dt,batchingColor:dt&&R._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&R.instanceColor!==null,instancingMorph:Oe&&R.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ve,matcap:Xe,envMap:Je,envMapMode:Je&&G.mapping,envMapPMREM:le,envMapMaxLod:le?ze.length-1:null,envMapSize:le?ze[0].width:null,aoMap:he,lightMap:me,bumpMap:Ee,normalMap:Me,displacementMap:He,emissiveMap:Ue,normalMapObjectSpace:Me&&v.normalMapType===xf,normalMapTangentSpace:Me&&v.normalMapType===to,packedNormalMap:Me&&v.normalMapType===to&&mg(v.normalMap.format),metalnessMap:Ye,roughnessMap:We,anisotropy:et,anisotropyMap:k,clearcoat:B,clearcoatMap:M,clearcoatNormalMap:g,clearcoatRoughnessMap:U,diffuseRoughness:Mt,diffuseRoughnessMap:se,dispersion:Ke,retroreflection:ce,iridescence:J,iridescenceMap:V,iridescenceThicknessMap:ie,sheen:Y,sheenColorMap:re,sheenRoughnessMap:X,specularMap:j,specularColorMap:ue,specularIntensityMap:C,transmission:N,transmissionMap:ae,thicknessMap:Q,gradientMap:de,opaque:v.transparent===!1&&v.blending===lr&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:xe,alphaHash:Be,combine:v.combine,mapUv:Ve&&m(v.map.channel),aoMapUv:he&&m(v.aoMap.channel),lightMapUv:me&&m(v.lightMap.channel),bumpMapUv:Ee&&m(v.bumpMap.channel),normalMapUv:Me&&m(v.normalMap.channel),displacementMapUv:He&&m(v.displacementMap.channel),emissiveMapUv:Ue&&m(v.emissiveMap.channel),metalnessMapUv:Ye&&m(v.metalnessMap.channel),roughnessMapUv:We&&m(v.roughnessMap.channel),anisotropyMapUv:k&&m(v.anisotropyMap.channel),clearcoatMapUv:M&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:g&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:V&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:re&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:X&&m(v.sheenRoughnessMap.channel),specularMapUv:j&&m(v.specularMap.channel),specularColorMapUv:ue&&m(v.specularColorMap.channel),specularIntensityMapUv:C&&m(v.specularIntensityMap.channel),transmissionMapUv:ae&&m(v.transmissionMap.channel),thicknessMapUv:Q&&m(v.thicknessMap.channel),alphaMapUv:_e&&m(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Me||et),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(Ve||_e),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:fe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ve&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===ht,decodeVideoTextureEmissive:Ue&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Rn,flipSided:v.side===Kt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&v.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function x(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const z in v.defines)w.push(z),w.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(f(w,v),p(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function f(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function p(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){const w=d[v.type];let z;if(w){const P=_n[w];z=Bh.clone(P.uniforms)}else z=v.uniforms;return z}function E(v,w){let z=u.get(w);return z!==void 0?++z.usedTimes:(z=new dg(i,w,v,r),c.push(z),u.set(w,z)),z}function S(v){if(--v.usedTimes===0){const w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:A}}function gg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function vg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function oc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,x,f,p){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:p},i[e]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=_,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=f,y.group=p),e++,y}function l(d,m,_,x,f,p,y){y.reversedDepth===!0&&(f=-f);const E=o(d,m,_,x,f,p);_.transmission>0?n.push(E):_.transparent===!0?r.push(E):t.push(E)}function c(d,m,_,x,f,p){const y=o(d,m,_,x,f,p);_.transmission>0?n.unshift(y):_.transparent===!0?r.unshift(y):t.unshift(y)}function u(d,m){t.length>1&&t.sort(d||vg),n.length>1&&n.sort(m||oc),r.length>1&&r.sort(m||oc)}function h(){for(let d=e,m=i.length;d<m;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function xg(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new lc,i.set(n,[a])):r>=s.length?(a=new lc,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new tt};break;case"SpotLight":t={position:new F,direction:new F,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function yg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Mg=0;function bg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Eg(i){const e=new Sg,t=yg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const r=new F,s=new ct,a=new ct;function o(c){let u=0,h=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let m=0,_=0,x=0,f=0,p=0,y=0,E=0,S=0,T=0,A=0,v=0,w=0,z=0,P=0;c.sort(bg);for(let I=0,Z=c.length;I<Z;I++){const L=c[I],H=L.color,te=L.intensity,G=L.distance;let W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===oi?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=H.r*te,h+=H.g*te,d+=H.b*te;else if(L.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(L.sh.coefficients[D],te);P++}else if(L.isSunLight){const D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,oe=t.get(L);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[_]=oe,n.sunShadowMap[_]=W;const fe=K.getViewportCount();for(let Ie=0;Ie<fe;Ie++)n.sunShadowMatrix[x+Ie]=K.getMatrix(Ie),n.sunShadowCascade[x+Ie]=K._cascadeData[Ie];x+=fe,_++}n.sun[m]=D,m++}else if(L.isDirectionalLight){const D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,oe=t.get(L);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,n.directionalShadow[f]=oe,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,T++}n.directional[f]=D,f++}else if(L.isSpotLight){const D=e.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(H).multiplyScalar(te),D.distance=G,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,n.spot[y]=D;const K=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,K.updateMatrices(L),L.castShadow&&z++),n.spotLightMatrix[y]=K.matrix,L.castShadow){const oe=t.get(L);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,n.spotShadow[y]=oe,n.spotShadowMap[y]=W,v++}y++}else if(L.isRectAreaLight){const D=e.get(L);D.color.copy(H).multiplyScalar(te),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=D,E++}else if(L.isPointLight){const D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){const K=L.shadow,oe=t.get(L);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,oe.shadowCameraNear=K.camera.near,oe.shadowCameraFar=K.camera.far,n.pointShadow[p]=oe,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=L.shadow.matrix,A++}n.point[p]=D,p++}else if(L.isHemisphereLight){const D=e.get(L);D.skyColor.copy(L.color).multiplyScalar(te),D.groundColor.copy(L.groundColor).multiplyScalar(te),n.hemi[S]=D,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.sunLength!==m||R.directionalLength!==f||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==E||R.hemiLength!==S||R.numSunShadows!==_||R.numDirectionalShadows!==T||R.numPointShadows!==A||R.numSpotShadows!==v||R.numSpotMaps!==w||R.numLightProbes!==P)&&(n.sun.length=m,n.directional.length=f,n.spot.length=y,n.rectArea.length=E,n.point.length=p,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-z,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=P,R.sunLength=m,R.directionalLength=f,R.pointLength=p,R.spotLength=y,R.rectAreaLength=E,R.hemiLength=S,R.numSunShadows=_,R.numDirectionalShadows=T,R.numPointShadows=A,R.numSpotShadows=v,R.numSpotMaps=w,R.numLightProbes=P,n.version=Mg++)}function l(c,u){let h=0,d=0,m=0,_=0,x=0,f=0;const p=u.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){const S=c[y];if(S.isSunLight){const T=n.sun[h];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),h++}else if(S.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(S.isSpotLight){const T=n.spot[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),_++}else if(S.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),a.identity(),s.copy(S.matrixWorld),s.premultiply(p),a.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const T=n.point[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),m++}else if(S.isHemisphereLight){const T=n.hemi[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:n}}function cc(i){const e=new Eg(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function wg(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new cc(i),e.set(r,[o])):s>=a.length?(o=new cc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Rg=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Cg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],uc=new ct,Qi=new F,la=new F;function Pg(i,e,t){let n=new gr;const r=new ge,s=new ge,a=new bt,o=new Gh,l=new Hh,c={},u=t.maxTextureSize,h={[ai]:Kt,[Kt]:ai,[Rn]:Rn},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Ag,fragmentShader:Tg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new Ct;_.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ot(_,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let p=this.type;this.render=function(A,v,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===Jd&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);const z=i.getRenderTarget(),P=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ii),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const Z=p!==this.type;Z&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=A.length;L<H;L++){const te=A[L],G=te.shadow;if(G===void 0){Ge("WebGLShadowMap:",te,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const W=G.getFrameExtents();r.multiply(W),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/W.x),r.x=s.x*W.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/W.y),r.y=s.y*W.y,G.mapSize.y=s.y));const D=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=D,G.map===null||Z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===nr){if(te.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new vn(r.x,r.y,{format:oi,type:Sn,minFilter:$t,magFilter:$t,generateMipmaps:!1}),G.map.texture.name=te.name+".shadowMap",G.map.depthTexture=new Fi(r.x,r.y,fn),G.map.depthTexture.name=te.name+".shadowMapDepth",G.map.depthTexture.format=qn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft}else te.isPointLight?(G.map=new Po(r.x),G.map.depthTexture=new au(r.x,xn)):(G.map=new vn(r.x,r.y),G.map.depthTexture=new Fi(r.x,r.y,xn)),G.map.depthTexture.name=te.name+".shadowMap",G.map.depthTexture.format=qn,this.type===or?(G.map.depthTexture.compareFunction=D?Zc:Yc,G.map.depthTexture.minFilter=$t,G.map.depthTexture.magFilter=$t):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();te.isPointLight!==!0&&G.updateMatrices(te,w);const oe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let fe=0;fe<K;fe++){const Ie=G.getCamera(fe);if(te.isPointLight){const ne=G.camera,ve=G.matrix,Re=te.distance||ne.far;Re!==ne.far&&(ne.far=Re,ne.updateProjectionMatrix()),Qi.setFromMatrixPosition(te.matrixWorld),ne.position.copy(Qi),la.copy(ne.position),la.add(Rg[fe]),ne.up.copy(Cg[fe]),ne.lookAt(la),ne.updateMatrixWorld(),ve.makeTranslation(-Qi.x,-Qi.y,-Qi.z),uc.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),G._frustum.setFromProjectionMatrix(uc,ne.coordinateSystem,ne.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(G.map),i.clear());const ne=G.getViewport(fe);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),I.viewport(a)}n=G.getFrustum(fe),S(v,w,Ie,te,oe,this.type)}G.isPointLightShadow!==!0&&this.type===nr&&y(G,w),G.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(z,P,R)};function y(A,v){const w=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new vn(r.x,r.y,{format:oi,type:Sn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(v,null,w,d,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(v,null,w,m,x,null)}function E(A,v,w,z){let P=null;const R=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)P=R;else if(P=w.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const I=P.uuid,Z=v.uuid;let L=c[I];L===void 0&&(L={},c[I]=L);let H=L[Z];H===void 0&&(H=P.clone(),L[Z]=H,v.addEventListener("dispose",T)),P=H}if(P.visible=v.visible,P.wireframe=v.wireframe,z===nr?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:h[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const I=i.properties.get(P);I.light=w}return P}function S(A,v,w,z,P,R){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&R===nr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);const L=e.update(A),H=A.material;if(Array.isArray(H)){const te=L.groups;for(let G=0,W=te.length;G<W;G++){const D=te[G],K=H[D.materialIndex];if(K&&K.visible){const oe=E(A,K,z,R);A.onBeforeShadow(i,A,v,w,L,oe,D),i.renderBufferDirect(w,null,L,oe,A,D),A.onAfterShadow(i,A,v,w,L,oe,D)}}}else if(H.visible){const te=E(A,H,z,R);A.onBeforeShadow(i,A,v,w,L,te,null),i.renderBufferDirect(w,null,L,te,A,null),A.onAfterShadow(i,A,v,w,L,te,null)}}const Z=A.children;for(let L=0,H=Z.length;L<H;L++)S(Z[L],v,w,z,P,R)}function T(A){A.target.removeEventListener("dispose",T);for(const w in c){const z=c[w],P=A.target.uuid;P in z&&(z[P].dispose(),delete z[P])}}}function Lg(i,e){function t(){let C=!1;const ae=new bt;let Q=null;const de=new bt(0,0,0,0);return{setMask:function(_e){Q!==_e&&!C&&(i.colorMask(_e,_e,_e,_e),Q=_e)},setLocked:function(_e){C=_e},setClear:function(_e,xe,Be,Qe,pe){pe===!0&&(_e*=Qe,xe*=Qe,Be*=Qe),ae.set(_e,xe,Be,Qe),de.equals(ae)===!1&&(i.clearColor(_e,xe,Be,Qe),de.copy(ae))},reset:function(){C=!1,Q=null,de.set(-1,0,0,0)}}}function n(){let C=!1,ae=!1,Q=null,de=null,_e=null;return{setReversed:function(xe){if(ae!==xe){const Be=e.get("EXT_clip_control");xe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ae=xe;const Qe=_e;_e=null,this.setClear(Qe)}},getReversed:function(){return ae},setTest:function(xe){xe?ye(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(xe){Q!==xe&&!C&&(i.depthMask(xe),Q=xe)},setFunc:function(xe){if(ae&&(xe=Pf[xe]),de!==xe){switch(xe){case _a:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case va:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case Sa:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=xe}},setLocked:function(xe){C=xe},setClear:function(xe){_e!==xe&&(_e=xe,ae&&(xe=1-xe),i.clearDepth(xe))},reset:function(){C=!1,Q=null,de=null,_e=null,ae=!1}}}function r(){let C=!1,ae=null,Q=null,de=null,_e=null,xe=null,Be=null,Qe=null,pe=null;return{setTest:function(ze){C||(ze?ye(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(ze){ae!==ze&&!C&&(i.stencilMask(ze),ae=ze)},setFunc:function(ze,$e,we){(Q!==ze||de!==$e||_e!==we)&&(i.stencilFunc(ze,$e,we),Q=ze,de=$e,_e=we)},setOp:function(ze,$e,we){(xe!==ze||Be!==$e||Qe!==we)&&(i.stencilOp(ze,$e,we),xe=ze,Be=$e,Qe=we)},setLocked:function(ze){C=ze},setClear:function(ze){pe!==ze&&(i.clearStencil(ze),pe=ze)},reset:function(){C=!1,ae=null,Q=null,de=null,_e=null,xe=null,Be=null,Qe=null,pe=null}}}const s=new t,a=new n,o=new r;let l={};const c=new WeakMap;let u={},h={},d={},m=new WeakMap,_=[],x=null,f=!1,p=null,y=null,E=null,S=null,T=null,A=null,v=null,w=new tt(0,0,0),z=0,P=!1,R=null,I=null,Z=null,L=null,H=null;const te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,W=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=W>=1):D.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=W>=2);let K=null,oe={};const fe=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),ne=new bt().fromArray(fe),ve=new bt().fromArray(Ie);function Re(C,ae,Q,de){const _e=new Uint8Array(4),xe=i.createTexture();i.bindTexture(C,xe),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Q;Be++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ae+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return xe}const Fe={};Fe[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),a.setFunc(hr),Ee(!1),Me(jo),ye(i.CULL_FACE),he(Ii);function ye(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Oe(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function dt(C,ae){return d[C]!==ae?(i.bindFramebuffer(C,ae),d[C]=ae,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ve(C,ae){let Q=_,de=!1;if(C){Q=m.get(ae),Q===void 0&&(Q=[],m.set(ae,Q));const _e=C.textures;if(Q.length!==_e.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Be=_e.length;xe<Be;xe++)Q[xe]=i.COLOR_ATTACHMENT0+xe;Q.length=_e.length,de=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,de=!0);de&&i.drawBuffers(Q)}function Xe(C){return x!==C?(i.useProgram(C),x=C,!0):!1}const Je={[Ti]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};Je[jd]=i.MIN,Je[ef]=i.MAX;const le={[tf]:i.ZERO,[nf]:i.ONE,[rf]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[af]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[df]:i.CONSTANT_COLOR,[ff]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function he(C,ae,Q,de,_e,xe,Be,Qe,pe,ze){if(C===Ii){f===!0&&(Oe(i.BLEND),f=!1);return}if(f===!1&&(ye(i.BLEND),f=!0),C!==$d){if(C!==p||ze!==P){if((y!==Ti||T!==Ti)&&(i.blendEquation(i.FUNC_ADD),y=Ti,T=Ti),ze)switch(C){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",C);break}else switch(C){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tl:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nl:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",C);break}E=null,S=null,A=null,v=null,w.set(0,0,0),z=0,p=C,P=ze}return}_e=_e||ae,xe=xe||Q,Be=Be||de,(ae!==y||_e!==T)&&(i.blendEquationSeparate(Je[ae],Je[_e]),y=ae,T=_e),(Q!==E||de!==S||xe!==A||Be!==v)&&(i.blendFuncSeparate(le[Q],le[de],le[xe],le[Be]),E=Q,S=de,A=xe,v=Be),(Qe.equals(w)===!1||pe!==z)&&(i.blendColor(Qe.r,Qe.g,Qe.b,pe),w.copy(Qe),z=pe),p=C,P=!1}function me(C,ae){C.side===Rn?Oe(i.CULL_FACE):ye(i.CULL_FACE);let Q=C.side===Kt;ae&&(Q=!Q),Ee(Q),C.blending===lr&&C.transparent===!1?he(Ii):he(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);const de=C.stencilWrite;o.setTest(de),de&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ue(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(C){R!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),R=C)}function Me(C){C!==Yd?(ye(i.CULL_FACE),C!==I&&(C===jo?i.cullFace(i.BACK):C===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),I=C}function He(C){C!==Z&&(G&&i.lineWidth(C),Z=C)}function Ue(C,ae,Q){C?(ye(i.POLYGON_OFFSET_FILL),(L!==ae||H!==Q)&&(L=ae,H=Q,a.getReversed()&&(ae=-ae,Q=-Q),i.polygonOffset(ae,Q))):Oe(i.POLYGON_OFFSET_FILL)}function Ye(C){C?ye(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function We(C){C===void 0&&(C=i.TEXTURE0+te-1),K!==C&&(i.activeTexture(C),K=C)}function et(C,ae,Q){Q===void 0&&(K===null?Q=i.TEXTURE0+te-1:Q=K);let de=oe[Q];de===void 0&&(de={type:void 0,texture:void 0},oe[Q]=de),(de.type!==C||de.texture!==ae)&&(K!==Q&&(i.activeTexture(Q),K=Q),i.bindTexture(C,ae||Fe[C]),de.type=C,de.texture=ae)}function B(){const C=oe[K];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(C){ot("WebGLState:",C)}}function Ke(){try{i.compressedTexImage3D(...arguments)}catch(C){ot("WebGLState:",C)}}function ce(){try{i.texSubImage2D(...arguments)}catch(C){ot("WebGLState:",C)}}function J(){try{i.texSubImage3D(...arguments)}catch(C){ot("WebGLState:",C)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(C){ot("WebGLState:",C)}}function N(){try{i.compressedTexSubImage3D(...arguments)}catch(C){ot("WebGLState:",C)}}function k(){try{i.texStorage2D(...arguments)}catch(C){ot("WebGLState:",C)}}function M(){try{i.texStorage3D(...arguments)}catch(C){ot("WebGLState:",C)}}function g(){try{i.texImage2D(...arguments)}catch(C){ot("WebGLState:",C)}}function U(){try{i.texImage3D(...arguments)}catch(C){ot("WebGLState:",C)}}function se(C){return h[C]!==void 0?h[C]:i.getParameter(C)}function V(C,ae){h[C]!==ae&&(i.pixelStorei(C,ae),h[C]=ae)}function ie(C){ne.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),ne.copy(C))}function re(C){ve.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ve.copy(C))}function X(C,ae){let Q=c.get(ae);Q===void 0&&(Q=new WeakMap,c.set(ae,Q));let de=Q.get(C);de===void 0&&(de=i.getUniformBlockIndex(ae,C.name),i.uniformBlockBinding(ae,de,de),Q.set(C,de))}function j(C,ae,Q){const _e=c.get(ae).get(C);l[_e]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,Q),l[_e]=Q)}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,oe={},d={},l={},m=new WeakMap,_=[],x=null,f=!1,p=null,y=null,E=null,S=null,T=null,A=null,v=null,w=new tt(0,0,0),z=0,P=!1,R=null,I=null,Z=null,L=null,H=null,ne.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ye,disable:Oe,bindFramebuffer:dt,drawBuffers:Ve,useProgram:Xe,setBlending:he,setMaterial:me,setFlipSided:Ee,setCullFace:Me,setLineWidth:He,setPolygonOffset:Ue,setScissorTest:Ye,activeTexture:We,bindTexture:et,unbindTexture:B,compressedTexImage2D:Mt,compressedTexImage3D:Ke,texImage2D:g,texImage3D:U,pixelStorei:V,getParameter:se,updateUBOMapping:X,uniformBlockBinding:j,texStorage2D:k,texStorage3D:M,texSubImage2D:ce,texSubImage3D:J,compressedTexSubImage2D:Y,compressedTexSubImage3D:N,scissor:ie,viewport:re,reset:ue}}function Ig(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,h=new Set;let d;const m=new WeakMap,_=new Set,x=new FinalizationRegistry(M=>_.delete(M));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(M,g){return f?new OffscreenCanvas(M,g):hs("canvas")}function y(M,g,U){let se=1;const V=k(M);if((V.width>U||V.height>U)&&(se=U/Math.max(V.width,V.height)),se<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const ie=Math.floor(se*V.width),re=Math.floor(se*V.height);d===void 0&&(d=p(ie,re));const X=g?p(ie,re):d;return X.width=ie,X.height=re,X.getContext("2d").drawImage(M,0,0,ie,re),Ge("WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+ie+"x"+re+")."),X}else return"data"in M&&Ge("WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),M;return M}function E(M){return M.generateMipmaps}function S(M){i.generateMipmap(M)}function T(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(M,g,U,se,V,ie=!1){if(M!==null){if(i[M]!==void 0)return i[M];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let re;se&&(re=e.get("EXT_texture_norm16"),re||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=g;if(g===i.RED&&(U===i.FLOAT&&(X=i.R32F),U===i.HALF_FLOAT&&(X=i.R16F),U===i.UNSIGNED_BYTE&&(X=i.R8),U===i.UNSIGNED_SHORT&&re&&(X=re.R16_EXT),U===i.SHORT&&re&&(X=re.R16_SNORM_EXT)),g===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.R8UI),U===i.UNSIGNED_SHORT&&(X=i.R16UI),U===i.UNSIGNED_INT&&(X=i.R32UI),U===i.BYTE&&(X=i.R8I),U===i.SHORT&&(X=i.R16I),U===i.INT&&(X=i.R32I)),g===i.RG&&(U===i.FLOAT&&(X=i.RG32F),U===i.HALF_FLOAT&&(X=i.RG16F),U===i.UNSIGNED_BYTE&&(X=i.RG8),U===i.UNSIGNED_SHORT&&re&&(X=re.RG16_EXT),U===i.SHORT&&re&&(X=re.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RG8UI),U===i.UNSIGNED_SHORT&&(X=i.RG16UI),U===i.UNSIGNED_INT&&(X=i.RG32UI),U===i.BYTE&&(X=i.RG8I),U===i.SHORT&&(X=i.RG16I),U===i.INT&&(X=i.RG32I)),g===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGB8UI),U===i.UNSIGNED_SHORT&&(X=i.RGB16UI),U===i.UNSIGNED_INT&&(X=i.RGB32UI),U===i.BYTE&&(X=i.RGB8I),U===i.SHORT&&(X=i.RGB16I),U===i.INT&&(X=i.RGB32I)),g===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),U===i.UNSIGNED_INT&&(X=i.RGBA32UI),U===i.BYTE&&(X=i.RGBA8I),U===i.SHORT&&(X=i.RGBA16I),U===i.INT&&(X=i.RGBA32I)),g===i.RGB&&(U===i.UNSIGNED_SHORT&&re&&(X=re.RGB16_EXT),U===i.SHORT&&re&&(X=re.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),g===i.RGBA){const j=ie?fs:st.getTransfer(V);U===i.FLOAT&&(X=i.RGBA32F),U===i.HALF_FLOAT&&(X=i.RGBA16F),U===i.UNSIGNED_BYTE&&(X=j===ht?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&re&&(X=re.RGBA16_EXT),U===i.SHORT&&re&&(X=re.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(M,g){let U;return M?g===null||g===xn||g===Ni?U=i.DEPTH24_STENCIL8:g===fn?U=i.DEPTH32F_STENCIL8:g===mr&&(U=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===xn||g===Ni?U=i.DEPTH_COMPONENT24:g===fn?U=i.DEPTH_COMPONENT32F:g===mr&&(U=i.DEPTH_COMPONENT16),U}function w(M,g){return E(M)===!0||M.isFramebufferTexture&&M.minFilter!==Ft&&M.minFilter!==$t?Math.log2(Math.max(g.width,g.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?g.mipmaps.length:1}function z(M){const g=new WeakRef(M);n.get(M).__ref=g,_.add(g),x.register(M,g,g)}function P(M){const g=n.get(M).__ref;g!==void 0&&(_.delete(g),x.unregister(g))}function R(M){Z(M.target)}function I(M){L(M.target)}function Z(M){M.removeEventListener("dispose",R),P(M),te(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&h.delete(M)}function L(M){M.removeEventListener("dispose",I),P(M),W(M)}function H(){for(const M of _){const g=M.deref();g!==void 0&&(g.isRenderTarget===!0?L(g):Z(g))}_.clear(),h.clear()}function te(M){const g=n.get(M);if(g.__webglInit===void 0)return;const U=M.source,se=m.get(U);if(se){const V=se[g.__cacheKey];V.usedTimes--,V.usedTimes===0&&G(M),Object.keys(se).length===0&&m.delete(U)}n.remove(M)}function G(M){const g=n.get(M);i.deleteTexture(g.__webglTexture);const U=M.source,se=m.get(U);delete se[g.__cacheKey],a.memory.textures--}function W(M){const g=n.get(M);g.__depthDisposeCallback&&g.__depthDisposeCallback();const U=M.depthTexture;if(U&&U.renderTarget===M&&Z(U),M.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(g.__webglFramebuffer[V]))for(let ie=0;ie<g.__webglFramebuffer[V].length;ie++)i.deleteFramebuffer(g.__webglFramebuffer[V][ie]);else i.deleteFramebuffer(g.__webglFramebuffer[V]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[V])}else{if(Array.isArray(g.__webglFramebuffer))for(let V=0;V<g.__webglFramebuffer.length;V++)i.deleteFramebuffer(g.__webglFramebuffer[V]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let V=0;V<g.__webglColorRenderbuffer.length;V++)g.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[V]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const se=M.textures;for(let V=0,ie=se.length;V<ie;V++){const re=n.get(se[V]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(se[V])}n.remove(M)}let D=0;function K(){D=0}function oe(){return D}function fe(M){D=M}function Ie(){const M=D;return M>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+r.maxTextures),D+=1,M}function ne(M){const g=[];return g.push(M.wrapS),g.push(M.wrapT),g.push(M.wrapR||0),g.push(M.magFilter),g.push(M.minFilter),g.push(M.anisotropy),g.push(M.internalFormat),g.push(M.format),g.push(M.type),g.push(M.generateMipmaps),g.push(M.mipmapsAutoUpdate),g.push(M.premultiplyAlpha),g.push(M.flipY),g.push(M.unpackAlignment),g.push(M.colorSpace),g.join()}function ve(M,g){const U=n.get(M);if(M.isVideoTexture&&Y(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&U.__version!==M.version){const se=M.image;if(se===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{me(U,M,g);return}}else M.isExternalTexture&&(U.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+g)}function Re(M,g){const U=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){me(U,M,g);return}else M.isExternalTexture&&(U.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+g)}function Fe(M,g){const U=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){me(U,M,g);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+g)}function ye(M,g){const U=n.get(M);if(M.version>0&&U.__version!==M.version){Ee(U,M,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+g)}const Oe={[ba]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},dt={[Ft]:i.NEAREST,[gf]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[Ls]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Ve={[yf]:i.NEVER,[Jc]:i.ALWAYS,[Mf]:i.LESS,[Yc]:i.LEQUAL,[bf]:i.EQUAL,[Zc]:i.GEQUAL,[Ef]:i.GREATER,[wf]:i.NOTEQUAL};function Xe(M,g){if(g.type===fn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===$t||g.magFilter===Ls||g.magFilter===Ar||g.magFilter===Gn||g.minFilter===$t||g.minFilter===Ls||g.minFilter===Ar||g.minFilter===Gn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,Oe[g.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Oe[g.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Oe[g.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,dt[g.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,dt[g.minFilter]),g.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Ve[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ft||g.minFilter!==Ar&&g.minFilter!==Gn||g.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Je(M,g){let U=!1;M.__webglInit===void 0&&(M.__webglInit=!0,g.addEventListener("dispose",R),z(g));const se=g.source;let V=m.get(se);V===void 0&&(V={},m.set(se,V));const ie=ne(g);if(ie!==M.__cacheKey){V[ie]===void 0&&(V[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),V[ie].usedTimes++;const re=V[M.__cacheKey];re!==void 0&&(V[M.__cacheKey].usedTimes--,re.usedTimes===0&&G(g)),M.__cacheKey=ie,M.__webglTexture=V[ie].texture}return U}function le(M,g,U){return Math.floor(Math.floor(M/U)/g)}function he(M,g,U,se){const ie=M.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,U,se,g.data);else{ie.sort((C,ae)=>C.start-ae.start);let re=0;for(let C=1;C<ie.length;C++){const ae=ie[re],Q=ie[C],de=ae.start+ae.count,_e=le(Q.start,g.width,4),xe=le(ae.start,g.width,4);Q.start<=de+1&&_e===xe&&le(Q.start+Q.count-1,g.width,4)===_e?ae.count=Math.max(ae.count,Q.start+Q.count-ae.start):(++re,ie[re]=Q)}ie.length=re+1;const X=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let C=0,ae=ie.length;C<ae;C++){const Q=ie[C],de=Math.floor(Q.start/4),_e=Math.ceil(Q.count/4),xe=de%g.width,Be=Math.floor(de/g.width),Qe=_e,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,xe,Be,Qe,pe,U,se,g.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function me(M,g,U){let se=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(se=i.TEXTURE_3D);const V=Je(M,g),ie=g.source;t.bindTexture(se,M.__webglTexture,i.TEXTURE0+U);const re=n.get(ie);if(ie.version!==re.__version||V===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const pe=st.getPrimaries(st.workingColorSpace),ze=g.colorSpace===kn?null:st.getPrimaries(g.colorSpace),$e=g.colorSpace===kn||pe===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let j=y(g.image,!1,r.maxTextureSize);j=N(g,j);const ue=s.convert(g.format,g.colorSpace),C=s.convert(g.type);let ae=A(g.internalFormat,ue,C,g.normalized,g.colorSpace,g.isVideoTexture);Xe(se,g);let Q;const de=g.mipmaps,_e=g.isVideoTexture!==!0,xe=re.__version===void 0||V===!0,Be=ie.dataReady,Qe=w(g,j);if(g.isDepthTexture)ae=v(g.format===Hn,g.type),xe&&(_e?t.texStorage2D(i.TEXTURE_2D,1,ae,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,ae,j.width,j.height,0,ue,C,null));else if(g.isDataTexture)if(de.length>0){_e&&xe&&t.texStorage2D(i.TEXTURE_2D,Qe,ae,de[0].width,de[0].height);for(let pe=0,ze=de.length;pe<ze;pe++)Q=de[pe],_e?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Q.width,Q.height,ue,C,Q.data):t.texImage2D(i.TEXTURE_2D,pe,ae,Q.width,Q.height,0,ue,C,Q.data);g.generateMipmaps=!1}else _e?(xe&&t.texStorage2D(i.TEXTURE_2D,Qe,ae,j.width,j.height),Be&&he(g,j,ue,C)):t.texImage2D(i.TEXTURE_2D,0,ae,j.width,j.height,0,ue,C,j.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){_e&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,ae,de[0].width,de[0].height,j.depth);for(let pe=0,ze=de.length;pe<ze;pe++)if(Q=de[pe],g.format!==gn)if(ue!==null)if(_e){if(Be)if(g.layerUpdates.size>0){const $e=Hl(Q.width,Q.height,g.format,g.type);for(const we of g.layerUpdates){const ft=Q.data.subarray(we*$e/Q.data.BYTES_PER_ELEMENT,(we+1)*$e/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,we,Q.width,Q.height,1,ue,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Q.width,Q.height,j.depth,ue,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,ae,Q.width,Q.height,j.depth,0,Q.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Q.width,Q.height,j.depth,ue,C,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,ae,Q.width,Q.height,j.depth,0,ue,C,Q.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{_e&&xe&&t.texStorage2D(i.TEXTURE_2D,Qe,ae,de[0].width,de[0].height);for(let pe=0,ze=de.length;pe<ze;pe++)Q=de[pe],g.format!==gn?ue!==null?_e?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Q.width,Q.height,ue,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,ae,Q.width,Q.height,0,Q.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Q.width,Q.height,ue,C,Q.data):t.texImage2D(i.TEXTURE_2D,pe,ae,Q.width,Q.height,0,ue,C,Q.data)}else if(g.isDataArrayTexture)if(_e){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,ae,j.width,j.height,j.depth),Be)if(g.layerUpdates.size>0){const pe=Hl(j.width,j.height,g.format,g.type);for(const ze of g.layerUpdates){const $e=j.data.subarray(ze*pe/j.data.BYTES_PER_ELEMENT,(ze+1)*pe/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,j.width,j.height,1,ue,C,$e)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,C,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,j.width,j.height,j.depth,0,ue,C,j.data);else if(g.isData3DTexture)_e?(xe&&t.texStorage3D(i.TEXTURE_3D,Qe,ae,j.width,j.height,j.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,C,j.data)):t.texImage3D(i.TEXTURE_3D,0,ae,j.width,j.height,j.depth,0,ue,C,j.data);else if(g.isFramebufferTexture){if(xe)if(_e)t.texStorage2D(i.TEXTURE_2D,Qe,ae,j.width,j.height);else{let pe=j.width,ze=j.height;for(let $e=0;$e<Qe;$e++)t.texImage2D(i.TEXTURE_2D,$e,ae,pe,ze,0,ue,C,null),pe>>=1,ze>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){const pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),j.parentNode!==pe){pe.appendChild(j),h.add(g),pe.onpaint=ze=>{const $e=ze.changedElements;for(const we of h)$e.includes(we.image)&&(we.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const $e=i.RGBA,we=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$e,we,ft,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(_e&&xe){const pe=k(de[0]);t.texStorage2D(i.TEXTURE_2D,Qe,ae,pe.width,pe.height)}for(let pe=0,ze=de.length;pe<ze;pe++)Q=de[pe],_e?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ue,C,Q):t.texImage2D(i.TEXTURE_2D,pe,ae,ue,C,Q);g.generateMipmaps=!1}else if(_e){if(xe){const pe=k(j);t.texStorage2D(i.TEXTURE_2D,Qe,ae,pe.width,pe.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,C,j)}else t.texImage2D(i.TEXTURE_2D,0,ae,ue,C,j);E(g)&&g.mipmapsAutoUpdate===!0&&S(se),re.__version=ie.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function Ee(M,g,U){if(g.image.length!==6)return;const se=Je(M,g),V=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+U);const ie=n.get(V);if(V.version!==ie.__version||se===!0){t.activeTexture(i.TEXTURE0+U);const re=st.getPrimaries(st.workingColorSpace),X=g.colorSpace===kn?null:st.getPrimaries(g.colorSpace),j=g.colorSpace===kn||re===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ue=g.isCompressedTexture||g.image[0].isCompressedTexture,C=g.image[0]&&g.image[0].isDataTexture,ae=[];for(let we=0;we<6;we++)!ue&&!C?ae[we]=y(g.image[we],!0,r.maxCubemapSize):ae[we]=C?g.image[we].image:g.image[we],ae[we]=N(g,ae[we]);const Q=ae[0],de=s.convert(g.format,g.colorSpace),_e=s.convert(g.type);let xe=A(g.internalFormat,de,_e,g.normalized,g.colorSpace);const Be=g.isVideoTexture!==!0,Qe=ie.__version===void 0||se===!0,pe=V.dataReady;let ze=w(g,Q);Xe(i.TEXTURE_CUBE_MAP,g);let $e;if(g.isDepthTexture){if(xe=v(g.format===Hn,g.type),Qe)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,Q.width,Q.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,Q.width,Q.height,0,de,_e,null)}else if(ue){Be&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,xe,Q.width,Q.height);for(let we=0;we<6;we++){$e=ae[we].mipmaps;for(let ft=0;ft<$e.length;ft++){const It=$e[ft];g.format!==gn?de!==null?Be?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,0,0,It.width,It.height,de,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,xe,It.width,It.height,0,It.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,0,0,It.width,It.height,de,_e,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft,xe,It.width,It.height,0,de,_e,It.data)}}}else{if($e=g.mipmaps,Be&&Qe){$e.length>0&&ze++;const we=k(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,xe,we.width,we.height)}for(let we=0;we<6;we++)if(C){Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ae[we].width,ae[we].height,de,_e,ae[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,ae[we].width,ae[we].height,0,de,_e,ae[we].data);for(let ft=0;ft<$e.length;ft++){const Un=$e[ft].image[we].image;Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,0,0,Un.width,Un.height,de,_e,Un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,xe,Un.width,Un.height,0,de,_e,Un.data)}}else{Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,de,_e,ae[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,de,_e,ae[we]);for(let ft=0;ft<$e.length;ft++){const It=$e[ft];Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,0,0,de,_e,It.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ft+1,xe,de,_e,It.image[we])}}}E(g)&&g.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ie.__version=V.version,g.onUpdate&&g.onUpdate(g)}M.__version=g.version}function Me(M,g,U,se,V,ie){const re=s.convert(U.format,U.colorSpace),X=s.convert(U.type),j=A(U.internalFormat,re,X,U.normalized,U.colorSpace),ue=n.get(g),C=n.get(U);if(C.__renderTarget=g,!ue.__hasExternalTextures){const ae=Math.max(1,g.width>>ie),Q=Math.max(1,g.height>>ie);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?t.texImage3D(V,ie,j,ae,Q,g.depth,0,re,X,null):t.texImage2D(V,ie,j,ae,Q,0,re,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),J(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,V,C.__webglTexture,0,ce(g)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,V,C.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(M,g,U){if(i.bindRenderbuffer(i.RENDERBUFFER,M),g.depthBuffer){const se=g.depthTexture,V=se&&se.isDepthTexture?se.type:null,ie=v(g.stencilBuffer,V),re=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;J(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(g),ie,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(g),ie,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ie,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,M)}else{const se=g.textures;for(let V=0;V<se.length;V++){const ie=se[V],re=s.convert(ie.format,ie.colorSpace),X=s.convert(ie.type),j=A(ie.internalFormat,re,X,ie.normalized,ie.colorSpace);J(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(g),j,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(g),j,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,j,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(M,g,U){const se=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const V=n.get(g.depthTexture);V.__renderTarget=g;const ie=se?g.depthTexture.image[0]:g.depthTexture.image;(!V.__webglTexture||ie.width!==g.width||ie.height!==g.height)&&(ie.width=g.width,ie.height=g.height,g.depthTexture.needsUpdate=!0),se?ye(g.depthTexture,0):ve(g.depthTexture,0);const re=V.__webglTexture,X=ce(g),j=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,ue=g.depthTexture.format===Hn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===qn)J(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,j,re,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ue,j,re,0);else if(g.depthTexture.format===Hn)J(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,j,re,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ue,j,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(M){const g=n.get(M),U=M.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==M.depthTexture){const se=M.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),se){const V=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,se.removeEventListener("dispose",V)};se.addEventListener("dispose",V),g.__depthDisposeCallback=V}g.__boundDepthTexture=se}if(M.depthTexture&&!g.__autoAllocateDepthBuffer)if(U)for(let se=0;se<6;se++)Ue(g.__webglFramebuffer[se],M,se);else M.texture.mipmaps.length>0?Ue(g.__webglFramebuffer[0],M,0):Ue(g.__webglFramebuffer,M,0);else if(U){g.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[se]),g.__webglDepthbuffer[se]===void 0)g.__webglDepthbuffer[se]=i.createRenderbuffer(),He(g.__webglDepthbuffer[se],M,!1);else{const V=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=g.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,ie)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),He(g.__webglDepthbuffer,M,!1);else{const V=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(M,g,U){const se=n.get(M);g!==void 0&&Me(se.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ye(M)}function et(M){const g=M.texture,U=n.get(M),se=n.get(g);M.addEventListener("dispose",I),z(M);const V=M.textures,ie=M.isWebGLCubeRenderTarget===!0,re=V.length>1;if(re||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=g.version,a.memory.textures++),ie){U.__webglFramebuffer=[];for(let X=0;X<6;X++)if(g.mipmaps.length>0){U.__webglFramebuffer[X]=[];for(let j=0;j<g.mipmaps.length;j++)U.__webglFramebuffer[X][j]=i.createFramebuffer()}else U.__webglFramebuffer[X]=i.createFramebuffer()}else{if(g.mipmaps.length>0){U.__webglFramebuffer=[];for(let X=0;X<g.mipmaps.length;X++)U.__webglFramebuffer[X]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(re)for(let X=0,j=V.length;X<j;X++){const ue=n.get(V[X]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&J(M)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let X=0;X<V.length;X++){const j=V[X];U.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[X]);const ue=s.convert(j.format,j.colorSpace),C=s.convert(j.type),ae=A(j.internalFormat,ue,C,j.normalized,j.colorSpace,M.isXRRenderTarget===!0),Q=ce(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,ae,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,U.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),He(U.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,g);for(let X=0;X<6;X++)if(g.mipmaps.length>0)for(let j=0;j<g.mipmaps.length;j++)Me(U.__webglFramebuffer[X][j],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,j);else Me(U.__webglFramebuffer[X],M,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);E(g)?S(i.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}else if(re){for(let X=0,j=V.length;X<j;X++){const ue=V[X],C=n.get(ue);let ae=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ae=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,C.__webglTexture),Xe(ae,ue),Me(U.__webglFramebuffer,M,ue,i.COLOR_ATTACHMENT0+X,ae,0),E(ue)&&S(ae)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(X=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,se.__webglTexture),Xe(X,g),g.mipmaps.length>0)for(let j=0;j<g.mipmaps.length;j++)Me(U.__webglFramebuffer[j],M,g,i.COLOR_ATTACHMENT0,X,j);else Me(U.__webglFramebuffer,M,g,i.COLOR_ATTACHMENT0,X,0);E(g)?S(X):g.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&Ye(M)}function B(M){const g=M.textures;for(let U=0,se=g.length;U<se;U++){const V=g[U];if(E(V)&&V.mipmapsAutoUpdate===!0){const ie=T(M),re=n.get(V).__webglTexture;t.bindTexture(ie,re),S(ie),t.unbindTexture()}}}const Mt=[];function Ke(M){if(M.samples>0){if(J(M)===!1){const g=M.textures,U=M.width,se=M.height;let V=i.COLOR_BUFFER_BIT;const ie=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(M),X=g.length>1;if(X)for(let ue=0;ue<g.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ue=0;ue<g.length;ue++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[ue]);const C=n.get(g[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,U,se,0,0,U,se,V,i.NEAREST),l===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+ue),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&Mt.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ue=0;ue<g.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,re.__webglColorRenderbuffer[ue]);const C=n.get(g[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){const g=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function ce(M){return Math.min(r.maxSamples,M.samples)}function J(M){const g=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Y(M){const g=a.render.frame;u.get(M)!==g&&(u.set(M,g),M.update())}function N(M,g){const U=M.colorSpace,se=M.format,V=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||U!==ds&&U!==kn&&(st.getTransfer(U)===ht?(se!==gn||V!==en)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",U)),g}function k(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=K,this.getTextureUnits=oe,this.setTextureUnits=fe,this.setTexture2D=ve,this.setTexture2DArray=Re,this.setTexture3D=Fe,this.setTextureCube=ye,this.rebindTextures=We,this.setupRenderTarget=et,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=J,this.dispose=H}function Ug(i,e){function t(n,r=kn){let s;const a=st.getTransfer(r);if(n===en)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===fo)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===gn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===Hn)return i.DEPTH_STENCIL;if(n===mo)return i.RED;if(n===_o)return i.RED_INTEGER;if(n===oi)return i.RG;if(n===go)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===ts||n===ns||n===is||n===rs)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ts)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ts)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ns)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===is)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Aa||n===Ta||n===Ra)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ta)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ca||n===Pa||n===La||n===Ia||n===Ua||n===cs||n===Da)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ca||n===Pa)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===La)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ia)return s.COMPRESSED_R11_EAC;if(n===Ua)return s.COMPRESSED_SIGNED_R11_EAC;if(n===cs)return s.COMPRESSED_RG11_EAC;if(n===Da)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Na||n===Fa||n===Oa||n===Ba||n===Va||n===za||n===ka||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Na)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ba)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===za)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ga)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wa)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===$a||n===Ka)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ja)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qa||n===ja||n===us||n===eo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ja)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===us)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ng=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Fg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ci({vertexShader:Dg,fragmentShader:Ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Og extends ui{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,_=null;const x=typeof XRWebGLBinding<"u",f=new Fg,p={},y=t.getContextAttributes();let E=null,S=null;const T=[],A=[],v=new ge;let w=null,z=null;const P=new un;P.viewport=new bt;const R=new un;R.viewport=new bt;const I=[P,R],Z=new Jh;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ve=T[ne];return ve===void 0&&(ve=new zs,T[ne]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ne){let ve=T[ne];return ve===void 0&&(ve=new zs,T[ne]=ve),ve.getGripSpace()},this.getHand=function(ne){let ve=T[ne];return ve===void 0&&(ve=new zs,T[ne]=ve),ve.getHandSpace()};function te(ne){const ve=A.indexOf(ne.inputSource);if(ve===-1)return;const Re=T[ve];Re!==void 0&&(Re.update(ne.inputSource,ne.frame,c||a),Re.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",W);for(let ne=0;ne<T.length;ne++){const ve=A[ne];ve!==null&&(A[ne]=null,T[ne].disconnect(ve))}L=null,H=null,f.reset();for(const ne in p)delete p[ne];if(e.setRenderTarget(E),m=null,d=null,h=null,r=null,S=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),z!==null){const ne=z.camera;ne.fov=z.fov,ne.zoom=z.zoom,ne.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",G),r.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Fe=null,ye=null;y.depth&&(ye=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=y.stencil?Hn:qn,Fe=y.stencil?Ni:xn);const Oe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new vn(d.textureWidth,d.textureHeight,{format:gn,type:en,depthTexture:new Fi(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Re),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new vn(m.framebufferWidth,m.framebufferHeight,{format:gn,type:en,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ie.setContext(r),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function W(ne){for(let ve=0;ve<ne.removed.length;ve++){const Re=ne.removed[ve],Fe=A.indexOf(Re);Fe>=0&&(A[Fe]=null,T[Fe].disconnect(Re))}for(let ve=0;ve<ne.added.length;ve++){const Re=ne.added[ve];let Fe=A.indexOf(Re);if(Fe===-1){for(let Oe=0;Oe<T.length;Oe++)if(Oe>=A.length){A.push(Re),Fe=Oe;break}else if(A[Oe]===null){A[Oe]=Re,Fe=Oe;break}if(Fe===-1)break}const ye=T[Fe];ye&&ye.connect(Re)}}function D(ne,ve){ve===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ve.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let ve=ne.near,Re=ne.far;f.texture!==null&&(f.depthNear>0&&(ve=f.depthNear),f.depthFar>0&&(Re=f.depthFar)),Z.near=R.near=P.near=ve,Z.far=R.far=P.far=Re,(L!==Z.near||H!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),L=Z.near,H=Z.far),Z.layers.mask=ne.layers.mask|6,P.layers.mask=Z.layers.mask&-5,R.layers.mask=Z.layers.mask&-3;const Fe=ne.parent,ye=Z.cameras;D(Z,Fe);for(let Oe=0;Oe<ye.length;Oe++)D(ye[Oe],Fe);Z.projectionMatrix.copy(P.projectionMatrix),Z.projectionMatrixInverse.copy(P.projectionMatrixInverse),z===null&&ne.isPerspectiveCamera&&(z={camera:ne,fov:ne.fov,zoom:ne.zoom}),K(ne,Z,Fe)};function K(ne,ve,Re){Re===null?ne.matrix.copy(ve.matrixWorld):(ne.matrix.copy(Re.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ve.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ve.projectionMatrix),ne.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=no*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ne)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(Z)},this.getCameraTexture=function(ne){return p[ne]};let oe=null;function fe(ne,ve){if(u=ve.getViewerPose(c||a),_=ve,u!==null){const Re=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Fe=!1;Re.length!==Z.cameras.length&&(Z.cameras.length=0,Fe=!0);for(let Ve=0;Ve<Re.length;Ve++){const Xe=Re[Ve];let Je=null;if(m!==null)Je=m.getViewport(Xe);else{const he=h.getViewSubImage(d,Xe);Je=he.viewport,Ve===0&&(e.setRenderTargetTextures(S,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(S))}let le=I[Ve];le===void 0&&(le=new un,le.layers.enable(Ve),le.viewport=new bt,I[Ve]=le),le.matrix.fromArray(Xe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Xe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Je.x,Je.y,Je.width,Je.height),Ve===0&&(Z.matrix.copy(le.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Fe===!0&&Z.cameras.push(le)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const Ve=h.getDepthInformation(Re[0]);Ve&&Ve.isValid&&Ve.texture&&f.init(Ve,r.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ve=0;Ve<Re.length;Ve++){const Xe=Re[Ve].camera;if(Xe){let Je=p[Xe];Je||(Je=new ou,p[Xe]=Je);const le=h.getCameraImage(Xe);Je.sourceTexture=le}}}}for(let Re=0;Re<T.length;Re++){const Fe=A[Re],ye=T[Re];Fe!==null&&ye!==void 0&&ye.update(Fe,ve,c||a)}oe&&oe(ne,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),_=null}const Ie=new yu;Ie.setAnimationLoop(fe),this.setAnimationLoop=function(ne){oe=ne},this.dispose=function(){}}}const Bg=new ct,Lu=new Ze;Lu.set(-1,0,0,0,1,0,0,0,1);function Vg(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,vu(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function r(f,p,y,E,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(f,p):p.isMeshLambertMaterial?(s(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(f,p),h(f,p)):p.isMeshPhongMaterial?(s(f,p),u(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,S)):p.isMeshMatcapMaterial?(s(f,p),_(f,p)):p.isMeshDepthMaterial?s(f,p):p.isMeshDistanceMaterial?(s(f,p),x(f,p)):p.isMeshNormalMaterial?s(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,y,E):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Kt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Kt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const y=e.get(p),E=y.envMap,S=y.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Lu),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,y,E){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*y,f.scale.value=E*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function h(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,y){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){const y=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function zg(i,e,t,n){let r={},s={};function a(y,E){const S=E.program;n.uniformBlockBinding(y,S,r[y.id])}function o(y,E){let S=r[y.id];S===void 0&&(_(y),S=l(y),r[y.id]=S,y.addEventListener("dispose",f));const T=E.program;n.updateUBOMapping(y,T);const A=e.render.frame;s[y.id]!==A&&(c(y),s[y.id]=A)}function l(y){const E=i.createBuffer(),S=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){const E=r[y.id],S=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,v=S.length;A<v;A++){const w=S[A];if(Array.isArray(w))for(let z=0,P=w.length;z<P;z++)u(w[z],A,z,T);else u(w,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,E,S,T){if(d(y,E,S,T)===!0){const A=y.__offset,v=y.value;if(Array.isArray(v)){let w=0;for(let z=0;z<v.length;z++){const P=v[z],R=x(P,!0);h(P,y.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function h(y,E,S){typeof y=="number"||typeof y=="boolean"?E[S]=y:y.isMatrix3?(E[S]=y.elements[0],E[S+1]=y.elements[1],E[S+2]=y.elements[2],E[S+3]=0,E[S+4]=y.elements[3],E[S+5]=y.elements[4],E[S+6]=y.elements[5],E[S+7]=0,E[S+8]=y.elements[6],E[S+9]=y.elements[7],E[S+10]=y.elements[8],E[S+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-S),S):y.toArray(E,S)}function d(y,E,S,T){const A=y.value,v=E+"_"+S;if(Array.isArray(A)){T[v]===void 0&&(T[v]=[]);const w=T[v];let z=!1;for(let P=0;P<A.length;P++)m(A[P],w,P)===!0&&(z=!0);return z}return m(A,T,v)}function m(y,E,S){if(E[S]===void 0)return typeof y=="number"||typeof y=="boolean"?E[S]=y:ArrayBuffer.isView(y)?E[S]=y.slice():E[S]=y.clone(),!0;{const T=E[S];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function _(y){const E=y.uniforms;let S=0;const T=16;for(let v=0,w=E.length;v<w;v++){const z=Array.isArray(E[v])?E[v]:[E[v]];for(let P=0,R=z.length;P<R;P++){const I=z[P],Z=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(E[v])||Array.isArray(I.value);let H=S;for(let G=0,W=Z.length;G<W;G++){const D=Z[G],K=x(D,L),oe=S%T,fe=oe%K.boundary,Ie=oe+fe;S+=fe,Ie!==0&&T-Ie<K.storage&&(S+=T-Ie),G===0&&(H=S),S+=K.storage}const te=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new te((S-H)/Float32Array.BYTES_PER_ELEMENT),I.__offset=H}}const A=S%T;return A>0&&(S+=T-A),y.__size=S,y.__cache={},this}function x(y,E){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(y){const E=y.target;E.removeEventListener("dispose",f),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:p}}const kg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mn=null;function Gg(){return mn===null&&(mn=new iu(kg,16,16,oi,Sn),mn.name="DFG_LUT",mn.minFilter=$t,mn.magFilter=$t,mn.wrapS=Cn,mn.wrapT=Cn,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}class Hg{constructor(e={}){const{canvas:t=Rf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=en}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const x=m,f=new Set([vo,go,_o]),p=new Set([en,xn,mr,Ni,ho,po]),y=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let T=null,A=null;const v=[],w=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let R=!1,I=null,Z=null,L=null,H=null;this._outputColorSpace=qt;let te=0,G=0,W=null,D=-1,K=null;const oe=new bt,fe=new bt;let Ie=null;const ne=new tt(0);let ve=0,Re=t.width,Fe=t.height,ye=1,Oe=null,dt=null;const Ve=new bt(0,0,Re,Fe),Xe=new bt(0,0,Re,Fe);let Je=!1;const le=new gr,he=new Mo;let me=!1,Ee=!1;const Me=new ct,He=new F,Ue=new bt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function et(){return W===null?ye:1}let B=n;function Mt(b,O){return t.getContext(b,O)}let Ke,ce,J,Y,N,k,M,g,U,se,V,ie,re,X,j,ue,C,ae,Q,de,_e,xe,Be;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${co}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",we,!1),B===null){const O="webgl2";if(B=Mt(O,b),B===null)throw Mt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(b){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",we,!1),ot("WebGLRenderer: "+b.message),b}function Qe(){Ke=new qm(B),Ke.init(),_e=new Ug(B,Ke),ce=new Nm(B,Ke,e,_e),J=new Lg(B,Ke),ce.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),Z=B.createFramebuffer(),L=B.createFramebuffer(),H=B.createFramebuffer(),Y=new Jm(B),N=new gg,k=new Ig(B,Ke,J,N,ce,_e,Y),M=new Xm(P),g=new Kh(B),xe=new Um(B,g),U=new Ym(B,g,Y,xe),se=new Km(B,U,g,xe,Y),ae=new $m(B,ce,k),j=new Fm(N),V=new _g(P,M,Ke,ce,xe,j),ie=new Vg(P,N),re=new xg,X=new wg(Ke),C=new Im(P,M,J,se,_,l),ue=new Pg(P,se,ce),Be=new zg(B,Y,ce,J),Q=new Dm(B,Ke,Y),de=new Zm(B,Ke,Y),Y.programs=V.programs,P.capabilities=ce,P.extensions=Ke,P.properties=N,P.renderLists=re,P.shadowMap=ue,P.state=J,P.info=Y}x!==en&&(z=new jm(x,t.width,t.height,o,r,s));const pe=new Og(P,B);this.xr=pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const b=Ke.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ke.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(b){b!==void 0&&(ye=b,this.setSize(Re,Fe,!1))},this.getSize=function(b){return b.set(Re,Fe)},this.setSize=function(b,O,ee=!0){if(pe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=b,Fe=O,t.width=Math.floor(b*ye),t.height=Math.floor(O*ye),ee===!0&&(t.style.width=b+"px",t.style.height=O+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(Re*ye,Fe*ye).floor()},this.setDrawingBufferSize=function(b,O,ee){Re=b,Fe=O,ye=ee,t.width=Math.floor(b*ee),t.height=Math.floor(O*ee),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(x===en){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(oe)},this.getViewport=function(b){return b.copy(Ve)},this.setViewport=function(b,O,ee,q){b.isVector4?Ve.set(b.x,b.y,b.z,b.w):Ve.set(b,O,ee,q),J.viewport(oe.copy(Ve).multiplyScalar(et()).round())},this.getScissor=function(b){return b.copy(Xe)},this.setScissor=function(b,O,ee,q){b.isVector4?Xe.set(b.x,b.y,b.z,b.w):Xe.set(b,O,ee,q),J.scissor(fe.copy(Xe).multiplyScalar(et()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(b){J.setScissorTest(Je=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){dt=b},this.getClearColor=function(b){return b.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,ee=!0){let q=0;if(b){let $=!1;if(W!==null){const be=W.texture.format;$=f.has(be)}if($){const be=W.texture.type,Ce=p.has(be),Se=C.getClearColor(),Te=C.getClearAlpha(),De=Se.r,qe=Se.g,it=Se.b;Ce?(y[0]=De,y[1]=qe,y[2]=it,y[3]=Te,B.clearBufferuiv(B.COLOR,0,y)):(E[0]=De,E[1]=qe,E[2]=it,E[3]=Te,B.clearBufferiv(B.COLOR,0,E))}else q|=B.COLOR_BUFFER_BIT}O&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),I=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",we,!1),C.dispose(),re.dispose(),X.dispose(),k.dispose(),N.dispose(),M.dispose(),se.dispose(),U.dispose(),xe.dispose(),Be.dispose(),V.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Uo),pe.removeEventListener("sessionend",Do),$n.stop()};function ze(b){b.preventDefault(),sl("WebGLRenderer: Context Lost."),R=!0}function $e(){sl("WebGLRenderer: Context Restored."),R=!1;const b=Y.autoReset,O=ue.enabled,ee=ue.autoUpdate,q=ue.needsUpdate,$=ue.type;Qe(),Y.autoReset=b,ue.enabled=O,ue.autoUpdate=ee,ue.needsUpdate=q,ue.type=$}function we(b){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ft(b){const O=b.target;O.removeEventListener("dispose",ft),It(O)}function It(b){Un(b),N.remove(b)}function Un(b){const O=N.get(b).programs;O!==void 0&&(O.forEach(function(ee){V.releaseProgram(ee)}),b.isShaderMaterial&&V.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,ee,q,$,be){O===null&&(O=Ye);const Ce=$.isMesh&&$.matrixWorld.determinantAffine()<0,Se=Nu(b,O,ee,q,$);J.setMaterial(q,Ce);let Te=ee.index,De=1;if(q.wireframe===!0){if(Te=U.getWireframeAttribute(ee),Te===void 0)return;De=2}const qe=ee.drawRange,it=ee.attributes.position;let Pe=qe.start*De,rt=(qe.start+qe.count)*De;be!==null&&(Pe=Math.max(Pe,be.start*De),rt=Math.min(rt,(be.start+be.count)*De)),Te!==null?(Pe=Math.max(Pe,0),rt=Math.min(rt,Te.count)):it!=null&&(Pe=Math.max(Pe,0),rt=Math.min(rt,it.count));const Et=rt-Pe;if(Et<0||Et===1/0)return;xe.setup($,q,Se,ee,Te);let gt,mt=Q;if(Te!==null&&(gt=g.get(Te),mt=de,mt.setIndex(gt)),$.isMesh)q.wireframe===!0?(J.setLineWidth(q.wireframeLinewidth*et()),mt.setMode(B.LINES)):mt.setMode(B.TRIANGLES);else if($.isLine){let Bt=q.linewidth;Bt===void 0&&(Bt=1),J.setLineWidth(Bt*et()),$.isLineSegments?mt.setMode(B.LINES):$.isLineLoop?mt.setMode(B.LINE_LOOP):mt.setMode(B.LINE_STRIP)}else $.isPoints?mt.setMode(B.POINTS):$.isSprite&&mt.setMode(B.TRIANGLES);if($.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))mt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Bt=$._multiDrawStarts,Le=$._multiDrawCounts,Ht=$._multiDrawCount,lt=Te?g.get(Te).bytesPerElement:1,Kn=N.get(q).currentProgram.getUniforms();for(let Vt=0;Vt<Ht;Vt++)Kn.setValue(B,"_gl_DrawID",Vt),mt.render(Bt[Vt]/lt,Le[Vt])}else if($.isInstancedMesh)mt.renderInstances(Pe,Et,$.count);else if(ee.isInstancedBufferGeometry){const Bt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Le=Math.min(ee.instanceCount,Bt);mt.renderInstances(Pe,Et,Le)}else mt.render(Pe,Et)};function Io(b,O,ee,q){I!==null&&b.isNodeMaterial&&I.setObject(q,b),me===!0&&j.setState(b,ee,!1),b.transparent===!0&&b.side===Rn&&b.forceSinglePass===!1?(b.side=Kt,b.needsUpdate=!0,Hi(b,O,q),b.side=ai,b.needsUpdate=!0,Hi(b,O,q),b.side=Rn):Hi(b,O,q)}this.compile=function(b,O,ee=null){ee===null&&(ee=b),I!==null&&I.renderStart(b,O,ee),A=X.get(ee),A.init(O),w.push(A),ee.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),b!==ee&&b.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),Ee=this.localClippingEnabled,me=j.init(this.clippingPlanes,Ee),me===!0&&j.setGlobalState(this.clippingPlanes,O),I!==null&&ue.render(A.state.shadowsArray,ee,O);const q=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const be=$.material;if(be)if(Array.isArray(be))for(let Ce=0;Ce<be.length;Ce++){const Se=be[Ce];Io(Se,ee,O,$),q.add(Se)}else Io(be,ee,O,$),q.add(be)}),A=w.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(b,O,ee=null){const q=this.compile(b,O,ee);return new Promise($=>{function be(){if(q.forEach(function(Ce){const Te=N.get(Ce).currentProgram;(Te===void 0||Te.isReady())&&q.delete(Ce)}),q.size===0){$(b);return}setTimeout(be,10)}Ke.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Es=null;function Uu(b){Es&&Es(b)}function Uo(){$n.stop()}function Do(){$n.start()}const $n=new yu;$n.setAnimationLoop(Uu),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(b){Es=b,pe.setAnimationLoop(b),b===null?$n.stop():$n.start()},pe.addEventListener("sessionstart",Uo),pe.addEventListener("sessionend",Do),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(b,O);const ee=pe.enabled===!0&&pe.isPresenting===!0,q=z!==null&&(W===null||ee)&&z.begin(P,W);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(O),O=pe.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,O,W),A=X.get(b,w.length),A.init(O),A.state.textureUnits=k.getTextureUnits(),w.push(A),Me.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?he.setFromArrayCamera(O):le.setFromProjectionMatrix(Me,hn,O.reversedDepth),Ee=this.localClippingEnabled,me=j.init(this.clippingPlanes,Ee),T=re.get(b,v.length),T.init(),v.push(T),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){const Ce=P.xr.getDepthSensingMesh();Ce!==null&&ws(Ce,O,-1/0,P.sortObjects)}ws(b,O,0,P.sortObjects),T.finish(),I!==null&&I.updateLights(A.state.lightsArray),P.sortObjects===!0&&T.sort(Oe,dt),We=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,We&&C.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),me===!0&&j.beginShadows();const $=A.state.shadowsArray;if(ue.render($,b,O),me===!0&&j.endShadows(),(q&&z.hasRenderPass())===!1){const Ce=T.opaque,Se=T.transmissive;if(A.setupLights(),O.isArrayCamera){const Te=O.cameras;if(Se.length>0)for(let De=0,qe=Te.length;De<qe;De++){const it=Te[De];Fo(Ce,Se,b,it)}We&&C.render(b);for(let De=0,qe=Te.length;De<qe;De++){const it=Te[De];No(T,b,it,it.viewport)}}else Se.length>0&&Fo(Ce,Se,b,O),We&&C.render(b),No(T,b,O)}W!==null&&G===0&&(k.updateMultisampleRenderTarget(W),k.updateRenderTargetMipmap(W)),q&&z.end(P),b.isScene===!0&&b.onAfterRender(P,b,O),xe.resetDefaultState(),D=-1,K=null,w.pop(),w.length>0?(A=w[w.length-1],k.setTextureUnits(A.state.textureUnits),me===!0&&j.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,I!==null&&I.renderEnd()};function ws(b,O,ee,q){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)ee=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const Ce=O.isArrayCamera?he:le;if(!b.frustumCulled||b.intersectsFrustum(Ce)){q&&Ue.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Me);const Se=se.update(b),Te=b.material;Te.visible&&T.push(b,Se,Te,ee,Ue.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){const Ce=O.isArrayCamera?he:le;if(!b.frustumCulled||b.intersectsFrustum(Ce)){const Se=se.update(b),Te=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ue.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ue.copy(Se.boundingSphere.center)),Ue.applyMatrix4(b.matrixWorld).applyMatrix4(Me)),Array.isArray(Te)){const De=Se.groups;for(let qe=0,it=De.length;qe<it;qe++){const Pe=De[qe],rt=Te[Pe.materialIndex];rt&&rt.visible&&T.push(b,Se,rt,ee,Ue.z,Pe,O)}}else Te.visible&&T.push(b,Se,Te,ee,Ue.z,null,O)}}}const be=b.children;for(let Ce=0,Se=be.length;Ce<Se;Ce++)ws(be[Ce],O,ee,q)}function No(b,O,ee,q){const{opaque:$,transmissive:be,transparent:Ce}=b;A.setupLightsView(ee),me===!0&&j.setGlobalState(P.clippingPlanes,ee),q&&J.viewport(oe.copy(q)),$.length>0&&Mr($,O,ee),be.length>0&&Mr(be,O,ee),Ce.length>0&&Mr(Ce,O,ee),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Fo(b,O,ee,q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){const Pe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new vn(1,1,{generateMipmaps:!0,type:Pe?Sn:en,minFilter:Gn,samples:Math.max(4,ce.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const be=A.state.transmissionRenderTarget[q.id],Ce=q.viewport||oe;be.setSize(Ce.z*P.transmissionResolutionScale,Ce.w*P.transmissionResolutionScale);const Se=P.getRenderTarget(),Te=P.getActiveCubeFace(),De=P.getActiveMipmapLevel();P.setRenderTarget(be),P.getClearColor(ne),ve=P.getClearAlpha(),ve<1&&P.setClearColor(16777215,.5),P.clear(),We&&C.render(ee);const qe=P.toneMapping;P.toneMapping=Pn;const it=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),me===!0&&j.setGlobalState(P.clippingPlanes,q),Mr(b,ee,q),k.updateMultisampleRenderTarget(be),k.updateRenderTargetMipmap(be),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let rt=0,Et=O.length;rt<Et;rt++){const gt=O[rt],{object:mt,geometry:Bt,material:Le,group:Ht}=gt;if(Le.side===Rn&&mt.layers.test(q.layers)){const lt=Le.side;Le.side=Kt,Le.needsUpdate=!0,Oo(mt,ee,q,Bt,Le,Ht),Le.side=lt,Le.needsUpdate=!0,Pe=!0}}Pe===!0&&(k.updateMultisampleRenderTarget(be),k.updateRenderTargetMipmap(be))}P.setRenderTarget(Se,Te,De),P.setClearColor(ne,ve),it!==void 0&&(q.viewport=it),P.toneMapping=qe}function Mr(b,O,ee){const q=O.isScene===!0?O.overrideMaterial:null;for(let $=0,be=b.length;$<be;$++){const Ce=b[$],{object:Se,geometry:Te,group:De}=Ce;let qe=Ce.material;qe.allowOverride===!0&&q!==null&&(qe=q),Se.layers.test(ee.layers)&&Oo(Se,O,ee,Te,qe,De)}}function Oo(b,O,ee,q,$,be){I!==null&&$.isNodeMaterial&&I.setObject(b,$),b.onBeforeRender(P,O,ee,q,$,be),b.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(P,O,ee,q,b,be),$.transparent===!0&&$.side===Rn&&$.forceSinglePass===!1?($.side=Kt,$.needsUpdate=!0,P.renderBufferDirect(ee,O,q,$,b,be),$.side=ai,$.needsUpdate=!0,P.renderBufferDirect(ee,O,q,$,b,be),$.side=Rn):P.renderBufferDirect(ee,O,q,$,b,be),b.onAfterRender(P,O,ee,q,$,be)}function Bo(b){let O=0;for(const ee of b)ee.texture!==null&&O++;return O}function Hi(b,O,ee){O.isScene!==!0&&(O=Ye);const q=N.get(b),$=A.state.lights,be=A.state.shadowsArray,Ce=$.state.version,Se=V.getParameters(b,$.state,be,O,ee,A.state.lightProbeGridArray),Te=V.getProgramCacheKey(Se);let De=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;const qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=M.get(b.envMap||q.environment,qe),q.envMapRotation=q.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,De===void 0&&(b.addEventListener("dispose",ft),De=new Map,q.programs=De,q.programVariants=new Map);let it=De.get(Te);if(it!==void 0){if(q.currentProgram===it&&q.lightsStateVersion===Ce)return zo(b,Se),it}else Se.uniforms=V.getUniforms(b),I!==null&&b.isNodeMaterial&&I.build(b,ee,Se),b.onBeforeCompile(Se,P),it=V.acquireProgram(Se,Te),De.set(Te,it),q.uniforms=Se.uniforms;const Pe=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pe.clippingPlanes=j.uniform),zo(b,Se),q.needsLights=Ou(b),q.lightsStateVersion=Ce,q.needsLights&&(Pe.ambientLightColor.value=$.state.ambient,Pe.lightProbe.value=$.state.probe,Pe.sunLights.value=$.state.sun,Pe.sunLightShadows.value=$.state.sunShadow,Pe.directionalLights.value=$.state.directional,Pe.directionalLightShadows.value=$.state.directionalShadow,Pe.spotLights.value=$.state.spot,Pe.spotLightShadows.value=$.state.spotShadow,Pe.rectAreaLights.value=$.state.rectArea,Pe.ltc_1.value=$.state.rectAreaLTC1,Pe.ltc_2.value=$.state.rectAreaLTC2,Pe.pointLights.value=$.state.point,Pe.pointLightShadows.value=$.state.pointShadow,Pe.hemisphereLights.value=$.state.hemi,Pe.sunShadowMatrix.value=$.state.sunShadowMatrix,Pe.sunShadowCascade.value=$.state.sunShadowCascade,Pe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Pe.spotLightMatrix.value=$.state.spotLightMatrix,Pe.spotLightMap.value=$.state.spotLightMap,Pe.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=Bo(A.state.lightProbeGridArray),q.currentProgram=it,q.uniformsList=null,it}function Du(b,O,ee,q,$){const be=N.get(b),Ce=be.currentProgram.id+","+q+","+$;let Se=be.programVariants.get(Ce);return Se===void 0?(Se=Hi(b,O,ee),be.programVariants.set(Ce,Se)):(be.currentProgram=Se,be.uniformsList=null,be.outputColorSpace=q,be.toneMapping=$),Se}function Vo(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=as.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function zo(b,O){const ee=N.get(b);ee.outputColorSpace=O.outputColorSpace,ee.batching=O.batching,ee.batchingColor=O.batchingColor,ee.instancing=O.instancing,ee.instancingColor=O.instancingColor,ee.instancingMorph=O.instancingMorph,ee.skinning=O.skinning,ee.morphTargets=O.morphTargets,ee.morphNormals=O.morphNormals,ee.morphColors=O.morphColors,ee.morphTargetsCount=O.morphTargetsCount,ee.numClippingPlanes=O.numClippingPlanes,ee.numIntersection=O.numClipIntersection,ee.vertexAlphas=O.vertexAlphas,ee.vertexTangents=O.vertexTangents,ee.toneMapping=O.toneMapping}function Nu(b,O,ee,q,$){O.isScene!==!0&&(O=Ye),k.resetTextureUnits();const be=O.fog,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Se=W===null?P.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:st.workingColorSpace,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,De=M.get(q.envMap||Ce,Te),qe=q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,it=!!ee.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pe=!!ee.morphAttributes.position,rt=!!ee.morphAttributes.normal,Et=!!ee.morphAttributes.color;let gt=Pn;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(gt=P.toneMapping);const mt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Bt=mt!==void 0?mt.length:0,Le=N.get(q),Ht=A.state.lights;if(me===!0&&(Ee===!0||b!==K)){const xt=b===K&&q.id===D;j.setState(q,b,xt)}let lt=!1,Kn=!1;q.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Ht.state.version||$.isBatchedMesh&&Le.batching===!1||!$.isBatchedMesh&&Le.batching===!0||$.isBatchedMesh&&Le.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Le.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Le.instancing===!1||!$.isInstancedMesh&&Le.instancing===!0||$.isSkinnedMesh&&Le.skinning===!1||!$.isSkinnedMesh&&Le.skinning===!0||$.isInstancedMesh&&Le.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Le.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Le.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Le.instancingMorph===!1&&$.morphTexture!==null||Le.envMap!==De||q.fog===!0&&Le.fog!==be||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==j.numPlanes||Le.numIntersection!==j.numIntersection)||Le.vertexAlphas!==qe||Le.vertexTangents!==it||Le.morphTargets!==Pe||Le.morphNormals!==rt||Le.morphColors!==Et||Le.morphTargetsCount!==Bt||Le.numLightProbeGrids!==Bo(A.state.lightProbeGridArray)?lt=!0:(Le.outputColorSpace!==Se||Le.toneMapping!==gt)&&(Kn=!0):(lt=!0,Le.__version=q.version);let Vt=Le.currentProgram;(lt===!0||Kn===!0)&&(Vt=Kn===!0?Du(q,O,$,Se,gt):Hi(q,O,$),I&&q.isNodeMaterial&&I.onUpdateProgram(q,Vt,Le));let br=!1,Dn=!1,Qn=!1;const at=Vt.getUniforms(),Nt=Le.uniforms;if(J.useProgram(Vt.program)&&(br=!0,Dn=!0,Qn=!0),q.id!==D&&(D=q.id,Dn=!0),br||K!==b){J.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),at.setValue(B,"projectionMatrix",b.projectionMatrix),at.setValue(B,"viewMatrix",b.matrixWorldInverse);const Ut=at.map.cameraPosition;Ut!==void 0&&Ut.setValue(B,He.setFromMatrixPosition(b.matrixWorld)),ce.logarithmicDepthBuffer&&at.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&at.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,Dn=!0,Qn=!0)}if(Le.needsLights&&(Ht.state.sunShadowMap.length>0&&at.setValue(B,"sunShadowMap",Ht.state.sunShadowMap,k),Ht.state.directionalShadowMap.length>0&&at.setValue(B,"directionalShadowMap",Ht.state.directionalShadowMap,k),Ht.state.spotShadowMap.length>0&&at.setValue(B,"spotShadowMap",Ht.state.spotShadowMap,k),Ht.state.pointShadowMap.length>0&&at.setValue(B,"pointShadowMap",Ht.state.pointShadowMap,k)),$.isSkinnedMesh){at.setOptional(B,$,"bindMatrix"),at.setOptional(B,$,"bindMatrixInverse");const xt=$.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),at.setValue(B,"boneTexture",xt.boneTexture,k))}$.isBatchedMesh&&(at.setOptional(B,$,"batchingTexture"),at.setValue(B,"batchingTexture",$._matricesTexture,k),at.setOptional(B,$,"batchingIdTexture"),at.setValue(B,"batchingIdTexture",$._indirectTexture,k),at.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&at.setValue(B,"batchingColorTexture",$._colorsTexture,k));const an=ee.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&ae.update($,ee,Vt),(Dn||Le.receiveShadow!==$.receiveShadow)&&(Le.receiveShadow=$.receiveShadow,at.setValue(B,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Nt.envMapIntensity.value=O.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Gg()),Dn){if(at.setValue(B,"toneMappingExposure",P.toneMappingExposure),Le.needsLights&&Fu(Nt,Qn),be&&q.fog===!0&&ie.refreshFogUniforms(Nt,be),ie.refreshMaterialUniforms(Nt,q,ye,Fe,A.state.transmissionRenderTarget[b.id]),Le.needsLights&&Le.numLightProbeGrids>0){const xt=S;let Ut=0;for(const Mn of A.state.lightProbeGridArray)Mn.texture!==null&&(xt.textures[Ut]=Mn.texture,xt.min[Ut]=Mn.boundingBox.min,xt.max[Ut]=Mn.boundingBox.max,xt.resolution[Ut]=Mn.resolution,Ut++);for(const Mn in xt)xt[Mn].length=Ut;Nt.probesSH.value=xt.textures,Nt.probesMin.value=xt.min,Nt.probesMax.value=xt.max,Nt.probesResolution.value=xt.resolution}as.upload(B,Vo(Le),Nt,k)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(as.upload(B,Vo(Le),Nt,k),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&at.setValue(B,"center",$.center),at.setValue(B,"modelViewMatrix",$.modelViewMatrix),at.setValue(B,"normalMatrix",$.normalMatrix),at.setValue(B,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){const xt=q.uniformsGroups;for(let Ut=0,Mn=xt.length;Ut<Mn;Ut++){const Go=xt[Ut];Be.update(Go,Vt),Be.bind(Go,Vt)}}return Vt}function Fu(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Ou(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(b,O,ee){const q=N.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),N.get(b.texture).__webglTexture=O,N.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ee,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const ee=N.get(b);ee.__webglFramebuffer=O,ee.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,ee=0){W=b,te=O,G=ee;let q=null,$=!1,be=!1;if(b){const Se=N.get(b);if(Se.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(B.FRAMEBUFFER,Se.__webglFramebuffer),oe.copy(b.viewport),fe.copy(b.scissor),Ie=b.scissorTest,J.viewport(oe),J.scissor(fe),J.setScissorTest(Ie),D=-1;return}else if(Se.__webglFramebuffer===void 0)k.setupRenderTarget(b);else if(Se.__hasExternalTextures)k.rebindTextures(b,N.get(b.texture).__webglTexture,N.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const qe=b.depthTexture;if(Se.__boundDepthTexture!==qe){if(qe!==null&&N.has(qe)&&(b.width!==qe.image.width||b.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(b)}}const Te=b.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(be=!0);const De=N.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(De[O])?q=De[O][ee]:q=De[O],$=!0):b.samples>0&&k.useMultisampledRTT(b)===!1?q=N.get(b).__webglMultisampledFramebuffer:Array.isArray(De)?q=De[ee]:q=De,oe.copy(b.viewport),fe.copy(b.scissor),Ie=b.scissorTest}else oe.copy(Ve).multiplyScalar(ye).floor(),fe.copy(Xe).multiplyScalar(ye).floor(),Ie=Je;if(ee!==0&&(q=Z),J.bindFramebuffer(B.FRAMEBUFFER,q)&&J.drawBuffers(b,q),J.viewport(oe),J.scissor(fe),J.setScissorTest(Ie),$){const Se=N.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,ee)}else if(be){const Se=O;for(let Te=0;Te<b.textures.length;Te++){const De=N.get(b.textures[Te]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Te,De.__webglTexture,ee,Se)}}else if(b!==null&&ee!==0){const Se=N.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,ee)}D=-1};function ko(b){const O=N.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=ce.textureFormatReadable(b.format),O.__typeReadable=ce.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,ee,q,$,be,Ce,Se=0){if(!(b&&b.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=N.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce],Array.isArray(Te)&&(Te=Te[0])),Te){J.bindFramebuffer(B.FRAMEBUFFER,Te);try{const De=b.textures[Se],qe=De.format,it=De.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);const Pe=ko(De);if(Pe.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-q&&ee>=0&&ee<=b.height-$&&B.readPixels(O,ee,q,$,_e.convert(qe),_e.convert(it),be)}finally{const De=W!==null?N.get(W).__webglFramebuffer:null;J.bindFramebuffer(B.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(b,O,ee,q,$,be,Ce,Se=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=N.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce],Array.isArray(Te)&&(Te=Te[0])),Te)if(O>=0&&O<=b.width-q&&ee>=0&&ee<=b.height-$){J.bindFramebuffer(B.FRAMEBUFFER,Te);const De=b.textures[Se],qe=De.format,it=De.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);const Pe=ko(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,rt),B.bufferData(B.PIXEL_PACK_BUFFER,be.byteLength,B.STREAM_READ),B.readPixels(O,ee,q,$,_e.convert(qe),_e.convert(it),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Et=W!==null?N.get(W).__webglFramebuffer:null;J.bindFramebuffer(B.FRAMEBUFFER,Et);const gt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cf(B,gt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,rt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,be),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(rt),B.deleteSync(gt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,ee=0){const q=Math.pow(2,-ee),$=Math.floor(b.image.width*q),be=Math.floor(b.image.height*q),Ce=O!==null?O.x:0,Se=O!==null?O.y:0;k.setTexture2D(b,0),B.copyTexSubImage2D(B.TEXTURE_2D,ee,0,0,Ce,Se,$,be),J.unbindTexture()},this.copyTextureToTexture=function(b,O,ee=null,q=null,$=0,be=0){let Ce,Se,Te,De,qe,it,Pe,rt,Et;const gt=b.isCompressedTexture?b.mipmaps[be]:b.image;if(ee!==null)Ce=ee.max.x-ee.min.x,Se=ee.max.y-ee.min.y,Te=ee.isBox3?ee.max.z-ee.min.z:1,De=ee.min.x,qe=ee.min.y,it=ee.isBox3?ee.min.z:0;else{const at=Math.pow(2,-$);Ce=Math.floor(gt.width*at),Se=Math.floor(gt.height*at),b.isDataArrayTexture?Te=gt.depth:b.isData3DTexture?Te=Math.floor(gt.depth*at):Te=1,De=0,qe=0,it=0}q!==null?(Pe=q.x,rt=q.y,Et=q.z):(Pe=0,rt=0,Et=0);const mt=_e.convert(O.format),Bt=_e.convert(O.type);let Le;O.isData3DTexture?(k.setTexture3D(O,0),Le=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(k.setTexture2DArray(O,0),Le=B.TEXTURE_2D_ARRAY):(k.setTexture2D(O,0),Le=B.TEXTURE_2D),J.activeTexture(B.TEXTURE0),J.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),J.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),J.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const Ht=J.getParameter(B.UNPACK_ROW_LENGTH),lt=J.getParameter(B.UNPACK_IMAGE_HEIGHT),Kn=J.getParameter(B.UNPACK_SKIP_PIXELS),Vt=J.getParameter(B.UNPACK_SKIP_ROWS),br=J.getParameter(B.UNPACK_SKIP_IMAGES);J.pixelStorei(B.UNPACK_ROW_LENGTH,gt.width),J.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gt.height),J.pixelStorei(B.UNPACK_SKIP_PIXELS,De),J.pixelStorei(B.UNPACK_SKIP_ROWS,qe),J.pixelStorei(B.UNPACK_SKIP_IMAGES,it);const Dn=b.isDataArrayTexture||b.isData3DTexture,Qn=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const at=N.get(b),Nt=N.get(O),an=N.get(at.__renderTarget),xt=N.get(Nt.__renderTarget);J.bindFramebuffer(B.READ_FRAMEBUFFER,an.__webglFramebuffer),J.bindFramebuffer(B.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Ut=0;Ut<Te;Ut++)Dn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,N.get(b).__webglTexture,$,it+Ut),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,N.get(O).__webglTexture,be,Et+Ut)),B.blitFramebuffer(De,qe,De+Ce,qe+Se,Pe,rt,Pe+Ce,rt+Se,B.DEPTH_BUFFER_BIT,B.NEAREST);J.bindFramebuffer(B.READ_FRAMEBUFFER,null),J.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||N.has(b)){const at=N.get(b),Nt=N.get(O);J.bindFramebuffer(B.READ_FRAMEBUFFER,L),J.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let an=0;an<Te;an++)Dn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,at.__webglTexture,$,it+an):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,at.__webglTexture,$),Qn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.__webglTexture,be,Et+an):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nt.__webglTexture,be),$!==0?B.blitFramebuffer(De,qe,De+Ce,qe+Se,Pe,rt,Pe+Ce,rt+Se,B.COLOR_BUFFER_BIT,B.NEAREST):Qn?B.copyTexSubImage3D(Le,be,Pe,rt,Et+an,De,qe,Ce,Se):B.copyTexSubImage2D(Le,be,Pe,rt,De,qe,Ce,Se);J.bindFramebuffer(B.READ_FRAMEBUFFER,null),J.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Qn?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(Le,be,Pe,rt,Et,Ce,Se,Te,mt,Bt,gt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,be,Pe,rt,Et,Ce,Se,Te,mt,gt.data):B.texSubImage3D(Le,be,Pe,rt,Et,Ce,Se,Te,mt,Bt,gt):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,be,Pe,rt,Ce,Se,mt,Bt,gt.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,be,Pe,rt,gt.width,gt.height,mt,gt.data):B.texSubImage2D(B.TEXTURE_2D,be,Pe,rt,Ce,Se,mt,Bt,gt);J.pixelStorei(B.UNPACK_ROW_LENGTH,Ht),J.pixelStorei(B.UNPACK_IMAGE_HEIGHT,lt),J.pixelStorei(B.UNPACK_SKIP_PIXELS,Kn),J.pixelStorei(B.UNPACK_SKIP_ROWS,Vt),J.pixelStorei(B.UNPACK_SKIP_IMAGES,br),be===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Le),J.unbindTexture()},this.initRenderTarget=function(b){N.get(b).__webglFramebuffer===void 0&&k.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?k.setTextureCube(b,0):b.isData3DTexture?k.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?k.setTexture2DArray(b,0):k.setTexture2D(b,0),J.unbindTexture()},this.resetState=function(){te=0,G=0,W=null,J.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}class Wg{constructor(e,t){this.ctx=t;const{anchors:n,waypoints:r}=t.data,s=[],a=new Set;for(const d of[...n,...r])for(const m of d.edges){const _=d.id<m?`${d.id}:${m}`:`${m}:${d.id}`;if(a.has(_))continue;a.add(_);const x=t.waypoints.pos(m);s.push(new F(d.pos.x,1.5,d.pos.y),new F(x.x,1.5,x.y))}const o=new sh(new Ct().setFromPoints(s),new ru({color:6873567,opacity:.42,transparent:!0,depthTest:!1,depthWrite:!1}));o.renderOrder=3,this.root.add(o);const l=new Ct().setFromPoints(r.map(({pos:d})=>new F(d.x,1.5,d.y))),c=new Ct().setFromPoints(n.map(({pos:d})=>new F(d.x,1.5,d.y)));this.anchorColors=new ut(new Float32Array(n.length*3),3),c.setAttribute("color",this.anchorColors);const u=new Cl(l,new io({color:9695722,size:2.5,sizeAttenuation:!1,transparent:!0,depthTest:!1,depthWrite:!1})),h=new Cl(c,new io({vertexColors:!0,size:4,sizeAttenuation:!1,transparent:!0,depthTest:!1,depthWrite:!1}));u.renderOrder=h.renderOrder=4,this.root.add(u,h),this.root.visible=!1,this.summary.className="debug-summary",this.summary.hidden=!0,e.append(this.summary)}root=new sn;summary=document.createElement("pre");anchorColors;available=new tt(16763263);occupied=new tt(16734329);toggle(){this.root.visible=!this.root.visible,this.summary.hidden=!this.root.visible}update(e){if(this.summary.hidden)return;this.ctx.data.anchors.forEach(({id:n},r)=>{const{r:s,g:a,b:o}=this.ctx.anchors.count(n)?this.occupied:this.available;this.anchorColors.setXYZ(r,s,a,o)}),this.anchorColors.needsUpdate=!0;let t=`FPS ${e.toFixed(0)} · 人偶 ${this.ctx.actors.entities.length}`;for(const{defId:n,brain:r,loco:s}of this.ctx.actors){const a=Vi.find(({id:o})=>o===n)?.name;t+=`
${a} · ${r.state} ${r.anchorId??""} · ${s.speed.toFixed(0)}`}this.summary.textContent=t}}const ji=new F;function nn(i,e,t,n,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;ji.copy(e),ji[n]=0,ji.normalize();const c=.5*a/(a+o),u=1-ji.angleTo(i)/l;return Math.sign(ji[t])===1?u*c:o/(a+o)+c+c*(1-u)}class bs extends Jn{constructor(e=1,t=1,n=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new F,c=new F,u=new F(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,_=h.length/6,x=new F,f=.5/a;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/_)){case 0:x.set(1,0,0),m[y+0]=nn(x,c,"z","y",s,n),m[y+1]=1-nn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),m[y+0]=1-nn(x,c,"z","y",s,n),m[y+1]=1-nn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),m[y+0]=1-nn(x,c,"x","z",s,e),m[y+1]=nn(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),m[y+0]=1-nn(x,c,"x","z",s,e),m[y+1]=1-nn(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),m[y+0]=1-nn(x,c,"x","y",s,e),m[y+1]=1-nn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),m[y+0]=nn(x,c,"x","y",s,e),m[y+1]=1-nn(x,c,"y","x",s,t);break}}static fromJSON(e){return new bs(e.width,e.height,e.depth,e.segments,e.radius)}}const Xg={down:0,right:Math.PI/2,up:Math.PI,left:-Math.PI/2},qg={dealer:16764051,"table-regular":16762219,bartender:14257752,regular:15180109,newbie:16766083,owner:15969387},dc=11.8,Yg=2.75,Zg=9;function _t(i,e=.34,t=0){return new Xt({color:i,roughness:e,metalness:t})}function pt(i,e,t,n,r,s){const a=new Ot(e,t);return a.position.set(n,r,s),a.castShadow=!0,a.receiveShadow=!0,i.add(a),a}function ke(i,e,t,n,r,s,a,o,l){return pt(i,new bs(t,n,r,2,s),e,a,o,l)}function Tt(i,e,t,n){const r=new sn;return r.position.set(e,t,n),i.add(r),r}function Wn(i,e,t){return new Ao(i,{depth:e,bevelThickness:t,bevelSize:t,bevelSegments:2,steps:1,curveSegments:8}).translate(0,0,-e/2)}function os(i){const e=new vs(i.map(([t,n])=>new ge(t,n)));return e.closePath(),e}function ca(i,e,t,n,r,s){const a=document.createElement("canvas");a.width=128,a.height=128;const o=a.getContext("2d");o.lineCap="round",o.lineJoin="round",s(o);const l=new bo(a);l.colorSpace=qt;const c=pt(i,e,new Xt({map:l,alphaTest:.28,roughness:.48,polygonOffset:!0,polygonOffsetFactor:-1}),t,n,r);return c.castShadow=!1,c}function Ne(i,e,t,n=0){i.beginPath(),i.moveTo(t[0][0],t[0][1]);for(let r=1;r<t.length;r++){const[s,a]=t[r];i.lineTo(s,a)}n?(i.strokeStyle=e,i.lineWidth=n,i.stroke()):(i.closePath(),i.fillStyle=e,i.fill())}function Yt(i,e,t,n,r,s=r){i.fillStyle=e,i.beginPath(),i.ellipse(t,n,r,s,0,0,Math.PI*2),i.fill()}function Iu(){const i=new vs;return i.moveTo(0,1.4),i.bezierCurveTo(-.42,.78,-1.3,.37,-1.3,-.26),i.bezierCurveTo(-1.3,-.95,-.47,-1.03,-.13,-.57),i.lineTo(-.43,-1.25),i.lineTo(.43,-1.25),i.lineTo(.13,-.57),i.bezierCurveTo(.47,-1.03,1.3,-.95,1.3,-.26),i.bezierCurveTo(1.3,.37,.42,.78,0,1.4),i}function Jg(i,e){const t="#2b1922",n=e==="dealer",r=e==="owner",s=e==="regular",a=e==="newbie";for(const o of[37,91]){const l=o<64?-1:1;Ne(i,s?"#686269":"#5b3227",[[o-11,33],[o,n?25:28],[o+11,32+l*3]],r?7:s?3:5),Yt(i,t,o,50,n?10:8,a?13:10),Yt(i,"#fff4d1",o-2.6,46,2.6,3),n&&Ne(i,t,[[o,48],[o+12*l,45],[o+16*l,39]],4),a&&(Yt(i,"#bc6747",o-7,73,2.1),Yt(i,"#bc6747",o+1,68,2.1),Yt(i,"#bc6747",o+8,73,1.8))}if(s){i.lineWidth=5,i.strokeStyle="#2b222a";for(const o of[20,74])i.beginPath(),i.roundRect(o,37,34,27,7),i.stroke();Ne(i,t,[[53,46],[64,43],[75,46]],4),Ne(i,"#ab6943",[[24,77],[31,83]],3),Ne(i,"#ab6943",[[104,77],[97,83]],3)}Ne(i,"#b36c43",[[63,58],[59,68],[67,70]],3),e==="bartender"?(Ne(i,"#553029",[[41,77],[48,80],[56,74],[64,76],[72,74],[81,80],[88,77],[84,86],[73,87],[64,82],[55,87],[45,86]]),Ne(i,t,[[55,94],[65,97],[75,92]],4)):r?(Ne(i,"#563338",[[40,78],[52,73],[64,77],[76,73],[88,78],[79,83],[64,81],[50,83]]),Ne(i,t,[[49,88],[60,92],[73,92],[82,87]],4),Ne(i,"#563338",[[57,98],[71,98],[69,105],[60,105]])):a||s?(Ne(i,t,[[46,80],[59,85],[72,84],[82,78],[79,92],[71,102],[58,102],[49,95]]),Ne(i,"#fff4df",[[49,83],[62,87],[77,83],[73,91],[56,91]])):(Ne(i,n?"#a62249":t,[[46,86],[59,92],[72,91],[83,79]],n?7:5),n&&Yt(i,"#ffe7df",63,89,8,2.2))}function $g(i,e){const t=e.palette.accessory;switch(e.role){case"dealer":Ne(i,"#fff2e0",[[38,3],[91,3],[84,39],[64,52],[44,36]]),Ne(i,"#151424",[[42,18],[64,28],[85,18],[85,42],[64,34],[42,42]]),Yt(i,"#d0a568",64,30,4),Ne(i,"#76668f",[[14,39],[37,61],[44,105],[36,124]],4),Ne(i,"#76668f",[[114,39],[91,61],[84,105],[92,124]],4),Ne(i,t,[[88,63],[106,63],[106,70],[88,70]]);break;case"table-regular":Ne(i,"#24232b",[[0,27],[20,9],[54,47],[73,47],[106,9],[128,27],[118,124],[10,124]]),Ne(i,"#51505b",[[20,9],[52,50],[48,71],[12,33]]),Ne(i,"#51505b",[[106,9],[76,50],[81,71],[116,33]]),Ne(i,t,[[43,12],[64,21],[84,11],[86,38],[64,31],[43,38]]),Yt(i,"#792d31",64,25,6);for(const n of[64,85,105])Yt(i,"#ddcba1",64,n,3.6);Ne(i,"#f5dfb0",[[88,65],[104,62],[105,67],[89,71]]);break;case"bartender":Ne(i,"#1e292a",[[33,27],[96,27],[113,128],[16,128]]),Ne(i,"#c09565",[[20,2],[37,39]],9),Ne(i,"#c09565",[[106,2],[91,39]],9);for(const n of[37,91])Yt(i,"#f9d299",n,38,4);Ne(i,"#61706a",[[46,68],[83,67],[84,108],[47,108],[46,68]],3),Ne(i,t,[[57,75],[58,53],[65,48],[70,54],[68,75]],3),Ne(i,"#b68459",[[72,75],[81,54]],4);break;case"regular":Ne(i,"#742d33",[[7,12],[48,10],[62,38],[80,8],[118,12],[104,41],[64,51],[25,40]]);for(const n of[50,95])Ne(i,"#f5c98d",[[1,n],[127,n]],4);Ne(i,"#492633",[[62,40],[62,126]],7),Ne(i,"#df9b72",[[63,50],[63,126]],2),Yt(i,t,93,63,11),Ne(i,"#683535",[[86,63],[93,57],[100,63],[97,67],[89,67]]);break;case"newbie":Ne(i,"#246345",[[9,4],[36,10],[63,29],[93,9],[117,4],[106,27],[63,45],[19,25]]),Ne(i,"#e7d59c",[[48,35],[48,63],[45,73]],4),Ne(i,"#e7d59c",[[78,34],[81,68]],4),Ne(i,"#205c42",[[35,86],[92,86],[104,109],[96,123],[30,123],[22,109]]),Ne(i,"#7abd86",[[25,107],[38,90],[88,90],[101,107]],3),Ne(i,t,[[93,48],[108,45],[110,53],[95,56]]);break;case"owner":Ne(i,"#39324e",[[15,11],[41,5],[64,64],[87,5],[113,11],[95,48],[68,86],[64,124],[57,86],[32,48]]),Ne(i,"#e4cca8",[[47,5],[81,5],[64,46]]),Ne(i,"#7e4769",[[58,12],[70,12],[68,43],[64,52],[60,43]]),Ne(i,t,[[88,53],[104,53],[102,59],[88,59]]);for(const n of[78,97,116])Yt(i,"#c39565",64,n,3);break}}function Kg(i,e){switch(e.role){case"dealer":Ne(i,"#76668f",[[13,83],[44,91],[84,91],[115,83]],3),Yt(i,e.palette.accessory,64,91,4);break;case"table-regular":Ne(i,"#262530",[[23,8],[45,4],[63,22],[83,4],[105,8],[122,123],[6,123]]),Ne(i,"#51505b",[[63,25],[63,124]],3),Ne(i,"#34323c",[[19,91],[43,102],[85,102],[111,91]],7),Yt(i,"#be9e70",64,103,4);break;case"bartender":Ne(i,"#c09565",[[21,5],[98,99],[121,101]],7),Ne(i,"#c09565",[[107,5],[30,99],[7,101]],7),Ne(i,"#a47859",[[41,100],[65,94],[83,101]],5);break;case"regular":Ne(i,"#742d33",[[4,22],[45,9],[84,9],[124,22],[111,38],[17,38]]);for(const t of[50,95])Ne(i,"#f5c98d",[[1,t],[127,t]],4);Ne(i,"#e4a479",[[45,21],[83,21]],3);break;case"newbie":Ne(i,"#246345",[[6,8],[32,4],[63,17],[94,4],[122,8],[110,37],[83,52],[64,57],[43,52],[17,37]]),Ne(i,"#7abd86",[[21,21],[43,39],[64,46],[86,39],[108,21]],4),Ne(i,"#246345",[[9,110],[40,116],[88,116],[119,110]],4);break;case"owner":Ne(i,"#39324e",[[13,12],[32,31],[64,41],[96,31],[115,12]],6),Ne(i,"#504263",[[8,99],[39,106],[89,106],[121,99]],4),Yt(i,e.palette.accessory,63,105,5);break}}function Qg(i,e){const t=_t(e.palette.hair,.3),n=_t(e.palette.hair,.48);switch(n.color.multiplyScalar(1.24),e.hairStyle){case"short":ke(i,t,9.65,3.2,8.75,1.48,0,7.7,-.35),ke(i,t,8.9,3.6,2.1,.9,0,6.1,-3.24),ke(i,t,7.8,2.1,4.25,.98,-.57,8.4,2.42).rotation.z=-.19,ke(i,n,5.3,.3,.34,.13,-.6,9.25,3.1).rotation.z=-.19;break;case"brown":ke(i,t,9.8,2.9,8.85,1.35,0,7.65,-.15),ke(i,t,9.15,3.4,2,.9,0,6.03,-3.62);for(let r=0;r<3;r++)ke(i,r===1?n:t,2.55,2.35,4.7,1.1,-2.5+r*2.2,8.4+r*.43,1.62).rotation.z=-.35;break;case"grey":ke(i,t,9.85,3.55,3.5,1.12,0,6,-2.78);for(const r of[-1,1])ke(i,t,2.4,3.5,6.53,1.05,r*4.1,5.68,-.37).rotation.z=-.19*r,ke(i,n,.45,1.45,4.15,.21,r*5.02,6.55,-.23).rotation.x=-.18;ke(i,t,6.4,1.3,2.4,.58,-.65,8.1,-2.05).rotation.z=-.22;break;case"cap":{ke(i,t,9.65,2.4,8.9,.9,0,6.6,-.64);const r=_t(e.palette.accessory),s=_t("#f8cf77");pt(i,new Rt(4.02,5.17,2.8,20),r,0,8.15,0),ke(i,r,8.2,.85,4.35,.41,0,7.04,4.58).rotation.x=.13,ke(i,s,2.05,1.05,.36,.17,0,8.2,4.7).rotation.x=-.36,pt(i,new Rt(.6,.7,.35,12),r,0,9.68,0);break}case"swept":{ke(i,t,10.3,3.25,9.2,1.3,0,7.54,-.3),ke(i,t,9,3.8,2.3,1,0,6.1,-3.7);const r=_t("#8e7880",.46);for(const s of[-1,1])ke(i,r,1.25,2.5,5.55,.61,s*4.48,6.41,-.24);for(let s=0;s<3;s++)ke(i,s===1?n:t,2.8,2.8,5.4,1.2,-2.5+s*2.2,8.68-s*.32,1.3).rotation.z=.34;break}case"bunny":{ke(i,t,10.25,11.75,4.65,1.75,0,3.78,-3.48),ke(i,t,10.45,3.25,9,1.45,0,7.96,-.2),ke(i,t,6.94,2.12,3.2,.98,-1.77,7.84,3.74).rotation.z=.32,ke(i,n,5.2,.34,.5,.15,-1.78,8.66,4.17).rotation.z=.32;const r=_t(e.palette.accessory,.28,.25);for(const o of[-1,1])ke(i,t,2.6,9,4.1,1.18,o*4.32,2.93,-1.32).rotation.z=o*.11,pt(i,new In(.63,.19,8,12),r,o*4.62,2.77,2.04);const s=_t("#272335",.31),a=_t("#df8fa7",.61);ke(i,s,9.35,.95,2.1,.44,0,9.14,.5);for(const o of[-1,1]){const l=Tt(i,o*2.55,9.25,.71);l.rotation.z=-o*.23+.04;const c=new vs;c.moveTo(-1.03,0),c.bezierCurveTo(-2.25,3.2,-2,10.75,-.13,11.45),c.bezierCurveTo(1.78,11.98,2.38,6.02,1.15,.85),c.quadraticCurveTo(.45,-.03,-1.03,0),pt(l,Wn(c,1.15,.34),s,0,0,0),pt(l,Wn(c,.12,.11),a,0,1.27,.81).scale.set(.52,.78,1)}break}default:ke(i,t,9.7,3,8.75,1.38,0,7.74,-.4)}}function fc(i,e,t,n,r){const s=Tt(i,e*6.25,10.42,0),a=Tt(s,0,0,0);a.rotation.z=e*.24;const o=pt(a,new Rt(1.96,1.96,1.45,16),t,0,-.12,0);o.rotation.z=Math.PI/2,ke(a,t,3.55,6.55,4.35,1.35,0,-3.18,-.03),ke(a,r,3.2,1.35,3.45,.46,0,-6.18,.28),pt(a,new Rt(.85,.88,1.2,12),n,0,-6.87,.38);const l=Tt(a,0,-8.05,.87);return pt(l,new In(1.12,.43,8,18,Math.PI*1.47),n,0,0,0).rotation.set(-.35,e*.24,-Math.PI*.26),{shoulder:s,claw:l}}function jg(i){const e=_t("#fff0cb",.49),t=_t("#d6a36a",.29,.45),n=_t("#852d52",.53),r=Tt(i,0,1.36,1.02);for(let c=0;c<3;c++){const u=Tt(r,(c-1)*.88,0,c*.13);u.rotation.z=(1-c)*.26,ke(u,e,2.45,3.98,.28,.11,0,0,0),ke(u,n,1.98,3.4,.07,.03,0,0,.16),pt(u,Wn(Iu(),.02,.015),e,0,0,.21).scale.setScalar(.38)}const s=Tt(i,0,.67,1.24);pt(s,new Rt(1.38,.94,2.75,14),t,0,.76,0),pt(s,new Rt(1.23,1.23,.1,14),_t("#8e4c29"),0,2.18,0),pt(s,new In(1.29,.12,8,16),e,0,2.2,0).rotation.x=Math.PI/2;const a=Tt(i,0,.7,1.13),o=_t("#bcc8c3",.27,.56);pt(a,new Rt(1.6,1.1,3.65,16),o,0,.85,0),pt(a,new Rt(1.66,1.63,.47,16),t,0,2.57,0),pt(a,new Rt(.99,1.45,.9,16),o,0,3.12,0);const l=Tt(i,0,1.25,1.15);ke(l,e,3.95,4.92,.31,.13,0,0,0),ke(l,_t("#2b745b",.55),1.81,4.65,.1,.04,-.91,0,.18),ke(l,n,1.28,.72,.1,.04,.94,1.4,.18);for(const c of[.42,-.18,-.78])ke(l,t,1.31,.18,.08,.035,.94,c,.18);for(const c of[r,s,a,l])c.visible=!1;return{cards:r,cup:s,shaker:a,leaflet:l}}function ev(i){const e=new sn;e.name=i.name;const t=Tt(e,0,dc,0),n=_t(i.palette.torso),r=i.role==="dealer",s=r?_t("#faf0e4",.45):n,a=_t(i.palette.legs),o=_t(qg[i.role]??15971170,.39),l=_t(i.palette.legs,.48);l.color.multiplyScalar(.52),ke(t,a,11.45,4.45,5.65,.58,0,.12,0),ke(t,l,11.2,.75,5.54,.31,0,1.93,0),pt(t,Wn(os([[-5.78,2.04],[5.78,2.04],[4.56,13],[-4.56,13]]),5.28,.39),n,0,0,0),ca(t,new Zn(10.4,10.9),0,7.46,3.05,E=>$g(E,i)),ca(t,new Zn(10.4,10.9),0,7.46,-3.05,E=>Kg(E,i)).rotation.y=Math.PI,pt(t,new Rt(2.03,2.3,1.76,18),o,0,13.65,0);const c=Tt(t,0,14.2,0);pt(c,new xs([new ge(0,0),new ge(3.8,0),new ge(4.6,.5),new ge(4.93,1.38),new ge(4.93,7.04),new ge(4.58,7.89),new ge(3.8,8.2),new ge(0,8.2)],32),o,0,0,0),pt(c,new Rt(1.94,2.02,.85,18),o,0,8.42,0),ca(c,new Rt(4.955,4.955,5.58,20,1,!0,-.87,1.74),0,4.22,0,E=>Jg(E,i.role)),Qg(c,i);const u=fc(t,1,n,o,s),h=fc(t,-1,n,o,s),d=jg(u.claw),m=[1,-1].map(E=>{const S=Tt(t,E*2.85,0,0),T=pt(S,new Rt(1.95,1.95,4.65,14),a,0,.04,0);return T.rotation.z=Math.PI/2,ke(S,a,5.12,9.7,5.05,.57,0,-5.35,0),ke(S,l,2.72,3.7,.18,.08,0,-4.82,-2.55),ke(S,a,1.64,.38,.13,.055,0,-6.17,-2.65),ke(S,a,5.31,2.85,5.9,.56,0,-10.06,.42),ke(S,l,5.28,.62,5.8,.25,0,-11.49,.38),S});let _=!1,x=0,f=0,p=0;function y(E,S,T){const{brain:A,loco:v,rig:w,transform:z}=E,{pos:P,prevPos:R,facing:I}=z,Z=vt(R.x,P.x,S),L=vt(R.y,P.y,S);e.position.set(Z,0,L);const H=A.state==="walk",te=A.anchorId,G=!H&&A.activity==="sit-at-table",W=G||!H&&te?.startsWith("sofa"),D=H&&v.speed>.5?1:0,K=W&&A.state==="activity"?1:0;let oe=Xg[I];if(H){const he=P.x-R.x,me=P.y-R.y;if(he*he+me*me>4e-4)oe=Math.atan2(he,me);else if(v.path&&v.path.length>0&&v.path.samples.length>1){const{tangent:Ee}=ma(v.path,v.dist);Ee.x*Ee.x+Ee.y*Ee.y>4e-4&&(oe=Math.atan2(Ee.x,Ee.y))}}else G&&(oe=Math.atan2(430-P.x,235-P.y));if(!_)e.rotation.y=oe,x=K,f=D,_=!0;else if(T>0){const he=oe-e.rotation.y;e.rotation.y+=Math.atan2(Math.sin(he),Math.cos(he))*(1-Math.exp(-13*T)),x=vt(x,K,1-Math.exp(-16*T)),f=vt(f,D,1-Math.exp(-18*T)),p+=T}const{prevAngles:fe,angles:Ie,pose:ne}=w,ve=ne==="hold-cards"?80:90,Re=vt(fe.legL,Ie.legL,S),Fe=vt(fe.legR,Ie.legR,S),ye=vt(Re,Math.max(ve,Re),x),Oe=vt(Fe,Math.max(ve,Fe),x);m[0].rotation.x=-Wi(ye),m[1].rotation.x=-Wi(Oe);const dt=vt(fe.armL,Ie.armL,S),Ve=vt(fe.armR,Ie.armR,S);u.shoulder.rotation.x=Wi(vt(dt,Ve,f)),h.shoulder.rotation.x=Wi(vt(Ve,dt,f)),c.rotation.y=Wi(vt(fe.head,Ie.head,S));const Xe=ri((Math.min(ye,Oe)-22)/58,0,1),Je=vt(w.prevBob,w.bob,S),le=(.5+.5*Math.sin(p*2.6+i.name.length))*.18;t.position.y=vt(dc,Yg+Zg*(W?1:x),Xe)+Je+le*(1-Xe)*(1-f),d.cards.visible=!H&&(ne==="deal"||ne==="hold-cards"),d.cup.visible=!H&&ne==="hold-cup",d.shaker.visible=!H&&ne==="bar-stand",d.leaflet.visible=!H&&ne==="read",d.cup.visible&&(d.cup.rotation.x=-u.shoulder.rotation.x),d.cards.visible&&(d.cards.rotation.x=-u.shoulder.rotation.x+(ne==="deal"?-.75:.22)),d.leaflet.visible&&(d.leaflet.rotation.x=-u.shoulder.rotation.x-.18)}return{root:e,torso:n,labelHeight:r?51:41,update:y}}function tv(){const i=new sn;i.rotation.y=.36;const e=_t("#282631",.34),t=_t("#42404d",.39),n=_t("#121119"),r=_t("#ab655d",.51),s=_t("#f2bd64",.34,.24),a=_t("#cee17d",.37),o=_t("#fff3ca",.32),l=new Ss(1,16,12);function c(S,T,A,v,w,z,P,R){const I=pt(S,l,T,A,v,w);return I.scale.set(z,P,R),I}c(i,e,0,7.4,-.7,8.1,7.4,5.7),c(i,e,0,14.7,-.4,10,7.6,5.6),c(i,e,0,20.3,-.35,4.9,3.7,4.2);for(const S of[-1,1]){c(i,e,S*6.95,5.33,.56,5.25,5.4,5.05).rotation.z=S*-.23,ke(i,t,6.6,3.45,7.5,1.55,S*6.42,1.73,4.62);for(const T of[-1,1])ke(i,n,.33,.64,.16,.07,S*6.42+T*.94,1.4,8.34);c(i,t,S*4.49,16.9,3.47,4.42,2.94,3.15).rotation.z=S*.18;for(let T=0;T<3;T++)c(i,t,S*(2.86-T*.16),12.52-T*2.63,4.43+T*.19,2.68-T*.18,1.42,1.64-T*.12).rotation.z=S*(-.08+T*.12)}const u=ke(i,_t("#913d49"),9.9,1.54,8.55,.71,0,22,-.2);u.rotation.z=.04,pt(i,new In(.72,.17,8,16),s,0,21.1,4.37);const h=pt(i,Wn(Iu(),.47,.12),s,0,19.3,5.46);h.scale.setScalar(1.22),h.rotation.x=-.3;const d=Tt(i,0,22.63,-.25);d.scale.setScalar(1.48),ke(d,e,11.1,7.87,8.4,1.42,0,4.1,0);const m=[];for(const S of[-1,1]){const T=Tt(d,S*3.73,7.33,-.33);T.rotation.z=S*-.14,pt(T,Wn(os([[-1.94,-.62],[1.94,-.62],[S*.54,3.55]]),2.45,.27),e,0,0,0),pt(T,Wn(os([[-.95,0],[.95,0],[S*.35,2.37]]),.15,.1),r,0,0,1.44);const A=Tt(d,S*2.55,4.58,4.11);ke(A,t,3.04,2.77,.45,.21,0,0,.08).rotation.z=S*.12,ke(A,a,2.54,2.18,.35,.17,0,0,.31).rotation.z=S*.12,ke(A,n,.81,1.57,.25,.12,.04,-.03,.54),ke(A,o,.44,.53,.21,.1,-.3,.44,.62),m.push(A),ke(d,t,2.4,1.41,.89,.4,S*.97,2.09,4.07);for(const v of[-1,1])ke(d,t,1.38,.17,.17,.07,S*3.46,2.21+v*.36,4.15).rotation.z=S*v*.21}pt(d,Wn(os([[-.57,.27],[.57,.27],[0,-.38]]),.32,.1),r,0,2.66,4.64);function _(S){const T=Tt(i,S*8.85,17.75,.55);c(T,t,0,-.65,.13,3.88,3.8,3.52),c(T,e,0,-3.25,.28,3.19,3.35,3.1);const A=Tt(T,0,-5.18,.33);c(A,t,.12*S,-2.16,.34,2.67,3.36,2.66);const v=Tt(A,.2*S,-4.63,.45);ke(v,e,5.45,4.65,4.72,1.56,0,-1.02,.03),c(v,r,0,-.52,2.18,1.56,.99,.44);for(const w of[-1.49,0,1.49])c(v,r,w,-2.12,2.2,.54,.58,.27);return{shoulder:T,elbow:A,paw:v}}const x=_(-1);x.shoulder.rotation.set(-.47,0,-.25),x.elbow.rotation.set(-.44,.05,.33),x.paw.rotation.x=.69;const f=_(1),p=Tt(i,-5.7,3.8,-3.5),y=new lu([new F(0,0,0),new F(-3.8,.4,-2.2),new F(-7.8,2.15,-2.1),new F(-9.95,5.6,-.7),new F(-9.8,8.9,.35),new F(-7.8,10.65,.8)]);pt(p,new To(y,24,1.12,10,!1),e,0,0,0),c(p,t,-7.8,10.65,.8,1.12,1.12,1.12);function E(S){const T=S%6.2,A=Math.min(ri(T/.45,0,1),ri((2.7-T)/.45,0,1)),v=A*A*(3-2*A),w=Math.sin((T-.45)*Math.PI*10/3)*v;f.shoulder.rotation.set(-.4+.24*v,-.1*v,.19+1.12*v),f.elbow.rotation.set(-.57+.48*v,0,-.28+2.12*v+.23*w),f.paw.rotation.x=.61-.83*v+.38*w,d.rotation.z=.037*Math.sin(S*1.62)-.07*v,d.rotation.y=.058*Math.sin(S*1.13+.65);const z=Math.max(0,1-Math.abs(T-.52)/.11,1-Math.abs(T-4.7)/.14);for(const P of m)P.scale.y=1-z*.92;p.rotation.y=.24*Math.sin(S*1.95)+.08*Math.sin(S*3.7),p.rotation.z=.13*Math.sin(S*2.42+.64)}return{root:i,labelHeight:41,update:E}}const Zt=640,Jt=360,hc={down:0,right:Math.PI/2,up:Math.PI,left:-Math.PI/2};function er(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));const r=new bo(n);return r.colorSpace=qt,r.anisotropy=4,r}function ua(i,e,t,n){i.save(),i.translate(e,t),i.scale(n,n),i.beginPath(),i.moveTo(0,-.54),i.bezierCurveTo(.15,-.31,.53,-.16,.53,.12),i.bezierCurveTo(.53,.36,.23,.44,.07,.27),i.quadraticCurveTo(.11,.43,.26,.52),i.lineTo(-.26,.52),i.quadraticCurveTo(-.11,.43,-.07,.27),i.bezierCurveTo(-.23,.44,-.53,.36,-.53,.12),i.bezierCurveTo(-.53,-.16,-.15,-.31,0,-.54),i.fill(),i.restore()}function nv(i){const e=new sn;e.name="Club cutaway";const t=new Jn,n=new Zn,r=new Ss(1,12,8),s=new Map,a=new Map;let o=3617;const l=()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296),c=er(256,128,ce=>{ce.fillStyle="#e5d9cd",ce.fillRect(0,0,256,128);for(let J=0;J<190;J++){const Y=l()*128,N=l()*305-50,k=12+l()*230;ce.strokeStyle=J%3?"rgba(90,48,26,.13)":"rgba(255,252,238,.45)",ce.lineWidth=J%11?.55:1.4,ce.beginPath(),ce.moveTo(N,Y),ce.bezierCurveTo(N+k*.28,Y+3,N+k*.7,Y-3,N+k,Y+1),ce.stroke()}}),u=er(128,128,ce=>{ce.fillStyle="#e5e8de",ce.fillRect(0,0,128,128);for(let J=0;J<3800;J++)ce.fillStyle=J%3?"rgba(60,59,51,.13)":"rgba(255,255,243,.45)",ce.fillRect(l()*128,l()*128,.5+l()*2.2,.65)}),h=(ce,J=.79)=>new Xt({color:ce,roughness:J}),d=(ce,J=.73)=>new Xt({color:ce,roughness:J,map:c}),m=ce=>new Xt({color:ce,roughness:.94,map:u}),_=h(2693920),x=h(4928564),f=h(16777215),p=d(16777215),y=d(4926501),E=d(7948077),S=d(10314812,.58),T=d(6436909),A=h(4857903,.63),v=m(10305627),w=m(7351879),z=h(13334400),P=h(1920322,.55),R=h(1322801,.6),I=new Xt({color:13144912,metalness:.38,roughness:.41}),Z=new Xt({color:4011063,metalness:.27,roughness:.59}),L=h(14790248,.55),H=new Xt({color:16302968,emissive:15109941,emissiveIntensity:.75}),te=h(15256483);function G(ce,J,Y,N,k,M,g=!1){const U=new Ot(J,Y);return U.position.set(N,k,M),U.castShadow=g,U.receiveShadow=!0,ce.add(U),U}function W(ce,J,Y,N,k,M,g,U,se=!1){const V=G(ce,t,J,Y,N,k,se);return V.scale.set(M,g,U),V}function D(ce,J,Y,N,k,M,g,U,se,V=!1){const ie=`${M}/${g}/${U}/${se}`;let re=s.get(ie);return re||(re=new bs(M,g,U,1,se),s.set(ie,re)),G(ce,re,J,Y,N,k,V)}function K(ce,J,Y,N,k,M,g,{taper:U=1,depthRadius:se=M,sides:V=20,cast:ie=!1}={}){const re=`${U}/${V}`;let X=a.get(re);X||(X=new Rt(U,1,1,V),a.set(re,X));const j=G(ce,X,J,Y,N,k,ie);return j.scale.set(M,g,se),j}function oe(ce,J,Y,N,k,M,g=M,U=M){const se=G(ce,r,J,Y,N,k);return se.scale.set(M,g,U),se}function fe(ce,J,Y,N,k=0){const M=new sn;return M.name=J,M.position.set(Y,0,N),M.rotation.y=k,ce.add(M),M}function Ie(ce,J,Y){const N=new ta(t,J,Y.length),k=new At,M=new tt;for(const[g,[U,se,V,ie,re,X,j]]of Y.entries())k.position.set(U,se,V),k.scale.set(ie,re,X),k.updateMatrix(),N.setMatrixAt(g,k.matrix),N.setColorAt(g,M.setHex(j));N.receiveShadow=!0,ce.add(N)}function ne(ce,J,Y,N,k,M,g,U=!1){D(ce,I,Y,N,k,M+2,g+2,1.3,.48);const se=er(384,128,re=>{re.fillStyle="#172f2b",re.fillRect(0,0,384,128),re.strokeStyle="#c29452",re.lineWidth=2,re.strokeRect(11,11,362,106),re.fillStyle="#f6d89c",ua(re,37,64,28),ua(re,347,64,28),re.textAlign="center",re.textBaseline="middle",re.font='700 48px "Songti SC", "Noto Serif CJK SC", serif',re.fillText(J,192,66,270)}),V=U?new nu({map:se}):new Xt({map:se,roughness:.88});G(ce,n,V,Y,N,k+.67).scale.set(M,g,1)}function ve(ce,J,Y,N=!1){const M=[],g=[],U=[];for(const[V,ie,re]of Y)for(let X=0;X<64;X++){const j=X*2*Math.PI/64,ue=V*Math.cos(j),C=ie*Math.sin(j);M.push(ue,re,C),g.push(.5+ue/300,.5+C/220)}for(let V=0;V<Y.length-1;V++)for(let ie=0;ie<64;ie++){const re=V*64+ie,X=V*64+(ie+1)%64;U.push(re,X,re+64,X,X+64,re+64)}const se=new Ct;se.setAttribute("position",new ut(M,3)),se.setAttribute("uv",new ut(g,2)),se.setIndex(U),se.computeVertexNormals(),G(ce,se,J,0,0,0,N)}function Re(){const ce=fe(e,"Timber floor and exposed joists",0,0);W(ce,_,Zt/2,-4.98,Jt/2,Zt,8.44,Jt),W(ce,T,Zt/2,-2.8,Jt+.4,Zt,4.3,1.7),W(ce,T,Zt+.4,-2.8,Jt/2,1.7,4.3,Jt),W(ce,S,Zt/2,-1,Jt+1.3,Zt,.65,.6),W(ce,S,Zt+1.3,-1,Jt/2,.6,.65,Jt);const J=[6439726,7754039,7031090,8805697,6308659,7951161,7096893],Y=[];for(let N=0;N<30;N++){let k=-(N*29%71);for(;k<Zt;){const M=Math.min(Zt,k+56+l()*48),g=Math.max(0,k);M-g>.58&&Y.push([(g+M)/2,-.39,N*12+6,M-g-.58,.78,11.54,J[Math.floor(l()*J.length)]]),k=M}}Ie(ce,p,Y)}function Fe(ce,J,Y,N,k,M){const g=fe(e,ce,J,Y,N);W(g,x,k/2,M/2,3.6,k,M,7.2,!0);const U=[5716534,6504505,6768191,5780529,7620928,5846837],se=[];for(let V=16,ie=0;V+5.5<M;V+=6,ie++)for(let re=ie%2?-10:0;re<k;re+=20){const X=Math.max(0,re),j=Math.min(k,re+20);se.push([(j+X)/2,V+2.8,7.3,j-X-.7,5.2,.9+l()*.4,U[Math.floor(l()*U.length)]])}Ie(g,f,se),W(g,y,k/2,7.8,8.2,k,15.6,2.2);for(let V=0;V<k;V+=26){const ie=Math.min(26,k-V);if(ie<5)break;W(g,E,V+ie/2,7.4,9.4,ie-3,9.9,.7),W(g,T,V+ie/2,7.4,9.8,ie-5.2,8.1,.4)}W(g,S,k/2,15.7,9,k,1.5,3.8),W(g,y,k/2,1.65,9.1,k,3.3,3.15),W(g,y,k/2,M-1.9,4.4,k,4.15,9.2),W(g,S,k/2,M-.4,5,k,.9,10);for(const V of[4,k-4])D(g,y,V,M/2,7.4,7.2,M,7.5,.7,!0),W(g,E,V,M/2,11.3,3.5,M-7.2,.65)}function ye(){const ce=fe(e,"Low cutaway edges",0,0);for(const[J,Y]of[[0,19],[74,Zt]])W(ce,y,(J+Y)/2,2.25,Jt-1.7,Y-J,4.5,3.4),W(ce,S,(Y+J)/2,4.35,Jt-1.6,Y-J,.9,3.7);W(ce,y,Zt-2.2,3,Jt/2,4.4,6,Jt),W(ce,S,Zt-2.4,6.05,Jt/2,4.9,.9,Jt),W(ce,y,1.9,3,326,3.8,6,68),W(ce,E,2.4,5.9,326,4.8,.9,68)}function Oe(ce,J){const Y=fe(e,"Poker table",ce,J);K(Y,m(4072751),0,.09,0,143,.16,{depthRadius:103,sides:72}),ve(Y,h(8803400),[[136,96,.18],[137.4,97.4,.18]]),ve(Y,h(5386811),[[129.5,89.5,.18],[132.8,92.8,.18]]);for(const N of[-70,70])D(Y,y,N,1.5,0,21,3,41,1.2,!0),D(Y,E,N,3.65,0,18,1.3,35,.4),D(Y,y,N,10.2,0,12.5,15,22,1.6,!0),D(Y,I,N,11.2,11.05,5,10,.85,.3),D(Y,E,N,17.1,0,26,3.1,35,1,!0);D(Y,y,0,6.2,0,133,5.5,8.5,1,!0),K(Y,T,0,18,0,102,4.1,{depthRadius:51,sides:64,taper:1.035,cast:!0}),ve(Y,E,[[102.9,53.2,23.8],[108,57,22.7],[107.6,56.7,19.5],[102.3,51.5,18.9]],!0),ve(Y,I,[[107.6,56.6,21.05],[108.05,57.05,20.84],[108,57,20.4],[107.55,56.6,20.24]]),ve(Y,A,[[95.3,44.2,24.75],[96.5,45.6,25],[105.5,54.5,25],[108.1,57.3,24.4],[108.3,57.5,23.35],[107.9,57.05,22.7]],!0),ve(Y,z,[[104.7,53.9,25.015],[105.05,54.25,25.015]]),K(Y,m(2391640),0,24.55,0,96.3,.9,{depthRadius:45.45,sides:64}),ve(Y,h(7775617),[[82,35.2,25.015],[82.46,35.66,25.015]]);for(let N=0;N<9;N++){const k=(-90+N*40)*Math.PI/180,M=Math.cos(k)*100.7,g=Math.sin(k)*49.75;K(Y,I,M,25.07,g,2.25,.25,{sides:12}),K(Y,_,M,25.23,g,1.53,.09,{sides:12})}}function dt(ce,J,Y,N,k){const M=fe(ce,J,Y,N,k),g=18.2,U=g/2-2.1;for(const V of[-1,1]){for(const ie of[-5.7,5.5]){const re=D(M,y,V*U,3.5,ie,2.35,7.1,2.35,.4,!0);re.rotation.z=V*.08,W(M,I,V*(U+.2),.65,ie,2.4,1.2,2.4)}D(M,E,V*(g/2-1.9),12.4,-6.6,2.7,11.7,2.7,.6,!0).rotation.x=.09}D(M,E,0,6.2,0,g-.2,2.6,14.4,.9,!0),D(M,v,0,7.55,0,g,2.9,14.2,1.35,!0);const se=D(M,E,0,16.6,-7.2,g,8.6,3,1.35,!0);se.rotation.x=.11,D(M,w,0,16.65,-5.85,g-4.8,6.5,1.6,.76).rotation.x=.11,D(M,v,0,16.75,-8.73,g-4.5,5.85,1,.44).rotation.x=.11;for(const V of[-.25*g,0,.25*g])oe(M,I,V,16.9,-9.32,.35,.35,.3);W(M,I,0,5.9,7.3,g-3.8,.55,.45)}function Ve(ce,J,Y){const N=fe(e,"Bar and bottle display",ce,J),k=Y-10;D(N,y,0,8.6,28,k,17.2,21.2,1.15,!0),D(N,E,0,17.8,27,Y,3.4,25.4,1.1,!0),D(N,S,0,19.35,27,Y-3.5,1.5,24.1,.7),W(N,A,0,8.5,38.7,k-5,14,1.5);for(let V=0;V<12;V++){const ie=(k-9)/12,re=(V-5.5)*ie;D(N,E,re,8.65,39.7,ie-2.7,11.8,1.1,.5),W(N,T,re,8.65,40.3,ie-5.2,9.8,.65),W(N,S,re,12.7,40.65,ie-5.4,.55,.25)}W(N,y,0,2.1,40.4,k+1,3.4,3.2),W(N,I,0,15.2,40.75,k,1,.86);for(const V of[-.46,-.23,0,.23,.46])W(N,I,V*k,3.8,42,1.7,1.9,5.4);W(N,I,0,3.8,44.7,k-12,1.25,1.3);const M=fe(N,"Backbar",0,-20);D(M,y,0,37,3.7,k-10,39,9,1.25,!0),W(M,R,0,37.6,8.4,k-16,33.7,1.2);for(let V=0;V<6;V++){const ie=(V-2.5)*(k-17)/5;D(M,E,ie,37.8,10.8,3.5,36,8.8,.55,!0),W(M,I,ie,37,15.25,.75,31.6,.4)}for(const V of[22,37,53])D(M,E,0,V,11.15,k-10,2.1,12.6,.65,!0),W(M,S,0,V-.15,17.6,k-10,.6,.45);D(M,S,0,57,8.9,k-4,3,14.3,.9,!0);for(let V=0;V<5;V++){const ie=(V-2)*(k-17)/5;W(M,Z,ie,51.8,13.2,26,.95,2.5),W(M,H,ie,51.3,13.2,24,.2,1.3)}const g=[[[0,0],[.79,0],[1,.08],[1,.62],[.87,.73],[.42,.79],[.39,1],[0,1]],[[0,0],[.86,0],[1,.08],[1,.63],[.58,.78],[.33,.88],[.33,1],[0,1]],[[0,0],[.66,0],[1,.21],[.94,.48],[.51,.68],[.47,.94],[.57,.96],[.57,1],[0,1]]].map(V=>new xs(V.map(([ie,re])=>new ge(ie,re)),12)),U=[2848083,11098671,9717591,4161936,8096579,12420155].map(V=>h(V,.31)),se=h(8802354);for(let V=0;V<2;V++)for(let ie=0;ie<5;ie++){const re=(k-17)/5;for(let X=0;X<4;X++){const j=(ie-2)*re+(X-1.5)*(re/5.4)+l()*2.15,ue=V?38.05:23.05,C=10.3+l()*2,ae=(ie+V+X)%g.length,Q=7.8+l()*5.6,de=1.7+l()*1.2;G(M,g[ae],U[(ie*3+X+V*2)%U.length],j,ue,C).scale.set(de,Q,de),K(M,X%2?I:A,j,ue+Q+.06,C,de*[.43,.38,.57][ae],.96,{sides:10}),W(M,X%3?te:A,j,ue+Q*.39,C+de*.94,de*1.27,Q*.23,de*.24),W(M,X%3?se:L,j,ue+Q*.4,C+de*1.07,de*.71,.4,.08)}}for(const V of[-Y*.35,Y*.3])D(N,Z,V,20.35,23,11.5,1.25,8.6,.5),K(N,I,V,26,23,1.55,11.1,{sides:12,cast:!0}),D(N,I,V,31,24.85,3.1,3,6.8,1.2),K(N,I,V,29.7,28,.9,2.6,{sides:12}),D(N,y,V,32.4,28.2,1.4,5.2,1.6,.55).rotation.x=-.42;D(N,y,Y*.08,20.05,28,20,.85,11.2,.4);for(const V of[-4.8,0,4.8])K(N,H,Y*.08+V,22.2,28,1.45,3.6,{taper:1.25,sides:12}),K(N,L,Y*.08+V,24,28,1.75,.26,{sides:12})}function Xe(ce,J,Y){const N=fe(e,"Bar stool",ce-Math.sin(Y)*11,J-Math.cos(Y)*11,Y);for(const k of[-1,1])for(const M of[-1,1]){const g=D(N,E,k*4.9,4.8,M*4.9,1.8,9.8,1.8,.45,!0);g.rotation.z=k*.15,g.rotation.x=-M*.15}W(N,I,0,3.8,5.2,11,1,1),W(N,I,0,3.8,-5.2,11,1,1);for(const k of[-5.2,5.2])W(N,I,k,3.8,0,1,1,11);K(N,S,0,9.5,0,7.1,2.15,{sides:20,cast:!0}),K(N,v,0,11.25,0,7.2,2.2,{taper:.86,sides:20,cast:!0})}function Je(ce,J,Y){const N=fe(e,"Notice board",ce,J),k=er(192,112,g=>{g.fillStyle="#886044",g.fillRect(0,0,192,112);for(let U=0;U<2500;U++)g.fillStyle=U%2?"rgba(57,34,28,.27)":"rgba(246,181,109,.29)",g.fillRect(l()*192,l()*112,.55+l()*2,.6+l()*1.6)});D(N,y,0,41.5,0,Y,41,5.8,1.25,!0),D(N,S,0,41.5,2.8,Y-2.1,38.7,2.6,.95),W(N,new Xt({map:k,roughness:.97}),0,41.3,4.12,Y-8.4,33,.55),ne(N,"公告栏",0,60.4,5,28,6.5),W(N,E,0,24.2,6,Y-5.5,1.9,5.6);const M=[[-.37,45,10.8,16,.11,"#fae8bc","牌局"],[-.22,38,12,14.2,-.09,"#cee1c0","须知"],[-.07,46,14,16.4,-.065,"#efca97","公告"],[.1,40,12.6,15,.12,"#fbe2b6","本周"],[.23,46,11,15.8,-.17,"#ddc8b4","消息"],[.36,39,12,14.5,.08,"#efcc9d","提醒"]];for(const[g,U,se,V,ie,re,X]of M){const j=er(64,96,Q=>{Q.fillStyle=re,Q.fillRect(0,0,64,96),Q.fillStyle="#613f37",Q.font="bold 16px serif",Q.fillText(X,8,23),Q.fillStyle="#8d6e4e";for(let de=0;de<6;de++)Q.fillRect(8,35+7*de,26+l()*21,1.65);g>0&&(Q.fillStyle="#a34246",ua(Q,47,79,10))}),ue=W(N,new Xt({map:j,roughness:.95}),Y*g,U,4.65,se,V,.34);ue.rotation.z=ie;const C=Y*g-(V/2-1.5)*Math.sin(ie),ae=U+(V/2-1.5)*Math.cos(ie);oe(N,g>0?I:A,C,ae,5.2,.48)}}function le(ce,J,Y){const N=fe(e,"Cashier kiosk",ce,J);D(N,R,0,9.2,0,Y,18.4,36,1.45,!0),D(N,E,0,18.6,1,Y+3.3,3.3,38,.96,!0),D(N,S,0,20,.8,Y+1.15,1,36.9,.45),W(N,P,0,9.8,18.15,Y-5.7,13.5,1.2),W(N,R,0,3,18.6,Y,4.2,2.8);for(let M=-11;M<=11;M++){const g=M*(Y-7)/24;D(N,M%4===0?I:P,g,9.7,18.95,1.45,11.6,1.2,.45)}for(const M of[-1,1]){for(const g of[-16,13]){const U=M*(Y/2-3);D(N,R,U,33,g,4.8,26,4.8,.9,!0),W(N,I,U,33.1,g+2.5,1.1,23.2,.65)}W(N,P,M*(Y/2-3),25,-1.4,2.6,9,24.5,!0)}D(N,R,0,46,-1.6,Y+1.2,5.6,33.4,1.2,!0),W(N,S,0,48.95,-1.6,Y+1.8,.95,33.9),W(N,R,0,34.2,-16.8,Y-5.2,24,2.1,!0),W(N,H,0,44.1,14.65,Y-8,.75,.9),ne(N,"筹码兑换",0,45.8,15.7,Y*.74,8,!0);for(const M of[-1,1]){const g=M*(Y/2-7.2);D(N,I,g,31.35,13.75,7.4,15,1.2,.58),W(N,R,g,31.5,14.45,5.3,13,.55);for(const U of[-1.5,0,1.5])W(N,I,g+U,31.5,14.95,.56,12.6,.55)}const k=D(N,Z,11,23.1,9.1,12,5.2,9.5,.92,!0);k.rotation.y=-.08,W(N,R,11,24.05,13.9,8.6,1.85,.75),W(N,I,11,22.25,14.27,3.2,.55,.65);for(const M of[-2,0,2])W(N,te,11+M,25.8,10,1.15,.4,1.15);D(N,y,-10,21.1,12,11.1,1.15,7.8,.35).rotation.y=.22,W(N,te,-10,21.76,12,9.2,.35,6.5).rotation.y=.22}function he(ce,J,Y){const N=fe(e,"Burgundy sofa",ce,J,Y);for(const k of[-22,22]){for(const M of[-7.9,7.8])D(N,E,k,1.8,M,3.8,3.6,3.7,.49,!0);D(N,w,k+Math.sign(k)*2.7,8.2,-.15,6.1,10.6,20,2.3,!0),D(N,E,k+Math.sign(k)*2.7,11.7,.2,4.6,1.6,16.4,.75)}D(N,E,0,4.65,0,53,3.1,19.4,.85,!0),D(N,A,0,6.2,0,46.5,2.8,19,1.25,!0),D(N,w,0,11.7,-8.75,48,11.4,5.3,2.15,!0),D(N,v,0,12.3,-6.9,43,9.7,4.1,1.9,!0),D(N,E,0,8.2,-11.25,44.4,1.15,1.05,.48);for(const k of[-1,1])D(N,v,k*11.1,7.55,1.55,21.65,2.9,15.15,1.4,!0),D(N,z,k*11.1,8.1,9,17.2,.43,.55,.2);for(let k=-4;k<=4;k++)oe(N,A,k*4.1,13.8,-11.4,.64,.64,.5),oe(N,A,k*4.1+1.7,12.2,-4.84,.55,.55,.37)}function me(ce,J,Y,N){const k=fe(e,"Lounge rug and coffee table",ce,J);D(k,m(4991034),0,.13,0,Y+8,.25,N-4,.12);const M=h(10646866);for(const X of[-1,1])W(k,M,0,.28,X*(N/2-5),Y+1,.06,.82),W(k,M,X*(Y/2+1),.28,0,.82,.06,N-10);const g=fe(k,"Coffee table",-3,-N/2+24);for(const X of[-1,1])for(const j of[-1,1])D(g,y,X*17,3.8,j*5.2,2.8,7.8,2.8,.6,!0);D(g,I,0,7.15,0,44.3,1.3,16.2,.58),D(g,E,0,8.65,0,47,2.1,18.4,.99,!0),D(g,R,0,9.7,0,34,.4,12.1,.19);const U=fe(g,"Closed notebook",-9,-.85,.2);D(U,A,0,10.68,0,8.8,1.45,6.6,.24),W(U,te,0,10.62,3.22,8.35,.69,.5),W(U,L,0,11.43,-.5,3,.15,.45),K(g,te,8,9.92,1.7,2.3,.55,{sides:14}),K(g,P,8,11.25,1.7,1.55,2.4,{taper:1.05,sides:14}),K(g,y,8,12.5,1.7,1.36,.18,{sides:14});const se=G(g,new In(.95,.2,5,12),P,9.75,11.25,1.7);se.scale.x=.78;const V=fe(k,"Potted rubber plant",Y/2-6,-N/2+18);K(V,E,0,4.15,0,4.7,8.3,{taper:1.36,cast:!0,sides:12}),K(V,I,0,8.1,0,6.5,1.35,{sides:12}),K(V,_,0,8.83,0,5.7,.3,{sides:12}),K(V,y,0,13.7,0,.57,10,{taper:.68,sides:8});const ie=h(5276501,.65),re=h(3301444,.69);for(let X=0;X<7;X++){const j=X*2.4,ue=X>4?2.5:4.1;oe(V,X%2?ie:re,Math.cos(j)*ue,12.7+X*1.05,Math.sin(j)*ue,5.1-X*.28,.75,2.1).rotation.set(0,-j,.41+X*.026,"YXZ")}}function Ee(ce,J){const Y=fe(e,"Entrance door",ce-9,J+46,1.25);D(Y,y,0,23.7,0,37,47.4,5.4,1.3,!0),D(Y,I,0,23.7,2.6,32.8,45,1.8,.54);for(const N of[-1,1]){const k=N*7.35;D(Y,R,k,23.8,3.6,14.3,43.1,1.8,.75),D(Y,P,k,30.6,4.5,10.9,21.2,.7,.3),D(Y,H,k,30.6,4.85,8.7,18.8,.38,.18),W(Y,y,k,30.6,5.1,.75,19.4,.52),W(Y,y,k,31.2,5.1,9.35,.75,.52),D(Y,P,k,11.7,4.72,10.9,10.8,.75,.34),W(Y,I,N*2.4,19.6,4.9,1.65,4.5,.6),oe(Y,L,N*2.4,19.65,5.65,.95)}D(Y,S,0,47.7,.65,40.3,2.5,7.5,.86,!0),D(Y,y,0,52.2,.6,39.3,9.7,4.6,1.17),ne(Y,"黑桃俱乐部",0,52.25,3.1,34.6,8.45,!0),D(Y,I,0,.65,5.25,35,1.3,5.5,.55),D(Y,m(6893379),0,.15,11.5,27,.28,9.8,.13);for(const N of[-1,1])W(Y,Z,N*18.6,40.4,4,2.1,7.2,1.25),W(Y,I,N*18.6,41,6.1,1.3,1.2,5.5),K(Y,H,N*18.6,38.8,7.75,1.9,4.4,{taper:.78,sides:8}),K(Y,I,N*18.6,41.25,7.75,2.35,.9,{taper:.46,sides:8}),K(Y,I,N*18.6,36.45,7.75,1.72,.55,{sides:8})}function Me(ce,J){const Y=fe(e,"Wall fan",ce,J);Y.position.y=45,D(Y,Z,0,0,-2.2,11.5,14.8,3.5,1.2,!0),K(Y,y,0,0,-.7,10.7,2.85,{sides:24}).rotation.x=Math.PI/2,K(Y,R,0,0,.4,9.3,1.5,{sides:24}).rotation.x=Math.PI/2;const N=fe(Y,"Fan rotor",0,1.9);for(let k=0;k<4;k++){const M=fe(N,"Blade",0,0);M.rotation.z=k*Math.PI/2,D(M,I,1.1,4.2,0,3.2,6.95,.87,.41).rotation.z=-.34}G(Y,new In(10.35,.75,6,28),I,0,0,3.2),G(Y,new In(7,.33,5,24),I,0,0,3.43);for(let k=0;k<8;k++){const M=k*Math.PI/4,g=W(Y,I,-Math.sin(M)*6.1,Math.cos(M)*6.1,3.4,.31,8.1,.43);g.rotation.z=M}return oe(Y,Z,0,0,3.6,2.3,2.3,1.1),oe(Y,I,0,0,4.53,.9,.9,.54),N}function He(){const ce=new Map;e.updateMatrixWorld(!0),e.traverse(N=>{if(!(N instanceof Ot)||N instanceof ta||Array.isArray(N.material))return;const k=`${N.geometry.id}/${N.material.id}/${Number(N.castShadow)}/${Number(N.receiveShadow)}`,M=ce.get(k);M?M.push(N):ce.set(k,[N])});const J=new ct,Y=new ct().copy(e.matrixWorld).invert();for(const N of ce.values()){if(N.length<4)continue;const k=N[0],M=new ta(k.geometry,k.material,N.length);M.castShadow=k.castShadow,M.receiveShadow=k.receiveShadow;for(const[g,U]of N.entries())M.setMatrixAt(g,J.multiplyMatrices(Y,U.matrixWorld)),U.removeFromParent();e.add(M)}}Re(),Fe("Rear brick wall",0,0,0,Zt,72.5),Fe("Left brick wall",0,288,Math.PI/2,288,61),ye();const Ue=fe(e,"Poker seating",0,0);for(const{id:ce,rect:J}of i.zones){const Y=J.x+J.w/2,N=J.y+J.h/2;switch(ce){case"poker-table":Oe(Y,N);for(const k of i.anchors){if(k.zone!==ce||k.activity!=="sit-at-table")continue;const{x:M,y:g}=k.pos;dt(Ue,k.id,M,g,Math.atan2(Y-M,N-g))}break;case"bar":Ve(Y,J.y,J.w);for(const k of i.anchors)k.zone===ce&&k.id.startsWith("stool")&&Xe(k.pos.x,k.pos.y,hc[k.facing]);break;case"board":Je(Y,J.y,J.w);break;case"cashier":le(Y,J.y+30,J.w-6);break;case"lounge":me(Y,N,J.w,J.h);for(const k of i.anchors)k.zone===ce&&k.id.startsWith("sofa")&&he(k.pos.x,k.pos.y,hc[k.facing]);break;case"entry":Ee(J.x,J.y);break}}const{rect:Ye}=i.obstacles.find(({id:ce})=>ce==="mascot-pedestal"),We=fe(e,"Mascot pedestal",Ye.x+Ye.w/2,Ye.y+Ye.h/2),et=Ye.w/2,B=12;K(We,y,0,1.15,0,et,2.3,{sides:24,cast:!0}),K(We,I,0,2.45,0,et-.55,.6,{sides:24}),K(We,P,0,6.75,0,et-1.25,8.2,{taper:.95,sides:24,cast:!0}),K(We,I,0,10.95,0,et-.9,.65,{sides:24}),K(We,E,0,B-.36,0,et-.45,.72,{sides:24,cast:!0}),ne(We,"黑桃",0,6.55,et-1.8,11,3.4),He();const Mt=Me(194,13),Ke=new F(We.position.x,B,We.position.z);return{root:e,mascotPosition:Ke,update(ce){Mt.rotation.z=ce*-1.8}}}function iv(i,e){const t=new Zf,n=new Hg({antialias:!0,alpha:!1});n.setClearColor(1774106),n.shadowMap.enabled=!0,n.shadowMap.type=or,n.toneMapping=uo,n.toneMappingExposure=1.12,n.domElement.setAttribute("role","img"),n.domElement.setAttribute("aria-label","扑克俱乐部三维场景"),i.append(n.domElement);const r=new Co(-380,380,214,-214,1,5e3);r.position.set(520,570,900),r.lookAt(320,19,171),r.updateMatrixWorld();const s=new Ot(new Zn(7e3,7e3),new Xt({color:2431524}));s.rotation.x=-Math.PI/2,s.position.set(320,-19,180),s.receiveShadow=!0,t.add(s,new Wh(16771536,8012637,1.35));const a=new Zh(16769469,2.25);a.position.set(410,520,420),a.target.position.set(320,0,180),a.castShadow=!0,a.shadow.mapSize.set(1536,1536),Object.assign(a.shadow.camera,{left:-375,right:375,top:255,bottom:-255,near:1,far:900}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.32,a.shadow.bias=-2e-4,a.shadow.radius=2,t.add(a,a.target);const o=e.entities.map(({id:c,transform:u,light:h})=>{const d=h.radius**2*(h.flicker==="neon"?.14:.24),m=new qh(h.color,0,h.radius*1.6);return m.position.set(u.pos.x,c==="table-spot"?72:42,u.pos.y),t.add(m),{point:m,light:h,power:d}}),l=new F;return{scene:t,placeLabel(c,u,h,d){l.set(u,h,d).project(r),c.style.left=`${((l.x+1)*50).toFixed(2)}%`,c.style.top=`${((1-l.y)*50).toFixed(2)}%`},resize(){const c=i.clientWidth,u=i.clientHeight;if(!c||!u)return;const h=Math.max(214,380*u/c);r.top=h,r.bottom=-h,r.left=-h*c/u,r.right=-r.left,r.updateProjectionMatrix(),n.setDrawingBufferSize(c,u,Math.min(devicePixelRatio,1.75))},render(){for(const{point:c,light:u,power:h}of o)c.intensity=u.intensity*h;n.render(t,r)}}}const rn={x:430,y:235},tr=25,rv={s:"♠",h:"♥",d:"♦",c:"♣"},pc={11:"J",12:"Q",13:"K",14:"A"};function mc(i){const e=document.createElement("canvas");e.width=72,e.height=100;const t=e.getContext("2d");if(t.fillStyle="#f6ebd6",t.fillRect(0,0,72,100),i)t.fillStyle=i.suit==="h"||i.suit==="d"?"#a22c3f":"#27202a",t.font="bold 24px Georgia, serif",t.fillText(pc[i.rank]??String(i.rank),5,26),t.font="44px Georgia, serif",t.textAlign="center",t.fillText(rv[i.suit],36,66),t.translate(72,100),t.rotate(Math.PI),t.textAlign="left",t.font="bold 18px Georgia, serif",t.fillText(pc[i.rank]??String(i.rank),5,20);else{t.fillStyle="#6e2945",t.fillRect(5,5,62,90),t.strokeStyle="#d59b65",t.strokeRect(9,9,54,82);for(let r=17;r<90;r+=11)for(let s=16;s<64;s+=10)t.beginPath(),t.moveTo(s,r-3),t.lineTo(s+3,r),t.lineTo(s,r+3),t.lineTo(s-3,r),t.closePath(),t.stroke();t.fillStyle="#6e2945",t.fillRect(24,34,24,31),t.fillStyle="#e7c697",t.font="27px Georgia, serif",t.fillText("♠",28,59)}const n=new bo(e);return n.colorSpace=qt,new Xt({map:n,roughness:.82})}class sv{root=new sn;targets;deckOrigin;hole;board;button;pot;paper=new Xt({color:15918028,roughness:.9});back=mc();cards=new Map;geometry=new Jn(8,.4,11.2);constructor(e,t){this.root.name="牌桌牌局",this.targets=e.map(s=>({x:vt(rn.x,s.x,.64),y:Math.min(rn.y+45,vt(rn.y,s.y,.64))})),this.deckOrigin={x:t.x+8,y:vt(t.y,rn.y,.58)},this.hole=e.map(()=>[this.makeCard(),this.makeCard()]),this.board=Array.from({length:5},()=>this.makeCard());for(let s=0;s<6;s++){const a=this.makeCard();a.position.set(this.deckOrigin.x+s*.08,tr+.25+s*.36,this.deckOrigin.y),a.rotation.set(0,-.18,Math.PI,"YXZ")}this.button=new Ot(new Rt(2.6,2.6,1,24),this.paper),this.root.add(this.button);const n=new Rt(2.05,2.05,.9,16),r=new Rt(2.07,2.07,.24,16);this.pot=[11417678,3562903,6659441,4403786,14267274,2719618,10441542].map((s,a)=>{const o=new sn,l=new Xt({color:s,roughness:.84});for(let c=0;c<2+a%4;c++){const u=new Ot(n,l),h=new Ot(r,this.paper);u.position.y=c*.94+.45,h.position.y=u.position.y,u.castShadow=!0,o.add(u,h)}return this.root.add(o),o})}makeCard(){const e=new Ot(this.geometry,[this.paper,this.paper,this.paper,this.back,this.paper,this.paper]);return e.castShadow=!0,this.root.add(e),e}face(e,t){const n=Vd(t);let r=this.cards.get(n);r||(r=mc(t),this.cards.set(n,r)),e.material[2]=r}update(e,t){const{street:n,activeSeats:r,board:s,hole:a,button:o,winners:l}=e,c=e.timer+t,u=n!=="idle",h=n==="showdown"||n==="collect";this.targets.forEach(({x:m,y:_},x)=>{const f=(x-o-1+this.targets.length)%this.targets.length,p=Math.atan2(m-rn.x,_-rn.y);for(let y=0;y<2;y++){const E=this.hole[x][y],S=a[x]?.[y],T=(y*this.targets.length+f)*.055;if(E.visible=u&&!!S&&(n!=="deal"||c>=T),!E.visible||!S)continue;const A=n==="deal"?ri((c-T)/.34,0,1):1,v=1-(1-A)**3,w=n==="showdown"?ri((c-f*.035)/.26,0,1):Number(h),z=(y-.5)*8.7;E.position.set(vt(this.deckOrigin.x,m+Math.cos(p)*z,v),tr+.38+Math.sin(Math.PI*w)*4+Math.sin(Math.PI*A)*5,vt(this.deckOrigin.y,_-Math.sin(p)*z,v)),E.rotation.set(0,p,Math.PI*(1-w),"YXZ"),h&&this.face(E,S)}});for(let m=0;m<this.board.length;m++){const _=this.board[m],x=s[m];if(_.visible=u&&!!x,!_.visible||!x)continue;const p=n==="flop"&&m<3||n==="turn"&&m===3||n==="river"&&m===4?ri((c-(n==="flop"?m*.15:0))/(St.poker.flipMs/500),0,1):1;_.position.set(rn.x+(m-2)*12,tr+.4+Math.sin(p*Math.PI)*4,rn.y-7),_.rotation.z=Math.PI*(1-p),this.face(_,x)}const d=this.targets[o];this.button.visible=u,d&&this.button.position.set(d.x+9,tr+.56,d.y+7),this.pot.forEach((m,_)=>{const x=this.targets[r[_%r.length]]??rn,f=this.targets[l[_%l.length]]??rn,p=_*St.poker.chipCascadeMs/1e3,y=ri((c-p)/.53,0,1),E=1-(1-y)**2,S=rn.x+(_-3)*5.1,T=rn.y+12+_%2*4;m.visible=u&&n!=="deal"&&!(n==="preflop"&&c<p),m.position.set(n==="preflop"?vt(x.x,S,E):n==="collect"?vt(S,f.x,E):S,tr+(n==="preflop"||n==="collect"?26*y*(1-y):0),n==="preflop"?vt(x.y,T,E):n==="collect"?vt(T,f.y,E):T)})}}const av={"poker-table":[465,3,147],bar:[380,5,120],board:[108,5,104],entry:[61,4,351],lounge:[159,4,230],cashier:[589,5,132]};class ov{constructor(e,t,n){this.place=t;const r=document.createElement("div");r.className="zone-tags",r.setAttribute("aria-hidden","true");for(const s of n){const a=document.createElement("span");a.className="zone-tag",a.textContent=s.name,r.append(a),this.zones.push({tag:a,id:s.id})}this.names.id="actor-tags",this.names.setAttribute("aria-hidden","true"),e.append(r,this.names)}names=document.createElement("div");zones=[];resize(){for(const{tag:e,id:t}of this.zones)this.place(e,...av[t])}tag(e){const t=document.createElement("span");return t.className="actor-tag",t.textContent=e,this.names.append(t),t}update(e,t,n,r){this.names.hidden||this.place(e,t,n,r)}}class Lo{s;constructor(e){this.s=e>>>0}next(){this.s=this.s+1831565813|0;let e=Math.imul(this.s^this.s>>>15,1|this.s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[Math.floor(this.next()*e.length)]}weighted(e){let t=0;for(const[,r]of e)t+=r;let n=this.next()*t;for(const[r,s]of e)if(n-=s,n<=0)return r;return e[e.length-1][0]}shuffle(e){for(let t=e.length-1;t>0;t--){const n=Math.floor(this.next()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}fork(){return new Lo(Math.floor(this.next()*4294967295))}}class lv{byId=new Map;occupants=new Map;constructor(e){for(const t of e)this.byId.set(t.id,t),this.occupants.set(t.id,new Set)}get(e){return this.byId.get(e)}all(){return[...this.byId.values()]}inZone(e){return this.all().filter(t=>t.zone===e)}count(e){return this.occupants.get(e)?.size??0}isFree(e){const t=this.byId.get(e);return t?this.count(e)<t.capacity:!1}freeInZone(e){return this.inZone(e).filter(t=>this.isFree(t.id))}reserve(e,t){const n=this.byId.get(e),r=this.occupants.get(e);return!n||!r||r.size>=n.capacity?!1:(r.add(t),!0)}release(e,t){this.occupants.get(e)?.delete(t)}releaseAll(e){for(const t of this.occupants.values())t.delete(e)}}class cv{byId=new Map;constructor(e){for(const t of e)this.byId.set(t.id,t)}get(e){return this.byId.get(e)}all(){return[...this.byId.values()]}name(e){return this.byId.get(e)?.name??e}}function uv(i,e){return{...gd(),data:i,zones:new cv(i.zones),anchors:new lv(i.anchors),waypoints:new Ad(i),rng:new Lo(e)}}const dv=`{
  "__header__": {
    "fileType": "LDtk Project JSON",
    "app": "LDtk",
    "doc": "https://ldtk.io/json",
    "schema": "https://ldtk.io/files/JSON_SCHEMA.json",
    "appVersion": "1.5.3"
  },
  "iid": "c10b0000-0000-4000-8000-000000000000",
  "dummyWorldIid": "c10b0000-0000-4000-8000-000000000003",
  "jsonVersion": "1.5.3",
  "appBuildId": 473702,
  "nextUid": 31,
  "identifierStyle": "Capitalize",
  "worldLayout": "Free",
  "worldGridWidth": 640,
  "worldGridHeight": 360,
  "defaultLevelWidth": 640,
  "defaultLevelHeight": 360,
  "defaultGridSize": 4,
  "defaultEntityWidth": 8,
  "defaultEntityHeight": 8,
  "defaultPivotX": 0,
  "defaultPivotY": 0,
  "bgColor": "#201820",
  "defaultLevelBgColor": "#211820",
  "externalLevels": false,
  "minifyJson": false,
  "simplifiedExport": false,
  "exportTiled": false,
  "exportLevelBg": true,
  "imageExportMode": "None",
  "levelNamePattern": "Club_%idx",
  "backupLimit": 10,
  "backupOnSave": false,
  "customCommands": [],
  "flags": [],
  "toc": [],
  "worlds": [],
  "defs": {
    "layers": [
      {
        "__type": "Entities",
        "identifier": "Entities",
        "type": "Entities",
        "uid": 2,
        "gridSize": 4,
        "displayOpacity": 1,
        "inactiveOpacity": 0.45,
        "hideInList": false,
        "hideFieldsWhenInactive": false,
        "canSelectWhenInactive": true,
        "renderInWorldView": true,
        "guideGridWid": 0,
        "guideGridHei": 0,
        "pxOffsetX": 0,
        "pxOffsetY": 0,
        "parallaxFactorX": 0,
        "parallaxFactorY": 0,
        "parallaxScaling": true,
        "requiredTags": [],
        "excludedTags": [],
        "uiFilterTags": [],
        "useAsyncRender": false,
        "intGridValues": [],
        "intGridValuesGroups": [],
        "autoRuleGroups": [],
        "tilePivotX": 0,
        "tilePivotY": 0
      }
    ],
    "entities": [
      {
        "identifier": "Zone",
        "uid": 10,
        "tags": [],
        "exportToToc": false,
        "allowOutOfBounds": false,
        "width": 260,
        "height": 140,
        "resizableX": true,
        "resizableY": true,
        "keepAspectRatio": false,
        "tileOpacity": 1,
        "fillOpacity": 0.15,
        "lineOpacity": 0.66,
        "hollow": true,
        "color": "#CA9959",
        "renderMode": "Rectangle",
        "showName": true,
        "tileRenderMode": "FitInside",
        "nineSliceBorders": [],
        "maxCount": 0,
        "limitScope": "PerWorld",
        "limitBehavior": "MoveLastOne",
        "pivotX": 0,
        "pivotY": 0,
        "fieldDefs": [
          {
            "identifier": "zid",
            "__type": "String",
            "type": "F_String",
            "uid": 11,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          },
          {
            "identifier": "name",
            "__type": "String",
            "type": "F_String",
            "uid": 12,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          }
        ]
      },
      {
        "identifier": "Obstacle",
        "uid": 13,
        "tags": [],
        "exportToToc": false,
        "allowOutOfBounds": false,
        "width": 214,
        "height": 40,
        "resizableX": true,
        "resizableY": true,
        "keepAspectRatio": false,
        "tileOpacity": 1,
        "fillOpacity": 0.15,
        "lineOpacity": 0.66,
        "hollow": true,
        "color": "#AC5861",
        "renderMode": "Rectangle",
        "showName": true,
        "tileRenderMode": "FitInside",
        "nineSliceBorders": [],
        "maxCount": 0,
        "limitScope": "PerWorld",
        "limitBehavior": "MoveLastOne",
        "pivotX": 0,
        "pivotY": 0,
        "fieldDefs": [
          {
            "identifier": "oid",
            "__type": "String",
            "type": "F_String",
            "uid": 14,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          }
        ]
      },
      {
        "identifier": "Anchor",
        "uid": 15,
        "tags": [],
        "exportToToc": false,
        "allowOutOfBounds": false,
        "width": 8,
        "height": 8,
        "resizableX": false,
        "resizableY": false,
        "keepAspectRatio": false,
        "tileOpacity": 1,
        "fillOpacity": 0.15,
        "lineOpacity": 0.66,
        "hollow": false,
        "color": "#67B884",
        "renderMode": "Rectangle",
        "showName": true,
        "tileRenderMode": "FitInside",
        "nineSliceBorders": [],
        "maxCount": 0,
        "limitScope": "PerWorld",
        "limitBehavior": "MoveLastOne",
        "pivotX": 0,
        "pivotY": 0,
        "fieldDefs": [
          {
            "identifier": "aid",
            "__type": "String",
            "type": "F_String",
            "uid": 16,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          },
          {
            "identifier": "zone",
            "__type": "String",
            "type": "F_String",
            "uid": 17,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          },
          {
            "identifier": "capacity",
            "__type": "Int",
            "type": "F_Int",
            "uid": 18,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          },
          {
            "identifier": "facing",
            "__type": "String",
            "type": "F_String",
            "uid": 19,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          },
          {
            "identifier": "activity",
            "__type": "String",
            "type": "F_String",
            "uid": 20,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          },
          {
            "identifier": "edges",
            "__type": "Array<String>",
            "type": "F_String",
            "uid": 21,
            "isArray": true,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          }
        ]
      },
      {
        "identifier": "Waypoint",
        "uid": 22,
        "tags": [],
        "exportToToc": false,
        "allowOutOfBounds": false,
        "width": 8,
        "height": 8,
        "resizableX": false,
        "resizableY": false,
        "keepAspectRatio": false,
        "tileOpacity": 1,
        "fillOpacity": 0.15,
        "lineOpacity": 0.66,
        "hollow": false,
        "color": "#4FA8BB",
        "renderMode": "Rectangle",
        "showName": true,
        "tileRenderMode": "FitInside",
        "nineSliceBorders": [],
        "maxCount": 0,
        "limitScope": "PerWorld",
        "limitBehavior": "MoveLastOne",
        "pivotX": 0,
        "pivotY": 0,
        "fieldDefs": [
          {
            "identifier": "wid",
            "__type": "String",
            "type": "F_String",
            "uid": 23,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          },
          {
            "identifier": "edges",
            "__type": "Array<String>",
            "type": "F_String",
            "uid": 24,
            "isArray": true,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          }
        ]
      },
      {
        "identifier": "Light",
        "uid": 25,
        "tags": [],
        "exportToToc": false,
        "allowOutOfBounds": false,
        "width": 8,
        "height": 8,
        "resizableX": false,
        "resizableY": false,
        "keepAspectRatio": false,
        "tileOpacity": 1,
        "fillOpacity": 0.15,
        "lineOpacity": 0.66,
        "hollow": false,
        "color": "#DDC57B",
        "renderMode": "Rectangle",
        "showName": true,
        "tileRenderMode": "FitInside",
        "nineSliceBorders": [],
        "maxCount": 0,
        "limitScope": "PerWorld",
        "limitBehavior": "MoveLastOne",
        "pivotX": 0,
        "pivotY": 0,
        "fieldDefs": [
          {
            "identifier": "lid",
            "__type": "String",
            "type": "F_String",
            "uid": 26,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          },
          {
            "identifier": "color",
            "__type": "Color",
            "type": "F_Color",
            "uid": 27,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          },
          {
            "identifier": "radius",
            "__type": "Float",
            "type": "F_Float",
            "uid": 28,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          },
          {
            "identifier": "intensity",
            "__type": "Float",
            "type": "F_Float",
            "uid": 29,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          },
          {
            "identifier": "flicker",
            "__type": "String",
            "type": "F_String",
            "uid": 30,
            "isArray": false,
            "canBeNull": false,
            "editorDisplayMode": "Hidden",
            "editorDisplayScale": 1,
            "editorDisplayPos": "Above",
            "editorLinkStyle": "CurvedArrow",
            "editorAlwaysShow": false,
            "editorShowInWorld": true,
            "editorCutLongValues": true,
            "useForSmartColor": false,
            "exportToToc": false,
            "searchable": false,
            "symmetricalRef": false,
            "autoChainRef": false,
            "allowOutOfLevelRef": true,
            "allowedRefs": "OnlySame",
            "allowedRefTags": []
          }
        ]
      }
    ],
    "tilesets": [],
    "enums": [],
    "externalEnums": [],
    "levelFields": []
  },
  "levels": [
    {
      "identifier": "Club",
      "uid": 1,
      "iid": "c10b0000-0000-4000-8000-000000000001",
      "worldX": 0,
      "worldY": 0,
      "worldDepth": 0,
      "pxWid": 640,
      "pxHei": 360,
      "__bgColor": "#211820",
      "__smartColor": "#CA9959",
      "bgRelPath": "../public/assets/bg.png",
      "bgPos": "Unscaled",
      "bgPivotX": 0,
      "bgPivotY": 0,
      "__bgPos": {
        "topLeftPx": [
          0,
          0
        ],
        "scale": [
          1,
          1
        ],
        "cropRect": [
          0,
          0,
          640,
          360
        ]
      },
      "useAutoIdentifier": false,
      "fieldInstances": [],
      "__neighbours": [],
      "layerInstances": [
        {
          "__identifier": "Entities",
          "__type": "Entities",
          "__cWid": 160,
          "__cHei": 90,
          "__gridSize": 4,
          "__opacity": 1,
          "__pxTotalOffsetX": 0,
          "__pxTotalOffsetY": 0,
          "iid": "c10b0000-0000-4000-8000-000000000002",
          "levelId": 1,
          "layerDefUid": 2,
          "pxOffsetX": 0,
          "pxOffsetY": 0,
          "visible": true,
          "optionalRules": [],
          "seed": 0,
          "intGridCsv": [],
          "autoLayerTiles": [],
          "gridTiles": [],
          "entityInstances": [
            {
              "__identifier": "Zone",
              "__grid": [
                75,
                41
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#CA9959",
              "iid": "c10b0000-0000-4000-8000-000000000100",
              "defUid": 10,
              "px": [
                300,
                165
              ],
              "width": 260,
              "height": 140,
              "fieldInstances": [
                {
                  "__identifier": "zid",
                  "__value": "poker-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 11,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "poker-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "name",
                  "__value": "牌桌",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 12,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "牌桌"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Zone",
              "__grid": [
                60,
                7
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#CA9959",
              "iid": "c10b0000-0000-4000-8000-000000000101",
              "defUid": 10,
              "px": [
                240,
                30
              ],
              "width": 280,
              "height": 65,
              "fieldInstances": [
                {
                  "__identifier": "zid",
                  "__value": "bar",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 11,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "bar"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "name",
                  "__value": "吧台",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 12,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "吧台"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Zone",
              "__grid": [
                15,
                4
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#CA9959",
              "iid": "c10b0000-0000-4000-8000-000000000102",
              "defUid": 10,
              "px": [
                60,
                18
              ],
              "width": 90,
              "height": 70,
              "fieldInstances": [
                {
                  "__identifier": "zid",
                  "__value": "board",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 11,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "board"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "name",
                  "__value": "公告板",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 12,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "公告板"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Zone",
              "__grid": [
                5,
                72
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#CA9959",
              "iid": "c10b0000-0000-4000-8000-000000000103",
              "defUid": 10,
              "px": [
                20,
                290
              ],
              "width": 50,
              "height": 60,
              "fieldInstances": [
                {
                  "__identifier": "zid",
                  "__value": "entry",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 11,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "entry"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "name",
                  "__value": "入口门厅",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 12,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "入口门厅"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Zone",
              "__grid": [
                22,
                60
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#CA9959",
              "iid": "c10b0000-0000-4000-8000-000000000104",
              "defUid": 10,
              "px": [
                90,
                240
              ],
              "width": 140,
              "height": 85,
              "fieldInstances": [
                {
                  "__identifier": "zid",
                  "__value": "lounge",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 11,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "lounge"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "name",
                  "__value": "休息区",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 12,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "休息区"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Zone",
              "__grid": [
                138,
                7
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#CA9959",
              "iid": "c10b0000-0000-4000-8000-000000000105",
              "defUid": 10,
              "px": [
                555,
                30
              ],
              "width": 70,
              "height": 75,
              "fieldInstances": [
                {
                  "__identifier": "zid",
                  "__value": "cashier",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 11,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "cashier"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "name",
                  "__value": "筹码兑换处",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 12,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "筹码兑换处"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Obstacle",
              "__grid": [
                80,
                53
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#AC5861",
              "iid": "c10b0000-0000-4000-8000-000000000106",
              "defUid": 13,
              "px": [
                323,
                215
              ],
              "width": 214,
              "height": 40,
              "fieldInstances": [
                {
                  "__identifier": "oid",
                  "__value": "table-long",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 14,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "table-long"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Obstacle",
              "__grid": [
                85,
                48
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#AC5861",
              "iid": "c10b0000-0000-4000-8000-000000000107",
              "defUid": 13,
              "px": [
                343,
                194
              ],
              "width": 174,
              "height": 82,
              "fieldInstances": [
                {
                  "__identifier": "oid",
                  "__value": "table-mid",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 14,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "table-mid"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Obstacle",
              "__grid": [
                94,
                44
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#AC5861",
              "iid": "c10b0000-0000-4000-8000-000000000108",
              "defUid": 13,
              "px": [
                377,
                178
              ],
              "width": 106,
              "height": 114,
              "fieldInstances": [
                {
                  "__identifier": "oid",
                  "__value": "table-core",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 14,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "table-core"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Obstacle",
              "__grid": [
                60,
                7
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#AC5861",
              "iid": "c10b0000-0000-4000-8000-000000000109",
              "defUid": 13,
              "px": [
                240,
                30
              ],
              "width": 280,
              "height": 40,
              "fieldInstances": [
                {
                  "__identifier": "oid",
                  "__value": "bar-counter",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 14,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "bar-counter"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Obstacle",
              "__grid": [
                15,
                4
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#AC5861",
              "iid": "c10b0000-0000-4000-8000-000000000110",
              "defUid": 13,
              "px": [
                60,
                18
              ],
              "width": 90,
              "height": 42,
              "fieldInstances": [
                {
                  "__identifier": "oid",
                  "__value": "board-wall",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 14,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "board-wall"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Obstacle",
              "__grid": [
                23,
                61
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#AC5861",
              "iid": "c10b0000-0000-4000-8000-000000000111",
              "defUid": 13,
              "px": [
                95,
                245
              ],
              "width": 130,
              "height": 50,
              "fieldInstances": [
                {
                  "__identifier": "oid",
                  "__value": "sofas",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 14,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sofas"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Obstacle",
              "__grid": [
                138,
                7
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#AC5861",
              "iid": "c10b0000-0000-4000-8000-000000000112",
              "defUid": 13,
              "px": [
                555,
                30
              ],
              "width": 70,
              "height": 55,
              "fieldInstances": [
                {
                  "__identifier": "oid",
                  "__value": "cashier-counter",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 14,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "cashier-counter"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Obstacle",
              "__grid": [
                3,
                70
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#AC5861",
              "iid": "c10b0000-0000-4000-8000-000000000113",
              "defUid": 13,
              "px": [
                13,
                283
              ],
              "width": 30,
              "height": 30,
              "fieldInstances": [
                {
                  "__identifier": "oid",
                  "__value": "mascot-pedestal",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 14,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "mascot-pedestal"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                107,
                79
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000114",
              "defUid": 15,
              "px": [
                430,
                319
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "seat0",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "seat0"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "poker-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "poker-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "sit-at-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sit-at-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp11"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp11"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                97,
                74
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000115",
              "defUid": 15,
              "px": [
                388,
                299
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "seat1",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "seat1"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "poker-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "poker-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "sit-at-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sit-at-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp11"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp11"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                80,
                67
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000116",
              "defUid": 15,
              "px": [
                323,
                269
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "seat2",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "seat2"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "poker-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "poker-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "sit-at-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sit-at-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp14"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp14"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                77,
                55
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000117",
              "defUid": 15,
              "px": [
                308,
                223
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "seat3",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "seat3"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "poker-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "poker-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "right",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "right"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "sit-at-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sit-at-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp10"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp10"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                87,
                45
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000118",
              "defUid": 15,
              "px": [
                350,
                183
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "seat4",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "seat4"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "poker-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "poker-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "down",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "down"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "sit-at-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sit-at-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp6"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                127,
                45
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000119",
              "defUid": 15,
              "px": [
                510,
                183
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "seat5",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "seat5"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "poker-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "poker-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "down",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "down"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "sit-at-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sit-at-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp8"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                138,
                55
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000120",
              "defUid": 15,
              "px": [
                552,
                223
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "seat6",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "seat6"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "poker-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "poker-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "left",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "left"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "sit-at-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sit-at-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp12"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp12"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                134,
                67
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000121",
              "defUid": 15,
              "px": [
                537,
                269
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "seat7",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "seat7"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "poker-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "poker-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "sit-at-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sit-at-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp12"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp12"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                118,
                74
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000122",
              "defUid": 15,
              "px": [
                472,
                299
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "seat8",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "seat8"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "poker-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "poker-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "sit-at-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sit-at-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp11"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp11"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                107,
                42
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000123",
              "defUid": 15,
              "px": [
                430,
                170
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "dealer",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "dealer"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "poker-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "poker-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "down",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "down"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "deal-at-table",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "deal-at-table"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp7"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                72,
                24
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000124",
              "defUid": 15,
              "px": [
                290,
                98
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "stool0",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "stool0"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "bar",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "bar"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "stand-at-bar",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "stand-at-bar"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp5"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                95,
                24
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000125",
              "defUid": 15,
              "px": [
                380,
                98
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "stool1",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "stool1"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "bar",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "bar"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "stand-at-bar",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "stand-at-bar"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp6"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                117,
                24
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000126",
              "defUid": 15,
              "px": [
                470,
                98
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "stool2",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "stool2"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "bar",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "bar"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "stand-at-bar",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "stand-at-bar"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp7"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                132,
                16
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000127",
              "defUid": 15,
              "px": [
                530,
                66
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "bartender",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "bartender"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "bar",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "bar"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "down",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "down"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "stand-at-bar",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "stand-at-bar"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp8"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                21,
                23
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000128",
              "defUid": 15,
              "px": [
                85,
                92
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "read0",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "read0"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "board",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "board"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "read-board",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "read-board"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp3"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                31,
                23
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000129",
              "defUid": 15,
              "px": [
                125,
                92
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "read1",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "read1"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "board",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "board"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "read-board",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "read-board"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp3"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                14,
                86
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000130",
              "defUid": 15,
              "px": [
                57,
                344
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "entry",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "entry"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "entry",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "entry"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "lounge",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "lounge"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp0"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp0"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                30,
                75
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000131",
              "defUid": 15,
              "px": [
                120,
                302
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "sofa0",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sofa0"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "lounge",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "lounge"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "lounge",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "lounge"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp1"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp1"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                47,
                75
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000132",
              "defUid": 15,
              "px": [
                190,
                302
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "sofa1",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "sofa1"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "lounge",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "lounge"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "lounge",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "lounge"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp1"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp1"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                40,
                82
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000133",
              "defUid": 15,
              "px": [
                160,
                328
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "loungeStand",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "loungeStand"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "lounge",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "lounge"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "lounge",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "lounge"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp1"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp1"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Anchor",
              "__grid": [
                146,
                27
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#67B884",
              "iid": "c10b0000-0000-4000-8000-000000000134",
              "defUid": 15,
              "px": [
                585,
                110
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "aid",
                  "__value": "cashier",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 16,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "cashier"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "zone",
                  "__value": "cashier",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 17,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "cashier"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "capacity",
                  "__value": 1,
                  "__type": "Int",
                  "__tile": null,
                  "defUid": 18,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "facing",
                  "__value": "up",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 19,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "up"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "activity",
                  "__value": "cashier",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 20,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "cashier"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp8"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 21,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                11,
                62
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000135",
              "defUid": 22,
              "px": [
                45,
                250
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp0",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp0"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp2",
                    "wp3",
                    "wp4",
                    "wp5",
                    "wp6",
                    "wp7",
                    "wp13",
                    "entry"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp2"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp4"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp13"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "entry"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                40,
                83
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000136",
              "defUid": 22,
              "px": [
                160,
                335
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp1",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp1"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp11",
                    "wp14",
                    "sofa0",
                    "sofa1",
                    "loungeStand"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp11"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp14"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "sofa0"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "sofa1"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "loungeStand"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                17,
                40
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000137",
              "defUid": 22,
              "px": [
                70,
                160
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp2",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp2"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp0",
                    "wp3",
                    "wp4",
                    "wp5",
                    "wp6",
                    "wp7",
                    "wp8",
                    "wp10",
                    "wp11",
                    "wp13"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp0"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp4"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp10"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp11"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp13"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                26,
                30
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000138",
              "defUid": 22,
              "px": [
                105,
                120
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp3",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp0",
                    "wp2",
                    "wp4",
                    "wp5",
                    "wp6",
                    "wp7",
                    "wp8",
                    "wp10",
                    "wp13",
                    "wp14",
                    "read0",
                    "read1"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp0"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp2"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp4"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp10"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp13"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp14"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "read0"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "read1"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                50,
                37
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000139",
              "defUid": 22,
              "px": [
                200,
                150
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp4",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp4"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp0",
                    "wp2",
                    "wp3",
                    "wp5",
                    "wp6",
                    "wp7",
                    "wp8",
                    "wp10",
                    "wp13",
                    "wp14"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp0"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp2"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp10"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp13"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp14"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                70,
                30
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000140",
              "defUid": 22,
              "px": [
                280,
                120
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp5",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp0",
                    "wp2",
                    "wp3",
                    "wp4",
                    "wp6",
                    "wp7",
                    "wp8",
                    "wp10",
                    "wp13",
                    "wp14",
                    "stool0"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp0"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp2"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp4"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp10"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp13"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp14"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "stool0"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                90,
                30
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000141",
              "defUid": 22,
              "px": [
                360,
                120
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp6",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp0",
                    "wp2",
                    "wp3",
                    "wp4",
                    "wp5",
                    "wp7",
                    "wp8",
                    "wp10",
                    "wp13",
                    "seat4",
                    "stool1"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp0"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp2"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp4"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp10"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp13"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "seat4"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "stool1"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                110,
                30
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000142",
              "defUid": 22,
              "px": [
                440,
                120
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp7",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp0",
                    "wp2",
                    "wp3",
                    "wp4",
                    "wp5",
                    "wp6",
                    "wp8",
                    "wp9",
                    "wp13",
                    "dealer",
                    "stool2"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp0"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp2"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp4"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp9"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp13"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "dealer"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "stool2"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                140,
                37
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000143",
              "defUid": 22,
              "px": [
                560,
                150
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp8",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp2",
                    "wp3",
                    "wp4",
                    "wp5",
                    "wp6",
                    "wp7",
                    "wp9",
                    "wp12",
                    "seat5",
                    "bartender",
                    "cashier"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp2"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp4"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp9"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp12"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "seat5"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "bartender"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "cashier"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                150,
                58
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000144",
              "defUid": 22,
              "px": [
                600,
                235
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp9",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp9"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp7",
                    "wp8",
                    "wp11",
                    "wp12"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp11"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp12"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                72,
                58
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000145",
              "defUid": 22,
              "px": [
                290,
                235
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp10",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp10"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp2",
                    "wp3",
                    "wp4",
                    "wp5",
                    "wp6",
                    "wp13",
                    "wp14",
                    "seat3"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp2"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp4"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp13"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp14"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "seat3"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                107,
                83
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000146",
              "defUid": 22,
              "px": [
                430,
                335
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp11",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp11"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp1",
                    "wp2",
                    "wp9",
                    "wp12",
                    "wp13",
                    "wp14",
                    "seat0",
                    "seat1",
                    "seat8"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp1"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp2"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp9"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp12"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp13"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp14"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "seat0"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "seat1"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "seat8"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                143,
                63
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000147",
              "defUid": 22,
              "px": [
                575,
                255
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp12",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp12"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp8",
                    "wp9",
                    "wp11",
                    "seat6",
                    "seat7"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp8"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp9"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp11"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "seat6"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "seat7"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                50,
                52
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000148",
              "defUid": 22,
              "px": [
                200,
                210
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp13",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp13"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp0",
                    "wp2",
                    "wp3",
                    "wp4",
                    "wp5",
                    "wp6",
                    "wp7",
                    "wp10",
                    "wp11",
                    "wp14"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp0"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp2"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp4"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp6"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp7"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp10"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp11"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp14"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Waypoint",
              "__grid": [
                75,
                76
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#4FA8BB",
              "iid": "c10b0000-0000-4000-8000-000000000149",
              "defUid": 22,
              "px": [
                300,
                305
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "wid",
                  "__value": "wp14",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 23,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp14"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "edges",
                  "__value": [
                    "wp1",
                    "wp3",
                    "wp4",
                    "wp5",
                    "wp10",
                    "wp11",
                    "wp13",
                    "seat2"
                  ],
                  "__type": "Array<String>",
                  "__tile": null,
                  "defUid": 24,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "wp1"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp3"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp4"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp5"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp10"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp11"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "wp13"
                      ]
                    },
                    {
                      "id": "V_String",
                      "params": [
                        "seat2"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Light",
              "__grid": [
                75,
                13
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#DDC57B",
              "iid": "c10b0000-0000-4000-8000-000000000150",
              "defUid": 25,
              "px": [
                300,
                55
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "lid",
                  "__value": "bar-l",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 26,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "bar-l"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "color",
                  "__value": "#FFB060",
                  "__type": "Color",
                  "__tile": null,
                  "defUid": 27,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        16756832
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "radius",
                  "__value": 95,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 28,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        95
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "intensity",
                  "__value": 0.9,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 29,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        0.9
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "flicker",
                  "__value": "candle",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 30,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "candle"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Light",
              "__grid": [
                112,
                13
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#DDC57B",
              "iid": "c10b0000-0000-4000-8000-000000000151",
              "defUid": 25,
              "px": [
                450,
                55
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "lid",
                  "__value": "bar-r",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 26,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "bar-r"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "color",
                  "__value": "#FFB060",
                  "__type": "Color",
                  "__tile": null,
                  "defUid": 27,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        16756832
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "radius",
                  "__value": 95,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 28,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        95
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "intensity",
                  "__value": 0.9,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 29,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        0.9
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "flicker",
                  "__value": "candle",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 30,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "candle"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Light",
              "__grid": [
                107,
                58
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#DDC57B",
              "iid": "c10b0000-0000-4000-8000-000000000152",
              "defUid": 25,
              "px": [
                430,
                235
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "lid",
                  "__value": "table-spot",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 26,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "table-spot"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "color",
                  "__value": "#E8FFE8",
                  "__type": "Color",
                  "__tile": null,
                  "defUid": 27,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        15269864
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "radius",
                  "__value": 140,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 28,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        140
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "intensity",
                  "__value": 1,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 29,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        1
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "flicker",
                  "__value": "none",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 30,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "none"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Light",
              "__grid": [
                37,
                10
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#DDC57B",
              "iid": "c10b0000-0000-4000-8000-000000000153",
              "defUid": 25,
              "px": [
                150,
                42
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "lid",
                  "__value": "neon-magenta",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 26,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "neon-magenta"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "color",
                  "__value": "#FF40C0",
                  "__type": "Color",
                  "__tile": null,
                  "defUid": 27,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        16728256
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "radius",
                  "__value": 75,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 28,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        75
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "intensity",
                  "__value": 0.85,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 29,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        0.85
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "flicker",
                  "__value": "neon",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 30,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "neon"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Light",
              "__grid": [
                140,
                30
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#DDC57B",
              "iid": "c10b0000-0000-4000-8000-000000000154",
              "defUid": 25,
              "px": [
                560,
                120
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "lid",
                  "__value": "neon-cyan",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 26,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "neon-cyan"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "color",
                  "__value": "#40E0FF",
                  "__type": "Color",
                  "__tile": null,
                  "defUid": 27,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        4251903
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "radius",
                  "__value": 75,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 28,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        75
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "intensity",
                  "__value": 0.85,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 29,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        0.85
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "flicker",
                  "__value": "neon",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 30,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "neon"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Light",
              "__grid": [
                11,
                75
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#DDC57B",
              "iid": "c10b0000-0000-4000-8000-000000000155",
              "defUid": 25,
              "px": [
                45,
                300
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "lid",
                  "__value": "entry-l",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 26,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "entry-l"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "color",
                  "__value": "#FFC080",
                  "__type": "Color",
                  "__tile": null,
                  "defUid": 27,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        16760960
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "radius",
                  "__value": 65,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 28,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        65
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "intensity",
                  "__value": 0.5,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 29,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        0.5
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "flicker",
                  "__value": "none",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 30,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "none"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Light",
              "__grid": [
                40,
                71
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#DDC57B",
              "iid": "c10b0000-0000-4000-8000-000000000156",
              "defUid": 25,
              "px": [
                160,
                285
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "lid",
                  "__value": "lounge-l",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 26,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "lounge-l"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "color",
                  "__value": "#FFA060",
                  "__type": "Color",
                  "__tile": null,
                  "defUid": 27,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        16752736
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "radius",
                  "__value": 85,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 28,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        85
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "intensity",
                  "__value": 0.6,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 29,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        0.6
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "flicker",
                  "__value": "candle",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 30,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "candle"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "__identifier": "Light",
              "__grid": [
                146,
                15
              ],
              "__pivot": [
                0,
                0
              ],
              "__tags": [],
              "__tile": null,
              "__smartColor": "#DDC57B",
              "iid": "c10b0000-0000-4000-8000-000000000157",
              "defUid": 25,
              "px": [
                585,
                60
              ],
              "width": 8,
              "height": 8,
              "fieldInstances": [
                {
                  "__identifier": "lid",
                  "__value": "cashier-l",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 26,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "cashier-l"
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "color",
                  "__value": "#E0F0FF",
                  "__type": "Color",
                  "__tile": null,
                  "defUid": 27,
                  "realEditorValues": [
                    {
                      "id": "V_Int",
                      "params": [
                        14741759
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "radius",
                  "__value": 65,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 28,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        65
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "intensity",
                  "__value": 0.7,
                  "__type": "Float",
                  "__tile": null,
                  "defUid": 29,
                  "realEditorValues": [
                    {
                      "id": "V_Float",
                      "params": [
                        0.7
                      ]
                    }
                  ]
                },
                {
                  "__identifier": "flicker",
                  "__value": "none",
                  "__type": "String",
                  "__tile": null,
                  "defUid": 30,
                  "realEditorValues": [
                    {
                      "id": "V_String",
                      "params": [
                        "none"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
`,fv=JSON.parse(dv);function hv(i){const e={};for(const t of i.fieldInstances)e[t.__identifier]=t.__value;return e}function pv(){const i=fv.levels[0].layerInstances.flatMap(t=>t.__type==="Entities"?t.entityInstances:[]),e={zones:[],anchors:[],waypoints:[],lights:[],obstacles:[]};for(const t of i){const n=hv(t),[r,s]=t.px,a={x:r,y:s,w:t.width,h:t.height},o={x:r,y:s};switch(t.__identifier){case"Zone":e.zones.push({id:n.zid,name:n.name,rect:a});break;case"Obstacle":e.obstacles.push({id:n.oid,rect:a});break;case"Anchor":e.anchors.push({id:n.aid,zone:n.zone,pos:o,capacity:n.capacity,facing:n.facing,activity:n.activity,edges:n.edges??[]});break;case"Waypoint":e.waypoints.push({id:n.wid,pos:o,edges:n.edges??[]});break;case"Light":e.lights.push({id:n.lid,pos:o,color:n.color,radius:n.radius,intensity:n.intensity,flicker:n.flicker});break}}return e}const mv={idle:"等待入座",deal:"发底牌",preflop:"翻牌前",flop:"翻牌",turn:"转牌",river:"河牌",showdown:"摊牌",collect:"收筹码"},da=i=>Number(i.slice(4));function _v(){const i=document.getElementById("app"),e=pv(),t=uv(e,St.seed);e.lights.forEach((R,I)=>{t.world.add({id:R.id,transform:Tc(R.pos),light:{...R,baseIntensity:R.intensity,phase:I*1.7}})}),vd(t);const n=e.anchors.filter(({id:R})=>/^seat\d+$/.test(R)).sort((R,I)=>da(R.id)-da(I.id)).map(({pos:R})=>R),r=Gd(n.length,t.rng.fork()),s=iv(i,t.lights),a=nv(e),o=new sv(n,t.anchors.get("dealer").pos),l=tv();l.root.position.copy(a.mascotPosition);const c=new ov(i,s.placeLabel,e.zones),u=new Wg(i,t);s.scene.add(a.root,o.root,l.root,u.root);const h=Vi.map(R=>{const I=t.actors.entities.find(({id:L})=>L===R.id),Z=ev(R);return s.scene.add(Z.root),{actor:I,def:R,view:Z,tag:c.tag(R.name)}}),d="淫淫",m=c.tag(d);l.root.name=d;const _=document.getElementById("table-status"),x=document.getElementById("cast"),f=document.createElement("div");f.className="palette-controls",f.hidden=!0;const p=(R,I)=>{const Z=document.createElement("li");return Z.textContent=R,Z.style.setProperty("--cast-color",I),x.append(Z),Z};for(const{def:R,view:I}of h){const Z=p(R.name,R.palette.torso),L=document.createElement("label");L.textContent=R.name;const H=document.createElement("input");H.type="color",H.value=R.palette.torso,H.addEventListener("input",()=>{I.torso.color.set(H.value),Z.style.setProperty("--cast-color",H.value),w&&s.render()}),L.append(H),f.append(L)}p(d,"#877084"),x.after(f);let y=60,E;const S=document.getElementById("motion"),T=document.getElementById("labels"),A=document.getElementById("debug"),v=window.matchMedia("(prefers-reduced-motion: reduce)");let w=v.matches;const z=new xd(qd(t,r),(R,I,Z)=>{Z>0&&(y+=(1/Z-y)*.1);const L=I+R/St.simHz;for(const{actor:te,view:G,tag:W}of h){G.update(te,R,Z);const{x:D,y:K,z:oe}=G.root.position;c.update(W,D,K+G.labelHeight,oe)}a.update(L),l.update(L);const H=l.root.position;if(c.update(m,H.x,H.y+l.labelHeight,H.z),o.update(r,R/St.simHz),u.update(y),r.street!==E){if(_.textContent=`牌桌 · ${mv[r.street]}`,r.street==="showdown"){const te=h.filter(({actor:G})=>{const W=G.brain.anchorId;return W?.startsWith("seat")&&r.winners.includes(da(W))}).map(({def:G})=>G.name);te.length&&(_.textContent+=` · ${te.join("、")}获胜`)}E=r.street}s.render()}),P=R=>{w=R,S.textContent=w?"继续":"暂停",w?z.stop():z.start()};S.addEventListener("click",()=>P(!w)),v.addEventListener("change",R=>P(R.matches)),T.addEventListener("click",()=>{c.names.hidden=!c.names.hidden,T.setAttribute("aria-pressed",String(!c.names.hidden)),w&&!c.names.hidden&&z.draw()}),A.addEventListener("click",()=>{u.toggle(),f.hidden=!f.hidden,A.setAttribute("aria-pressed",String(!f.hidden)),w&&z.draw()}),window.addEventListener("keydown",R=>{R.key==="F1"&&(R.preventDefault(),A.click())}),s.resize(),c.resize(),z.draw(),new ResizeObserver(()=>{s.resize(),c.resize(),w&&z.draw()}).observe(i);for(const R of[S,T,A])R.disabled=!1;document.getElementById("loading").hidden=!0,i.setAttribute("aria-busy","false"),P(w)}try{_v()}catch(i){console.error(i);const e=document.getElementById("loading");e.textContent="俱乐部加载失败。请刷新页面，或检查浏览器是否支持 WebGL 2。",e.setAttribute("role","alert"),e.parentElement?.setAttribute("aria-busy","false")}
