(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qa="171",Lh=0,Pc=1,Dh=2,fu=1,du=2,Dn=3,ni=0,Fe=1,Ie=2,ti=0,Ki=1,Lc=2,Dc=3,Ic=4,Ih=5,gi=100,Uh=101,Nh=102,Fh=103,Oh=104,Bh=200,kh=201,zh=202,Hh=203,Jo=204,jo=205,Vh=206,Gh=207,Wh=208,Xh=209,qh=210,Yh=211,$h=212,Zh=213,Kh=214,Qo=0,ta=1,ea=2,ir=3,na=4,ia=5,ra=6,sa=7,pu=0,Jh=1,jh=2,ei=0,Qh=1,tf=2,ef=3,mu=4,nf=5,rf=6,sf=7,gu=300,rr=301,sr=302,oa=303,aa=304,$s=306,yi=1e3,Mi=1001,ca=1002,ln=1003,of=1004,is=1005,Ue=1006,ro=1007,Nn=1008,Hn=1009,_u=1010,vu=1011,Br=1012,Ya=1013,Si=1014,Fn=1015,$r=1016,$a=1017,Za=1018,or=1020,xu=35902,Mu=1021,yu=1022,Je=1023,Su=1024,Eu=1025,Ji=1026,ar=1027,Tu=1028,Ka=1029,bu=1030,Ja=1031,ja=1033,Ds=33776,Is=33777,Us=33778,Ns=33779,la=35840,ua=35841,ha=35842,fa=35843,da=36196,pa=37492,ma=37496,ga=37808,_a=37809,va=37810,xa=37811,Ma=37812,ya=37813,Sa=37814,Ea=37815,Ta=37816,ba=37817,wa=37818,Aa=37819,Ca=37820,Ra=37821,Fs=36492,Pa=36494,La=36495,wu=36283,Da=36284,Ia=36285,Ua=36286,af=3200,cf=3201,Au=0,lf=1,Un="",Le="srgb",cr="srgb-linear",ks="linear",ne="srgb",Ci=7680,Uc=519,uf=512,hf=513,ff=514,Cu=515,df=516,pf=517,mf=518,gf=519,Nc=35044,Fc="300 es",On=2e3,zs=2001;class dr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Oc=1234567;const Lr=Math.PI/180,kr=180/Math.PI;function wi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[i&255]+Se[i>>8&255]+Se[i>>16&255]+Se[i>>24&255]).toLowerCase()}function Wt(n,t,e){return Math.max(t,Math.min(e,n))}function Qa(n,t){return(n%t+t)%t}function _f(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function vf(n,t,e){return n!==t?(e-n)/(t-n):0}function Dr(n,t,e){return(1-e)*n+e*t}function xf(n,t,e,i){return Dr(n,t,1-Math.exp(-e*i))}function Mf(n,t=1){return t-Math.abs(Qa(n,t*2)-t)}function yf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Sf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ef(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Tf(n,t){return n+Math.random()*(t-n)}function bf(n){return n*(.5-Math.random())}function wf(n){n!==void 0&&(Oc=n);let t=Oc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Af(n){return n*Lr}function Cf(n){return n*kr}function Rf(n){return(n&n-1)===0&&n!==0}function Pf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Lf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Df(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),u=o((t+i)/2),h=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Hs={DEG2RAD:Lr,RAD2DEG:kr,generateUUID:wi,clamp:Wt,euclideanModulo:Qa,mapLinear:_f,inverseLerp:vf,lerp:Dr,damp:xf,pingpong:Mf,smoothstep:yf,smootherstep:Sf,randInt:Ef,randFloat:Tf,randFloatSpread:bf,seededRandom:wf,degToRad:Af,radToDeg:Cf,isPowerOfTwo:Rf,ceilPowerOfTwo:Pf,floorPowerOfTwo:Lf,setQuaternionFromProperEuler:Df,normalize:Re,denormalize:Gi};class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Wt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,i,r,s,o,a,c,l){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],_=r[0],m=r[3],p=r[6],R=r[1],S=r[4],v=r[7],T=r[2],w=r[5],A=r[8];return s[0]=o*_+a*R+c*T,s[3]=o*m+a*S+c*w,s[6]=o*p+a*v+c*A,s[1]=l*_+u*R+h*T,s[4]=l*m+u*S+h*w,s[7]=l*p+u*v+h*A,s[2]=f*_+d*R+g*T,s[5]=f*m+d*S+g*w,s[8]=f*p+d*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,g=e*h+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(r*l-u*i)*_,t[2]=(a*i-r*o)*_,t[3]=f*_,t[4]=(u*e-r*c)*_,t[5]=(r*s-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(so.makeScale(t,e)),this}rotate(t){return this.premultiply(so.makeRotation(-t)),this}translate(t,e){return this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const so=new zt;function Ru(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function If(){const n=zr("canvas");return n.style.display="block",n}const Bc={};function Wi(n){n in Bc||(Bc[n]=!0,console.warn(n))}function Uf(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Nf(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ff(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const kc=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Of(){const n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ne&&(r.r=Bn(r.r),r.g=Bn(r.g),r.b=Bn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ne&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Un?ks:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:t,whitePoint:i,transfer:ks,toXYZ:kc,fromXYZ:zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:kc,fromXYZ:zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),n}const Jt=Of();function Bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ji(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ri;class Bf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ri===void 0&&(Ri=zr("canvas")),Ri.width=t.width,Ri.height=t.height;const i=Ri.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Bn(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bn(e[i]/255)*255):e[i]=Bn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let kf=0;class Pu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(oo(r[o].image)):s.push(oo(r[o]))}else s=oo(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function oo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zf=0;class pe extends dr{constructor(t=pe.DEFAULT_IMAGE,e=pe.DEFAULT_MAPPING,i=Mi,r=Mi,s=Ue,o=Nn,a=Je,c=Hn,l=pe.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=wi(),this.name="",this.source=new Pu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pe.DEFAULT_IMAGE=null;pe.DEFAULT_MAPPING=gu;pe.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,i=0,r=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,v=(d+1)/2,T=(p+1)/2,w=(u+f)/4,A=(h+_)/4,L=(g+m)/4;return S>v&&S>T?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=A/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=L/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=A/s,r=L/s),this.set(i,r,s,e),this}let R=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(R)<.001&&(R=1),this.x=(m-g)/R,this.y=(h-_)/R,this.z=(f-u)/R,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hf extends dr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new pe(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Pu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends Hf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Lu extends pe{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vf extends pe{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zr{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==f||l!==d||u!==g){let m=1-a;const p=c*f+l*d+u*g+h*_,R=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const T=Math.sqrt(S),w=Math.atan2(T,p*R);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}const v=a*R;if(c=c*m+f*v,l=l*m+d*v,u=u*m+g*v,h=h*m+_*v,m===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-a*d,t[e+2]=l*g+u*d+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),f=c(i/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),u=2*(a*e-s*r),h=2*(s*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ao.copy(this).projectOnVector(t),this.sub(ao)}reflect(t){return this.sub(ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Wt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ao=new F,Hc=new Zr;class Kr{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,en):en.fromBufferAttribute(s,o),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rs.copy(i.boundingBox)),rs.applyMatrix4(t.matrixWorld),this.union(rs)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),ss.subVectors(this.max,vr),Pi.subVectors(t.a,vr),Li.subVectors(t.b,vr),Di.subVectors(t.c,vr),Wn.subVectors(Li,Pi),Xn.subVectors(Di,Li),ai.subVectors(Pi,Di);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ai.y,ai.x,0];return!co(e,Pi,Li,Di,ss)||(e=[1,0,0,0,1,0,0,0,1],!co(e,Pi,Li,Di,ss))?!1:(os.crossVectors(Wn,Xn),e=[os.x,os.y,os.z],co(e,Pi,Li,Di,ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Tn=[new F,new F,new F,new F,new F,new F,new F,new F],en=new F,rs=new Kr,Pi=new F,Li=new F,Di=new F,Wn=new F,Xn=new F,ai=new F,vr=new F,ss=new F,os=new F,ci=new F;function co(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ci.fromArray(n,s);const a=r.x*Math.abs(ci.x)+r.y*Math.abs(ci.y)+r.z*Math.abs(ci.z),c=t.dot(ci),l=e.dot(ci),u=i.dot(ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Gf=new Kr,xr=new F,lo=new F;class tc{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Gf.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);const e=xr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(xr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(lo)),this.expandByPoint(xr.copy(t.center).sub(lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new F,uo=new F,as=new F,qn=new F,ho=new F,cs=new F,fo=new F;class Du{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){uo.copy(t).add(e).multiplyScalar(.5),as.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(uo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(as),a=qn.dot(this.direction),c=-qn.dot(as),l=qn.lengthSq(),u=Math.abs(1-o*o);let h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(uo).addScaledVector(as,f),d}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const i=bn.dot(this.direction),r=bn.dot(bn)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,i,r,s){ho.subVectors(e,t),cs.subVectors(i,t),fo.crossVectors(ho,cs);let o=this.direction.dot(fo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,t);const c=a*this.direction.dot(cs.crossVectors(qn,cs));if(c<0)return null;const l=a*this.direction.dot(ho.cross(qn));if(l<0||c+l>o)return null;const u=-a*qn.dot(fo);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,i,r,s,o,a,c,l,u,h,f,d,g,_,m){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,u,h,f,d,g,_,m)}set(t,e,i,r,s,o,a,c,l,u,h,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Ii.setFromMatrixColumn(t,0).length(),s=1/Ii.setFromMatrixColumn(t,1).length(),o=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=o*u,d=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,g=l*u,_=l*h;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,g=l*u,_=l*h;e[0]=f-_*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,Xf)}lookAt(t,e,i){const r=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Yn.crossVectors(i,Be),Yn.lengthSq()===0&&(Math.abs(i.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Yn.crossVectors(i,Be)),Yn.normalize(),ls.crossVectors(Be,Yn),r[0]=Yn.x,r[4]=ls.x,r[8]=Be.x,r[1]=Yn.y,r[5]=ls.y,r[9]=Be.y,r[2]=Yn.z,r[6]=ls.z,r[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],R=i[3],S=i[7],v=i[11],T=i[15],w=r[0],A=r[4],L=r[8],y=r[12],M=r[1],P=r[5],X=r[9],U=r[13],Z=r[2],$=r[6],W=r[10],j=r[14],q=r[3],ct=r[7],V=r[11],H=r[15];return s[0]=o*w+a*M+c*Z+l*q,s[4]=o*A+a*P+c*$+l*ct,s[8]=o*L+a*X+c*W+l*V,s[12]=o*y+a*U+c*j+l*H,s[1]=u*w+h*M+f*Z+d*q,s[5]=u*A+h*P+f*$+d*ct,s[9]=u*L+h*X+f*W+d*V,s[13]=u*y+h*U+f*j+d*H,s[2]=g*w+_*M+m*Z+p*q,s[6]=g*A+_*P+m*$+p*ct,s[10]=g*L+_*X+m*W+p*V,s[14]=g*y+_*U+m*j+p*H,s[3]=R*w+S*M+v*Z+T*q,s[7]=R*A+S*P+v*$+T*ct,s[11]=R*L+S*X+v*W+T*V,s[15]=R*y+S*U+v*j+T*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*c*h-r*l*h-s*a*f+i*l*f+r*a*d-i*c*d)+_*(+e*c*d-e*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+m*(+e*l*h-e*a*d-s*o*h+i*o*d+s*a*u-i*l*u)+p*(-r*a*u-e*c*h+e*a*f+r*o*h-i*o*f+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],R=h*m*l-_*f*l+_*c*d-a*m*d-h*c*p+a*f*p,S=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,v=u*_*l-g*h*l+g*a*d-o*_*d-u*a*p+o*h*p,T=g*h*c-u*_*c-g*a*f+o*_*f+u*a*m-o*h*m,w=e*R+i*S+r*v+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=R*A,t[1]=(_*f*s-h*m*s-_*r*d+i*m*d+h*r*p-i*f*p)*A,t[2]=(a*m*s-_*c*s+_*r*l-i*m*l-a*r*p+i*c*p)*A,t[3]=(h*c*s-a*f*s-h*r*l+i*f*l+a*r*d-i*c*d)*A,t[4]=S*A,t[5]=(u*m*s-g*f*s+g*r*d-e*m*d-u*r*p+e*f*p)*A,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*A,t[7]=(o*f*s-u*c*s+u*r*l-e*f*l-o*r*d+e*c*d)*A,t[8]=v*A,t[9]=(g*h*s-u*_*s-g*i*d+e*_*d+u*i*p-e*h*p)*A,t[10]=(o*_*s-g*a*s+g*i*l-e*_*l-o*i*p+e*a*p)*A,t[11]=(u*a*s-o*h*s-u*i*l+e*h*l+o*i*d-e*a*d)*A,t[12]=T*A,t[13]=(u*_*r-g*h*r+g*i*f-e*_*f-u*i*m+e*h*m)*A,t[14]=(g*a*r-o*_*r-g*i*c+e*_*c+o*i*m-e*a*m)*A,t[15]=(o*h*r-u*a*r+u*i*c-e*h*c-o*i*f+e*a*f)*A,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,g=s*h,_=o*u,m=o*h,p=a*h,R=c*l,S=c*u,v=c*h,T=i.x,w=i.y,A=i.z;return r[0]=(1-(_+p))*T,r[1]=(d+v)*T,r[2]=(g-S)*T,r[3]=0,r[4]=(d-v)*w,r[5]=(1-(f+p))*w,r[6]=(m+R)*w,r[7]=0,r[8]=(g+S)*A,r[9]=(m-R)*A,r[10]=(1-(f+_))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Ii.set(r[0],r[1],r[2]).length();const o=Ii.set(r[4],r[5],r[6]).length(),a=Ii.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],nn.copy(this);const l=1/s,u=1/o,h=1/a;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=u,nn.elements[5]*=u,nn.elements[6]*=u,nn.elements[8]*=h,nn.elements[9]*=h,nn.elements[10]*=h,e.setFromRotationMatrix(nn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=On){const c=this.elements,l=2*s/(e-t),u=2*s/(i-r),h=(e+t)/(e-t),f=(i+r)/(i-r);let d,g;if(a===On)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===zs)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=On){const c=this.elements,l=1/(e-t),u=1/(i-r),h=1/(o-s),f=(e+t)*l,d=(i+r)*u;let g,_;if(a===On)g=(o+s)*h,_=-2*h;else if(a===zs)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ii=new F,nn=new ae,Wf=new F(0,0,0),Xf=new F(1,1,1),Yn=new F,ls=new F,Be=new F,Vc=new ae,Gc=new Zr;class Mn{constructor(t=0,e=0,i=0,r=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class ec{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qf=0;const Wc=new F,Ui=new Zr,wn=new ae,us=new F,Mr=new F,Yf=new F,$f=new Zr,Xc=new F(1,0,0),qc=new F(0,1,0),Yc=new F(0,0,1),$c={type:"added"},Zf={type:"removed"},Ni={type:"childadded",child:null},po={type:"childremoved",child:null};class Me extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new F,e=new Mn,i=new Zr,r=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new zt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(Xc,t)}rotateY(t){return this.rotateOnAxis(qc,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return Wc.copy(t).applyQuaternion(this.quaternion),this.position.add(Wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xc,t)}translateY(t){return this.translateOnAxis(qc,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?us.copy(t):us.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Mr,us,this.up):wn.lookAt(us,Mr,this.up),this.quaternion.setFromRotationMatrix(wn),r&&(wn.extractRotation(r.matrixWorld),Ui.setFromRotationMatrix(wn),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zf),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Yf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,$f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Me.DEFAULT_UP=new F(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new F,An=new F,mo=new F,Cn=new F,Fi=new F,Oi=new F,Zc=new F,go=new F,_o=new F,vo=new F,xo=new ie,Mo=new ie,yo=new ie;class cn{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),rn.subVectors(t,e),r.cross(rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){rn.subVectors(r,e),An.subVectors(i,e),mo.subVectors(t,e);const o=rn.dot(rn),a=rn.dot(An),c=rn.dot(mo),l=An.dot(An),u=An.dot(mo),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Cn.x),c.addScaledVector(o,Cn.y),c.addScaledVector(a,Cn.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return xo.setScalar(0),Mo.setScalar(0),yo.setScalar(0),xo.fromBufferAttribute(t,e),Mo.fromBufferAttribute(t,i),yo.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(xo,s.x),o.addScaledVector(Mo,s.y),o.addScaledVector(yo,s.z),o}static isFrontFacing(t,e,i,r){return rn.subVectors(i,e),An.subVectors(t,e),rn.cross(An).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),rn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return cn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;Fi.subVectors(r,i),Oi.subVectors(s,i),go.subVectors(t,i);const c=Fi.dot(go),l=Oi.dot(go);if(c<=0&&l<=0)return e.copy(i);_o.subVectors(t,r);const u=Fi.dot(_o),h=Oi.dot(_o);if(u>=0&&h<=u)return e.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Fi,o);vo.subVectors(t,s);const d=Fi.dot(vo),g=Oi.dot(vo);if(g>=0&&d<=g)return e.copy(s);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Oi,a);const m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Zc.subVectors(s,r),a=(h-u)/(h-u+(d-g)),e.copy(r).addScaledVector(Zc,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Fi,o).addScaledVector(Oi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},hs={h:0,s:0,l:0};function So(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class qt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=Jt.workingColorSpace){if(t=Qa(t,1),e=Wt(e,0,1),i=Wt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=So(o,s,t+1/3),this.g=So(o,s,t),this.b=So(o,s,t-1/3)}return Jt.toWorkingColorSpace(this,r),this}setStyle(t,e=Le){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const i=Iu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Jt.fromWorkingColorSpace(Ee.copy(this),t),Math.round(Wt(Ee.r*255,0,255))*65536+Math.round(Wt(Ee.g*255,0,255))*256+Math.round(Wt(Ee.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Ee.copy(this),e);const i=Ee.r,r=Ee.g,s=Ee.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Le){Jt.fromWorkingColorSpace(Ee.copy(this),t);const e=Ee.r,i=Ee.g,r=Ee.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(hs);const i=Dr($n.h,hs.h,e),r=Dr($n.s,hs.s,e),s=Dr($n.l,hs.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ee=new qt;qt.NAMES=Iu;let Kf=0;class Jr extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Ki,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=jo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(i.blending=this.blending),this.side!==ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jo&&(i.blendSrc=this.blendSrc),this.blendDst!==jo&&(i.blendDst=this.blendDst),this.blendEquation!==gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class kn extends Jr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const de=new F,fs=new vt;class vn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nc,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fs.fromBufferAttribute(this,e),fs.applyMatrix3(t),this.setXY(e,fs.x,fs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),r=Re(r,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nc&&(t.usage=this.usage),t}}class Uu extends vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Nu extends vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class je extends vn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Jf=0;const Ye=new ae,Eo=new Me,Bi=new F,ke=new Kr,yr=new Kr,_e=new F;class Vn extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ru(t)?Nu:Uu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,i){return Ye.makeTranslation(t,e,i),this.applyMatrix4(Ye),this}scale(t,e,i){return Ye.makeScale(t,e,i),this.applyMatrix4(Ye),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];ke.setFromBufferAttribute(s),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(_e.addVectors(ke.min,yr.min),ke.expandByPoint(_e),_e.addVectors(ke.max,yr.max),ke.expandByPoint(_e)):(ke.expandByPoint(yr.min),ke.expandByPoint(yr.max))}ke.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)_e.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(_e));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)_e.fromBufferAttribute(a,l),c&&(Bi.fromBufferAttribute(t,l),_e.add(Bi)),r=Math.max(r,i.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new F,c[L]=new F;const l=new F,u=new F,h=new F,f=new vt,d=new vt,g=new vt,_=new F,m=new F;function p(L,y,M){l.fromBufferAttribute(i,L),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,M),f.fromBufferAttribute(s,L),d.fromBufferAttribute(s,y),g.fromBufferAttribute(s,M),u.sub(l),h.sub(l),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),a[L].add(_),a[y].add(_),a[M].add(_),c[L].add(m),c[y].add(m),c[M].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let L=0,y=R.length;L<y;++L){const M=R[L],P=M.start,X=M.count;for(let U=P,Z=P+X;U<Z;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const S=new F,v=new F,T=new F,w=new F;function A(L){T.fromBufferAttribute(r,L),w.copy(T);const y=a[L];S.copy(y),S.sub(T.multiplyScalar(T.dot(y))).normalize(),v.crossVectors(w,y);const P=v.dot(c[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,P)}for(let L=0,y=R.length;L<y;++L){const M=R[L],P=M.start,X=M.count;for(let U=P,Z=P+X;U<Z;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,u=new F,h=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new vn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Vn,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kc=new ae,li=new Du,ds=new tc,Jc=new F,ps=new F,ms=new F,gs=new F,To=new F,_s=new F,jc=new F,vs=new F;class te extends Me{constructor(t=new Vn,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){_s.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(To.fromBufferAttribute(h,t),o?_s.addScaledVector(To,u):_s.addScaledVector(To.sub(e),u))}e.add(_s)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ds.copy(i.boundingSphere),ds.applyMatrix4(s),li.copy(t.ray).recast(t.near),!(ds.containsPoint(li.origin)===!1&&(li.intersectSphere(ds,Jc)===null||li.origin.distanceToSquared(Jc)>(t.far-t.near)**2))&&(Kc.copy(s).invert(),li.copy(t.ray).applyMatrix4(Kc),!(i.boundingBox!==null&&li.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],R=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=R,T=S;v<T;v+=3){const w=a.getX(v),A=a.getX(v+1),L=a.getX(v+2);r=xs(this,p,t,i,l,u,h,w,A,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const R=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);r=xs(this,o,t,i,l,u,h,R,S,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],R=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=R,T=S;v<T;v+=3){const w=v,A=v+1,L=v+2;r=xs(this,p,t,i,l,u,h,w,A,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const R=m,S=m+1,v=m+2;r=xs(this,o,t,i,l,u,h,R,S,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function jf(n,t,e,i,r,s,o,a){let c;if(t.side===Fe?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===ni,a),c===null)return null;vs.copy(a),vs.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(vs);return l<e.near||l>e.far?null:{distance:l,point:vs.clone(),object:n}}function xs(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,ps),n.getVertexPosition(c,ms),n.getVertexPosition(l,gs);const u=jf(n,t,e,i,ps,ms,gs,jc);if(u){const h=new F;cn.getBarycoord(jc,ps,ms,gs,h),r&&(u.uv=cn.getInterpolatedAttribute(r,a,c,l,h,new vt)),s&&(u.uv1=cn.getInterpolatedAttribute(s,a,c,l,h,new vt)),o&&(u.normal=cn.getInterpolatedAttribute(o,a,c,l,h,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new F,materialIndex:0};cn.getNormal(ps,ms,gs,f.normal),u.face=f,u.barycoord=h}return u}class un extends Vn{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(h,2));function g(_,m,p,R,S,v,T,w,A,L,y){const M=v/A,P=T/L,X=v/2,U=T/2,Z=w/2,$=A+1,W=L+1;let j=0,q=0;const ct=new F;for(let V=0;V<W;V++){const H=V*P-U;for(let N=0;N<$;N++){const B=N*M-X;ct[_]=B*R,ct[m]=H*S,ct[p]=Z,l.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[p]=w>0?1:-1,u.push(ct.x,ct.y,ct.z),h.push(N/A),h.push(1-V/L),j+=1}}for(let V=0;V<L;V++)for(let H=0;H<A;H++){const N=f+H+$*V,B=f+H+$*(V+1),D=f+(H+1)+$*(V+1),k=f+(H+1)+$*V;c.push(N,B,k),c.push(B,D,k),q+=6}a.addGroup(d,q,y),d+=q,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function lr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Pe(n){const t={};for(let e=0;e<n.length;e++){const i=lr(n[e]);for(const r in i)t[r]=i[r]}return t}function Qf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Fu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const td={clone:lr,merge:Pe};var ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends Jr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ou extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new F,Qc=new vt,tl=new vt;class He extends Ou{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,tl),e.subVectors(tl,Qc)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Lr*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ki=-90,zi=1;class id extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new He(ki,zi,t,e);r.layers=this.layers,this.add(r);const s=new He(ki,zi,t,e);s.layers=this.layers,this.add(s);const o=new He(ki,zi,t,e);o.layers=this.layers,this.add(o);const a=new He(ki,zi,t,e);a.layers=this.layers,this.add(a);const c=new He(ki,zi,t,e);c.layers=this.layers,this.add(c);const l=new He(ki,zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===On)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bu extends pe{constructor(t,e,i,r,s,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:rr,super(t,e,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rd extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Bu(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ue}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new un(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fe,blending:ti});s.uniforms.tEquirect.value=e;const o=new te(r,s),a=e.minFilter;return e.minFilter===Nn&&(e.minFilter=Ue),new id(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class nc{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=i}clone(){return new nc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ku extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const bo=new F,sd=new F,od=new zt;class jn{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=bo.subVectors(i,e).cross(sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(bo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||od.getNormalMatrix(t),r=this.coplanarPoint(bo).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new tc,Ms=new F;class ic{constructor(t=new jn,e=new jn,i=new jn,r=new jn,s=new jn,o=new jn){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=On){const i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],_=r[10],m=r[11],p=r[12],R=r[13],S=r[14],v=r[15];if(i[0].setComponents(c-s,f-l,m-d,v-p).normalize(),i[1].setComponents(c+s,f+l,m+d,v+p).normalize(),i[2].setComponents(c+o,f+u,m+g,v+R).normalize(),i[3].setComponents(c-o,f-u,m-g,v-R).normalize(),i[4].setComponents(c-a,f-h,m-_,v-S).normalize(),e===On)i[5].setComponents(c+a,f+h,m+_,v+S).normalize();else if(e===zs)i[5].setComponents(a,h,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(Ms.x=r.normal.x>0?t.max.x:t.min.x,Ms.y=r.normal.y>0?t.max.y:t.min.y,Ms.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ms)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class we extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ad extends pe{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zu extends pe{constructor(t,e,i,r,s,o,a,c,l,u=Ji){if(u!==Ji&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ji&&(i=Si),i===void 0&&u===ar&&(i=or),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new vt:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new F,r=[],s=[],o=[],a=new F,c=new ae;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Wt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Wt(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class rc extends Sn{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new vt){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class cd extends rc{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sc(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const ys=new F,wo=new sc,Ao=new sc,Co=new sc;class ld extends Sn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new F){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(ys.subVectors(r[0],r[1]).add(r[0]),l=ys);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ys.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ys),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),wo.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,_,m),Ao.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,_,m),Co.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(wo.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Ao.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Co.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(wo.calc(c),Ao.calc(c),Co.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new F().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function el(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function ud(n,t){const e=1-n;return e*e*t}function hd(n,t){return 2*(1-n)*n*t}function fd(n,t){return n*n*t}function Ir(n,t,e,i){return ud(n,t)+hd(n,e)+fd(n,i)}function dd(n,t){const e=1-n;return e*e*e*t}function pd(n,t){const e=1-n;return 3*e*e*n*t}function md(n,t){return 3*(1-n)*n*n*t}function gd(n,t){return n*n*n*t}function Ur(n,t,e,i,r){return dd(n,t)+pd(n,e)+md(n,i)+gd(n,r)}class Hu extends Sn{constructor(t=new vt,e=new vt,i=new vt,r=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new vt){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ur(t,r.x,s.x,o.x,a.x),Ur(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _d extends Sn{constructor(t=new F,e=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new F){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ur(t,r.x,s.x,o.x,a.x),Ur(t,r.y,s.y,o.y,a.y),Ur(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vu extends Sn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vd extends Sn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gu extends Sn{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ir(t,r.x,s.x,o.x),Ir(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xd extends Sn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ir(t,r.x,s.x,o.x),Ir(t,r.y,s.y,o.y),Ir(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wu extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(el(a,c.x,l.x,u.x,h.x),el(a,c.y,l.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new vt().fromArray(r))}return this}}var Na=Object.freeze({__proto__:null,ArcCurve:cd,CatmullRomCurve3:ld,CubicBezierCurve:Hu,CubicBezierCurve3:_d,EllipseCurve:rc,LineCurve:Vu,LineCurve3:vd,QuadraticBezierCurve:Gu,QuadraticBezierCurve3:xd,SplineCurve:Wu});class Md extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new Na[r.type]().fromJSON(r))}return this}}class nl extends Md{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Vu(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new Gu(this.currentPoint.clone(),new vt(t,e),new vt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new Hu(this.currentPoint.clone(),new vt(t,e),new vt(i,r),new vt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Wu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,r,s,o,a,c),this}absellipse(t,e,i,r,s,o,a,c){const l=new rc(t,e,i,r,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class oc extends Vn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new F,u=new vt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=i+h/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Zs extends nl{constructor(t){super(t),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new nl().fromJSON(r))}return this}}const yd={triangulate:function(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=Xu(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,h,f,d;if(i&&(s=wd(n,t,s,e)),n.length>80*e){a=l=n[0],c=u=n[1];for(let g=e;g<r;g+=e)h=n[g],f=n[g+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return Hr(s,o,e,a,c,d,0),o}};function Xu(n,t,e,i,r){let s,o;if(r===Od(n,t,e,i)>0)for(s=t;s<e;s+=i)o=il(s,n[s],n[s+1],o);else for(s=e-i;s>=t;s-=i)o=il(s,n[s],n[s+1],o);return o&&Ks(o,o.next)&&(Gr(o),o=o.next),o}function Ei(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ks(e,e.next)||le(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Hr(n,t,e,i,r,s,o){if(!n)return;!o&&s&&Ld(n,i,r,s);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,s?Ed(n,i,r,s):Sd(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Gr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Td(Ei(n),t,e),Hr(n,t,e,i,r,s,2)):o===2&&bd(n,t,e,i,r,s):Hr(Ei(n),t,e,i,r,s,1);break}}}function Sd(n){const t=n.prev,e=n,i=n.next;if(le(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=r<s?r<o?r:o:s<o?s:o,h=a<c?a<l?a:l:c<l?c:l,f=r>s?r>o?r:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&qi(r,a,s,c,o,l,g.x,g.y)&&le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ed(n,t,e,i){const r=n.prev,s=n,o=n.next;if(le(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,_=a>c?a>l?a:l:c>l?c:l,m=u>h?u>f?u:f:h>f?h:f,p=Fa(d,g,t,e,i),R=Fa(_,m,t,e,i);let S=n.prevZ,v=n.nextZ;for(;S&&S.z>=p&&v&&v.z<=R;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&qi(a,u,c,h,l,f,S.x,S.y)&&le(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&qi(a,u,c,h,l,f,v.x,v.y)&&le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&qi(a,u,c,h,l,f,S.x,S.y)&&le(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=R;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&qi(a,u,c,h,l,f,v.x,v.y)&&le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Td(n,t,e){let i=n;do{const r=i.prev,s=i.next.next;!Ks(r,s)&&qu(r,i,i.next,s)&&Vr(r,s)&&Vr(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),Gr(i),Gr(i.next),i=n=s),i=i.next}while(i!==n);return Ei(i)}function bd(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ud(o,a)){let c=Yu(o,a);o=Ei(o,o.next),c=Ei(c,c.next),Hr(o,t,e,i,r,s,0),Hr(c,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function wd(n,t,e,i){const r=[];let s,o,a,c,l;for(s=0,o=t.length;s<o;s++)a=t[s]*i,c=s<o-1?t[s+1]*i:n.length,l=Xu(n,a,c,i,!1),l===l.next&&(l.steiner=!0),r.push(Id(l));for(r.sort(Ad),s=0;s<r.length;s++)e=Cd(r[s],e);return e}function Ad(n,t){return n.x-t.x}function Cd(n,t){const e=Rd(n,t);if(!e)return t;const i=Yu(e,n);return Ei(i,i.next),Ei(e,e.next)}function Rd(n,t){let e=t,i=-1/0,r;const s=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,r=e.x<e.next.x?e:e.next,f===s))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let u=1/0,h;e=r;do s>=e.x&&e.x>=c&&s!==e.x&&qi(o<l?s:i,o,c,l,o<l?i:s,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(s-e.x),Vr(e,n)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&Pd(r,e)))&&(r=e,u=h)),e=e.next;while(e!==a);return r}function Pd(n,t){return le(n.prev,n,t.prev)<0&&le(t.next,n,n.next)<0}function Ld(n,t,e,i){let r=n;do r.z===0&&(r.z=Fa(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Dd(r)}function Dd(n){let t,e,i,r,s,o,a,c,l=1;do{for(e=n,n=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,a--):(r=i,i=i.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,l*=2}while(o>1);return n}function Fa(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Id(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function qi(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Ud(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Nd(n,t)&&(Vr(n,t)&&Vr(t,n)&&Fd(n,t)&&(le(n.prev,n,t.prev)||le(n,t.prev,t))||Ks(n,t)&&le(n.prev,n,n.next)>0&&le(t.prev,t,t.next)>0)}function le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ks(n,t){return n.x===t.x&&n.y===t.y}function qu(n,t,e,i){const r=Es(le(n,t,e)),s=Es(le(n,t,i)),o=Es(le(e,i,n)),a=Es(le(e,i,t));return!!(r!==s&&o!==a||r===0&&Ss(n,e,t)||s===0&&Ss(n,i,t)||o===0&&Ss(e,n,i)||a===0&&Ss(e,t,i))}function Ss(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Es(n){return n>0?1:n<0?-1:0}function Nd(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&qu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Vr(n,t){return le(n.prev,n,n.next)<0?le(n,t,n.next)>=0&&le(n,n.prev,t)>=0:le(n,t,n.prev)<0||le(n,n.next,t)<0}function Fd(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Yu(n,t){const e=new Oa(n.i,n.x,n.y),i=new Oa(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function il(n,t,e,i){const r=new Oa(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Gr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oa(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Od(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Nr{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return Nr.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];rl(t),sl(i,t);let o=t.length;e.forEach(rl);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,sl(i,e[c]);const a=yd.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function rl(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function sl(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class jr extends Vn{constructor(t=new Zs([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new je(r,3)),this.setAttribute("uv",new je(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:Bd;let S,v=!1,T,w,A,L;p&&(S=p.getSpacedPoints(u),v=!0,f=!1,T=p.computeFrenetFrames(u,!1),w=new F,A=new F,L=new F),f||(m=0,d=0,g=0,_=0);const y=a.extractPoints(l);let M=y.shape;const P=y.holes;if(!Nr.isClockWise(M)){M=M.reverse();for(let Y=0,rt=P.length;Y<rt;Y++){const b=P[Y];Nr.isClockWise(b)&&(P[Y]=b.reverse())}}const U=Nr.triangulateShape(M,P),Z=M;for(let Y=0,rt=P.length;Y<rt;Y++){const b=P[Y];M=M.concat(b)}function $(Y,rt,b){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(rt,b)}const W=M.length,j=U.length;function q(Y,rt,b){let mt,ot,_t;const dt=Y.x-rt.x,Dt=Y.y-rt.y,St=b.x-Y.x,C=b.y-Y.y,x=dt*dt+Dt*Dt,I=dt*C-Dt*St;if(Math.abs(I)>Number.EPSILON){const Q=Math.sqrt(x),nt=Math.sqrt(St*St+C*C),et=rt.x-Dt/Q,Et=rt.y+dt/Q,gt=b.x-C/nt,yt=b.y+St/nt,Ht=((gt-et)*C-(yt-Et)*St)/(dt*C-Dt*St);mt=et+dt*Ht-Y.x,ot=Et+Dt*Ht-Y.y;const ht=mt*mt+ot*ot;if(ht<=2)return new vt(mt,ot);_t=Math.sqrt(ht/2)}else{let Q=!1;dt>Number.EPSILON?St>Number.EPSILON&&(Q=!0):dt<-Number.EPSILON?St<-Number.EPSILON&&(Q=!0):Math.sign(Dt)===Math.sign(C)&&(Q=!0),Q?(mt=-Dt,ot=dt,_t=Math.sqrt(x)):(mt=dt,ot=Dt,_t=Math.sqrt(x/2))}return new vt(mt/_t,ot/_t)}const ct=[];for(let Y=0,rt=Z.length,b=rt-1,mt=Y+1;Y<rt;Y++,b++,mt++)b===rt&&(b=0),mt===rt&&(mt=0),ct[Y]=q(Z[Y],Z[b],Z[mt]);const V=[];let H,N=ct.concat();for(let Y=0,rt=P.length;Y<rt;Y++){const b=P[Y];H=[];for(let mt=0,ot=b.length,_t=ot-1,dt=mt+1;mt<ot;mt++,_t++,dt++)_t===ot&&(_t=0),dt===ot&&(dt=0),H[mt]=q(b[mt],b[_t],b[dt]);V.push(H),N=N.concat(H)}for(let Y=0;Y<m;Y++){const rt=Y/m,b=d*Math.cos(rt*Math.PI/2),mt=g*Math.sin(rt*Math.PI/2)+_;for(let ot=0,_t=Z.length;ot<_t;ot++){const dt=$(Z[ot],ct[ot],mt);st(dt.x,dt.y,-b)}for(let ot=0,_t=P.length;ot<_t;ot++){const dt=P[ot];H=V[ot];for(let Dt=0,St=dt.length;Dt<St;Dt++){const C=$(dt[Dt],H[Dt],mt);st(C.x,C.y,-b)}}}const B=g+_;for(let Y=0;Y<W;Y++){const rt=f?$(M[Y],N[Y],B):M[Y];v?(A.copy(T.normals[0]).multiplyScalar(rt.x),w.copy(T.binormals[0]).multiplyScalar(rt.y),L.copy(S[0]).add(A).add(w),st(L.x,L.y,L.z)):st(rt.x,rt.y,0)}for(let Y=1;Y<=u;Y++)for(let rt=0;rt<W;rt++){const b=f?$(M[rt],N[rt],B):M[rt];v?(A.copy(T.normals[Y]).multiplyScalar(b.x),w.copy(T.binormals[Y]).multiplyScalar(b.y),L.copy(S[Y]).add(A).add(w),st(L.x,L.y,L.z)):st(b.x,b.y,h/u*Y)}for(let Y=m-1;Y>=0;Y--){const rt=Y/m,b=d*Math.cos(rt*Math.PI/2),mt=g*Math.sin(rt*Math.PI/2)+_;for(let ot=0,_t=Z.length;ot<_t;ot++){const dt=$(Z[ot],ct[ot],mt);st(dt.x,dt.y,h+b)}for(let ot=0,_t=P.length;ot<_t;ot++){const dt=P[ot];H=V[ot];for(let Dt=0,St=dt.length;Dt<St;Dt++){const C=$(dt[Dt],H[Dt],mt);v?st(C.x,C.y+S[u-1].y,S[u-1].x+b):st(C.x,C.y,h+b)}}}D(),k();function D(){const Y=r.length/3;if(f){let rt=0,b=W*rt;for(let mt=0;mt<j;mt++){const ot=U[mt];ut(ot[2]+b,ot[1]+b,ot[0]+b)}rt=u+m*2,b=W*rt;for(let mt=0;mt<j;mt++){const ot=U[mt];ut(ot[0]+b,ot[1]+b,ot[2]+b)}}else{for(let rt=0;rt<j;rt++){const b=U[rt];ut(b[2],b[1],b[0])}for(let rt=0;rt<j;rt++){const b=U[rt];ut(b[0]+W*u,b[1]+W*u,b[2]+W*u)}}i.addGroup(Y,r.length/3-Y,0)}function k(){const Y=r.length/3;let rt=0;tt(Z,rt),rt+=Z.length;for(let b=0,mt=P.length;b<mt;b++){const ot=P[b];tt(ot,rt),rt+=ot.length}i.addGroup(Y,r.length/3-Y,1)}function tt(Y,rt){let b=Y.length;for(;--b>=0;){const mt=b;let ot=b-1;ot<0&&(ot=Y.length-1);for(let _t=0,dt=u+m*2;_t<dt;_t++){const Dt=W*_t,St=W*(_t+1),C=rt+mt+Dt,x=rt+ot+Dt,I=rt+ot+St,Q=rt+mt+St;pt(C,x,I,Q)}}}function st(Y,rt,b){c.push(Y),c.push(rt),c.push(b)}function ut(Y,rt,b){xt(Y),xt(rt),xt(b);const mt=r.length/3,ot=R.generateTopUV(i,r,mt-3,mt-2,mt-1);at(ot[0]),at(ot[1]),at(ot[2])}function pt(Y,rt,b,mt){xt(Y),xt(rt),xt(mt),xt(rt),xt(b),xt(mt);const ot=r.length/3,_t=R.generateSideWallUV(i,r,ot-6,ot-3,ot-2,ot-1);at(_t[0]),at(_t[1]),at(_t[3]),at(_t[1]),at(_t[2]),at(_t[3])}function xt(Y){r.push(c[Y*3+0]),r.push(c[Y*3+1]),r.push(c[Y*3+2])}function at(Y){s.push(Y.x),s.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return kd(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Na[r.type]().fromJSON(r)),new jr(i,t.options)}}const Bd={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[r*3],u=t[r*3+1];return[new vt(s,o),new vt(a,c),new vt(l,u)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new vt(o,1-c),new vt(l,1-h),new vt(f,1-g),new vt(_,1-p)]:[new vt(a,1-c),new vt(u,1-h),new vt(d,1-g),new vt(m,1-p)]}};function kd(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ve extends Vn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=t/a,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const R=p*f-o;for(let S=0;S<l;S++){const v=S*h-s;g.push(v,-R,0),_.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let R=0;R<a;R++){const S=R+l*p,v=R+l*(p+1),T=R+1+l*(p+1),w=R+1+l*p;d.push(S,v,w),d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.widthSegments,t.heightSegments)}}class pn extends Jr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zd extends Jr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hd extends Jr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ol={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Vd{constructor(t,e,i){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}}const Gd=new Vd;class ac{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ac.DEFAULT_MATERIAL_NAME="__DEFAULT";class Wd extends ac{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=ol.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=zr("img");function c(){u(),ol.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(h){u(),r&&r(h),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class al extends ac{constructor(t){super(t)}load(t,e,i,r){const s=new pe,o=new Wd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class cc extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xd extends cc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ro=new ae,cl=new F,ll=new F;class $u{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ic,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;cl.setFromMatrixPosition(t.matrixWorld),e.position.copy(cl),ll.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ll),e.updateMatrixWorld(),Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ul=new ae,Sr=new F,Po=new F;class qd extends $u{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Sr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Sr),Po.copy(i.position),Po.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Po),i.updateMatrixWorld(),r.makeTranslation(-Sr.x,-Sr.y,-Sr.z),ul.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ul)}}class Yd extends cc{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new qd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class lc extends Ou{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $d extends $u{constructor(){super(new lc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hl extends cc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new $d}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Zd extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Kd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=fl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function fl(){return performance.now()}const dl=new ae;class Jd{constructor(t,e,i=0,r=1/0){this.ray=new Du(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new ec,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return dl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dl),this}intersectObject(t,e=!0,i=[]){return Ba(t,this,i,e),i.sort(pl),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Ba(t[r],this,i,e);return i.sort(pl),i}}function pl(n,t){return n.distance-t.distance}function Ba(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Ba(s[o],t,e,!0)}}function ml(n,t,e,i){const r=jd(i);switch(e){case Mu:return n*t;case Su:return n*t;case Eu:return n*t*2;case Tu:return n*t/r.components*r.byteLength;case Ka:return n*t/r.components*r.byteLength;case bu:return n*t*2/r.components*r.byteLength;case Ja:return n*t*2/r.components*r.byteLength;case yu:return n*t*3/r.components*r.byteLength;case Je:return n*t*4/r.components*r.byteLength;case ja:return n*t*4/r.components*r.byteLength;case Ds:case Is:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Us:case Ns:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ua:case fa:return Math.max(n,16)*Math.max(t,8)/4;case la:case ha:return Math.max(n,8)*Math.max(t,8)/2;case da:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case va:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ya:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ba:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fs:case Pa:case La:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wu:case Da:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ia:case Ua:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jd(n){switch(n){case Hn:case _u:return{byteLength:1,components:1};case Br:case vu:case $r:return{byteLength:2,components:1};case $a:case Za:return{byteLength:2,components:4};case Si:case Ya:case Fn:return{byteLength:4,components:1};case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zu(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Qd(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const _=h[d];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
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
#endif`,pp=`#ifdef USE_BUMPMAP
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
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
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
#endif`,qp=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,jp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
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
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bm=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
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
}`,o0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,a0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`uniform float scale;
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
}`,f0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,x0=`#define NORMAL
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
}`,M0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,y0=`#define PHONG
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
}`,S0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,E0=`#define STANDARD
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
}`,T0=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,b0=`#define TOON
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
}`,w0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,A0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,P0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,L0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:tp,alphahash_pars_fragment:ep,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:rp,alphatest_pars_fragment:sp,aomap_fragment:op,aomap_pars_fragment:ap,batching_pars_vertex:cp,batching_vertex:lp,begin_vertex:up,beginnormal_vertex:hp,bsdfs:fp,iridescence_fragment:dp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:vp,color_fragment:xp,color_pars_fragment:Mp,color_pars_vertex:yp,color_vertex:Sp,common:Ep,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:bp,displacementmap_pars_vertex:wp,displacementmap_vertex:Ap,emissivemap_fragment:Cp,emissivemap_pars_fragment:Rp,colorspace_fragment:Pp,colorspace_pars_fragment:Lp,envmap_fragment:Dp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Up,envmap_pars_vertex:Np,envmap_physical_pars_fragment:qp,envmap_vertex:Fp,fog_vertex:Op,fog_pars_vertex:Bp,fog_fragment:kp,fog_pars_fragment:zp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Xp,lights_toon_fragment:Yp,lights_toon_pars_fragment:$p,lights_phong_fragment:Zp,lights_phong_pars_fragment:Kp,lights_physical_fragment:Jp,lights_physical_pars_fragment:jp,lights_fragment_begin:Qp,lights_fragment_maps:tm,lights_fragment_end:em,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:sm,map_fragment:om,map_pars_fragment:am,map_particle_fragment:cm,map_particle_pars_fragment:lm,metalnessmap_fragment:um,metalnessmap_pars_fragment:hm,morphinstance_vertex:fm,morphcolor_vertex:dm,morphnormal_vertex:pm,morphtarget_pars_vertex:mm,morphtarget_vertex:gm,normal_fragment_begin:_m,normal_fragment_maps:vm,normal_pars_fragment:xm,normal_pars_vertex:Mm,normal_vertex:ym,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:wm,opaque_fragment:Am,packing:Cm,premultiplied_alpha_fragment:Rm,project_vertex:Pm,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:km,skinning_pars_vertex:zm,skinning_vertex:Hm,skinnormal_vertex:Vm,specularmap_fragment:Gm,specularmap_pars_fragment:Wm,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:Ym,transmission_pars_fragment:$m,uv_pars_fragment:Zm,uv_pars_vertex:Km,uv_vertex:Jm,worldpos_vertex:jm,background_vert:Qm,background_frag:t0,backgroundCube_vert:e0,backgroundCube_frag:n0,cube_vert:i0,cube_frag:r0,depth_vert:s0,depth_frag:o0,distanceRGBA_vert:a0,distanceRGBA_frag:c0,equirect_vert:l0,equirect_frag:u0,linedashed_vert:h0,linedashed_frag:f0,meshbasic_vert:d0,meshbasic_frag:p0,meshlambert_vert:m0,meshlambert_frag:g0,meshmatcap_vert:_0,meshmatcap_frag:v0,meshnormal_vert:x0,meshnormal_frag:M0,meshphong_vert:y0,meshphong_frag:S0,meshphysical_vert:E0,meshphysical_frag:T0,meshtoon_vert:b0,meshtoon_frag:w0,points_vert:A0,points_frag:C0,shadow_vert:R0,shadow_frag:P0,sprite_vert:L0,sprite_frag:D0},Mt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},mn={basic:{uniforms:Pe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Pe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Pe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Pe([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Pe([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Pe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Pe([Mt.points,Mt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Pe([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Pe([Mt.common,Mt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Pe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Pe([Mt.sprite,Mt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Pe([Mt.common,Mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Pe([Mt.lights,Mt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};mn.physical={uniforms:Pe([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const Ts={r:0,b:0,g:0},hi=new Mn,I0=new ae;function U0(n,t,e,i,r,s,o){const a=new qt(0);let c=s===!0?0:1,l,u,h=null,f=0,d=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:t).get(v)),v}function _(S){let v=!1;const T=g(S);T===null?p(a,c):T&&T.isColor&&(p(T,1),v=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===$s)?(u===void 0&&(u=new te(new un(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:lr(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),hi.copy(v.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(I0.makeRotationFromEuler(hi)),u.material.toneMapped=Jt.getTransfer(T.colorSpace)!==ne,(h!==T||f!==T.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new te(new Ve(2,2),new yn({name:"BackgroundMaterial",uniforms:lr(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(T.colorSpace)!==ne,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,v){S.getRGB(Ts,Fu(n)),i.buffers.color.setClear(Ts.r,Ts.g,Ts.b,v,o)}function R(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:_,addToRenderList:m,dispose:R}}function N0(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(M,P,X,U,Z){let $=!1;const W=h(U,X,P);s!==W&&(s=W,l(s.object)),$=d(M,U,X,Z),$&&g(M,U,X,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(M,P,X,U),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,P,X){const U=X.wireframe===!0;let Z=i[M.id];Z===void 0&&(Z={},i[M.id]=Z);let $=Z[P.id];$===void 0&&($={},Z[P.id]=$);let W=$[U];return W===void 0&&(W=f(c()),$[U]=W),W}function f(M){const P=[],X=[],U=[];for(let Z=0;Z<e;Z++)P[Z]=0,X[Z]=0,U[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:X,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,P,X,U){const Z=s.attributes,$=P.attributes;let W=0;const j=X.getAttributes();for(const q in j)if(j[q].location>=0){const V=Z[q];let H=$[q];if(H===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),V===void 0||V.attribute!==H||H&&V.data!==H.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function g(M,P,X,U){const Z={},$=P.attributes;let W=0;const j=X.getAttributes();for(const q in j)if(j[q].location>=0){let V=$[q];V===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));const H={};H.attribute=V,V&&V.data&&(H.data=V.data),Z[q]=H,W++}s.attributes=Z,s.attributesNum=W,s.index=U}function _(){const M=s.newAttributes;for(let P=0,X=M.length;P<X;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const X=s.newAttributes,U=s.enabledAttributes,Z=s.attributeDivisors;X[M]=1,U[M]===0&&(n.enableVertexAttribArray(M),U[M]=1),Z[M]!==P&&(n.vertexAttribDivisor(M,P),Z[M]=P)}function R(){const M=s.newAttributes,P=s.enabledAttributes;for(let X=0,U=P.length;X<U;X++)P[X]!==M[X]&&(n.disableVertexAttribArray(X),P[X]=0)}function S(M,P,X,U,Z,$,W){W===!0?n.vertexAttribIPointer(M,P,X,Z,$):n.vertexAttribPointer(M,P,X,U,Z,$)}function v(M,P,X,U){_();const Z=U.attributes,$=X.getAttributes(),W=P.defaultAttributeValues;for(const j in $){const q=$[j];if(q.location>=0){let ct=Z[j];if(ct===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){const V=ct.normalized,H=ct.itemSize,N=t.get(ct);if(N===void 0)continue;const B=N.buffer,D=N.type,k=N.bytesPerElement,tt=D===n.INT||D===n.UNSIGNED_INT||ct.gpuType===Ya;if(ct.isInterleavedBufferAttribute){const st=ct.data,ut=st.stride,pt=ct.offset;if(st.isInstancedInterleavedBuffer){for(let xt=0;xt<q.locationSize;xt++)p(q.location+xt,st.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let xt=0;xt<q.locationSize;xt++)m(q.location+xt);n.bindBuffer(n.ARRAY_BUFFER,B);for(let xt=0;xt<q.locationSize;xt++)S(q.location+xt,H/q.locationSize,D,V,ut*k,(pt+H/q.locationSize*xt)*k,tt)}else{if(ct.isInstancedBufferAttribute){for(let st=0;st<q.locationSize;st++)p(q.location+st,ct.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let st=0;st<q.locationSize;st++)m(q.location+st);n.bindBuffer(n.ARRAY_BUFFER,B);for(let st=0;st<q.locationSize;st++)S(q.location+st,H/q.locationSize,D,V,H*k,H/q.locationSize*st*k,tt)}}else if(W!==void 0){const V=W[j];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(q.location,V);break;case 3:n.vertexAttrib3fv(q.location,V);break;case 4:n.vertexAttrib4fv(q.location,V);break;default:n.vertexAttrib1fv(q.location,V)}}}}R()}function T(){L();for(const M in i){const P=i[M];for(const X in P){const U=P[X];for(const Z in U)u(U[Z].object),delete U[Z];delete P[X]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const P=i[M.id];for(const X in P){const U=P[X];for(const Z in U)u(U[Z].object),delete U[Z];delete P[X]}delete i[M.id]}function A(M){for(const P in i){const X=i[P];if(X[M.id]===void 0)continue;const U=X[M.id];for(const Z in U)u(U[Z].object),delete U[Z];delete X[M.id]}}function L(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:R}}function F0(n,t,e){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function O0(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Je&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Hn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!L)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:R,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function B0(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new jn,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const R=s?0:i,S=R*4;let v=p.clippingState||null;c.value=v,v=u(g,f,S,d);for(let T=0;T!==S;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,R=f.matrixWorldInverse;a.getNormalMatrix(R),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=d;S!==_;++S,v+=4)o.copy(h[S]).applyMatrix4(R,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function k0(n){let t=new WeakMap;function e(o,a){return a===oa?o.mapping=rr:a===aa&&(o.mapping=sr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===oa||a===aa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new rd(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Yi=4,gl=[.125,.215,.35,.446,.526,.582],_i=20,Lo=new lc,_l=new qt;let Do=null,Io=0,Uo=0,No=!1;const mi=(1+Math.sqrt(5))/2,Hi=1/mi,vl=[new F(-mi,Hi,0),new F(mi,Hi,0),new F(-Hi,0,mi),new F(Hi,0,mi),new F(0,mi,-Hi),new F(0,mi,Hi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class xl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){Do=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Do,Io,Uo),this._renderer.xr.enabled=No,t.scissorTest=!1,bs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Do=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:$r,format:Je,colorSpace:cr,depthBuffer:!1},r=Ml(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ml(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z0(s)),this._blurMaterial=H0(s,t,e)}return r}_compileMaterial(t){const e=new te(this._lodPlanes[0],t);this._renderer.compile(e,Lo)}_sceneToCubeUV(t,e,i,r){const a=new He(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(_l),u.toneMapping=ei,u.autoClear=!1;const d=new kn({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new te(new un,d);let _=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(_l),_=!0);for(let p=0;p<6;p++){const R=p%3;R===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):R===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const S=this._cubeSize;bs(r,R*S,p>2?S:0,S,S),u.setRenderTarget(r),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===rr||t.mapping===sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;bs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Lo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=vl[(r-s-1)%vl.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new te(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*_i-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):_i;m>_i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_i}`);const p=[];let R=0;for(let A=0;A<_i;++A){const L=A/_,y=Math.exp(-L*L/2);p.push(y),A===0?R+=y:A<m&&(R+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/R;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;const v=this._sizeLods[r],T=3*v*(r>S-Yi?r-S+Yi:0),w=4*(this._cubeSize-v);bs(e,T,w,3*v,2*v),c.setRenderTarget(e),c.render(h,Lo)}}function z0(n){const t=[],e=[],i=[];let r=n;const s=n-Yi+1+gl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>n-Yi?c=gl[o-n+Yi-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,m=2,p=1,R=new Float32Array(_*g*d),S=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,L=w>2?0:-1,y=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];R.set(y,_*g*w),S.set(f,m*g*w);const M=[w,w,w,w,w,w];v.set(M,p*g*w)}const T=new Vn;T.setAttribute("position",new vn(R,_)),T.setAttribute("uv",new vn(S,m)),T.setAttribute("faceIndex",new vn(v,p)),t.push(T),r>Yi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ml(n,t,e){const i=new ii(n,t,e);return i.texture.mapping=$s,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bs(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function H0(n,t,e){const i=new Float32Array(_i),r=new F(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function yl(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Sl(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function V0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===oa||c===aa,u=c===rr||c===sr;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new xl(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new xl(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function G0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&Wi("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function W0(n,t,e,i){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,g=h.attributes.position;let _=0;if(d!==null){const R=d.array;_=d.version;for(let S=0,v=R.length;S<v;S+=3){const T=R[S+0],w=R[S+1],A=R[S+2];f.push(T,w,w,A,A,T)}}else if(g!==void 0){const R=g.array;_=g.version;for(let S=0,v=R.length/3-1;S<v;S+=3){const T=S+0,w=S+1,A=S+2;f.push(T,w,w,A,A,T)}}else return;const m=new(Ru(f)?Nu:Uu)(f,1);m.version=_;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function X0(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function h(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,_,0,g);let p=0;for(let R=0;R<g;R++)p+=d[R]*_[R];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function q0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Y0(n,t,e){const i=new WeakMap,r=new ie;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let M=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],R=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let T=a.attributes.position.count*v,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*w*4*h),L=new Lu(A,T,w,h);L.type=Fn,L.needsUpdate=!0;const y=v*4;for(let P=0;P<h;P++){const X=p[P],U=R[P],Z=S[P],$=T*w*4*P;for(let W=0;W<X.count;W++){const j=W*y;g===!0&&(r.fromBufferAttribute(X,W),A[$+j+0]=r.x,A[$+j+1]=r.y,A[$+j+2]=r.z,A[$+j+3]=0),_===!0&&(r.fromBufferAttribute(U,W),A[$+j+4]=r.x,A[$+j+5]=r.y,A[$+j+6]=r.z,A[$+j+7]=0),m===!0&&(r.fromBufferAttribute(Z,W),A[$+j+8]=r.x,A[$+j+9]=r.y,A[$+j+10]=r.z,A[$+j+11]=Z.itemSize===4?r.w:1)}}f={count:h,texture:L,size:new vt(T,w)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function $0(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Ku=new pe,El=new zu(1,1),Ju=new Lu,ju=new Vf,Qu=new Bu,Tl=[],bl=[],wl=new Float32Array(16),Al=new Float32Array(9),Cl=new Float32Array(4);function pr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Tl[r];if(s===void 0&&(s=new Float32Array(r),Tl[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function me(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Js(n,t){let e=bl[t];e===void 0&&(e=new Int32Array(t),bl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Z0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function K0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;n.uniform2fv(this.addr,t),ge(e,t)}}function J0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;n.uniform3fv(this.addr,t),ge(e,t)}}function j0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;n.uniform4fv(this.addr,t),ge(e,t)}}function Q0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(me(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,i))return;Cl.set(i),n.uniformMatrix2fv(this.addr,!1,Cl),ge(e,i)}}function tg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(me(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,i))return;Al.set(i),n.uniformMatrix3fv(this.addr,!1,Al),ge(e,i)}}function eg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(me(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,i))return;wl.set(i),n.uniformMatrix4fv(this.addr,!1,wl),ge(e,i)}}function ng(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ig(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;n.uniform2iv(this.addr,t),ge(e,t)}}function rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;n.uniform3iv(this.addr,t),ge(e,t)}}function sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;n.uniform4iv(this.addr,t),ge(e,t)}}function og(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;n.uniform2uiv(this.addr,t),ge(e,t)}}function cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;n.uniform3uiv(this.addr,t),ge(e,t)}}function lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;n.uniform4uiv(this.addr,t),ge(e,t)}}function ug(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(El.compareFunction=Cu,s=El):s=Ku,e.setTexture2D(t||s,r)}function hg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||ju,r)}function fg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Qu,r)}function dg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Ju,r)}function pg(n){switch(n){case 5126:return Z0;case 35664:return K0;case 35665:return J0;case 35666:return j0;case 35674:return Q0;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return rg;case 35669:case 35673:return sg;case 5125:return og;case 36294:return ag;case 36295:return cg;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}function mg(n,t){n.uniform1fv(this.addr,t)}function gg(n,t){const e=pr(t,this.size,2);n.uniform2fv(this.addr,e)}function _g(n,t){const e=pr(t,this.size,3);n.uniform3fv(this.addr,e)}function vg(n,t){const e=pr(t,this.size,4);n.uniform4fv(this.addr,e)}function xg(n,t){const e=pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Mg(n,t){const e=pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yg(n,t){const e=pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Sg(n,t){n.uniform1iv(this.addr,t)}function Eg(n,t){n.uniform2iv(this.addr,t)}function Tg(n,t){n.uniform3iv(this.addr,t)}function bg(n,t){n.uniform4iv(this.addr,t)}function wg(n,t){n.uniform1uiv(this.addr,t)}function Ag(n,t){n.uniform2uiv(this.addr,t)}function Cg(n,t){n.uniform3uiv(this.addr,t)}function Rg(n,t){n.uniform4uiv(this.addr,t)}function Pg(n,t,e){const i=this.cache,r=t.length,s=Js(e,r);me(i,s)||(n.uniform1iv(this.addr,s),ge(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Ku,s[o])}function Lg(n,t,e){const i=this.cache,r=t.length,s=Js(e,r);me(i,s)||(n.uniform1iv(this.addr,s),ge(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||ju,s[o])}function Dg(n,t,e){const i=this.cache,r=t.length,s=Js(e,r);me(i,s)||(n.uniform1iv(this.addr,s),ge(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Qu,s[o])}function Ig(n,t,e){const i=this.cache,r=t.length,s=Js(e,r);me(i,s)||(n.uniform1iv(this.addr,s),ge(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Ju,s[o])}function Ug(n){switch(n){case 5126:return mg;case 35664:return gg;case 35665:return _g;case 35666:return vg;case 35674:return xg;case 35675:return Mg;case 35676:return yg;case 5124:case 35670:return Sg;case 35667:case 35671:return Eg;case 35668:case 35672:return Tg;case 35669:case 35673:return bg;case 5125:return wg;case 36294:return Ag;case 36295:return Cg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ig}}class Ng{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=pg(e.type)}}class Fg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ug(e.type)}}class Og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function Rl(n,t){n.seq.push(t),n.map[t.id]=t}function Bg(n,t,e){const i=n.name,r=i.length;for(Fo.lastIndex=0;;){const s=Fo.exec(i),o=Fo.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Rl(e,l===void 0?new Ng(a,n,t):new Fg(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Og(a),Rl(e,h)),e=h}}}class Os{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Bg(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function Pl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const kg=37297;let zg=0;function Hg(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Ll=new zt;function Vg(n){Jt._getMatrix(Ll,Jt.workingColorSpace,n);const t=`mat3( ${Ll.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(n)){case ks:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Dl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+Hg(n.getShaderSource(t),o)}else return r}function Gg(n,t){const e=Vg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wg(n,t){let e;switch(t){case Qh:e="Linear";break;case tf:e="Reinhard";break;case ef:e="Cineon";break;case mu:e="ACESFilmic";break;case rf:e="AgX";break;case sf:e="Neutral";break;case nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ws=new F;function Xg(){Jt.getLuminanceCoefficients(ws);const n=ws.x.toFixed(4),t=ws.y.toFixed(4),e=ws.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function Yg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $g(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ar(n){return n!==""}function Il(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ul(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(n){return n.replace(Zg,Jg)}const Kg=new Map;function Jg(n,t){let e=Gt[t];if(e===void 0){const i=Kg.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ka(e)}const jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nl(n){return n.replace(jg,Qg)}function Qg(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Fl(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function t_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===du?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function e_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case sr:t="ENVMAP_TYPE_CUBE";break;case $s:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case sr:t="ENVMAP_MODE_REFRACTION";break}return t}function i_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pu:t="ENVMAP_BLENDING_MULTIPLY";break;case Jh:t="ENVMAP_BLENDING_MIX";break;case jh:t="ENVMAP_BLENDING_ADD";break}return t}function r_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function s_(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=t_(e),l=e_(e),u=n_(e),h=i_(e),f=r_(e),d=qg(e),g=Yg(s),_=r.createProgram();let m,p,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ar).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ar).join(`
`),p.length>0&&(p+=`
`)):(m=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),p=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Gt.tonemapping_pars_fragment:"",e.toneMapping!==ei?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Gg("linearToOutputTexel",e.outputColorSpace),Xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),o=ka(o),o=Il(o,e),o=Ul(o,e),a=ka(a),a=Il(a,e),a=Ul(a,e),o=Nl(o),a=Nl(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=R+m+o,v=R+p+a,T=Pl(r,r.VERTEX_SHADER,S),w=Pl(r,r.FRAGMENT_SHADER,v);r.attachShader(_,T),r.attachShader(_,w),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(P){if(n.debug.checkShaderErrors){const X=r.getProgramInfoLog(_).trim(),U=r.getShaderInfoLog(T).trim(),Z=r.getShaderInfoLog(w).trim();let $=!0,W=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,T,w);else{const j=Dl(r,T,"vertex"),q=Dl(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+j+`
`+q)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(U===""||Z==="")&&(W=!1);W&&(P.diagnostics={runnable:$,programLog:X,vertexShader:{log:U,prefix:m},fragmentShader:{log:Z,prefix:p}})}r.deleteShader(T),r.deleteShader(w),L=new Os(r,_),y=$g(r,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,kg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let o_=0;class a_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new c_(t),e.set(t,i)),i}}class c_{constructor(t){this.id=o_++,this.code=t,this.usedTimes=0}}function l_(n,t,e,i,r,s,o){const a=new ec,c=new a_,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,P,X,U){const Z=X.fog,$=U.geometry,W=y.isMeshStandardMaterial?X.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||W),q=j&&j.mapping===$s?j.image.height:null,ct=g[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const V=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,H=V!==void 0?V.length:0;let N=0;$.morphAttributes.position!==void 0&&(N=1),$.morphAttributes.normal!==void 0&&(N=2),$.morphAttributes.color!==void 0&&(N=3);let B,D,k,tt;if(ct){const ee=mn[ct];B=ee.vertexShader,D=ee.fragmentShader}else B=y.vertexShader,D=y.fragmentShader,c.update(y),k=c.getVertexShaderID(y),tt=c.getFragmentShaderID(y);const st=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),pt=U.isInstancedMesh===!0,xt=U.isBatchedMesh===!0,at=!!y.map,Y=!!y.matcap,rt=!!j,b=!!y.aoMap,mt=!!y.lightMap,ot=!!y.bumpMap,_t=!!y.normalMap,dt=!!y.displacementMap,Dt=!!y.emissiveMap,St=!!y.metalnessMap,C=!!y.roughnessMap,x=y.anisotropy>0,I=y.clearcoat>0,Q=y.dispersion>0,nt=y.iridescence>0,et=y.sheen>0,Et=y.transmission>0,gt=x&&!!y.anisotropyMap,yt=I&&!!y.clearcoatMap,Ht=I&&!!y.clearcoatNormalMap,ht=I&&!!y.clearcoatRoughnessMap,Ct=nt&&!!y.iridescenceMap,It=nt&&!!y.iridescenceThicknessMap,Ft=et&&!!y.sheenColorMap,Rt=et&&!!y.sheenRoughnessMap,Yt=!!y.specularMap,Vt=!!y.specularColorMap,re=!!y.specularIntensityMap,O=Et&&!!y.transmissionMap,Tt=Et&&!!y.thicknessMap,it=!!y.gradientMap,lt=!!y.alphaMap,At=y.alphaTest>0,wt=!!y.alphaHash,kt=!!y.extensions;let ue=ei;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ue=n.toneMapping);const ye={shaderID:ct,shaderType:y.type,shaderName:y.name,vertexShader:B,fragmentShader:D,defines:y.defines,customVertexShaderID:k,customFragmentShaderID:tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:xt,batchingColor:xt&&U._colorsTexture!==null,instancing:pt,instancingColor:pt&&U.instanceColor!==null,instancingMorph:pt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:cr,alphaToCoverage:!!y.alphaToCoverage,map:at,matcap:Y,envMap:rt,envMapMode:rt&&j.mapping,envMapCubeUVHeight:q,aoMap:b,lightMap:mt,bumpMap:ot,normalMap:_t,displacementMap:f&&dt,emissiveMap:Dt,normalMapObjectSpace:_t&&y.normalMapType===lf,normalMapTangentSpace:_t&&y.normalMapType===Au,metalnessMap:St,roughnessMap:C,anisotropy:x,anisotropyMap:gt,clearcoat:I,clearcoatMap:yt,clearcoatNormalMap:Ht,clearcoatRoughnessMap:ht,dispersion:Q,iridescence:nt,iridescenceMap:Ct,iridescenceThicknessMap:It,sheen:et,sheenColorMap:Ft,sheenRoughnessMap:Rt,specularMap:Yt,specularColorMap:Vt,specularIntensityMap:re,transmission:Et,transmissionMap:O,thicknessMap:Tt,gradientMap:it,opaque:y.transparent===!1&&y.blending===Ki&&y.alphaToCoverage===!1,alphaMap:lt,alphaTest:At,alphaHash:wt,combine:y.combine,mapUv:at&&_(y.map.channel),aoMapUv:b&&_(y.aoMap.channel),lightMapUv:mt&&_(y.lightMap.channel),bumpMapUv:ot&&_(y.bumpMap.channel),normalMapUv:_t&&_(y.normalMap.channel),displacementMapUv:dt&&_(y.displacementMap.channel),emissiveMapUv:Dt&&_(y.emissiveMap.channel),metalnessMapUv:St&&_(y.metalnessMap.channel),roughnessMapUv:C&&_(y.roughnessMap.channel),anisotropyMapUv:gt&&_(y.anisotropyMap.channel),clearcoatMapUv:yt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:It&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(y.sheenRoughnessMap.channel),specularMapUv:Yt&&_(y.specularMap.channel),specularColorMapUv:Vt&&_(y.specularColorMap.channel),specularIntensityMapUv:re&&_(y.specularIntensityMap.channel),transmissionMapUv:O&&_(y.transmissionMap.channel),thicknessMapUv:Tt&&_(y.thicknessMap.channel),alphaMapUv:lt&&_(y.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(_t||x),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!$.attributes.uv&&(at||lt),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ut,skinning:U.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:N,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:at&&y.map.isVideoTexture===!0&&Jt.getTransfer(y.map.colorSpace)===ne,decodeVideoTextureEmissive:Dt&&y.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(y.emissiveMap.colorSpace)===ne,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ie,flipSided:y.side===Fe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:kt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&y.extensions.multiDraw===!0||xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function p(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)M.push(P),M.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(R(M,y),S(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function R(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const M=g[y.type];let P;if(M){const X=mn[M];P=td.clone(X.uniforms)}else P=y.uniforms;return P}function T(y,M){let P;for(let X=0,U=u.length;X<U;X++){const Z=u[X];if(Z.cacheKey===M){P=Z,++P.usedTimes;break}}return P===void 0&&(P=new s_(n,M,y,s),u.push(P)),P}function w(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function A(y){c.remove(y)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:L}}function u_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function h_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ol(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bl(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(h,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,f,d,g,_,m){const p=o(h,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(h,f,d,g,_,m){const p=o(h,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||h_),i.length>1&&i.sort(f||Ol),r.length>1&&r.sort(f||Ol)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function f_(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new Bl,n.set(i,[o])):r>=s.length?(o=new Bl,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function d_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new qt};break;case"SpotLight":e={position:new F,direction:new F,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function p_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let m_=0;function g_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function __(n){const t=new d_,e=p_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const r=new F,s=new ae,o=new ae;function a(l){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,R=0,S=0,v=0,T=0,w=0,A=0;l.sort(g_);for(let y=0,M=l.length;y<M;y++){const P=l[y],X=P.color,U=P.intensity,Z=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=X.r*U,h+=X.g*U,f+=X.b*U;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],U);A++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,q=e.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=$,i.directionalShadowMatrix[d]=P.shadow.matrix,R++}i.directional[d]=W,d++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(X).multiplyScalar(U),W.distance=Z,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[_]=W;const j=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,j.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[_]=j.matrix,P.castShadow){const q=e.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=$,v++}_++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(X).multiplyScalar(U),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=W,m++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const j=P.shadow,q=e.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=W,g++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(U),W.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==R||L.numPointShadows!==S||L.numSpotShadows!==v||L.numSpotMaps!==T||L.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=R,L.numPointShadows=S,L.numSpotShadows=v,L.numSpotMaps=T,L.numLightProbes=A,i.version=m_++)}function c(l,u){let h=0,f=0,d=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,R=l.length;p<R;p++){const S=l[p];if(S.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(S.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function kl(n){const t=new __(n),e=[],i=[];function r(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function v_(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new kl(n),t.set(r,[a])):s>=o.length?(a=new kl(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function y_(n,t,e){let i=new ic;const r=new vt,s=new vt,o=new ie,a=new zd({depthPacking:cf}),c=new Hd,l={},u=e.maxTextureSize,h={[ni]:Fe,[Fe]:ni,[Ie]:Ie},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:x_,fragmentShader:M_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Vn;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new te(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let p=this.type;this.render=function(w,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),X=n.state;X.setBlending(ti),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const U=p!==Dn&&this.type===Dn,Z=p===Dn&&this.type!==Dn;for(let $=0,W=w.length;$<W;$++){const j=w[$],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const ct=q.getFrameExtents();if(r.multiply(ct),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ct.x),r.x=s.x*ct.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ct.y),r.y=s.y*ct.y,q.mapSize.y=s.y)),q.map===null||U===!0||Z===!0){const H=this.type!==Dn?{minFilter:ln,magFilter:ln}:{};q.map!==null&&q.map.dispose(),q.map=new ii(r.x,r.y,H),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();const V=q.getViewportCount();for(let H=0;H<V;H++){const N=q.getViewport(H);o.set(s.x*N.x,s.y*N.y,s.x*N.z,s.y*N.w),X.viewport(o),q.updateMatrices(j,H),i=q.getFrustum(),v(A,L,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===Dn&&R(q,L),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,M,P)};function R(w,A){const L=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ii(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,L,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,L,d,_,null)}function S(w,A,L,y){let M=null;const P=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const X=M.uuid,U=A.uuid;let Z=l[X];Z===void 0&&(Z={},l[X]=Z);let $=Z[U];$===void 0&&($=M.clone(),Z[U]=$,A.addEventListener("dispose",T)),M=$}if(M.visible=A.visible,M.wireframe=A.wireframe,y===Dn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const X=n.properties.get(M);X.light=L}return M}function v(w,A,L,y,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Dn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const U=t.update(w),Z=w.material;if(Array.isArray(Z)){const $=U.groups;for(let W=0,j=$.length;W<j;W++){const q=$[W],ct=Z[q.materialIndex];if(ct&&ct.visible){const V=S(w,ct,y,M);w.onBeforeShadow(n,w,A,L,U,V,q),n.renderBufferDirect(L,null,U,V,w,q),w.onAfterShadow(n,w,A,L,U,V,q)}}}else if(Z.visible){const $=S(w,Z,y,M);w.onBeforeShadow(n,w,A,L,U,$,null),n.renderBufferDirect(L,null,U,$,w,null),w.onAfterShadow(n,w,A,L,U,$,null)}}const X=w.children;for(let U=0,Z=X.length;U<Z;U++)v(X[U],A,L,y,M)}function T(w){w.target.removeEventListener("dispose",T);for(const L in l){const y=l[L],M=w.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const S_={[Qo]:ta,[ea]:ra,[na]:sa,[ir]:ia,[ta]:Qo,[ra]:ea,[sa]:na,[ia]:ir};function E_(n,t){function e(){let O=!1;const Tt=new ie;let it=null;const lt=new ie(0,0,0,0);return{setMask:function(At){it!==At&&!O&&(n.colorMask(At,At,At,At),it=At)},setLocked:function(At){O=At},setClear:function(At,wt,kt,ue,ye){ye===!0&&(At*=ue,wt*=ue,kt*=ue),Tt.set(At,wt,kt,ue),lt.equals(Tt)===!1&&(n.clearColor(At,wt,kt,ue),lt.copy(Tt))},reset:function(){O=!1,it=null,lt.set(-1,0,0,0)}}}function i(){let O=!1,Tt=!1,it=null,lt=null,At=null;return{setReversed:function(wt){if(Tt!==wt){const kt=t.get("EXT_clip_control");Tt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const ue=At;At=null,this.setClear(ue)}Tt=wt},getReversed:function(){return Tt},setTest:function(wt){wt?st(n.DEPTH_TEST):ut(n.DEPTH_TEST)},setMask:function(wt){it!==wt&&!O&&(n.depthMask(wt),it=wt)},setFunc:function(wt){if(Tt&&(wt=S_[wt]),lt!==wt){switch(wt){case Qo:n.depthFunc(n.NEVER);break;case ta:n.depthFunc(n.ALWAYS);break;case ea:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case na:n.depthFunc(n.EQUAL);break;case ia:n.depthFunc(n.GEQUAL);break;case ra:n.depthFunc(n.GREATER);break;case sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=wt}},setLocked:function(wt){O=wt},setClear:function(wt){At!==wt&&(Tt&&(wt=1-wt),n.clearDepth(wt),At=wt)},reset:function(){O=!1,it=null,lt=null,At=null,Tt=!1}}}function r(){let O=!1,Tt=null,it=null,lt=null,At=null,wt=null,kt=null,ue=null,ye=null;return{setTest:function(ee){O||(ee?st(n.STENCIL_TEST):ut(n.STENCIL_TEST))},setMask:function(ee){Tt!==ee&&!O&&(n.stencilMask(ee),Tt=ee)},setFunc:function(ee,Qe,En){(it!==ee||lt!==Qe||At!==En)&&(n.stencilFunc(ee,Qe,En),it=ee,lt=Qe,At=En)},setOp:function(ee,Qe,En){(wt!==ee||kt!==Qe||ue!==En)&&(n.stencilOp(ee,Qe,En),wt=ee,kt=Qe,ue=En)},setLocked:function(ee){O=ee},setClear:function(ee){ye!==ee&&(n.clearStencil(ee),ye=ee)},reset:function(){O=!1,Tt=null,it=null,lt=null,At=null,wt=null,kt=null,ue=null,ye=null}}}const s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,R=null,S=null,v=null,T=null,w=null,A=new qt(0,0,0),L=0,y=!1,M=null,P=null,X=null,U=null,Z=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=j>=2);let ct=null,V={};const H=n.getParameter(n.SCISSOR_BOX),N=n.getParameter(n.VIEWPORT),B=new ie().fromArray(H),D=new ie().fromArray(N);function k(O,Tt,it,lt){const At=new Uint8Array(4),wt=n.createTexture();n.bindTexture(O,wt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<it;kt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(Tt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return wt}const tt={};tt[n.TEXTURE_2D]=k(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=k(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=k(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=k(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(ir),ot(!1),_t(Pc),st(n.CULL_FACE),b(ti);function st(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function ut(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function pt(O,Tt){return h[O]!==Tt?(n.bindFramebuffer(O,Tt),h[O]=Tt,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Tt),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function xt(O,Tt){let it=d,lt=!1;if(O){it=f.get(Tt),it===void 0&&(it=[],f.set(Tt,it));const At=O.textures;if(it.length!==At.length||it[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,kt=At.length;wt<kt;wt++)it[wt]=n.COLOR_ATTACHMENT0+wt;it.length=At.length,lt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,lt=!0);lt&&n.drawBuffers(it)}function at(O){return g!==O?(n.useProgram(O),g=O,!0):!1}const Y={[gi]:n.FUNC_ADD,[Uh]:n.FUNC_SUBTRACT,[Nh]:n.FUNC_REVERSE_SUBTRACT};Y[Fh]=n.MIN,Y[Oh]=n.MAX;const rt={[Bh]:n.ZERO,[kh]:n.ONE,[zh]:n.SRC_COLOR,[Jo]:n.SRC_ALPHA,[qh]:n.SRC_ALPHA_SATURATE,[Wh]:n.DST_COLOR,[Vh]:n.DST_ALPHA,[Hh]:n.ONE_MINUS_SRC_COLOR,[jo]:n.ONE_MINUS_SRC_ALPHA,[Xh]:n.ONE_MINUS_DST_COLOR,[Gh]:n.ONE_MINUS_DST_ALPHA,[Yh]:n.CONSTANT_COLOR,[$h]:n.ONE_MINUS_CONSTANT_COLOR,[Zh]:n.CONSTANT_ALPHA,[Kh]:n.ONE_MINUS_CONSTANT_ALPHA};function b(O,Tt,it,lt,At,wt,kt,ue,ye,ee){if(O===ti){_===!0&&(ut(n.BLEND),_=!1);return}if(_===!1&&(st(n.BLEND),_=!0),O!==Ih){if(O!==m||ee!==y){if((p!==gi||v!==gi)&&(n.blendEquation(n.FUNC_ADD),p=gi,v=gi),ee)switch(O){case Ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFunc(n.ONE,n.ONE);break;case Dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ic:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ic:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}R=null,S=null,T=null,w=null,A.set(0,0,0),L=0,m=O,y=ee}return}At=At||Tt,wt=wt||it,kt=kt||lt,(Tt!==p||At!==v)&&(n.blendEquationSeparate(Y[Tt],Y[At]),p=Tt,v=At),(it!==R||lt!==S||wt!==T||kt!==w)&&(n.blendFuncSeparate(rt[it],rt[lt],rt[wt],rt[kt]),R=it,S=lt,T=wt,w=kt),(ue.equals(A)===!1||ye!==L)&&(n.blendColor(ue.r,ue.g,ue.b,ye),A.copy(ue),L=ye),m=O,y=!1}function mt(O,Tt){O.side===Ie?ut(n.CULL_FACE):st(n.CULL_FACE);let it=O.side===Fe;Tt&&(it=!it),ot(it),O.blending===Ki&&O.transparent===!1?b(ti):b(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const lt=O.stencilWrite;a.setTest(lt),lt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function _t(O){O!==Lh?(st(n.CULL_FACE),O!==P&&(O===Pc?n.cullFace(n.BACK):O===Dh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ut(n.CULL_FACE),P=O}function dt(O){O!==X&&(W&&n.lineWidth(O),X=O)}function Dt(O,Tt,it){O?(st(n.POLYGON_OFFSET_FILL),(U!==Tt||Z!==it)&&(n.polygonOffset(Tt,it),U=Tt,Z=it)):ut(n.POLYGON_OFFSET_FILL)}function St(O){O?st(n.SCISSOR_TEST):ut(n.SCISSOR_TEST)}function C(O){O===void 0&&(O=n.TEXTURE0+$-1),ct!==O&&(n.activeTexture(O),ct=O)}function x(O,Tt,it){it===void 0&&(ct===null?it=n.TEXTURE0+$-1:it=ct);let lt=V[it];lt===void 0&&(lt={type:void 0,texture:void 0},V[it]=lt),(lt.type!==O||lt.texture!==Tt)&&(ct!==it&&(n.activeTexture(it),ct=it),n.bindTexture(O,Tt||tt[O]),lt.type=O,lt.texture=Tt)}function I(){const O=V[ct];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(O){B.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),B.copy(O))}function Rt(O){D.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),D.copy(O))}function Yt(O,Tt){let it=l.get(Tt);it===void 0&&(it=new WeakMap,l.set(Tt,it));let lt=it.get(O);lt===void 0&&(lt=n.getUniformBlockIndex(Tt,O.name),it.set(O,lt))}function Vt(O,Tt){const lt=l.get(Tt).get(O);c.get(Tt)!==lt&&(n.uniformBlockBinding(Tt,lt,O.__bindingPointIndex),c.set(Tt,lt))}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ct=null,V={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,R=null,S=null,v=null,T=null,w=null,A=new qt(0,0,0),L=0,y=!1,M=null,P=null,X=null,U=null,Z=null,B.set(0,0,n.canvas.width,n.canvas.height),D.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:st,disable:ut,bindFramebuffer:pt,drawBuffers:xt,useProgram:at,setBlending:b,setMaterial:mt,setFlipSided:ot,setCullFace:_t,setLineWidth:dt,setPolygonOffset:Dt,setScissorTest:St,activeTexture:C,bindTexture:x,unbindTexture:I,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:Ct,texImage3D:It,updateUBOMapping:Yt,uniformBlockBinding:Vt,texStorage2D:Ht,texStorage3D:ht,texSubImage2D:et,texSubImage3D:Et,compressedTexSubImage2D:gt,compressedTexSubImage3D:yt,scissor:Ft,viewport:Rt,reset:re}}function T_(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,x){return d?new OffscreenCanvas(C,x):zr("canvas")}function _(C,x,I){let Q=1;const nt=St(C);if((nt.width>I||nt.height>I)&&(Q=I/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const et=Math.floor(Q*nt.width),Et=Math.floor(Q*nt.height);h===void 0&&(h=g(et,Et));const gt=x?g(et,Et):h;return gt.width=et,gt.height=Et,gt.getContext("2d").drawImage(C,0,0,et,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+et+"x"+Et+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,x,I,Q,nt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=x;if(x===n.RED&&(I===n.FLOAT&&(et=n.R32F),I===n.HALF_FLOAT&&(et=n.R16F),I===n.UNSIGNED_BYTE&&(et=n.R8)),x===n.RED_INTEGER&&(I===n.UNSIGNED_BYTE&&(et=n.R8UI),I===n.UNSIGNED_SHORT&&(et=n.R16UI),I===n.UNSIGNED_INT&&(et=n.R32UI),I===n.BYTE&&(et=n.R8I),I===n.SHORT&&(et=n.R16I),I===n.INT&&(et=n.R32I)),x===n.RG&&(I===n.FLOAT&&(et=n.RG32F),I===n.HALF_FLOAT&&(et=n.RG16F),I===n.UNSIGNED_BYTE&&(et=n.RG8)),x===n.RG_INTEGER&&(I===n.UNSIGNED_BYTE&&(et=n.RG8UI),I===n.UNSIGNED_SHORT&&(et=n.RG16UI),I===n.UNSIGNED_INT&&(et=n.RG32UI),I===n.BYTE&&(et=n.RG8I),I===n.SHORT&&(et=n.RG16I),I===n.INT&&(et=n.RG32I)),x===n.RGB_INTEGER&&(I===n.UNSIGNED_BYTE&&(et=n.RGB8UI),I===n.UNSIGNED_SHORT&&(et=n.RGB16UI),I===n.UNSIGNED_INT&&(et=n.RGB32UI),I===n.BYTE&&(et=n.RGB8I),I===n.SHORT&&(et=n.RGB16I),I===n.INT&&(et=n.RGB32I)),x===n.RGBA_INTEGER&&(I===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),I===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),I===n.UNSIGNED_INT&&(et=n.RGBA32UI),I===n.BYTE&&(et=n.RGBA8I),I===n.SHORT&&(et=n.RGBA16I),I===n.INT&&(et=n.RGBA32I)),x===n.RGB&&I===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),x===n.RGBA){const Et=nt?ks:Jt.getTransfer(Q);I===n.FLOAT&&(et=n.RGBA32F),I===n.HALF_FLOAT&&(et=n.RGBA16F),I===n.UNSIGNED_BYTE&&(et=Et===ne?n.SRGB8_ALPHA8:n.RGBA8),I===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),I===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(C,x){let I;return C?x===null||x===Si||x===or?I=n.DEPTH24_STENCIL8:x===Fn?I=n.DEPTH32F_STENCIL8:x===Br&&(I=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Si||x===or?I=n.DEPTH_COMPONENT24:x===Fn?I=n.DEPTH_COMPONENT32F:x===Br&&(I=n.DEPTH_COMPONENT16),I}function T(C,x){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==Ue?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function w(C){const x=C.target;x.removeEventListener("dispose",w),L(x),x.isVideoTexture&&u.delete(x)}function A(C){const x=C.target;x.removeEventListener("dispose",A),M(x)}function L(C){const x=i.get(C);if(x.__webglInit===void 0)return;const I=C.source,Q=f.get(I);if(Q){const nt=Q[x.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(C),Object.keys(Q).length===0&&f.delete(I)}i.remove(C)}function y(C){const x=i.get(C);n.deleteTexture(x.__webglTexture);const I=C.source,Q=f.get(I);delete Q[x.__cacheKey],o.memory.textures--}function M(C){const x=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let nt=0;nt<x.__webglFramebuffer[Q].length;nt++)n.deleteFramebuffer(x.__webglFramebuffer[Q][nt]);else n.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[Q]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const I=C.textures;for(let Q=0,nt=I.length;Q<nt;Q++){const et=i.get(I[Q]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),o.memory.textures--),i.remove(I[Q])}i.remove(C)}let P=0;function X(){P=0}function U(){const C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function Z(C){const x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function $(C,x){const I=i.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.version>0&&I.__version!==C.version){const Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(I,C,x);return}}e.bindTexture(n.TEXTURE_2D,I.__webglTexture,n.TEXTURE0+x)}function W(C,x){const I=i.get(C);if(C.version>0&&I.__version!==C.version){D(I,C,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,I.__webglTexture,n.TEXTURE0+x)}function j(C,x){const I=i.get(C);if(C.version>0&&I.__version!==C.version){D(I,C,x);return}e.bindTexture(n.TEXTURE_3D,I.__webglTexture,n.TEXTURE0+x)}function q(C,x){const I=i.get(C);if(C.version>0&&I.__version!==C.version){k(I,C,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+x)}const ct={[yi]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[ca]:n.MIRRORED_REPEAT},V={[ln]:n.NEAREST,[of]:n.NEAREST_MIPMAP_NEAREST,[is]:n.NEAREST_MIPMAP_LINEAR,[Ue]:n.LINEAR,[ro]:n.LINEAR_MIPMAP_NEAREST,[Nn]:n.LINEAR_MIPMAP_LINEAR},H={[uf]:n.NEVER,[gf]:n.ALWAYS,[hf]:n.LESS,[Cu]:n.LEQUAL,[ff]:n.EQUAL,[mf]:n.GEQUAL,[df]:n.GREATER,[pf]:n.NOTEQUAL};function N(C,x){if(x.type===Fn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ue||x.magFilter===ro||x.magFilter===is||x.magFilter===Nn||x.minFilter===Ue||x.minFilter===ro||x.minFilter===is||x.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ct[x.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ct[x.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ct[x.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,V[x.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,V[x.minFilter]),x.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,H[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ln||x.minFilter!==is&&x.minFilter!==Nn||x.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const I=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function B(C,x){let I=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",w));const Q=x.source;let nt=f.get(Q);nt===void 0&&(nt={},f.set(Q,nt));const et=Z(x);if(et!==C.__cacheKey){nt[et]===void 0&&(nt[et]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,I=!0),nt[et].usedTimes++;const Et=nt[C.__cacheKey];Et!==void 0&&(nt[C.__cacheKey].usedTimes--,Et.usedTimes===0&&y(x)),C.__cacheKey=et,C.__webglTexture=nt[et].texture}return I}function D(C,x,I){let Q=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=n.TEXTURE_3D);const nt=B(C,x),et=x.source;e.bindTexture(Q,C.__webglTexture,n.TEXTURE0+I);const Et=i.get(et);if(et.version!==Et.__version||nt===!0){e.activeTexture(n.TEXTURE0+I);const gt=Jt.getPrimaries(Jt.workingColorSpace),yt=x.colorSpace===Un?null:Jt.getPrimaries(x.colorSpace),Ht=x.colorSpace===Un||gt===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let ht=_(x.image,!1,r.maxTextureSize);ht=Dt(x,ht);const Ct=s.convert(x.format,x.colorSpace),It=s.convert(x.type);let Ft=S(x.internalFormat,Ct,It,x.colorSpace,x.isVideoTexture);N(Q,x);let Rt;const Yt=x.mipmaps,Vt=x.isVideoTexture!==!0,re=Et.__version===void 0||nt===!0,O=et.dataReady,Tt=T(x,ht);if(x.isDepthTexture)Ft=v(x.format===ar,x.type),re&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,Ft,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Ft,ht.width,ht.height,0,Ct,It,null));else if(x.isDataTexture)if(Yt.length>0){Vt&&re&&e.texStorage2D(n.TEXTURE_2D,Tt,Ft,Yt[0].width,Yt[0].height);for(let it=0,lt=Yt.length;it<lt;it++)Rt=Yt[it],Vt?O&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Rt.width,Rt.height,Ct,It,Rt.data):e.texImage2D(n.TEXTURE_2D,it,Ft,Rt.width,Rt.height,0,Ct,It,Rt.data);x.generateMipmaps=!1}else Vt?(re&&e.texStorage2D(n.TEXTURE_2D,Tt,Ft,ht.width,ht.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,Ct,It,ht.data)):e.texImage2D(n.TEXTURE_2D,0,Ft,ht.width,ht.height,0,Ct,It,ht.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Vt&&re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Ft,Yt[0].width,Yt[0].height,ht.depth);for(let it=0,lt=Yt.length;it<lt;it++)if(Rt=Yt[it],x.format!==Je)if(Ct!==null)if(Vt){if(O)if(x.layerUpdates.size>0){const At=ml(Rt.width,Rt.height,x.format,x.type);for(const wt of x.layerUpdates){const kt=Rt.data.subarray(wt*At/Rt.data.BYTES_PER_ELEMENT,(wt+1)*At/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,wt,Rt.width,Rt.height,1,Ct,kt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Rt.width,Rt.height,ht.depth,Ct,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Ft,Rt.width,Rt.height,ht.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Rt.width,Rt.height,ht.depth,Ct,It,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Ft,Rt.width,Rt.height,ht.depth,0,Ct,It,Rt.data)}else{Vt&&re&&e.texStorage2D(n.TEXTURE_2D,Tt,Ft,Yt[0].width,Yt[0].height);for(let it=0,lt=Yt.length;it<lt;it++)Rt=Yt[it],x.format!==Je?Ct!==null?Vt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Ft,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?O&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Rt.width,Rt.height,Ct,It,Rt.data):e.texImage2D(n.TEXTURE_2D,it,Ft,Rt.width,Rt.height,0,Ct,It,Rt.data)}else if(x.isDataArrayTexture)if(Vt){if(re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Ft,ht.width,ht.height,ht.depth),O)if(x.layerUpdates.size>0){const it=ml(ht.width,ht.height,x.format,x.type);for(const lt of x.layerUpdates){const At=ht.data.subarray(lt*it/ht.data.BYTES_PER_ELEMENT,(lt+1)*it/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,ht.width,ht.height,1,Ct,It,At)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ct,It,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,ht.width,ht.height,ht.depth,0,Ct,It,ht.data);else if(x.isData3DTexture)Vt?(re&&e.texStorage3D(n.TEXTURE_3D,Tt,Ft,ht.width,ht.height,ht.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ct,It,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,ht.width,ht.height,ht.depth,0,Ct,It,ht.data);else if(x.isFramebufferTexture){if(re)if(Vt)e.texStorage2D(n.TEXTURE_2D,Tt,Ft,ht.width,ht.height);else{let it=ht.width,lt=ht.height;for(let At=0;At<Tt;At++)e.texImage2D(n.TEXTURE_2D,At,Ft,it,lt,0,Ct,It,null),it>>=1,lt>>=1}}else if(Yt.length>0){if(Vt&&re){const it=St(Yt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Ft,it.width,it.height)}for(let it=0,lt=Yt.length;it<lt;it++)Rt=Yt[it],Vt?O&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Ct,It,Rt):e.texImage2D(n.TEXTURE_2D,it,Ft,Ct,It,Rt);x.generateMipmaps=!1}else if(Vt){if(re){const it=St(ht);e.texStorage2D(n.TEXTURE_2D,Tt,Ft,it.width,it.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,It,ht)}else e.texImage2D(n.TEXTURE_2D,0,Ft,Ct,It,ht);m(x)&&p(Q),Et.__version=et.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function k(C,x,I){if(x.image.length!==6)return;const Q=B(C,x),nt=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+I);const et=i.get(nt);if(nt.version!==et.__version||Q===!0){e.activeTexture(n.TEXTURE0+I);const Et=Jt.getPrimaries(Jt.workingColorSpace),gt=x.colorSpace===Un?null:Jt.getPrimaries(x.colorSpace),yt=x.colorSpace===Un||Et===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Ht=x.isCompressedTexture||x.image[0].isCompressedTexture,ht=x.image[0]&&x.image[0].isDataTexture,Ct=[];for(let lt=0;lt<6;lt++)!Ht&&!ht?Ct[lt]=_(x.image[lt],!0,r.maxCubemapSize):Ct[lt]=ht?x.image[lt].image:x.image[lt],Ct[lt]=Dt(x,Ct[lt]);const It=Ct[0],Ft=s.convert(x.format,x.colorSpace),Rt=s.convert(x.type),Yt=S(x.internalFormat,Ft,Rt,x.colorSpace),Vt=x.isVideoTexture!==!0,re=et.__version===void 0||Q===!0,O=nt.dataReady;let Tt=T(x,It);N(n.TEXTURE_CUBE_MAP,x);let it;if(Ht){Vt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Yt,It.width,It.height);for(let lt=0;lt<6;lt++){it=Ct[lt].mipmaps;for(let At=0;At<it.length;At++){const wt=it[At];x.format!==Je?Ft!==null?Vt?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At,0,0,wt.width,wt.height,Ft,wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At,Yt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At,0,0,wt.width,wt.height,Ft,Rt,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At,Yt,wt.width,wt.height,0,Ft,Rt,wt.data)}}}else{if(it=x.mipmaps,Vt&&re){it.length>0&&Tt++;const lt=St(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Yt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ht){Vt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ct[lt].width,Ct[lt].height,Ft,Rt,Ct[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Yt,Ct[lt].width,Ct[lt].height,0,Ft,Rt,Ct[lt].data);for(let At=0;At<it.length;At++){const kt=it[At].image[lt].image;Vt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At+1,0,0,kt.width,kt.height,Ft,Rt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At+1,Yt,kt.width,kt.height,0,Ft,Rt,kt.data)}}else{Vt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ft,Rt,Ct[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Yt,Ft,Rt,Ct[lt]);for(let At=0;At<it.length;At++){const wt=it[At];Vt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At+1,0,0,Ft,Rt,wt.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At+1,Yt,Ft,Rt,wt.image[lt])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),et.__version=nt.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function tt(C,x,I,Q,nt,et){const Et=s.convert(I.format,I.colorSpace),gt=s.convert(I.type),yt=S(I.internalFormat,Et,gt,I.colorSpace),Ht=i.get(x),ht=i.get(I);if(ht.__renderTarget=x,!Ht.__hasExternalTextures){const Ct=Math.max(1,x.width>>et),It=Math.max(1,x.height>>et);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,et,yt,Ct,It,x.depth,0,Et,gt,null):e.texImage2D(nt,et,yt,Ct,It,0,Et,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),_t(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,nt,ht.__webglTexture,0,ot(x)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,nt,ht.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(C,x,I){if(n.bindRenderbuffer(n.RENDERBUFFER,C),x.depthBuffer){const Q=x.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,et=v(x.stencilBuffer,nt),Et=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=ot(x);_t(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,et,x.width,x.height):I?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,et,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,et,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,C)}else{const Q=x.textures;for(let nt=0;nt<Q.length;nt++){const et=Q[nt],Et=s.convert(et.format,et.colorSpace),gt=s.convert(et.type),yt=S(et.internalFormat,Et,gt,et.colorSpace),Ht=ot(x);I&&_t(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,yt,x.width,x.height):_t(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht,yt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,yt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ut(C,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(x.depthTexture);Q.__renderTarget=x,(!Q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);const nt=Q.__webglTexture,et=ot(x);if(x.depthTexture.format===Ji)_t(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(x.depthTexture.format===ar)_t(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function pt(C){const x=i.get(C),I=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){const Q=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Q){const nt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),x.__depthDisposeCallback=nt}x.__boundDepthTexture=Q}if(C.depthTexture&&!x.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");ut(x.__webglFramebuffer,C)}else if(I){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]===void 0)x.__webglDepthbuffer[Q]=n.createRenderbuffer(),st(x.__webglDepthbuffer[Q],C,!1);else{const nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,et)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),st(x.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(C,x,I){const Q=i.get(C);x!==void 0&&tt(Q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),I!==void 0&&pt(C)}function at(C){const x=C.texture,I=i.get(C),Q=i.get(x);C.addEventListener("dispose",A);const nt=C.textures,et=C.isWebGLCubeRenderTarget===!0,Et=nt.length>1;if(Et||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=x.version,o.memory.textures++),et){I.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer[gt]=[];for(let yt=0;yt<x.mipmaps.length;yt++)I.__webglFramebuffer[gt][yt]=n.createFramebuffer()}else I.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer=[];for(let gt=0;gt<x.mipmaps.length;gt++)I.__webglFramebuffer[gt]=n.createFramebuffer()}else I.__webglFramebuffer=n.createFramebuffer();if(Et)for(let gt=0,yt=nt.length;gt<yt;gt++){const Ht=i.get(nt[gt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&_t(C)===!1){I.__webglMultisampledFramebuffer=n.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let gt=0;gt<nt.length;gt++){const yt=nt[gt];I.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,I.__webglColorRenderbuffer[gt]);const Ht=s.convert(yt.format,yt.colorSpace),ht=s.convert(yt.type),Ct=S(yt.internalFormat,Ht,ht,yt.colorSpace,C.isXRRenderTarget===!0),It=ot(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Ct,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,I.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(I.__webglDepthRenderbuffer=n.createRenderbuffer(),st(I.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),N(n.TEXTURE_CUBE_MAP,x);for(let gt=0;gt<6;gt++)if(x.mipmaps&&x.mipmaps.length>0)for(let yt=0;yt<x.mipmaps.length;yt++)tt(I.__webglFramebuffer[gt][yt],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt);else tt(I.__webglFramebuffer[gt],C,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let gt=0,yt=nt.length;gt<yt;gt++){const Ht=nt[gt],ht=i.get(Ht);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),N(n.TEXTURE_2D,Ht),tt(I.__webglFramebuffer,C,Ht,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,0),m(Ht)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,Q.__webglTexture),N(gt,x),x.mipmaps&&x.mipmaps.length>0)for(let yt=0;yt<x.mipmaps.length;yt++)tt(I.__webglFramebuffer[yt],C,x,n.COLOR_ATTACHMENT0,gt,yt);else tt(I.__webglFramebuffer,C,x,n.COLOR_ATTACHMENT0,gt,0);m(x)&&p(gt),e.unbindTexture()}C.depthBuffer&&pt(C)}function Y(C){const x=C.textures;for(let I=0,Q=x.length;I<Q;I++){const nt=x[I];if(m(nt)){const et=R(C),Et=i.get(nt).__webglTexture;e.bindTexture(et,Et),p(et),e.unbindTexture()}}}const rt=[],b=[];function mt(C){if(C.samples>0){if(_t(C)===!1){const x=C.textures,I=C.width,Q=C.height;let nt=n.COLOR_BUFFER_BIT;const et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(C),gt=x.length>1;if(gt)for(let yt=0;yt<x.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let yt=0;yt<x.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);const Ht=i.get(x[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ht,0)}n.blitFramebuffer(0,0,I,Q,0,0,I,Q,nt,n.NEAREST),c===!0&&(rt.length=0,b.length=0,rt.push(n.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(rt.push(et),b.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,b)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let yt=0;yt<x.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);const Ht=i.get(x[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const x=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ot(C){return Math.min(r.maxSamples,C.samples)}function _t(C){const x=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function dt(C){const x=o.render.frame;u.get(C)!==x&&(u.set(C,x),C.update())}function Dt(C,x){const I=C.colorSpace,Q=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||I!==cr&&I!==Un&&(Jt.getTransfer(I)===ne?(Q!==Je||nt!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),x}function St(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=X,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=xt,this.setupRenderTarget=at,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=_t}function b_(n,t){function e(i,r=Un){let s;const o=Jt.getTransfer(r);if(i===Hn)return n.UNSIGNED_BYTE;if(i===$a)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Za)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_u)return n.BYTE;if(i===vu)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===Ya)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===$r)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===yu)return n.RGB;if(i===Je)return n.RGBA;if(i===Su)return n.LUMINANCE;if(i===Eu)return n.LUMINANCE_ALPHA;if(i===Ji)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===Tu)return n.RED;if(i===Ka)return n.RED_INTEGER;if(i===bu)return n.RG;if(i===Ja)return n.RG_INTEGER;if(i===ja)return n.RGBA_INTEGER;if(i===Ds||i===Is||i===Us||i===Ns)if(o===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ds)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ds)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Is)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Us)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ns)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===la||i===ua||i===ha||i===fa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===la)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ua)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ha)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===da||i===pa||i===ma)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===da||i===pa)return o===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ma)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ga||i===_a||i===va||i===xa||i===Ma||i===ya||i===Sa||i===Ea||i===Ta||i===ba||i===wa||i===Aa||i===Ca||i===Ra)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ga)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_a)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===va)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xa)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ma)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ya)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sa)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ea)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ta)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ba)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wa)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Aa)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ca)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ra)return o===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fs||i===Pa||i===La)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Fs)return o===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===La)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wu||i===Da||i===Ia||i===Ua)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fs)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Da)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ia)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ua)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const w_={type:"move"};class Oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w_)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new we;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`;class R_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new pe,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new yn({vertexShader:A_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Ve(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P_ extends dr{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null;const _=new R_,m=e.getContextAttributes();let p=null,R=null;const S=[],v=[],T=new vt;let w=null;const A=new He;A.viewport=new ie;const L=new He;L.viewport=new ie;const y=[A,L],M=new Zd;let P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let k=S[D];return k===void 0&&(k=new Oo,S[D]=k),k.getTargetRaySpace()},this.getControllerGrip=function(D){let k=S[D];return k===void 0&&(k=new Oo,S[D]=k),k.getGripSpace()},this.getHand=function(D){let k=S[D];return k===void 0&&(k=new Oo,S[D]=k),k.getHandSpace()};function U(D){const k=v.indexOf(D.inputSource);if(k===-1)return;const tt=S[k];tt!==void 0&&(tt.update(D.inputSource,D.frame,l||o),tt.dispatchEvent({type:D.type,data:D.inputSource}))}function Z(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",$);for(let D=0;D<S.length;D++){const k=v[D];k!==null&&(v[D]=null,S[D].disconnect(k))}P=null,X=null,_.reset(),t.setRenderTarget(p),d=null,f=null,h=null,r=null,R=null,B.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){s=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(D){if(r=D,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),r.renderState.layers===void 0){const k={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,k),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),R=new ii(d.framebufferWidth,d.framebufferHeight,{format:Je,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let k=null,tt=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=m.stencil?ar:Ji,tt=m.stencil?or:Si);const ut={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:s};h=new XRWebGLBinding(r,e),f=h.createProjectionLayer(ut),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),R=new ii(f.textureWidth,f.textureHeight,{format:Je,type:Hn,depthTexture:new zu(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),B.setContext(r),B.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(D){for(let k=0;k<D.removed.length;k++){const tt=D.removed[k],st=v.indexOf(tt);st>=0&&(v[st]=null,S[st].disconnect(tt))}for(let k=0;k<D.added.length;k++){const tt=D.added[k];let st=v.indexOf(tt);if(st===-1){for(let pt=0;pt<S.length;pt++)if(pt>=v.length){v.push(tt),st=pt;break}else if(v[pt]===null){v[pt]=tt,st=pt;break}if(st===-1)break}const ut=S[st];ut&&ut.connect(tt)}}const W=new F,j=new F;function q(D,k,tt){W.setFromMatrixPosition(k.matrixWorld),j.setFromMatrixPosition(tt.matrixWorld);const st=W.distanceTo(j),ut=k.projectionMatrix.elements,pt=tt.projectionMatrix.elements,xt=ut[14]/(ut[10]-1),at=ut[14]/(ut[10]+1),Y=(ut[9]+1)/ut[5],rt=(ut[9]-1)/ut[5],b=(ut[8]-1)/ut[0],mt=(pt[8]+1)/pt[0],ot=xt*b,_t=xt*mt,dt=st/(-b+mt),Dt=dt*-b;if(k.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Dt),D.translateZ(dt),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),ut[10]===-1)D.projectionMatrix.copy(k.projectionMatrix),D.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const St=xt+dt,C=at+dt,x=ot-Dt,I=_t+(st-Dt),Q=Y*at/C*St,nt=rt*at/C*St;D.projectionMatrix.makePerspective(x,I,Q,nt,St,C),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function ct(D,k){k===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(k.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(r===null)return;let k=D.near,tt=D.far;_.texture!==null&&(_.depthNear>0&&(k=_.depthNear),_.depthFar>0&&(tt=_.depthFar)),M.near=L.near=A.near=k,M.far=L.far=A.far=tt,(P!==M.near||X!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,X=M.far),A.layers.mask=D.layers.mask|2,L.layers.mask=D.layers.mask|4,M.layers.mask=A.layers.mask|L.layers.mask;const st=D.parent,ut=M.cameras;ct(M,st);for(let pt=0;pt<ut.length;pt++)ct(ut[pt],st);ut.length===2?q(M,A,L):M.projectionMatrix.copy(A.projectionMatrix),V(D,M,st)};function V(D,k,tt){tt===null?D.matrix.copy(k.matrixWorld):(D.matrix.copy(tt.matrixWorld),D.matrix.invert(),D.matrix.multiply(k.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(k.projectionMatrix),D.projectionMatrixInverse.copy(k.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=kr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(D){c=D,f!==null&&(f.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let H=null;function N(D,k){if(u=k.getViewerPose(l||o),g=k,u!==null){const tt=u.views;d!==null&&(t.setRenderTargetFramebuffer(R,d.framebuffer),t.setRenderTarget(R));let st=!1;tt.length!==M.cameras.length&&(M.cameras.length=0,st=!0);for(let pt=0;pt<tt.length;pt++){const xt=tt[pt];let at=null;if(d!==null)at=d.getViewport(xt);else{const rt=h.getViewSubImage(f,xt);at=rt.viewport,pt===0&&(t.setRenderTargetTextures(R,rt.colorTexture,f.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(R))}let Y=y[pt];Y===void 0&&(Y=new He,Y.layers.enable(pt),Y.viewport=new ie,y[pt]=Y),Y.matrix.fromArray(xt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(xt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(at.x,at.y,at.width,at.height),pt===0&&(M.matrix.copy(Y.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),st===!0&&M.cameras.push(Y)}const ut=r.enabledFeatures;if(ut&&ut.includes("depth-sensing")){const pt=h.getDepthInformation(tt[0]);pt&&pt.isValid&&pt.texture&&_.init(t,pt,r.renderState)}}for(let tt=0;tt<S.length;tt++){const st=v[tt],ut=S[tt];st!==null&&ut!==void 0&&ut.update(st,k,l||o)}H&&H(D,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),g=null}const B=new Zu;B.setAnimationLoop(N),this.setAnimationLoop=function(D){H=D},this.dispose=function(){}}}const fi=new Mn,L_=new ae;function D_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Fu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,R,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,R,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const R=t.get(p),S=R.envMap,v=R.envMapRotation;S&&(m.envMap.value=S,fi.copy(v),fi.x*=-1,fi.y*=-1,fi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(fi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,R,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*R,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,R){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const R=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function I_(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,S){const v=S.program;i.uniformBlockBinding(R,v)}function l(R,S){let v=r[R.id];v===void 0&&(g(R),v=u(R),r[R.id]=v,R.addEventListener("dispose",m));const T=S.program;i.updateUBOMapping(R,T);const w=t.render.frame;s[R.id]!==w&&(f(R),s[R.id]=w)}function u(R){const S=h();R.__bindingPointIndex=S;const v=n.createBuffer(),T=R.__size,w=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,v),v}function h(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){const S=r[R.id],v=R.uniforms,T=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,A=v.length;w<A;w++){const L=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,M=L.length;y<M;y++){const P=L[y];if(d(P,w,y,T)===!0){const X=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let Z=0;for(let $=0;$<U.length;$++){const W=U[$],j=_(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,X+Z,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,Z),Z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(R,S,v,T){const w=R.value,A=S+"_"+v;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const L=T[A];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return T[A]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(R){const S=R.uniforms;let v=0;const T=16;for(let A=0,L=S.length;A<L;A++){const y=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,P=y.length;M<P;M++){const X=y[M],U=Array.isArray(X.value)?X.value:[X.value];for(let Z=0,$=U.length;Z<$;Z++){const W=U[Z],j=_(W),q=v%T,ct=q%j.boundary,V=q+ct;v+=ct,V!==0&&T-V<j.storage&&(v+=T-V),X.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=v,v+=j.storage}}}const w=v%T;return w>0&&(v+=T-w),R.__size=v,R.__cache={},this}function _(R){const S={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(S.boundary=4,S.storage=4):R.isVector2?(S.boundary=8,S.storage=8):R.isVector3||R.isColor?(S.boundary=16,S.storage=12):R.isVector4?(S.boundary=16,S.storage=16):R.isMatrix3?(S.boundary=48,S.storage=48):R.isMatrix4?(S.boundary=64,S.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),S}function m(R){const S=R.target;S.removeEventListener("dispose",m);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const R in r)n.deleteBuffer(r[R]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class U_{constructor(t={}){const{canvas:e=If(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const R=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=ei,this.toneMappingExposure=1;const v=this;let T=!1,w=0,A=0,L=null,y=-1,M=null;const P=new ie,X=new ie;let U=null;const Z=new qt(0);let $=0,W=e.width,j=e.height,q=1,ct=null,V=null;const H=new ie(0,0,W,j),N=new ie(0,0,W,j);let B=!1;const D=new ic;let k=!1,tt=!1;const st=new ae,ut=new ae,pt=new F,xt=new ie,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function rt(){return L===null?q:1}let b=i;function mt(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qa}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",wt,!1),b===null){const z="webgl2";if(b=mt(z,E),b===null)throw mt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ot,_t,dt,Dt,St,C,x,I,Q,nt,et,Et,gt,yt,Ht,ht,Ct,It,Ft,Rt,Yt,Vt,re,O;function Tt(){ot=new G0(b),ot.init(),Vt=new b_(b,ot),_t=new O0(b,ot,t,Vt),dt=new E_(b,ot),_t.reverseDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),Dt=new q0(b),St=new u_,C=new T_(b,ot,dt,St,_t,Vt,Dt),x=new k0(v),I=new V0(v),Q=new Qd(b),re=new N0(b,Q),nt=new W0(b,Q,Dt,re),et=new $0(b,nt,Q,Dt),Ft=new Y0(b,_t,C),ht=new B0(St),Et=new l_(v,x,I,ot,_t,re,ht),gt=new D_(v,St),yt=new f_,Ht=new v_(ot),It=new U0(v,x,I,dt,et,d,c),Ct=new y_(v,et,_t),O=new I_(b,Dt,_t,dt),Rt=new F0(b,ot,Dt),Yt=new X0(b,ot,Dt),Dt.programs=Et.programs,v.capabilities=_t,v.extensions=ot,v.properties=St,v.renderLists=yt,v.shadowMap=Ct,v.state=dt,v.info=Dt}Tt();const it=new P_(v,b);this.xr=it,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const E=ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(W,j,!1))},this.getSize=function(E){return E.set(W,j)},this.setSize=function(E,z,K=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,j=z,e.width=Math.floor(E*q),e.height=Math.floor(z*q),K===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(W*q,j*q).floor()},this.setDrawingBufferSize=function(E,z,K){W=E,j=z,q=K,e.width=Math.floor(E*K),e.height=Math.floor(z*K),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(H)},this.setViewport=function(E,z,K,J){E.isVector4?H.set(E.x,E.y,E.z,E.w):H.set(E,z,K,J),dt.viewport(P.copy(H).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(N)},this.setScissor=function(E,z,K,J){E.isVector4?N.set(E.x,E.y,E.z,E.w):N.set(E,z,K,J),dt.scissor(X.copy(N).multiplyScalar(q).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(E){dt.setScissorTest(B=E)},this.setOpaqueSort=function(E){ct=E},this.setTransparentSort=function(E){V=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(E=!0,z=!0,K=!0){let J=0;if(E){let G=!1;if(L!==null){const ft=L.texture.format;G=ft===ja||ft===Ja||ft===Ka}if(G){const ft=L.texture.type,bt=ft===Hn||ft===Si||ft===Br||ft===or||ft===$a||ft===Za,Pt=It.getClearColor(),Lt=It.getClearAlpha(),Ot=Pt.r,Bt=Pt.g,Ut=Pt.b;bt?(g[0]=Ot,g[1]=Bt,g[2]=Ut,g[3]=Lt,b.clearBufferuiv(b.COLOR,0,g)):(_[0]=Ot,_[1]=Bt,_[2]=Ut,_[3]=Lt,b.clearBufferiv(b.COLOR,0,_))}else J|=b.COLOR_BUFFER_BIT}z&&(J|=b.DEPTH_BUFFER_BIT),K&&(J|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),It.dispose(),yt.dispose(),Ht.dispose(),St.dispose(),x.dispose(),I.dispose(),et.dispose(),re.dispose(),O.dispose(),Et.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ec),it.removeEventListener("sessionend",Tc),si.stop()};function lt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=Dt.autoReset,z=Ct.enabled,K=Ct.autoUpdate,J=Ct.needsUpdate,G=Ct.type;Tt(),Dt.autoReset=E,Ct.enabled=z,Ct.autoUpdate=K,Ct.needsUpdate=J,Ct.type=G}function wt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function kt(E){const z=E.target;z.removeEventListener("dispose",kt),ue(z)}function ue(E){ye(E),St.remove(E)}function ye(E){const z=St.get(E).programs;z!==void 0&&(z.forEach(function(K){Et.releaseProgram(K)}),E.isShaderMaterial&&Et.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,K,J,G,ft){z===null&&(z=at);const bt=G.isMesh&&G.matrixWorld.determinant()<0,Pt=wh(E,z,K,J,G);dt.setMaterial(J,bt);let Lt=K.index,Ot=1;if(J.wireframe===!0){if(Lt=nt.getWireframeAttribute(K),Lt===void 0)return;Ot=2}const Bt=K.drawRange,Ut=K.attributes.position;let $t=Bt.start*Ot,jt=(Bt.start+Bt.count)*Ot;ft!==null&&($t=Math.max($t,ft.start*Ot),jt=Math.min(jt,(ft.start+ft.count)*Ot)),Lt!==null?($t=Math.max($t,0),jt=Math.min(jt,Lt.count)):Ut!=null&&($t=Math.max($t,0),jt=Math.min(jt,Ut.count));const fe=jt-$t;if(fe<0||fe===1/0)return;re.setup(G,J,Pt,K,Lt);let he,Kt=Rt;if(Lt!==null&&(he=Q.get(Lt),Kt=Yt,Kt.setIndex(he)),G.isMesh)J.wireframe===!0?(dt.setLineWidth(J.wireframeLinewidth*rt()),Kt.setMode(b.LINES)):Kt.setMode(b.TRIANGLES);else if(G.isLine){let Nt=J.linewidth;Nt===void 0&&(Nt=1),dt.setLineWidth(Nt*rt()),G.isLineSegments?Kt.setMode(b.LINES):G.isLineLoop?Kt.setMode(b.LINE_LOOP):Kt.setMode(b.LINE_STRIP)}else G.isPoints?Kt.setMode(b.POINTS):G.isSprite&&Kt.setMode(b.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Kt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Kt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Nt=G._multiDrawStarts,ve=G._multiDrawCounts,Qt=G._multiDrawCount,tn=Lt?Q.get(Lt).bytesPerElement:1,Ai=St.get(J).currentProgram.getUniforms();for(let Oe=0;Oe<Qt;Oe++)Ai.setValue(b,"_gl_DrawID",Oe),Kt.render(Nt[Oe]/tn,ve[Oe])}else if(G.isInstancedMesh)Kt.renderInstances($t,fe,G.count);else if(K.isInstancedBufferGeometry){const Nt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ve=Math.min(K.instanceCount,Nt);Kt.renderInstances($t,fe,ve)}else Kt.render($t,fe)};function ee(E,z,K){E.transparent===!0&&E.side===Ie&&E.forceSinglePass===!1?(E.side=Fe,E.needsUpdate=!0,ns(E,z,K),E.side=ni,E.needsUpdate=!0,ns(E,z,K),E.side=Ie):ns(E,z,K)}this.compile=function(E,z,K=null){K===null&&(K=E),p=Ht.get(K),p.init(z),S.push(p),K.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),E!==K&&E.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const J=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ft=G.material;if(ft)if(Array.isArray(ft))for(let bt=0;bt<ft.length;bt++){const Pt=ft[bt];ee(Pt,K,G),J.add(Pt)}else ee(ft,K,G),J.add(ft)}),S.pop(),p=null,J},this.compileAsync=function(E,z,K=null){const J=this.compile(E,z,K);return new Promise(G=>{function ft(){if(J.forEach(function(bt){St.get(bt).currentProgram.isReady()&&J.delete(bt)}),J.size===0){G(E);return}setTimeout(ft,10)}ot.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Qe=null;function En(E){Qe&&Qe(E)}function Ec(){si.stop()}function Tc(){si.start()}const si=new Zu;si.setAnimationLoop(En),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(E){Qe=E,it.setAnimationLoop(E),E===null?si.stop():si.start()},it.addEventListener("sessionstart",Ec),it.addEventListener("sessionend",Tc),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(z),z=it.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,z,L),p=Ht.get(E,S.length),p.init(z),S.push(p),ut.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),D.setFromProjectionMatrix(ut),tt=this.localClippingEnabled,k=ht.init(this.clippingPlanes,tt),m=yt.get(E,R.length),m.init(),R.push(m),it.enabled===!0&&it.isPresenting===!0){const ft=v.xr.getDepthSensingMesh();ft!==null&&no(ft,z,-1/0,v.sortObjects)}no(E,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ct,V),Y=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Y&&It.addToRenderList(m,E),this.info.render.frame++,k===!0&&ht.beginShadows();const K=p.state.shadowsArray;Ct.render(K,E,z),k===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,G=m.transmissive;if(p.setupLights(),z.isArrayCamera){const ft=z.cameras;if(G.length>0)for(let bt=0,Pt=ft.length;bt<Pt;bt++){const Lt=ft[bt];wc(J,G,E,Lt)}Y&&It.render(E);for(let bt=0,Pt=ft.length;bt<Pt;bt++){const Lt=ft[bt];bc(m,E,Lt,Lt.viewport)}}else G.length>0&&wc(J,G,E,z),Y&&It.render(E),bc(m,E,z);L!==null&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(v,E,z),re.resetDefaultState(),y=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],k===!0&&ht.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?m=R[R.length-1]:m=null};function no(E,z,K,J){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||D.intersectsSprite(E)){J&&xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ut);const bt=et.update(E),Pt=E.material;Pt.visible&&m.push(E,bt,Pt,K,xt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||D.intersectsObject(E))){const bt=et.update(E),Pt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),xt.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),xt.copy(bt.boundingSphere.center)),xt.applyMatrix4(E.matrixWorld).applyMatrix4(ut)),Array.isArray(Pt)){const Lt=bt.groups;for(let Ot=0,Bt=Lt.length;Ot<Bt;Ot++){const Ut=Lt[Ot],$t=Pt[Ut.materialIndex];$t&&$t.visible&&m.push(E,bt,$t,K,xt.z,Ut)}}else Pt.visible&&m.push(E,bt,Pt,K,xt.z,null)}}const ft=E.children;for(let bt=0,Pt=ft.length;bt<Pt;bt++)no(ft[bt],z,K,J)}function bc(E,z,K,J){const G=E.opaque,ft=E.transmissive,bt=E.transparent;p.setupLightsView(K),k===!0&&ht.setGlobalState(v.clippingPlanes,K),J&&dt.viewport(P.copy(J)),G.length>0&&es(G,z,K),ft.length>0&&es(ft,z,K),bt.length>0&&es(bt,z,K),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function wc(E,z,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new ii(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?$r:Hn,minFilter:Nn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const ft=p.state.transmissionRenderTarget[J.id],bt=J.viewport||P;ft.setSize(bt.z,bt.w);const Pt=v.getRenderTarget();v.setRenderTarget(ft),v.getClearColor(Z),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),Y&&It.render(K);const Lt=v.toneMapping;v.toneMapping=ei;const Ot=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),k===!0&&ht.setGlobalState(v.clippingPlanes,J),es(E,K,J),C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Ut=0,$t=z.length;Ut<$t;Ut++){const jt=z[Ut],fe=jt.object,he=jt.geometry,Kt=jt.material,Nt=jt.group;if(Kt.side===Ie&&fe.layers.test(J.layers)){const ve=Kt.side;Kt.side=Fe,Kt.needsUpdate=!0,Ac(fe,K,J,he,Kt,Nt),Kt.side=ve,Kt.needsUpdate=!0,Bt=!0}}Bt===!0&&(C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft))}v.setRenderTarget(Pt),v.setClearColor(Z,$),Ot!==void 0&&(J.viewport=Ot),v.toneMapping=Lt}function es(E,z,K){const J=z.isScene===!0?z.overrideMaterial:null;for(let G=0,ft=E.length;G<ft;G++){const bt=E[G],Pt=bt.object,Lt=bt.geometry,Ot=J===null?bt.material:J,Bt=bt.group;Pt.layers.test(K.layers)&&Ac(Pt,z,K,Lt,Ot,Bt)}}function Ac(E,z,K,J,G,ft){E.onBeforeRender(v,z,K,J,G,ft),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(v,z,K,J,E,ft),G.transparent===!0&&G.side===Ie&&G.forceSinglePass===!1?(G.side=Fe,G.needsUpdate=!0,v.renderBufferDirect(K,z,J,G,E,ft),G.side=ni,G.needsUpdate=!0,v.renderBufferDirect(K,z,J,G,E,ft),G.side=Ie):v.renderBufferDirect(K,z,J,G,E,ft),E.onAfterRender(v,z,K,J,G,ft)}function ns(E,z,K){z.isScene!==!0&&(z=at);const J=St.get(E),G=p.state.lights,ft=p.state.shadowsArray,bt=G.state.version,Pt=Et.getParameters(E,G.state,ft,z,K),Lt=Et.getProgramCacheKey(Pt);let Ot=J.programs;J.environment=E.isMeshStandardMaterial?z.environment:null,J.fog=z.fog,J.envMap=(E.isMeshStandardMaterial?I:x).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",kt),Ot=new Map,J.programs=Ot);let Bt=Ot.get(Lt);if(Bt!==void 0){if(J.currentProgram===Bt&&J.lightsStateVersion===bt)return Rc(E,Pt),Bt}else Pt.uniforms=Et.getUniforms(E),E.onBeforeCompile(Pt,v),Bt=Et.acquireProgram(Pt,Lt),Ot.set(Lt,Bt),J.uniforms=Pt.uniforms;const Ut=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=ht.uniform),Rc(E,Pt),J.needsLights=Ch(E),J.lightsStateVersion=bt,J.needsLights&&(Ut.ambientLightColor.value=G.state.ambient,Ut.lightProbe.value=G.state.probe,Ut.directionalLights.value=G.state.directional,Ut.directionalLightShadows.value=G.state.directionalShadow,Ut.spotLights.value=G.state.spot,Ut.spotLightShadows.value=G.state.spotShadow,Ut.rectAreaLights.value=G.state.rectArea,Ut.ltc_1.value=G.state.rectAreaLTC1,Ut.ltc_2.value=G.state.rectAreaLTC2,Ut.pointLights.value=G.state.point,Ut.pointLightShadows.value=G.state.pointShadow,Ut.hemisphereLights.value=G.state.hemi,Ut.directionalShadowMap.value=G.state.directionalShadowMap,Ut.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ut.spotShadowMap.value=G.state.spotShadowMap,Ut.spotLightMatrix.value=G.state.spotLightMatrix,Ut.spotLightMap.value=G.state.spotLightMap,Ut.pointShadowMap.value=G.state.pointShadowMap,Ut.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=Bt,J.uniformsList=null,Bt}function Cc(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=Os.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Rc(E,z){const K=St.get(E);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function wh(E,z,K,J,G){z.isScene!==!0&&(z=at),C.resetTextureUnits();const ft=z.fog,bt=J.isMeshStandardMaterial?z.environment:null,Pt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:cr,Lt=(J.isMeshStandardMaterial?I:x).get(J.envMap||bt),Ot=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Bt=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ut=!!K.morphAttributes.position,$t=!!K.morphAttributes.normal,jt=!!K.morphAttributes.color;let fe=ei;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(fe=v.toneMapping);const he=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Kt=he!==void 0?he.length:0,Nt=St.get(J),ve=p.state.lights;if(k===!0&&(tt===!0||E!==M)){const Ce=E===M&&J.id===y;ht.setState(J,E,Ce)}let Qt=!1;J.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==ve.state.version||Nt.outputColorSpace!==Pt||G.isBatchedMesh&&Nt.batching===!1||!G.isBatchedMesh&&Nt.batching===!0||G.isBatchedMesh&&Nt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Nt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Nt.instancing===!1||!G.isInstancedMesh&&Nt.instancing===!0||G.isSkinnedMesh&&Nt.skinning===!1||!G.isSkinnedMesh&&Nt.skinning===!0||G.isInstancedMesh&&Nt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Nt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Nt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Nt.instancingMorph===!1&&G.morphTexture!==null||Nt.envMap!==Lt||J.fog===!0&&Nt.fog!==ft||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ht.numPlanes||Nt.numIntersection!==ht.numIntersection)||Nt.vertexAlphas!==Ot||Nt.vertexTangents!==Bt||Nt.morphTargets!==Ut||Nt.morphNormals!==$t||Nt.morphColors!==jt||Nt.toneMapping!==fe||Nt.morphTargetsCount!==Kt)&&(Qt=!0):(Qt=!0,Nt.__version=J.version);let tn=Nt.currentProgram;Qt===!0&&(tn=ns(J,z,G));let Ai=!1,Oe=!1,_r=!1;const ce=tn.getUniforms(),Xe=Nt.uniforms;if(dt.useProgram(tn.program)&&(Ai=!0,Oe=!0,_r=!0),J.id!==y&&(y=J.id,Oe=!0),Ai||M!==E){dt.buffers.depth.getReversed()?(st.copy(E.projectionMatrix),Nf(st),Ff(st),ce.setValue(b,"projectionMatrix",st)):ce.setValue(b,"projectionMatrix",E.projectionMatrix),ce.setValue(b,"viewMatrix",E.matrixWorldInverse);const De=ce.map.cameraPosition;De!==void 0&&De.setValue(b,pt.setFromMatrixPosition(E.matrixWorld)),_t.logarithmicDepthBuffer&&ce.setValue(b,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ce.setValue(b,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Oe=!0,_r=!0)}if(G.isSkinnedMesh){ce.setOptional(b,G,"bindMatrix"),ce.setOptional(b,G,"bindMatrixInverse");const Ce=G.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ce.setValue(b,"boneTexture",Ce.boneTexture,C))}G.isBatchedMesh&&(ce.setOptional(b,G,"batchingTexture"),ce.setValue(b,"batchingTexture",G._matricesTexture,C),ce.setOptional(b,G,"batchingIdTexture"),ce.setValue(b,"batchingIdTexture",G._indirectTexture,C),ce.setOptional(b,G,"batchingColorTexture"),G._colorsTexture!==null&&ce.setValue(b,"batchingColorTexture",G._colorsTexture,C));const qe=K.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&Ft.update(G,K,tn),(Oe||Nt.receiveShadow!==G.receiveShadow)&&(Nt.receiveShadow=G.receiveShadow,ce.setValue(b,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Xe.envMap.value=Lt,Xe.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&z.environment!==null&&(Xe.envMapIntensity.value=z.environmentIntensity),Oe&&(ce.setValue(b,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&Ah(Xe,_r),ft&&J.fog===!0&&gt.refreshFogUniforms(Xe,ft),gt.refreshMaterialUniforms(Xe,J,q,j,p.state.transmissionRenderTarget[E.id]),Os.upload(b,Cc(Nt),Xe,C)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Os.upload(b,Cc(Nt),Xe,C),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ce.setValue(b,"center",G.center),ce.setValue(b,"modelViewMatrix",G.modelViewMatrix),ce.setValue(b,"normalMatrix",G.normalMatrix),ce.setValue(b,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Ce=J.uniformsGroups;for(let De=0,io=Ce.length;De<io;De++){const oi=Ce[De];O.update(oi,tn),O.bind(oi,tn)}}return tn}function Ah(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Ch(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,z,K){St.get(E.texture).__webglTexture=z,St.get(E.depthTexture).__webglTexture=K;const J=St.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){const K=St.get(E);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,K=0){L=E,w=z,A=K;let J=!0,G=null,ft=!1,bt=!1;if(E){const Lt=St.get(E);if(Lt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(b.FRAMEBUFFER,null),J=!1;else if(Lt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Lt.__hasExternalTextures)C.rebindTextures(E,St.get(E.texture).__webglTexture,St.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ut=E.depthTexture;if(Lt.__boundDepthTexture!==Ut){if(Ut!==null&&St.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(bt=!0);const Bt=St.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[z])?G=Bt[z][K]:G=Bt[z],ft=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?G=St.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?G=Bt[K]:G=Bt,P.copy(E.viewport),X.copy(E.scissor),U=E.scissorTest}else P.copy(H).multiplyScalar(q).floor(),X.copy(N).multiplyScalar(q).floor(),U=B;if(dt.bindFramebuffer(b.FRAMEBUFFER,G)&&J&&dt.drawBuffers(E,G),dt.viewport(P),dt.scissor(X),dt.setScissorTest(U),ft){const Lt=St.get(E.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+z,Lt.__webglTexture,K)}else if(bt){const Lt=St.get(E.texture),Ot=z||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Lt.__webglTexture,K||0,Ot)}y=-1},this.readRenderTargetPixels=function(E,z,K,J,G,ft,bt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){dt.bindFramebuffer(b.FRAMEBUFFER,Pt);try{const Lt=E.texture,Ot=Lt.format,Bt=Lt.type;if(!_t.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-J&&K>=0&&K<=E.height-G&&b.readPixels(z,K,J,G,Vt.convert(Ot),Vt.convert(Bt),ft)}finally{const Lt=L!==null?St.get(L).__webglFramebuffer:null;dt.bindFramebuffer(b.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(E,z,K,J,G,ft,bt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){const Lt=E.texture,Ot=Lt.format,Bt=Lt.type;if(!_t.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-J&&K>=0&&K<=E.height-G){dt.bindFramebuffer(b.FRAMEBUFFER,Pt);const Ut=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Ut),b.bufferData(b.PIXEL_PACK_BUFFER,ft.byteLength,b.STREAM_READ),b.readPixels(z,K,J,G,Vt.convert(Ot),Vt.convert(Bt),0);const $t=L!==null?St.get(L).__webglFramebuffer:null;dt.bindFramebuffer(b.FRAMEBUFFER,$t);const jt=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Uf(b,jt,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Ut),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,ft),b.deleteBuffer(Ut),b.deleteSync(jt),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,K=0){E.isTexture!==!0&&(Wi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);const J=Math.pow(2,-K),G=Math.floor(E.image.width*J),ft=Math.floor(E.image.height*J),bt=z!==null?z.x:0,Pt=z!==null?z.y:0;C.setTexture2D(E,0),b.copyTexSubImage2D(b.TEXTURE_2D,K,0,0,bt,Pt,G,ft),dt.unbindTexture()};const Rh=b.createFramebuffer(),Ph=b.createFramebuffer();this.copyTextureToTexture=function(E,z,K=null,J=null,G=0,ft=null){E.isTexture!==!0&&(Wi("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,E=arguments[1],z=arguments[2],ft=arguments[3]||0,K=null),ft===null&&(G!==0?(Wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=G,G=0):ft=0);let bt,Pt,Lt,Ot,Bt,Ut,$t,jt,fe;const he=E.isCompressedTexture?E.mipmaps[ft]:E.image;if(K!==null)bt=K.max.x-K.min.x,Pt=K.max.y-K.min.y,Lt=K.isBox3?K.max.z-K.min.z:1,Ot=K.min.x,Bt=K.min.y,Ut=K.isBox3?K.min.z:0;else{const qe=Math.pow(2,-G);bt=Math.floor(he.width*qe),Pt=Math.floor(he.height*qe),E.isDataArrayTexture?Lt=he.depth:E.isData3DTexture?Lt=Math.floor(he.depth*qe):Lt=1,Ot=0,Bt=0,Ut=0}J!==null?($t=J.x,jt=J.y,fe=J.z):($t=0,jt=0,fe=0);const Kt=Vt.convert(z.format),Nt=Vt.convert(z.type);let ve;z.isData3DTexture?(C.setTexture3D(z,0),ve=b.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),ve=b.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),ve=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,z.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,z.unpackAlignment);const Qt=b.getParameter(b.UNPACK_ROW_LENGTH),tn=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Ai=b.getParameter(b.UNPACK_SKIP_PIXELS),Oe=b.getParameter(b.UNPACK_SKIP_ROWS),_r=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,he.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,he.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ot),b.pixelStorei(b.UNPACK_SKIP_ROWS,Bt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Ut);const ce=E.isDataArrayTexture||E.isData3DTexture,Xe=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const qe=St.get(E),Ce=St.get(z),De=St.get(qe.__renderTarget),io=St.get(Ce.__renderTarget);dt.bindFramebuffer(b.READ_FRAMEBUFFER,De.__webglFramebuffer),dt.bindFramebuffer(b.DRAW_FRAMEBUFFER,io.__webglFramebuffer);for(let oi=0;oi<Lt;oi++)ce&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,St.get(E).__webglTexture,G,Ut+oi),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,St.get(z).__webglTexture,ft,fe+oi)),b.blitFramebuffer(Ot,Bt,bt,Pt,$t,jt,bt,Pt,b.DEPTH_BUFFER_BIT,b.NEAREST);dt.bindFramebuffer(b.READ_FRAMEBUFFER,null),dt.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||St.has(E)){const qe=St.get(E),Ce=St.get(z);dt.bindFramebuffer(b.READ_FRAMEBUFFER,Rh),dt.bindFramebuffer(b.DRAW_FRAMEBUFFER,Ph);for(let De=0;De<Lt;De++)ce?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,qe.__webglTexture,G,Ut+De):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,qe.__webglTexture,G),Xe?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ce.__webglTexture,ft,fe+De):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ce.__webglTexture,ft),G!==0?b.blitFramebuffer(Ot,Bt,bt,Pt,$t,jt,bt,Pt,b.COLOR_BUFFER_BIT,b.NEAREST):Xe?b.copyTexSubImage3D(ve,ft,$t,jt,fe+De,Ot,Bt,bt,Pt):b.copyTexSubImage2D(ve,ft,$t,jt,Ot,Bt,bt,Pt);dt.bindFramebuffer(b.READ_FRAMEBUFFER,null),dt.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else Xe?E.isDataTexture||E.isData3DTexture?b.texSubImage3D(ve,ft,$t,jt,fe,bt,Pt,Lt,Kt,Nt,he.data):z.isCompressedArrayTexture?b.compressedTexSubImage3D(ve,ft,$t,jt,fe,bt,Pt,Lt,Kt,he.data):b.texSubImage3D(ve,ft,$t,jt,fe,bt,Pt,Lt,Kt,Nt,he):E.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,ft,$t,jt,bt,Pt,Kt,Nt,he.data):E.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,ft,$t,jt,he.width,he.height,Kt,he.data):b.texSubImage2D(b.TEXTURE_2D,ft,$t,jt,bt,Pt,Kt,Nt,he);b.pixelStorei(b.UNPACK_ROW_LENGTH,Qt),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,tn),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ai),b.pixelStorei(b.UNPACK_SKIP_ROWS,Oe),b.pixelStorei(b.UNPACK_SKIP_IMAGES,_r),ft===0&&z.generateMipmaps&&b.generateMipmap(ve),dt.unbindTexture()},this.copyTextureToTexture3D=function(E,z,K=null,J=null,G=0){return E.isTexture!==!0&&(Wi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,E=arguments[2],z=arguments[3],G=arguments[4]||0),Wi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,K,J,G)},this.initRenderTarget=function(E){St.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){w=0,A=0,L=null,dt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}const Ze={pageShade:"#e6d7b8",paperEdge:"#fffaf0",cream:"#f0e2c3",terracotta:"#d0805f",mustard:"#e3b55c",sage:"#a9bd93",teal:"#79a1a0",slate:"#8fa9bb",ink:"#9a7d58",lantern:"#ffd79a"},Ae=2.4,za=5,zl=2.35,N_=1.5,Qi={height:9,back:9,fov:34,lookAhead:2.2};function Bo(n,t){const e={n:"flat",e:"flat",s:"flat",w:"flat"};for(let i=0;i<n.length;i++)e[n[i].toLowerCase()]=t;return e}const F_=[["NS",.42],["EW",.42],["NE",.3],["NW",.3],["SE",.3],["SW",.3],["NES",.09],["NEW",.09],["NSW",.09],["ESW",.09],["NESW",.03]],O_=[["NS",.072],["EW",.072],["NE",.038],["NW",.038],["SE",.038],["SW",.038],["NES",.02],["NEW",.02],["NSW",.02],["ESW",.02],["NESW",.006]],B_=[["NS",.14,{n:"path",e:"water",s:"path",w:"water"}],["EW",.14,{n:"water",e:"path",s:"water",w:"path"}]],k_=[["meadow","meadow",5.4,.08],["hill","hill",1.5,.85],["tree","tree",1.45,.6],["house","house",.7,.42]],oe=[];(function(){for(const[t,e]of F_)oe.push({id:`path-${t}`,kind:"path",weight:e,height:.14,edges:Bo(t,"path")});for(const[t,e]of O_)oe.push({id:`river-${t}`,kind:"river",weight:e,height:.02,edges:Bo(t,"water")});for(const[t,e,i]of B_)oe.push({id:`bridge-${t}`,kind:"bridge",weight:e,height:.34,edges:i});for(const[t,e,i,r]of k_)oe.push({id:t,kind:e,weight:i,height:r,edges:Bo("","flat")})})();const js=["flat","path","water"],Qr=oe.length,sn=(1<<Qr)-1,Zt=16777216,ko=[-1,Zt,1,-Zt],th=[2,3,0,1],hc=["n","e","s","w"],Fr=oe.map(n=>n.weight),tr=oe.map(n=>n.kind),Er=oe.map(n=>n.kind==="hill"||n.kind==="tree"||n.kind==="house"),zo=new Map(oe.map((n,t)=>[n.id,t])),Or=new Map;for(let n=0;n<Qr;n++)Or.has(tr[n])||Or.set(tr[n],[]),Or.get(tr[n]).push(n);for(const n of Or.values())n.sort((t,e)=>Fr[e]-Fr[t]);const z_=oe.map(n=>hc.map(t=>1<<js.indexOf(n.edges[t]))),fc=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]];for(let n=0;n<Qr;n++)for(let t=0;t<4;t++)fc[t][js.indexOf(oe[n].edges[hc[t]])]|=1<<n;const Hl=oe.map(n=>{const t=new Int32Array(4);for(let e=0;e<4;e++)t[e]=fc[th[e]][js.indexOf(n.edges[hc[e]])];return t}),H_=Qr-12,Vl=1<<H_,eh=[],nh=[];for(let n=0;n<4;n++){const t=new Int32Array(4096);for(let i=1;i<4096;i++){const r=i&-i;t[i]=t[i^r]|Hl[31-Math.clz32(r)][n]}const e=new Int32Array(Vl);for(let i=1;i<Vl;i++){const r=i&-i,s=12+(31-Math.clz32(r));e[i]=e[i^r]|(s<Qr?Hl[s][n]:0)}eh.push(t),nh.push(e)}const Gl=[-1,-Zt,Zt-1,-Zt-1],Wl=[1,Zt,-Zt+1,Zt+1],V_=[-Zt-1,-Zt,-Zt+1,-1,1,Zt-1,Zt,Zt+1];function G_(n){return n=n>>>0,function(){n=n+1831565813>>>0;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function W_(n){if(typeof n=="number"&&Number.isFinite(n))return Math.floor(n)>>>0;const t=String(n);let e=2166136261;for(let i=0;i<t.length;i++)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return e>>>0}function X_({seed:n=1,onRevise:t=null}={}){const e=W_(n);let i=G_(e),r=new Map,s=[],o=new Map;const a=[],c=[];function l(V){for(let H=a.length-2;H>=V;H-=2)a[H].dom=a[H+1];a.length=V}function u(){let V=0;for(;V<c.length;){const H=c[V++],N=r.get(H).dom;for(let B=0;B<4;B++){const D=H+ko[B],k=eh[B][N&4095]|nh[B][N>>>12];let tt=r.get(D);if(tt===void 0){if(k===sn)continue;tt={dom:k,tile:-1},r.set(D,tt),a.push(tt,sn),c.push(D);continue}const st=tt.dom&k;if(st!==tt.dom){if(st===0)return-1;a.push(tt,tt.dom),tt.dom=st,c.push(D)}}}return 0}function h(V,H){let N=0;for(;N<2;){const B=r.get(V);if(B===void 0||B.tile<0||!Er[B.tile])break;N++,V+=H}return N}function f(V){let H=0;for(let N=0;N<8;N++){const B=r.get(V+V_[N]);B!==void 0&&B.tile>=0&&Er[B.tile]&&H++}if(H>=4)return!1;for(let N=0;N<4;N++)if(1+h(V+Gl[N],Gl[N])+h(V+Wl[N],Wl[N])>=3)return!1;return!0}function d(V,H,N){const B=[],D=[],k=f(V);let tt=0,st=H;for(;st!==0;){const pt=st&-st;st^=pt;const xt=31-Math.clz32(pt);let at=Fr[xt];!k&&Er[xt]&&(at=0),B.push(xt),D.push(at),tt+=at}const ut=[];if(N>=0&&(H&1<<N)!==0){ut.push(N);const pt=B.indexOf(N);tt-=D[pt];const xt=B.length-1;B[pt]=B[xt],D[pt]=D[xt],B.pop(),D.pop()}for(;B.length>0;){let pt=-1;if(tt>0){let at=i()*tt;for(let Y=0;Y<B.length;Y++)if(at-=D[Y],at<0){pt=Y;break}}if(pt<0){pt=B.length-1;for(let at=0;at<B.length;at++)if(D[at]>0){pt=at;break}}ut.push(B[pt]),tt-=D[pt];const xt=B.length-1;B[pt]=B[xt],D[pt]=D[xt],B.pop(),D.pop()}return ut}function g(V,H,N){const B=H.dom,D=a.length;for(let k=0;k<N.length;k++){const tt=N[k];if((B&1<<tt)!==0){if(H.dom=1<<tt,a.push(H,B),c.length=0,c.push(V),u()===0)return H.tile=tt,a.length=D,tt;l(D),H.dom=B}}return-1}function _(V,H){const N=H.dom;if(N===0)return-1;if((N&N-1)!==0)return g(V,H,d(V,N,-1));const B=31-Math.clz32(N),D=a.length;return c.length=0,c.push(V),u()!==0?(l(D),-1):(a.length=D,H.tile=B,B)}function m(V,H,N,B){const D=V*Zt+H,k=o.get(D);k!==void 0&&(k.active=!1);const tt={x:V,y:H,t:N,forced:B,active:!0};s.push(tt),o.set(D,tt)}function p(V,H){let N=0,B=H;for(;B!==0;){const k=B&-B;B^=k,N|=z_[31-Math.clz32(k)][th[V]]}let D=0;for(let k=0;k<js.length;k++)N&1<<k&&(D|=fc[V][k]);return D}function R(V){let H=sn;for(let N=0;N<4;N++){const B=r.get(V+ko[N]);B!==void 0&&(H&=p(N,B.dom))}return H}function S(V,H){return H.tile=-1,H.dom=R(V),H.dom}function v(V){return typeof V!="string"?null:zo.has(V)?{t:zo.get(V),kind:tr[zo.get(V)]}:Or.has(V)?{t:-1,kind:V}:null}function T(V,H){return H.t>=0?V===H.t:tr[V]===H.kind}function w(V,H,N){const B=d(N,H,V.t);if(B.length<=1||V.t>=0)return B;const D=[],k=[];for(let tt=0;tt<B.length;tt++)tr[B[tt]]===V.kind?D.push(B[tt]):k.push(B[tt]);return D.concat(k)}function A(V,H,N){const B=H.dom;if((B&1<<N)===0)return!1;const D=a.length;return H.dom=1<<N,a.push(H,B),c.length=0,c.push(V),u()===0?(H.tile=N,!0):(l(D),H.dom=B,H.tile=-1,!1)}function L(V){if(typeof t!="function")return;const H=new Set;for(let N=0;N<s.length;N++){const B=s[N];if(!B.active)continue;const D=B.x*Zt+B.y;H.add(D);const k=V.get(D);if(k!==B.t)try{t(B.x,B.y,k===void 0?null:oe[k].id,oe[B.t].id)}catch{}}V.size!==H.size&&V.forEach((N,B)=>{if(H.has(B))return;const D=Math.floor((B+Zt/2)/Zt),k=B-D*Zt;try{t(D,k,oe[N].id,null)}catch{}})}const y=[2,3,4,6,8,12,16,24,32],M=5,P=8;function X(V,H,N,B,D,k,tt){const st=V*Zt+H,ut=[];let pt=null;for(let x=-N;x<=N;x++)for(let I=-N;I<=N;I++){const Q=(V+I)*Zt+(H+x);let nt=r.get(Q),et=!1;if(nt!==void 0&&nt.tile>=0){const gt=o.get(Q);if(!k&&gt!==void 0&&gt.forced)continue}nt===void 0&&(nt={dom:sn,tile:-1},r.set(Q,nt),et=!0);const Et={key:Q,x:V+I,y:H+x,cell:nt,created:et,oldT:nt.tile,oldEntry:o.get(Q)};ut.push(Et),Q===st&&(pt=Et)}if(pt===null)return!1;const xt=a.length,at=()=>{l(xt);for(let x=0;x<ut.length;x++){const I=ut[x];if(I.created){r.delete(I.key);continue}I.cell.tile=I.oldT,I.oldEntry!==void 0&&(I.oldEntry.active=!0,o.set(I.key,I.oldEntry))}return!1};for(let x=0;x<ut.length;x++){const I=ut[x],Q=I.cell;Q.dom!==sn&&(a.push(Q,Q.dom),Q.dom=sn),Q.tile=-1,I.oldEntry!==void 0&&(I.oldEntry.active=!1,o.delete(I.key))}if(!k){const x=new Set;for(let nt=0;nt<ut.length;nt++)x.add(ut[nt].key);const I=[];for(let nt=0;nt<ut.length;nt++)I.push(ut[nt].key);let Q=0;for(;Q<I.length;){const nt=I[Q++],et=r.get(nt),Et=R(nt);if(Et===0)return at();if(Et!==et.dom){a.push(et,et.dom),et.dom=Et;for(let gt=0;gt<4;gt++){const yt=nt+ko[gt];x.has(yt)&&I.push(yt)}}}c.length=0;for(let nt=0;nt<ut.length;nt++)c.push(ut[nt].key);if(u()!==0)return at()}const Y=ut.length,rt=[];for(let x=0;x<Y;x++)ut[x]!==pt&&rt.push(ut[x]);const b=rt.length,mt=new Array(b);for(let x=0;x<b;x++)mt[x]=x;const ot=()=>{for(let x=b-1;x>0;x--){const I=i()*(x+1)|0,Q=mt[x];mt[x]=mt[I],mt[I]=Q}},_t=()=>{a.length=0;for(let x=0;x<Y;x++){const I=ut[x];I.cell.tile>=0&&m(I.x,I.y,I.cell.tile,I===pt&&B!==null)}return L(D),!0},dt=pt.cell,Dt=dt.dom,St=10*Y+100;let C=0;for(let x=0;x<tt;x++){const I=B!==null?w(B,Dt,st):d(st,Dt,-1);let Q=!1;for(let et=0;et<I.length;et++){const Et=I[et];if((Dt&1<<Et)!==0){if(A(st,dt,Et)){Q=!0;break}dt.dom=Dt}}if(!Q)continue;const nt=a.length;for(let et=0;et<3;et++){if(et>0){l(nt);for(let gt=0;gt<b;gt++)rt[gt].cell.tile=-1}ot();let Et=!1;for(let gt=0;gt<b;gt++){const yt=rt[mt[gt]],Ht=yt.cell,ht=Ht.dom,Ct=d(yt.key,ht,-1);let It=!1;for(let Ft=0;Ft<Ct.length;Ft++){const Rt=Ct[Ft];if((ht&1<<Rt)!==0){if(++C>St)break;if(A(yt.key,Ht,Rt)){It=!0;break}Ht.dom=ht}}if(!It){Et=!0;break}}if(!Et||C>St)break}return _t()}return at()}function U(V,H,N,B){const D=V*Zt+H;if(B===void 0){B=new Map;for(let ut=0;ut<s.length;ut++){const pt=s[ut];pt.active&&B.set(pt.x*Zt+pt.y,pt.t)}}for(let ut=0;ut<y.length;ut++)if(X(V,H,y[ut],N,B,!1,M))return oe[r.get(D).tile].id;let k=2;r.forEach((ut,pt)=>{const xt=Math.floor((pt+Zt/2)/Zt),at=pt-xt*Zt,Y=xt-V<0?V-xt:xt-V,rt=at-H<0?H-at:at-H,b=(Y>rt?Y:rt)+1;b>k&&(k=b)}),X(V,H,k,N,B,!0,P);const tt=r.get(D);tt!==void 0&&tt.tile<0&&(tt.dom=sn,A(D,tt,0),a.length=0);const st=tt!==void 0&&tt.tile>=0?tt.tile:0;return oe[st].id}function Z(V,H){const N=r.get((V|0)*Zt+(H|0));return N!==void 0&&N.tile>=0?oe[N.tile].id:null}function $(V,H){const N=r.get((V|0)*Zt+(H|0));return N!==void 0&&N.tile>=0}function W(V,H){const N=r.get((V|0)*Zt+(H|0)),B=N===void 0?sn:N.tile>=0?1<<N.tile:N.dom,D=[];let k=B;for(;k!==0;){const tt=k&-k;k^=tt,D.push(oe[31-Math.clz32(tt)].id)}return D}function j(V,H){const N=(V|0)*Zt+(H|0),B=r.get(N);if(B!==void 0&&B.tile>=0)return 0;const D=B===void 0?sn:B.dom;if(D===0||(D&D-1)===0)return 0;const k=f(N);let tt=0,st=D;for(;st!==0;){const pt=st&-st;st^=pt;const xt=31-Math.clz32(pt);tt+=!k&&Er[xt]?0:Fr[xt]}if(tt<=0)return 0;let ut=0;for(st=D;st!==0;){const pt=st&-st;st^=pt;const xt=31-Math.clz32(pt),at=!k&&Er[xt]?0:Fr[xt];at>0&&(ut+=at*Math.log2(at))}return Math.max(0,Math.log2(tt)-ut/tt)}function q(V,H){V=V|0,H=H|0;const N=V*Zt+H;let B=r.get(N);if(B!==void 0&&B.tile>=0)return oe[B.tile].id;B===void 0&&(B={dom:sn,tile:-1},r.set(N,B));const D=_(N,B);return D>=0?(m(V,H,D,!1),oe[D].id):U(V,H,null)}function ct(V,H,N){V=V|0,H=H|0;const B=v(N);if(B===null)return q(V,H);const D=V*Zt+H;let k=r.get(D);if(k!==void 0&&k.tile>=0){const st=k.tile;if(T(st,B))return oe[st].id;const ut=new Map;for(let at=0;at<s.length;at++){const Y=s[at];Y.active&&ut.set(Y.x*Zt+Y.y,Y.t)}const pt=o.get(D);pt!==void 0&&(pt.active=!1,o.delete(D)),S(D,k);const xt=g(D,k,w(B,k.dom,D));return xt>=0?(m(V,H,xt,!0),L(ut),oe[xt].id):U(V,H,B,ut)}k===void 0&&(k={dom:sn,tile:-1},r.set(D,k));const tt=g(D,k,w(B,k.dom,D));return tt>=0?(m(V,H,tt,!0),oe[tt].id):U(V,H,B)}return{get:Z,collapse:q,setCollapsed:ct,isCollapsed:$,candidates:W,entropy:j}}const Ho=.35,q_=1,Y_=.08,$_=1.5,Z_=64,K_=3,J_=.1,Vo={path:{freq:1550,q:1,dur:.07,attack:.005,hi:.3,hiMul:2.15,low:.3,lowFreq:480,thump:.14,thumpFreq:150,cav:0,cavFreq:0,cavQ:1,sec:.26,secN:2,decay:1,gain:.92},hill:{freq:980,q:.85,dur:.078,attack:.006,hi:.16,hiMul:1.9,low:.52,lowFreq:360,thump:.26,thumpFreq:112,cav:0,cavFreq:0,cavQ:1,sec:.22,secN:1,decay:1.1,gain:1},tree:{freq:2750,q:1.35,dur:.064,attack:.0035,hi:.42,hiMul:1.75,low:.12,lowFreq:700,thump:.04,thumpFreq:190,cav:0,cavFreq:0,cavQ:1,sec:.34,secN:2,decay:.88,gain:.86},house:{freq:1750,q:1.15,dur:.07,attack:.005,hi:.24,hiMul:2.05,low:.4,lowFreq:420,thump:.22,thumpFreq:132,cav:.14,cavFreq:430,cavQ:4.5,sec:.24,secN:2,decay:1,gain:.95},bridge:{freq:1320,q:1.45,dur:.074,attack:.006,hi:.22,hiMul:2.1,low:.26,lowFreq:500,thump:.12,thumpFreq:140,cav:.34,cavFreq:610,cavQ:7,sec:.26,secN:2,decay:1.06,gain:.98},river:{freq:1120,q:.62,dur:.08,attack:.011,hi:.1,hiMul:1.8,low:.34,lowFreq:400,thump:.07,thumpFreq:120,cav:0,cavFreq:0,cavQ:1,sec:.2,secN:2,decay:1.04,gain:.84},meadow:{freq:2050,q:.95,dur:.072,attack:.007,hi:.34,hiMul:2.25,low:.2,lowFreq:520,thump:.09,thumpFreq:165,cav:0,cavFreq:0,cavQ:1,sec:.3,secN:2,decay:.96,gain:.88}},Vi=(n,t,e)=>n<t?t:n>e?e:n,Xt=()=>Math.random();function j_(){const n=typeof window<"u"?window:typeof globalThis<"u"?globalThis:null;return n&&(n.AudioContext||n.webkitAudioContext)||null}function Q_(){let n=null,t=null,e=null,i=null,r=null,s=!1,o=!1,a=0,c=0;function l(){let T=1;for(let w=0;w<6&&(T=1+(Xt()*2-1)*Y_,!(Math.abs(T-c)>.012));w++);return c=T,T}function u(){const T=Math.max(256,Math.floor(n.sampleRate*q_));t=n.createBuffer(1,T,n.sampleRate);const w=t.getChannelData(0);for(let A=0;A<T;A++)w[A]=Xt()*2-1;e=n.createGain(),e.gain.value=s?0:Ho,i=n.createBiquadFilter(),i.type="highpass",i.frequency.value=60,i.Q.value=.7,r=n.createDynamicsCompressor(),r.threshold.value=-10,r.knee.value=10,r.ratio.value=12,r.attack.value=.002,r.release.value=.12,e.connect(i),i.connect(r),r.connect(n.destination)}function h(){if(o)return!1;if(!n){const T=j_();if(!T)return!1;try{n=new T({latencyHint:"interactive"})}catch{try{n=new T}catch{return n=null,!1}}try{u()}catch{try{n&&n.close&&n.close()}catch{}return n=null,t=null,e=null,i=null,r=null,!1}}if(n.state!=="running"&&n.state!=="closed"&&typeof n.resume=="function")try{const T=n.resume();T&&typeof T.catch=="function"&&T.catch(()=>{})}catch{}return!0}function f(){return!o&&!s&&!!n&&n.state==="running"&&!!t&&!!e&&a<Z_}function d(){const T=n.createGain();return T.gain.value=1,T.connect(e),a++,{bus:T,nodes:[],tr:{src:null,end:0}}}function g(T,w){const{bus:A,nodes:L,tr:y}=T;let M=!1,P=0;const X=()=>{if(!M){M=!0,P&&typeof clearTimeout=="function"&&(clearTimeout(P),P=0);for(let U=0;U<L.length;U++){const Z=L[U];try{Z.onended=null}catch{}try{Z.disconnect()}catch{}}L.length=0;try{A.disconnect()}catch{}a=a>0?a-1:0}};if(y.src){y.src.onended=X;const U=Math.max(150,(y.end-w+.35)*1e3);try{P=setTimeout(X,U)}catch{P=0}}else X()}function _(T,w,A,L){const{t:y,dur:M,attack:P,peak:X,type:U,freq:Z,q:$,rate:W}=L,j=W===void 0?1:W,q=n.createBufferSource();q.buffer=t,q.loop=!1,q.playbackRate.value=j;const ct=n.createBiquadFilter();ct.type=U,ct.frequency.value=Vi(Z,40,Math.min(16e3,n.sampleRate*.45)),ct.Q.value=$;const V=n.createGain(),H=V.gain;H.setValueAtTime(1e-4,y),H.linearRampToValueAtTime(Math.max(2e-4,X),y+P),H.exponentialRampToValueAtTime(1e-4,y+M),q.connect(ct),ct.connect(V),V.connect(A);const N=Xt()*.6,B=y+M+.02;q.start(y,N,M+.02),q.stop(B),w.push(q,ct,V),B>=T.end&&(T.end=B,T.src=q)}function m(T,w,A,L,y,M,P){const X=n.createOscillator();X.type="sine",X.frequency.setValueAtTime(y,L),X.frequency.exponentialRampToValueAtTime(Math.max(50,y*.68),L+P);const U=n.createGain(),Z=U.gain;Z.setValueAtTime(1e-4,L),Z.linearRampToValueAtTime(Math.max(.001,M),L+.007),Z.exponentialRampToValueAtTime(1e-4,L+P),X.connect(U),U.connect(A);const $=L+P+.02;X.start(L),X.stop($),w.push(X,U),$>=T.end&&(T.end=$,T.src=X)}function p(T=1,w="hill"){if(!f())return;const A=Number(T),L=Vi(Number.isFinite(A)?A:1,0,$_);if(L<.02)return;const y=Object.prototype.hasOwnProperty.call(Vo,w)?Vo[w]:Vo.hill,M=n.currentTime+.002,P=y.freq*l(),X=1/(1+J_*Math.max(0,a-K_)),U=y.gain*(.08+.62*L)*X,Z=.78+.2*L;let $=null;try{$=d();const{bus:W,nodes:j,tr:q}=$,ct=Vi(y.dur*(.88+Xt()*.24),.055,.09),V=y.attack*(.8+Xt()*.4);if(_(q,j,W,{t:M,dur:ct,attack:V,peak:U,type:"bandpass",freq:P,q:y.q*(.9+Xt()*.2),rate:1+(Xt()-.5)*.06}),_(q,j,W,{t:M+.001,dur:ct*.92,attack:V*1.6,peak:Math.max(.005,U*y.hi*Z*(.85+Xt()*.3)),type:"bandpass",freq:P*y.hiMul*(1+(Xt()-.5)*.08),q:.9,rate:1+Xt()*.1}),_(q,j,W,{t:M+.001,dur:Vi(ct*y.decay,.05,.1),attack:.008+Xt()*.004,peak:Math.max(.005,U*y.low*(.85+Xt()*.3)),type:"lowpass",freq:y.lowFreq*(.9+Xt()*.2),q:.7,rate:.9+Xt()*.15}),y.thump>.02){const B=y.thumpFreq*(1+(Xt()-.5)*.1),D=.06+Xt()*.025;m(q,j,W,M+.002,B,U*y.thump*(.85+Xt()*.3),D)}y.cav>.02&&_(q,j,W,{t:M,dur:Vi(ct*1.3,.07,.105),attack:.006+Xt()*.004,peak:Math.max(.004,U*y.cav),type:"bandpass",freq:y.cavFreq*(1+(Xt()-.5)*.1),q:y.cavQ});let H=y.secN;L<.4&&(H=Math.min(H,1)),a>=14&&(H=Math.min(H,1)),a>=24&&(H=0);let N=0;for(let B=0;B<H;B++){N+=.025+Xt()*.02;const D=Vi(y.dur*(.4+Xt()*.18),.026,.05),k=U*y.sec*(.8-.3*B)*(.8+Xt()*.4)*Z;_(q,j,W,{t:M+N,dur:D,attack:.002+Xt()*.002,peak:Math.max(.004,k),type:"bandpass",freq:P*(1.16+.26*B+Xt()*.12),q:y.q*1.1,rate:1+Xt()*.12})}}catch{}finally{$&&g($,M)}}function R(){if(!f())return;const T=n.currentTime+.002,w=1850*l()*(.9+Xt()*.2);let A=null;try{A=d();const{bus:L,nodes:y,tr:M}=A;_(M,y,L,{t:T,dur:.02+Xt()*.012,attack:.004+Xt()*.003,peak:.055+Xt()*.035,type:"bandpass",freq:w,q:.8,rate:.95+Xt()*.15}),Xt()<.6&&_(M,y,L,{t:T+.016+Xt()*.012,dur:.016+Xt()*.01,attack:.003+Xt()*.002,peak:.025+Xt()*.022,type:"bandpass",freq:w*(1.2+Xt()*.35),q:1,rate:1+Xt()*.12})}catch{}finally{A&&g(A,T)}}function S(T){if(s=!!T,n&&e){const w=n.currentTime;try{e.gain.cancelScheduledValues(w),e.gain.setTargetAtTime(s?0:Ho,w,.015)}catch{try{e.gain.value=s?0:Ho}catch{}}}}function v(){if(!o){if(o=!0,s=!0,n){try{e&&(e.gain.value=0)}catch{}try{if(typeof n.close=="function"&&n.state!=="closed"){const T=n.close();T&&typeof T.catch=="function"&&T.catch(()=>{})}}catch{}}n=null,t=null,e=null,i=null,r=null}}return{unlock:h,flutter:p,step:R,setMuted:S,get muted(){return s},dispose:v}}const Qs=1024,dc=1592598566,Ne=Math.PI*2,xe="138,111,78";function pc(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ke(n,t){if(typeof document<"u"&&typeof document.createElement=="function"){const e=document.createElement("canvas");return e.width=n,e.height=t,e}if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(n,t);throw new Error("textures: 2D canvas is not available in this environment")}function Vs(n,t,e){const i=new Float32Array(t*t);for(let o=0;o<i.length;o++)i[o]=e();const r=new Float32Array(n*n),s=t/n;for(let o=0;o<n;o++){const a=o*s,c=Math.floor(a),l=a-c,u=l*l*(3-2*l),h=c%t*t,f=(c+1)%t*t;for(let d=0;d<n;d++){const g=d*s,_=Math.floor(g),m=g-_,p=m*m*(3-2*m),R=_%t,S=(_+1)%t,v=i[h+R],T=i[h+S],w=i[f+R],A=i[f+S],L=v+(T-v)*p,y=w+(A-w)*p;r[o*n+d]=L+(y-L)*u}}return r}function ih(n,t,e,i){const r=i/e;n.save(),n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.setTransform(r,0,0,r,0,0),n.fillStyle=n.createPattern(t,"repeat"),n.fillRect(0,0,e,e),n.restore()}function rh(n,t){const e=Ke(n,n),i=e.getContext("2d"),r=i.createImageData(n,n),s=r.data;for(let o=0;o<s.length;o+=4){const a=128+(t()+t()+t()-1.5)*68;s[o]=s[o+1]=s[o+2]=a,s[o+3]=255}return i.putImageData(r,0,0),e}function sh(n,t,e,i,r,s,o){for(let a=-1;a<=1;a++){const c=a*o;if(!(r+c<0||e+c>o))for(let l=-1;l<=1;l++){const u=l*o;s+u<0||i+u>o||(c===0&&u===0?n.stroke(t):(n.save(),n.translate(c,u),n.stroke(t),n.restore()))}}}function tv(n,t,e,i,r,s,o){for(let a=-1;a<=1;a++){const c=a*o;if(!(r+c<0||e+c>o))for(let l=-1;l<=1;l++){const u=l*o;s+u<0||i+u>o||(c===0&&u===0?n.fill(t):(n.save(),n.translate(c,u),n.fill(t),n.restore()))}}}function oh(n,t){let e=0;for(let i=0;i<n.length;i++)if(e+=n[i].weight,t<=e)return i;return n.length-1}function Gs(n,t,e,i){const{tones:r,widths:s,alphas:o,count:a}=i,c=new Map,l=i.len[0],u=i.len[1],h=i.lenPow||1.5,f=i.bend||.1;for(let d=0;d<a;d++){const g=t()*e,_=t()*e,m=i.angleFn?i.angleFn(t):t()*Ne,p=l+(u-l)*Math.pow(t(),h),R=p*.5,S=Math.cos(m),v=Math.sin(m),T=g-S*R,w=_-v*R,A=g+S*R,L=_+v*R,y=(t()-.5)*2*f*p,M=g-v*y,P=_+S*y,X=oh(r,t()),U=t()*s.length|0,Z=t()*o.length|0,$=X*100+U*10+Z;let W=c.get($);W||(W={path:new Path2D,x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,toneIdx:X,width:s[U],alpha:o[Z]},c.set($,W)),W.path.moveTo(T,w),W.path.quadraticCurveTo(M,P,A,L);const j=2+Math.abs(y),q=(T<A?T:A)-j,ct=(T>A?T:A)+j,V=(w<L?w:L)-j,H=(w>L?w:L)+j;q<W.x0&&(W.x0=q),ct>W.x1&&(W.x1=ct),V<W.y0&&(W.y0=V),H>W.y1&&(W.y1=H)}n.lineCap="round",c.forEach(d=>{const g=r[d.toneIdx];n.lineWidth=d.width,n.strokeStyle="rgba("+g.rgb+","+d.alpha+")",sh(n,d.path,d.x0,d.y0,d.x1,d.y1,e)})}function Ha(n,t,e,i){const{tones:r,alphas:s,radii:o,count:a}=i,c=new Map;for(let l=0;l<a;l++){const u=t()*e,h=t()*e,f=o[0]+(o[1]-o[0])*Math.pow(t(),i.radPow||2),d=oh(r,t()),g=t()*s.length|0,_=d*10+g;let m=c.get(_);m||(m={path:new Path2D,x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,toneIdx:d,alpha:s[g]},c.set(_,m)),m.path.moveTo(u+f,h),m.path.arc(u,h,f,0,Ne);const p=f+1.5;u-p<m.x0&&(m.x0=u-p),u+p>m.x1&&(m.x1=u+p),h-p<m.y0&&(m.y0=h-p),h+p>m.y1&&(m.y1=h+p)}c.forEach(l=>{n.fillStyle="rgba("+r[l.toneIdx].rgb+","+l.alpha+")",tv(n,l.path,l.x0,l.y0,l.x1,l.y1,e)})}function ev(n,t,e,i,r,s,o){const a=n.createRadialGradient(0,0,0,0,0,r);a.addColorStop(0,"rgba("+s+","+o+")"),a.addColorStop(.5,"rgba("+s+","+(o*.58).toFixed(4)+")"),a.addColorStop(1,"rgba("+s+",0)");const c=e-r<0?[0,t]:e+r>t?[0,-t]:[0],l=i-r<0?[0,t]:i+r>t?[0,-t]:[0];n.fillStyle=a;for(let u=0;u<c.length;u++)for(let h=0;h<l.length;h++)n.save(),n.translate(e+c[u],i+l[h]),n.beginPath(),n.arc(0,0,r,0,Ne),n.fill(),n.restore()}function nv(){const n=Qs,t=pc(dc),e=Ke(n,n),i=e.getContext("2d");i.fillStyle="#ecdfc3",i.fillRect(0,0,n,n);const r=Ke(64,64);{const c=r.getContext("2d"),l=Vs(64,3,t),u=Vs(64,7,t),h=c.createImageData(64,64),f=h.data,d=[250,243,226],g=[214,190,148];for(let _=0,m=0;_<l.length;_++,m+=4){const p=l[_]*.5+u[_]*.5-.5,R=p>=0?d:g;f[m]=R[0],f[m+1]=R[1],f[m+2]=R[2],f[m+3]=Math.round(Math.min(1,Math.abs(p)*2*.85)*255)}c.putImageData(h,0,0)}i.globalAlpha=.62,ih(i,r,64,n),i.globalAlpha=1;const s=[[252,246,231],[250,242,224],[253,248,236]],o=[[215,191,151],[212,186,144]];for(let c=0;c<11;c++){const l=c%2===0,u=l?s[(c>>1)%s.length]:o[(c>>1)%o.length],h=140+t()*170,f=l?.1+t()*.09:.07+t()*.07;ev(i,n,t()*n,t()*n,h,u.join(","),Number(f.toFixed(3)))}const a=rh(128,t);return i.save(),i.globalCompositeOperation="overlay",i.globalAlpha=.09,i.fillStyle=i.createPattern(a,"repeat"),i.fillRect(0,0,n,n),i.restore(),Gs(i,t,n,{count:2500,len:[5,23],lenPow:1.6,bend:.11,widths:[.7,.9,1.15],alphas:[.07,.11,.16],tones:[{rgb:"250,244,228",weight:.46},{rgb:"214,190,150",weight:.4},{rgb:"168,138,98",weight:.14}]}),Gs(i,t,n,{count:70,len:[26,62],lenPow:1.8,bend:.16,widths:[.9,1.1,1.35],alphas:[.08,.11,.14],tones:[{rgb:"150,122,84",weight:.55},{rgb:"252,246,232",weight:.45}]}),Ha(i,t,n,{count:520,radii:[.35,1.25],radPow:2.2,alphas:[.055,.09,.14],tones:[{rgb:"156,128,88",weight:.68},{rgb:"252,247,235",weight:.32}]}),Ha(i,t,n,{count:34,radii:[1.4,3],radPow:1.6,alphas:[.035,.05],tones:[{rgb:"150,120,82",weight:1}]}),e}function iv(){const n=Qs,t=pc((dc^2654435769)>>>0),e=Ke(n,n),i=e.getContext("2d");i.fillStyle="#808080",i.fillRect(0,0,n,n);const r=256,s=Vs(r,120,t),o=Vs(r,30,t),a=Ke(r,r);{const l=a.getContext("2d"),u=l.createImageData(r,r),h=u.data;for(let f=0,d=0;f<s.length;f++,d+=4){const g=(s[f]-.5)*.55+(o[f]-.5)*.45,_=Math.max(0,Math.min(255,Math.round(128+g*98)));h[d]=h[d+1]=h[d+2]=_,h[d+3]=255}l.putImageData(u,0,0)}ih(i,a,r,n);const c=rh(128,t);return i.save(),i.globalCompositeOperation="overlay",i.globalAlpha=.19,i.fillStyle=i.createPattern(c,"repeat"),i.fillRect(0,0,n,n),i.restore(),Gs(i,t,n,{count:3400,len:[5,26],lenPow:1.55,bend:.11,widths:[.8,1,1.3],alphas:[.11,.17,.25],tones:[{rgb:"255,255,255",weight:.5},{rgb:"0,0,0",weight:.5}]}),Gs(i,t,n,{count:95,len:[26,68],lenPow:1.8,bend:.17,widths:[.9,1.2,1.45],alphas:[.15,.22,.3],tones:[{rgb:"255,255,255",weight:.42},{rgb:"0,0,0",weight:.58}]}),Ha(i,t,n,{count:420,radii:[.4,1.5],radPow:2.2,alphas:[.12,.19,.27],tones:[{rgb:"0,0,0",weight:.6},{rgb:"255,255,255",weight:.4}]}),e}function rv(n){let t=0;for(let e=2;e<n.length;e+=2){const i=n[e]-n[e-2],r=n[e+1]-n[e-1];t+=Math.hypot(i,r)}return t}function sv(n,t,e){const i=[];for(let r=0;r<=n;r+=e){let s=t.y0;for(let o=0;o<t.waves.length;o++){const a=t.waves[o];s+=a[0]*Math.sin(Ne*a[1]*r/n+a[2])}i.push(r,s)}return i}function ov(n,t,e){const i=[];for(let r=0;r<=n;r+=e){let s=t.x0;for(let o=0;o<t.waves.length;o++){const a=t.waves[o];s+=a[0]*Math.sin(Ne*a[1]*r/n+a[2])}i.push(s,r)}return i}function Go(n,t,e,i,r){const s=new Path2D;s.moveTo(e[0],e[1]);for(let u=2;u<e.length;u+=2)s.lineTo(e[u],e[u+1]);let o=1/0,a=-1/0;for(let u=1;u<e.length;u+=2){const h=r?e[u-1]:e[u];h<o&&(o=h),h>a&&(a=h)}if(n.strokeStyle="rgba("+xe+","+i.alpha+")",n.lineWidth=i.width,n.lineCap=i.cap||"butt",n.lineJoin="round",i.dash){const u=rv(e),h=i.dash[0]+i.dash[1],f=Math.max(1,Math.round(u/h)),d=u/(f*h);n.setLineDash([i.dash[0]*d,i.dash[1]*d]),n.lineDashOffset=0}else n.setLineDash([]);const c=i.width+1.5,l=[0];o<c&&l.push(t),a>t-c&&l.push(-t);for(let u=0;u<l.length;u++){const h=l[u];h===0?n.stroke(s):(n.save(),r?n.translate(h,0):n.translate(0,h),n.stroke(s),n.restore())}n.setLineDash([])}function av(n,t,e,i,r){const s=t.length/2,o=new Float64Array(s);for(let c=1;c<s;c++)o[c]=o[c-1]+Math.hypot(t[c*2]-t[c*2-2],t[c*2+1]-t[c*2-1]);const a=o[s-1];n.strokeStyle="rgba("+xe+","+r+")",n.lineWidth=1.7,n.lineCap="round",n.lineJoin="round",n.setLineDash([]);for(let c=0;c<e.length;c++){const l=a*e[c];let u=1;for(;u<s-1&&o[u]<l;)u++;const h=o[u]-o[u-1]||1,f=(l-o[u-1])/h,d=t[u*2-2]+(t[u*2]-t[u*2-2])*f,g=t[u*2-1]+(t[u*2+1]-t[u*2-1])*f;let _=t[u*2]-t[u*2-2],m=t[u*2+1]-t[u*2-1];const p=Math.hypot(_,m)||1;_/=p,m/=p;const R=-m,S=_,v=d+_*i*.55,T=g+m*i*.55,w=d-_*i*.45,A=g-m*i*.45;n.beginPath(),n.moveTo(w+R*i*.55,A+S*i*.55),n.lineTo(v,T),n.lineTo(w-R*i*.55,A-S*i*.55),n.stroke()}}function Wo(n,t,e){const{cx:i,cy:r,rx:s,ry:o,rot:a,shape:c,rings:l}=e,u=Math.cos(a),h=Math.sin(a),f=96;for(let d=0;d<l.length;d++){const g=l[d],_=new Path2D;let m=1/0,p=1/0,R=-1/0,S=-1/0;for(let v=0;v<=f;v++){const T=v/f*Ne,w=1+c.a2*Math.sin(2*T+c.p2)+c.a3*Math.sin(3*T+c.p3)+c.a4*Math.sin(4*T+c.p4),A=s*g.s*w*Math.cos(T),L=o*g.s*w*Math.sin(T),y=i+A*u-L*h,M=r+A*h+L*u;v===0?_.moveTo(y,M):_.lineTo(y,M),y<m&&(m=y),y>R&&(R=y),M<p&&(p=M),M>S&&(S=M)}_.closePath(),n.strokeStyle="rgba("+xe+","+g.alpha+")",n.lineWidth=g.width,n.lineCap="round",n.lineJoin="round",n.setLineDash(g.dash||[]),sh(n,_,m-2,p-2,R+2,S+2,t)}n.setLineDash([])}function cv(n,t,e,i){n.save(),n.translate(t,e),n.lineJoin="round",n.lineCap="round",n.strokeStyle="rgba("+xe+",0.40)",n.lineWidth=1.5,n.beginPath(),n.arc(0,0,i,0,Ne),n.stroke(),n.strokeStyle="rgba("+xe+",0.27)",n.lineWidth=.95,n.beginPath(),n.arc(0,0,i*.86,0,Ne),n.stroke(),n.strokeStyle="rgba("+xe+",0.32)",n.lineWidth=1.05,n.beginPath();for(let s=0;s<360;s+=10){const o=s*Math.PI/180,a=s%30===0?i*.875:i*.925;n.moveTo(Math.cos(o)*a,Math.sin(o)*a),n.lineTo(Math.cos(o)*i*.98,Math.sin(o)*i*.98)}n.stroke();const r=i*.215;for(let s=0;s<8;s++){const o=-Math.PI/2+s*Math.PI/4,a=s%2===0,c=i*(a?.76:.48),l=o-Math.PI/8,u=o+Math.PI/8,h=Math.cos(o)*c,f=Math.sin(o)*c,d=Math.cos(l)*r,g=Math.sin(l)*r,_=Math.cos(u)*r,m=Math.sin(u)*r;n.beginPath(),n.moveTo(0,0),n.lineTo(h,f),n.lineTo(_,m),n.closePath(),n.fillStyle="rgba("+xe+","+(a?.44:.3)+")",n.fill(),n.beginPath(),n.moveTo(0,0),n.lineTo(d,g),n.lineTo(h,f),n.closePath(),n.fillStyle="rgba("+xe+",0.075)",n.fill(),n.beginPath(),n.moveTo(d,g),n.lineTo(h,f),n.lineTo(_,m),n.strokeStyle="rgba("+xe+",0.38)",n.lineWidth=1.05,n.stroke()}n.fillStyle="rgba("+xe+",0.42)",n.beginPath(),n.arc(0,0,i*.065,0,Ne),n.fill(),n.strokeStyle="rgba("+xe+",0.30)",n.lineWidth=1,n.beginPath(),n.arc(0,0,i*.135,0,Ne),n.stroke(),n.restore()}function lv(n,t,e,i,r){n.save(),n.translate(t,e),n.rotate(r),n.lineCap="round",n.lineJoin="round",n.strokeStyle="rgba("+xe+",0.36)",n.lineWidth=1.55,n.beginPath(),n.moveTo(0,i*.5),n.lineTo(0,-i*.5),n.stroke(),n.lineWidth=1.35,n.beginPath(),n.moveTo(-i*.16,-i*.5+i*.27),n.lineTo(0,-i*.5),n.lineTo(i*.16,-i*.5+i*.27),n.stroke(),n.lineWidth=1.2,n.beginPath(),n.moveTo(-i*.16,i*.36),n.lineTo(i*.16,i*.36),n.moveTo(-i*.1,i*.26),n.lineTo(i*.1,i*.26),n.stroke(),n.restore()}function uv(n,t,e){n.lineCap="round",n.lineJoin="round";const i=[[84,322,15],[468,108,17],[588,228,12],[318,726,17],[884,930,13],[452,900,11]];for(let a=0;a<i.length;a++){const c=i[a][0],l=i[a][1],u=i[a][2],h=6+(e()*6|0);n.beginPath();for(let f=0;f<h;f++){const d=((e()+e()+e())/3-.5)*2*u*.75,g=((e()+e()+e())/3-.5)*2*u*.75,_=.7+e()*1.15,m=c+d,p=l+g;n.moveTo(m+_,p),n.arc(m,p,_,0,Ne)}n.fillStyle="rgba("+xe+","+(.28+e()*.12).toFixed(3)+")",n.fill()}for(let a=0;a<26;a++){const c=e()*t,l=e()*t,u=.7+e()*1.1;n.fillStyle="rgba("+xe+","+(.22+e()*.16).toFixed(3)+")";const h=c<u+1?[0,t]:c>t-u-1?[0,-t]:[0],f=l<u+1?[0,t]:l>t-u-1?[0,-t]:[0];for(let d=0;d<h.length;d++)for(let g=0;g<f.length;g++)n.beginPath(),n.arc(c+h[d],l+f[g],u,0,Ne),n.fill()}const r=[[72,522],[528,486],[952,492],[292,852],[560,700]];for(let a=0;a<r.length;a++){const c=r[a][0],l=r[a][1];n.strokeStyle="rgba("+xe+",0.36)",n.lineWidth=1.15,n.beginPath(),n.arc(c,l,3.4,0,Ne),n.stroke(),n.fillStyle="rgba("+xe+",0.38)",n.beginPath(),n.arc(c,l,.95,0,Ne),n.fill()}const s=[[620,486],[112,700],[520,168],[946,668]];n.strokeStyle="rgba("+xe+",0.34)",n.lineWidth=1.15;for(let a=0;a<s.length;a++){const c=s[a][0],l=s[a][1],u=3.6;n.beginPath(),n.moveTo(c-u,l-u),n.lineTo(c+u,l+u),n.moveTo(c+u,l-u),n.lineTo(c-u,l+u),n.stroke()}const o=[[250,540],[836,330],[400,770]];for(let a=0;a<o.length;a++){const c=o[a][0],l=o[a][1],u=3.8;n.beginPath(),n.moveTo(c-u,l),n.lineTo(c+u,l),n.moveTo(c,l-u),n.lineTo(c,l+u),n.stroke()}}function hv(){const n=Qs,t=pc((dc^625341585)>>>0),e=Ke(n,n),i=e.getContext("2d");i.lineCap="round",i.lineJoin="round";const s=sv(n,{y0:598,waves:[[24,1,.62],[11,2,2.05],[4.5,3,.4]]},4);Go(i,n,s,{alpha:.38,width:1.8,dash:[11,8],cap:"butt"},!1);const o=new Array(s.length),a=new Array(s.length);for(let u=0;u<s.length;u+=2)o[u]=s[u],o[u+1]=s[u+1]+6.5,a[u]=s[u],a[u+1]=s[u+1]+13;Go(i,n,a,{alpha:.32,width:1.6,dash:[11,8],cap:"butt"},!1),av(i,o,[.13,.45,.79],9,.42);const l=ov(n,{x0:922,waves:[[22,1,1.2],[9,2,.3],[4,3,1.7]]},4);return Go(i,n,l,{alpha:.36,width:1.7,dash:[9,8],cap:"butt"},!0),Wo(i,n,{cx:808,cy:190,rx:86,ry:78,rot:.35,shape:{a2:.1,p2:.7,a3:.09,p3:1.9,a4:.04,p4:.3},rings:[{s:1,alpha:.26,width:1.1},{s:.78,alpha:.3,width:1.1},{s:.57,alpha:.33,width:1.15},{s:.37,alpha:.36,width:1.15},{s:.18,alpha:.38,width:1.2}]}),Wo(i,n,{cx:322,cy:410,rx:236,ry:50,rot:-.08,shape:{a2:.07,p2:.3,a3:.1,p3:2.2,a4:.05,p4:.9},rings:[{s:1,alpha:.25,width:1.05},{s:.8,alpha:.29,width:1.1},{s:.61,alpha:.32,width:1.1},{s:.43,alpha:.35,width:1.15},{s:.26,alpha:.36,width:1.1}]}),Wo(i,n,{cx:698,cy:822,rx:76,ry:66,rot:-.3,shape:{a2:-.08,p2:1.1,a3:.11,p3:.4,a4:.05,p4:2.2},rings:[{s:1,alpha:.26,width:1.05},{s:.74,alpha:.3,width:1.1},{s:.48,alpha:.34,width:1.15},{s:.24,alpha:.36,width:1.1}]}),cv(i,168,168,60),lv(i,864,708,44,.34),uv(i,n,t),e}function Xl(n){return n.wrapS=yi,n.wrapT=yi,n.colorSpace=Le,n.anisotropy=4,n.magFilter=Ue,n.minFilter=Nn,n.generateMipmaps=!0,n.needsUpdate=!0,n}function fv(n){return n.wrapS=yi,n.wrapT=yi,n.colorSpace=Un,n.anisotropy=4,n.magFilter=Ue,n.minFilter=Nn,n.generateMipmaps=!0,n.needsUpdate=!0,n}function dv(n,t,e){const i=Ke(t,t),r=i.getContext("2d");r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="high",r.drawImage(n,0,0,t,t);const s=Ke(t,t),o=s.getContext("2d"),a=t>>1;o.drawImage(i,-a,-a),o.drawImage(i,a,-a),o.drawImage(i,-a,a),o.drawImage(i,a,a);const c=64,l=Ke(c,c),u=Ke(c,c),h=l.getContext("2d"),f=u.getContext("2d"),d=h.createImageData(c,c),g=f.createImageData(c,c),_=R=>{const S=R<0?0:R>1?1:R;return S*S*(3-2*S)};for(let R=0;R<c;R++){const S=(R+.5)*t/c,v=_(Math.min(S,t-S)/e);for(let T=0;T<c;T++){const w=(T+.5)*t/c,L=_(Math.min(w,t-w)/e)*v,y=(R*c+T)*4;d.data[y]=d.data[y+1]=d.data[y+2]=255,d.data[y+3]=Math.round(L*255),g.data[y]=g.data[y+1]=g.data[y+2]=255,g.data[y+3]=Math.round((1-L)*255)}}h.putImageData(d,0,0),f.putImageData(g,0,0);const m=Ke(t,t),p=m.getContext("2d");return p.imageSmoothingEnabled=!0,p.imageSmoothingQuality="high",p.drawImage(i,0,0),p.globalCompositeOperation="destination-in",p.drawImage(l,0,0,t,t),o.globalCompositeOperation="destination-in",o.drawImage(u,0,0,t,t),p.globalCompositeOperation="lighter",p.drawImage(s,0,0),p.globalCompositeOperation="source-over",m}function pv(n,t,e){const i=Ke(e,e),r=i.getContext("2d");if(!r)return null;r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="high",r.drawImage(n,0,0,e,e);const s=dv(t,e,e>>2);return r.globalAlpha=.55,r.drawImage(s,0,0,e,e),r.globalAlpha=1,r.globalCompositeOperation="screen",r.fillStyle="rgba(247,229,188,0.23)",r.fillRect(0,0,e,e),r.globalCompositeOperation="multiply",r.fillStyle="rgba(255,244,222,0.22)",r.fillRect(0,0,e,e),r.globalCompositeOperation="source-over",i}function mv(){let n="./";try{n="./"}catch{n="./"}return n.charAt(n.length-1)!=="/"&&(n+="/"),n+"textures/"+encodeURIComponent("paper-grain.png")}function gv(n){if(typeof Image>"u"||typeof al!="function")return;let t;try{t=mv()}catch{return}let e;try{e=new al}catch{return}const i=s=>{try{if(n.disposed||!n.paperTexture||!n.proceduralCanvas)return;const o=s&&s.image,a=o&&(o.naturalWidth||o.width||0),c=o&&(o.naturalHeight||o.height||0);if(!a||!c)return;const l=pv(n.proceduralCanvas,o,Qs);if(!l)return;n.paperCanvas=l,n.paperTexture.image=l,n.paperTexture.needsUpdate=!0}catch{}finally{try{s&&typeof s.dispose=="function"&&s.dispose()}catch{}}},r=()=>{};try{e.load(t,i,void 0,r)}catch{}}function _v(){const n=nv(),t=iv(),e=hv(),i=Xl(new pe(n)),r=fv(new pe(t)),s=Xl(new pe(e)),o={disposed:!1,proceduralCanvas:n,paperCanvas:n,bumpCanvas:t,printCanvas:e,paperTexture:i,fiberBump:r,printTexture:s};return gv(o),{paperTexture:i,fiberBump:r,printTexture:s,dispose(){o.disposed||(o.disposed=!0,i.dispose(),r.dispose(),s.dispose(),i.image=null,r.image=null,s.image=null,o.proceduralCanvas=null,o.paperCanvas=null,o.bumpCanvas=null,o.printCanvas=null)}}}function vv(n){const t=new Xd(16774370,10466246,1.22);n.add(t);const e=new hl(16771535,1.38);e.position.set(7.5,13,7),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.left=-15,e.shadow.camera.right=15,e.shadow.camera.top=15,e.shadow.camera.bottom=-15,e.shadow.camera.near=1,e.shadow.camera.far=45,e.shadow.bias=-7e-4,e.shadow.normalBias=.022,e.shadow.radius=4,n.add(e),n.add(e.target);const i=new hl(11125981,1.05);i.position.set(-9,7,-8),n.add(i);const r=new Yd(16766886,.52,5.5,2);return r.position.set(0,1.6,0),n.add(r),{key:e,lantern:r,update(s,o,a){e.position.set(s+7.5,13,a+7),e.target.position.set(s,0,a-2),e.target.updateMatrixWorld(),r.position.set(s,o+.95,a+.15)}}}const ql=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ah=`
uniform float uFocusY;
uniform float uFocusHalf;
uniform float uFade;
float coc(vec2 uv) {
  float d = uv.y - uFocusY;
  float asym = d < 0.0 ? 1.18 : 0.92;
  return clamp(smoothstep(uFocusHalf, uFocusHalf + uFade, abs(d) * asym), 0.0, 1.0);
}
`,xv=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform vec2 uDir;
uniform vec2 uResolution;
uniform float uMaxRadius;
${ah}

void main() {
  float c = coc(vUv);
  vec2 st = uDir / uResolution * (0.35 + c * uMaxRadius);
  vec4 sum = vec4(0.0);
  sum += texture2D(tDiffuse, vUv) * 0.227027;
  sum += texture2D(tDiffuse, vUv + st * 1.3846) * 0.316216;
  sum += texture2D(tDiffuse, vUv - st * 1.3846) * 0.316216;
  sum += texture2D(tDiffuse, vUv + st * 3.2308) * 0.070270;
  sum += texture2D(tDiffuse, vUv - st * 3.2308) * 0.070270;
  gl_FragColor = sum;
}
`,Mv=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tBlur;
uniform float uTime;
${ah}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec3 sharp = texture2D(tScene, vUv).rgb;
  vec3 soft  = texture2D(tBlur, vUv).rgb;
  float c = coc(vUv);
  vec3 col = mix(sharp, soft, c * 0.97);
  col += soft * c * 0.05;                 // 焦外轻微提亮，散景感
  vec2 q = vUv - 0.5;
  col *= 1.0 - dot(q, q) * 0.40;          // 暖色暗角
  col += (hash(vUv * 997.0 + uTime) - 0.5) * 0.011; // 极细纸张颗粒
  gl_FragColor = vec4(col, 1.0);
}
`;function yv(n,t,e,i={}){const r=new vt;n.getSize(r);const s=n.getPixelRatio(),o=i.scale??1,a=(S,v,T=!1)=>new ii(Math.max(2,Math.floor(S)),Math.max(2,Math.floor(v)),{minFilter:Ue,magFilter:Ue,format:Je,depthBuffer:T});let c=a(r.x*s*o,r.y*s*o,!0),l=a(r.x*s*o,r.y*s*o),u=a(r.x*s*o,r.y*s*o);const h=new te(new Ve(2,2),null),f=new ku;f.add(h);const d=new lc(-1,1,1,-1,0,1),g={uFocusY:{value:i.focusY??.47},uFocusHalf:{value:i.focusHalf??.115},uFade:{value:i.fade??.3},uTime:{value:0},uResolution:{value:new vt(c.width,c.height)},uMaxRadius:{value:i.maxRadius??5.4},uDir:{value:new vt(1,0)}},_=new yn({vertexShader:ql,fragmentShader:xv,uniforms:{tDiffuse:{value:null},uDir:g.uDir,uResolution:g.uResolution,uFocusY:g.uFocusY,uFocusHalf:g.uFocusHalf,uFade:g.uFade,uMaxRadius:g.uMaxRadius},depthTest:!1,depthWrite:!1}),m=new yn({vertexShader:ql,fragmentShader:Mv,uniforms:{tScene:{value:c.texture},tBlur:{value:u.texture},uFocusY:g.uFocusY,uFocusHalf:g.uFocusHalf,uFade:g.uFade,uTime:g.uTime},depthTest:!1,depthWrite:!1});let p=!0;const R=(S,v)=>{h.material=S,n.setRenderTarget(v),n.render(f,d)};return{get enabled(){return p},set enabled(S){p=S},setSize(S,v,T){const w=Math.max(2,Math.floor(S*T*o)),A=Math.max(2,Math.floor(v*T*o));c.setSize(w,A),l.setSize(w,A),u.setSize(w,A),g.uResolution.value.set(w,A),m.uniforms.tScene.value=c.texture,m.uniforms.tBlur.value=u.texture},render(S){if(!p){n.setRenderTarget(null),n.render(t,e);return}g.uTime.value=S,n.setRenderTarget(c),n.clear(),n.render(t,e),_.uniforms.tDiffuse.value=c.texture,g.uDir.value.set(1,0),R(_,l),_.uniforms.tDiffuse.value=l.texture,g.uDir.value.set(0,1),R(_,u),R(m,null)},dispose(){c.dispose(),l.dispose(),u.dispose(),_.dispose(),m.dispose(),h.geometry.dispose()}}}function Sv(n,t,e={}){const i=new Set,r=new Jd,s=new vt,o=new jn(new F(0,1,0),-(e.planeY??1)),a=new F,c={gesture:[],target:[],toggle:[]},l=(g,..._)=>c[g].forEach(m=>m(..._)),u=g=>{const _=g.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," "].includes(_)&&g.preventDefault(),l("gesture"),_==="p"?l("toggle","stats"):_==="t"?l("toggle","tilt"):_==="m"&&l("toggle","mute"),i.add(_)},h=g=>i.delete(g.key.toLowerCase()),f=()=>i.clear(),d=g=>{if(g.button!==0)return;l("gesture");const _=n.getBoundingClientRect();s.set((g.clientX-_.left)/_.width*2-1,-((g.clientY-_.top)/_.height)*2+1),r.setFromCamera(s,t),r.ray.intersectPlane(o,a)&&l("target",a.clone())};return window.addEventListener("keydown",u),window.addEventListener("keyup",h),window.addEventListener("blur",f),n.addEventListener("pointerdown",d),{axis(){const g=(i.has("d")||i.has("arrowright")?1:0)-(i.has("a")||i.has("arrowleft")?1:0),_=(i.has("s")||i.has("arrowdown")?1:0)-(i.has("w")||i.has("arrowup")?1:0),m=new vt(g,_);return m.lengthSq()>1&&m.normalize(),m},hasKey(){return i.size>0},on(g,_){c[g]&&c[g].push(_)},setPlaneY(g){o.constant=-g},dispose(){window.removeEventListener("keydown",u),window.removeEventListener("keyup",h),window.removeEventListener("blur",f),n.removeEventListener("pointerdown",d)}}}const on=72,di=9.6;function Ev(n,t){const e=new we;n.add(e);const i=new pn({color:16777215,map:t.paperTexture,bumpMap:t.fiberBump,bumpScale:.018,roughness:1,metalness:0}),r=new Ve(on,on,1,1);r.rotateX(-Math.PI/2);const s=new te(r,i);s.receiveShadow=!0,e.add(s);const o=new kn({map:t.printTexture,transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),a=new te(new Ve(on,on),o);a.rotation.x=-Math.PI/2,a.position.y=.004,e.add(a);const c=new te(new Ve(.1,on),new kn({color:"#a08a68",transparent:!0,opacity:.3,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.01,e.add(c);for(const v of[-1,1]){const T=new te(new Ve(1.1,on),new kn({color:"#6b5336",transparent:!0,opacity:.055,depthWrite:!1}));T.rotation.x=-Math.PI/2,T.position.set(v*.62,.006,0),e.add(T)}const l=new we,u=new pn({color:Ze.paperEdge,roughness:1}),h=new pn({color:Ze.pageShade,roughness:1});for(let v=0;v<7;v++){const T=new te(new un(on-.05,.055,on-.05),v%2?u:h);T.position.y=-.06-v*.058,T.receiveShadow=!0,l.add(T)}const f=new te(new un(on+.5,.16,on+.5),new pn({color:"#8a5b3d",roughness:1}));f.position.y=-.52,f.receiveShadow=!0,l.add(f),e.add(l);const d=new te(new Ve(260,260),new pn({color:"#a98c6c",roughness:1}));d.rotation.x=-Math.PI/2,d.position.y=-.72,d.receiveShadow=!0,n.add(d);const g=new we,_=new pn({color:Ze.cream,roughness:1,side:Ie});for(let v=0;v<5;v++){const T=new te(new un(30,.035,.55),_);T.position.set(0,-.02-v*.042,v*.24),T.castShadow=!1,g.add(T)}const m=new te(new Ve(3.4,2),_);m.rotation.x=-Math.PI/2+.19,m.rotation.z=.12,m.position.set(-6.6,.13,1.2),g.add(m),n.add(g);const p=on/di;t.paperTexture.repeat.set(p*1.6,p*1.6),t.fiberBump.repeat.set(p*1.6,p*1.6),t.printTexture.repeat.set(p,p);let R=NaN,S=NaN;return{group:e,update(v,T){const w=Math.round(v/Ae)*Ae,A=Math.round(T/Ae)*Ae;(w!==R||A!==S)&&(e.position.set(w,0,A),t.paperTexture.offset.set(w/(di/1.6),A/(di/1.6)),t.fiberBump.offset.set(w/(di/1.6),A/(di/1.6)),t.printTexture.offset.set(w/di,A/di),R=w,S=A),g.position.set(v,0,T+7.6)},dispose(){s.geometry.dispose(),i.dispose(),a.geometry.dispose(),o.dispose(),n.remove(e),n.remove(d),n.remove(g)}}}const to=.045,Xo=new Map;let As=null;function ch(n){if(As)return As;const t=new qt(1.2,1.36,1.82),e=(i,r={})=>new pn({color:new qt(i).multiply(t),map:n.paperTexture,bumpMap:n.fiberBump,bumpScale:.012,roughness:1,metalness:0,side:Ie,...r});return As={edge:new pn({color:Ze.paperEdge,roughness:1}),ink:new kn({color:Ze.ink,transparent:!0,opacity:.55,side:Ie,depthWrite:!1}),glow:new kn({color:Ze.lantern}),tops:{path:e("#ead6b0"),meadow:e("#d6d6ae"),hill:e("#e8d4ac"),tree:e("#d2d6ac"),house:e("#e6d6b2"),river:e("#9db8c4"),bridge:e("#e6d4ae")},cream:e(Ze.cream),terra:e(Ze.terracotta),mustard:e(Ze.mustard),sage:e(Ze.sage),teal:e(Ze.teal),slate:e(Ze.slate),brown:e("#9c6f4b"),roof:e("#c08a6f")},As}function ts(n,t){return Xo.has(n)||Xo.set(n,t()),Xo.get(n)}function We(n){const t=new Zs;t.moveTo(n[0][0],n[0][1]);for(let e=1;e<n.length;e++)t.lineTo(n[e][0],n[e][1]);return t.closePath(),t}function lh(n,t=to){const e=new jr(n,{depth:t,bevelEnabled:!1,curveSegments:2,steps:1});return e.translate(0,0,-t/2),e}function Tv(n,t,e,i=to){const r=new te(ts("ex:"+n.uuid,()=>lh(n,i)),[t,e.edge]);return r.castShadow=!0,r.receiveShadow=!0,r}function qo(n,t,e,i,r=to){const s=new te(ts("fl:"+n.uuid,()=>lh(n,r)),[t,e.edge]);return s.rotation.x=-Math.PI/2,s.position.y=i,s.castShadow=!0,s.receiveShadow=!0,s}function bv(n,t,e){const i=uh(e),r=[],s=11;for(let o=0;o<s;o++){const a=o/s*Math.PI*2,c=.78+i()*.34;r.push([Math.cos(a)*n*.5*c,Math.sin(a)*t*.5*c])}return We(r)}function uh(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Yl=We([[0,0],[.09,0],[.09,.13],[.3,.13],[.1,.46],[.27,.46],[0,.92],[-.27,.46],[-.1,.46],[-.3,.13],[-.09,.13],[-.09,0]]),wv=We([[0,0],[.06,0],[.06,.34],[-.1,.44],[-.3,.48],[-.4,.62],[-.34,.82],[-.14,.94],[0,.98],[.14,.94],[.34,.82],[.4,.62],[.3,.48],[.1,.44],[.06,.34]]),Av=We([[-.62,0],[.62,0],[.62,.8],[0,1.24],[-.62,.8]]),Cv=We([[-.7,.74],[0,1.34],[.7,.74]]),Rv=We([[-.86,0],[-.86,.2],[-.7,.34],[-.42,.48],[0,.54],[.42,.48],[.7,.34],[.86,.2],[.86,0],[.66,0],[.66,.14],[.52,.25],[.3,.36],[0,.41],[-.3,.36],[-.52,.25],[-.66,.14],[-.66,0]]),Tr=We([[-.16,0],[-.13,.2],[-.06,.1],[0,.28],[.07,.11],[.14,.21],[.16,0]]),$l=We([[-.1,-.022],[.1,-.022],[.1,.022],[-.1,.022]]),Zl=We([[-1.05,-.3],[-.62,-.22],[-.2,-.31],[.24,-.21],[.66,-.3],[1.05,-.22],[1.05,.3],[.6,.23],[.18,.32],[-.26,.22],[-.68,.31],[-1.05,.24]]);function Pv(n,t,e){const i=new we,r=new we;i.add(r);const s=uh(t),o=(c,l,u,h,f=1,d=to)=>{const g=Tv(c,l,e,d);return g.position.set(u,0,h),g.scale.set(f,f,f),r.add(g),g},a=(c,l,u,h=1)=>{const f=qo(c,l,e,u);return f.scale.set(h,h,h),i.add(f),f};if(n==="hill"){const c=[e.brown,e.mustard,e.terra,e.cream,e.mustard,e.sage];for(let l=0;l<6;l++){const u=1-l*.125,h=bv(1.98,1.72,t+l*13);a(h,c[l],.052+l*.078,u)}o(Yl,e.teal,(s()-.5)*.6,-.15,.55);for(let l=0;l<3;l++)o(Tr,e.sage,(s()-.5)*1.7,(s()-.5)*1.6,.42)}else if(n==="tree"){const c=2+Math.floor(s()*2);for(let l=0;l<c;l++){const u=s()<.65?Yl:wv,h=o(u,l%2?e.sage:e.teal,(s()-.5)*1.5,(s()-.5)*1.4,.72+s()*.42);h.rotation.y=(s()-.5)*.3}for(let l=0;l<8;l++)o(Tr,l%3?e.sage:e.mustard,(s()-.5)*1.8,(s()-.5)*1.8,.38+s()*.32)}else if(n==="house"){o(Av,e.cream,0,-.12,.95);const c=o(Cv,e.roof,0,-.1,.95);c.position.z+=.03;const l=We([[-.13,0],[.13,0],[.13,.34],[-.13,.34]]),u=o(l,e.brown,0,-.06,1);u.position.z+=.04;const h=We([[-.09,0],[.09,0],[.09,.14],[-.09,.14]]);o(h,e.slate,-.36,-.06,1).position.set(-.36,.52,-.06);for(let d=0;d<4;d++){const g=We([[-.035,0],[.035,0],[.035,.26],[0,.31],[-.035,.26]]);o(g,e.cream,-.95+d*.5,.72,.9)}}else if(n==="bridge"){const c=o(Rv,e.cream,0,0,1.05);c.rotation.x=-.06;const l=We([[-.88,.3],[.88,.3],[.88,.36],[.6,.4],[.24,.47],[0,.5],[-.24,.47],[-.6,.4],[-.88,.36]]);o(l,e.mustard,0,.1,1),a(Zl,e.slate,.042,1)}else if(n==="river"){a(Zl,e.slate,.045,1.12);for(let c=0;c<5;c++){const l=qo($l,e.cream,e,.085);l.position.set((s()-.5)*1.4,.085,(s()-.5)*1.1),l.scale.set(.7,1,1),i.add(l)}for(let c=0;c<2;c++)o(Tr,e.sage,(s()-.5)*1.8,(s()-.5)*1.6,.55)}else if(n==="path"){for(let c=0;c<8;c++){const l=qo($l,e.ink,e,.052);l.position.set((s()-.5)*.35,.052,-.95+c*.27),l.scale.set(.6,1,1),i.add(l)}for(let c=0;c<6;c++)o(Tr,c%3?e.sage:e.mustard,(s()-.5)*1.9,(s()-.5)*1.8,.34+s()*.3)}else for(let c=0;c<12;c++)o(Tr,c%4?e.sage:e.mustard,(s()-.5)*1.9,(s()-.5)*1.9,.3+s()*.45);return{group:i,hinge:r}}function Lv(n,t){const e=t.tops[n]||t.tops.meadow,i=ts("ground",()=>{const s=Ae*.475,o=.2,a=new Zs;a.moveTo(-s+o,-s),a.lineTo(s-o,-s),a.quadraticCurveTo(s,-s,s,-s+o),a.quadraticCurveTo(s+.035,-.1,s,.12),a.quadraticCurveTo(s+.03,s-o,s,s-o),a.quadraticCurveTo(s,s,s-o,s),a.quadraticCurveTo(.1,s-.03,-.12,s),a.lineTo(-s+o,s),a.quadraticCurveTo(-s,s,-s,s-o),a.quadraticCurveTo(-s-.03,.1,-s,-.12),a.lineTo(-s,-s+o),a.quadraticCurveTo(-s,-s,-s+o,-s);const c=new jr(a,{depth:.075,bevelEnabled:!1,curveSegments:5,steps:1});return c.translate(0,0,-.0375),c.rotateX(-Math.PI/2),c}),r=new te(i,[e,t.edge]);return r.castShadow=!0,r.receiveShadow=!0,r}function Dv(n,t){const e=ts("riser:"+n.toFixed(3),()=>new un(Ae*.76,.038,n)),i=new te(e,[t.edge,t.edge,t.cream,t.cream,t.edge,t.edge]);return i.castShadow=!0,i.receiveShadow=!0,i}function Iv(n){const t=ts("hingebar",()=>new un(Ae*.78,.055,.075)),e=new te(t,n.mustard);return e.castShadow=!0,e}const Va=1.18,mc=42*Math.PI/180,Uv=Ae/2-Va*Math.cos(mc),Ga=Ae/2-Uv,gc=Ga*Math.tan(mc),Nv=50,Fv=7.8,Ov=1/30;class Bv{constructor(t,e,i,r,s,o,a,c=.3){this.gx=e,this.gz=i,this.kind=r,this.f=0,this.v=0,this.target=1,this.settled=!1,this.dead=!1,this.audio=a,this.angle=Hs.clamp(mc*(.8+c*.7),.42,.95);const l=e*Ae,u=i*Ae;this.root=new we,this.root.position.set(l,0,u+Ae/2),t.add(this.root),this.hinge=new we,this.root.add(this.hinge),this.riser=Dv(Va,o),this.hinge.add(this.riser);const h=Iv(o);this.root.add(h),this.platform=new we,this.hinge.add(this.platform),this.platform.add(Lv(r,o));const f=Pv(r,s,o);this.platform.add(f.group),this.sceneryHinge=f.hinge,this.apply(0),this.audio?.flutter(.85+Math.random()*.3,r)}apply(t){const e=this.angle*t;this.hinge.rotation.x=e,this.platform.rotation.x=-e;const i=Ga/Math.max(.35,Math.cos(e));this.platform.position.z=-i,this.riser.scale.z=i/Va,this.riser.position.z=-i/2;const r=Math.max(0,Math.min(1,t));this.sceneryHinge.rotation.x=-(1-r)*Math.PI/2}foldDown(){this.target!==0&&(this.target=0,this.settled=!1,this.audio?.flutter(.6+Math.random()*.25,this.kind))}update(t){const e=Math.min(t,Ov);this.settled||(this.v+=((this.target-this.f)*Nv-this.v*Fv)*e,this.f+=this.v*e,this.f<-.16&&(this.f=-.16,this.v=Math.max(0,this.v)),this.f>1.26&&(this.f=1.26,this.v=Math.min(0,this.v)),Math.abs(this.target-this.f)<.0012&&Math.abs(this.v)<.005&&(this.f=this.target,this.v=0,this.settled=!0),this.apply(this.f))}get height(){return Math.max(0,Ga*Math.tan(this.angle*this.f))}dispose(t){this.dead||(this.dead=!0,t.remove(this.root))}}function Rn(n){const t=new Zs;t.moveTo(n[0][0],n[0][1]);for(let e=1;e<n.length;e++)t.lineTo(n[e][0],n[e][1]);return t.closePath(),t}function hh(n,t=.04){const e=new jr(n,{depth:t,bevelEnabled:!1,curveSegments:8,steps:1});return e.translate(0,0,-t/2),e}function Kn(n,t,e,i=0){const r=new te(hh(n),[t,e]);return r.position.z=i,r.castShadow=!0,r}const Pn={coat:Rn([[-.2,.36],[.19,.36],[.24,.86],[.13,.98],[-.14,.98],[-.25,.86]]),head:Rn([[-.135,0],[.135,0],[.15,.1],[.13,.22],[.06,.29],[-.07,.29],[-.14,.22],[-.15,.1]]),hatBrim:Rn([[-.24,0],[.24,0],[.21,.045],[-.21,.045]]),hatTop:Rn([[-.15,0],[.15,0],[.12,.16],[.05,.2],[-.06,.2],[-.13,.16]]),leg:Rn([[-.048,-.36],[.048,-.36],[.055,0],[-.055,0]]),arm:Rn([[-.045,-.3],[.045,-.3],[.05,0],[-.05,0]]),pack:Rn([[-.16,0],[.16,0],[.18,.3],[.12,.38],[-.12,.38],[-.18,.3]]),lamp:Rn([[-.075,0],[.075,0],[.075,.13],[.045,.17],[-.045,.17],[-.075,.13]]),lampGlow:Rn([[-.05,.015],[.05,.015],[.05,.115],[-.05,.115]])};function kv(n){const t=ch(),e=new we;e.scale.setScalar(.8),n.add(e);const i=new we;e.add(i);const r=Kn(Pn.pack,t.terra,t.edge,-.055);r.position.set(.02,.52,-.055),r.rotation.z=-.09,i.add(r);const s=[];for(const p of[-1,1]){const R=new we;R.position.set(p*.095,.4,p*.012);const S=Kn(Pn.leg,t.brown,t.edge);R.add(S),i.add(R),s.push(R)}const o=Kn(Pn.coat,t.mustard,t.edge,.02);i.add(o);const a=Kn(Pn.arm,t.brown,t.edge,.055);a.position.set(.21,.82,.055),a.rotation.z=.42,i.add(a);const c=Kn(Pn.head,t.cream,t.edge,.025);c.position.set(0,.98,.025),i.add(c);const l=Kn(Pn.hatBrim,t.brown,t.edge,.03);l.position.set(0,1.24,.03),i.add(l);const u=Kn(Pn.hatTop,t.brown,t.edge,.03);u.position.set(0,1.28,.03),i.add(u);const h=Kn(Pn.lamp,t.mustard,t.edge,.075);h.position.set(.34,.55,.075),i.add(h);const f=new te(hh(Pn.lampGlow,.012),t.glow);f.position.set(.34,.565,.088),i.add(f);const d=new te(new oc(.3,20),new kn({color:"#5b432b",transparent:!0,opacity:.2,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.006,e.add(d);let g=0,_=0;const m=new F(0,0,0);return{root:e,get position(){return m},setPosition(p,R,S){m.set(p,R,S),e.position.set(p,R,S)},update(p,R,S){const v=R>.05;g+=p*(v?7.5+R*1.6:1.2);const T=v?Math.sin(g)*.42:Math.sin(g)*.02;s[0].rotation.x=T,s[1].rotation.x=-T;const w=v?Math.abs(Math.sin(g))*.028:Math.sin(g)*.006;i.position.y=w,i.rotation.z=v?Math.sin(g)*.038:0;const A=Hs.clamp(Math.atan2(S.x,-S.y)*.3,-.42,.42);_+=(A-_)*(1-Math.exp(-6*p)),e.rotation.y=_}}}const zv="./npc/paper-boy.jpg",gn={x:.26,y:.065,w:.48,h:.64},Wr=(n,t)=>[(n-gn.x)/gn.w,(t-gn.y)/gn.h],Cs=[Wr(.446,.256),Wr(.556,.256)],Hv=.019/gn.w,Vv=.024/gn.h,Kl=Wr(.5,.315),Gv=[Wr(.415,.298),Wr(.587,.298)],Jl={calm:{smile:.22,brow:.06,happy:.1,mouthOpen:0,gazeY:0},happy:{smile:.72,brow:.2,happy:.7,mouthOpen:0,gazeY:0},thinking:{smile:.06,brow:.38,happy:.04,mouthOpen:0,gazeY:-.22,gazeX:.32},surprised:{smile:0,brow:.82,happy:.14,mouthOpen:.44,gazeY:.1}},$e=(n,t,e)=>Math.min(e,Math.max(t,n));function Wv(n){const t=n.getContext("2d"),e=new Image;let i=!1;e.onload=()=>{i=!0,v()},e.onerror=()=>{i=!1},e.src=zv;const r={blink:0,gazeX:0,gazeY:0,smile:0,mouthOpen:0,brow:0,headTilt:0,happy:0},s={...r};let o="calm",a=0,c=3+Math.random()*3,l=-1,u=Math.random()*10,h=0,f=0,d=3.6,g=!1,_=1,m=132,p=176;function R(){g||(_=Math.min(window.devicePixelRatio||1,2),m=Math.max(1,n.clientWidth||132),p=Math.max(1,n.clientHeight||176),n.width=Math.round(m*_),n.height=Math.round(p*_),v())}function S(P,X,U,Z,$,W=1){t.save(),t.globalAlpha=W,t.beginPath(),t.ellipse(P,X,Math.max(.5,U),Math.max(.5,Z),0,0,Math.PI*2),t.fillStyle=$,t.fill(),t.restore()}function v(){if(g)return;const P=n.width,X=n.height;if(t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,P,X),!i)return;const U=Math.sin(a*1.05)*.004,Z=s.headTilt*.035;t.save(),t.translate(P/2,X*.86),t.rotate(Z),t.scale(1+U,1-U*.6),t.translate(-P/2,-X*.86),t.drawImage(e,gn.x*e.width,gn.y*e.height,gn.w*e.width,gn.h*e.height,0,0,P,X),t.restore();const $=D=>D*P,W=D=>D*X,j=Hv*P*1.08,q=Vv*X*1.1,ct=$e(s.blink,0,1);if(ct>.01){for(const[D,k]of Cs)S($(D),W(k),j*1.02,q*1.02,"#F6E3CC",ct*.94);t.save(),t.globalAlpha=ct*.55,t.strokeStyle="#8B6A56",t.lineWidth=Math.max(1,P*.011);for(const[D,k]of Cs)t.beginPath(),t.moveTo($(D)-j*.85,W(k)+q*.15),t.quadraticCurveTo($(D),W(k)+q*.75,$(D)+j*.85,W(k)+q*.15),t.stroke();t.restore()}const V=$e(s.gazeX,-1,1),H=$e(s.gazeY,-1,1);if(Math.abs(V)+Math.abs(H)>.02&&ct<.4)for(const[D,k]of Cs)S($(D+V*.008),W(k+H*.006),j*.16,q*.16,"#FFFFFF",.55);const N=$e(s.happy,0,1);if(N>.05)for(const[D,k]of Gv){const tt=t.createRadialGradient($(D),W(k),0,$(D),W(k),P*.075);tt.addColorStop(0,`rgba(240,155,145,${.1+N*.2})`),tt.addColorStop(1,"rgba(240,155,145,0)"),t.fillStyle=tt,t.beginPath(),t.ellipse($(D),W(k),P*.075,X*.038,0,0,Math.PI*2),t.fill()}const B=$e(s.mouthOpen+(s.smile>.6?.04:0),0,1);if(B>.03&&S($(Kl[0]),W(Kl[1])+X*.004,P*(.012+B*.016),X*(.006+B*.014),"rgba(168,92,84,0.55)",.55),s.brow>.35){t.save(),t.globalAlpha=(s.brow-.35)*.22,t.strokeStyle="#7C6047",t.lineWidth=Math.max(1,P*.008);for(const[D,k]of Cs)t.beginPath(),t.moveTo($(D)-j*.8,W(k)-q*2),t.quadraticCurveTo($(D),W(k)-q*(2.2+s.brow*.5),$(D)+j*.8,W(k)-q*2),t.stroke();t.restore()}}function T(P={}){if(g)return;const X=P||{};for(const U of Object.keys(r))X[U]!=null&&(r[U]=$e(Number(X[U])||0,-1,1))}function w(P=""){g||(h=$e(.55+String(P).length*.13,.55,4.2),d=3.2+Math.random()*2.2,f=0)}function A(P){g||(o=Jl[P]?P:"calm")}function L(P){if(g)return;const X=$e(P||0,0,.1);a+=X;const U=Jl[o],Z=1-Math.exp(-9*X);for(const D of Object.keys(s)){const k=(r[D]||0)+(U[D]||0);s[D]+=($e(k,-1,1)-s[D])*Z}c-=X,c<=0&&(l=0,c=3+Math.random()*3);let $=0;l>=0&&(l+=X,$=l<.12?Math.sin(l/.12*Math.PI):0,l>.14&&(l=-1)),u+=X;const W=Math.sin(u*.47)*.12+Math.sin(u*.19)*.06,j=Math.sin(u*.31)*.05;let q=0;h>0&&(h-=X,f+=X*d,q=$e((Math.sin(f*Math.PI*2)*.5+.5)*.55,0,1));const ct=Math.max(s.blink,$),V=$e(s.gazeX+W,-1,1),H=$e(s.gazeY+j,-1,1),N=Math.max(s.mouthOpen,q),B={...s};Object.assign(s,{blink:ct,gazeX:V,gazeY:H,mouthOpen:N}),v(),Object.assign(s,B)}function y(){g||(g=!0,e.onload=e.onerror=null)}R();const M={drive:T,say:w,setEmotion:A,update:L,resize:R,dispose:y};return Object.defineProperty(M,"canvas",{value:n,enumerable:!1}),M}const Xv=[{key:"你好",keys:["你好","嗨","哈喽","在吗","hi","哈啰"],replies:["嗨，旅人，慢慢走也没关系。","你来啦，这里的风刚刚好。","你好呀，我在这一页等你很久了。"]},{key:"累",keys:["累","疲惫","辛苦","困","撑不住"],replies:["累了就坐一会儿吧，书页不会催你。","歇一歇，旅人，路明天还在。","把背包放下来，我替你看着风景。"]},{key:"难过",keys:["难过","伤心","委屈","想哭","低落","不开心"],replies:["难过的时候，不用急着好起来。","我在这儿陪你，慢慢把心摊平。","眼泪也是小小的雨，下过就晴了。"]},{key:"开心",keys:["开心","高兴","快乐","好棒","惊喜","喜欢"],replies:["真好呀，这份开心我想折进书里。","看你高兴，连纸页都轻轻翘起来了。","把这一刻夹成书签吧，旅人。"]},{key:"谢谢",keys:["谢谢","感谢","多谢"],replies:["不客气，能陪你说说话就很好。","谢谢你也愿意停下来，旅人。"]},{key:"风景",keys:["风景","好看","云","花","山","海","月亮"],replies:["这边的云很慢，适合发一会儿呆。","风景不用赶，它会自己走到你面前。","我见过一片很轻的纸花，比真花还安静。"]},{key:"书",keys:["书","读","页","故事","文字","写"],replies:["每一页都是一小段可以停下来的路。","翻开书的时候，时间会变得软一点。","故事不急着读完，旅人，慢慢翻。"]},{key:"走",keys:["走","路","散步","方向","迷路","往哪"],replies:["走慢一点，脚印也会好看些。","没有方向也没关系，书页会自己展开。","迷路的时候，往往能遇见没见过的风景。"]},{key:"名字",keys:["名字","叫什么","是谁","你叫","介绍"],replies:["我是纸间的小伴，一枚被剪出来的小影子。","没有正式名字，你叫我「小伴」就好，旅人。","我是这页书里负责听你说话的那一小片纸。"]},{key:"无聊",keys:["无聊","闷","没事做","发呆"],replies:["那我们一起数数纸上的折痕吧。","无聊也挺好的，是留给发呆的空地。","要不要听我讲一朵小纸花的事？"]},{key:"晚安",keys:["晚安","睡","夜","梦","困了"],replies:["晚安，旅人，愿你梦见软软的纸云。","把这一页轻轻合上，明天见。","夜里风小，安心睡吧。"]},{key:"加油",keys:["加油","努力","坚持","放弃","做不到"],replies:["已经走了很远了，不用一直用力。","慢慢来，纸片也能折成很远的地方。","累了就先停下，勇气会自己长回来。"]},{key:"天气",keys:["天气","雨","晴","风","雪","冷","热"],replies:["今天的风是薄荷味的，轻轻的。","下雨也好，纸屋檐会替我们唱歌。","天凉了，记得给自己留一点暖。"]},{key:"纸",keys:["纸","折","剪","手工","卡纸"],replies:["纸很轻，却能装下很长很长的路。","我身上的边是白白的纸芯，摸起来该是暖的。","一刀一刀慢慢剪，就有了一个能聊天的小伴。"]},{key:"旅行",keys:["旅行","远方","出发","出走","下一站"],replies:["远方不用急，翻过这页就到了。","带上一颗松松的心，比行李重要。","旅人，去哪都好，回来讲给我听。"]},{key:"害怕",keys:["害怕","紧张","不安","慌","担心","焦虑"],replies:["不怕，我陪你在这里站一会儿。","先深呼吸，书页会跟着一起慢慢起伏。","慌的时候，就看看眼前这一小片光。"]},{key:"想家",keys:["想家","家","思念","想念","回家"],replies:["想家的时候，说明心里有个暖的地方。","把想念折成小纸船，它会慢慢漂回去。","这里也可以暂时当作歇脚的家，旅人。"]},{key:"慢慢",keys:["慢慢","安静","静一静","等","别急"],replies:["好，我们就慢慢坐着，什么也不说。","安静也是一起走过的一段路。"]},{key:"吃",keys:["吃","饿","饭","点心","茶"],replies:["想象一块奶油色的小饼干，先垫垫心。","喝口温水吧，旅人，别太赶。"]},{key:"孤单",keys:["孤单","一个人","朋友","陪"],replies:["这一页上有两个影子了，不算一个人。","我话不多，但会一直在这儿听。"]}],jl=["嗯，我听着呢，旅人。","这句话软软的，我把它收进书页里了。","不急着找答案，先在这儿坐一会儿。","风把你的话吹得轻轻的，刚刚好。","旅人，今天的你也很认真地走过了这一页。","我点点头，虽然我是纸做的，点头很小。","要不要看看窗外？云刚飘过去一朵。","慢慢说，我不赶时间。","这一页留给你，写什么都可以。","听见了，心里那点小声音也听见了。"],qv="嗨，旅人，我是纸间的小伴。走累了就在这儿歇一会儿，随便聊聊吧。",Yo=n=>n[Math.floor(Math.random()*n.length)];function Ql(n){return/[！!]|真好|太好了|真好呀|开心|喜欢|真好呢/.test(n)?"happy":/吗|呢|猜|要不要|愿/.test(n)?"surprised":"calm"}function Yv({avatar:n,onGesture:t,responder:e=null,getContext:i=null,quickActions:r=null}={}){const s=document.getElementById("app")||document.body,o=n&&typeof n.say=="function"?n:null;let a=null;const c=typeof HTMLCanvasElement<"u"?HTMLCanvasElement:null;if(c&&n instanceof c&&(a=n),!a&&c&&n&&n.canvas instanceof c&&(a=n.canvas),a||(a=document.getElementById("pw-avatar-canvas")),!a){const at=document.querySelector("canvas:not(#scene)");at&&(a=at)}a||(a=document.createElement("canvas"),a.id="pw-avatar-canvas");const l=document.createElement("div");l.id="pw-chat",l.className="pw-chat",l.innerHTML=`
    <button class="pw-launcher" type="button" aria-label="展开聊天">聊聊</button>
    <section class="pw-panel" aria-label="和小伴聊天">
      <div class="pw-portrait"><div class="pw-avatar"></div><div class="pw-portrait-cap">纸间向导 · 絮</div></div>
      <div class="pw-log" role="log" aria-live="polite"></div>
      <div class="pw-sugs" aria-label="继续追问"></div>
      <div class="pw-quick" aria-label="快捷提问"></div>
      <form class="pw-row" autocomplete="off">
        <input class="pw-input" type="text" maxlength="160" placeholder="想说点什么…" aria-label="输入消息" />
        <button class="pw-send" type="submit">发送</button>
      </form>
      <button class="pw-close" type="button" aria-label="收起聊天">收起</button>
    </section>`,s.appendChild(l);const u=l.querySelector(".pw-launcher"),h=l.querySelector(".pw-panel"),f=l.querySelector(".pw-avatar"),d=l.querySelector(".pw-log"),g=l.querySelector(".pw-row"),_=l.querySelector(".pw-input"),m=l.querySelector(".pw-send"),p=l.querySelector(".pw-close"),R=l.querySelector(".pw-quick"),S=l.querySelector(".pw-sugs");f.appendChild(a);let v=!1,T=!1,w=null,A=!1,L="",y="",M=typeof e=="function"?e:null;const P=[],X=["下一步去哪","讲个故事","这里是什么","我走到哪了"],U=Array.isArray(r)&&r.length?r.slice(0,5):X;for(const at of U){const Y=document.createElement("button");Y.type="button",Y.className="pw-chip",Y.textContent=at,Y.addEventListener("click",()=>{D(!0),B(at)}),R.appendChild(Y)}const Z=()=>{if(typeof t=="function")try{t()}catch{}},$=at=>{try{o?.setEmotion(at)}catch{}},W=at=>{try{o?.say(at)}catch{}};function j(at,Y,rt=""){const b=document.createElement("div");return b.className=`pw-msg ${Y} ${rt}`.trim(),b.textContent=at,d.appendChild(b),d.scrollTop=d.scrollHeight,b}function q(at){const Y=[];for(const ot of Xv){let _t=0;for(const dt of ot.keys)at.includes(dt)&&(_t+=dt.length+1);_t>0&&Y.push({g:ot,score:_t})}Y.sort((ot,_t)=>_t.score-ot.score);let rt=null;if(Y.length){const ot=Y.filter(_t=>_t.g.key!==y);rt=(ot.length?ot:Y)[0].g,y=rt.key,P.push(rt.key),P.length>2&&P.shift()}const b=rt?rt.replies.slice():jl.slice();let mt=Yo(b);if(mt===L){const ot=b.filter(_t=>_t!==L);ot.length&&(mt=Yo(ot))}if(mt===L&&rt){const ot=jl.filter(_t=>_t!==L);ot.length&&(mt=Yo(ot))}return P.includes("累")&&!/累|歇|停下/.test(mt)&&Math.random()<.32&&(mt+="刚才说累了吧，先歇一会儿。"),!mt.includes("旅人")&&Math.random()<.26&&(mt=`旅人，${mt}`),L=mt,mt}function ct(at){const Y=typeof at=="string"?at:String(at&&at.text||"嗯，我听着呢，旅人。"),rt=at&&typeof at=="object"&&at.emotion||Ql(Y),b=at&&typeof at=="object"&&Array.isArray(at.suggestions)?at.suggestions.filter(ot=>typeof ot=="string"&&ot.trim()).slice(0,3):[];A=!1,_.disabled=!1,m.disabled=!1;const mt=d.querySelector(".pw-typing");mt&&mt.remove(),j(Y,"npc"),$(rt),W(Y),V(b)}function V(at){S.innerHTML="";for(const Y of at){const rt=document.createElement("button");rt.type="button",rt.className="pw-chip",rt.textContent=Y,rt.addEventListener("click",()=>B(Y)),S.appendChild(rt)}}function H(at,Y="npc",rt=""){if(T)return;S.innerHTML="";const b=j(String(at||""),Y,rt);return Y==="npc"&&typeof at=="string"&&($(Ql(at)),W(at)),b}function N(at){D(!0),B(at)}function B(at){const Y=String(at||"").trim();if(!Y||A||T)return;Z(),S.innerHTML="",j(Y,"me"),_.value="",A=!0,_.disabled=!0,m.disabled=!0,$("thinking"),j("…","npc","pw-typing");const rt=new Promise(mt=>{w=window.setTimeout(()=>{w=null,mt()},460+Math.random()*520)});let b;try{const mt=typeof i=="function"?i()||{}:{};b=M?Promise.resolve(M(Y,mt)):Promise.resolve(null)}catch{b=Promise.resolve(null)}Promise.all([b.catch(()=>null),rt]).then(([mt])=>{T||ct(mt&&(typeof mt=="string"?mt.trim():String(mt.text||"").trim())?mt:q(Y.toLowerCase()))}).catch(()=>{T||ct(q(Y.toLowerCase()))})}function D(at){if(!(T||v===at)&&(v=at,l.classList.toggle("is-open",v),v)){Z();try{o?.resize?.()}catch{}d.scrollTop=d.scrollHeight,A||_.focus({preventScroll:!0})}}const k=()=>D(!0),tt=()=>{Z(),D(!1)},st=at=>{at.preventDefault(),B(_.value)},ut=()=>Z(),pt=()=>Z();u.addEventListener("click",k),p.addEventListener("click",tt),g.addEventListener("submit",st),_.addEventListener("focus",ut),_.addEventListener("keydown",pt),h.addEventListener("pointerdown",ut),j(qv,"npc");function xt(){T||(T=!0,w&&window.clearTimeout(w),u.removeEventListener("click",k),p.removeEventListener("click",tt),g.removeEventListener("submit",st),_.removeEventListener("focus",ut),_.removeEventListener("keydown",pt),h.removeEventListener("pointerdown",ut),l.remove())}return{open:()=>D(!0),close:()=>D(!1),toggle:()=>D(!v),ask:N,push:H,submit:B,setResponder(at){M=typeof at=="function"?at:null},dispose:xt,get isOpen(){return v}}}const Ws={knowledge:{label:"知识卡片",stamp:"知"},culture:{label:"文化碎片",stamp:"文"},plot:{label:"剧情文本",stamp:"剧"},emotion:{label:"情绪语句",stamp:"心"}},fh=["meadow","path","hill","tree","house","bridge","river"],$v=Object.keys(Ws),tu={meadow:{knowledge:[{t:"风剪的纸边",b:"刀模一次压下去，草叶的轮廓便整整齐齐地脱开，边缘干净得像是被风剪过。散落的碎纸收拢起来，还能拼出下一片草甸。",g:["模切","纸边","草叶"]},{t:"毛边上的霜",b:"手工纸捞起时留着一圈松散的纤维，不修也不裁。把它铺成草地，那层薄薄的绒毛在斜光里像清晨落的一点霜。",g:["手工纸","纤维","毛边"]},{t:"三层绿意",b:"深浅不同的绿纸错开粘叠，一层压着一层，平纸就有了远近。最上面那层只剪了几根草尖，风一吹便微微晃。",g:["层叠剪纸","景深","绿纸"]}],culture:[{t:"捣浆成纸",b:"树皮、麻头与旧布被捣成浆，再在帘上薄薄地晒开。从此字句不必都刻在沉甸甸的竹简上，也能走很远的路。",g:["蔡伦","造纸","竹简"]},{t:"竹帘一荡",b:"竹帘在纸浆里轻轻一荡，抬起时纤维匀匀地留下一层。晒干揭下的那一刻，纸面还带着水纹走过的痕迹。",g:["抄纸帘","纸浆","水纹"]},{t:"花笺寄短句",b:"旧时在笺纸上染一点淡色，印几枝花草，只写短短一句寄人。话还没读到，纸面已经先替人把语气放软了。",g:["花笺","短札","淡色"]}],plot:[{t:"压着的半句",b:"风掀起草甸一角，纸片旅行者险些被带走，纸间向导伸手按住那页，说这里曾有人躺过，草叶间还压着半句没写完的话。",g:["纸片旅行者","向导","草甸"]},{t:"第七道折痕",b:"向导让旅行者数草甸上的折痕，数到第七道时天色忽然变浅，像有人从书页背面把灯挪近了一点。两个人都没说话。",g:["折痕","灯","向导"]},{t:"由此开始",b:"草甸尽头立着一枚极小的纸标，上面只写「由此开始」。旅行者回头看，来路已被草叶轻轻合上，连折缝都找不到了。",g:["纸标","来路","余韵"]}],emotion:[{t:"光走得慢",b:"不必赶路，草甸上的光走得比你慢，坐一会儿也不会错过什么。风把纸角掀起来，又轻轻放回去。",g:["慢","纸角","光"]},{t:"看完一片影子",b:"今天可以只做一件很小的事，比如把一片草叶的影子看完。纸页很薄，托得住一整个下午。",g:["停留","影子","薄纸"]},{t:"折过的软",b:"你不必一直平整，折过的地方也有折过之后的软。草甸不问谁来过，只把光匀匀地铺开。",g:["折痕","松弛","光"]}]},path:{knowledge:[{t:"先压后折",b:"折之前先用压痕笔划一道浅沟，纸纤维顺着沟走，折线才不会起毛。铺成小径时，那道浅沟正好接住脚步。",g:["压痕","纤维","折线"]},{t:"顺纹的方向",b:"纸有纹路，顺着纤维折出的线挺直，逆着折就容易鼓起。做路的人把纹路留成前进的方向，走起来便格外服帖。",g:["纤维方向","顺纹","挺直"]},{t:"一条长纸",b:"经折装把一整条长纸来回折成连续的书页，展开时像一条没有尽头的路，收拢时又只是薄薄一叠。",g:["经折装","长纸","书页"]}],culture:[{t:"一段一段展开",b:"手卷从右向左一点点展开，读一段卷一段，脚步和目光都跟着慢下来。看到末尾，再慢慢卷回起点。",g:["手卷","卷轴","慢读"]},{t:"正文之外",b:"读书人在天头地脚写细小的心得，正文之外另有一条窄窄的路。后来的人沿着这些小字走，也走出了自己的意思。",g:["页边注","天头","小字"]},{t:"折好的短札",b:"一封短札折好塞进纸封，路途再远，字也比当面说话来得从容。拆开时折痕还留着，像走过的一段路。",g:["尺牍","纸封","折痕"]}],plot:[{t:"第十一步",b:"小径在第十一步分了岔，向导说两条都通向同一页，只是其中一条要多走一次黄昏。旅行者挑了草长得软的那边。",g:["岔路","向导","黄昏"]},{t:"先到的脚印",b:"旅行者把脚印留在压痕里，回头时发现脚印比自己先到了一步。向导笑而不答，只把手里的灯往前方挪了挪。",g:["压痕","灯","悬念"]},{t:"翻软的折角",b:"路上有一处折角被反复翻软，向导说这是从前的人常停下的地方，问他要不要也坐一会儿，反正这一页不催人。",g:["折角","停留","向导"]}],emotion:[{t:"不催的路",b:"走慢一点，路不会因此变短，也不会因此消失。压痕里存着从前的人停下的那一小会儿，也够你歇一歇。",g:["慢","压痕","歇"]},{t:"原地也好",b:"没有人在催你抵达，小径只是一格一格地铺着。累了就站在原地，风也会替你翻过这一页。",g:["停留","风","翻页"]},{t:"把呼吸放匀",b:"有些路要走过才知道它并不通向哪里，只是陪你把呼吸放匀。脚印浅浅的，很快就被纸盖住了。",g:["呼吸","脚印","纸"]}]},hill:{knowledge:[{t:"撑起山脊",b:"立体书里靠 V 形折和一条窄纸带把山脊撑起来，合上书页时又轻轻伏平。一立一伏之间，坡就有了起伏。",g:["V形折","纸带","立体书"]},{t:"山折与谷折",b:"山折向上，谷折向下，交替几道就能把平纸折出起伏的坡面。折线不必多，深浅全看手指压得轻还是重。",g:["山折","谷折","折线"]},{t:"微缩的远山",b:"移轴镜头把真实风景压成微缩的样子，远近都被轻轻收拢。纸做的小山因此显得又小又近，像能捧在手心里看。",g:["移轴","微缩","景深"]}],culture:[{t:"伏天晒书",b:"伏天把书搬到日头下摊开晾着，纸页吸饱了光，翻起来有干爽的声响。收书时总要在阴凉处再放一放。",g:["曝书","日头","纸页"]},{t:"卷末的数行",b:"卷末留白处补几行题记，写的人隔着年月接上前一个人的话。一页纸就这样被好几双手慢慢读厚了。",g:["题跋","留白","年月"]},{t:"坡顶的纸鸢",b:"竹骨糊纸的风筝放到坡顶上方，线一紧一松，像替山丘量了量风。放的人不动，只看那一点影子越升越淡。",g:["纸鸢","竹骨","风"]}],plot:[{t:"没粘牢的纸带",b:"山丘背面藏着一道没粘牢的纸带，向导说别碰，等风来它自己会告诉你谁住在坡后。旅行者就把手收进袖子里等着。",g:["纸带","风","悬念"]},{t:"这一页的回声",b:"爬到坡顶时书页轻轻一沉，旅行者看见远处还有一座同样的山丘。向导说那是这一页的回声，不必走过去看。",g:["回声","坡顶","向导"]},{t:"站过的记号",b:"向导在山脊上留下一枚小小的折角作记号，说下次翻到这里，就能认出今天站过的位置。风把折角压得很平。",g:["折角","记号","山脊"]}],emotion:[{t:"看脚下就好",b:"上坡的时候不必看太远，看脚下这一道折线就好。到了顶上，风会把刚才的累吹得很轻。",g:["折线","风","慢"]},{t:"可以放下了",b:"站高一点，事情也没有变大，只是变得可以放下了。山丘替你把远处收拢成小小的一片。",g:["远处","收拢","松弛"]},{t:"半坡上停一停",b:"允许自己在半坡停一停，纸做的山不会塌。灯笼的光够用，慢一点也算走到了。",g:["半坡","灯笼","够用"]}]},tree:{knowledge:[{t:"一条窄纸带",b:"树冠用一条窄纸带粘在树干上，翻页时会被带得轻轻立起。粘的位置差一点，叶子张开的角度就完全不同。",g:["铰链纸带","粘接","树冠"]},{t:"页底的拉条",b:"藏在页底的纸拉条一抽，树冠便从折缝里慢慢张开。机关并不复杂，好看的是它展开时那一点不慌不忙。",g:["拉条","折缝","机关"]},{t:"无墨的叶脉",b:"不上墨，只压出叶脉的凸痕，平着看几乎不见，光斜过来时才一道道浮起。纸的深浅原来也能当颜色用。",g:["压凹凸","叶脉","斜光"]}],culture:[{t:"对折的窗花",b:"一张红纸对折几回再剪，展开时枝枝叶叶都连着，贴在窗上透光。剪坏一处也不要紧，光会替它圆过去。",g:["剪纸","窗花","透光"]},{t:"纸角一点朱",b:"一方小印蘸了朱色按在纸角，红得不张扬，却把这一页轻轻认下。翻过许多年，那点颜色还是安静的。",g:["印章","朱色","纸角"]},{t:"夹在半页",b:"一条薄纸或绢夹在读到的一半，书合上了，故事还留在那一折里。下次翻开，不必从头找起。",g:["书签","半页","折"]}],plot:[{t:"树冠里的信",b:"纸树的树冠里夹着一封没拆的信，向导说等叶子朝背面翻的时候，收信的人就到了。旅行者数了数叶子，还早。",g:["树冠","信","等待"]},{t:"树心的翻页声",b:"旅行者听见树心里有很轻的翻页声，向导让他别抬头，说那是上一章还没走完的人。两个人便放轻了脚步。",g:["翻页声","上一章","向导"]},{t:"留着的凳子",b:"树荫下摆着两只纸叠的小凳，一只还温着。向导说另一只一直是留给路过的人的，旅行者坐下去，纸只微微一陷。",g:["树荫","纸凳","余韵"]}],emotion:[{t:"稠一点的时光",b:"树荫下的时间比别处稠一点，坐下来就会慢慢渗进纸里。什么都不想也可以，叶子替你响着。",g:["树荫","纸","安静"]},{t:"靠一会儿",b:"你不用一直立着，靠一会儿树干也没关系。它被折起来过，所以懂得怎样不发出声音地扶住人。",g:["依靠","折","安静"]},{t:"不必回应",b:"光从叶缝里漏下来，一格一格，像有人在慢慢数你的呼吸。不必回应，安静待着就好。",g:["叶缝","光","呼吸"]}]},house:{knowledge:[{t:"波浪纸芯",b:"波浪形的纸芯夹在两层平纸之间，薄薄一片却能撑住屋檐不塌。侧过来看，那一排小拱像替屋子留的檐影。",g:["瓦楞纸","纸芯","挺度"]},{t:"摊平一百八十度",b:"书页摊平到一百八十度，屋子的四面墙才同时站稳。少摊一点，屋顶就会往里含着，像还没睡醒。",g:["平摊","开合","纸屋"]},{t:"温吞的光",b:"烫印是用热压把一层薄薄的亮色转到纸上，门窗的边框便有了一点温吞的光。不多不少，刚好够认出夜里的窗。",g:["烫印","热压","边框"]}],culture:[{t:"露着的针脚",b:"线装把书页对折后以线穿过书脊缝订，针脚大大方方露在外面，翻起来服帖又安静，摊久了也不闹脾气。",g:["线装","书脊","针脚"]},{t:"蝶翅一张一合",b:"蝴蝶装让有字的一面朝里对折，版心藏在中间，翻页时像蝶翅一张一合。看一页，得先等它慢慢打开。",g:["蝴蝶装","版心","翻页"]},{t:"抽开书函",b:"硬纸做的函套把一叠书拢住，抽开时纸与纸之间有很轻的摩擦声。书还没读，那声响已先让人安静下来。",g:["书函","函套","纸声"]}],plot:[{t:"只画了半扇",b:"纸屋的门只画了半扇，向导说另一半要等人从里面推开。旅行者敲了三下，屋里的光晃了晃，没人应声。",g:["半扇门","灯","悬念"]},{t:"同一处的灯",b:"窗台上留着一小圈灯影，向导说这家人每晚都把灯放在同一处，好让晚归的人认得窗口。今晚的仍在。",g:["窗台","灯影","归"]},{t:"搁着的笔",b:"屋内桌上摊着一页空白，笔搁在旁边。向导说上一句话刚被写完，下一句还在等谁落笔，旅行者便没敢坐正。",g:["空白","笔","等待"]}],emotion:[{t:"够用的灯",b:"屋里留着一盏不太亮的灯，够看清桌角就够了。回来的时间晚一点，纸窗也一直暖着。",g:["纸窗","灯","暖"]},{t:"明早再收",b:"有一个可以合上门的地方，就不必时时平整。把折痕摊在桌上，明早再收也不迟。",g:["折痕","门","松弛"]},{t:"听得懂停顿",b:"不必把话说完，屋里的人听得懂停顿。灯芯短了一点，光反而更靠近手边。",g:["停顿","灯芯","手边"]}]},bridge:{knowledge:[{t:"架得住跨距",b:"厚一点、挺一点的纸才架得住跨距，太软的纸只会慢慢垂下腰。做桥的人先折出一道暗痕，再让它轻轻拱起。",g:["挺度","暗痕","拱起"]},{t:"缝住的书脊",b:"书脊一页页缝住再摊开，桥面与书页一样经得起反复开合。走的人多了，折线反而更服帖。",g:["锁线","书脊","开合"]},{t:"一排小孔",b:"桥栏上打一排小孔，穿进细纸带，既好看，也替薄纸分担了一点力。风过时纸带会一起轻轻偏过去。",g:["打孔","纸带","桥栏"]}],culture:[{t:"反刻的木板",b:"字与画反着刻在木板上，刷墨覆纸轻压，一版能印出许多张相同的页。印得久了，木纹也会悄悄留在纸上。",g:["雕版印刷","木板","墨"]},{t:"淡红的界行",b:"纸上印出淡红的界行，版心的鱼尾像个小记号，帮人把折页对齐。一册书因此有了不声张的规矩。",g:["朱丝栏","鱼尾","折页"]},{t:"糊纸的灯笼",b:"竹条弯成骨架再糊上薄纸，里头点一小截烛，光从纸里透出来软软的。挂在桥头，水面也跟着亮了一小片。",g:["灯笼","薄纸","透光"]}],plot:[{t:"桥在省力",b:"桥走到一半时纸面微微塌了一点，向导说别怕，这是桥在替过路的人省一点力气。旅行者便把步子放得更轻。",g:["桥面","向导","轻"]},{t:"半个地名",b:"桥栏上系着许多细纸带，每一条都写了半个地名。向导说集齐另一半才能看见对岸，风却总把它们吹得翻过去。",g:["纸带","地名","对岸"]},{t:"影子先过去",b:"旅行者问桥通向哪里，向导指了指脚下的影子，说它先过去，我们跟着就好。影子果然比人早到了一栏。",g:["影子","向导","余韵"]}],emotion:[{t:"桥中间也好",b:"站在桥中间也没关系，不必立刻选一边。水声很慢，纸栏被掌心捂出一点温度。",g:["停留","水声","纸栏"]},{t:"薄一点的地方",b:"过渡的地方总是薄一点，慢一点走就好。桥不催人，它只是先替你把两岸连起来。",g:["过渡","慢","两岸"]},{t:"先迈半步",b:"不确定对岸有什么，也可以先迈半步。风把衣角吹起来，又替你轻轻按回去。",g:["半步","风","衣角"]}]},river:{knowledge:[{t:"半透的叠色",b:"半透明的薄纸覆在深蓝之上，水色就有了层层叠叠的深浅。揭起一角，底下的颜色会跟着淡下去。",g:["硫酸纸","叠印","水色"]},{t:"浮在表面",b:"施过胶的纸不太吃墨，颜色浮在表面，像水光停在一处。笔走得快些，纸也不追，只把亮的地方留着。",g:["施胶","吸墨","水光"]},{t:"手撕的水纹",b:"手撕的边缘不规则，拼出的水纹反而比剪的更像在流动。叠两三层，浅的地方就自己让出光来。",g:["撕纸","拼贴","水纹"]}],culture:[{t:"折一只小船",b:"一方纸折成小船放进水里，走不了多远就湿了边，也没人催它。岸上的人看着，直到它慢慢软成一页。",g:["折纸","纸船","水"]},{t:"字口留白",b:"湿纸覆在刻石上轻轻捶打，上墨后字口留白，像水退后露出的痕。拓下来的黑，其实是石头的空处。",g:["拓印","刻石","留白"]},{t:"抄书的手",b:"一字一字抄下来的册子，偶有涂改与添补，笔迹比印本更像有人在。翻到那一页，会不自觉放慢些。",g:["手抄本","笔迹","涂改"]}],plot:[{t:"不沉也不走",b:"河面浮着一张折好的纸，不沉也不走。向导说它是在等一个愿意读完它的人，旅行者蹲下来，先看它的折痕。",g:["折纸","等待","向导"]},{t:"河流在翻页",b:"旅行者把手伸进水里，涟漪把岸上的灯影揉成好几层。向导说这是河流在翻页，别急，一页要亮很久。",g:["涟漪","灯影","翻页"]},{t:"怕这一页太暗",b:"对岸有一盏灯每晚亮到很晚，向导说那不是等人，是有人怕这一页太暗。旅行者便也把自己的灯放低了些。",g:["对岸","灯","余韵"]}],emotion:[{t:"不必抓住",b:"有些念头像水面上的光，抓不住也不必抓。让它亮一会儿，再自己散开，岸上的灯也不问它去了哪里。",g:["水光","念头","散开"]},{t:"也算一段",b:"今天不用变得更好，什么都不做也算一段。河水替你把时间带走，不留一点声响。",g:["时间","河水","安静"]},{t:"晾在灯边",b:"停下来的时候才听见水声，原来它一直很轻。纸页潮了一点，晾在灯边就会慢慢平回去。",g:["水声","纸页","灯"]}]}},$i=[],dh=new Map;for(const n of fh)for(const t of $v)(tu[n]&&tu[n][t]||[]).forEach((i,r)=>{const s={id:`${n}-${t}-${r+1}`,type:t,typeLabel:Ws[t].label,stamp:Ws[t].stamp,kind:n,title:i.t,body:i.b,tags:i.g.slice()};$i.push(s),dh.set(s.id,s)});const eu={meadow:{knowledge:3,culture:1.5,plot:1,emotion:3},path:{knowledge:3,culture:1.5,plot:1.5,emotion:3},hill:{knowledge:1.5,culture:2.5,plot:3,emotion:1.5},tree:{knowledge:1.5,culture:2.5,plot:3,emotion:1.5},house:{knowledge:3,culture:3,plot:1.5,emotion:1.5},bridge:{knowledge:3,culture:2.5,plot:2,emotion:1.5},river:{knowledge:1.5,culture:1.5,plot:3,emotion:3}},Zv=$i.length;function Cr(n,t=0){const e=Number(n);return Number.isFinite(e)?e:t}function Kv(n,t,e){let i=2166136261;for(const r of[n,t,e,1597463007])i^=Math.trunc(Cr(r))|0,i=Math.imul(i,16777619)>>>0;return i>>>0}function Jv(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function ph(n){const t=n&&typeof n=="object"?n:{},e=fh.includes(t.kind)?t.kind:"meadow",i=Math.trunc(Cr(t.gx)),r=Math.trunc(Cr(t.gz)),s=Math.trunc(Cr(t.steps)),o=Math.max(0,Math.trunc(Cr(t.chapter))),a=new Set(Array.isArray(t.exclude)?t.exclude.filter(m=>typeof m=="string"):[]),c=Number.isFinite(Number(t.seed))&&t.seed!==void 0?Number(t.seed)>>>0:Kv(i,r,s),l=Jv(c);let u=$i.filter(m=>m.kind===e&&!a.has(m.id));u.length||(u=$i.filter(m=>!a.has(m.id))),u.length||(u=$i.filter(m=>m.kind===e)),u.length||(u=$i);const h=1+Math.min(o,8)*.07,f=m=>{const p=(eu[m.kind]||eu.meadow)[m.type]||1;return m.type==="plot"||m.type==="culture"?p*h:p};let d=0;for(const m of u)d+=f(m);let g=l()*d,_=u[u.length-1];for(const m of u)if(g-=f(m),g<=0){_=m;break}return{..._,tags:_.tags.slice(),chapter:o,coord:`${i},${r}`}}function jv(n){const t=dh.get(n);return t?{...t,tags:t.tags.slice()}:null}const mh=Object.freeze(Object.defineProperty({__proto__:null,CARD_COUNT:Zv,CARD_TYPES:Ws,drawCard:ph,getCardById:jv},Symbol.toStringTag,{value:"Module"})),_c="絮",Bs={meadow:"草甸",path:"小径",hill:"纸山丘",tree:"纸树",house:"纸屋",bridge:"纸桥",river:"纸河"},Qv=["meadow","path","hill","tree","house","bridge","river"],nu={meadow:["草甸的纸芯白边露在外头","浅绿一层压着一层","风把纸角的毛边吹得发软","小径还没从草里折出来"],path:["小径是两道压出来的折线","纸芯白边一路跟着脚步","折线往北越收越窄","脚下这张纸比别处薄一点"],hill:["山丘由三层剪纸叠起来","折脊上留着一道浅浅的白","坡面被折出两道缓弧","从侧面看像半页立起来的书"],tree:["纸树的叶子是一片片插进去的","树冠边缘剪得毛毛的","风一过，纸叶就轻轻错开","树影压在书页的折痕上"],house:["纸屋的屋顶只折了一半","窗洞透出一点暖黄","门是剪开再翻起的一小片","屋檐下压着薄薄一层影"],bridge:["纸桥拱起一道软软的弧","桥面下留着空心的折撑","白边沿着拱顶走了一圈","两头的书页被轻轻牵住"],river:["纸河是几条叠起来的蓝纸带","水纹用压痕代替了笔","纸带在光里泛着薄薄的毛边","河面比书页低半指"]},tx=["折痕里漏出一点移轴微光","灯笼把纸边照得暖黄","层叠剪纸落了层浅影","书页起伏得很轻","纸芯白边在暗处发亮"],ex=["不急着赶路","风正翻着页角","灯笼还没点","纸边软软的","脚步可以再轻一点"],nx=["上一张卡片合上时，纸角轻轻翘了一下。","书页里还夹着没读完的半句。","折痕里还留着一点没说出口的话。"],ix="顺着折线慢慢走",Wa=["再讲一段","下一步去哪","这里是什么","我走到哪了","聊聊进度","给我续写","歇一会儿"],ur={greet:{emotion:"happy",skeletons:["在呢，{name}从折痕里探出头。你在{place}，{facing}，慢慢走就好。","你来啦。{tile}刚被脚步压平，{img}。","嗨，我是{name}。到了{place}，这页刚翻开，先站一会儿再走。","听见脚步声了。{chapter}还长，{soft}。","嗯，{name}在这儿。{facing}的话，前头有{tile}等着折起来。"],sug:["这里是什么","下一步去哪","再讲一段"]},who:{emotion:"calm",skeletons:["我是{name}，住在书页折痕里的纸精灵，也算你的纸间向导。","{name}——一枚从折痕里长出来的小纸片，专管讲这书里的旧事。","叫我{name}就好。书页起伏时我就醒着，替你把{tile}的故事捡起来。","纸间向导{name}，没别的本事，只认得每道折痕通向哪儿。","我是{name}。{cardLine}那些没说完的话，我替它们接着说。"],sug:["再讲一段","这里是什么","下一步去哪"]},where:{emotion:"thinking",skeletons:["你在{place}，{facing}。脚下是{tile}，{chapter}刚翻到这一页。","{place}，离中缝不算远。{tileLine}。","数着折线看：{place}。{facing}，再走两格就该换景了。","你在{chapter}里，{place}。{tile}这一格还鼓着。","从{place}算起，你{soft}。{tile}就在脚边。"],sug:["下一步去哪","这里是什么","聊聊进度"]},explain:{emotion:"calm",skeletons:["脚下这格折的是{tile}，就在{place}。{tileLine}。","{tile}。{cardLine}书页在这里鼓了一下，就成了眼前的小景。","{place}摊着一片{tile}。{tileLine}，{facing}时看得最清楚。","这一块是{tile}，属于{chapter}。{img}。","{tile}——剪开、折起、再压出一道白边，就成了此刻站的地方。{tileLine}。"],sug:["再讲一段","下一步去哪","我走到哪了"]},next:{emotion:"thinking",skeletons:["{dir}再走两格吧，让{tile}的折脊慢慢落到身后。{hint}","顺着{tile}的边{dir}挪一格，{soft}。","建议{dir}。{hint}，走到{tile}尽头再回头看。","{facing}就对了，{dir}两格有新的折线等着立起来。","别往{opp}折回去。{dir}两格，{tile}会换成另一叠纸。"],sug:["这里是什么","聊聊进度","再讲一段"]},story:{emotion:"happy",skeletons:["那我讲一小段：{tile}刚立起时，{img}。要听长的，说「再讲一段」。","{name}记得，{cardLine}后来{tile}的纸角自己翘了起来。","故事得从{place}说起。{soft}，{name}慢慢讲给你听。","{tile}的折痕里藏过一句没写完的话，{img}。想听就说「再讲一段」。","好，先起个头：{chapter}那页翻开时，{tile}还没剪好。"],sug:["再讲一段","给我续写","下一步去哪"]},continue:{emotion:"thinking",skeletons:["续写交给我：{cardLine}{name}会把后半句接在折痕上。","接着写呀。{tile}这边的纸还够长，{soft}。","好，我把那张卡片往后翻半页。{img}。","{cardLine}余下的部分，等{chapter}翻过去再补也行。","续上吧，别换人物。{place}的{tile}还在原处。"],sug:["再讲一段","这里是什么","下一步去哪"]},progress:{emotion:"thinking",skeletons:["数了数：{progress}。{chapter}正翻到一半。","{progress}。{cardLine}书页已经比来时厚了一点。","从出发到现在{steps}，{progress}。{soft}。","别急，{progress}；{hint}慢慢收就好。","{chapter}里，{progress}。灯笼亮起来时，纸角会软一点。"],sug:["下一步去哪","这里是什么","给我续写"]},feel:{emotion:"calm",skeletons:["那就在这儿坐一会儿。{tile}不催人，{img}。","嗯，我陪你待着。{soft}，风会替我们翻页。","累了就把脚步放轻。到了{place}，脚下很平，适合歇一歇。","没关系的。{name}哪儿也不去，就守着这道折痕。","慢慢来，{chapter}不会自己合上。{tileLine}。"],sug:["再讲一段","歇一会儿","下一步去哪"]},thanks:{emotion:"happy",skeletons:["不用谢，{name}只是把折痕里的话递出来。","客气啦。{img}，你肯停下来听就很好。","嗯，那我继续跟着。{facing}，前头还有{tile}。","谢什么呀，{soft}。走吧，我在这儿。"],sug:["下一步去哪","这里是什么","再讲一段"]},default:{emotion:"calm",skeletons:["我听见了。{tile}这边风很轻，{soft}。想问「这里是什么」或「下一步去哪」都行。","这话我先收进折痕里。{place}的{tile}还在，慢慢说。","{name}没太听明白，但{chapter}还长。要不要先问问脚下这格？","嗯……{cardLine}你是想听故事，还是想知道该往哪走？","先不急着答。{img}；{facing}的话，我们边走边聊。"],sug:["这里是什么","下一步去哪","再讲一段"]}},rx=["{name}这枚纸精灵从{tile}的折痕里钻出来时，{place}刚被脚步压平。风送来一张没写字的纸条，{name}把它折成小灯笼递给小人，说先别赶路。两人蹲在{img}的地方，看那盏灯把这一页照暖。等真的起身往北，来路的折线还亮着，像谁替他们按住这一页。","起先{tile}只是书页上一道浅压痕，{place}安静得能听见纸芯白边。{name}——这里的纸间向导——掀开折角一条缝，放小人钻进去。{cardLine}半途起了风，层叠剪纸歪了半寸，两人坐下扶正；等风停，书页已翻过一页，远处灯笼亮起，像给这段路留了个句号。","那天{tile}迟迟不肯立起来，{place}的折线软塌塌的。{name}说纸也有想睡一会儿的时候，便讲起{cardWord}的旧事：{img}。讲到一半，折脊自己轻轻挺直了，轻得像翻页。两人相视笑了笑，继续往北，{chapter}在身后合上又展开。","{name}领着小人到{tile}时，{place}正落着一点移轴微光。{tileLine}。{cardLine}心里记着{hint}，却看见折痕下压着半张旧纸条，写着「别忘了回头」。他们真的回头：来路叠成薄薄一叠，页角那行小字才看清。{name}没多说，只把灯笼往前挪一格。"],sx=["后来，{who}把{cardScene}的纸角又压平了一次。{cardTail}{name}在旁边看着，没催。{soft}，{cardWord}的故事就先停在这道折痕上，等下一阵风来再翻。","那之后，{who}没离开{cardScene}，只把脚下这页往{dir}挪了半格。{cardTail}{img}。{name}想，写到这儿刚好，再多半句都会把纸压皱，于是留了一小截空白给往后的路。","{who}顺着{cardScene}的折线慢慢往里走，{cardTail}身后的{tile}还立着，像替谁守着一句话。{name}把灯笼放低了些，光只照亮半行字，余下的等你自己走到时再读。","再往后，{cardScene}的风小了。{who}把没写完的半句收进书页夹层，回头望了一眼{place}。{cardTail}{name}没说结局，只把纸角轻轻翘起一点——故事还留着一口气，没舍得合上。"],iu=["纸角轻轻翘了一下，没再合上。","灯笼的光还留在页边。","折痕里余下半句没念完的话。","风翻过一页，又悄悄翻了回来。"],se=(n,t="")=>typeof n=="string"?n:t;function an(n,t=0){const e=typeof n=="number"?n:Number(n);return Number.isFinite(e)?e:t}function hn(n){try{return n&&typeof n=="object"?n:{}}catch{return{}}}function Ln(n){const t=Math.max(0,Math.floor(an(n))),e="零一二三四五六七八九";return t<10?e[t]:t<20?"十"+(t%10?e[t%10]:""):t<100?e[Math.floor(t/10)]+"十"+(t%10?e[t%10]:""):String(t)}function er(n,t){const e=se(n).trim();if(e.length<=t)return e;const i=e.slice(0,t),r=Math.max(i.lastIndexOf("。"),i.lastIndexOf("，"),i.lastIndexOf("；"));return(r>t*.4?i.slice(0,r):i).replace(/[，；、]$/,"")}function br(n){let t=2166136261;const e=String(n);for(let s=0;s<e.length;s++)t^=e.charCodeAt(s),t=Math.imul(t,16777619);let i=t>>>0;const r=()=>{i=i+1831565813>>>0;let s=Math.imul(i^i>>>15,1|i);return s^=s+Math.imul(s^s>>>7,61|s),((s^s>>>14)>>>0)/4294967296};return{next:r,pick:s=>s[Math.floor(r()*s.length)%s.length],int:s=>Math.floor(r()*s)%s}}function ox(n){return String(n).replace(/\s+/g,"")}function ax(n){return se(n).toLowerCase().replace(/[\s\u3000.,!?~、，。！？…：:；;「」『』《》"'"'()（）\-_]/g,"")}const cx=[["continue",/续写|接着写|接着讲|往下写|继续写|再写|补一段|续一段|后文|后来呢|写下去|往下编|再补|接着那段/],["story",/故事|讲一?段|讲个|讲讲|小故事|说个|编个|再来一段|传闻|传说|讲故|说书|再讲/],["next",/下一?步|下步|去哪|去哪儿|往哪|往哪儿|咋走|怎么走|怎么逛|该走|带路|建议|路线|接下来|哪儿走|推荐|指引|去什么地方|怎么过去|该往/],["progress",/碎片|灯笼|进度|收集|集齐|第几章|章节|多少|步数|走了多少|还差|走到哪|攒了|几张卡|几盏|几枚/],["where",/我在哪|我在哪儿|哪格|坐标|位置|方位|走多远|离中缝|这是哪|此处何|我在什么|现在到哪|站哪/],["explain",/这里是?什么|这是什么|这?块|此地|脚下|眼前|是什么地方|啥地方|神马地方|介是哪儿|什么地方|这什么|解释|介绍|说说这|这儿是|啥地儿|哪块地|什么地儿/],["who",/你是谁|你叫|叫什么|名字|谁啊|什么人|你是?什么|精灵|向导|自我介绍|介绍下你自己|^絮$|絮絮|你是哪位/],["feel",/累|困|难过|不开心|孤独|寂寞|害怕|紧张|无聊|烦|emo|心情|放松|安静|治愈|心累|有点丧|不爽|焦虑|舒服|开心|高兴|喜欢|想歇|歇会|慢慢来|陪陪我|好闷/],["thanks",/谢谢|多谢|感谢|谢啦|好贴心|承蒙|感激|^谢$/],["greet",/你好|嗨|哈喽|哈啰|在吗|在不在|早上好|晚上好|午安|hi|hello|来啦|叩叩|有人吗|喂/]];function lx(n){const t=ax(n);if(!t)return"greet";for(const[e,i]of cx)if(i.test(t))return e;return t.length<=6&&/哪|呢|走|去/.test(t)?"next":"default"}function Xs(n){const t=hn(n);if(typeof n=="string")return er(n,12);try{return er(se(t.title)||se(t.name)||se(t.keyword)||(Array.isArray(t.keywords)?se(t.keywords[0]):""),14)}catch{return""}}function ux(n){const t=hn(n);try{return se(t.body)||se(t.text)||se(t.content)||se(t.desc)||(typeof n=="string"?n:"")}catch{return""}}function gh(n){const t=se(n.kind)||se(n.tileId);for(const i of Qv)if(t.toLowerCase().startsWith(i))return i;return Object.keys(Bs).find(i=>se(n.kind).includes(Bs[i])||se(n.tileId).includes(Bs[i]))||"meadow"}function hx(n){const t=hn(n.direction);let e=an(t.x,NaN),i=an(t.y,NaN);(!Number.isFinite(e)||!Number.isFinite(i))&&(e=an(n.gx),i=an(n.gz)),Math.abs(e)<.15&&Math.abs(i)<.15&&(i=-1);const r=e>.35?"东":e<-.35?"西":"",s=i<-.35?"北":i>.35?"南":"",o=r&&s?r+s:s||r||"北";return{name:o,word:"往"+o,opposite:"往"+{北:"南",南:"北",东:"西",西:"东",东北:"西南",西北:"东南",东南:"西北",西南:"东北"}[o]||"南"}}function fx(n){try{const t=hn(n),e=typeof t.snapshot=="function"?t.snapshot():t.snapshot;return hn(e)}catch{return{}}}function Rs(n,t){let e={};try{e=hn(n)}catch{e={}}try{return Object.assign({},hn(t),e)}catch{return e}}function Zi(n,t,e){const i=gh(n),r=Bs[i],s=Math.round(an(n.gx)),o=Math.round(an(n.gz)),a=[];o!==0&&a.push(o<0?`往北${Ln(-o)}格`:`往南${Ln(o)}格`),s!==0&&a.push(s>0?`偏东${Ln(s)}格`:`偏西${Ln(-s)}格`);const c=a.length?`书页中缝${a.join("、")}`:"书页中缝这一格",l=hx(n),u=er(se(hn(n.chapter).title)||`第${Ln(an(n.chapterIndex)+1)}章`,20)||"摊开的书页",h=er(se(hn(n.chapter).hint)||se(hn(n.chapter).sub),18),f=h?h.replace(/[，。；、]$/,""):ix,d=Array.isArray(n.recentCards)?n.recentCards:[],g=n.lastCard||d[0]||(Array.isArray(n.cards)?n.cards[n.cards.length-1]:null),_=Xs(g),m=_?t.pick([`刚翻到的《${_}》还留着一点折痕味。`,`《${_}》那句还没散。`,`上一张《${_}》正夹在页角。`]):t.pick(nx),p=an(n.fragments),R=an(n.lanterns),S=Array.isArray(n.cards)?n.cards.length:an(n.cards),v=p||R||S?`碎片${Ln(p)}枚、灯笼${Ln(R)}盏${S?`，卡片攒了${Ln(S)}张`:""}`:"碎片还没攒起来，灯笼也还没点";let T=t.pick(["纸页","折痕","灯笼","层叠剪纸"]);try{const w=e&&e.CARD_TYPES,A=Array.isArray(w)?w:w&&typeof w=="object"?Object.values(w):[],L=A.find(y=>typeof y=="string")||A[0]&&(A[0].name||A[0].title);typeof L=="string"&&L&&(T=er(L,8))}catch{}return{name:_c,tile:r,tileLine:t.pick(nu[i]||nu.meadow),place:c,facing:t.pick([`面朝${l.name}`,`正${l.word}走`,`脚步朝${l.name}`]),dir:l.word,opp:l.opposite,chapter:u,hint:f,cardLine:m,progress:v,steps:`${Ln(n.steps||0)}步`,img:t.pick(tx),soft:t.pick(ex),cardWord:T}}function Xr(n,t){let e=se(n).replace(/\{(\w+)\}/g,(i,r)=>se(t[r]));return e=e.replace(/\{[a-zA-Z]+\}/g,"").replace(/([。，；、])\1+/g,"$1").replace(/^[\s，。；、]+/,"").replace(/[，；、](?=。|$)/g,"").replace(/\s{2,}/g,""),e.trim()}function Qn(n,t=90){let e=Xr(se(n),{});if(e.length>t){const i=e.slice(0,t),r=i.lastIndexOf("。"),s=r>t*.42?r:Math.max(r,i.lastIndexOf("，"),i.lastIndexOf("；"));e=(s>t*.42?i.slice(0,s+1):i).trim()}return e||"我在折痕里愣了一下，再问一次好吗？"}const dx="你是「絮」，一枚住在纸艺立体书折痕里的小小纸精灵，担任纸间向导。语气松弛温柔、有画面感，不喊口号，只用中文，不用表情符号，不提现代事物。回答 1~3 短句，20~90 字，自然带到脚下地块、方位、章节与进度，不要罗列字段。";function px(n,t){try{const e=(Array.isArray(t&&t.recentCards)?t.recentCards:[]).map(Xs).filter(Boolean);return`小人在${n.tile}（${n.place}），${n.facing}；章节：${n.chapter}；${n.progress}，已走${n.steps}；${n.cardLine}${e.length?"近期卡片："+e.slice(0,3).join("、"):""}`}catch{return`小人在${n.tile}，章节：${n.chapter}。${n.cardLine}`}}function ru(n,t,e,i,r=""){return`${dx}
${n==="continue"?"请给知识卡片续写 60~130 字，接续卡片正文的人物与场景，结尾留一点余韵。":"请依据上下文回答，并给出下一步漫步的温柔线索。"}
上下文摘要：${px(i,e)}
${r}
用户话语：${se(t)||"（只是看着书页）"}`}function _h(n){return se(n).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,"").replace(/\b(?:AI|LLM|API|GPT|HTTP|URL)\b/gi,"书页").trim()}async function su(n,t){let e;try{e=globalThis&&globalThis.PaperWalkLLM}catch{return null}if(typeof e!="function")return null;let i;try{const r=Promise.resolve().then(()=>e(n,t)),s=await Promise.race([r,new Promise(a=>{i=setTimeout(()=>a(null),4e3)})]);return _h(s)||null}catch{return null}finally{i&&clearTimeout(i)}}function ou(n,t){return Qn(_h(n),t)}function mx(n,t){const i=(ur[n]||ur.default).sug||Wa.slice(0,3),r=[...i,...Wa],s=[];for(let o=0;o<12&&s.length<3;o++){const a=t.pick(r);s.includes(a)||s.push(a)}return s.length>=2?s:i.slice(0,3)}function gx(n,t){let e=0;for(let i=t.length-1;i>=0&&t[i].intent===n;i--)e++;return e}function _x(n,t,e,i,r,s,o,a){const l=(ur[n]||ur.default).skeletons,h=(gx(n,s)+r.int(l.length))%l.length,f=l.slice(h).concat(l.slice(0,h)),d=m=>!o.includes(m)&&!o.some(p=>p.slice(0,8)===m.slice(0,8));for(let m=0;m<2;m++){const p=Zi(e,r,a);for(const R of f){const S=Qn(Xr(R,p));if(d(S))return{text:S,bag:p}}}const g=Zi(e,r,a);return{text:Qn(Xr(f[0],g)+r.pick(["这回说得慢一点。","风正好，再听一句。","纸边还软着。"])),bag:g}}function vx(n,t,e){const i=(ur[n]||ur.default).emotion;return n==="explain"&&t&&t.lastCard&&e.next()>.4?"surprised":e.next()<.22?"calm":i}function xx(n={}){const t=hn(n),e=()=>fx(t.progress),i=()=>t.knowledge&&typeof t.knowledge=="object"?t.knowledge:null,r=[],s=[];let o=0;const a=(u,h)=>{r.push({intent:u,text:se(h).slice(0,30)}),r.length>6&&r.shift(),s.push(se(h)),s.length>3&&s.shift(),o++},c=(u,h,f)=>ox(`${f}|${se(u)}|${h.gx},${h.gz},${h.kind},${h.chapterIndex},${h.steps},${h.lastCard&&Xs(h.lastCard)}|${o}|${r.map(d=>d.intent).join("")}`),l=(u,h)=>{try{const f=br(h),d=Zi(u,f,i()),g=Qn(Xr(f.pick(rx),d),140);return g.length>=60?g:Qn(g+f.pick(iu),150)}catch{return"絮从草甸的折痕里钻出来时，书页中缝刚被脚步压平。风送来一张没写字的纸条，她把它折成小灯笼递给小人，说先别赶路，等纸角自己翘起来再走。两人蹲在纸芯白边发亮的地方，看那盏灯把页边一点点照暖。等真的起身往北，来路的折线还亮着，像谁替他们把这页轻轻按住。"}};return{name:_c,async respond(u,h={}){try{const f=Rs(h,e()),d=se(u),g=lx(d),_=br(c(d,f,g)),m=i(),p=Zi(f,_,m);let R="",S=!1;const v=await su(ru("respond",d,f,p),f);return v&&(R=ou(v,90),S=R.length>0),S||(R=g==="story"?l(f,c(d,f,"story-reply")):_x(g,d,f,c(d,f,g),br(c(d,f,g)),r,s,m).text),R||(R="我在折痕里愣了一下，再问一次好吗？"),a(g,R),{text:R,emotion:vx(g,f,_),suggestions:mx(g,_)}}catch{return{text:"我在折痕里愣了一下，再问一次好吗？",emotion:"calm",suggestions:Wa.slice(0,3)}}},suggest(u={}){try{const h=Rs(u,e()),f=br(c("suggest",h,"suggest")),d=Zi(h,f,i()),g=gh(h),_={path:`顺着小径${d.dir}再走两格`,hill:`绕过纸山丘的折脊，${d.dir}两格`,river:`沿纸河${d.dir}挪一格，找纸桥的拱顶`,bridge:`过桥之后${d.dir}两格`,tree:`从纸树的影子里绕出来，${d.dir}两格`,house:`别惊动纸屋的窗洞，${d.dir}两格`,meadow:`贴着草甸的白边${d.dir}两格`}[g]||`${d.dir}两格`,m=f.pick(["让前头的折线慢慢立起来。",`${d.hint}，小人会先看见纸角翘起来。`,"翻到下一页再回头看。",`${d.soft}，等灯笼亮了再停。`]);return Qn(`${_}，${m}`,70)}catch{return"顺着小径往北走两格，让山丘折起来。"}},tellStory(u={}){try{const h=Rs(u,e());return l(h,c("story",h,"tellStory"))}catch{return l({},"story-fallback")}},async continueCard(u,h={}){try{const f=Rs(h,e()),d=i(),g=er(ux(u),90),_=Xs(u),m=br(c(g||_,f,"continue")),p=Zi(f,m,d),R=(/小人|旅人|纸精灵|纸匠|守灯人|孩子|老人|姑娘|少年|她|他|我们|絮|向导/.exec(g)||[])[0]||"小人",S=(/纸山丘|山丘|纸桥|小桥|纸河|纸树|纸屋|小屋|草甸|小径|书页|灯笼|折痕|页角/.exec(g)||[])[0]||p.tile,v=g.split(/[，。；！？]/).filter(Boolean),T=v[v.length-1]||"",w=T.length<=12?T:"",A=`卡片标题：${_||"未题名的纸页"}；卡片正文：${g||"（正文空白，只留一道折痕）"}`,L=await su(ru("continue",_?`请续写《${_}》`:"请续写这张卡片",f,p,A),f);if(L)return ou(L,130);const y=Object.assign({},p,{who:R,cardScene:S,cardTail:w?`「${w}」这句还留在耳边。`:"",cardWord:p.cardWord,tile:p.tile});let M=Qn(Xr(m.pick(sx),y),130);return M.length<60&&(M=Qn(M+m.pick(iu),140)),M}catch{return"后来，小人把书页的纸角又压平了一次，折痕里那句没念完的话还留着。絮在旁边看着，没催。风正翻着页角，故事就先停在这道折痕上，等下一阵风来再翻。"}},get memory(){return r.length}}}const _n=[{id:"c1",title:"第一章 · 摊开的书页",sub:"一片尚未落墨的白",at:0,hint:"沿着书页的边慢慢走，先让风把空白处吹暖。"},{id:"c2",title:"第二章 · 折起的山丘",sub:"折痕里长出了坡",at:3,hint:"往有折痕的高处走一走，听听纸与纸相叠的轻响。"},{id:"c3",title:"第三章 · 灯笼与纸屋",sub:"窗里亮起暖黄的光",at:6,hint:"去纸屋门前停一停，等灯笼一盏盏亮起来再上路。"},{id:"c4",title:"第四章 · 河流与桥",sub:"水声把纸页分开",at:9,hint:"顺着水边寻一座小桥，慢慢跨到对岸去。"},{id:"c5",title:"第五章 · 无尽的下一页",sub:"故事总留着下一页",at:12,hint:"不必急着走完，随便挑一个方向，再翻一页就好。"}],Mx=new Set(["hill","house","bridge"]),$o=30,yx=500,Sx=8,Ex=/^-?\d+,-?\d+$/;function qs(n){const t=Number(n);return!Number.isFinite(t)||t<0?0:Math.min(Math.floor(t),1e9)}function Ps(n){return Math.min(Sx,Math.floor(qs(n)/4))}function wr(n){const t=qs(n);let e=0;for(let i=0;i<_n.length&&t>=_n[i].at;i++)e=i;return e}function Tx(n,t,e){let i=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041)|0;return i=Math.imul(i^i>>>13,1274126177),i=(i^i>>>16)>>>0,i%1e4/1e4}function bx(n){try{if(!n||typeof n!="object")return null;const t=Number(n.gx),e=Number(n.gz);if(!Number.isFinite(t)||!Number.isFinite(e))return null;const i=Math.trunc(t),r=Math.trunc(e);return{gx:i,gz:r,coord:i+","+r}}catch{return null}}function wx({storageKey:n="paperwalk.progress.v1",onChange:t=null}={}){const e=(()=>{try{return String(n||"paperwalk.progress.v1")}catch{return"paperwalk.progress.v1"}})(),i=new Set;let r=0,s=new Set,o=0,a=[],c=new Set;function l(){try{return(typeof globalThis<"u"?globalThis.localStorage:null)||null}catch{return null}}function u(){try{const v=l();if(!v)return;v.setItem(e,JSON.stringify({v:1,steps:r,visited:Array.from(s),fragments:o,cards:a,cardIds:Array.from(c)}))}catch{}}function h(){try{const v=l();if(!v)return;const T=v.getItem(e);if(!T)return;const w=JSON.parse(T);if(!w||typeof w!="object")return;r=qs(w.steps),o=qs(w.fragments),s=new Set(Array.isArray(w.visited)?w.visited.filter(L=>typeof L=="string"&&Ex.test(L)):[]),a=(Array.isArray(w.cards)?w.cards:[]).filter(L=>L&&typeof L=="object").slice(-$o);const A=Array.isArray(w.cardIds)?w.cardIds:a.map(L=>L.id);c=new Set;for(const L of A)if(L!=null)try{c.add(String(L))}catch{}}catch{}}function f(){const v=a.map(T=>({...T}));return{steps:r,visited:s.size,fragments:o,lanterns:Ps(o),chapterIndex:wr(o),chapter:_n[wr(o)],cards:v,cardIds:Array.from(c),lastCard:v.length?v[v.length-1]:null}}function d(v,T){if(!i.size)return;const w=f(),A={type:v,...T};for(const L of Array.from(i))try{L(w,A)}catch{}}function g(v){const T=bx(v);if(!T)return{isNew:!1,coord:"",gainedFragment:!1,gainedLantern:!1,chapterUp:null,chapter:_n[wr(o)],fragments:o,lanterns:Ps(o),steps:r};const w=Ps(o),A=wr(o);r+=1;const L=!s.has(T.coord);let y=0;if(L){s.add(T.coord);const W=s.size;W%3===0&&(y+=1);let j="";try{j=v.kind}catch{}typeof j=="string"&&Mx.has(j)&&Tx(T.gx,T.gz,W)<.35&&(y+=1),o+=y}const M=y>0,P=Ps(o),X=P>w,U=wr(o),Z=U>A?_n[U]:null,$={isNew:L,coord:T.coord,gainedFragment:M,gainedLantern:X,chapterUp:Z,chapter:_n[U],fragments:o,lanterns:P,steps:r};return u(),d("visit",{coord:T.coord,isNew:L,steps:r,fragments:o,lanterns:P,chapterIndex:U}),M&&d("fragment",{count:y,coord:T.coord,fragments:o}),X&&d("lantern",{lanterns:P}),Z&&d("chapter",{chapter:Z,chapterIndex:U,from:A}),$}function _(v){let T=null;try{if(!v||typeof v!="object"||v.id==null)return!1;T=String(v.id)}catch{return!1}if(c.has(T))return!1;if(c.add(T),c.size>yx){const A=c.values().next().value;c.delete(A)}let w;try{w={...v}}catch{w={id:v.id}}return a.push(w),a.length>$o&&(a=a.slice(-$o)),u(),d("card",{id:T,card:w}),!0}function m(v){return typeof v!="function"?()=>{}:(i.add(v),()=>i.delete(v))}function p(v){i.delete(v)}function R(){r=0,s=new Set,o=0,a=[],c=new Set;try{const v=l();v&&v.removeItem(e)}catch{}d("reset",{})}function S(){u(),i.clear()}return h(),typeof t=="function"&&i.add(t),{visit:g,collectCard:_,get snapshot(){return f()},on:m,off:p,reset:R,dispose:S}}const Ax="纸间行走·PaperWalk：AI驱动的立体书地图漫游与互动叙事网页",Cx="把平面阅读变成可走进去的立体书世界",Rx="针对 Z 世代注意力碎片化、传统阅读与知识传播枯燥平面的痛点，用纸艺立体书空间 + 角色行走 + 地块触发叙事 + AI 对话智能体，探索 AIGC 时代「空间化、游戏化、陪伴式」的互动传播新形态。",Px="立体书地图、纸板拼贴地面、折纸小人、暖光灯笼、微缩纸艺景观、WASD / 方向键 / 点击行走、右下角「聊聊」按钮、纸间漫步氛围。",pi=n=>n==null?"":String(n);function Lx({onContinue:n,onAsk:t,onView:e}={}){const i=document.getElementById("app")||document.body,r=(N,...B)=>{if(typeof N=="function")try{N(...B)}catch{}},s=document.createElement("div");s.id="pw-hud",s.innerHTML=`
    <div class="pw-eyebrow">PAPERWALK · 立体书地图集</div>
    <div class="pw-title">纸间行走 <small>· PaperWalk</small></div>
    <div class="pw-sub">${Cx}</div>
    <div class="pw-fulltitle">${Ax}</div>
    <div class="pw-rule"></div>
    <div class="pw-chapter">
      <span class="pw-chapter-name">第一章 · 摊开的书页</span>
      <span class="pw-chapter-sub">一片尚未落墨的白</span>
    </div>
    <div class="pw-bar"><i></i></div>
    <div class="pw-tallies">
      <span>纸页碎片 <b>0</b></span>
      <span>灯笼 <span class="pw-lamps"></span></span>
      <span>卡片 <b class="pw-card-count">0</b></span>
    </div>
    <div class="pw-guide"><em>絮说</em>　沿着书页的边慢慢走，先让风把空白处吹暖。</div>
    <div class="pw-about-row">
      <button class="pw-about-btn" type="button" aria-expanded="false">关于本页 ＋</button>
      <div class="pw-about">
        <strong>核心立意</strong>　${Rx}
        <div class="pw-keywords"><strong>视觉与体验</strong>　${Px}</div>
      </div>
    </div>`,i.appendChild(s);const o=document.createElement("div");o.id="pw-card",o.innerHTML=`
    <div class="pw-card-head">
      <div class="pw-stamp">知</div>
      <div class="pw-card-meta">
        <div class="pw-card-type">知识卡片</div>
        <div class="pw-card-title">纸页一角</div>
      </div>
    </div>
    <span class="pw-offer-line">脚下这格纸页里夹着一点东西，要不要翻开看看？</span>
    <div class="pw-card-body"></div>
    <div class="pw-tags"></div>
    <div class="pw-card-foot"></div>`,i.appendChild(o);const a=document.createElement("div");a.id="pw-toast",i.appendChild(a);const c=N=>o.querySelector(N),l=s.querySelector(".pw-chapter-name"),u=s.querySelector(".pw-chapter-sub"),h=s.querySelector(".pw-bar > i"),f=s.querySelector(".pw-tallies b"),d=s.querySelector(".pw-lamps"),g=s.querySelector(".pw-card-count"),_=s.querySelector(".pw-guide"),m=s.querySelector(".pw-about-btn"),p=c(".pw-card-body"),R=c(".pw-card-foot"),S=c(".pw-tags");for(let N=0;N<8;N++)d.appendChild(document.createElement("i"));let v=null,T=!1,w=!1,A=!1,L=!0;function y(){R.innerHTML="";const N=(B,D,k)=>{const tt=document.createElement("button");return tt.type="button",tt.className=`pw-btn ${D||""}`.trim(),tt.textContent=B,tt.addEventListener("click",k),R.appendChild(tt),tt};if(!T)N("查看","primary",()=>X(v)),N("稍后再看","",()=>U());else{const B=N("让 AI 续写","primary",()=>{r(n,v)});B.dataset.role="continue",B.disabled=w,w&&(B.textContent="絮在想…"),N("去问问絮","",()=>{const D=v?.title||"这张纸页";r(t,`关于《${D}》，再多讲一点好吗？`)}),N("继续漫步","",()=>U())}}function M(N){if(!N)return;v=N,c(".pw-stamp").textContent=pi(N.stamp)||"知",c(".pw-card-type").textContent=pi(N.typeLabel)||"纸页碎片",c(".pw-card-title").textContent=pi(N.title)||"无题的纸页",p.innerHTML="";const B=document.createElement("div");B.textContent=pi(N.body),p.appendChild(B),S.innerHTML="";for(const D of Array.isArray(N.tags)?N.tags:[]){const k=document.createElement("span");k.textContent=D,S.appendChild(k)}}function P(N){!N||A||!L||(M(N),T=!1,w=!1,o.classList.remove("is-on"),o.classList.add("is-offer"),y(),o.offsetWidth,o.classList.add("is-on"))}function X(N){!N&&!v||(N&&M(N),T=!0,o.classList.remove("is-offer"),o.classList.add("is-on"),y(),r(e,v))}function U(){o.classList.remove("is-on"),T=!1,w=!1,window.setTimeout(()=>{o.classList.contains("is-on")||(o.classList.remove("is-offer"),p.querySelector(".pw-continuation")?.remove(),v=null,y())},460)}function Z(N){const B=pi(N).trim();if(!B||A)return;T=!0,o.classList.remove("is-offer"),o.classList.add("is-on"),p.querySelector(".pw-continuation")?.remove();const D=document.createElement("div");D.className="pw-continuation";const k=document.createElement("span");k.className="pw-cap",k.textContent="絮 · 续写",D.appendChild(k),D.appendChild(document.createTextNode(B)),p.appendChild(D),p.scrollTop=p.scrollHeight,w=!1,y()}function $(N){w=!!N,T&&y()}function W(N,B=!1){if(!N||A||!L)return;for(;a.children.length>=3;)a.firstElementChild.remove();const D=document.createElement("div");D.className=`pw-note${B?" warm":""}`.trim(),D.textContent=N,a.appendChild(D),window.setTimeout(()=>D.remove(),3700)}function j(N){if(!N||A)return;const B=N,D=Math.max(0,Math.min(_n.length-1,Number(B.chapterIndex)||0)),k=B.chapter||_n[D],tt=Math.max(0,Number(B.fragments)||0),st=Math.max(0,Number(B.lanterns)||0),ut=_n[D+1],pt=_n[D]?.at??0,xt=ut?Math.max(1,ut.at-pt):1,at=ut?Math.max(0,Math.min(100,(tt-pt)/xt*100)):100;l.textContent=pi(k.title)||"第一章 · 摊开的书页",u.textContent=pi(k.sub)||"",h.style.width=`${at}%`,f.textContent=String(tt),g.textContent=String(Array.isArray(B.cardIds)?B.cardIds.length:0);const Y=d.children;for(let rt=0;rt<Y.length;rt++)Y[rt].classList.toggle("on",rt<st)}function q(N){if(!N||A)return;_.innerHTML="";const B=document.createElement("em");B.textContent="絮说",_.appendChild(B),_.appendChild(document.createTextNode("　"+N))}const ct=()=>{const N=s.classList.toggle("is-about");m.textContent=N?"关于本页 －":"关于本页 ＋",m.setAttribute("aria-expanded",N?"true":"false")};m.addEventListener("click",ct);function V(N){L=!!N,s.style.display=L?"":"none",a.style.display=L?"":"none",L?o.style.display="":(o.classList.remove("is-on"),o.style.display="none")}function H(){A||(A=!0,m.removeEventListener("click",ct),s.remove(),o.remove(),a.remove())}return y(),{setProgress:j,setGuide:q,offerCard:P,openCard:X,appendContinuation:Z,setThinking:$,toast:W,closeCard:U,setVisible:V,dispose:H,get currentCard(){return v},get isOpen(){return o.classList.contains("is-on")},get isExpanded(){return T}}}const vh=document.getElementById("scene"),vc=document.getElementById("hint"),xh=document.getElementById("loading"),qr=document.getElementById("stats"),fn=new U_({canvas:vh,antialias:!1,powerPreference:"high-performance"});fn.setPixelRatio(Math.min(window.devicePixelRatio||1,N_));fn.setSize(window.innerWidth,window.innerHeight);fn.shadowMap.enabled=!0;fn.shadowMap.type=du;fn.outputColorSpace=Le;fn.toneMapping=mu;fn.toneMappingExposure=1.44;const Gn=new ku;Gn.background=new qt("#6b5540");Gn.fog=new nc("#6b5540",30,60);const Ti=new He(Qi.fov,window.innerWidth/window.innerHeight,.1,160);Ti.position.set(0,Qi.height,Qi.back);const Mh=_v(),Dx=ch(Mh),dn=Q_(),Zo=X_({seed:20261229}),Ix=vv(Gn),Ux=Ev(Gn,Mh),vi=kv(Gn),hr=yv(fn,Gn,Ti,{scale:.85}),eo=Sv(vh,Ti,{planeY:gc+.045}),ri=wx(),mr=xx({knowledge:mh,progress:ri});let Xi="meadow",yh="meadow",Sh=null;const Rr=[];let au=null,cu=-99;function gr(){const n=ri.snapshot;let t=0,e=0,i=0,r=-1;try{t=Ge,e=Te,i=In.x,r=In.y}catch{}return{gx:t,gz:e,kind:Xi,tileId:yh,steps:n.steps,fragments:n.fragments,lanterns:n.lanterns,chapterIndex:n.chapterIndex,chapter:n.chapter,lastCard:Sh,recentCards:Rr.slice(),cards:n.cards,direction:{x:i,y:r}}}const xc=document.createElement("canvas");xc.id="pw-avatar-canvas";const Yr=Wv(xc),zn=Yv({avatar:Yr,responder:(n,t)=>mr.respond(n,t),getContext:gr,onGesture:()=>{dn.unlock(),vc.classList.add("dim"),dn.flutter(.35,"path")}});async function Nx(n){if(n){be.setThinking(!0);try{const t=await mr.continueCard(n,gr());be.appendContinuation(t),zn.push(t,"npc"),dn.flutter(.26,"path")}catch{be.appendContinuation("风把这一页轻轻翻了过去，絮说，等下一阵风来再写吧。"),be.setThinking(!1)}}}const be=Lx({onView:n=>{n&&(ri.collectCard(n),dn.flutter(.32,"path"))},onContinue:n=>Nx(n),onAsk:n=>zn.ask(n)});be.setProgress(ri.snapshot);be.setGuide(mr.suggest(gr()));ri.on((n,t)=>{be.setProgress(n),t.type==="fragment"?be.toast("拾到一枚纸页碎片"):t.type==="lantern"?be.toast("一盏纸灯笼亮了",!0):t.type==="chapter"&&(be.toast(`解锁 ${t.chapter.title}`,!0),be.setGuide(mr.suggest(gr())),zn.push(`翻到 ${t.chapter.title} 了。${t.chapter.sub}，${t.chapter.hint}`,"npc"))});Yr.resize();const Mc=new URLSearchParams(location.search);Mc.has("chat")&&zn.open();Mc.has("stats")&&qr?.classList.add("on");if(Mc.has("clean")){vc.style.display="none",qr?.classList.remove("on");const n=document.getElementById("pw-chat");n&&(n.style.display="none"),be.setVisible(!1)}const yc=new ad(xc);yc.colorSpace=Le;const bi=new we,Eh=new te(new Ve(1.3,1.74),new pn({color:"#fbf3e4",roughness:1,side:Ie}));Eh.castShadow=!0;bi.add(Eh);const Th=new te(new Ve(1.2,1.62),new kn({map:yc,transparent:!0,side:Ie,depthWrite:!1}));Th.position.z=.012;bi.add(Th);const Sc=new te(new un(.72,.045,.34),new pn({color:"#fbf3e4",roughness:1}));Sc.position.y=-.89;Sc.castShadow=!0;bi.add(Sc);const nr=new F(-Ae*1.15,gc+.92,-Ae*1.6);bi.position.copy(nr);Gn.add(bi);const xn=new Map,Ys=[],Xa=new Set,fr=(n,t)=>`${n},${t}`;let Ge=0,Te=0,lu=0,Fx=performance.now(),xi=null;const In=new vt(0,-1),Jn=new F(0,0,0);let Pr=gc+.045;function Ox(n){const t=String(n||"");for(const e of["path","river","bridge","hill","tree","house","meadow"])if(t.startsWith(e))return e;return"meadow"}const uu=["hill","tree","house","meadow","meadow","hill","tree"];function Bx(n,t){if(n===Ge&&t<=Te+2)try{return Zo.setCollapsed(n,t,"path-NS")}catch{}if(Math.random()<.46){const e=uu[Math.floor(Math.random()*uu.length)];try{return Zo.setCollapsed(n,t,e)}catch{}}try{return Zo.collapse(n,t)}catch{return"meadow"}}const kx=new Map(oe.map(n=>[n.id,n.height??.3]));function zx(n,t,e){const i=Bx(n,t),r=Ox(i),s=n*73856093^t*19349663^2654435769,o=new Bv(Gn,n,t,r,(s>>>0)%1e5,Dx,e?dn:null,kx.get(String(i))??.3);o.tileId=String(i),xn.set(fr(n,t),o)}function Hx(){const n=za;for(let t=Ge-n;t<=Ge+n;t++)for(let e=Te-n;e<=Te+n;e++){const i=fr(t,e);!xn.has(i)&&!Xa.has(i)&&(Ys.push({gx:t,gz:e}),Xa.add(i))}Ys.sort((t,e)=>{const i=Math.hypot(t.gx-Ge,t.gz-Te)-(Te-t.gz)*.35,r=Math.hypot(e.gx-Ge,e.gz-Te)-(Te-e.gz)*.35;return i-r});for(const[t,e]of xn){const[i,r]=t.split(",").map(Number);Math.abs(i-Ge)>n||Math.abs(r-Te)>n?(e.dispose(Gn),xn.delete(t)):r>Te+2&&e.foldDown()}}function Vx(){const n=(performance.now()-Fx)/1e3;let t=4;for(;t-- >0&&Ys.length;){const{gx:e,gz:i}=Ys.shift();if(Xa.delete(fr(e,i)),Math.abs(e-Ge)>za||Math.abs(i-Te)>za)continue;const r=Math.hypot(e-Ge,i-Te);zx(e,i,r<=2.2||n>1.1)}}function Gx(n,t){const e=xn.get(fr(n,t));Xi=e?.kind||"meadow",yh=e?.tileId||"meadow";const i=ri.visit({gx:n,gz:t,kind:Xi});if(!i.isNew)return;const r=["hill","tree","house","bridge"].includes(Xi),s=i.steps-cu>=3;if(i.steps===1||s&&Math.random()<(r?.82:.45)){const o=ri.snapshot,a=ph({kind:Xi,gx:n,gz:t,chapter:o.chapterIndex,steps:o.steps,exclude:Rr.map(c=>c.id)});cu=i.steps,Sh=a,Rr.push(a),Rr.length>4&&Rr.shift(),be.offerCard(a),dn.flutter(.24,Xi)}i.steps%6===0&&!be.isOpen&&be.setGuide(mr.suggest(gr()))}eo.on("gesture",()=>{dn.unlock(),vc.classList.add("dim"),xh.classList.add("done")});eo.on("target",n=>{Math.hypot(n.x-nr.x,n.z-nr.z)<1.5?(zn.open(),xi=null):xi=n});eo.on("toggle",n=>{n==="stats"&&qr?.classList.toggle("on"),n==="tilt"&&(hr.enabled=!hr.enabled),n==="mute"&&dn.setMuted(!dn.muted)});window.addEventListener("resize",()=>{const n=window.innerWidth,t=window.innerHeight;fn.setSize(n,t),Ti.aspect=n/t,Ti.updateProjectionMatrix(),hr.setSize(n,t,fn.getPixelRatio())});const ze={fps:60,ms:16.7,worst:16.7,tiles:0,calls:0};window.__paperWalkStats=ze;window.__paperWalk={get position(){return{x:vi.position.x,y:Pr,z:vi.position.z}},get tiles(){return xn.size},get tileStates(){const n={};for(const[t,e]of xn)n[t]={kind:e.kind,f:+e.f.toFixed(3),target:e.target,height:+e.height.toFixed(3)};return n},chat:zn,avatar:Yr,tilt:hr,audio:dn,progress:ri,agent:mr,overlay:be,knowledge:mh,guideName:_c,get context(){return gr()}};let Ls=0,Ko=0;const Wx=new Kd;let hu=performance.now();function bh(){requestAnimationFrame(bh);const n=performance.now(),t=n-hu;hu=n;const e=Math.min(Wx.getDelta(),.05);lu++;const i=eo.axis();let r=0;if(i.lengthSq()>0)xi=null,In.copy(i).normalize(),r=zl;else if(xi){const u=xi.x-vi.position.x,h=xi.z-vi.position.z,f=Math.hypot(u,h);f<.14?xi=null:(In.set(u/f,h/f),r=Math.min(zl,f*3))}const s=vi.position;s.x+=In.x*r*e,s.z+=In.y*r*e,Ge=Math.round(s.x/Ae),Te=Math.round(s.z/Ae);const o=fr(Ge,Te);o!==au&&(au=o,Gx(Ge,Te)),lu%6===1&&Hx(),Vx();const a=xn.get(fr(Ge,Te)),c=(a?a.height:0)+.045;Pr+=(c-Pr)*(1-Math.exp(-11*e)),vi.setPosition(s.x,Pr,s.z),vi.update(e,r,In);for(const u of xn.values())u.update(e);const l=1-Math.exp(-4.4*e);Jn.x+=(s.x-Jn.x)*l,Jn.z+=(s.z-Jn.z)*l,Ti.position.set(Jn.x,Qi.height,Jn.z+Qi.back),Ti.lookAt(Jn.x,.55,Jn.z-Qi.lookAhead),Ix.update(s.x,Pr,s.z),Ux.update(s.x,s.z),Yr.drive({gazeX:Hs.clamp(In.x*.55,-1,1),gazeY:Hs.clamp(-In.y*.28-.08,-1,1),smile:zn.isOpen?.72:.38,brow:zn.isOpen?.18:0,headTilt:Math.sin(n*42e-5)*.07,happy:zn.isOpen?.6:.22}),Yr.update(e),yc.needsUpdate=!0,bi.position.set(nr.x,nr.y,nr.z),bi.rotation.y=Math.sin(n*6e-4)*.05,hr.render(n*.001),Ls+=t,Ko++,ze.worst=Math.max(ze.worst*.995,t),Ls>400&&(ze.ms=Ls/Ko,ze.fps=1e3/ze.ms,ze.tiles=xn.size,ze.calls=fn.info.render.calls,Ls=0,Ko=0,qr?.classList.contains("on")&&(qr.textContent=`fps      ${ze.fps.toFixed(1)}
frame    ${ze.ms.toFixed(2)} ms
worst    ${ze.worst.toFixed(2)} ms
tiles    ${ze.tiles}
calls    ${ze.calls}
tilt     ${hr.enabled?"on":"off"}
muted    ${dn.muted}`))}xh.classList.add("done");bh();
