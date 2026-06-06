(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function q0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Td={exports:{}},ga={},Ad={exports:{}},Pt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rg;function O_(){if(rg)return Pt;rg=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),p=Symbol.iterator;function x(F){return F===null||typeof F!="object"?null:(F=p&&F[p]||F["@@iterator"],typeof F=="function"?F:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,b={};function y(F,z,ne){this.props=F,this.context=z,this.refs=b,this.updater=ne||S}y.prototype.isReactComponent={},y.prototype.setState=function(F,z){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,z,"setState")},y.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function _(){}_.prototype=y.prototype;function L(F,z,ne){this.props=F,this.context=z,this.refs=b,this.updater=ne||S}var U=L.prototype=new _;U.constructor=L,M(U,y.prototype),U.isPureReactComponent=!0;var D=Array.isArray,k=Object.prototype.hasOwnProperty,R={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function H(F,z,ne){var ve,Se={},K=null,te=null;if(z!=null)for(ve in z.ref!==void 0&&(te=z.ref),z.key!==void 0&&(K=""+z.key),z)k.call(z,ve)&&!O.hasOwnProperty(ve)&&(Se[ve]=z[ve]);var _e=arguments.length-2;if(_e===1)Se.children=ne;else if(1<_e){for(var Ie=Array(_e),Pe=0;Pe<_e;Pe++)Ie[Pe]=arguments[Pe+2];Se.children=Ie}if(F&&F.defaultProps)for(ve in _e=F.defaultProps,_e)Se[ve]===void 0&&(Se[ve]=_e[ve]);return{$$typeof:s,type:F,key:K,ref:te,props:Se,_owner:R.current}}function T(F,z){return{$$typeof:s,type:F.type,key:z,ref:F.ref,props:F.props,_owner:F._owner}}function P(F){return typeof F=="object"&&F!==null&&F.$$typeof===s}function G(F){var z={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(ne){return z[ne]})}var Q=/\/+/g;function ee(F,z){return typeof F=="object"&&F!==null&&F.key!=null?G(""+F.key):z.toString(36)}function he(F,z,ne,ve,Se){var K=typeof F;(K==="undefined"||K==="boolean")&&(F=null);var te=!1;if(F===null)te=!0;else switch(K){case"string":case"number":te=!0;break;case"object":switch(F.$$typeof){case s:case e:te=!0}}if(te)return te=F,Se=Se(te),F=ve===""?"."+ee(te,0):ve,D(Se)?(ne="",F!=null&&(ne=F.replace(Q,"$&/")+"/"),he(Se,z,ne,"",function(Pe){return Pe})):Se!=null&&(P(Se)&&(Se=T(Se,ne+(!Se.key||te&&te.key===Se.key?"":(""+Se.key).replace(Q,"$&/")+"/")+F)),z.push(Se)),1;if(te=0,ve=ve===""?".":ve+":",D(F))for(var _e=0;_e<F.length;_e++){K=F[_e];var Ie=ve+ee(K,_e);te+=he(K,z,ne,Ie,Se)}else if(Ie=x(F),typeof Ie=="function")for(F=Ie.call(F),_e=0;!(K=F.next()).done;)K=K.value,Ie=ve+ee(K,_e++),te+=he(K,z,ne,Ie,Se);else if(K==="object")throw z=String(F),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.");return te}function ae(F,z,ne){if(F==null)return F;var ve=[],Se=0;return he(F,ve,"","",function(K){return z.call(ne,K,Se++)}),ve}function $(F){if(F._status===-1){var z=F._result;z=z(),z.then(function(ne){(F._status===0||F._status===-1)&&(F._status=1,F._result=ne)},function(ne){(F._status===0||F._status===-1)&&(F._status=2,F._result=ne)}),F._status===-1&&(F._status=0,F._result=z)}if(F._status===1)return F._result.default;throw F._result}var q={current:null},V={transition:null},fe={ReactCurrentDispatcher:q,ReactCurrentBatchConfig:V,ReactCurrentOwner:R};function se(){throw Error("act(...) is not supported in production builds of React.")}return Pt.Children={map:ae,forEach:function(F,z,ne){ae(F,function(){z.apply(this,arguments)},ne)},count:function(F){var z=0;return ae(F,function(){z++}),z},toArray:function(F){return ae(F,function(z){return z})||[]},only:function(F){if(!P(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},Pt.Component=y,Pt.Fragment=t,Pt.Profiler=o,Pt.PureComponent=L,Pt.StrictMode=r,Pt.Suspense=h,Pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=fe,Pt.act=se,Pt.cloneElement=function(F,z,ne){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var ve=M({},F.props),Se=F.key,K=F.ref,te=F._owner;if(z!=null){if(z.ref!==void 0&&(K=z.ref,te=R.current),z.key!==void 0&&(Se=""+z.key),F.type&&F.type.defaultProps)var _e=F.type.defaultProps;for(Ie in z)k.call(z,Ie)&&!O.hasOwnProperty(Ie)&&(ve[Ie]=z[Ie]===void 0&&_e!==void 0?_e[Ie]:z[Ie])}var Ie=arguments.length-2;if(Ie===1)ve.children=ne;else if(1<Ie){_e=Array(Ie);for(var Pe=0;Pe<Ie;Pe++)_e[Pe]=arguments[Pe+2];ve.children=_e}return{$$typeof:s,type:F.type,key:Se,ref:K,props:ve,_owner:te}},Pt.createContext=function(F){return F={$$typeof:u,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},Pt.createElement=H,Pt.createFactory=function(F){var z=H.bind(null,F);return z.type=F,z},Pt.createRef=function(){return{current:null}},Pt.forwardRef=function(F){return{$$typeof:d,render:F}},Pt.isValidElement=P,Pt.lazy=function(F){return{$$typeof:g,_payload:{_status:-1,_result:F},_init:$}},Pt.memo=function(F,z){return{$$typeof:f,type:F,compare:z===void 0?null:z}},Pt.startTransition=function(F){var z=V.transition;V.transition={};try{F()}finally{V.transition=z}},Pt.unstable_act=se,Pt.useCallback=function(F,z){return q.current.useCallback(F,z)},Pt.useContext=function(F){return q.current.useContext(F)},Pt.useDebugValue=function(){},Pt.useDeferredValue=function(F){return q.current.useDeferredValue(F)},Pt.useEffect=function(F,z){return q.current.useEffect(F,z)},Pt.useId=function(){return q.current.useId()},Pt.useImperativeHandle=function(F,z,ne){return q.current.useImperativeHandle(F,z,ne)},Pt.useInsertionEffect=function(F,z){return q.current.useInsertionEffect(F,z)},Pt.useLayoutEffect=function(F,z){return q.current.useLayoutEffect(F,z)},Pt.useMemo=function(F,z){return q.current.useMemo(F,z)},Pt.useReducer=function(F,z,ne){return q.current.useReducer(F,z,ne)},Pt.useRef=function(F){return q.current.useRef(F)},Pt.useState=function(F){return q.current.useState(F)},Pt.useSyncExternalStore=function(F,z,ne){return q.current.useSyncExternalStore(F,z,ne)},Pt.useTransition=function(){return q.current.useTransition()},Pt.version="18.3.1",Pt}var sg;function Sh(){return sg||(sg=1,Ad.exports=O_()),Ad.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var og;function B_(){if(og)return ga;og=1;var s=Sh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,f){var g,p={},x=null,S=null;f!==void 0&&(x=""+f),h.key!==void 0&&(x=""+h.key),h.ref!==void 0&&(S=h.ref);for(g in h)r.call(h,g)&&!l.hasOwnProperty(g)&&(p[g]=h[g]);if(d&&d.defaultProps)for(g in h=d.defaultProps,h)p[g]===void 0&&(p[g]=h[g]);return{$$typeof:e,type:d,key:x,ref:S,props:p,_owner:o.current}}return ga.Fragment=t,ga.jsx=u,ga.jsxs=u,ga}var ag;function z_(){return ag||(ag=1,Td.exports=B_()),Td.exports}var A=z_(),ql={},Cd={exports:{}},Jn={},Rd={exports:{}},Pd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lg;function V_(){return lg||(lg=1,(function(s){function e(V,fe){var se=V.length;V.push(fe);e:for(;0<se;){var F=se-1>>>1,z=V[F];if(0<o(z,fe))V[F]=fe,V[se]=z,se=F;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var fe=V[0],se=V.pop();if(se!==fe){V[0]=se;e:for(var F=0,z=V.length,ne=z>>>1;F<ne;){var ve=2*(F+1)-1,Se=V[ve],K=ve+1,te=V[K];if(0>o(Se,se))K<z&&0>o(te,Se)?(V[F]=te,V[K]=se,F=K):(V[F]=Se,V[ve]=se,F=ve);else if(K<z&&0>o(te,se))V[F]=te,V[K]=se,F=K;else break e}}return fe}function o(V,fe){var se=V.sortIndex-fe.sortIndex;return se!==0?se:V.id-fe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],f=[],g=1,p=null,x=3,S=!1,M=!1,b=!1,y=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function U(V){for(var fe=t(f);fe!==null;){if(fe.callback===null)r(f);else if(fe.startTime<=V)r(f),fe.sortIndex=fe.expirationTime,e(h,fe);else break;fe=t(f)}}function D(V){if(b=!1,U(V),!M)if(t(h)!==null)M=!0,$(k);else{var fe=t(f);fe!==null&&q(D,fe.startTime-V)}}function k(V,fe){M=!1,b&&(b=!1,_(H),H=-1),S=!0;var se=x;try{for(U(fe),p=t(h);p!==null&&(!(p.expirationTime>fe)||V&&!G());){var F=p.callback;if(typeof F=="function"){p.callback=null,x=p.priorityLevel;var z=F(p.expirationTime<=fe);fe=s.unstable_now(),typeof z=="function"?p.callback=z:p===t(h)&&r(h),U(fe)}else r(h);p=t(h)}if(p!==null)var ne=!0;else{var ve=t(f);ve!==null&&q(D,ve.startTime-fe),ne=!1}return ne}finally{p=null,x=se,S=!1}}var R=!1,O=null,H=-1,T=5,P=-1;function G(){return!(s.unstable_now()-P<T)}function Q(){if(O!==null){var V=s.unstable_now();P=V;var fe=!0;try{fe=O(!0,V)}finally{fe?ee():(R=!1,O=null)}}else R=!1}var ee;if(typeof L=="function")ee=function(){L(Q)};else if(typeof MessageChannel<"u"){var he=new MessageChannel,ae=he.port2;he.port1.onmessage=Q,ee=function(){ae.postMessage(null)}}else ee=function(){y(Q,0)};function $(V){O=V,R||(R=!0,ee())}function q(V,fe){H=y(function(){V(s.unstable_now())},fe)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){M||S||(M=!0,$(k))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(V){switch(x){case 1:case 2:case 3:var fe=3;break;default:fe=x}var se=x;x=fe;try{return V()}finally{x=se}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,fe){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var se=x;x=V;try{return fe()}finally{x=se}},s.unstable_scheduleCallback=function(V,fe,se){var F=s.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?F+se:F):se=F,V){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=se+z,V={id:g++,callback:fe,priorityLevel:V,startTime:se,expirationTime:z,sortIndex:-1},se>F?(V.sortIndex=se,e(f,V),t(h)===null&&V===t(f)&&(b?(_(H),H=-1):b=!0,q(D,se-F))):(V.sortIndex=z,e(h,V),M||S||(M=!0,$(k))),V},s.unstable_shouldYield=G,s.unstable_wrapCallback=function(V){var fe=x;return function(){var se=x;x=fe;try{return V.apply(this,arguments)}finally{x=se}}}})(Pd)),Pd}var cg;function H_(){return cg||(cg=1,Rd.exports=V_()),Rd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ug;function G_(){if(ug)return Jn;ug=1;var s=Sh(),e=H_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},p={};function x(n){return h.call(p,n)?!0:h.call(g,n)?!1:f.test(n)?p[n]=!0:(g[n]=!0,!1)}function S(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,c){if(i===null||typeof i>"u"||S(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function b(n,i,a,c,m,v,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=m,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=E}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new b(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new b(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new b(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new b(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new b(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new b(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new b(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new b(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new b(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,L);y[i]=new b(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,L);y[i]=new b(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,L);y[i]=new b(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new b(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new b(n,1,!1,n.toLowerCase(),null,!0,!0)});function U(n,i,a,c){var m=y.hasOwnProperty(i)?y[i]:null;(m!==null?m.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,m,c)&&(a=null),c||m===null?x(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):m.mustUseProperty?n[m.propertyName]=a===null?m.type===3?!1:"":a:(i=m.attributeName,c=m.attributeNamespace,a===null?n.removeAttribute(i):(m=m.type,a=m===3||m===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var D=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,k=Symbol.for("react.element"),R=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),T=Symbol.for("react.profiler"),P=Symbol.for("react.provider"),G=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),ee=Symbol.for("react.suspense"),he=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),$=Symbol.for("react.lazy"),q=Symbol.for("react.offscreen"),V=Symbol.iterator;function fe(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var se=Object.assign,F;function z(n){if(F===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+n}var ne=!1;function ve(n,i){if(!n||ne)return"";ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ue){var c=ue}Reflect.construct(n,[],i)}else{try{i.call()}catch(ue){c=ue}n.call(i.prototype)}else{try{throw Error()}catch(ue){c=ue}n()}}catch(ue){if(ue&&c&&typeof ue.stack=="string"){for(var m=ue.stack.split(`
`),v=c.stack.split(`
`),E=m.length-1,B=v.length-1;1<=E&&0<=B&&m[E]!==v[B];)B--;for(;1<=E&&0<=B;E--,B--)if(m[E]!==v[B]){if(E!==1||B!==1)do if(E--,B--,0>B||m[E]!==v[B]){var W=`
`+m[E].replace(" at new "," at ");return n.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",n.displayName)),W}while(1<=E&&0<=B);break}}}finally{ne=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?z(n):""}function Se(n){switch(n.tag){case 5:return z(n.type);case 16:return z("Lazy");case 13:return z("Suspense");case 19:return z("SuspenseList");case 0:case 2:case 15:return n=ve(n.type,!1),n;case 11:return n=ve(n.type.render,!1),n;case 1:return n=ve(n.type,!0),n;default:return""}}function K(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case O:return"Fragment";case R:return"Portal";case T:return"Profiler";case H:return"StrictMode";case ee:return"Suspense";case he:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case G:return(n.displayName||"Context")+".Consumer";case P:return(n._context.displayName||"Context")+".Provider";case Q:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ae:return i=n.displayName||null,i!==null?i:K(n.type)||"Memo";case $:i=n._payload,n=n._init;try{return K(n(i))}catch{}}return null}function te(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return K(i);case 8:return i===H?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ie(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Pe(n){var i=Ie(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var m=a.get,v=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return m.call(this)},set:function(E){c=""+E,v.call(this,E)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(E){c=""+E},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function dt(n){n._valueTracker||(n._valueTracker=Pe(n))}function wt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Ie(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function ht(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function gt(n,i){var a=i.checked;return se({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Nt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=_e(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function vt(n,i){i=i.checked,i!=null&&U(n,"checked",i,!1)}function ge(n,i){vt(n,i);var a=_e(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Te(n,i.type,a):i.hasOwnProperty("defaultValue")&&Te(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function I(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Te(n,i,a){(i!=="number"||ht(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var He=Array.isArray;function st(n,i,a,c){if(n=n.options,i){i={};for(var m=0;m<a.length;m++)i["$"+a[m]]=!0;for(a=0;a<n.length;a++)m=i.hasOwnProperty("$"+n[a].value),n[a].selected!==m&&(n[a].selected=m),m&&c&&(n[a].defaultSelected=!0)}else{for(a=""+_e(a),i=null,m=0;m<n.length;m++){if(n[m].value===a){n[m].selected=!0,c&&(n[m].defaultSelected=!0);return}i!==null||n[m].disabled||(i=n[m])}i!==null&&(i.selected=!0)}}function De(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return se({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function N(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(He(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:_e(a)}}function w(n,i){var a=_e(i.value),c=_e(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function X(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function me(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ye(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?me(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var pe,Ze=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,m){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,m)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(pe=pe||document.createElement("div"),pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Ne(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Xe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ot=["Webkit","ms","Moz","O"];Object.keys(Xe).forEach(function(n){ot.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Xe[i]=Xe[n]})});function Ae(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Xe.hasOwnProperty(n)&&Xe[n]?(""+i).trim():i+"px"}function ke(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,m=Ae(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,m):n[a]=m}}var qe=se({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function $e(n,i){if(i){if(qe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ue(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xt=null;function j(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ze=null,Re=null,Ve=null;function Ee(n){if(n=ta(n)){if(typeof ze!="function")throw Error(t(280));var i=n.stateNode;i&&(i=cl(i),ze(n.stateNode,n.type,i))}}function le(n){Re?Ve?Ve.push(n):Ve=[n]:Re=n}function be(){if(Re){var n=Re,i=Ve;if(Ve=Re=null,Ee(n),i)for(n=0;n<i.length;n++)Ee(i[n])}}function Je(n,i){return n(i)}function Mt(){}var Rt=!1;function zt(n,i,a){if(Rt)return n(i,a);Rt=!0;try{return Je(n,i,a)}finally{Rt=!1,(Re!==null||Ve!==null)&&(Mt(),be())}}function Wt(n,i){var a=n.stateNode;if(a===null)return null;var c=cl(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Ii=!1;if(d)try{var cn={};Object.defineProperty(cn,"passive",{get:function(){Ii=!0}}),window.addEventListener("test",cn,cn),window.removeEventListener("test",cn,cn)}catch{Ii=!1}function Cn(n,i,a,c,m,v,E,B,W){var ue=Array.prototype.slice.call(arguments,3);try{i.apply(a,ue)}catch(we){this.onError(we)}}var Ui=!1,Hn=null,Mr=!1,Si=null,Fo={onError:function(n){Ui=!0,Hn=n}};function Ha(n,i,a,c,m,v,E,B,W){Ui=!1,Hn=null,Cn.apply(Fo,arguments)}function Ga(n,i,a,c,m,v,E,B,W){if(Ha.apply(this,arguments),Ui){if(Ui){var ue=Hn;Ui=!1,Hn=null}else throw Error(t(198));Mr||(Mr=!0,Si=ue)}}function ui(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function ko(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ns(n){if(ui(n)!==n)throw Error(t(188))}function Wa(n){var i=n.alternate;if(!i){if(i=ui(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var m=a.return;if(m===null)break;var v=m.alternate;if(v===null){if(c=m.return,c!==null){a=c;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===a)return ns(m),n;if(v===c)return ns(m),i;v=v.sibling}throw Error(t(188))}if(a.return!==c.return)a=m,c=v;else{for(var E=!1,B=m.child;B;){if(B===a){E=!0,a=m,c=v;break}if(B===c){E=!0,c=m,a=v;break}B=B.sibling}if(!E){for(B=v.child;B;){if(B===a){E=!0,a=v,c=m;break}if(B===c){E=!0,c=v,a=m;break}B=B.sibling}if(!E)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function Oo(n){return n=Wa(n),n!==null?ja(n):null}function ja(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=ja(n);if(i!==null)return i;n=n.sibling}return null}var Xa=e.unstable_scheduleCallback,Ya=e.unstable_cancelCallback,$c=e.unstable_shouldYield,Kc=e.unstable_requestPaint,Jt=e.unstable_now,C=e.unstable_getCurrentPriorityLevel,Z=e.unstable_ImmediatePriority,de=e.unstable_UserBlockingPriority,ce=e.unstable_NormalPriority,re=e.unstable_LowPriority,Be=e.unstable_IdlePriority,We=null,Fe=null;function Qe(n){if(Fe&&typeof Fe.onCommitFiberRoot=="function")try{Fe.onCommitFiberRoot(We,n,void 0,(n.current.flags&128)===128)}catch{}}var Ye=Math.clz32?Math.clz32:Tt,ft=Math.log,at=Math.LN2;function Tt(n){return n>>>=0,n===0?32:31-(ft(n)/at|0)|0}var Ut=64,Yt=4194304;function jt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function kt(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,m=n.suspendedLanes,v=n.pingedLanes,E=a&268435455;if(E!==0){var B=E&~m;B!==0?c=jt(B):(v&=E,v!==0&&(c=jt(v)))}else E=a&~m,E!==0?c=jt(E):v!==0&&(c=jt(v));if(c===0)return 0;if(i!==0&&i!==c&&(i&m)===0&&(m=c&-c,v=i&-i,m>=v||m===16&&(v&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-Ye(i),m=1<<a,c|=n[a],i&=~m;return c}function lt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vt(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,m=n.expirationTimes,v=n.pendingLanes;0<v;){var E=31-Ye(v),B=1<<E,W=m[E];W===-1?((B&a)===0||(B&c)!==0)&&(m[E]=lt(B,i)):W<=i&&(n.expiredLanes|=B),v&=~B}}function Dt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ln(){var n=Ut;return Ut<<=1,(Ut&4194240)===0&&(Ut=64),n}function Fi(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function fn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Ye(i),n[i]=a}function is(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var m=31-Ye(a),v=1<<m;i[m]=0,c[m]=-1,n[m]=-1,a&=~v}}function Ht(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-Ye(a),m=1<<c;m&i|n[c]&i&&(n[c]|=i),a&=~m}}var St=0;function Gn(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var _n,yn,Is,ki,zh,Zc=!1,qa=[],br=null,wr=null,Er=null,Bo=new Map,zo=new Map,Tr=[],ox="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Vh(n,i){switch(n){case"focusin":case"focusout":br=null;break;case"dragenter":case"dragleave":wr=null;break;case"mouseover":case"mouseout":Er=null;break;case"pointerover":case"pointerout":Bo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":zo.delete(i.pointerId)}}function Vo(n,i,a,c,m,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:v,targetContainers:[m]},i!==null&&(i=ta(i),i!==null&&yn(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),n)}function ax(n,i,a,c,m){switch(i){case"focusin":return br=Vo(br,n,i,a,c,m),!0;case"dragenter":return wr=Vo(wr,n,i,a,c,m),!0;case"mouseover":return Er=Vo(Er,n,i,a,c,m),!0;case"pointerover":var v=m.pointerId;return Bo.set(v,Vo(Bo.get(v)||null,n,i,a,c,m)),!0;case"gotpointercapture":return v=m.pointerId,zo.set(v,Vo(zo.get(v)||null,n,i,a,c,m)),!0}return!1}function Hh(n){var i=rs(n.target);if(i!==null){var a=ui(i);if(a!==null){if(i=a.tag,i===13){if(i=ko(a),i!==null){n.blockedOn=i,zh(n.priority,function(){Is(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function $a(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Jc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);xt=c,a.target.dispatchEvent(c),xt=null}else return i=ta(a),i!==null&&yn(i),n.blockedOn=a,!1;i.shift()}return!0}function Gh(n,i,a){$a(n)&&a.delete(i)}function lx(){Zc=!1,br!==null&&$a(br)&&(br=null),wr!==null&&$a(wr)&&(wr=null),Er!==null&&$a(Er)&&(Er=null),Bo.forEach(Gh),zo.forEach(Gh)}function Ho(n,i){n.blockedOn===i&&(n.blockedOn=null,Zc||(Zc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,lx)))}function Go(n){function i(m){return Ho(m,n)}if(0<qa.length){Ho(qa[0],n);for(var a=1;a<qa.length;a++){var c=qa[a];c.blockedOn===n&&(c.blockedOn=null)}}for(br!==null&&Ho(br,n),wr!==null&&Ho(wr,n),Er!==null&&Ho(Er,n),Bo.forEach(i),zo.forEach(i),a=0;a<Tr.length;a++)c=Tr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<Tr.length&&(a=Tr[0],a.blockedOn===null);)Hh(a),a.blockedOn===null&&Tr.shift()}var Us=D.ReactCurrentBatchConfig,Ka=!0;function cx(n,i,a,c){var m=St,v=Us.transition;Us.transition=null;try{St=1,Qc(n,i,a,c)}finally{St=m,Us.transition=v}}function ux(n,i,a,c){var m=St,v=Us.transition;Us.transition=null;try{St=4,Qc(n,i,a,c)}finally{St=m,Us.transition=v}}function Qc(n,i,a,c){if(Ka){var m=Jc(n,i,a,c);if(m===null)gu(n,i,c,Za,a),Vh(n,c);else if(ax(m,n,i,a,c))c.stopPropagation();else if(Vh(n,c),i&4&&-1<ox.indexOf(n)){for(;m!==null;){var v=ta(m);if(v!==null&&_n(v),v=Jc(n,i,a,c),v===null&&gu(n,i,c,Za,a),v===m)break;m=v}m!==null&&c.stopPropagation()}else gu(n,i,c,null,a)}}var Za=null;function Jc(n,i,a,c){if(Za=null,n=j(c),n=rs(n),n!==null)if(i=ui(n),i===null)n=null;else if(a=i.tag,a===13){if(n=ko(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Za=n,null}function Wh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(C()){case Z:return 1;case de:return 4;case ce:case re:return 16;case Be:return 536870912;default:return 16}default:return 16}}var Ar=null,eu=null,Qa=null;function jh(){if(Qa)return Qa;var n,i=eu,a=i.length,c,m="value"in Ar?Ar.value:Ar.textContent,v=m.length;for(n=0;n<a&&i[n]===m[n];n++);var E=a-n;for(c=1;c<=E&&i[a-c]===m[v-c];c++);return Qa=m.slice(n,1<c?1-c:void 0)}function Ja(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function el(){return!0}function Xh(){return!1}function ii(n){function i(a,c,m,v,E){this._reactName=a,this._targetInst=m,this.type=c,this.nativeEvent=v,this.target=E,this.currentTarget=null;for(var B in n)n.hasOwnProperty(B)&&(a=n[B],this[B]=a?a(v):v[B]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?el:Xh,this.isPropagationStopped=Xh,this}return se(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=el)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=el)},persist:function(){},isPersistent:el}),i}var Fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},tu=ii(Fs),Wo=se({},Fs,{view:0,detail:0}),dx=ii(Wo),nu,iu,jo,tl=se({},Wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:su,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==jo&&(jo&&n.type==="mousemove"?(nu=n.screenX-jo.screenX,iu=n.screenY-jo.screenY):iu=nu=0,jo=n),nu)},movementY:function(n){return"movementY"in n?n.movementY:iu}}),Yh=ii(tl),fx=se({},tl,{dataTransfer:0}),hx=ii(fx),px=se({},Wo,{relatedTarget:0}),ru=ii(px),mx=se({},Fs,{animationName:0,elapsedTime:0,pseudoElement:0}),gx=ii(mx),vx=se({},Fs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),xx=ii(vx),_x=se({},Fs,{data:0}),qh=ii(_x),yx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Mx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function bx(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Mx[n])?!!i[n]:!1}function su(){return bx}var wx=se({},Wo,{key:function(n){if(n.key){var i=yx[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Ja(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Sx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:su,charCode:function(n){return n.type==="keypress"?Ja(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ja(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Ex=ii(wx),Tx=se({},tl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$h=ii(Tx),Ax=se({},Wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:su}),Cx=ii(Ax),Rx=se({},Fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Px=ii(Rx),Nx=se({},tl,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Lx=ii(Nx),Dx=[9,13,27,32],ou=d&&"CompositionEvent"in window,Xo=null;d&&"documentMode"in document&&(Xo=document.documentMode);var Ix=d&&"TextEvent"in window&&!Xo,Kh=d&&(!ou||Xo&&8<Xo&&11>=Xo),Zh=" ",Qh=!1;function Jh(n,i){switch(n){case"keyup":return Dx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ep(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ks=!1;function Ux(n,i){switch(n){case"compositionend":return ep(i);case"keypress":return i.which!==32?null:(Qh=!0,Zh);case"textInput":return n=i.data,n===Zh&&Qh?null:n;default:return null}}function Fx(n,i){if(ks)return n==="compositionend"||!ou&&Jh(n,i)?(n=jh(),Qa=eu=Ar=null,ks=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Kh&&i.locale!=="ko"?null:i.data;default:return null}}var kx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tp(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!kx[n.type]:i==="textarea"}function np(n,i,a,c){le(c),i=ol(i,"onChange"),0<i.length&&(a=new tu("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Yo=null,qo=null;function Ox(n){yp(n,0)}function nl(n){var i=Hs(n);if(wt(i))return n}function Bx(n,i){if(n==="change")return i}var ip=!1;if(d){var au;if(d){var lu="oninput"in document;if(!lu){var rp=document.createElement("div");rp.setAttribute("oninput","return;"),lu=typeof rp.oninput=="function"}au=lu}else au=!1;ip=au&&(!document.documentMode||9<document.documentMode)}function sp(){Yo&&(Yo.detachEvent("onpropertychange",op),qo=Yo=null)}function op(n){if(n.propertyName==="value"&&nl(qo)){var i=[];np(i,qo,n,j(n)),zt(Ox,i)}}function zx(n,i,a){n==="focusin"?(sp(),Yo=i,qo=a,Yo.attachEvent("onpropertychange",op)):n==="focusout"&&sp()}function Vx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return nl(qo)}function Hx(n,i){if(n==="click")return nl(i)}function Gx(n,i){if(n==="input"||n==="change")return nl(i)}function Wx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Mi=typeof Object.is=="function"?Object.is:Wx;function $o(n,i){if(Mi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var m=a[c];if(!h.call(i,m)||!Mi(n[m],i[m]))return!1}return!0}function ap(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function lp(n,i){var a=ap(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=ap(a)}}function cp(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?cp(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function up(){for(var n=window,i=ht();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=ht(n.document)}return i}function cu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function jx(n){var i=up(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&cp(a.ownerDocument.documentElement,a)){if(c!==null&&cu(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var m=a.textContent.length,v=Math.min(c.start,m);c=c.end===void 0?v:Math.min(c.end,m),!n.extend&&v>c&&(m=c,c=v,v=m),m=lp(a,v);var E=lp(a,c);m&&E&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==E.node||n.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(m.node,m.offset),n.removeAllRanges(),v>c?(n.addRange(i),n.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Xx=d&&"documentMode"in document&&11>=document.documentMode,Os=null,uu=null,Ko=null,du=!1;function dp(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;du||Os==null||Os!==ht(c)||(c=Os,"selectionStart"in c&&cu(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ko&&$o(Ko,c)||(Ko=c,c=ol(uu,"onSelect"),0<c.length&&(i=new tu("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Os)))}function il(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Bs={animationend:il("Animation","AnimationEnd"),animationiteration:il("Animation","AnimationIteration"),animationstart:il("Animation","AnimationStart"),transitionend:il("Transition","TransitionEnd")},fu={},fp={};d&&(fp=document.createElement("div").style,"AnimationEvent"in window||(delete Bs.animationend.animation,delete Bs.animationiteration.animation,delete Bs.animationstart.animation),"TransitionEvent"in window||delete Bs.transitionend.transition);function rl(n){if(fu[n])return fu[n];if(!Bs[n])return n;var i=Bs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in fp)return fu[n]=i[a];return n}var hp=rl("animationend"),pp=rl("animationiteration"),mp=rl("animationstart"),gp=rl("transitionend"),vp=new Map,xp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Cr(n,i){vp.set(n,i),l(i,[n])}for(var hu=0;hu<xp.length;hu++){var pu=xp[hu],Yx=pu.toLowerCase(),qx=pu[0].toUpperCase()+pu.slice(1);Cr(Yx,"on"+qx)}Cr(hp,"onAnimationEnd"),Cr(pp,"onAnimationIteration"),Cr(mp,"onAnimationStart"),Cr("dblclick","onDoubleClick"),Cr("focusin","onFocus"),Cr("focusout","onBlur"),Cr(gp,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$x=new Set("cancel close invalid load scroll toggle".split(" ").concat(Zo));function _p(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Ga(c,i,void 0,n),n.currentTarget=null}function yp(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],m=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var E=c.length-1;0<=E;E--){var B=c[E],W=B.instance,ue=B.currentTarget;if(B=B.listener,W!==v&&m.isPropagationStopped())break e;_p(m,B,ue),v=W}else for(E=0;E<c.length;E++){if(B=c[E],W=B.instance,ue=B.currentTarget,B=B.listener,W!==v&&m.isPropagationStopped())break e;_p(m,B,ue),v=W}}}if(Mr)throw n=Si,Mr=!1,Si=null,n}function $t(n,i){var a=i[Mu];a===void 0&&(a=i[Mu]=new Set);var c=n+"__bubble";a.has(c)||(Sp(i,n,2,!1),a.add(c))}function mu(n,i,a){var c=0;i&&(c|=4),Sp(a,n,c,i)}var sl="_reactListening"+Math.random().toString(36).slice(2);function Qo(n){if(!n[sl]){n[sl]=!0,r.forEach(function(a){a!=="selectionchange"&&($x.has(a)||mu(a,!1,n),mu(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[sl]||(i[sl]=!0,mu("selectionchange",!1,i))}}function Sp(n,i,a,c){switch(Wh(i)){case 1:var m=cx;break;case 4:m=ux;break;default:m=Qc}a=m.bind(null,i,a,n),m=void 0,!Ii||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),c?m!==void 0?n.addEventListener(i,a,{capture:!0,passive:m}):n.addEventListener(i,a,!0):m!==void 0?n.addEventListener(i,a,{passive:m}):n.addEventListener(i,a,!1)}function gu(n,i,a,c,m){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var E=c.tag;if(E===3||E===4){var B=c.stateNode.containerInfo;if(B===m||B.nodeType===8&&B.parentNode===m)break;if(E===4)for(E=c.return;E!==null;){var W=E.tag;if((W===3||W===4)&&(W=E.stateNode.containerInfo,W===m||W.nodeType===8&&W.parentNode===m))return;E=E.return}for(;B!==null;){if(E=rs(B),E===null)return;if(W=E.tag,W===5||W===6){c=v=E;continue e}B=B.parentNode}}c=c.return}zt(function(){var ue=v,we=j(a),Ce=[];e:{var Me=vp.get(n);if(Me!==void 0){var je=tu,et=n;switch(n){case"keypress":if(Ja(a)===0)break e;case"keydown":case"keyup":je=Ex;break;case"focusin":et="focus",je=ru;break;case"focusout":et="blur",je=ru;break;case"beforeblur":case"afterblur":je=ru;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":je=Yh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":je=hx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":je=Cx;break;case hp:case pp:case mp:je=gx;break;case gp:je=Px;break;case"scroll":je=dx;break;case"wheel":je=Lx;break;case"copy":case"cut":case"paste":je=xx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":je=$h}var it=(i&4)!==0,ln=!it&&n==="scroll",ie=it?Me!==null?Me+"Capture":null:Me;it=[];for(var Y=ue,oe;Y!==null;){oe=Y;var Le=oe.stateNode;if(oe.tag===5&&Le!==null&&(oe=Le,ie!==null&&(Le=Wt(Y,ie),Le!=null&&it.push(Jo(Y,Le,oe)))),ln)break;Y=Y.return}0<it.length&&(Me=new je(Me,et,null,a,we),Ce.push({event:Me,listeners:it}))}}if((i&7)===0){e:{if(Me=n==="mouseover"||n==="pointerover",je=n==="mouseout"||n==="pointerout",Me&&a!==xt&&(et=a.relatedTarget||a.fromElement)&&(rs(et)||et[Ji]))break e;if((je||Me)&&(Me=we.window===we?we:(Me=we.ownerDocument)?Me.defaultView||Me.parentWindow:window,je?(et=a.relatedTarget||a.toElement,je=ue,et=et?rs(et):null,et!==null&&(ln=ui(et),et!==ln||et.tag!==5&&et.tag!==6)&&(et=null)):(je=null,et=ue),je!==et)){if(it=Yh,Le="onMouseLeave",ie="onMouseEnter",Y="mouse",(n==="pointerout"||n==="pointerover")&&(it=$h,Le="onPointerLeave",ie="onPointerEnter",Y="pointer"),ln=je==null?Me:Hs(je),oe=et==null?Me:Hs(et),Me=new it(Le,Y+"leave",je,a,we),Me.target=ln,Me.relatedTarget=oe,Le=null,rs(we)===ue&&(it=new it(ie,Y+"enter",et,a,we),it.target=oe,it.relatedTarget=ln,Le=it),ln=Le,je&&et)t:{for(it=je,ie=et,Y=0,oe=it;oe;oe=zs(oe))Y++;for(oe=0,Le=ie;Le;Le=zs(Le))oe++;for(;0<Y-oe;)it=zs(it),Y--;for(;0<oe-Y;)ie=zs(ie),oe--;for(;Y--;){if(it===ie||ie!==null&&it===ie.alternate)break t;it=zs(it),ie=zs(ie)}it=null}else it=null;je!==null&&Mp(Ce,Me,je,it,!1),et!==null&&ln!==null&&Mp(Ce,ln,et,it,!0)}}e:{if(Me=ue?Hs(ue):window,je=Me.nodeName&&Me.nodeName.toLowerCase(),je==="select"||je==="input"&&Me.type==="file")var rt=Bx;else if(tp(Me))if(ip)rt=Gx;else{rt=Vx;var ct=zx}else(je=Me.nodeName)&&je.toLowerCase()==="input"&&(Me.type==="checkbox"||Me.type==="radio")&&(rt=Hx);if(rt&&(rt=rt(n,ue))){np(Ce,rt,a,we);break e}ct&&ct(n,Me,ue),n==="focusout"&&(ct=Me._wrapperState)&&ct.controlled&&Me.type==="number"&&Te(Me,"number",Me.value)}switch(ct=ue?Hs(ue):window,n){case"focusin":(tp(ct)||ct.contentEditable==="true")&&(Os=ct,uu=ue,Ko=null);break;case"focusout":Ko=uu=Os=null;break;case"mousedown":du=!0;break;case"contextmenu":case"mouseup":case"dragend":du=!1,dp(Ce,a,we);break;case"selectionchange":if(Xx)break;case"keydown":case"keyup":dp(Ce,a,we)}var ut;if(ou)e:{switch(n){case"compositionstart":var _t="onCompositionStart";break e;case"compositionend":_t="onCompositionEnd";break e;case"compositionupdate":_t="onCompositionUpdate";break e}_t=void 0}else ks?Jh(n,a)&&(_t="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(_t="onCompositionStart");_t&&(Kh&&a.locale!=="ko"&&(ks||_t!=="onCompositionStart"?_t==="onCompositionEnd"&&ks&&(ut=jh()):(Ar=we,eu="value"in Ar?Ar.value:Ar.textContent,ks=!0)),ct=ol(ue,_t),0<ct.length&&(_t=new qh(_t,n,null,a,we),Ce.push({event:_t,listeners:ct}),ut?_t.data=ut:(ut=ep(a),ut!==null&&(_t.data=ut)))),(ut=Ix?Ux(n,a):Fx(n,a))&&(ue=ol(ue,"onBeforeInput"),0<ue.length&&(we=new qh("onBeforeInput","beforeinput",null,a,we),Ce.push({event:we,listeners:ue}),we.data=ut))}yp(Ce,i)})}function Jo(n,i,a){return{instance:n,listener:i,currentTarget:a}}function ol(n,i){for(var a=i+"Capture",c=[];n!==null;){var m=n,v=m.stateNode;m.tag===5&&v!==null&&(m=v,v=Wt(n,a),v!=null&&c.unshift(Jo(n,v,m)),v=Wt(n,i),v!=null&&c.push(Jo(n,v,m))),n=n.return}return c}function zs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Mp(n,i,a,c,m){for(var v=i._reactName,E=[];a!==null&&a!==c;){var B=a,W=B.alternate,ue=B.stateNode;if(W!==null&&W===c)break;B.tag===5&&ue!==null&&(B=ue,m?(W=Wt(a,v),W!=null&&E.unshift(Jo(a,W,B))):m||(W=Wt(a,v),W!=null&&E.push(Jo(a,W,B)))),a=a.return}E.length!==0&&n.push({event:i,listeners:E})}var Kx=/\r\n?/g,Zx=/\u0000|\uFFFD/g;function bp(n){return(typeof n=="string"?n:""+n).replace(Kx,`
`).replace(Zx,"")}function al(n,i,a){if(i=bp(i),bp(n)!==i&&a)throw Error(t(425))}function ll(){}var vu=null,xu=null;function _u(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var yu=typeof setTimeout=="function"?setTimeout:void 0,Qx=typeof clearTimeout=="function"?clearTimeout:void 0,wp=typeof Promise=="function"?Promise:void 0,Jx=typeof queueMicrotask=="function"?queueMicrotask:typeof wp<"u"?function(n){return wp.resolve(null).then(n).catch(e_)}:yu;function e_(n){setTimeout(function(){throw n})}function Su(n,i){var a=i,c=0;do{var m=a.nextSibling;if(n.removeChild(a),m&&m.nodeType===8)if(a=m.data,a==="/$"){if(c===0){n.removeChild(m),Go(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=m}while(a);Go(i)}function Rr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Ep(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Vs=Math.random().toString(36).slice(2),Oi="__reactFiber$"+Vs,ea="__reactProps$"+Vs,Ji="__reactContainer$"+Vs,Mu="__reactEvents$"+Vs,t_="__reactListeners$"+Vs,n_="__reactHandles$"+Vs;function rs(n){var i=n[Oi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Ji]||a[Oi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Ep(n);n!==null;){if(a=n[Oi])return a;n=Ep(n)}return i}n=a,a=n.parentNode}return null}function ta(n){return n=n[Oi]||n[Ji],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Hs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function cl(n){return n[ea]||null}var bu=[],Gs=-1;function Pr(n){return{current:n}}function Kt(n){0>Gs||(n.current=bu[Gs],bu[Gs]=null,Gs--)}function qt(n,i){Gs++,bu[Gs]=n.current,n.current=i}var Nr={},Dn=Pr(Nr),qn=Pr(!1),ss=Nr;function Ws(n,i){var a=n.type.contextTypes;if(!a)return Nr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var m={},v;for(v in a)m[v]=i[v];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=m),m}function $n(n){return n=n.childContextTypes,n!=null}function ul(){Kt(qn),Kt(Dn)}function Tp(n,i,a){if(Dn.current!==Nr)throw Error(t(168));qt(Dn,i),qt(qn,a)}function Ap(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var m in c)if(!(m in i))throw Error(t(108,te(n)||"Unknown",m));return se({},a,c)}function dl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Nr,ss=Dn.current,qt(Dn,n),qt(qn,qn.current),!0}function Cp(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Ap(n,i,ss),c.__reactInternalMemoizedMergedChildContext=n,Kt(qn),Kt(Dn),qt(Dn,n)):Kt(qn),qt(qn,a)}var er=null,fl=!1,wu=!1;function Rp(n){er===null?er=[n]:er.push(n)}function i_(n){fl=!0,Rp(n)}function Lr(){if(!wu&&er!==null){wu=!0;var n=0,i=St;try{var a=er;for(St=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}er=null,fl=!1}catch(m){throw er!==null&&(er=er.slice(n+1)),Xa(Z,Lr),m}finally{St=i,wu=!1}}return null}var js=[],Xs=0,hl=null,pl=0,di=[],fi=0,os=null,tr=1,nr="";function as(n,i){js[Xs++]=pl,js[Xs++]=hl,hl=n,pl=i}function Pp(n,i,a){di[fi++]=tr,di[fi++]=nr,di[fi++]=os,os=n;var c=tr;n=nr;var m=32-Ye(c)-1;c&=~(1<<m),a+=1;var v=32-Ye(i)+m;if(30<v){var E=m-m%5;v=(c&(1<<E)-1).toString(32),c>>=E,m-=E,tr=1<<32-Ye(i)+m|a<<m|c,nr=v+n}else tr=1<<v|a<<m|c,nr=n}function Eu(n){n.return!==null&&(as(n,1),Pp(n,1,0))}function Tu(n){for(;n===hl;)hl=js[--Xs],js[Xs]=null,pl=js[--Xs],js[Xs]=null;for(;n===os;)os=di[--fi],di[fi]=null,nr=di[--fi],di[fi]=null,tr=di[--fi],di[fi]=null}var ri=null,si=null,Zt=!1,bi=null;function Np(n,i){var a=gi(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Lp(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,ri=n,si=Rr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,ri=n,si=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=os!==null?{id:tr,overflow:nr}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=gi(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,ri=n,si=null,!0):!1;default:return!1}}function Au(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Cu(n){if(Zt){var i=si;if(i){var a=i;if(!Lp(n,i)){if(Au(n))throw Error(t(418));i=Rr(a.nextSibling);var c=ri;i&&Lp(n,i)?Np(c,a):(n.flags=n.flags&-4097|2,Zt=!1,ri=n)}}else{if(Au(n))throw Error(t(418));n.flags=n.flags&-4097|2,Zt=!1,ri=n}}}function Dp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ri=n}function ml(n){if(n!==ri)return!1;if(!Zt)return Dp(n),Zt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!_u(n.type,n.memoizedProps)),i&&(i=si)){if(Au(n))throw Ip(),Error(t(418));for(;i;)Np(n,i),i=Rr(i.nextSibling)}if(Dp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){si=Rr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}si=null}}else si=ri?Rr(n.stateNode.nextSibling):null;return!0}function Ip(){for(var n=si;n;)n=Rr(n.nextSibling)}function Ys(){si=ri=null,Zt=!1}function Ru(n){bi===null?bi=[n]:bi.push(n)}var r_=D.ReactCurrentBatchConfig;function na(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var m=c,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(E){var B=m.refs;E===null?delete B[v]:B[v]=E},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function gl(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Up(n){var i=n._init;return i(n._payload)}function Fp(n){function i(ie,Y){if(n){var oe=ie.deletions;oe===null?(ie.deletions=[Y],ie.flags|=16):oe.push(Y)}}function a(ie,Y){if(!n)return null;for(;Y!==null;)i(ie,Y),Y=Y.sibling;return null}function c(ie,Y){for(ie=new Map;Y!==null;)Y.key!==null?ie.set(Y.key,Y):ie.set(Y.index,Y),Y=Y.sibling;return ie}function m(ie,Y){return ie=zr(ie,Y),ie.index=0,ie.sibling=null,ie}function v(ie,Y,oe){return ie.index=oe,n?(oe=ie.alternate,oe!==null?(oe=oe.index,oe<Y?(ie.flags|=2,Y):oe):(ie.flags|=2,Y)):(ie.flags|=1048576,Y)}function E(ie){return n&&ie.alternate===null&&(ie.flags|=2),ie}function B(ie,Y,oe,Le){return Y===null||Y.tag!==6?(Y=yd(oe,ie.mode,Le),Y.return=ie,Y):(Y=m(Y,oe),Y.return=ie,Y)}function W(ie,Y,oe,Le){var rt=oe.type;return rt===O?we(ie,Y,oe.props.children,Le,oe.key):Y!==null&&(Y.elementType===rt||typeof rt=="object"&&rt!==null&&rt.$$typeof===$&&Up(rt)===Y.type)?(Le=m(Y,oe.props),Le.ref=na(ie,Y,oe),Le.return=ie,Le):(Le=zl(oe.type,oe.key,oe.props,null,ie.mode,Le),Le.ref=na(ie,Y,oe),Le.return=ie,Le)}function ue(ie,Y,oe,Le){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==oe.containerInfo||Y.stateNode.implementation!==oe.implementation?(Y=Sd(oe,ie.mode,Le),Y.return=ie,Y):(Y=m(Y,oe.children||[]),Y.return=ie,Y)}function we(ie,Y,oe,Le,rt){return Y===null||Y.tag!==7?(Y=ms(oe,ie.mode,Le,rt),Y.return=ie,Y):(Y=m(Y,oe),Y.return=ie,Y)}function Ce(ie,Y,oe){if(typeof Y=="string"&&Y!==""||typeof Y=="number")return Y=yd(""+Y,ie.mode,oe),Y.return=ie,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case k:return oe=zl(Y.type,Y.key,Y.props,null,ie.mode,oe),oe.ref=na(ie,null,Y),oe.return=ie,oe;case R:return Y=Sd(Y,ie.mode,oe),Y.return=ie,Y;case $:var Le=Y._init;return Ce(ie,Le(Y._payload),oe)}if(He(Y)||fe(Y))return Y=ms(Y,ie.mode,oe,null),Y.return=ie,Y;gl(ie,Y)}return null}function Me(ie,Y,oe,Le){var rt=Y!==null?Y.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return rt!==null?null:B(ie,Y,""+oe,Le);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case k:return oe.key===rt?W(ie,Y,oe,Le):null;case R:return oe.key===rt?ue(ie,Y,oe,Le):null;case $:return rt=oe._init,Me(ie,Y,rt(oe._payload),Le)}if(He(oe)||fe(oe))return rt!==null?null:we(ie,Y,oe,Le,null);gl(ie,oe)}return null}function je(ie,Y,oe,Le,rt){if(typeof Le=="string"&&Le!==""||typeof Le=="number")return ie=ie.get(oe)||null,B(Y,ie,""+Le,rt);if(typeof Le=="object"&&Le!==null){switch(Le.$$typeof){case k:return ie=ie.get(Le.key===null?oe:Le.key)||null,W(Y,ie,Le,rt);case R:return ie=ie.get(Le.key===null?oe:Le.key)||null,ue(Y,ie,Le,rt);case $:var ct=Le._init;return je(ie,Y,oe,ct(Le._payload),rt)}if(He(Le)||fe(Le))return ie=ie.get(oe)||null,we(Y,ie,Le,rt,null);gl(Y,Le)}return null}function et(ie,Y,oe,Le){for(var rt=null,ct=null,ut=Y,_t=Y=0,bn=null;ut!==null&&_t<oe.length;_t++){ut.index>_t?(bn=ut,ut=null):bn=ut.sibling;var Ot=Me(ie,ut,oe[_t],Le);if(Ot===null){ut===null&&(ut=bn);break}n&&ut&&Ot.alternate===null&&i(ie,ut),Y=v(Ot,Y,_t),ct===null?rt=Ot:ct.sibling=Ot,ct=Ot,ut=bn}if(_t===oe.length)return a(ie,ut),Zt&&as(ie,_t),rt;if(ut===null){for(;_t<oe.length;_t++)ut=Ce(ie,oe[_t],Le),ut!==null&&(Y=v(ut,Y,_t),ct===null?rt=ut:ct.sibling=ut,ct=ut);return Zt&&as(ie,_t),rt}for(ut=c(ie,ut);_t<oe.length;_t++)bn=je(ut,ie,_t,oe[_t],Le),bn!==null&&(n&&bn.alternate!==null&&ut.delete(bn.key===null?_t:bn.key),Y=v(bn,Y,_t),ct===null?rt=bn:ct.sibling=bn,ct=bn);return n&&ut.forEach(function(Vr){return i(ie,Vr)}),Zt&&as(ie,_t),rt}function it(ie,Y,oe,Le){var rt=fe(oe);if(typeof rt!="function")throw Error(t(150));if(oe=rt.call(oe),oe==null)throw Error(t(151));for(var ct=rt=null,ut=Y,_t=Y=0,bn=null,Ot=oe.next();ut!==null&&!Ot.done;_t++,Ot=oe.next()){ut.index>_t?(bn=ut,ut=null):bn=ut.sibling;var Vr=Me(ie,ut,Ot.value,Le);if(Vr===null){ut===null&&(ut=bn);break}n&&ut&&Vr.alternate===null&&i(ie,ut),Y=v(Vr,Y,_t),ct===null?rt=Vr:ct.sibling=Vr,ct=Vr,ut=bn}if(Ot.done)return a(ie,ut),Zt&&as(ie,_t),rt;if(ut===null){for(;!Ot.done;_t++,Ot=oe.next())Ot=Ce(ie,Ot.value,Le),Ot!==null&&(Y=v(Ot,Y,_t),ct===null?rt=Ot:ct.sibling=Ot,ct=Ot);return Zt&&as(ie,_t),rt}for(ut=c(ie,ut);!Ot.done;_t++,Ot=oe.next())Ot=je(ut,ie,_t,Ot.value,Le),Ot!==null&&(n&&Ot.alternate!==null&&ut.delete(Ot.key===null?_t:Ot.key),Y=v(Ot,Y,_t),ct===null?rt=Ot:ct.sibling=Ot,ct=Ot);return n&&ut.forEach(function(k_){return i(ie,k_)}),Zt&&as(ie,_t),rt}function ln(ie,Y,oe,Le){if(typeof oe=="object"&&oe!==null&&oe.type===O&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case k:e:{for(var rt=oe.key,ct=Y;ct!==null;){if(ct.key===rt){if(rt=oe.type,rt===O){if(ct.tag===7){a(ie,ct.sibling),Y=m(ct,oe.props.children),Y.return=ie,ie=Y;break e}}else if(ct.elementType===rt||typeof rt=="object"&&rt!==null&&rt.$$typeof===$&&Up(rt)===ct.type){a(ie,ct.sibling),Y=m(ct,oe.props),Y.ref=na(ie,ct,oe),Y.return=ie,ie=Y;break e}a(ie,ct);break}else i(ie,ct);ct=ct.sibling}oe.type===O?(Y=ms(oe.props.children,ie.mode,Le,oe.key),Y.return=ie,ie=Y):(Le=zl(oe.type,oe.key,oe.props,null,ie.mode,Le),Le.ref=na(ie,Y,oe),Le.return=ie,ie=Le)}return E(ie);case R:e:{for(ct=oe.key;Y!==null;){if(Y.key===ct)if(Y.tag===4&&Y.stateNode.containerInfo===oe.containerInfo&&Y.stateNode.implementation===oe.implementation){a(ie,Y.sibling),Y=m(Y,oe.children||[]),Y.return=ie,ie=Y;break e}else{a(ie,Y);break}else i(ie,Y);Y=Y.sibling}Y=Sd(oe,ie.mode,Le),Y.return=ie,ie=Y}return E(ie);case $:return ct=oe._init,ln(ie,Y,ct(oe._payload),Le)}if(He(oe))return et(ie,Y,oe,Le);if(fe(oe))return it(ie,Y,oe,Le);gl(ie,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,Y!==null&&Y.tag===6?(a(ie,Y.sibling),Y=m(Y,oe),Y.return=ie,ie=Y):(a(ie,Y),Y=yd(oe,ie.mode,Le),Y.return=ie,ie=Y),E(ie)):a(ie,Y)}return ln}var qs=Fp(!0),kp=Fp(!1),vl=Pr(null),xl=null,$s=null,Pu=null;function Nu(){Pu=$s=xl=null}function Lu(n){var i=vl.current;Kt(vl),n._currentValue=i}function Du(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Ks(n,i){xl=n,Pu=$s=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Kn=!0),n.firstContext=null)}function hi(n){var i=n._currentValue;if(Pu!==n)if(n={context:n,memoizedValue:i,next:null},$s===null){if(xl===null)throw Error(t(308));$s=n,xl.dependencies={lanes:0,firstContext:n}}else $s=$s.next=n;return i}var ls=null;function Iu(n){ls===null?ls=[n]:ls.push(n)}function Op(n,i,a,c){var m=i.interleaved;return m===null?(a.next=a,Iu(i)):(a.next=m.next,m.next=a),i.interleaved=a,ir(n,c)}function ir(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Dr=!1;function Uu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Bp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function rr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Ir(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Ft&2)!==0){var m=c.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),c.pending=i,ir(n,a)}return m=c.interleaved,m===null?(i.next=i,Iu(c)):(i.next=m.next,m.next=i),c.interleaved=i,ir(n,a)}function _l(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Ht(n,a)}}function zp(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var m=null,v=null;if(a=a.firstBaseUpdate,a!==null){do{var E={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};v===null?m=v=E:v=v.next=E,a=a.next}while(a!==null);v===null?m=v=i:v=v.next=i}else m=v=i;a={baseState:c.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function yl(n,i,a,c){var m=n.updateQueue;Dr=!1;var v=m.firstBaseUpdate,E=m.lastBaseUpdate,B=m.shared.pending;if(B!==null){m.shared.pending=null;var W=B,ue=W.next;W.next=null,E===null?v=ue:E.next=ue,E=W;var we=n.alternate;we!==null&&(we=we.updateQueue,B=we.lastBaseUpdate,B!==E&&(B===null?we.firstBaseUpdate=ue:B.next=ue,we.lastBaseUpdate=W))}if(v!==null){var Ce=m.baseState;E=0,we=ue=W=null,B=v;do{var Me=B.lane,je=B.eventTime;if((c&Me)===Me){we!==null&&(we=we.next={eventTime:je,lane:0,tag:B.tag,payload:B.payload,callback:B.callback,next:null});e:{var et=n,it=B;switch(Me=i,je=a,it.tag){case 1:if(et=it.payload,typeof et=="function"){Ce=et.call(je,Ce,Me);break e}Ce=et;break e;case 3:et.flags=et.flags&-65537|128;case 0:if(et=it.payload,Me=typeof et=="function"?et.call(je,Ce,Me):et,Me==null)break e;Ce=se({},Ce,Me);break e;case 2:Dr=!0}}B.callback!==null&&B.lane!==0&&(n.flags|=64,Me=m.effects,Me===null?m.effects=[B]:Me.push(B))}else je={eventTime:je,lane:Me,tag:B.tag,payload:B.payload,callback:B.callback,next:null},we===null?(ue=we=je,W=Ce):we=we.next=je,E|=Me;if(B=B.next,B===null){if(B=m.shared.pending,B===null)break;Me=B,B=Me.next,Me.next=null,m.lastBaseUpdate=Me,m.shared.pending=null}}while(!0);if(we===null&&(W=Ce),m.baseState=W,m.firstBaseUpdate=ue,m.lastBaseUpdate=we,i=m.shared.interleaved,i!==null){m=i;do E|=m.lane,m=m.next;while(m!==i)}else v===null&&(m.shared.lanes=0);ds|=E,n.lanes=E,n.memoizedState=Ce}}function Vp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],m=c.callback;if(m!==null){if(c.callback=null,c=a,typeof m!="function")throw Error(t(191,m));m.call(c)}}}var ia={},Bi=Pr(ia),ra=Pr(ia),sa=Pr(ia);function cs(n){if(n===ia)throw Error(t(174));return n}function Fu(n,i){switch(qt(sa,i),qt(ra,n),qt(Bi,ia),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ye(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=ye(i,n)}Kt(Bi),qt(Bi,i)}function Zs(){Kt(Bi),Kt(ra),Kt(sa)}function Hp(n){cs(sa.current);var i=cs(Bi.current),a=ye(i,n.type);i!==a&&(qt(ra,n),qt(Bi,a))}function ku(n){ra.current===n&&(Kt(Bi),Kt(ra))}var en=Pr(0);function Sl(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ou=[];function Bu(){for(var n=0;n<Ou.length;n++)Ou[n]._workInProgressVersionPrimary=null;Ou.length=0}var Ml=D.ReactCurrentDispatcher,zu=D.ReactCurrentBatchConfig,us=0,tn=null,hn=null,Sn=null,bl=!1,oa=!1,aa=0,s_=0;function In(){throw Error(t(321))}function Vu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!Mi(n[a],i[a]))return!1;return!0}function Hu(n,i,a,c,m,v){if(us=v,tn=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ml.current=n===null||n.memoizedState===null?c_:u_,n=a(c,m),oa){v=0;do{if(oa=!1,aa=0,25<=v)throw Error(t(301));v+=1,Sn=hn=null,i.updateQueue=null,Ml.current=d_,n=a(c,m)}while(oa)}if(Ml.current=Tl,i=hn!==null&&hn.next!==null,us=0,Sn=hn=tn=null,bl=!1,i)throw Error(t(300));return n}function Gu(){var n=aa!==0;return aa=0,n}function zi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?tn.memoizedState=Sn=n:Sn=Sn.next=n,Sn}function pi(){if(hn===null){var n=tn.alternate;n=n!==null?n.memoizedState:null}else n=hn.next;var i=Sn===null?tn.memoizedState:Sn.next;if(i!==null)Sn=i,hn=n;else{if(n===null)throw Error(t(310));hn=n,n={memoizedState:hn.memoizedState,baseState:hn.baseState,baseQueue:hn.baseQueue,queue:hn.queue,next:null},Sn===null?tn.memoizedState=Sn=n:Sn=Sn.next=n}return Sn}function la(n,i){return typeof i=="function"?i(n):i}function Wu(n){var i=pi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=hn,m=c.baseQueue,v=a.pending;if(v!==null){if(m!==null){var E=m.next;m.next=v.next,v.next=E}c.baseQueue=m=v,a.pending=null}if(m!==null){v=m.next,c=c.baseState;var B=E=null,W=null,ue=v;do{var we=ue.lane;if((us&we)===we)W!==null&&(W=W.next={lane:0,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null}),c=ue.hasEagerState?ue.eagerState:n(c,ue.action);else{var Ce={lane:we,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null};W===null?(B=W=Ce,E=c):W=W.next=Ce,tn.lanes|=we,ds|=we}ue=ue.next}while(ue!==null&&ue!==v);W===null?E=c:W.next=B,Mi(c,i.memoizedState)||(Kn=!0),i.memoizedState=c,i.baseState=E,i.baseQueue=W,a.lastRenderedState=c}if(n=a.interleaved,n!==null){m=n;do v=m.lane,tn.lanes|=v,ds|=v,m=m.next;while(m!==n)}else m===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function ju(n){var i=pi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,m=a.pending,v=i.memoizedState;if(m!==null){a.pending=null;var E=m=m.next;do v=n(v,E.action),E=E.next;while(E!==m);Mi(v,i.memoizedState)||(Kn=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),a.lastRenderedState=v}return[v,c]}function Gp(){}function Wp(n,i){var a=tn,c=pi(),m=i(),v=!Mi(c.memoizedState,m);if(v&&(c.memoizedState=m,Kn=!0),c=c.queue,Xu(Yp.bind(null,a,c,n),[n]),c.getSnapshot!==i||v||Sn!==null&&Sn.memoizedState.tag&1){if(a.flags|=2048,ca(9,Xp.bind(null,a,c,m,i),void 0,null),Mn===null)throw Error(t(349));(us&30)!==0||jp(a,i,m)}return m}function jp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=tn.updateQueue,i===null?(i={lastEffect:null,stores:null},tn.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Xp(n,i,a,c){i.value=a,i.getSnapshot=c,qp(i)&&$p(n)}function Yp(n,i,a){return a(function(){qp(i)&&$p(n)})}function qp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!Mi(n,a)}catch{return!0}}function $p(n){var i=ir(n,1);i!==null&&Ai(i,n,1,-1)}function Kp(n){var i=zi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:n},i.queue=n,n=n.dispatch=l_.bind(null,tn,n),[i.memoizedState,n]}function ca(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=tn.updateQueue,i===null?(i={lastEffect:null,stores:null},tn.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Zp(){return pi().memoizedState}function wl(n,i,a,c){var m=zi();tn.flags|=n,m.memoizedState=ca(1|i,a,void 0,c===void 0?null:c)}function El(n,i,a,c){var m=pi();c=c===void 0?null:c;var v=void 0;if(hn!==null){var E=hn.memoizedState;if(v=E.destroy,c!==null&&Vu(c,E.deps)){m.memoizedState=ca(i,a,v,c);return}}tn.flags|=n,m.memoizedState=ca(1|i,a,v,c)}function Qp(n,i){return wl(8390656,8,n,i)}function Xu(n,i){return El(2048,8,n,i)}function Jp(n,i){return El(4,2,n,i)}function em(n,i){return El(4,4,n,i)}function tm(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function nm(n,i,a){return a=a!=null?a.concat([n]):null,El(4,4,tm.bind(null,i,n),a)}function Yu(){}function im(n,i){var a=pi();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Vu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function rm(n,i){var a=pi();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Vu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function sm(n,i,a){return(us&21)===0?(n.baseState&&(n.baseState=!1,Kn=!0),n.memoizedState=a):(Mi(a,i)||(a=Ln(),tn.lanes|=a,ds|=a,n.baseState=!0),i)}function o_(n,i){var a=St;St=a!==0&&4>a?a:4,n(!0);var c=zu.transition;zu.transition={};try{n(!1),i()}finally{St=a,zu.transition=c}}function om(){return pi().memoizedState}function a_(n,i,a){var c=Or(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},am(n))lm(i,a);else if(a=Op(n,i,a,c),a!==null){var m=jn();Ai(a,n,c,m),cm(a,i,c)}}function l_(n,i,a){var c=Or(n),m={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(am(n))lm(i,m);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var E=i.lastRenderedState,B=v(E,a);if(m.hasEagerState=!0,m.eagerState=B,Mi(B,E)){var W=i.interleaved;W===null?(m.next=m,Iu(i)):(m.next=W.next,W.next=m),i.interleaved=m;return}}catch{}finally{}a=Op(n,i,m,c),a!==null&&(m=jn(),Ai(a,n,c,m),cm(a,i,c))}}function am(n){var i=n.alternate;return n===tn||i!==null&&i===tn}function lm(n,i){oa=bl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function cm(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Ht(n,a)}}var Tl={readContext:hi,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},c_={readContext:hi,useCallback:function(n,i){return zi().memoizedState=[n,i===void 0?null:i],n},useContext:hi,useEffect:Qp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,wl(4194308,4,tm.bind(null,i,n),a)},useLayoutEffect:function(n,i){return wl(4194308,4,n,i)},useInsertionEffect:function(n,i){return wl(4,2,n,i)},useMemo:function(n,i){var a=zi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=zi();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=a_.bind(null,tn,n),[c.memoizedState,n]},useRef:function(n){var i=zi();return n={current:n},i.memoizedState=n},useState:Kp,useDebugValue:Yu,useDeferredValue:function(n){return zi().memoizedState=n},useTransition:function(){var n=Kp(!1),i=n[0];return n=o_.bind(null,n[1]),zi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=tn,m=zi();if(Zt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),Mn===null)throw Error(t(349));(us&30)!==0||jp(c,i,a)}m.memoizedState=a;var v={value:a,getSnapshot:i};return m.queue=v,Qp(Yp.bind(null,c,v,n),[n]),c.flags|=2048,ca(9,Xp.bind(null,c,v,a,i),void 0,null),a},useId:function(){var n=zi(),i=Mn.identifierPrefix;if(Zt){var a=nr,c=tr;a=(c&~(1<<32-Ye(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=aa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=s_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},u_={readContext:hi,useCallback:im,useContext:hi,useEffect:Xu,useImperativeHandle:nm,useInsertionEffect:Jp,useLayoutEffect:em,useMemo:rm,useReducer:Wu,useRef:Zp,useState:function(){return Wu(la)},useDebugValue:Yu,useDeferredValue:function(n){var i=pi();return sm(i,hn.memoizedState,n)},useTransition:function(){var n=Wu(la)[0],i=pi().memoizedState;return[n,i]},useMutableSource:Gp,useSyncExternalStore:Wp,useId:om,unstable_isNewReconciler:!1},d_={readContext:hi,useCallback:im,useContext:hi,useEffect:Xu,useImperativeHandle:nm,useInsertionEffect:Jp,useLayoutEffect:em,useMemo:rm,useReducer:ju,useRef:Zp,useState:function(){return ju(la)},useDebugValue:Yu,useDeferredValue:function(n){var i=pi();return hn===null?i.memoizedState=n:sm(i,hn.memoizedState,n)},useTransition:function(){var n=ju(la)[0],i=pi().memoizedState;return[n,i]},useMutableSource:Gp,useSyncExternalStore:Wp,useId:om,unstable_isNewReconciler:!1};function wi(n,i){if(n&&n.defaultProps){i=se({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function qu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:se({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Al={isMounted:function(n){return(n=n._reactInternals)?ui(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=jn(),m=Or(n),v=rr(c,m);v.payload=i,a!=null&&(v.callback=a),i=Ir(n,v,m),i!==null&&(Ai(i,n,m,c),_l(i,n,m))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=jn(),m=Or(n),v=rr(c,m);v.tag=1,v.payload=i,a!=null&&(v.callback=a),i=Ir(n,v,m),i!==null&&(Ai(i,n,m,c),_l(i,n,m))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=jn(),c=Or(n),m=rr(a,c);m.tag=2,i!=null&&(m.callback=i),i=Ir(n,m,c),i!==null&&(Ai(i,n,c,a),_l(i,n,c))}};function um(n,i,a,c,m,v,E){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,v,E):i.prototype&&i.prototype.isPureReactComponent?!$o(a,c)||!$o(m,v):!0}function dm(n,i,a){var c=!1,m=Nr,v=i.contextType;return typeof v=="object"&&v!==null?v=hi(v):(m=$n(i)?ss:Dn.current,c=i.contextTypes,v=(c=c!=null)?Ws(n,m):Nr),i=new i(a,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Al,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=v),i}function fm(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Al.enqueueReplaceState(i,i.state,null)}function $u(n,i,a,c){var m=n.stateNode;m.props=a,m.state=n.memoizedState,m.refs={},Uu(n);var v=i.contextType;typeof v=="object"&&v!==null?m.context=hi(v):(v=$n(i)?ss:Dn.current,m.context=Ws(n,v)),m.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(qu(n,i,v,a),m.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(i=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),i!==m.state&&Al.enqueueReplaceState(m,m.state,null),yl(n,a,m,c),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function Qs(n,i){try{var a="",c=i;do a+=Se(c),c=c.return;while(c);var m=a}catch(v){m=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:m,digest:null}}function Ku(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Zu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var f_=typeof WeakMap=="function"?WeakMap:Map;function hm(n,i,a){a=rr(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Il||(Il=!0,fd=c),Zu(n,i)},a}function pm(n,i,a){a=rr(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var m=i.value;a.payload=function(){return c(m)},a.callback=function(){Zu(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(a.callback=function(){Zu(n,i),typeof c!="function"&&(Fr===null?Fr=new Set([this]):Fr.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),a}function mm(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new f_;var m=new Set;c.set(i,m)}else m=c.get(i),m===void 0&&(m=new Set,c.set(i,m));m.has(a)||(m.add(a),n=T_.bind(null,n,i,a),i.then(n,n))}function gm(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function vm(n,i,a,c,m){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=rr(-1,1),i.tag=2,Ir(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var h_=D.ReactCurrentOwner,Kn=!1;function Wn(n,i,a,c){i.child=n===null?kp(i,null,a,c):qs(i,n.child,a,c)}function xm(n,i,a,c,m){a=a.render;var v=i.ref;return Ks(i,m),c=Hu(n,i,a,c,v,m),a=Gu(),n!==null&&!Kn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~m,sr(n,i,m)):(Zt&&a&&Eu(i),i.flags|=1,Wn(n,i,c,m),i.child)}function _m(n,i,a,c,m){if(n===null){var v=a.type;return typeof v=="function"&&!_d(v)&&v.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=v,ym(n,i,v,c,m)):(n=zl(a.type,null,c,i,i.mode,m),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&m)===0){var E=v.memoizedProps;if(a=a.compare,a=a!==null?a:$o,a(E,c)&&n.ref===i.ref)return sr(n,i,m)}return i.flags|=1,n=zr(v,c),n.ref=i.ref,n.return=i,i.child=n}function ym(n,i,a,c,m){if(n!==null){var v=n.memoizedProps;if($o(v,c)&&n.ref===i.ref)if(Kn=!1,i.pendingProps=c=v,(n.lanes&m)!==0)(n.flags&131072)!==0&&(Kn=!0);else return i.lanes=n.lanes,sr(n,i,m)}return Qu(n,i,a,c,m)}function Sm(n,i,a){var c=i.pendingProps,m=c.children,v=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},qt(eo,oi),oi|=a;else{if((a&1073741824)===0)return n=v!==null?v.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,qt(eo,oi),oi|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=v!==null?v.baseLanes:a,qt(eo,oi),oi|=c}else v!==null?(c=v.baseLanes|a,i.memoizedState=null):c=a,qt(eo,oi),oi|=c;return Wn(n,i,m,a),i.child}function Mm(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Qu(n,i,a,c,m){var v=$n(a)?ss:Dn.current;return v=Ws(i,v),Ks(i,m),a=Hu(n,i,a,c,v,m),c=Gu(),n!==null&&!Kn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~m,sr(n,i,m)):(Zt&&c&&Eu(i),i.flags|=1,Wn(n,i,a,m),i.child)}function bm(n,i,a,c,m){if($n(a)){var v=!0;dl(i)}else v=!1;if(Ks(i,m),i.stateNode===null)Rl(n,i),dm(i,a,c),$u(i,a,c,m),c=!0;else if(n===null){var E=i.stateNode,B=i.memoizedProps;E.props=B;var W=E.context,ue=a.contextType;typeof ue=="object"&&ue!==null?ue=hi(ue):(ue=$n(a)?ss:Dn.current,ue=Ws(i,ue));var we=a.getDerivedStateFromProps,Ce=typeof we=="function"||typeof E.getSnapshotBeforeUpdate=="function";Ce||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(B!==c||W!==ue)&&fm(i,E,c,ue),Dr=!1;var Me=i.memoizedState;E.state=Me,yl(i,c,E,m),W=i.memoizedState,B!==c||Me!==W||qn.current||Dr?(typeof we=="function"&&(qu(i,a,we,c),W=i.memoizedState),(B=Dr||um(i,a,B,c,Me,W,ue))?(Ce||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=W),E.props=c,E.state=W,E.context=ue,c=B):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{E=i.stateNode,Bp(n,i),B=i.memoizedProps,ue=i.type===i.elementType?B:wi(i.type,B),E.props=ue,Ce=i.pendingProps,Me=E.context,W=a.contextType,typeof W=="object"&&W!==null?W=hi(W):(W=$n(a)?ss:Dn.current,W=Ws(i,W));var je=a.getDerivedStateFromProps;(we=typeof je=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(B!==Ce||Me!==W)&&fm(i,E,c,W),Dr=!1,Me=i.memoizedState,E.state=Me,yl(i,c,E,m);var et=i.memoizedState;B!==Ce||Me!==et||qn.current||Dr?(typeof je=="function"&&(qu(i,a,je,c),et=i.memoizedState),(ue=Dr||um(i,a,ue,c,Me,et,W)||!1)?(we||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(c,et,W),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(c,et,W)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||B===n.memoizedProps&&Me===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&Me===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=et),E.props=c,E.state=et,E.context=W,c=ue):(typeof E.componentDidUpdate!="function"||B===n.memoizedProps&&Me===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&Me===n.memoizedState||(i.flags|=1024),c=!1)}return Ju(n,i,a,c,v,m)}function Ju(n,i,a,c,m,v){Mm(n,i);var E=(i.flags&128)!==0;if(!c&&!E)return m&&Cp(i,a,!1),sr(n,i,v);c=i.stateNode,h_.current=i;var B=E&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&E?(i.child=qs(i,n.child,null,v),i.child=qs(i,null,B,v)):Wn(n,i,B,v),i.memoizedState=c.state,m&&Cp(i,a,!0),i.child}function wm(n){var i=n.stateNode;i.pendingContext?Tp(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Tp(n,i.context,!1),Fu(n,i.containerInfo)}function Em(n,i,a,c,m){return Ys(),Ru(m),i.flags|=256,Wn(n,i,a,c),i.child}var ed={dehydrated:null,treeContext:null,retryLane:0};function td(n){return{baseLanes:n,cachePool:null,transitions:null}}function Tm(n,i,a){var c=i.pendingProps,m=en.current,v=!1,E=(i.flags&128)!==0,B;if((B=E)||(B=n!==null&&n.memoizedState===null?!1:(m&2)!==0),B?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),qt(en,m&1),n===null)return Cu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=c.children,n=c.fallback,v?(c=i.mode,v=i.child,E={mode:"hidden",children:E},(c&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=E):v=Vl(E,c,0,null),n=ms(n,c,a,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=td(a),i.memoizedState=ed,n):nd(i,E));if(m=n.memoizedState,m!==null&&(B=m.dehydrated,B!==null))return p_(n,i,E,c,B,m,a);if(v){v=c.fallback,E=i.mode,m=n.child,B=m.sibling;var W={mode:"hidden",children:c.children};return(E&1)===0&&i.child!==m?(c=i.child,c.childLanes=0,c.pendingProps=W,i.deletions=null):(c=zr(m,W),c.subtreeFlags=m.subtreeFlags&14680064),B!==null?v=zr(B,v):(v=ms(v,E,a,null),v.flags|=2),v.return=i,c.return=i,c.sibling=v,i.child=c,c=v,v=i.child,E=n.child.memoizedState,E=E===null?td(a):{baseLanes:E.baseLanes|a,cachePool:null,transitions:E.transitions},v.memoizedState=E,v.childLanes=n.childLanes&~a,i.memoizedState=ed,c}return v=n.child,n=v.sibling,c=zr(v,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function nd(n,i){return i=Vl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Cl(n,i,a,c){return c!==null&&Ru(c),qs(i,n.child,null,a),n=nd(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function p_(n,i,a,c,m,v,E){if(a)return i.flags&256?(i.flags&=-257,c=Ku(Error(t(422))),Cl(n,i,E,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=c.fallback,m=i.mode,c=Vl({mode:"visible",children:c.children},m,0,null),v=ms(v,m,E,null),v.flags|=2,c.return=i,v.return=i,c.sibling=v,i.child=c,(i.mode&1)!==0&&qs(i,n.child,null,E),i.child.memoizedState=td(E),i.memoizedState=ed,v);if((i.mode&1)===0)return Cl(n,i,E,null);if(m.data==="$!"){if(c=m.nextSibling&&m.nextSibling.dataset,c)var B=c.dgst;return c=B,v=Error(t(419)),c=Ku(v,c,void 0),Cl(n,i,E,c)}if(B=(E&n.childLanes)!==0,Kn||B){if(c=Mn,c!==null){switch(E&-E){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(c.suspendedLanes|E))!==0?0:m,m!==0&&m!==v.retryLane&&(v.retryLane=m,ir(n,m),Ai(c,n,m,-1))}return xd(),c=Ku(Error(t(421))),Cl(n,i,E,c)}return m.data==="$?"?(i.flags|=128,i.child=n.child,i=A_.bind(null,n),m._reactRetry=i,null):(n=v.treeContext,si=Rr(m.nextSibling),ri=i,Zt=!0,bi=null,n!==null&&(di[fi++]=tr,di[fi++]=nr,di[fi++]=os,tr=n.id,nr=n.overflow,os=i),i=nd(i,c.children),i.flags|=4096,i)}function Am(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Du(n.return,i,a)}function id(n,i,a,c,m){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:m}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=a,v.tailMode=m)}function Cm(n,i,a){var c=i.pendingProps,m=c.revealOrder,v=c.tail;if(Wn(n,i,c.children,a),c=en.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Am(n,a,i);else if(n.tag===19)Am(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(qt(en,c),(i.mode&1)===0)i.memoizedState=null;else switch(m){case"forwards":for(a=i.child,m=null;a!==null;)n=a.alternate,n!==null&&Sl(n)===null&&(m=a),a=a.sibling;a=m,a===null?(m=i.child,i.child=null):(m=a.sibling,a.sibling=null),id(i,!1,m,a,v);break;case"backwards":for(a=null,m=i.child,i.child=null;m!==null;){if(n=m.alternate,n!==null&&Sl(n)===null){i.child=m;break}n=m.sibling,m.sibling=a,a=m,m=n}id(i,!0,a,null,v);break;case"together":id(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Rl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function sr(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),ds|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=zr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=zr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function m_(n,i,a){switch(i.tag){case 3:wm(i),Ys();break;case 5:Hp(i);break;case 1:$n(i.type)&&dl(i);break;case 4:Fu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,m=i.memoizedProps.value;qt(vl,c._currentValue),c._currentValue=m;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(qt(en,en.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Tm(n,i,a):(qt(en,en.current&1),n=sr(n,i,a),n!==null?n.sibling:null);qt(en,en.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Cm(n,i,a);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),qt(en,en.current),c)break;return null;case 22:case 23:return i.lanes=0,Sm(n,i,a)}return sr(n,i,a)}var Rm,rd,Pm,Nm;Rm=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},rd=function(){},Pm=function(n,i,a,c){var m=n.memoizedProps;if(m!==c){n=i.stateNode,cs(Bi.current);var v=null;switch(a){case"input":m=gt(n,m),c=gt(n,c),v=[];break;case"select":m=se({},m,{value:void 0}),c=se({},c,{value:void 0}),v=[];break;case"textarea":m=De(n,m),c=De(n,c),v=[];break;default:typeof m.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=ll)}$e(a,c);var E;a=null;for(ue in m)if(!c.hasOwnProperty(ue)&&m.hasOwnProperty(ue)&&m[ue]!=null)if(ue==="style"){var B=m[ue];for(E in B)B.hasOwnProperty(E)&&(a||(a={}),a[E]="")}else ue!=="dangerouslySetInnerHTML"&&ue!=="children"&&ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&ue!=="autoFocus"&&(o.hasOwnProperty(ue)?v||(v=[]):(v=v||[]).push(ue,null));for(ue in c){var W=c[ue];if(B=m!=null?m[ue]:void 0,c.hasOwnProperty(ue)&&W!==B&&(W!=null||B!=null))if(ue==="style")if(B){for(E in B)!B.hasOwnProperty(E)||W&&W.hasOwnProperty(E)||(a||(a={}),a[E]="");for(E in W)W.hasOwnProperty(E)&&B[E]!==W[E]&&(a||(a={}),a[E]=W[E])}else a||(v||(v=[]),v.push(ue,a)),a=W;else ue==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,B=B?B.__html:void 0,W!=null&&B!==W&&(v=v||[]).push(ue,W)):ue==="children"?typeof W!="string"&&typeof W!="number"||(v=v||[]).push(ue,""+W):ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&(o.hasOwnProperty(ue)?(W!=null&&ue==="onScroll"&&$t("scroll",n),v||B===W||(v=[])):(v=v||[]).push(ue,W))}a&&(v=v||[]).push("style",a);var ue=v;(i.updateQueue=ue)&&(i.flags|=4)}},Nm=function(n,i,a,c){a!==c&&(i.flags|=4)};function ua(n,i){if(!Zt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Un(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var m=n.child;m!==null;)a|=m.lanes|m.childLanes,c|=m.subtreeFlags&14680064,c|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)a|=m.lanes|m.childLanes,c|=m.subtreeFlags,c|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function g_(n,i,a){var c=i.pendingProps;switch(Tu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Un(i),null;case 1:return $n(i.type)&&ul(),Un(i),null;case 3:return c=i.stateNode,Zs(),Kt(qn),Kt(Dn),Bu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(ml(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,bi!==null&&(md(bi),bi=null))),rd(n,i),Un(i),null;case 5:ku(i);var m=cs(sa.current);if(a=i.type,n!==null&&i.stateNode!=null)Pm(n,i,a,c,m),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Un(i),null}if(n=cs(Bi.current),ml(i)){c=i.stateNode,a=i.type;var v=i.memoizedProps;switch(c[Oi]=i,c[ea]=v,n=(i.mode&1)!==0,a){case"dialog":$t("cancel",c),$t("close",c);break;case"iframe":case"object":case"embed":$t("load",c);break;case"video":case"audio":for(m=0;m<Zo.length;m++)$t(Zo[m],c);break;case"source":$t("error",c);break;case"img":case"image":case"link":$t("error",c),$t("load",c);break;case"details":$t("toggle",c);break;case"input":Nt(c,v),$t("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!v.multiple},$t("invalid",c);break;case"textarea":N(c,v),$t("invalid",c)}$e(a,v),m=null;for(var E in v)if(v.hasOwnProperty(E)){var B=v[E];E==="children"?typeof B=="string"?c.textContent!==B&&(v.suppressHydrationWarning!==!0&&al(c.textContent,B,n),m=["children",B]):typeof B=="number"&&c.textContent!==""+B&&(v.suppressHydrationWarning!==!0&&al(c.textContent,B,n),m=["children",""+B]):o.hasOwnProperty(E)&&B!=null&&E==="onScroll"&&$t("scroll",c)}switch(a){case"input":dt(c),I(c,v,!0);break;case"textarea":dt(c),X(c);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(c.onclick=ll)}c=m,i.updateQueue=c,c!==null&&(i.flags|=4)}else{E=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=me(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=E.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=E.createElement(a,{is:c.is}):(n=E.createElement(a),a==="select"&&(E=n,c.multiple?E.multiple=!0:c.size&&(E.size=c.size))):n=E.createElementNS(n,a),n[Oi]=i,n[ea]=c,Rm(n,i,!1,!1),i.stateNode=n;e:{switch(E=Ue(a,c),a){case"dialog":$t("cancel",n),$t("close",n),m=c;break;case"iframe":case"object":case"embed":$t("load",n),m=c;break;case"video":case"audio":for(m=0;m<Zo.length;m++)$t(Zo[m],n);m=c;break;case"source":$t("error",n),m=c;break;case"img":case"image":case"link":$t("error",n),$t("load",n),m=c;break;case"details":$t("toggle",n),m=c;break;case"input":Nt(n,c),m=gt(n,c),$t("invalid",n);break;case"option":m=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},m=se({},c,{value:void 0}),$t("invalid",n);break;case"textarea":N(n,c),m=De(n,c),$t("invalid",n);break;default:m=c}$e(a,m),B=m;for(v in B)if(B.hasOwnProperty(v)){var W=B[v];v==="style"?ke(n,W):v==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&Ze(n,W)):v==="children"?typeof W=="string"?(a!=="textarea"||W!=="")&&Ne(n,W):typeof W=="number"&&Ne(n,""+W):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(o.hasOwnProperty(v)?W!=null&&v==="onScroll"&&$t("scroll",n):W!=null&&U(n,v,W,E))}switch(a){case"input":dt(n),I(n,c,!1);break;case"textarea":dt(n),X(n);break;case"option":c.value!=null&&n.setAttribute("value",""+_e(c.value));break;case"select":n.multiple=!!c.multiple,v=c.value,v!=null?st(n,!!c.multiple,v,!1):c.defaultValue!=null&&st(n,!!c.multiple,c.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=ll)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Un(i),null;case 6:if(n&&i.stateNode!=null)Nm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=cs(sa.current),cs(Bi.current),ml(i)){if(c=i.stateNode,a=i.memoizedProps,c[Oi]=i,(v=c.nodeValue!==a)&&(n=ri,n!==null))switch(n.tag){case 3:al(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&al(c.nodeValue,a,(n.mode&1)!==0)}v&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Oi]=i,i.stateNode=c}return Un(i),null;case 13:if(Kt(en),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Zt&&si!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Ip(),Ys(),i.flags|=98560,v=!1;else if(v=ml(i),c!==null&&c.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[Oi]=i}else Ys(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Un(i),v=!1}else bi!==null&&(md(bi),bi=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(en.current&1)!==0?pn===0&&(pn=3):xd())),i.updateQueue!==null&&(i.flags|=4),Un(i),null);case 4:return Zs(),rd(n,i),n===null&&Qo(i.stateNode.containerInfo),Un(i),null;case 10:return Lu(i.type._context),Un(i),null;case 17:return $n(i.type)&&ul(),Un(i),null;case 19:if(Kt(en),v=i.memoizedState,v===null)return Un(i),null;if(c=(i.flags&128)!==0,E=v.rendering,E===null)if(c)ua(v,!1);else{if(pn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(E=Sl(n),E!==null){for(i.flags|=128,ua(v,!1),c=E.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)v=a,n=c,v.flags&=14680066,E=v.alternate,E===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=E.childLanes,v.lanes=E.lanes,v.child=E.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=E.memoizedProps,v.memoizedState=E.memoizedState,v.updateQueue=E.updateQueue,v.type=E.type,n=E.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return qt(en,en.current&1|2),i.child}n=n.sibling}v.tail!==null&&Jt()>to&&(i.flags|=128,c=!0,ua(v,!1),i.lanes=4194304)}else{if(!c)if(n=Sl(E),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),ua(v,!0),v.tail===null&&v.tailMode==="hidden"&&!E.alternate&&!Zt)return Un(i),null}else 2*Jt()-v.renderingStartTime>to&&a!==1073741824&&(i.flags|=128,c=!0,ua(v,!1),i.lanes=4194304);v.isBackwards?(E.sibling=i.child,i.child=E):(a=v.last,a!==null?a.sibling=E:i.child=E,v.last=E)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=Jt(),i.sibling=null,a=en.current,qt(en,c?a&1|2:a&1),i):(Un(i),null);case 22:case 23:return vd(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(oi&1073741824)!==0&&(Un(i),i.subtreeFlags&6&&(i.flags|=8192)):Un(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function v_(n,i){switch(Tu(i),i.tag){case 1:return $n(i.type)&&ul(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Zs(),Kt(qn),Kt(Dn),Bu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return ku(i),null;case 13:if(Kt(en),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ys()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Kt(en),null;case 4:return Zs(),null;case 10:return Lu(i.type._context),null;case 22:case 23:return vd(),null;case 24:return null;default:return null}}var Pl=!1,Fn=!1,x_=typeof WeakSet=="function"?WeakSet:Set,Ke=null;function Js(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){rn(n,i,c)}else a.current=null}function sd(n,i,a){try{a()}catch(c){rn(n,i,c)}}var Lm=!1;function __(n,i){if(vu=Ka,n=up(),cu(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var m=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{a.nodeType,v.nodeType}catch{a=null;break e}var E=0,B=-1,W=-1,ue=0,we=0,Ce=n,Me=null;t:for(;;){for(var je;Ce!==a||m!==0&&Ce.nodeType!==3||(B=E+m),Ce!==v||c!==0&&Ce.nodeType!==3||(W=E+c),Ce.nodeType===3&&(E+=Ce.nodeValue.length),(je=Ce.firstChild)!==null;)Me=Ce,Ce=je;for(;;){if(Ce===n)break t;if(Me===a&&++ue===m&&(B=E),Me===v&&++we===c&&(W=E),(je=Ce.nextSibling)!==null)break;Ce=Me,Me=Ce.parentNode}Ce=je}a=B===-1||W===-1?null:{start:B,end:W}}else a=null}a=a||{start:0,end:0}}else a=null;for(xu={focusedElem:n,selectionRange:a},Ka=!1,Ke=i;Ke!==null;)if(i=Ke,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ke=n;else for(;Ke!==null;){i=Ke;try{var et=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(et!==null){var it=et.memoizedProps,ln=et.memoizedState,ie=i.stateNode,Y=ie.getSnapshotBeforeUpdate(i.elementType===i.type?it:wi(i.type,it),ln);ie.__reactInternalSnapshotBeforeUpdate=Y}break;case 3:var oe=i.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Le){rn(i,i.return,Le)}if(n=i.sibling,n!==null){n.return=i.return,Ke=n;break}Ke=i.return}return et=Lm,Lm=!1,et}function da(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var m=c=c.next;do{if((m.tag&n)===n){var v=m.destroy;m.destroy=void 0,v!==void 0&&sd(i,a,v)}m=m.next}while(m!==c)}}function Nl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function od(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Dm(n){var i=n.alternate;i!==null&&(n.alternate=null,Dm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Oi],delete i[ea],delete i[Mu],delete i[t_],delete i[n_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Im(n){return n.tag===5||n.tag===3||n.tag===4}function Um(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Im(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ad(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=ll));else if(c!==4&&(n=n.child,n!==null))for(ad(n,i,a),n=n.sibling;n!==null;)ad(n,i,a),n=n.sibling}function ld(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(ld(n,i,a),n=n.sibling;n!==null;)ld(n,i,a),n=n.sibling}var Rn=null,Ei=!1;function Ur(n,i,a){for(a=a.child;a!==null;)Fm(n,i,a),a=a.sibling}function Fm(n,i,a){if(Fe&&typeof Fe.onCommitFiberUnmount=="function")try{Fe.onCommitFiberUnmount(We,a)}catch{}switch(a.tag){case 5:Fn||Js(a,i);case 6:var c=Rn,m=Ei;Rn=null,Ur(n,i,a),Rn=c,Ei=m,Rn!==null&&(Ei?(n=Rn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Rn.removeChild(a.stateNode));break;case 18:Rn!==null&&(Ei?(n=Rn,a=a.stateNode,n.nodeType===8?Su(n.parentNode,a):n.nodeType===1&&Su(n,a),Go(n)):Su(Rn,a.stateNode));break;case 4:c=Rn,m=Ei,Rn=a.stateNode.containerInfo,Ei=!0,Ur(n,i,a),Rn=c,Ei=m;break;case 0:case 11:case 14:case 15:if(!Fn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){m=c=c.next;do{var v=m,E=v.destroy;v=v.tag,E!==void 0&&((v&2)!==0||(v&4)!==0)&&sd(a,i,E),m=m.next}while(m!==c)}Ur(n,i,a);break;case 1:if(!Fn&&(Js(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(B){rn(a,i,B)}Ur(n,i,a);break;case 21:Ur(n,i,a);break;case 22:a.mode&1?(Fn=(c=Fn)||a.memoizedState!==null,Ur(n,i,a),Fn=c):Ur(n,i,a);break;default:Ur(n,i,a)}}function km(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new x_),i.forEach(function(c){var m=C_.bind(null,n,c);a.has(c)||(a.add(c),c.then(m,m))})}}function Ti(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var m=a[c];try{var v=n,E=i,B=E;e:for(;B!==null;){switch(B.tag){case 5:Rn=B.stateNode,Ei=!1;break e;case 3:Rn=B.stateNode.containerInfo,Ei=!0;break e;case 4:Rn=B.stateNode.containerInfo,Ei=!0;break e}B=B.return}if(Rn===null)throw Error(t(160));Fm(v,E,m),Rn=null,Ei=!1;var W=m.alternate;W!==null&&(W.return=null),m.return=null}catch(ue){rn(m,i,ue)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Om(i,n),i=i.sibling}function Om(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ti(i,n),Vi(n),c&4){try{da(3,n,n.return),Nl(3,n)}catch(it){rn(n,n.return,it)}try{da(5,n,n.return)}catch(it){rn(n,n.return,it)}}break;case 1:Ti(i,n),Vi(n),c&512&&a!==null&&Js(a,a.return);break;case 5:if(Ti(i,n),Vi(n),c&512&&a!==null&&Js(a,a.return),n.flags&32){var m=n.stateNode;try{Ne(m,"")}catch(it){rn(n,n.return,it)}}if(c&4&&(m=n.stateNode,m!=null)){var v=n.memoizedProps,E=a!==null?a.memoizedProps:v,B=n.type,W=n.updateQueue;if(n.updateQueue=null,W!==null)try{B==="input"&&v.type==="radio"&&v.name!=null&&vt(m,v),Ue(B,E);var ue=Ue(B,v);for(E=0;E<W.length;E+=2){var we=W[E],Ce=W[E+1];we==="style"?ke(m,Ce):we==="dangerouslySetInnerHTML"?Ze(m,Ce):we==="children"?Ne(m,Ce):U(m,we,Ce,ue)}switch(B){case"input":ge(m,v);break;case"textarea":w(m,v);break;case"select":var Me=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!v.multiple;var je=v.value;je!=null?st(m,!!v.multiple,je,!1):Me!==!!v.multiple&&(v.defaultValue!=null?st(m,!!v.multiple,v.defaultValue,!0):st(m,!!v.multiple,v.multiple?[]:"",!1))}m[ea]=v}catch(it){rn(n,n.return,it)}}break;case 6:if(Ti(i,n),Vi(n),c&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,v=n.memoizedProps;try{m.nodeValue=v}catch(it){rn(n,n.return,it)}}break;case 3:if(Ti(i,n),Vi(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Go(i.containerInfo)}catch(it){rn(n,n.return,it)}break;case 4:Ti(i,n),Vi(n);break;case 13:Ti(i,n),Vi(n),m=n.child,m.flags&8192&&(v=m.memoizedState!==null,m.stateNode.isHidden=v,!v||m.alternate!==null&&m.alternate.memoizedState!==null||(dd=Jt())),c&4&&km(n);break;case 22:if(we=a!==null&&a.memoizedState!==null,n.mode&1?(Fn=(ue=Fn)||we,Ti(i,n),Fn=ue):Ti(i,n),Vi(n),c&8192){if(ue=n.memoizedState!==null,(n.stateNode.isHidden=ue)&&!we&&(n.mode&1)!==0)for(Ke=n,we=n.child;we!==null;){for(Ce=Ke=we;Ke!==null;){switch(Me=Ke,je=Me.child,Me.tag){case 0:case 11:case 14:case 15:da(4,Me,Me.return);break;case 1:Js(Me,Me.return);var et=Me.stateNode;if(typeof et.componentWillUnmount=="function"){c=Me,a=Me.return;try{i=c,et.props=i.memoizedProps,et.state=i.memoizedState,et.componentWillUnmount()}catch(it){rn(c,a,it)}}break;case 5:Js(Me,Me.return);break;case 22:if(Me.memoizedState!==null){Vm(Ce);continue}}je!==null?(je.return=Me,Ke=je):Vm(Ce)}we=we.sibling}e:for(we=null,Ce=n;;){if(Ce.tag===5){if(we===null){we=Ce;try{m=Ce.stateNode,ue?(v=m.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(B=Ce.stateNode,W=Ce.memoizedProps.style,E=W!=null&&W.hasOwnProperty("display")?W.display:null,B.style.display=Ae("display",E))}catch(it){rn(n,n.return,it)}}}else if(Ce.tag===6){if(we===null)try{Ce.stateNode.nodeValue=ue?"":Ce.memoizedProps}catch(it){rn(n,n.return,it)}}else if((Ce.tag!==22&&Ce.tag!==23||Ce.memoizedState===null||Ce===n)&&Ce.child!==null){Ce.child.return=Ce,Ce=Ce.child;continue}if(Ce===n)break e;for(;Ce.sibling===null;){if(Ce.return===null||Ce.return===n)break e;we===Ce&&(we=null),Ce=Ce.return}we===Ce&&(we=null),Ce.sibling.return=Ce.return,Ce=Ce.sibling}}break;case 19:Ti(i,n),Vi(n),c&4&&km(n);break;case 21:break;default:Ti(i,n),Vi(n)}}function Vi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Im(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var m=c.stateNode;c.flags&32&&(Ne(m,""),c.flags&=-33);var v=Um(n);ld(n,v,m);break;case 3:case 4:var E=c.stateNode.containerInfo,B=Um(n);ad(n,B,E);break;default:throw Error(t(161))}}catch(W){rn(n,n.return,W)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function y_(n,i,a){Ke=n,Bm(n)}function Bm(n,i,a){for(var c=(n.mode&1)!==0;Ke!==null;){var m=Ke,v=m.child;if(m.tag===22&&c){var E=m.memoizedState!==null||Pl;if(!E){var B=m.alternate,W=B!==null&&B.memoizedState!==null||Fn;B=Pl;var ue=Fn;if(Pl=E,(Fn=W)&&!ue)for(Ke=m;Ke!==null;)E=Ke,W=E.child,E.tag===22&&E.memoizedState!==null?Hm(m):W!==null?(W.return=E,Ke=W):Hm(m);for(;v!==null;)Ke=v,Bm(v),v=v.sibling;Ke=m,Pl=B,Fn=ue}zm(n)}else(m.subtreeFlags&8772)!==0&&v!==null?(v.return=m,Ke=v):zm(n)}}function zm(n){for(;Ke!==null;){var i=Ke;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Fn||Nl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Fn)if(a===null)c.componentDidMount();else{var m=i.elementType===i.type?a.memoizedProps:wi(i.type,a.memoizedProps);c.componentDidUpdate(m,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&Vp(i,v,c);break;case 3:var E=i.updateQueue;if(E!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Vp(i,E,a)}break;case 5:var B=i.stateNode;if(a===null&&i.flags&4){a=B;var W=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&a.focus();break;case"img":W.src&&(a.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ue=i.alternate;if(ue!==null){var we=ue.memoizedState;if(we!==null){var Ce=we.dehydrated;Ce!==null&&Go(Ce)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Fn||i.flags&512&&od(i)}catch(Me){rn(i,i.return,Me)}}if(i===n){Ke=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ke=a;break}Ke=i.return}}function Vm(n){for(;Ke!==null;){var i=Ke;if(i===n){Ke=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ke=a;break}Ke=i.return}}function Hm(n){for(;Ke!==null;){var i=Ke;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Nl(4,i)}catch(W){rn(i,a,W)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var m=i.return;try{c.componentDidMount()}catch(W){rn(i,m,W)}}var v=i.return;try{od(i)}catch(W){rn(i,v,W)}break;case 5:var E=i.return;try{od(i)}catch(W){rn(i,E,W)}}}catch(W){rn(i,i.return,W)}if(i===n){Ke=null;break}var B=i.sibling;if(B!==null){B.return=i.return,Ke=B;break}Ke=i.return}}var S_=Math.ceil,Ll=D.ReactCurrentDispatcher,cd=D.ReactCurrentOwner,mi=D.ReactCurrentBatchConfig,Ft=0,Mn=null,un=null,Pn=0,oi=0,eo=Pr(0),pn=0,fa=null,ds=0,Dl=0,ud=0,ha=null,Zn=null,dd=0,to=1/0,or=null,Il=!1,fd=null,Fr=null,Ul=!1,kr=null,Fl=0,pa=0,hd=null,kl=-1,Ol=0;function jn(){return(Ft&6)!==0?Jt():kl!==-1?kl:kl=Jt()}function Or(n){return(n.mode&1)===0?1:(Ft&2)!==0&&Pn!==0?Pn&-Pn:r_.transition!==null?(Ol===0&&(Ol=Ln()),Ol):(n=St,n!==0||(n=window.event,n=n===void 0?16:Wh(n.type)),n)}function Ai(n,i,a,c){if(50<pa)throw pa=0,hd=null,Error(t(185));fn(n,a,c),((Ft&2)===0||n!==Mn)&&(n===Mn&&((Ft&2)===0&&(Dl|=a),pn===4&&Br(n,Pn)),Qn(n,c),a===1&&Ft===0&&(i.mode&1)===0&&(to=Jt()+500,fl&&Lr()))}function Qn(n,i){var a=n.callbackNode;Vt(n,i);var c=kt(n,n===Mn?Pn:0);if(c===0)a!==null&&Ya(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&Ya(a),i===1)n.tag===0?i_(Wm.bind(null,n)):Rp(Wm.bind(null,n)),Jx(function(){(Ft&6)===0&&Lr()}),a=null;else{switch(Gn(c)){case 1:a=Z;break;case 4:a=de;break;case 16:a=ce;break;case 536870912:a=Be;break;default:a=ce}a=Qm(a,Gm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Gm(n,i){if(kl=-1,Ol=0,(Ft&6)!==0)throw Error(t(327));var a=n.callbackNode;if(no()&&n.callbackNode!==a)return null;var c=kt(n,n===Mn?Pn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Bl(n,c);else{i=c;var m=Ft;Ft|=2;var v=Xm();(Mn!==n||Pn!==i)&&(or=null,to=Jt()+500,hs(n,i));do try{w_();break}catch(B){jm(n,B)}while(!0);Nu(),Ll.current=v,Ft=m,un!==null?i=0:(Mn=null,Pn=0,i=pn)}if(i!==0){if(i===2&&(m=Dt(n),m!==0&&(c=m,i=pd(n,m))),i===1)throw a=fa,hs(n,0),Br(n,c),Qn(n,Jt()),a;if(i===6)Br(n,c);else{if(m=n.current.alternate,(c&30)===0&&!M_(m)&&(i=Bl(n,c),i===2&&(v=Dt(n),v!==0&&(c=v,i=pd(n,v))),i===1))throw a=fa,hs(n,0),Br(n,c),Qn(n,Jt()),a;switch(n.finishedWork=m,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:ps(n,Zn,or);break;case 3:if(Br(n,c),(c&130023424)===c&&(i=dd+500-Jt(),10<i)){if(kt(n,0)!==0)break;if(m=n.suspendedLanes,(m&c)!==c){jn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=yu(ps.bind(null,n,Zn,or),i);break}ps(n,Zn,or);break;case 4:if(Br(n,c),(c&4194240)===c)break;for(i=n.eventTimes,m=-1;0<c;){var E=31-Ye(c);v=1<<E,E=i[E],E>m&&(m=E),c&=~v}if(c=m,c=Jt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*S_(c/1960))-c,10<c){n.timeoutHandle=yu(ps.bind(null,n,Zn,or),c);break}ps(n,Zn,or);break;case 5:ps(n,Zn,or);break;default:throw Error(t(329))}}}return Qn(n,Jt()),n.callbackNode===a?Gm.bind(null,n):null}function pd(n,i){var a=ha;return n.current.memoizedState.isDehydrated&&(hs(n,i).flags|=256),n=Bl(n,i),n!==2&&(i=Zn,Zn=a,i!==null&&md(i)),n}function md(n){Zn===null?Zn=n:Zn.push.apply(Zn,n)}function M_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var m=a[c],v=m.getSnapshot;m=m.value;try{if(!Mi(v(),m))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Br(n,i){for(i&=~ud,i&=~Dl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Ye(i),c=1<<a;n[a]=-1,i&=~c}}function Wm(n){if((Ft&6)!==0)throw Error(t(327));no();var i=kt(n,0);if((i&1)===0)return Qn(n,Jt()),null;var a=Bl(n,i);if(n.tag!==0&&a===2){var c=Dt(n);c!==0&&(i=c,a=pd(n,c))}if(a===1)throw a=fa,hs(n,0),Br(n,i),Qn(n,Jt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,ps(n,Zn,or),Qn(n,Jt()),null}function gd(n,i){var a=Ft;Ft|=1;try{return n(i)}finally{Ft=a,Ft===0&&(to=Jt()+500,fl&&Lr())}}function fs(n){kr!==null&&kr.tag===0&&(Ft&6)===0&&no();var i=Ft;Ft|=1;var a=mi.transition,c=St;try{if(mi.transition=null,St=1,n)return n()}finally{St=c,mi.transition=a,Ft=i,(Ft&6)===0&&Lr()}}function vd(){oi=eo.current,Kt(eo)}function hs(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Qx(a)),un!==null)for(a=un.return;a!==null;){var c=a;switch(Tu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&ul();break;case 3:Zs(),Kt(qn),Kt(Dn),Bu();break;case 5:ku(c);break;case 4:Zs();break;case 13:Kt(en);break;case 19:Kt(en);break;case 10:Lu(c.type._context);break;case 22:case 23:vd()}a=a.return}if(Mn=n,un=n=zr(n.current,null),Pn=oi=i,pn=0,fa=null,ud=Dl=ds=0,Zn=ha=null,ls!==null){for(i=0;i<ls.length;i++)if(a=ls[i],c=a.interleaved,c!==null){a.interleaved=null;var m=c.next,v=a.pending;if(v!==null){var E=v.next;v.next=m,c.next=E}a.pending=c}ls=null}return n}function jm(n,i){do{var a=un;try{if(Nu(),Ml.current=Tl,bl){for(var c=tn.memoizedState;c!==null;){var m=c.queue;m!==null&&(m.pending=null),c=c.next}bl=!1}if(us=0,Sn=hn=tn=null,oa=!1,aa=0,cd.current=null,a===null||a.return===null){pn=1,fa=i,un=null;break}e:{var v=n,E=a.return,B=a,W=i;if(i=Pn,B.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var ue=W,we=B,Ce=we.tag;if((we.mode&1)===0&&(Ce===0||Ce===11||Ce===15)){var Me=we.alternate;Me?(we.updateQueue=Me.updateQueue,we.memoizedState=Me.memoizedState,we.lanes=Me.lanes):(we.updateQueue=null,we.memoizedState=null)}var je=gm(E);if(je!==null){je.flags&=-257,vm(je,E,B,v,i),je.mode&1&&mm(v,ue,i),i=je,W=ue;var et=i.updateQueue;if(et===null){var it=new Set;it.add(W),i.updateQueue=it}else et.add(W);break e}else{if((i&1)===0){mm(v,ue,i),xd();break e}W=Error(t(426))}}else if(Zt&&B.mode&1){var ln=gm(E);if(ln!==null){(ln.flags&65536)===0&&(ln.flags|=256),vm(ln,E,B,v,i),Ru(Qs(W,B));break e}}v=W=Qs(W,B),pn!==4&&(pn=2),ha===null?ha=[v]:ha.push(v),v=E;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var ie=hm(v,W,i);zp(v,ie);break e;case 1:B=W;var Y=v.type,oe=v.stateNode;if((v.flags&128)===0&&(typeof Y.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(Fr===null||!Fr.has(oe)))){v.flags|=65536,i&=-i,v.lanes|=i;var Le=pm(v,B,i);zp(v,Le);break e}}v=v.return}while(v!==null)}qm(a)}catch(rt){i=rt,un===a&&a!==null&&(un=a=a.return);continue}break}while(!0)}function Xm(){var n=Ll.current;return Ll.current=Tl,n===null?Tl:n}function xd(){(pn===0||pn===3||pn===2)&&(pn=4),Mn===null||(ds&268435455)===0&&(Dl&268435455)===0||Br(Mn,Pn)}function Bl(n,i){var a=Ft;Ft|=2;var c=Xm();(Mn!==n||Pn!==i)&&(or=null,hs(n,i));do try{b_();break}catch(m){jm(n,m)}while(!0);if(Nu(),Ft=a,Ll.current=c,un!==null)throw Error(t(261));return Mn=null,Pn=0,pn}function b_(){for(;un!==null;)Ym(un)}function w_(){for(;un!==null&&!$c();)Ym(un)}function Ym(n){var i=Zm(n.alternate,n,oi);n.memoizedProps=n.pendingProps,i===null?qm(n):un=i,cd.current=null}function qm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=g_(a,i,oi),a!==null){un=a;return}}else{if(a=v_(a,i),a!==null){a.flags&=32767,un=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{pn=6,un=null;return}}if(i=i.sibling,i!==null){un=i;return}un=i=n}while(i!==null);pn===0&&(pn=5)}function ps(n,i,a){var c=St,m=mi.transition;try{mi.transition=null,St=1,E_(n,i,a,c)}finally{mi.transition=m,St=c}return null}function E_(n,i,a,c){do no();while(kr!==null);if((Ft&6)!==0)throw Error(t(327));a=n.finishedWork;var m=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=a.lanes|a.childLanes;if(is(n,v),n===Mn&&(un=Mn=null,Pn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ul||(Ul=!0,Qm(ce,function(){return no(),null})),v=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||v){v=mi.transition,mi.transition=null;var E=St;St=1;var B=Ft;Ft|=4,cd.current=null,__(n,a),Om(a,n),jx(xu),Ka=!!vu,xu=vu=null,n.current=a,y_(a),Kc(),Ft=B,St=E,mi.transition=v}else n.current=a;if(Ul&&(Ul=!1,kr=n,Fl=m),v=n.pendingLanes,v===0&&(Fr=null),Qe(a.stateNode),Qn(n,Jt()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)m=i[a],c(m.value,{componentStack:m.stack,digest:m.digest});if(Il)throw Il=!1,n=fd,fd=null,n;return(Fl&1)!==0&&n.tag!==0&&no(),v=n.pendingLanes,(v&1)!==0?n===hd?pa++:(pa=0,hd=n):pa=0,Lr(),null}function no(){if(kr!==null){var n=Gn(Fl),i=mi.transition,a=St;try{if(mi.transition=null,St=16>n?16:n,kr===null)var c=!1;else{if(n=kr,kr=null,Fl=0,(Ft&6)!==0)throw Error(t(331));var m=Ft;for(Ft|=4,Ke=n.current;Ke!==null;){var v=Ke,E=v.child;if((Ke.flags&16)!==0){var B=v.deletions;if(B!==null){for(var W=0;W<B.length;W++){var ue=B[W];for(Ke=ue;Ke!==null;){var we=Ke;switch(we.tag){case 0:case 11:case 15:da(8,we,v)}var Ce=we.child;if(Ce!==null)Ce.return=we,Ke=Ce;else for(;Ke!==null;){we=Ke;var Me=we.sibling,je=we.return;if(Dm(we),we===ue){Ke=null;break}if(Me!==null){Me.return=je,Ke=Me;break}Ke=je}}}var et=v.alternate;if(et!==null){var it=et.child;if(it!==null){et.child=null;do{var ln=it.sibling;it.sibling=null,it=ln}while(it!==null)}}Ke=v}}if((v.subtreeFlags&2064)!==0&&E!==null)E.return=v,Ke=E;else e:for(;Ke!==null;){if(v=Ke,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:da(9,v,v.return)}var ie=v.sibling;if(ie!==null){ie.return=v.return,Ke=ie;break e}Ke=v.return}}var Y=n.current;for(Ke=Y;Ke!==null;){E=Ke;var oe=E.child;if((E.subtreeFlags&2064)!==0&&oe!==null)oe.return=E,Ke=oe;else e:for(E=Y;Ke!==null;){if(B=Ke,(B.flags&2048)!==0)try{switch(B.tag){case 0:case 11:case 15:Nl(9,B)}}catch(rt){rn(B,B.return,rt)}if(B===E){Ke=null;break e}var Le=B.sibling;if(Le!==null){Le.return=B.return,Ke=Le;break e}Ke=B.return}}if(Ft=m,Lr(),Fe&&typeof Fe.onPostCommitFiberRoot=="function")try{Fe.onPostCommitFiberRoot(We,n)}catch{}c=!0}return c}finally{St=a,mi.transition=i}}return!1}function $m(n,i,a){i=Qs(a,i),i=hm(n,i,1),n=Ir(n,i,1),i=jn(),n!==null&&(fn(n,1,i),Qn(n,i))}function rn(n,i,a){if(n.tag===3)$m(n,n,a);else for(;i!==null;){if(i.tag===3){$m(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Fr===null||!Fr.has(c))){n=Qs(a,n),n=pm(i,n,1),i=Ir(i,n,1),n=jn(),i!==null&&(fn(i,1,n),Qn(i,n));break}}i=i.return}}function T_(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=jn(),n.pingedLanes|=n.suspendedLanes&a,Mn===n&&(Pn&a)===a&&(pn===4||pn===3&&(Pn&130023424)===Pn&&500>Jt()-dd?hs(n,0):ud|=a),Qn(n,i)}function Km(n,i){i===0&&((n.mode&1)===0?i=1:(i=Yt,Yt<<=1,(Yt&130023424)===0&&(Yt=4194304)));var a=jn();n=ir(n,i),n!==null&&(fn(n,i,a),Qn(n,a))}function A_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Km(n,a)}function C_(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,m=n.memoizedState;m!==null&&(a=m.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Km(n,a)}var Zm;Zm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||qn.current)Kn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Kn=!1,m_(n,i,a);Kn=(n.flags&131072)!==0}else Kn=!1,Zt&&(i.flags&1048576)!==0&&Pp(i,pl,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Rl(n,i),n=i.pendingProps;var m=Ws(i,Dn.current);Ks(i,a),m=Hu(null,i,c,n,m,a);var v=Gu();return i.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,$n(c)?(v=!0,dl(i)):v=!1,i.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,Uu(i),m.updater=Al,i.stateNode=m,m._reactInternals=i,$u(i,c,n,a),i=Ju(null,i,c,!0,v,a)):(i.tag=0,Zt&&v&&Eu(i),Wn(null,i,m,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Rl(n,i),n=i.pendingProps,m=c._init,c=m(c._payload),i.type=c,m=i.tag=P_(c),n=wi(c,n),m){case 0:i=Qu(null,i,c,n,a);break e;case 1:i=bm(null,i,c,n,a);break e;case 11:i=xm(null,i,c,n,a);break e;case 14:i=_m(null,i,c,wi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:wi(c,m),Qu(n,i,c,m,a);case 1:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:wi(c,m),bm(n,i,c,m,a);case 3:e:{if(wm(i),n===null)throw Error(t(387));c=i.pendingProps,v=i.memoizedState,m=v.element,Bp(n,i),yl(i,c,null,a);var E=i.memoizedState;if(c=E.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){m=Qs(Error(t(423)),i),i=Em(n,i,c,a,m);break e}else if(c!==m){m=Qs(Error(t(424)),i),i=Em(n,i,c,a,m);break e}else for(si=Rr(i.stateNode.containerInfo.firstChild),ri=i,Zt=!0,bi=null,a=kp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ys(),c===m){i=sr(n,i,a);break e}Wn(n,i,c,a)}i=i.child}return i;case 5:return Hp(i),n===null&&Cu(i),c=i.type,m=i.pendingProps,v=n!==null?n.memoizedProps:null,E=m.children,_u(c,m)?E=null:v!==null&&_u(c,v)&&(i.flags|=32),Mm(n,i),Wn(n,i,E,a),i.child;case 6:return n===null&&Cu(i),null;case 13:return Tm(n,i,a);case 4:return Fu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=qs(i,null,c,a):Wn(n,i,c,a),i.child;case 11:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:wi(c,m),xm(n,i,c,m,a);case 7:return Wn(n,i,i.pendingProps,a),i.child;case 8:return Wn(n,i,i.pendingProps.children,a),i.child;case 12:return Wn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,m=i.pendingProps,v=i.memoizedProps,E=m.value,qt(vl,c._currentValue),c._currentValue=E,v!==null)if(Mi(v.value,E)){if(v.children===m.children&&!qn.current){i=sr(n,i,a);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var B=v.dependencies;if(B!==null){E=v.child;for(var W=B.firstContext;W!==null;){if(W.context===c){if(v.tag===1){W=rr(-1,a&-a),W.tag=2;var ue=v.updateQueue;if(ue!==null){ue=ue.shared;var we=ue.pending;we===null?W.next=W:(W.next=we.next,we.next=W),ue.pending=W}}v.lanes|=a,W=v.alternate,W!==null&&(W.lanes|=a),Du(v.return,a,i),B.lanes|=a;break}W=W.next}}else if(v.tag===10)E=v.type===i.type?null:v.child;else if(v.tag===18){if(E=v.return,E===null)throw Error(t(341));E.lanes|=a,B=E.alternate,B!==null&&(B.lanes|=a),Du(E,a,i),E=v.sibling}else E=v.child;if(E!==null)E.return=v;else for(E=v;E!==null;){if(E===i){E=null;break}if(v=E.sibling,v!==null){v.return=E.return,E=v;break}E=E.return}v=E}Wn(n,i,m.children,a),i=i.child}return i;case 9:return m=i.type,c=i.pendingProps.children,Ks(i,a),m=hi(m),c=c(m),i.flags|=1,Wn(n,i,c,a),i.child;case 14:return c=i.type,m=wi(c,i.pendingProps),m=wi(c.type,m),_m(n,i,c,m,a);case 15:return ym(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:wi(c,m),Rl(n,i),i.tag=1,$n(c)?(n=!0,dl(i)):n=!1,Ks(i,a),dm(i,c,m),$u(i,c,m,a),Ju(null,i,c,!0,n,a);case 19:return Cm(n,i,a);case 22:return Sm(n,i,a)}throw Error(t(156,i.tag))};function Qm(n,i){return Xa(n,i)}function R_(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gi(n,i,a,c){return new R_(n,i,a,c)}function _d(n){return n=n.prototype,!(!n||!n.isReactComponent)}function P_(n){if(typeof n=="function")return _d(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Q)return 11;if(n===ae)return 14}return 2}function zr(n,i){var a=n.alternate;return a===null?(a=gi(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function zl(n,i,a,c,m,v){var E=2;if(c=n,typeof n=="function")_d(n)&&(E=1);else if(typeof n=="string")E=5;else e:switch(n){case O:return ms(a.children,m,v,i);case H:E=8,m|=8;break;case T:return n=gi(12,a,i,m|2),n.elementType=T,n.lanes=v,n;case ee:return n=gi(13,a,i,m),n.elementType=ee,n.lanes=v,n;case he:return n=gi(19,a,i,m),n.elementType=he,n.lanes=v,n;case q:return Vl(a,m,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case P:E=10;break e;case G:E=9;break e;case Q:E=11;break e;case ae:E=14;break e;case $:E=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=gi(E,a,i,m),i.elementType=n,i.type=c,i.lanes=v,i}function ms(n,i,a,c){return n=gi(7,n,c,i),n.lanes=a,n}function Vl(n,i,a,c){return n=gi(22,n,c,i),n.elementType=q,n.lanes=a,n.stateNode={isHidden:!1},n}function yd(n,i,a){return n=gi(6,n,null,i),n.lanes=a,n}function Sd(n,i,a){return i=gi(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function N_(n,i,a,c,m){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Fi(0),this.expirationTimes=Fi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fi(0),this.identifierPrefix=c,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function Md(n,i,a,c,m,v,E,B,W){return n=new N_(n,i,a,B,W),i===1?(i=1,v===!0&&(i|=8)):i=0,v=gi(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Uu(v),n}function L_(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:R,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Jm(n){if(!n)return Nr;n=n._reactInternals;e:{if(ui(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if($n(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if($n(a))return Ap(n,a,i)}return i}function eg(n,i,a,c,m,v,E,B,W){return n=Md(a,c,!0,n,m,v,E,B,W),n.context=Jm(null),a=n.current,c=jn(),m=Or(a),v=rr(c,m),v.callback=i??null,Ir(a,v,m),n.current.lanes=m,fn(n,m,c),Qn(n,c),n}function Hl(n,i,a,c){var m=i.current,v=jn(),E=Or(m);return a=Jm(a),i.context===null?i.context=a:i.pendingContext=a,i=rr(v,E),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Ir(m,i,E),n!==null&&(Ai(n,m,E,v),_l(n,m,E)),E}function Gl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function tg(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function bd(n,i){tg(n,i),(n=n.alternate)&&tg(n,i)}function D_(){return null}var ng=typeof reportError=="function"?reportError:function(n){console.error(n)};function wd(n){this._internalRoot=n}Wl.prototype.render=wd.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Hl(n,i,null,null)},Wl.prototype.unmount=wd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;fs(function(){Hl(null,n,null,null)}),i[Ji]=null}};function Wl(n){this._internalRoot=n}Wl.prototype.unstable_scheduleHydration=function(n){if(n){var i=ki();n={blockedOn:null,target:n,priority:i};for(var a=0;a<Tr.length&&i!==0&&i<Tr[a].priority;a++);Tr.splice(a,0,n),a===0&&Hh(n)}};function Ed(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function jl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function ig(){}function I_(n,i,a,c,m){if(m){if(typeof c=="function"){var v=c;c=function(){var ue=Gl(E);v.call(ue)}}var E=eg(i,c,n,0,null,!1,!1,"",ig);return n._reactRootContainer=E,n[Ji]=E.current,Qo(n.nodeType===8?n.parentNode:n),fs(),E}for(;m=n.lastChild;)n.removeChild(m);if(typeof c=="function"){var B=c;c=function(){var ue=Gl(W);B.call(ue)}}var W=Md(n,0,!1,null,null,!1,!1,"",ig);return n._reactRootContainer=W,n[Ji]=W.current,Qo(n.nodeType===8?n.parentNode:n),fs(function(){Hl(i,W,a,c)}),W}function Xl(n,i,a,c,m){var v=a._reactRootContainer;if(v){var E=v;if(typeof m=="function"){var B=m;m=function(){var W=Gl(E);B.call(W)}}Hl(i,E,n,m)}else E=I_(a,i,n,m,c);return Gl(E)}_n=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=jt(i.pendingLanes);a!==0&&(Ht(i,a|1),Qn(i,Jt()),(Ft&6)===0&&(to=Jt()+500,Lr()))}break;case 13:fs(function(){var c=ir(n,1);if(c!==null){var m=jn();Ai(c,n,1,m)}}),bd(n,1)}},yn=function(n){if(n.tag===13){var i=ir(n,134217728);if(i!==null){var a=jn();Ai(i,n,134217728,a)}bd(n,134217728)}},Is=function(n){if(n.tag===13){var i=Or(n),a=ir(n,i);if(a!==null){var c=jn();Ai(a,n,i,c)}bd(n,i)}},ki=function(){return St},zh=function(n,i){var a=St;try{return St=n,i()}finally{St=a}},ze=function(n,i,a){switch(i){case"input":if(ge(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var m=cl(c);if(!m)throw Error(t(90));wt(c),ge(c,m)}}}break;case"textarea":w(n,a);break;case"select":i=a.value,i!=null&&st(n,!!a.multiple,i,!1)}},Je=gd,Mt=fs;var U_={usingClientEntryPoint:!1,Events:[ta,Hs,cl,le,be,gd]},ma={findFiberByHostInstance:rs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},F_={bundleType:ma.bundleType,version:ma.version,rendererPackageName:ma.rendererPackageName,rendererConfig:ma.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:D.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Oo(n),n===null?null:n.stateNode},findFiberByHostInstance:ma.findFiberByHostInstance||D_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Yl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yl.isDisabled&&Yl.supportsFiber)try{We=Yl.inject(F_),Fe=Yl}catch{}}return Jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=U_,Jn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ed(i))throw Error(t(200));return L_(n,i,null,a)},Jn.createRoot=function(n,i){if(!Ed(n))throw Error(t(299));var a=!1,c="",m=ng;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(m=i.onRecoverableError)),i=Md(n,1,!1,null,null,a,!1,c,m),n[Ji]=i.current,Qo(n.nodeType===8?n.parentNode:n),new wd(i)},Jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Oo(i),n=n===null?null:n.stateNode,n},Jn.flushSync=function(n){return fs(n)},Jn.hydrate=function(n,i,a){if(!jl(i))throw Error(t(200));return Xl(null,n,i,!0,a)},Jn.hydrateRoot=function(n,i,a){if(!Ed(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,m=!1,v="",E=ng;if(a!=null&&(a.unstable_strictMode===!0&&(m=!0),a.identifierPrefix!==void 0&&(v=a.identifierPrefix),a.onRecoverableError!==void 0&&(E=a.onRecoverableError)),i=eg(i,null,n,1,a??null,m,!1,v,E),n[Ji]=i.current,Qo(n),c)for(n=0;n<c.length;n++)a=c[n],m=a._getVersion,m=m(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,m]:i.mutableSourceEagerHydrationData.push(a,m);return new Wl(i)},Jn.render=function(n,i,a){if(!jl(i))throw Error(t(200));return Xl(null,n,i,!1,a)},Jn.unmountComponentAtNode=function(n){if(!jl(n))throw Error(t(40));return n._reactRootContainer?(fs(function(){Xl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ji]=null})}),!0):!1},Jn.unstable_batchedUpdates=gd,Jn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!jl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Xl(n,i,a,!1,c)},Jn.version="18.3.1-next-f1338f8080-20240426",Jn}var dg;function $0(){if(dg)return Cd.exports;dg=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Cd.exports=G_(),Cd.exports}var fg;function W_(){if(fg)return ql;fg=1;var s=$0();return ql.createRoot=s.createRoot,ql.hydrateRoot=s.hydrateRoot,ql}var j_=W_(),xe=Sh();const Oe=q0(xe);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Y_=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,r)=>r?r.toUpperCase():t.toLowerCase()),hg=s=>{const e=Y_(s);return e.charAt(0).toUpperCase()+e.slice(1)},K0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var q_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=xe.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...d},h)=>xe.createElement("svg",{ref:h,...q_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:K0("lucide",o),...d},[...u.map(([f,g])=>xe.createElement(f,g)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nn=(s,e)=>{const t=xe.forwardRef(({className:r,...o},l)=>xe.createElement($_,{ref:l,iconNode:e,className:K0(`lucide-${X_(hg(s))}`,`lucide-${s}`,r),...o}));return t.displayName=hg(s),t};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],Z0=nn("activity",K_);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Q0=nn("arrow-left",Z_);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],pg=nn("award",Q_);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],ey=nn("bell",J_);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],Nd=nn("bot",ty);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],mg=nn("calendar",ny);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],ry=nn("chevron-right",iy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],oy=nn("circle-help",sy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],ly=nn("globe",ay);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]],gg=nn("heart",cy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],dy=nn("house",uy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],hy=nn("loader-circle",fy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]],my=nn("log-out",py);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gy=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],vy=nn("mail",gy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],vg=nn("message-circle",xy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],Mh=nn("navigation",_y);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],J0=nn("plus",yy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],My=nn("send",Sy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],xg=nn("settings",by);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Ey=nn("shield",wy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ty=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Ay=nn("sparkles",Ty);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],ev=nn("user",Cy);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Cc=nn("x",Ry),tv=xe.createContext(void 0);function Py({children:s}){const[e,t]=xe.useState(()=>{const r=localStorage.getItem("language");if(r)return r;const o=navigator.language;return{"zh-CN":"zh-CN","zh-TW":"zh-TW","zh-MO":"zh-MO",en:"en",mn:"mn",ug:"ug",bo:"bo"}[o]||"zh-CN"});return xe.useEffect(()=>{localStorage.setItem("language",e)},[e]),A.jsx(tv.Provider,{value:{language:e,setLanguage:t},children:s})}function Fa(){const s=xe.useContext(tv);if(s===void 0)throw new Error("useLanguage must be used within a LanguageProvider");return s}const _g={"zh-CN":{appName:"医路通",appSubtitle:"您的智能健康伙伴",welcome:"欢迎回来",login:"登录",register:"注册",username:"用户名或邮箱",password:"密码",usernamePlaceholder:"请输入用户名或邮箱",passwordPlaceholder:"请输入密码",noAccount:"还没有账户？立即注册",hasAccount:"已有账户？直接登录",demoHint:"演示版本：输入任意用户名和密码即可登录",createAccount:"创建账户",startHealthJourney:"开始您的健康管理之旅",email:"邮箱",emailPlaceholder:"请输入邮箱地址",confirmPassword:"确认密码",confirmPasswordPlaceholder:"请再次输入密码",passwordMismatch:"密码不匹配，请重新输入",fillAllFields:"请填写所有必填字段",passwordTooShort:"密码长度至少为6位",registering:"注册中...",registrationFailed:"注册失败，请重试",healthStatus:"健康状态",todayEvaluation:"今日评估",healthScore:"健康评分",good:"良好",healthMessage:"您的健康状况良好，继续保持！",quickFunctions:"快捷功能",quickRoute:"快捷路线",aiConsult:"AI咨询",appointment:"机器人指引",healthRecords:"健康档案",healthTips:"健康小贴士",todayAdvice:"今日建议",drinkWater:"今天记得多喝水，保持身体水分",exercise:"每天运动30分钟，保持身体活力",sleep:"保持规律作息，早睡早起",goToHospitalNav:"前往医院导航",avoidCongestion:"查看最佳路线，避开拥堵",inHospitalNav:"院内导航",smartQa:"智能问答",onlineBooking:"机器人导航",viewRecords:"查看记录",settings:"设置",languageSettings:"语言设置",consultationCount:"咨询次数",usageDays:"使用天数",healthBadges:"健康徽章",healthProfile:"健康档案",appointmentRecords:"机器人导航记录",consultationHistory:"咨询历史",notifications:"消息通知",privacySettings:"隐私设置",accountSettings:"账号设置",helpCenter:"帮助中心",aboutUs:"关于我们",logout:"退出登录",version:"版本",routeNavigation:"路线导航",routePlanning:"路线规划完成",totalDistance:"总距离",estimatedTime:"预计时间",detailedRoute:"详细路线",startPoint:"起点",endPoint:"终点",waypoint:"经过点",addWaypoint:"添加经过点",remove:"移除",startPlanning:"开始规划路线",planningPrompt:"系统将为您规划医院内最快捷的行走路线，包括楼层切换和转弯指引。",view3DModel:"查看3D模型",dragToView:"拖拽查看不同角度，滚轮缩放",floor1F:"1F",floor2F:"2F",floor3F:"3F",floorB1:"B1",outpatientHall:"门诊大厅",registration:"挂号处",internalMedicine:"内科诊室",surgery:"外科诊室",pediatrics:"儿科诊室",paymentWindow:"缴费窗口",pharmacy:"药房",ctRoom:"CT室",xrayRoom:"X光室",laboratory:"化验室",ultrasound:"超声检查室",ecgRoom:"心电图室",home:"首页",profile:"我的"},en:{appName:"MediPath",appSubtitle:"Your Smart Health Companion",welcome:"Welcome Back",login:"Login",register:"Register",username:"Username or Email",password:"Password",usernamePlaceholder:"Please enter username or email",passwordPlaceholder:"Please enter password",noAccount:"No account? Register now",hasAccount:"Have account? Login directly",demoHint:"Demo: Enter any username and password to login",createAccount:"Create Account",startHealthJourney:"Start Your Health Management Journey",email:"Email",emailPlaceholder:"Please enter email address",confirmPassword:"Confirm Password",confirmPasswordPlaceholder:"Please enter password again",passwordMismatch:"Passwords do not match, please re-enter",fillAllFields:"Please fill in all required fields",passwordTooShort:"Password must be at least 6 characters",registering:"Registering...",registrationFailed:"Registration failed, please try again",healthStatus:"Health Status",todayEvaluation:"Today's Evaluation",healthScore:"Health Score",good:"Good",healthMessage:"Your health condition is good, keep it up!",quickFunctions:"Quick Functions",quickRoute:"Quick Route",aiConsult:"AI Consultation",appointment:"Robot Guide",healthRecords:"Health Records",healthTips:"Health Tips",todayAdvice:"Today's Advice",drinkWater:"Remember to drink more water today, stay hydrated",exercise:"Exercise 30 minutes daily to maintain vitality",sleep:"Maintain regular schedule, early to bed and early to rise",goToHospitalNav:"Go to Hospital Navigation",avoidCongestion:"View optimal routes and avoid congestion",inHospitalNav:"In-hospital Navigation",smartQa:"Smart Q&A",onlineBooking:"Robot Navigation",viewRecords:"View Records",settings:"Settings",languageSettings:"Language Settings",consultationCount:"Consultation Count",usageDays:"Usage Days",healthBadges:"Health Badges",healthProfile:"Health Profile",appointmentRecords:"Robot Navigation Records",consultationHistory:"Consultation History",notifications:"Notifications",privacySettings:"Privacy Settings",accountSettings:"Account Settings",helpCenter:"Help Center",aboutUs:"About Us",logout:"Logout",version:"Version",routeNavigation:"Route Navigation",routePlanning:"Route Planning Complete",totalDistance:"Total Distance",estimatedTime:"Estimated Time",detailedRoute:"Detailed Route",startPoint:"Start Point",endPoint:"End Point",waypoint:"Waypoint",addWaypoint:"Add Waypoint",remove:"Remove",startPlanning:"Start Planning Route",planningPrompt:"The system will plan the fastest walking route in the hospital, including floor changes and turn instructions.",view3DModel:"View 3D Model",dragToView:"Drag to view different angles, scroll to zoom",floor1F:"1F",floor2F:"2F",floor3F:"3F",floorB1:"B1",outpatientHall:"Outpatient Hall",registration:"Registration",internalMedicine:"Internal Medicine",surgery:"Surgery",pediatrics:"Pediatrics",paymentWindow:"Payment Window",pharmacy:"Pharmacy",ctRoom:"CT Room",xrayRoom:"X-ray Room",laboratory:"Laboratory",ultrasound:"Ultrasound",ecgRoom:"ECG Room",home:"Home",profile:"Profile"},"zh-TW":{appName:"醫路通",appSubtitle:"您的智能健康夥伴",welcome:"歡迎回來",login:"登入",register:"註冊"},"zh-MO":{appName:"醫路通",appSubtitle:"您的智能健康夥伴",welcome:"歡迎回來",login:"登入",register:"註冊"},mn:{appName:"Эмнэлгийн зам",appSubtitle:"Таны ухаалаг эрүүл мэндийн туслагч",welcome:"Тавтай морил",login:"Нэвтрэх",register:"Бүртгүүлэх"},ug:{appName:"دوختور يولى",appSubtitle:"سىزنىڭ ئەقىللىق ساغلام تۈرى شېرىكى",welcome:"قايتىپ كەلدىڭىز",login:"تىزىملىتىش",register:"خەتلىك"},bo:{appName:"གསོ་རིག་ལམ་",appSubtitle:"ཁྱེད་ཀྱི་བློ་ཁོངས་ཅན་གྱི་གསོ་བའི་གྲོགས་པོ་",welcome:"ཕྱིར་ལོན་བཀྲ་ཤིས་",login:"ནང་དུ་ཞུགས་པ་",register:"ཐོ་འགོད་"}};function pt(s,e="zh-CN"){return(_g[e]||_g["zh-CN"])[s]||s}function Ny({currentPage:s,onNavigate:e}){const{language:t}=Fa(),r=[{id:"home",label:"导航",icon:Mh},{id:"consult",label:pt("aiConsult",t),icon:dy},{id:"profile",label:pt("profile",t),icon:ev}];return A.jsx("div",{className:"fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200/80",children:A.jsx("div",{className:"grid grid-cols-3 gap-3 p-2",children:r.map(o=>{const l=o.icon,u=s===o.id;return A.jsxs("button",{onClick:()=>e(o.id),className:`flex flex-col items-center justify-center py-3.5 px-2 transition-all duration-400 ease-in-out min-w-0 ${u?"text-white bg-gradient-to-br from-sky-500 to-blue-600":"text-slate-500 hover:text-slate-700 hover:bg-slate-50"}`,children:[A.jsx(l,{className:"w-5 h-5 mb-1"}),A.jsx("span",{className:"text-xs font-medium truncate",children:o.label})]},o.id)})})})}function yg(s,e){if(typeof s=="function")return s(e);s!=null&&(s.current=e)}function Ly(...s){return e=>{let t=!1;const r=s.map(o=>{const l=yg(o,e);return!t&&typeof l=="function"&&(t=!0),l});if(t)return()=>{for(let o=0;o<r.length;o++){const l=r[o];typeof l=="function"?l():yg(s[o],null)}}}}var bh=xe.forwardRef((s,e)=>{const{children:t,...r}=s,o=xe.Children.toArray(t),l=o.find(Iy);if(l){const u=l.props.children,d=o.map(h=>h===l?xe.Children.count(u)>1?xe.Children.only(null):xe.isValidElement(u)?u.props.children:null:h);return A.jsx(yf,{...r,ref:e,children:xe.isValidElement(u)?xe.cloneElement(u,void 0,d):null})}return A.jsx(yf,{...r,ref:e,children:t})});bh.displayName="Slot";var yf=xe.forwardRef((s,e)=>{const{children:t,...r}=s;if(xe.isValidElement(t)){const o=Fy(t),l=Uy(r,t.props);return t.type!==xe.Fragment&&(l.ref=e?Ly(e,o):o),xe.cloneElement(t,l)}return xe.Children.count(t)>1?xe.Children.only(null):null});yf.displayName="SlotClone";var Dy=({children:s})=>A.jsx(A.Fragment,{children:s});function Iy(s){return xe.isValidElement(s)&&s.type===Dy}function Uy(s,e){const t={...e};for(const r in e){const o=s[r],l=e[r];/^on[A-Z]/.test(r)?o&&l?t[r]=(...d)=>{l(...d),o(...d)}:o&&(t[r]=o):r==="style"?t[r]={...o,...l}:r==="className"&&(t[r]=[o,l].filter(Boolean).join(" "))}return{...s,...t}}function Fy(s){var r,o;let e=(r=Object.getOwnPropertyDescriptor(s.props,"ref"))==null?void 0:r.get,t=e&&"isReactWarning"in e&&e.isReactWarning;return t?s.ref:(e=(o=Object.getOwnPropertyDescriptor(s,"ref"))==null?void 0:o.get,t=e&&"isReactWarning"in e&&e.isReactWarning,t?s.props.ref:s.props.ref||s.ref)}function nv(s){var e,t,r="";if(typeof s=="string"||typeof s=="number")r+=s;else if(typeof s=="object")if(Array.isArray(s)){var o=s.length;for(e=0;e<o;e++)s[e]&&(t=nv(s[e]))&&(r&&(r+=" "),r+=t)}else for(t in s)s[t]&&(r&&(r+=" "),r+=t);return r}function iv(){for(var s,e,t=0,r="",o=arguments.length;t<o;t++)(s=arguments[t])&&(e=nv(s))&&(r&&(r+=" "),r+=e);return r}const Sg=s=>typeof s=="boolean"?`${s}`:s===0?"0":s,Mg=iv,ky=(s,e)=>t=>{var r;if((e==null?void 0:e.variants)==null)return Mg(s,t==null?void 0:t.class,t==null?void 0:t.className);const{variants:o,defaultVariants:l}=e,u=Object.keys(o).map(f=>{const g=t==null?void 0:t[f],p=l==null?void 0:l[f];if(g===null)return null;const x=Sg(g)||Sg(p);return o[f][x]}),d=t&&Object.entries(t).reduce((f,g)=>{let[p,x]=g;return x===void 0||(f[p]=x),f},{}),h=e==null||(r=e.compoundVariants)===null||r===void 0?void 0:r.reduce((f,g)=>{let{class:p,className:x,...S}=g;return Object.entries(S).every(M=>{let[b,y]=M;return Array.isArray(y)?y.includes({...l,...d}[b]):{...l,...d}[b]===y})?[...f,p,x]:f},[]);return Mg(s,u,h,t==null?void 0:t.class,t==null?void 0:t.className)},wh="-",Oy=s=>{const e=zy(s),{conflictingClassGroups:t,conflictingClassGroupModifiers:r}=s;return{getClassGroupId:u=>{const d=u.split(wh);return d[0]===""&&d.length!==1&&d.shift(),rv(d,e)||By(u)},getConflictingClassGroupIds:(u,d)=>{const h=t[u]||[];return d&&r[u]?[...h,...r[u]]:h}}},rv=(s,e)=>{var u;if(s.length===0)return e.classGroupId;const t=s[0],r=e.nextPart.get(t),o=r?rv(s.slice(1),r):void 0;if(o)return o;if(e.validators.length===0)return;const l=s.join(wh);return(u=e.validators.find(({validator:d})=>d(l)))==null?void 0:u.classGroupId},bg=/^\[(.+)\]$/,By=s=>{if(bg.test(s)){const e=bg.exec(s)[1],t=e==null?void 0:e.substring(0,e.indexOf(":"));if(t)return"arbitrary.."+t}},zy=s=>{const{theme:e,classGroups:t}=s,r={nextPart:new Map,validators:[]};for(const o in t)Sf(t[o],r,o,e);return r},Sf=(s,e,t,r)=>{s.forEach(o=>{if(typeof o=="string"){const l=o===""?e:wg(e,o);l.classGroupId=t;return}if(typeof o=="function"){if(Vy(o)){Sf(o(r),e,t,r);return}e.validators.push({validator:o,classGroupId:t});return}Object.entries(o).forEach(([l,u])=>{Sf(u,wg(e,l),t,r)})})},wg=(s,e)=>{let t=s;return e.split(wh).forEach(r=>{t.nextPart.has(r)||t.nextPart.set(r,{nextPart:new Map,validators:[]}),t=t.nextPart.get(r)}),t},Vy=s=>s.isThemeGetter,Hy=s=>{if(s<1)return{get:()=>{},set:()=>{}};let e=0,t=new Map,r=new Map;const o=(l,u)=>{t.set(l,u),e++,e>s&&(e=0,r=t,t=new Map)};return{get(l){let u=t.get(l);if(u!==void 0)return u;if((u=r.get(l))!==void 0)return o(l,u),u},set(l,u){t.has(l)?t.set(l,u):o(l,u)}}},Mf="!",bf=":",Gy=bf.length,Wy=s=>{const{prefix:e,experimentalParseClassName:t}=s;let r=o=>{const l=[];let u=0,d=0,h=0,f;for(let M=0;M<o.length;M++){let b=o[M];if(u===0&&d===0){if(b===bf){l.push(o.slice(h,M)),h=M+Gy;continue}if(b==="/"){f=M;continue}}b==="["?u++:b==="]"?u--:b==="("?d++:b===")"&&d--}const g=l.length===0?o:o.substring(h),p=jy(g),x=p!==g,S=f&&f>h?f-h:void 0;return{modifiers:l,hasImportantModifier:x,baseClassName:p,maybePostfixModifierPosition:S}};if(e){const o=e+bf,l=r;r=u=>u.startsWith(o)?l(u.substring(o.length)):{isExternal:!0,modifiers:[],hasImportantModifier:!1,baseClassName:u,maybePostfixModifierPosition:void 0}}if(t){const o=r;r=l=>t({className:l,parseClassName:o})}return r},jy=s=>s.endsWith(Mf)?s.substring(0,s.length-1):s.startsWith(Mf)?s.substring(1):s,Xy=s=>{const e=Object.fromEntries(s.orderSensitiveModifiers.map(r=>[r,!0]));return r=>{if(r.length<=1)return r;const o=[];let l=[];return r.forEach(u=>{u[0]==="["||e[u]?(o.push(...l.sort(),u),l=[]):l.push(u)}),o.push(...l.sort()),o}},Yy=s=>({cache:Hy(s.cacheSize),parseClassName:Wy(s),sortModifiers:Xy(s),...Oy(s)}),qy=/\s+/,$y=(s,e)=>{const{parseClassName:t,getClassGroupId:r,getConflictingClassGroupIds:o,sortModifiers:l}=e,u=[],d=s.trim().split(qy);let h="";for(let f=d.length-1;f>=0;f-=1){const g=d[f],{isExternal:p,modifiers:x,hasImportantModifier:S,baseClassName:M,maybePostfixModifierPosition:b}=t(g);if(p){h=g+(h.length>0?" "+h:h);continue}let y=!!b,_=r(y?M.substring(0,b):M);if(!_){if(!y){h=g+(h.length>0?" "+h:h);continue}if(_=r(M),!_){h=g+(h.length>0?" "+h:h);continue}y=!1}const L=l(x).join(":"),U=S?L+Mf:L,D=U+_;if(u.includes(D))continue;u.push(D);const k=o(_,y);for(let R=0;R<k.length;++R){const O=k[R];u.push(U+O)}h=g+(h.length>0?" "+h:h)}return h};function Ky(){let s=0,e,t,r="";for(;s<arguments.length;)(e=arguments[s++])&&(t=sv(e))&&(r&&(r+=" "),r+=t);return r}const sv=s=>{if(typeof s=="string")return s;let e,t="";for(let r=0;r<s.length;r++)s[r]&&(e=sv(s[r]))&&(t&&(t+=" "),t+=e);return t};function Zy(s,...e){let t,r,o,l=u;function u(h){const f=e.reduce((g,p)=>p(g),s());return t=Yy(f),r=t.cache.get,o=t.cache.set,l=d,d(h)}function d(h){const f=r(h);if(f)return f;const g=$y(h,t);return o(h,g),g}return function(){return l(Ky.apply(null,arguments))}}const mn=s=>{const e=t=>t[s]||[];return e.isThemeGetter=!0,e},ov=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,av=/^\((?:(\w[\w-]*):)?(.+)\)$/i,Qy=/^\d+\/\d+$/,Jy=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,eS=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,tS=/^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,nS=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,iS=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,io=s=>Qy.test(s),Ct=s=>!!s&&!Number.isNaN(Number(s)),Hr=s=>!!s&&Number.isInteger(Number(s)),Ld=s=>s.endsWith("%")&&Ct(s.slice(0,-1)),ar=s=>Jy.test(s),rS=()=>!0,sS=s=>eS.test(s)&&!tS.test(s),lv=()=>!1,oS=s=>nS.test(s),aS=s=>iS.test(s),lS=s=>!tt(s)&&!nt(s),cS=s=>No(s,dv,lv),tt=s=>ov.test(s),gs=s=>No(s,fv,sS),Dd=s=>No(s,pS,Ct),Eg=s=>No(s,cv,lv),uS=s=>No(s,uv,aS),$l=s=>No(s,hv,oS),nt=s=>av.test(s),va=s=>Lo(s,fv),dS=s=>Lo(s,mS),Tg=s=>Lo(s,cv),fS=s=>Lo(s,dv),hS=s=>Lo(s,uv),Kl=s=>Lo(s,hv,!0),No=(s,e,t)=>{const r=ov.exec(s);return r?r[1]?e(r[1]):t(r[2]):!1},Lo=(s,e,t=!1)=>{const r=av.exec(s);return r?r[1]?e(r[1]):t:!1},cv=s=>s==="position"||s==="percentage",uv=s=>s==="image"||s==="url",dv=s=>s==="length"||s==="size"||s==="bg-size",fv=s=>s==="length",pS=s=>s==="number",mS=s=>s==="family-name",hv=s=>s==="shadow",gS=()=>{const s=mn("color"),e=mn("font"),t=mn("text"),r=mn("font-weight"),o=mn("tracking"),l=mn("leading"),u=mn("breakpoint"),d=mn("container"),h=mn("spacing"),f=mn("radius"),g=mn("shadow"),p=mn("inset-shadow"),x=mn("text-shadow"),S=mn("drop-shadow"),M=mn("blur"),b=mn("perspective"),y=mn("aspect"),_=mn("ease"),L=mn("animate"),U=()=>["auto","avoid","all","avoid-page","page","left","right","column"],D=()=>["center","top","bottom","left","right","top-left","left-top","top-right","right-top","bottom-right","right-bottom","bottom-left","left-bottom"],k=()=>[...D(),nt,tt],R=()=>["auto","hidden","clip","visible","scroll"],O=()=>["auto","contain","none"],H=()=>[nt,tt,h],T=()=>[io,"full","auto",...H()],P=()=>[Hr,"none","subgrid",nt,tt],G=()=>["auto",{span:["full",Hr,nt,tt]},Hr,nt,tt],Q=()=>[Hr,"auto",nt,tt],ee=()=>["auto","min","max","fr",nt,tt],he=()=>["start","end","center","between","around","evenly","stretch","baseline","center-safe","end-safe"],ae=()=>["start","end","center","stretch","center-safe","end-safe"],$=()=>["auto",...H()],q=()=>[io,"auto","full","dvw","dvh","lvw","lvh","svw","svh","min","max","fit",...H()],V=()=>[s,nt,tt],fe=()=>[...D(),Tg,Eg,{position:[nt,tt]}],se=()=>["no-repeat",{repeat:["","x","y","space","round"]}],F=()=>["auto","cover","contain",fS,cS,{size:[nt,tt]}],z=()=>[Ld,va,gs],ne=()=>["","none","full",f,nt,tt],ve=()=>["",Ct,va,gs],Se=()=>["solid","dashed","dotted","double"],K=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],te=()=>[Ct,Ld,Tg,Eg],_e=()=>["","none",M,nt,tt],Ie=()=>["none",Ct,nt,tt],Pe=()=>["none",Ct,nt,tt],dt=()=>[Ct,nt,tt],wt=()=>[io,"full",...H()];return{cacheSize:500,theme:{animate:["spin","ping","pulse","bounce"],aspect:["video"],blur:[ar],breakpoint:[ar],color:[rS],container:[ar],"drop-shadow":[ar],ease:["in","out","in-out"],font:[lS],"font-weight":["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"],"inset-shadow":[ar],leading:["none","tight","snug","normal","relaxed","loose"],perspective:["dramatic","near","normal","midrange","distant","none"],radius:[ar],shadow:[ar],spacing:["px",Ct],text:[ar],"text-shadow":[ar],tracking:["tighter","tight","normal","wide","wider","widest"]},classGroups:{aspect:[{aspect:["auto","square",io,tt,nt,y]}],container:["container"],columns:[{columns:[Ct,tt,nt,d]}],"break-after":[{"break-after":U()}],"break-before":[{"break-before":U()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],sr:["sr-only","not-sr-only"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:k()}],overflow:[{overflow:R()}],"overflow-x":[{"overflow-x":R()}],"overflow-y":[{"overflow-y":R()}],overscroll:[{overscroll:O()}],"overscroll-x":[{"overscroll-x":O()}],"overscroll-y":[{"overscroll-y":O()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:T()}],"inset-x":[{"inset-x":T()}],"inset-y":[{"inset-y":T()}],start:[{start:T()}],end:[{end:T()}],top:[{top:T()}],right:[{right:T()}],bottom:[{bottom:T()}],left:[{left:T()}],visibility:["visible","invisible","collapse"],z:[{z:[Hr,"auto",nt,tt]}],basis:[{basis:[io,"full","auto",d,...H()]}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["nowrap","wrap","wrap-reverse"]}],flex:[{flex:[Ct,io,"auto","initial","none",tt]}],grow:[{grow:["",Ct,nt,tt]}],shrink:[{shrink:["",Ct,nt,tt]}],order:[{order:[Hr,"first","last","none",nt,tt]}],"grid-cols":[{"grid-cols":P()}],"col-start-end":[{col:G()}],"col-start":[{"col-start":Q()}],"col-end":[{"col-end":Q()}],"grid-rows":[{"grid-rows":P()}],"row-start-end":[{row:G()}],"row-start":[{"row-start":Q()}],"row-end":[{"row-end":Q()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":ee()}],"auto-rows":[{"auto-rows":ee()}],gap:[{gap:H()}],"gap-x":[{"gap-x":H()}],"gap-y":[{"gap-y":H()}],"justify-content":[{justify:[...he(),"normal"]}],"justify-items":[{"justify-items":[...ae(),"normal"]}],"justify-self":[{"justify-self":["auto",...ae()]}],"align-content":[{content:["normal",...he()]}],"align-items":[{items:[...ae(),{baseline:["","last"]}]}],"align-self":[{self:["auto",...ae(),{baseline:["","last"]}]}],"place-content":[{"place-content":he()}],"place-items":[{"place-items":[...ae(),"baseline"]}],"place-self":[{"place-self":["auto",...ae()]}],p:[{p:H()}],px:[{px:H()}],py:[{py:H()}],ps:[{ps:H()}],pe:[{pe:H()}],pt:[{pt:H()}],pr:[{pr:H()}],pb:[{pb:H()}],pl:[{pl:H()}],m:[{m:$()}],mx:[{mx:$()}],my:[{my:$()}],ms:[{ms:$()}],me:[{me:$()}],mt:[{mt:$()}],mr:[{mr:$()}],mb:[{mb:$()}],ml:[{ml:$()}],"space-x":[{"space-x":H()}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":H()}],"space-y-reverse":["space-y-reverse"],size:[{size:q()}],w:[{w:[d,"screen",...q()]}],"min-w":[{"min-w":[d,"screen","none",...q()]}],"max-w":[{"max-w":[d,"screen","none","prose",{screen:[u]},...q()]}],h:[{h:["screen",...q()]}],"min-h":[{"min-h":["screen","none",...q()]}],"max-h":[{"max-h":["screen",...q()]}],"font-size":[{text:["base",t,va,gs]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:[r,nt,Dd]}],"font-stretch":[{"font-stretch":["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded",Ld,tt]}],"font-family":[{font:[dS,tt,e]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:[o,nt,tt]}],"line-clamp":[{"line-clamp":[Ct,"none",nt,Dd]}],leading:[{leading:[l,...H()]}],"list-image":[{"list-image":["none",nt,tt]}],"list-style-position":[{list:["inside","outside"]}],"list-style-type":[{list:["disc","decimal","none",nt,tt]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"placeholder-color":[{placeholder:V()}],"text-color":[{text:V()}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...Se(),"wavy"]}],"text-decoration-thickness":[{decoration:[Ct,"from-font","auto",nt,gs]}],"text-decoration-color":[{decoration:V()}],"underline-offset":[{"underline-offset":[Ct,"auto",nt,tt]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:H()}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",nt,tt]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],wrap:[{wrap:["break-word","anywhere","normal"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",nt,tt]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:fe()}],"bg-repeat":[{bg:se()}],"bg-size":[{bg:F()}],"bg-image":[{bg:["none",{linear:[{to:["t","tr","r","br","b","bl","l","tl"]},Hr,nt,tt],radial:["",nt,tt],conic:[Hr,nt,tt]},hS,uS]}],"bg-color":[{bg:V()}],"gradient-from-pos":[{from:z()}],"gradient-via-pos":[{via:z()}],"gradient-to-pos":[{to:z()}],"gradient-from":[{from:V()}],"gradient-via":[{via:V()}],"gradient-to":[{to:V()}],rounded:[{rounded:ne()}],"rounded-s":[{"rounded-s":ne()}],"rounded-e":[{"rounded-e":ne()}],"rounded-t":[{"rounded-t":ne()}],"rounded-r":[{"rounded-r":ne()}],"rounded-b":[{"rounded-b":ne()}],"rounded-l":[{"rounded-l":ne()}],"rounded-ss":[{"rounded-ss":ne()}],"rounded-se":[{"rounded-se":ne()}],"rounded-ee":[{"rounded-ee":ne()}],"rounded-es":[{"rounded-es":ne()}],"rounded-tl":[{"rounded-tl":ne()}],"rounded-tr":[{"rounded-tr":ne()}],"rounded-br":[{"rounded-br":ne()}],"rounded-bl":[{"rounded-bl":ne()}],"border-w":[{border:ve()}],"border-w-x":[{"border-x":ve()}],"border-w-y":[{"border-y":ve()}],"border-w-s":[{"border-s":ve()}],"border-w-e":[{"border-e":ve()}],"border-w-t":[{"border-t":ve()}],"border-w-r":[{"border-r":ve()}],"border-w-b":[{"border-b":ve()}],"border-w-l":[{"border-l":ve()}],"divide-x":[{"divide-x":ve()}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":ve()}],"divide-y-reverse":["divide-y-reverse"],"border-style":[{border:[...Se(),"hidden","none"]}],"divide-style":[{divide:[...Se(),"hidden","none"]}],"border-color":[{border:V()}],"border-color-x":[{"border-x":V()}],"border-color-y":[{"border-y":V()}],"border-color-s":[{"border-s":V()}],"border-color-e":[{"border-e":V()}],"border-color-t":[{"border-t":V()}],"border-color-r":[{"border-r":V()}],"border-color-b":[{"border-b":V()}],"border-color-l":[{"border-l":V()}],"divide-color":[{divide:V()}],"outline-style":[{outline:[...Se(),"none","hidden"]}],"outline-offset":[{"outline-offset":[Ct,nt,tt]}],"outline-w":[{outline:["",Ct,va,gs]}],"outline-color":[{outline:V()}],shadow:[{shadow:["","none",g,Kl,$l]}],"shadow-color":[{shadow:V()}],"inset-shadow":[{"inset-shadow":["none",p,Kl,$l]}],"inset-shadow-color":[{"inset-shadow":V()}],"ring-w":[{ring:ve()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:V()}],"ring-offset-w":[{"ring-offset":[Ct,gs]}],"ring-offset-color":[{"ring-offset":V()}],"inset-ring-w":[{"inset-ring":ve()}],"inset-ring-color":[{"inset-ring":V()}],"text-shadow":[{"text-shadow":["none",x,Kl,$l]}],"text-shadow-color":[{"text-shadow":V()}],opacity:[{opacity:[Ct,nt,tt]}],"mix-blend":[{"mix-blend":[...K(),"plus-darker","plus-lighter"]}],"bg-blend":[{"bg-blend":K()}],"mask-clip":[{"mask-clip":["border","padding","content","fill","stroke","view"]},"mask-no-clip"],"mask-composite":[{mask:["add","subtract","intersect","exclude"]}],"mask-image-linear-pos":[{"mask-linear":[Ct]}],"mask-image-linear-from-pos":[{"mask-linear-from":te()}],"mask-image-linear-to-pos":[{"mask-linear-to":te()}],"mask-image-linear-from-color":[{"mask-linear-from":V()}],"mask-image-linear-to-color":[{"mask-linear-to":V()}],"mask-image-t-from-pos":[{"mask-t-from":te()}],"mask-image-t-to-pos":[{"mask-t-to":te()}],"mask-image-t-from-color":[{"mask-t-from":V()}],"mask-image-t-to-color":[{"mask-t-to":V()}],"mask-image-r-from-pos":[{"mask-r-from":te()}],"mask-image-r-to-pos":[{"mask-r-to":te()}],"mask-image-r-from-color":[{"mask-r-from":V()}],"mask-image-r-to-color":[{"mask-r-to":V()}],"mask-image-b-from-pos":[{"mask-b-from":te()}],"mask-image-b-to-pos":[{"mask-b-to":te()}],"mask-image-b-from-color":[{"mask-b-from":V()}],"mask-image-b-to-color":[{"mask-b-to":V()}],"mask-image-l-from-pos":[{"mask-l-from":te()}],"mask-image-l-to-pos":[{"mask-l-to":te()}],"mask-image-l-from-color":[{"mask-l-from":V()}],"mask-image-l-to-color":[{"mask-l-to":V()}],"mask-image-x-from-pos":[{"mask-x-from":te()}],"mask-image-x-to-pos":[{"mask-x-to":te()}],"mask-image-x-from-color":[{"mask-x-from":V()}],"mask-image-x-to-color":[{"mask-x-to":V()}],"mask-image-y-from-pos":[{"mask-y-from":te()}],"mask-image-y-to-pos":[{"mask-y-to":te()}],"mask-image-y-from-color":[{"mask-y-from":V()}],"mask-image-y-to-color":[{"mask-y-to":V()}],"mask-image-radial":[{"mask-radial":[nt,tt]}],"mask-image-radial-from-pos":[{"mask-radial-from":te()}],"mask-image-radial-to-pos":[{"mask-radial-to":te()}],"mask-image-radial-from-color":[{"mask-radial-from":V()}],"mask-image-radial-to-color":[{"mask-radial-to":V()}],"mask-image-radial-shape":[{"mask-radial":["circle","ellipse"]}],"mask-image-radial-size":[{"mask-radial":[{closest:["side","corner"],farthest:["side","corner"]}]}],"mask-image-radial-pos":[{"mask-radial-at":D()}],"mask-image-conic-pos":[{"mask-conic":[Ct]}],"mask-image-conic-from-pos":[{"mask-conic-from":te()}],"mask-image-conic-to-pos":[{"mask-conic-to":te()}],"mask-image-conic-from-color":[{"mask-conic-from":V()}],"mask-image-conic-to-color":[{"mask-conic-to":V()}],"mask-mode":[{mask:["alpha","luminance","match"]}],"mask-origin":[{"mask-origin":["border","padding","content","fill","stroke","view"]}],"mask-position":[{mask:fe()}],"mask-repeat":[{mask:se()}],"mask-size":[{mask:F()}],"mask-type":[{"mask-type":["alpha","luminance"]}],"mask-image":[{mask:["none",nt,tt]}],filter:[{filter:["","none",nt,tt]}],blur:[{blur:_e()}],brightness:[{brightness:[Ct,nt,tt]}],contrast:[{contrast:[Ct,nt,tt]}],"drop-shadow":[{"drop-shadow":["","none",S,Kl,$l]}],"drop-shadow-color":[{"drop-shadow":V()}],grayscale:[{grayscale:["",Ct,nt,tt]}],"hue-rotate":[{"hue-rotate":[Ct,nt,tt]}],invert:[{invert:["",Ct,nt,tt]}],saturate:[{saturate:[Ct,nt,tt]}],sepia:[{sepia:["",Ct,nt,tt]}],"backdrop-filter":[{"backdrop-filter":["","none",nt,tt]}],"backdrop-blur":[{"backdrop-blur":_e()}],"backdrop-brightness":[{"backdrop-brightness":[Ct,nt,tt]}],"backdrop-contrast":[{"backdrop-contrast":[Ct,nt,tt]}],"backdrop-grayscale":[{"backdrop-grayscale":["",Ct,nt,tt]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[Ct,nt,tt]}],"backdrop-invert":[{"backdrop-invert":["",Ct,nt,tt]}],"backdrop-opacity":[{"backdrop-opacity":[Ct,nt,tt]}],"backdrop-saturate":[{"backdrop-saturate":[Ct,nt,tt]}],"backdrop-sepia":[{"backdrop-sepia":["",Ct,nt,tt]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":H()}],"border-spacing-x":[{"border-spacing-x":H()}],"border-spacing-y":[{"border-spacing-y":H()}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["","all","colors","opacity","shadow","transform","none",nt,tt]}],"transition-behavior":[{transition:["normal","discrete"]}],duration:[{duration:[Ct,"initial",nt,tt]}],ease:[{ease:["linear","initial",_,nt,tt]}],delay:[{delay:[Ct,nt,tt]}],animate:[{animate:["none",L,nt,tt]}],backface:[{backface:["hidden","visible"]}],perspective:[{perspective:[b,nt,tt]}],"perspective-origin":[{"perspective-origin":k()}],rotate:[{rotate:Ie()}],"rotate-x":[{"rotate-x":Ie()}],"rotate-y":[{"rotate-y":Ie()}],"rotate-z":[{"rotate-z":Ie()}],scale:[{scale:Pe()}],"scale-x":[{"scale-x":Pe()}],"scale-y":[{"scale-y":Pe()}],"scale-z":[{"scale-z":Pe()}],"scale-3d":["scale-3d"],skew:[{skew:dt()}],"skew-x":[{"skew-x":dt()}],"skew-y":[{"skew-y":dt()}],transform:[{transform:[nt,tt,"","none","gpu","cpu"]}],"transform-origin":[{origin:k()}],"transform-style":[{transform:["3d","flat"]}],translate:[{translate:wt()}],"translate-x":[{"translate-x":wt()}],"translate-y":[{"translate-y":wt()}],"translate-z":[{"translate-z":wt()}],"translate-none":["translate-none"],accent:[{accent:V()}],appearance:[{appearance:["none","auto"]}],"caret-color":[{caret:V()}],"color-scheme":[{scheme:["normal","dark","light","light-dark","only-dark","only-light"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",nt,tt]}],"field-sizing":[{"field-sizing":["fixed","content"]}],"pointer-events":[{"pointer-events":["auto","none"]}],resize:[{resize:["none","","y","x"]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scroll-m":[{"scroll-m":H()}],"scroll-mx":[{"scroll-mx":H()}],"scroll-my":[{"scroll-my":H()}],"scroll-ms":[{"scroll-ms":H()}],"scroll-me":[{"scroll-me":H()}],"scroll-mt":[{"scroll-mt":H()}],"scroll-mr":[{"scroll-mr":H()}],"scroll-mb":[{"scroll-mb":H()}],"scroll-ml":[{"scroll-ml":H()}],"scroll-p":[{"scroll-p":H()}],"scroll-px":[{"scroll-px":H()}],"scroll-py":[{"scroll-py":H()}],"scroll-ps":[{"scroll-ps":H()}],"scroll-pe":[{"scroll-pe":H()}],"scroll-pt":[{"scroll-pt":H()}],"scroll-pr":[{"scroll-pr":H()}],"scroll-pb":[{"scroll-pb":H()}],"scroll-pl":[{"scroll-pl":H()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",nt,tt]}],fill:[{fill:["none",...V()]}],"stroke-w":[{stroke:[Ct,va,gs,Dd]}],stroke:[{stroke:["none",...V()]}],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","start","end","top","right","bottom","left"],"inset-x":["right","left"],"inset-y":["top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],p:["px","py","ps","pe","pt","pr","pb","pl"],px:["pr","pl"],py:["pt","pb"],m:["mx","my","ms","me","mt","mr","mb","ml"],mx:["mr","ml"],my:["mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-x","border-w-y","border-w-s","border-w-e","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-r","border-w-l"],"border-w-y":["border-w-t","border-w-b"],"border-color":["border-color-x","border-color-y","border-color-s","border-color-e","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-r","border-color-l"],"border-color-y":["border-color-t","border-color-b"],translate:["translate-x","translate-y","translate-none"],"translate-none":["translate","translate-x","translate-y","translate-z"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-mr","scroll-ml"],"scroll-my":["scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-pr","scroll-pl"],"scroll-py":["scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]},orderSensitiveModifiers:["*","**","after","backdrop","before","details-content","file","first-letter","first-line","marker","placeholder","selection"]}},vS=Zy(gS);function Ls(...s){return vS(iv(s))}const xS=ky("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",outline:"border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",sm:"h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",icon:"size-9 rounded-md"}},defaultVariants:{variant:"default",size:"default"}});function ts({className:s,variant:e,size:t,asChild:r=!1,...o}){const l=r?bh:"button";return A.jsx(l,{"data-slot":"button",className:Ls(xS({variant:e,size:t,className:s})),...o})}function Es({className:s,type:e,...t}){return A.jsx("input",{type:e,"data-slot":"input",className:Ls("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base bg-input-background transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm","focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]","aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",s),...t})}var _S=$0();const yS=q0(_S);var SS=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","span","svg","ul"],Gc=SS.reduce((s,e)=>{const t=xe.forwardRef((r,o)=>{const{asChild:l,...u}=r,d=l?bh:e;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),A.jsx(d,{...u,ref:o})});return t.displayName=`Primitive.${e}`,{...s,[e]:t}},{}),MS="Label",pv=xe.forwardRef((s,e)=>A.jsx(Gc.label,{...s,ref:e,onMouseDown:t=>{var o;t.target.closest("button, input, select, textarea")||((o=s.onMouseDown)==null||o.call(s,t),!t.defaultPrevented&&t.detail>1&&t.preventDefault())}}));pv.displayName=MS;var bS=pv;function So({className:s,...e}){return A.jsx(bS,{"data-slot":"label",className:Ls("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",s),...e})}function wS({onLogin:s,onNavigate:e}){const[t,r]=xe.useState(""),[o,l]=xe.useState(""),{language:u}=Fa(),d=h=>{h.preventDefault(),t&&o&&s(t,o)};return A.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col justify-between p-6 overflow-hidden relative",children:[A.jsx("div",{className:"absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-sky-100 rounded-full blur-3xl opacity-60 pointer-events-none animate-pulse"}),A.jsx("div",{className:"absolute top-40 left-0 -ml-20 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-60 pointer-events-none animate-pulse",style:{animationDelay:"1s"}}),A.jsx("div",{className:"absolute bottom-20 right-20 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-40 pointer-events-none"}),A.jsxs("div",{className:"flex-1 flex flex-col justify-center max-w-md mx-auto w-full relative z-10",children:[A.jsxs("div",{className:"text-center mb-14",children:[A.jsx("div",{className:"flex justify-center mb-6",children:A.jsx("div",{className:"bg-white p-7 rounded-3xl shadow-2xl shadow-sky-900/10 border border-slate-100/50 animate-float",children:A.jsx(Z0,{className:"w-18 h-18 text-gradient-to-br from-sky-500 to-blue-600"})})}),A.jsx("h1",{className:"text-[2.25rem] font-bold mb-2.5 text-slate-900 tracking-tight",children:pt("appName",u)}),A.jsx("p",{className:"text-slate-500 text-sm",children:pt("appSubtitle",u)})]}),A.jsxs("div",{className:"bg-white/95 backdrop-blur-lg rounded-[2.5rem] shadow-2xl shadow-slate-200/60 p-9 border border-slate-100/80 transform hover:scale-[1.01] transition-transform duration-300",children:[A.jsx("h2",{className:"text-[1.375rem] font-bold mb-9 text-slate-900 text-center",children:pt("welcome",u)}),A.jsxs("form",{onSubmit:d,className:"space-y-7",children:[A.jsxs("div",{className:"space-y-2.5",children:[A.jsx(So,{htmlFor:"username",className:"text-slate-700 font-semibold text-sm",children:pt("username",u)}),A.jsx("div",{className:"relative group",children:A.jsx(Es,{id:"username",name:"username",type:"text",placeholder:pt("usernamePlaceholder",u),value:t,onChange:h=>r(h.target.value),required:!0,className:"h-13 text-base bg-slate-50 border-slate-200 focus:bg-white focus:border-sky-500 transition-all duration-300 rounded-2xl px-5 group-hover:shadow-md"})})]}),A.jsxs("div",{className:"space-y-2.5",children:[A.jsx(So,{htmlFor:"password",className:"text-slate-700 font-semibold text-sm",children:pt("password",u)}),A.jsx("div",{className:"relative group",children:A.jsx(Es,{id:"password",name:"password",type:"password",placeholder:pt("passwordPlaceholder",u),value:o,onChange:h=>l(h.target.value),required:!0,className:"h-13 text-base bg-slate-50 border-slate-200 focus:bg-white focus:border-sky-500 transition-all duration-300 rounded-2xl px-5 group-hover:shadow-md"})})]}),A.jsx(ts,{type:"submit",className:"w-full h-13 text-base rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-lg shadow-sky-500/30 transition-all duration-400 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] font-semibold",children:pt("login",u)})]}),A.jsx("div",{className:"mt-9 text-center",children:A.jsx("button",{onClick:()=>e("register"),className:"text-sky-600 font-semibold hover:text-sky-700 transition-colors text-sm hover:underline underline-offset-4",children:pt("noAccount",u)})})]})]}),A.jsx("div",{className:"text-center mt-8 relative z-10",children:A.jsx("p",{className:"text-xs text-slate-400 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full inline-block",children:pt("demoHint",u)})})]})}function ES({onRegister:s,onNavigate:e}){const[t,r]=xe.useState(""),[o,l]=xe.useState(""),[u,d]=xe.useState(""),[h,f]=xe.useState(""),[g,p]=xe.useState(!1),{language:x}=Fa(),S=async M=>{if(M.preventDefault(),u!==h){alert(pt("passwordMismatch",x)||"密码不匹配，请重新输入");return}if(!t||!o||!u){alert(pt("fillAllFields",x)||"请填写所有必填字段");return}if(u.length<6){alert(pt("passwordTooShort",x)||"密码长度至少为6位");return}p(!0);try{await s(t,o,u)}catch(b){console.error("注册失败:",b),alert(b.message||pt("registrationFailed",x)||"注册失败，请重试")}finally{p(!1)}};return A.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col p-4 overflow-hidden relative",children:[A.jsx("div",{className:"absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-sky-100 rounded-full blur-3xl opacity-60 pointer-events-none animate-pulse"}),A.jsx("div",{className:"absolute top-40 left-0 -ml-20 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-60 pointer-events-none animate-pulse",style:{animationDelay:"1s"}}),A.jsx("div",{className:"absolute bottom-20 right-20 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-40 pointer-events-none"}),A.jsxs("div",{className:"flex items-center mb-4 relative z-10",children:[A.jsx("button",{onClick:()=>e("login"),className:"p-2 hover:bg-white/20 rounded-full transition-colors",children:A.jsx(Q0,{className:"w-6 h-6 text-slate-600"})}),A.jsx("h1",{className:"text-lg font-medium text-slate-900 ml-3",children:pt("createAccount",x)})]}),A.jsxs("div",{className:"text-center mb-4 relative z-10",children:[A.jsx("div",{className:"flex justify-center mb-3",children:A.jsx("div",{className:"bg-white p-4 rounded-3xl shadow-2xl shadow-sky-900/10 border border-slate-100/50 animate-float",children:A.jsx(Z0,{className:"w-12 h-12 text-gradient-to-br from-sky-500 to-blue-600"})})}),A.jsx("h1",{className:"text-xl font-bold mb-1 text-slate-900 tracking-tight",children:pt("appName",x)}),A.jsx("p",{className:"text-slate-500 text-xs",children:pt("startHealthJourney",x)})]}),A.jsx("div",{className:"flex-1 flex flex-col justify-start max-w-md mx-auto w-full relative z-10",children:A.jsxs("div",{className:"bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl shadow-slate-200/60 p-6 border border-slate-100/80 transform hover:scale-[1.01] transition-transform duration-300",children:[A.jsx("h2",{className:"text-lg font-bold mb-4 text-slate-900 text-center",children:pt("register",x)}),A.jsxs("form",{onSubmit:S,className:"space-y-4",children:[A.jsxs("div",{className:"space-y-1.5",children:[A.jsx(So,{htmlFor:"username",className:"text-slate-700 font-semibold text-sm",children:pt("username",x)}),A.jsx("div",{className:"relative group",children:A.jsx(Es,{id:"username",name:"username",type:"text",placeholder:pt("usernamePlaceholder",x),value:t,onChange:M=>r(M.target.value),required:!0,className:"h-11 text-sm bg-slate-50 border-slate-200 focus:bg-white focus:border-sky-500 transition-all duration-300 rounded-xl px-4 group-hover:shadow-md"})})]}),A.jsxs("div",{className:"space-y-1.5",children:[A.jsx(So,{htmlFor:"email",className:"text-slate-700 font-semibold text-sm",children:pt("email",x)||"邮箱"}),A.jsx("div",{className:"relative group",children:A.jsx(Es,{id:"email",name:"email",type:"email",placeholder:pt("emailPlaceholder",x)||"请输入邮箱地址",value:o,onChange:M=>l(M.target.value),required:!0,className:"h-11 text-sm bg-slate-50 border-slate-200 focus:bg-white focus:border-sky-500 transition-all duration-300 rounded-xl px-4 group-hover:shadow-md"})})]}),A.jsxs("div",{className:"space-y-1.5",children:[A.jsx(So,{htmlFor:"password",className:"text-slate-700 font-semibold text-sm",children:pt("password",x)}),A.jsx("div",{className:"relative group",children:A.jsx(Es,{id:"password",name:"password",type:"password",placeholder:pt("passwordPlaceholder",x),value:u,onChange:M=>d(M.target.value),required:!0,className:"h-11 text-sm bg-slate-50 border-slate-200 focus:bg-white focus:border-sky-500 transition-all duration-300 rounded-xl px-4 group-hover:shadow-md"})})]}),A.jsxs("div",{className:"space-y-1.5",children:[A.jsx(So,{htmlFor:"confirmPassword",className:"text-slate-700 font-semibold text-sm",children:pt("confirmPassword",x)||"确认密码"}),A.jsx("div",{className:"relative group",children:A.jsx(Es,{id:"confirmPassword",name:"confirmPassword",type:"password",placeholder:pt("confirmPasswordPlaceholder",x)||"请再次输入密码",value:h,onChange:M=>f(M.target.value),required:!0,className:"h-11 text-sm bg-slate-50 border-slate-200 focus:bg-white focus:border-sky-500 transition-all duration-300 rounded-xl px-4 group-hover:shadow-md"})})]}),A.jsx(ts,{type:"submit",className:"w-full h-10 text-sm rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-lg shadow-sky-500/30 transition-all duration-400 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] font-semibold",disabled:g,children:g?A.jsxs("div",{className:"flex items-center justify-center",children:[A.jsx("div",{className:"animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"}),pt("registering",x)||"注册中..."]}):pt("register",x)})]}),A.jsx("div",{className:"mt-4 text-center",children:A.jsx("button",{onClick:()=>e("login"),className:"text-sky-600 font-semibold hover:text-sky-700 transition-colors text-sm hover:underline underline-offset-4",children:pt("hasAccount",x)})})]})}),A.jsx("div",{className:"text-center mt-4 relative z-10",children:A.jsx("p",{className:"text-xs text-slate-400 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full inline-block",children:pt("demoHint",x)})})]})}function TS({className:s,...e}){return A.jsx("div",{"data-slot":"card",className:Ls("bg-card text-card-foreground flex flex-col gap-6 rounded-xl border",s),...e})}function AS({className:s,...e}){return A.jsx("div",{"data-slot":"card-content",className:Ls("px-6 [&:last-child]:pb-6",s),...e})}const CS="https://lashandra-unwintry-dianna.ngrok-free.dev",RS=`${CS}/api/v1`,PS=3e4,Ag=3,NS=1e3,Cg=!1,Id={logRequests:Cg,logResponses:Cg,logErrors:!0};async function ka(s,e={}){const{timeout:t=PS,retryCount:r=0,skipAuth:o=!1,...l}=e,u=`${RS}${s}`,d={...l,headers:{"Content-Type":"application/json","ngrok-skip-browser-warning":"true",...l.headers}};try{const h=new AbortController,f=setTimeout(()=>h.abort(),t);d.signal=h.signal;const g=await fetch(u,d);if(clearTimeout(f),Id.logResponses,!g.ok){const x=await g.text();Id.logErrors&&console.error("🔴 API错误响应:",x||"(空响应)");let S=`服务器错误 (${g.status})`;if(x)try{const M=JSON.parse(x);S=M.detail||M.message||x}catch{S=x}throw new Error(S)}const p=await g.json();return Id.logResponses,p}catch(h){if(console.error("🔴 API请求错误:",h),h.name==="AbortError"&&r<Ag)return console.log(`⏱️ 请求超时，正在重试 (${r+1}/${Ag})...`),await new Promise(f=>setTimeout(f,NS)),ka(s,{...e,retryCount:r+1});throw h}}async function $r(s,e){return ka(s,{...e,method:"GET"})}async function Mo(s,e,t){return ka(s,{...t,method:"POST",body:JSON.stringify(e)})}async function LS(s,e,t){return ka(s,{...t,method:"PUT",body:JSON.stringify(e)})}async function DS(s,e){return ka(s,{...e,method:"DELETE"})}const Ts={async getLocations(s,e){return s!==void 0?await $r(`/locations/floor/${s}`):e?await $r(`/locations/type/${e}`):await $r("/locations")},async getLocationDetail(s){return await $r(`/locations/${s}`)},async planPath(s){return await Mo("/plan",s)},async calculatePath(s,e){return await Mo("/plan",{start_id:s,end_id:e})},async createNavigationTask(s){return await Mo("/navigation/tasks",s)},async getNavigationTask(s){return await $r(`/navigation/tasks/${s}`)},async getUserNavigationTasks(s){return await $r(`/navigation/tasks/user/${s}`)},async cancelNavigationTask(s){return await Mo(`/navigation/tasks/${s}/cancel`)}},Qr={PATH:"navigation_path",START:"navigation_start",END:"navigation_end",STATE:"navigation_state"};function Ra(s,e,t,r){localStorage.setItem(Qr.PATH,JSON.stringify(s)),localStorage.setItem(Qr.START,e),localStorage.setItem(Qr.END,t),localStorage.setItem(Qr.STATE,JSON.stringify(r))}function Rg(){try{const s=localStorage.getItem(Qr.PATH),e=localStorage.getItem(Qr.START),t=localStorage.getItem(Qr.END),r=localStorage.getItem(Qr.STATE);return{pathResult:s?JSON.parse(s):null,start:e,end:t,state:r?JSON.parse(r):null}}catch(s){return console.error("Failed to load navigation state:",s),{pathResult:null,start:null,end:null,state:null}}}const Pg={clinic:"门诊",department:"科室",elevator:"电梯",emergency:"急诊",examination:"检查室",facility:"设施",information:"导诊台",operating:"手术室",pharmacy:"药房",service:"服务点",stair:"楼梯",stairs:"楼梯",treatment:"治疗室"},IS={cashier:"收费处",clinic:"门诊",department:"科室",elevator:"电梯",emergency:"急诊",entrance:"入口",exit:"出口",facility:"设施",floor:"",information:"导诊台",location:"",main:"主",operating:"手术室",pharmacy:"药房",room:"诊室",service:"",stair:"楼梯",stairs:"楼梯",treatment:"治疗室",waiting:"候诊区"},Zl={normal:"普通用户",wheelchair:"轮椅用户",elderly:"老年用户",emergency:"急救通道"},Ql={normal:"🙂",wheelchair:"♿",elderly:"🧓",emergency:"🚨"},Jl={normal:"标准导航",wheelchair:"无障碍路径",elderly:"平缓路线",emergency:"最快通行"};function US(s){return/^(?:\d+f|f\d+|\d+floor|floor\d+)$/i.test(s)}function FS(s){return s.replace(/[_-]+/g," ").replace(/\s+/g," ").trim()}function kS(s){return s.split(" ").map(t=>t.trim()).filter(Boolean).filter(t=>!US(t)).map(t=>IS[t.toLowerCase()]??t).filter(Boolean).join("")}function mv(s){const t=FS(s.name||"").replace(/^(department|dept|service|facility|location|room)\s+/i,"");return t?/[A-Za-z]/.test(t)&&!/[\u4e00-\u9fff]/.test(t)?kS(t)||Pg[s.type]||"目的地":t:Pg[s.type]||"目的地"}function gv(s){const e=new Map,t=new Map;return s.forEach(r=>{const o=mv(r);t.set(r.id,o),e.set(o,(e.get(o)||0)+1)}),new Map(s.map(r=>{const o=t.get(r.id)||"目的地",u=(e.get(o)||0)>1?`${o}（${r.floor}层）`:o;return[r.id,u]}))}function _i(s,e){return(e==null?void 0:e.get(s.id))||mv(s)}const vv=[{value:"normal",label:Zl.normal,icon:Ql.normal,desc:Jl.normal},{value:"wheelchair",label:Zl.wheelchair,icon:Ql.wheelchair,desc:Jl.wheelchair},{value:"elderly",label:Zl.elderly,icon:Ql.elderly,desc:Jl.elderly},{value:"emergency",label:Zl.emergency,icon:Ql.emergency,desc:Jl.emergency}];function OS(s){if(typeof document>"u")return;let e=document.head||document.getElementsByTagName("head")[0],t=document.createElement("style");t.type="text/css",e.appendChild(t),t.styleSheet?t.styleSheet.cssText=s:t.appendChild(document.createTextNode(s))}const BS=s=>{switch(s){case"success":return HS;case"info":return WS;case"warning":return GS;case"error":return jS;default:return null}},zS=Array(12).fill(0),VS=({visible:s,className:e})=>Oe.createElement("div",{className:["sonner-loading-wrapper",e].filter(Boolean).join(" "),"data-visible":s},Oe.createElement("div",{className:"sonner-spinner"},zS.map((t,r)=>Oe.createElement("div",{className:"sonner-loading-bar",key:`spinner-bar-${r}`})))),HS=Oe.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor",height:"20",width:"20"},Oe.createElement("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",clipRule:"evenodd"})),GS=Oe.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",height:"20",width:"20"},Oe.createElement("path",{fillRule:"evenodd",d:"M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",clipRule:"evenodd"})),WS=Oe.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor",height:"20",width:"20"},Oe.createElement("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",clipRule:"evenodd"})),jS=Oe.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor",height:"20",width:"20"},Oe.createElement("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",clipRule:"evenodd"})),XS=Oe.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"},Oe.createElement("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),Oe.createElement("line",{x1:"6",y1:"6",x2:"18",y2:"18"})),YS=()=>{const[s,e]=Oe.useState(document.hidden);return Oe.useEffect(()=>{const t=()=>{e(document.hidden)};return document.addEventListener("visibilitychange",t),()=>window.removeEventListener("visibilitychange",t)},[]),s};let wf=1;class qS{constructor(){this.subscribe=e=>(this.subscribers.push(e),()=>{const t=this.subscribers.indexOf(e);this.subscribers.splice(t,1)}),this.publish=e=>{this.subscribers.forEach(t=>t(e))},this.addToast=e=>{this.publish(e),this.toasts=[...this.toasts,e]},this.create=e=>{var t;const{message:r,...o}=e,l=typeof(e==null?void 0:e.id)=="number"||((t=e.id)==null?void 0:t.length)>0?e.id:wf++,u=this.toasts.find(h=>h.id===l),d=e.dismissible===void 0?!0:e.dismissible;return this.dismissedToasts.has(l)&&this.dismissedToasts.delete(l),u?this.toasts=this.toasts.map(h=>h.id===l?(this.publish({...h,...e,id:l,title:r}),{...h,...e,id:l,dismissible:d,title:r}):h):this.addToast({title:r,...o,dismissible:d,id:l}),l},this.dismiss=e=>(e?(this.dismissedToasts.add(e),requestAnimationFrame(()=>this.subscribers.forEach(t=>t({id:e,dismiss:!0})))):this.toasts.forEach(t=>{this.subscribers.forEach(r=>r({id:t.id,dismiss:!0}))}),e),this.message=(e,t)=>this.create({...t,message:e}),this.error=(e,t)=>this.create({...t,message:e,type:"error"}),this.success=(e,t)=>this.create({...t,type:"success",message:e}),this.info=(e,t)=>this.create({...t,type:"info",message:e}),this.warning=(e,t)=>this.create({...t,type:"warning",message:e}),this.loading=(e,t)=>this.create({...t,type:"loading",message:e}),this.promise=(e,t)=>{if(!t)return;let r;t.loading!==void 0&&(r=this.create({...t,promise:e,type:"loading",message:t.loading,description:typeof t.description!="function"?t.description:void 0}));const o=Promise.resolve(e instanceof Function?e():e);let l=r!==void 0,u;const d=o.then(async f=>{if(u=["resolve",f],Oe.isValidElement(f))l=!1,this.create({id:r,type:"default",message:f});else if(KS(f)&&!f.ok){l=!1;const p=typeof t.error=="function"?await t.error(`HTTP error! status: ${f.status}`):t.error,x=typeof t.description=="function"?await t.description(`HTTP error! status: ${f.status}`):t.description,M=typeof p=="object"&&!Oe.isValidElement(p)?p:{message:p};this.create({id:r,type:"error",description:x,...M})}else if(f instanceof Error){l=!1;const p=typeof t.error=="function"?await t.error(f):t.error,x=typeof t.description=="function"?await t.description(f):t.description,M=typeof p=="object"&&!Oe.isValidElement(p)?p:{message:p};this.create({id:r,type:"error",description:x,...M})}else if(t.success!==void 0){l=!1;const p=typeof t.success=="function"?await t.success(f):t.success,x=typeof t.description=="function"?await t.description(f):t.description,M=typeof p=="object"&&!Oe.isValidElement(p)?p:{message:p};this.create({id:r,type:"success",description:x,...M})}}).catch(async f=>{if(u=["reject",f],t.error!==void 0){l=!1;const g=typeof t.error=="function"?await t.error(f):t.error,p=typeof t.description=="function"?await t.description(f):t.description,S=typeof g=="object"&&!Oe.isValidElement(g)?g:{message:g};this.create({id:r,type:"error",description:p,...S})}}).finally(()=>{l&&(this.dismiss(r),r=void 0),t.finally==null||t.finally.call(t)}),h=()=>new Promise((f,g)=>d.then(()=>u[0]==="reject"?g(u[1]):f(u[1])).catch(g));return typeof r!="string"&&typeof r!="number"?{unwrap:h}:Object.assign(r,{unwrap:h})},this.custom=(e,t)=>{const r=(t==null?void 0:t.id)||wf++;return this.create({jsx:e(r),id:r,...t}),r},this.getActiveToasts=()=>this.toasts.filter(e=>!this.dismissedToasts.has(e.id)),this.subscribers=[],this.toasts=[],this.dismissedToasts=new Set}}const ni=new qS,$S=(s,e)=>{const t=(e==null?void 0:e.id)||wf++;return ni.addToast({title:s,...e,id:t}),t},KS=s=>s&&typeof s=="object"&&"ok"in s&&typeof s.ok=="boolean"&&"status"in s&&typeof s.status=="number",ZS=$S,QS=()=>ni.toasts,JS=()=>ni.getActiveToasts(),sn=Object.assign(ZS,{success:ni.success,info:ni.info,warning:ni.warning,error:ni.error,custom:ni.custom,message:ni.message,promise:ni.promise,dismiss:ni.dismiss,loading:ni.loading},{getHistory:QS,getToasts:JS});OS("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}[data-sonner-toaster][data-lifted=true]{transform:translateY(-8px)}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");function ec(s){return s.label!==void 0}const eM=3,tM="24px",nM="16px",Ng=4e3,iM=356,rM=14,sM=45,oM=200;function Hi(...s){return s.filter(Boolean).join(" ")}function aM(s){const[e,t]=s.split("-"),r=[];return e&&r.push(e),t&&r.push(t),r}const lM=s=>{var e,t,r,o,l,u,d,h,f;const{invert:g,toast:p,unstyled:x,interacting:S,setHeights:M,visibleToasts:b,heights:y,index:_,toasts:L,expanded:U,removeToast:D,defaultRichColors:k,closeButton:R,style:O,cancelButtonStyle:H,actionButtonStyle:T,className:P="",descriptionClassName:G="",duration:Q,position:ee,gap:he,expandByDefault:ae,classNames:$,icons:q,closeButtonAriaLabel:V="Close toast"}=s,[fe,se]=Oe.useState(null),[F,z]=Oe.useState(null),[ne,ve]=Oe.useState(!1),[Se,K]=Oe.useState(!1),[te,_e]=Oe.useState(!1),[Ie,Pe]=Oe.useState(!1),[dt,wt]=Oe.useState(!1),[ht,gt]=Oe.useState(0),[Nt,vt]=Oe.useState(0),ge=Oe.useRef(p.duration||Q||Ng),I=Oe.useRef(null),Te=Oe.useRef(null),He=_===0,st=_+1<=b,De=p.type,N=p.dismissible!==!1,w=p.className||"",X=p.descriptionClassName||"",me=Oe.useMemo(()=>y.findIndex(le=>le.toastId===p.id)||0,[y,p.id]),ye=Oe.useMemo(()=>{var le;return(le=p.closeButton)!=null?le:R},[p.closeButton,R]),pe=Oe.useMemo(()=>p.duration||Q||Ng,[p.duration,Q]),Ze=Oe.useRef(0),Ne=Oe.useRef(0),Xe=Oe.useRef(0),ot=Oe.useRef(null),[Ae,ke]=ee.split("-"),qe=Oe.useMemo(()=>y.reduce((le,be,Je)=>Je>=me?le:le+be.height,0),[y,me]),$e=YS(),Ue=p.invert||g,xt=De==="loading";Ne.current=Oe.useMemo(()=>me*he+qe,[me,qe]),Oe.useEffect(()=>{ge.current=pe},[pe]),Oe.useEffect(()=>{ve(!0)},[]),Oe.useEffect(()=>{const le=Te.current;if(le){const be=le.getBoundingClientRect().height;return vt(be),M(Je=>[{toastId:p.id,height:be,position:p.position},...Je]),()=>M(Je=>Je.filter(Mt=>Mt.toastId!==p.id))}},[M,p.id]),Oe.useLayoutEffect(()=>{if(!ne)return;const le=Te.current,be=le.style.height;le.style.height="auto";const Je=le.getBoundingClientRect().height;le.style.height=be,vt(Je),M(Mt=>Mt.find(zt=>zt.toastId===p.id)?Mt.map(zt=>zt.toastId===p.id?{...zt,height:Je}:zt):[{toastId:p.id,height:Je,position:p.position},...Mt])},[ne,p.title,p.description,M,p.id]);const j=Oe.useCallback(()=>{K(!0),gt(Ne.current),M(le=>le.filter(be=>be.toastId!==p.id)),setTimeout(()=>{D(p)},oM)},[p,D,M,Ne]);Oe.useEffect(()=>{if(p.promise&&De==="loading"||p.duration===1/0||p.type==="loading")return;let le;return U||S||$e?(()=>{if(Xe.current<Ze.current){const Mt=new Date().getTime()-Ze.current;ge.current=ge.current-Mt}Xe.current=new Date().getTime()})():(()=>{ge.current!==1/0&&(Ze.current=new Date().getTime(),le=setTimeout(()=>{p.onAutoClose==null||p.onAutoClose.call(p,p),j()},ge.current))})(),()=>clearTimeout(le)},[U,S,p,De,$e,j]),Oe.useEffect(()=>{p.delete&&j()},[j,p.delete]);function ze(){var le;if(q!=null&&q.loading){var be;return Oe.createElement("div",{className:Hi($==null?void 0:$.loader,p==null||(be=p.classNames)==null?void 0:be.loader,"sonner-loader"),"data-visible":De==="loading"},q.loading)}return Oe.createElement(VS,{className:Hi($==null?void 0:$.loader,p==null||(le=p.classNames)==null?void 0:le.loader),visible:De==="loading"})}const Re=p.icon||(q==null?void 0:q[De])||BS(De);var Ve,Ee;return Oe.createElement("li",{tabIndex:0,ref:Te,className:Hi(P,w,$==null?void 0:$.toast,p==null||(e=p.classNames)==null?void 0:e.toast,$==null?void 0:$.default,$==null?void 0:$[De],p==null||(t=p.classNames)==null?void 0:t[De]),"data-sonner-toast":"","data-rich-colors":(Ve=p.richColors)!=null?Ve:k,"data-styled":!(p.jsx||p.unstyled||x),"data-mounted":ne,"data-promise":!!p.promise,"data-swiped":dt,"data-removed":Se,"data-visible":st,"data-y-position":Ae,"data-x-position":ke,"data-index":_,"data-front":He,"data-swiping":te,"data-dismissible":N,"data-type":De,"data-invert":Ue,"data-swipe-out":Ie,"data-swipe-direction":F,"data-expanded":!!(U||ae&&ne),style:{"--index":_,"--toasts-before":_,"--z-index":L.length-_,"--offset":`${Se?ht:Ne.current}px`,"--initial-height":ae?"auto":`${Nt}px`,...O,...p.style},onDragEnd:()=>{_e(!1),se(null),ot.current=null},onPointerDown:le=>{xt||!N||(I.current=new Date,gt(Ne.current),le.target.setPointerCapture(le.pointerId),le.target.tagName!=="BUTTON"&&(_e(!0),ot.current={x:le.clientX,y:le.clientY}))},onPointerUp:()=>{var le,be,Je;if(Ie||!N)return;ot.current=null;const Mt=Number(((le=Te.current)==null?void 0:le.style.getPropertyValue("--swipe-amount-x").replace("px",""))||0),Rt=Number(((be=Te.current)==null?void 0:be.style.getPropertyValue("--swipe-amount-y").replace("px",""))||0),zt=new Date().getTime()-((Je=I.current)==null?void 0:Je.getTime()),Wt=fe==="x"?Mt:Rt,Ii=Math.abs(Wt)/zt;if(Math.abs(Wt)>=sM||Ii>.11){gt(Ne.current),p.onDismiss==null||p.onDismiss.call(p,p),z(fe==="x"?Mt>0?"right":"left":Rt>0?"down":"up"),j(),Pe(!0);return}else{var cn,Cn;(cn=Te.current)==null||cn.style.setProperty("--swipe-amount-x","0px"),(Cn=Te.current)==null||Cn.style.setProperty("--swipe-amount-y","0px")}wt(!1),_e(!1),se(null)},onPointerMove:le=>{var be,Je,Mt;if(!ot.current||!N||((be=window.getSelection())==null?void 0:be.toString().length)>0)return;const zt=le.clientY-ot.current.y,Wt=le.clientX-ot.current.x;var Ii;const cn=(Ii=s.swipeDirections)!=null?Ii:aM(ee);!fe&&(Math.abs(Wt)>1||Math.abs(zt)>1)&&se(Math.abs(Wt)>Math.abs(zt)?"x":"y");let Cn={x:0,y:0};const Ui=Hn=>1/(1.5+Math.abs(Hn)/20);if(fe==="y"){if(cn.includes("top")||cn.includes("bottom"))if(cn.includes("top")&&zt<0||cn.includes("bottom")&&zt>0)Cn.y=zt;else{const Hn=zt*Ui(zt);Cn.y=Math.abs(Hn)<Math.abs(zt)?Hn:zt}}else if(fe==="x"&&(cn.includes("left")||cn.includes("right")))if(cn.includes("left")&&Wt<0||cn.includes("right")&&Wt>0)Cn.x=Wt;else{const Hn=Wt*Ui(Wt);Cn.x=Math.abs(Hn)<Math.abs(Wt)?Hn:Wt}(Math.abs(Cn.x)>0||Math.abs(Cn.y)>0)&&wt(!0),(Je=Te.current)==null||Je.style.setProperty("--swipe-amount-x",`${Cn.x}px`),(Mt=Te.current)==null||Mt.style.setProperty("--swipe-amount-y",`${Cn.y}px`)}},ye&&!p.jsx&&De!=="loading"?Oe.createElement("button",{"aria-label":V,"data-disabled":xt,"data-close-button":!0,onClick:xt||!N?()=>{}:()=>{j(),p.onDismiss==null||p.onDismiss.call(p,p)},className:Hi($==null?void 0:$.closeButton,p==null||(r=p.classNames)==null?void 0:r.closeButton)},(Ee=q==null?void 0:q.close)!=null?Ee:XS):null,(De||p.icon||p.promise)&&p.icon!==null&&((q==null?void 0:q[De])!==null||p.icon)?Oe.createElement("div",{"data-icon":"",className:Hi($==null?void 0:$.icon,p==null||(o=p.classNames)==null?void 0:o.icon)},p.promise||p.type==="loading"&&!p.icon?p.icon||ze():null,p.type!=="loading"?Re:null):null,Oe.createElement("div",{"data-content":"",className:Hi($==null?void 0:$.content,p==null||(l=p.classNames)==null?void 0:l.content)},Oe.createElement("div",{"data-title":"",className:Hi($==null?void 0:$.title,p==null||(u=p.classNames)==null?void 0:u.title)},p.jsx?p.jsx:typeof p.title=="function"?p.title():p.title),p.description?Oe.createElement("div",{"data-description":"",className:Hi(G,X,$==null?void 0:$.description,p==null||(d=p.classNames)==null?void 0:d.description)},typeof p.description=="function"?p.description():p.description):null),Oe.isValidElement(p.cancel)?p.cancel:p.cancel&&ec(p.cancel)?Oe.createElement("button",{"data-button":!0,"data-cancel":!0,style:p.cancelButtonStyle||H,onClick:le=>{ec(p.cancel)&&N&&(p.cancel.onClick==null||p.cancel.onClick.call(p.cancel,le),j())},className:Hi($==null?void 0:$.cancelButton,p==null||(h=p.classNames)==null?void 0:h.cancelButton)},p.cancel.label):null,Oe.isValidElement(p.action)?p.action:p.action&&ec(p.action)?Oe.createElement("button",{"data-button":!0,"data-action":!0,style:p.actionButtonStyle||T,onClick:le=>{ec(p.action)&&(p.action.onClick==null||p.action.onClick.call(p.action,le),!le.defaultPrevented&&j())},className:Hi($==null?void 0:$.actionButton,p==null||(f=p.classNames)==null?void 0:f.actionButton)},p.action.label):null)};function Lg(){if(typeof window>"u"||typeof document>"u")return"ltr";const s=document.documentElement.getAttribute("dir");return s==="auto"||!s?window.getComputedStyle(document.documentElement).direction:s}function cM(s,e){const t={};return[s,e].forEach((r,o)=>{const l=o===1,u=l?"--mobile-offset":"--offset",d=l?nM:tM;function h(f){["top","right","bottom","left"].forEach(g=>{t[`${u}-${g}`]=typeof f=="number"?`${f}px`:f})}typeof r=="number"||typeof r=="string"?h(r):typeof r=="object"?["top","right","bottom","left"].forEach(f=>{r[f]===void 0?t[`${u}-${f}`]=d:t[`${u}-${f}`]=typeof r[f]=="number"?`${r[f]}px`:r[f]}):h(d)}),t}const uM=Oe.forwardRef(function(e,t){const{invert:r,position:o="bottom-right",hotkey:l=["altKey","KeyT"],expand:u,closeButton:d,className:h,offset:f,mobileOffset:g,theme:p="light",richColors:x,duration:S,style:M,visibleToasts:b=eM,toastOptions:y,dir:_=Lg(),gap:L=rM,icons:U,containerAriaLabel:D="Notifications"}=e,[k,R]=Oe.useState([]),O=Oe.useMemo(()=>Array.from(new Set([o].concat(k.filter(F=>F.position).map(F=>F.position)))),[k,o]),[H,T]=Oe.useState([]),[P,G]=Oe.useState(!1),[Q,ee]=Oe.useState(!1),[he,ae]=Oe.useState(p!=="system"?p:typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),$=Oe.useRef(null),q=l.join("+").replace(/Key/g,"").replace(/Digit/g,""),V=Oe.useRef(null),fe=Oe.useRef(!1),se=Oe.useCallback(F=>{R(z=>{var ne;return(ne=z.find(ve=>ve.id===F.id))!=null&&ne.delete||ni.dismiss(F.id),z.filter(({id:ve})=>ve!==F.id)})},[]);return Oe.useEffect(()=>ni.subscribe(F=>{if(F.dismiss){requestAnimationFrame(()=>{R(z=>z.map(ne=>ne.id===F.id?{...ne,delete:!0}:ne))});return}setTimeout(()=>{yS.flushSync(()=>{R(z=>{const ne=z.findIndex(ve=>ve.id===F.id);return ne!==-1?[...z.slice(0,ne),{...z[ne],...F},...z.slice(ne+1)]:[F,...z]})})})}),[k]),Oe.useEffect(()=>{if(p!=="system"){ae(p);return}if(p==="system"&&(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?ae("dark"):ae("light")),typeof window>"u")return;const F=window.matchMedia("(prefers-color-scheme: dark)");try{F.addEventListener("change",({matches:z})=>{ae(z?"dark":"light")})}catch{F.addListener(({matches:ne})=>{try{ae(ne?"dark":"light")}catch(ve){console.error(ve)}})}},[p]),Oe.useEffect(()=>{k.length<=1&&G(!1)},[k]),Oe.useEffect(()=>{const F=z=>{var ne;if(l.every(K=>z[K]||z.code===K)){var Se;G(!0),(Se=$.current)==null||Se.focus()}z.code==="Escape"&&(document.activeElement===$.current||(ne=$.current)!=null&&ne.contains(document.activeElement))&&G(!1)};return document.addEventListener("keydown",F),()=>document.removeEventListener("keydown",F)},[l]),Oe.useEffect(()=>{if($.current)return()=>{V.current&&(V.current.focus({preventScroll:!0}),V.current=null,fe.current=!1)}},[$.current]),Oe.createElement("section",{ref:t,"aria-label":`${D} ${q}`,tabIndex:-1,"aria-live":"polite","aria-relevant":"additions text","aria-atomic":"false",suppressHydrationWarning:!0},O.map((F,z)=>{var ne;const[ve,Se]=F.split("-");return k.length?Oe.createElement("ol",{key:F,dir:_==="auto"?Lg():_,tabIndex:-1,ref:$,className:h,"data-sonner-toaster":!0,"data-sonner-theme":he,"data-y-position":ve,"data-lifted":P&&k.length>1&&!u,"data-x-position":Se,style:{"--front-toast-height":`${((ne=H[0])==null?void 0:ne.height)||0}px`,"--width":`${iM}px`,"--gap":`${L}px`,...M,...cM(f,g)},onBlur:K=>{fe.current&&!K.currentTarget.contains(K.relatedTarget)&&(fe.current=!1,V.current&&(V.current.focus({preventScroll:!0}),V.current=null))},onFocus:K=>{K.target instanceof HTMLElement&&K.target.dataset.dismissible==="false"||fe.current||(fe.current=!0,V.current=K.relatedTarget)},onMouseEnter:()=>G(!0),onMouseMove:()=>G(!0),onMouseLeave:()=>{Q||G(!1)},onDragEnd:()=>G(!1),onPointerDown:K=>{K.target instanceof HTMLElement&&K.target.dataset.dismissible==="false"||ee(!0)},onPointerUp:()=>ee(!1)},k.filter(K=>!K.position&&z===0||K.position===F).map((K,te)=>{var _e,Ie;return Oe.createElement(lM,{key:K.id,icons:U,index:te,toast:K,defaultRichColors:x,duration:(_e=y==null?void 0:y.duration)!=null?_e:S,className:y==null?void 0:y.className,descriptionClassName:y==null?void 0:y.descriptionClassName,invert:r,visibleToasts:b,closeButton:(Ie=y==null?void 0:y.closeButton)!=null?Ie:d,interacting:Q,position:F,style:y==null?void 0:y.style,unstyled:y==null?void 0:y.unstyled,classNames:y==null?void 0:y.classNames,cancelButtonStyle:y==null?void 0:y.cancelButtonStyle,actionButtonStyle:y==null?void 0:y.actionButtonStyle,closeButtonAriaLabel:y==null?void 0:y.closeButtonAriaLabel,removeToast:se,toasts:k.filter(Pe=>Pe.position==K.position),heights:H.filter(Pe=>Pe.position==K.position),setHeights:T,expandByDefault:u,gap:L,expanded:P,swipeDirections:e.swipeDirections})})):null}))}),Ud="0";function Dg({onNavigate:s,userName:e}){const[t,r]=xe.useState([]),[o,l]=xe.useState(""),[u,d]=xe.useState(""),[h,f]=xe.useState([{id:0,locationId:Ud}]),[g,p]=xe.useState(!1),[x,S]=xe.useState("normal");xe.useEffect(()=>{M()},[]);const M=async()=>{try{const R=await Ts.getLocations();r(R)}catch(R){console.error("Failed to load locations:",R),sn.error("加载位置数据失败")}},b=xe.useMemo(()=>gv(t),[t]),y=xe.useMemo(()=>[...t].sort((O,H)=>O.floor!==H.floor?O.floor-H.floor:O.name.localeCompare(H.name)).map(O=>({id:O.id,label:_i(O,b)})),[b,t]),_=R=>t.find(O=>O.id===R)??null,L=()=>{f(R=>[...R,{id:R.length,locationId:Ud}])},U=R=>{f(O=>O.filter((H,T)=>T!==R))},D=(R,O)=>{f(H=>H.map((T,P)=>P===R?{...T,locationId:O}:T))},k=async()=>{const R=Number(o),O=Number(u),H=_(R),T=_(O);if(!H||!T){sn.error("请选择有效的起点和终点");return}const P=h.map(G=>Number(G.locationId)).filter(G=>G>0);p(!0);try{if(P.length>0){const he=P[0],ae=_(he);if(!ae){sn.error("请选择有效的途经点");return}const $=await Ts.planPath({start_id:R,end_id:he,user_type:x}),q=_i(H,b),V=_i(ae,b),fe=_i(T,b);Ra($,q,V,{currentStage:1,waypoint:V,waypointId:he,finalEnd:fe,finalEndId:O,stageInfo:{stage1:{start:q,end:V,distance:$.total_distance,time:$.estimated_time}},pathPoints:$.path||[],instructions:$.instructions||[]}),s("route"),sn.success("路径规划完成，正在进入导航");return}const G=await Ts.planPath({start_id:R,end_id:O,user_type:x}),Q=_i(H,b),ee=_i(T,b);Ra(G,Q,ee,{currentStage:0,finalEnd:ee,finalEndId:O,pathPoints:G.path||[],instructions:G.instructions||[]}),s("route"),sn.success("路径规划完成，正在进入导航")}catch(G){console.error("Path planning failed:",G),sn.error(G.message||"路径规划失败，请重试")}finally{p(!1)}};return A.jsxs("div",{className:"h-screen flex flex-col bg-gradient-to-br from-slate-50 to-blue-50",children:[A.jsxs("div",{className:"px-6 pt-12 pb-6",children:[e&&A.jsx("div",{className:"text-center mb-6",children:A.jsxs("p",{className:"text-slate-600 text-sm",children:["您好，",A.jsx("span",{className:"font-semibold text-blue-600",children:e})]})}),A.jsx("div",{className:"text-center mb-6",children:A.jsxs(ts,{onClick:k,disabled:!o||!u||g,className:"w-full h-12 text-base rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/30 transition-all duration-400 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]",children:[A.jsx(Mh,{className:"w-5 h-5 mr-2"}),g?"路径规划中...":"开始导航"]})})]}),A.jsx("div",{className:"flex-1 overflow-y-auto px-6 pb-32",children:A.jsx(TS,{className:"bg-white/95 backdrop-blur-lg border-slate-200/80 shadow-xl shadow-slate-200/60 rounded-3xl mb-6",children:A.jsxs(AS,{className:"p-6",children:[A.jsxs("div",{className:"mb-6",children:[A.jsx("h3",{className:"text-lg font-semibold text-slate-900 mb-4",children:"选择用户类型"}),A.jsx("div",{className:"grid grid-cols-3 gap-3",children:vv.slice(0,3).map(R=>A.jsxs("button",{onClick:()=>S(R.value),className:`p-4 rounded-xl border-2 transition-all duration-300 ${x===R.value?"border-blue-500 bg-blue-50 text-blue-700":"border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50"}`,children:[A.jsx("div",{className:"mb-2 flex justify-center",children:A.jsx("span",{className:"flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-2xl shadow-sm",children:R.icon})}),A.jsx("div",{className:"text-sm font-medium text-center",children:R.label}),A.jsx("div",{className:"text-xs text-slate-500 mt-1 text-center",children:R.desc})]},R.value))})]}),A.jsxs("div",{className:"mb-6",children:[A.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[A.jsx("div",{className:"w-3 h-3 bg-green-500 rounded-full flex-shrink-0"}),A.jsx("h3",{className:"text-lg font-semibold text-slate-900",children:"从哪里出发"})]}),A.jsxs("select",{id:"start-point",name:"start-point",value:o,onChange:R=>l(R.target.value),className:"w-full h-12 text-base bg-slate-50 border border-slate-200 focus:bg-white focus:border-green-500 focus:outline-none transition-all duration-300 rounded-xl px-4",children:[A.jsx("option",{value:"",children:"请选择起点"}),y.map(R=>A.jsx("option",{value:String(R.id),children:R.label},R.id))]})]}),A.jsxs("div",{className:"mb-6",children:[A.jsxs("div",{className:"flex items-center justify-between mb-4",children:[A.jsxs("div",{className:"flex items-center gap-3",children:[A.jsx("div",{className:"w-3 h-3 bg-yellow-500 rounded-full flex-shrink-0"}),A.jsx("h3",{className:"text-lg font-semibold text-slate-900",children:"途经点（可选）"})]}),A.jsxs("button",{onClick:L,className:"flex items-center gap-1 text-blue-600 text-sm hover:text-blue-700",children:[A.jsx(J0,{className:"w-4 h-4"}),"添加"]})]}),h.map((R,O)=>A.jsx("div",{className:"mb-3",children:A.jsxs("div",{className:"flex gap-2",children:[A.jsxs("select",{value:R.locationId,onChange:H=>D(O,H.target.value),className:"flex-1 h-11 text-base bg-slate-50 border border-slate-200 focus:bg-white focus:border-yellow-500 focus:outline-none transition-all duration-300 rounded-xl px-3",children:[A.jsx("option",{value:Ud,children:"无途经点"}),y.map(H=>A.jsx("option",{value:String(H.id),children:H.label},H.id))]}),h.length>1&&A.jsx("button",{onClick:()=>U(O),className:"p-2 text-red-500 hover:text-red-700",children:A.jsx(Cc,{className:"w-5 h-5"})})]})},R.id))]}),A.jsxs("div",{className:"mb-6",children:[A.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[A.jsx("div",{className:"w-3 h-3 bg-red-500 rounded-full flex-shrink-0"}),A.jsx("h3",{className:"text-lg font-semibold text-slate-900",children:"要去哪里"})]}),A.jsxs("select",{id:"end-point",name:"end-point",value:u,onChange:R=>d(R.target.value),className:"w-full h-12 text-base bg-slate-50 border border-slate-200 focus:bg-white focus:border-red-500 focus:outline-none transition-all duration-300 rounded-xl px-4",children:[A.jsx("option",{value:"",children:"请选择终点"}),y.map(R=>A.jsx("option",{value:String(R.id),children:R.label},R.id))]})]})]})})})]})}function dM(){const[s,e]=xe.useState([{id:1,text:"您好！我是您的AI医疗助手。我可以帮您解答健康问题、提供医疗建议和健康指导。请问有什么可以帮助您的吗？",sender:"ai",timestamp:new Date}]),[t,r]=xe.useState(""),[o,l]=xe.useState(!1),[u,d]=xe.useState(!0),h=xe.useRef(null),f=xe.useRef(null),g=()=>{var y;(y=h.current)==null||y.scrollIntoView({behavior:"smooth"})};xe.useEffect(()=>{g()},[s]);const p=y=>{const _=y.toLowerCase();return _.includes("感冒")||_.includes("发烧")||_.includes("咳嗽")?`根据您的症状描述，可能是普通感冒。建议您：

1. 多休息，保证充足睡眠
2. 多喝温水，保持水分
3. 可以服用退烧药（如体温超过38.5℃）
4. 注意保暖，避免着凉
5. 如症状持续3-5天不见好转，建议及时就医

请注意：以上建议仅供参考，如症状严重请及时就医。`:_.includes("头痛")||_.includes("头疼")?`头痛的原因很多，可能包括：

1. 压力和紧张
2. 睡眠不足
3. 长时间使用电子设备
4. 脱水
5. 其他健康问题

建议：
- 适当休息，放松心情
- 保持规律作息
- 适量饮水
- 如头痛频繁或剧烈，请及时就医检查

您的头痛症状持续多久了？`:_.includes("血压")||_.includes("高血压")?`关于血压管理，这里有一些建议：

1. 定期监测血压
2. 低盐饮食（每日盐摄入<6g）
3. 适量运动（每周150分钟中等强度运动）
4. 保持健康体重
5. 限制饮酒
6. 减轻压力
7. 按医嘱服药

正常血压范围：收缩压<120mmHg，舒张压<80mmHg
如有高血压，请遵医嘱规律用药。`:_.includes("疫苗")||_.includes("接种")?`关于疫苗接种的一般建议：

接种前：
- 确保身体健康，无发热
- 告知医生过敏史和用药情况
- 避免空腹接种

接种后：
- 留观30分钟
- 24小时内避免剧烈运动
- 保持接种部位清洁干燥
- 多喝水，注意休息

常见反应：
- 接种部位疼痛、红肿
- 轻微发热
- 疲劳乏力

如有严重不适，请及时就医。具体疫苗接种请咨询当地医疗机构。`:_.includes("饮食")||_.includes("营养")?`健康饮食建议：

1. 均衡营养
   - 每天摄入多种蔬菜水果
   - 适量优质蛋白（鱼、肉、蛋、豆）
   - 全谷物主食

2. 饮食原则
   - 少油少盐少糖
   - 适量饮水（1500-2000ml/天）
   - 规律进餐
   - 细嚼慢咽

3. 避免
   - 暴饮暴食
   - 过多加工食品
   - 高糖高脂食物

您有特殊的饮食需求或限制吗？`:_.includes("运动")||_.includes("锻炼")?`运动健康建议：

推荐运动量：
- 每周至少150分钟中等强度有氧运动
- 或75分钟高强度有氧运动
- 每周2-3次力量训练

运动建议：
1. 选择适合自己的运动方式
2. 循序渐进，避免过度
3. 运动前热身，运动后拉伸
4. 补充充足水分
5. 注意安全，避免受伤

适合的运动：
- 快走、慢跑
- 游泳、骑车
- 瑜伽、太极
- 球类运动

如有慢性疾病，运动前请咨询医生。`:_.includes("睡眠")||_.includes("失眠")?`改善睡眠质量的建议：

1. 规律作息
   - 固定睡眠时间
   - 成人建议7-9小时睡眠

2. 睡前准备
   - 避免睡前使用电子设备
   - 保持卧室安静、黑暗、凉爽
   - 避免睡前大量进食
   - 可以适当放松活动（冥想、阅读）

3. 白天习惯
   - 适量运动，但不在睡前
   - 限制咖啡因摄入
   - 避免白天长时间午睡

如失眠持续超过3周，建议就医咨询。`:_.includes("谢谢")||_.includes("感谢")?"不客气！很高兴能帮助到您。如果您还有其他健康问题或需要进一步的建议，随时欢迎继续咨询。祝您身体健康！":`感谢您的咨询。我注意到您提到了"${y}"。

作为AI医疗助手，我可以为您提供：
- 常见疾病的基本信息和建议
- 健康生活方式指导
- 预防保健知识
- 用药安全提示

请您详细描述一下您的问题，比如：
- 具体症状是什么？
- 症状持续多久了？
- 是否有其他不适？

这样我可以给您更准确的建议。

重要提示：我的建议仅供参考，不能替代专业医疗诊断。如有严重或持续症状，请及时就医。`},x=async()=>{if(!t.trim())return;const y={id:s.length+1,text:t,sender:"user",timestamp:new Date};e([...s,y]),r(""),l(!0),setTimeout(()=>{const _=p(t),L={id:s.length+2,text:_,sender:"ai",timestamp:new Date};e(U=>[...U,L]),l(!1)},1500)},S=y=>{y.key==="Enter"&&!y.shiftKey&&(y.preventDefault(),x())},M=["感冒了怎么办？","如何改善睡眠？","高血压注意事项","健康饮食建议"],b=y=>{var _;r(y),(_=f.current)==null||_.focus()};return A.jsxs("div",{className:"h-screen w-full flex flex-col bg-gradient-to-br from-slate-50 to-blue-50 pb-24",children:[A.jsx("div",{className:"bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 pt-12 pb-4 flex-shrink-0 safe-area-inset-top shadow-md",children:A.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[A.jsx("div",{className:"bg-white/20 p-2 rounded-xl flex-shrink-0 backdrop-blur-sm",children:A.jsx(Nd,{className:"w-6 h-6"})}),A.jsxs("div",{className:"flex-1 min-w-0",children:[A.jsx("h2",{className:"text-lg font-semibold",children:"智能小医生"}),A.jsx("p",{className:"text-xs text-blue-100",children:"在线 · 随时为您服务"})]})]})}),A.jsx("div",{className:"flex-1 overflow-y-auto px-4 py-4 pb-48 min-h-0",children:A.jsxs("div",{className:"space-y-4",children:[s.map(y=>A.jsxs("div",{className:`flex gap-2 ${y.sender==="user"?"justify-end":"justify-start"}`,children:[y.sender==="ai"&&A.jsx("div",{className:"bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-xl h-fit flex-shrink-0 shadow-sm",children:A.jsx(Nd,{className:"w-4 h-4 text-white"})}),A.jsxs("div",{className:`max-w-[75%] rounded-2xl px-4 py-3 ${y.sender==="user"?"bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-sm shadow-md":"bg-white text-gray-900 rounded-tl-sm shadow-sm"}`,children:[A.jsx("p",{className:"text-sm whitespace-pre-wrap leading-relaxed break-words",children:y.text}),A.jsx("p",{className:`text-xs mt-2 ${y.sender==="user"?"text-blue-100":"text-gray-400"}`,children:y.timestamp.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit"})})]}),y.sender==="user"&&A.jsx("div",{className:"bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-xl h-fit flex-shrink-0 shadow-sm",children:A.jsx(ev,{className:"w-4 h-4 text-white"})})]},y.id)),o&&A.jsxs("div",{className:"flex gap-2 justify-start",children:[A.jsx("div",{className:"bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-xl h-fit flex-shrink-0 shadow-sm",children:A.jsx(Nd,{className:"w-4 h-4 text-white"})}),A.jsx("div",{className:"bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm",children:A.jsxs("div",{className:"flex items-center gap-2",children:[A.jsx(hy,{className:"w-4 h-4 animate-spin text-blue-600"}),A.jsx("span",{className:"text-sm text-gray-600",children:"AI正在思考..."})]})})]}),A.jsx("div",{ref:h})]})}),s.length===1&&u&&A.jsx("div",{className:"fixed bottom-52 left-0 right-0 px-4 pb-4 bg-gradient-to-t from-blue-50 via-blue-50 to-transparent pt-4 pointer-events-none z-10",children:A.jsxs("div",{className:"pointer-events-auto",children:[A.jsxs("div",{className:"flex items-center justify-between mb-2",children:[A.jsxs("div",{className:"flex items-center gap-2",children:[A.jsx(Ay,{className:"w-4 h-4 text-blue-600 flex-shrink-0 animate-pulse"}),A.jsx("span",{className:"text-sm text-gray-600 font-medium",children:"快速咨询"})]}),A.jsx("button",{onClick:()=>d(!1),className:"text-gray-400 hover:text-gray-600 transition-colors p-1",children:A.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[A.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),A.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})})]}),A.jsx("div",{className:"grid grid-cols-2 gap-2",children:M.map((y,_)=>A.jsx("button",{onClick:()=>b(y),className:"text-left text-sm px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg active:scale-95 transition-all hover:-translate-y-0.5",children:y},_))})]})}),A.jsxs("div",{className:"fixed bottom-16 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-200/80 p-5 pb-8 safe-area-inset-bottom flex-shrink-0 shadow-lg z-20",children:[A.jsxs("div",{className:"flex gap-2 items-end",children:[A.jsx(Es,{ref:f,value:t,onChange:y=>r(y.target.value),onKeyPress:S,placeholder:"输入您的健康问题...",className:"flex-1 rounded-2xl h-12 text-base resize-none border-gray-200 focus:border-blue-500 transition-all"}),A.jsx(ts,{onClick:x,disabled:!t.trim()||o,size:"icon",className:"h-12 w-12 rounded-2xl flex-shrink-0 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg transition-all",children:A.jsx(My,{className:"w-5 h-5"})})]}),A.jsx("p",{className:"text-xs text-gray-500 text-center mt-3 whitespace-normal break-words",children:"AI建议仅供参考，不能替代专业医疗诊断"})]})]})}function fM(s,e=[]){let t=[];function r(l,u){const d=xe.createContext(u),h=t.length;t=[...t,u];const f=p=>{var _;const{scope:x,children:S,...M}=p,b=((_=x==null?void 0:x[s])==null?void 0:_[h])||d,y=xe.useMemo(()=>M,Object.values(M));return A.jsx(b.Provider,{value:y,children:S})};f.displayName=l+"Provider";function g(p,x){var b;const S=((b=x==null?void 0:x[s])==null?void 0:b[h])||d,M=xe.useContext(S);if(M)return M;if(u!==void 0)return u;throw new Error(`\`${p}\` must be used within \`${l}\``)}return[f,g]}const o=()=>{const l=t.map(u=>xe.createContext(u));return function(d){const h=(d==null?void 0:d[s])||l;return xe.useMemo(()=>({[`__scope${s}`]:{...d,[s]:h}}),[d,h])}};return o.scopeName=s,[r,hM(o,...e)]}function hM(...s){const e=s[0];if(s.length===1)return e;const t=()=>{const r=s.map(o=>({useScope:o(),scopeName:o.scopeName}));return function(l){const u=r.reduce((d,{useScope:h,scopeName:f})=>{const p=h(l)[`__scope${f}`];return{...d,...p}},{});return xe.useMemo(()=>({[`__scope${e.scopeName}`]:u}),[u])}};return t.scopeName=e.scopeName,t}function pM(s){const e=xe.useRef(s);return xe.useEffect(()=>{e.current=s}),xe.useMemo(()=>(...t)=>{var r;return(r=e.current)==null?void 0:r.call(e,...t)},[])}var xv=globalThis!=null&&globalThis.document?xe.useLayoutEffect:()=>{},Eh="Avatar",[mM]=fM(Eh),[gM,_v]=mM(Eh),yv=xe.forwardRef((s,e)=>{const{__scopeAvatar:t,...r}=s,[o,l]=xe.useState("idle");return A.jsx(gM,{scope:t,imageLoadingStatus:o,onImageLoadingStatusChange:l,children:A.jsx(Gc.span,{...r,ref:e})})});yv.displayName=Eh;var Sv="AvatarImage",vM=xe.forwardRef((s,e)=>{const{__scopeAvatar:t,src:r,onLoadingStatusChange:o=()=>{},...l}=s,u=_v(Sv,t),d=xM(r,l.referrerPolicy),h=pM(f=>{o(f),u.onImageLoadingStatusChange(f)});return xv(()=>{d!=="idle"&&h(d)},[d,h]),d==="loaded"?A.jsx(Gc.img,{...l,ref:e,src:r}):null});vM.displayName=Sv;var Mv="AvatarFallback",bv=xe.forwardRef((s,e)=>{const{__scopeAvatar:t,delayMs:r,...o}=s,l=_v(Mv,t),[u,d]=xe.useState(r===void 0);return xe.useEffect(()=>{if(r!==void 0){const h=window.setTimeout(()=>d(!0),r);return()=>window.clearTimeout(h)}},[r]),u&&l.imageLoadingStatus!=="loaded"?A.jsx(Gc.span,{...o,ref:e}):null});bv.displayName=Mv;function xM(s,e){const[t,r]=xe.useState("idle");return xv(()=>{if(!s){r("error");return}let o=!0;const l=new window.Image,u=d=>()=>{o&&r(d)};return r("loading"),l.onload=u("loaded"),l.onerror=u("error"),l.src=s,e&&(l.referrerPolicy=e),()=>{o=!1}},[s,e]),t}var _M=yv,yM=bv;function SM({className:s,...e}){return A.jsx(_M,{"data-slot":"avatar",className:Ls("relative flex size-10 shrink-0 overflow-hidden rounded-full",s),...e})}function MM({className:s,...e}){return A.jsx(yM,{"data-slot":"avatar-fallback",className:Ls("bg-muted flex size-full items-center justify-center rounded-full",s),...e})}function bM({userName:s,userEmail:e,onLogout:t,onNavigate:r}){const{language:o}=Fa(),l=[{label:pt("consultationCount",o),value:"12",icon:vg,color:"text-sky-600",bgColor:"bg-sky-50"},{label:pt("healthScore",o),value:"85",icon:gg,color:"text-rose-600",bgColor:"bg-rose-50"},{label:pt("usageDays",o),value:"30",icon:mg,color:"text-emerald-600",bgColor:"bg-emerald-50"},{label:pt("healthBadges",o),value:"5",icon:pg,color:"text-violet-600",bgColor:"bg-violet-50"}],u=[{items:[{icon:gg,label:pt("healthProfile",o),color:"text-rose-600",bgColor:"bg-rose-50"},{icon:mg,label:pt("appointmentRecords",o),color:"text-sky-600",bgColor:"bg-sky-50"},{icon:vg,label:pt("consultationHistory",o),color:"text-emerald-600",bgColor:"bg-emerald-50"}]},{items:[{icon:ey,label:pt("notifications",o),color:"text-amber-600",bgColor:"bg-amber-50"},{icon:Ey,label:pt("privacySettings",o),color:"text-violet-600",bgColor:"bg-violet-50"},{icon:ly,label:pt("languageSettings",o),color:"text-blue-600",bgColor:"bg-blue-50"},{icon:xg,label:pt("accountSettings",o),color:"text-slate-600",bgColor:"bg-slate-50"}]},{items:[{icon:oy,label:pt("helpCenter",o),color:"text-sky-600",bgColor:"bg-sky-50"},{icon:pg,label:pt("aboutUs",o),color:"text-indigo-600",bgColor:"bg-indigo-50"}]}];return A.jsx("div",{className:"h-screen w-full flex flex-col bg-gradient-to-br from-slate-50 to-blue-50",children:A.jsxs("div",{className:"flex-1 overflow-y-auto pb-24 scrollbar-hide",children:[A.jsxs("div",{className:"relative bg-white pt-14 pb-10 px-6 rounded-b-[3rem] shadow-md overflow-hidden",children:[A.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-sky-100 rounded-full blur-3xl opacity-60 -mr-20 -mt-20 pointer-events-none animate-pulse"}),A.jsx("div",{className:"absolute top-20 left-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-60 pointer-events-none animate-pulse",style:{animationDelay:"1s"}}),A.jsx("div",{className:"absolute bottom-0 left-20 w-48 h-48 bg-blue-50 rounded-full blur-3xl opacity-40 pointer-events-none"}),A.jsxs("div",{className:"relative flex items-center gap-5 mb-9",children:[A.jsx(SM,{className:"w-24 h-24 border-4 border-white shadow-2xl shadow-slate-200/60 animate-float",children:A.jsx(MM,{className:"bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-600 text-white text-2xl font-bold",children:s.charAt(0).toUpperCase()})}),A.jsxs("div",{className:"flex-1 min-w-0",children:[A.jsx("h1",{className:"text-[2.25rem] font-bold text-slate-900 truncate mb-1.5",children:s}),A.jsxs("p",{className:"text-sm text-slate-500 truncate font-medium flex items-center gap-2",children:[A.jsx(vy,{className:"w-4 h-4"}),e]})]}),A.jsx("button",{className:"p-3 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full text-slate-600 hover:from-slate-200 hover:to-slate-300 transition-all duration-300 shadow-md hover:shadow-lg group",children:A.jsx(xg,{className:"w-5.5 h-5.5 group-hover:rotate-90 transition-transform duration-300"})})]}),A.jsx("div",{className:"grid grid-cols-4 gap-4",children:l.map((d,h)=>A.jsxs("div",{className:"bg-slate-50/90 backdrop-blur-sm rounded-2xl p-4 text-center border border-slate-100 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group",children:[A.jsx("div",{className:`w-9 h-9 ${d.bgColor} rounded-xl flex items-center justify-center mx-auto mb-2.5 group-hover:scale-110 transition-transform duration-300`,children:A.jsx(d.icon,{className:`w-4.5 h-4.5 ${d.color}`})}),A.jsx("div",{className:"text-xl font-bold text-slate-900 mb-1",children:d.value}),A.jsx("div",{className:"text-xs text-slate-500 font-medium",children:d.label})]},h))})]}),A.jsxs("div",{className:"px-6 mt-7 space-y-6",children:[u.map((d,h)=>A.jsx("div",{className:"bg-white/95 backdrop-blur-lg rounded-2.5xl shadow-lg shadow-slate-200/60 overflow-hidden border border-slate-100/80",children:d.items.map((f,g)=>A.jsxs("button",{onClick:()=>{f.label===pt("languageSettings",o)&&r&&r("language")},className:"w-full flex items-center justify-between p-5 hover:bg-slate-50/50 active:bg-slate-100 transition-all duration-300 border-b border-slate-50/80 last:border-0 group",children:[A.jsxs("div",{className:"flex items-center gap-4.5 flex-1 min-w-0",children:[A.jsx("div",{className:`w-11 h-11 ${f.bgColor} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`,children:A.jsx(f.icon,{className:`w-5.5 h-5.5 ${f.color}`})}),A.jsx("span",{className:"text-slate-700 font-semibold truncate",children:f.label})]}),A.jsx(ry,{className:"w-5.5 h-5.5 text-slate-300 group-hover:translate-x-1 transition-transform duration-300"})]},g))},h)),A.jsxs("button",{onClick:t,className:"w-full flex items-center justify-center gap-2.5 p-5 bg-gradient-to-br from-red-50 to-rose-50 rounded-2.5xl text-red-600 hover:from-red-100 hover:to-rose-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] border border-red-100",children:[A.jsx(my,{className:"w-5.5 h-5.5 flex-shrink-0"}),A.jsx("span",{className:"font-semibold",children:pt("logout",o)})]})]}),A.jsx("div",{className:"text-center mt-9 mb-8 flex-shrink-0",children:A.jsxs("p",{className:"text-xs text-gray-400 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full inline-block",children:[pt("appName",o)," v1.0.0"]})})]})})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Th="182",gr={ROTATE:0,DOLLY:1,PAN:2},Jr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wM=0,Ig=1,EM=2,Rc=1,TM=2,Ta=3,_r=0,Yn=1,pr=2,vr=0,bo=1,Ug=2,Fg=3,kg=4,AM=5,bs=100,CM=101,RM=102,PM=103,NM=104,LM=200,DM=201,IM=202,UM=203,Ef=204,Tf=205,FM=206,kM=207,OM=208,BM=209,zM=210,VM=211,HM=212,GM=213,WM=214,Af=0,Cf=1,Rf=2,To=3,Pf=4,Nf=5,Lf=6,Df=7,Wc=0,jM=1,XM=2,Yi=0,wv=1,Ev=2,Tv=3,Av=4,Cv=5,Rv=6,Pv=7,Nv=300,Ps=301,Ao=302,If=303,Uf=304,jc=306,Fc=1e3,mr=1001,Ff=1002,Nn=1003,YM=1004,tc=1005,Bn=1006,Fd=1007,As=1008,ci=1009,Lv=1010,Dv=1011,Na=1012,Ah=1013,Ki=1014,ji=1015,yr=1016,Ch=1017,Rh=1018,La=1020,Iv=35902,Uv=35899,Fv=1021,kv=1022,Li=1023,Sr=1026,Cs=1027,Ov=1028,Ph=1029,Co=1030,Nh=1031,Lh=1033,Pc=33776,Nc=33777,Lc=33778,Dc=33779,kf=35840,Of=35841,Bf=35842,zf=35843,Vf=36196,Hf=37492,Gf=37496,Wf=37488,jf=37489,Xf=37490,Yf=37491,qf=37808,$f=37809,Kf=37810,Zf=37811,Qf=37812,Jf=37813,eh=37814,th=37815,nh=37816,ih=37817,rh=37818,sh=37819,oh=37820,ah=37821,lh=36492,ch=36494,uh=36495,dh=36283,fh=36284,hh=36285,ph=36286,qM=3200,Dh=0,$M=1,Zr="",En="srgb",Ro="srgb-linear",kc="linear",Gt="srgb",ro=7680,Og=519,KM=512,ZM=513,QM=514,Ih=515,JM=516,eb=517,Uh=518,tb=519,Bg=35044,zg="300 es",Xi=2e3,Oc=2001;function Bv(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Da(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nb(){const s=Da("canvas");return s.style.display="block",s}const Vg={};function Hg(...s){const e="THREE."+s.shift();console.log(e,...s)}function mt(...s){const e="THREE."+s.shift();console.warn(e,...s)}function Bt(...s){const e="THREE."+s.shift();console.error(e,...s)}function Ia(...s){const e=s.join(" ");e in Vg||(Vg[e]=!0,mt(...s))}function ib(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}class Ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ic=Math.PI/180,mh=180/Math.PI;function Oa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[r&255]+kn[r>>8&255]+kn[r>>16&255]+kn[r>>24&255]).toLowerCase()}function Lt(s,e,t){return Math.max(e,Math.min(t,s))}function rb(s,e){return(s%e+e)%e}function kd(s,e,t){return(1-t)*s+t*e}function xa(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ei(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const sb={DEG2RAD:Ic};class yt{constructor(e=0,t=0){yt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Lt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Lt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ns{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,d){let h=r[o+0],f=r[o+1],g=r[o+2],p=r[o+3],x=l[u+0],S=l[u+1],M=l[u+2],b=l[u+3];if(d<=0){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=p;return}if(d>=1){e[t+0]=x,e[t+1]=S,e[t+2]=M,e[t+3]=b;return}if(p!==b||h!==x||f!==S||g!==M){let y=h*x+f*S+g*M+p*b;y<0&&(x=-x,S=-S,M=-M,b=-b,y=-y);let _=1-d;if(y<.9995){const L=Math.acos(y),U=Math.sin(L);_=Math.sin(_*L)/U,d=Math.sin(d*L)/U,h=h*_+x*d,f=f*_+S*d,g=g*_+M*d,p=p*_+b*d}else{h=h*_+x*d,f=f*_+S*d,g=g*_+M*d,p=p*_+b*d;const L=1/Math.sqrt(h*h+f*f+g*g+p*p);h*=L,f*=L,g*=L,p*=L}}e[t]=h,e[t+1]=f,e[t+2]=g,e[t+3]=p}static multiplyQuaternionsFlat(e,t,r,o,l,u){const d=r[o],h=r[o+1],f=r[o+2],g=r[o+3],p=l[u],x=l[u+1],S=l[u+2],M=l[u+3];return e[t]=d*M+g*p+h*S-f*x,e[t+1]=h*M+g*x+f*p-d*S,e[t+2]=f*M+g*S+d*x-h*p,e[t+3]=g*M-d*p-h*x-f*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,f=d(r/2),g=d(o/2),p=d(l/2),x=h(r/2),S=h(o/2),M=h(l/2);switch(u){case"XYZ":this._x=x*g*p+f*S*M,this._y=f*S*p-x*g*M,this._z=f*g*M+x*S*p,this._w=f*g*p-x*S*M;break;case"YXZ":this._x=x*g*p+f*S*M,this._y=f*S*p-x*g*M,this._z=f*g*M-x*S*p,this._w=f*g*p+x*S*M;break;case"ZXY":this._x=x*g*p-f*S*M,this._y=f*S*p+x*g*M,this._z=f*g*M+x*S*p,this._w=f*g*p-x*S*M;break;case"ZYX":this._x=x*g*p-f*S*M,this._y=f*S*p+x*g*M,this._z=f*g*M-x*S*p,this._w=f*g*p+x*S*M;break;case"YZX":this._x=x*g*p+f*S*M,this._y=f*S*p+x*g*M,this._z=f*g*M-x*S*p,this._w=f*g*p-x*S*M;break;case"XZY":this._x=x*g*p-f*S*M,this._y=f*S*p-x*g*M,this._z=f*g*M+x*S*p,this._w=f*g*p+x*S*M;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],f=t[2],g=t[6],p=t[10],x=r+d+p;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(g-h)*S,this._y=(l-f)*S,this._z=(u-o)*S}else if(r>d&&r>p){const S=2*Math.sqrt(1+r-d-p);this._w=(g-h)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(l+f)/S}else if(d>p){const S=2*Math.sqrt(1+d-r-p);this._w=(l-f)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(h+g)/S}else{const S=2*Math.sqrt(1+p-r-d);this._w=(u-o)/S,this._x=(l+f)/S,this._y=(h+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,f=t._z,g=t._w;return this._x=r*g+u*d+o*f-l*h,this._y=o*g+u*h+l*d-r*f,this._z=l*g+u*f+r*h-o*d,this._w=u*g-r*d-o*h-l*f,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let r=e._x,o=e._y,l=e._z,u=e._w,d=this.dot(e);d<0&&(r=-r,o=-o,l=-l,u=-u,d=-d);let h=1-t;if(d<.9995){const f=Math.acos(d),g=Math.sin(f);h=Math.sin(h*f)/g,t=Math.sin(t*f)/g,this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this._onChangeCallback()}else this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,t=0,r=0){J.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,f=2*(u*o-d*r),g=2*(d*t-l*o),p=2*(l*r-u*t);return this.x=t+h*f+u*p-d*g,this.y=r+h*g+d*f-l*p,this.z=o+h*p+l*g-u*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Lt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-r*h,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Od.copy(this).projectOnVector(e),this.sub(Od)}reflect(e){return this.sub(Od.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Lt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Od=new J,Gg=new Ns;class Et{constructor(e,t,r,o,l,u,d,h,f){Et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,f)}set(e,t,r,o,l,u,d,h,f){const g=this.elements;return g[0]=e,g[1]=o,g[2]=d,g[3]=t,g[4]=l,g[5]=h,g[6]=r,g[7]=u,g[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[3],h=r[6],f=r[1],g=r[4],p=r[7],x=r[2],S=r[5],M=r[8],b=o[0],y=o[3],_=o[6],L=o[1],U=o[4],D=o[7],k=o[2],R=o[5],O=o[8];return l[0]=u*b+d*L+h*k,l[3]=u*y+d*U+h*R,l[6]=u*_+d*D+h*O,l[1]=f*b+g*L+p*k,l[4]=f*y+g*U+p*R,l[7]=f*_+g*D+p*O,l[2]=x*b+S*L+M*k,l[5]=x*y+S*U+M*R,l[8]=x*_+S*D+M*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],f=e[7],g=e[8];return t*u*g-t*d*f-r*l*g+r*d*h+o*l*f-o*u*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],f=e[7],g=e[8],p=g*u-d*f,x=d*h-g*l,S=f*l-u*h,M=t*p+r*x+o*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/M;return e[0]=p*b,e[1]=(o*f-g*r)*b,e[2]=(d*r-o*u)*b,e[3]=x*b,e[4]=(g*t-o*h)*b,e[5]=(o*l-d*t)*b,e[6]=S*b,e[7]=(r*h-f*t)*b,e[8]=(u*t-r*l)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,d){const h=Math.cos(l),f=Math.sin(l);return this.set(r*h,r*f,-r*(h*u+f*d)+u+e,-o*f,o*h,-o*(-f*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Bd.makeScale(e,t)),this}rotate(e){return this.premultiply(Bd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Bd=new Et,Wg=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jg=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ob(){const s={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Gt&&(o.r=xr(o.r),o.g=xr(o.g),o.b=xr(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Gt&&(o.r=wo(o.r),o.g=wo(o.g),o.b=wo(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Zr?kc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,l){return Ia("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(o,l)},toWorkingColorSpace:function(o,l){return Ia("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(o,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Ro]:{primaries:e,whitePoint:r,transfer:kc,toXYZ:Wg,fromXYZ:jg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:r,transfer:Gt,toXYZ:Wg,fromXYZ:jg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),s}const It=ob();function xr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let so;class ab{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{so===void 0&&(so=Da("canvas")),so.width=e.width,so.height=e.height;const o=so.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=so}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Da("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=xr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(xr(t[r]/255)*255):t[r]=xr(t[r]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lb=0;class Fh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=Oa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(zd(o[u].image)):l.push(zd(o[u]))}else l=zd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function zd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ab.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}let cb=0;const Vd=new J;class zn extends Ds{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,r=mr,o=mr,l=Bn,u=As,d=Li,h=ci,f=zn.DEFAULT_ANISOTROPY,g=Zr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=Oa(),this.name="",this.source=new Fh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=f,this.format=d,this.internalFormat=null,this.type=h,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vd).x}get height(){return this.source.getSize(Vd).y}get depth(){return this.source.getSize(Vd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fc:e.x=e.x-Math.floor(e.x);break;case mr:e.x=e.x<0?0:1;break;case Ff:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fc:e.y=e.y-Math.floor(e.y);break;case mr:e.y=e.y<0?0:1;break;case Ff:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Nv;zn.DEFAULT_ANISOTROPY=1;class an{constructor(e=0,t=0,r=0,o=1){an.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,f=h[0],g=h[4],p=h[8],x=h[1],S=h[5],M=h[9],b=h[2],y=h[6],_=h[10];if(Math.abs(g-x)<.01&&Math.abs(p-b)<.01&&Math.abs(M-y)<.01){if(Math.abs(g+x)<.1&&Math.abs(p+b)<.1&&Math.abs(M+y)<.1&&Math.abs(f+S+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const U=(f+1)/2,D=(S+1)/2,k=(_+1)/2,R=(g+x)/4,O=(p+b)/4,H=(M+y)/4;return U>D&&U>k?U<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(U),o=R/r,l=O/r):D>k?D<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(D),r=R/o,l=H/o):k<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(k),r=O/l,o=H/l),this.set(r,o,l,t),this}let L=Math.sqrt((y-M)*(y-M)+(p-b)*(p-b)+(x-g)*(x-g));return Math.abs(L)<.001&&(L=1),this.x=(y-M)/L,this.y=(p-b)/L,this.z=(x-g)/L,this.w=Math.acos((f+S+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Lt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ub extends Ds{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t);const o={width:e,height:t,depth:r.depth},l=new zn(o);this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Fh(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends ub{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class zv extends zn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class db extends zn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ba{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,Ci):Ci.fromBufferAttribute(l,u),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),nc.copy(r.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),ic.subVectors(this.max,_a),oo.subVectors(e.a,_a),ao.subVectors(e.b,_a),lo.subVectors(e.c,_a),Gr.subVectors(ao,oo),Wr.subVectors(lo,ao),vs.subVectors(oo,lo);let t=[0,-Gr.z,Gr.y,0,-Wr.z,Wr.y,0,-vs.z,vs.y,Gr.z,0,-Gr.x,Wr.z,0,-Wr.x,vs.z,0,-vs.x,-Gr.y,Gr.x,0,-Wr.y,Wr.x,0,-vs.y,vs.x,0];return!Hd(t,oo,ao,lo,ic)||(t=[1,0,0,0,1,0,0,0,1],!Hd(t,oo,ao,lo,ic))?!1:(rc.crossVectors(Gr,Wr),t=[rc.x,rc.y,rc.z],Hd(t,oo,ao,lo,ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const lr=[new J,new J,new J,new J,new J,new J,new J,new J],Ci=new J,nc=new Ba,oo=new J,ao=new J,lo=new J,Gr=new J,Wr=new J,vs=new J,_a=new J,ic=new J,rc=new J,xs=new J;function Hd(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){xs.fromArray(s,l);const d=o.x*Math.abs(xs.x)+o.y*Math.abs(xs.y)+o.z*Math.abs(xs.z),h=e.dot(xs),f=t.dot(xs),g=r.dot(xs);if(Math.max(-Math.max(h,f,g),Math.min(h,f,g))>d)return!1}return!0}const fb=new Ba,ya=new J,Gd=new J;class za{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):fb.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);const t=ya.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(ya,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(Gd)),this.expandByPoint(ya.copy(e.center).sub(Gd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const cr=new J,Wd=new J,sc=new J,jr=new J,jd=new J,oc=new J,Xd=new J;class Xc{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cr.copy(this.origin).addScaledVector(this.direction,t),cr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Wd.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),jr.copy(this.origin).sub(Wd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(sc),d=jr.dot(this.direction),h=-jr.dot(sc),f=jr.lengthSq(),g=Math.abs(1-u*u);let p,x,S,M;if(g>0)if(p=u*h-d,x=u*d-h,M=l*g,p>=0)if(x>=-M)if(x<=M){const b=1/g;p*=b,x*=b,S=p*(p+u*x+2*d)+x*(u*p+x+2*h)+f}else x=l,p=Math.max(0,-(u*x+d)),S=-p*p+x*(x+2*h)+f;else x=-l,p=Math.max(0,-(u*x+d)),S=-p*p+x*(x+2*h)+f;else x<=-M?(p=Math.max(0,-(-u*l+d)),x=p>0?-l:Math.min(Math.max(-l,-h),l),S=-p*p+x*(x+2*h)+f):x<=M?(p=0,x=Math.min(Math.max(-l,-h),l),S=x*(x+2*h)+f):(p=Math.max(0,-(u*l+d)),x=p>0?l:Math.min(Math.max(-l,-h),l),S=-p*p+x*(x+2*h)+f);else x=u>0?-l:l,p=Math.max(0,-(u*x+d)),S=-p*p+x*(x+2*h)+f;return r&&r.copy(this.origin).addScaledVector(this.direction,p),o&&o.copy(Wd).addScaledVector(sc,x),S}intersectSphere(e,t){cr.subVectors(e.center,this.origin);const r=cr.dot(this.direction),o=cr.dot(cr)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,d,h;const f=1/this.direction.x,g=1/this.direction.y,p=1/this.direction.z,x=this.origin;return f>=0?(r=(e.min.x-x.x)*f,o=(e.max.x-x.x)*f):(r=(e.max.x-x.x)*f,o=(e.min.x-x.x)*f),g>=0?(l=(e.min.y-x.y)*g,u=(e.max.y-x.y)*g):(l=(e.max.y-x.y)*g,u=(e.min.y-x.y)*g),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),p>=0?(d=(e.min.z-x.z)*p,h=(e.max.z-x.z)*p):(d=(e.max.z-x.z)*p,h=(e.min.z-x.z)*p),r>h||d>o)||((d>r||r!==r)&&(r=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,cr)!==null}intersectTriangle(e,t,r,o,l){jd.subVectors(t,e),oc.subVectors(r,e),Xd.crossVectors(jd,oc);let u=this.direction.dot(Xd),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;jr.subVectors(this.origin,e);const h=d*this.direction.dot(oc.crossVectors(jr,oc));if(h<0)return null;const f=d*this.direction.dot(jd.cross(jr));if(f<0||h+f>u)return null;const g=-d*jr.dot(Xd);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(e,t,r,o,l,u,d,h,f,g,p,x,S,M,b,y){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,f,g,p,x,S,M,b,y)}set(e,t,r,o,l,u,d,h,f,g,p,x,S,M,b,y){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=o,_[1]=l,_[5]=u,_[9]=d,_[13]=h,_[2]=f,_[6]=g,_[10]=p,_[14]=x,_[3]=S,_[7]=M,_[11]=b,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,r=e.elements,o=1/co.setFromMatrixColumn(e,0).length(),l=1/co.setFromMatrixColumn(e,1).length(),u=1/co.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(o),f=Math.sin(o),g=Math.cos(l),p=Math.sin(l);if(e.order==="XYZ"){const x=u*g,S=u*p,M=d*g,b=d*p;t[0]=h*g,t[4]=-h*p,t[8]=f,t[1]=S+M*f,t[5]=x-b*f,t[9]=-d*h,t[2]=b-x*f,t[6]=M+S*f,t[10]=u*h}else if(e.order==="YXZ"){const x=h*g,S=h*p,M=f*g,b=f*p;t[0]=x+b*d,t[4]=M*d-S,t[8]=u*f,t[1]=u*p,t[5]=u*g,t[9]=-d,t[2]=S*d-M,t[6]=b+x*d,t[10]=u*h}else if(e.order==="ZXY"){const x=h*g,S=h*p,M=f*g,b=f*p;t[0]=x-b*d,t[4]=-u*p,t[8]=M+S*d,t[1]=S+M*d,t[5]=u*g,t[9]=b-x*d,t[2]=-u*f,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const x=u*g,S=u*p,M=d*g,b=d*p;t[0]=h*g,t[4]=M*f-S,t[8]=x*f+b,t[1]=h*p,t[5]=b*f+x,t[9]=S*f-M,t[2]=-f,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const x=u*h,S=u*f,M=d*h,b=d*f;t[0]=h*g,t[4]=b-x*p,t[8]=M*p+S,t[1]=p,t[5]=u*g,t[9]=-d*g,t[2]=-f*g,t[6]=S*p+M,t[10]=x-b*p}else if(e.order==="XZY"){const x=u*h,S=u*f,M=d*h,b=d*f;t[0]=h*g,t[4]=-p,t[8]=f*g,t[1]=x*p+b,t[5]=u*g,t[9]=S*p-M,t[2]=M*p-S,t[6]=d*g,t[10]=b*p+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hb,e,pb)}lookAt(e,t,r){const o=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Xr.crossVectors(r,ai),Xr.lengthSq()===0&&(Math.abs(r.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Xr.crossVectors(r,ai)),Xr.normalize(),ac.crossVectors(ai,Xr),o[0]=Xr.x,o[4]=ac.x,o[8]=ai.x,o[1]=Xr.y,o[5]=ac.y,o[9]=ai.y,o[2]=Xr.z,o[6]=ac.z,o[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[4],h=r[8],f=r[12],g=r[1],p=r[5],x=r[9],S=r[13],M=r[2],b=r[6],y=r[10],_=r[14],L=r[3],U=r[7],D=r[11],k=r[15],R=o[0],O=o[4],H=o[8],T=o[12],P=o[1],G=o[5],Q=o[9],ee=o[13],he=o[2],ae=o[6],$=o[10],q=o[14],V=o[3],fe=o[7],se=o[11],F=o[15];return l[0]=u*R+d*P+h*he+f*V,l[4]=u*O+d*G+h*ae+f*fe,l[8]=u*H+d*Q+h*$+f*se,l[12]=u*T+d*ee+h*q+f*F,l[1]=g*R+p*P+x*he+S*V,l[5]=g*O+p*G+x*ae+S*fe,l[9]=g*H+p*Q+x*$+S*se,l[13]=g*T+p*ee+x*q+S*F,l[2]=M*R+b*P+y*he+_*V,l[6]=M*O+b*G+y*ae+_*fe,l[10]=M*H+b*Q+y*$+_*se,l[14]=M*T+b*ee+y*q+_*F,l[3]=L*R+U*P+D*he+k*V,l[7]=L*O+U*G+D*ae+k*fe,l[11]=L*H+U*Q+D*$+k*se,l[15]=L*T+U*ee+D*q+k*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],f=e[13],g=e[2],p=e[6],x=e[10],S=e[14],M=e[3],b=e[7],y=e[11],_=e[15],L=h*S-f*x,U=d*S-f*p,D=d*x-h*p,k=u*S-f*g,R=u*x-h*g,O=u*p-d*g;return t*(b*L-y*U+_*D)-r*(M*L-y*k+_*R)+o*(M*U-b*k+_*O)-l*(M*D-b*R+y*O)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],f=e[7],g=e[8],p=e[9],x=e[10],S=e[11],M=e[12],b=e[13],y=e[14],_=e[15],L=p*y*f-b*x*f+b*h*S-d*y*S-p*h*_+d*x*_,U=M*x*f-g*y*f-M*h*S+u*y*S+g*h*_-u*x*_,D=g*b*f-M*p*f+M*d*S-u*b*S-g*d*_+u*p*_,k=M*p*h-g*b*h-M*d*x+u*b*x+g*d*y-u*p*y,R=t*L+r*U+o*D+l*k;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/R;return e[0]=L*O,e[1]=(b*x*l-p*y*l-b*o*S+r*y*S+p*o*_-r*x*_)*O,e[2]=(d*y*l-b*h*l+b*o*f-r*y*f-d*o*_+r*h*_)*O,e[3]=(p*h*l-d*x*l-p*o*f+r*x*f+d*o*S-r*h*S)*O,e[4]=U*O,e[5]=(g*y*l-M*x*l+M*o*S-t*y*S-g*o*_+t*x*_)*O,e[6]=(M*h*l-u*y*l-M*o*f+t*y*f+u*o*_-t*h*_)*O,e[7]=(u*x*l-g*h*l+g*o*f-t*x*f-u*o*S+t*h*S)*O,e[8]=D*O,e[9]=(M*p*l-g*b*l-M*r*S+t*b*S+g*r*_-t*p*_)*O,e[10]=(u*b*l-M*d*l+M*r*f-t*b*f-u*r*_+t*d*_)*O,e[11]=(g*d*l-u*p*l-g*r*f+t*p*f+u*r*S-t*d*S)*O,e[12]=k*O,e[13]=(g*b*o-M*p*o+M*r*x-t*b*x-g*r*y+t*p*y)*O,e[14]=(M*d*o-u*b*o-M*r*h+t*b*h+u*r*y-t*d*y)*O,e[15]=(u*p*o-g*d*o+g*r*h-t*p*h-u*r*x+t*d*x)*O,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,d=e.y,h=e.z,f=l*u,g=l*d;return this.set(f*u+r,f*d-o*h,f*h+o*d,0,f*d+o*h,g*d+r,g*h-o*u,0,f*h-o*d,g*h+o*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,f=l+l,g=u+u,p=d+d,x=l*f,S=l*g,M=l*p,b=u*g,y=u*p,_=d*p,L=h*f,U=h*g,D=h*p,k=r.x,R=r.y,O=r.z;return o[0]=(1-(b+_))*k,o[1]=(S+D)*k,o[2]=(M-U)*k,o[3]=0,o[4]=(S-D)*R,o[5]=(1-(x+_))*R,o[6]=(y+L)*R,o[7]=0,o[8]=(M+U)*O,o[9]=(y-L)*O,o[10]=(1-(x+b))*O,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;if(e.x=o[12],e.y=o[13],e.z=o[14],this.determinant()===0)return r.set(1,1,1),t.identity(),this;let l=co.set(o[0],o[1],o[2]).length();const u=co.set(o[4],o[5],o[6]).length(),d=co.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),Ri.copy(this);const f=1/l,g=1/u,p=1/d;return Ri.elements[0]*=f,Ri.elements[1]*=f,Ri.elements[2]*=f,Ri.elements[4]*=g,Ri.elements[5]*=g,Ri.elements[6]*=g,Ri.elements[8]*=p,Ri.elements[9]*=p,Ri.elements[10]*=p,t.setFromRotationMatrix(Ri),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,o,l,u,d=Xi,h=!1){const f=this.elements,g=2*l/(t-e),p=2*l/(r-o),x=(t+e)/(t-e),S=(r+o)/(r-o);let M,b;if(h)M=l/(u-l),b=u*l/(u-l);else if(d===Xi)M=-(u+l)/(u-l),b=-2*u*l/(u-l);else if(d===Oc)M=-u/(u-l),b=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=g,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=p,f[9]=S,f[13]=0,f[2]=0,f[6]=0,f[10]=M,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,o,l,u,d=Xi,h=!1){const f=this.elements,g=2/(t-e),p=2/(r-o),x=-(t+e)/(t-e),S=-(r+o)/(r-o);let M,b;if(h)M=1/(u-l),b=u/(u-l);else if(d===Xi)M=-2/(u-l),b=-(u+l)/(u-l);else if(d===Oc)M=-1/(u-l),b=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=g,f[4]=0,f[8]=0,f[12]=x,f[1]=0,f[5]=p,f[9]=0,f[13]=S,f[2]=0,f[6]=0,f[10]=M,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const co=new J,Ri=new Qt,hb=new J(0,0,0),pb=new J(1,1,1),Xr=new J,ac=new J,ai=new J,Xg=new Qt,Yg=new Ns;class Di{constructor(e=0,t=0,r=0,o=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],f=o[5],g=o[9],p=o[2],x=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-p,l),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-u,f)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Lt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,f));break;case"YZX":this._z=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,f),this._y=Math.atan2(-p,l)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,f),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-g,S),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Xg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xg,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yg.setFromEuler(this),this.setFromQuaternion(Yg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class Vv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mb=0;const qg=new J,uo=new Ns,ur=new Qt,lc=new J,Sa=new J,gb=new J,vb=new Ns,$g=new J(1,0,0),Kg=new J(0,1,0),Zg=new J(0,0,1),Qg={type:"added"},xb={type:"removed"},fo={type:"childadded",child:null},Yd={type:"childremoved",child:null};class An extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=Oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new J,t=new Di,r=new Ns,o=new J(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Et}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis($g,e)}rotateY(e){return this.rotateOnAxis(Kg,e)}rotateZ(e){return this.rotateOnAxis(Zg,e)}translateOnAxis(e,t){return qg.copy(e).applyQuaternion(this.quaternion),this.position.add(qg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($g,e)}translateY(e){return this.translateOnAxis(Kg,e)}translateZ(e){return this.translateOnAxis(Zg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?lc.copy(e):lc.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(Sa,lc,this.up):ur.lookAt(lc,Sa,this.up),this.quaternion.setFromRotationMatrix(ur),o&&(ur.extractRotation(o.matrixWorld),uo.setFromRotationMatrix(ur),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qg),fo.child=e,this.dispatchEvent(fo),fo.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xb),Yd.child=e,this.dispatchEvent(Yd),Yd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qg),fo.child=e,this.dispatchEvent(fo),fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,gb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,vb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let f=0,g=h.length;f<g;f++){const p=h[f];l(e.shapes,p)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,f=this.material.length;h<f;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),f=u(e.textures),g=u(e.images),p=u(e.shapes),x=u(e.skeletons),S=u(e.animations),M=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),f.length>0&&(r.textures=f),g.length>0&&(r.images=g),p.length>0&&(r.shapes=p),x.length>0&&(r.skeletons=x),S.length>0&&(r.animations=S),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(d){const h=[];for(const f in d){const g=d[f];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}An.DEFAULT_UP=new J(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new J,dr=new J,qd=new J,fr=new J,ho=new J,po=new J,Jg=new J,$d=new J,Kd=new J,Zd=new J,Qd=new an,Jd=new an,ef=new an;class Ni{constructor(e=new J,t=new J,r=new J){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Pi.subVectors(e,t),o.cross(Pi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Pi.subVectors(o,t),dr.subVectors(r,t),qd.subVectors(e,t);const u=Pi.dot(Pi),d=Pi.dot(dr),h=Pi.dot(qd),f=dr.dot(dr),g=dr.dot(qd),p=u*f-d*d;if(p===0)return l.set(0,0,0),null;const x=1/p,S=(f*h-d*g)*x,M=(u*g-d*h)*x;return l.set(1-S-M,M,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,r,o,l,u,d,h){return this.getBarycoord(e,t,r,o,fr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,fr.x),h.addScaledVector(u,fr.y),h.addScaledVector(d,fr.z),h)}static getInterpolatedAttribute(e,t,r,o,l,u){return Qd.setScalar(0),Jd.setScalar(0),ef.setScalar(0),Qd.fromBufferAttribute(e,t),Jd.fromBufferAttribute(e,r),ef.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Qd,l.x),u.addScaledVector(Jd,l.y),u.addScaledVector(ef,l.z),u}static isFrontFacing(e,t,r,o){return Pi.subVectors(r,t),dr.subVectors(e,t),Pi.cross(dr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Pi.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Ni.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,d;ho.subVectors(o,r),po.subVectors(l,r),$d.subVectors(e,r);const h=ho.dot($d),f=po.dot($d);if(h<=0&&f<=0)return t.copy(r);Kd.subVectors(e,o);const g=ho.dot(Kd),p=po.dot(Kd);if(g>=0&&p<=g)return t.copy(o);const x=h*p-g*f;if(x<=0&&h>=0&&g<=0)return u=h/(h-g),t.copy(r).addScaledVector(ho,u);Zd.subVectors(e,l);const S=ho.dot(Zd),M=po.dot(Zd);if(M>=0&&S<=M)return t.copy(l);const b=S*f-h*M;if(b<=0&&f>=0&&M<=0)return d=f/(f-M),t.copy(r).addScaledVector(po,d);const y=g*M-S*p;if(y<=0&&p-g>=0&&S-M>=0)return Jg.subVectors(l,o),d=(p-g)/(p-g+(S-M)),t.copy(o).addScaledVector(Jg,d);const _=1/(y+b+x);return u=b*_,d=x*_,t.copy(r).addScaledVector(ho,u).addScaledVector(po,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yr={h:0,s:0,l:0},cc={h:0,s:0,l:0};function tf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class bt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=It.workingColorSpace){return this.r=e,this.g=t,this.b=r,It.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=It.workingColorSpace){if(e=rb(e,1),t=Lt(t,0,1),r=Lt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=tf(u,l,e+1/3),this.g=tf(u,l,e),this.b=tf(u,l,e-1/3)}return It.colorSpaceToWorking(this,o),this}setStyle(e,t=En){function r(l){l!==void 0&&parseFloat(l)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){const r=Hv[e.toLowerCase()];return r!==void 0?this.setHex(r,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=wo(e.r),this.g=wo(e.g),this.b=wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return It.workingToColorSpace(On.copy(this),e),Math.round(Lt(On.r*255,0,255))*65536+Math.round(Lt(On.g*255,0,255))*256+Math.round(Lt(On.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(On.copy(this),t);const r=On.r,o=On.g,l=On.b,u=Math.max(r,o,l),d=Math.min(r,o,l);let h,f;const g=(d+u)/2;if(d===u)h=0,f=0;else{const p=u-d;switch(f=g<=.5?p/(u+d):p/(2-u-d),u){case r:h=(o-l)/p+(o<l?6:0);break;case o:h=(l-r)/p+2;break;case l:h=(r-o)/p+4;break}h/=6}return e.h=h,e.s=f,e.l=g,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=En){It.workingToColorSpace(On.copy(this),e);const t=On.r,r=On.g,o=On.b;return e!==En?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Yr),this.setHSL(Yr.h+e,Yr.s+t,Yr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Yr),e.getHSL(cc);const r=kd(Yr.h,cc.h,t),o=kd(Yr.s,cc.s,t),l=kd(Yr.l,cc.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new bt;bt.NAMES=Hv;let _b=0;class Zi extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=Oa(),this.name="",this.type="Material",this.blending=bo,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ef,this.blendDst=Tf,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=To,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Og,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==bo&&(r.blending=this.blending),this.side!==_r&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ef&&(r.blendSrc=this.blendSrc),this.blendDst!==Tf&&(r.blendDst=this.blendDst),this.blendEquation!==bs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==To&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Og&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ro&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ro&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ro&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bc extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new J,uc=new yt;let yb=0;class $i{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Bg,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)uc.fromBufferAttribute(this,t),uc.applyMatrix3(e),this.setXY(t,uc.x,uc.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=xa(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=ei(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xa(t,this.array)),t}setX(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xa(t,this.array)),t}setY(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xa(t,this.array)),t}setW(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),r=ei(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),r=ei(r,this.array),o=ei(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),r=ei(r,this.array),o=ei(o,this.array),l=ei(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bg&&(e.usage=this.usage),e}}class Gv extends $i{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Wv extends $i{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class on extends $i{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Sb=0;const vi=new Qt,nf=new An,mo=new J,li=new Ba,Ma=new Ba,wn=new J;class Vn extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=Oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bv(e)?Wv:Gv)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new Et().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,r){return vi.makeTranslation(e,t,r),this.applyMatrix4(vi),this}scale(e,t,r){return vi.makeScale(e,t,r),this.applyMatrix4(vi),this}lookAt(e){return nf.lookAt(e),nf.updateMatrix(),this.applyMatrix4(nf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new on(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];li.setFromBufferAttribute(l),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new za);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const r=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Ma.setFromBufferAttribute(d),this.morphTargetsRelative?(wn.addVectors(li.min,Ma.min),li.expandByPoint(wn),wn.addVectors(li.max,Ma.max),li.expandByPoint(wn)):(li.expandByPoint(Ma.min),li.expandByPoint(Ma.max))}li.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)wn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(wn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let f=0,g=d.count;f<g;f++)wn.fromBufferAttribute(d,f),h&&(mo.fromBufferAttribute(e,f),wn.add(mo)),o=Math.max(o,r.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $i(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let H=0;H<r.count;H++)d[H]=new J,h[H]=new J;const f=new J,g=new J,p=new J,x=new yt,S=new yt,M=new yt,b=new J,y=new J;function _(H,T,P){f.fromBufferAttribute(r,H),g.fromBufferAttribute(r,T),p.fromBufferAttribute(r,P),x.fromBufferAttribute(l,H),S.fromBufferAttribute(l,T),M.fromBufferAttribute(l,P),g.sub(f),p.sub(f),S.sub(x),M.sub(x);const G=1/(S.x*M.y-M.x*S.y);isFinite(G)&&(b.copy(g).multiplyScalar(M.y).addScaledVector(p,-S.y).multiplyScalar(G),y.copy(p).multiplyScalar(S.x).addScaledVector(g,-M.x).multiplyScalar(G),d[H].add(b),d[T].add(b),d[P].add(b),h[H].add(y),h[T].add(y),h[P].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let H=0,T=L.length;H<T;++H){const P=L[H],G=P.start,Q=P.count;for(let ee=G,he=G+Q;ee<he;ee+=3)_(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}const U=new J,D=new J,k=new J,R=new J;function O(H){k.fromBufferAttribute(o,H),R.copy(k);const T=d[H];U.copy(T),U.sub(k.multiplyScalar(k.dot(T))).normalize(),D.crossVectors(R,T);const G=D.dot(h[H])<0?-1:1;u.setXYZW(H,U.x,U.y,U.z,G)}for(let H=0,T=L.length;H<T;++H){const P=L[H],G=P.start,Q=P.count;for(let ee=G,he=G+Q;ee<he;ee+=3)O(e.getX(ee+0)),O(e.getX(ee+1)),O(e.getX(ee+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new $i(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,S=r.count;x<S;x++)r.setXYZ(x,0,0,0);const o=new J,l=new J,u=new J,d=new J,h=new J,f=new J,g=new J,p=new J;if(e)for(let x=0,S=e.count;x<S;x+=3){const M=e.getX(x+0),b=e.getX(x+1),y=e.getX(x+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,b),u.fromBufferAttribute(t,y),g.subVectors(u,l),p.subVectors(o,l),g.cross(p),d.fromBufferAttribute(r,M),h.fromBufferAttribute(r,b),f.fromBufferAttribute(r,y),d.add(g),h.add(g),f.add(g),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(b,h.x,h.y,h.z),r.setXYZ(y,f.x,f.y,f.z)}else for(let x=0,S=t.count;x<S;x+=3)o.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),g.subVectors(u,l),p.subVectors(o,l),g.cross(p),r.setXYZ(x+0,g.x,g.y,g.z),r.setXYZ(x+1,g.x,g.y,g.z),r.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(d,h){const f=d.array,g=d.itemSize,p=d.normalized,x=new f.constructor(h.length*g);let S=0,M=0;for(let b=0,y=h.length;b<y;b++){d.isInterleavedBufferAttribute?S=h[b]*d.data.stride+d.offset:S=h[b]*g;for(let _=0;_<g;_++)x[M++]=f[S++]}return new $i(x,g,p)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vn,r=this.index.array,o=this.attributes;for(const d in o){const h=o[d],f=e(h,r);t.setAttribute(d,f)}const l=this.morphAttributes;for(const d in l){const h=[],f=l[d];for(let g=0,p=f.length;g<p;g++){const x=f[g],S=e(x,r);h.push(S)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const f=u[d];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const f in h)h[f]!==void 0&&(e[f]=h[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const f=r[h];e.data.attributes[h]=f.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const f=this.morphAttributes[h],g=[];for(let p=0,x=f.length;p<x;p++){const S=f[p];g.push(S.toJSON(e.data))}g.length>0&&(o[h]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const f in o){const g=o[f];this.setAttribute(f,g.clone(t))}const l=e.morphAttributes;for(const f in l){const g=[],p=l[f];for(let x=0,S=p.length;x<S;x++)g.push(p[x].clone(t));this.morphAttributes[f]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let f=0,g=u.length;f<g;f++){const p=u[f];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const e0=new Qt,_s=new Xc,dc=new za,t0=new J,fc=new J,hc=new J,pc=new J,rf=new J,mc=new J,n0=new J,gc=new J;class Tn extends An{constructor(e=new Vn,t=new Bc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){mc.set(0,0,0);for(let h=0,f=l.length;h<f;h++){const g=d[h],p=l[h];g!==0&&(rf.fromBufferAttribute(p,e),u?mc.addScaledVector(rf,g):mc.addScaledVector(rf.sub(t),g))}t.add(mc)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),dc.copy(r.boundingSphere),dc.applyMatrix4(l),_s.copy(e.ray).recast(e.near),!(dc.containsPoint(_s.origin)===!1&&(_s.intersectSphere(dc,t0)===null||_s.origin.distanceToSquared(t0)>(e.far-e.near)**2))&&(e0.copy(l).invert(),_s.copy(e.ray).applyMatrix4(e0),!(r.boundingBox!==null&&_s.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,f=l.attributes.uv,g=l.attributes.uv1,p=l.attributes.normal,x=l.groups,S=l.drawRange;if(d!==null)if(Array.isArray(u))for(let M=0,b=x.length;M<b;M++){const y=x[M],_=u[y.materialIndex],L=Math.max(y.start,S.start),U=Math.min(d.count,Math.min(y.start+y.count,S.start+S.count));for(let D=L,k=U;D<k;D+=3){const R=d.getX(D),O=d.getX(D+1),H=d.getX(D+2);o=vc(this,_,e,r,f,g,p,R,O,H),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),b=Math.min(d.count,S.start+S.count);for(let y=M,_=b;y<_;y+=3){const L=d.getX(y),U=d.getX(y+1),D=d.getX(y+2);o=vc(this,u,e,r,f,g,p,L,U,D),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let M=0,b=x.length;M<b;M++){const y=x[M],_=u[y.materialIndex],L=Math.max(y.start,S.start),U=Math.min(h.count,Math.min(y.start+y.count,S.start+S.count));for(let D=L,k=U;D<k;D+=3){const R=D,O=D+1,H=D+2;o=vc(this,_,e,r,f,g,p,R,O,H),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),b=Math.min(h.count,S.start+S.count);for(let y=M,_=b;y<_;y+=3){const L=y,U=y+1,D=y+2;o=vc(this,u,e,r,f,g,p,L,U,D),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function Mb(s,e,t,r,o,l,u,d){let h;if(e.side===Yn?h=r.intersectTriangle(u,l,o,!0,d):h=r.intersectTriangle(o,l,u,e.side===_r,d),h===null)return null;gc.copy(d),gc.applyMatrix4(s.matrixWorld);const f=t.ray.origin.distanceTo(gc);return f<t.near||f>t.far?null:{distance:f,point:gc.clone(),object:s}}function vc(s,e,t,r,o,l,u,d,h,f){s.getVertexPosition(d,fc),s.getVertexPosition(h,hc),s.getVertexPosition(f,pc);const g=Mb(s,e,t,r,fc,hc,pc,n0);if(g){const p=new J;Ni.getBarycoord(n0,fc,hc,pc,p),o&&(g.uv=Ni.getInterpolatedAttribute(o,d,h,f,p,new yt)),l&&(g.uv1=Ni.getInterpolatedAttribute(l,d,h,f,p,new yt)),u&&(g.normal=Ni.getInterpolatedAttribute(u,d,h,f,p,new J),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:h,c:f,normal:new J,materialIndex:0};Ni.getNormal(fc,hc,pc,x.normal),g.face=x,g.barycoord=p}return g}class Do extends Vn{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],f=[],g=[],p=[];let x=0,S=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new on(f,3)),this.setAttribute("normal",new on(g,3)),this.setAttribute("uv",new on(p,2));function M(b,y,_,L,U,D,k,R,O,H,T){const P=D/O,G=k/H,Q=D/2,ee=k/2,he=R/2,ae=O+1,$=H+1;let q=0,V=0;const fe=new J;for(let se=0;se<$;se++){const F=se*G-ee;for(let z=0;z<ae;z++){const ne=z*P-Q;fe[b]=ne*L,fe[y]=F*U,fe[_]=he,f.push(fe.x,fe.y,fe.z),fe[b]=0,fe[y]=0,fe[_]=R>0?1:-1,g.push(fe.x,fe.y,fe.z),p.push(z/O),p.push(1-se/H),q+=1}}for(let se=0;se<H;se++)for(let F=0;F<O;F++){const z=x+F+ae*se,ne=x+F+ae*(se+1),ve=x+(F+1)+ae*(se+1),Se=x+(F+1)+ae*se;h.push(z,ne,Se),h.push(ne,ve,Se),V+=6}d.addGroup(S,V,T),S+=V,x+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Po(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Xn(s){const e={};for(let t=0;t<s.length;t++){const r=Po(s[t]);for(const o in r)e[o]=r[o]}return e}function bb(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function jv(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}const wb={clone:Po,merge:Xn};var Eb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eb,this.fragmentShader=Tb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Po(e.uniforms),this.uniformsGroups=bb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Xv extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qr=new J,i0=new yt,r0=new yt;class yi extends Xv{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mh*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qr.x,qr.y).multiplyScalar(-e/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(qr.x,qr.y).multiplyScalar(-e/qr.z)}getViewSize(e,t){return this.getViewBounds(e,i0,r0),t.subVectors(r0,i0)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ic*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,f=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*r/f,o*=u.width/h,r*=u.height/f}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const go=-90,vo=1;class Ab extends An{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new yi(go,vo,e,t);o.layers=this.layers,this.add(o);const l=new yi(go,vo,e,t);l.layers=this.layers,this.add(l);const u=new yi(go,vo,e,t);u.layers=this.layers,this.add(u);const d=new yi(go,vo,e,t);d.layers=this.layers,this.add(d);const h=new yi(go,vo,e,t);h.layers=this.layers,this.add(h);const f=new yi(go,vo,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,d,h]=t;for(const f of t)this.remove(f);if(e===Xi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Oc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,f,g]=this.children,p=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,f),r.texture.generateMipmaps=b,e.setRenderTarget(r,5,o),e.render(t,g),e.setRenderTarget(p,x,S),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Yv extends zn{constructor(e=[],t=Ps,r,o,l,u,d,h,f,g){super(e,t,r,o,l,u,d,h,f,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qv extends qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Yv(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Do(5,5,5),l=new Qi({name:"CubemapFromEquirect",uniforms:Po(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Yn,blending:vr});l.uniforms.tEquirect.value=t;const u=new Tn(o,l),d=t.minFilter;return t.minFilter===As&&(t.minFilter=Bn),new Ab(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}class Rs extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cb={type:"move"};class sf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){u=!0;for(const b of e.hand.values()){const y=t.getJointPose(b,r),_=this._getHandJoint(f,b);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const g=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],x=g.position.distanceTo(p.position),S=.02,M=.005;f.inputState.pinching&&x>S+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&x<=S-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Cb)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),f!==null&&(f.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Rs;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class Rb extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Pb extends zn{constructor(e=null,t=1,r=1,o,l,u,d,h,f=Nn,g=Nn,p,x){super(null,u,d,h,f,g,o,l,p,x),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const of=new J,Nb=new J,Lb=new Et;class Kr{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=of.subVectors(r,t).cross(Nb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(of),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Lb.getNormalMatrix(e),o=this.coplanarPoint(of).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ys=new za,Db=new yt(.5,.5),xc=new J;class kh{constructor(e=new Kr,t=new Kr,r=new Kr,o=new Kr,l=new Kr,u=new Kr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Xi,r=!1){const o=this.planes,l=e.elements,u=l[0],d=l[1],h=l[2],f=l[3],g=l[4],p=l[5],x=l[6],S=l[7],M=l[8],b=l[9],y=l[10],_=l[11],L=l[12],U=l[13],D=l[14],k=l[15];if(o[0].setComponents(f-u,S-g,_-M,k-L).normalize(),o[1].setComponents(f+u,S+g,_+M,k+L).normalize(),o[2].setComponents(f+d,S+p,_+b,k+U).normalize(),o[3].setComponents(f-d,S-p,_-b,k-U).normalize(),r)o[4].setComponents(h,x,y,D).normalize(),o[5].setComponents(f-h,S-x,_-y,k-D).normalize();else if(o[4].setComponents(f-h,S-x,_-y,k-D).normalize(),t===Xi)o[5].setComponents(f+h,S+x,_+y,k+D).normalize();else if(t===Oc)o[5].setComponents(h,x,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);const t=Db.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(xc.x=o.normal.x>0?e.max.x:e.min.x,xc.y=o.normal.y>0?e.max.y:e.min.y,xc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Eo extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const zc=new J,Vc=new J,s0=new Qt,ba=new Xc,_c=new za,af=new J,o0=new J;class gh extends An{constructor(e=new Vn,t=new Eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)zc.fromBufferAttribute(t,o-1),Vc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=zc.distanceTo(Vc);e.setAttribute("lineDistance",new on(r,1))}else mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),_c.copy(r.boundingSphere),_c.applyMatrix4(o),_c.radius+=l,e.ray.intersectsSphere(_c)===!1)return;s0.copy(o).invert(),ba.copy(e.ray).applyMatrix4(s0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,f=this.isLineSegments?2:1,g=r.index,x=r.attributes.position;if(g!==null){const S=Math.max(0,u.start),M=Math.min(g.count,u.start+u.count);for(let b=S,y=M-1;b<y;b+=f){const _=g.getX(b),L=g.getX(b+1),U=yc(this,e,ba,h,_,L,b);U&&t.push(U)}if(this.isLineLoop){const b=g.getX(M-1),y=g.getX(S),_=yc(this,e,ba,h,b,y,M-1);_&&t.push(_)}}else{const S=Math.max(0,u.start),M=Math.min(x.count,u.start+u.count);for(let b=S,y=M-1;b<y;b+=f){const _=yc(this,e,ba,h,b,b+1,b);_&&t.push(_)}if(this.isLineLoop){const b=yc(this,e,ba,h,M-1,S,M-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function yc(s,e,t,r,o,l,u){const d=s.geometry.attributes.position;if(zc.fromBufferAttribute(d,o),Vc.fromBufferAttribute(d,l),t.distanceSqToSegment(zc,Vc,af,o0)>r)return;af.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(af);if(!(f<e.near||f>e.far))return{distance:f,point:o0.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}const a0=new J,l0=new J;class vh extends gh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)a0.fromBufferAttribute(t,o),l0.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+a0.distanceTo(l0);e.setAttribute("lineDistance",new on(r,1))}else mt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Aa extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const c0=new Qt,xh=new Xc,Sc=new za,Mc=new J;class lf extends An{constructor(e=new Vn,t=new Aa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Sc.copy(r.boundingSphere),Sc.applyMatrix4(o),Sc.radius+=l,e.ray.intersectsSphere(Sc)===!1)return;c0.copy(o).invert(),xh.copy(e.ray).applyMatrix4(c0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,f=r.index,p=r.attributes.position;if(f!==null){const x=Math.max(0,u.start),S=Math.min(f.count,u.start+u.count);for(let M=x,b=S;M<b;M++){const y=f.getX(M);Mc.fromBufferAttribute(p,y),u0(Mc,y,h,o,e,t,this)}}else{const x=Math.max(0,u.start),S=Math.min(p.count,u.start+u.count);for(let M=x,b=S;M<b;M++)Mc.fromBufferAttribute(p,M),u0(Mc,M,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function u0(s,e,t,r,o,l,u){const d=xh.distanceSqToPoint(s);if(d<t){const h=new J;xh.closestPointToPoint(s,h),h.applyMatrix4(r);const f=o.ray.origin.distanceTo(h);if(f<o.near||f>o.far)return;l.push({distance:f,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Ua extends zn{constructor(e,t,r=Ki,o,l,u,d=Nn,h=Nn,f,g=Sr,p=1){if(g!==Sr&&g!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:t,depth:p};super(x,o,l,u,d,h,g,r,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ib extends Ua{constructor(e,t=Ki,r=Ps,o,l,u=Nn,d=Nn,h,f=Sr){const g={width:e,height:e,depth:1},p=[g,g,g,g,g,g];super(e,e,t,r,o,l,u,d,h,f),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $v extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Va extends Vn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(r),h=Math.floor(o),f=d+1,g=h+1,p=e/d,x=t/h,S=[],M=[],b=[],y=[];for(let _=0;_<g;_++){const L=_*x-u;for(let U=0;U<f;U++){const D=U*p-l;M.push(D,-L,0),b.push(0,0,1),y.push(U/d),y.push(1-_/h)}}for(let _=0;_<h;_++)for(let L=0;L<d;L++){const U=L+f*_,D=L+f*(_+1),k=L+1+f*(_+1),R=L+1+f*_;S.push(U,D,R),S.push(D,k,R)}this.setIndex(S),this.setAttribute("position",new on(M,3)),this.setAttribute("normal",new on(b,3)),this.setAttribute("uv",new on(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.width,e.height,e.widthSegments,e.heightSegments)}}class Hc extends Vn{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(u+d,Math.PI);let f=0;const g=[],p=new J,x=new J,S=[],M=[],b=[],y=[];for(let _=0;_<=r;_++){const L=[],U=_/r;let D=0;_===0&&u===0?D=.5/t:_===r&&h===Math.PI&&(D=-.5/t);for(let k=0;k<=t;k++){const R=k/t;p.x=-e*Math.cos(o+R*l)*Math.sin(u+U*d),p.y=e*Math.cos(u+U*d),p.z=e*Math.sin(o+R*l)*Math.sin(u+U*d),M.push(p.x,p.y,p.z),x.copy(p).normalize(),b.push(x.x,x.y,x.z),y.push(R+D,1-U),L.push(f++)}g.push(L)}for(let _=0;_<r;_++)for(let L=0;L<t;L++){const U=g[_][L+1],D=g[_][L],k=g[_+1][L],R=g[_+1][L+1];(_!==0||u>0)&&S.push(U,D,R),(_!==r-1||h<Math.PI)&&S.push(D,k,R)}this.setIndex(S),this.setAttribute("position",new on(M,3)),this.setAttribute("normal",new on(b,3)),this.setAttribute("uv",new on(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ub extends Qi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kv extends Zi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new bt(16777215),this.specular=new bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class d0 extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fb extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kb extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Pa={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Ob{constructor(e,t,r){const o=this;let l=!1,u=0,d=0,h;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this._abortController=null,this.itemStart=function(g){d++,l===!1&&o.onStart!==void 0&&o.onStart(g,u,d),l=!0},this.itemEnd=function(g){u++,o.onProgress!==void 0&&o.onProgress(g,u,d),u===d&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(g){o.onError!==void 0&&o.onError(g)},this.resolveURL=function(g){return h?h(g):g},this.setURLModifier=function(g){return h=g,this},this.addHandler=function(g,p){return f.push(g,p),this},this.removeHandler=function(g){const p=f.indexOf(g);return p!==-1&&f.splice(p,2),this},this.getHandler=function(g){for(let p=0,x=f.length;p<x;p+=2){const S=f[p],M=f[p+1];if(S.global&&(S.lastIndex=0),S.test(g))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Zv=new Ob;class Io{constructor(e){this.manager=e!==void 0?e:Zv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const r=this;return new Promise(function(o,l){r.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Io.DEFAULT_MATERIAL_NAME="__DEFAULT";const hr={};class Bb extends Error{constructor(e,t){super(e),this.response=t}}class Qv extends Io{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,r,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=Pa.get(`file:${e}`);if(l!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(l),this.manager.itemEnd(e)},0),l;if(hr[e]!==void 0){hr[e].push({onLoad:t,onProgress:r,onError:o});return}hr[e]=[],hr[e].push({onLoad:t,onProgress:r,onError:o});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),d=this.mimeType,h=this.responseType;fetch(u).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&mt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;const g=hr[e],p=f.body.getReader(),x=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),S=x?parseInt(x):0,M=S!==0;let b=0;const y=new ReadableStream({start(_){L();function L(){p.read().then(({done:U,value:D})=>{if(U)_.close();else{b+=D.byteLength;const k=new ProgressEvent("progress",{lengthComputable:M,loaded:b,total:S});for(let R=0,O=g.length;R<O;R++){const H=g[R];H.onProgress&&H.onProgress(k)}_.enqueue(D),L()}},U=>{_.error(U)})}}});return new Response(y)}else throw new Bb(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(h){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(g=>new DOMParser().parseFromString(g,d));case"json":return f.json();default:if(d==="")return f.text();{const p=/charset="?([^;"\s]*)"?/i.exec(d),x=p&&p[1]?p[1].toLowerCase():void 0,S=new TextDecoder(x);return f.arrayBuffer().then(M=>S.decode(M))}}}).then(f=>{Pa.add(`file:${e}`,f);const g=hr[e];delete hr[e];for(let p=0,x=g.length;p<x;p++){const S=g[p];S.onLoad&&S.onLoad(f)}}).catch(f=>{const g=hr[e];if(g===void 0)throw this.manager.itemError(e),f;delete hr[e];for(let p=0,x=g.length;p<x;p++){const S=g[p];S.onError&&S.onError(f)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const xo=new WeakMap;class zb extends Io{constructor(e){super(e)}load(e,t,r,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,u=Pa.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)l.manager.itemStart(e),setTimeout(function(){t&&t(u),l.manager.itemEnd(e)},0);else{let p=xo.get(u);p===void 0&&(p=[],xo.set(u,p)),p.push({onLoad:t,onError:o})}return u}const d=Da("img");function h(){g(),t&&t(this);const p=xo.get(this)||[];for(let x=0;x<p.length;x++){const S=p[x];S.onLoad&&S.onLoad(this)}xo.delete(this),l.manager.itemEnd(e)}function f(p){g(),o&&o(p),Pa.remove(`image:${e}`);const x=xo.get(this)||[];for(let S=0;S<x.length;S++){const M=x[S];M.onError&&M.onError(p)}xo.delete(this),l.manager.itemError(e),l.manager.itemEnd(e)}function g(){d.removeEventListener("load",h,!1),d.removeEventListener("error",f,!1)}return d.addEventListener("load",h,!1),d.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),Pa.add(`image:${e}`,d),l.manager.itemStart(e),d.src=e,d}}class Vb extends Io{constructor(e){super(e)}load(e,t,r,o){const l=new zn,u=new zb(this.manager);return u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(d){l.image=d,l.needsUpdate=!0,t!==void 0&&t(l)},r,o),l}}class Jv extends An{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const cf=new Qt,f0=new J,h0=new J;class Hb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kh,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;f0.setFromMatrixPosition(e.matrixWorld),t.position.copy(f0),h0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(h0),t.updateMatrixWorld(),cf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Oh extends Xv{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=f*this.view.offsetX,u=l+f*this.view.width,d-=g*this.view.offsetY,h=d-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Gb extends Hb{constructor(){super(new Oh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class p0 extends Jv{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Gb}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Wb extends Jv{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class jb{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Xb extends yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class m0{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Yb extends vh{constructor(e=10,t=10,r=4473924,o=8947848){r=new bt(r),o=new bt(o);const l=t/2,u=e/t,d=e/2,h=[],f=[];for(let x=0,S=0,M=-d;x<=t;x++,M+=u){h.push(-d,0,M,d,0,M),h.push(M,0,-d,M,0,d);const b=x===l?r:o;b.toArray(f,S),S+=3,b.toArray(f,S),S+=3,b.toArray(f,S),S+=3,b.toArray(f,S),S+=3}const g=new Vn;g.setAttribute("position",new on(h,3)),g.setAttribute("color",new on(f,3));const p=new Eo({vertexColors:!0,toneMapped:!1});super(g,p),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class qb extends Ds{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){mt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function g0(s,e,t,r){const o=$b(r);switch(t){case Fv:return s*e;case Ov:return s*e/o.components*o.byteLength;case Ph:return s*e/o.components*o.byteLength;case Co:return s*e*2/o.components*o.byteLength;case Nh:return s*e*2/o.components*o.byteLength;case kv:return s*e*3/o.components*o.byteLength;case Li:return s*e*4/o.components*o.byteLength;case Lh:return s*e*4/o.components*o.byteLength;case Pc:case Nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Of:case zf:return Math.max(s,16)*Math.max(e,8)/4;case kf:case Bf:return Math.max(s,8)*Math.max(e,8)/2;case Vf:case Hf:case Wf:case jf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Gf:case Xf:case Yf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $f:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Kf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Jf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case eh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case th:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case nh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ih:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case rh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case sh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case oh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ah:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case lh:case ch:case uh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case dh:case fh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case hh:case ph:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $b(s){switch(s){case ci:case Lv:return{byteLength:1,components:1};case Na:case Dv:case yr:return{byteLength:2,components:1};case Ch:case Rh:return{byteLength:2,components:4};case Ki:case Ah:case ji:return{byteLength:4,components:1};case Iv:case Uv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Th}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Th);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ex(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Kb(s){const e=new WeakMap;function t(d,h){const f=d.array,g=d.usage,p=f.byteLength,x=s.createBuffer();s.bindBuffer(h,x),s.bufferData(h,f,g),d.onUploadCallback();let S;if(f instanceof Float32Array)S=s.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)S=s.HALF_FLOAT;else if(f instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)S=s.SHORT;else if(f instanceof Uint32Array)S=s.UNSIGNED_INT;else if(f instanceof Int32Array)S=s.INT;else if(f instanceof Int8Array)S=s.BYTE;else if(f instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:S,bytesPerElement:f.BYTES_PER_ELEMENT,version:d.version,size:p}}function r(d,h,f){const g=h.array,p=h.updateRanges;if(s.bindBuffer(f,d),p.length===0)s.bufferSubData(f,0,g);else{p.sort((S,M)=>S.start-M.start);let x=0;for(let S=1;S<p.length;S++){const M=p[x],b=p[S];b.start<=M.start+M.count+1?M.count=Math.max(M.count,b.start+b.count-M.start):(++x,p[x]=b)}p.length=x+1;for(let S=0,M=p.length;S<M;S++){const b=p[S];s.bufferSubData(f,b.start*g.BYTES_PER_ELEMENT,g,b.start,b.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const f=e.get(d);if(f===void 0)e.set(d,t(d,h));else if(f.version<d.version){if(f.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,d,h),f.version=d.version}}return{get:o,remove:l,update:u}}var Zb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qb=`#ifdef USE_ALPHAHASH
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
#endif`,Jb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ew=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iw=`#ifdef USE_AOMAP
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
#endif`,rw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sw=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ow=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uw=`#ifdef USE_IRIDESCENCE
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
#endif`,dw=`#ifdef USE_BUMPMAP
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
#endif`,fw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_w=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,yw=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Sw=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Mw=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,bw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ww=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ew=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Aw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Pw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Nw=`#ifdef USE_ENVMAP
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
#endif`,Lw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Iw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ow=`#ifdef USE_GRADIENTMAP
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
}`,Bw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hw=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Gw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ww=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,$w=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Kw=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oE=`#if defined( USE_POINTS_UV )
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
#endif`,aE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fE=`#ifdef USE_MORPHTARGETS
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
#endif`,hE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_E=`#ifdef USE_NORMALMAP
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
#endif`,yE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,SE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ME=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,TE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,CE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,LE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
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
			shadowCoord.z += shadowBias;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,DE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,IE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,UE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,FE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kE=`#ifdef USE_SKINNING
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
#endif`,OE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BE=`#ifdef USE_SKINNING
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
#endif`,zE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,WE=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jE=`#ifdef USE_TRANSMISSION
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
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$E=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const KE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZE=`uniform sampler2D t2D;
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
}`,QE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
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
}`,i1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,s1=`#define DISTANCE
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
void main () {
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`uniform float scale;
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
}`,c1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#define LAMBERT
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
}`,h1=`#define LAMBERT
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
}`,p1=`#define MATCAP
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
}`,m1=`#define MATCAP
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
}`,g1=`#define NORMAL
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
}`,v1=`#define NORMAL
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
}`,x1=`#define PHONG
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
}`,_1=`#define PHONG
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
}`,y1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,M1=`#define TOON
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
}`,b1=`#define TOON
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
}`,w1=`uniform float size;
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
}`,E1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,C1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:Zb,alphahash_pars_fragment:Qb,alphamap_fragment:Jb,alphamap_pars_fragment:ew,alphatest_fragment:tw,alphatest_pars_fragment:nw,aomap_fragment:iw,aomap_pars_fragment:rw,batching_pars_vertex:sw,batching_vertex:ow,begin_vertex:aw,beginnormal_vertex:lw,bsdfs:cw,iridescence_fragment:uw,bumpmap_pars_fragment:dw,clipping_planes_fragment:fw,clipping_planes_pars_fragment:hw,clipping_planes_pars_vertex:pw,clipping_planes_vertex:mw,color_fragment:gw,color_pars_fragment:vw,color_pars_vertex:xw,color_vertex:_w,common:yw,cube_uv_reflection_fragment:Sw,defaultnormal_vertex:Mw,displacementmap_pars_vertex:bw,displacementmap_vertex:ww,emissivemap_fragment:Ew,emissivemap_pars_fragment:Tw,colorspace_fragment:Aw,colorspace_pars_fragment:Cw,envmap_fragment:Rw,envmap_common_pars_fragment:Pw,envmap_pars_fragment:Nw,envmap_pars_vertex:Lw,envmap_physical_pars_fragment:Gw,envmap_vertex:Dw,fog_vertex:Iw,fog_pars_vertex:Uw,fog_fragment:Fw,fog_pars_fragment:kw,gradientmap_pars_fragment:Ow,lightmap_pars_fragment:Bw,lights_lambert_fragment:zw,lights_lambert_pars_fragment:Vw,lights_pars_begin:Hw,lights_toon_fragment:Ww,lights_toon_pars_fragment:jw,lights_phong_fragment:Xw,lights_phong_pars_fragment:Yw,lights_physical_fragment:qw,lights_physical_pars_fragment:$w,lights_fragment_begin:Kw,lights_fragment_maps:Zw,lights_fragment_end:Qw,logdepthbuf_fragment:Jw,logdepthbuf_pars_fragment:eE,logdepthbuf_pars_vertex:tE,logdepthbuf_vertex:nE,map_fragment:iE,map_pars_fragment:rE,map_particle_fragment:sE,map_particle_pars_fragment:oE,metalnessmap_fragment:aE,metalnessmap_pars_fragment:lE,morphinstance_vertex:cE,morphcolor_vertex:uE,morphnormal_vertex:dE,morphtarget_pars_vertex:fE,morphtarget_vertex:hE,normal_fragment_begin:pE,normal_fragment_maps:mE,normal_pars_fragment:gE,normal_pars_vertex:vE,normal_vertex:xE,normalmap_pars_fragment:_E,clearcoat_normal_fragment_begin:yE,clearcoat_normal_fragment_maps:SE,clearcoat_pars_fragment:ME,iridescence_pars_fragment:bE,opaque_fragment:wE,packing:EE,premultiplied_alpha_fragment:TE,project_vertex:AE,dithering_fragment:CE,dithering_pars_fragment:RE,roughnessmap_fragment:PE,roughnessmap_pars_fragment:NE,shadowmap_pars_fragment:LE,shadowmap_pars_vertex:DE,shadowmap_vertex:IE,shadowmask_pars_fragment:UE,skinbase_vertex:FE,skinning_pars_vertex:kE,skinning_vertex:OE,skinnormal_vertex:BE,specularmap_fragment:zE,specularmap_pars_fragment:VE,tonemapping_fragment:HE,tonemapping_pars_fragment:GE,transmission_fragment:WE,transmission_pars_fragment:jE,uv_pars_fragment:XE,uv_pars_vertex:YE,uv_vertex:qE,worldpos_vertex:$E,background_vert:KE,background_frag:ZE,backgroundCube_vert:QE,backgroundCube_frag:JE,cube_vert:e1,cube_frag:t1,depth_vert:n1,depth_frag:i1,distance_vert:r1,distance_frag:s1,equirect_vert:o1,equirect_frag:a1,linedashed_vert:l1,linedashed_frag:c1,meshbasic_vert:u1,meshbasic_frag:d1,meshlambert_vert:f1,meshlambert_frag:h1,meshmatcap_vert:p1,meshmatcap_frag:m1,meshnormal_vert:g1,meshnormal_frag:v1,meshphong_vert:x1,meshphong_frag:_1,meshphysical_vert:y1,meshphysical_frag:S1,meshtoon_vert:M1,meshtoon_frag:b1,points_vert:w1,points_frag:E1,shadow_vert:T1,shadow_frag:A1,sprite_vert:C1,sprite_frag:R1},Ge={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Wi={basic:{uniforms:Xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new bt(0)}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Xn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Xn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new bt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Xn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Xn([Ge.points,Ge.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Xn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Xn([Ge.common,Ge.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Xn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Xn([Ge.sprite,Ge.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:Xn([Ge.common,Ge.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:Xn([Ge.lights,Ge.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};Wi.physical={uniforms:Xn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};const bc={r:0,b:0,g:0},Ss=new Di,P1=new Qt;function N1(s,e,t,r,o,l,u){const d=new bt(0);let h=l===!0?0:1,f,g,p=null,x=0,S=null;function M(U){let D=U.isScene===!0?U.background:null;return D&&D.isTexture&&(D=(U.backgroundBlurriness>0?t:e).get(D)),D}function b(U){let D=!1;const k=M(U);k===null?_(d,h):k&&k.isColor&&(_(k,1),D=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?r.buffers.color.setClear(0,0,0,1,u):R==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(U,D){const k=M(D);k&&(k.isCubeTexture||k.mapping===jc)?(g===void 0&&(g=new Tn(new Do(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:Po(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(R,O,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Ss.copy(D.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),g.material.uniforms.envMap.value=k,g.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(Ss)),g.material.toneMapped=It.getTransfer(k.colorSpace)!==Gt,(p!==k||x!==k.version||S!==s.toneMapping)&&(g.material.needsUpdate=!0,p=k,x=k.version,S=s.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null)):k&&k.isTexture&&(f===void 0&&(f=new Tn(new Va(2,2),new Qi({name:"BackgroundMaterial",uniforms:Po(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=k,f.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,f.material.toneMapped=It.getTransfer(k.colorSpace)!==Gt,k.matrixAutoUpdate===!0&&k.updateMatrix(),f.material.uniforms.uvTransform.value.copy(k.matrix),(p!==k||x!==k.version||S!==s.toneMapping)&&(f.material.needsUpdate=!0,p=k,x=k.version,S=s.toneMapping),f.layers.enableAll(),U.unshift(f,f.geometry,f.material,0,0,null))}function _(U,D){U.getRGB(bc,jv(s)),r.buffers.color.setClear(bc.r,bc.g,bc.b,D,u)}function L(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return d},setClearColor:function(U,D=1){d.set(U),h=D,_(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(U){h=U,_(d,h)},render:b,addToRenderList:y,dispose:L}}function L1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=x(null);let l=o,u=!1;function d(P,G,Q,ee,he){let ae=!1;const $=p(ee,Q,G);l!==$&&(l=$,f(l.object)),ae=S(P,ee,Q,he),ae&&M(P,ee,Q,he),he!==null&&e.update(he,s.ELEMENT_ARRAY_BUFFER),(ae||u)&&(u=!1,D(P,G,Q,ee),he!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(he).buffer))}function h(){return s.createVertexArray()}function f(P){return s.bindVertexArray(P)}function g(P){return s.deleteVertexArray(P)}function p(P,G,Q){const ee=Q.wireframe===!0;let he=r[P.id];he===void 0&&(he={},r[P.id]=he);let ae=he[G.id];ae===void 0&&(ae={},he[G.id]=ae);let $=ae[ee];return $===void 0&&($=x(h()),ae[ee]=$),$}function x(P){const G=[],Q=[],ee=[];for(let he=0;he<t;he++)G[he]=0,Q[he]=0,ee[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Q,attributeDivisors:ee,object:P,attributes:{},index:null}}function S(P,G,Q,ee){const he=l.attributes,ae=G.attributes;let $=0;const q=Q.getAttributes();for(const V in q)if(q[V].location>=0){const se=he[V];let F=ae[V];if(F===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(F=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(F=P.instanceColor)),se===void 0||se.attribute!==F||F&&se.data!==F.data)return!0;$++}return l.attributesNum!==$||l.index!==ee}function M(P,G,Q,ee){const he={},ae=G.attributes;let $=0;const q=Q.getAttributes();for(const V in q)if(q[V].location>=0){let se=ae[V];se===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(se=P.instanceColor));const F={};F.attribute=se,se&&se.data&&(F.data=se.data),he[V]=F,$++}l.attributes=he,l.attributesNum=$,l.index=ee}function b(){const P=l.newAttributes;for(let G=0,Q=P.length;G<Q;G++)P[G]=0}function y(P){_(P,0)}function _(P,G){const Q=l.newAttributes,ee=l.enabledAttributes,he=l.attributeDivisors;Q[P]=1,ee[P]===0&&(s.enableVertexAttribArray(P),ee[P]=1),he[P]!==G&&(s.vertexAttribDivisor(P,G),he[P]=G)}function L(){const P=l.newAttributes,G=l.enabledAttributes;for(let Q=0,ee=G.length;Q<ee;Q++)G[Q]!==P[Q]&&(s.disableVertexAttribArray(Q),G[Q]=0)}function U(P,G,Q,ee,he,ae,$){$===!0?s.vertexAttribIPointer(P,G,Q,he,ae):s.vertexAttribPointer(P,G,Q,ee,he,ae)}function D(P,G,Q,ee){b();const he=ee.attributes,ae=Q.getAttributes(),$=G.defaultAttributeValues;for(const q in ae){const V=ae[q];if(V.location>=0){let fe=he[q];if(fe===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor)),fe!==void 0){const se=fe.normalized,F=fe.itemSize,z=e.get(fe);if(z===void 0)continue;const ne=z.buffer,ve=z.type,Se=z.bytesPerElement,K=ve===s.INT||ve===s.UNSIGNED_INT||fe.gpuType===Ah;if(fe.isInterleavedBufferAttribute){const te=fe.data,_e=te.stride,Ie=fe.offset;if(te.isInstancedInterleavedBuffer){for(let Pe=0;Pe<V.locationSize;Pe++)_(V.location+Pe,te.meshPerAttribute);P.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Pe=0;Pe<V.locationSize;Pe++)y(V.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let Pe=0;Pe<V.locationSize;Pe++)U(V.location+Pe,F/V.locationSize,ve,se,_e*Se,(Ie+F/V.locationSize*Pe)*Se,K)}else{if(fe.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)_(V.location+te,fe.meshPerAttribute);P.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let te=0;te<V.locationSize;te++)y(V.location+te);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let te=0;te<V.locationSize;te++)U(V.location+te,F/V.locationSize,ve,se,F*Se,F/V.locationSize*te*Se,K)}}else if($!==void 0){const se=$[q];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(V.location,se);break;case 3:s.vertexAttrib3fv(V.location,se);break;case 4:s.vertexAttrib4fv(V.location,se);break;default:s.vertexAttrib1fv(V.location,se)}}}}L()}function k(){H();for(const P in r){const G=r[P];for(const Q in G){const ee=G[Q];for(const he in ee)g(ee[he].object),delete ee[he];delete G[Q]}delete r[P]}}function R(P){if(r[P.id]===void 0)return;const G=r[P.id];for(const Q in G){const ee=G[Q];for(const he in ee)g(ee[he].object),delete ee[he];delete G[Q]}delete r[P.id]}function O(P){for(const G in r){const Q=r[G];if(Q[P.id]===void 0)continue;const ee=Q[P.id];for(const he in ee)g(ee[he].object),delete ee[he];delete Q[P.id]}}function H(){T(),u=!0,l!==o&&(l=o,f(l.object))}function T(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:H,resetDefaultState:T,dispose:k,releaseStatesOfGeometry:R,releaseStatesOfProgram:O,initAttributes:b,enableAttribute:y,disableUnusedAttributes:L}}function D1(s,e,t){let r;function o(f){r=f}function l(f,g){s.drawArrays(r,f,g),t.update(g,r,1)}function u(f,g,p){p!==0&&(s.drawArraysInstanced(r,f,g,p),t.update(g,r,p))}function d(f,g,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,g,0,p);let S=0;for(let M=0;M<p;M++)S+=g[M];t.update(S,r,1)}function h(f,g,p,x){if(p===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let M=0;M<f.length;M++)u(f[M],g[M],x[M]);else{S.multiDrawArraysInstancedWEBGL(r,f,0,g,0,x,0,p);let M=0;for(let b=0;b<p;b++)M+=g[b]*x[b];t.update(M,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function I1(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(O){return!(O!==Li&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const H=O===yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ci&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==ji&&!H)}function h(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const g=h(f);g!==f&&(mt("WebGLRenderer:",f,"not supported, using",g,"instead."),f=g);const p=t.logarithmicDepthBuffer===!0,x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),U=s.getParameter(s.MAX_VARYING_VECTORS),D=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=s.getParameter(s.MAX_SAMPLES),R=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:f,logarithmicDepthBuffer:p,reversedDepthBuffer:x,maxTextures:S,maxVertexTextures:M,maxTextureSize:b,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:L,maxVaryings:U,maxFragmentUniforms:D,maxSamples:k,samples:R}}function U1(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Kr,d=new Et,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const S=p.length!==0||x||r!==0||o;return o=x,r=p.length,S},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(p,x){t=g(p,x,0)},this.setState=function(p,x,S){const M=p.clippingPlanes,b=p.clipIntersection,y=p.clipShadows,_=s.get(p);if(!o||M===null||M.length===0||l&&!y)l?g(null):f();else{const L=l?0:r,U=L*4;let D=_.clippingState||null;h.value=D,D=g(M,x,U,S);for(let k=0;k!==U;++k)D[k]=t[k];_.clippingState=D,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=L}};function f(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(p,x,S,M){const b=p!==null?p.length:0;let y=null;if(b!==0){if(y=h.value,M!==!0||y===null){const _=S+b*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(y===null||y.length<_)&&(y=new Float32Array(_));for(let U=0,D=S;U!==b;++U,D+=4)u.copy(p[U]).applyMatrix4(L,d),u.normal.toArray(y,D),y[D+3]=u.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,y}}function F1(s){let e=new WeakMap;function t(u,d){return d===If?u.mapping=Ps:d===Uf&&(u.mapping=Ao),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===If||d===Uf)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const f=new qv(h.height);return f.fromEquirectangularTexture(s,u),e.set(u,f),u.addEventListener("dispose",o),t(f.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const es=4,v0=[.125,.215,.35,.446,.526,.582],ws=20,k1=256,wa=new Oh,x0=new bt;let uf=null,df=0,ff=0,hf=!1;const O1=new J;class _0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:u=256,position:d=O1}=l;uf=this._renderer.getRenderTarget(),df=this._renderer.getActiveCubeFace(),ff=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,r,o,h,d),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=M0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(uf,df,ff),this._renderer.xr.enabled=hf,e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uf=this._renderer.getRenderTarget(),df=this._renderer.getActiveCubeFace(),ff=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:yr,format:Li,colorSpace:Ro,depthBuffer:!1},o=y0(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=y0(e,t,r);const{_lodMax:l}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=B1(l)),this._blurMaterial=V1(l,e,t),this._ggxMaterial=z1(l,e,t)}return o}_compileMaterial(e){const t=new Tn(new Vn,e);this._renderer.compile(t,wa)}_sceneToCubeUV(e,t,r,o,l){const h=new yi(90,1,t,r),f=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,S=p.toneMapping;p.getClearColor(x0),p.toneMapping=Yi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(o),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Tn(new Do,new Bc({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1})));const b=this._backgroundBox,y=b.material;let _=!1;const L=e.background;L?L.isColor&&(y.color.copy(L),e.background=null,_=!0):(y.color.copy(x0),_=!0);for(let U=0;U<6;U++){const D=U%3;D===0?(h.up.set(0,f[U],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x+g[U],l.y,l.z)):D===1?(h.up.set(0,0,f[U]),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y+g[U],l.z)):(h.up.set(0,f[U],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y,l.z+g[U]));const k=this._cubeSize;_o(o,D*k,U>2?k:0,k,k),p.setRenderTarget(o),_&&p.render(b,h),p.render(e,h)}p.toneMapping=S,p.autoClear=x,e.background=L}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Ps||e.mapping===Ao;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=M0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S0());const l=o?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=l;const d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;_o(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,wa)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodMeshes.length;for(let l=1;l<o;l++)this._applyGGXFilter(e,l-1,l);t.autoClear=r}_applyGGXFilter(e,t,r){const o=this._renderer,l=this._pingPongRenderTarget,u=this._ggxMaterial,d=this._lodMeshes[r];d.material=u;const h=u.uniforms,f=r/(this._lodMeshes.length-1),g=t/(this._lodMeshes.length-1),p=Math.sqrt(f*f-g*g),x=0+f*1.25,S=p*x,{_lodMax:M}=this,b=this._sizeLods[r],y=3*b*(r>M-es?r-M+es:0),_=4*(this._cubeSize-b);h.envMap.value=e.texture,h.roughness.value=S,h.mipInt.value=M-t,_o(l,y,_,3*b,2*b),o.setRenderTarget(l),o.render(d,wa),h.envMap.value=l.texture,h.roughness.value=0,h.mipInt.value=M-r,_o(e,y,_,3*b,2*b),o.setRenderTarget(e),o.render(d,wa)}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,d){const h=this._renderer,f=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&Bt("blur direction must be either latitudinal or longitudinal!");const g=3,p=this._lodMeshes[o];p.material=f;const x=f.uniforms,S=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*ws-1),b=l/M,y=isFinite(l)?1+Math.floor(g*b):ws;y>ws&&mt(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${ws}`);const _=[];let L=0;for(let O=0;O<ws;++O){const H=O/b,T=Math.exp(-H*H/2);_.push(T),O===0?L+=T:O<y&&(L+=2*T)}for(let O=0;O<_.length;O++)_[O]=_[O]/L;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=_,x.latitudinal.value=u==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:U}=this;x.dTheta.value=M,x.mipInt.value=U-r;const D=this._sizeLods[o],k=3*D*(o>U-es?o-U+es:0),R=4*(this._cubeSize-D);_o(t,k,R,3*D,2*D),h.setRenderTarget(t),h.render(p,wa)}}function B1(s){const e=[],t=[],r=[];let o=s;const l=s-es+1+v0.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);e.push(d);let h=1/d;u>s-es?h=v0[u-s+es-1]:u===0&&(h=0),t.push(h);const f=1/(d-2),g=-f,p=1+f,x=[g,g,p,g,p,p,g,g,p,p,g,p],S=6,M=6,b=3,y=2,_=1,L=new Float32Array(b*M*S),U=new Float32Array(y*M*S),D=new Float32Array(_*M*S);for(let R=0;R<S;R++){const O=R%3*2/3-1,H=R>2?0:-1,T=[O,H,0,O+2/3,H,0,O+2/3,H+1,0,O,H,0,O+2/3,H+1,0,O,H+1,0];L.set(T,b*M*R),U.set(x,y*M*R);const P=[R,R,R,R,R,R];D.set(P,_*M*R)}const k=new Vn;k.setAttribute("position",new $i(L,b)),k.setAttribute("uv",new $i(U,y)),k.setAttribute("faceIndex",new $i(D,_)),r.push(new Tn(k,null)),o>es&&o--}return{lodMeshes:r,sizeLods:e,sigmas:t}}function y0(s,e,t){const r=new qi(s,e,t);return r.texture.mapping=jc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function _o(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function z1(s,e,t){return new Qi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:k1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:vr,depthTest:!1,depthWrite:!1})}function V1(s,e,t){const r=new Float32Array(ws),o=new J(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vr,depthTest:!1,depthWrite:!1})}function S0(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vr,depthTest:!1,depthWrite:!1})}function M0(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vr,depthTest:!1,depthWrite:!1})}function Yc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function H1(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const h=d.mapping,f=h===If||h===Uf,g=h===Ps||h===Ao;if(f||g){let p=e.get(d);const x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return t===null&&(t=new _0(s)),p=f?t.fromEquirectangular(d,p):t.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const S=d.image;return f&&S&&S.height>0||g&&S&&o(S)?(t===null&&(t=new _0(s)),p=f?t.fromEquirectangular(d):t.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",l),p.texture):null}}}return d}function o(d){let h=0;const f=6;for(let g=0;g<f;g++)d[g]!==void 0&&h++;return h===f}function l(d){const h=d.target;h.removeEventListener("dispose",l);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function G1(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Ia("WebGLRenderer: "+r+" extension not supported."),o}}}function W1(s,e,t,r){const o={},l=new WeakMap;function u(p){const x=p.target;x.index!==null&&e.remove(x.index);for(const M in x.attributes)e.remove(x.attributes[M]);x.removeEventListener("dispose",u),delete o[x.id];const S=l.get(x);S&&(e.remove(S),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function d(p,x){return o[x.id]===!0||(x.addEventListener("dispose",u),o[x.id]=!0,t.memory.geometries++),x}function h(p){const x=p.attributes;for(const S in x)e.update(x[S],s.ARRAY_BUFFER)}function f(p){const x=[],S=p.index,M=p.attributes.position;let b=0;if(S!==null){const L=S.array;b=S.version;for(let U=0,D=L.length;U<D;U+=3){const k=L[U+0],R=L[U+1],O=L[U+2];x.push(k,R,R,O,O,k)}}else if(M!==void 0){const L=M.array;b=M.version;for(let U=0,D=L.length/3-1;U<D;U+=3){const k=U+0,R=U+1,O=U+2;x.push(k,R,R,O,O,k)}}else return;const y=new(Bv(x)?Wv:Gv)(x,1);y.version=b;const _=l.get(p);_&&e.remove(_),l.set(p,y)}function g(p){const x=l.get(p);if(x){const S=p.index;S!==null&&x.version<S.version&&f(p)}else f(p);return l.get(p)}return{get:d,update:h,getWireframeAttribute:g}}function j1(s,e,t){let r;function o(x){r=x}let l,u;function d(x){l=x.type,u=x.bytesPerElement}function h(x,S){s.drawElements(r,S,l,x*u),t.update(S,r,1)}function f(x,S,M){M!==0&&(s.drawElementsInstanced(r,S,l,x*u,M),t.update(S,r,M))}function g(x,S,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,x,0,M);let y=0;for(let _=0;_<M;_++)y+=S[_];t.update(y,r,1)}function p(x,S,M,b){if(M===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<x.length;_++)f(x[_]/u,S[_],b[_]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,l,x,0,b,0,M);let _=0;for(let L=0;L<M;L++)_+=S[L]*b[L];t.update(_,r,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=f,this.renderMultiDraw=g,this.renderMultiDrawInstances=p}function X1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:Bt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function Y1(s,e,t){const r=new WeakMap,o=new an;function l(u,d,h){const f=u.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=g!==void 0?g.length:0;let x=r.get(d);if(x===void 0||x.count!==p){let P=function(){H.dispose(),r.delete(d),d.removeEventListener("dispose",P)};var S=P;x!==void 0&&x.texture.dispose();const M=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let D=0;M===!0&&(D=1),b===!0&&(D=2),y===!0&&(D=3);let k=d.attributes.position.count*D,R=1;k>e.maxTextureSize&&(R=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const O=new Float32Array(k*R*4*p),H=new zv(O,k,R,p);H.type=ji,H.needsUpdate=!0;const T=D*4;for(let G=0;G<p;G++){const Q=_[G],ee=L[G],he=U[G],ae=k*R*4*G;for(let $=0;$<Q.count;$++){const q=$*T;M===!0&&(o.fromBufferAttribute(Q,$),O[ae+q+0]=o.x,O[ae+q+1]=o.y,O[ae+q+2]=o.z,O[ae+q+3]=0),b===!0&&(o.fromBufferAttribute(ee,$),O[ae+q+4]=o.x,O[ae+q+5]=o.y,O[ae+q+6]=o.z,O[ae+q+7]=0),y===!0&&(o.fromBufferAttribute(he,$),O[ae+q+8]=o.x,O[ae+q+9]=o.y,O[ae+q+10]=o.z,O[ae+q+11]=he.itemSize===4?o.w:1)}}x={count:p,texture:H,size:new yt(k,R)},r.set(d,x),d.addEventListener("dispose",P)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let M=0;for(let y=0;y<f.length;y++)M+=f[y];const b=d.morphTargetsRelative?1:1-M;h.getUniforms().setValue(s,"morphTargetBaseInfluence",b),h.getUniforms().setValue(s,"morphTargetInfluences",f)}h.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function q1(s,e,t,r){let o=new WeakMap;function l(h){const f=r.render.frame,g=h.geometry,p=e.get(h,g);if(o.get(p)!==f&&(e.update(p),o.set(p,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==f&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,f))),h.isSkinnedMesh){const x=h.skeleton;o.get(x)!==f&&(x.update(),o.set(x,f))}return p}function u(){o=new WeakMap}function d(h){const f=h.target;f.removeEventListener("dispose",d),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:l,dispose:u}}const $1={[wv]:"LINEAR_TONE_MAPPING",[Ev]:"REINHARD_TONE_MAPPING",[Tv]:"CINEON_TONE_MAPPING",[Av]:"ACES_FILMIC_TONE_MAPPING",[Rv]:"AGX_TONE_MAPPING",[Pv]:"NEUTRAL_TONE_MAPPING",[Cv]:"CUSTOM_TONE_MAPPING"};function K1(s,e,t,r,o){const l=new qi(e,t,{type:s,depthBuffer:r,stencilBuffer:o}),u=new qi(e,t,{type:yr,depthBuffer:!1,stencilBuffer:!1}),d=new Vn;d.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new on([0,2,0,0,2,0],2));const h=new Ub({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Tn(d,h),g=new Oh(-1,1,1,-1,0,1);let p=null,x=null,S=!1,M,b=null,y=[],_=!1;this.setSize=function(L,U){l.setSize(L,U),u.setSize(L,U);for(let D=0;D<y.length;D++){const k=y[D];k.setSize&&k.setSize(L,U)}},this.setEffects=function(L){y=L,_=y.length>0&&y[0].isRenderPass===!0;const U=l.width,D=l.height;for(let k=0;k<y.length;k++){const R=y[k];R.setSize&&R.setSize(U,D)}},this.begin=function(L,U){if(S||L.toneMapping===Yi&&y.length===0)return!1;if(b=U,U!==null){const D=U.width,k=U.height;(l.width!==D||l.height!==k)&&this.setSize(D,k)}return _===!1&&L.setRenderTarget(l),M=L.toneMapping,L.toneMapping=Yi,!0},this.hasRenderPass=function(){return _},this.end=function(L,U){L.toneMapping=M,S=!0;let D=l,k=u;for(let R=0;R<y.length;R++){const O=y[R];if(O.enabled!==!1&&(O.render(L,k,D,U),O.needsSwap!==!1)){const H=D;D=k,k=H}}if(p!==L.outputColorSpace||x!==L.toneMapping){p=L.outputColorSpace,x=L.toneMapping,h.defines={},It.getTransfer(p)===Gt&&(h.defines.SRGB_TRANSFER="");const R=$1[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,L.setRenderTarget(b),L.render(f,g),b=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){l.dispose(),u.dispose(),d.dispose(),h.dispose()}}const tx=new zn,_h=new Ua(1,1),nx=new zv,ix=new db,rx=new Yv,b0=[],w0=[],E0=new Float32Array(16),T0=new Float32Array(9),A0=new Float32Array(4);function Uo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=b0[o];if(l===void 0&&(l=new Float32Array(o),b0[o]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function vn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function xn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function qc(s,e){let t=w0[e];t===void 0&&(t=new Int32Array(e),w0[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function Z1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Q1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2fv(this.addr,e),xn(t,e)}}function J1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;s.uniform3fv(this.addr,e),xn(t,e)}}function eT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4fv(this.addr,e),xn(t,e)}}function tT(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(vn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,r))return;A0.set(r),s.uniformMatrix2fv(this.addr,!1,A0),xn(t,r)}}function nT(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(vn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,r))return;T0.set(r),s.uniformMatrix3fv(this.addr,!1,T0),xn(t,r)}}function iT(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(vn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,r))return;E0.set(r),s.uniformMatrix4fv(this.addr,!1,E0),xn(t,r)}}function rT(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function sT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2iv(this.addr,e),xn(t,e)}}function oT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;s.uniform3iv(this.addr,e),xn(t,e)}}function aT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4iv(this.addr,e),xn(t,e)}}function lT(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function cT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2uiv(this.addr,e),xn(t,e)}}function uT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;s.uniform3uiv(this.addr,e),xn(t,e)}}function dT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4uiv(this.addr,e),xn(t,e)}}function fT(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(_h.compareFunction=t.isReversedDepthBuffer()?Uh:Ih,l=_h):l=tx,t.setTexture2D(e||l,o)}function hT(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||ix,o)}function pT(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||rx,o)}function mT(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||nx,o)}function gT(s){switch(s){case 5126:return Z1;case 35664:return Q1;case 35665:return J1;case 35666:return eT;case 35674:return tT;case 35675:return nT;case 35676:return iT;case 5124:case 35670:return rT;case 35667:case 35671:return sT;case 35668:case 35672:return oT;case 35669:case 35673:return aT;case 5125:return lT;case 36294:return cT;case 36295:return uT;case 36296:return dT;case 35678:case 36198:case 36298:case 36306:case 35682:return fT;case 35679:case 36299:case 36307:return hT;case 35680:case 36300:case 36308:case 36293:return pT;case 36289:case 36303:case 36311:case 36292:return mT}}function vT(s,e){s.uniform1fv(this.addr,e)}function xT(s,e){const t=Uo(e,this.size,2);s.uniform2fv(this.addr,t)}function _T(s,e){const t=Uo(e,this.size,3);s.uniform3fv(this.addr,t)}function yT(s,e){const t=Uo(e,this.size,4);s.uniform4fv(this.addr,t)}function ST(s,e){const t=Uo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function MT(s,e){const t=Uo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function bT(s,e){const t=Uo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function wT(s,e){s.uniform1iv(this.addr,e)}function ET(s,e){s.uniform2iv(this.addr,e)}function TT(s,e){s.uniform3iv(this.addr,e)}function AT(s,e){s.uniform4iv(this.addr,e)}function CT(s,e){s.uniform1uiv(this.addr,e)}function RT(s,e){s.uniform2uiv(this.addr,e)}function PT(s,e){s.uniform3uiv(this.addr,e)}function NT(s,e){s.uniform4uiv(this.addr,e)}function LT(s,e,t){const r=this.cache,o=e.length,l=qc(t,o);vn(r,l)||(s.uniform1iv(this.addr,l),xn(r,l));let u;this.type===s.SAMPLER_2D_SHADOW?u=_h:u=tx;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||u,l[d])}function DT(s,e,t){const r=this.cache,o=e.length,l=qc(t,o);vn(r,l)||(s.uniform1iv(this.addr,l),xn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||ix,l[u])}function IT(s,e,t){const r=this.cache,o=e.length,l=qc(t,o);vn(r,l)||(s.uniform1iv(this.addr,l),xn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||rx,l[u])}function UT(s,e,t){const r=this.cache,o=e.length,l=qc(t,o);vn(r,l)||(s.uniform1iv(this.addr,l),xn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||nx,l[u])}function FT(s){switch(s){case 5126:return vT;case 35664:return xT;case 35665:return _T;case 35666:return yT;case 35674:return ST;case 35675:return MT;case 35676:return bT;case 5124:case 35670:return wT;case 35667:case 35671:return ET;case 35668:case 35672:return TT;case 35669:case 35673:return AT;case 5125:return CT;case 36294:return RT;case 36295:return PT;case 36296:return NT;case 35678:case 36198:case 36298:case 36306:case 35682:return LT;case 35679:case 36299:case 36307:return DT;case 35680:case 36300:case 36308:case 36293:return IT;case 36289:case 36303:case 36311:case 36292:return UT}}class kT{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=gT(t.type)}}class OT{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FT(t.type)}}class BT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const pf=/(\w+)(\])?(\[|\.)?/g;function C0(s,e){s.seq.push(e),s.map[e.id]=e}function zT(s,e,t){const r=s.name,o=r.length;for(pf.lastIndex=0;;){const l=pf.exec(r),u=pf.lastIndex;let d=l[1];const h=l[2]==="]",f=l[3];if(h&&(d=d|0),f===void 0||f==="["&&u+2===o){C0(t,f===void 0?new kT(d,s,e):new OT(d,s,e));break}else{let p=t.map[d];p===void 0&&(p=new BT(d),C0(t,p)),t=p}}}class Uc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const d=e.getActiveUniform(t,u),h=e.getUniformLocation(t,d.name);zT(d,h,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function R0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const VT=37297;let HT=0;function GT(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const P0=new Et;function WT(s){It._getMatrix(P0,It.workingColorSpace,s);const e=`mat3( ${P0.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(s)){case kc:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function N0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+GT(s.getShaderSource(e),d)}else return l}function jT(s,e){const t=WT(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const XT={[wv]:"Linear",[Ev]:"Reinhard",[Tv]:"Cineon",[Av]:"ACESFilmic",[Rv]:"AgX",[Pv]:"Neutral",[Cv]:"Custom"};function YT(s,e){const t=XT[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wc=new J;function qT(){It.getLuminanceCoefficients(wc);const s=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $T(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function KT(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function ZT(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function Ca(s){return s!==""}function L0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function D0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QT=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(s){return s.replace(QT,eA)}const JT=new Map;function eA(s,e){let t=At[e];if(t===void 0){const r=JT.get(e);if(r!==void 0)t=At[r],mt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return yh(t)}const tA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(s){return s.replace(tA,nA)}function nA(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function U0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const iA={[Rc]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function rA(s){return iA[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sA={[Ps]:"ENVMAP_TYPE_CUBE",[Ao]:"ENVMAP_TYPE_CUBE",[jc]:"ENVMAP_TYPE_CUBE_UV"};function oA(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":sA[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const aA={[Ao]:"ENVMAP_MODE_REFRACTION"};function lA(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":aA[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cA={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[jM]:"ENVMAP_BLENDING_MIX",[XM]:"ENVMAP_BLENDING_ADD"};function uA(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":cA[s.combine]||"ENVMAP_BLENDING_NONE"}function dA(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function fA(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=rA(t),f=oA(t),g=lA(t),p=uA(t),x=dA(t),S=$T(t),M=KT(l),b=o.createProgram();let y,_,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ca).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ca).join(`
`),_.length>0&&(_+=`
`)):(y=[U0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),_=[U0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?At.tonemapping_pars_fragment:"",t.toneMapping!==Yi?YT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,jT("linearToOutputTexel",t.outputColorSpace),qT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),u=yh(u),u=L0(u,t),u=D0(u,t),d=yh(d),d=L0(d,t),d=D0(d,t),u=I0(u),d=I0(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",t.glslVersion===zg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const U=L+y+u,D=L+_+d,k=R0(o,o.VERTEX_SHADER,U),R=R0(o,o.FRAGMENT_SHADER,D);o.attachShader(b,k),o.attachShader(b,R),t.index0AttributeName!==void 0?o.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function O(G){if(s.debug.checkShaderErrors){const Q=o.getProgramInfoLog(b)||"",ee=o.getShaderInfoLog(k)||"",he=o.getShaderInfoLog(R)||"",ae=Q.trim(),$=ee.trim(),q=he.trim();let V=!0,fe=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,b,k,R);else{const se=N0(o,k,"vertex"),F=N0(o,R,"fragment");Bt("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ae+`
`+se+`
`+F)}else ae!==""?mt("WebGLProgram: Program Info Log:",ae):($===""||q==="")&&(fe=!1);fe&&(G.diagnostics={runnable:V,programLog:ae,vertexShader:{log:$,prefix:y},fragmentShader:{log:q,prefix:_}})}o.deleteShader(k),o.deleteShader(R),H=new Uc(o,b),T=ZT(o,b)}let H;this.getUniforms=function(){return H===void 0&&O(this),H};let T;this.getAttributes=function(){return T===void 0&&O(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=o.getProgramParameter(b,VT)),P},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HT++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=k,this.fragmentShader=R,this}let hA=0;class pA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new mA(e),t.set(e,r)),r}}class mA{constructor(e){this.id=hA++,this.code=e,this.usedTimes=0}}function gA(s,e,t,r,o,l,u){const d=new Vv,h=new pA,f=new Set,g=[],p=new Map,x=o.logarithmicDepthBuffer;let S=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return f.add(T),T===0?"uv":`uv${T}`}function y(T,P,G,Q,ee){const he=Q.fog,ae=ee.geometry,$=T.isMeshStandardMaterial?Q.environment:null,q=(T.isMeshStandardMaterial?t:e).get(T.envMap||$),V=q&&q.mapping===jc?q.image.height:null,fe=M[T.type];T.precision!==null&&(S=o.getMaxPrecision(T.precision),S!==T.precision&&mt("WebGLProgram.getParameters:",T.precision,"not supported, using",S,"instead."));const se=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,F=se!==void 0?se.length:0;let z=0;ae.morphAttributes.position!==void 0&&(z=1),ae.morphAttributes.normal!==void 0&&(z=2),ae.morphAttributes.color!==void 0&&(z=3);let ne,ve,Se,K;if(fe){const Rt=Wi[fe];ne=Rt.vertexShader,ve=Rt.fragmentShader}else ne=T.vertexShader,ve=T.fragmentShader,h.update(T),Se=h.getVertexShaderID(T),K=h.getFragmentShaderID(T);const te=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),Ie=ee.isInstancedMesh===!0,Pe=ee.isBatchedMesh===!0,dt=!!T.map,wt=!!T.matcap,ht=!!q,gt=!!T.aoMap,Nt=!!T.lightMap,vt=!!T.bumpMap,ge=!!T.normalMap,I=!!T.displacementMap,Te=!!T.emissiveMap,He=!!T.metalnessMap,st=!!T.roughnessMap,De=T.anisotropy>0,N=T.clearcoat>0,w=T.dispersion>0,X=T.iridescence>0,me=T.sheen>0,ye=T.transmission>0,pe=De&&!!T.anisotropyMap,Ze=N&&!!T.clearcoatMap,Ne=N&&!!T.clearcoatNormalMap,Xe=N&&!!T.clearcoatRoughnessMap,ot=X&&!!T.iridescenceMap,Ae=X&&!!T.iridescenceThicknessMap,ke=me&&!!T.sheenColorMap,qe=me&&!!T.sheenRoughnessMap,$e=!!T.specularMap,Ue=!!T.specularColorMap,xt=!!T.specularIntensityMap,j=ye&&!!T.transmissionMap,ze=ye&&!!T.thicknessMap,Re=!!T.gradientMap,Ve=!!T.alphaMap,Ee=T.alphaTest>0,le=!!T.alphaHash,be=!!T.extensions;let Je=Yi;T.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Je=s.toneMapping);const Mt={shaderID:fe,shaderType:T.type,shaderName:T.name,vertexShader:ne,fragmentShader:ve,defines:T.defines,customVertexShaderID:Se,customFragmentShaderID:K,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:S,batching:Pe,batchingColor:Pe&&ee._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&ee.instanceColor!==null,instancingMorph:Ie&&ee.morphTexture!==null,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ro,alphaToCoverage:!!T.alphaToCoverage,map:dt,matcap:wt,envMap:ht,envMapMode:ht&&q.mapping,envMapCubeUVHeight:V,aoMap:gt,lightMap:Nt,bumpMap:vt,normalMap:ge,displacementMap:I,emissiveMap:Te,normalMapObjectSpace:ge&&T.normalMapType===$M,normalMapTangentSpace:ge&&T.normalMapType===Dh,metalnessMap:He,roughnessMap:st,anisotropy:De,anisotropyMap:pe,clearcoat:N,clearcoatMap:Ze,clearcoatNormalMap:Ne,clearcoatRoughnessMap:Xe,dispersion:w,iridescence:X,iridescenceMap:ot,iridescenceThicknessMap:Ae,sheen:me,sheenColorMap:ke,sheenRoughnessMap:qe,specularMap:$e,specularColorMap:Ue,specularIntensityMap:xt,transmission:ye,transmissionMap:j,thicknessMap:ze,gradientMap:Re,opaque:T.transparent===!1&&T.blending===bo&&T.alphaToCoverage===!1,alphaMap:Ve,alphaTest:Ee,alphaHash:le,combine:T.combine,mapUv:dt&&b(T.map.channel),aoMapUv:gt&&b(T.aoMap.channel),lightMapUv:Nt&&b(T.lightMap.channel),bumpMapUv:vt&&b(T.bumpMap.channel),normalMapUv:ge&&b(T.normalMap.channel),displacementMapUv:I&&b(T.displacementMap.channel),emissiveMapUv:Te&&b(T.emissiveMap.channel),metalnessMapUv:He&&b(T.metalnessMap.channel),roughnessMapUv:st&&b(T.roughnessMap.channel),anisotropyMapUv:pe&&b(T.anisotropyMap.channel),clearcoatMapUv:Ze&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:qe&&b(T.sheenRoughnessMap.channel),specularMapUv:$e&&b(T.specularMap.channel),specularColorMapUv:Ue&&b(T.specularColorMap.channel),specularIntensityMapUv:xt&&b(T.specularIntensityMap.channel),transmissionMapUv:j&&b(T.transmissionMap.channel),thicknessMapUv:ze&&b(T.thicknessMap.channel),alphaMapUv:Ve&&b(T.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(ge||De),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!ae.attributes.uv&&(dt||Ve),fog:!!he,useFog:T.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:_e,skinning:ee.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:z,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:Je,decodeVideoTexture:dt&&T.map.isVideoTexture===!0&&It.getTransfer(T.map.colorSpace)===Gt,decodeVideoTextureEmissive:Te&&T.emissiveMap.isVideoTexture===!0&&It.getTransfer(T.emissiveMap.colorSpace)===Gt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===pr,flipSided:T.side===Yn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:be&&T.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&T.extensions.multiDraw===!0||Pe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Mt.vertexUv1s=f.has(1),Mt.vertexUv2s=f.has(2),Mt.vertexUv3s=f.has(3),f.clear(),Mt}function _(T){const P=[];if(T.shaderID?P.push(T.shaderID):(P.push(T.customVertexShaderID),P.push(T.customFragmentShaderID)),T.defines!==void 0)for(const G in T.defines)P.push(G),P.push(T.defines[G]);return T.isRawShaderMaterial===!1&&(L(P,T),U(P,T),P.push(s.outputColorSpace)),P.push(T.customProgramCacheKey),P.join()}function L(T,P){T.push(P.precision),T.push(P.outputColorSpace),T.push(P.envMapMode),T.push(P.envMapCubeUVHeight),T.push(P.mapUv),T.push(P.alphaMapUv),T.push(P.lightMapUv),T.push(P.aoMapUv),T.push(P.bumpMapUv),T.push(P.normalMapUv),T.push(P.displacementMapUv),T.push(P.emissiveMapUv),T.push(P.metalnessMapUv),T.push(P.roughnessMapUv),T.push(P.anisotropyMapUv),T.push(P.clearcoatMapUv),T.push(P.clearcoatNormalMapUv),T.push(P.clearcoatRoughnessMapUv),T.push(P.iridescenceMapUv),T.push(P.iridescenceThicknessMapUv),T.push(P.sheenColorMapUv),T.push(P.sheenRoughnessMapUv),T.push(P.specularMapUv),T.push(P.specularColorMapUv),T.push(P.specularIntensityMapUv),T.push(P.transmissionMapUv),T.push(P.thicknessMapUv),T.push(P.combine),T.push(P.fogExp2),T.push(P.sizeAttenuation),T.push(P.morphTargetsCount),T.push(P.morphAttributeCount),T.push(P.numDirLights),T.push(P.numPointLights),T.push(P.numSpotLights),T.push(P.numSpotLightMaps),T.push(P.numHemiLights),T.push(P.numRectAreaLights),T.push(P.numDirLightShadows),T.push(P.numPointLightShadows),T.push(P.numSpotLightShadows),T.push(P.numSpotLightShadowsWithMaps),T.push(P.numLightProbes),T.push(P.shadowMapType),T.push(P.toneMapping),T.push(P.numClippingPlanes),T.push(P.numClipIntersection),T.push(P.depthPacking)}function U(T,P){d.disableAll(),P.instancing&&d.enable(0),P.instancingColor&&d.enable(1),P.instancingMorph&&d.enable(2),P.matcap&&d.enable(3),P.envMap&&d.enable(4),P.normalMapObjectSpace&&d.enable(5),P.normalMapTangentSpace&&d.enable(6),P.clearcoat&&d.enable(7),P.iridescence&&d.enable(8),P.alphaTest&&d.enable(9),P.vertexColors&&d.enable(10),P.vertexAlphas&&d.enable(11),P.vertexUv1s&&d.enable(12),P.vertexUv2s&&d.enable(13),P.vertexUv3s&&d.enable(14),P.vertexTangents&&d.enable(15),P.anisotropy&&d.enable(16),P.alphaHash&&d.enable(17),P.batching&&d.enable(18),P.dispersion&&d.enable(19),P.batchingColor&&d.enable(20),P.gradientMap&&d.enable(21),T.push(d.mask),d.disableAll(),P.fog&&d.enable(0),P.useFog&&d.enable(1),P.flatShading&&d.enable(2),P.logarithmicDepthBuffer&&d.enable(3),P.reversedDepthBuffer&&d.enable(4),P.skinning&&d.enable(5),P.morphTargets&&d.enable(6),P.morphNormals&&d.enable(7),P.morphColors&&d.enable(8),P.premultipliedAlpha&&d.enable(9),P.shadowMapEnabled&&d.enable(10),P.doubleSided&&d.enable(11),P.flipSided&&d.enable(12),P.useDepthPacking&&d.enable(13),P.dithering&&d.enable(14),P.transmission&&d.enable(15),P.sheen&&d.enable(16),P.opaque&&d.enable(17),P.pointsUvs&&d.enable(18),P.decodeVideoTexture&&d.enable(19),P.decodeVideoTextureEmissive&&d.enable(20),P.alphaToCoverage&&d.enable(21),T.push(d.mask)}function D(T){const P=M[T.type];let G;if(P){const Q=Wi[P];G=wb.clone(Q.uniforms)}else G=T.uniforms;return G}function k(T,P){let G=p.get(P);return G!==void 0?++G.usedTimes:(G=new fA(s,P,T,l),g.push(G),p.set(P,G)),G}function R(T){if(--T.usedTimes===0){const P=g.indexOf(T);g[P]=g[g.length-1],g.pop(),p.delete(T.cacheKey),T.destroy()}}function O(T){h.remove(T)}function H(){h.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:D,acquireProgram:k,releaseProgram:R,releaseShaderCache:O,programs:g,dispose:H}}function vA(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,h){s.get(u)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function xA(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function F0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function k0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(p,x,S,M,b,y){let _=s[e];return _===void 0?(_={id:p.id,object:p,geometry:x,material:S,groupOrder:M,renderOrder:p.renderOrder,z:b,group:y},s[e]=_):(_.id=p.id,_.object=p,_.geometry=x,_.material=S,_.groupOrder=M,_.renderOrder=p.renderOrder,_.z=b,_.group=y),e++,_}function d(p,x,S,M,b,y){const _=u(p,x,S,M,b,y);S.transmission>0?r.push(_):S.transparent===!0?o.push(_):t.push(_)}function h(p,x,S,M,b,y){const _=u(p,x,S,M,b,y);S.transmission>0?r.unshift(_):S.transparent===!0?o.unshift(_):t.unshift(_)}function f(p,x){t.length>1&&t.sort(p||xA),r.length>1&&r.sort(x||F0),o.length>1&&o.sort(x||F0)}function g(){for(let p=e,x=s.length;p<x;p++){const S=s[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:h,finish:g,sort:f}}function _A(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new k0,s.set(r,[u])):o>=l.length?(u=new k0,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function yA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new bt};break;case"SpotLight":t={position:new J,direction:new J,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new J,halfWidth:new J,halfHeight:new J};break}return s[e.id]=t,t}}}function SA(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let MA=0;function bA(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function wA(s){const e=new yA,t=SA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new J);const o=new J,l=new Qt,u=new Qt;function d(f){let g=0,p=0,x=0;for(let T=0;T<9;T++)r.probe[T].set(0,0,0);let S=0,M=0,b=0,y=0,_=0,L=0,U=0,D=0,k=0,R=0,O=0;f.sort(bA);for(let T=0,P=f.length;T<P;T++){const G=f[T],Q=G.color,ee=G.intensity,he=G.distance;let ae=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Co?ae=G.shadow.map.texture:ae=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)g+=Q.r*ee,p+=Q.g*ee,x+=Q.b*ee;else if(G.isLightProbe){for(let $=0;$<9;$++)r.probe[$].addScaledVector(G.sh.coefficients[$],ee);O++}else if(G.isDirectionalLight){const $=e.get(G);if($.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const q=G.shadow,V=t.get(G);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,r.directionalShadow[S]=V,r.directionalShadowMap[S]=ae,r.directionalShadowMatrix[S]=G.shadow.matrix,L++}r.directional[S]=$,S++}else if(G.isSpotLight){const $=e.get(G);$.position.setFromMatrixPosition(G.matrixWorld),$.color.copy(Q).multiplyScalar(ee),$.distance=he,$.coneCos=Math.cos(G.angle),$.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),$.decay=G.decay,r.spot[b]=$;const q=G.shadow;if(G.map&&(r.spotLightMap[k]=G.map,k++,q.updateMatrices(G),G.castShadow&&R++),r.spotLightMatrix[b]=q.matrix,G.castShadow){const V=t.get(G);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,r.spotShadow[b]=V,r.spotShadowMap[b]=ae,D++}b++}else if(G.isRectAreaLight){const $=e.get(G);$.color.copy(Q).multiplyScalar(ee),$.halfWidth.set(G.width*.5,0,0),$.halfHeight.set(0,G.height*.5,0),r.rectArea[y]=$,y++}else if(G.isPointLight){const $=e.get(G);if($.color.copy(G.color).multiplyScalar(G.intensity),$.distance=G.distance,$.decay=G.decay,G.castShadow){const q=G.shadow,V=t.get(G);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,r.pointShadow[M]=V,r.pointShadowMap[M]=ae,r.pointShadowMatrix[M]=G.shadow.matrix,U++}r.point[M]=$,M++}else if(G.isHemisphereLight){const $=e.get(G);$.skyColor.copy(G.color).multiplyScalar(ee),$.groundColor.copy(G.groundColor).multiplyScalar(ee),r.hemi[_]=$,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ge.LTC_FLOAT_1,r.rectAreaLTC2=Ge.LTC_FLOAT_2):(r.rectAreaLTC1=Ge.LTC_HALF_1,r.rectAreaLTC2=Ge.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=p,r.ambient[2]=x;const H=r.hash;(H.directionalLength!==S||H.pointLength!==M||H.spotLength!==b||H.rectAreaLength!==y||H.hemiLength!==_||H.numDirectionalShadows!==L||H.numPointShadows!==U||H.numSpotShadows!==D||H.numSpotMaps!==k||H.numLightProbes!==O)&&(r.directional.length=S,r.spot.length=b,r.rectArea.length=y,r.point.length=M,r.hemi.length=_,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=D+k-R,r.spotLightMap.length=k,r.numSpotLightShadowsWithMaps=R,r.numLightProbes=O,H.directionalLength=S,H.pointLength=M,H.spotLength=b,H.rectAreaLength=y,H.hemiLength=_,H.numDirectionalShadows=L,H.numPointShadows=U,H.numSpotShadows=D,H.numSpotMaps=k,H.numLightProbes=O,r.version=MA++)}function h(f,g){let p=0,x=0,S=0,M=0,b=0;const y=g.matrixWorldInverse;for(let _=0,L=f.length;_<L;_++){const U=f[_];if(U.isDirectionalLight){const D=r.directional[p];D.direction.setFromMatrixPosition(U.matrixWorld),o.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(y),p++}else if(U.isSpotLight){const D=r.spot[S];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(U.matrixWorld),o.setFromMatrixPosition(U.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(y),S++}else if(U.isRectAreaLight){const D=r.rectArea[M];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),u.identity(),l.copy(U.matrixWorld),l.premultiply(y),u.extractRotation(l),D.halfWidth.set(U.width*.5,0,0),D.halfHeight.set(0,U.height*.5,0),D.halfWidth.applyMatrix4(u),D.halfHeight.applyMatrix4(u),M++}else if(U.isPointLight){const D=r.point[x];D.position.setFromMatrixPosition(U.matrixWorld),D.position.applyMatrix4(y),x++}else if(U.isHemisphereLight){const D=r.hemi[b];D.direction.setFromMatrixPosition(U.matrixWorld),D.direction.transformDirection(y),b++}}}return{setup:d,setupView:h,state:r}}function O0(s){const e=new wA(s),t=[],r=[];function o(g){f.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function u(g){r.push(g)}function d(){e.setup(t)}function h(g){e.setupView(t,g)}const f={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function EA(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new O0(s),e.set(o,[d])):l>=u.length?(d=new O0(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const TA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AA=`uniform sampler2D shadow_pass;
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
}`,CA=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],RA=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],B0=new Qt,Ea=new J,mf=new J;function PA(s,e,t){let r=new kh;const o=new yt,l=new yt,u=new an,d=new Fb,h=new kb,f={},g=t.maxTextureSize,p={[_r]:Yn,[Yn]:_r,[pr]:pr},x=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:TA,fragmentShader:AA}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const M=new Vn;M.setAttribute("position",new $i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Tn(M,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let _=this.type;this.render=function(R,O,H){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||R.length===0)return;R.type===TM&&(mt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),R.type=Rc);const T=s.getRenderTarget(),P=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(vr),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const ee=_!==this.type;ee&&O.traverse(function(he){he.material&&(Array.isArray(he.material)?he.material.forEach(ae=>ae.needsUpdate=!0):he.material.needsUpdate=!0)});for(let he=0,ae=R.length;he<ae;he++){const $=R[he],q=$.shadow;if(q===void 0){mt("WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;o.copy(q.mapSize);const V=q.getFrameExtents();if(o.multiply(V),l.copy(q.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/V.x),o.x=l.x*V.x,q.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/V.y),o.y=l.y*V.y,q.mapSize.y=l.y)),q.map===null||ee===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ta){if($.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new qi(o.x,o.y,{format:Co,type:yr,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),q.map.texture.name=$.name+".shadowMap",q.map.depthTexture=new Ua(o.x,o.y,ji),q.map.depthTexture.name=$.name+".shadowMapDepth",q.map.depthTexture.format=Sr,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Nn,q.map.depthTexture.magFilter=Nn}else{$.isPointLight?(q.map=new qv(o.x),q.map.depthTexture=new Ib(o.x,Ki)):(q.map=new qi(o.x,o.y),q.map.depthTexture=new Ua(o.x,o.y,Ki)),q.map.depthTexture.name=$.name+".shadowMap",q.map.depthTexture.format=Sr;const se=s.state.buffers.depth.getReversed();this.type===Rc?(q.map.depthTexture.compareFunction=se?Uh:Ih,q.map.depthTexture.minFilter=Bn,q.map.depthTexture.magFilter=Bn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Nn,q.map.depthTexture.magFilter=Nn)}q.camera.updateProjectionMatrix()}const fe=q.map.isWebGLCubeRenderTarget?6:1;for(let se=0;se<fe;se++){if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,se),s.clear();else{se===0&&(s.setRenderTarget(q.map),s.clear());const F=q.getViewport(se);u.set(l.x*F.x,l.y*F.y,l.x*F.z,l.y*F.w),Q.viewport(u)}if($.isPointLight){const F=q.camera,z=q.matrix,ne=$.distance||F.far;ne!==F.far&&(F.far=ne,F.updateProjectionMatrix()),Ea.setFromMatrixPosition($.matrixWorld),F.position.copy(Ea),mf.copy(F.position),mf.add(CA[se]),F.up.copy(RA[se]),F.lookAt(mf),F.updateMatrixWorld(),z.makeTranslation(-Ea.x,-Ea.y,-Ea.z),B0.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q._frustum.setFromProjectionMatrix(B0,F.coordinateSystem,F.reversedDepth)}else q.updateMatrices($);r=q.getFrustum(),D(O,H,q.camera,$,this.type)}q.isPointLightShadow!==!0&&this.type===Ta&&L(q,H),q.needsUpdate=!1}_=this.type,y.needsUpdate=!1,s.setRenderTarget(T,P,G)};function L(R,O){const H=e.update(b);x.defines.VSM_SAMPLES!==R.blurSamples&&(x.defines.VSM_SAMPLES=R.blurSamples,S.defines.VSM_SAMPLES=R.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new qi(o.x,o.y,{format:Co,type:yr})),x.uniforms.shadow_pass.value=R.map.depthTexture,x.uniforms.resolution.value=R.mapSize,x.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(O,null,H,x,b,null),S.uniforms.shadow_pass.value=R.mapPass.texture,S.uniforms.resolution.value=R.mapSize,S.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(O,null,H,S,b,null)}function U(R,O,H,T){let P=null;const G=H.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(G!==void 0)P=G;else if(P=H.isPointLight===!0?h:d,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const Q=P.uuid,ee=O.uuid;let he=f[Q];he===void 0&&(he={},f[Q]=he);let ae=he[ee];ae===void 0&&(ae=P.clone(),he[ee]=ae,O.addEventListener("dispose",k)),P=ae}if(P.visible=O.visible,P.wireframe=O.wireframe,T===Ta?P.side=O.shadowSide!==null?O.shadowSide:O.side:P.side=O.shadowSide!==null?O.shadowSide:p[O.side],P.alphaMap=O.alphaMap,P.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,P.map=O.map,P.clipShadows=O.clipShadows,P.clippingPlanes=O.clippingPlanes,P.clipIntersection=O.clipIntersection,P.displacementMap=O.displacementMap,P.displacementScale=O.displacementScale,P.displacementBias=O.displacementBias,P.wireframeLinewidth=O.wireframeLinewidth,P.linewidth=O.linewidth,H.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const Q=s.properties.get(P);Q.light=H}return P}function D(R,O,H,T,P){if(R.visible===!1)return;if(R.layers.test(O.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&P===Ta)&&(!R.frustumCulled||r.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,R.matrixWorld);const ee=e.update(R),he=R.material;if(Array.isArray(he)){const ae=ee.groups;for(let $=0,q=ae.length;$<q;$++){const V=ae[$],fe=he[V.materialIndex];if(fe&&fe.visible){const se=U(R,fe,T,P);R.onBeforeShadow(s,R,O,H,ee,se,V),s.renderBufferDirect(H,null,ee,se,R,V),R.onAfterShadow(s,R,O,H,ee,se,V)}}}else if(he.visible){const ae=U(R,he,T,P);R.onBeforeShadow(s,R,O,H,ee,ae,null),s.renderBufferDirect(H,null,ee,ae,R,null),R.onAfterShadow(s,R,O,H,ee,ae,null)}}const Q=R.children;for(let ee=0,he=Q.length;ee<he;ee++)D(Q[ee],O,H,T,P)}function k(R){R.target.removeEventListener("dispose",k);for(const H in f){const T=f[H],P=R.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}}const NA={[Af]:Cf,[Rf]:Lf,[Pf]:Df,[To]:Nf,[Cf]:Af,[Lf]:Rf,[Df]:Pf,[Nf]:To};function LA(s,e){function t(){let j=!1;const ze=new an;let Re=null;const Ve=new an(0,0,0,0);return{setMask:function(Ee){Re!==Ee&&!j&&(s.colorMask(Ee,Ee,Ee,Ee),Re=Ee)},setLocked:function(Ee){j=Ee},setClear:function(Ee,le,be,Je,Mt){Mt===!0&&(Ee*=Je,le*=Je,be*=Je),ze.set(Ee,le,be,Je),Ve.equals(ze)===!1&&(s.clearColor(Ee,le,be,Je),Ve.copy(ze))},reset:function(){j=!1,Re=null,Ve.set(-1,0,0,0)}}}function r(){let j=!1,ze=!1,Re=null,Ve=null,Ee=null;return{setReversed:function(le){if(ze!==le){const be=e.get("EXT_clip_control");le?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ze=le;const Je=Ee;Ee=null,this.setClear(Je)}},getReversed:function(){return ze},setTest:function(le){le?te(s.DEPTH_TEST):_e(s.DEPTH_TEST)},setMask:function(le){Re!==le&&!j&&(s.depthMask(le),Re=le)},setFunc:function(le){if(ze&&(le=NA[le]),Ve!==le){switch(le){case Af:s.depthFunc(s.NEVER);break;case Cf:s.depthFunc(s.ALWAYS);break;case Rf:s.depthFunc(s.LESS);break;case To:s.depthFunc(s.LEQUAL);break;case Pf:s.depthFunc(s.EQUAL);break;case Nf:s.depthFunc(s.GEQUAL);break;case Lf:s.depthFunc(s.GREATER);break;case Df:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ve=le}},setLocked:function(le){j=le},setClear:function(le){Ee!==le&&(ze&&(le=1-le),s.clearDepth(le),Ee=le)},reset:function(){j=!1,Re=null,Ve=null,Ee=null,ze=!1}}}function o(){let j=!1,ze=null,Re=null,Ve=null,Ee=null,le=null,be=null,Je=null,Mt=null;return{setTest:function(Rt){j||(Rt?te(s.STENCIL_TEST):_e(s.STENCIL_TEST))},setMask:function(Rt){ze!==Rt&&!j&&(s.stencilMask(Rt),ze=Rt)},setFunc:function(Rt,zt,Wt){(Re!==Rt||Ve!==zt||Ee!==Wt)&&(s.stencilFunc(Rt,zt,Wt),Re=Rt,Ve=zt,Ee=Wt)},setOp:function(Rt,zt,Wt){(le!==Rt||be!==zt||Je!==Wt)&&(s.stencilOp(Rt,zt,Wt),le=Rt,be=zt,Je=Wt)},setLocked:function(Rt){j=Rt},setClear:function(Rt){Mt!==Rt&&(s.clearStencil(Rt),Mt=Rt)},reset:function(){j=!1,ze=null,Re=null,Ve=null,Ee=null,le=null,be=null,Je=null,Mt=null}}}const l=new t,u=new r,d=new o,h=new WeakMap,f=new WeakMap;let g={},p={},x=new WeakMap,S=[],M=null,b=!1,y=null,_=null,L=null,U=null,D=null,k=null,R=null,O=new bt(0,0,0),H=0,T=!1,P=null,G=null,Q=null,ee=null,he=null;const ae=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,q=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),$=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),$=q>=2);let fe=null,se={};const F=s.getParameter(s.SCISSOR_BOX),z=s.getParameter(s.VIEWPORT),ne=new an().fromArray(F),ve=new an().fromArray(z);function Se(j,ze,Re,Ve){const Ee=new Uint8Array(4),le=s.createTexture();s.bindTexture(j,le),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let be=0;be<Re;be++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(ze,0,s.RGBA,1,1,Ve,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(ze+be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return le}const K={};K[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),te(s.DEPTH_TEST),u.setFunc(To),vt(!1),ge(Ig),te(s.CULL_FACE),gt(vr);function te(j){g[j]!==!0&&(s.enable(j),g[j]=!0)}function _e(j){g[j]!==!1&&(s.disable(j),g[j]=!1)}function Ie(j,ze){return p[j]!==ze?(s.bindFramebuffer(j,ze),p[j]=ze,j===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=ze),j===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=ze),!0):!1}function Pe(j,ze){let Re=S,Ve=!1;if(j){Re=x.get(ze),Re===void 0&&(Re=[],x.set(ze,Re));const Ee=j.textures;if(Re.length!==Ee.length||Re[0]!==s.COLOR_ATTACHMENT0){for(let le=0,be=Ee.length;le<be;le++)Re[le]=s.COLOR_ATTACHMENT0+le;Re.length=Ee.length,Ve=!0}}else Re[0]!==s.BACK&&(Re[0]=s.BACK,Ve=!0);Ve&&s.drawBuffers(Re)}function dt(j){return M!==j?(s.useProgram(j),M=j,!0):!1}const wt={[bs]:s.FUNC_ADD,[CM]:s.FUNC_SUBTRACT,[RM]:s.FUNC_REVERSE_SUBTRACT};wt[PM]=s.MIN,wt[NM]=s.MAX;const ht={[LM]:s.ZERO,[DM]:s.ONE,[IM]:s.SRC_COLOR,[Ef]:s.SRC_ALPHA,[zM]:s.SRC_ALPHA_SATURATE,[OM]:s.DST_COLOR,[FM]:s.DST_ALPHA,[UM]:s.ONE_MINUS_SRC_COLOR,[Tf]:s.ONE_MINUS_SRC_ALPHA,[BM]:s.ONE_MINUS_DST_COLOR,[kM]:s.ONE_MINUS_DST_ALPHA,[VM]:s.CONSTANT_COLOR,[HM]:s.ONE_MINUS_CONSTANT_COLOR,[GM]:s.CONSTANT_ALPHA,[WM]:s.ONE_MINUS_CONSTANT_ALPHA};function gt(j,ze,Re,Ve,Ee,le,be,Je,Mt,Rt){if(j===vr){b===!0&&(_e(s.BLEND),b=!1);return}if(b===!1&&(te(s.BLEND),b=!0),j!==AM){if(j!==y||Rt!==T){if((_!==bs||D!==bs)&&(s.blendEquation(s.FUNC_ADD),_=bs,D=bs),Rt)switch(j){case bo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ug:s.blendFunc(s.ONE,s.ONE);break;case Fg:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kg:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Bt("WebGLState: Invalid blending: ",j);break}else switch(j){case bo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ug:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Fg:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kg:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",j);break}L=null,U=null,k=null,R=null,O.set(0,0,0),H=0,y=j,T=Rt}return}Ee=Ee||ze,le=le||Re,be=be||Ve,(ze!==_||Ee!==D)&&(s.blendEquationSeparate(wt[ze],wt[Ee]),_=ze,D=Ee),(Re!==L||Ve!==U||le!==k||be!==R)&&(s.blendFuncSeparate(ht[Re],ht[Ve],ht[le],ht[be]),L=Re,U=Ve,k=le,R=be),(Je.equals(O)===!1||Mt!==H)&&(s.blendColor(Je.r,Je.g,Je.b,Mt),O.copy(Je),H=Mt),y=j,T=!1}function Nt(j,ze){j.side===pr?_e(s.CULL_FACE):te(s.CULL_FACE);let Re=j.side===Yn;ze&&(Re=!Re),vt(Re),j.blending===bo&&j.transparent===!1?gt(vr):gt(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),u.setFunc(j.depthFunc),u.setTest(j.depthTest),u.setMask(j.depthWrite),l.setMask(j.colorWrite);const Ve=j.stencilWrite;d.setTest(Ve),Ve&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Te(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):_e(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(j){P!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),P=j)}function ge(j){j!==wM?(te(s.CULL_FACE),j!==G&&(j===Ig?s.cullFace(s.BACK):j===EM?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_e(s.CULL_FACE),G=j}function I(j){j!==Q&&($&&s.lineWidth(j),Q=j)}function Te(j,ze,Re){j?(te(s.POLYGON_OFFSET_FILL),(ee!==ze||he!==Re)&&(s.polygonOffset(ze,Re),ee=ze,he=Re)):_e(s.POLYGON_OFFSET_FILL)}function He(j){j?te(s.SCISSOR_TEST):_e(s.SCISSOR_TEST)}function st(j){j===void 0&&(j=s.TEXTURE0+ae-1),fe!==j&&(s.activeTexture(j),fe=j)}function De(j,ze,Re){Re===void 0&&(fe===null?Re=s.TEXTURE0+ae-1:Re=fe);let Ve=se[Re];Ve===void 0&&(Ve={type:void 0,texture:void 0},se[Re]=Ve),(Ve.type!==j||Ve.texture!==ze)&&(fe!==Re&&(s.activeTexture(Re),fe=Re),s.bindTexture(j,ze||K[j]),Ve.type=j,Ve.texture=ze)}function N(){const j=se[fe];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(j){Bt("WebGLState:",j)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(j){Bt("WebGLState:",j)}}function me(){try{s.texSubImage2D(...arguments)}catch(j){Bt("WebGLState:",j)}}function ye(){try{s.texSubImage3D(...arguments)}catch(j){Bt("WebGLState:",j)}}function pe(){try{s.compressedTexSubImage2D(...arguments)}catch(j){Bt("WebGLState:",j)}}function Ze(){try{s.compressedTexSubImage3D(...arguments)}catch(j){Bt("WebGLState:",j)}}function Ne(){try{s.texStorage2D(...arguments)}catch(j){Bt("WebGLState:",j)}}function Xe(){try{s.texStorage3D(...arguments)}catch(j){Bt("WebGLState:",j)}}function ot(){try{s.texImage2D(...arguments)}catch(j){Bt("WebGLState:",j)}}function Ae(){try{s.texImage3D(...arguments)}catch(j){Bt("WebGLState:",j)}}function ke(j){ne.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),ne.copy(j))}function qe(j){ve.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),ve.copy(j))}function $e(j,ze){let Re=f.get(ze);Re===void 0&&(Re=new WeakMap,f.set(ze,Re));let Ve=Re.get(j);Ve===void 0&&(Ve=s.getUniformBlockIndex(ze,j.name),Re.set(j,Ve))}function Ue(j,ze){const Ve=f.get(ze).get(j);h.get(ze)!==Ve&&(s.uniformBlockBinding(ze,Ve,j.__bindingPointIndex),h.set(ze,Ve))}function xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},fe=null,se={},p={},x=new WeakMap,S=[],M=null,b=!1,y=null,_=null,L=null,U=null,D=null,k=null,R=null,O=new bt(0,0,0),H=0,T=!1,P=null,G=null,Q=null,ee=null,he=null,ne.set(0,0,s.canvas.width,s.canvas.height),ve.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:te,disable:_e,bindFramebuffer:Ie,drawBuffers:Pe,useProgram:dt,setBlending:gt,setMaterial:Nt,setFlipSided:vt,setCullFace:ge,setLineWidth:I,setPolygonOffset:Te,setScissorTest:He,activeTexture:st,bindTexture:De,unbindTexture:N,compressedTexImage2D:w,compressedTexImage3D:X,texImage2D:ot,texImage3D:Ae,updateUBOMapping:$e,uniformBlockBinding:Ue,texStorage2D:Ne,texStorage3D:Xe,texSubImage2D:me,texSubImage3D:ye,compressedTexSubImage2D:pe,compressedTexSubImage3D:Ze,scissor:ke,viewport:qe,reset:xt}}function DA(s,e,t,r,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new yt,g=new WeakMap;let p;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,w){return S?new OffscreenCanvas(N,w):Da("canvas")}function b(N,w,X){let me=1;const ye=De(N);if((ye.width>X||ye.height>X)&&(me=X/Math.max(ye.width,ye.height)),me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const pe=Math.floor(me*ye.width),Ze=Math.floor(me*ye.height);p===void 0&&(p=M(pe,Ze));const Ne=w?M(pe,Ze):p;return Ne.width=pe,Ne.height=Ze,Ne.getContext("2d").drawImage(N,0,0,pe,Ze),mt("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+pe+"x"+Ze+")."),Ne}else return"data"in N&&mt("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),N;return N}function y(N){return N.generateMipmaps}function _(N){s.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function U(N,w,X,me,ye=!1){if(N!==null){if(s[N]!==void 0)return s[N];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let pe=w;if(w===s.RED&&(X===s.FLOAT&&(pe=s.R32F),X===s.HALF_FLOAT&&(pe=s.R16F),X===s.UNSIGNED_BYTE&&(pe=s.R8)),w===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(pe=s.R8UI),X===s.UNSIGNED_SHORT&&(pe=s.R16UI),X===s.UNSIGNED_INT&&(pe=s.R32UI),X===s.BYTE&&(pe=s.R8I),X===s.SHORT&&(pe=s.R16I),X===s.INT&&(pe=s.R32I)),w===s.RG&&(X===s.FLOAT&&(pe=s.RG32F),X===s.HALF_FLOAT&&(pe=s.RG16F),X===s.UNSIGNED_BYTE&&(pe=s.RG8)),w===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(pe=s.RG8UI),X===s.UNSIGNED_SHORT&&(pe=s.RG16UI),X===s.UNSIGNED_INT&&(pe=s.RG32UI),X===s.BYTE&&(pe=s.RG8I),X===s.SHORT&&(pe=s.RG16I),X===s.INT&&(pe=s.RG32I)),w===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),X===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),X===s.UNSIGNED_INT&&(pe=s.RGB32UI),X===s.BYTE&&(pe=s.RGB8I),X===s.SHORT&&(pe=s.RGB16I),X===s.INT&&(pe=s.RGB32I)),w===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),X===s.UNSIGNED_INT&&(pe=s.RGBA32UI),X===s.BYTE&&(pe=s.RGBA8I),X===s.SHORT&&(pe=s.RGBA16I),X===s.INT&&(pe=s.RGBA32I)),w===s.RGB&&(X===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(pe=s.R11F_G11F_B10F)),w===s.RGBA){const Ze=ye?kc:It.getTransfer(me);X===s.FLOAT&&(pe=s.RGBA32F),X===s.HALF_FLOAT&&(pe=s.RGBA16F),X===s.UNSIGNED_BYTE&&(pe=Ze===Gt?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function D(N,w){let X;return N?w===null||w===Ki||w===La?X=s.DEPTH24_STENCIL8:w===ji?X=s.DEPTH32F_STENCIL8:w===Na&&(X=s.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ki||w===La?X=s.DEPTH_COMPONENT24:w===ji?X=s.DEPTH_COMPONENT32F:w===Na&&(X=s.DEPTH_COMPONENT16),X}function k(N,w){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Nn&&N.minFilter!==Bn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function R(N){const w=N.target;w.removeEventListener("dispose",R),H(w),w.isVideoTexture&&g.delete(w)}function O(N){const w=N.target;w.removeEventListener("dispose",O),P(w)}function H(N){const w=r.get(N);if(w.__webglInit===void 0)return;const X=N.source,me=x.get(X);if(me){const ye=me[w.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&T(N),Object.keys(me).length===0&&x.delete(X)}r.remove(N)}function T(N){const w=r.get(N);s.deleteTexture(w.__webglTexture);const X=N.source,me=x.get(X);delete me[w.__cacheKey],u.memory.textures--}function P(N){const w=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let ye=0;ye<w.__webglFramebuffer[me].length;ye++)s.deleteFramebuffer(w.__webglFramebuffer[me][ye]);else s.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)s.deleteFramebuffer(w.__webglFramebuffer[me]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const X=N.textures;for(let me=0,ye=X.length;me<ye;me++){const pe=r.get(X[me]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),u.memory.textures--),r.remove(X[me])}r.remove(N)}let G=0;function Q(){G=0}function ee(){const N=G;return N>=o.maxTextures&&mt("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+o.maxTextures),G+=1,N}function he(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function ae(N,w){const X=r.get(N);if(N.isVideoTexture&&He(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){const me=N.image;if(me===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{K(X,N,w);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+w)}function $(N,w){const X=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){K(X,N,w);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+w)}function q(N,w){const X=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){K(X,N,w);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+w)}function V(N,w){const X=r.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&X.__version!==N.version){te(X,N,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+w)}const fe={[Fc]:s.REPEAT,[mr]:s.CLAMP_TO_EDGE,[Ff]:s.MIRRORED_REPEAT},se={[Nn]:s.NEAREST,[YM]:s.NEAREST_MIPMAP_NEAREST,[tc]:s.NEAREST_MIPMAP_LINEAR,[Bn]:s.LINEAR,[Fd]:s.LINEAR_MIPMAP_NEAREST,[As]:s.LINEAR_MIPMAP_LINEAR},F={[KM]:s.NEVER,[tb]:s.ALWAYS,[ZM]:s.LESS,[Ih]:s.LEQUAL,[QM]:s.EQUAL,[Uh]:s.GEQUAL,[JM]:s.GREATER,[eb]:s.NOTEQUAL};function z(N,w){if(w.type===ji&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Bn||w.magFilter===Fd||w.magFilter===tc||w.magFilter===As||w.minFilter===Bn||w.minFilter===Fd||w.minFilter===tc||w.minFilter===As)&&mt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,fe[w.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,fe[w.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,fe[w.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,se[w.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,se[w.minFilter]),w.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,F[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nn||w.minFilter!==tc&&w.minFilter!==As||w.type===ji&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function ne(N,w){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",R));const me=w.source;let ye=x.get(me);ye===void 0&&(ye={},x.set(me,ye));const pe=he(w);if(pe!==N.__cacheKey){ye[pe]===void 0&&(ye[pe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,X=!0),ye[pe].usedTimes++;const Ze=ye[N.__cacheKey];Ze!==void 0&&(ye[N.__cacheKey].usedTimes--,Ze.usedTimes===0&&T(w)),N.__cacheKey=pe,N.__webglTexture=ye[pe].texture}return X}function ve(N,w,X){return Math.floor(Math.floor(N/X)/w)}function Se(N,w,X,me){const pe=N.updateRanges;if(pe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,X,me,w.data);else{pe.sort((Ae,ke)=>Ae.start-ke.start);let Ze=0;for(let Ae=1;Ae<pe.length;Ae++){const ke=pe[Ze],qe=pe[Ae],$e=ke.start+ke.count,Ue=ve(qe.start,w.width,4),xt=ve(ke.start,w.width,4);qe.start<=$e+1&&Ue===xt&&ve(qe.start+qe.count-1,w.width,4)===Ue?ke.count=Math.max(ke.count,qe.start+qe.count-ke.start):(++Ze,pe[Ze]=qe)}pe.length=Ze+1;const Ne=s.getParameter(s.UNPACK_ROW_LENGTH),Xe=s.getParameter(s.UNPACK_SKIP_PIXELS),ot=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Ae=0,ke=pe.length;Ae<ke;Ae++){const qe=pe[Ae],$e=Math.floor(qe.start/4),Ue=Math.ceil(qe.count/4),xt=$e%w.width,j=Math.floor($e/w.width),ze=Ue,Re=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),s.pixelStorei(s.UNPACK_SKIP_ROWS,j),t.texSubImage2D(s.TEXTURE_2D,0,xt,j,ze,Re,X,me,w.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Ne),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Xe),s.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function K(N,w,X){let me=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(me=s.TEXTURE_3D);const ye=ne(N,w),pe=w.source;t.bindTexture(me,N.__webglTexture,s.TEXTURE0+X);const Ze=r.get(pe);if(pe.version!==Ze.__version||ye===!0){t.activeTexture(s.TEXTURE0+X);const Ne=It.getPrimaries(It.workingColorSpace),Xe=w.colorSpace===Zr?null:It.getPrimaries(w.colorSpace),ot=w.colorSpace===Zr||Ne===Xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Ae=b(w.image,!1,o.maxTextureSize);Ae=st(w,Ae);const ke=l.convert(w.format,w.colorSpace),qe=l.convert(w.type);let $e=U(w.internalFormat,ke,qe,w.colorSpace,w.isVideoTexture);z(me,w);let Ue;const xt=w.mipmaps,j=w.isVideoTexture!==!0,ze=Ze.__version===void 0||ye===!0,Re=pe.dataReady,Ve=k(w,Ae);if(w.isDepthTexture)$e=D(w.format===Cs,w.type),ze&&(j?t.texStorage2D(s.TEXTURE_2D,1,$e,Ae.width,Ae.height):t.texImage2D(s.TEXTURE_2D,0,$e,Ae.width,Ae.height,0,ke,qe,null));else if(w.isDataTexture)if(xt.length>0){j&&ze&&t.texStorage2D(s.TEXTURE_2D,Ve,$e,xt[0].width,xt[0].height);for(let Ee=0,le=xt.length;Ee<le;Ee++)Ue=xt[Ee],j?Re&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Ue.width,Ue.height,ke,qe,Ue.data):t.texImage2D(s.TEXTURE_2D,Ee,$e,Ue.width,Ue.height,0,ke,qe,Ue.data);w.generateMipmaps=!1}else j?(ze&&t.texStorage2D(s.TEXTURE_2D,Ve,$e,Ae.width,Ae.height),Re&&Se(w,Ae,ke,qe)):t.texImage2D(s.TEXTURE_2D,0,$e,Ae.width,Ae.height,0,ke,qe,Ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){j&&ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,$e,xt[0].width,xt[0].height,Ae.depth);for(let Ee=0,le=xt.length;Ee<le;Ee++)if(Ue=xt[Ee],w.format!==Li)if(ke!==null)if(j){if(Re)if(w.layerUpdates.size>0){const be=g0(Ue.width,Ue.height,w.format,w.type);for(const Je of w.layerUpdates){const Mt=Ue.data.subarray(Je*be/Ue.data.BYTES_PER_ELEMENT,(Je+1)*be/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,Je,Ue.width,Ue.height,1,ke,Mt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,Ue.width,Ue.height,Ae.depth,ke,Ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ee,$e,Ue.width,Ue.height,Ae.depth,0,Ue.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,Ue.width,Ue.height,Ae.depth,ke,qe,Ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ee,$e,Ue.width,Ue.height,Ae.depth,0,ke,qe,Ue.data)}else{j&&ze&&t.texStorage2D(s.TEXTURE_2D,Ve,$e,xt[0].width,xt[0].height);for(let Ee=0,le=xt.length;Ee<le;Ee++)Ue=xt[Ee],w.format!==Li?ke!==null?j?Re&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ee,0,0,Ue.width,Ue.height,ke,Ue.data):t.compressedTexImage2D(s.TEXTURE_2D,Ee,$e,Ue.width,Ue.height,0,Ue.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Re&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Ue.width,Ue.height,ke,qe,Ue.data):t.texImage2D(s.TEXTURE_2D,Ee,$e,Ue.width,Ue.height,0,ke,qe,Ue.data)}else if(w.isDataArrayTexture)if(j){if(ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,$e,Ae.width,Ae.height,Ae.depth),Re)if(w.layerUpdates.size>0){const Ee=g0(Ae.width,Ae.height,w.format,w.type);for(const le of w.layerUpdates){const be=Ae.data.subarray(le*Ee/Ae.data.BYTES_PER_ELEMENT,(le+1)*Ee/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,le,Ae.width,Ae.height,1,ke,qe,be)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,ke,qe,Ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,$e,Ae.width,Ae.height,Ae.depth,0,ke,qe,Ae.data);else if(w.isData3DTexture)j?(ze&&t.texStorage3D(s.TEXTURE_3D,Ve,$e,Ae.width,Ae.height,Ae.depth),Re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,ke,qe,Ae.data)):t.texImage3D(s.TEXTURE_3D,0,$e,Ae.width,Ae.height,Ae.depth,0,ke,qe,Ae.data);else if(w.isFramebufferTexture){if(ze)if(j)t.texStorage2D(s.TEXTURE_2D,Ve,$e,Ae.width,Ae.height);else{let Ee=Ae.width,le=Ae.height;for(let be=0;be<Ve;be++)t.texImage2D(s.TEXTURE_2D,be,$e,Ee,le,0,ke,qe,null),Ee>>=1,le>>=1}}else if(xt.length>0){if(j&&ze){const Ee=De(xt[0]);t.texStorage2D(s.TEXTURE_2D,Ve,$e,Ee.width,Ee.height)}for(let Ee=0,le=xt.length;Ee<le;Ee++)Ue=xt[Ee],j?Re&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,ke,qe,Ue):t.texImage2D(s.TEXTURE_2D,Ee,$e,ke,qe,Ue);w.generateMipmaps=!1}else if(j){if(ze){const Ee=De(Ae);t.texStorage2D(s.TEXTURE_2D,Ve,$e,Ee.width,Ee.height)}Re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ke,qe,Ae)}else t.texImage2D(s.TEXTURE_2D,0,$e,ke,qe,Ae);y(w)&&_(me),Ze.__version=pe.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function te(N,w,X){if(w.image.length!==6)return;const me=ne(N,w),ye=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+X);const pe=r.get(ye);if(ye.version!==pe.__version||me===!0){t.activeTexture(s.TEXTURE0+X);const Ze=It.getPrimaries(It.workingColorSpace),Ne=w.colorSpace===Zr?null:It.getPrimaries(w.colorSpace),Xe=w.colorSpace===Zr||Ze===Ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);const ot=w.isCompressedTexture||w.image[0].isCompressedTexture,Ae=w.image[0]&&w.image[0].isDataTexture,ke=[];for(let le=0;le<6;le++)!ot&&!Ae?ke[le]=b(w.image[le],!0,o.maxCubemapSize):ke[le]=Ae?w.image[le].image:w.image[le],ke[le]=st(w,ke[le]);const qe=ke[0],$e=l.convert(w.format,w.colorSpace),Ue=l.convert(w.type),xt=U(w.internalFormat,$e,Ue,w.colorSpace),j=w.isVideoTexture!==!0,ze=pe.__version===void 0||me===!0,Re=ye.dataReady;let Ve=k(w,qe);z(s.TEXTURE_CUBE_MAP,w);let Ee;if(ot){j&&ze&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,xt,qe.width,qe.height);for(let le=0;le<6;le++){Ee=ke[le].mipmaps;for(let be=0;be<Ee.length;be++){const Je=Ee[be];w.format!==Li?$e!==null?j?Re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,0,0,Je.width,Je.height,$e,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,xt,Je.width,Je.height,0,Je.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,0,0,Je.width,Je.height,$e,Ue,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,xt,Je.width,Je.height,0,$e,Ue,Je.data)}}}else{if(Ee=w.mipmaps,j&&ze){Ee.length>0&&Ve++;const le=De(ke[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,xt,le.width,le.height)}for(let le=0;le<6;le++)if(Ae){j?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ke[le].width,ke[le].height,$e,Ue,ke[le].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,xt,ke[le].width,ke[le].height,0,$e,Ue,ke[le].data);for(let be=0;be<Ee.length;be++){const Mt=Ee[be].image[le].image;j?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,0,0,Mt.width,Mt.height,$e,Ue,Mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,xt,Mt.width,Mt.height,0,$e,Ue,Mt.data)}}else{j?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,$e,Ue,ke[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,xt,$e,Ue,ke[le]);for(let be=0;be<Ee.length;be++){const Je=Ee[be];j?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,0,0,$e,Ue,Je.image[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,xt,$e,Ue,Je.image[le])}}}y(w)&&_(s.TEXTURE_CUBE_MAP),pe.__version=ye.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function _e(N,w,X,me,ye,pe){const Ze=l.convert(X.format,X.colorSpace),Ne=l.convert(X.type),Xe=U(X.internalFormat,Ze,Ne,X.colorSpace),ot=r.get(w),Ae=r.get(X);if(Ae.__renderTarget=w,!ot.__hasExternalTextures){const ke=Math.max(1,w.width>>pe),qe=Math.max(1,w.height>>pe);ye===s.TEXTURE_3D||ye===s.TEXTURE_2D_ARRAY?t.texImage3D(ye,pe,Xe,ke,qe,w.depth,0,Ze,Ne,null):t.texImage2D(ye,pe,Xe,ke,qe,0,Ze,Ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),Te(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,ye,Ae.__webglTexture,0,I(w)):(ye===s.TEXTURE_2D||ye>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,ye,Ae.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(N,w,X){if(s.bindRenderbuffer(s.RENDERBUFFER,N),w.depthBuffer){const me=w.depthTexture,ye=me&&me.isDepthTexture?me.type:null,pe=D(w.stencilBuffer,ye),Ze=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Te(w)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,I(w),pe,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,I(w),pe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,pe,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ze,s.RENDERBUFFER,N)}else{const me=w.textures;for(let ye=0;ye<me.length;ye++){const pe=me[ye],Ze=l.convert(pe.format,pe.colorSpace),Ne=l.convert(pe.type),Xe=U(pe.internalFormat,Ze,Ne,pe.colorSpace);Te(w)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,I(w),Xe,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,I(w),Xe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Xe,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(N,w,X){const me=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ye=r.get(w.depthTexture);if(ye.__renderTarget=w,(!ye.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),me){if(ye.__webglInit===void 0&&(ye.__webglInit=!0,w.depthTexture.addEventListener("dispose",R)),ye.__webglTexture===void 0){ye.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),z(s.TEXTURE_CUBE_MAP,w.depthTexture);const ot=l.convert(w.depthTexture.format),Ae=l.convert(w.depthTexture.type);let ke;w.depthTexture.format===Sr?ke=s.DEPTH_COMPONENT24:w.depthTexture.format===Cs&&(ke=s.DEPTH24_STENCIL8);for(let qe=0;qe<6;qe++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,ke,w.width,w.height,0,ot,Ae,null)}}else ae(w.depthTexture,0);const pe=ye.__webglTexture,Ze=I(w),Ne=me?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,Xe=w.depthTexture.format===Cs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Sr)Te(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Xe,Ne,pe,0,Ze):s.framebufferTexture2D(s.FRAMEBUFFER,Xe,Ne,pe,0);else if(w.depthTexture.format===Cs)Te(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Xe,Ne,pe,0,Ze):s.framebufferTexture2D(s.FRAMEBUFFER,Xe,Ne,pe,0);else throw new Error("Unknown depthTexture format")}function dt(N){const w=r.get(N),X=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const me=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),me){const ye=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,me.removeEventListener("dispose",ye)};me.addEventListener("dispose",ye),w.__depthDisposeCallback=ye}w.__boundDepthTexture=me}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let me=0;me<6;me++)Pe(w.__webglFramebuffer[me],N,me);else{const me=N.texture.mipmaps;me&&me.length>0?Pe(w.__webglFramebuffer[0],N,0):Pe(w.__webglFramebuffer,N,0)}else if(X){w.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[me]),w.__webglDepthbuffer[me]===void 0)w.__webglDepthbuffer[me]=s.createRenderbuffer(),Ie(w.__webglDepthbuffer[me],N,!1);else{const ye=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,pe)}}else{const me=N.texture.mipmaps;if(me&&me.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Ie(w.__webglDepthbuffer,N,!1);else{const ye=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,pe)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(N,w,X){const me=r.get(N);w!==void 0&&_e(me.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&dt(N)}function ht(N){const w=N.texture,X=r.get(N),me=r.get(w);N.addEventListener("dispose",O);const ye=N.textures,pe=N.isWebGLCubeRenderTarget===!0,Ze=ye.length>1;if(Ze||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=w.version,u.memory.textures++),pe){X.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[Ne]=[];for(let Xe=0;Xe<w.mipmaps.length;Xe++)X.__webglFramebuffer[Ne][Xe]=s.createFramebuffer()}else X.__webglFramebuffer[Ne]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let Ne=0;Ne<w.mipmaps.length;Ne++)X.__webglFramebuffer[Ne]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Ze)for(let Ne=0,Xe=ye.length;Ne<Xe;Ne++){const ot=r.get(ye[Ne]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),u.memory.textures++)}if(N.samples>0&&Te(N)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Ne=0;Ne<ye.length;Ne++){const Xe=ye[Ne];X.__webglColorRenderbuffer[Ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Ne]);const ot=l.convert(Xe.format,Xe.colorSpace),Ae=l.convert(Xe.type),ke=U(Xe.internalFormat,ot,Ae,Xe.colorSpace,N.isXRRenderTarget===!0),qe=I(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,ke,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,X.__webglColorRenderbuffer[Ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(X.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),z(s.TEXTURE_CUBE_MAP,w);for(let Ne=0;Ne<6;Ne++)if(w.mipmaps&&w.mipmaps.length>0)for(let Xe=0;Xe<w.mipmaps.length;Xe++)_e(X.__webglFramebuffer[Ne][Xe],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Xe);else _e(X.__webglFramebuffer[Ne],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);y(w)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ze){for(let Ne=0,Xe=ye.length;Ne<Xe;Ne++){const ot=ye[Ne],Ae=r.get(ot);let ke=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ke=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ke,Ae.__webglTexture),z(ke,ot),_e(X.__webglFramebuffer,N,ot,s.COLOR_ATTACHMENT0+Ne,ke,0),y(ot)&&_(ke)}t.unbindTexture()}else{let Ne=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ne=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ne,me.__webglTexture),z(Ne,w),w.mipmaps&&w.mipmaps.length>0)for(let Xe=0;Xe<w.mipmaps.length;Xe++)_e(X.__webglFramebuffer[Xe],N,w,s.COLOR_ATTACHMENT0,Ne,Xe);else _e(X.__webglFramebuffer,N,w,s.COLOR_ATTACHMENT0,Ne,0);y(w)&&_(Ne),t.unbindTexture()}N.depthBuffer&&dt(N)}function gt(N){const w=N.textures;for(let X=0,me=w.length;X<me;X++){const ye=w[X];if(y(ye)){const pe=L(N),Ze=r.get(ye).__webglTexture;t.bindTexture(pe,Ze),_(pe),t.unbindTexture()}}}const Nt=[],vt=[];function ge(N){if(N.samples>0){if(Te(N)===!1){const w=N.textures,X=N.width,me=N.height;let ye=s.COLOR_BUFFER_BIT;const pe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ze=r.get(N),Ne=w.length>1;if(Ne)for(let ot=0;ot<w.length;ot++)t.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer);const Xe=N.texture.mipmaps;Xe&&Xe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let ot=0;ot<w.length;ot++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ye|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ye|=s.STENCIL_BUFFER_BIT)),Ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ze.__webglColorRenderbuffer[ot]);const Ae=r.get(w[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ae,0)}s.blitFramebuffer(0,0,X,me,0,0,X,me,ye,s.NEAREST),h===!0&&(Nt.length=0,vt.length=0,Nt.push(s.COLOR_ATTACHMENT0+ot),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Nt.push(pe),vt.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,vt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ne)for(let ot=0;ot<w.length;ot++){t.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,Ze.__webglColorRenderbuffer[ot]);const Ae=r.get(w[ot]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,Ae,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){const w=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function I(N){return Math.min(o.maxSamples,N.samples)}function Te(N){const w=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function He(N){const w=u.render.frame;g.get(N)!==w&&(g.set(N,w),N.update())}function st(N,w){const X=N.colorSpace,me=N.format,ye=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==Ro&&X!==Zr&&(It.getTransfer(X)===Gt?(me!==Li||ye!==ci)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",X)),w}function De(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=ee,this.resetTextureUnits=Q,this.setTexture2D=ae,this.setTexture2DArray=$,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=wt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Te,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function IA(s,e){function t(r,o=Zr){let l;const u=It.getTransfer(o);if(r===ci)return s.UNSIGNED_BYTE;if(r===Ch)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Rh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Iv)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Uv)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Lv)return s.BYTE;if(r===Dv)return s.SHORT;if(r===Na)return s.UNSIGNED_SHORT;if(r===Ah)return s.INT;if(r===Ki)return s.UNSIGNED_INT;if(r===ji)return s.FLOAT;if(r===yr)return s.HALF_FLOAT;if(r===Fv)return s.ALPHA;if(r===kv)return s.RGB;if(r===Li)return s.RGBA;if(r===Sr)return s.DEPTH_COMPONENT;if(r===Cs)return s.DEPTH_STENCIL;if(r===Ov)return s.RED;if(r===Ph)return s.RED_INTEGER;if(r===Co)return s.RG;if(r===Nh)return s.RG_INTEGER;if(r===Lh)return s.RGBA_INTEGER;if(r===Pc||r===Nc||r===Lc||r===Dc)if(u===Gt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Pc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Nc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Lc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Dc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Pc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Nc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Lc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Dc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===kf||r===Of||r===Bf||r===zf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===kf)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Of)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Vf||r===Hf||r===Gf||r===Wf||r===jf||r===Xf||r===Yf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Vf||r===Hf)return u===Gt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Gf)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===Wf)return l.COMPRESSED_R11_EAC;if(r===jf)return l.COMPRESSED_SIGNED_R11_EAC;if(r===Xf)return l.COMPRESSED_RG11_EAC;if(r===Yf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===qf||r===$f||r===Kf||r===Zf||r===Qf||r===Jf||r===eh||r===th||r===nh||r===ih||r===rh||r===sh||r===oh||r===ah)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===qf)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$f)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Kf)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Zf)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Qf)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jf)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===eh)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===th)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===nh)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ih)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===rh)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===sh)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===oh)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ah)return u===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===lh||r===ch||r===uh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===lh)return u===Gt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ch)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===uh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===dh||r===fh||r===hh||r===ph)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===dh)return l.COMPRESSED_RED_RGTC1_EXT;if(r===fh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===hh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ph)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===La?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const UA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FA=`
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

}`;class kA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new $v(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Qi({vertexShader:UA,fragmentShader:FA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tn(new Va(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class OA extends Ds{constructor(e,t){super();const r=this;let o=null,l=1,u=null,d="local-floor",h=1,f=null,g=null,p=null,x=null,S=null,M=null;const b=typeof XRWebGLBinding<"u",y=new kA,_={},L=t.getContextAttributes();let U=null,D=null;const k=[],R=[],O=new yt;let H=null;const T=new yi;T.viewport=new an;const P=new yi;P.viewport=new an;const G=[T,P],Q=new Xb;let ee=null,he=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=k[K];return te===void 0&&(te=new sf,k[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=k[K];return te===void 0&&(te=new sf,k[K]=te),te.getGripSpace()},this.getHand=function(K){let te=k[K];return te===void 0&&(te=new sf,k[K]=te),te.getHandSpace()};function ae(K){const te=R.indexOf(K.inputSource);if(te===-1)return;const _e=k[te];_e!==void 0&&(_e.update(K.inputSource,K.frame,f||u),_e.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){o.removeEventListener("select",ae),o.removeEventListener("selectstart",ae),o.removeEventListener("selectend",ae),o.removeEventListener("squeeze",ae),o.removeEventListener("squeezestart",ae),o.removeEventListener("squeezeend",ae),o.removeEventListener("end",$),o.removeEventListener("inputsourceschange",q);for(let K=0;K<k.length;K++){const te=R[K];te!==null&&(R[K]=null,k[K].disconnect(te))}ee=null,he=null,y.reset();for(const K in _)delete _[K];e.setRenderTarget(U),S=null,x=null,p=null,o=null,D=null,Se.stop(),r.isPresenting=!1,e.setPixelRatio(H),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){l=K,r.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){d=K,r.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||u},this.setReferenceSpace=function(K){f=K},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(o,t)),p},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(U=e.getRenderTarget(),o.addEventListener("select",ae),o.addEventListener("selectstart",ae),o.addEventListener("selectend",ae),o.addEventListener("squeeze",ae),o.addEventListener("squeezestart",ae),o.addEventListener("squeezeend",ae),o.addEventListener("end",$),o.addEventListener("inputsourceschange",q),L.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(O),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ie=null,Pe=null;L.depth&&(Pe=L.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=L.stencil?Cs:Sr,Ie=L.stencil?La:Ki);const dt={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:l};p=this.getBinding(),x=p.createProjectionLayer(dt),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),D=new qi(x.textureWidth,x.textureHeight,{format:Li,type:ci,depthTexture:new Ua(x.textureWidth,x.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const _e={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,_e),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),D=new qi(S.framebufferWidth,S.framebufferHeight,{format:Li,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(h),f=null,u=await o.requestReferenceSpace(d),Se.setContext(o),Se.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function q(K){for(let te=0;te<K.removed.length;te++){const _e=K.removed[te],Ie=R.indexOf(_e);Ie>=0&&(R[Ie]=null,k[Ie].disconnect(_e))}for(let te=0;te<K.added.length;te++){const _e=K.added[te];let Ie=R.indexOf(_e);if(Ie===-1){for(let dt=0;dt<k.length;dt++)if(dt>=R.length){R.push(_e),Ie=dt;break}else if(R[dt]===null){R[dt]=_e,Ie=dt;break}if(Ie===-1)break}const Pe=k[Ie];Pe&&Pe.connect(_e)}}const V=new J,fe=new J;function se(K,te,_e){V.setFromMatrixPosition(te.matrixWorld),fe.setFromMatrixPosition(_e.matrixWorld);const Ie=V.distanceTo(fe),Pe=te.projectionMatrix.elements,dt=_e.projectionMatrix.elements,wt=Pe[14]/(Pe[10]-1),ht=Pe[14]/(Pe[10]+1),gt=(Pe[9]+1)/Pe[5],Nt=(Pe[9]-1)/Pe[5],vt=(Pe[8]-1)/Pe[0],ge=(dt[8]+1)/dt[0],I=wt*vt,Te=wt*ge,He=Ie/(-vt+ge),st=He*-vt;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(st),K.translateZ(He),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Pe[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const De=wt+He,N=ht+He,w=I-st,X=Te+(Ie-st),me=gt*ht/N*De,ye=Nt*ht/N*De;K.projectionMatrix.makePerspective(w,X,me,ye,De,N),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function F(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let te=K.near,_e=K.far;y.texture!==null&&(y.depthNear>0&&(te=y.depthNear),y.depthFar>0&&(_e=y.depthFar)),Q.near=P.near=T.near=te,Q.far=P.far=T.far=_e,(ee!==Q.near||he!==Q.far)&&(o.updateRenderState({depthNear:Q.near,depthFar:Q.far}),ee=Q.near,he=Q.far),Q.layers.mask=K.layers.mask|6,T.layers.mask=Q.layers.mask&3,P.layers.mask=Q.layers.mask&5;const Ie=K.parent,Pe=Q.cameras;F(Q,Ie);for(let dt=0;dt<Pe.length;dt++)F(Pe[dt],Ie);Pe.length===2?se(Q,T,P):Q.projectionMatrix.copy(T.projectionMatrix),z(K,Q,Ie)};function z(K,te,_e){_e===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(_e.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=mh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(x===null&&S===null))return h},this.setFoveation=function(K){h=K,x!==null&&(x.fixedFoveation=K),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Q)},this.getCameraTexture=function(K){return _[K]};let ne=null;function ve(K,te){if(g=te.getViewerPose(f||u),M=te,g!==null){const _e=g.views;S!==null&&(e.setRenderTargetFramebuffer(D,S.framebuffer),e.setRenderTarget(D));let Ie=!1;_e.length!==Q.cameras.length&&(Q.cameras.length=0,Ie=!0);for(let ht=0;ht<_e.length;ht++){const gt=_e[ht];let Nt=null;if(S!==null)Nt=S.getViewport(gt);else{const ge=p.getViewSubImage(x,gt);Nt=ge.viewport,ht===0&&(e.setRenderTargetTextures(D,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(D))}let vt=G[ht];vt===void 0&&(vt=new yi,vt.layers.enable(ht),vt.viewport=new an,G[ht]=vt),vt.matrix.fromArray(gt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(gt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),ht===0&&(Q.matrix.copy(vt.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Ie===!0&&Q.cameras.push(vt)}const Pe=o.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&b){p=r.getBinding();const ht=p.getDepthInformation(_e[0]);ht&&ht.isValid&&ht.texture&&y.init(ht,o.renderState)}if(Pe&&Pe.includes("camera-access")&&b){e.state.unbindTexture(),p=r.getBinding();for(let ht=0;ht<_e.length;ht++){const gt=_e[ht].camera;if(gt){let Nt=_[gt];Nt||(Nt=new $v,_[gt]=Nt);const vt=p.getCameraImage(gt);Nt.sourceTexture=vt}}}}for(let _e=0;_e<k.length;_e++){const Ie=R[_e],Pe=k[_e];Ie!==null&&Pe!==void 0&&Pe.update(Ie,te,f||u)}ne&&ne(K,te),te.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:te}),M=null}const Se=new ex;Se.setAnimationLoop(ve),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}}const Ms=new Di,BA=new Qt;function zA(s,e){function t(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function r(y,_){_.color.getRGB(y.fogColor.value,jv(s)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function o(y,_,L,U,D){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(y,_):_.isMeshToonMaterial?(l(y,_),p(y,_)):_.isMeshPhongMaterial?(l(y,_),g(y,_)):_.isMeshStandardMaterial?(l(y,_),x(y,_),_.isMeshPhysicalMaterial&&S(y,_,D)):_.isMeshMatcapMaterial?(l(y,_),M(y,_)):_.isMeshDepthMaterial?l(y,_):_.isMeshDistanceMaterial?(l(y,_),b(y,_)):_.isMeshNormalMaterial?l(y,_):_.isLineBasicMaterial?(u(y,_),_.isLineDashedMaterial&&d(y,_)):_.isPointsMaterial?h(y,_,L,U):_.isSpriteMaterial?f(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,t(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Yn&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,t(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Yn&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,t(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,t(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const L=e.get(_),U=L.envMap,D=L.envMapRotation;U&&(y.envMap.value=U,Ms.copy(D),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),y.envMapRotation.value.setFromMatrix4(BA.makeRotationFromEuler(Ms)),y.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,y.aoMapTransform))}function u(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform))}function d(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function h(y,_,L,U){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*L,y.scale.value=U*.5,_.map&&(y.map.value=_.map,t(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function f(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function g(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function p(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function x(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function S(y,_,L){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Yn&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,_){_.matcap&&(y.matcap.value=_.matcap)}function b(y,_){const L=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function VA(s,e,t,r){let o={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,U){const D=U.program;r.uniformBlockBinding(L,D)}function f(L,U){let D=o[L.id];D===void 0&&(M(L),D=g(L),o[L.id]=D,L.addEventListener("dispose",y));const k=U.program;r.updateUBOMapping(L,k);const R=e.render.frame;l[L.id]!==R&&(x(L),l[L.id]=R)}function g(L){const U=p();L.__bindingPointIndex=U;const D=s.createBuffer(),k=L.__size,R=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,D),s.bufferData(s.UNIFORM_BUFFER,k,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,U,D),D}function p(){for(let L=0;L<d;L++)if(u.indexOf(L)===-1)return u.push(L),L;return Bt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const U=o[L.id],D=L.uniforms,k=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,U);for(let R=0,O=D.length;R<O;R++){const H=Array.isArray(D[R])?D[R]:[D[R]];for(let T=0,P=H.length;T<P;T++){const G=H[T];if(S(G,R,T,k)===!0){const Q=G.__offset,ee=Array.isArray(G.value)?G.value:[G.value];let he=0;for(let ae=0;ae<ee.length;ae++){const $=ee[ae],q=b($);typeof $=="number"||typeof $=="boolean"?(G.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,Q+he,G.__data)):$.isMatrix3?(G.__data[0]=$.elements[0],G.__data[1]=$.elements[1],G.__data[2]=$.elements[2],G.__data[3]=0,G.__data[4]=$.elements[3],G.__data[5]=$.elements[4],G.__data[6]=$.elements[5],G.__data[7]=0,G.__data[8]=$.elements[6],G.__data[9]=$.elements[7],G.__data[10]=$.elements[8],G.__data[11]=0):($.toArray(G.__data,he),he+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Q,G.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(L,U,D,k){const R=L.value,O=U+"_"+D;if(k[O]===void 0)return typeof R=="number"||typeof R=="boolean"?k[O]=R:k[O]=R.clone(),!0;{const H=k[O];if(typeof R=="number"||typeof R=="boolean"){if(H!==R)return k[O]=R,!0}else if(H.equals(R)===!1)return H.copy(R),!0}return!1}function M(L){const U=L.uniforms;let D=0;const k=16;for(let O=0,H=U.length;O<H;O++){const T=Array.isArray(U[O])?U[O]:[U[O]];for(let P=0,G=T.length;P<G;P++){const Q=T[P],ee=Array.isArray(Q.value)?Q.value:[Q.value];for(let he=0,ae=ee.length;he<ae;he++){const $=ee[he],q=b($),V=D%k,fe=V%q.boundary,se=V+fe;D+=fe,se!==0&&k-se<q.storage&&(D+=k-se),Q.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=D,D+=q.storage}}}const R=D%k;return R>0&&(D+=k-R),L.__size=D,L.__cache={},this}function b(L){const U={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(U.boundary=4,U.storage=4):L.isVector2?(U.boundary=8,U.storage=8):L.isVector3||L.isColor?(U.boundary=16,U.storage=12):L.isVector4?(U.boundary=16,U.storage=16):L.isMatrix3?(U.boundary=48,U.storage=48):L.isMatrix4?(U.boundary=64,U.storage=64):L.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):mt("WebGLRenderer: Unsupported uniform value type.",L),U}function y(L){const U=L.target;U.removeEventListener("dispose",y);const D=u.indexOf(U.__bindingPointIndex);u.splice(D,1),s.deleteBuffer(o[U.id]),delete o[U.id],delete l[U.id]}function _(){for(const L in o)s.deleteBuffer(o[L]);u=[],o={},l={}}return{bind:h,update:f,dispose:_}}const HA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gi=null;function GA(){return Gi===null&&(Gi=new Pb(HA,16,16,Co,yr),Gi.name="DFG_LUT",Gi.minFilter=Bn,Gi.magFilter=Bn,Gi.wrapS=mr,Gi.wrapT=mr,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}class WA{constructor(e={}){const{canvas:t=nb(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:x=!1,outputBufferType:S=ci}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=u;const b=S,y=new Set([Lh,Nh,Ph]),_=new Set([ci,Ki,Na,La,Ch,Rh]),L=new Uint32Array(4),U=new Int32Array(4);let D=null,k=null;const R=[],O=[];let H=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let P=!1;this._outputColorSpace=En;let G=0,Q=0,ee=null,he=-1,ae=null;const $=new an,q=new an;let V=null;const fe=new bt(0);let se=0,F=t.width,z=t.height,ne=1,ve=null,Se=null;const K=new an(0,0,F,z),te=new an(0,0,F,z);let _e=!1;const Ie=new kh;let Pe=!1,dt=!1;const wt=new Qt,ht=new J,gt=new an,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function ge(){return ee===null?ne:1}let I=r;function Te(C,Z){return t.getContext(C,Z)}try{const C={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:g,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Th}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Mt,!1),t.addEventListener("webglcontextcreationerror",Rt,!1),I===null){const Z="webgl2";if(I=Te(Z,C),I===null)throw Te(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw Bt("WebGLRenderer: "+C.message),C}let He,st,De,N,w,X,me,ye,pe,Ze,Ne,Xe,ot,Ae,ke,qe,$e,Ue,xt,j,ze,Re,Ve,Ee;function le(){He=new G1(I),He.init(),Re=new IA(I,He),st=new I1(I,He,e,Re),De=new LA(I,He),st.reversedDepthBuffer&&x&&De.buffers.depth.setReversed(!0),N=new X1(I),w=new vA,X=new DA(I,He,De,w,st,Re,N),me=new F1(T),ye=new H1(T),pe=new Kb(I),Ve=new L1(I,pe),Ze=new W1(I,pe,N,Ve),Ne=new q1(I,Ze,pe,N),xt=new Y1(I,st,X),qe=new U1(w),Xe=new gA(T,me,ye,He,st,Ve,qe),ot=new zA(T,w),Ae=new _A,ke=new EA(He),Ue=new N1(T,me,ye,De,Ne,M,h),$e=new PA(T,Ne,st),Ee=new VA(I,N,st,De),j=new D1(I,He,N),ze=new j1(I,He,N),N.programs=Xe.programs,T.capabilities=st,T.extensions=He,T.properties=w,T.renderLists=Ae,T.shadowMap=$e,T.state=De,T.info=N}le(),b!==ci&&(H=new K1(b,t.width,t.height,o,l));const be=new OA(T,I);this.xr=be,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const C=He.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=He.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(C){C!==void 0&&(ne=C,this.setSize(F,z,!1))},this.getSize=function(C){return C.set(F,z)},this.setSize=function(C,Z,de=!0){if(be.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,z=Z,t.width=Math.floor(C*ne),t.height=Math.floor(Z*ne),de===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(F*ne,z*ne).floor()},this.setDrawingBufferSize=function(C,Z,de){F=C,z=Z,ne=de,t.width=Math.floor(C*de),t.height=Math.floor(Z*de),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(b===ci){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy($)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,Z,de,ce){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,Z,de,ce),De.viewport($.copy(K).multiplyScalar(ne).round())},this.getScissor=function(C){return C.copy(te)},this.setScissor=function(C,Z,de,ce){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,Z,de,ce),De.scissor(q.copy(te).multiplyScalar(ne).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(C){De.setScissorTest(_e=C)},this.setOpaqueSort=function(C){ve=C},this.setTransparentSort=function(C){Se=C},this.getClearColor=function(C){return C.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,de=!0){let ce=0;if(C){let re=!1;if(ee!==null){const Be=ee.texture.format;re=y.has(Be)}if(re){const Be=ee.texture.type,We=_.has(Be),Fe=Ue.getClearColor(),Qe=Ue.getClearAlpha(),Ye=Fe.r,ft=Fe.g,at=Fe.b;We?(L[0]=Ye,L[1]=ft,L[2]=at,L[3]=Qe,I.clearBufferuiv(I.COLOR,0,L)):(U[0]=Ye,U[1]=ft,U[2]=at,U[3]=Qe,I.clearBufferiv(I.COLOR,0,U))}else ce|=I.COLOR_BUFFER_BIT}Z&&(ce|=I.DEPTH_BUFFER_BIT),de&&(ce|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",Rt,!1),Ue.dispose(),Ae.dispose(),ke.dispose(),w.dispose(),me.dispose(),ye.dispose(),Ne.dispose(),Ve.dispose(),Ee.dispose(),Xe.dispose(),be.dispose(),be.removeEventListener("sessionstart",Hn),be.removeEventListener("sessionend",Mr),Si.stop()};function Je(C){C.preventDefault(),Hg("WebGLRenderer: Context Lost."),P=!0}function Mt(){Hg("WebGLRenderer: Context Restored."),P=!1;const C=N.autoReset,Z=$e.enabled,de=$e.autoUpdate,ce=$e.needsUpdate,re=$e.type;le(),N.autoReset=C,$e.enabled=Z,$e.autoUpdate=de,$e.needsUpdate=ce,$e.type=re}function Rt(C){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function zt(C){const Z=C.target;Z.removeEventListener("dispose",zt),Wt(Z)}function Wt(C){Ii(C),w.remove(C)}function Ii(C){const Z=w.get(C).programs;Z!==void 0&&(Z.forEach(function(de){Xe.releaseProgram(de)}),C.isShaderMaterial&&Xe.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,de,ce,re,Be){Z===null&&(Z=Nt);const We=re.isMesh&&re.matrixWorld.determinant()<0,Fe=ja(C,Z,de,ce,re);De.setMaterial(ce,We);let Qe=de.index,Ye=1;if(ce.wireframe===!0){if(Qe=Ze.getWireframeAttribute(de),Qe===void 0)return;Ye=2}const ft=de.drawRange,at=de.attributes.position;let Tt=ft.start*Ye,Ut=(ft.start+ft.count)*Ye;Be!==null&&(Tt=Math.max(Tt,Be.start*Ye),Ut=Math.min(Ut,(Be.start+Be.count)*Ye)),Qe!==null?(Tt=Math.max(Tt,0),Ut=Math.min(Ut,Qe.count)):at!=null&&(Tt=Math.max(Tt,0),Ut=Math.min(Ut,at.count));const Yt=Ut-Tt;if(Yt<0||Yt===1/0)return;Ve.setup(re,ce,Fe,de,Qe);let jt,kt=j;if(Qe!==null&&(jt=pe.get(Qe),kt=ze,kt.setIndex(jt)),re.isMesh)ce.wireframe===!0?(De.setLineWidth(ce.wireframeLinewidth*ge()),kt.setMode(I.LINES)):kt.setMode(I.TRIANGLES);else if(re.isLine){let lt=ce.linewidth;lt===void 0&&(lt=1),De.setLineWidth(lt*ge()),re.isLineSegments?kt.setMode(I.LINES):re.isLineLoop?kt.setMode(I.LINE_LOOP):kt.setMode(I.LINE_STRIP)}else re.isPoints?kt.setMode(I.POINTS):re.isSprite&&kt.setMode(I.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Ia("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))kt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const lt=re._multiDrawStarts,Vt=re._multiDrawCounts,Dt=re._multiDrawCount,Ln=Qe?pe.get(Qe).bytesPerElement:1,Fi=w.get(ce).currentProgram.getUniforms();for(let fn=0;fn<Dt;fn++)Fi.setValue(I,"_gl_DrawID",fn),kt.render(lt[fn]/Ln,Vt[fn])}else if(re.isInstancedMesh)kt.renderInstances(Tt,Yt,re.count);else if(de.isInstancedBufferGeometry){const lt=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Vt=Math.min(de.instanceCount,lt);kt.renderInstances(Tt,Yt,Vt)}else kt.render(Tt,Yt)};function cn(C,Z,de){C.transparent===!0&&C.side===pr&&C.forceSinglePass===!1?(C.side=Yn,C.needsUpdate=!0,ns(C,Z,de),C.side=_r,C.needsUpdate=!0,ns(C,Z,de),C.side=pr):ns(C,Z,de)}this.compile=function(C,Z,de=null){de===null&&(de=C),k=ke.get(de),k.init(Z),O.push(k),de.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(k.pushLight(re),re.castShadow&&k.pushShadow(re))}),C!==de&&C.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(k.pushLight(re),re.castShadow&&k.pushShadow(re))}),k.setupLights();const ce=new Set;return C.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const Be=re.material;if(Be)if(Array.isArray(Be))for(let We=0;We<Be.length;We++){const Fe=Be[We];cn(Fe,de,re),ce.add(Fe)}else cn(Be,de,re),ce.add(Be)}),k=O.pop(),ce},this.compileAsync=function(C,Z,de=null){const ce=this.compile(C,Z,de);return new Promise(re=>{function Be(){if(ce.forEach(function(We){w.get(We).currentProgram.isReady()&&ce.delete(We)}),ce.size===0){re(C);return}setTimeout(Be,10)}He.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Cn=null;function Ui(C){Cn&&Cn(C)}function Hn(){Si.stop()}function Mr(){Si.start()}const Si=new ex;Si.setAnimationLoop(Ui),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(C){Cn=C,be.setAnimationLoop(C),C===null?Si.stop():Si.start()},be.addEventListener("sessionstart",Hn),be.addEventListener("sessionend",Mr),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;const de=be.enabled===!0&&be.isPresenting===!0,ce=H!==null&&(ee===null||de)&&H.begin(T,ee);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(Z),Z=be.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,Z,ee),k=ke.get(C,O.length),k.init(Z),O.push(k),wt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ie.setFromProjectionMatrix(wt,Xi,Z.reversedDepth),dt=this.localClippingEnabled,Pe=qe.init(this.clippingPlanes,dt),D=Ae.get(C,R.length),D.init(),R.push(D),be.enabled===!0&&be.isPresenting===!0){const We=T.xr.getDepthSensingMesh();We!==null&&Fo(We,Z,-1/0,T.sortObjects)}Fo(C,Z,0,T.sortObjects),D.finish(),T.sortObjects===!0&&D.sort(ve,Se),vt=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,vt&&Ue.addToRenderList(D,C),this.info.render.frame++,Pe===!0&&qe.beginShadows();const re=k.state.shadowsArray;if($e.render(re,C,Z),Pe===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ce&&H.hasRenderPass())===!1){const We=D.opaque,Fe=D.transmissive;if(k.setupLights(),Z.isArrayCamera){const Qe=Z.cameras;if(Fe.length>0)for(let Ye=0,ft=Qe.length;Ye<ft;Ye++){const at=Qe[Ye];Ga(We,Fe,C,at)}vt&&Ue.render(C);for(let Ye=0,ft=Qe.length;Ye<ft;Ye++){const at=Qe[Ye];Ha(D,C,at,at.viewport)}}else Fe.length>0&&Ga(We,Fe,C,Z),vt&&Ue.render(C),Ha(D,C,Z)}ee!==null&&Q===0&&(X.updateMultisampleRenderTarget(ee),X.updateRenderTargetMipmap(ee)),ce&&H.end(T),C.isScene===!0&&C.onAfterRender(T,C,Z),Ve.resetDefaultState(),he=-1,ae=null,O.pop(),O.length>0?(k=O[O.length-1],Pe===!0&&qe.setGlobalState(T.clippingPlanes,k.state.camera)):k=null,R.pop(),R.length>0?D=R[R.length-1]:D=null};function Fo(C,Z,de,ce){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)de=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)k.pushLight(C),C.castShadow&&k.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ie.intersectsSprite(C)){ce&&gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(wt);const We=Ne.update(C),Fe=C.material;Fe.visible&&D.push(C,We,Fe,de,gt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ie.intersectsObject(C))){const We=Ne.update(C),Fe=C.material;if(ce&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),gt.copy(C.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),gt.copy(We.boundingSphere.center)),gt.applyMatrix4(C.matrixWorld).applyMatrix4(wt)),Array.isArray(Fe)){const Qe=We.groups;for(let Ye=0,ft=Qe.length;Ye<ft;Ye++){const at=Qe[Ye],Tt=Fe[at.materialIndex];Tt&&Tt.visible&&D.push(C,We,Tt,de,gt.z,at)}}else Fe.visible&&D.push(C,We,Fe,de,gt.z,null)}}const Be=C.children;for(let We=0,Fe=Be.length;We<Fe;We++)Fo(Be[We],Z,de,ce)}function Ha(C,Z,de,ce){const{opaque:re,transmissive:Be,transparent:We}=C;k.setupLightsView(de),Pe===!0&&qe.setGlobalState(T.clippingPlanes,de),ce&&De.viewport($.copy(ce)),re.length>0&&ui(re,Z,de),Be.length>0&&ui(Be,Z,de),We.length>0&&ui(We,Z,de),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Ga(C,Z,de,ce){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[ce.id]===void 0){const Tt=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[ce.id]=new qi(1,1,{generateMipmaps:!0,type:Tt?yr:ci,minFilter:As,samples:st.samples,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace})}const Be=k.state.transmissionRenderTarget[ce.id],We=ce.viewport||$;Be.setSize(We.z*T.transmissionResolutionScale,We.w*T.transmissionResolutionScale);const Fe=T.getRenderTarget(),Qe=T.getActiveCubeFace(),Ye=T.getActiveMipmapLevel();T.setRenderTarget(Be),T.getClearColor(fe),se=T.getClearAlpha(),se<1&&T.setClearColor(16777215,.5),T.clear(),vt&&Ue.render(de);const ft=T.toneMapping;T.toneMapping=Yi;const at=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),k.setupLightsView(ce),Pe===!0&&qe.setGlobalState(T.clippingPlanes,ce),ui(C,de,ce),X.updateMultisampleRenderTarget(Be),X.updateRenderTargetMipmap(Be),He.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Ut=0,Yt=Z.length;Ut<Yt;Ut++){const jt=Z[Ut],{object:kt,geometry:lt,material:Vt,group:Dt}=jt;if(Vt.side===pr&&kt.layers.test(ce.layers)){const Ln=Vt.side;Vt.side=Yn,Vt.needsUpdate=!0,ko(kt,de,ce,lt,Vt,Dt),Vt.side=Ln,Vt.needsUpdate=!0,Tt=!0}}Tt===!0&&(X.updateMultisampleRenderTarget(Be),X.updateRenderTargetMipmap(Be))}T.setRenderTarget(Fe,Qe,Ye),T.setClearColor(fe,se),at!==void 0&&(ce.viewport=at),T.toneMapping=ft}function ui(C,Z,de){const ce=Z.isScene===!0?Z.overrideMaterial:null;for(let re=0,Be=C.length;re<Be;re++){const We=C[re],{object:Fe,geometry:Qe,group:Ye}=We;let ft=We.material;ft.allowOverride===!0&&ce!==null&&(ft=ce),Fe.layers.test(de.layers)&&ko(Fe,Z,de,Qe,ft,Ye)}}function ko(C,Z,de,ce,re,Be){C.onBeforeRender(T,Z,de,ce,re,Be),C.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),re.onBeforeRender(T,Z,de,ce,C,Be),re.transparent===!0&&re.side===pr&&re.forceSinglePass===!1?(re.side=Yn,re.needsUpdate=!0,T.renderBufferDirect(de,Z,ce,re,C,Be),re.side=_r,re.needsUpdate=!0,T.renderBufferDirect(de,Z,ce,re,C,Be),re.side=pr):T.renderBufferDirect(de,Z,ce,re,C,Be),C.onAfterRender(T,Z,de,ce,re,Be)}function ns(C,Z,de){Z.isScene!==!0&&(Z=Nt);const ce=w.get(C),re=k.state.lights,Be=k.state.shadowsArray,We=re.state.version,Fe=Xe.getParameters(C,re.state,Be,Z,de),Qe=Xe.getProgramCacheKey(Fe);let Ye=ce.programs;ce.environment=C.isMeshStandardMaterial?Z.environment:null,ce.fog=Z.fog,ce.envMap=(C.isMeshStandardMaterial?ye:me).get(C.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",zt),Ye=new Map,ce.programs=Ye);let ft=Ye.get(Qe);if(ft!==void 0){if(ce.currentProgram===ft&&ce.lightsStateVersion===We)return Oo(C,Fe),ft}else Fe.uniforms=Xe.getUniforms(C),C.onBeforeCompile(Fe,T),ft=Xe.acquireProgram(Fe,Qe),Ye.set(Qe,ft),ce.uniforms=Fe.uniforms;const at=ce.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(at.clippingPlanes=qe.uniform),Oo(C,Fe),ce.needsLights=Ya(C),ce.lightsStateVersion=We,ce.needsLights&&(at.ambientLightColor.value=re.state.ambient,at.lightProbe.value=re.state.probe,at.directionalLights.value=re.state.directional,at.directionalLightShadows.value=re.state.directionalShadow,at.spotLights.value=re.state.spot,at.spotLightShadows.value=re.state.spotShadow,at.rectAreaLights.value=re.state.rectArea,at.ltc_1.value=re.state.rectAreaLTC1,at.ltc_2.value=re.state.rectAreaLTC2,at.pointLights.value=re.state.point,at.pointLightShadows.value=re.state.pointShadow,at.hemisphereLights.value=re.state.hemi,at.directionalShadowMap.value=re.state.directionalShadowMap,at.directionalShadowMatrix.value=re.state.directionalShadowMatrix,at.spotShadowMap.value=re.state.spotShadowMap,at.spotLightMatrix.value=re.state.spotLightMatrix,at.spotLightMap.value=re.state.spotLightMap,at.pointShadowMap.value=re.state.pointShadowMap,at.pointShadowMatrix.value=re.state.pointShadowMatrix),ce.currentProgram=ft,ce.uniformsList=null,ft}function Wa(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=Uc.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Oo(C,Z){const de=w.get(C);de.outputColorSpace=Z.outputColorSpace,de.batching=Z.batching,de.batchingColor=Z.batchingColor,de.instancing=Z.instancing,de.instancingColor=Z.instancingColor,de.instancingMorph=Z.instancingMorph,de.skinning=Z.skinning,de.morphTargets=Z.morphTargets,de.morphNormals=Z.morphNormals,de.morphColors=Z.morphColors,de.morphTargetsCount=Z.morphTargetsCount,de.numClippingPlanes=Z.numClippingPlanes,de.numIntersection=Z.numClipIntersection,de.vertexAlphas=Z.vertexAlphas,de.vertexTangents=Z.vertexTangents,de.toneMapping=Z.toneMapping}function ja(C,Z,de,ce,re){Z.isScene!==!0&&(Z=Nt),X.resetTextureUnits();const Be=Z.fog,We=ce.isMeshStandardMaterial?Z.environment:null,Fe=ee===null?T.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ro,Qe=(ce.isMeshStandardMaterial?ye:me).get(ce.envMap||We),Ye=ce.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,ft=!!de.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),at=!!de.morphAttributes.position,Tt=!!de.morphAttributes.normal,Ut=!!de.morphAttributes.color;let Yt=Yi;ce.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Yt=T.toneMapping);const jt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,kt=jt!==void 0?jt.length:0,lt=w.get(ce),Vt=k.state.lights;if(Pe===!0&&(dt===!0||C!==ae)){const _n=C===ae&&ce.id===he;qe.setState(ce,C,_n)}let Dt=!1;ce.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==Vt.state.version||lt.outputColorSpace!==Fe||re.isBatchedMesh&&lt.batching===!1||!re.isBatchedMesh&&lt.batching===!0||re.isBatchedMesh&&lt.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&lt.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&lt.instancing===!1||!re.isInstancedMesh&&lt.instancing===!0||re.isSkinnedMesh&&lt.skinning===!1||!re.isSkinnedMesh&&lt.skinning===!0||re.isInstancedMesh&&lt.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&lt.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&lt.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&lt.instancingMorph===!1&&re.morphTexture!==null||lt.envMap!==Qe||ce.fog===!0&&lt.fog!==Be||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==qe.numPlanes||lt.numIntersection!==qe.numIntersection)||lt.vertexAlphas!==Ye||lt.vertexTangents!==ft||lt.morphTargets!==at||lt.morphNormals!==Tt||lt.morphColors!==Ut||lt.toneMapping!==Yt||lt.morphTargetsCount!==kt)&&(Dt=!0):(Dt=!0,lt.__version=ce.version);let Ln=lt.currentProgram;Dt===!0&&(Ln=ns(ce,Z,re));let Fi=!1,fn=!1,is=!1;const Ht=Ln.getUniforms(),St=lt.uniforms;if(De.useProgram(Ln.program)&&(Fi=!0,fn=!0,is=!0),ce.id!==he&&(he=ce.id,fn=!0),Fi||ae!==C){De.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ht.setValue(I,"projectionMatrix",C.projectionMatrix),Ht.setValue(I,"viewMatrix",C.matrixWorldInverse);const yn=Ht.map.cameraPosition;yn!==void 0&&yn.setValue(I,ht.setFromMatrixPosition(C.matrixWorld)),st.logarithmicDepthBuffer&&Ht.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Ht.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),ae!==C&&(ae=C,fn=!0,is=!0)}if(lt.needsLights&&(Vt.state.directionalShadowMap.length>0&&Ht.setValue(I,"directionalShadowMap",Vt.state.directionalShadowMap,X),Vt.state.spotShadowMap.length>0&&Ht.setValue(I,"spotShadowMap",Vt.state.spotShadowMap,X),Vt.state.pointShadowMap.length>0&&Ht.setValue(I,"pointShadowMap",Vt.state.pointShadowMap,X)),re.isSkinnedMesh){Ht.setOptional(I,re,"bindMatrix"),Ht.setOptional(I,re,"bindMatrixInverse");const _n=re.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ht.setValue(I,"boneTexture",_n.boneTexture,X))}re.isBatchedMesh&&(Ht.setOptional(I,re,"batchingTexture"),Ht.setValue(I,"batchingTexture",re._matricesTexture,X),Ht.setOptional(I,re,"batchingIdTexture"),Ht.setValue(I,"batchingIdTexture",re._indirectTexture,X),Ht.setOptional(I,re,"batchingColorTexture"),re._colorsTexture!==null&&Ht.setValue(I,"batchingColorTexture",re._colorsTexture,X));const Gn=de.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&xt.update(re,de,Ln),(fn||lt.receiveShadow!==re.receiveShadow)&&(lt.receiveShadow=re.receiveShadow,Ht.setValue(I,"receiveShadow",re.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(St.envMap.value=Qe,St.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&Z.environment!==null&&(St.envMapIntensity.value=Z.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=GA()),fn&&(Ht.setValue(I,"toneMappingExposure",T.toneMappingExposure),lt.needsLights&&Xa(St,is),Be&&ce.fog===!0&&ot.refreshFogUniforms(St,Be),ot.refreshMaterialUniforms(St,ce,ne,z,k.state.transmissionRenderTarget[C.id]),Uc.upload(I,Wa(lt),St,X)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Uc.upload(I,Wa(lt),St,X),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Ht.setValue(I,"center",re.center),Ht.setValue(I,"modelViewMatrix",re.modelViewMatrix),Ht.setValue(I,"normalMatrix",re.normalMatrix),Ht.setValue(I,"modelMatrix",re.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){const _n=ce.uniformsGroups;for(let yn=0,Is=_n.length;yn<Is;yn++){const ki=_n[yn];Ee.update(ki,Ln),Ee.bind(ki,Ln)}}return Ln}function Xa(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Ya(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(C,Z,de){const ce=w.get(C);ce.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),w.get(C.texture).__webglTexture=Z,w.get(C.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:de,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){const de=w.get(C);de.__webglFramebuffer=Z,de.__useDefaultFramebuffer=Z===void 0};const $c=I.createFramebuffer();this.setRenderTarget=function(C,Z=0,de=0){ee=C,G=Z,Q=de;let ce=null,re=!1,Be=!1;if(C){const Fe=w.get(C);if(Fe.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(I.FRAMEBUFFER,Fe.__webglFramebuffer),$.copy(C.viewport),q.copy(C.scissor),V=C.scissorTest,De.viewport($),De.scissor(q),De.setScissorTest(V),he=-1;return}else if(Fe.__webglFramebuffer===void 0)X.setupRenderTarget(C);else if(Fe.__hasExternalTextures)X.rebindTextures(C,w.get(C.texture).__webglTexture,w.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ft=C.depthTexture;if(Fe.__boundDepthTexture!==ft){if(ft!==null&&w.has(ft)&&(C.width!==ft.image.width||C.height!==ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(C)}}const Qe=C.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Be=!0);const Ye=w.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[Z])?ce=Ye[Z][de]:ce=Ye[Z],re=!0):C.samples>0&&X.useMultisampledRTT(C)===!1?ce=w.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?ce=Ye[de]:ce=Ye,$.copy(C.viewport),q.copy(C.scissor),V=C.scissorTest}else $.copy(K).multiplyScalar(ne).floor(),q.copy(te).multiplyScalar(ne).floor(),V=_e;if(de!==0&&(ce=$c),De.bindFramebuffer(I.FRAMEBUFFER,ce)&&De.drawBuffers(C,ce),De.viewport($),De.scissor(q),De.setScissorTest(V),re){const Fe=w.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Fe.__webglTexture,de)}else if(Be){const Fe=Z;for(let Qe=0;Qe<C.textures.length;Qe++){const Ye=w.get(C.textures[Qe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Qe,Ye.__webglTexture,de,Fe)}}else if(C!==null&&de!==0){const Fe=w.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fe.__webglTexture,de)}he=-1},this.readRenderTargetPixels=function(C,Z,de,ce,re,Be,We,Fe=0){if(!(C&&C.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=w.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(Qe=Qe[We]),Qe){De.bindFramebuffer(I.FRAMEBUFFER,Qe);try{const Ye=C.textures[Fe],ft=Ye.format,at=Ye.type;if(!st.textureFormatReadable(ft)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(at)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-ce&&de>=0&&de<=C.height-re&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Fe),I.readPixels(Z,de,ce,re,Re.convert(ft),Re.convert(at),Be))}finally{const Ye=ee!==null?w.get(ee).__webglFramebuffer:null;De.bindFramebuffer(I.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,Z,de,ce,re,Be,We,Fe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=w.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&We!==void 0&&(Qe=Qe[We]),Qe)if(Z>=0&&Z<=C.width-ce&&de>=0&&de<=C.height-re){De.bindFramebuffer(I.FRAMEBUFFER,Qe);const Ye=C.textures[Fe],ft=Ye.format,at=Ye.type;if(!st.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.bufferData(I.PIXEL_PACK_BUFFER,Be.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Fe),I.readPixels(Z,de,ce,re,Re.convert(ft),Re.convert(at),0);const Ut=ee!==null?w.get(ee).__webglFramebuffer:null;De.bindFramebuffer(I.FRAMEBUFFER,Ut);const Yt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ib(I,Yt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Be),I.deleteBuffer(Tt),I.deleteSync(Yt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,de=0){const ce=Math.pow(2,-de),re=Math.floor(C.image.width*ce),Be=Math.floor(C.image.height*ce),We=Z!==null?Z.x:0,Fe=Z!==null?Z.y:0;X.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,de,0,0,We,Fe,re,Be),De.unbindTexture()};const Kc=I.createFramebuffer(),Jt=I.createFramebuffer();this.copyTextureToTexture=function(C,Z,de=null,ce=null,re=0,Be=null){Be===null&&(re!==0?(Ia("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=re,re=0):Be=0);let We,Fe,Qe,Ye,ft,at,Tt,Ut,Yt;const jt=C.isCompressedTexture?C.mipmaps[Be]:C.image;if(de!==null)We=de.max.x-de.min.x,Fe=de.max.y-de.min.y,Qe=de.isBox3?de.max.z-de.min.z:1,Ye=de.min.x,ft=de.min.y,at=de.isBox3?de.min.z:0;else{const Gn=Math.pow(2,-re);We=Math.floor(jt.width*Gn),Fe=Math.floor(jt.height*Gn),C.isDataArrayTexture?Qe=jt.depth:C.isData3DTexture?Qe=Math.floor(jt.depth*Gn):Qe=1,Ye=0,ft=0,at=0}ce!==null?(Tt=ce.x,Ut=ce.y,Yt=ce.z):(Tt=0,Ut=0,Yt=0);const kt=Re.convert(Z.format),lt=Re.convert(Z.type);let Vt;Z.isData3DTexture?(X.setTexture3D(Z,0),Vt=I.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(X.setTexture2DArray(Z,0),Vt=I.TEXTURE_2D_ARRAY):(X.setTexture2D(Z,0),Vt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Z.unpackAlignment);const Dt=I.getParameter(I.UNPACK_ROW_LENGTH),Ln=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Fi=I.getParameter(I.UNPACK_SKIP_PIXELS),fn=I.getParameter(I.UNPACK_SKIP_ROWS),is=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,jt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,jt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ye),I.pixelStorei(I.UNPACK_SKIP_ROWS,ft),I.pixelStorei(I.UNPACK_SKIP_IMAGES,at);const Ht=C.isDataArrayTexture||C.isData3DTexture,St=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){const Gn=w.get(C),_n=w.get(Z),yn=w.get(Gn.__renderTarget),Is=w.get(_n.__renderTarget);De.bindFramebuffer(I.READ_FRAMEBUFFER,yn.__webglFramebuffer),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,Is.__webglFramebuffer);for(let ki=0;ki<Qe;ki++)Ht&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,w.get(C).__webglTexture,re,at+ki),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,w.get(Z).__webglTexture,Be,Yt+ki)),I.blitFramebuffer(Ye,ft,We,Fe,Tt,Ut,We,Fe,I.DEPTH_BUFFER_BIT,I.NEAREST);De.bindFramebuffer(I.READ_FRAMEBUFFER,null),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(re!==0||C.isRenderTargetTexture||w.has(C)){const Gn=w.get(C),_n=w.get(Z);De.bindFramebuffer(I.READ_FRAMEBUFFER,Kc),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,Jt);for(let yn=0;yn<Qe;yn++)Ht?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gn.__webglTexture,re,at+yn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Gn.__webglTexture,re),St?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_n.__webglTexture,Be,Yt+yn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_n.__webglTexture,Be),re!==0?I.blitFramebuffer(Ye,ft,We,Fe,Tt,Ut,We,Fe,I.COLOR_BUFFER_BIT,I.NEAREST):St?I.copyTexSubImage3D(Vt,Be,Tt,Ut,Yt+yn,Ye,ft,We,Fe):I.copyTexSubImage2D(Vt,Be,Tt,Ut,Ye,ft,We,Fe);De.bindFramebuffer(I.READ_FRAMEBUFFER,null),De.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else St?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Vt,Be,Tt,Ut,Yt,We,Fe,Qe,kt,lt,jt.data):Z.isCompressedArrayTexture?I.compressedTexSubImage3D(Vt,Be,Tt,Ut,Yt,We,Fe,Qe,kt,jt.data):I.texSubImage3D(Vt,Be,Tt,Ut,Yt,We,Fe,Qe,kt,lt,jt):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Be,Tt,Ut,We,Fe,kt,lt,jt.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Be,Tt,Ut,jt.width,jt.height,kt,jt.data):I.texSubImage2D(I.TEXTURE_2D,Be,Tt,Ut,We,Fe,kt,lt,jt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Dt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ln),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fi),I.pixelStorei(I.UNPACK_SKIP_ROWS,fn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,is),Be===0&&Z.generateMipmaps&&I.generateMipmap(Vt),De.unbindTexture()},this.initRenderTarget=function(C){w.get(C).__webglFramebuffer===void 0&&X.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?X.setTextureCube(C,0):C.isData3DTexture?X.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?X.setTexture2DArray(C,0):X.setTexture2D(C,0),De.unbindTexture()},this.resetState=function(){G=0,Q=0,ee=null,De.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}const jA=/^[og]\s*(.+)?/,XA=/^mtllib /,YA=/^usemtl /,qA=/^usemap /,z0=/\s+/,V0=new J,gf=new J,H0=new J,G0=new J,xi=new J,Ec=new bt;function $A(){const s={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}const r=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(o,l){const u=this._finalize(!1);u&&(u.inherited||u.groupCount<=0)&&this.materials.splice(u.index,1);const d={index:this.materials.length,name:o||"",mtllib:Array.isArray(l)&&l.length>0?l[l.length-1]:"",smooth:u!==void 0?u.smooth:this.smooth,groupStart:u!==void 0?u.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(h){const f={index:typeof h=="number"?h:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return f.clone=this.clone.bind(f),f}};return this.materials.push(d),d},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(o){const l=this.currentMaterial();if(l&&l.groupEnd===-1&&(l.groupEnd=this.geometry.vertices.length/3,l.groupCount=l.groupEnd-l.groupStart,l.inherited=!1),o&&this.materials.length>1)for(let u=this.materials.length-1;u>=0;u--)this.materials[u].groupCount<=0&&this.materials.splice(u,1);return o&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),l}},r&&r.name&&typeof r.clone=="function"){const o=r.clone(0);o.inherited=!0,this.object.materials.push(o)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){const r=parseInt(e,10);return(r>=0?r-1:r+t/3)*3},parseNormalIndex:function(e,t){const r=parseInt(e,10);return(r>=0?r-1:r+t/3)*3},parseUVIndex:function(e,t){const r=parseInt(e,10);return(r>=0?r-1:r+t/2)*2},addVertex:function(e,t,r){const o=this.vertices,l=this.object.geometry.vertices;l.push(o[e+0],o[e+1],o[e+2]),l.push(o[t+0],o[t+1],o[t+2]),l.push(o[r+0],o[r+1],o[r+2])},addVertexPoint:function(e){const t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){const t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,r){const o=this.normals,l=this.object.geometry.normals;l.push(o[e+0],o[e+1],o[e+2]),l.push(o[t+0],o[t+1],o[t+2]),l.push(o[r+0],o[r+1],o[r+2])},addFaceNormal:function(e,t,r){const o=this.vertices,l=this.object.geometry.normals;V0.fromArray(o,e),gf.fromArray(o,t),H0.fromArray(o,r),xi.subVectors(H0,gf),G0.subVectors(V0,gf),xi.cross(G0),xi.normalize(),l.push(xi.x,xi.y,xi.z),l.push(xi.x,xi.y,xi.z),l.push(xi.x,xi.y,xi.z)},addColor:function(e,t,r){const o=this.colors,l=this.object.geometry.colors;o[e]!==void 0&&l.push(o[e+0],o[e+1],o[e+2]),o[t]!==void 0&&l.push(o[t+0],o[t+1],o[t+2]),o[r]!==void 0&&l.push(o[r+0],o[r+1],o[r+2])},addUV:function(e,t,r){const o=this.uvs,l=this.object.geometry.uvs;l.push(o[e+0],o[e+1]),l.push(o[t+0],o[t+1]),l.push(o[r+0],o[r+1])},addDefaultUV:function(){const e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){const t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,r,o,l,u,d,h,f){const g=this.vertices.length;let p=this.parseVertexIndex(e,g),x=this.parseVertexIndex(t,g),S=this.parseVertexIndex(r,g);if(this.addVertex(p,x,S),this.addColor(p,x,S),d!==void 0&&d!==""){const M=this.normals.length;p=this.parseNormalIndex(d,M),x=this.parseNormalIndex(h,M),S=this.parseNormalIndex(f,M),this.addNormal(p,x,S)}else this.addFaceNormal(p,x,S);if(o!==void 0&&o!==""){const M=this.uvs.length;p=this.parseUVIndex(o,M),x=this.parseUVIndex(l,M),S=this.parseUVIndex(u,M),this.addUV(p,x,S),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";const t=this.vertices.length;for(let r=0,o=e.length;r<o;r++){const l=this.parseVertexIndex(e[r],t);this.addVertexPoint(l),this.addColor(l)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";const r=this.vertices.length,o=this.uvs.length;for(let l=0,u=e.length;l<u;l++)this.addVertexLine(this.parseVertexIndex(e[l],r));for(let l=0,u=t.length;l<u;l++)this.addUVLine(this.parseUVIndex(t[l],o))}};return s.startObject("",!1),s}class KA extends Io{constructor(e){super(e),this.materials=null}load(e,t,r,o){const l=this,u=new Qv(this.manager);u.setPath(this.path),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(d){try{t(l.parse(d))}catch(h){o?o(h):console.error(h),l.manager.itemError(e)}},r,o)}setMaterials(e){return this.materials=e,this}parse(e){const t=new $A;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));const r=e.split(`
`);let o=[];for(let d=0,h=r.length;d<h;d++){const f=r[d].trimStart();if(f.length===0)continue;const g=f.charAt(0);if(g!=="#")if(g==="v"){const p=f.split(z0);switch(p[0]){case"v":t.vertices.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3])),p.length>=7?(Ec.setRGB(parseFloat(p[4]),parseFloat(p[5]),parseFloat(p[6]),En),t.colors.push(Ec.r,Ec.g,Ec.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3]));break;case"vt":t.uvs.push(parseFloat(p[1]),parseFloat(p[2]));break}}else if(g==="f"){const x=f.slice(1).trim().split(z0),S=[];for(let b=0,y=x.length;b<y;b++){const _=x[b];if(_.length>0){const L=_.split("/");S.push(L)}}const M=S[0];for(let b=1,y=S.length-1;b<y;b++){const _=S[b],L=S[b+1];t.addFace(M[0],_[0],L[0],M[1],_[1],L[1],M[2],_[2],L[2])}}else if(g==="l"){const p=f.substring(1).trim().split(" ");let x=[];const S=[];if(f.indexOf("/")===-1)x=p;else for(let M=0,b=p.length;M<b;M++){const y=p[M].split("/");y[0]!==""&&x.push(y[0]),y[1]!==""&&S.push(y[1])}t.addLineGeometry(x,S)}else if(g==="p"){const x=f.slice(1).trim().split(" ");t.addPointGeometry(x)}else if((o=jA.exec(f))!==null){const p=(" "+o[0].slice(1).trim()).slice(1);t.startObject(p)}else if(YA.test(f))t.object.startMaterial(f.substring(7).trim(),t.materialLibraries);else if(XA.test(f))t.materialLibraries.push(f.substring(7).trim());else if(qA.test(f))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(g==="s"){if(o=f.split(" "),o.length>1){const x=o[1].trim().toLowerCase();t.object.smooth=x!=="0"&&x!=="off"}else t.object.smooth=!0;const p=t.object.currentMaterial();p&&(p.smooth=t.object.smooth)}else{if(f==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+f+'"')}}t.finalize();const l=new Rs;if(l.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let d=0,h=t.objects.length;d<h;d++){const f=t.objects[d],g=f.geometry,p=f.materials,x=g.type==="Line",S=g.type==="Points";let M=!1;if(g.vertices.length===0)continue;const b=new Vn;b.setAttribute("position",new on(g.vertices,3)),g.normals.length>0&&b.setAttribute("normal",new on(g.normals,3)),g.colors.length>0&&(M=!0,b.setAttribute("color",new on(g.colors,3))),g.hasUVIndices===!0&&b.setAttribute("uv",new on(g.uvs,2));const y=[];for(let L=0,U=p.length;L<U;L++){const D=p[L],k=D.name+"_"+D.smooth+"_"+M;let R=t.materials[k];if(this.materials!==null){if(R=this.materials.create(D.name),x&&R&&!(R instanceof Eo)){const O=new Eo;Zi.prototype.copy.call(O,R),O.color.copy(R.color),R=O}else if(S&&R&&!(R instanceof Aa)){const O=new Aa({size:10,sizeAttenuation:!1});Zi.prototype.copy.call(O,R),O.color.copy(R.color),O.map=R.map,R=O}}R===void 0&&(x?R=new Eo:S?R=new Aa({size:1,sizeAttenuation:!1}):R=new Kv,R.name=D.name,R.flatShading=!D.smooth,R.vertexColors=M,t.materials[k]=R),y.push(R)}let _;if(y.length>1){for(let L=0,U=p.length;L<U;L++){const D=p[L];b.addGroup(D.groupStart,D.groupCount,L)}x?_=new vh(b,y):S?_=new lf(b,y):_=new Tn(b,y)}else x?_=new vh(b,y[0]):S?_=new lf(b,y[0]):_=new Tn(b,y[0]);_.name=f.name,l.add(_)}else if(t.vertices.length>0){const d=new Aa({size:1,sizeAttenuation:!1}),h=new Vn;h.setAttribute("position",new on(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(h.setAttribute("color",new on(t.colors,3)),d.vertexColors=!0);const f=new lf(h,d);l.add(f)}return l}}class ZA extends Io{constructor(e){super(e)}load(e,t,r,o){const l=this,u=this.path===""?jb.extractUrlBase(e):this.path,d=new Qv(this.manager);d.setPath(this.path),d.setRequestHeader(this.requestHeader),d.setWithCredentials(this.withCredentials),d.load(e,function(h){try{t(l.parse(h,u))}catch(f){o?o(f):console.error(f),l.manager.itemError(e)}},r,o)}setMaterialOptions(e){return this.materialOptions=e,this}parse(e,t){const r=e.split(`
`);let o={};const l=/\s+/,u={};for(let h=0;h<r.length;h++){let f=r[h];if(f=f.trim(),f.length===0||f.charAt(0)==="#")continue;const g=f.indexOf(" ");let p=g>=0?f.substring(0,g):f;p=p.toLowerCase();let x=g>=0?f.substring(g+1):"";if(x=x.trim(),p==="newmtl")o={name:x},u[x]=o;else if(p==="ka"||p==="kd"||p==="ks"||p==="ke"){const S=x.split(l,3);o[p]=[parseFloat(S[0]),parseFloat(S[1]),parseFloat(S[2])]}else o[p]=x}const d=new QA(this.resourcePath||t,this.materialOptions);return d.setCrossOrigin(this.crossOrigin),d.setManager(this.manager),d.setMaterials(u),d}}class QA{constructor(e="",t={}){this.baseUrl=e,this.options=t,this.materialsInfo={},this.materials={},this.materialsArray=[],this.nameLookup={},this.crossOrigin="anonymous",this.side=this.options.side!==void 0?this.options.side:_r,this.wrap=this.options.wrap!==void 0?this.options.wrap:Fc}setCrossOrigin(e){return this.crossOrigin=e,this}setManager(e){this.manager=e}setMaterials(e){this.materialsInfo=this.convert(e),this.materials={},this.materialsArray=[],this.nameLookup={}}convert(e){if(!this.options)return e;const t={};for(const r in e){const o=e[r],l={};t[r]=l;for(const u in o){let d=!0,h=o[u];const f=u.toLowerCase();switch(f){case"kd":case"ka":case"ks":this.options&&this.options.normalizeRGB&&(h=[h[0]/255,h[1]/255,h[2]/255]),this.options&&this.options.ignoreZeroRGBs&&h[0]===0&&h[1]===0&&h[2]===0&&(d=!1);break}d&&(l[f]=h)}}return t}preload(){for(const e in this.materialsInfo)this.create(e)}getIndex(e){return this.nameLookup[e]}getAsArray(){let e=0;for(const t in this.materialsInfo)this.materialsArray[e]=this.create(t),this.nameLookup[t]=e,e++;return this.materialsArray}create(e){return this.materials[e]===void 0&&this.createMaterial_(e),this.materials[e]}createMaterial_(e){const t=this,r=this.materialsInfo[e],o={name:e,side:this.side};function l(d,h){return typeof h!="string"||h===""?"":/^https?:\/\//i.test(h)?h:d+h}function u(d,h){if(o[d])return;const f=t.getTextureParams(h,o),g=t.loadTexture(l(t.baseUrl,f.url));g.repeat.copy(f.scale),g.offset.copy(f.offset),g.wrapS=t.wrap,g.wrapT=t.wrap,(d==="map"||d==="emissiveMap")&&(g.colorSpace=En),o[d]=g}for(const d in r){const h=r[d];let f;if(h!=="")switch(d.toLowerCase()){case"kd":o.color=It.colorSpaceToWorking(new bt().fromArray(h),En);break;case"ks":o.specular=It.colorSpaceToWorking(new bt().fromArray(h),En);break;case"ke":o.emissive=It.colorSpaceToWorking(new bt().fromArray(h),En);break;case"map_kd":u("map",h);break;case"map_ks":u("specularMap",h);break;case"map_ke":u("emissiveMap",h);break;case"norm":u("normalMap",h);break;case"map_bump":case"bump":u("bumpMap",h);break;case"disp":u("displacementMap",h);break;case"map_d":u("alphaMap",h),o.transparent=!0;break;case"ns":o.shininess=parseFloat(h);break;case"d":f=parseFloat(h),f<1&&(o.opacity=f,o.transparent=!0);break;case"tr":f=parseFloat(h),this.options&&this.options.invertTrProperty&&(f=1-f),f>0&&(o.opacity=1-f,o.transparent=!0);break}}return this.materials[e]=new Kv(o),this.materials[e]}getTextureParams(e,t){const r={scale:new yt(1,1),offset:new yt(0,0)},o=e.split(/\s+/);let l;return l=o.indexOf("-bm"),l>=0&&(t.bumpScale=parseFloat(o[l+1]),o.splice(l,2)),l=o.indexOf("-mm"),l>=0&&(t.displacementBias=parseFloat(o[l+1]),t.displacementScale=parseFloat(o[l+2]),o.splice(l,3)),l=o.indexOf("-s"),l>=0&&(r.scale.set(parseFloat(o[l+1]),parseFloat(o[l+2])),o.splice(l,4)),l=o.indexOf("-o"),l>=0&&(r.offset.set(parseFloat(o[l+1]),parseFloat(o[l+2])),o.splice(l,4)),r.url=o.join(" ").trim(),r}loadTexture(e,t,r,o,l){const u=this.manager!==void 0?this.manager:Zv;let d=u.getHandler(e);d===null&&(d=new Vb(u)),d.setCrossOrigin&&d.setCrossOrigin(this.crossOrigin);const h=d.load(e,r,o,l);return t!==void 0&&(h.mapping=t),h}}const W0={type:"change"},Bh={type:"start"},sx={type:"end"},Tc=new Xc,j0=new Kr,JA=Math.cos(70*sb.DEG2RAD),gn=new J,ti=2*Math.PI,Xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vf=1e-6;class eC extends qb{constructor(e,t=null){super(e,t),this.state=Xt.NONE,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gr.ROTATE,MIDDLE:gr.DOLLY,RIGHT:gr.PAN},this.touches={ONE:Jr.ROTATE,TWO:Jr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Ns,this._lastTargetPosition=new J,this._quat=new Ns().setFromUnitVectors(e.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new m0,this._sphericalDelta=new m0,this._scale=1,this._panOffset=new J,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new J,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=nC.bind(this),this._onPointerDown=tC.bind(this),this._onPointerUp=iC.bind(this),this._onContextMenu=uC.bind(this),this._onMouseWheel=oC.bind(this),this._onKeyDown=aC.bind(this),this._onTouchStart=lC.bind(this),this._onTouchMove=cC.bind(this),this._onMouseDown=rC.bind(this),this._onMouseMove=sC.bind(this),this._interceptControlDown=dC.bind(this),this._interceptControlUp=fC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(W0),this.update(),this.state=Xt.NONE}update(e=null){const t=this.object.position;gn.copy(t).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=ti:r>Math.PI&&(r-=ti),o<-Math.PI?o+=ti:o>Math.PI&&(o-=ti),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),t.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=gn.length();u=this._clampDistance(d*this._scale);const h=d-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new J(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const f=new J(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(d),this.object.updateMatrixWorld(),u=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Tc.origin.copy(this.object.position),Tc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tc.direction))<JA?this.object.lookAt(this.target):(j0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tc.intersectPlane(j0,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>vf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vf||this._lastTargetPosition.distanceToSquared(this.target)>vf?(this.dispatchEvent(W0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ti/60*this.autoRotateSpeed*e:ti/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){gn.setFromMatrixColumn(t,0),gn.multiplyScalar(-e),this._panOffset.add(gn)}_panUp(e,t){this.screenSpacePanning===!0?gn.setFromMatrixColumn(t,1):(gn.setFromMatrixColumn(t,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(e),this._panOffset.add(gn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;gn.copy(o).sub(this.target);let l=gn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/t.clientHeight),this._rotateUp(ti*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/t.clientHeight),this._rotateUp(ti*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new yt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function tC(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function nC(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function iC(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sx),this.state=Xt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function rC(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case gr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Xt.DOLLY;break;case gr.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Xt.ROTATE}break;case gr.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Xt.PAN}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Bh)}function sC(s){switch(this.state){case Xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function oC(s){this.enabled===!1||this.enableZoom===!1||this.state!==Xt.NONE||(s.preventDefault(),this.dispatchEvent(Bh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(sx))}function aC(s){this.enabled!==!1&&this._handleKeyDown(s)}function lC(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Jr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Xt.TOUCH_ROTATE;break;case Jr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Xt.TOUCH_PAN;break;default:this.state=Xt.NONE}break;case 2:switch(this.touches.TWO){case Jr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Xt.TOUCH_DOLLY_PAN;break;case Jr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Xt.TOUCH_DOLLY_ROTATE;break;default:this.state=Xt.NONE}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Bh)}function cC(s){switch(this._trackPointer(s),this.state){case Xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Xt.NONE}}function uC(s){this.enabled!==!1&&s.preventDefault()}function dC(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fC(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const hC=3,pC=1,X0=.96,mC=.06,Ac=new J(0,18,24);function gC({pathPoints:s=[],currentFloor:e=1,onFloorChange:t,showControls:r=!0}){const o=xe.useRef(null),l=xe.useRef(null),u=xe.useRef(null),d=xe.useRef(null),h=xe.useRef(null),f=xe.useRef(new Map),g=xe.useRef(null),p=xe.useRef(null),x=xe.useRef(null),S=xe.useRef(!0),[M,b]=xe.useState(null),[y,_]=xe.useState(!0),[L,U]=xe.useState(!1),[D,k]=xe.useState("正在检测 WebXR 支持..."),[R,O]=xe.useState(!1),[H,T]=xe.useState(!1),P=[{floor:1,obj:"m1F.obj",mtl:"m1F.mtl",name:"1F"},{floor:2,obj:"m2F.obj",mtl:"m2F.mtl",name:"2F"},{floor:3,obj:"m3F.obj",mtl:"m3F.mtl",name:"3F"},{floor:4,obj:"m4F.obj",mtl:"m4F.mtl",name:"4F"}],G=e,Q=(ge,I)=>{S.current&&ge(I)},ee=ge=>(ge-1)*hC,he=()=>ee(e),ae=ge=>{ge.traverse(I=>{I instanceof Tn&&(I.geometry.dispose(),Array.isArray(I.material)?I.material.forEach(Te=>Te.dispose()):I.material.dispose()),I instanceof gh&&(I.geometry.dispose(),I.material.dispose())})},$=ge=>{ge.add(new Wb(16777215,1.15));const I=new p0(16777215,.75);I.position.set(24,30,18),ge.add(I);const Te=new p0(16777215,.35);Te.position.set(-18,18,-12),ge.add(Te)},q=ge=>{const I=new Tn(new Hc(140,32,32),new Bc({color:15332607,side:Yn,transparent:!0,opacity:.9}));ge.add(I);const Te=new Tn(new Va(60,60),new d0({color:15068919,transparent:!0,opacity:.75}));Te.rotation.x=-Math.PI/2,Te.position.y=-.5,ge.add(Te);const He=new Yb(30,30,13358561,14870768);He.position.y=-.49,ge.add(He)},V=(ge,I)=>{ge.visible=!0,ge.renderOrder=10,ge.traverse(Te=>{if(!(Te instanceof Tn))return;(Array.isArray(Te.material)?Te.material:[Te.material]).forEach(st=>{st.transparent=I<.999,st.opacity=I,st.depthWrite=I>.45,st.needsUpdate=!0})})},fe=()=>{if(!d.current||!h.current)return;const ge=he();h.current.target.set(0,ge,0),R||d.current.position.set(Ac.x,Ac.y+ge*.18,Ac.z),h.current.update()},se=()=>{f.current.forEach((ge,I)=>{if(I!==G){ge.visible=!1;return}V(ge,pC)}),fe()},F=ge=>{const I=new Rs,Te=new Tn(new Do(20.4,.2,7.86),new d0({color:13358561}));return Te.position.set(0,0,0),I.add(Te),I.position.set(0,ee(ge),0),I.userData={type:"floor_model",floor:ge},I},z=(ge,I)=>{ge.position.set(0,ee(I),0),ge.scale.set(1,1,1),ge.userData={type:"floor_model",floor:I},ge.traverse(Te=>{Te instanceof Tn&&(Te.castShadow=!1,Te.receiveShadow=!1)})},ne=async ge=>{const I="/models/";try{const Te=await new Promise((He,st)=>{const De=new ZA,N=new KA;De.load(`${I}${ge.mtl}`,w=>{w.preload(),N.setMaterials(w),N.load(`${I}${ge.obj}`,X=>He(X),void 0,X=>st(X))},void 0,w=>st(w))});return z(Te,ge.floor),Te}catch(Te){return console.error(`Failed to load floor ${ge.floor}`,Te),F(ge.floor)}},ve=async()=>{if(!l.current)return;Q(_,!0),Q(b,null),(await Promise.all(P.map(I=>ne(I)))).forEach((I,Te)=>{var st;const He=P[Te].floor;(st=l.current)==null||st.add(I),f.current.set(He,I)}),se(),Q(_,!1)},Se=()=>{!l.current||!g.current||(l.current.remove(g.current),ae(g.current),g.current=null)},K=ge=>new J(ge.x,ee(ge.floor)+mC,ge.y),te=ge=>{switch(ge){case"start":return 2278750;case"end":return 15680580;case"transfer":return 16096779;default:return 2450411}},_e=ge=>ge===G?X0:0,Ie=()=>{const ge=u.current,I=l.current,Te=d.current,He=h.current;!ge||!I||!Te||(He!=null&&He.enabled&&He.update(),ge.render(I,Te))},Pe=()=>{x.current!==null&&(cancelAnimationFrame(x.current),x.current=null)},dt=()=>{const ge=u.current;if(!ge||p.current)return;ge.setAnimationLoop(null),Pe();const I=()=>{x.current=requestAnimationFrame(I),Ie()};I()},wt=()=>{const ge=u.current,I=h.current;ge&&ge.setAnimationLoop(null),I&&(I.enabled=!0,I.update()),p.current=null,Q(O,!1),Q(T,!1),dt()},ht=()=>{wt()},gt=ge=>{if(!l.current||(Se(),ge.length===0))return;const I=new Rs;I.userData={type:"navigation_path"};for(let Te=0;Te<ge.length-1;Te+=1){const He=ge[Te],st=ge[Te+1],De=K(He),N=K(st),w=He.floor===G||st.floor===G?X0:0,X=new gh(new Vn().setFromPoints([De,N]),new Eo({color:He.floor===st.floor?2450411:16096779,transparent:!0,opacity:w}));I.add(X)}ge.forEach(Te=>{const He=new Bc({color:te(Te.type),transparent:!0,opacity:_e(Te.floor)}),st=new Tn(new Hc(Te.type==="transfer"?.18:.15,18,18),He);st.position.copy(K(Te)),I.add(st)}),l.current.add(I),g.current=I},Nt=async()=>{const ge=p.current;if(!ge){wt();return}Q(T,!0);try{await ge.end()}catch(I){console.error("Failed to end VR session",I),wt()}},vt=async()=>{const ge=u.current,I=h.current;if(!(!ge||!navigator.xr||H||p.current)){Q(T,!0);try{const Te=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor"]});p.current=Te,Te.addEventListener("end",ht),Pe(),ge.xr.enabled=!0,await ge.xr.setSession(Te),I&&(I.enabled=!1),ge.setAnimationLoop(()=>{Ie()}),Q(O,!0),Q(T,!1)}catch(Te){console.error("Failed to start VR session",Te),p.current=null,Q(O,!1),Q(T,!1),Q(k,"无法进入 VR，请确认使用支持 WebXR 的浏览器，并在 HTTPS 或 localhost 环境访问。"),dt()}}};return xe.useEffect(()=>{if(S.current=!0,!o.current)return;const ge=new Rb;ge.background=new bt(16317439),l.current=ge;const I=new yi(58,o.current.clientWidth/o.current.clientHeight,.1,1e3);I.position.copy(Ac),I.lookAt(0,he(),0),d.current=I;const Te=new WA({antialias:!0,alpha:!0,powerPreference:"high-performance"});Te.setSize(o.current.clientWidth,o.current.clientHeight),Te.outputColorSpace=En,Te.xr.enabled=!0,Te.domElement.style.touchAction="none",u.current=Te;const He=new eC(I,Te.domElement);He.enableDamping=!0,He.dampingFactor=.06,He.enableRotate=!0,He.enablePan=!0,He.enableZoom=!0,He.screenSpacePanning=!0,He.minDistance=8,He.maxDistance=70,He.zoomSpeed=1.1,He.panSpeed=1.1,He.rotateSpeed=.9,He.maxPolarAngle=Math.PI/2.05,He.mouseButtons={LEFT:gr.ROTATE,MIDDLE:gr.DOLLY,RIGHT:gr.PAN},He.touches={ONE:Jr.ROTATE,TWO:Jr.DOLLY_PAN},He.target.set(0,he(),0),h.current=He,$(ge),q(ge),ve(),o.current.appendChild(Te.domElement),dt();const st=()=>{if(!o.current||!d.current||!u.current)return;const De=o.current.clientWidth,N=o.current.clientHeight;d.current.aspect=De/N,d.current.updateProjectionMatrix(),u.current.setSize(De,N)};return window.addEventListener("resize",st),()=>{var N;S.current=!1,Pe(),Te.setAnimationLoop(null);const De=p.current;De&&(De.removeEventListener("end",ht),De.end().catch(w=>{console.error("Failed to end VR session during cleanup",w)}),p.current=null),window.removeEventListener("resize",st),Se(),f.current.forEach(w=>ae(w)),f.current.clear(),He.dispose(),Te.dispose(),(N=o.current)!=null&&N.contains(Te.domElement)&&o.current.removeChild(Te.domElement)}},[]),xe.useEffect(()=>{let ge=!1;return(async()=>{if(!navigator.xr){ge||(Q(U,!1),Q(k,"当前浏览器不支持 WebXR，无法进入 VR。"));return}try{const Te=await navigator.xr.isSessionSupported("immersive-vr");ge||(Q(U,Te),Q(k,Te?"当前设备支持 WebXR，可进入 VR 模式。":"当前设备或浏览器不支持沉浸式 VR。"))}catch(Te){console.error("Failed to detect WebXR support",Te),ge||(Q(U,!1),Q(k,"WebXR 检测失败，请确认浏览器权限和运行环境。"))}})(),()=>{ge=!0}},[]),xe.useEffect(()=>{se()},[e,R]),xe.useEffect(()=>{gt(s)},[s,e]),A.jsxs("div",{className:"relative h-full w-full overflow-hidden bg-gradient-to-b from-blue-50 to-white",children:[A.jsx("div",{ref:o,className:"h-full w-full"}),y&&A.jsx("div",{className:"absolute inset-0 flex items-center justify-center bg-white/60 text-sm text-slate-600 backdrop-blur-[1px]",children:"正在加载楼层模型..."}),M&&A.jsx("div",{className:"absolute left-1/2 top-3 -translate-x-1/2 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 shadow",children:M}),A.jsxs("div",{className:"absolute right-3 top-3 flex max-w-[calc(100%-1.5rem)] flex-col items-end gap-2",children:[A.jsx("div",{className:"rounded-lg border border-slate-200 bg-white/92 px-3 py-2 text-xs text-slate-600 shadow-md",children:R?"VR 模式已开启，头显接管视角控制。":"拖动旋转，双指平移缩放。"}),A.jsxs("div",{className:"flex flex-col items-end gap-2 rounded-lg border border-slate-200 bg-white/92 p-2 shadow-md backdrop-blur-sm",children:[A.jsx(ts,{type:"button",size:"sm",onClick:()=>{R?Nt():vt()},disabled:!L&&!R||H,className:"min-w-[7rem]",children:H?"处理中...":R?"退出 VR":"进入 VR"}),A.jsx("p",{className:"max-w-[15rem] text-right text-[11px] leading-4 text-slate-500",children:D})]})]}),r&&A.jsxs("div",{className:"absolute left-2 top-[calc(50%-82px)] z-10 flex -translate-y-1/2 flex-col gap-1 rounded-lg border border-gray-200 bg-white/90 p-2 shadow-lg backdrop-blur-sm",children:[A.jsx("div",{className:"mb-1 text-center text-xs font-semibold text-gray-600",children:"楼层"}),P.map(ge=>A.jsxs(ts,{size:"sm",variant:e===ge.floor?"default":"outline",onClick:()=>{t==null||t(ge.floor)},className:`min-w-[2.4rem] px-2 py-1 text-xs font-medium transition-all duration-200 ${e===ge.floor?"scale-105 bg-blue-600 text-white shadow-md":"bg-white text-gray-700 hover:border-blue-300 hover:bg-blue-50"}`,title:ge.name,children:[ge.floor,"F"]},ge.floor))]})]})}function vC(){const[s,e]=xe.useState({currentStage:0,currentStart:"",currentEnd:"",waypoint:"",fullPath:[],stageInfo:null,pathPoints:[],instructions:[]}),t=xe.useCallback(o=>{e(l=>({...l,...o}))},[]),r=xe.useCallback(()=>{e({currentStage:0,currentStart:"",currentEnd:"",waypoint:"",fullPath:[],stageInfo:null,pathPoints:[],instructions:[]})},[]);return{navigationState:s,updateNavigationState:t,resetNavigationState:r}}const xf="0";function xC({onClose:s}){var se,F;const[e,t]=xe.useState(!1),[r,o]=xe.useState([]),[l,u]=xe.useState(""),[d,h]=xe.useState(""),[f,g]=xe.useState([{id:0,locationId:xf}]),[p,x]=xe.useState(""),[S,M]=xe.useState(""),[b,y]=xe.useState(null),[_,L]=xe.useState(!1),[U,D]=xe.useState(1),[k,R]=xe.useState("normal"),{navigationState:O,updateNavigationState:H}=vC();xe.useEffect(()=>{T()},[]),xe.useEffect(()=>{var K,te;const{pathResult:z,start:ne,end:ve,state:Se}=Rg();!z||!ne||!ve||(y(z),x(ne),M(ve),D(((te=(K=z.path)==null?void 0:K[0])==null?void 0:te.floor)||1),t(!0),H({currentStage:(Se==null?void 0:Se.currentStage)??0,currentStart:ne,currentEnd:ve,waypoint:(Se==null?void 0:Se.waypoint)||"",fullPath:(Se==null?void 0:Se.currentStage)===1&&Se.waypoint&&Se.finalEnd?[ne,Se.waypoint,Se.finalEnd]:[ne,ve],stageInfo:(Se==null?void 0:Se.stageInfo)||null,pathPoints:(Se==null?void 0:Se.pathPoints)||z.path||[],instructions:(Se==null?void 0:Se.instructions)||z.instructions||[]}))},[H]);const T=async()=>{try{const z=await Ts.getLocations();o(z)}catch(z){console.error("Failed to load locations:",z),sn.error("加载位置数据失败")}},P=xe.useMemo(()=>gv(r),[r]),G=xe.useMemo(()=>[...r].sort((ne,ve)=>ne.floor!==ve.floor?ne.floor-ve.floor:ne.name.localeCompare(ve.name)).map(ne=>({id:ne.id,label:_i(ne,P)})),[P,r]),Q=z=>r.find(ne=>ne.id===z)??null,ee=()=>{g(z=>[...z,{id:z.length,locationId:xf}])},he=z=>{g(ne=>ne.filter((ve,Se)=>Se!==z))},ae=(z,ne)=>{g(ve=>ve.map((Se,K)=>K===z?{...Se,locationId:ne}:Se))},$=z=>{D(z)},q=(z,ne,ve,Se,K={})=>{var te,_e;y(z),x(ne),M(ve),D(((_e=(te=z.path)==null?void 0:te[0])==null?void 0:_e.floor)||1),t(!0),H({currentStage:Se,currentStart:ne,currentEnd:ve,waypoint:K.waypoint||"",fullPath:K.fullPath||[ne,ve],stageInfo:K.stageInfo||null,pathPoints:z.path||[],instructions:z.instructions||[]})},V=async()=>{const z=Number(l),ne=Number(d),ve=Q(z),Se=Q(ne);if(!ve||!Se){sn.error("请选择有效的起点和终点");return}const K=f.map(te=>Number(te.locationId)).filter(te=>te>0);L(!0);try{if(K.length>0){const Pe=K[0],dt=Q(Pe);if(!dt){sn.error("请选择有效的途经点");return}const wt=await Ts.planPath({start_id:z,end_id:Pe,user_type:k}),ht=_i(ve,P),gt=_i(dt,P),Nt=_i(Se,P);Ra(wt,ht,gt,{currentStage:1,waypoint:gt,waypointId:Pe,finalEnd:Nt,finalEndId:ne,stageInfo:{stage1:{start:ht,end:gt,distance:wt.total_distance,time:wt.estimated_time}},pathPoints:wt.path||[],instructions:wt.instructions||[]}),q(wt,ht,gt,1,{waypoint:gt,fullPath:[ht,gt,Nt],stageInfo:{stage1:{start:ht,end:gt,distance:wt.total_distance,time:wt.estimated_time}}}),sn.success("路径规划完成，正在前往途经点");return}const te=await Ts.planPath({start_id:z,end_id:ne,user_type:k}),_e=_i(ve,P),Ie=_i(Se,P);Ra(te,_e,Ie,{currentStage:0,finalEnd:Ie,finalEndId:ne,pathPoints:te.path||[],instructions:te.instructions||[]}),q(te,_e,Ie,0,{fullPath:[_e,Ie]}),sn.success("路径规划完成")}catch(te){console.error("Path planning failed:",te),sn.error(te.message||"路径规划失败，请重试")}finally{L(!1)}},fe=async()=>{const{state:z}=Rg();if(!z||z.currentStage!==1||!z.waypointId||!z.finalEndId){sn.error("缺少下一阶段导航信息");return}L(!0);try{const ne=await Ts.planPath({start_id:z.waypointId,end_id:z.finalEndId,user_type:k});Ra(ne,z.waypoint||p,z.finalEnd||S,{currentStage:2,waypoint:z.waypoint,waypointId:z.waypointId,finalEnd:z.finalEnd,finalEndId:z.finalEndId,stageInfo:{...z.stageInfo,stage2:{start:z.waypoint,end:z.finalEnd,distance:ne.total_distance,time:ne.estimated_time}},pathPoints:ne.path||[],instructions:ne.instructions||[]}),q(ne,z.waypoint||p,z.finalEnd||S,2,{waypoint:z.waypoint||"",fullPath:[z.waypoint||p,z.finalEnd||S],stageInfo:{...z.stageInfo,stage2:{start:z.waypoint,end:z.finalEnd,distance:ne.total_distance,time:ne.estimated_time}}}),sn.success("已切换到下一段导航")}catch(ne){console.error("Failed to continue navigation:",ne),sn.error(ne.message||"继续导航失败，请重试")}finally{L(!1)}};return e&&b?A.jsxs("div",{className:"fixed inset-0 bg-white z-50 flex flex-col",children:[A.jsx("div",{className:"bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-3 w-full max-w-md mx-auto rounded-b-lg shadow-md",children:A.jsxs("div",{className:"flex items-center justify-between",children:[A.jsx("div",{className:"flex-1",children:A.jsxs("p",{className:"text-white text-sm font-medium truncate",children:[p," -> ",S]})}),A.jsx("button",{onClick:s,className:"p-1.5 hover:bg-white/20 rounded-full transition-colors",children:A.jsx(Cc,{className:"w-5 h-5"})})]})}),A.jsxs("div",{className:"flex-1 overflow-hidden relative",children:[A.jsx("div",{className:"w-full h-full",children:A.jsx(gC,{pathPoints:b.path||[],startPoint:(se=b.path)==null?void 0:se[0],endPoint:(F=b.path)==null?void 0:F[b.path.length-1],currentFloor:U,onFloorChange:$,onClose:s})}),A.jsx("div",{className:"absolute bottom-16 left-0 right-0 bg-white border-t border-gray-200 shadow-lg",children:A.jsxs("div",{className:"h-[220px] overflow-y-auto p-3",children:[A.jsxs("div",{className:"flex items-center justify-between mb-2",children:[A.jsxs("div",{children:[A.jsx("h3",{className:"text-sm font-semibold text-gray-800",children:"导航路径信息"}),A.jsxs("p",{className:"text-xs text-gray-600",children:[p," -> ",S]})]}),A.jsxs("div",{className:"text-right",children:[A.jsx("div",{className:"text-xs text-gray-600",children:"总距离"}),A.jsxs("div",{className:"text-sm font-semibold text-blue-600",children:[b.total_distance," 米"]})]})]}),A.jsxs("div",{className:"mb-3 p-2 bg-blue-50 rounded-lg",children:[A.jsxs("div",{className:"text-xs font-medium text-blue-700 mb-1",children:["当前聚焦楼层: ",U,"F"]}),A.jsxs("div",{className:"text-xs text-blue-600 mt-1",children:["预计时间: ",Math.ceil(b.estimated_time/60)," 分钟"]}),A.jsxs("div",{className:"text-xs text-blue-600 mt-1",children:["路径点数量: ",b.path.length]})]}),O.currentStage===1&&A.jsx("button",{onClick:fe,disabled:_,className:"w-full py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors",children:_?"处理中...":"已到达途经点，继续前往终点"})]})})]})]}):A.jsxs("div",{className:"fixed inset-0 bg-white z-50 flex flex-col",children:[A.jsx("div",{className:"bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 pt-12 pb-6",children:A.jsxs("div",{className:"flex items-center justify-between",children:[A.jsx("h2",{className:"text-xl font-medium",children:"开始导航"}),A.jsx("button",{onClick:s,className:"p-2 hover:bg-white/20 rounded-full transition-colors",children:A.jsx(Cc,{className:"w-6 h-6"})})]})}),A.jsxs("div",{className:"flex-1 overflow-y-auto p-4 pb-24",children:[A.jsxs("div",{className:"mb-6",children:[A.jsx("h3",{className:"text-lg font-semibold text-slate-900 mb-4",children:"选择用户类型"}),A.jsx("div",{className:"grid grid-cols-2 gap-3",children:vv.map(z=>A.jsxs("button",{onClick:()=>R(z.value),className:`p-4 rounded-2xl border-2 transition-all duration-300 ${k===z.value?"border-blue-500 bg-blue-50 text-blue-700":"border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50"}`,children:[A.jsx("div",{className:"mb-2 flex justify-center",children:A.jsx("span",{className:"flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-2xl shadow-sm",children:z.icon})}),A.jsx("div",{className:"text-sm font-medium text-center",children:z.label}),A.jsx("div",{className:"text-xs text-slate-500 mt-1 text-center",children:z.desc})]},z.value))})]}),A.jsxs("div",{className:"mb-6",children:[A.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[A.jsx("div",{className:"w-3 h-3 bg-green-500 rounded-full flex-shrink-0"}),A.jsx("h3",{className:"text-lg font-semibold text-slate-900",children:"从哪里出发"})]}),A.jsxs("select",{value:l,onChange:z=>u(z.target.value),className:"w-full h-12 text-base bg-slate-50 border border-slate-200 focus:bg-white focus:border-green-500 focus:outline-none transition-all duration-300 rounded-xl px-4",children:[A.jsx("option",{value:"",children:"请选择起点"}),G.map(z=>A.jsx("option",{value:String(z.id),children:z.label},z.id))]})]}),A.jsxs("div",{className:"mb-6",children:[A.jsxs("div",{className:"flex items-center justify-between mb-4",children:[A.jsxs("div",{className:"flex items-center gap-3",children:[A.jsx("div",{className:"w-3 h-3 bg-yellow-500 rounded-full flex-shrink-0"}),A.jsx("h3",{className:"text-lg font-semibold text-slate-900",children:"途经点（可选）"})]}),A.jsxs("button",{onClick:ee,className:"flex items-center gap-1 text-blue-600 text-sm hover:text-blue-700",children:[A.jsx(J0,{className:"w-4 h-4"}),"添加"]})]}),f.map((z,ne)=>A.jsx("div",{className:"mb-3",children:A.jsxs("div",{className:"flex gap-2",children:[A.jsxs("select",{value:z.locationId,onChange:ve=>ae(ne,ve.target.value),className:"flex-1 h-11 text-base bg-slate-50 border border-slate-200 focus:bg-white focus:border-yellow-500 focus:outline-none transition-all duration-300 rounded-xl px-3",children:[A.jsx("option",{value:xf,children:"无途经点"}),G.map(ve=>A.jsx("option",{value:String(ve.id),children:ve.label},ve.id))]}),f.length>1&&A.jsx("button",{onClick:()=>he(ne),className:"p-2 text-red-500 hover:text-red-700",children:A.jsx(Cc,{className:"w-5 h-5"})})]})},z.id))]}),A.jsxs("div",{className:"mb-6",children:[A.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[A.jsx("div",{className:"w-3 h-3 bg-red-500 rounded-full flex-shrink-0"}),A.jsx("h3",{className:"text-lg font-semibold text-slate-900",children:"要去哪里"})]}),A.jsxs("select",{value:d,onChange:z=>h(z.target.value),className:"w-full h-12 text-base bg-slate-50 border border-slate-200 focus:bg-white focus:border-red-500 focus:outline-none transition-all duration-300 rounded-xl px-4",children:[A.jsx("option",{value:"",children:"请选择终点"}),G.map(z=>A.jsx("option",{value:String(z.id),children:z.label},z.id))]})]})]}),A.jsx("div",{className:"fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 safe-area-inset-bottom",children:A.jsx(ts,{onClick:V,disabled:!l||!d||_,className:"w-full h-12 rounded-xl text-base bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700",children:_?A.jsxs("div",{className:"flex items-center justify-center",children:[A.jsx("div",{className:"animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"}),"路径规划中..."]}):A.jsxs(A.Fragment,{children:[A.jsx(Mh,{className:"w-5 h-5 mr-2"}),"开始导航"]})})})]})}function _C({onNavigate:s}){const{language:e,setLanguage:t}=Fa(),r=[{code:"zh-CN",name:"简体中文",flag:"🇨🇳"},{code:"zh-MO",name:"繁体中文(澳门)",flag:"🇲🇴"},{code:"zh-TW",name:"繁体中文(台湾)",flag:"🇹🇼"},{code:"en",name:"English",flag:"🇺🇸"},{code:"mn",name:"蒙古语",flag:"🇲🇳"},{code:"ug",name:"维吾尔语",flag:"☪️"},{code:"bo",name:"藏语",flag:"🏔️"}];return A.jsxs("div",{className:"h-screen w-full flex flex-col bg-gradient-to-br from-slate-50 to-blue-50",children:[A.jsx("div",{className:"bg-white/95 backdrop-blur-lg border-b border-slate-200/80 px-5 py-4 shadow-sm",children:A.jsxs("div",{className:"flex items-center gap-4",children:[A.jsx("button",{onClick:()=>s("profile"),className:"p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 transition-all duration-300",children:A.jsx(Q0,{className:"w-5.5 h-5.5 text-slate-600"})}),A.jsx("h1",{className:"text-xl font-bold text-slate-900",children:"语言设置"})]})}),A.jsx("div",{className:"flex-1 p-5 pt-8",children:A.jsxs("div",{className:"bg-white/95 backdrop-blur-lg rounded-2.5xl shadow-lg shadow-slate-200/60 p-6 border border-slate-100/80",children:[A.jsx("h2",{className:"text-lg font-semibold text-slate-800 mb-6",children:"选择语言"}),A.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6",children:r.map(o=>A.jsx(ts,{onClick:()=>t(o.code),variant:e===o.code?"default":"outline",className:`w-full justify-start text-left p-4 ${e===o.code?"bg-gradient-to-br from-sky-500 to-blue-600":""}`,children:A.jsxs("div",{className:"flex items-center gap-3",children:[A.jsx("div",{className:`w-8 h-8 rounded-full flex items-center justify-center ${e===o.code?"bg-white/20":"bg-slate-100"}`,children:A.jsx("span",{className:"text-lg",children:o.flag})}),A.jsxs("div",{className:"flex-1 text-left",children:[A.jsx("div",{className:"font-medium",children:o.name}),A.jsx("div",{className:"text-xs text-slate-500",children:o.code.toUpperCase()})]}),e===o.code&&A.jsx("div",{className:"w-5 h-5 bg-white rounded-full flex items-center justify-center",children:A.jsx("div",{className:"w-2 h-2 bg-green-500 rounded-full"})})]})},o.code))}),A.jsx("div",{className:"p-4 bg-blue-50 rounded-xl border border-blue-100",children:A.jsx("p",{className:"text-sm text-blue-800",children:"提示：语言设置将应用于整个应用，包括菜单、按钮和内容。"})})]})})]})}var yC=(s,e,t,r,o,l,u,d)=>{let h=document.documentElement,f=["light","dark"];function g(S){(Array.isArray(s)?s:[s]).forEach(M=>{let b=M==="class",y=b&&l?o.map(_=>l[_]||_):o;b?(h.classList.remove(...y),h.classList.add(l&&l[S]?l[S]:S)):h.setAttribute(M,S)}),p(S)}function p(S){d&&f.includes(S)&&(h.style.colorScheme=S)}function x(){return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}if(r)g(r);else try{let S=localStorage.getItem(e)||t,M=u&&S==="system"?x():S;g(M)}catch{}},SC=xe.createContext(void 0),MC={setTheme:s=>{},themes:[]},bC=()=>{var s;return(s=xe.useContext(SC))!=null?s:MC};xe.memo(({forcedTheme:s,storageKey:e,attribute:t,enableSystem:r,enableColorScheme:o,defaultTheme:l,value:u,themes:d,nonce:h,scriptProps:f})=>{let g=JSON.stringify([t,e,l,s,d,u,r,o]).slice(1,-1);return xe.createElement("script",{...f,suppressHydrationWarning:!0,nonce:typeof window>"u"?h:"",dangerouslySetInnerHTML:{__html:`(${yC.toString()})(${g})`}})});const wC=({...s})=>{const{theme:e="system"}=bC();return A.jsx(uM,{theme:e,className:"toaster group",style:{"--normal-bg":"var(--popover)","--normal-text":"var(--popover-foreground)","--normal-border":"var(--border)"},...s})};class EC{constructor(){this.users=[],this.nextId=1}async register(e,t,r){if(this.users.find(u=>u.username===e))throw new Error("用户名已存在");const l={id:this.nextId++,username:e,email:t||`${e}@example.com`,password:r};return this.users.push(l),await new Promise(u=>setTimeout(u,500)),{message:"用户注册成功",username:l.username,id:l.id}}async login(e,t){let r=this.users.find(l=>l.username===e);r||(console.log("自动创建用户:",e),r={id:this.nextId++,username:e,email:`${e}@example.com`,password:t},this.users.push(r));const o=this.generateMockToken(r.id);return await new Promise(l=>setTimeout(l,500)),{access_token:o,token_type:"bearer"}}generateMockToken(e){const t=btoa(JSON.stringify({alg:"HS256",typ:"JWT"})),r=btoa(JSON.stringify({sub:e.toString(),exp:Math.floor(Date.now()/1e3)+1800,iat:Math.floor(Date.now()/1e3)})),o=btoa("mock-signature");return`${t}.${r}.${o}`}async getUserInfo(e){const t=this.users.find(r=>r.id===e);if(!t)throw new Error("用户不存在");return{id:t.id,username:t.username,email:t.email}}validateToken(e){try{const t=e.split(".");if(t.length!==3)return!1;const r=JSON.parse(atob(t[1])),o=Math.floor(Date.now()/1e3);return r.exp>o}catch{return!1}}getUserIdFromToken(e){try{const t=e.split(".");if(t.length!==3)return null;const r=JSON.parse(atob(t[1]));return parseInt(r.sub)}catch{return null}}reset(){this.users=[],this.nextId=1}getAllUsers(){return this.users.map(e=>({id:e.id,username:e.username,email:e.email}))}}const Y0=new EC,TC=[{username:"test",email:"test@example.com",password:"123456"},{username:"demo",email:"demo@example.com",password:"demo123"},{username:"admin",email:"admin@example.com",password:"admin123"}];TC.forEach(s=>{Y0.users.push({id:Y0.nextId++,username:s.username,email:s.email,password:s.password})});console.log("Mock 后端已初始化，测试用户已添加");const _f={async login(s,e){return await Mo("/auth/login",{username:s,password:e})},async register(s,e,t){return await Mo("/auth/register",{username:s,email:e,password:t})},async getUserInfo(s,e){return await $r(`/auth/users/${s}`,{headers:{Authorization:`Bearer ${e}`}})},async getCurrentUserInfo(s){return await $r("/auth/users/me",{headers:{Authorization:`Bearer ${s}`}})},async updateUserInfo(s,e,t){return await LS(`/auth/users/${s}`,e,{headers:{Authorization:`Bearer ${t}`}})},async deleteUser(s,e){return await DS(`/auth/users/${s}`,{headers:{Authorization:`Bearer ${e}`}})}},yo={setToken(s){localStorage.setItem("access_token",s)},getToken(){return localStorage.getItem("access_token")},removeToken(){localStorage.removeItem("access_token")},isAuthenticated(){return!!this.getToken()}};function AC(s){try{const e=s.split(".");if(e.length!==3)return null;const t=JSON.parse(atob(e[1]));return parseInt(t.sub||t.user_id||t.id)}catch{return null}}function CC(){const s=window.fetch;window.fetch=async(e,t)=>{const r=yo.getToken();return r&&t&&(t.headers={...t.headers,Authorization:`Bearer ${r}`}),s(e,t)}}function RC(){const[s,e]=xe.useState("login"),[t,r]=xe.useState(!1),[o,l]=xe.useState(null),[u,d]=xe.useState(!0);xe.useEffect(()=>{(async()=>{try{CC();const M=yo.getToken();if(console.log("检查本地token:",M?"存在":"不存在"),M)try{const b=AC(M);if(console.log("从token解析的用户ID:",b),b){const y=await _f.getUserInfo(b,M);console.log("获取用户信息成功:",y),l({id:y.id,username:y.username,email:y.email}),r(!0),e("home")}}catch(b){console.error("Token验证失败:",b),yo.removeToken()}}catch(M){console.error("初始化认证失败:",M),yo.removeToken()}finally{d(!1)}})()},[]);const h=async(S,M)=>{var b,y;try{d(!0),console.log("开始登录，用户名:",S);const _=await _f.login(S,M);console.log("登录API响应:",_),yo.setToken(_.access_token),console.log("Token已保存"),l({username:S,email:`${S}@example.com`}),r(!0),e("home"),sn.success("登录成功！")}catch(_){console.error("登录失败:",_),console.error("错误详情:",{message:_.message,stack:_.stack,response:_.response}),(b=_.message)!=null&&b.includes("用户名或密码错误")||(y=_.message)!=null&&y.includes("用户名不存在")?(sn.info("检测到新用户，请注册账户"),e("register")):sn.error(`登录失败: ${_.message||"请检查用户名和密码"}`)}finally{d(!1)}},f=async(S,M,b)=>{try{d(!0);const y=await _f.register(S,M,b);await h(S,b),sn.success("注册成功！")}catch(y){console.error("注册失败:",y),sn.error(y.message||"注册失败，请重试")}finally{d(!1)}},g=()=>{yo.removeToken(),r(!1),l(null),e("login"),sn.info("您已安全退出")},p=S=>{if(!t&&S!=="login"&&S!=="register"){sn.error("请先登录"),e("login");return}e(S)},x=()=>{if(u)return A.jsx("div",{className:"min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50",children:A.jsxs("div",{className:"text-center",children:[A.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"}),A.jsx("p",{className:"text-gray-600",children:"加载中..."})]})});switch(s){case"login":return A.jsx(wS,{onLogin:h,onNavigate:p});case"register":return A.jsx(ES,{onRegister:f,onNavigate:p});case"home":return A.jsx(Dg,{onNavigate:p,userName:o==null?void 0:o.username});case"consult":return A.jsx(dM,{});case"profile":return A.jsx(bM,{userName:(o==null?void 0:o.username)||"用户",userEmail:(o==null?void 0:o.email)||"user@example.com",onLogout:g,onNavigate:p});case"route":return A.jsx(xC,{onClose:()=>p("home")});case"language":return A.jsx(_C,{onNavigate:p});default:return A.jsx(Dg,{onNavigate:p,userName:o==null?void 0:o.username})}};return A.jsx(Py,{children:A.jsxs("div",{className:"h-screen w-screen overflow-hidden bg-gray-50",children:[A.jsx("div",{className:"h-full w-full",children:x()}),t&&s!=="login"&&s!=="register"&&A.jsx(Ny,{currentPage:s,onNavigate:p}),A.jsx(wC,{position:"top-center"})]})})}j_.createRoot(document.getElementById("root")).render(A.jsx(RC,{}));
